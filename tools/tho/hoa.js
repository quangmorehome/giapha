// Gà cúng, hoa cúc, cành đào, cành mai, chậu đào / mai / quất ngày Tết. Mỗi món gộp còn vài khối theo vật liệu.
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { NHE } from "./muc.js";
import { TET } from "./tet.js";

export { TET };

const V = (x, y, z) => new T.Vector3(x, y, z);
const mem = {};
const vl = (c, r = 0.55, o = {}) => mem[c + ":" + r] || (mem[c + ":" + r] = new T.MeshStandardMaterial(Object.assign({ color: c, roughness: r, side: T.DoubleSide }, o)));
let hat = 11; const rnd = () => (hat = (hat * 16807) % 2147483647) / 2147483647;

// gom hình theo vật liệu rồi xuất thành nhóm
function kho() {
  const bag = new Map();
  const them = (geo, m, pos, quat, scale) => {
    const g = geo.clone(); g.applyMatrix4(new T.Matrix4().compose(pos || V(0, 0, 0), quat || new T.Quaternion(), scale || V(1, 1, 1)));
    if (!bag.has(m)) bag.set(m, []); bag.get(m).push(g);
  };
  const xuat = (parent, x, y, z, k = 1) => {
    const n = new T.Group(); n.position.set(x, y, z); n.scale.setScalar(k);
    for (const [m, list] of bag) { const o = new T.Mesh(mergeGeometries(list, false), m); o.castShadow = o.receiveShadow = true; n.add(o); list.forEach((g) => g.dispose()); }
    parent.add(n); return n;
  };
  return { them, xuat };
}
// ống thuôn dần theo đường cong
function ongThuon(pts, r0, r1, seg = 14, canh = 7) {
  const c = new T.CatmullRomCurve3(pts), g = new T.TubeGeometry(c, seg, 1, canh), P = g.attributes.position, q = V(0, 0, 0), v = V(0, 0, 0);
  for (let i = 0; i <= seg; i++) { c.getPointAt(i / seg, q); const r = r0 + (r1 - r0) * (i / seg); for (let j = 0; j <= canh; j++) { const n = i * (canh + 1) + j; v.fromBufferAttribute(P, n).sub(q).multiplyScalar(r).add(q); P.setXYZ(n, v.x, v.y, v.z); } }
  g.computeVertexNormals(); return g;
}
// mặt cong kín dựng từ các lát elip: [x, tâm y, bán cao, bán rộng]
function than(lat, canh = 28) {
  const c = new T.CatmullRomCurve3(lat.map((l) => V(l[0], l[1], 0))), R = new T.CatmullRomCurve3(lat.map((l, i) => V(i, l[2], l[3]))), N = 34, pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) { const p = c.getPoint(i / N), r = R.getPoint(i / N); for (let j = 0; j <= canh; j++) { const a = (j / canh) * Math.PI * 2; pos.push(p.x, p.y + Math.sin(a) * Math.max(0.001, r.y), Math.cos(a) * Math.max(0.001, r.z)); uv.push(i / N, j / canh); } }
  for (let i = 0; i < N; i++) for (let j = 0; j < canh; j++) { const a = i * (canh + 1) + j, b = a + canh + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// một cánh: dài theo +Z, mặt ngửa +Y; rong: bề rộng, cong: đầu cánh vểnh lên
function canhHoa(dai, rong, cong, nhon = 0.5) {
  const g = new T.PlaneGeometry(1, 1, 4, 7), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) { const u = P.getX(i) * 2, t = P.getY(i) + 0.5, w = rong * Math.pow(Math.sin(Math.PI * Math.min(0.97, 0.06 + t * 0.94)), nhon); P.setXYZ(i, u * w * 0.5, cong * dai * t * t + u * u * w * 0.28, t * dai); }
  g.computeVertexNormals(); return g;
}
const quay = (x, y, z) => new T.Quaternion().setFromEuler(new T.Euler(x, y, z, "YXZ"));

