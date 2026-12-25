// Tượng Đức Thánh Trần đứng, đồng mạ vàng: khăn vấn, áo bào bổ tử, tay phải cầm cuộn thư, tay trái chống đốc kiếm, bệ đề danh hiệu
import * as T from "three";
import { NHE } from "./muc.js";
import { dauTran } from "./dau.js";

export function tuongTran({ parent, mesh, x, y, z, k = 1 }) {
  const g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(k); parent.add(g);
  const ve = (w, h, f, mau) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); if (mau) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
  const vang = new T.MeshStandardMaterial({ color: 0xf2bc48, metalness: 0.92, roughness: 0.34, emissive: 0x3a2604, side: T.DoubleSide });
  const sam = vang.clone(); sam.color.setHex(0xc48f2c); sam.roughness = 0.44;
  const khac = (t, s = 5) => { const m = vang.clone(); m.bumpMap = t; m.bumpScale = s; return m; };
  const seg = NHE ? 56 : 96;
  const m = (geo, mat, px = 0, py = 0, pz = 0) => mesh(geo, mat, px, py, pz, g);
  const cau = (r, mat, px, py, pz, s) => { const o = m(new T.SphereGeometry(r, NHE ? 14 : 24, NHE ? 10 : 18), mat, px, py, pz); if (s) o.scale.set(...s); return o; };
  const ong = (pts, r0, r1, mat = vang, n = 24) => { const cv = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), geo = new T.TubeGeometry(cv, n, 1, 12), P = geo.attributes.position, v = new T.Vector3(), o = new T.Vector3(); for (let i = 0; i <= n; i++) { cv.getPointAt(i / n, o); const r = r0 + (r1 - r0) * (i / n); for (let j = 0; j <= 12; j++) { const a = i * 13 + j; v.fromBufferAttribute(P, a).sub(o).multiplyScalar(r).add(o); P.setXYZ(a, v.x, v.y, v.z); } } geo.computeVertexNormals(); return m(geo, mat); };
  const vanh = (r, t, px, py, pz, rx = Math.PI / 2, sz = 1, mat = vang) => { const o = m(new T.TorusGeometry(r, t, 8, seg), mat, px, py, pz); o.rotation.x = rx; o.scale.y = sz; return o; };
  /* thân áo dựng theo các mặt cắt elip: [cao, rộng, dày, lệch trước sau], fold: biên độ nếp ở gấu */
  const than = (rows, mat, fold = 0) => { const pos = [], uv = [], idx = [], NU = seg, y0 = rows[0][0], y1 = rows[rows.length - 1][0];
    rows.forEach(([ry, a, b, zc = 0]) => { const t = (ry - y0) / (y1 - y0); for (let i = 0; i <= NU; i++) { const th = (i / NU - 0.5) * 6.2832, f = 1 + fold * Math.pow(1 - t, 1.6) * (Math.sin(th * 9 + 0.6) * 0.7 + Math.sin(th * 17) * 0.3); pos.push(Math.sin(th) * a * f, ry, Math.cos(th) * b * f + zc); uv.push(i / NU, t); } });
    for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < NU; i++) { const p = j * (NU + 1) + i, q = p + NU + 1; idx.push(p, p + 1, q, q, p + 1, q + 1); }
    const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); return m(geo, mat); };

  /* ---------- bệ ---------- */
  const H = 0.24, be = new T.CylinderGeometry(0.29 * Math.SQRT2, 0.35 * Math.SQRT2, H, 4, 1).rotateY(Math.PI / 4);
  m(be, vang, 0, H / 2 + 0.035, 0).scale.z = 0.62;
  m(new T.BoxGeometry(0.73, 0.035, 0.47), sam, 0, 0.018, 0); m(new T.BoxGeometry(0.6, 0.025, 0.39), vang, 0, H + 0.047, 0);
  const chu = ve(1024, 384, (c, W, Hh) => { c.fillStyle = "#c89530"; c.fillRect(0, 0, W, Hh); c.strokeStyle = "#5a3a06"; c.lineWidth = 9; c.strokeRect(14, 14, W - 28, Hh - 28); c.lineWidth = 4; c.strokeRect(34, 34, W - 68, Hh - 68); c.fillStyle = "#4a2e02"; c.textAlign = "center"; c.font = "bold 58px serif"; c.fillText("QUỐC CÔNG TIẾT CHẾ", W / 2, 116); c.fillText("HƯNG ĐẠO ĐẠI VƯƠNG", W / 2, 190); c.font = "bold 100px serif"; c.fillText("TRẦN QUỐC TUẤN", W / 2, 312); }, true);
  const bang = m(new T.PlaneGeometry(0.5, 0.19), new T.MeshStandardMaterial({ map: chu, metalness: 0.45, roughness: 0.4, emissive: 0xffffff, emissiveMap: chu, emissiveIntensity: 0.16 }), 0, H / 2 + 0.035, 0.214); bang.rotation.x = -Math.atan((0.06 * 0.62) / H);
  const B = H + 0.06; // mặt bệ

  /* ---------- chân, hia ---------- */
  for (const s of [-1, 1]) { ong([[s * 0.085, B + 0.42, 0], [s * 0.11, B + 0.22, 0.01], [s * 0.125, B + 0.05, 0.015]], 0.078, 0.062, vang, 10); vanh(0.068, 0.009, s * 0.118, B + 0.17, 0.012);
    cau(0.066, vang, s * 0.132, B + 0.035, 0.06, [0.95, 0.6, 1.75]); ong([[s * 0.135, B + 0.03, 0.14], [s * 0.14, B + 0.04, 0.19], [s * 0.142, B + 0.085, 0.185]], 0.034, 0.012, vang, 10); vanh(0.06, 0.008, s * 0.132, B + 0.012, 0.06, Math.PI / 2, 1.75); }

  /* ---------- áo bào ---------- */
  const gau = ve(1024, 512, (c, W, Hh) => { c.fillStyle = "#808080"; c.fillRect(0, 0, W, Hh); c.lineCap = "round";
    const net = (w, f) => { c.lineWidth = w; c.strokeStyle = "#fff"; c.beginPath(); f(); c.stroke(); c.lineWidth = w * 0.4; c.strokeStyle = "#222"; c.beginPath(); f(); c.stroke(); };
    for (let row = 0; row < 3; row++) for (let i = -1; i < 22; i++) for (const r of [30, 19, 9]) net(5, () => c.arc(i * 50 + (row % 2) * 25, Hh - 16 - row * 24, r, Math.PI, 0));         // sóng nước
    for (let i = -1; i < 7; i++) { const cx = i * 170 + 60; net(9, () => { c.moveTo(cx, Hh - 92); c.bezierCurveTo(cx + 20, Hh - 210, cx + 110, Hh - 230, cx + 130, Hh - 150); c.bezierCurveTo(cx + 142, Hh - 100, cx + 80, Hh - 96, cx + 78, Hh - 140); }); net(7, () => { c.arc(cx + 42, Hh - 150, 26, 0, 4.6); }); net(7, () => { c.moveTo(cx + 120, Hh - 100); c.quadraticCurveTo(cx + 150, Hh - 190, cx + 182, Hh - 112); }); }
    net(8, () => { c.moveTo(0, Hh - 6); c.lineTo(W, Hh - 6); }); net(6, () => { c.moveTo(W * 0.5, 0); c.quadraticCurveTo(W * 0.54, Hh * 0.6, W * 0.62, Hh); }); });
  than([[B + 0.2, 0.3, 0.2, 0.012], [B + 0.3, 0.27, 0.175, 0.008], [B + 0.45, 0.215, 0.14], [B + 0.6, 0.17, 0.12], [B + 0.71, 0.155, 0.11]], khac(gau, 7), 0.085);
  than([[B + 0.2, 0.3, 0.2, 0.012], [B + 0.205, 0.285, 0.188, 0.012]], sam, 0.085);
  // tà giữa buông trước
  const ta = new T.PlaneGeometry(1, 1, 16, 20), TP = ta.attributes.position;
  for (let i = 0; i < TP.count; i++) { const u = TP.getX(i) * 2, t = 0.5 - TP.getY(i), w = 0.07 + 0.075 * t; TP.setXYZ(i, u * w + 0.012 * t, B + 0.69 - t * 0.47, 0.122 + 0.105 * Math.pow(t, 1.3) - u * u * 0.028 + Math.sin(u * 5) * 0.006 * t); }
  ta.computeVertexNormals(); m(ta, khac(gau, 6));
  for (const e of [-1, 1]) ong([[e * 0.072 , B + 0.69, 0.098], [e * 0.105, B + 0.48, 0.14], [e * 0.155, B + 0.22, 0.205]], 0.006, 0.006, sam, 16);
  // thân trên, cổ đứng, vạt chéo
  const may = ve(512, 256, (c, W, Hh) => { c.fillStyle = "#808080"; c.fillRect(0, 0, W, Hh); c.strokeStyle = "#a8a8a8"; c.lineWidth = 4; for (let j = 0; j < 5; j++) for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(i * 62 + (j % 2) * 31, j * 56 + 20, 17, 0.5, 5.4); c.stroke(); } });
  than([[B + 0.71, 0.155, 0.11], [B + 0.8, 0.165, 0.118], [B + 0.92, 0.215, 0.135], [B + 1.01, 0.23, 0.13], [B + 1.08, 0.195, 0.11], [B + 1.125, 0.115, 0.085], [B + 1.15, 0.065, 0.065]], khac(may, 2.5));
  than([[B + 1.135, 0.072, 0.07, 0.004], [B + 1.178, 0.058, 0.058, 0.006]], khac(may, 3)); vanh(0.059, 0.006, 0, B + 1.178, 0.006, Math.PI / 2, 1, sam); vanh(0.065, 0.0035, 0, B + 1.159, 0.005, Math.PI / 2, 1, sam); vanh(0.073, 0.007, 0, B + 1.138, 0.004);
  ong([[0.05, B + 1.135, 0.06], [0.105, B + 1.05, 0.112], [0.165, B + 0.92, 0.112], [0.17, B + 0.78, 0.09]], 0.008, 0.008, sam, 24);
  // bổ tử: ô vuông chạm rồng mây trước ngực
  const bt = ve(512, 512, (c, W) => { c.fillStyle = "#666"; c.fillRect(0, 0, W, W); c.lineCap = "round"; c.lineJoin = "round";
    const net = (w, f, mau = "#fff") => { c.lineWidth = w; c.strokeStyle = mau; c.beginPath(); f(); c.stroke(); };
    net(22, () => c.rect(14, 14, W - 28, W - 28)); net(8, () => c.rect(44, 44, W - 88, W - 88));
    const than = () => { c.moveTo(256, 190); c.bezierCurveTo(390, 185, 420, 330, 320, 385); c.bezierCurveTo(230, 435, 110, 380, 125, 285); c.bezierCurveTo(135, 225, 215, 235, 210, 295); c.bezierCurveTo(212, 345, 300, 345, 300, 295); };
    net(46, than); net(30, than, "#aaa"); // thân rồng cuộn, phủ vảy
    for (let i = 0; i < 26; i++) { const a = (i / 26) * 6.2832, px = 262 + Math.cos(a) * 130, py = 302 + Math.sin(a) * 88; net(5, () => c.arc(px, py, 14, a - 0.6, a + 2.2)); }
    c.fillStyle = "#ddd"; c.beginPath(); c.ellipse(256, 155, 58, 52, 0, 0, 7); c.fill(); // đầu rồng nhìn thẳng
    for (const e of [-1, 1]) { const X = (v) => 256 + e * v; c.fillStyle = "#fff"; c.beginPath(); c.arc(X(24), 142, 15, 0, 7); c.fill(); c.fillStyle = "#222"; c.beginPath(); c.arc(X(24), 143, 7, 0, 7); c.fill();
      net(10, () => { c.moveTo(X(28), 108); c.quadraticCurveTo(X(50), 70, X(100), 66); }); net(7, () => { c.moveTo(X(58), 82); c.lineTo(X(66), 56); });
      net(6, () => { c.moveTo(X(20), 182); c.bezierCurveTo(X(80), 215, X(95), 150, X(150), 170); });
      for (let i = 0; i < 4; i++) net(8, () => { c.moveTo(X(52), 135 + i * 17); c.quadraticCurveTo(X(92), 128 + i * 24, X(100 - i * 6), 108 + i * 30); });
      net(12, () => { c.moveTo(X(108), 300); c.quadraticCurveTo(X(160), 270, X(168), 232); }); for (const d of [-20, 0, 20]) net(6, () => { c.moveTo(X(166), 238); c.lineTo(X(168 + d), 206); });
      for (const [px, py] of [[165, 100], [172, 368]]) { net(7, () => c.arc(X(px), py, 24, 0.3, 5.4)); net(6, () => c.arc(X(px - 4), py + 3, 10, 0.3, 5.4)); }
    }
    net(8, () => c.arc(256, 178, 26, 0.2, 2.94), "#333"); net(7, () => c.arc(256, 160, 12, 3.3, 6.1), "#333");
    for (let i = 0; i < 7; i++) for (const r of [30, 17]) net(5, () => c.arc(76 + i * 60, 462, r, Math.PI, 0)); });
  const pl = new T.PlaneGeometry(0.19, 0.175, 12, 12), PP = pl.attributes.position;
  for (let i = 0; i < PP.count; i++) { const px = PP.getX(i); PP.setZ(i, -px * px * 1.9 + PP.getY(i) * 0.02); } pl.computeVertexNormals();
  const botu = khac(bt, 9); botu.map = ve(512, 512, (c) => { c.drawImage(bt.image, 0, 0); c.globalCompositeOperation = "screen"; c.fillStyle = "#777"; c.fillRect(0, 0, 512, 512); }, true);
  m(pl, botu, 0, B + 0.925, 0.145);
  for (const e of [-1, 1]) { ong([[e * 0.096, B + 0.838, 0.133], [e * 0.096, B + 1.012, 0.135]], 0.006, 0.006, vang, 4); ong([[-0.096, B + 0.925 + e * 0.088, 0.13], [0, B + 0.925 + e * 0.088, 0.15], [0.096, B + 0.925 + e * 0.088, 0.13]], 0.006, 0.006, vang, 12); }
  // đai lưng, nút thắt và dải
  than([[B + 0.70, 0.166, 0.122], [B + 0.745, 0.168, 0.124], [B + 0.79, 0.17, 0.122]], sam); for (const p of [0.703, 0.787]) vanh(0.169, 0.008, 0, B + p, 0, Math.PI / 2, 0.73);
  for (let i = -3; i <= 3; i++) { const a = i * 0.36; cau(0.018, vang, Math.sin(a) * 0.17, B + 0.745, Math.cos(a) * 0.126, [1.3, 1, 0.55]); }
  cau(0.034, vang, 0.085, B + 0.715, 0.118, [1, 1, 0.7]); vanh(0.026, 0.009, 0.085, B + 0.715, 0.143, 0);
  for (const e of [0, 1]) ong([[0.085, B + 0.7, 0.14], [0.09 + e * 0.035, B + 0.58, 0.17 + e * 0.004], [0.085 + e * 0.055, B + 0.45, 0.175]], 0.014, 0.008, vang, 16);
  // áo choàng sau lưng
  const cg = new T.PlaneGeometry(1, 1, 36, 24), C = cg.attributes.position;
  for (let i = 0; i < C.count; i++) { const u = C.getX(i) * 2, t = 0.5 - C.getY(i), w = 0.2 + 0.15 * Math.pow(t, 0.8); C.setXYZ(i, u * w, B + 1.09 - t * 1.0, -0.1 - 0.135 * t + Math.pow(Math.abs(u), 2.2) * 0.085 * (1 - t * 0.6) + Math.sin(u * 11 + t * 2) * 0.026 * t); }
  cg.computeVertexNormals(); m(cg, sam);

  /* ---------- tay áo, bàn tay, cuộn thư, kiếm ---------- */
  const V = (p) => new T.Vector3(...p);
  // nắm tay quanh một cán: c tâm cán, a hướng cán, e = 1 lòng bàn tay phía -x, e = -1 phía +x
  const nam = (c, a, e, r, coTay) => {
    const C0 = V(c), A = V(a).normalize(), N = new T.Vector3(0, 0, 1).addScaledVector(A, -A.z).normalize(), Tn = new T.Vector3().crossVectors(A, N).multiplyScalar(e);
    const P = (h, th, rr = r) => C0.clone().addScaledVector(A, h).addScaledVector(N, Math.cos(th) * rr).addScaledVector(Tn, Math.sin(th) * rr).toArray();
    [0.03, 0.01, -0.01, -0.03].forEach((h, i) => { const R = i === 3 ? 0.0088 : 0.0102, q = r + R * 0.8; // bốn ngón ôm cán, có đốt
      ong([P(h, -1.1, q), P(h, -0.15, q + 0.006), P(h, 0.9, q), P(h, 2.0, q), P(h - 0.002, 2.9, q - 0.002)], R * 1.08, R * 0.8, vang, 18); cau(R * 1.12, vang, ...P(h, -0.1, q + 0.005)); cau(R * 0.8, vang, ...P(h - 0.002, 2.9, q - 0.002)); });
    const pc = V(P(0, -1.45, r + 0.016)); const lb = cau(0.03, vang, pc.x, pc.y, pc.z, [0.8, 1.35, 1.0]); lb.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), A); // lòng và mu bàn tay
    ong([P(0.028, -1.6, r + 0.022), P(0.05, -2.4, r + 0.016), P(0.04, -3.45, r + 0.008)], 0.015, 0.009, vang, 12); cau(0.009, vang, ...P(0.04, -3.45, r + 0.008)); // ngón cái
    ong([pc.toArray(), pc.clone().lerp(V(coTay), 0.55).toArray(), coTay], 0.026, 0.03, vang, 10);
  };
  const tayAo = (vai, khuyu, co, ru) => { // tay áo thụng: bắp, cẳng tay loe dần, cổ tay viền, vạt rủ
    const giua = (p, q, t, d = [0, 0, 0]) => p.map((v, i) => v + (q[i] - v) * t + d[i]);
    ong([vai, giua(vai, khuyu, 0.5, [Math.sign(vai[0]) * 0.012, 0, 0]), khuyu], 0.072, 0.062, vang, 18); cau(0.062, vang, ...khuyu); cau(0.056, vang, ...vai);
    ong([khuyu, giua(khuyu, co, 0.5), co], 0.062, 0.054, vang, 18);
    const d = V(co).sub(V(khuyu)).normalize();
    for (const [lui, rr] of [[0, 0.054]]) { const p = V(co).addScaledVector(d, -lui), o = m(new T.TorusGeometry(rr, 0.006, 8, seg), sam, p.x, p.y, p.z); o.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), d); }
    cau(0.046, sam, ...V(co).addScaledVector(d, -0.012).toArray());
    const v = ong([giua(khuyu, co, 0.65, [0, -0.025, 0]), giua(khuyu, ru, 0.6), ru], 0.045, 0.01, vang, 16); v.geometry.computeBoundingBox();
    ong([khuyu, giua(khuyu, ru, 0.6), ru], 0.052, 0.008, sam, 16);
  };
  const cx = -0.095, cz = 0.215; // cuộn thư
  tayAo([-0.17, B + 1.045, 0], [-0.272, B + 0.855, 0.005], [-0.178, B + 0.848, 0.168], [-0.262, B + 0.64, 0.04]);
  ong([[cx - 0.008, B + 0.71, cz], [cx + 0.008, B + 1.03, cz]], 0.025, 0.025, vang, 4);
  for (const [py, px, r] of [[0.71, -0.008, 0.033], [0.74, -0.0065, 0.029], [1.0, 0.0065, 0.029], [1.03, 0.008, 0.033]]) vanh(r - 0.006, 0.007, cx + px, B + py, cz); cau(0.02, vang, cx + 0.01, B + 1.05, cz); cau(0.019, vang, cx - 0.01, B + 0.69, cz);
  nam([cx - 0.001, B + 0.852, cz], [0.05, 1, 0], 1, 0.025, [-0.172, B + 0.848, 0.172]);
  // kiếm chống xuống bên hông trái tượng
  const dinh = V([0.228, B + 0.755, 0.152]), mui = V([0.352, B + 0.03, 0.07]), H1 = dinh.clone().sub(mui).normalize(), K = (t) => dinh.clone().lerp(mui, t);
  const doan = (t0, t1, r0, r1, mat = vang) => ong([K(t0).toArray(), K(t1).toArray()], r0, r1, mat, 8);
  tayAo([0.17, B + 1.045, 0], [0.292, B + 0.85, -0.012], [0.296, B + 0.718, 0.112], [0.305, B + 0.55, -0.005]);
  doan(0.02, 0.185, 0.016, 0.016, sam); for (const t of [0.04, 0.165]) doan(t - 0.006, t + 0.006, 0.02, 0.02);
  { const p = K(0), n = cau(0.027, vang, p.x, p.y, p.z, [1.1, 0.85, 0.8]); n.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), H1); }
  nam(K(0.105).toArray(), H1.toArray(), -1, 0.016, [0.292, B + 0.712, 0.118]);
  { const p = K(0.2), g2 = new T.Group(); g2.position.copy(p); g2.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), H1); g.add(g2); // chắn kiếm
    mesh(new T.BoxGeometry(0.11, 0.022, 0.04), vang, 0, 0, 0, g2); for (const s of [-1, 1]) mesh(new T.SphereGeometry(0.019, 14, 10), vang, s * 0.06, 0.006, 0, g2); mesh(new T.SphereGeometry(0.024, 16, 12), sam, 0, -0.008, 0, g2).scale.set(1, 1.2, 0.95); }
  { const d0 = K(0.21), d1 = K(1), len = d0.distanceTo(d1), bao = new T.CylinderGeometry(0.027, 0.019, len, 20), o = m(bao, sam, ...d0.clone().lerp(d1, 0.5).toArray()); o.scale.z = 0.6; o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), H1); // bao kiếm dẹt
    for (const t of [0.24, 0.45, 0.72, 0.97]) { const p = K(t), r = 0.028 - 0.009 * (t - 0.21), v = vanh(r, 0.006, p.x, p.y, p.z); v.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), H1); v.scale.set(1, 0.65, 1); }
    cau(0.022, vang, d1.x, d1.y, d1.z, [1, 1.2, 0.7]); }

  /* ---------- đầu ---------- */
  ong([[0, B + 1.13, 0.004], [0, B + 1.24, 0.014]], 0.05, 0.048, vang, 4);
  dauTran({ parent: g, mesh, vang, x: 0, y: B + 1.29, z: 0.022, s: 0.094 });
  return g;
}
