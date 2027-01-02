# Tạo bando-geo.json. Nguồn: ranh giới 34 tỉnh (neknaut/vietnam-administrative-database, © OpenStreetMap, ODbL);
# các nước: world-atlas 2.0.2 (Natural Earth). Chạy: python3 tools/geo_build.py provinces.geojson <thư mục world-atlas> 
import json, sys
def dp(p, e):
    if len(p) < 3: return p
    keep = [0]*len(p); keep[0] = keep[-1] = 1; st = [(0, len(p)-1)]
    while st:
        a, b = st.pop(); ax, ay = p[a]; bx, by = p[b]; dx, dy = bx-ax, by-ay; L = (dx*dx+dy*dy)**.5; m, mi = 0, None
        for i in range(a+1, b):
            x, y = p[i]; d = abs(dy*(x-ax)-dx*(y-ay))/L if L else ((x-ax)**2+(y-ay)**2)**.5
            if d > m: m, mi = d, i
        if mi is not None and m > e: keep[mi] = 1; st += [(a, mi), (mi, b)]
    return [q for q, k in zip(p, keep) if k]
def area(r): return abs(sum(r[i][0]*r[i-1][1]-r[i-1][0]*r[i][1] for i in range(len(r))))/2
def enc(r): return [v for x, y in r for v in (round(x*1000), round(y*1000))]
def box(r): xs = [a[0] for a in r]; ys = [a[1] for a in r]; return min(xs), min(ys), max(xs), max(ys)
def island(x, y): return (111 < x < 113.2 and 15.5 < y < 17.3) or (111.4 < x < 118 and 7 < y < 11.8)
vn, isl = [], []
for f in json.load(open(sys.argv[1]))['features']:
    g = f['geometry']; ps = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    rs = sorted((p[0] for p in ps), key=area, reverse=True); out = []
    for i, r in enumerate(rs):
        x, y = r[0][:2]
        if island(x, y): isl.append([round(x, 3), round(y, 3)]); continue
        if i and area(r) < .0006: continue
        s = dp([a[:2] for a in r], .006)
        if len(s) > 3: out.append(enc(s))
    vn.append({'n': f['properties']['province_name'], 'r': out})
seen = []; 
for p in isl:
    if all(abs(p[0]-q[0]) > .04 or abs(p[1]-q[1]) > .04 for q in seen): seen.append(p)
def countries(path, eps, clip=None, small=0):
    t = json.load(open(path)); sc, tr = t['transform']['scale'], t['transform']['translate']; arcs = []
    for a in t['arcs']:
        x = y = 0; pts = []
        for dx, dy in a: x += dx; y += dy; pts.append((x*sc[0]+tr[0], y*sc[1]+tr[1]))
        arcs.append(pts)
    out = []
    for g in t['objects']['countries']['geometries']:
        name = g['properties'].get('name', '')
        if name in ('Vietnam', 'Spratly Is.', 'Antarctica') or 'type' not in g or not g['type']: continue
        polys = g['arcs'] if g['type'] == 'MultiPolygon' else [g['arcs']]
        for poly in polys:
            r = []
            for i in poly[0]:
                s = arcs[i] if i >= 0 else arcs[~i][::-1]; r += s if not r else s[1:]
            a, b, c, d = box(r)
            if island((a+c)/2, (b+d)/2) or area(r) < small: continue
            if clip and (c < clip[0] or a > clip[2] or d < clip[1] or b > clip[3]): continue
            s = dp(r, eps)
            if len(s) > 3: out.append(enc(s))
    return out
w = sys.argv[2]
data = {'vn': vn, 'isl': seen, 'asia': countries(w+'/countries-50m.json', .03, (90, -12, 145, 45), .004), 'world': countries(w+'/countries-110m.json', .15, None, .3)}
json.dump(data, open('bando-geo.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(vn), len(seen), len(data['asia']), len(data['world']))