/* ---------- hoa cúc đại đoá ---------- */
let CUC;
function bongCuc() { // nhiều tầng cánh hẹp, ngoài xoè trong cụp
  if (CUC) return CUC; const list = [];
  const tang = NHE ? [[14, 0.062, 0.05], [12, 0.05, -0.35], [9, 0.038, -0.75], [6, 0.026, -1.15]] : [[22, 0.064, 0.08], [20, 0.056, -0.18], [16, 0.048, -0.45], [13, 0.039, -0.75], [9, 0.03, -1.05], [6, 0.022, -1.35]];
  tang.forEach(([n, dai, ngang], i) => { for (let k = 0; k < n; k++) { const g = canhHoa(dai * (0.9 + rnd() * 0.2), 0.0125, 0.34, 0.6); g.applyMatrix4(new T.Matrix4().compose(V(0, i * 0.0045, 0), quay(ngang + (rnd() - 0.5) * 0.14, (k / n) * 6.2832 + i * 0.31, 0), V(1, 1, 1))); list.push(g); } });
  CUC = mergeGeometries(list, false); return CUC;
}
function laRang(dai) { const g = canhHoa(dai, dai * 0.62, 0.12, 0.7), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const t = P.getZ(i) / dai; P.setX(i, P.getX(i) * (1 + Math.sin(t * 19) * 0.22)); } return g; }

export function binhCuc(parent, x, y, z, k, mau) {
  const K = kho(), su = vl(0xeef0ec, 0.14), cuong = vl(0x3f6a26), la = vl(0x35591f, 0.6), hoa = vl(mau, 0.5, { emissive: mau, emissiveIntensity: 0.1 }), nhuy = vl(0xc9a21c, 0.6);
  K.them(new T.LatheGeometry([[0, 0], [0.075, 0], [0.085, 0.015], [0.115, 0.11], [0.085, 0.21], [0.052, 0.28], [0.05, 0.31], [0.085, 0.36], [0.07, 0.36], [0, 0.33]].map((p) => new T.Vector2(...p)), 32), su);
  K.them(new T.TorusGeometry(0.11, 0.008, 6, 32), vl(0x2a4f8f, 0.3), V(0, 0.115, 0), quay(1.5708, 0, 0));
  const L = binhCuc.L;
  L.forEach(([dx, dy, dz], i) => {
    const goc = V(dx * 0.1, 0.3, dz * 0.1), dau = V(dx, dy, dz), giua = goc.clone().lerp(dau, 0.55).add(V(dx * 0.12, 0, 0.02));
    K.them(ongThuon([goc, giua, dau], 0.008, 0.0055, 8, 5), cuong);
    const q = quay(0.55 + dz * 1.6, 0, -dx * 1.5), s = 1.05 + ((i * 7) % 5) * 0.07;
    K.them(bongCuc(), hoa, dau, q, V(s, s, s));
    K.them(new T.SphereGeometry(0.012, 10, 8), nhuy, dau.clone().add(V(0, 0.028, 0).applyQuaternion(q)), q, V(1, 0.6, 1));
    for (let j = 0; j < 3; j++) { const p = goc.clone().lerp(dau, 0.3 + j * 0.2); K.them(laRang(0.11 - j * 0.015), la, p, quay(-0.15 - rnd() * 0.3, i * 1.9 + j * 2.3, 0)); }
  });
  return K.xuat(parent, x, y, z, k);
}
binhCuc.L = [[0, 0.83, 0], [-0.13, 0.74, 0.04], [0.14, 0.73, 0.02], [-0.07, 0.66, 0.1], [0.08, 0.62, 0.1], [-0.18, 0.6, -0.02], [0.19, 0.57, -0.01], [-0.01, 0.54, 0.13], [-0.09, 0.79, -0.06], [0.09, 0.8, -0.05]];

