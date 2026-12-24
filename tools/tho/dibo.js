// Đi lại tự do: góc nhìn người đứng, cần điều khiển, bậc thềm, chặn tường và đồ vật
const R0 = 0.26, EYE = 1.65;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function floorAt(x, z) {
  const ax = Math.abs(x);
  if (ax <= 8.7 && z >= -3.3 && z <= 3.3) return 0.67;
  if (ax <= 7.3 && z >= -11.2 && z <= -5.2) return 1.22;
  if (ax <= 5.9 && z >= -18.9 && z <= -12.7) return 1.77;
  if (ax <= 1.7 && z > 3.3 && z <= 4.95) return (0.67 * (4.95 - z)) / 1.65;
  if (ax <= 1.3 && z > -5.2 && z < -3.3) return 0.67 + 0.55 * clamp((-3.9 - z) / 1.3, 0, 1);
  if (ax <= 1.2 && z > -12.7 && z < -11.2) return 1.22 + 0.55 * clamp((-11.2 - z) / 1.4, 0, 1);
  return 0;
}

const rects = [], circles = [];
const rect = (x0, x1, z0, z1) => rects.push([x0, x1, z0, z1]);
const at = (x, z, w, d) => rect(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
const dot = (x, z, r) => circles.push([x, z, r]);
// ba toà nhà: cột, cửa, tường
for (const h of [{ z: 0, hw: 8, hd: 2.6, bays: 5, open: true }, { z: -8.2, hw: 6.6, hd: 2.3, bays: 5, open: true }, { z: -15.8, hw: 5.2, hd: 2.4, bays: 3 }]) {
  const bw = (h.hw * 2) / h.bays, dz = h.z + h.hd - 1.1, gap = bw / 2 - 0.22;
  for (let i = 0; i <= h.bays; i++) for (const zz of [h.z + h.hd, dz, h.z - h.hd]) dot(-h.hw + i * bw, zz, 0.22);
  rect(-h.hw, -gap, dz - 0.08, dz + 0.08); rect(gap, h.hw, dz - 0.08, dz + 0.08);
  for (const s of [-1, 1]) at(s * (h.hw + 0.02), h.z, 0.4, h.hd * 2);
  if (!h.open) rect(-h.hw, h.hw, h.z - h.hd - 0.25, h.z - h.hd + 0.12);
}
// tường bao, cổng
rect(-13, -1.75, 21.2, 21.8); rect(1.75, 13, 21.2, 21.8); dot(-2.25, 21.5, 0.6); dot(2.25, 21.5, 0.6);
// sân
dot(0, 9, 1.3); at(0, 16.6, 4.4, 0.9); dot(-9.2, 13.5, 1.0); dot(9.6, 9.5, 1.0); dot(-7.6, 9.5, 0.35); dot(7.8, 14.5, 0.35);
for (const s of [-1, 1]) { dot(s * 2.6, 6, 0.35); dot(s * 2.6, 12.5, 0.35); for (const x of [3.6, 6, 8.4]) dot(s * x, 4.6, 0.42); dot(s * 11.3, 7, 0.25); dot(s * 10.6, 12, 0.25); dot(s * 11.6, 17.5, 0.25); }
// đồ trong nhà
at(0, -1.0, 2.3, 0.85); at(0, 0.25, 2.05, 0.75);
for (const s of [-1, 1]) { dot(s * 1.55, -0.9, 0.4); dot(s * 2.55, -2.0, 0.22); dot(s * 3.05, -2.0, 0.22); dot(s * 5.9, -0.6, 0.75); dot(s * 3.9, -1.6, 0.65); dot(s * 6.9, -1.35, 0.65); at(s * 4.6, -9.6, 1.7, 0.8); dot(s * 1.75, -9.2, 0.45); at(s * 2.6, -17.4, 0.95, 0.65); }
at(0, -9.45, 3.6, 1.35); at(0, -17.55, 2.3, 1.5);

export function blocked(x, z) {
  if (x < -12.6 || x > 12.6 || z < -20.5 || z > 24.2) return true;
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

const SPAWN = { luhuong: [0, 14], san: [0, 14], tienduong: [0, 6.2], tdtrong: [0, 2.3], chiengtrong: [2.6, 0.8], trongchuong: [-2.6, 0.8], trungduong: [0, -7.6], haucung: [0, -14.2] };

export function diBo({ C, box }) {
  const joy = document.getElementById("joy"), knob = joy.firstElementChild;
  const p = { x: 0, z: 23.6 }; let on = false, yaw = 0, pitch = 0, y = EYE, jx = 0, jy = 0, jid = null, lid = null, lx = 0, ly = 0;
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
      if (v) { const s = SPAWN[stop] || [0, 23.6]; p.x = s[0]; p.z = s[1]; yaw = pitch = 0; y = floorAt(p.x, p.z) + EYE; }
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
