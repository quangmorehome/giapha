// Bàn thờ 3D (bản thử) — đóng gói bằng esbuild thành assets/tho/app.js
import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const $ = (s) => document.querySelector(s);
const box = $("#stage");
const R = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
R.setPixelRatio(Math.min(devicePixelRatio, 2));
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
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
const rbox = (w, h, d, r = 0.02) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
const lathe = (pts, seg = 48) => new T.LatheGeometry(pts.map((p) => new T.Vector2(p[0], p[1])), seg);
const ball = (r) => new T.SphereGeometry(r, 24, 18);
const cyl = (a, b, h, s = 24) => new T.CylinderGeometry(a, b, h, s);
const ring = (r, t, mat, x, y, z, p) => { const m = mesh(new T.TorusGeometry(r, t, 10, 48), mat, x, y, z, p); m.rotation.x = Math.PI / 2; return m; };
const group = (x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); S.add(g); return g; };

/* ---------- chữ thếp vàng ---------- */
const FONT = '"Times New Roman", "Noto Serif", serif';
function frieze(g, x, y, w, h) { g.strokeStyle = "#d9a43c"; g.lineWidth = 7; g.strokeRect(x + 10, y + 10, w - 20, h - 20); g.lineWidth = 2; g.strokeRect(x + 24, y + 24, w - 48, h - 48); }
function goldText(g) { const gr = g.createLinearGradient(0, 0, 0, g.canvas.height); gr.addColorStop(0, "#ffe9a8"); gr.addColorStop(0.5, "#e6b34a"); gr.addColorStop(1, "#ffdd8a"); return gr; }
function plaque(w, h, tex, glowK = 0.1) { const g = group(); mesh(rbox(w, h, 0.09), gold, 0, 0, 0, g); const f = mesh(new T.PlaneGeometry(w - 0.07, h - 0.07), new T.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.15, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: glowK, envMapIntensity: 0.4 }), 0, 0, 0.047, g); f.castShadow = false; return g; }
const hoanh = plaque(3.0, 0.62, canvas(1280, 264, (g, w, h) => { g.fillStyle = "#5e0906"; g.fillRect(0, 0, w, h); frieze(g, 0, 0, w, h); g.fillStyle = goldText(g); g.font = "bold 128px " + FONT; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("ĐỨC LƯU QUANG", w / 2, h / 2 + 6, w - 130); }));
hoanh.position.set(0, 3.12, -1.2);
function couplet(words, x) {
  const t = canvas(200, 1150, (g, w, h) => { g.fillStyle = "#5e0906"; g.fillRect(0, 0, w, h); frieze(g, 0, 0, w, h); g.fillStyle = goldText(g); g.font = "bold 80px " + FONT; g.textAlign = "center"; g.textBaseline = "middle"; words.split(" ").forEach((s, i, a) => g.fillText(s.toUpperCase(), w / 2, 100 + i * (950 / (a.length - 1)), w - 46)); });
  plaque(0.42, 2.45, t).position.set(x, 1.45, -1.2);
}
couplet("Tổ tiên công đức muôn đời thịnh", -1.78); couplet("Con cháu thảo hiền vạn kiếp vinh", 1.78);

/* ---------- vách, bàn thờ, bàn lễ ---------- */
const wallT = grain("#2a0f08", "rgba(0,0,0,.4)"); wallT.wrapS = wallT.wrapT = T.RepeatWrapping; wallT.repeat.set(2, 2);
mesh(new T.PlaneGeometry(14, 11), std(0xffffff, 0.75, { map: wallT }), 0, 1.5, -1.36);
for (const x of [-2.22, 2.22]) { mesh(cyl(0.14, 0.14, 6, 32), lacq, x, 1.2, -1.12); for (const y of [-1.3, 0.05, 3.55]) ring(0.145, 0.022, gold, x, y, -1.12); }
function carved(w, h) { return canvas(1024, Math.round((1024 * h) / w), (g, W, H) => { g.fillStyle = "#4c0c08"; g.fillRect(0, 0, W, H); frieze(g, 0, 0, W, H); g.strokeStyle = "#e0ad48"; g.lineWidth = 5; const cy = H / 2, a = H * 0.22; for (let i = 0; i < 9; i++) { const x = 90 + (i * (W - 180)) / 8; g.beginPath(); for (let k = 0; k < 60; k++) { const q = k / 9, r = a * (1 - k / 66); g.lineTo(x + Math.cos(q) * r * (i % 2 ? -1 : 1), cy + Math.sin(q) * r); } g.stroke(); } g.fillStyle = "#e0ad48"; g.beginPath(); g.arc(W / 2, cy, H * 0.27, 0, 7); g.fill(); g.fillStyle = "#5e0906"; g.font = "bold " + Math.round(H * 0.34) + "px " + FONT; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("壽", W / 2, cy + 3); }); }
function table(w, d, top, floor, z) {
  mesh(rbox(w, 0.11, d, 0.03), wood, 0, top - 0.055, z);
  mesh(rbox(w - 0.1, 0.025, 0.02), gold, 0, top - 0.11, z + d / 2 - 0.02);
  const pt = carved(w - 0.3, 0.36);
  mesh(new T.PlaneGeometry(w - 0.3, 0.36), new T.MeshStandardMaterial({ map: pt, roughness: 0.4, metalness: 0.35 }), 0, top - 0.31, z + d / 2 - 0.07);
  const lh = top - 0.1 - floor;
  for (const x of [-1, 1]) for (const k of [-1, 1]) { mesh(rbox(0.17, lh, 0.17, 0.05), wood, x * (w / 2 - 0.14), floor + lh / 2, z + k * (d / 2 - 0.13)); mesh(rbox(0.24, 0.1, 0.24, 0.05), gold, x * (w / 2 - 0.14), floor + 0.05, z + k * (d / 2 - 0.13)); }
}
table(3.9, 1.5, 0, -1.9, -0.45);
table(3.0, 0.95, -0.82, -1.9, 0.9);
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

