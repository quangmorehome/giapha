// Bát hương đồng: ba chân thú, hai tai rồng, thân chạm chữ Thọ và mây. Miệng cao 0,33 như bát cũ
import * as T from "three";

export function batHuongDong({ parent, mat, matNoi }) {
  const g = new T.Group(); parent.add(g);
  const them = (geo, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  const lathe = (pts, s = 56) => new T.LatheGeometry(pts.map((p) => new T.Vector2(p[0], p[1])), s);
  const ong = (pts, r, m, seg = 20) => them(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), seg, r, 8), m);
  // thân phình, cổ thắt, miệng loe
  them(lathe([[0, 0.055], [0.13, 0.06], [0.215, 0.1], [0.248, 0.165], [0.225, 0.235], [0.195, 0.265], [0.2, 0.285], [0.25, 0.318], [0.246, 0.334], [0.212, 0.33], [0.195, 0.29], [0, 0.29]]), mat);
  for (const [r, y] of [[0.218, 0.102], [0.232, 0.222], [0.197, 0.27], [0.249, 0.326]]) them(new T.TorusGeometry(r, 0.009, 8, 56), matNoi, 0, y, 0).rotation.x = Math.PI / 2;
  for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.2832; const c = them(new T.SphereGeometry(0.02, 8, 6), matNoi, Math.cos(a) * 0.2, 0.09, Math.sin(a) * 0.2); c.scale.set(0.8, 1.5, 0.8); }
  // mặt trước, mặt sau: chữ Thọ tròn
  for (const s of [-1, 1]) { const t = them(new T.TorusGeometry(0.048, 0.007, 8, 28), matNoi, 0, 0.165, s * 0.249); for (const [w, h, x, y] of [[0.062, 0.008, 0, 0.024], [0.046, 0.008, 0, 0.004], [0.064, 0.008, 0, -0.018], [0.008, 0.066, 0, 0]]) them(new T.BoxGeometry(w, h, 0.008), matNoi, x, 0.165 + y, s * 0.25);
    for (const k of [-1, 1]) ong([[k * 0.065, 0.165, s * 0.238], [k * 0.11, 0.195, s * 0.222], [k * 0.15, 0.175, s * 0.198], [k * 0.13, 0.145, s * 0.208], [k * 0.105, 0.162, s * 0.222]], 0.007, matNoi, 24); }
  // tai rồng uốn
  for (const s of [-1, 1]) { ong([[s * 0.2, 0.27, 0], [s * 0.3, 0.3, 0], [s * 0.325, 0.385, 0], [s * 0.275, 0.415, 0], [s * 0.25, 0.375, 0], [s * 0.275, 0.355, 0]], 0.019, mat, 32); ong([[s * 0.23, 0.17, 0], [s * 0.305, 0.215, 0], [s * 0.3, 0.3, 0]], 0.015, mat); them(new T.SphereGeometry(0.028, 10, 8), matNoi, s * 0.296, 0.302, 0); }
  for (let i = 0; i < 3; i++) { const a = (i * 6.2832) / 3 + Math.PI / 2, c = Math.cos(a), s = Math.sin(a); ong([[c * 0.17, 0.12, s * 0.17], [c * 0.225, 0.07, s * 0.225], [c * 0.19, 0.012, s * 0.19]], 0.03, mat); them(new T.SphereGeometry(0.042, 10, 8), matNoi, c * 0.21, 0.098, s * 0.21); them(new T.SphereGeometry(0.036, 10, 8), mat, c * 0.19, 0.022, s * 0.19).scale.y = 0.6; }
  return g;
}
