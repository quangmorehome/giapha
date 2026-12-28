// Đi lại tự do: góc nhìn người đứng, cần điều khiển, bậc thềm, chặn tường và đồ vật
import { tru } from "./tru.js";
import { TET } from "./tet.js";
import { nhanVat } from "./nhanvat.js";
const R0 = 0.26;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function floorAt(x, z) {
  const ax = Math.abs(x), loi = (w, ben, wb) => ax <= w || Math.abs(ax - ben) <= wb; // bậc giữa hoặc hai bên
  if (ax <= 9.9 && z >= -3.1 && z <= 6.5) return 0.67;
  if (ax <= 8.5 && z >= -11.6 && z <= -4.7) return 1.22;
  if (ax <= 7.1 && z >= -20.7 && z <= -13.3) return 1.77;
  // mỗi bậc một độ cao đúng như khối đá
  const bac = (z0, cao, thap, n) => { const j = Math.floor((z - z0) / 0.32); return j < n ? cao - ((cao - thap) / n) * Math.max(0, j) : thap; };
  const hong = (L, h) => { const n = Math.ceil(h / 0.14), i = Math.floor(((ax - 6.2) / L) * n); return i < n ? (h * (n - i)) / n : 0; };
  if (z > 6.5 && z < 8.11) return loi(1.5, 3.68, 1.1) ? bac(6.51, 0.67, 0, 5) : 0;
  if (ax > 6.2 && ax <= 7.6 && z > -4.7 && z < -3.1) return hong(1.4, 0.67);
  if (ax > 6.2 && ax <= 8.4 && z > -13.3 && z < -11.6) return hong(2.2, 1.22);
  if (ax <= 6.2 && z > -4.7 && z < -3.1) return loi(1.3, 3.5, 1.0) ? bac(-4.7, 1.22, 0.67, 4) : 0.67;
  if (ax <= 6.2 && z > -13.3 && z < -11.6) return loi(1.3, 3.5, 1.0) ? bac(-13.3, 1.77, 1.22, 4) : 1.22;
  return 0;
}

