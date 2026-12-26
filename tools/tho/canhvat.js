// Luỹ tre làng, cây đổi theo mùa (bàng, phượng), lá rơi, hoa bay, đom đóm
import * as T from "three";
import { rnd } from "./chung.js";
import { MUA, LA } from "./mua.js";
const V = (x, y, z) => new T.Vector3(x, y, z);
const chon = (a) => a[(rnd() * a.length) | 0];
const laG = () => { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0, 0.5, 0.45, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, -0.5, 0.45, 0], 3)); g.computeVertexNormals(); return g; };

export function luyTre({ S, inst, tube, M }) {
  const than = M({ color: 0x8a9a3a, roughness: 0.55 }), thanVang = M({ color: 0xb59a45, roughness: 0.55 }), la = [], dot = [];
  const khom = (x, z, to = 1) => { for (let i = 0; i < 11; i++) { const a = rnd() * 6.28, r = rnd() * 0.9, bx = x + Math.cos(a) * r, bz = z + Math.sin(a) * r, h = (6 + rnd() * 3.5) * to, ng = 0.5 + rnd() * 1.3;
      const c = new T.CatmullRomCurve3([V(bx, 0, bz), V(bx + Math.cos(a) * ng * 0.15, h * 0.45, bz + Math.sin(a) * ng * 0.15), V(bx + Math.cos(a) * ng * 0.55, h * 0.82, bz + Math.sin(a) * ng * 0.55), V(bx + Math.cos(a) * ng * 1.5, h * 0.93, bz + Math.sin(a) * ng * 1.5)]);
      tube(c.points.map((p) => p.toArray()), 0.055, 0.012, rnd() < 0.25 ? thanVang : than, S, 9, 5);
      for (let k = 1; k < 9; k++) dot.push({ p: c.getPointAt(k / 10), s: [1 - k * 0.09, 1, 1 - k * 0.09] });
      for (let k = 0; k < 48; k++) { const t = 0.2 + rnd() * 0.8, p = c.getPointAt(t).add(V(rnd() - 0.5, rnd() * 0.5 - 0.3, rnd() - 0.5)); const l = 0.5 + rnd() * 0.35; la.push({ p, r: [1.6 + rnd() * 1.4, rnd() * 6.28, rnd() - 0.5], s: [l * 0.3, l, 1], c: chon(LA.tre) }); } } };
  // hai rặng tre hai bên: hai hàng so le, chạy dài từ sau hậu đường tới quá ao
  for (const s of [-1, 1]) for (const [hang, k] of [[15.4, 1], [18.2, 1.2]]) for (let z = -34 + (k > 1 ? 1.7 : 0); z <= 48; z += 3.5) khom(s * (hang + rnd() * 1.2), z + rnd(), k);
  for (let x = -13; x <= 13; x += 3.6) khom(x + rnd(), -27.5 - rnd() * 2, 1.15);
  inst(laG(), M({ color: 0xffffff, roughness: 0.7, side: T.DoubleSide }), la, false);
  inst(new T.CylinderGeometry(0.062, 0.062, 0.035, 6), M({ color: 0x5f6a28, roughness: 0.6 }), dot, false);
}

