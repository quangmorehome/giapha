// Đi lại tự do: góc nhìn người đứng, cần điều khiển, bậc thềm, chặn tường và đồ vật
import { TET } from "./tet.js";
const R0 = 0.26, EYE = 1.65;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function floorAt(x, z) {
  const ax = Math.abs(x), loi = (w, ben, wb) => ax <= w || Math.abs(ax - ben) <= wb; // bậc giữa hoặc hai bên
  if (ax <= 9.9 && z >= -3.1 && z <= 6.5) return 0.67;
  if (ax <= 8.5 && z >= -11.6 && z <= -4.7) return 1.22;
  if (ax <= 7.1 && z >= -20.7 && z <= -13.3) return 1.77;
  if (z > 6.5 && z < 8.1) return loi(1.5, 3.68, 1.1) ? (0.67 * (8.1 - z)) / 1.6 : 0;
  if (ax <= 6.2 && z > -4.7 && z < -3.1) return loi(1.3, 3.5, 1.0) ? 0.67 + 0.55 * clamp((-3.3 - z) / 1.4, 0, 1) : 0.67;
  if (ax <= 6.2 && z > -13.3 && z < -11.6) return loi(1.3, 3.5, 1.0) ? 1.22 + 0.55 * clamp((-11.7 - z) / 1.6, 0, 1) : 1.22;
  return 0;
}

