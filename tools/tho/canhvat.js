// Luỹ tre làng, lá rơi, hoa bay, đom đóm
import * as T from "three";
import { rnd } from "./chung.js";
import { MUA, LA } from "./mua.js";
import { leafAtlas } from "./cay3d_lay.js";
const V = (x, y, z) => new T.Vector3(x, y, z);
const chon = (a) => a[(rnd() * a.length) | 0];
// lá: đúng hình lá của Cây 3D (thoi bo tròn, có gân), cắt theo nền trong suốt
export const laG = (rong = 1, cao = 1) => { const g = new T.PlaneGeometry(rong, cao); g.translate(0, cao / 2, 0); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) * 190 + 33) / 512, (u.getY(i) * 236 + 266) / 512); return g; };
let anh = null;
export const laMat = (o) => { if (!anh) { anh = new T.CanvasTexture(leafAtlas()); anh.colorSpace = T.SRGBColorSpace; anh.anisotropy = 4; } return new T.MeshStandardMaterial(Object.assign({ map: anh, alphaTest: 0.45, side: T.DoubleSide, roughness: 0.7 }, o)); };

// lá tre: hình mác nhọn, gân giữa và các sọc gân chạy song song
function matTre() {
  const c = document.createElement("canvas"); c.width = 128; c.height = 512; const g = c.getContext("2d");
  const vien = (k) => { g.moveTo(64, 508); g.bezierCurveTo(64 - 80 * k, 400, 64 - 62 * k, 190, 64, 4); };
  const vienP = (k) => { g.moveTo(64, 508); g.bezierCurveTo(64 + 80 * k, 400, 64 + 62 * k, 190, 64, 4); };
  g.fillStyle = "#e4e8d8"; g.beginPath(); vien(1); g.bezierCurveTo(126, 190, 144, 400, 64, 508); g.fill();
  g.lineWidth = 4; g.strokeStyle = "#8f9a78";
  for (const k of [0.28, 0.52, 0.76]) { g.beginPath(); vien(k); vienP(k); g.stroke(); }
  g.lineWidth = 7; g.strokeStyle = "#ffffff"; g.beginPath(); g.moveTo(64, 508); g.lineTo(64, 30); g.stroke();
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return new T.MeshStandardMaterial({ map: t, alphaTest: 0.4, side: T.DoubleSide, roughness: 0.65 });
}

export function luyTre({ S, inst, tube, M }) {
  const than = M({ color: 0x8a9a3a, roughness: 0.55 }), thanVang = M({ color: 0xb59a45, roughness: 0.55 }), la = [], dot = [];
  const khom = (x, z, to = 1) => { for (let i = 0; i < 11; i++) { const a = rnd() * 6.28, r = rnd() * 0.9, bx = x + Math.cos(a) * r, bz = z + Math.sin(a) * r, h = (6 + rnd() * 3.5) * to, ng = 0.5 + rnd() * 1.3;
      const c = new T.CatmullRomCurve3([V(bx, 0, bz), V(bx + Math.cos(a) * ng * 0.15, h * 0.45, bz + Math.sin(a) * ng * 0.15), V(bx + Math.cos(a) * ng * 0.55, h * 0.82, bz + Math.sin(a) * ng * 0.55), V(bx + Math.cos(a) * ng * 1.5, h * 0.93, bz + Math.sin(a) * ng * 1.5)]);
      tube(c.points.map((p) => p.toArray()), 0.055, 0.012, rnd() < 0.25 ? thanVang : than, S, 9, 5);
      for (let k = 1; k < 9; k++) dot.push({ p: c.getPointAt(k / 10), s: [1 - k * 0.09, 1, 1 - k * 0.09] });
      for (let k = 0; k < 48; k++) { const t = 0.2 + rnd() * 0.8, p = c.getPointAt(t).add(V(rnd() - 0.5, rnd() * 0.5 - 0.3, rnd() - 0.5)); const l = 0.5 + rnd() * 0.35; la.push({ p, r: [1.6 + rnd() * 1.4, rnd() * 6.28, rnd() - 0.5], s: [l * 0.24, l * 1.08, 1], c: chon(LA.tre) }); } } };
  // hai rặng tre hai bên: hai hàng so le, chạy dài từ sau hậu đường tới quá ao
  for (const s of [-1, 1]) for (const [hang, k] of [[18.2, 1.2]]) for (let z = -34 + (k > 1 ? 1.7 : 0); z <= 48; z += 3.5) khom(s * (hang + rnd() * 1.2), z + rnd(), k);
  for (let x = -13; x <= 13; x += 3.6) khom(x + rnd(), -27.5 - rnd() * 2, 1.15);
  inst(new T.PlaneGeometry(1, 1).translate(0, 0.5, 0), matTre(), la, false);
  inst(new T.CylinderGeometry(0.062, 0.062, 0.035, 6), M({ color: 0x5f6a28, roughness: 0.6 }), dot, false);
}

export function bayBay({ S }) { // thêm sau khi gộp hình, vì chuyển động
  const mau = { xuan: [0xf6a5b8, 0xffd0da, 0xffffff], ha: [], thu: [0xd9a020, 0xc2721c, 0xa8a030], dong: [0xb8321c, 0xd4561e, 0xb98a2a] }[MUA];
  const N = 0, o = new T.Object3D(), c = new T.Color();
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
