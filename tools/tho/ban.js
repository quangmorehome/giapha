// TỆP SINH TỰ ĐỘNG bởi gen_ban.py — sửa main.js rồi chạy lại
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { FONT, relief, gv, spiral, petal, lotus, vine, beads, border, han } from "./chung.js";
export function buildAltar(S) {
/* ---------- vật liệu ---------- */
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function canvas(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
function grain(base, dark) {
  return canvas(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const y = rnd() * h, a = 2 + rnd() * 9, f = 0.004 + rnd() * 0.012, p = rnd() * 6;
      g.strokeStyle = rnd() < 0.7 ? dark : "rgba(190,110,60,.14)"; g.lineWidth = 0.5 + rnd() * 2.2; g.beginPath();
      for (let x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin(x * f + p) * a);
      g.stroke();
    }
  });
}
const woodT = grain("#4a1c0e", "rgba(20,4,0,.45)");
const wood = new T.MeshPhysicalMaterial({ map: woodT, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.25 });
const lacq = new T.MeshPhysicalMaterial({ color: 0x6e0b08, roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.2 });
const gold = new T.MeshStandardMaterial({ color: 0xe0ad48, metalness: 1, roughness: 0.3 });
const bronze = new T.MeshStandardMaterial({ color: 0x8a5a24, metalness: 0.95, roughness: 0.34 });
const std = (c, r = 0.6, o = {}) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: r }, o));
const porcelain = new T.MeshPhysicalMaterial({ color: 0xf1efe8, roughness: 0.12, clearcoat: 1 });

function mesh(geo, mat, x = 0, y = 0, z = 0, parent = S) { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
const rbox = (w, h, d, r = 0.02) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
const lathe = (pts, seg = 48) => new T.LatheGeometry(pts.map((p) => new T.Vector2(p[0], p[1])), seg);
const ball = (r) => new T.SphereGeometry(r, 24, 18);
const cyl = (a, b, h, s = 24) => new T.CylinderGeometry(a, b, h, s);
const ring = (r, t, mat, x, y, z, p) => { const m = mesh(new T.TorusGeometry(r, t, 10, 48), mat, x, y, z, p); m.rotation.x = Math.PI / 2; return m; };
const group = (x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); S.add(g); return g; };