const rects = [], circles = [];
const rect = (x0, x1, z0, z1) => rects.push([x0, x1, z0, z1]);
const at = (x, z, w, d) => rect(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
const dot = (x, z, r) => circles.push([x, z, r]);
// ba toà nhà: cột, cửa đóng, tường
for (const h of [{ z: 1.6, hw: 9.2, hd: 4.2, bays: 5, mo: [1, 2, 3] }, { z: -8.2, hw: 7.8, hd: 2.8, bays: 5, mo: [1, 2, 3] }, { z: -17, hw: 6.4, hd: 3, bays: 3, mo: [0, 1, 2], kin: true }]) {
  const bw = (h.hw * 2) / h.bays, dz = h.z + h.hd - 1.1;
  for (let i = 0; i <= h.bays; i++) for (const zz of [h.z + h.hd, dz, h.z - h.hd, ...(h.hd > 3 ? [h.z - 0.2] : [])]) dot(-h.hw + i * bw, zz, 0.22);
  for (let i = 0; i < h.bays; i++) if (!h.mo.includes(i)) rect(-h.hw + i * bw, -h.hw + (i + 1) * bw, dz - 0.08, dz + 0.08);
  for (const s of [-1, 1]) at(s * (h.hw + 0.48), h.z, 0.34, h.hd * 2 + 0.5);
  if (h.kin) rect(-h.hw - 0.6, h.hw + 0.6, h.z - h.hd - 0.65, h.z - h.hd - 0.3);
}
// tường bao, cổng
rect(-13, -1.75, 29.2, 29.8); rect(1.75, 13, 29.2, 29.8); dot(-2.25, 29.5, 0.6); dot(2.25, 29.5, 0.6);
for (const s of [-1, 1]) { dot(s * 5, 20.4, 0.35); dot(s * 5, 25.4, 0.35); dot(s * 11.0, 22.8, 0.25); dot(s * 11.5, 27, 0.25); }
if (TET) for (const s of [-1, 1]) { dot(s * 2.7, 9.1, 0.42); dot(s * 5.6, 9.3, 0.38); dot(s * 2.7, 4.6, 0.36); dot(s * 3.4, 27.6, 0.46); dot(s * 5.0, 27.8, 0.4); }
// sân
dot(0, 11.2, 1.3); at(0, 16.6, 4.4, 0.9); dot(-9.2, 13.5, 1.0); dot(9.6, 9.5, 1.0); dot(-10, 10, 0.35); dot(8.6, 15, 0.35);
for (const s of [-1, 1]) { dot(s * 5, 9, 0.35); dot(s * 5, 14.2, 0.35); for (const x of [5.6, 7.4, 9.2]) dot(s * x, 7.6, 0.42); dot(s * 11.3, 7, 0.25); dot(s * 10.6, 12, 0.25); dot(s * 11.6, 17.5, 0.25); }
dot(-8.2, 17.2, 1.35); dot(8.4, 18.2, 1.35); at(-7.4, 12, 2.2, 1.2); at(7.2, 12.4, 2.2, 1.2);
// đồ trong nhà
at(0, -0.6, 2.8, 0.9); at(0, 0.62, 2.35, 0.75); at(0, -7.55, 2.35, 0.75);
for (const s of [-1, 1]) { dot(s * 1.85, -0.5, 0.4); dot(s * 2.15, -2.15, 0.2); dot(s * 2.65, -2.15, 0.2); dot(s * 6.7, -1.45, 0.75); dot(s * 4.95, -1.8, 0.65); at(s * 8.72, 1.7, 0.4, 3.6); at(s * 7.2, 3.0, 2.3, 1.7); at(s * 7.2, 0.15, 2.0, 1.1); at(s * 6.2, -9.25, 2.0, 1.1); dot(s * 5.06, -9.03, 0.2); dot(s * 7.34, -9.03, 0.2); dot(s * 6.06, 0.42, 0.2); dot(s * 8.34, 0.42, 0.2); dot(s * 1.28, -18.55, 0.2); dot(s * 5.7, -18.8, 0.2); at(s * 1.85, -18.8, 0.7, 0.55); at(s * 4.6, -19.05, 1.8, 0.9); dot(s * 1.85, -8.8, 0.45); at(s * 3.05, -19.0, 0.95, 0.65); }
at(0, -9.05, 3.6, 1.35); at(0, -19.05, 2.3, 1.5);

export function blocked(x, z) {
  if (x < -12.6 || x > 12.6 || z < -23 || z > 32.2) return true;
  for (const [a, b, c, d] of rects) if (x > a - R0 && x < b + R0 && z > c - R0 && z < d + R0) return true;
  for (const [a, b, r] of circles) if ((x - a) ** 2 + (z - b) ** 2 < (r + R0) ** 2) return true;
  return false;
}
// bước đi: trượt dọc tường, chỉ lên xuống được ở bậc thềm
export function step(p, dx, dz) {
  const n = Math.ceil(Math.hypot(dx, dz) / 0.08) || 1;
  for (let i = 0; i < n; i++) for (const [mx, mz] of [[dx / n, 0], [0, dz / n]]) {
    const x = p.x + mx, z = p.z + mz;
    if (!blocked(x, z) && Math.abs(floorAt(x, z) - floorAt(p.x, p.z)) <= 0.2) { p.x = x; p.z = z; }
  }
}

const SPAWN = { thanlinh: [-5.4, 2.0], thodia: [5.4, 2.0], anhhung: [-4.4, -7.5], thanhtuong: [-4.4, -7.5], le_tien: [0, 2.4], le_trung: [0, -6.2], le_hau: [0, -16.6], bacho: [4.4, -7.5], chieumuc: [3.0, -15.6], maigo: [0, 2.8], luhuong: [0, 14.2], san: [0, 14.2], tienduong: [3.68, 9.5], tdtrong: [0, 2.6], chiengtrong: [3.4, 0.6], trongchuong: [-3.4, 0.6], phan: [4.4, 3.6], banda: [-5.6, 17], trungduong: [0, -6.2], haucung: [0, -15.4] };

export function diBo({ C, box }) {
  const joy = document.getElementById("joy"), knob = joy.firstElementChild;
  const p = { x: 0, z: 31.6 }; let on = false, yaw = 0, pitch = 0, y = EYE, jx = 0, jy = 0, jid = null, lid = null, lx = 0, ly = 0;
  const keys = {};
  addEventListener("keydown", (e) => { if (on && /^(Arrow|Key[WASD])/.test(e.code)) { keys[e.code] = 1; e.preventDefault(); } });
  addEventListener("keyup", (e) => (keys[e.code] = 0));
  addEventListener("blur", () => { for (const k in keys) keys[k] = 0; });
  function stick(e) { const r = joy.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, z = (e.clientY - r.top - R) / R; const m = Math.hypot(x, z); if (m > 1) { x /= m; z /= m; } jx = x; jy = z; knob.style.transform = "translate(" + x * R * 0.6 + "px," + z * R * 0.6 + "px)"; }
  const release = () => { jid = null; jx = jy = 0; knob.style.transform = ""; };
  joy.addEventListener("pointerdown", (e) => { jid = e.pointerId; joy.setPointerCapture(jid); stick(e); });
  joy.addEventListener("pointermove", (e) => { if (e.pointerId === jid) stick(e); });
  joy.addEventListener("pointerup", release); joy.addEventListener("pointercancel", release);
  box.addEventListener("pointerdown", (e) => { if (on && lid === null) { lid = e.pointerId; lx = e.clientX; ly = e.clientY; } });
  box.addEventListener("pointermove", (e) => { if (!on || e.pointerId !== lid) return; yaw += (e.clientX - lx) * 0.006; pitch = clamp(pitch + (e.clientY - ly) * 0.004, -0.7, 0.9); lx = e.clientX; ly = e.clientY; });
  const end = (e) => { if (e.pointerId === lid) lid = null; };
  box.addEventListener("pointerup", end); box.addEventListener("pointercancel", end);
  return {
    get on() { return on; },
    pos: p,
    set(v, stop) {
      on = v; joy.hidden = !v; document.body.classList.toggle("walk", v); release(); lid = null;
      for (const k in keys) keys[k] = 0;
      if (v) { const s = SPAWN[stop] || [0, 31.6]; p.x = s[0]; p.z = s[1]; yaw = pitch = 0; y = floorAt(p.x, p.z) + EYE; }
      C.fov = v ? (C.aspect < 1 ? 70 : 55) : (C.aspect < 1 ? 58 : 42); C.updateProjectionMatrix();
    },
    tick(dt) {
      const f = -jy + (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
      const r = jx + (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
      yaw += ((keys.ArrowLeft ? 1 : 0) - (keys.ArrowRight ? 1 : 0)) * dt * 1.8;
      // yaw = 0 là nhìn về phía hậu cung (-z); vuốt sang phải thì cảnh chạy theo ngón tay
      const fx = -Math.sin(yaw), fz = -Math.cos(yaw), sp = 2.8 * dt;
      if (f || r) step(p, (fx * f - fz * r) * sp, (fz * f + fx * r) * sp);
      y += (floorAt(p.x, p.z) + EYE - y) * Math.min(1, dt * 10);
      C.position.set(p.x, y, p.z);
      C.lookAt(p.x + fx * Math.cos(pitch), y + Math.sin(pitch), p.z + fz * Math.cos(pitch));
    },
  };
}