/* ---------- đồ thờ ---------- */
// đỉnh đồng
{ const g = group(0, 0, -0.42);
  mesh(rbox(0.46, 0.07, 0.34), wood, 0, 0.035, 0, g);
  for (let i = 0; i < 3; i++) { const a = (i * Math.PI * 2) / 3 + Math.PI / 2; mesh(cyl(0.035, 0.02, 0.14), bronze, Math.cos(a) * 0.13, 0.13, Math.sin(a) * 0.13, g); }
  mesh(lathe([[0, 0.16], [0.14, 0.17], [0.22, 0.25], [0.23, 0.33], [0.17, 0.4], [0.2, 0.42], [0.18, 0.45], [0.12, 0.5], [0.06, 0.55], [0.02, 0.57], [0, 0.57]]), bronze, 0, 0, 0, g);
  ring(0.225, 0.012, gold, 0, 0.31, 0, g); mesh(ball(0.045), gold, 0, 0.6, 0, g);
  for (const x of [-0.24, 0.24]) mesh(new T.TorusGeometry(0.06, 0.016, 8, 24), bronze, x, 0.35, 0, g);
}
// bát hương
const BH = new T.Vector3(0, 0, 0.02);
{ const g = group(BH.x, 0, BH.z);
  const t = canvas(1024, 256, (c, w, h) => { c.fillStyle = "#eef0ec"; c.fillRect(0, 0, w, h); c.strokeStyle = c.fillStyle = "#1d3f8c"; c.lineWidth = 9; for (const y of [30, 226]) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.font = "bold 120px " + FONT; c.textAlign = "center"; c.textBaseline = "middle"; for (let i = 0; i < 4; i++) { c.fillText(i % 2 ? "福" : "壽", i * 256 + 128, 132); c.lineWidth = 6; c.beginPath(); c.arc(i * 256 + 256, 128, 34, 0, 7); c.stroke(); } });
  mesh(lathe([[0, 0], [0.15, 0], [0.17, 0.04], [0.25, 0.13], [0.26, 0.22], [0.23, 0.3], [0.25, 0.33], [0.215, 0.33], [0.2, 0.29], [0, 0.29]], 64), new T.MeshPhysicalMaterial({ map: t, roughness: 0.14, clearcoat: 1 }), 0, 0, 0, g);
  mesh(cyl(0.2, 0.2, 0.02, 48), std(0x8d8579, 1), 0, 0.29, 0, g);
}
// chân nến
const flames = [];
const flameT = canvas(64, 128, (g) => { const r = g.createRadialGradient(32, 86, 2, 32, 76, 52); r.addColorStop(0, "rgba(255,255,230,1)"); r.addColorStop(0.3, "rgba(255,200,80,.95)"); r.addColorStop(0.65, "rgba(255,110,20,.45)"); r.addColorStop(1, "rgba(255,80,0,0)"); g.fillStyle = r; g.beginPath(); g.moveTo(32, 4); g.bezierCurveTo(44, 46, 62, 70, 56, 96); g.bezierCurveTo(48, 128, 16, 128, 8, 96); g.bezierCurveTo(2, 70, 20, 46, 32, 4); g.fill(); });
for (const x of [-1.18, 1.18]) {
  const g = group(x, 0, -0.3);
  mesh(lathe([[0, 0], [0.17, 0], [0.16, 0.04], [0.06, 0.09], [0.035, 0.2], [0.075, 0.28], [0.035, 0.36], [0.03, 0.55], [0.11, 0.6], [0.11, 0.63], [0, 0.63]]), bronze, 0, 0, 0, g);
  mesh(cyl(0.055, 0.058, 0.42), std(0xb3120c, 0.45, { emissive: 0x2a0200 }), 0, 0.84, 0, g);
  const f = new T.Sprite(new T.SpriteMaterial({ map: flameT, blending: T.AdditiveBlending, depthWrite: false, color: 0xffc890 })); f.center.set(0.5, 0.15); f.position.set(0, 1.055, 0); f.scale.set(0.1, 0.22, 1); g.add(f);
  const l = new T.PointLight(0xffa040, 1.6, 5, 1.8); l.position.set(0, 1.2, 0.15); g.add(l); flames.push({ f, l, p: x });
}

