// Đầu tượng Đức Thánh Trần: trán rộng, mày kiếm, mắt phượng, mũi thẳng, môi dày vừa, râu năm chòm, khăn vấn
// Đơn vị trong tệp: 1 = nửa bề ngang khuôn mặt; mặt quay về +z, mắt ở y ≈ 0,12
import * as T from "three";
import { NHE } from "./muc.js";

export function dauTran({ parent, mesh, vang, x, y, z, s = 0.092 }) {
  const g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
  const m = (geo, mat, px = 0, py = 0, pz = 0) => mesh(geo, mat, px, py, pz, g);
  const da = vang.clone(); da.vertexColors = true; da.metalness = 0.82; da.roughness = 0.38; da.emissiveIntensity = 0.7; da.side = T.FrontSide;
  const rau = vang.clone(); rau.color.setHex(0xb07e24); rau.roughness = 0.42;
  const may = vang.clone(); may.color.setHex(0x6e4a12); may.roughness = 0.5;
  const trong = vang.clone(); trong.color.setHex(0xfbe3a0); trong.roughness = 0.2;
  const den = vang.clone(); den.color.setHex(0x3a2404); den.roughness = 0.12; den.emissive = new T.Color(0x000000);
  const tia = vang.clone(); tia.color.setHex(0x8a5c12); tia.roughness = 0.2;
  const khan = vang.clone();

  const G = (d, w) => Math.exp(-((d / w) ** 2));
  const G2 = (px, py, cx, cy, wx, wy) => G(px - cx, wx) * G(py - cy, wy);
  const muot = (a, b, t) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  const bang = (tb, t) => { if (t <= tb[0][0]) return tb[0][1]; for (let i = 1; i < tb.length; i++) if (t <= tb[i][0]) { const [a, va] = tb[i - 1], [b, vb] = tb[i]; const p0 = tb[Math.max(0, i - 2)][1], p3 = tb[Math.min(tb.length - 1, i + 1)][1], u = (t - a) / (b - a); return 0.5 * (2 * va + (vb - p0) * u + (2 * p0 - 5 * va + 4 * vb - p3) * u * u + (3 * va - p0 - 3 * vb + p3) * u * u * u); } return tb[tb.length - 1][1]; };
  // nửa bề ngang, độ nhô trước, độ sâu sau theo chiều cao
  const RONG = [[-1.2, 0.03], [-1.13, 0.3], [-1.0, 0.47], [-0.82, 0.63], [-0.6, 0.79], [-0.32, 0.9], [-0.05, 0.96], [0.2, 0.93], [0.45, 0.95], [0.72, 0.94], [0.95, 0.8], [1.1, 0.52], [1.2, 0.02]];
  const TRUOC = [[-1.2, 0.3], [-1.13, 0.6], [-1.0, 0.74], [-0.82, 0.8], [-0.6, 0.85], [-0.3, 0.9], [0.0, 0.89], [0.25, 0.95], [0.5, 0.97], [0.75, 0.9], [0.95, 0.72], [1.1, 0.45], [1.2, 0.05]];
  const SAU = [[-1.2, 0.02], [-0.9, 0.2], [-0.6, 0.45], [-0.2, 0.82], [0.2, 1.05], [0.6, 1.08], [0.95, 0.85], [1.2, 0.05]];

  const MOM = (px) => -0.615 - 0.3 * px * px + 0.012 * Math.cos(px * 20) * G(px, 0.12); // đường miệng
  // các khối nổi trên mặt, cộng vào chiều z
  function khoi(px, py) {
    const ax = Math.abs(px); let d = 0;
    d += 0.11 * G2(ax, py, 0.38, 0.33, 0.27, 0.085);                       // cung mày
    d += 0.035 * G2(px, py, 0, 0.36, 0.11, 0.1);                           // ấn đường
    d -= 0.018 * G2(ax, py, 0.072, 0.38, 0.024, 0.09);                      // hai nét nhíu uy nghiêm
    d += 0.045 * G2(ax, py, 0.34, 0.66, 0.26, 0.19);                       // trán nở
    for (const [yy, a] of [[0.6, 0.009], [0.74, 0.007]]) d -= a * G(py - yy - 0.02 * Math.cos(px * 7), 0.022) * G(px, 0.45);
    d -= 0.2 * G2(ax, py, 0.38, 0.13, 0.19, 0.125);                        // hốc mắt
    d += 0.016 * G2(ax, py, 0.37, -0.05, 0.18, 0.05);                      // bọng dưới mắt
    d -= 0.04 * G2(ax, py, 0.88, 0.42, 0.15, 0.25);                        // thái dương
    d += 0.065 * G2(ax, py, 0.6, -0.1, 0.22, 0.17);                         // gò má cao
    d -= 0.045 * G2(ax, py, 0.55, -0.55, 0.17, 0.2);                       // má hóp nhẹ
    // mũi
    const song = muot(0.36, -0.29, py) * muot(-0.43, -0.31, py);
    d += song * (0.27 + 0.02 * G(py - 0.0, 0.1)) * G(px, 0.075 + 0.055 * muot(0.2, -0.3, py));
    d += 0.1 * G2(px, py, 0, -0.27, 0.095, 0.075);                         // đầu mũi
    d += 0.14 * G2(ax, py, 0.14, -0.32, 0.065, 0.062);                     // cánh mũi
    d -= 0.05 * G(Math.hypot(ax - 0.14, (py + 0.32) * 1.1) - 0.095, 0.018) * muot(0.12, 0.17, ax);
    d -= 0.05 * G2(ax, py, 0.085, -0.395, 0.045, 0.02);                    // lỗ mũi
    // rãnh mũi má
    const tn = Math.min(1, Math.max(0, (-0.3 - py) / 0.42)); if (py < -0.26 && py > -0.8) d -= 0.03 * G(ax - (0.21 + 0.2 * Math.pow(tn, 0.8)), 0.028) * G(py + 0.5, 0.2);
    // nhân trung, môi, cằm
    d += 0.02 * G2(ax, py, 0.055, -0.49, 0.022, 0.06) - 0.022 * G2(px, py, 0, -0.49, 0.028, 0.065);
    d += 0.06 * G2(px, py, 0, -0.63, 0.34, 0.16);                          // vòm miệng
    const mm = MOM(px), dai = muot(0.34, 0.2, ax), vien = mm + 0.066 - 0.018 * G(px, 0.06) + 0.01 * G(ax - 0.09, 0.06) - 0.2 * px * px;
    d += 0.11 * dai * muot(vien + 0.012, vien - 0.008, py) * muot(mm - 0.004, mm + 0.025, py); // môi trên
    d += 0.135 * muot(0.31, 0.1, ax) * G(py - (mm - 0.068), 0.046);          // môi dưới
    d -= 0.085 * muot(0.34, 0.26, ax) * G(py - mm, 0.014);                 // đường môi
    d -= 0.035 * G2(px, py, 0, -0.775, 0.2, 0.038);
    d -= 0.03 * G2(ax, py, 0.33, mm, 0.035, 0.035);                        // khoé miệng
    d += 0.085 * G2(px, py, 0, -0.93, 0.25, 0.11);                         // cằm
    return d;
  }
  const beMat = (px, py) => { // z của mặt trước tại (x, y)
    const W = Math.max(0.03, bang(RONG, py)), u = Math.min(0.985, Math.abs(px) / W), sa = Math.pow(u, 1 / 0.86), ca = Math.sqrt(1 - sa * sa);
    return bang(TRUOC, py) * Math.pow(ca, 0.82) + khoi(px, py) * muot(0.2, 0.7, ca);
  };

  /* ---------- khối đầu ---------- */
  { const NU = NHE ? 150 : 240, NV = NHE ? 170 : 260, pos = [], col = [], idx = [];
    for (let j = 0; j <= NV; j++) { const t = (j / NV) * 2 - 1, py = -0.1 + (t < 0 ? 1.1 : 1.3) * (0.6 * t + 0.4 * t * t * t); // dày nét ở vùng mắt, mũi, miệng
      const W = Math.max(0.001, bang(RONG, py)), Zf = bang(TRUOC, py), Zb = bang(SAU, py);
      for (let i = 0; i <= NU; i++) { const q = (i / NU) * 2 - 1, a = Math.PI * (0.38 * q + 0.62 * q * q * q), sa = Math.sin(a), ca = Math.cos(a);
        const px = W * Math.sign(sa) * Math.pow(Math.abs(sa), 0.86), mat = muot(0.2, 0.7, ca);
        const pz = (ca >= 0 ? Zf : -Zb) * Math.pow(Math.abs(ca), 0.82) + (mat > 0 ? khoi(px, py) * mat : 0);
        pos.push(px, py, pz);
        const ax = Math.abs(px), mm = MOM(px); let k = 1, do_ = 0; // đổ bóng đồng ở chỗ lõm
        if (mat > 0.3) {
          k -= 0.3 * G2(ax, py, 0.38, 0.2, 0.17, 0.06) + 0.5 * G(py - mm, 0.012) * muot(0.34, 0.26, ax) + 0.55 * G2(ax, py, 0.085, -0.398, 0.04, 0.018);
          k -= 0.16 * G(Math.hypot(ax - 0.14, (py + 0.32) * 1.1) - 0.095, 0.016) * muot(0.12, 0.17, ax) + 0.14 * G(py + 0.775, 0.028) * G(px, 0.18);
          if (py < -0.28 && py > -0.8) k -= 0.09 * G(ax - (0.21 + 0.2 * Math.pow(Math.min(1, Math.max(0, (-0.3 - py) / 0.42)), 0.8)), 0.022) * G(py + 0.5, 0.18);
          do_ = muot(0.3, 0.2, ax) * muot(mm - 0.11, mm - 0.085, py) * muot(mm + 0.075, mm + 0.045, py);
        }
        col.push(k * (1 - 0.08 * do_), k * (1 - 0.27 * do_), k * (1 - 0.34 * do_));
      } }
    for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const p = j * (NU + 1) + i, q = p + NU + 1; idx.push(p, p + 1, q, q, p + 1, q + 1); }
    const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new T.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals(); m(geo, da);
  }

  /* ---------- lọn: ống thuôn theo đường cong ---------- */
  const lon = (pts, r, mat, n = 20, hinh = (t) => Math.pow(1 - t, 0.75) * muot(-0.15, 0.12, t) + 0.04) => {
    const cv = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), rd = NHE ? 4 : 6; if (NHE) n = Math.max(6, Math.round(n * 0.55)); const geo = new T.TubeGeometry(cv, n, 1, rd), P = geo.attributes.position, v = new T.Vector3(), o = new T.Vector3();
    for (let i = 0; i <= n; i++) { cv.getPointAt(i / n, o); const rr = r * hinh(i / n); for (let j = 0; j <= rd; j++) { const a = i * (rd + 1) + j; v.fromBufferAttribute(P, a).sub(o).multiplyScalar(rr).add(o); P.setXYZ(a, v.x, v.y, v.z); } }
    geo.computeVertexNormals(); return m(geo, mat);
  };
  let hat = 7; const ng = () => ((hat = (hat * 16807) % 2147483647) / 2147483647) - 0.5;

  /* ---------- mắt phượng ---------- */
  for (const e of [-1, 1]) {
    const cx = e * 0.375, cy = 0.13, R = 0.215, W = 0.19, cz = beMat(cx, cy) - R + 0.082;
    const zc = (dx, dy, them = 0) => cz + Math.sqrt(Math.max(0, (R + them) ** 2 - dx * dx - dy * dy));
    const xech = (dx) => 0.16 * dx * e; // đuôi mắt xếch lên
    const tren = (dx) => 0.078 * Math.pow(Math.max(0, 1 - (dx / W) ** 2), 0.8) + xech(dx);
    const duoi = (dx) => -0.044 * Math.max(0, 1 - (dx / W) ** 2) + xech(dx);
    m(new T.SphereGeometry(R, 40, 30), trong, cx, cy, cz);
    const dia = (r, them, mat, dx, dy) => { const o = m(new T.SphereGeometry(R + them, 32, 8, 0, Math.PI * 2, 0, Math.asin(r / (R + them))), mat, cx, cy, cz); o.rotation.x = Math.PI / 2 - Math.asin(dy / R); o.rotation.z = -Math.asin(dx / R); };
    dia(0.08, 0.0025, tia, -e * 0.006, 0.006); dia(0.042, 0.0045, den, -e * 0.006, 0.006); m(new T.SphereGeometry(0.012, 10, 8), trong, cx + 0.016, cy + 0.028, zc(0.022, 0.022, 0.005));
    for (const [bo, huong, cao] of [[tren, 1, 0.1], [duoi, -1, 0.078]]) { // da mí ôm lấy tròng
      const NU = 36, NV = 7, pos = [], col = [], idx = [];
      for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const dx = -W * 1.12 + (i / NU) * W * 2.24, t = j / NV, dy = bo(dx) + huong * cao * t;
        const zq = zc(dx, dy, 0.018), pz = zq * (1 - muot(0.35, 1, t)) + (beMat(cx + dx, cy + dy) + 0.006) * muot(0.35, 1, t);
        pos.push(cx + dx, cy + dy, pz); const k = 1 - 0.14 * G(t - 0.45, 0.12) * (huong > 0 ? 1 : 0.5); col.push(k, k, k); }
      for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const p = j * (NU + 1) + i, q = p + NU + 1; if (huong > 0) idx.push(p, p + 1, q, q, p + 1, q + 1); else idx.push(p, q, p + 1, q, q + 1, p + 1); }
      const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); geo.setAttribute("color", new T.Float32BufferAttribute(col, 3)); geo.setIndex(idx); geo.computeVertexNormals(); m(geo, da);
      const vien = []; for (let i = 0; i <= 12; i++) { const dx = -W + (i / 12) * W * 2; vien.push([cx + dx, cy + bo(dx), zc(dx, bo(dx), 0.022)]); }
      lon(vien, huong > 0 ? 0.017 : 0.0085, huong > 0 ? may : tia, 32, (t) => 0.45 + 0.55 * Math.sin(Math.PI * t));
    }
    { const nep = []; for (let i = 0; i <= 10; i++) { const dx = -W * 0.9 + (i / 10) * W * 1.9, dy = tren(dx) + 0.033; nep.push([cx + dx, cy + dy, Math.max(beMat(cx + dx, cy + dy) + 0.008, zc(dx, dy, 0.022))]); } lon(nep, 0.0065, tia, 24, (t) => Math.sin(Math.PI * (0.05 + 0.9 * t))); }
    lon([[cx + e * W * 0.95, cy + xech(e * W), zc(W * 0.95, 0.02, 0.02)], [cx + e * 0.22, cy + 0.05, beMat(cx + e * 0.22, cy + 0.05) + 0.004], [cx + e * 0.29, cy + 0.085, beMat(cx + e * 0.29, cy + 0.085) - 0.004]], 0.008, may, 10);
  }

  /* ---------- mày kiếm ---------- */
  const mayY = (u) => 0.285 + 0.17 * Math.pow(u, 0.85) - 0.02 * Math.pow(u, 6);
  for (const e of [-1, 1]) for (let i = 0; i < 110; i++) {
    const u = (i % 55) / 54, x0 = 0.11 + 0.56 * u + ng() * 0.02, y0 = mayY(u) + ng() * 0.085 * (1 - 0.6 * u), x1 = x0 + 0.15 + u * 0.04, y1 = mayY(Math.min(1.25, u + 0.27)) + 0.012 + ng() * 0.03;
    const p = (px, py, n) => [e * px, py, beMat(px, py) + n];
    lon([p(x0, y0, -0.006), p((x0 + x1) / 2, (y0 + y1) / 2 + 0.012, 0.026), p(x1, y1, 0.012)], 0.016 * (1 - 0.45 * u * u), may, 8);
  }

  /* ---------- ria, râu ---------- */
  const zm = (px, py) => beMat(px, py);
  const ria = rau.clone(); ria.color.setHex(0x80590f);
  for (const e of [-1, 1]) for (let i = 0; i < 44; i++) { // ria mép: vắt ngang trên môi rồi rủ dài hai bên
    const t = (i % 22) / 21, x0 = 0.02 + t * 0.16 + ng() * 0.012, y0 = -0.462 - t * 0.04 + ng() * 0.02;
    lon([[e * x0, y0, zm(x0, y0) - 0.006], [e * (x0 + 0.12), y0 - 0.035, zm(x0 + 0.12, y0 - 0.035) + 0.04], [e * (0.4 + t * 0.05), -0.62 - t * 0.05, zm(0.42, -0.63) + 0.07 - t * 0.03], [e * (0.5 + t * 0.07 + ng() * 0.04), -0.93 - t * 0.12, 0.96 - t * 0.08], [e * (0.52 + t * 0.1 + ng() * 0.08), -1.32 - (1 - t) * 0.34 + ng() * 0.1, 0.99 - t * 0.08]], 0.028 - t * 0.007, i % 3 ? ria : rau, 30);
  }
  for (let i = 0; i < 90; i++) { // chòm giữa: ba lớp lọn mảnh, chụm nhọn trước ngực
    const lop = i % 3, u = ((i / 3) | 0) / 29 - 0.5, x0 = u * 0.46 + ng() * 0.02, y0 = -0.86 - lop * 0.08 - u * u * 0.3, w = Math.sin(i * 1.7) * 0.045, L = 1.58 - Math.abs(u) * 1.25 + ng() * 0.22;
    lon([[x0, y0, zm(x0, y0) - 0.02], [x0 * 1.08 + w, y0 - L * 0.26, 1.04 - lop * 0.055 - u * u * 0.6], [x0 * 0.72 - w, y0 - L * 0.55, 1.14 - lop * 0.05 - u * u * 0.4], [x0 * 0.4 + w * 0.8, y0 - L * 0.8, 1.17 - lop * 0.045], [x0 * 0.14 - w * 0.3, y0 - L, 1.2 - lop * 0.04 + ng() * 0.07]], 0.026, rau, 34);
  }
  for (let i = -5; i <= 5; i++) { const x0 = i * 0.012; lon([[x0 * 0.9, -0.76, zm(x0, -0.76) - 0.008], [x0 * 0.8, -0.86, zm(x0, -0.86) + 0.035], [x0 * 0.15, -1.02 + Math.abs(x0), zm(0, -0.93) + 0.075]], 0.0105, i % 2 ? ria : rau, 10); } // chòm dưới môi
  for (const e of [-1, 1]) for (let i = 0; i < 75; i++) { // râu quai nón: lọn mảnh, so le, lượn sóng theo quai hàm
    const t = ((i / 3) | 0) / 24, lop = i % 3, x0 = 0.89 - t * 0.53 - lop * 0.045 + ng() * 0.02, y0 = -0.33 - 0.62 * Math.pow(t, 0.9) - lop * 0.04 + ng() * 0.03, L = 0.34 + t * 0.56 + lop * 0.05 + ng() * 0.12, w = Math.sin(((i / 3) | 0) * 0.5 + lop) * 0.022;
    const z0 = zm(x0, y0) - 0.035;
    lon([[e * x0, y0, z0], [e * (x0 + 0.01 + w), y0 - L * 0.32, z0 + 0.08], [e * (x0 - 0.02 - w), y0 - L * 0.68, z0 + 0.15 + t * 0.08], [e * (x0 - 0.07 + w * 0.6), y0 - L, z0 + 0.16 + t * 0.12]], 0.021, rau, 22);
  }
  // tóc mai: chải xuôi từ dưới khăn ra sau tai
  const toc = vang.clone(); toc.color.setHex(0xb98828); toc.roughness = 0.46;
  for (const e of [-1, 1]) {
    for (let i = 0; i < 14; i++) { const t = i / 13; lon([[e * 0.9, 0.72, 0.46 - t * 0.5], [e * 0.985, 0.48 - t * 0.04, 0.34 - t * 0.46], [e * 1.0, 0.34 - t * 0.1, 0.1 - t * 0.46], [e * 0.9, 0.2 - t * 0.2, -0.3 - t * 0.45]], 0.024, toc, 16); }
    for (let i = 0; i < 6; i++) { const t = i / 5; lon([[e * 0.93, 0.42 - t * 0.08, 0.4 - t * 0.09], [e * 0.985, 0.1 - t * 0.1, 0.36 - t * 0.07], [e * 0.95, -0.26 - t * 0.08, 0.34 - t * 0.04]], 0.022, rau, 12); }
  }

  /* ---------- tai ---------- */
  for (const e of [-1, 1]) {
    const tai = (pts, r) => lon(pts.map(([a, b, c]) => [e * a, b, c]), r, vang, 24, () => 1);
    tai([[0.94, 0.14, 0.14], [1.04, 0.3, 0.02], [1.06, 0.16, -0.14], [1.02, -0.14, -0.08], [0.97, -0.3, 0.03], [0.93, -0.22, 0.12]], 0.045);
    tai([[0.97, 0.1, 0.06], [1.0, 0.16, -0.03], [0.99, -0.06, -0.05], [0.96, -0.12, 0.03]], 0.03);
    const o = m(new T.SphereGeometry(0.17, 20, 14), vang, e * 0.945, 0, -0.01); o.scale.set(0.35, 1.45, 0.9);
    const loa = m(new T.SphereGeometry(0.09, 16, 12), vang, e * 0.93, -0.27, 0.02); loa.scale.set(0.5, 1.2, 0.8);
  }

  /* ---------- tóc sau, khăn vấn ---------- */
  { const o = m(new T.SphereGeometry(1, 48, 32, Math.PI * 0.94, Math.PI * 1.12), toc, 0, 0.12, -0.1); o.scale.set(1.0, 1.08, 1.02); }
  for (let i = 0; i < 46; i++) { const a = Math.PI * (0.6 + 0.8 * (i / 45)), sa = Math.sin(a), ca = Math.cos(a); // lọn chải xuống gáy
    lon([[sa * 0.99, 0.72, ca * 1.03 - 0.1], [sa * 1.02, 0.15, ca * 1.04 - 0.1], [sa * 0.86, -0.42, ca * 0.9 - 0.1], [sa * 0.62, -0.72, ca * 0.62 - 0.1]], 0.035, toc, 18); }
  const khanSam = vang.clone(); khanSam.color.setHex(0xd39c34); khanSam.roughness = 0.42;
  const vong = (cao, them, r, pha, mat) => { // một nếp khăn quấn, hai bên đan chéo thành chữ nhân trước trán
    const pts = []; for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2, sa = Math.sin(a), ca = Math.cos(a), yy = cao + 0.1 * ca - 0.1 + pha * sa;
      const W = bang(RONG, Math.min(1.05, yy)) + them, Z = (ca >= 0 ? bang(TRUOC, Math.min(1.05, yy)) : bang(SAU, yy)) + them;
      pts.push(new T.Vector3(W * Math.sign(sa) * Math.pow(Math.abs(sa), 0.86), yy, Z * Math.sign(ca) * Math.pow(Math.abs(ca), 0.82))); }
    m(new T.TubeGeometry(new T.CatmullRomCurve3(pts, true), 160, r, 12, true), mat);
  };
  vong(0.79, 0.025, 0.055, 0.0, khan);
  [[0.87, 0.04, 0.07], [0.96, 0.02, 0.11], [1.04, -0.02, 0.14]].forEach(([c, th, p], i) => { vong(c, th, 0.062, p, i % 2 ? khan : khanSam); vong(c + 0.012, th - 0.004, 0.062, -p, i % 2 ? khanSam : khan); });
  { const o = m(new T.SphereGeometry(0.86, 56, 28, 0, Math.PI * 2, 0, Math.PI / 2), khan, 0, 0.98, -0.08); o.scale.set(1, 0.66, 1.08); }
  for (const e of [-1, 1]) { const o = lon([[e * 0.14, 0.78, -1.1], [e * 0.3, 0.3, -1.2], [e * 0.34, -0.3, -1.13], [e * 0.42, -0.85, -1.08]], 0.17, khanSam, 24, (t) => 0.55 + 0.45 * t); const P = o.geometry.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, -1.14 + (P.getZ(i) + 1.14) * 0.45); o.geometry.computeVertexNormals(); }
  // ngọc chính giữa khăn, đài hoa
  { const zz = bang(TRUOC, 0.95) + 0.12; for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.2832; const c = m(new T.SphereGeometry(0.05, 10, 8), khan, Math.cos(a) * 0.095, 0.93 + Math.sin(a) * 0.095, zz - 0.03); c.scale.set(1, 1, 0.6); } m(new T.SphereGeometry(0.07, 18, 14), trong, 0, 0.93, zz); }
  return g;
}