export function cayMua({ S, inst, tube, M, wood }) {
  const la = [], hoa = [];
  const tan = (list, c, r, dep, n, mau, co) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.28, q = Math.sqrt(rnd()) * r, s = co * (0.7 + rnd() * 0.6); list.push({ p: V(c.x + Math.cos(a) * q, c.y + (rnd() - 0.5) * dep, c.z + Math.sin(a) * q), r: [1.3 + rnd() * 0.7, rnd() * 6.28, rnd() - 0.5], s: [s * 0.62, s, 1], c: chon(mau) }); } };
  // bàng: tán xoè nhiều tầng; đông lá đỏ và thưa
  const bang = (x, z) => { tube([[x, 0, z], [x + 0.1, 2.4, z], [x, 4.8, z]], 0.24, 0.08, wood, S, 10, 8);
    const mau = { xuan: [0x7ab533, 0x8fc63f], ha: [0x2f6a22, 0x418028], thu: [0x8c8a26, 0xc08a20, 0x567024], dong: [0xb8321c, 0xd4561e, 0x8e2a18, 0xc98a26] }[MUA];
    for (const [y, R, so] of [[2.3, 2.3, 5], [3.5, 1.9, 5], [4.6, 1.2, 4]]) for (let i = 0; i < so; i++) { const a = (i / so) * 6.28 + y, e = V(x + Math.cos(a) * R, y + 0.35, z + Math.sin(a) * R); tube([[x, y - 0.2, z], [(x + e.x) / 2, y + 0.2, (z + e.z) / 2], e.toArray()], 0.075, 0.02, wood, S, 6, 5); tan(la, e, 0.75, 0.35, MUA === "dong" ? 55 : 100, mau, 0.27); } };
  // phượng: tán dù rộng; hè đỏ rực
  const phuong = (x, z) => { tube([[x, 0, z], [x - 0.15, 1.6, z], [x, 2.8, z]], 0.26, 0.17, wood, S, 8, 8);
    for (let i = 0; i < 7; i++) { const a = i * 0.9, R = i ? 2.2 : 0, e = V(x + Math.cos(a) * R, i ? 4.4 : 5, z + Math.sin(a) * R); tube([[x, 2.6, z], [(x + e.x) / 2, 4.1, (z + e.z) / 2], e.toArray()], 0.11, 0.025, wood, S, 7, 5);
      tan(la, e, 1.35, 0.55, MUA === "dong" ? 45 : MUA === "ha" ? 90 : 170, MUA === "thu" ? [0x8a9a30, 0xb0a234] : [0x4a7c28, 0x5e9030], 0.2);
      if (MUA === "ha") tan(hoa, V(e.x, e.y + 0.25, e.z), 1.25, 0.35, 120, [0xe0301a, 0xf2521c, 0xc81a10], 0.2); } };
  bang(-14.2, 31.5); phuong(14.2, 31.5);
  for (const s of [-1, 1]) [-12.8, -17.3, -21.8].forEach((z, i) => ((i + (s > 0 ? 1 : 0)) % 2 ? phuong : bang)(s * 10.3, z));
  const m = M({ color: 0xffffff, roughness: 0.7, side: T.DoubleSide });
  inst(laG(), m, la, false); if (hoa.length) inst(laG(), m, hoa, false);
}

export function bayBay({ S }) { // thêm sau khi gộp hình, vì chuyển động
  const mau = { xuan: [0xf6a5b8, 0xffd0da, 0xffffff], ha: [], thu: [0xd9a020, 0xc2721c, 0xa8a030], dong: [0xb8321c, 0xd4561e, 0xb98a2a] }[MUA];
  const N = mau.length ? 90 : 0, o = new T.Object3D(), c = new T.Color();
  const la = new T.InstancedMesh(laG(), new T.MeshStandardMaterial({ color: 0xffffff, side: T.DoubleSide }), Math.max(1, N)); la.count = N; la.frustumCulled = false; S.add(la);
  const hat = Array.from({ length: N }, (_, i) => { la.setColorAt(i, c.setHex(chon(mau))); return { x: (Math.random() - 0.5) * 26, y: Math.random() * 6, z: -2 + Math.random() * 34, p: Math.random() * 6.28 }; });
  const dd = new Float32Array(60 * 3), goc = Array.from({ length: 60 }, () => [(Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 8), 0.4 + Math.random() * 2.2, 2 + Math.random() * 38, Math.random() * 6.28]);
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(dd, 3));
  const dom = new T.Points(g, new T.PointsMaterial({ color: 0xe8ff7a, size: 0.09, transparent: true, depthWrite: false })); dom.visible = false; dom.frustumCulled = false; S.add(dom);
  return (dt, now, dem) => {
    hat.forEach((h, i) => { h.y -= dt * 0.45; if (h.y < 0.05) { h.y = 4 + Math.random() * 3; h.x = (Math.random() - 0.5) * 26; h.z = -2 + Math.random() * 34; }
      // không rơi xuyên mái nhà
      o.position.set(h.x + Math.sin(now * 0.9 + h.p) * 0.5, h.y, h.z); o.visible = true; o.rotation.set(now * 1.3 + h.p, h.p, Math.sin(now + h.p)); o.scale.setScalar(h.z < 7 && Math.abs(h.x) < 11 ? 0 : 0.1); o.updateMatrix(); la.setMatrixAt(i, o.matrix); });
    if (N) la.instanceMatrix.needsUpdate = true;
    dom.visible = dem;
    if (dem) { goc.forEach(([x, y, z, p], i) => { dd[i * 3] = x + Math.sin(now * 0.6 + p) * 0.8; dd[i * 3 + 1] = y + Math.sin(now * 0.9 + p * 2) * 0.35; dd[i * 3 + 2] = z + Math.cos(now * 0.5 + p) * 0.8; }); g.attributes.position.needsUpdate = true; dom.material.opacity = 0.65 + 0.35 * Math.sin(now * 3); }
  };
}
