// Rồng đá / rồng đắp vữa: thân uốn có vảy, vây lửa, chân năm móng, đầu có sừng, bờm, râu, ngậm ngọc
import * as T from "three";
import { NHE } from "./muc.js";

export function makeDragon({ mesh, rnd, mat, eyeMat, pearlMat }) {
  const V = (a) => new T.Vector3(...a);
  // ống thuôn dần theo đường cong
  function taper(pts, rad, m, g, seg = 32, radial = 12) {
    if (NHE) { seg = Math.ceil(seg * 0.6); radial = Math.max(5, Math.ceil(radial * 0.6)); }
    const c = new T.CatmullRomCurve3(pts.map(V)), geo = new T.TubeGeometry(c, seg, 1, radial), P = geo.attributes.position, v = new T.Vector3(), q = new T.Vector3();
    for (let i = 0; i <= seg; i++) { c.getPointAt(i / seg, q); const r = rad(i / seg); for (let j = 0; j <= radial; j++) { const k = i * (radial + 1) + j; v.fromBufferAttribute(P, k).sub(q).multiplyScalar(r).add(q); P.setXYZ(k, v.x, v.y, v.z); } }
    geo.computeVertexNormals(); mesh(geo, m, 0, 0, 0, g); return c;
  }
  const lock = (pts, r, m, g) => taper(pts, (t) => r * Math.pow(1 - t, 0.8) + 0.004, m, g, 20, 7); // lọn bờm, râu
  const ball = (r, m, x, y, z, g, s) => { const o = mesh(new T.SphereGeometry(r, NHE ? 12 : 24, NHE ? 9 : 18), m, x, y, z, g); if (s) o.scale.set(...s); return o; };
  const flameShape = new T.Shape(); flameShape.moveTo(-0.5, 0); flameShape.quadraticCurveTo(-0.35, 0.55, -0.85, 1.25); flameShape.quadraticCurveTo(-0.05, 0.95, 0.08, 0.6); flameShape.quadraticCurveTo(0.3, 0.75, 0.22, 0.95); flameShape.quadraticCurveTo(0.65, 0.55, 0.5, 0); flameShape.closePath();
  const finG = new T.ExtrudeGeometry(flameShape, { depth: 0.16, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 1, curveSegments: NHE ? 3 : 6 }); finG.translate(0, 0, -0.08);
  // đầu rồng, mõm hướng +x, cỡ chuẩn dài khoảng 1
  function head(g) {
    ball(0.21, mat, 0, 0.04, 0, g, [1.15, 0.95, 0.95]);
    taper([[0.05, 0.07, 0], [0.28, 0.07, 0], [0.46, 0.04, 0], [0.56, 0.1, 0]], (t) => 0.155 - t * 0.07, mat, g);
    ball(0.085, mat, 0.55, 0.12, 0, g, [1, 0.9, 1.25]);                         // mũi sư tử
    for (const s of [-1, 1]) { ball(0.038, mat, 0.6, 0.15, s * 0.065, g); lock([[0.58, 0.15, s * 0.07], [0.62, 0.24, s * 0.1], [0.54, 0.27, s * 0.1], [0.53, 0.21, s * 0.09]], 0.03, mat, g); }
    taper([[0.0, -0.06, 0], [0.2, -0.17, 0], [0.38, -0.23, 0], [0.5, -0.2, 0]], (t) => 0.11 - t * 0.065, mat, g); // hàm dưới há
    lock([[0.18, -0.13, 0], [0.32, -0.15, 0], [0.42, -0.11, 0], [0.47, -0.14, 0]], 0.04, mat, g);            // lưỡi
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) { const x = 0.17 + i * 0.07; const up = mesh(new T.ConeGeometry(0.018, i === 3 ? 0.11 : 0.055, 7), eyeMat, x, i === 3 ? -0.075 : -0.045, s * (0.105 - i * 0.008), g); up.rotation.z = Math.PI; if (i < 4) mesh(new T.ConeGeometry(0.014, i === 2 ? 0.085 : 0.045, 7), eyeMat, x + 0.02, -0.14 - i * 0.018, s * (0.075 - i * 0.006), g); }
      lock([[0.1, 0.0, s * 0.15], [0.3, -0.015, s * 0.14], [0.48, -0.01, s * 0.09], [0.55, 0.04, s * 0.06]], 0.028, mat, g); // viền môi
      ball(0.068, eyeMat, 0.14, 0.15, s * 0.145, g); ball(0.034, mat, 0.185, 0.157, s * 0.188, g);                    // mắt lồi
      lock([[0.25, 0.17, s * 0.13], [0.13, 0.26, s * 0.17], [0.0, 0.25, s * 0.2], [-0.12, 0.33, s * 0.24]], 0.055, mat, g); // lông mày lửa
      // sừng gạc nai
      taper([[0.02, 0.2, s * 0.09], [-0.14, 0.36, s * 0.13], [-0.34, 0.45, s * 0.16], [-0.52, 0.43, s * 0.18]], (t) => 0.045 * (1 - t) + 0.008, mat, g, 24, 8);
      lock([[-0.14, 0.36, s * 0.13], [-0.16, 0.5, s * 0.17], [-0.24, 0.57, s * 0.18]], 0.028, mat, g);
      lock([[-0.33, 0.45, s * 0.16], [-0.36, 0.56, s * 0.2], [-0.46, 0.6, s * 0.22]], 0.022, mat, g);
      const ear = mesh(finG, mat, -0.08, 0.1, s * 0.19, g); ear.scale.set(0.15, 0.17, 0.3); ear.rotation.set(s * 0.7, 0, 0.9);
      for (let i = 0; i < 6; i++) { const y = 0.12 - i * 0.065, L = 0.36 + (i % 2) * 0.12; lock([[-0.06, y, s * 0.17], [-0.06 - L * 0.45, y - 0.06, s * (0.27 + i * 0.008)], [-0.06 - L * 0.8, y + 0.02, s * 0.25], [-0.06 - L, y + 0.13 - i * 0.012, s * 0.21]], 0.058, mat, g); } // bờm
      lock([[0.52, 0.09, s * 0.1], [0.62, -0.02, s * 0.24], [0.52, -0.17, s * 0.34], [0.34, -0.2, s * 0.36], [0.26, -0.1, s * 0.34]], 0.022, mat, g); // râu dài
    }
    for (let i = -2; i <= 2; i++) lock([[0.3 - Math.abs(i) * 0.04, -0.24, i * 0.045], [0.24, -0.38, i * 0.08], [0.08, -0.44, i * 0.11], [0.04, -0.36, i * 0.12]], 0.042, mat, g); // chòm râu cằm
    ball(0.07, pearlMat, 0.41, -0.085, 0, g);                                    // ngọc ngậm
  }
  function leg(g, at, side, k) {
    const [x, y, z] = at, p = (a, b, c) => [x + a * k, y + b * k, z + c * k * side];
    taper([p(0, 0, 0.5), p(-0.5, -0.6, 1.4), p(0.1, -1.25, 1.55), p(0.45, -1.5, 1.6)], (t) => k * (0.55 - t * 0.27), mat, g, 16, 10);
    for (let i = 0; i < 3; i++) lock([p(-0.45, -0.55 - i * 0.12, 1.4), p(-1.1, -0.5 - i * 0.2, 1.55), p(-1.55, -0.2 - i * 0.25, 1.4)], 0.2 * k, mat, g); // lông khuỷu
    for (let i = -2; i <= 2; i++) lock([p(0.42, -1.45, 1.6 + i * 0.12), p(0.95, -1.45, 1.6 + i * 0.38), p(1.15, -1.9, 1.6 + i * 0.5)], 0.17 * k, mat, g); // năm móng
  }
  // path: từ đuôi đến cổ; headDir: hướng mõm [x,y,z]
  return function dragon({ path, r, headDir, headScale, legs = [0.3, 0.72], parent }) {
    const g = new T.Group(); parent.add(g);
    const radius = (t) => r * (t < 0.55 ? 0.18 + 1.5 * t : 1.005 - (t - 0.55) * 0.35);
    const c = taper(path, radius, mat, g, 140, 18);
    const L = c.getLength(), n = Math.floor(L / (r * 0.95)), up = new T.Vector3(0, 1, 0);
    for (let i = 1; i < n; i++) { // vây lưng và ngấn bụng
      const t = i / n, p = c.getPointAt(t), tan = c.getTangentAt(t), side = new T.Vector3().crossVectors(tan, up).normalize(), nor = new T.Vector3().crossVectors(side, tan).normalize();
      if (nor.y < 0) { nor.negate(); side.negate(); }
      const rr = radius(t), q = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(tan, nor, new T.Vector3().crossVectors(tan, nor)));
      const f = mesh(finG, mat, 0, 0, 0, g); f.position.copy(p).addScaledVector(nor, rr * 0.86); f.quaternion.copy(q); f.scale.setScalar(rr * (i % 2 ? 0.95 : 1.25));
      const ring = mesh(new T.TorusGeometry(rr * 0.99, rr * 0.075, NHE ? 4 : 6, NHE ? 12 : 24), mat, 0, 0, 0, g); ring.position.copy(p); ring.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), tan);
    }
    const tail = c.getPointAt(0), back = c.getTangentAt(0).negate();
    for (let i = 0; i < 6; i++) { const a = i * 1.05, d = new T.Vector3(Math.cos(a) * 0.35, Math.sin(a) * 0.9 + 0.3, Math.sin(a * 2) * 0.45); lock([tail.toArray(), tail.clone().addScaledVector(back, r * 2).addScaledVector(d, r * 1.4).toArray(), tail.clone().addScaledVector(back, r * 3.4).addScaledVector(d, r * 3).toArray()], r * 0.45, mat, g); }
    for (const t of legs) { const p = c.getPointAt(t), rr = radius(t); for (const s of [-1, 1]) leg(g, [p.x, p.y, p.z + s * rr * 0.2], s, rr * 1.15); }
    const h = new T.Group(); h.position.copy(c.getPointAt(1)); h.scale.setScalar(headScale); g.add(h);
    const d = V(headDir).normalize(); h.rotation.order = "YZX"; h.rotation.y = Math.atan2(-d.z, d.x); h.rotation.z = Math.asin(d.y);
    head(h); return g;
  };
}
