// Đợt 2: nội thất tiền đường, trung đường, hậu cung
import * as T from "three";
import { rnd, relief, gv, vine, lotus, border, han } from "./chung.js";
import { buildAltar } from "./ban.js";
import { batHuongDong } from "./bathuong.js";
import { lapLe } from "./le.js";
import { rua } from "./rua.js";
import { TET, canhTet, chauTet } from "./hoa.js";
import { NHE } from "./muc.js";

export function noiThat({ S, mesh, bx, cyl, lathe, ball, tube, rb, inst, wood, lacq, gold, bronze, M, V3 }) {
  const brass = new T.MeshPhysicalMaterial({ color: 0xc8913c, metalness: 1, roughness: 0.25, clearcoat: 0.5, envMapIntensity: 1.6 });
  const silk = (c) => M({ color: c, roughness: 0.55, side: T.DoubleSide });
  const red = silk(0xa3140e), yellow = silk(0xd9a51c), skin = M({ color: 0xd8c39a, roughness: 0.7 });
  const grp = (x, y, z, ry = 0) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; S.add(g); return g; };
  const ring = (r, t, mat, x, y, z, p, flat = true) => { const m = mesh(new T.TorusGeometry(r, t, NHE ? 6 : 10, NHE ? 20 : 40), mat, x, y, z, p); if (flat) m.rotation.x = Math.PI / 2; return m; };
  const flame = M({ color: 0xffb040, emissive: 0xff8a20, emissiveIntensity: 7 });
  const light = (x, y, z, i, d = 9, chinh = false) => { if (NHE && !chinh) return; const l = new T.PointLight(0xffa850, i, d, 1.7); l.position.set(x, y, z); S.add(l); };

  function altar(x, y, z, w, d, h, p = S) { // án gian chạm nổi
    bx(w, 0.1, d, wood, x, y + h, z, p); bx(w - 0.05, 0.03, d - 0.02, gold, x, y + h - 0.07, z, p);
    const a = relief(w - 0.2, 0.42, (g, W, H) => { border(g, 0, 0, W, H, H * 0.2); vine(g, H * 0.3, H / 2, W / 2 - H * 0.35, H / 2, H * 0.14, 4); vine(g, W / 2 + H * 0.35, H / 2, W - H * 0.3, H / 2, H * 0.14, 4); lotus(g, W / 2, H / 2, H * 0.3); }, { depth: 0.04 });
    a.position.set(x, y + h - 0.31, z + d / 2 - 0.08); p.add(a);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { bx(0.13, h - 0.05, 0.13, wood, x + sx * (w / 2 - 0.1), y + (h - 0.05) / 2, z + sz * (d / 2 - 0.1), p); bx(0.18, 0.1, 0.18, gold, x + sx * (w / 2 - 0.1), y + 0.05, z + sz * (d / 2 - 0.1), p); }
  }
  function batHuong(x, y, z, k = 1) {
    const b = batHuongDong({ parent: S, mat: bronze, matNoi: brass }); b.position.set(x, y, z); b.scale.setScalar(k);
    mesh(cyl(0.2 * k, 0.2 * k, 0.02, 32), M({ color: 0x8d8579, roughness: 1 }), x, y + 0.29 * k, z);
    for (let i = -3; i <= 3; i++) { mesh(cyl(0.0028, 0.0028, 0.4, 5), lacq, x + i * 0.025 * k, y + 0.46 * k, z - Math.abs(i) * 0.008); mesh(ball(0.0048), flame, x + i * 0.025 * k, y + 0.46 * k + 0.2, z - Math.abs(i) * 0.008); }
  }
  function den(x, y, z, k = 1) { mesh(lathe([[0, 0], [0.15, 0], [0.12, 0.05], [0.04, 0.14], [0.08, 0.24], [0.03, 0.36], [0.035, 0.52], [0.11, 0.58], [0, 0.57]]), brass, x, y, z).scale.setScalar(k); mesh(cyl(0.045, 0.048, 0.32, 16), lacq, x, y + 0.73 * k, z).scale.setScalar(k); const f = mesh(ball(0.028), flame, x, y + 0.93 * k, z); f.scale.set(k, k * 2, k); }
  function dinh(x, y, z, k = 1) { const g = grp(x, y, z); g.scale.setScalar(k);
    for (let i = 0; i < 3; i++) { const a = (i * Math.PI * 2) / 3 + Math.PI / 2, c = Math.cos(a), s = Math.sin(a); tube([[c * 0.15, 0.25, s * 0.15], [c * 0.21, 0.14, s * 0.21], [c * 0.16, 0.02, s * 0.16]], 0.055, 0.03, brass, g, 12, 8); }
    mesh(lathe([[0, 0.16], [0.16, 0.17], [0.28, 0.3], [0.26, 0.42], [0.19, 0.48], [0.25, 0.54], [0.2, 0.58], [0.12, 0.7], [0.04, 0.76], [0, 0.76]], 64), brass, 0, 0, 0, g); ring(0.27, 0.012, gold, 0, 0.36, 0, g);
    for (const s of [-1, 1]) tube([[s * 0.24, 0.42, 0], [s * 0.37, 0.48, 0], [s * 0.37, 0.64, 0], [s * 0.25, 0.6, 0]], 0.034, 0.022, brass, g, 20, 8); mesh(ball(0.07), brass, 0, 0.83, 0, g); }
  function hac(x, y, z, k, face) { // hạc cưỡi rùa
    const g = grp(x, y, z); g.scale.set(face * k, k, k);
    rua({ mesh, mat: bronze, y: -0.005, k: 0.21, parent: g });
    for (const s of [-1, 1]) tube([[0.02, 0.2, s * 0.05], [-0.05, 0.42, s * 0.05], [0, 0.66, s * 0.05]], 0.018, 0.026, brass, g, 12, 8);
    mesh(ball(0.14), brass, -0.03, 0.72, 0, g).scale.set(1.25, 0.82, 0.8);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) tube([[0.06 - i * 0.02, 0.8 - i * 0.04, s * 0.1], [-0.15, 0.76 - i * 0.05, s * 0.14], [-0.33, 0.62 - i * 0.04, s * 0.1]], 0.024, 0.004, brass, g, 10, 6);
    tube([[0.06, 0.75, 0], [0.2, 0.86, 0], [0.12, 1.0, 0], [0.08, 1.14, 0], [0.13, 1.22, 0]], 0.055, 0.024, brass, g, 32, 10);
    mesh(ball(0.04), brass, 0.14, 1.23, 0, g).scale.x = 1.3; tube([[0.17, 1.23, 0], [0.33, 1.19, 0]], 0.018, 0.003, brass, g, 8, 6); mesh(ball(0.035), gold, 0.34, 1.19, 0, g);
  }
  function hoanh(text, x, y, z, w, h) { mesh(rb(w + 0.1, h + 0.1, 0.08), gold, x, y, z - 0.03); const m = relief(w, h, (g, W, H) => { border(g, 0, 0, W, H, H * 0.17); [...text].reverse().forEach((c, i, a) => han(g, c, W / 2 + (i - (a.length - 1) / 2) * H * 0.72, H * 0.52, H * 0.5)); }, { depth: 0.06 }); m.position.set(x, y, z + 0.02); S.add(m); }
  function doi(text, x, y, z, w, h) { mesh(rb(w + 0.07, h + 0.07, 0.07), gold, x, y, z - 0.03); const m = relief(w, h, (g, W, H) => { border(g, 0, 0, W, H, W * 0.15); [...text].forEach((c, i) => han(g, c, W / 2, H * 0.1 + (i * H * 0.8) / (text.length - 1), W * 0.54)); }, { depth: 0.045 }); m.position.set(x, y, z + 0.02); S.add(m); }
  function denLong(x, y, z) { tube([[x, y + 0.75, z], [x, y + 0.3, z]], 0.008, 0.008, wood, S, 2, 5); const g = grp(x, y, z); mesh(ball(0.24), M({ color: 0xc4180f, emissive: 0xa81a08, emissiveIntensity: 0.9, roughness: 0.5 }), 0, 0, 0, g).scale.y = 0.85; for (const s of [-1, 1]) mesh(cyl(0.1, 0.1, 0.05, 20), gold, 0, s * 0.21, 0, g); for (let i = -3; i <= 3; i++) mesh(cyl(0.005, 0.005, 0.22, 4), yellow, i * 0.018, -0.34, 0, g); }

  const L = lapLe({ S, mesh, bx, cyl, lathe, ball, tube, rb, wood, lacq, gold, bronze, brass, M, altar, batHuong, den, hoanh, grp });

  function donHuong(y, z) { mesh(lathe([[0, 0], [0.2, 0], [0.12, 0.07], [0.08, 0.4], [0.13, 0.62], [0.25, 0.68], [0.25, 0.71], [0, 0.71]], 32), wood, 0, y, z); batHuong(0, y + 0.7, z, 0.8); }
  donHuong(0.67, 1.25); donHuong(1.22, -6.92); donHuong(1.77, -17.07);
  const dang = {}; // lễ vật dâng theo từng điện
  /* ----- tiền đường ----- */
  { const y = 0.67;
    altar(0, y, -0.6, 2.7, 0.85, 1.05); batHuong(0, y + 1.1, -0.45, 0.9); dinh(0, y + 1.1, -0.8, 0.55); for (const s of [-1, 1]) { den(s * 0.82, y + 1.1, -0.6, 0.8); hac(s * 2.15, y, -0.5, 1.25, -s); }
    L.ruou(0.04, y + 1.1, -0.24, 0.8); L.trauCau(-0.3, y + 1.1, -0.72, 0.9);
    for (const e of [-1, 1]) L.denNhat(e * 1.18, y + 1.1, -0.45, 0.85);
    L.banLe(0, y, 0.62); dang.tien = L.mamDang(0, y + 0.77, 0.62, 1, "xoi");
    L.banBen(-7.2, y, 0.3, { chu: "威靈顯赫", kieu: "quan" }); L.banBen(7.2, y, 0.3, { chu: "福德正神", kieu: "ong" });
    // mâm ngũ quả và bình hoa
    mesh(lathe([[0, 0], [0.12, 0], [0.07, 0.1], [0.2, 0.14], [0, 0.13]]), brass, 0.52, y + 1.1, -0.5); for (let i = 0; i < 9; i++) mesh(ball(0.065), M({ color: [0xe8790f, 0xd9b62a, 0x86a82e, 0xc3221a][i % 4], roughness: 0.45 }), 0.52 + Math.cos(i * 0.8) * (i < 6 ? 0.11 : 0.04), y + 1.27 + (i < 6 ? 0 : 0.09), -0.5 + Math.sin(i * 0.8) * (i < 6 ? 0.1 : 0.04));
    L.loHoa(-0.52, y + 1.1, -0.5, 1, "cucvang");
    // phản gỗ hai bên, có chiếu hoa, khay trà
    const chieu = M({ color: 0xc9a86a, roughness: 0.9 });
    for (const s of [-1, 1]) for (const z of [3.0]) { const x = s * 7.2;
      for (let i = -1; i <= 1; i++) bx(0.72, 0.13, 1.6, wood, x + i * 0.735, y + 0.55, z);
      bx(2.26, 0.07, 1.66, wood, x, y + 0.46, z); for (const a of [-1, 1]) for (const b of [-1, 1]) mesh(lathe([[0, 0], [0.13, 0], [0.07, 0.08], [0.12, 0.3], [0.09, 0.43], [0, 0.43]], 20), wood, x + a * 0.98, y, z + b * 0.68);
      bx(1.7, 0.012, 1.2, chieu, x, y + 0.622, z); for (const b of [-1, 1]) bx(1.7, 0.006, 0.1, red, x, y + 0.63, z + b * 0.52);
      bx(0.5, 0.035, 0.34, lacq, x, y + 0.65, z); mesh(ball(0.085), M({ color: 0x6b3a26, roughness: 0.3 }), x - 0.1, y + 0.74, z).scale.y = 0.8; tube([[x - 0.03, y + 0.73, z], [x + 0.04, y + 0.77, z]], 0.014, 0.008, M({ color: 0x6b3a26 }), S, 4, 6); for (const e of [-1, 1]) mesh(cyl(0.035, 0.025, 0.05, 12), M({ color: 0xeef0ec, roughness: 0.15 }), x + 0.15, y + 0.695, z + e * 0.08); }
    // trống đại
    { const g = grp(-6.7, y, -1.45, 0.5); for (const s of [-1, 1]) { tube([[s * 0.5, 0, 0.35], [s * 0.42, 1.0, 0]], 0.07, 0.06, wood, g, 6, 8); tube([[s * 0.5, 0, -0.35], [s * 0.42, 1.0, 0]], 0.07, 0.06, wood, g, 6, 8); }
      const d = new T.Group(); d.position.y = 1.35; d.rotation.x = Math.PI / 2; g.add(d); mesh(lathe([[0.52, -0.42], [0.63, -0.2], [0.66, 0], [0.63, 0.2], [0.52, 0.42]], 48), lacq, 0, 0, 0, d);
      for (const s of [-1, 1]) { mesh(cyl(0.52, 0.52, 0.02, 48), skin, 0, s * 0.42, 0, d); ring(0.53, 0.035, gold, 0, s * 0.41, 0, d); for (let i = 0; i < 28; i++) mesh(ball(0.026), gold, Math.cos(i / 28 * 6.283) * 0.565, s * 0.35, Math.sin(i / 28 * 6.283) * 0.565, d); }
      tube([[0.62, 0.05, 0.5], [0.3, 0.9, 0.55]], 0.03, 0.02, wood, g, 4, 8); mesh(ball(0.08), red, 0.3, 0.9, 0.55, g); }
    const frame = (x, z, ry, w, h) => { const g = grp(x, y, z, ry); for (const s of [-1, 1]) { bx(0.11, h, 0.11, wood, s * w / 2, h / 2, 0, g); bx(0.18, 0.1, 0.62, wood, s * w / 2, 0.05, 0, g); mesh(ball(0.09), gold, s * w / 2, h + 0.06, 0, g); } tube([[-w / 2 - 0.2, h - 0.04, 0], [-w / 4, h + 0.08, 0], [0, h + 0.02, 0], [w / 4, h + 0.08, 0], [w / 2 + 0.2, h - 0.04, 0]], 0.075, 0.075, lacq, g, 24, 10); ring(0.1, 0.018, gold, 0, h + 0.18, 0, g, false); return g; };
    // chiêng
    { const g = frame(6.7, -1.45, -0.45, 1.35, 1.95); const d = mesh(lathe([[0, 0.13], [0.11, 0.12], [0.16, 0.06], [0.44, 0.04], [0.52, 0.01], [0.52, -0.07], [0.49, -0.07], [0.48, -0.02], [0, -0.01]], 56), brass, 0, 1.05, 0, g); d.rotation.x = Math.PI / 2; for (const r of [0.26, 0.38]) ring(r, 0.008, bronze, 0, 1.05, 0.05, g, false); for (const s of [-1, 1]) tube([[s * 0.3, 1.45, 0], [s * 0.45, 1.94, 0]], 0.01, 0.01, red, g, 2, 5); }
    // khánh đồng
    { const g = frame(4.95, -1.8, 0, 1.3, 1.85); const k = new T.Shape(); k.moveTo(-0.52, -0.2); k.quadraticCurveTo(-0.55, 0.08, -0.34, 0.1); k.quadraticCurveTo(-0.22, 0.36, 0, 0.37); k.quadraticCurveTo(0.22, 0.36, 0.34, 0.1); k.quadraticCurveTo(0.55, 0.08, 0.52, -0.2); k.quadraticCurveTo(0.3, -0.04, 0.16, -0.2); k.quadraticCurveTo(0, -0.02, -0.16, -0.2); k.quadraticCurveTo(-0.3, -0.04, -0.52, -0.2);
      mesh(new T.ExtrudeGeometry(k, { depth: 0.06, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3 }), brass, 0, 1.12, -0.03, g); ring(0.1, 0.016, gold, 0, 1.19, 0.07, g, false); mesh(ball(0.04), gold, 0, 1.19, 0.07, g); tube([[0, 1.5, 0], [0, 1.84, 0]], 0.012, 0.012, red, g, 2, 6); }
    // chuông đồng
    { const g = frame(-4.95, -1.8, 0, 1.2, 1.95); mesh(lathe([[0.4, 0], [0.42, 0.06], [0.34, 0.16], [0.3, 0.55], [0.24, 0.7], [0.1, 0.78], [0, 0.79]], 56), bronze, 0, 0.75, 0, g); for (const [r, h] of [[0.41, 0.8], [0.31, 1.12], [0.29, 1.3]]) ring(r, 0.018, brass, 0, h, 0, g); ring(0.09, 0.03, bronze, 0, 1.6, 0, g, false); tube([[0, 1.67, 0], [0, 1.94, 0]], 0.014, 0.014, red, g, 2, 6); }
    // bộ binh khí, bát bửu: mỗi bên chín món
    const blade = (pts, x, y0, p) => { const sh = new T.Shape(); pts.forEach((q, i) => (i ? sh.lineTo(q[0], q[1]) : sh.moveTo(q[0], q[1]))); return mesh(new T.ExtrudeGeometry(sh, { depth: 0.014, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 1 }), brass, x, y0, -0.007, p); };
    const tip = (x, t, p, h = 0.3, r = 0.04) => mesh(new T.ConeGeometry(r, h, 4), brass, x, t + h / 2 + 0.03, 0, p);
    const moon2 = (x, t, p, s) => blade([[0.02 * s, 0.02], [0.14 * s, -0.06], [0.2 * s, 0.1], [0.14 * s, 0.27], [0.02 * s, 0.17], [0.09 * s, 0.1]], x, t, p);
    const KHI = [
      (x, t, p) => { blade([[-0.028, 0.04], [-0.028, 0.46], [0, 0.56], [0.028, 0.46], [0.028, 0.04]], x, t, p); bx(0.17, 0.03, 0.05, gold, x, t + 0.04, 0, p); },               // gươm
      (x, t, p) => blade([[-0.02, 0], [-0.03, 0.34], [0.03, 0.56], [0.17, 0.6], [0.1, 0.46], [0.12, 0.3], [0.06, 0.12], [0.03, 0]], x, t, p),                             // đại đao
      (x, t, p) => { mesh(ball(0.11), brass, x, t + 0.14, 0, p); for (let k = 0; k < 8; k++) { const a = k * 0.785; mesh(new T.ConeGeometry(0.022, 0.08, 6), brass, x + Math.cos(a) * 0.13, t + 0.14 + Math.sin(a) * 0.13, 0, p).rotation.z = a - Math.PI / 2; } tip(x, t + 0.22, p, 0.12, 0.03); }, // chùy gai
      (x, t, p) => { moon2(x, t + 0.04, p, 1); moon2(x, t + 0.04, p, -1); tip(x, t + 0.24, p, 0.2); },                                                                    // phủ việt
      (x, t, p) => { tube([[x, t, 0], [x - 0.07, t + 0.14, 0], [x + 0.07, t + 0.28, 0], [x - 0.05, t + 0.42, 0], [x, t + 0.56, 0]], 0.028, 0.004, brass, p, 24, 6); },      // xà mâu
      (x, t, p) => { tip(x, t, p, 0.42); moon2(x, t, p, 1); moon2(x, t, p, -1); },                                                                                         // phương thiên kích
      (x, t, p) => { tube([[x - 0.14, t + 0.3, 0], [x - 0.11, t + 0.1, 0], [x, t + 0.04, 0], [x + 0.11, t + 0.1, 0], [x + 0.14, t + 0.3, 0]], 0.018, 0.012, brass, p, 24, 6); tip(x, t, p, 0.4, 0.028); }, // đinh ba
      (x, t, p) => { tip(x, t + 0.06, p, 0.36, 0.06); mesh(cyl(0.012, 0.07, 0.14, 8), red, x, t + 0.02, 0, p); },                                                          // thương
      (x, t, p) => { bx(0.34, 0.05, 0.05, brass, x, t + 0.06, 0, p); for (let k = -3; k <= 3; k++) mesh(new T.ConeGeometry(0.018, 0.14, 6), brass, x + k * 0.052, t + 0.15, 0, p); }, // bồ cào
      (x, t, p) => { tip(x, t, p, 0.3); tube([[x, t + 0.14, 0], [x + 0.15, t + 0.2, 0], [x + 0.18, t + 0.08, 0], [x + 0.11, t + 0.02, 0]], 0.022, 0.004, brass, p, 16, 6); }, // câu liêm
      (x, t, p) => { blade([[-0.02, 0], [-0.04, 0.2], [-0.02, 0.5], [0.1, 0.64], [0.09, 0.48], [0.2, 0.44], [0.1, 0.34], [0.11, 0.14], [0.03, 0]], x, t, p); mesh(ball(0.04), gold, x, t, 0, p); }, // thanh long đao
      (x, t, p) => { moon2(x, t + 0.06, p, 1); tip(x, t + 0.2, p, 0.16, 0.03); bx(0.11, 0.1, 0.03, brass, x - 0.07, t + 0.14, 0, p); },                                        // phủ đơn
      (x, t, p) => { for (const e of [-1, 1]) { mesh(ball(0.065), brass, x + e * 0.075, t + 0.16, 0, p); tube([[x, t, 0], [x + e * 0.075, t + 0.12, 0]], 0.012, 0.012, brass, p, 4, 6); } tip(x, t + 0.12, p, 0.22, 0.025); }, // song chùy
      (x, t, p) => { for (const e of [-1, 1]) tube([[x, t + 0.02, 0], [x + e * 0.08, t + 0.22, 0], [x + e * 0.17, t + 0.3, 0], [x + e * 0.17, t + 0.19, 0]], 0.02, 0.005, brass, p, 20, 6); tip(x, t, p, 0.34, 0.025); }, // song câu
      (x, t, p) => { mesh(lathe([[0, 0], [0.04, 0.02], [0.07, 0.16], [0.02, 0.36], [0, 0.42]], 16), brass, x, t + 0.04, 0, p); },                                            // ngọn bút
      (x, t, p) => { const m = mesh(new T.CircleGeometry(0.17, 24, Math.PI * 0.08, Math.PI * 0.84), yellow, x, t + 0.04, 0, p); m.scale.y = 1.7; for (let k = 0; k < 5; k++) { const a = 0.3 + k * 0.63; tube([[x, t + 0.04, 0.012], [x + Math.cos(a) * 0.17, t + 0.04 + Math.sin(a) * 0.29, 0.012]], 0.006, 0.006, gold, p, 2, 5); } }, // quạt
      (x, t, p) => { for (let k = 0; k < 6; k++) { const h = new T.Group(); h.position.set(x, t + 0.1, 0); h.rotation.y = k * 1.047; p.add(h); mesh(new T.ConeGeometry(0.045, 0.24, 4), gold, 0, 0.09, 0.06, h).rotation.x = 0.38; } mesh(ball(0.055), red, x, t + 0.18, 0, p); }, // búp sen
      (x, t, p) => { mesh(new T.TorusGeometry(0.11, 0.018, NHE ? 5 : 8, NHE ? 16 : 32), brass, x, t + 0.17, 0, p); for (let k = 0; k < 6; k++) { const a = k * 1.047; mesh(new T.ConeGeometry(0.022, 0.1, 6), brass, x + Math.cos(a) * 0.17, t + 0.17 + Math.sin(a) * 0.17, 0, p).rotation.z = a - Math.PI / 2; } }, // nguyệt luân
    ];
    for (const s of [-1, 1]) { const g = grp(s * 8.72, y, 1.7, -s * Math.PI / 2); bx(3.5, 0.12, 0.34, wood, 0, 0.2, 0, g); bx(3.5, 0.1, 0.18, wood, 0, 1.2, 0, g); bx(3.5, 0.03, 0.2, gold, 0, 1.27, 0, g); for (const e of [-1, 0, 1]) { bx(0.1, 1.35, 0.14, wood, e * 1.72, 0.68, -0.04, g); mesh(ball(0.07), gold, e * 1.72, 1.4, -0.04, g); }
      for (let i = 0; i < 9; i++) { const x = -1.52 + i * 0.38; mesh(cyl(0.022, 0.022, 2.05, 8), lacq, x, 1.12, 0.05, g); const sub = new T.Group(); sub.position.set(0, 0, 0.05); g.add(sub); ring(0.04, 0.014, gold, x, 2.16, 0, sub); mesh(cyl(0.004, 0.065, 0.18, 8), red, x, 2.05, 0, sub); KHI[(s > 0 ? 9 : 0) + i](x, 2.16, sub); } }
    // tàn, lọng
    for (const s of [-1, 1]) for (const [x, col, r] of [[2.15, yellow, 0.34], [2.65, red, 0.28]]) { const g = grp(s * x, y, -2.15); mesh(cyl(0.2, 0.26, 0.16, 16), wood, 0, 0.08, 0, g); mesh(cyl(0.022, 0.022, 2.5, 8), lacq, 0, 1.3, 0, g);
      mesh(new T.CylinderGeometry(r, r, 0.46, 32, 1, true), col, 0, 2.2, 0, g); mesh(new T.ConeGeometry(r, 0.2, 32, 1, true), col, 0, 2.53, 0, g); mesh(new T.CylinderGeometry(r * 1.02, r * 1.02, 0.12, 32, 1, true), col === red ? yellow : red, 0, 1.91, 0, g); for (const h of [1.97, 2.43]) ring(r, 0.012, gold, 0, h, 0, g); mesh(ball(0.06), gold, 0, 2.67, 0, g); }
    for (const x of [-3.7, 3.7]) denLong(x, y + 2.3, 3.6);
    light(0, y + 2.4, 1.6, 10, 11, true); light(-6.5, y + 2.3, 1, 5, 8); light(6.5, y + 2.3, 1, 5, 8);
  }

  /* ----- trung đường: ban công đồng và hai ban bên ----- */
  { const y = 1.22, z = -8.9;
    bx(3.6, 0.16, 1.3, wood, 0, y + 0.08, z - 0.2);
    altar(0, y + 0.16, z, 2.6, 0.85, 1.05); const top = y + 1.21;
    batHuong(0, top + 0.05, z + 0.15, 0.95); bx(0.5, 0.26, 0.36, wood, 0, top + 0.18, z - 0.2); dinh(0, top + 0.31, z - 0.2, 0.6); for (const s of [-1, 1]) { den(s * 0.95, top + 0.05, z, 0.85); hac(s * 1.85, y, z + 0.1, 1.35, -s); mesh(lathe([[0, 0], [0.1, 0], [0.065, 0.06], [0.065, 0.36], [0.09, 0.42], [0, 0.4]]), brass, s * 0.62, top + 0.05, z - 0.15); }
    for (let i = -1; i <= 1; i++) mesh(lathe([[0, 0], [0.04, 0], [0.065, 0.09], [0, 0.08]], 20), brass, i * 0.16, top + 0.05, z + 0.34);
    bx(3.3, 3.0, 0.1, wood, 0, y + 1.5, z - 0.82);
    hoanh("敬如在", 0, y + 2.6, z - 0.72, 2.2, 0.55);
    doi("木出千枝由有本", 1.48, y + 1.35, z - 0.72, 0.34, 2.2); doi("水流萬派溯從源", -1.48, y + 1.35, z - 0.72, 0.34, 2.2);
    L.loHoa(-0.52, top + 0.05, z - 0.05, 0.9, "cuctrang"); L.oan(0.5, top + 0.05, z + 0.02, 1.25); L.tra(0.5, top + 0.05, z + 0.28, 0.9);
    for (const e of [-1, 1]) L.denNhat(e * 1.18, top + 0.05, z + 0.1, 0.9);
    L.banLe(0, y, -7.55); dang.trung = L.mamDang(0, y + 0.77, -7.55, 1, "co");
    L.banBen(-6.2, y, z - 0.25, { chu: "陳朝顯聖", kieu: "tran" }); L.banBen(6.2, y, z - 0.25, { bac: true });
    for (const x of [-3.1, 3.1]) denLong(x, y + 2.35, -6.0);
    light(0, y + 2.5, -7.0, 10, 10, true); light(-6.2, y + 2, z + 0.8, 3, 6); light(6.2, y + 2, z + 0.8, 3, 6);
  }

  /* ----- hậu cung: bàn thờ đã duyệt, thêm long ngai và bài vị ----- */
  { const y = 1.77, k = 0.5, g = grp(0, y + 1.9 * k, -19.0); g.scale.setScalar(k); buildAltar(g, { le: false });
    if (NHE) { const den2 = []; g.traverse((o) => o.isPointLight && den2.push(o)); den2.forEach((o) => o.parent.remove(o)); }
    L.banLe(0, y, -17.7); dang.hau = L.mamDang(0, y + 0.77, -17.7, 1, "co");
    // long ngai trên bệ
    const n = new T.Group(); n.position.set(0, 0.85, -0.98); g.add(n);
    bx(1.15, 0.14, 0.5, gold, 0, 0.07, 0, n); bx(1.0, 0.16, 0.42, lacq, 0, 0.22, 0, n);
    for (const s of [-1, 1]) { bx(0.09, 0.62, 0.09, gold, s * 0.46, 0.6, -0.13, n); bx(0.08, 0.3, 0.08, gold, s * 0.46, 0.44, 0.16, n); tube([[s * 0.46, 0.62, -0.15], [s * 0.5, 0.6, 0.05], [s * 0.48, 0.64, 0.18], [s * 0.56, 0.76, 0.24]], 0.055, 0.035, gold, n, 20, 8); mesh(ball(0.065), gold, s * 0.58, 0.79, 0.26, n); }
    tube([[-0.55, 0.95, -0.14], [-0.3, 1.02, -0.14], [0, 1.22, -0.14], [0.3, 1.02, -0.14], [0.55, 0.95, -0.14]], 0.05, 0.05, gold, n, 32, 10);
    const bv = relief(0.44, 0.92, (c, W, H) => { border(c, 0, 0, W, H, W * 0.14); [..."宋族先祖神位"].forEach((ch, i) => han(c, ch, W / 2, H * 0.13 + i * H * 0.148, W * 0.4)); }, { depth: 0.04 });
    bv.position.set(0, 0.78, -0.02); n.add(bv);
    for (const x of [-3.05, 3.05]) { bx(0.9, 0.12, 0.6, wood, x, y + 0.9, -19.0); bx(0.8, 0.9, 0.5, lacq, x, y + 0.45, -19.0); bx(0.62, 0.34, 0.4, wood, x, y + 1.13, -19.0); ring(0.08, 0.012, gold, x, y + 1.13, -18.79, S, false); } // hòm gia phả
    // ván bưng gỗ sau bàn thờ
    bx(7.4, 3.1, 0.06, M({ map: wood.map, color: 0x8a6a58, roughness: 0.6 }), 0, y + 1.55, -19.63);
    // ban tả chiêu, hữu mục với bài vị
    for (const s of [-1, 1]) { 
      const bx0 = s * 4.6; altar(bx0, y, -19.0, 1.75, 0.8, 1.0); const top = y + 1.05; for (let i = -1; i <= 1; i++) L.baiVi(bx0 + i * 0.46, top, -19.22 + Math.abs(i) * 0.04, "先祖神位", i ? 0.82 : 0.98);
      hoanh(s < 0 ? "左昭" : "右穆", bx0, y + 2.35, -19.55, 0.95, 0.4); batHuong(bx0, top, -18.9, 0.55); for (const e of [-1, 1]) den(bx0 + e * 0.74, top, -19.1, 0.6); L.mamQua(bx0 - 0.5, top, -18.85, 0.7); L.loHoa(bx0 + 0.52, top, -18.9, 0.7, true); L.ruou(bx0 + 0.03, top, -18.68, 0.65); }
    for (const s of [-1, 1]) { L.denDung(s * 1.28, y, -18.55, 1); L.denDung(s * 4.6 + s * 1.1, y, -18.8, 0.95); }
    light(0, y + 2.6, -16.8, 10, 10, true); light(0, y + 1.2, -17.7, 3, 5);
  }

  L.dong();

  /* ----- Tết: cành đào, cành mai trên ban; chậu đào, mai, quất ----- */
  if (TET) {
    for (const [s, loai] of [[-1, "dao"], [1, "mai"]]) {
      canhTet(S, s * 1.2, 1.77, -0.86, 1.15, loai); canhTet(S, s * 1.24, 2.48, -9.28, 1.15, loai);
      chauTet(S, s * 2.7, 0, 9.1, 1.25, loai); chauTet(S, s * 5.6, 0, 9.3, 1.05, "quat");
      chauTet(S, s * 2.7, 0.67, 4.6, 0.95, loai);
      chauTet(S, s * 3.4, 0, 27.6, 1.35, loai); chauTet(S, s * 5.0, 0, 27.8, 1.1, "quat");
    }
  }

  /* ----- sân: bàn ghế đá uống nước, chõng tre ----- */
  const da = M({ color: 0x9c978a, roughness: 0.75 }), men = M({ color: 0xdfe6dc, roughness: 0.15 }), dat = M({ color: 0x6b3a26, roughness: 0.35 });
  const am = (x, y, z) => { mesh(ball(0.11), dat, x, y + 0.085, z).scale.y = 0.8; mesh(cyl(0.05, 0.06, 0.03, 12), dat, x, y + 0.18, z); tube([[x + 0.08, y + 0.08, z], [x + 0.19, y + 0.15, z]], 0.02, 0.011, dat, S, 4, 6); mesh(new T.TorusGeometry(0.06, 0.013, NHE ? 4 : 6, NHE ? 10 : 16), dat, x - 0.13, y + 0.09, z); for (const [a, b] of [[0.26, 0.13], [-0.24, 0.17], [0.05, -0.27]]) mesh(cyl(0.042, 0.03, 0.06, 14), men, x + a, y + 0.03, z + b); };
  for (const [x, z] of [[-8.2, 17.2], [8.4, 18.2]]) { mesh(lathe([[0, 0], [0.38, 0], [0.22, 0.14], [0.19, 0.55], [0.3, 0.66], [0, 0.66]], 32), da, x, 0, z); mesh(cyl(0.72, 0.68, 0.11, 48), da, x, 0.72, z); am(x, 0.78, z);
    for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.6; mesh(lathe([[0, 0], [0.2, 0], [0.27, 0.12], [0.28, 0.26], [0.22, 0.42], [0, 0.44]], 24), da, x + Math.cos(a) * 1.08, 0, z + Math.sin(a) * 1.08); } }
  const tre = M({ color: 0xb79a55, roughness: 0.55 }), dot = M({ color: 0x8c7236, roughness: 0.6 });
  const dong = (a, b, r = 0.042) => { tube([a, b], r, r, tre, S, 6, 8); for (const t of [0.04, 0.5, 0.96]) mesh(ball(r * 1.18), dot, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t); };
  for (const [x, z] of [[-7.4, 12.0], [7.2, 12.4]]) { for (const a of [-1, 1]) for (const b of [-1, 1]) dong([x + a * 0.95, 0, z + b * 0.52], [x + a * 0.95, 0.5, z + b * 0.52], 0.05);
    for (const b of [-1, 1]) { dong([x - 1.05, 0.46, z + b * 0.55], [x + 1.05, 0.46, z + b * 0.55], 0.05); dong([x - 0.95, 0.18, z + b * 0.52], [x + 0.95, 0.18, z + b * 0.52], 0.028); }
    for (let i = 0; i < 17; i++) bx(0.095, 0.028, 1.14, tre, x - 0.98 + i * 0.1225, 0.52, z);
    am(x - 0.35, 0.54, z); for (let i = 0; i < 2; i++) { const m = mesh(new T.CircleGeometry(0.24, 24, 0.5, 2.2), M({ color: 0xd8c794, roughness: 0.8, side: T.DoubleSide }), x + 0.45, 0.545 + i * 0.008, z + 0.15); m.rotation.x = -Math.PI / 2; } }
  return { tick: L.tick, dang };
}
