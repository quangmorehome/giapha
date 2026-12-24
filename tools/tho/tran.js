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

  /* ---------- tay áo rộng, bàn tay ---------- */
  // tay phải (bên trái người xem) co trước ngực cầm cuộn thư
  ong([[-0.185, B + 1.035, 0], [-0.29, B + 0.89, 0], [-0.285, B + 0.8, 0.04]], 0.075, 0.072, khac(may, 2.5));
  ong([[-0.285, B + 0.8, 0.04], [-0.22, B + 0.81, 0.15], [-0.14, B + 0.84, 0.205]], 0.078, 0.052);
  ong([[-0.275, B + 0.79, 0.05], [-0.255, B + 0.68, 0.085], [-0.205, B + 0.66, 0.11]], 0.06, 0.012, sam, 16);
  // tay trái chống đốc kiếm bên hông
  ong([[0.185, B + 1.035, 0], [0.295, B + 0.87, -0.005], [0.315, B + 0.76, 0.035]], 0.075, 0.072, khac(may, 2.5));
  ong([[0.315, B + 0.76, 0.035], [0.29, B + 0.69, 0.1], [0.252, B + 0.662, 0.14]], 0.072, 0.046);
  ong([[0.32, B + 0.75, 0.02], [0.33, B + 0.62, 0.04], [0.3, B + 0.57, 0.08]], 0.06, 0.012, sam, 16);
  for (const [c0, c1] of [[[-0.17, B + 0.828, 0.19], [-0.135, B + 0.842, 0.208]], [[0.262, B + 0.672, 0.128], [0.247, B + 0.655, 0.146]]]) { ong([c0, c1], 0.056, 0.056, sam, 2); }
  // cuộn thư cầm đứng
  const cx = -0.105, cz = 0.225; ong([[cx - 0.008, B + 0.7, cz], [cx + 0.008, B + 1.02, cz]], 0.031, 0.031, vang, 4);
  for (const [py, px, r] of [[0.7, -0.008, 0.04], [0.73, -0.006, 0.035], [0.99, 0.006, 0.035], [1.02, 0.008, 0.04]]) vanh(r - 0.008, 0.009, cx + px, B + py, cz); cau(0.024, vang, cx + 0.01, B + 1.045, cz); cau(0.022, vang, cx - 0.01, B + 0.675, cz);
  const tay = (px, py, pz) => { cau(0.042, vang, px, py, pz, [0.95, 1.05, 0.95]); };
  tay(cx - 0.012, B + 0.85, cz - 0.008); for (let i = 0; i < 4; i++) ong([[cx - 0.04, B + 0.882 - i * 0.022, cz + 0.008], [cx, B + 0.884 - i * 0.022, cz + 0.044], [cx + 0.036, B + 0.878 - i * 0.022, cz + 0.012]], 0.0115, 0.009, vang, 10);
  ong([[cx - 0.03, B + 0.88, cz], [cx + 0.01, B + 0.912, cz + 0.028]], 0.013, 0.01, vang, 6);
  // kiếm: chuôi, chắn, bao kiếm chống xuống phía sau bên trái tượng
  tay(0.238, B + 0.648, 0.158); for (let i = 0; i < 4; i++) ong([[0.268, B + 0.678 - i * 0.022, 0.155], [0.244, B + 0.676 - i * 0.022, 0.202], [0.21, B + 0.67 - i * 0.022, 0.172]], 0.0115, 0.009, vang, 10);
  cau(0.028, vang, 0.232, B + 0.708, 0.158); ong([[0.234, B + 0.7, 0.158], [0.245, B + 0.57, 0.155]], 0.016, 0.016, sam, 4);
  ong([[0.195, B + 0.575, 0.155], [0.3, B + 0.59, 0.155]], 0.017, 0.017, vang, 4); for (const px of [0.19, 0.305]) cau(0.022, vang, px, B + 0.575 + (px - 0.19) * 0.14, 0.155);
  ong([[0.249, B + 0.57, 0.154], [0.29, B + 0.3, 0.11], [0.34, B + 0.03, 0.04]], 0.032, 0.022, sam, 24); for (const [px, py, pz] of [[0.256, 0.52, 0.146], [0.29, 0.3, 0.11], [0.336, 0.05, 0.045]]) { const o = vanh(0.03, 0.009, px, B + py, pz); o.rotation.y = 0.15; }

  /* ---------- đầu ---------- */
  ong([[0, B + 1.13, 0.004], [0, B + 1.24, 0.014]], 0.05, 0.048, vang, 4);
  dauTran({ parent: g, mesh, vang, x: 0, y: B + 1.29, z: 0.022, s: 0.094 });
  return g;
}
