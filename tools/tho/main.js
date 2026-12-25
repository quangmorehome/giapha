// Bàn thờ 3D (bản thử) — đóng gói bằng esbuild thành assets/tho/app.js
import * as T from "three";
import { batHuongDong } from "./bathuong.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

import { NHE } from "./muc.js";
import { gop } from "./gop.js";
import HAN from "./han.woff2";

const $ = (s) => document.querySelector(s);
const box = $("#stage");
const R = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
R.setPixelRatio(Math.min(devicePixelRatio, NHE ? 1.5 : 2.5));
R.shadowMap.enabled = true; R.shadowMap.type = NHE ? T.PCFShadowMap : T.PCFSoftShadowMap; R.shadowMap.autoUpdate = !NHE; // máy yếu: bóng chỉ dựng lại khi đồ vật đổi chỗ
let bong = 3;
R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
box.appendChild(R.domElement);
const S = new T.Scene(); S.background = new T.Color(0x140805);
const pm = new T.PMREMGenerator(R);
S.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; S.environmentIntensity = 0.35;
const C = new T.PerspectiveCamera(32, 1, 0.1, 60);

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
const rbox = (w, h, d, r = 0.02) => new RoundedBoxGeometry(w, h, d, NHE ? 1 : 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
const lathe = (pts, seg = 48) => new T.LatheGeometry(pts.map((p) => new T.Vector2(p[0], p[1])), NHE ? Math.min(seg, 32) : seg);
const ball = (r) => new T.SphereGeometry(r, NHE ? (r < 0.05 ? 8 : 16) : 24, NHE ? (r < 0.05 ? 6 : 12) : 18);
const cyl = (a, b, h, s = 24) => new T.CylinderGeometry(a, b, h, NHE ? Math.min(s, 14) : s);
const ring = (r, t, mat, x, y, z, p) => { const m = mesh(new T.TorusGeometry(r, t, NHE ? 6 : 10, NHE ? 28 : 48), mat, x, y, z, p); m.rotation.x = Math.PI / 2; return m; };
const group = (x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); S.add(g); return g; };