/* ---------- lễ vật ---------- */
const O = {};
const offer = (key, build) => { const g = new T.Group(); build(g); g.visible = false; S.add(g); O[key] = { g, t: 0 }; };
function leaf(len, wid, mat, p) { const s = new T.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(wid, len * 0.45, 0, len); s.quadraticCurveTo(-wid, len * 0.45, 0, 0); const m = mesh(new T.ShapeGeometry(s, 12), mat, 0, 0, 0, p); return m; }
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
const puffs = Array.from({ length: 420 }, () => { const s = new T.Sprite(new T.SpriteMaterial({ map: smokeT, transparent: true, depthWrite: false, opacity: 0, color: 0xd8d4d2 })); s.visible = false; S.add(s); return { s, age: 9, life: 1 }; });
let pi = 0, acc = 0, burnAt = -1, now = 0;
const tipPos = new T.Vector3();
function smoke(dt) {
  if (burnAt >= 0 && now - burnAt > RISE && now - burnAt < RISE + BURN) {
    acc += dt;
    while (acc > 0.028) { acc -= 0.028; sticks.forEach((k, i) => { if (Math.random() < 0.55) return; const p = puffs[(pi = (pi + 1) % puffs.length)]; k.tip.getWorldPosition(tipPos); p.s.position.copy(tipPos); p.age = 0; p.life = 3.6 + Math.random() * 1.6; p.ph = i * 2.1; p.born = now; p.s.material.rotation = Math.random() * 6; p.s.visible = true; }); }
  }
  for (const p of puffs) {
    if (!p.s.visible) continue; p.age += dt; const q = p.age / p.life; if (q >= 1) { p.s.visible = false; continue; }
    // khói đi theo dòng: gần đầu hương là sợi mảnh, lên cao mới loang ra
    const h = p.s.position.y;
    p.s.position.y += dt * (0.34 + 0.1 * Math.sin(p.ph + p.born));
    p.s.position.x += dt * (Math.sin(h * 5.2 - now * 1.7 + p.ph) * 0.15 * q + Math.sin(now * 0.5 + p.ph) * 0.03);
    p.s.position.z += dt * Math.cos(h * 4.1 - now * 1.3 + p.ph) * 0.09 * q;
    const size = 0.028 + q * q * 0.55; p.s.scale.set(size, size * 1.7, 1);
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
const comp = new EffectComposer(R); comp.addPass(new RenderPass(S, C));
const bloom = new UnrealBloomPass(new T.Vector2(256, 256), 0.28, 0.45, 0.97); comp.addPass(bloom); comp.addPass(new OutputPass());
let mx = 0, my = 0, smx = 0, smy = 0;
box.addEventListener("pointermove", (e) => { const b = box.getBoundingClientRect(); mx = (e.clientX - b.left) / b.width - 0.5; my = (e.clientY - b.top) / b.height - 0.5; });
function size() {
  const w = box.clientWidth, h = box.clientHeight; R.setSize(w, h, false); comp.setSize(w, h); R.domElement.style.width = w + "px"; R.domElement.style.height = h + "px";
  C.aspect = w / h; C.updateProjectionMatrix();
}
new ResizeObserver(size).observe(box); size();
let last = performance.now();
function frame(ms) {
  const dt = Math.min(0.05, (ms - last) / 1000); last = ms; now = ms / 1000;
  const tv = Math.tan((C.fov * Math.PI) / 360), d = Math.max(2.75 / tv, 2.04 / (tv * C.aspect));
  smx += (mx - smx) * 0.04; smy += (my - smy) * 0.04;
  const cy = 0.72; C.position.set(smx * 0.9 + Math.sin(now * 0.13) * 0.08, cy + d * 0.14 - smy * 0.4, d * 0.99); C.lookAt(0, cy, -0.3);
  flames.forEach((v) => { const k = 1 + Math.sin(now * 13 + v.p * 4) * 0.07 + Math.sin(now * 23 + v.p) * 0.05; v.f.scale.set(0.1 / k, 0.22 * k, 1); v.l.intensity = 1.5 * k; });
  for (const key in O) { const o = O[key]; if (o.g.visible && o.t < 1) { o.t = Math.min(1, o.t + dt * 1.4); o.g.position.y = Math.pow(1 - o.t, 3) * 0.35; } }
  incense(); smoke(dt); comp.render(); requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

const api = (window.BanTho = {
  burning: false,
  light() { if (this.burning) return false; this.burning = true; burnAt = now; bell(); return true; },
  offer(k, on) { const o = O[k]; if (!o) return; o.g.visible = on; o.t = 0; if (on) o.g.position.y = 0.35; },
  names(list) { portraits(list); },
  photo(i, img) { photos[i] = img; },
});
document.dispatchEvent(new Event("bantho"));
