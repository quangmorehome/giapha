// Rùa đội hạc, rùa đội bia: mai chia vảy, đầu ngẩng, bốn chân có móng. Mặt hướng +x, mai rộng cỡ 2 đơn vị
import * as T from "three";
import { NHE } from "./muc.js";

export function rua({ mesh, mat, x = 0, y = 0, z = 0, k = 0.2, ry = 0, parent }) {
  const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(k); parent.add(g);
  const geo = new T.SphereGeometry(1, NHE ? 56 : 96, NHE ? 20 : 36, 0, Math.PI * 2, 0, Math.PI / 2), P = geo.attributes.position;
  const vay = [[-0.7, 0], [-0.36, 0], [0, 0], [0.36, 0], [0.7, 0]];
  for (const s of [-1, 1]) for (const vx of [-0.54, -0.19, 0.18, 0.53]) vay.push([vx, s * 0.5]);
  for (let i = 0; i < P.count; i++) {
    const px = P.getX(i), py = P.getY(i), pz = P.getZ(i), r = Math.hypot(px, pz); let f = 1;
    if (r < 0.82) { let a = 9, b = 9; for (const [cx, cz] of vay) { const d = Math.hypot(px - cx, pz - cz); if (d < a) { b = a; a = d; } else if (d < b) b = d; } const e = b - a; f = e < 0.055 ? 0.93 : 1.02 + Math.max(0, 0.16 - a) * 0.22 + (Math.abs(a - 0.1) < 0.018 ? -0.022 : 0); }
    else if (r < 0.87) f = 0.925;
    else { const t = ((Math.atan2(pz, px) / (Math.PI * 2)) * 22 + 22) % 1; f = t < 0.09 ? 0.95 : 1.035; }
    P.setXYZ(i, px * f * 1.18, py * f * 0.66, pz * f * 0.96);
  }
  geo.computeVertexNormals(); mesh(geo, mat, 0, 0.34, 0, g);
  const vien = mesh(new T.TorusGeometry(1, 0.085, 8, NHE ? 44 : 88), mat, 0, 0.34, 0, g); vien.rotation.x = Math.PI / 2; vien.scale.set(1.18, 0.96, 1);
  const cau = (r, cx, cy, cz, s) => { const o = mesh(new T.SphereGeometry(r, 20, 14), mat, cx, cy, cz, g); if (s) o.scale.set(...s); return o; };
  cau(1, 0, 0.3, 0, [1.04, 0.2, 0.82]); // yếm
  const than = (pts, r0, r1) => { const c = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), tg = new T.TubeGeometry(c, 14, 1, 12), Q = tg.attributes.position, v = new T.Vector3(), q = new T.Vector3(); for (let i = 0; i <= 14; i++) { c.getPointAt(i / 14, q); const r = r0 + (r1 - r0) * (i / 14); for (let j = 0; j <= 12; j++) { const n = i * 13 + j; v.fromBufferAttribute(Q, n).sub(q).multiplyScalar(r).add(q); Q.setXYZ(n, v.x, v.y, v.z); } } tg.computeVertexNormals(); mesh(tg, mat, 0, 0, 0, g); };
  than([[0.95, 0.36, 0], [1.28, 0.42, 0], [1.46, 0.62, 0], [1.56, 0.74, 0]], 0.27, 0.19);
  for (const t of [0, 1]) { const o = mesh(new T.TorusGeometry(0.245 - t * 0.03, 0.025, 6, 20), mat, 1.2 + t * 0.12, 0.4 + t * 0.09, 0, g); o.rotation.set(0, Math.PI / 2, 0); o.rotateX(0.5 + t * 0.2); }
  cau(0.25, 1.66, 0.77, 0, [1.3, 0.88, 0.98]); cau(0.14, 1.92, 0.72, 0, [1.1, 0.75, 1]); // đầu, mõm
  than([[2.04, 0.71, -0.07], [1.86, 0.66, -0.2], [1.62, 0.66, -0.23]], 0.016, 0.012); than([[2.04, 0.71, 0.07], [1.86, 0.66, 0.2], [1.62, 0.66, 0.23]], 0.016, 0.012);
  for (const s of [-1, 1]) { cau(0.062, 1.74, 0.85, s * 0.19); than([[1.64, 0.9, s * 0.2], [1.76, 0.945, s * 0.2], [1.86, 0.87, s * 0.17]], 0.035, 0.015); cau(0.024, 2.05, 0.76, s * 0.05); }
  for (const a of [1, -1]) for (const s of [-1, 1]) {
    const bx = a * 0.72, fx = bx + a * 0.36;
    than([[bx, 0.34, s * 0.6], [bx + a * 0.22, 0.3, s * 0.95], [fx, 0.1, s * 1.02]], 0.24, 0.17);
    cau(0.19, fx + 0.04, 0.09, s * 1.03, [1.25, 0.52, 1.05]);
    for (let i = -1; i <= 1; i++) { const c = mesh(new T.ConeGeometry(0.04, 0.16, 8), mat, fx + 0.29, 0.05, s * 1.03 + i * 0.11, g); c.rotation.z = -Math.PI / 2 - 0.2; }
  }
  than([[-1.05, 0.34, 0], [-1.34, 0.22, 0], [-1.55, 0.08, 0.1]], 0.12, 0.015);
  return g;
}
