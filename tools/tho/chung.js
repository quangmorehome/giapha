import * as T from "three";
import { NHE } from "./muc.js";
export const FONT = '"Times New Roman", "Noto Serif", serif';
let seed = 11; export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function blur(a, W, H, r) {
  const t = new Float32Array(a.length), o = new Float32Array(a.length), n = 2 * r + 1;
  for (let y = 0; y < H; y++) { let s = 0; for (let x = -r; x <= r; x++) s += a[y * W + Math.min(W - 1, Math.max(0, x))]; for (let x = 0; x < W; x++) { t[y * W + x] = s / n; s += a[y * W + Math.min(W - 1, x + r + 1)] - a[y * W + Math.max(0, x - r)]; } }
  for (let x = 0; x < W; x++) { let s = 0; for (let y = -r; y <= r; y++) s += t[Math.min(H - 1, Math.max(0, y)) * W + x]; for (let y = 0; y < H; y++) { o[y * W + x] = s / n; s += t[Math.min(H - 1, y + r + 1) * W + x] - t[Math.max(0, y - r) * W + x]; } }
  return o;
}
// Vẽ bản khắc bằng xám (đen = nền sơn son, sáng = phần chạm nổi thếp vàng) rồi dựng thành khối thật
export function relief(w, h, draw, o = {}) {
  const W = Math.round(w * (NHE ? 230 : 380)), H = Math.round(h * (NHE ? 230 : 380)), U = W / w;
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d", { willReadFrequently: true });
  g.fillStyle = "#000"; g.fillRect(0, 0, W, H); g.lineCap = g.lineJoin = "round"; draw(g, W, H, U);
  const src = g.getImageData(0, 0, W, H).data, raw = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) raw[i] = src[i * 4] / 255;
  const soft = blur(blur(raw, W, H, NHE ? 2 : 3), W, H, NHE ? 1 : 2), wide = blur(raw, W, H, NHE ? 5 : 8);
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
    const a = document.createElement("canvas"); a.width = W; a.height = H; const q = a.getContext("2d"); q.fillStyle = "#000"; q.fillRect(0, 0, W, H); q.fillStyle = "#fff"; q.beginPath(); o.cut(q, W, H, U); q.fill(); m.alphaMap = new T.CanvasTexture(a); m.alphaTest = 0.5;
  }
  const geo = new T.PlaneGeometry(w, h, Math.round(w * (NHE ? 45 : 110)), Math.round(h * (NHE ? 45 : 110))), P = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < P.count; i++) { const x = Math.min(W - 1, Math.floor(uv.getX(i) * W)), y = Math.min(H - 1, Math.floor((1 - uv.getY(i)) * H)); P.setZ(i, soft[y * W + x] * (o.depth || 0.07)); }
  geo.computeVertexNormals();
  const M = new T.Mesh(geo, m); M.castShadow = M.receiveShadow = !o.cut; return M;
}
export const gv = (v) => "rgb(" + v + "," + v + "," + v + ")";
export function spiral(g, x, y, r, dir, lw, v, a0 = 0) { g.strokeStyle = gv(v); for (let k = 0; k < 46; k++) { const p = (j) => { const q = a0 + dir * j * 0.19, rr = r * (1 - j / 52); return [x + Math.cos(q) * rr, y + Math.sin(q) * rr]; }; g.lineWidth = lw * (1 - k / 56); g.beginPath(); g.moveTo(...p(k)); g.lineTo(...p(k + 1)); g.stroke(); } }
export function petal(g, x, y, ang, len, wid, v) { g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = gv(v); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(len * 0.3, -wid, len * 0.8, -wid * 0.7, len, 0); g.bezierCurveTo(len * 0.8, wid * 0.7, len * 0.3, wid, 0, 0); g.fill(); g.strokeStyle = gv(Math.round(v * 0.45)); g.lineWidth = Math.max(1.5, wid * 0.12); g.beginPath(); g.moveTo(len * 0.15, 0); g.lineTo(len * 0.78, 0); g.stroke(); g.restore(); }
export function lotus(g, x, y, r) { for (let i = 0; i < 12; i++) petal(g, x, y, (i * Math.PI) / 6, r, r * 0.34, 170); for (let i = 0; i < 8; i++) petal(g, x, y, (i * Math.PI) / 4 + 0.4, r * 0.66, r * 0.27, 235); g.fillStyle = gv(255); g.beginPath(); g.arc(x, y, r * 0.2, 0, 7); g.fill(); }
export function vine(g, x0, y0, x1, y1, amp, n) { // dây lá hoá mây
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, at = (t) => { const s = Math.sin(t * n * Math.PI) * amp; return [x0 + dx * t - uy * s, y0 + dy * t + ux * s]; };
  g.strokeStyle = gv(190); g.lineWidth = amp * 0.3; g.beginPath(); for (let i = 0; i <= 120; i++) g.lineTo(...at(i / 120)); g.stroke();
  const an = Math.atan2(uy, ux);
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, [px, py] = at(t), side = i % 2 ? -1 : 1, cx = x0 + dx * t + uy * amp * side * 0.55, cy = y0 + dy * t - ux * amp * side * 0.55; spiral(g, cx, cy, amp * 0.85, side, amp * 0.34, 215, an + side * 1.2); petal(g, px, py, an - side * 0.7, amp * 1.25, amp * 0.34, 165); petal(g, px, py, an + side * 2.3, amp * 1.1, amp * 0.3, 140); }
}
export function beads(g, x0, y0, x1, y1, r) { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(L / (r * 2.6)); g.fillStyle = gv(220); for (let i = 0; i <= n; i++) { g.beginPath(); g.arc(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, r, 0, 7); g.fill(); } }
export function border(g, x, y, w, h, b) {
  g.strokeStyle = gv(230); g.lineWidth = b * 0.14; g.strokeRect(x + b * 0.08, y + b * 0.08, w - b * 0.16, h - b * 0.16); g.strokeRect(x + b * 0.94, y + b * 0.94, w - b * 1.88, h - b * 1.88);
  const horiz = Math.max(2, Math.round((w - 2 * b) / (b * 1.5))), vert = Math.max(2, Math.round((h - 2 * b) / (b * 1.5)));
  for (const yy of [y + b * 0.5, y + h - b * 0.5]) vine(g, x + b, yy, x + w - b, yy, b * 0.22, horiz);
  for (const xx of [x + b * 0.5, x + w - b * 0.5]) vine(g, xx, y + b, xx, y + h - b, b * 0.22, vert);
  for (const [cx, cy] of [[x, y], [x + w - b, y], [x, y + h - b], [x + w - b, y + h - b]]) lotus(g, cx + b / 2, cy + b / 2, b * 0.44);
}
export function han(g, ch, x, y, size) { g.font = size + "px Tho, serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.strokeStyle = gv(120); g.lineWidth = size * 0.07; g.strokeText(ch, x, y); g.fillStyle = gv(255); g.fillText(ch, x, y); }