/* ---------- gà trống thiến luộc, cánh tiên ngậm hoa hồng ---------- */
export function gaCung(parent, x, y, z, k = 1) {
  const K = kho(), da = mem.ga || (mem.ga = new T.MeshPhysicalMaterial({ color: 0xe6a62e, roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.2, emissive: 0x3a1c00, side: T.DoubleSide }));
  const mo = vl(0xe9bd4a, 0.35), mao = vl(0xc31f14, 0.45), den = vl(0x1a0d06, 0.2), la = vl(0x2f5f22, 0.55);
  // thân: ức nở phía trước (-X), lưng thuôn về phao câu
  K.them(than([[-0.15, 0.105, 0.012, 0.012], [-0.125, 0.095, 0.068, 0.066], [-0.06, 0.092, 0.086, 0.092], [0.025, 0.095, 0.08, 0.09], [0.1, 0.105, 0.055, 0.064], [0.15, 0.125, 0.028, 0.032], [0.172, 0.148, 0.004, 0.005]]), da);
  // đùi và chân khép hai bên
  for (const s of [-1, 1]) {
    K.them(than([[-0.055, 0.075, 0.008, 0.008], [-0.02, 0.07, 0.042, 0.03], [0.045, 0.058, 0.036, 0.028], [0.085, 0.045, 0.012, 0.012]], 16), da, V(0, 0, s * 0.07));
    K.them(ongThuon([V(0.075, 0.048, s * 0.075), V(0.13, 0.036, s * 0.052), V(0.165, 0.062, s * 0.026)], 0.013, 0.007), mo);
    // cánh tiên: cánh dựng từ sườn, chóp vểnh cao ra sau lưng
    K.them(ongThuon([V(-0.085, 0.11, s * 0.082), V(-0.025, 0.09, s * 0.106), V(0.045, 0.14, s * 0.094), V(0.058, 0.205, s * 0.062)], 0.027, 0.006, 22, 10), da, null, null, null);
    K.them(ongThuon([V(-0.07, 0.145, s * 0.072), V(-0.01, 0.165, s * 0.082), V(0.05, 0.2, s * 0.064)], 0.017, 0.004, 16, 8), da);
  }
  // cổ vươn cong, đầu ngẩng
  K.them(ongThuon([V(-0.105, 0.13, 0), V(-0.15, 0.185, 0), V(-0.145, 0.248, 0), V(-0.163, 0.29, 0)], 0.045, 0.02, 24, 14), da);
  K.them(new T.SphereGeometry(0.029, 20, 14), da, V(-0.172, 0.296, 0), null, V(1.2, 1, 0.9));
  K.them(new T.ConeGeometry(0.012, 0.036, 10), mo, V(-0.214, 0.296, 0), quay(0, 0, 1.7));
  K.them(new T.ConeGeometry(0.008, 0.022, 8), mo, V(-0.209, 0.284, 0), quay(0, 0, 1.45));
  for (let i = 0; i < 5; i++) K.them(new T.SphereGeometry(0.009 + Math.sin((i / 4) * 3.14) * 0.006, 10, 8), mao, V(-0.192 + i * 0.011, 0.323 + Math.sin((i / 4) * 3.14) * 0.01, 0), null, V(0.8, 1.25, 0.4));
  for (const s of [-1, 1]) { K.them(new T.SphereGeometry(0.0055, 8, 6), den, V(-0.181, 0.302, s * 0.024)); K.them(new T.SphereGeometry(0.011, 10, 8), mao, V(-0.184, 0.268, s * 0.009), null, V(0.7, 1.5, 0.5)); }
  // bông hồng ngậm ở mỏ, kèm lá
  const hong = V(-0.232, 0.28, 0);
  for (let i = 0; i < 14; i++) { const r = i < 6 ? 0 : i < 11 ? 1 : 2; K.them(canhHoa(0.03 - r * 0.007, 0.028 - r * 0.005, 0.55, 0.5), vl(0xc4141c, 0.5), hong, quay(-0.25 - r * 0.55, i * 2.4, 0)); }
  for (const s of [-1, 1]) K.them(laRang(0.05), la, hong.clone().add(V(0.008, -0.004, 0)), quay(0.25, s * 1.3, 0));
  return K.xuat(parent, x, y, z, k);
}

