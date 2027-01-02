/*MOD:dongchay*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP && GP.ui; if (!U || !U.pages || !G.document) return;
  var P = U.pages, esc = U.esc, flat = P["so-do"]; if (!flat) return;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  var mode = "3d", keep = { root: "", sel: "", scope: "" }, lib = null;
  try { mode = localStorage.getItem("gp.sodo") || "3d"; } catch (e) {}
  function setMode(m) { mode = m; try { localStorage.setItem("gp.sodo", m); } catch (e) {} U.rerender(); }
  U.acts["dc-scope"] = function (el) { keep.scope = el.getAttribute("data-k"); keep.root = keep.sel = ""; U.rerender(); };
  // người nhà thuộc ngoại tộc mở ngay tab Ngoại tộc (giống sơ đồ phẳng)
  function scopeNow() { if (!keep.scope) { var v = GP.store.S.viewer, me = v && v.role === "member" && v.person_id && U.view().by[v.person_id]; if (me) keep.scope = U.dgSNoi && !U.dgSNoi(me) ? "ngoai" : "noi"; } return keep.scope || "noi"; }
  function scopeBar() { var cur = scopeNow(); return '<div class="dc-switch"><div class="seg" role="group">' + [["noi", "l.noi_toc"], ["ngoai", "l.ngoai_toc"]].map(function (x) { return '<button type="button" class="segb' + (cur === x[0] ? " on" : "") + '" aria-pressed="' + (cur === x[0]) + '" data-act="dc-scope" data-k="' + x[0] + '">' + esc(U.t(x[1])) + "</button>"; }).join("") + "</div></div>"; }
  U.acts["dc-mode"] = function (el) { setMode(el.getAttribute("data-m")); };
  var oldFocus = U.acts["dg-focus"];
  U.acts["dg-focus"] = function (el) { keep.sel = el.getAttribute("data-id"); keep.root = ""; var fp = U.view().by[keep.sel]; if (fp && U.dgSNoi) keep.scope = U.dgSNoi(fp) ? "noi" : "ngoai"; if (oldFocus) oldFocus(el); };
  function load() {
    if (G.GP3) return Promise.resolve();
    return lib || (lib = new Promise(function (ok, no) { var s = document.createElement("script"); s.src = "assets/three-gp.js"; s.onload = ok; s.onerror = function () { lib = null; s.remove(); no(); }; document.head.appendChild(s); }));
  }
  function sw() { return '<div class="dc-switch"><button type="button" class="btn small' + (mode === "3d" ? " primary" : "") + '" data-act="dc-mode" data-m="3d">' + L("🌌 Dòng chảy 3D", "🌌 3D flow", "🌌 三维长河") + '</button><button type="button" class="btn small' + (mode === "flat" ? " primary" : "") + '" data-act="dc-mode" data-m="flat">' + L("Sơ đồ phẳng", "Flat chart", "平面图") + "</button></div>"; }

  P["so-do"] = function (a) {
    if (mode === "flat") { var o = flat(a); if (o && typeof o.html === "string") { var h = o.html, i = h.indexOf('<div class="brand-bgwrap">'); o = Object.assign({}, o, { html: i >= 0 ? h.slice(i) .replace('<div class="brand-bgwrap">', '<div class="brand-bgwrap">' + sw()) : sw() + h }); } return o; }
    return { title: U.t("so_do.tieu_de"), html: "<h1>" + esc(U.t("so_do.tieu_de")) + "</h1>" + sw() + scopeBar() + '<div class="dc" id="dc"><p class="dc-info" style="padding:20px">' + L("Đang dựng cảnh 3D…", "Building 3D…", "正在生成…") + "</p></div>", after: function () {
      var box = document.getElementById("dc"); if (!box) return;
      var fail = function (e) { if (e && G.console) console.warn(e); if (!box.isConnected) return; box.innerHTML = '<p class="dc-info" style="padding:20px">' + L("Máy này chưa dựng được 3D. Hãy chọn “Sơ đồ phẳng”.", "3D is unavailable here. Choose “Flat chart”.", "无法显示三维，请选择平面图。") + "</p>"; };
      load().then(function () { if (box.isConnected) scene(box); }).catch(fail);
    } };
  };
  U.hubWrap("so-do");

  // ---------- dữ liệu: chỉ lấy từ U.view() nên luôn đúng quyền xem và đồng bộ với trang ----------
  function model() {
    var V = U.view(), noi = function (p) { return U.dgSNoi ? U.dgSNoi(p) : true; };
    var up = function (p) { return (p.cha_id && V.by[p.cha_id]) || (p.me_id && V.by[p.me_id]); };
    var ng = scopeNow() === "ngoai";
    var roots = ng ? (U.dgNgoaiRoots ? U.dgNgoaiRoots() : []) : V.list.filter(function (p) { return p.level !== "hidden" && !up(p) && noi(p) && U.famKids(p.id).length; });
    // nhánh chỉ toàn hồ sơ bị ẩn thì không vẽ, như sơ đồ phẳng (không lộ khung cây cho người không được xem)
    var role = GP.store.S.viewer && GP.store.S.viewer.role, all = role === "admin" || role === "editor";
    var shows = function (p, seen) { if (p.level !== "hidden") return true; if (seen[p.id]) return false; seen[p.id] = 1; return U.famKids(p.id).some(function (k) { return shows(k, seen); }); };
    var size = function (id, seen) { if (seen[id]) return 0; seen[id] = 1; return 1 + U.famKids(id).reduce(function (s, c) { return s + size(c.id, seen); }, 0); };
    roots = roots.map(function (p) { return { p: p, n: size(p.id, {}) }; }).sort(function (a, b) { return b.n - a.n; });
    var seenRoot = {}; roots = roots.filter(function (r) { if (seenRoot[r.p.id]) return false; U.spousesOf(r.p.id).forEach(function (s) { seenRoot[s.spouse_person_id] = 1; }); return true; });
    if (keep.sel && V.by[keep.sel] && !keep.root) { var isRoot = {}, c = V.by[keep.sel], g = 0; roots.forEach(function (r) { isRoot[r.p.id] = 1; }); while (c && !isRoot[c.id] && g++ < 60) c = up(c); if (c) keep.root = c.id; }
    var rid = roots.some(function (r) { return r.p.id === keep.root; }) ? keep.root : roots.length ? roots[0].p.id : "";
    var N = [], ix = {};
    (function add(id, parent, depth) {
      var p = V.by[id]; if (!p || ix[id] !== undefined || depth > 30) return;
      var i = ix[id] = N.length, y = p.sinh && p.sinh.nam;
      var n = { id: id, p: p, up: parent, d: depth, kids: [], name: p.level === "hidden" ? U.t("p.da_an_ten") : U.fullName(p), nu: p.gioi_tinh === "nu", yr: y || 0, m: -1 };
      n.sps = U.spousesOf(id).map(function (s) { var q = s.spouse_person_id && V.by[s.spouse_person_id]; return { id: q ? q.id : "", name: s.spouse_person_id ? U.nameOf(s.spouse_person_id) : (s.ten || U.t("p.chua_ro")), yr: (q && q.sinh && q.sinh.nam) || 0 }; });
      N.push(n);
      if (parent >= 0) { var o = N[parent], other = p.cha_id === o.id ? p.me_id : p.cha_id; o.kids.push(i); o.sps.forEach(function (s, j) { if ((s.id && s.id === other) || (!p.me_id && !o.nu && p.me_ten && s.name === p.me_ten)) n.m = j; }); }
      U.famKids(id).filter(function (k) { return all || shows(k, {}); }).sort(function (a, b) { return (a.thu_tu_con == null ? 999 : a.thu_tu_con) - (b.thu_tu_con == null ? 999 : b.thu_tu_con) || ((a.sinh && a.sinh.nam) || 0) - ((b.sinh && b.sinh.nam) || 0); }).forEach(function (k) { add(k.id, i, depth + 1); });
    })(rid, -1, 0);
    // năm ước lượng chỉ để chạy thanh thời gian, không hiển thị như năm sinh
    var known = N.filter(function (n) { return n.yr; }).map(function (n) { return n.yr - n.d * 28; }).sort(), base = known.length ? known[known.length >> 1] : new Date().getFullYear() - 28 * (N.length ? N[N.length - 1].d : 4);
    N.forEach(function (n) { n.ey = n.yr || (n.up >= 0 ? N[n.up].ey + 28 : base); });
    return { N: N, ix: ix, roots: roots, rid: rid };
  }
  function upcomingGio(M) {
    var out = [], L2 = GP.lunar; if (!GP.io || !GP.io.upcoming) return out;
    var t = new Date(), end = new Date(t.getTime() + 30 * 864e5), arr = function (d) { return [d.getDate(), d.getMonth() + 1, d.getFullYear()]; };
    var ev = GP.io.upcoming(U.view().list, arr(t), arr(end)), seen = {}, today = L2.jdFromDate.apply(null, arr(t));
    var sp = {}; M.N.forEach(function (n, i) { n.sps.forEach(function (x) { if (x.id && sp[x.id] === undefined) sp[x.id] = { i: i, who: x.name }; }); });
    ev.forEach(function (e) { if (e.loai !== "gio" || seen[e.id]) return; var i = M.ix[e.id], who = ""; if (i === undefined) { if (!sp[e.id]) return; i = sp[e.id].i; who = sp[e.id].who; } seen[e.id] = 1; out.push({ i: i, who: who, in: L2.jdFromDate.apply(null, e.ngay) - today, date: e.ngay, lunar: e.lunar }); });
    return out.sort(function (a, b) { return a.in - b.in; });
  }

  function scene(box) {
    var openSheet = function (id) { if (box.classList.contains("full")) box.dispatchEvent(new Event("dc-exit")); U.openSheet(id); };
    var T = G.GP3, M = model(), N = M.N;
    if (!N.length) { box.innerHTML = '<p class="dc-info" style="padding:20px">' + esc(U.t(scopeNow() === "ngoai" ? "dg.ngoai_trong" : "l.khong_thay")) + "</p>"; return; }
    var still = G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches, small = Math.min(G.innerWidth, G.innerHeight) < 600;
    var renderer = new T.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(G.devicePixelRatio || 1, small ? 1.5 : 2));
    var E = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    var btn = function (txt, fn, parent) { var b = E("button", "", txt); b.type = "button"; b.onclick = fn; if (parent) parent.appendChild(b); return b; };
    box.textContent = ""; box.appendChild(renderer.domElement);
    var tagBox = E("div", "dc-tags"), top = E("div", "dc-top"), panel = E("div", "dc-panel"), nm = E("h3"), info = E("p", "dc-info"), more = E("div", "dc-more"), row = E("div", "dc-row"), time = E("div", "dc-time");
    panel.append(nm, info, more, row, time); box.append(tagBox, top, panel);
    if (M.roots.length > 1) { var sel0 = E("select"); sel0.setAttribute("aria-label", L("Chọn gia đình", "Family", "选择家庭")); M.roots.forEach(function (r) { var o = E("option", "", U.fullName(r.p) + " (" + r.n + ")"); o.value = r.p.id; o.selected = r.p.id === M.rid; sel0.appendChild(o); }); sel0.onchange = function () { keep.root = sel0.value; keep.sel = ""; U.rerender(); }; top.appendChild(sel0); }
    // toàn màn hình: đưa khung ra body để không bị menu dưới che
    var home = document.createComment("dc");
    var setFull = function (on) { if (on === box.classList.contains("full")) return; if (on) { box.before(home); document.body.appendChild(box); } else if (home.parentNode) home.replaceWith(box); else box.remove(); box.classList.toggle("full", on); full.textContent = on ? "✕" : "⛶"; resize(); };
    var full = btn("⛶", function () { setFull(!box.classList.contains("full")); }, top); box.addEventListener("dc-exit", function () { setFull(false); }); full.setAttribute("aria-label", L("Toàn màn hình", "Full screen", "全屏"));

    var seed = 21, rnd = function (a, b) { seed = (seed * 16807) % 2147483647; return a + (b - a) * seed / 2147483647; };
    var maxD = Math.max.apply(null, N.map(function (n) { return n.d; })) || 1;
    var weight = function (i) { var n = N[i]; return n.w || (n.w = n.kids.length ? n.kids.reduce(function (s, k) { return s + weight(k); }, 0) : 1); }; weight(0);
    var V3 = function (x, y, z) { return new T.Vector3(x, y, z || 0); }, H = 16.4, RM = Math.min(9, 3 + N[0].w * .22);
    (function place(i, a0, a1) {
      var n = N[i], a = (a0 + a1) / 2, f = n.d / maxD, r = i ? RM * Math.sin(f * 2.2) : 0;
      n.pos = V3(Math.cos(a) * r, 15 - f * H + (i ? rnd(-.4, .4) : 0), Math.sin(a) * r);
      var s = a0; n.kids.forEach(function (k) { var e = s + (a1 - a0) * N[k].w / n.w; place(k, s, e); s = e; });
    })(0, 0, Math.PI * 2);
    N.forEach(function (n, i) { n.T = i ? n.d - .9 + ((Math.atan2(n.pos.z, n.pos.x) / (Math.PI * 2) + 1) % 1) * .9 : 0; });
    var curve = function (i, j) { var b = N[i].pos, a = N[N[i].up].pos, h = a.y - b.y, jit = function () { return V3(rnd(-j, j), rnd(-j, j), rnd(-j, j)); }; return new T.CubicBezierCurve3(a, V3(a.x * 1.06, a.y - h * .55, a.z * 1.06).add(jit()), V3(b.x * 1.05, b.y + h * .6, b.z * 1.05).add(jit()), b); };

    var scn = new T.Scene(), dark = new T.Color("#030304"); scn.background = dark;
    // theme xanh trời sáng: nền trời, đường và đốm đổi sang màu đậm (không cộng sáng)
    var day = false, isDay = function () { return document.documentElement.getAttribute("data-theme") === "troi"; };
    var dayC = document.createElement("canvas"); dayC.width = 16; dayC.height = 256;
    var dx = dayC.getContext("2d"), dgr = dx.createLinearGradient(0, 0, 0, 256); dgr.addColorStop(0, "#6fb2f0"); dgr.addColorStop(.5, "#b7dbfa"); dgr.addColorStop(1, "#fff3dc"); dx.fillStyle = dgr; dx.fillRect(0, 0, 16, 256);
    var daySky = new T.CanvasTexture(dayC); if (T.SRGBColorSpace) daySky.colorSpace = T.SRGBColorSpace;
    var DAY = { "#fff": "#1563ba", "#ffffff": "#1563ba", "#ffd27a": "#d17c00", "#6fd8ff": "#00849c", "#c9a86a": "#b08d48", "#ff7a1f": "#e2500a" };
    // bảng màu chuyển sắc theo độ cao (đời): [nền tối], [nền sáng]
    var PALS = [
      { n: ["Cực quang", "Aurora", "极光"], d: ["#ff3df2", "#8b5cff", "#1fd8ff", "#38ffb0"], l: ["#c4129e", "#5b2fe0", "#0670d6", "#008f6e"] },
      { n: ["Hoàng hôn", "Sunset", "晚霞"], d: ["#ffd23f", "#ff7a3d", "#ff3d81", "#a45cff"], l: ["#c98200", "#e0501a", "#d0146a", "#6a2bc9"] },
      { n: ["Vàng cổ", "Classic", "古金"] },
      { n: ["Sen hồng", "Lotus", "荷花"], d: ["#3dffa8", "#d8ff9a", "#ffb3d9", "#ff4fa0"], l: ["#0b8a58", "#5f8a12", "#c2458c", "#c0105f"] },
      { n: ["Ngọc bích", "Jade", "碧玉"], d: ["#c8ff4d", "#3dff9e", "#00e5c7", "#2aa8ff"], l: ["#5e8a00", "#008a4b", "#007d78", "#0a63b0"] },
      { n: ["Lửa thiêng", "Sacred fire", "圣火"], d: ["#ff2d2d", "#ff6a00", "#ffae00", "#ffe96b"], l: ["#a80f0f", "#c84a00", "#b87400", "#8f7400"] } ];
    var pal = 0; try { pal = +localStorage.getItem("gp.dc.pal") || 0; } catch (e) {} if (!PALS[pal]) pal = 0;
    function ramp(h) { var a = day ? PALS[pal].l : PALS[pal].d, x = Math.max(0, Math.min(1, h)) * 3, i = Math.min(2, Math.floor(x)); return new T.Color(a[i]).lerp(new T.Color(a[i + 1]), x - i); }
    function ink(m, c) { m.userData.c = c; if (PALS[pal].d && m.isSpriteMaterial && (c === "#fff" || c === "#ffffff")) m.color.copy(ramp(m.userData.h)); else m.color.set(day ? DAY[c] || c : c); if (m.isSpriteMaterial) m.blending = day ? T.NormalBlending : T.AdditiveBlending; return m; }
    var tree = new T.Group(), anc = new T.Group(), cardsG = new T.Group(); scn.add(tree, anc, cardsG); anc.visible = cardsG.visible = false;
    var camera = new T.PerspectiveCamera(40, 1, .1, 400), controls = new T.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.screenSpacePanning = true; controls.zoomToCursor = true; controls.autoRotate = !still; controls.autoRotateSpeed = .6;
    var composer = new T.EffectComposer(renderer); composer.addPass(new T.RenderPass(scn, camera));
    composer.addPass(new T.UnrealBloomPass(new T.Vector2(256, 256), .42, .4, .35)); composer.addPass(new T.OutputPass());

    var now = new Date().getFullYear(), minY = Math.min.apply(null, N.map(function (n) { return n.ey; })) - 2, END = now + 30;
    var uni = { pal: { value: 0 }, c0: { value: new T.Color() }, c1: { value: new T.Color() }, c2: { value: new T.Color() }, c3: { value: new T.Color() }, day: { value: 0 }, year: { value: END }, time: { value: 0 }, grow: { value: still ? 99 : 0 }, dim: { value: 1 } };
    var silk = new T.ShaderMaterial({ uniforms: uni, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader: "attribute vec2 a;attribute float yr,hh;varying vec2 v;varying float b,k;void main(){v=a;b=yr;k=hh;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "uniform float time,grow,dim,year,day,pal;uniform vec3 c0,c1,c2,c3;varying vec2 v;varying float b,k;void main(){if(b>year||v.x>grow)discard;float head=(1.-smoothstep(0.,.35,grow-v.x))*(1.-step(12.,grow));float born=smoothstep(0.,5.,year-b),tip=(1.-smoothstep(0.,14.,year-b))*step(1.,b);float pulse=pow(fract(v.x*.45-time*.22+v.y),14.);vec3 c=mix(vec3(1.,.82,.48),vec3(.72,.5,.24),clamp(v.x/5.,0.,1.));float al=(.032+pulse*.22+tip*.3+head*.25)*dim*mix(.25,1.,born);if(pal>.5){float x=clamp(k,0.,1.)*3.;vec3 g=x<1.?mix(c0,c1,x):x<2.?mix(c1,c2,x-1.):mix(c2,c3,x-2.);float hot=clamp(pulse+tip*.7+head,0.,1.);if(day>.5){gl_FragColor=vec4(mix(g,g*.55,hot),min(.95,al*6.5));}else{gl_FragColor=vec4(mix(g,vec3(1.),hot*.6)*(1.25+pulse*1.6+tip),min(.8,al*1.7));}return;}if(day>.5){vec3 d=mix(vec3(.05,.33,.68),vec3(.08,.5,.6),clamp(v.x/5.,0.,1.));gl_FragColor=vec4(mix(d,vec3(.82,.46,0.),clamp(pulse+tip+head,0.,1.)),min(.95,al*6.5));return;}gl_FragColor=vec4(c*(1.+pulse*1.8+tip*1.6),al);}" });
    function lines(list) {
      var pos = [], at = [], yr = [], hh = [], top = 1; list.forEach(function (s) { top = Math.max(top, s.c.v0.y, s.c.v3.y); });
      list.forEach(function (s) { var pts = s.c.getPoints(20), ph = rnd(0, 1); for (var k = 0; k < 20; k++) [k, k + 1].forEach(function (q) { pos.push(pts[q].x, pts[q].y, pts[q].z); at.push(s.t0 + (s.t1 - s.t0) * q / 20, ph); yr.push(s.y0 + (s.y1 - s.y0) * q / 20); hh.push(pts[q].y / top); }); });
      var g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("a", new T.Float32BufferAttribute(at, 2)); g.setAttribute("yr", new T.Float32BufferAttribute(yr, 1)); g.setAttribute("hh", new T.Float32BufferAttribute(hh, 1)); return new T.LineSegments(g, silk);
    }
    var strandsList = [], budget = small ? 5000 : 12000;
    N.forEach(function (n, i) { if (!i) return; var s = Math.max(1, Math.min(small ? 9 : 16, 3 + Math.ceil(n.w * .4), Math.floor(budget / N.length))); for (var k = 0; k < s; k++) strandsList.push({ c: curve(i, k ? .55 : 0), t0: N[n.up].T, t1: n.T, y0: n.ey - 16, y1: n.ey }); });
    tree.add(lines(strandsList));

    var dot = document.createElement("canvas"); dot.width = dot.height = 64;
    var dg = dot.getContext("2d"), q = dg.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, "#fff"); q.addColorStop(.25, "rgba(255,230,180,.9)"); q.addColorStop(1, "rgba(255,200,110,0)"); dg.fillStyle = q; dg.fillRect(0, 0, 64, 64);
    var map = new T.CanvasTexture(dot);
    var hiY = 1; N.forEach(function (n) { hiY = Math.max(hiY, n.pos.y); });
    var treeY = hiY;
    var glow = function (v, s, color, to) { var m = new T.Sprite(new T.SpriteMaterial({ map: map, color: color || "#fff", transparent: true, depthWrite: false, blending: T.AdditiveBlending })); m.material.userData.h = v.y / hiY; ink(m.material, color || "#fff"); m.position.copy(v); m.scale.setScalar(s); (to || tree).add(m); return m; };
    var sizes = N.map(function (n, i) { return i ? Math.max(.2, .66 - n.d * .07) : 1.4; }), dots = N.map(function (n, i) { return glow(n.pos, sizes[i]); });
    var disc = document.createElement("canvas"); disc.width = disc.height = 64;
    var kg = disc.getContext("2d"); kg.shadowColor = "rgba(10,40,80,.45)"; kg.shadowBlur = 6; kg.fillStyle = "#fff"; kg.beginPath(); kg.arc(32, 32, 24, 0, 7); kg.fill(); kg.shadowBlur = 0;
    var mapDay = new T.CanvasTexture(disc);
    var cores = N.map(function (n, i) { var m = new T.Sprite(new T.SpriteMaterial({ map: mapDay, transparent: true, depthWrite: false, depthTest: false })); m.position.copy(n.pos); m.renderOrder = 3; m.visible = false; tree.add(m); var rim = new T.Sprite(new T.SpriteMaterial({ map: mapDay, transparent: true, depthWrite: false, depthTest: false })); rim.position.copy(n.pos); rim.renderOrder = 2; rim.visible = false; tree.add(rim); m.userData.rim = rim; return m; });
    var trunks = N.map(function (n, i) { if (!i) return null; var r = Math.max(.028, Math.min(.17, .016 + .03 * Math.sqrt(n.w))); var m = new T.Mesh(new T.TubeGeometry(curve(i, 0), 24, r, 6), new T.MeshBasicMaterial({ transparent: true })); m.visible = false; tree.add(m); return m; });
    function paintDay() {
      var tint = function (h) { return PALS[pal].d ? ramp(h) : new T.Color("#8a4b08").lerp(new T.Color("#d98e04"), Math.max(0, Math.min(1, h))); };
      trunks.forEach(function (m, i) { if (m) m.material.color.copy(tint(N[i].pos.y / hiY)); });
      cores.forEach(function (m, i) { m.material.color.copy(tint(N[i].pos.y / hiY)); });
    }
    var dust = []; for (var d = 0; d < 500; d++) dust.push(rnd(-35, 35), rnd(-18, 34), rnd(-35, 35));
    var sg = new T.BufferGeometry(); sg.setAttribute("position", new T.Float32BufferAttribute(dust, 3)); var stars = new T.Points(sg, new T.PointsMaterial({ size: .07, color: "#7d6f55" })); scn.add(stars);

    var sel = [], compare = false, gio = false, ancOn = false, glass = false, lit = [], runners = [], tags = [], soon = [], candles = [], shown = END, target = END, playing = false;
    function drop(m) { m.removeFromParent(); if (!m.isSprite) { m.geometry.dispose(); m.material.dispose(); } else m.material.dispose(); }
    function clearLit() { lit.forEach(drop); lit = []; runners = []; tags = []; tagBox.textContent = ""; }
    function tag(pos, text, b) { if (tags.some(function (x) { return x[0] === pos; })) return; var e = E("div", "dc-tag" + (b ? " b" : ""), text); tagBox.appendChild(e); tags.push([pos, e]); }
    function tube(c, color, r, to) { var m = new T.Mesh(new T.TubeGeometry(c, 32, r, 6), new T.MeshBasicMaterial({ color: color })); ink(m.material, color); to.add(m); lit.push(m); var s = glow(c.v0, .6, color, to); lit.push(s); runners.push([c, s, runners.length * .17]); }
    var line = function (i) { var a = []; for (; i >= 0; i = N[i].up) a.push(i); return a; };
    var spLabel = function (n, j) { var w = n.nu ? L("Chồng", "Husband", "丈夫") : L("Vợ", "Wife", "妻"); return n.sps.length > 1 ? w + " " + (j + 1) : w; };

    function detail(i) {
      more.textContent = ""; if (i === undefined) return;
      var n = N[i], p = n.p, dl = E("dl"), pair = function (k, v) { if (v === "" || v == null) return; dl.append(E("dt", "", k), E("dd", "", String(v))); };
      var acts = E("div"); more.appendChild(acts);
      if (glass) { btn(L("Hồ sơ đầy đủ", "Full profile", "完整档案"), function () { openSheet(n.id); }, acts); return; }
      btn(L("Hồ sơ", "Profile", "档案"), function () { keep.sel = n.id; openSheet(n.id); }, acts);
      btn(L("Thẻ 3D", "3D cards", "三维卡片"), function () { setGlass(true, i); }, acts);
      pair(U.t("p.doi"), U.gen(p) || "");
      if (p.level === "full") { pair(U.t("p.sinh"), p.sinh ? U.dateTxt(p.sinh) : ""); if (p.con_song === false) pair(U.t("p.mat"), p.mat ? U.dateTxt(p.mat) : ""); }
      n.sps.forEach(function (s, j) { pair(spLabel(n, j), s.name); });
      pair(U.t("p.con"), U.childrenAll(n.id).length);
      more.appendChild(dl);
      var rel = function (label, k) { btn(label + ": " + N[k].name, function () { compare = false; choose(k); }, more); };
      if (n.up >= 0) { rel(N[n.up].nu ? U.t("p.me") : U.t("p.cha"), n.up); N[n.up].kids.forEach(function (k) { if (k !== i) rel(L("Anh chị em", "Sibling", "兄弟姐妹"), k); }); }
      n.kids.forEach(function (k) { rel(U.t("p.con"), k); });
    }
    function gioName(o) { return (o.who ? o.who + " (" + L("vợ/chồng ", "spouse of ", "配偶：") + N[o.i].name + ")" : N[o.i].name) + " · " + (o.in ? L("còn " + o.in + " ngày", "in " + o.in + " days", o.in + "天后") : L("hôm nay", "today", "今天")); }
    function describe() {
      if (gio) {
        nm.textContent = soon.length ? soon.length + " " + L("ngày giỗ trong 30 ngày tới", "memorial days in 30 days", "个忌日（30天内）") : L("30 ngày tới chưa có giỗ", "No memorial days in 30 days", "30天内无忌日");
        info.textContent = L("Quy tắc: ngày giỗ (âm lịch) rơi vào 30 ngày tính từ hôm nay. Đốm cam nhấp nháy là người có giỗ, đường cam là nhánh từ cụ tổ xuống. Giỗ của vợ, chồng hiện ở người trong dòng.", "Rule: lunar memorial day within 30 days from today. Orange pulses mark who; orange lines trace the lineage. A spouse's memorial shows on the family member.", "规则：30天内的农历忌日。橙色闪点为当事人，橙线为世系；配偶忌日显示在本族成员上。"); more.textContent = "";
        soon.forEach(function (o) { btn(gioName(o), function () { choose(o.i); }, more); });
        return;
      }
      if (!sel.length) { detail(); nm.textContent = N.length + " " + L("người", "people", "人") + " · " + (maxD + 1) + " " + L("đời", "generations", "代"); info.textContent = L("Chạm một đốm sáng để xem dòng dõi. Bấm ⛶ để vuốt xoay thoải mái.", "Tap a light to trace a lineage. ⛶ for full gestures.", "点击光点查看世系。"); return; }
      if (sel.length === 1) { var n = N[sel[0]]; nm.textContent = n.name; info.textContent = compare ? L("Chạm người thứ hai.", "Tap a second person.", "请点第二个人。") : ""; detail(sel[0]); return; }
      var A = line(sel[0]), B = line(sel[1]), c = A.filter(function (x) { return B.indexOf(x) >= 0; })[0]; detail();
      nm.textContent = N[sel[0]].name + " – " + N[sel[1]].name;
      info.textContent = L("Tổ tiên chung gần nhất: ", "Closest common ancestor: ", "最近共同祖先：") + N[c].name + " · " + L("cách lần lượt ", "distance ", "相隔 ") + (N[sel[0]].d - N[c].d) + " / " + (N[sel[1]].d - N[c].d) + L(" đời", " generations", " 代");
    }
    function light() {
      clearLit(); var on = sel.length || gio; uni.dim.value = on ? .3 : 1;
      candles.forEach(function (c) { c.visible = gio; });
      sel.forEach(function (s, k) { tag(N[s].pos, N[s].name, k); });
      if (sel.length === 2) { var other = line(sel[1]), shared = line(sel[0]).filter(function (x) { return other.indexOf(x) >= 0; })[0]; if (shared !== undefined) tag(N[shared].pos, N[shared].name); }
      sel.forEach(function (s, k) { var color = k ? "#6fd8ff" : "#ffd27a"; line(s).forEach(function (i, j) { if (N[i].up >= 0) tube(curve(i, 0), color, k ? .04 : .055, tree); var g = glow(N[i].pos, j ? .7 : 1.3, color); lit.push(g); tag(N[i].pos, N[i].name, k); }); });
      if (gio) { var drawn = {}; soon.forEach(function (o, k) { line(o.i).forEach(function (i) { if (N[i].up >= 0 && !drawn[i]) { drawn[i] = 1; tube(curve(i, 0), "#ff7a1f", .05, tree); } }); if (k < 8) { tag(N[o.i].pos, gioName(o)); tags[tags.length - 1][1].classList.add("w", "g"); } }); }
      describe();
    }
    function choose(i) {
      if (glass) { showCards(i); return; }
      gio = false; bGio.setAttribute("aria-pressed", false); setYear(now);
      sel = compare && sel.length === 1 && sel[0] !== i ? [sel[0], i] : [i]; keep.sel = N[i].id; controls.autoRotate = false; light();
    }

    // ----- tổ tiên: dùng quan hệ cha mẹ thật, kể cả bên ngoại -----
    var Q = [];
    function setAnc(id) {
      glass && setGlass(false); clearLit(); anc.children.slice().forEach(drop); ancOn = true; tree.visible = false; anc.visible = true; bAnc.setAttribute("aria-pressed", true); time.hidden = true;
      var by = U.view().by; Q = [{ id: id, g: 0, k: 0, a0: 0, a1: Math.PI * 2, role: L("Người đang xem", "Selected", "本人"), from: null }];
      for (var x = 0; x < Q.length; x++) { var c = Q[x], p = by[c.id]; if (!p || c.g >= 8) continue; var ps = [[p.cha_id, "Cha"], [p.me_id, "Mẹ"]].filter(function (v) { return v[0] && by[v[0]]; }); ps.forEach(function (v, k) { var w = (c.a1 - c.a0) / ps.length; Q.push({ id: v[0], g: c.g + 1, k: c.k * 2 + (v[1] === "Mẹ" ? 1 : 0), a0: c.a0 + w * k, a1: c.a0 + w * (k + 1), from: c, step: v[1] }); }); }
      Q.forEach(function (n) { n.pos = V3(0, 0, 0); });
      uni.dim.value = 1; uni.grow.value = still ? 99 : 0;
      Q.forEach(function (n) { tag(n.pos, (n.step ? n.step + ": " : "") + U.nameOf(n.id), n.step === "Mẹ"); tags[tags.length - 1][1].classList.add("w"); });
      gens.min = 1; gens.max = 8; gens.value = 8; gout.textContent = L("Đời trên: ", "Up: ", "上溯 ") + 8; gbar.hidden = false; showGen(8);
      nm.textContent = L("Tổ tiên của ", "Ancestors of ", "祖先：") + U.nameOf(id); info.textContent = (Q.length - 1) + " " + (day ? L("tổ tiên đã ghi trong 8 đời (tối đa 510). Đốm đậm là người đã ghi, chạm để đi tiếp; đốm vàng nâu là chưa rõ.", "recorded ancestors in 8 generations (510 at most). Bold dots are recorded, tap one; tan ones are unknown.", "位已记载的祖先（8代最多510位）。深色点为已记载，棕黄色为未知。") : L("tổ tiên đã ghi trong 8 đời (tối đa 510). Đốm đậm là người đã ghi, chạm để đi tiếp; đốm vàng mờ là chưa rõ.", "recorded ancestors in 8 generations (510 at most). Bright dots are recorded, tap one; dim gold ones are unknown.", "位已记载的祖先（8代最多510位）。亮点为已记载，暗金色为未知。"));
      picker(id); controls.autoRotate = !still; if (G.innerWidth < 1100) setFull(true); frame();
    }
    function group(k) { return U.view().list.filter(function (p) { return p.level !== "hidden" && (!U.dgSNoi || (U.dgSNoi(p) ? "noi" : "ngoai") === k); }).sort(function (a, b) { return (+U.gen(a) || 99) - (+U.gen(b) || 99) || U.fullName(a).localeCompare(U.fullName(b), "vi"); }); }
    function picker(id, scope) {
      var me = U.view().by[id]; ancScope = scope || (me && U.dgSNoi && !U.dgSNoi(me) ? "ngoai" : "noi"); more.textContent = "";
      var tabs = E("div"), list = group(ancScope), pick = E("select"); more.appendChild(tabs);
      [["noi", "l.noi_toc"], ["ngoai", "l.ngoai_toc"]].forEach(function (x) {
        var b = btn(U.t(x[1]), function () {
          // chuyển nhóm: mở người có nhiều đời tổ tiên nhất trong nhóm đó
          var by = U.view().by, memo = {}, depth = function (i, k) { var p = by[i]; if (!p || k > 8) return 0; if (memo[i] != null) return memo[i]; return memo[i] = Math.max(p.cha_id && by[p.cha_id] ? 1 + depth(p.cha_id, k + 1) : 0, p.me_id && by[p.me_id] ? 1 + depth(p.me_id, k + 1) : 0); };
          var best = group(x[0]).sort(function (a, c) { return depth(c.id, 0) - depth(a.id, 0); })[0];
          if (best) setAnc(best.id); else { picker(id, x[0]); frame(); }
        }, tabs);
        b.setAttribute("aria-pressed", ancScope === x[0]);
      });
      pick.className = "dc-pick"; pick.setAttribute("aria-label", L("Chọn người", "Choose a person", "选择人物"));
      var first = E("option", "", list.length ? L("Chọn người để xem tổ tiên…", "Choose a person…", "选择人物…") : U.t(ancScope === "ngoai" ? "dg.ngoai_trong" : "l.khong_thay")); first.value = ""; pick.appendChild(first);
      list.forEach(function (p) { var g = U.gen(p), o = E("option", "", U.fullName(p) + (g ? " · " + U.t("p.doi") + " " + g : "")); o.value = p.id; o.selected = p.id === id; pick.appendChild(o); });
      pick.onchange = function () { if (pick.value) setAnc(pick.value); }; more.appendChild(pick);
      btn(L("Hồ sơ", "Profile", "档案"), function () { openSheet(id); }, tabs);
    }
    function endAnc() { if (!ancOn) return; ancOn = false; gbar.hidden = true; clearLit(); anc.visible = false; tree.visible = true; bAnc.setAttribute("aria-pressed", false); time.hidden = false; uni.grow.value = 99; frame(); }

    // ----- thẻ 3D theo từng gia đình -----
    var cards = new Map(), links = [], span = 4, SC = ["#e0527a", "#9d4edd", "#d9822b", "#2a9d8f"], TINT = ["#4f6bff", "#8a5cf6", "#0fa3a3", "#e0793a"];
    cardsG.add(new T.HemisphereLight("#ffffff", "#9fb0d8", 2.2));
    var sc = document.createElement("canvas"); sc.width = 16; sc.height = 256; var sg2 = sc.getContext("2d"), gr = sg2.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#eef3fb"); gr.addColorStop(1, "#cfd9f1"); sg2.fillStyle = gr; sg2.fillRect(0, 0, 16, 256);
    var sky = new T.CanvasTexture(sc); sky.colorSpace = T.SRGBColorSpace;
    [3, 6, 9].forEach(function (r) { var m = new T.Mesh(new T.RingGeometry(r, r + .025, 96), new T.MeshBasicMaterial({ color: "#8fa2d6" })); m.rotation.x = -Math.PI / 2; m.position.y = -4.6; cardsG.add(m); });
    function makeCard(key) {
      var sp = key.indexOf("s:") === 0, part = key.split(":"), i = +part[1], n = N[i], j = +part[2], who = sp ? n.sps[j] : n, col = sp ? SC[j % 4] : TINT[n.d % 4];
      var c = document.createElement("canvas"); c.width = 300; c.height = 420; var g = c.getContext("2d");
      g.beginPath(); if (g.roundRect) g.roundRect(6, 6, 288, 408, 32); else g.rect(6, 6, 288, 408); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 10; g.strokeStyle = col; g.stroke();
      var words = who.name.trim().split(/\s+/); g.textAlign = "center"; g.fillStyle = col; g.beginPath(); g.arc(150, 82, 46, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = "700 48px serif"; g.fillText(words[words.length - 1].charAt(0), 150, 99);
      g.fillStyle = "#18213d"; g.font = "700 42px serif"; g.fillText(words.slice(0, -1).join(" "), 150, 190, 268); g.font = "700 54px serif"; g.fillText(words[words.length - 1], 150, 254, 268);
      g.font = "600 34px sans-serif"; g.globalAlpha = .75; if (who.yr) g.fillText(L("sinh ", "b. ", "生 ") + who.yr, 150, 320, 268);
      var g0 = sp ? "" : U.gen(n.p), vi = L("vi", "en", "zh") === "vi";
      var line2 = sp ? (vi && n.sps.length > 1 && j < 4 ? (n.nu ? "chồng " : "vợ ") + ["cả", "hai", "ba", "tư"][j] : spLabel(n, j).toLowerCase()) : (g0 ? L("đời", "gen.", "第") + " " + g0 : "") + (n.kids.length ? (g0 ? " · " : "") + n.kids.length + L(" con", " children", "子女") : "");
      g.fillText(line2, 150, 366, 268);
      var par = !sp && n.up >= 0 && N[n.up].sps.length > 1 && n.m >= 0 ? N[n.up] : null;
      if (par) { g.globalAlpha = 1; g.fillStyle = SC[n.m % 4]; g.font = "600 29px sans-serif"; g.fillText((par.nu ? L("con ông ", "child of ", "父：") : L("con bà ", "child of ", "母：")) + par.sps[n.m].name.trim().split(/\s+/).pop(), 150, 400, 268); }
      var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
      var o = new T.Group(); o.add(new T.Mesh(new T.BoxGeometry(1.44, 1.98, .1), new T.MeshPhysicalMaterial({ color: "#ffffff", roughness: .1, transparent: true, opacity: .4, clearcoat: 1 })));
      var face = new T.Mesh(new T.PlaneGeometry(1.36, 1.9), new T.MeshBasicMaterial({ map: t, transparent: true })); face.position.z = .07; face.userData.key = key; o.add(face); o.userData.face = face; return o;
    }
    function freeCard(o) { cardsG.remove(o); o.traverse(function (m) { if (m.geometry) { m.geometry.dispose(); if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); }
    function freeLinks() { links.forEach(function (l) { drop(l.m); l.dot.removeFromParent(); l.dot.geometry.dispose(); l.dot.material.dispose(); }); links = []; }
    function showCards(a) {
      var p = N[a], want = new Map();
      // người chính ở giữa hàng, vợ/chồng xếp luân phiên phải – trái
      var couple = function (i, y, only) { var list = N[i].sps.map(function (_, j) { return j; }); if (only !== undefined) list = only >= 0 ? [only] : []; var me = "p:" + i;
        if (list.length === 1) { want.set(me, V3(-.8, y)); want.set("s:" + i + ":" + list[0], V3(.8, y)); return; }
        want.set(me, V3(0, y)); list.forEach(function (j, k) { want.set("s:" + i + ":" + j, V3((k % 2 ? 1 : -1) * 1.62 * (Math.floor(k / 2) + 1), y)); }); };
      couple(a, 0); if (p.up >= 0) couple(p.up, -3.3, p.m);
      var count = p.kids.length, per = Math.max(4, Math.min(count, 7));
      p.kids.forEach(function (c, k) { var r = Math.floor(k / per), inRow = Math.min(per, count - r * per); want.set("p:" + c, V3((k % per - (inRow - 1) / 2) * 1.56, 3.4 + r * 2.3, -r * .02)); });
      span = Math.max(3.2, Math.min(count, per) * 1.56, (p.sps.length > 1 ? p.sps.length + 1 : 2) * 1.62);
      cards.forEach(function (c, key) { if (!want.has(key)) { c.to = c.o.position.clone().multiplyScalar(1.25); c.out = true; } });
      want.forEach(function (v, key) { var c = cards.get(key); if (!c) { var o = makeCard(key), from = cards.get("p:" + a); o.position.copy(from ? from.o.position : v); o.scale.setScalar(.01); cardsG.add(o); c = { o: o }; cards.set(key, c); } c.to = v; c.out = false; });
      freeLinks();
      var add = function (curves, col, ph) { var path = new T.CurvePath(); curves.forEach(function (c) { path.add(c); }); var m = new T.Mesh(new T.TubeGeometry(path, 64, .028, 6), new T.MeshBasicMaterial({ color: col })), dt = new T.Mesh(new T.SphereGeometry(.08, 12, 10), new T.MeshBasicMaterial({ color: col })); cardsG.add(m, dt); links.push({ m: m, dot: dt, path: path, o: ph }); };
      var branch = function (x0, to, y0, col, ph, rise) { var from = V3(x0, y0, -.12), bus = V3(x0, y0 + (rise || 1.3), -.12), end = V3(to.x, to.y - .99, to.z - .12), mid = (bus.y + end.y) / 2; add([new T.LineCurve3(from, bus), new T.CubicBezierCurve3(bus, V3(x0, mid, -.12), V3(end.x, mid, end.z), end)], col, ph); };
      p.sps.forEach(function (_, j) { var s = want.get("s:" + a + ":" + j), me = want.get("p:" + a), x = (s.x + me.x) / 2; if (Math.abs(s.x - me.x) < 2) add([new T.LineCurve3(V3(x - .14, 0, -.05), V3(x + .14, 0, -.05))], SC[j % 4], 0); });
      p.kids.forEach(function (c, k) { var m = N[c].m, s = m >= 0 ? want.get("s:" + a + ":" + m) : null, me = want.get("p:" + a); branch(s ? (s.x + me.x) / 2 : me.x, want.get("p:" + c), 0, s ? SC[m % 4] : TINT[(p.d + 1) % 4], k * .23, m > 0 ? 1.55 : 1.3); });
      if (p.up >= 0) { var s = p.m >= 0 ? want.get("s:" + p.up + ":" + p.m) : null, q = want.get("p:" + p.up); branch(s ? (s.x + q.x) / 2 : q.x, want.get("p:" + a), -3.3, s ? SC[p.m % 4] : TINT[N[p.up].d % 4], .5); }
      sel = [a]; keep.sel = p.id; detail(a); nm.textContent = p.name;
      var g1 = U.gen(p.p);
      info.textContent = (g1 ? U.t("p.doi") + " " + g1 + " · " : "") + (count ? count + L(" con ở hàng trên. ", " children above. ", " 位子女在上排。") : L("Chưa ghi con. ", "No children recorded. ", "未记子女。")) + (p.sps.length > 1 ? L("Màu đường nối cho biết con của ai. ", "Line colour shows whose child. ", "连线颜色表示生母。") : "") + L("Chạm thẻ khác để đi tiếp, chạm lại thẻ đang xem để mở trang cá nhân.", "Tap another card to move, this one again for the profile.", "点其他卡片继续，再点当前卡片看档案。");
      frame();
    }
    function setGlass(on, a) {
      endAnc(); glass = on; tree.visible = true; cardsG.visible = on; uni.dim.value = 1; stars.visible = !on && !day; controls.autoRotate = !on && !still; scn.background = on ? sky : day ? daySky : dark; box.classList.toggle("kinh", on);
      bGlass.setAttribute("aria-pressed", on); bGlass.textContent = on ? "← " + L("Dòng chảy", "Flow", "长河") : L("Thẻ 3D", "3D cards", "三维卡片"); time.hidden = on; bCmp.hidden = bGio.hidden = on;
      if (on) { clearLit(); showCards(a); if (G.innerWidth < 1100) setFull(true); } else { cards.forEach(function (c) { freeCard(c.o); }); cards.clear(); freeLinks(); light(); frame(); }
    }

    var bCmp = btn(L("So hai người", "Compare", "比较"), function () { endAnc(); compare = !compare; bCmp.setAttribute("aria-pressed", compare); gio = false; bGio.setAttribute("aria-pressed", false); sel = sel.slice(0, 1); light(); }, row);
    var bAnc = btn(L("Tổ tiên", "Ancestors", "祖先"), function () { if (ancOn) { endAnc(); light(); return; } var v = GP.store.S.viewer, by = U.view().by; setAnc(sel.length && !gio ? N[sel[0]].id : v && v.person_id && by[v.person_id] ? v.person_id : N[N.length - 1].id); }, row);
    var bGio = btn(L("Sắp giỗ", "Memorials", "忌日"), function () { endAnc(); gio = !gio; bGio.setAttribute("aria-pressed", gio); sel = []; compare = false; bCmp.setAttribute("aria-pressed", false); setYear(now); light(); }, row);
    var bGlass = btn(L("Thẻ 3D", "3D cards", "三维卡片"), function () { var a = sel.length ? sel[0] : 0; gio = false; bGio.setAttribute("aria-pressed", false); setGlass(!glass, a); }, row);
    btn(L("Toàn cảnh", "Overview", "全景"), function () { if (glass) { setGlass(false); } endAnc(); sel = []; gio = compare = false; bGio.setAttribute("aria-pressed", false); bCmp.setAttribute("aria-pressed", false); setYear(now); controls.autoRotate = !still; light(); frame(); }, row);
    var play = btn("▶", function () { if (playing) { playing = false; play.textContent = "▶"; return; } sel = []; gio = false; light(); playing = true; play.textContent = "❚❚"; if (shown >= now) shown = minY; }, time);
    var range = E("input"), yv = E("output", "", String(now)); range.type = "range"; range.min = minY; range.max = now; range.value = now; range.setAttribute("aria-label", L("Năm", "Year", "年份")); time.append(range, yv);
    function setYear(y) { playing = false; play.textContent = "▶"; range.value = y; yv.textContent = y; target = y >= now ? END : y; if (y >= now) shown = END; }
    range.oninput = function () { if (sel.length || gio) { sel = []; gio = false; light(); } playing = false; play.textContent = "▶"; var y = +range.value; yv.textContent = y; if (shown > now + 14) shown = now + 14; target = y >= now ? END : y; };

    var ancH = 9, ancScope = "", ancR = 1, gNow = 0, gbar = E("div", "dc-time"), gens = E("input"), gout = E("output"); gens.type = "range"; gens.min = 0; gens.step = 1; gens.setAttribute("aria-label", L("Số đời", "Generations", "代数")); gbar.append(gens, gout); gbar.hidden = true; panel.appendChild(gbar);
    // khối đèn lồng như bản thiết kế: mỗi đời số chỗ gấp đôi (cha rồi mẹ), chỗ chưa ghi là đốm mờ
    function showGen(g) { gNow = g; anc.children.slice().forEach(drop); var list = [], slots = [], known = {}, idx = function (d, k) { return Math.pow(2, d) - 1 + k; };
      for (var d = 0; d <= g; d++) for (var k = 0; k < Math.pow(2, d); k++) { var an = (k + .5) / Math.pow(2, d) * Math.PI * 2, r = d ? 7.4 * Math.sin(d / 8 * 1.9) : 0; slots.push({ g: d, k: k, pos: V3(Math.cos(an) * r, d * 1.75, Math.sin(an) * r) }); }
      Q.forEach(function (n) { if (n.g > g) return; known[idx(n.g, n.k)] = true; n.pos.copy(slots[idx(n.g, n.k)].pos); });
      ancR = Math.max(2.5, 7.4 * Math.sin(Math.min(g / 8 * 1.9, Math.PI / 2))); ancH = g === 8 ? 18.8 : Math.max(5, g * 1.75);
      var bend = function (a, b, j) { var h = b.y - a.y, q = function () { return rnd(-j, j); }; return new T.CubicBezierCurve3(a, V3(a.x + q(), a.y + h * .6 + q(), a.z + q()), V3(b.x + q(), b.y - h * .55 + q(), b.z + q()), b); };
      var top = V3(0, 18.8, 0); hiY = 18.8;
      slots.forEach(function (n, i) { var has = known[i];
        var dotm = glow(n.pos, n.g ? Math.max(.14, .8 - n.g * .09) * (has ? 1.5 : 1) : 1.3, has ? "#ffffff" : "#c9a86a", anc); if (!has) dotm.material.opacity = .75;
        if (n.g) { var m = (n.g < 5 ? 7 : n.g < 7 ? 3 : 2) + (has ? 5 : 0), a = slots[idx(n.g - 1, n.k >> 1)].pos; for (var s = 0; s < m; s++) list.push({ c: bend(a, n.pos, s ? .45 : 0), t0: n.g - 1, t1: n.g, y0: 0, y1: 0 }); }
        if (n.g === 8) list.push({ c: bend(n.pos, top, .8), t0: 8, t1: 9, y0: 0, y1: 0 }); });
      if (g === 8) glow(top, 1.6, "#ffd27a", anc);
      if (list.length) anc.add(lines(list)); tags.forEach(function (x, i) { x[2] = Q[i] && Q[i].g > g; }); }
    gens.oninput = function () { var g = +gens.value; uni.grow.value = 99; gout.textContent = L("Đời trên: ", "Up: ", "上溯 ") + g; showGen(g); frame(); };
    // tên hiện sẵn: ưu tiên đời trên, tên nào đè nhau thì ẩn, phóng to sẽ hiện thêm
    var namesOn = true, nameBox = E("div", "dc-tags"); box.insertBefore(nameBox, top);
    var names = N.map(function (n, i) { var e = E("div", "dc-tag w nm", n.name); e.style.visibility = "hidden"; nameBox.appendChild(e); return { i: i, e: e }; }).sort(function (a, b) { return N[a.i].d - N[b.i].d || N[b.i].w - N[a.i].w; });
    var bName = btn(L("Ẩn tên", "Hide names", "隐藏姓名"), function () { namesOn = !namesOn; tagBox.style.display = namesOn ? "" : "none"; bName.textContent = namesOn ? L("Ẩn tên", "Hide names", "隐藏姓名") : L("Hiện tên", "Show names", "显示姓名"); controls.autoRotate = !still && !sel.length && !gio; }, top);
    controls.autoRotate = !still; controls.autoRotateSpeed = .45;
    function placeNames() {
      var on = namesOn && !glass && !ancOn && !sel.length && !gio, used = [], w = box.clientWidth, pw = box.classList.contains("ben") ? panel.offsetWidth + 16 : 0, limit = box.clientHeight - (pw ? 8 : panel.offsetHeight + 8);
      names.slice().sort(function (a, b) { return (b.on ? 1 : 0) - (a.on ? 1 : 0); }).forEach(function (x) { var n = N[x.i], show = false, mx = x.on ? 66 : 84, my = x.on ? 28 : 42; if (on && n.ey <= shown && uni.grow.value > n.T) { var q = screen(n.pos), px = q[0], py = q[1]; show = px > 20 && px < w - pw - 20 && py > 36 && py < limit && !used.some(function (u) { return Math.abs(u[0] - px) < mx && Math.abs(u[1] - py) < my; }); if (show) { used.push([px, py]); x.e.style.transform = "translate(" + px + "px," + py + "px) translate(-50%,7px)"; } } x.on = show; x.e.style.visibility = show ? "" : "hidden"; });
    }
    soon = upcomingGio(M); candles = []; soon.forEach(function (o) { [[3.2, "#ff7a1f"], [1.2, "#ffd27a"]].forEach(function (g) { var c = glow(N[o.i].pos, g[0], g[1]); c.userData.s = g[0]; c.material.depthTest = false; c.visible = false; candles.push(c); }); });
    function tablet() { return box.clientWidth >= 600 && Math.max(G.innerWidth, G.innerHeight) <= 1400 && G.matchMedia && G.matchMedia("(pointer: coarse)").matches; }
    function side() { var tb = tablet(); box.classList.toggle("bang", tb); var w = box.clientWidth, h = box.clientHeight, on = !tb && w >= 760 && w > h * .95; box.classList.toggle("ben", on); return on ? panel.offsetWidth + 16 : 0; }
    function offset() { var w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; var pw = side(); controls.zoomToCursor = !ancOn; camera.setViewOffset(w, h, pw / 2, pw ? -20 : w < 700 || ancOn || tablet() ? (panel.offsetHeight - 50) / 2 : 0, w, h); }
    function frame() {
      var w = box.clientWidth, h = box.clientHeight, t = Math.tan(20 * Math.PI / 180), d, pw = side(), asp = h ? (w - pw) / h : camera.aspect;
      var free = pw ? .84 : w < 700 || tablet() ? Math.max(.34, (h - panel.offsetHeight - 70) / h) : .86;
      if (ancOn) {
        var room = pw ? .86 : Math.max(.34, (h - panel.offsetHeight - 70) / h);
        d = Math.max((ancH + 3) / (2 * t * room), (ancR * 2 + 2) / (2 * t * asp)) + 2;
        controls.target.set(0, ancH / 2, 0); camera.position.set(0, ancH / 2 + d * .12, d); offset(); controls.minDistance = 5; controls.maxDistance = Math.max(d * 3, 60); controls.update(); return; }
      if (glass) { var rows = Math.max(1, Math.ceil(N[sel[0]].kids.length / 7)); d = Math.max((8.7 + 2.3 * rows) / (2 * t * free), (span + .5) / (2 * t * asp)); controls.target.set(0, .4 + (rows - 1) * 1.1, 0); camera.position.set(0, controls.target.y + .5, d); }
      else { d = Math.max(17.5 / (2 * t * free), (RM * 2 + 2) / (2 * t * asp)) + 2; controls.target.set(0, 6.8, 0); camera.position.set(0, 6.8 + d * .1, d); }
      offset(); controls.minDistance = 5; controls.maxDistance = d * 1.8; controls.update();
    }
    function resize() { var w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); frame(); }
    var down, v = V3(0, 0, 0), screen = function (p) { v.copy(p).project(camera); return [(v.x + 1) / 2 * box.clientWidth, (1 - v.y) / 2 * box.clientHeight]; };
    renderer.domElement.addEventListener("pointerdown", function (e) { down = [e.clientX, e.clientY]; });
    renderer.domElement.addEventListener("pointerup", function (e) {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 14) return;
      var r = box.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (glass) { var ray = new T.Raycaster(); ray.setFromCamera(new T.Vector2(x / r.width * 2 - 1, 1 - y / r.height * 2), camera); var faces = []; cards.forEach(function (c) { if (!c.out) faces.push(c.o.userData.face); }); var h = ray.intersectObjects(faces)[0]; if (!h) return; var k = h.object.userData.key.split(":"); if (k[0] === "p") { if (+k[1] === sel[0]) openSheet(N[+k[1]].id); else showCards(+k[1]); } else { var s = N[+k[1]].sps[+k[2]]; if (s.id) openSheet(s.id); else info.textContent = s.name + L(": mới chỉ ghi tên, chưa có trang cá nhân.", ": only a name is recorded, no profile yet.", "：仅记录姓名，尚无档案。"); } return; }
      var best = -1, bd = 34, list = ancOn ? Q : N; list.forEach(function (n, i) { if (!ancOn && n.ey > shown) return; var s = screen(n.pos), d = Math.hypot(s[0] - x, s[1] - y); if (d < bd) { bd = d; best = i; } });
      if (best < 0 && !ancOn) names.forEach(function (n) { var q = n.e.getBoundingClientRect(); if (n.e.style.visibility !== "hidden" && e.clientX >= q.left && e.clientX <= q.right && e.clientY >= q.top && e.clientY <= q.bottom) best = n.i; });
      if (best < 0) return; if (ancOn) setAnc(Q[best].id); else choose(best);
    });
    var ro = G.ResizeObserver ? new ResizeObserver(resize) : null; if (ro) ro.observe(box);
    var po = G.ResizeObserver ? new ResizeObserver(offset) : null; if (po) po.observe(panel);
    var clock = new T.Clock(), seenOn = true, io = G.IntersectionObserver ? new IntersectionObserver(function (es) { seenOn = es[es.length - 1].isIntersecting; }) : null; if (io) io.observe(box);
    function stop() { renderer.setAnimationLoop(null); ro && ro.disconnect(); po && po.disconnect(); io && io.disconnect(); controls.dispose(); scn.traverse(function (m) { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); }); composer.dispose(); renderer.dispose(); renderer.forceContextLoss(); }
    function skin() {
      day = isDay(); box.classList.toggle("sang", day); uni.day.value = day ? 1 : 0; silk.blending = day ? T.NormalBlending : T.AdditiveBlending;
      scn.background = glass ? sky : day ? daySky : dark; stars.visible = !glass && !day;
      uni.pal.value = PALS[pal].d ? 1 : 0; if (PALS[pal].d) [0, 1, 2, 3].forEach(function (i) { uni["c" + i].value.set((day ? PALS[pal].l : PALS[pal].d)[i]); });
      scn.traverse(function (o) { if (o.material && o.material.userData.c) ink(o.material, o.material.userData.c); });
      if (day) paintDay();
    }
    var bPal = btn("", function () { pal = (pal + 1) % PALS.length; try { localStorage.setItem("gp.dc.pal", pal); } catch (e) {} skin(); palText(); }, top);
    var bReplay = btn("↻ " + L("Chạy lại", "Replay", "重播"), function () {
      setYear(now); uni.grow.value = 0; if (!ancOn && !glass) { controls.autoRotate = !still && !sel.length; frame(); } else if (ancOn) frame();
    }, top); bReplay.className = "dc-replay";
    function palText() { var n = PALS[pal].n; bPal.textContent = "🎨 " + L(n[0], n[1], n[2]); }
    palText();
    var bFold = btn("▾", function () { var f = panel.classList.toggle("gon"); bFold.textContent = f ? "▴" : "▾"; bFold.setAttribute("aria-expanded", !f); offset(); frame(); }, panel);
    panel.insertBefore(bFold, nm); bFold.className = "dc-fold"; bFold.setAttribute("aria-label", L("Thu gọn bảng", "Collapse panel", "收起面板")); bFold.setAttribute("aria-expanded", true);
    skin();
    resize();
    var at = keep.sel && M.ix[keep.sel] !== undefined ? M.ix[keep.sel] : -1; if (at >= 0) choose(at); else light();
    renderer.setAnimationLoop(function () {
      if (box.classList.contains("full") && !home.isConnected) { box.remove(); stop(); return; }
      if (!box.isConnected) { stop(); return; }
      var dt = Math.min(clock.getDelta(), .1), t = clock.elapsedTime; if (!seenOn) return;
      if (isDay() !== day) skin();
      uni.time.value = still ? 0 : t; uni.grow.value = Math.min(99, uni.grow.value + dt * (ancOn ? 1.5 : .95));
      if (playing) { shown += dt * 16; var y = Math.min(now, Math.floor(shown)); range.value = y; yv.textContent = y; if (shown >= now + 14) { playing = false; shown = target = END; play.textContent = "▶"; } }
      else shown = still ? target : shown + (target - shown) * Math.min(1, dt * 2.5);
      uni.year.value = shown;
      var fade = sel.length || gio ? .3 : 1, ss = T.MathUtils.smoothstep;
      dots.forEach(function (d, i) { var k = ss(shown - N[i].ey, -3, 9), a = ss(uni.grow.value - N[i].T, -.1, .7), flash = i ? 4 * k * (1 - k) + a * (1 - a) * 1.6 : 0; d.visible = k * a > .001; d.material.opacity = fade * k * a; d.scale.setScalar(sizes[i] * (.3 + .7 * k * a + flash * .8)); });
      trunks.forEach(function (m, i) { var on = day && !glass && uni.grow.value > N[i].T && N[i].ey <= shown; if (m) { m.visible = on; m.material.opacity = sel.length || gio ? .28 : 1; } var on0 = day && !glass && uni.grow.value > N[i].T - .1 && N[i].ey <= shown; cores[i].visible = on0; cores[i].material.opacity = sel.length || gio ? .4 : 1; var cs = Math.max(.34, sizes[i] * .7), rim = cores[i].userData.rim; cores[i].scale.setScalar(cs); rim.visible = on0; rim.material.opacity = cores[i].material.opacity; rim.scale.setScalar(cs * 1.55); if (day) dots[i].visible = false; });
      candles.forEach(function (c, i) { c.scale.setScalar(c.userData.s * (still ? 1 : 1 + Math.sin(t * 4 + (i >> 1) * 2) * .28)); });
      runners.forEach(function (r) { r[0].getPoint(still ? .5 : (t * .45 + r[2]) % 1, r[1].position); });
      if (glass) { var e = 1 - Math.exp(-dt * 6); cards.forEach(function (c, key) { c.o.position.lerp(c.to, e); c.o.scale.setScalar(c.o.scale.x + ((c.out ? 0 : 1) - c.o.scale.x) * e); if (c.out && c.o.scale.x < .04) { freeCard(c.o); cards.delete(key); } }); var ready = true; cards.forEach(function (c) { if (!c.out && c.o.position.distanceTo(c.to) >= .25) ready = false; }); links.forEach(function (l) { l.m.visible = l.dot.visible = ready; l.path.getPointAt(still ? .5 : (t * .4 + l.o) % 1, l.dot.position); }); }
      controls.update(); if (glass || day) renderer.render(scn, camera); else composer.render();
      placeNames();
      var used = []; tags.forEach(function (x) { var s = screen(x[0]), px = s[0], py = s[1];
        if (ancOn) { var free = !x[2] && !used.some(function (u) { return Math.abs(u[0] - px) < 90 && Math.abs(u[1] - py) < 46; }); x[1].style.visibility = free ? "" : "hidden"; if (free) used.push([px, py]); x[1].style.transform = "translate(" + px + "px," + py + "px) translate(-50%,10px)"; return; }
        var el = x[1], wd = el.offsetWidth, ht = el.offsetHeight, half = wd / 2 + 6; px = Math.min(box.clientWidth - half - (box.classList.contains("ben") ? panel.offsetWidth + 16 : 0), Math.max(half, px));
        // chỗ đang dùng được giữ lại để tên không nhảy qua lại; tên đang ẩn cần dư thêm khoảng trống mới hiện lại
        var gap = x[3] === null ? 8 : 2, fits = function (dy) { var t = py + 8 + dy; return !used.some(function (u) { return Math.abs(u[0] - px) < (u[2] + wd) / 2 + gap && t < u[1] + u[3] + gap && u[1] < t + ht + gap; }); };
        var tries = [x[3] || 0, 0, -ht - 18, ht + 4, -2 * ht - 22, 2 * ht + 8], dy = null; for (var k = 0; k < tries.length; k++) if (fits(tries[k])) { dy = tries[k]; break; }
        x[3] = dy; el.style.visibility = dy === null ? "hidden" : ""; if (dy === null) return;
        used.push([px, py + 8 + dy, wd, ht]); el.style.transform = "translate(" + Math.round(px) + "px," + Math.round(py + dy) + "px) translate(-50%,8px)"; });
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
/*END:dongchay*/
