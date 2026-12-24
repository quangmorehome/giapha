// Đợt 2: nội thất tiền đường, trung đường, hậu cung
import * as T from "three";
import { rnd, relief, gv, vine, lotus, border, han } from "./chung.js";
import { buildAltar } from "./ban.js";

export function noiThat({ S, mesh, bx, cyl, lathe, ball, tube, rb, inst, wood, lacq, gold, bronze, M, V3 }) {
  const brass = new T.MeshPhysicalMaterial({ color: 0xc8913c, metalness: 1, roughness: 0.25, clearcoat: 0.5, envMapIntensity: 1.6 });
  const silk = (c) => M({ color: c, roughness: 0.55, side: T.DoubleSide });
  const red = silk(0xa3140e), yellow = silk(0xd9a51c), skin = M({ color: 0xd8c39a, roughness: 0.7 });
  const grp = (x, y, z, ry = 0) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; S.add(g); return g; };
  const ring = (r, t, mat, x, y, z, p, flat = true) => { const m = mesh(new T.TorusGeometry(r, t, 10, 40), mat, x, y, z, p); if (flat) m.rotation.x = Math.PI / 2; return m; };
  const flame = M({ color: 0xffb040, emissive: 0xff8a20, emissiveIntensity: 7 });
  const light = (x, y, z, i, d = 9) => { const l = new T.PointLight(0xffa850, i, d, 1.7); l.position.set(x, y, z); S.add(l); };

  function altar(x, y, z, w, d, h, p = S) { // án gian chạm nổi
    bx(w, 0.1, d, wood, x, y + h, z, p); bx(w - 0.05, 0.03, d - 0.02, gold, x, y + h - 0.07, z, p);
    const a = relief(w - 0.2, 0.42, (g, W, H) => { border(g, 0, 0, W, H, H * 0.2); vine(g, H * 0.3, H / 2, W / 2 - H * 0.35, H / 2, H * 0.14, 4); vine(g, W / 2 + H * 0.35, H / 2, W - H * 0.3, H / 2, H * 0.14, 4); lotus(g, W / 2, H / 2, H * 0.3); }, { depth: 0.04 });
    a.position.set(x, y + h - 0.31, z + d / 2 - 0.08); p.add(a);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { bx(0.13, h - 0.05, 0.13, wood, x + sx * (w / 2 - 0.1), y + (h - 0.05) / 2, z + sz * (d / 2 - 0.1), p); bx(0.18, 0.1, 0.18, gold, x + sx * (w / 2 - 0.1), y + 0.05, z + sz * (d / 2 - 0.1), p); }
  }
  function batHuong(x, y, z, k = 1) {
    const porcelain = new T.MeshPhysicalMaterial({ color: 0xeef0ec, roughness: 0.12, clearcoat: 1 }), blue = M({ color: 0x1d3f8c, roughness: 0.2 });
    mesh(lathe([[0, 0], [0.15, 0], [0.25, 0.13], [0.23, 0.3], [0.25, 0.33], [0.21, 0.33], [0.2, 0.29], [0, 0.29]]), porcelain, x, y, z).scale.setScalar(k);
    for (const [r, h] of [[0.2, 0.07], [0.248, 0.24]]) ring(r * k, 0.008 * k, blue, x, y + h * k, z);
    for (let i = -3; i <= 3; i++) { mesh(cyl(0.006, 0.006, 0.4, 6), lacq, x + i * 0.025 * k, y + 0.46 * k, z - Math.abs(i) * 0.008); mesh(ball(0.011), flame, x + i * 0.025 * k, y + 0.46 * k + 0.2, z - Math.abs(i) * 0.008); }
  }
  function den(x, y, z, k = 1) { mesh(lathe([[0, 0], [0.15, 0], [0.12, 0.05], [0.04, 0.14], [0.08, 0.24], [0.03, 0.36], [0.035, 0.52], [0.11, 0.58], [0, 0.57]]), brass, x, y, z).scale.setScalar(k); mesh(cyl(0.045, 0.048, 0.32, 16), lacq, x, y + 0.73 * k, z).scale.setScalar(k); const f = mesh(ball(0.028), flame, x, y + 0.93 * k, z); f.scale.set(k, k * 2, k); }
  function dinh(x, y, z, k = 1) { const g = grp(x, y, z); g.scale.setScalar(k);
    for (let i = 0; i < 3; i++) { const a = (i * Math.PI * 2) / 3 + Math.PI / 2, c = Math.cos(a), s = Math.sin(a); tube([[c * 0.15, 0.25, s * 0.15], [c * 0.21, 0.14, s * 0.21], [c * 0.16, 0.02, s * 0.16]], 0.055, 0.03, brass, g, 12, 8); }
    mesh(lathe([[0, 0.16], [0.16, 0.17], [0.28, 0.3], [0.26, 0.42], [0.19, 0.48], [0.25, 0.54], [0.2, 0.58], [0.12, 0.7], [0.04, 0.76], [0, 0.76]], 64), brass, 0, 0, 0, g); ring(0.27, 0.012, gold, 0, 0.36, 0, g);
    for (const s of [-1, 1]) tube([[s * 0.24, 0.42, 0], [s * 0.37, 0.48, 0], [s * 0.37, 0.64, 0], [s * 0.25, 0.6, 0]], 0.034, 0.022, brass, g, 20, 8); mesh(ball(0.07), brass, 0, 0.83, 0, g); }
  function hac(x, y, z, k, face) { // hạc cưỡi rùa
    const g = grp(x, y, z); g.scale.set(face * k, k, k);
    mesh(new T.SphereGeometry(0.24, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), bronze, 0, 0.05, 0, g).scale.set(1.2, 0.7, 0.9); ring(0.24, 0.022, brass, 0, 0.05, 0, g).scale.set(1.2, 0.9, 1);
    tube([[0.22, 0.08, 0], [0.34, 0.1, 0], [0.4, 0.18, 0]], 0.05, 0.04, brass, g, 10, 8); mesh(ball(0.055), brass, 0.42, 0.2, 0, g).scale.x = 1.3;
    for (const s of [-1, 1]) tube([[0.02, 0.2, s * 0.05], [-0.05, 0.42, s * 0.05], [0, 0.66, s * 0.05]], 0.018, 0.026, brass, g, 12, 8);
    mesh(ball(0.14), brass, -0.03, 0.72, 0, g).scale.set(1.25, 0.82, 0.8);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) tube([[0.06 - i * 0.02, 0.8 - i * 0.04, s * 0.1], [-0.15, 0.76 - i * 0.05, s * 0.14], [-0.33, 0.62 - i * 0.04, s * 0.1]], 0.024, 0.004, brass, g, 10, 6);
    tube([[0.06, 0.75, 0], [0.2, 0.86, 0], [0.12, 1.0, 0], [0.08, 1.14, 0], [0.13, 1.22, 0]], 0.055, 0.024, brass, g, 32, 10);
    mesh(ball(0.04), brass, 0.14, 1.23, 0, g).scale.x = 1.3; tube([[0.17, 1.23, 0], [0.33, 1.19, 0]], 0.018, 0.003, brass, g, 8, 6); mesh(ball(0.035), gold, 0.34, 1.19, 0, g);
  }
  function hoanh(text, x, y, z, w, h) { mesh(rb(w + 0.1, h + 0.1, 0.08), gold, x, y, z - 0.03); const m = relief(w, h, (g, W, H) => { border(g, 0, 0, W, H, H * 0.17); [...text].reverse().forEach((c, i, a) => han(g, c, W / 2 + (i - (a.length - 1) / 2) * H * 0.72, H * 0.52, H * 0.5)); }, { depth: 0.06 }); m.position.set(x, y, z + 0.02); S.add(m); }
  function doi(text, x, y, z, w, h) { mesh(rb(w + 0.07, h + 0.07, 0.07), gold, x, y, z - 0.03); const m = relief(w, h, (g, W, H) => { border(g, 0, 0, W, H, W * 0.15); [...text].forEach((c, i) => han(g, c, W / 2, H * 0.1 + (i * H * 0.8) / (text.length - 1), W * 0.54)); }, { depth: 0.045 }); m.position.set(x, y, z + 0.02); S.add(m); }
  function denLong(x, y, z) { tube([[x, y + 0.75, z], [x, y + 0.3, z]], 0.008, 0.008, wood, S, 2, 5); const g = grp(x, y, z); mesh(ball(0.24), M({ color: 0xc4180f, emissive: 0xa81a08, emissiveIntensity: 0.9, roughness: 0.5 }), 0, 0, 0, g).scale.y = 0.85; for (const s of [-1, 1]) mesh(cyl(0.1, 0.1, 0.05, 20), gold, 0, s * 0.21, 0, g); for (let i = -3; i <= 3; i++) mesh(cyl(0.005, 0.005, 0.22, 4), yellow, i * 0.018, -0.34, 0, g); }

  /* ----- tiền đường ----- */
  { const y = 0.67;
    altar(0, y, -1.0, 2.2, 0.8, 1.05); batHuong(0, y + 1.1, -0.85, 0.9); dinh(0, y + 1.1, -1.2, 0.55); for (const s of [-1, 1]) { den(s * 0.82, y + 1.1, -1.0, 0.8); hac(s * 1.55, y, -0.9, 1.25, -s); }
    // mâm ngũ quả và bình hoa
    mesh(lathe([[0, 0], [0.12, 0], [0.07, 0.1], [0.2, 0.14], [0, 0.13]]), brass, 0.52, y + 1.1, -0.9); for (let i = 0; i < 9; i++) mesh(ball(0.065), M({ color: [0xe8790f, 0xd9b62a, 0x86a82e, 0xc3221a][i % 4], roughness: 0.45 }), 0.52 + Math.cos(i * 0.8) * (i < 6 ? 0.11 : 0.04), y + 1.27 + (i < 6 ? 0 : 0.09), -0.9 + Math.sin(i * 0.8) * (i < 6 ? 0.1 : 0.04));
    mesh(lathe([[0, 0], [0.07, 0], [0.11, 0.12], [0.05, 0.28], [0.08, 0.36], [0, 0.34]]), new T.MeshPhysicalMaterial({ color: 0xeef0ec, roughness: 0.12, clearcoat: 1 }), -0.52, y + 1.1, -0.9); for (let i = 0; i < 9; i++) { const dx = (rnd() - 0.5) * 0.34, h = 0.5 + rnd() * 0.3; tube([[-0.52, y + 1.4, -0.9], [-0.52 + dx, y + 1.1 + h, -0.9]], 0.007, 0.007, M({ color: 0x3f6a26 }), S, 3, 5); mesh(ball(0.05), M({ color: i % 3 ? 0xf29bb4 : 0xfff2ee, roughness: 0.5 }), -0.52 + dx, y + 1.1 + h, -0.9).scale.y = 1.3; }
    // sập lễ trước hương án, chừa lối đi hai bên
    bx(2.0, 0.09, 0.7, wood, 0, y + 0.36, 0.25); bx(2.02, 0.03, 0.72, gold, 0, y + 0.3, 0.25); bx(1.9, 0.02, 0.6, red, 0, y + 0.415, 0.25); for (const a of [-1, 1]) for (const b of [-1, 1]) bx(0.14, 0.3, 0.14, wood, a * 0.9, y + 0.15, 0.25 + b * 0.27);
    // trống đại
    { const g = grp(-5.9, y, -0.6, 0.5); for (const s of [-1, 1]) { tube([[s * 0.5, 0, 0.35], [s * 0.42, 1.0, 0]], 0.07, 0.06, wood, g, 6, 8); tube([[s * 0.5, 0, -0.35], [s * 0.42, 1.0, 0]], 0.07, 0.06, wood, g, 6, 8); }
      const d = new T.Group(); d.position.y = 1.35; d.rotation.x = Math.PI / 2; g.add(d); mesh(lathe([[0.52, -0.42], [0.63, -0.2], [0.66, 0], [0.63, 0.2], [0.52, 0.42]], 48), lacq, 0, 0, 0, d);
      for (const s of [-1, 1]) { mesh(cyl(0.52, 0.52, 0.02, 48), skin, 0, s * 0.42, 0, d); ring(0.53, 0.035, gold, 0, s * 0.41, 0, d); for (let i = 0; i < 28; i++) mesh(ball(0.026), gold, Math.cos(i / 28 * 6.283) * 0.565, s * 0.35, Math.sin(i / 28 * 6.283) * 0.565, d); }
      tube([[0.62, 0.05, 0.5], [0.3, 0.9, 0.55]], 0.03, 0.02, wood, g, 4, 8); mesh(ball(0.08), red, 0.3, 0.9, 0.55, g); }
    const frame = (x, z, ry, w, h) => { const g = grp(x, y, z, ry); for (const s of [-1, 1]) { bx(0.11, h, 0.11, wood, s * w / 2, h / 2, 0, g); bx(0.18, 0.1, 0.62, wood, s * w / 2, 0.05, 0, g); mesh(ball(0.09), gold, s * w / 2, h + 0.06, 0, g); } tube([[-w / 2 - 0.2, h - 0.04, 0], [-w / 4, h + 0.08, 0], [0, h + 0.02, 0], [w / 4, h + 0.08, 0], [w / 2 + 0.2, h - 0.04, 0]], 0.075, 0.075, lacq, g, 24, 10); ring(0.1, 0.018, gold, 0, h + 0.18, 0, g, false); return g; };
    // chiêng
    { const g = frame(5.9, -0.6, -0.5, 1.35, 1.95); const d = mesh(lathe([[0, 0.13], [0.11, 0.12], [0.16, 0.06], [0.44, 0.04], [0.52, 0.01], [0.52, -0.07], [0.49, -0.07], [0.48, -0.02], [0, -0.01]], 56), brass, 0, 1.05, 0, g); d.rotation.x = Math.PI / 2; for (const r of [0.26, 0.38]) ring(r, 0.008, bronze, 0, 1.05, 0.05, g, false); for (const s of [-1, 1]) tube([[s * 0.3, 1.45, 0], [s * 0.45, 1.94, 0]], 0.01, 0.01, red, g, 2, 5); }
    // khánh đồng
    { const g = frame(3.9, -1.6, 0, 1.3, 1.85); const k = new T.Shape(); k.moveTo(-0.52, -0.2); k.quadraticCurveTo(-0.55, 0.08, -0.34, 0.1); k.quadraticCurveTo(-0.22, 0.36, 0, 0.37); k.quadraticCurveTo(0.22, 0.36, 0.34, 0.1); k.quadraticCurveTo(0.55, 0.08, 0.52, -0.2); k.quadraticCurveTo(0.3, -0.04, 0.16, -0.2); k.quadraticCurveTo(0, -0.02, -0.16, -0.2); k.quadraticCurveTo(-0.3, -0.04, -0.52, -0.2);
      mesh(new T.ExtrudeGeometry(k, { depth: 0.06, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3 }), brass, 0, 1.12, -0.03, g); ring(0.1, 0.016, gold, 0, 1.19, 0.07, g, false); mesh(ball(0.04), gold, 0, 1.19, 0.07, g); tube([[0, 1.5, 0], [0, 1.84, 0]], 0.012, 0.012, red, g, 2, 6); }
    // chuông đồng
    { const g = frame(-3.9, -1.6, 0, 1.2, 1.95); mesh(lathe([[0.4, 0], [0.42, 0.06], [0.34, 0.16], [0.3, 0.55], [0.24, 0.7], [0.1, 0.78], [0, 0.79]], 56), bronze, 0, 0.75, 0, g); for (const [r, h] of [[0.41, 0.8], [0.31, 1.12], [0.29, 1.3]]) ring(r, 0.018, brass, 0, h, 0, g); ring(0.09, 0.03, bronze, 0, 1.6, 0, g, false); tube([[0, 1.67, 0], [0, 1.94, 0]], 0.014, 0.014, red, g, 2, 6); }
    // bát bửu, chấp kích hai bên
    for (const s of [-1, 1]) { const g = grp(s * 6.9, y, -1.35, -s * 0.5); bx(1.3, 0.1, 0.3, wood, 0, 0.2, 0, g); bx(1.3, 0.1, 0.16, wood, 0, 1.15, 0, g); for (const e of [-1, 1]) bx(0.09, 1.3, 0.12, wood, e * 0.66, 0.65, 0, g);
      for (let i = 0; i < 4; i++) { const x = -0.45 + i * 0.3, t = (s > 0 ? 4 : 0) + i; mesh(cyl(0.022, 0.022, 2.0, 8), lacq, x, 1.1, 0, g); const top = 2.12; ring(0.04, 0.014, gold, x, top, 0, g); mesh(cyl(0.004, 0.06, 0.16, 8), red, x, top - 0.1, 0, g);
        if (t === 0) { bx(0.05, 0.42, 0.012, brass, x, top + 0.26, 0, g); bx(0.16, 0.03, 0.04, gold, x, top + 0.05, 0, g); }
        else if (t === 1) { const b = new T.Shape(); b.moveTo(0, 0); b.quadraticCurveTo(0.2, 0.18, 0.06, 0.46); b.quadraticCurveTo(0.04, 0.22, -0.03, 0); mesh(new T.ShapeGeometry(b), brass, x, top + 0.03, 0, g).material.side = T.DoubleSide; }
        else if (t === 2) { mesh(ball(0.1), brass, x, top + 0.14, 0, g); mesh(new T.ConeGeometry(0.03, 0.14, 8), brass, x, top + 0.3, 0, g); }
        else if (t === 3) { for (const e of [-1, 1]) { const m = mesh(new T.CircleGeometry(0.13, 20, -Math.PI / 2, Math.PI), brass, x + e * 0.02, top + 0.2, 0, g); m.material.side = T.DoubleSide; if (e < 0) m.rotation.y = Math.PI; } mesh(new T.ConeGeometry(0.035, 0.16, 8), brass, x, top + 0.42, 0, g); }
        else if (t === 4) { tube([[x, top, 0], [x - 0.07, top + 0.14, 0], [x + 0.06, top + 0.28, 0], [x, top + 0.45, 0]], 0.028, 0.003, brass, g, 16, 6); }
        else if (t === 5) { mesh(new T.ConeGeometry(0.035, 0.36, 4), brass, x, top + 0.2, 0, g); tube([[x - 0.13, top + 0.22, 0], [x - 0.09, top + 0.08, 0], [x + 0.09, top + 0.08, 0], [x + 0.13, top + 0.22, 0]], 0.016, 0.016, brass, g, 16, 6); }
        else if (t === 6) { const m = mesh(new T.CircleGeometry(0.2, 24, Math.PI * 0.1, Math.PI * 0.8), yellow, x, top + 0.02, 0, g); m.scale.y = 1.5; }
        else { mesh(lathe([[0, 0], [0.04, 0.02], [0.065, 0.14], [0.02, 0.32], [0, 0.38]], 16), brass, x, top + 0.03, 0, g); } } }
    // tàn, lọng
    for (const s of [-1, 1]) for (const [x, col, r] of [[2.55, yellow, 0.42], [3.05, red, 0.34]]) { const g = grp(s * x, y, -2.0); mesh(cyl(0.2, 0.26, 0.16, 16), wood, 0, 0.08, 0, g); mesh(cyl(0.022, 0.022, 2.5, 8), lacq, 0, 1.3, 0, g);
      mesh(new T.CylinderGeometry(r, r, 0.46, 32, 1, true), col, 0, 2.2, 0, g); mesh(new T.ConeGeometry(r, 0.2, 32, 1, true), col, 0, 2.53, 0, g); mesh(new T.CylinderGeometry(r * 1.02, r * 1.02, 0.12, 32, 1, true), col === red ? yellow : red, 0, 1.91, 0, g); for (const h of [1.97, 2.43]) ring(r, 0.012, gold, 0, h, 0, g); mesh(ball(0.06), gold, 0, 2.67, 0, g); }
    for (const x of [-4.8, -2.0, 2.0, 4.8]) denLong(x, y + 2.15, 1.2);
    light(0, y + 2.3, 0.6, 7); light(-5, y + 2.2, 0, 4, 7); light(5, y + 2.2, 0, 4, 7);
  }

  /* ----- trung đường: ban công đồng và hai ban bên ----- */
  { const y = 1.22, z = -9.3;
    bx(3.6, 0.16, 1.3, wood, 0, y + 0.08, z - 0.2);
    altar(0, y + 0.16, z, 2.6, 0.85, 1.05); const top = y + 1.21;
    batHuong(0, top + 0.05, z + 0.15, 0.95); bx(0.5, 0.26, 0.36, wood, 0, top + 0.18, z - 0.2); dinh(0, top + 0.31, z - 0.2, 0.6); for (const s of [-1, 1]) { den(s * 0.95, top + 0.05, z, 0.85); hac(s * 1.75, y, z + 0.1, 1.35, -s); mesh(lathe([[0, 0], [0.1, 0], [0.065, 0.06], [0.065, 0.36], [0.09, 0.42], [0, 0.4]]), brass, s * 0.62, top + 0.05, z - 0.15); }
    for (let i = -1; i <= 1; i++) mesh(lathe([[0, 0], [0.04, 0], [0.065, 0.09], [0, 0.08]], 20), brass, i * 0.16, top + 0.05, z + 0.34);
    bx(3.3, 3.0, 0.1, wood, 0, y + 1.5, z - 0.82);
    hoanh("敬如在", 0, y + 2.6, z - 0.72, 2.2, 0.55);
    doi("木出千枝由有本", 1.48, y + 1.35, z - 0.72, 0.34, 2.2); doi("水流萬派溯從源", -1.48, y + 1.35, z - 0.72, 0.34, 2.2);
    for (const s of [-1, 1]) { const x = s * 4.6; altar(x, y, z - 0.3, 1.6, 0.75, 1.0); batHuong(x, y + 1.05, z - 0.2, 0.75); for (const e of [-1, 1]) den(x + e * 0.55, y + 1.05, z - 0.35, 0.65); hoanh(s < 0 ? "福" : "壽", x, y + 2.2, z - 0.75, 0.9, 0.55); }
    for (const x of [-2.6, 2.6]) denLong(x, y + 2.3, -7.4);
    light(0, y + 2.5, -7.6, 9); light(-4.6, y + 2, z + 0.8, 3, 6); light(4.6, y + 2, z + 0.8, 3, 6);
  }

  /* ----- hậu cung: bàn thờ đã duyệt, thêm long ngai và bài vị ----- */
  { const y = 1.77, k = 0.5, g = grp(0, y + 1.9 * k, -17.5); g.scale.setScalar(k); buildAltar(g);
    // long ngai trên bệ
    const n = new T.Group(); n.position.set(0, 0.85, -0.98); g.add(n);
    bx(1.15, 0.14, 0.5, gold, 0, 0.07, 0, n); bx(1.0, 0.16, 0.42, lacq, 0, 0.22, 0, n);
    for (const s of [-1, 1]) { bx(0.09, 0.62, 0.09, gold, s * 0.46, 0.6, -0.13, n); bx(0.08, 0.3, 0.08, gold, s * 0.46, 0.44, 0.16, n); tube([[s * 0.46, 0.62, -0.15], [s * 0.5, 0.6, 0.05], [s * 0.48, 0.64, 0.18], [s * 0.56, 0.76, 0.24]], 0.055, 0.035, gold, n, 20, 8); mesh(ball(0.065), gold, s * 0.58, 0.79, 0.26, n); }
    tube([[-0.55, 0.95, -0.14], [-0.3, 1.02, -0.14], [0, 1.22, -0.14], [0.3, 1.02, -0.14], [0.55, 0.95, -0.14]], 0.05, 0.05, gold, n, 32, 10);
    const bv = relief(0.44, 0.92, (c, W, H) => { border(c, 0, 0, W, H, W * 0.14); [..."宋族先祖神位"].forEach((ch, i) => han(c, ch, W / 2, H * 0.13 + i * H * 0.148, W * 0.4)); }, { depth: 0.04 });
    bv.position.set(0, 0.78, -0.02); n.add(bv);
    for (const x of [-2.6, 2.6]) { bx(0.9, 0.12, 0.6, wood, x, y + 0.9, -17.4); bx(0.8, 0.9, 0.5, lacq, x, y + 0.45, -17.4); bx(0.62, 0.34, 0.4, wood, x, y + 1.13, -17.4); ring(0.08, 0.012, gold, x, y + 1.13, -17.19, S, false); } // hòm gia phả
    // ván bưng gỗ sau bàn thờ
    bx(7.4, 3.1, 0.06, M({ map: wood.map, color: 0x8a6a58, roughness: 0.6 }), 0, y + 1.55, -18.128);
    light(0, y + 2.6, -15.6, 9); light(0, y + 1.2, -16.2, 3, 5);
  }
}