/* ---------- chạm nổi thếp vàng ---------- */
const FONT = '"Times New Roman", "Noto Serif", serif';
function plaque(w, h, tex, glowK = 0.1) { const g = group(); mesh(rbox(w, h, 0.09), gold, 0, 0, 0, g); const f = mesh(new T.PlaneGeometry(w - 0.07, h - 0.07), new T.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.15, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: glowK, envMapIntensity: 0.4 }), 0, 0, 0.047, g); f.castShadow = false; return g; }
function blur(a, W, H, r) {
  const t = new Float32Array(a.length), o = new Float32Array(a.length), n = 2 * r + 1;
  for (let y = 0; y < H; y++) { let s = 0; for (let x = -r; x <= r; x++) s += a[y * W + Math.min(W - 1, Math.max(0, x))]; for (let x = 0; x < W; x++) { t[y * W + x] = s / n; s += a[y * W + Math.min(W - 1, x + r + 1)] - a[y * W + Math.max(0, x - r)]; } }
  for (let x = 0; x < W; x++) { let s = 0; for (let y = -r; y <= r; y++) s += t[Math.min(H - 1, Math.max(0, y)) * W + x]; for (let y = 0; y < H; y++) { o[y * W + x] = s / n; s += t[Math.min(H - 1, y + r + 1) * W + x] - t[Math.max(0, y - r) * W + x]; } }
  return o;
}
// Vẽ bản khắc bằng xám (đen = nền sơn son, sáng = phần chạm nổi thếp vàng) rồi dựng thành khối thật
function relief(w, h, draw, o = {}) {
  const q = NHE ? o.q || 0.5 : 1, W = Math.round(w * 420 * q), H = Math.round(h * 420 * q), U = W / q / w;
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d", { willReadFrequently: true });
  g.fillStyle = "#000"; g.fillRect(0, 0, W, H); g.lineCap = g.lineJoin = "round"; g.scale(q, q); draw(g, W / q, H / q, U);
  const src = g.getImageData(0, 0, W, H).data, raw = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) raw[i] = src[i * 4] / 255;
  const soft = blur(blur(raw, W, H, NHE ? 2 : 3), W, H, NHE ? 1 : 2), wide = blur(raw, W, H, NHE ? 5 : 9);
  const col = g.createImageData(W, H), orm = g.createImageData(W, H), em = g.createImageData(W, H);
  for (let i = 0; i < W * H; i++) {
    const k = Math.min(1, Math.max(0, (raw[i] - 0.06) * 5)), sh = Math.max(0.35, Math.min(1.15, 1 + (soft[i] - wide[i]) * 1.6));
    const gr = [255 * sh, 196 * sh, 84 * sh], lq = k < 1 ? 1 - Math.min(0.5, wide[i] * 0.9) : 1, red = [112 * lq, 9 * lq, 7 * lq];
    for (let j = 0; j < 3; j++) { const v = Math.min(255, red[j] * (1 - k) + gr[j] * k); col.data[i * 4 + j] = v; em.data[i * 4 + j] = v * (k > 0.5 ? 0.16 : 0.05); }
    orm.data[i * 4 + 1] = 255 * (0.24 * (1 - k) + 0.3 * k); orm.data[i * 4 + 2] = 255 * 0.92 * k;
    col.data[i * 4 + 3] = orm.data[i * 4 + 3] = em.data[i * 4 + 3] = 255;
  }
  const tex = (d, srgb) => { const x = document.createElement("canvas"); x.width = W; x.height = H; x.getContext("2d").putImageData(d, 0, 0); const t = new T.CanvasTexture(x); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
  const ot = tex(orm);
  const m = new T.MeshPhysicalMaterial({ map: tex(col, 1), roughnessMap: ot, metalnessMap: ot, roughness: 1, metalness: 1, emissive: 0xffffff, emissiveMap: tex(em, 1), clearcoat: 0.35, clearcoatRoughness: 0.2, side: T.DoubleSide });
  if (o.cut) { // chạm lộng: chỉ giữ phần trong đường bao
    const a = document.createElement("canvas"); a.width = W; a.height = H; const c2 = a.getContext("2d"); c2.fillStyle = "#000"; c2.fillRect(0, 0, W, H); c2.fillStyle = "#fff"; c2.scale(q, q); c2.beginPath(); o.cut(c2, W / q, H / q, U); c2.fill(); m.alphaMap = new T.CanvasTexture(a); m.alphaTest = 0.5;
  }
  const geo = new T.PlaneGeometry(w, h, Math.round(w * (NHE ? 60 : 150)), Math.round(h * (NHE ? 60 : 150))), P = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < P.count; i++) { const x = Math.min(W - 1, Math.floor(uv.getX(i) * W)), y = Math.min(H - 1, Math.floor((1 - uv.getY(i)) * H)); P.setZ(i, soft[y * W + x] * (o.depth || 0.07)); }
  geo.computeVertexNormals();
  const M = new T.Mesh(geo, m); M.castShadow = M.receiveShadow = !o.cut; return M;
}
const gv = (v) => "rgb(" + v + "," + v + "," + v + ")";
function spiral(g, x, y, r, dir, lw, v, a0 = 0) { g.strokeStyle = gv(v); for (let k = 0; k < 46; k++) { const p = (j) => { const q = a0 + dir * j * 0.19, rr = r * (1 - j / 52); return [x + Math.cos(q) * rr, y + Math.sin(q) * rr]; }; g.lineWidth = lw * (1 - k / 56); g.beginPath(); g.moveTo(...p(k)); g.lineTo(...p(k + 1)); g.stroke(); } }
function petal(g, x, y, ang, len, wid, v) { g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = gv(v); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(len * 0.3, -wid, len * 0.8, -wid * 0.7, len, 0); g.bezierCurveTo(len * 0.8, wid * 0.7, len * 0.3, wid, 0, 0); g.fill(); g.strokeStyle = gv(Math.round(v * 0.45)); g.lineWidth = Math.max(1.5, wid * 0.12); g.beginPath(); g.moveTo(len * 0.15, 0); g.lineTo(len * 0.78, 0); g.stroke(); g.restore(); }
function lotus(g, x, y, r) { for (let i = 0; i < 12; i++) petal(g, x, y, (i * Math.PI) / 6, r, r * 0.34, 170); for (let i = 0; i < 8; i++) petal(g, x, y, (i * Math.PI) / 4 + 0.4, r * 0.66, r * 0.27, 235); g.fillStyle = gv(255); g.beginPath(); g.arc(x, y, r * 0.2, 0, 7); g.fill(); }
function vine(g, x0, y0, x1, y1, amp, n) { // dây lá hoá mây
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, at = (t) => { const s = Math.sin(t * n * Math.PI) * amp; return [x0 + dx * t - uy * s, y0 + dy * t + ux * s]; };
  g.strokeStyle = gv(190); g.lineWidth = amp * 0.3; g.beginPath(); for (let i = 0; i <= 120; i++) g.lineTo(...at(i / 120)); g.stroke();
  const an = Math.atan2(uy, ux);
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, [px, py] = at(t), side = i % 2 ? -1 : 1, cx = x0 + dx * t + uy * amp * side * 0.55, cy = y0 + dy * t - ux * amp * side * 0.55; spiral(g, cx, cy, amp * 0.85, side, amp * 0.34, 215, an + side * 1.2); petal(g, px, py, an - side * 0.7, amp * 1.25, amp * 0.34, 165); petal(g, px, py, an + side * 2.3, amp * 1.1, amp * 0.3, 140); }
}
function beads(g, x0, y0, x1, y1, r) { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(L / (r * 2.6)); g.fillStyle = gv(220); for (let i = 0; i <= n; i++) { g.beginPath(); g.arc(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, r, 0, 7); g.fill(); } }
function border(g, x, y, w, h, b) {
  g.strokeStyle = gv(230); g.lineWidth = b * 0.14; g.strokeRect(x + b * 0.08, y + b * 0.08, w - b * 0.16, h - b * 0.16); g.strokeRect(x + b * 0.94, y + b * 0.94, w - b * 1.88, h - b * 1.88);
  const horiz = Math.max(2, Math.round((w - 2 * b) / (b * 1.5))), vert = Math.max(2, Math.round((h - 2 * b) / (b * 1.5)));
  for (const yy of [y + b * 0.5, y + h - b * 0.5]) vine(g, x + b, yy, x + w - b, yy, b * 0.22, horiz);
  for (const xx of [x + b * 0.5, x + w - b * 0.5]) vine(g, xx, y + b, xx, y + h - b, b * 0.22, vert);
  for (const [cx, cy] of [[x, y], [x + w - b, y], [x, y + h - b], [x + w - b, y + h - b]]) lotus(g, cx + b / 2, cy + b / 2, b * 0.44);
}
function han(g, ch, x, y, size) { g.font = size + "px Tho, serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.strokeStyle = gv(120); g.lineWidth = size * 0.07; g.strokeText(ch, x, y); g.fillStyle = gv(255); g.fillText(ch, x, y); }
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

/* ---------- vách, bàn thờ, bàn lễ ---------- */
const wallT = grain("#2a0f08", "rgba(0,0,0,.4)"); wallT.wrapS = wallT.wrapT = T.RepeatWrapping; wallT.repeat.set(2, 2);
mesh(new T.PlaneGeometry(14, 11), std(0xffffff, 0.75, { map: wallT }), 0, 1.5, -1.36);
for (const x of [-2.4, 2.4]) { mesh(cyl(0.16, 0.16, 7.5, 40), lacq, x, 1.8, -1.12); for (const y of [-1.3, -1.18, 0.05, 3.55, 3.68]) ring(0.165, 0.022, gold, x, y, -1.12); mesh(lathe([[0, 0], [0.3, 0], [0.3, 0.1], [0.2, 0.22], [0, 0.22]]), std(0x55504a, 0.8), x, -1.9, -1.12); }
function table(w, d, top, floor, z) {
  mesh(rbox(w, 0.11, d, 0.03), wood, 0, top - 0.055, z);
  mesh(rbox(w - 0.06, 0.03, 0.03), gold, 0, top - 0.115, z + d / 2 - 0.02);
  const fw = w - 0.3;
  const ap = relief(fw, 0.4, (g, W, H) => { border(g, 0, 0, W, H, H * 0.2); for (const s of [-1, 1]) { vine(g, W / 2 + s * H * 0.45, H / 2, W / 2 + s * (W / 2 - H * 0.4), H / 2, H * 0.14, 6); } g.fillStyle = "#000"; g.beginPath(); g.arc(W / 2, H / 2, H * 0.34, 0, 7); g.fill(); g.strokeStyle = gv(230); g.lineWidth = H * 0.04; g.stroke(); g.fillStyle = gv(255); g.font = H * 0.46 + "px Tho, serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("壽", W / 2, H / 2); }, { depth: 0.045, q: 0.75 });
  ap.position.set(0, top - 0.33, z + d / 2 - 0.09); S.add(ap);
  const lh = top - 0.1 - floor;
  for (const x of [-1, 1]) for (const k of [-1, 1]) { const px = x * (w / 2 - 0.14), pz = z + k * (d / 2 - 0.13); mesh(rbox(0.17, lh, 0.17, 0.05), wood, px, floor + lh / 2, pz); for (const yy of [top - 0.56, floor + 0.3]) mesh(rbox(0.2, 0.05, 0.2, 0.02), gold, px, yy, pz); mesh(rbox(0.26, 0.13, 0.26, 0.06), gold, px, floor + 0.065, pz); }
}
const tables = () => {
table(3.9, 1.5, 0, -1.9, -0.45);
table(3.0, 0.95, -0.82, -1.9, 0.9);
};
mesh(new T.PlaneGeometry(14, 8), std(0x1d0b06, 0.5), 0, -1.9, 1).rotation.x = -Math.PI / 2;
mesh(rbox(2.3, 0.84, 0.5), wood, 0, 0.42, -0.98); mesh(rbox(2.32, 0.03, 0.52), gold, 0, 0.83, -0.98);

/* ---------- di ảnh ---------- */
const photos = [null, null];
let frames = [];
function drawFrame(name, img) {
  return canvas(400, 520, (g, w, h) => {
    g.fillStyle = "#c9b88f"; g.fillRect(0, 0, w, h);
    if (img) { const k = Math.max(w / img.width, h / img.height); g.drawImage(img, (w - img.width * k) / 2, (h - img.height * k) / 2, img.width * k, img.height * k); }
    else {
      g.strokeStyle = "#8a1c10"; g.lineWidth = 8; g.strokeRect(26, 26, w - 52, h - 52);
      g.fillStyle = "#8a1c10"; g.textAlign = "center"; g.textBaseline = "middle";
      g.font = "bold 150px " + FONT; g.fillText("福", w / 2, 170);
      g.font = "bold 46px " + FONT; const p = name.split(/\s+/), half = Math.ceil(p.length / 2);
      g.fillText(p.slice(0, half).join(" "), w / 2, 340, w - 80); g.fillText(p.slice(half).join(" "), w / 2, 400, w - 80);
    }
  });
}
function portraits(names) {
  frames.forEach((f) => S.remove(f)); frames = [];
  const xs = names.length > 1 ? [-0.48, 0.48] : [0];
  xs.forEach((x, i) => { const f = plaque(0.78, 1.0, drawFrame(names[i], photos[i]), 0.02); f.position.set(x, 1.36, -0.92); f.rotation.x = -0.05; frames.push(f); });
}

/* ---------- bộ đồ đồng 7 món ---------- */
function leaf(len, wid, mat, p) { const s = new T.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(wid, len * 0.45, 0, len); s.quadraticCurveTo(-wid, len * 0.45, 0, 0); const m = mesh(new T.ShapeGeometry(s, 12), mat, 0, 0, 0, p); return m; }
const brassT = canvas(512, 512, (g, w, h) => { g.fillStyle = "#c8913c"; g.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(90,50,10,.07)" : "rgba(255,225,150,.06)"; g.beginPath(); g.arc(rnd() * w, rnd() * h, 1 + rnd() * 7, 0, 7); g.fill(); } });
const bumpT = canvas(1024, 256, (g, w, h) => { g.fillStyle = "#666"; g.fillRect(0, 0, w, h); g.lineCap = "round"; for (const y of [h * 0.18, h * 0.82]) { beads(g, 0, y, w, y, 7); } for (let i = 0; i < 6; i++) { const x = (i + 0.5) * (w / 6); lotus(g, x, h / 2, h * 0.2); spiral(g, x + w / 12, h / 2, h * 0.16, i % 2 ? 1 : -1, 12, 220); } });
bumpT.colorSpace = T.NoColorSpace; bumpT.wrapS = T.RepeatWrapping;
const brass = new T.MeshPhysicalMaterial({ map: brassT, metalness: 1, roughness: 0.24, clearcoat: 0.5, clearcoatRoughness: 0.15, envMapIntensity: 1.7 });
const chased = brass.clone(); chased.bumpMap = bumpT; chased.bumpScale = 6;
const tube = (pts, r0, r1, mat, g, seg = 40) => { const c = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), geo = new T.TubeGeometry(c, (seg = NHE ? Math.ceil(seg / 2) : seg), 1, NHE ? 8 : 14), P = geo.attributes.position, v = new T.Vector3(), q = new T.Vector3(); for (let i = 0; i <= seg; i++) { c.getPointAt(i / seg, q); const r = r0 + (r1 - r0) * (i / seg); const rd = geo.parameters.radialSegments; for (let j = 0; j <= rd; j++) { const k = i * (rd + 1) + j; v.fromBufferAttribute(P, k).sub(q).multiplyScalar(r).add(q); P.setXYZ(k, v.x, v.y, v.z); } } return mesh(geo, mat, 0, 0, 0, g); };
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
// bát hương đồng
const BH = new T.Vector3(0, 0, 0.02);
{ const g = group(BH.x, 0, BH.z); batHuongDong({ parent: g, mat: chased, matNoi: brass });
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
  let l = null; if (!NHE) { l = new T.PointLight(0xffa040, 1.6, 5, 1.8); l.position.set(0, 1.35, 0.2); g.add(l); } flames.push({ f, l, p: x });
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

/* ---------- hương và khói ---------- */
const BURN = 18, RISE = 1.6;
const ember = std(0xff5a14, 0.5, { emissive: 0xff4a08, emissiveIntensity: 4 });
const sticks = [-0.085, 0, 0.085].map((x, i) => {
  const g = group(BH.x + x, 0.29, BH.z + (i === 1 ? -0.03 : 0.02)); g.rotation.z = -x * 1.3; g.rotation.x = i === 1 ? -0.06 : 0.04;
  mesh(cyl(0.01, 0.01, 0.26, 8), std(0xa3141a, 0.6), 0, 0.13, 0, g);
  const body = mesh(cyl(0.019, 0.019, 1, 10), std(0x6a4522, 0.95), 0, 0, 0, g);
  const ash = mesh(cyl(0.014, 0.017, 1, 8), std(0xb9b3a8, 1), 0, 0, 0, g);
  const tip = mesh(ball(0.024), ember, 0, 0, 0, g);
  g.visible = false; return { g, body, ash, tip, len: 0.72 - (i === 1 ? 0 : 0.02) };
});
const glow = new T.PointLight(0xff6a20, 0, 1.6, 2); glow.position.set(0, 1.0, 0.2); S.add(glow);
const smokeT = canvas(128, 128, (g) => { for (let i = 0; i < 26; i++) { const x = 34 + rnd() * 60, y = 34 + rnd() * 60, r = 14 + rnd() * 24, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, "rgba(255,255,255,.11)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); } });
const puffs = Array.from({ length: NHE ? 130 : 420 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: smokeT, transparent: true, depthWrite: false, opacity: 0, color: 0xd8d4d2 })); s.visible = false; S.add(s); return { s, age: 9, life: 1 }; });
let pi = 0, acc = 0, burnAt = -1, now = 0;
const tipPos = new T.Vector3();
function smoke(dt) {
  if (burnAt >= 0 && now - burnAt > RISE && now - burnAt < RISE + BURN) {
    acc += dt;
    const nhip = NHE ? 0.085 : 0.028; while (acc > nhip) { acc -= nhip; sticks.forEach((k, i) => { if (Math.random() < 0.55) return; const p = puffs[(pi = (pi + 1) % puffs.length)]; k.tip.getWorldPosition(tipPos); p.s.position.copy(tipPos); p.age = 0; p.life = 3.6 + Math.random() * 1.6; p.ph = i * 2.1; p.born = now; p.s.material.rotation = Math.random() * 6; p.s.visible = true; }); }
  }
  for (const p of puffs) {
    if (!p.s.visible) continue; p.age += dt; const q = p.age / p.life; if (q >= 1) { p.s.visible = false; continue; }
    // khói đi theo dòng: gần đầu hương là sợi mảnh, lên cao mới loang ra
    const h = p.s.position.y;
    p.s.position.y += dt * (0.34 + 0.1 * Math.sin(p.ph + p.born));
    p.s.position.x += dt * (Math.sin(h * 5.2 - now * 1.7 + p.ph) * 0.15 * q + Math.sin(now * 0.5 + p.ph) * 0.03);
    p.s.position.z += dt * Math.cos(h * 4.1 - now * 1.3 + p.ph) * 0.09 * q;
    const size = (NHE ? 0.04 : 0.028) + q * q * 0.55; p.s.scale.set(size, size * 1.7, 1);
    p.s.material.opacity = Math.min(1, p.age * 6) * (1 - q) * (1 - q) * 0.95;
  }
}
function incense() {
  const t = burnAt < 0 ? -1 : now - burnAt;
  const on = t >= 0, q = Math.min(1, Math.max(0, (t - RISE) / BURN));
  const up = Math.min(1, Math.max(0, t / RISE)), e = 1 - Math.pow(1 - up, 3);
  sticks.forEach((k) => {
    k.g.visible = on; if (!on) return;
    k.g.position.y = 0.29 + (1 - e) * 0.35; k.g.scale.setScalar(0.4 + 0.6 * e);
    const full = k.len - 0.26, rest = full * (1 - q * 0.93);
    k.body.scale.y = rest; k.body.position.y = 0.26 + rest / 2;
    const al = q > 0 && q < 1 ? Math.min(0.07, full * q) : q >= 1 ? 0.012 : 0.001;
    k.ash.scale.y = al; k.ash.position.y = 0.26 + rest + al / 2;
    k.tip.position.y = 0.26 + rest; k.tip.visible = q < 1 && up > 0.6;
  });
  ember.emissiveIntensity = 3.2 + Math.sin(now * 7) * 0.9;
  glow.intensity = on && q < 1 ? 0.35 * up : 0; glow.position.y = 0.95 - q * 0.3;
  if (on && t > RISE + BURN + 0.2 && api.burning) { api.burning = false; api.onDone && api.onDone(); }
}

/* ---------- chuông ---------- */
let AC;
function bell() {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume();
    const t = AC.currentTime, out = AC.createGain(); out.gain.value = 0.3; out.connect(AC.destination);
    [[1, 1, 7], [2.0, 0.45, 5], [2.76, 0.35, 3.6], [5.4, 0.16, 2], [8.9, 0.06, 1]].forEach(([m, a, d]) => { for (const det of [0, 1.1]) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = 174 * m + det; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a / 2, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d); } });
  } catch (e) {}
}

/* ---------- ánh sáng, khung hình ---------- */
S.add(new T.HemisphereLight(0xffe2c0, 0x1a0804, 0.55));
const sun = new T.DirectionalLight(0xffd9a8, 1.7); sun.position.set(2.2, 4.5, 4); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); sun.shadow.bias = -0.0006; sun.shadow.radius = 4;
Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4.5, bottom: -3, near: 1, far: 14 }); S.add(sun);
let comp = null; // máy yếu vẽ thẳng, không qua lớp toả sáng
if (!NHE) { comp = new EffectComposer(R, new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: 4 })); comp.setPixelRatio(R.getPixelRatio()); comp.addPass(new RenderPass(S, C)); comp.addPass(new UnrealBloomPass(new T.Vector2(256, 256), 0.28, 0.45, 0.97)); comp.addPass(new OutputPass()); }
if (NHE) { sun.shadow.mapSize.set(1024, 1024); }
const nen = NHE ? new T.PointLight(0xffa040, 2.6, 6, 1.8) : null; if (nen) { nen.position.set(0, 1.4, 0.3); S.add(nen); }
let mx = 0, my = 0, smx = 0, smy = 0;
box.addEventListener("pointermove", (e) => { const b = box.getBoundingClientRect(); mx = (e.clientX - b.left) / b.width - 0.5; my = (e.clientY - b.top) / b.height - 0.5; });
function size() {
  const w = box.clientWidth, h = box.clientHeight; R.setSize(w, h, false); if (comp) comp.setSize(w, h); R.domElement.style.width = w + "px"; R.domElement.style.height = h + "px";
  C.aspect = w / h; C.updateProjectionMatrix();
}
new ResizeObserver(size).observe(box); size();
// khung xem: [x, y, z, nửa rộng, nửa cao]
const VIEWS = { dong: [0, 0.6, -0.3, 1.45, 0.75], le: [0, -0.45, 0.6, 1.6, 0.8], chu: [0, 3.35, -1.1, 1.75, 1.2], anh: [0, 1.35, -0.9, 1.05, 0.7] };
let view = "all", zoom = 0; const look = new T.Vector3(0, 1.25, -0.3), goal = new T.Vector3();
let last = performance.now();
let thay = true;
new IntersectionObserver((e) => (thay = e[e.length - 1].isIntersecting)).observe(box);
function frame(ms) {
  requestAnimationFrame(frame);
  if (NHE && ms - last < 31) return;
  const dt = Math.min(0.05, (ms - last) / 1000); last = ms; now = ms / 1000;
  if (!thay) { incense(); return; }
  const em = 1 - Math.pow(0.92, dt * 60);
  const tv = Math.tan((C.fov * Math.PI) / 360), d = Math.max(3.35 / tv, 2.45 / (tv * C.aspect));
  smx += (mx - smx) * em * 0.5; smy += (my - smy) * em * 0.5;
  const V = VIEWS[view] || [0, 1.25, -0.3, 0, 0];
  const dist = view === "all" ? d : Math.max(V[4] / tv, V[3] / (tv * C.aspect));
  look.lerp(goal.set(V[0], V[1], V[2]), em); zoom = zoom ? zoom + (dist - zoom) * em : dist;
  const sway = view === "all" ? 1 : 0.35;
  C.position.set(look.x + (smx * 0.9 + Math.sin(now * 0.13) * 0.08) * sway, look.y + zoom * 0.1 - smy * 0.4 * sway, look.z + zoom); C.lookAt(look);
  flames.forEach((v) => { const k = 1 + Math.sin(now * 13 + v.p * 4) * 0.07 + Math.sin(now * 23 + v.p) * 0.05; v.f.scale.set(0.1 / k, 0.22 * k, 1); if (v.l) v.l.intensity = 1.5 * k; });
  if (nen) nen.intensity = 2.6 + Math.sin(now * 13) * 0.18;
  for (const key in O) { const o = O[key]; if (o.g.visible && o.t < 1) { o.t = Math.min(1, o.t + dt * 1.4); o.g.position.y = Math.pow(1 - o.t, 3) * 0.35; bong = 2; } }
  incense(); smoke(dt);
  if (NHE && bong > 0) { bong--; R.shadowMap.needsUpdate = true; }
  if (comp) comp.render(); else R.render(S, C);
}
requestAnimationFrame(frame);