function plaque(w, h, tex, glowK = 0.1) { const g = group(); mesh(rbox(w, h, 0.09), gold, 0, 0, 0, g); const f = mesh(new T.PlaneGeometry(w - 0.07, h - 0.07), new T.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.15, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: glowK, envMapIntensity: 0.4 }), 0, 0, 0.047, g); f.castShadow = false; return g; }
function buildCarvings() {
  // hoành phi: 德流光 đọc từ phải sang trái
  const hp = group(0, 3.6, -1.17);
  mesh(rbox(3.12, 0.96, 0.07, 0.03), gold, 0, 0, -0.04, hp);
  hp.add(relief(3.04, 0.88, (g, W, H, U) => { border(g, 0, 0, W, H, H * 0.19); g.strokeStyle = gv(200); g.lineWidth = 5; g.strokeRect(H * 0.23, H * 0.23, W - H * 0.46, H * 0.54); ["光", "流", "德"].forEach((ch, i) => han(g, ch, W / 2 + (i - 1) * H * 0.66, H * 0.51, H * 0.49)); for (const s of [-1, 1]) { const x = W / 2 + s * H * 1.3; lotus(g, x, H / 2, H * 0.12); spiral(g, x, H * 0.34, H * 0.09, s, H * 0.035, 200, 1.5); spiral(g, x, H * 0.66, H * 0.09, -s, H * 0.035, 200, -1.5); } }, { depth: 0.085 }));
  // mặt nguyệt và mây trên đỉnh
  const top = relief(2.2, 0.55, (g, W, H) => { const cx = W / 2, cy = H * 0.62, r = H * 0.25; for (let i = -6; i <= 6; i++) { const a = -Math.PI / 2 + i * 0.29; petal(g, cx + Math.cos(a) * r * 0.9, cy + Math.sin(a) * r * 0.9, a, H * (i % 2 ? 0.24 : 0.34), H * 0.05, 200); } g.fillStyle = gv(230); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); spiral(g, cx, cy, r * 0.72, 1, r * 0.16, 110); for (const s of [-1, 1]) { vine(g, cx + s * r * 1.3, H * 0.8, cx + s * W * 0.47, H * 0.88, H * 0.11, 5); spiral(g, cx + s * r * 1.9, H * 0.6, H * 0.17, s, H * 0.07, 220, 2); } }, { cut: (q, W, H) => { q.moveTo(0, H); q.quadraticCurveTo(W * 0.28, H * 0.55, W * 0.38, H * 0.2); q.quadraticCurveTo(W / 2, -H * 0.2, W * 0.62, H * 0.2); q.quadraticCurveTo(W * 0.72, H * 0.55, W, H); }, depth: 0.07 });
  top.position.set(0, 4.34, -1.17); S.add(top);
  // câu đối: vế trên bên phải, vế dưới bên trái
  [["祖功宗德千年盛", 1.93], ["子孝孫賢萬代榮", -1.93]].forEach(([text, x]) => {
    const cd = group(x, 2.45, -1.02); mesh(rbox(0.56, 3.1, 0.07, 0.03), gold, 0, 0, -0.04, cd);
    cd.add(relief(0.5, 3.04, (g, W, H) => { border(g, 0, 0, W, H, W * 0.17); [...text].forEach((ch, i) => { const y = H * 0.1 + (i * H * 0.8) / 6; han(g, ch, W / 2, y, W * 0.52); }); }, { depth: 0.07 }));
  });
  // cửa võng chạm lộng
  const vo = relief(3.3, 1.0, (g, W, H, U) => { g.strokeStyle = gv(230); g.lineWidth = 12; g.strokeRect(4, 4, W - 8, H * 0.1); beads(g, 8, H * 0.165, W - 8, H * 0.165, H * 0.025); vine(g, 20, H * 0.31, W - 20, H * 0.31, H * 0.09, 14); lotus(g, W / 2, H * 0.37, H * 0.15); for (const s of [-1, 1]) { const x = W / 2 + s * W * 0.445; vine(g, x, H * 0.36, x, H * 0.96, H * 0.085, 4); lotus(g, x, H * 0.37, H * 0.1); vine(g, x - s * W * 0.04, H * 0.45, W / 2 + s * W * 0.14, H * 0.36, H * 0.05, 8); } }, { depth: 0.06, cut: (q, W, H) => { q.moveTo(0, 0); q.lineTo(W, 0); q.lineTo(W, H); q.lineTo(W * 0.9, H); q.bezierCurveTo(W * 0.91, H * 0.55, W * 0.8, H * 0.6, W * 0.72, H * 0.44); q.bezierCurveTo(W * 0.66, H * 0.58, W * 0.56, H * 0.38, W * 0.5, H * 0.56); q.bezierCurveTo(W * 0.44, H * 0.38, W * 0.34, H * 0.58, W * 0.28, H * 0.44); q.bezierCurveTo(W * 0.2, H * 0.6, W * 0.09, H * 0.55, W * 0.1, H); q.lineTo(0, H); q.closePath(); } });
  vo.position.set(0, 2.5, -1.07); S.add(vo);
}
function table(w, d, top, floor, z) {
  mesh(rbox(w, 0.11, d, 0.03), wood, 0, top - 0.055, z);
  mesh(rbox(w - 0.06, 0.03, 0.03), gold, 0, top - 0.115, z + d / 2 - 0.02);
  const fw = w - 0.3;
  const ap = relief(fw, 0.4, (g, W, H) => { border(g, 0, 0, W, H, H * 0.2); for (const s of [-1, 1]) { vine(g, W / 2 + s * H * 0.45, H / 2, W / 2 + s * (W / 2 - H * 0.4), H / 2, H * 0.14, 6); } g.fillStyle = "#000"; g.beginPath(); g.arc(W / 2, H / 2, H * 0.34, 0, 7); g.fill(); g.strokeStyle = gv(230); g.lineWidth = H * 0.04; g.stroke(); g.fillStyle = gv(255); g.font = H * 0.46 + "px Tho, serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("壽", W / 2, H / 2); }, { depth: 0.045 });
  ap.position.set(0, top - 0.33, z + d / 2 - 0.09); S.add(ap);
  const lh = top - 0.1 - floor;
  for (const x of [-1, 1]) for (const k of [-1, 1]) { const px = x * (w / 2 - 0.14), pz = z + k * (d / 2 - 0.13); mesh(rbox(0.17, lh, 0.17, 0.05), wood, px, floor + lh / 2, pz); for (const yy of [top - 0.56, floor + 0.3]) mesh(rbox(0.2, 0.05, 0.2, 0.02), gold, px, yy, pz); mesh(rbox(0.26, 0.13, 0.26, 0.06), gold, px, floor + 0.065, pz); }
}
const tables = () => {
table(3.9, 1.5, 0, -1.9, -0.45);
table(3.0, 0.95, -0.82, -1.9, 0.9);
};
tables(); buildCarvings();
/* ---------- bộ đồ đồng 7 món ---------- */
function leaf(len, wid, mat, p) { const s = new T.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(wid, len * 0.45, 0, len); s.quadraticCurveTo(-wid, len * 0.45, 0, 0); const m = mesh(new T.ShapeGeometry(s, 12), mat, 0, 0, 0, p); return m; }
const brassT = canvas(512, 512, (g, w, h) => { g.fillStyle = "#c8913c"; g.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(90,50,10,.07)" : "rgba(255,225,150,.06)"; g.beginPath(); g.arc(rnd() * w, rnd() * h, 1 + rnd() * 7, 0, 7); g.fill(); } });
const bumpT = canvas(1024, 256, (g, w, h) => { g.fillStyle = "#666"; g.fillRect(0, 0, w, h); g.lineCap = "round"; for (const y of [h * 0.18, h * 0.82]) { beads(g, 0, y, w, y, 7); } for (let i = 0; i < 6; i++) { const x = (i + 0.5) * (w / 6); lotus(g, x, h / 2, h * 0.2); spiral(g, x + w / 12, h / 2, h * 0.16, i % 2 ? 1 : -1, 12, 220); } });
bumpT.colorSpace = T.NoColorSpace; bumpT.wrapS = T.RepeatWrapping;
const brass = new T.MeshPhysicalMaterial({ map: brassT, metalness: 1, roughness: 0.24, clearcoat: 0.5, clearcoatRoughness: 0.15, envMapIntensity: 1.7 });
const chased = brass.clone(); chased.bumpMap = bumpT; chased.bumpScale = 6;
const tube = (pts, r0, r1, mat, g, seg = 40) => { const c = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), geo = new T.TubeGeometry(c, seg, 1, 14), P = geo.attributes.position, v = new T.Vector3(), q = new T.Vector3(); for (let i = 0; i <= seg; i++) { c.getPointAt(i / seg, q); const r = r0 + (r1 - r0) * (i / seg); for (let j = 0; j <= 14; j++) { const k = i * 15 + j; v.fromBufferAttribute(P, k).sub(q).multiplyScalar(r).add(q); P.setXYZ(k, v.x, v.y, v.z); } } return mesh(geo, mat, 0, 0, 0, g); };
// 1. đỉnh đồng, nghê chầu trên nắp
{ const g = group(0, 0, -0.45);
  mesh(rbox(0.62, 0.06, 0.4), wood, 0, 0.03, 0, g); mesh(rbox(0.54, 0.05, 0.34), gold, 0, 0.085, 0, g);
  for (let i = 0; i < 3; i++) { const a = (i * Math.PI * 2) / 3 + Math.PI / 2, c = Math.cos(a), z = Math.sin(a); tube([[c * 0.15, 0.36, z * 0.15], [c * 0.22, 0.27, z * 0.22], [c * 0.17, 0.17, z * 0.17], [c * 0.21, 0.12, z * 0.21]], 0.055, 0.028, brass, g, 20); mesh(ball(0.045), brass, c * 0.19, 0.3, z * 0.19, g); }
  mesh(lathe([[0, 0.26], [0.15, 0.27], [0.25, 0.34], [0.29, 0.44], [0.26, 0.53], [0.2, 0.58], [0.2, 0.62], [0.255, 0.65], [0.26, 0.68], [0.22, 0.69]], 96), chased, 0, 0, 0, g);
  for (const y of [0.34, 0.58, 0.66]) ring(y === 0.34 ? 0.25 : y === 0.58 ? 0.205 : 0.262, 0.012, gold, 0, y, 0, g);
  mesh(lathe([[0.23, 0.68], [0.2, 0.74], [0.13, 0.81], [0.06, 0.85], [0.06, 0.88], [0, 0.88]], 96), chased, 0, 0, 0, g);
  for (const s of [-1, 1]) { tube([[s * 0.24, 0.54, 0], [s * 0.37, 0.6, 0], [s * 0.39, 0.73, 0], [s * 0.3, 0.79, 0], [s * 0.26, 0.69, 0]], 0.036, 0.022, brass, g); mesh(ball(0.03), brass, s * 0.39, 0.73, 0, g); }
  // nghê
  mesh(ball(0.065), brass, 0, 0.93, -0.01, g).scale.set(1, 0.85, 1.25); mesh(ball(0.048), brass, 0, 1.0, 0.07, g); mesh(ball(0.026), brass, 0, 0.985, 0.115, g);
  for (const s of [-1, 1]) { mesh(new T.ConeGeometry(0.016, 0.05, 10), brass, s * 0.03, 1.052, 0.06, g).rotation.z = -s * 0.5; tube([[s * 0.04, 0.93, 0.05], [s * 0.05, 0.875, 0.09]], 0.022, 0.018, brass, g, 8); }
  tube([[0, 0.94, -0.08], [0, 1.02, -0.13], [0, 1.08, -0.08]], 0.028, 0.008, brass, g, 16);
}
// 2, 3. đôi hạc đứng trên lưng rùa
for (const s of [-1, 1]) {
  const g = group(s * 0.82, 0, -0.3); g.scale.set(s < 0 ? 1 : -1, 1, 1); // đầu hạc quay vào giữa
  mesh(rbox(0.42, 0.05, 0.28), wood, 0, 0.025, 0, g);
  mesh(new T.SphereGeometry(0.15, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), chased, -0.01, 0.07, 0, g).scale.set(1.15, 0.6, 0.85); ring(0.15, 0.014, brass, -0.01, 0.07, 0, g).scale.set(1.15, 0.85, 1);
  tube([[0.13, 0.085, 0], [0.2, 0.1, 0], [0.235, 0.15, 0]], 0.032, 0.026, brass, g, 12); mesh(ball(0.035), brass, 0.245, 0.16, 0, g).scale.set(1.3, 0.9, 1);
  for (const [a, c] of [[0.1, 0.11], [-0.1, 0.11], [0.1, -0.11], [-0.1, -0.11]]) mesh(ball(0.035), brass, a, 0.07, c, g).scale.y = 0.6;
  for (const z of [-0.045, 0.045]) { tube([[0.02, 0.15, z], [-0.035, 0.37, z], [0, 0.6, z]], 0.015, 0.022, brass, g, 16); for (const d of [-0.04, 0, 0.04]) tube([[0.02, 0.165, z], [0.085, 0.15, z + d]], 0.01, 0.004, brass, g, 6); }
  mesh(ball(0.13), chased, -0.03, 0.66, 0, g).scale.set(1.25, 0.82, 0.8);
  for (const z of [-1, 1]) for (let k = 0; k < 6; k++) { const f = leaf(0.3 - k * 0.018, 0.05, brass, g); f.position.set(0.03 - k * 0.012, 0.73 - k * 0.028, z * (0.095 + k * 0.004)); f.rotation.z = 1.85 + k * 0.1; f.rotation.y = z * 0.12; }
  for (let k = -2; k <= 2; k++) tube([[-0.14, 0.66, k * 0.02], [-0.27, 0.62, k * 0.04], [-0.34, 0.5 + Math.abs(k) * 0.02, k * 0.055]], 0.022, 0.004, brass, g, 16);
  tube([[0.06, 0.69, 0], [0.18, 0.8, 0], [0.11, 0.93, 0], [0.07, 1.05, 0], [0.12, 1.13, 0]], 0.052, 0.022, brass, g, 48);
  mesh(ball(0.037), brass, 0.13, 1.14, 0, g).scale.x = 1.3; tube([[0.16, 1.138, 0], [0.3, 1.1, 0]], 0.017, 0.003, brass, g, 10);
  for (const z of [-0.028, 0.028]) mesh(ball(0.008), std(0x1a0d05, 0.2), 0.145, 1.15, z, g);
  tube([[0.11, 1.175, 0], [0.06, 1.2, 0], [0.01, 1.18, 0]], 0.009, 0.003, brass, g, 10);
  for (let k = 0; k < 5; k++) { const h = new T.Group(); h.position.set(0.3, 1.09, 0); h.rotation.y = k * 1.26; g.add(h); leaf(0.085, 0.035, brass, h).rotation.x = 0.5; } mesh(ball(0.018), gold, 0.3, 1.11, 0, g);
}
// 4, 5. đôi ống hương
for (const x of [-1.5, 1.5]) {
  const g = group(x, 0, -0.66);
  mesh(lathe([[0, 0], [0.13, 0], [0.135, 0.04], [0.085, 0.08], [0.082, 0.5], [0.115, 0.58], [0.12, 0.6], [0.095, 0.6], [0.075, 0.52]], 64), chased, 0, 0, 0, g);
  for (const y of [0.09, 0.3, 0.48]) ring(0.087, 0.009, gold, 0, y, 0, g);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.015 + (i % 3) * 0.018; const t = mesh(cyl(0.005, 0.005, 0.45, 6), std(0x8c5a2c, 0.9), Math.cos(a) * r, 0.68, Math.sin(a) * r, g); t.rotation.set(Math.sin(a) * r * 1.4, 0, -Math.cos(a) * r * 1.4); }
}
// bát hương
const BH = new T.Vector3(0, 0, 0.02);
{ const g = group(BH.x, 0, BH.z);
  const t = canvas(1024, 256, (c, w, h) => { c.fillStyle = "#eef0ec"; c.fillRect(0, 0, w, h); c.strokeStyle = c.fillStyle = "#1d3f8c"; c.lineWidth = 9; for (const y of [30, 226]) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.font = "bold 120px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; for (let i = 0; i < 4; i++) { c.fillText(i % 2 ? "福" : "壽", i * 256 + 128, 132); c.lineWidth = 6; } });
  mesh(lathe([[0, 0], [0.15, 0], [0.17, 0.04], [0.25, 0.13], [0.26, 0.22], [0.23, 0.3], [0.25, 0.33], [0.215, 0.33], [0.2, 0.29], [0, 0.29]], 64), new T.MeshPhysicalMaterial({ map: t, roughness: 0.14, clearcoat: 1 }), 0, 0, 0, g);
  g.children[0].rotation.y = -Math.PI / 4;
  mesh(cyl(0.2, 0.2, 0.02, 48), std(0x8d8579, 1), 0, 0.29, 0, g);
}
// chân nến
const flames = [];
const flameT = canvas(64, 128, (g) => { const r = g.createRadialGradient(32, 86, 2, 32, 76, 52); r.addColorStop(0, "rgba(255,255,230,1)"); r.addColorStop(0.3, "rgba(255,200,80,.95)"); r.addColorStop(0.65, "rgba(255,110,20,.45)"); r.addColorStop(1, "rgba(255,80,0,0)"); g.fillStyle = r; g.beginPath(); g.moveTo(32, 4); g.bezierCurveTo(44, 46, 62, 70, 56, 96); g.bezierCurveTo(48, 128, 16, 128, 8, 96); g.bezierCurveTo(2, 70, 20, 46, 32, 4); g.fill(); });
// 6, 7. đôi đèn nến
for (const x of [-1.2, 1.2]) {
  const g = group(x, 0, -0.18);
  mesh(lathe([[0, 0], [0.18, 0], [0.185, 0.03], [0.15, 0.06], [0.16, 0.09], [0.07, 0.14], [0.035, 0.22], [0.055, 0.27], [0.095, 0.33], [0.09, 0.38], [0.04, 0.44], [0.03, 0.52], [0.05, 0.56], [0.03, 0.6], [0.035, 0.66], [0.13, 0.71], [0.135, 0.735], [0.11, 0.735], [0, 0.72]], 80), brass, 0, 0, 0, g);
  for (const [r, y] of [[0.165, 0.05], [0.095, 0.355], [0.133, 0.728]]) ring(r, 0.01, gold, 0, y, 0, g);
  mesh(cyl(0.056, 0.06, 0.46, 32), std(0xb3120c, 0.35, { emissive: 0x2a0200 }), 0, 0.96, 0, g); mesh(cyl(0.004, 0.004, 0.04, 6), std(0x222222, 1), 0, 1.21, 0, g);
  const f = new T.Sprite(new T.SpriteMaterial({ map: flameT, blending: T.AdditiveBlending, depthWrite: false, color: 0xffc890 })); f.center.set(0.5, 0.15); f.position.set(0, 1.21, 0); f.scale.set(0.1, 0.22, 1); g.add(f);
  const l = new T.PointLight(0xffa040, 1.6, 5, 1.8); l.position.set(0, 1.35, 0.2); g.add(l); flames.push({ f, l, p: x });
}

/* ---------- lễ vật ---------- */
const O = {};
const offer = (key, build) => { const g = new T.Group(); build(g); g.visible = false; S.add(g); O[key] = { g, t: 0 }; };
const green = std(0x2f6b2a, 0.55, { side: T.DoubleSide });
offer("hoa", (g) => {
  const x = -1.66, z = -0.1;
  mesh(lathe([[0, 0], [0.11, 0], [0.16, 0.12], [0.17, 0.24], [0.07, 0.4], [0.065, 0.5], [0.11, 0.55], [0.085, 0.55], [0, 0.5]]), porcelain, x, 0, z, g);
  const pink = std(0xf29bb4, 0.5, { side: T.DoubleSide }), white = std(0xfff2ee, 0.5, { side: T.DoubleSide });
  [[0, 1.3, 0], [-0.22, 1.08, 0.06], [0.2, 1.12, 0.03], [-0.06, 0.96, 0.17], [0.14, 0.9, 0.16]].forEach(([dx, y, dz], i) => {
    mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(x, 0.45, z), new T.Vector3(x + dx * 0.2, 0.8, z + dz * 0.3), new T.Vector3(x + dx, y, z + dz)), 16, 0.011, 6), green, 0, 0, 0, g);
    const b = new T.Group(); b.position.set(x + dx, y, z + dz); b.rotation.x = 0.35; g.add(b);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 8; k++) { const h = new T.Group(); h.rotation.y = (k / 8) * Math.PI * 2 + r * 0.4; b.add(h); const l = leaf(0.15 - r * 0.03, 0.07, i % 3 === 2 ? white : pink, h); l.rotation.x = 1.05 - r * 0.6; }
    mesh(ball(0.028), std(0xe8c53a, 0.6), 0, 0.02, 0, b);
  });
  for (let k = 0; k < 6; k++) { const h = new T.Group(); h.position.set(x, 0.55, z); h.rotation.y = k * 1.1; g.add(h); leaf(0.36, 0.13, green, h).rotation.x = 0.9 + (k % 2) * 0.35; }
});
function plateStand(x, y, z, r, g) { mesh(lathe([[0, 0], [r * 0.5, 0], [r * 0.3, 0.05], [r * 0.25, 0.13], [r, 0.17], [r * 1.05, 0.2], [r * 0.95, 0.2], [0, 0.18]]), bronze, x, y, z, g); }
offer("qua", (g) => {
  const x = 1.64, z = -0.1; plateStand(x, 0, z, 0.3, g);
  mesh(ball(0.15), std(0xa9b83a, 0.55), x, 0.34, z - 0.04, g);
  for (let k = 0; k < 5; k++) { const c = new T.QuadraticBezierCurve3(new T.Vector3(-0.2, 0.08, 0), new T.Vector3(0, -0.05, 0), new T.Vector3(0.2, 0.1, 0)); const m = mesh(new T.TubeGeometry(c, 16, 0.036, 10), std(0xd9b62a, 0.45), x + (k - 2) * 0.012, 0.23, z + 0.08 + k * 0.04, g); m.rotation.y = (k - 2) * 0.09; }
  [[-0.17, 0.27, 0.07, 0xe8790f], [0.18, 0.27, 0.06, 0xe8790f], [0.1, 0.42, 0.03, 0xc3221a], [-0.11, 0.42, 0.02, 0xd9481c]].forEach(([a, b, c, col]) => mesh(ball(0.08), std(col, 0.45), x + a, b, z + c, g));
});
offer("tra", (g) => {
  mesh(rbox(0.62, 0.035, 0.24), lacq, -0.62, 0.018, 0.14, g);
  for (const i of [-1, 0, 1]) { const x = -0.62 + i * 0.19; mesh(lathe([[0, 0], [0.04, 0], [0.07, 0.1], [0.062, 0.1], [0.038, 0.015], [0, 0.015]]), porcelain, x, 0.035, 0.14, g); mesh(cyl(0.058, 0.058, 0.004), std(i ? 0x8a6a1e : 0xbfd8e6, 0.05), x, 0.115, 0.14, g); }
});
offer("ruou", (g) => {
  mesh(lathe([[0, 0], [0.09, 0], [0.13, 0.08], [0.13, 0.18], [0.04, 0.31], [0.033, 0.42], [0.05, 0.45], [0, 0.45]]), porcelain, 0.95, 0, 0.1, g);
  ring(0.128, 0.008, gold, 0.95, 0.13, 0.1, g); mesh(ball(0.038), lacq, 0.95, 0.47, 0.1, g);
  mesh(rbox(0.5, 0.035, 0.2), lacq, 0.52, 0.018, 0.17, g);
  for (const i of [-1, 0, 1]) mesh(lathe([[0, 0], [0.028, 0], [0.05, 0.075], [0.043, 0.075], [0.025, 0.012], [0, 0.012]]), porcelain, 0.52 + i * 0.15, 0.035, 0.17, g);
});
const Y = -0.82;
offer("banh", (g) => {
  const lf = std(0x35571f, 0.7), tie = std(0xd9c98a, 0.8);
  [[0, 0], [0, 0.13]].forEach(([, h], i) => { const b = new T.Group(); b.position.set(-1.1, Y + 0.065 + h, 0.82); b.rotation.y = i * 0.3; g.add(b); mesh(rbox(0.38, 0.125, 0.38, 0.025), lf, 0, 0, 0, b); for (const v of [-0.09, 0.09]) { mesh(rbox(0.014, 0.135, 0.39), tie, v, 0, 0, b); mesh(rbox(0.39, 0.135, 0.014), tie, 0, 0, v, b); } });
  plateStand(-0.62, Y, 1.14, 0.17, g);
  [[0, 0.24, 0], [-0.07, 0.23, 0.04], [0.07, 0.23, 0.04], [0, 0.23, -0.07], [0, 0.31, 0]].forEach(([a, b, c], i) => mesh(cyl(0.055, 0.06, 0.055), std(i % 2 ? 0xc99a55 : 0xd8b06a, 0.65), -0.62 + a, Y + b, 1.14 + c, g));
});
offer("co", (g) => {
  mesh(cyl(0.6, 0.57, 0.035, 64), bronze, 0.05, Y + 0.018, 0.88, g); ring(0.59, 0.016, gold, 0.05, Y + 0.04, 0.88, g);
  const dish = (x, z, r, food) => { mesh(lathe([[0, 0], [r * 0.6, 0], [r, 0.05], [r * 0.93, 0.055], [r * 0.55, 0.018], [0, 0.018]]), porcelain, x, Y + 0.035, z, g); food(x, Y + 0.06, z); };
  dish(-0.2, 0.74, 0.21, (x, y, z) => { const m = mesh(ball(0.14), std(0xc0301c, 0.75), x, y - 0.01, z, g); m.scale.y = 0.62; for (let i = 0; i < 90; i++) { const a = rnd() * 6.28, q = Math.sqrt(rnd()) * 0.13; mesh(ball(0.011), std(0xd4432a, 0.6), x + Math.cos(a) * q, y - 0.01 + 0.087 * Math.sqrt(Math.max(0, 1 - (q / 0.14) ** 2)), z + Math.sin(a) * q, g).castShadow = false; } });
  // gà luộc cánh tiên, ngậm hoa hồng
  dish(0.26, 0.86, 0.27, (x, y, z) => {
    const skin = new T.MeshPhysicalMaterial({ color: 0xc98a2c, roughness: 0.42, clearcoat: 0.5 });
    const egg = (r, sx, sy, sz, a, b, c) => { const m = mesh(ball(r), skin, x + a, y + b, z + c, g); m.scale.set(sx, sy, sz); return m; };
    egg(0.12, 1.3, 0.8, 0.95, 0.02, 0.08, 0); egg(0.06, 1, 0.9, 0.9, 0.16, 0.1, 0);
    for (const s of [-1, 1]) egg(0.075, 1.35, 0.6, 0.3, 0.03, 0.13, s * 0.1).rotation.z = 0.45;
    mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(x - 0.08, y + 0.1, z), new T.Vector3(x - 0.155, y + 0.16, z), new T.Vector3(x - 0.165, y + 0.215, z)]), 14, 0.028, 10), skin, 0, 0, 0, g);
    egg(0.034, 1.15, 1, 0.85, -0.172, 0.222, 0);
    mesh(new T.ConeGeometry(0.01, 0.035, 8), skin, x - 0.218, y + 0.216, z, g).rotation.z = Math.PI / 2 + 0.15;
    mesh(ball(0.022), std(0x9d0d18, 0.7), x - 0.232, y + 0.206, z, g);
    mesh(ball(0.016), std(0x9d1a12, 0.7), x - 0.17, y + 0.257, z, g).scale.set(1.5, 0.8, 0.4);
  });
  dish(-0.28, 1.08, 0.13, (x, y, z) => { for (let i = 0; i < 6; i++) mesh(cyl(0.028, 0.028, 0.1), std(0xc98f7d, 0.6), x + ((i % 3) - 1) * 0.06, y + (i > 2 ? 0.045 : 0), z, g).rotation.x = Math.PI / 2; });
  dish(0.18, 1.14, 0.12, (x, y, z) => { mesh(ball(0.075), std(0x6f8f34, 0.7), x, y - 0.01, z, g).scale.y = 0.5; });
});
offer("trau", (g) => {
  plateStand(0.98, Y, 1.16, 0.2, g);
  for (let k = 0; k < 7; k++) { const h = new T.Group(); h.position.set(0.96, Y + 0.205 + k * 0.004, 1.16); h.rotation.y = k * 0.9; g.add(h); leaf(0.18, 0.11, std(0x3f7d2c, 0.5, { side: T.DoubleSide }), h).rotation.x = Math.PI / 2 - 0.08; }
  for (const [a, c] of [[0, 0], [0.07, 0.04], [-0.04, 0.07]]) mesh(ball(0.038), std(0x6c8f2f, 0.4), 0.98 + a, Y + 0.27, 1.14 + c, g).scale.y = 1.35;
});
offer("ma", (g) => {
  const yl = std(0xe9bd3f, 0.75);
  for (let i = 0; i < 9; i++) { const m = mesh(rbox(0.3, 0.018, 0.22, 0.004), yl, 1.24 + (rnd() - 0.5) * 0.02, Y + 0.01 + i * 0.02, 0.74, g); m.rotation.y = (rnd() - 0.5) * 0.15; }
  mesh(rbox(0.11, 0.004, 0.11), std(0xb3120c, 0.5), 1.24, Y + 0.19, 0.74, g);
});

for (const k in O) O[k].g.visible = true;
mesh(rbox(2.3, 0.84, 0.5), wood, 0, 0.42, -0.98); mesh(rbox(2.32, 0.03, 0.52), gold, 0, 0.83, -0.98);
return { flames };
}