/* ---------- đào, mai, quất ---------- */
let NAM; // bông năm cánh: hoa đào, hoa mai
function namCanh() { if (NAM) return NAM; const l = []; for (let i = 0; i < 5; i++) { const g = canhHoa(0.03, 0.028, 0.32, 0.45); g.applyMatrix4(new T.Matrix4().compose(V(0, 0, 0), quay(-0.12, i * 1.2566, 0), V(1, 1, 1))); l.push(g); } NAM = mergeGeometries(l, false); return NAM; }
const huong = () => { const a = rnd() * 6.2832, b = rnd() * 1.9; return quay(b, a, rnd() * 6); };
function hoaTrenCanh(K, duong, mai, n, s) {
  const c = new T.CatmullRomCurve3(duong), canh = mai ? vl(0xffd21e, 0.45, { emissive: 0x6a4a00 }) : vl(0xf2739a, 0.5, { emissive: 0x4a0c1c }), giua = vl(mai ? 0xd8721a : 0x9c1c40), nu = vl(mai ? 0xc9c22c : 0xd8456c), la = vl(0x6a9a2c, 0.5);
  for (let i = 0; i < n; i++) { const p = c.getPointAt(0.12 + 0.88 * rnd()).add(V((rnd() - 0.5) * 0.045, (rnd() - 0.5) * 0.045, (rnd() - 0.5) * 0.045)), q = quay(0.5 + rnd() * 0.9, (rnd() - 0.5) * 2.4, rnd() * 6), t = s * (0.85 + rnd() * 0.35);
    K.them(namCanh(), canh, p, q, V(t, t, t)); K.them(new T.SphereGeometry(0.0065, 6, 5), giua, p.clone().add(V(0, 0.005, 0).applyQuaternion(q)), null, V(t, t, t));
    if (i % 3 === 0) K.them(new T.SphereGeometry(0.009, 8, 6), nu, c.getPointAt(rnd()).add(V((rnd() - 0.5) * 0.05, rnd() * 0.03, (rnd() - 0.5) * 0.05)), null, V(s, s * 1.2, s));
    if (i % 5 === 0) K.them(canhHoa(0.05 * s, 0.02 * s, 0.2, 0.6), la, p, huong()); }
}
// tán cành: thân chính toả nhánh khúc khuỷu
function canhTan(K, mai, goc, cao, rong, soNhanh, hoaMoi, sHoa, rThan) {
  const vo = vl(mai ? 0x6a4a2a : 0x4a2a20, 0.85);
  for (let i = 0; i < soNhanh; i++) {
    const a = i * 2.4 + rnd(), r = rong * (i === 0 ? 0.12 : 0.55 + rnd() * 0.45), h = cao * (i === 0 ? 1 : 0.55 + rnd() * 0.4);
    const duong = [goc.clone(), goc.clone().add(V(Math.cos(a) * r * 0.3 + (rnd() - 0.5) * 0.06, h * 0.42, Math.sin(a) * r * 0.2)), goc.clone().add(V(Math.cos(a) * r * 0.55 + (rnd() - 0.5) * 0.09, h * 0.68, Math.sin(a) * r * 0.35)), goc.clone().add(V(Math.cos(a) * r, h, Math.sin(a) * r * 0.55))];
    K.them(ongThuon(duong, rThan * (i ? 0.7 : 1), rThan * 0.18, 14, 6), vo); hoaTrenCanh(K, duong, mai, hoaMoi, sHoa);
    const c = new T.CatmullRomCurve3(duong);
    for (let j = 0; j < 3; j++) { const p = c.getPointAt(0.35 + j * 0.2), e = p.clone().add(V((rnd() - 0.5) * rong * 0.75, cao * (0.08 + rnd() * 0.14), (rnd() - 0.5) * rong * 0.4)), m = p.clone().lerp(e, 0.5).add(V((rnd() - 0.5) * 0.05, -0.02, 0)); K.them(ongThuon([p, m, e], rThan * 0.32, rThan * 0.12, 8, 5), vo); hoaTrenCanh(K, [p, m, e], mai, Math.ceil(hoaMoi * 0.45), sHoa); }
  }
}
const it = (n) => (NHE ? Math.ceil(n * 0.6) : n);
// lọ cành đào / cành mai đặt trên ban thờ
export function canhTet(parent, x, y, z, k, loai) {
  const K = kho(), mai = loai === "mai";
  K.them(new T.LatheGeometry([[0, 0], [0.07, 0], [0.1, 0.08], [0.095, 0.17], [0.045, 0.26], [0.042, 0.33], [0.07, 0.37], [0.055, 0.37], [0, 0.34]].map((p) => new T.Vector2(...p)), 28), mai ? vl(0x1f4f8f, 0.18) : vl(0x8f1a14, 0.18));
  for (const h of [0.05, 0.19, 0.33]) K.them(new T.TorusGeometry(h === 0.19 ? 0.093 : h === 0.05 ? 0.088 : 0.046, 0.006, 6, 28), vl(0xd9a640, 0.3, { metalness: 0.8 }), V(0, h, 0), quay(1.5708, 0, 0));
  canhTan(K, mai, V(0, 0.3, 0), 0.82, 0.42, 4, it(30), 0.95, 0.017);
  return K.xuat(parent, x, y, z, k);
}
// chậu lớn: "dao", "mai", "quat"
export function chauTet(parent, x, y, z, k, loai) {
  const K = kho(), men = vl(loai === "quat" ? 0x1f4a6e : loai === "mai" ? 0x7a1a12 : 0x23553f, 0.2), vang = vl(0xd9a640, 0.3, { metalness: 0.8 });
  K.them(new T.LatheGeometry([[0, 0], [0.24, 0], [0.27, 0.04], [0.24, 0.07], [0.36, 0.3], [0.33, 0.44], [0.39, 0.5], [0.34, 0.5], [0, 0.45]].map((p) => new T.Vector2(...p)), 36), men);
  for (const [r, h] of [[0.362, 0.3], [0.385, 0.495]]) K.them(new T.TorusGeometry(r, 0.012, 6, 40), vang, V(0, h, 0), quay(1.5708, 0, 0));
  K.them(new T.CylinderGeometry(0.32, 0.32, 0.03, 28), vl(0x3a2414, 1), V(0, 0.45, 0));
  if (loai === "quat") {
    K.them(ongThuon([V(0, 0.45, 0), V(0.02, 0.8, 0), V(0, 1.55, 0)], 0.035, 0.008), vl(0x5a3d22, 0.9));
    const la = [vl(0x2c5a1e, 0.5), vl(0x3f7526, 0.5)], qua = [vl(0xf58a14, 0.32, { emissive: 0x4a2000 }), vl(0xf9b21c, 0.32, { emissive: 0x4a3000 })];
    const diem = (day) => { const t = Math.pow(rnd(), 0.9), r = 0.5 * Math.pow(1 - t, 0.75) + 0.05, a = rnd() * 6.2832, d = day ? r * (0.9 + rnd() * 0.12) : r * Math.sqrt(rnd()); return V(Math.cos(a) * d, 0.62 + t * 1.05, Math.sin(a) * d); };
    const L = canhHoa(0.085, 0.045, 0.15, 0.7); for (let i = 0; i < it(900); i++) K.them(L, la[i % 2], diem(i % 3 > 0), huong(), NHE ? V(1.35, 1.35, 1.2) : null);
    const Q = new T.SphereGeometry(0.036, 12, 9); for (let i = 0; i < 90; i++) K.them(Q, qua[i % 4 ? 0 : 1], diem(true), null, V(1, 0.94, 1));
    K.them(new T.SphereGeometry(0.04, 10, 8), vl(0xc4180f, 0.4), V(0, 1.72, 0));
  } else {
    const mai = loai === "mai";
    K.them(ongThuon([V(0, 0.45, 0), V(0.09, 0.68, 0.02), V(-0.07, 0.86, 0), V(0.01, 1.04, 0)], 0.07, 0.035, 20, 9), vl(mai ? 0x6a4a2a : 0x4a2a20, 0.85));
    canhTan(K, mai, V(0.01, 0.95, 0), 0.95, 0.72, 6, it(38), 1.45, 0.032);
    canhTan(K, mai, V(-0.04, 0.74, 0), 0.5, 0.62, 4, it(24), 1.4, 0.022);
  }
  return K.xuat(parent, x, y, z, k);
}