function hoanTat() {
  try { buildCarvings(); } catch (e) { console.error(e); }
  tables();
  const giu = (g) => g.traverse((o) => o.isMesh && bo.add(o)); // bo khai báo ngay dưới
  // gộp riêng từng món trước, rồi mới ghi danh các khối cần giữ nguyên (nếu không, lễ vật bị nhập vào khối tĩnh, không bật tắt được)
  Object.values(O).forEach((o) => { const y = o.g.position.y, hien = o.g.visible; o.g.position.y = 0; gop(o.g, new Set()); o.g.position.y = y; o.g.visible = hien; });
  const bo = new Set();
  sticks.forEach((k) => giu(k.g)); frames.forEach(giu); Object.values(O).forEach((o) => giu(o.g));
  gop(S, bo);
  if (NHE) S.traverse((o) => { if (o.material && o.material.clearcoat) o.material.clearcoat = 0; });
  bong = 3;
}
new FontFace("Tho", "url(" + HAN + ")").load().then((f) => document.fonts.add(f)).catch(() => {}).then(hoanTat);

const api = (window.BanTho = {
  muc: NHE ? "nhe" : "cao",
  get hien() { return Object.keys(O).filter((k) => { let n = 0; O[k].g.traverse((o) => o.isMesh && n++); return O[k].g.visible && n > 0; }); },
  burning: false,
  light() { if (this.burning) return false; this.burning = true; burnAt = now; bell(); return true; },
  offer(k, on) { const o = O[k]; if (!o) return; o.g.visible = on; o.t = 0; bong = 2; if (on) o.g.position.y = 0.35; },
  names(list) { portraits(list); },
  view(v) { view = v; },
  photo(i, img) { photos[i] = img; },
});
document.dispatchEvent(new Event("bantho"));