const AO_Z = 32.7, AO_R = 7.5; // ao sen bán nguyệt trước cổng
// chỗ ngồi: x, z, hướng mặt, độ cao mặt ghế (so với nền), kiểu
const GHE = [];
for (const [tx, tz] of [[-7.9, 17.6]]) for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.7854, x = tx + Math.cos(a) * 1.0, z = tz + Math.sin(a) * 1.0; GHE.push({ x, z, mat: Math.atan2(tx - x, tz - z), cao: 0.45, kieu: "tra" }); }
for (const [cx, cz] of [[-7.4, 12], [7.2, 12.4]]) for (const s of [-1, 1]) GHE.push({ x: cx + 0.15, z: cz + s * 0.42, mat: s > 0 ? 0 : Math.PI, cao: 0.54, kieu: "nghi" });
// phản: ngồi xếp bằng trên mặt phản, hai chỗ đối diện nhau, không quay lưng về ban thờ
for (const s of [-1, 1]) { GHE.push({ x: s * 6.42, z: 2.7, mat: s * Math.PI / 2, cao: 0.63, kieu: "xep" }); GHE.push({ x: s * 7.98, z: 2.7, mat: -s * Math.PI / 2, cao: 0.63, kieu: "xep" }); }
// mặt bàn trước chỗ ngồi: [cao so với nền, xa phía trước]
const banTra = (c) => (c.kieu === "xep" ? [0.69, 0.72] : [0.78, 0.5]);
const rects = [], circles = [], tuong = []; // tuong: vách cao chắn tầm nhìn của máy quay
const rect = (x0, x1, z0, z1) => rects.push([x0, x1, z0, z1]);
const at = (x, z, w, d) => rect(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
for (const s of [-1, 1]) at(s * 10.8, 31.2, 1.3, 1.3); // gốc bàng, gốc phượng cạnh ao
const dot = (x, z, r) => circles.push([x, z, r]);
// ba toà nhà: cột, cửa đóng, tường
for (const h of [{ z: 1.6, hw: 9.2, hd: 4.2, bays: 5, mo: [1, 2, 3], xs: [-9.2, -5.95, -2.7, 2.7, 5.95, 9.2] }, { z: -8.2, hw: 7.8, hd: 2.8, bays: 5, mo: [1, 2, 3], xs: [-7.8, -5.2, -2.7, 2.7, 5.2, 7.8] }, { z: -17, hw: 6.4, hd: 3, bays: 3, mo: [0, 1, 2], xs: [-6.4, -3, 3, 6.4], kin: true }]) {
  const dz = h.z + h.hd - 1.5;
  for (let i = 0; i <= h.bays; i++) for (const zz of [h.z + h.hd, dz, h.z - h.hd, ...(h.hd > 3 ? [h.z - 0.2] : [])]) dot(h.xs[i], zz, 0.22);
  for (let i = 0; i < h.bays; i++) if (!h.mo.includes(i)) { rect(h.xs[i], h.xs[i + 1], dz - 0.08, dz + 0.08); tuong.push(rects[rects.length - 1]); }
  for (const s of [-1, 1]) { at(s * (h.hw + 0.48), h.z, 0.34, h.hd * 2 + 0.5); tuong.push(rects[rects.length - 1]); }
  if (h.kin) { rect(-h.hw - 0.6, h.hw + 0.6, h.z - h.hd - 0.65, h.z - h.hd - 0.3); tuong.push(rects[rects.length - 1]); }
}
// vách sau ban thờ tiền đường
rect(-2.7, 2.7, -1.58, -1.42); tuong.push(rects[rects.length - 1]);
// tường bao, cổng
rect(-13, -1.75, 29.2, 29.8); rect(1.75, 13, 29.2, 29.8); dot(-2.25, 29.5, 0.6); dot(2.25, 29.5, 0.6);
tuong.push([-13, -1.75, 29.2, 29.8], [1.75, 13, 29.2, 29.8], [-2.2, 2.2, 16.15, 17.05]);
for (const s of [-1, 1]) { dot(s * 5, 20.4, 0.35); dot(s * 5, 25.4, 0.35); if (s > 0) { dot(11.0, 22.8, 0.25); dot(11.5, 27, 0.25); } }
if (TET) for (const s of [-1, 1]) { dot(s * 2.7, 9.1, 0.42); dot(s * 5.6, 9.3, 0.38); dot(s * 2.7, 4.6, 0.36); dot(s * 3.4, 27.6, 0.46); dot(s * 5.0, 27.8, 0.4); }
// lầu trà (cột, lan can, bàn)
for (let i = 0; i < 8; i++) { const p = (k) => [-7.9 + Math.cos((k / 8) * 6.2832 + 0.3927) * 1.7, 17.6 + Math.sin((k / 8) * 6.2832 + 0.3927) * 1.7]; const a = p(i), b = p(i + 1); dot(a[0], a[1], 0.12); if (i !== 7 && i !== 1) for (const t of [0.25, 0.5, 0.75]) dot(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.12); }
dot(-7.9, 17.6, 0.62);
// bệ trụ cổng và hai cánh cổng mở
for (const s of [-1, 1]) { at(s * 2.25, 29.5, 1.25, 1.25); at(s * 5.2, 29.5, 1.05, 1.05); at(s * 1.705, 28.17, 0.18, 1.66); }
for (const [x, z] of [[-3.7, 25.2], [3.7, 25.2], [8.2, 18.2], [8.0, 22.6], [8.2, 26.6]]) dot(x, z, 0.55); // bonsai
// sân
dot(0, 11.2, 1.3); at(0, 16.6, 4.4, 0.9); dot(-9.2, 13.5, 1.0); dot(9.6, 9.5, 1.0); dot(-10, 10, 0.35); dot(8.6, 15, 0.35);
for (const s of [-1, 1]) { dot(s * 5, 9, 0.35); dot(s * 5, 14.2, 0.35); for (const x of [5.6, 7.4, 9.2]) dot(s * x, 7.6, 0.42); dot(s * 11.3, 7, 0.25); dot(s * 10.6, 12, 0.25); dot(s * 11.6, 17.5, 0.25); }
at(-7.4, 12, 2.2, 1.2); at(7.2, 12.4, 2.2, 1.2);
for (const s of [-1, 1]) for (const z of [-12.8, -17.3, -21.8]) dot(s * 10.3, z, 0.3); // gốc bàng, phượng
// đồ trong nhà
at(0, -0.6, 2.8, 0.9); at(0, 0.62, 2.95, 0.75); at(0, -7.9, 2.95, 0.75);
for (const s of [-1, 1]) { dot(s * 2.15, -0.5, 0.4); dot(s * 2.15, -1.15, 0.2); dot(s * 2.65, -1.15, 0.2); dot(s * 6.7, -1.45, 0.75); dot(s * 4.95, -1.8, 0.65); at(s * 8.72, 1.7, 0.4, 3.6); at(s * 7.2, 2.7, 2.3, 1.7); at(s * 7.2, 0.15, 2.0, 1.1); at(s * 6.2, -10.35, 2.0, 1.1); dot(s * 5.06, -10.13, 0.2); dot(s * 7.34, -10.13, 0.2); dot(s * 6.06, 0.42, 0.2); dot(s * 8.34, 0.42, 0.2); dot(s * 1.28, -19.05, 0.2); dot(s * 5.7, -19.3, 0.2); at(s * 4.6, -19.55, 1.8, 0.9); dot(s * 1.85, -9.9, 0.45); at(s * 3.05, -19.5, 0.95, 0.65); }
at(0, -9.35, 3.6, 1.35); at(0, -19.55, 2.3, 1.5); at(0, -18.2, 2.95, 0.75);

for (const z of [1.25, -7.27, -17.57]) dot(0, z, 0.24); // đôn lư hương
// rồng đá hai bên bậc thềm: không đi xuyên qua
for (const [z0, x, d] of [[6.68, 1.78, 2.2], [-4.53, 1.58, 1.9], [-13.13, 1.58, 1.9]]) for (const s of [-1, 1]) rect(s * x - 0.28, s * x + 0.28, z0 - 0.6, z0 + d);
const vach = (x, z) => x < -12.8 || x > 12.8 || z < -23.2 || tuong.some(([a, b, c, d]) => x > a - 0.15 && x < b + 0.15 && z > c - 0.15 && z < d + 0.15);
export function blocked(x, z) {
  if (x < -12.6 || x > 12.6 || z < -23 || z > 43) return true;
  if (z > AO_Z - R0 && Math.hypot(x, z - AO_Z) < AO_R + R0) return true; // mặt ao: đi vòng quanh được, không lội xuống
  for (const [a, b, c, d] of rects) if (x > a - R0 && x < b + R0 && z > c - R0 && z < d + R0) return true;
  if (((x + 9.35) / 3.5) ** 2 + ((z - 24.6) / 4.15) ** 2 < 1) return true; // thảm cỏ quanh đại thụ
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

const SPAWN = { thanlinh: [-5.4, 2.0], thodia: [5.4, 2.0], anhhung: [-4.4, -8.6], thanhtuong: [-4.4, -8.6], le_tien: [0, 2.4], le_trung: [0, -6.65], le_hau: [0, -16.6], bacho: [4.4, -8.6], chieumuc: [4.6, -16.6], maigo: [0, 2.8], luhuong: [0, 14.2], san: [0, 14.2], tienduong: [3.68, 9.5], tdtrong: [0, 2.6], chiengtrong: [3.4, 0.6], trongchuong: [-3.4, 0.6], phan: [4.4, 3.6], lautra: [-4.6, 17.6], trungduong: [0, -7.4], haucung: [0, -16.2] };

export function diBo({ C, box, S, onHuong, onCa }) {
  const nutGan = document.getElementById("gan"); let ganGi = null, ngoi = null;
  const joy = document.getElementById("joy"), knob = joy.firstElementChild;
  const p = { x: 0, z: 31.6 }; let on = false, yaw = 0, pitch = 0, y = 0, jx = 0, jy = 0, jid = null, lid = null, lx = 0, ly = 0;
  let loai = "nam", nguoi = null, mat = Math.PI, moi = true, cam = null, cho = 0; const kho = {}, mayO = { x: 0, y: 0, z: 0 };
  try { loai = localStorage.getItem("nt.nv") || "nam"; } catch (e) {}
  function chon(l) {
    huy(); loai = l; try { localStorage.setItem("nt.nv", l); } catch (e) {}
    if (nguoi) nguoi.visible = false;
    nguoi = kho[l] || (kho[l] = nhanVat(l)); if (!nguoi.parent) S.add(nguoi);
    if (ngoi) dungDay();
    nguoi.visible = on; nguoi.rotation.y = mat; nguoi.position.set(p.x, y, p.z); nguoi.userData.lam(null); cho = 0;
    return loai;
  }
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
  box.addEventListener("pointermove", (e) => { if (!on || e.pointerId !== lid) return; yaw += (e.clientX - lx) * 0.006; pitch = clamp(pitch + (e.clientY - ly) * 0.004, -0.32, 0.7); lx = e.clientX; ly = e.clientY; });
  const end = (e) => { if (e.pointerId === lid) lid = null; };
  box.addEventListener("pointerup", end); box.addEventListener("pointercancel", end);
  // thắp hương gần ban thờ nào thì thắp cho ban ấy
  const ganBan = () => (Math.abs(p.x) > 4 ? null : p.z > 0 && p.z < 5.5 ? "tien" : p.z > -8 && p.z < -3.5 ? "trung" : p.z > -18.6 && p.z < -13.5 ? "hau" : null);
  function dungDay() { if (!ngoi) return; p.x = ngoi.truoc[0]; p.z = ngoi.truoc[1]; ngoi = null; if (nguoi) nguoi.userData.ngoi(null); }
  function timGan() {
    if (ngoi) return { kieu: "dung", chu: "⬆ Đứng dậy" };
    let g = null, gan = 1.25;
    for (const c of GHE) { const d = Math.hypot(c.x - p.x, c.z - p.z); if (d < gan && Math.abs(floorAt(c.x, c.z) - floorAt(p.x, p.z)) < 0.2) { gan = d; g = c; } }
    if (g) return { kieu: g.kieu, ghe: g, chu: g.kieu === "nghi" ? "🛏 Ngồi nghỉ" : "🍵 Ngồi uống trà" };
    const xa = p.z >= AO_Z ? Math.hypot(p.x, p.z - AO_Z) - AO_R : Math.abs(p.x) <= AO_R ? AO_Z - p.z : 9;
    return xa < 1.4 ? { kieu: "ca", chu: "🐟 Cho cá ăn" } : null;
  }
  if (nutGan) nutGan.onclick = () => {
    const g = ganGi; if (!g || !on || !nguoi) return;
    huy();
    if (g.kieu === "dung") return dungDay();
    if (g.kieu === "ca") return choCa();
    ngoiVao(g.ghe);
  };
  function ngoiVao(c) { ngoi = { c, truoc: [p.x, p.z] }; p.x = c.x; p.z = c.z; mat = c.mat; nguoi.rotation.y = mat; nguoi.userData.ngoi({ kieu: c.kieu, cao: c.cao, ban: banTra(c) }); }
  function choCa() {
    let x, z; if (p.z < AO_Z) { x = clamp(p.x, -5.5, 5.5); z = AO_Z + 1.3; } else { const a = Math.atan2(p.z - AO_Z, p.x), r = AO_R - 1.4; x = Math.cos(a) * r; z = Math.max(AO_Z + 1, AO_Z + Math.sin(a) * r); }
    // ném gần mép ao phía người đứng
    { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz) || 1, k = Math.min(d, 2.1) / d; x = p.x + dx * k; z = Math.max(AO_Z + 0.5, p.z + dz * k); }
    mat = Math.atan2(x - p.x, z - p.z); nguoi.userData.lam("rac");
    // mỗi lần vẩy tay chỉ vài viên rời khỏi bàn tay
    for (const t of [1.45, 3.05, 4.65]) hen(t, () => { if (onCa) onCa(nguoi.userData.tayPhai(), x + (Math.random() - 0.5) * 0.3, z + (Math.random() - 0.5) * 0.3); });
    hen(5.9, () => {});
  }
  function lamCuChi(ten) { const d = ten === "huong" && ganLu(); if (d) mat = Math.atan2(BAN[d][0] - p.x, BAN[d][1] - p.z); nguoi.userData.lam(ten); cho = ten === "huong" ? 8 : 0; }
  /* ----- tự đi một vòng quanh nhà thờ, làm đủ các việc ----- */
  let vong = null, dangDi = false, nhanh = 1;
  const nutVong = () => document.querySelector('#nvl [data-l="tour"]');
  function batVong() {
    huy(); dungDay(); p.x = 0; p.z = 31.6; y = floorAt(p.x, p.z); yaw = pitch = 0; mat = Math.PI; moi = true;
    const den = (x, z) => () => { dangDi = true; diToi(chinh, x, z, () => (dangDi = false)); }, lam = (ten) => () => hen(0.6, () => lamCuChi(ten));
    vong = [
      () => choCa(),
      den(0, 27), den(2.8, 19), den(2.8, 14.2), den(0, 13), lam("huong"),
      den(3.6, 12.5), den(3.6, 6.5), den(3.6, 3.2), den(0, 2.6), lam("huong"),
      den(3.6, 3), den(3.6, -1.98), den(0, -1.98), den(3.6, -1.98), den(3.6, -6.2), den(0, -6.2), lam("huong"),
      den(0, -6.2), den(3.6, -6.2), den(3.6, -11.75), den(3.9, -16.3), den(0, -16.3), lam("huong"),
      den(-3.9, -16.3), den(-3.9, -11.75), den(-10.5, -11.75), den(-10.5, -3.18), den(-12, 1), den(-12, 6), den(-10.5, 6.6), den(-10.5, 8.8), den(-5.6, 10.5), den(-3.4, 11), den(-3.4, 17.6), den(-5.4, 17.6),
      () => { const c = GHE.find((g) => g.kieu === "tra" && g.x < 0 && g.z > 10); diToi(chinh, -6.2, 17.6, () => hen(0.4, () => { ngoiVao(c); hen(11, dungDay); hen(12, () => {}); })); },
      den(-5.4, 17.6), den(-3, 19), den(0, 27), den(0, 31.6), lam("chap"), () => hen(3, () => {}),
    ];
    const n = nutVong(); if (n) n.textContent = "⏹ Dừng tự đi";
  }
  function tatVong() { vong = null; const n = nutVong(); if (n) n.textContent = "▶ Tự đi một vòng"; }
  function chayVong(dt) {
    if (!vong) return;
    if (!buoc && !viec.length && !phu && cho <= 0) { const v = vong.shift(); dangDi = false; if (!v) { tatVong(); nguoi.userData.lam(null); return; } v(); }
    // máy quay chỉ xoay theo khi đang đi; lúc làm động tác thì giữ nguyên góc nhìn
    if (buoc && dangDi) { let q = mat + Math.PI - yaw; q = Math.atan2(Math.sin(q), Math.cos(q)); yaw += q * Math.min(1, dt * 1.6); }
  }
  /* ----- cảnh sinh hoạt khi ngắm toàn cảnh: trẻ nô đùa, người lớn uống trà ----- */
  let dan = null, tg = 0;
  function canh(dt, hien, dem, mua) {
    if (!dan) { if (!hien) return;
      const ghe = GHE.filter((g) => g.kieu === "tra" && g.cao < 0.5);
      const nghi = GHE.find((g) => g.kieu === "nghi" && g.x > 0); // chỗ 0 trong lầu để trống cho người xem
      dan = [ghe[1], ghe[2], ghe[3], nghi].map((c, i) => { const n = nhanVat(["cu", "ba", "nam", "nu"][i]); S.add(n); n.position.set(c.x, floorAt(c.x, c.z), c.z); n.rotation.y = c.mat; n.userData.ngoi({ kieu: c.kieu, cao: c.cao, ban: banTra(c) }); return { n, lech: i * 2.7, ngay: i === 2, nghi: i === 3 ? c : null }; });
      for (const [i, l] of ["be", "gai"].entries()) { const n = nhanVat(l); S.add(n); dan.push({ n, tre: i }); } }
    if (!hien) { for (const d of dan) d.n.visible = false; return; }
    tg += dt;
    for (const d of dan) { d.n.visible = !(dem && (d.tre !== undefined || d.ngay)); if (!d.n.visible) continue;
      // người ngồi ghế ngoài sân: mưa thì đứng dậy vào tiền đường, tạnh thì ra ngồi lại
      if (d.nghi && (mua || d.tru)) {
        const c = d.nghi, q = d.n.position; if (!d.tru) d.n.userData.ngoi(null);
        const tr = tru(d, mua, q, 3.6, [3.1, 2.7], dt, 1.3);
        if (tr) { q.set(tr.x, floorAt(tr.x, tr.z), tr.z); d.n.rotation.y = tr.h; d.n.userData.tick(dt, tr.di ? 1.3 : 0); continue; }
        q.set(c.x, floorAt(c.x, c.z), c.z); d.n.rotation.y = c.mat; d.n.userData.ngoi({ kieu: c.kieu, cao: c.cao, ban: banTra(c) });
      }
      if (d.tre === undefined) { d.n.userData.tick(dt + d.lech, 0); d.lech = 0; continue; }
      // đuổi nhau vòng quanh sân, thỉnh thoảng dừng lại
      const q = d.n.position, tr = tru(d, mua, q, 3.6, [[3.9, 3.1], [4.5, 4.4]][d.tre], dt, 2);
      if (tr) { q.set(tr.x, floorAt(tr.x, tr.z), tr.z); d.n.rotation.y = tr.h; d.n.userData.tick(dt, tr.di ? 2 : 0); continue; }
      const t = tg % 14, chay = t < 11 ? 1 : 0; d.g = (d.g === undefined ? d.tre * 1.3 : d.g) + dt * 0.42 * Math.min(1, t, Math.max(0, 11 - t));
      const r = 2.5 + Math.sin(d.g * 2 + d.tre * 2) * 0.5, x = Math.sin(d.g) * r, z = 22.4 + Math.cos(d.g) * r;
      const vx = x - d.n.position.x, vz = z - d.n.position.z, v = dt > 0 ? Math.hypot(vx, vz) / dt : 0;
      if (v > 0.15 && v < 4) d.n.rotation.y = Math.atan2(vx, vz); else if (!chay) d.n.rotation.y = Math.atan2(-x, 22.4 - z);
      d.n.position.set(x, floorAt(x, z), z); d.n.userData.tick(dt, v < 4 ? v : 0);
    }
  }
  /* ----- việc hẹn giờ và dâng, cắm hương ----- */
  let viec = [], phu = null, buoc = null;
  const hen = (t, f) => viec.push({ t, f });
  function huy() { if (lui) { p.x = lui[0]; p.z = lui[1]; lui = null; } chinh.tuDo = false; tatVong(); chinh.toc = 0; viec = []; buoc = null; cho = 0; if (phu) { phu.n.visible = false; phu = null; } if (nguoi) nguoi.userData.lam(null); }
  // bàn thờ: [x bát hương, z bát hương, độ cao miệng, z chỗ đứng cắm]; mọi ban đều quay mặt ra cửa (+z)
  const BAN = { san: [0, 11.85, 1.86, 12.35], tien: [0, 1.29, 1.6, 1.8], trung: [0, -7.23, 2.15, -6.72], hau: [0, -17.53, 2.7, -17.02],
    thanlinh: [-7.2, 0.44, 1.86, 0.95], thodia: [7.2, 0.44, 1.86, 0.95], tran: [-6.2, -9.95, 2.36, -9.55], bacho: [6.2, -10.11, 2.42, -9.6], chieu: [-4.6, -19.4, 2.98, -18.82], muc: [4.6, -19.4, 2.98, -18.82] };
  let lui = null; // chỗ lùi ra sau khi cắm (lúc cắm đứng sát bệ)
  // ban gần nhất ở phía trước mặt, cùng cấp nền
  const ganLu = () => { let chon = null, gan = 1e9; for (const [k, [x, z, , sz]] of Object.entries(BAN)) { const chinh_ = x === 0, dx = Math.abs(p.x - x), dz = p.z - z;
    if (dx > (chinh_ ? 3.6 : 1.9) || dz < 0.2 || dz > (chinh_ ? 4.6 : 2.6) || Math.abs(floorAt(p.x, p.z) - floorAt(x, sz)) > 0.2) continue;
    const d = Math.hypot(dx, dz - 0.6); if (d < gan) { gan = d; chon = k; } } return chon; };
  // đi tới điểm (x, z) rồi làm tiếp; vướng thì dừng tại chỗ
  function diToi(a, x, z, xong, giu) { let ket = 0; buoc = (dt) => {
    const dx = x - a.vt.x, dz = z - a.vt.z, d = Math.hypot(dx, dz), s = Math.min(d, 1.1 * dt), x0 = a.vt.x, z0 = a.vt.z;
    a.huongDi = d; if (d > 0.06) { if (a.tuDo) { a.vt.x += (dx / d) * s; a.vt.z += (dz / d) * s; } else step(a.vt, (dx / d) * s, (dz / d) * s); if (giu) giu(); else a.huong(Math.atan2(dx, dz)); }
    const di = Math.hypot(a.vt.x - x0, a.vt.z - z0); a.toc = dt > 0 ? di / dt : 0; ket = di < s * 0.3 ? ket + dt : 0;
    if (d <= 0.06 || ket > 0.25) { a.toc = 0; buoc = null; xong(); } }; }
  const chinh = { vt: p, toc: 0, huong: (g) => (mat = g) };
  // suốt lúc cắm hương người luôn nhìn về bàn thờ, kể cả khi bước ngang hay bước lùi
  function camHuong(a, n, d, xong) { const [bx, bz, ly, sz] = BAN[d], tuDo = a.tuDo, nhin = () => a.huong(Math.PI), ra = [bx, sz + 0.45]; n.userData.lam("dua");
    const vao = () => { a.tuDo = true; if (a === chinh) lui = ra;
      diToi(a, bx, sz, () => { nhin(); hen(0.6, () => { n.userData.dich = { x: bx, y: ly, z: bz }; n.userData.lam("cam"); hen(1.45, () => onHuong && onHuong(d));
        hen(2.7, () => diToi(a, ra[0], ra[1], () => { a.tuDo = tuDo; if (a === chinh) lui = null; nhin(); if (xong) xong(); }, nhin)); }); }, nhin); };
    if (a.vt.z <= ra[1] + 0.05 && Math.abs(a.vt.x - bx) < 0.8) vao(); else diToi(a, ra[0], ra[1], vao, nhin); }
  function sauVai() { const d = ganLu(); if (!d) return nguoi.userData.lam(null);
    if (loai !== "be" && loai !== "gai") return camHuong(chinh, nguoi, d);
    // trẻ con: người lớn tới đón hương sau khi vái rồi cắm hộ
    const n = kho.phu || (kho.phu = nhanVat(loai === "be" ? "nam" : "nu")); if (!n.parent) S.add(n);
    const tre = nguoi, fx = Math.sin(mat), fz = Math.cos(mat), goc0 = mat;
    tre.userData.lam("dua");
    const a = { n, tuDo: true, toc: 0, vt: { x: p.x + fz * 1.5 + fx * 0.3, z: p.z - fx * 1.5 + fz * 0.3 }, huong(g) { this.g = g; }, g: goc0 };
    phu = a; n.visible = true; n.userData.coHuong = false; n.userData.lam(null); n.position.set(a.vt.x, floorAt(a.vt.x, a.vt.z), a.vt.z);
    hen(0.6, () => diToi(a, p.x + fx * 0.72, p.z + fz * 0.72, () => { a.huong(goc0 + Math.PI); n.userData.lam("nhan");
      hen(1.3, () => { n.userData.coHuong = true; tre.userData.lam("chap"); n.userData.lam("dua");
        hen(0.7, () => camHuong(a, n, d, () => { diToi(a, p.x + fz * 1.2, p.z - fx * 1.2, () => { a.huong(goc0); tre.userData.lam(null); hen(3, () => { n.visible = false; phu = null; }); }); })); }); })); }
  function chayViec(dt) {
    if (buoc) buoc(dt);
    for (const v of viec.slice()) if ((v.t -= dt) <= 0) { viec.splice(viec.indexOf(v), 1); v.f(); }
    if (phu) { const n = phu.n; let q = phu.g - n.rotation.y; q = Math.atan2(Math.sin(q), Math.cos(q)); n.rotation.y += q * Math.min(1, dt * 10); n.position.set(phu.vt.x, n.position.y + (floorAt(phu.vt.x, phu.vt.z) - n.position.y) * Math.min(1, dt * 10), phu.vt.z); n.userData.tick(dt, phu.toc); }
  }
  return {
    get on() { return on; },
    get loai() { return loai; },
    chon, canh,
    lam(ten) { if (!on || !nguoi) return; if (ten === "speed") { nhanh = nhanh === 1 ? 1.5 : nhanh === 1.5 ? 2 : 1; const n = document.querySelector('#nvl [data-l="speed"]'); if (n) n.textContent = "Tốc độ ×" + String(nhanh).replace(".", ","); return; } if (ten === "tour") return vong ? (huy(), dungDay()) : batVong(); huy(); dungDay(); lamCuChi(ten); },
    pos: p,
    set(v, stop) {
      huy(); if (!v) dungDay(); ganGi = null; if (nutGan) nutGan.hidden = true;
      on = v; joy.hidden = !v; document.body.classList.toggle("walk", v); release(); lid = null;
      for (const k in keys) keys[k] = 0;
      if (v) { const s = SPAWN[stop] || [0, 31.6]; p.x = s[0]; p.z = s[1]; yaw = pitch = 0; mat = Math.PI; y = floorAt(p.x, p.z); moi = true; chon(loai); }
      else if (nguoi) nguoi.visible = false;
      C.fov = v ? (C.aspect < 1 ? 66 : 52) : (C.aspect < 1 ? 58 : 42); C.updateProjectionMatrix();
    },
    tick(dt) {
      const f = -jy + (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
      const r = jx + (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
      yaw += ((keys.ArrowLeft ? 1 : 0) - (keys.ArrowRight ? 1 : 0)) * dt * 1.8;
      // yaw = 0 là nhìn về phía hậu cung (-z); vuốt sang phải thì cảnh chạy theo ngón tay
      const fx = -Math.sin(yaw), fz = -Math.cos(yaw), sp = 1.8 * dt * nhanh, tdt = vong ? dt * nhanh : dt, x0 = p.x, z0 = p.z;
      if ((f || r) && ngoi) dungDay();
      if ((f || r) && (vong || cho > 0 || buoc || viec.length || phu)) huy();
      if (f || r) step(p, (fx * f - fz * r) * sp, (fz * f + fx * r) * sp);
      const dx = p.x - x0, dz = p.z - z0, toc = dt > 0 ? Math.hypot(dx, dz) / dt : 0;
      if (f || r) mat = Math.atan2(fx * f - fz * r, fz * f + fx * r);
      chayViec(tdt); chayVong(tdt);
      y += (floorAt(p.x, p.z) - y) * Math.min(1, tdt * 18);
      nguoi.position.set(p.x, y, p.z);
      let q = mat - nguoi.rotation.y; q = Math.atan2(Math.sin(q), Math.cos(q)); nguoi.rotation.y += q * Math.min(1, dt * 12);
      nguoi.userData.tick(tdt, ngoi ? 0 : toc || chinh.toc);
      const g = timGan(); if (nutGan && (g && g.chu) !== (ganGi && ganGi.chu)) { nutGan.hidden = !g; if (g) nutGan.textContent = g.chu; } ganGi = g;
      if (cho > 0 && (cho -= tdt) <= 0) sauVai();
      // máy quay đi sau lưng, gặp tường thì xích lại gần
      const cao = nguoi.userData.cao, ty = y + (ngoi ? ngoi.c.cao + cao * 0.3 : cao * 0.86), goc = clamp(0.3 + pitch, -0.1, 0.95), xa = ngoi ? 2.5 : 3.3;
      let d = xa * Math.cos(goc);
      for (let t = 0.2; t <= d; t += 0.15) if (vach(p.x - fx * t, p.z - fz * t)) { d = Math.max(0.35, t - 0.25); break; }
      const cx = p.x - fx * d, cz = p.z - fz * d, cy = Math.max(floorAt(cx, cz) + 0.35, ty + Math.sin(goc) * xa), k = moi ? 1 : Math.min(1, dt * 12);
      mayO.x += (cx - mayO.x) * k; mayO.y += (cy - mayO.y) * k; mayO.z += (cz - mayO.z) * k; moi = false;
      C.position.set(mayO.x, mayO.y, mayO.z);
      C.lookAt(p.x + fx * 1.1, ty - 0.2, p.z + fz * 1.1);
      nguoi.visible = Math.hypot(mayO.x - p.x, mayO.z - p.z) > 0.55;
    },
  };
}
