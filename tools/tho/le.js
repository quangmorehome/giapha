// Lễ vật, tượng đồng, bài vị và hai cặp ban thờ hai bên
import * as T from "three";
import { rnd, relief, gv, border, han, lotus } from "./chung.js";
import { NHE } from "./muc.js";
import { tuongTran } from "./tran.js";

export function lapLe({ S, mesh, bx, cyl, lathe, ball, tube, rb, wood, lacq, gold, bronze, brass, M, altar, batHuong, den, hoanh, grp }) {
  const su = new T.MeshPhysicalMaterial({ color: 0xeef0ec, roughness: 0.12, clearcoat: 1 });
  const mau = {}; const c = (hex, r = 0.5) => (mau[hex + ":" + r] = mau[hex + ":" + r] || M({ color: hex, roughness: r }));
  const dia = (x, y, z, r, m = su) => mesh(lathe([[0, 0], [r * 0.55, 0], [r * 0.6, 0.012], [r, 0.035], [r * 0.96, 0.045], [0, 0.022]], 28), m, x, y, z);
  function mamQua(x, y, z, k = 1) { // mâm ngũ quả: bưởi, chuối, cam, quýt, hồng, táo
    mesh(lathe([[0, 0], [0.11, 0], [0.05, 0.05], [0.06, 0.1], [0.22, 0.13], [0.21, 0.145], [0, 0.135]], 32), brass, x, y, z).scale.setScalar(k);
    const q = (dx, dy, dz, r, m) => mesh(ball(r * k), m, x + dx * k, y + dy * k, z + dz * k);
    q(0, 0.24, -0.02, 0.095, c(0xc9d04a, 0.45)); tube([[x, y + 0.32 * k, z - 0.02 * k], [x, y + 0.37 * k, z - 0.02 * k]], 0.008 * k, 0.006 * k, c(0x5a6b22), S, 2, 5);
    for (let i = 0; i < 9; i++) { const a = -0.5 + i * 0.26; tube([[x + Math.cos(a) * 0.07 * k, y + 0.16 * k, z + Math.sin(a) * 0.07 * k], [x + Math.cos(a) * 0.19 * k, y + 0.16 * k, z + Math.sin(a) * 0.19 * k], [x + Math.cos(a) * 0.22 * k, y + 0.25 * k, z + Math.sin(a) * 0.22 * k]], 0.026 * k, 0.012 * k, c(0xe8c22c), S, 8, 7); }
    [[-0.13, 0.19, 0.04, 0xe8790f], [-0.11, 0.19, -0.09, 0xc3221a], [0.02, 0.19, -0.14, 0xe8a010], [0.13, 0.19, -0.08, 0x86a82e], [-0.07, 0.2, 0.12, 0xc3221a]].forEach(([dx, dy, dz, m]) => q(dx, dy, dz, 0.052, c(m, 0.4)));
  }
  function loHoa(x, y, z, k = 1, sen = false) {
    mesh(lathe([[0, 0], [0.07, 0], [0.11, 0.12], [0.05, 0.28], [0.08, 0.36], [0, 0.34]], 28), su, x, y, z).scale.setScalar(k);
    for (let i = 0; i < 11; i++) { const dx = (rnd() - 0.5) * 0.36 * k, h = (0.48 + rnd() * 0.32) * k, dz = (rnd() - 0.5) * 0.1 * k; tube([[x, y + 0.3 * k, z], [x + dx, y + h, z + dz]], 0.006, 0.006, c(0x3f6a26), S, 2, 5);
      const hoa = sen ? (i % 3 ? 0xf29bb4 : 0xfff2ee) : [0xf4c61c, 0xc81f1f, 0xfff6ee][i % 3]; const o = mesh(ball(0.042 * k), c(hoa), x + dx, y + h, z + dz); o.scale.y = sen ? 1.4 : 0.7; if (i % 2) { const la = mesh(ball(0.05 * k), c(0x4a7a2c), x + dx * 0.6, y + h * 0.72, z + dz); la.scale.set(1, 0.18, 0.55); } }
  }
  function banhChung(x, y, z, k = 1) { for (const [dx, dy, dz] of [[-0.085, 0, 0], [0.085, 0, 0], [0, 0.085, 0]]) { bx(0.16 * k, 0.078 * k, 0.16 * k, c(0x4f6b2a, 0.7), x + dx * k, y + (0.04 + dy) * k, z + dz * k); for (const e of [-1, 1]) bx(0.009 * k, 0.082 * k, 0.163 * k, c(0xb8231a), x + (dx + e * 0.028) * k, y + (0.04 + dy) * k, z + dz * k); } }
  function xoiGa(x, y, z, k = 1) { dia(x, y, z, 0.17 * k); const xoi = mesh(ball(0.12 * k), c(0xd8571c, 0.85), x, y + 0.04 * k, z); xoi.scale.y = 0.55;
    const ga = c(0xe0a23a, 0.35); mesh(ball(0.075 * k), ga, x, y + 0.14 * k, z).scale.set(1.35, 0.9, 1); tube([[x + 0.07 * k, y + 0.16 * k, z], [x + 0.12 * k, y + 0.22 * k, z], [x + 0.11 * k, y + 0.27 * k, z]], 0.028 * k, 0.018 * k, ga, S, 8, 8); mesh(ball(0.028 * k), ga, x + 0.115 * k, y + 0.28 * k, z); mesh(ball(0.013 * k), c(0xc3221a), x + 0.11 * k, y + 0.308 * k, z); for (const e of [-1, 1]) mesh(ball(0.038 * k), ga, x - 0.02 * k, y + 0.14 * k, z + e * 0.065 * k).scale.set(1.5, 0.8, 0.5); }
  function oan(x, y, z, k = 1) { dia(x, y, z, 0.13 * k, brass); for (const [dx, dz, m] of [[-0.05, 0.02, 0xf1e6c8], [0.05, 0.02, 0xf1e6c8], [0, -0.05, 0xd8352a]]) { mesh(cyl(0.022 * k, 0.038 * k, 0.11 * k, 16), c(m), x + dx * k, y + 0.085 * k, z + dz * k); mesh(cyl(0.024 * k, 0.024 * k, 0.012 * k, 16), c(0xd9a51c, 0.3), x + dx * k, y + 0.144 * k, z + dz * k); } }
  function trauCau(x, y, z, k = 1) { dia(x, y, z, 0.12 * k); for (let i = 0; i < 6; i++) { const a = i * 0.5 - 1.3; const la = mesh(ball(0.05 * k), c(0x3d7a2a, 0.45), x + Math.sin(a) * 0.05 * k, y + (0.05 + i * 0.003) * k, z + Math.cos(a) * 0.03 * k); la.scale.set(0.7, 0.14, 1.2); la.rotation.y = a; } for (let i = 0; i < 3; i++) mesh(ball(0.028 * k), c(0x9aa832, 0.4), x + (i - 1) * 0.05 * k, y + 0.085 * k, z - 0.02 * k).scale.y = 1.25; }
  function ruou(x, y, z, k = 1) { mesh(lathe([[0, 0], [0.055, 0], [0.085, 0.08], [0.07, 0.15], [0.022, 0.2], [0.02, 0.27], [0.033, 0.29], [0, 0.29]], 24), su, x - 0.2 * k, y, z).scale.setScalar(k); mesh(ball(0.028 * k), c(0xb8231a), x - 0.2 * k, y + 0.31 * k, z);
    bx(0.3 * k, 0.018 * k, 0.11 * k, lacq, x + 0.03 * k, y + 0.01 * k, z); for (let i = -1; i <= 1; i++) mesh(lathe([[0, 0], [0.022, 0], [0.038, 0.048], [0.033, 0.048], [0, 0.014]], 16), su, x + (0.03 + i * 0.095) * k, y + 0.019 * k, z).scale.setScalar(k); }
  function tienVang(x, y, z, k = 1) { dia(x, y, z, 0.13 * k, brass); for (let i = 0; i < 5; i++) bx(0.16 * k, 0.014 * k, 0.09 * k, c(i % 2 ? 0xd9a51c : 0xc8301e, 0.6), x + (rnd() - 0.5) * 0.01, y + (0.03 + i * 0.015) * k, z); }

  function tra(x, y, z, k = 1) { const tu = c(0x6b3a26, 0.3); bx(0.4 * k, 0.018 * k, 0.17 * k, lacq, x, y + 0.01 * k, z); mesh(ball(0.065 * k), tu, x - 0.11 * k, y + 0.075 * k, z).scale.y = 0.8; mesh(cyl(0.028 * k, 0.034 * k, 0.018 * k, 12), tu, x - 0.11 * k, y + 0.135 * k, z); tube([[x - 0.06 * k, y + 0.07 * k, z], [x - 0.01 * k, y + 0.11 * k, z]], 0.012 * k, 0.007 * k, tu, S, 4, 6); for (let i = 0; i < 2; i++) mesh(lathe([[0, 0], [0.02, 0], [0.035, 0.045], [0.03, 0.045], [0, 0.012]], 14), su, x + (0.06 + i * 0.085) * k, y + 0.019 * k, z).scale.setScalar(k); }
  function mamCo(x, y, z) { // mâm cỗ mặn: canh, giò, chả, thịt, nem, xôi trắng
    mesh(cyl(0.5, 0.47, 0.035, 48), brass, x, y + 0.018, z).scale.z = 0.62; const Y = y + 0.036;
    const bat = (px, pz, m) => { mesh(lathe([[0, 0], [0.035, 0], [0.085, 0.075], [0.078, 0.075], [0, 0.04]], 24), su, x + px, Y, z + pz); mesh(cyl(0.072, 0.072, 0.008, 20), c(m, 0.3), x + px, Y + 0.062, z + pz); };
    const dn = (px, pz) => dia(x + px, Y, z + pz, 0.1);
    bat(0, -0.02, 0xc8a24a); bat(-0.3, -0.1, 0x8a7a3a);
    dn(0.19, -0.1); for (let i = 0; i < 6; i++) mesh(cyl(0.028, 0.028, 0.022, 14), c(0xe6c8b4), x + 0.19 + Math.cos(i * 1.05) * 0.045, Y + 0.05, z - 0.1 + Math.sin(i * 1.05) * 0.045);
    dn(-0.17, 0.1); for (let i = 0; i < 5; i++) bx(0.028, 0.02, 0.085, c(0xc07a3a), x - 0.23 + i * 0.03, Y + 0.05, z + 0.1);
    dn(0.14, 0.11); for (let i = 0; i < 6; i++) tube([[x + 0.09 + (i % 3) * 0.035, Y + 0.05 + (i > 2 ? 0.03 : 0), z + 0.075], [x + 0.11 + (i % 3) * 0.035, Y + 0.05 + (i > 2 ? 0.03 : 0), z + 0.145]], 0.017, 0.017, c(0xb06a1e, 0.6), S, 2, 8);
    dn(0.36, 0.04); mesh(ball(0.075), c(0xf4f0e4, 0.85), x + 0.36, Y + 0.035, z + 0.04).scale.y = 0.55;
    dn(-0.37, 0.07); for (let i = 0; i < 9; i++) mesh(ball(0.022), c(0x4a8a2a), x - 0.37 + (rnd() - 0.5) * 0.09, Y + 0.05, z + 0.07 + (rnd() - 0.5) * 0.09).scale.y = 0.6;
    for (let i = -2; i <= 2; i++) tube([[x + i * 0.035, Y + 0.012, z + 0.2], [x + i * 0.035 + 0.02, Y + 0.012, z + 0.3]], 0.005, 0.004, lacq, S, 2, 5);
  }
  /* đèn lồng đồng kiểu Nhật: chân, đài, lồng sáu mặt giấy ấm, mái cong sáu góc, búp */
  const giay = M({ color: 0xffd49a, emissive: 0xff9a34, emissiveIntensity: 1.5, roughness: 0.9 });
  const gc = document.createElement("canvas"); gc.width = gc.height = 128; { const g = gc.getContext("2d"), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64); gr.addColorStop(0, "rgba(255,190,90,.75)"); gr.addColorStop(0.35, "rgba(255,140,40,.25)"); gr.addColorStop(1, "rgba(255,120,20,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
  const quangT = new T.CanvasTexture(gc), quang = [];
  function den6(x, y, z, k) { // phần lồng đèn, đáy tại y
    const g = grp(x, y, z); g.scale.setScalar(k);
    const m = (geo, mat, py) => mesh(geo, mat, 0, py, 0, g);
    m(lathe([[0, 0], [0.085, 0], [0.125, 0.028], [0.11, 0.045], [0, 0.045]], 6), brass, 0);
    m(cyl(0.066, 0.066, 0.15, 6), giay, 0.12);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.2832; mesh(cyl(0.008, 0.008, 0.155, 6), bronze, Math.sin(a) * 0.078, 0.12, Math.cos(a) * 0.078, g); const b = a + 0.5236; mesh(rb(0.008, 0.15, 0.004), bronze, Math.sin(b) * 0.06, 0.12, Math.cos(b) * 0.06, g).rotation.y = b; }
    for (const py of [0.048, 0.1, 0.145, 0.195]) m(lathe([[0.072, 0], [0.084, 0], [0.084, 0.009], [0.072, 0.009]], 6), bronze, py);
    m(lathe([[0, 0.195], [0.165, 0.195], [0.172, 0.212], [0.115, 0.222], [0.07, 0.25], [0.035, 0.285], [0, 0.29]], 6), brass, 0);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.2832, s = Math.sin(a), c2 = Math.cos(a); tube([[s * 0.15, 0.208, c2 * 0.15], [s * 0.182, 0.214, c2 * 0.182], [s * 0.196, 0.242, c2 * 0.196]], 0.012, 0.004, brass, g, 6, 6); }
    m(lathe([[0, 0], [0.022, 0.004], [0.032, 0.028], [0.012, 0.052], [0, 0.068]], 16), gold, 0.287);
    const sp = new T.Sprite(new T.SpriteMaterial({ map: quangT, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: 0.6 })); sp.position.set(x, y + 0.13 * k, z + 0.05); sp.scale.setScalar(0.85 * k); quang.push({ sp, p: rnd() * 6 });
  }
  function denNhat(x, y, z, k = 1) { mesh(lathe([[0, 0], [0.11, 0], [0.085, 0.03], [0.03, 0.07], [0.026, 0.13], [0.05, 0.16], [0, 0.16]], 6), brass, x, y, z).scale.setScalar(k); den6(x, y + 0.155 * k, z, k); }
  function denDung(x, y, z, k = 1) { mesh(lathe([[0, 0], [0.19, 0], [0.17, 0.05], [0.08, 0.11], [0.045, 0.2], [0.035, 0.5], [0.055, 0.55], [0.035, 0.6], [0.04, 0.88], [0.085, 0.95], [0, 0.95]], 24), bronze, x, y, z).scale.setScalar(k); den6(x, y + 0.945 * k, z, k * 1.25); }
  const dong = () => { for (const q of quang) S.add(q.sp); };
  const tick = (now) => { for (const q of quang) q.sp.material.opacity = 0.52 + Math.sin(now * 3.1 + q.p) * 0.07 + Math.sin(now * 7.7 + q.p * 2) * 0.04; };

  // tượng đồng ngồi trên ngai; kieu: "quan" mũ cánh chuồn, "tuong" võ tướng cầm kiếm, "ong" ông Địa chống gậy
  function tuong(x, y, z, k = 1, kieu = "quan") {
    const g = grp(x, y, z); g.scale.setScalar(k); const B = bronze;
    const q = (r, m, px, py, pz, s) => { const o = mesh(ball(r), m, px, py, pz, g); if (s) o.scale.set(...s); return o; };
    const t = (pts, a, b, m = B) => tube(pts, a, b, m, g, 16, 10);
    bx(0.62, 0.08, 0.46, gold, 0, 0.04, 0, g); bx(0.52, 0.1, 0.38, B, 0, 0.13, 0, g); bx(0.56, 0.5, 0.06, B, 0, 0.43, -0.2, g);
    for (const s of [-1, 1]) { t([[s * 0.29, 0.14, -0.18], [s * 0.3, 0.38, -0.16], [s * 0.3, 0.38, 0.14], [s * 0.34, 0.4, 0.2]], 0.032, 0.032, gold); t([[s * 0.28, 0.66, -0.2], [s * 0.37, 0.73, -0.2]], 0.03, 0.022, gold); }
    // áo bào phủ gối, thân, đai
    mesh(lathe([[0, 0], [0.27, 0], [0.25, 0.07], [0.16, 0.13], [0, 0.14]], 32), B, 0, 0.17, 0.02, g).scale.set(1, 1.5, 0.8);
    mesh(lathe([[0, 0], [0.15, 0], [0.13, 0.12], [0.17, 0.28], [0.14, 0.34], [0.05, 0.38], [0, 0.38]], 32), B, 0, 0.28, -0.03, g).scale.z = 0.72;
    const dai = mesh(new T.TorusGeometry(0.15, 0.018, 8, 32), gold, 0, 0.39, -0.02, g); dai.rotation.x = Math.PI / 2; dai.scale.y = 0.76;
    for (const s of [-1, 1]) { t([[s * 0.13, 0.6, -0.03], [s * 0.24, 0.46, 0.02], [s * 0.17, 0.39, 0.13], [s * 0.05, 0.43, 0.17]], 0.065, 0.045); q(0.032, B, s * 0.04, 0.44, 0.18); q(0.055, B, s * 0.09, 0.19, 0.23, [1, 0.6, 1.5]); }
    q(0.092, B, 0, 0.73, 0, [0.95, 1.12, 0.95]); // đầu
    q(0.018, B, 0, 0.72, 0.092, [0.8, 1.4, 1]); for (const s of [-1, 1]) { t([[s * 0.012, 0.755, 0.09], [s * 0.042, 0.766, 0.082], [s * 0.066, 0.75, 0.062]], 0.007, 0.004); q(0.011, B, s * 0.034, 0.737, 0.082, [1.4, 0.6, 1]); q(0.022, B, s * 0.093, 0.72, 0, [0.6, 1.3, 1]); }
    for (let i = -2; i <= 2; i++) t([[i * 0.022, 0.675, 0.075], [i * 0.033, 0.58 - (2 - Math.abs(i)) * 0.02, 0.13], [i * 0.028, 0.5 - (2 - Math.abs(i)) * 0.03, 0.13]], 0.013, 0.003);
    if (kieu === "quan") { mesh(cyl(0.085, 0.095, 0.07, 24), B, 0, 0.82, -0.005, g); mesh(cyl(0.06, 0.08, 0.08, 24), B, 0, 0.88, -0.03, g); for (const s of [-1, 1]) bx(0.15, 0.04, 0.012, gold, s * 0.15, 0.84, -0.08, g).rotation.z = s * 0.15; bx(0.035, 0.22, 0.012, gold, 0, 0.53, 0.19, g).rotation.x = -0.25; }
    else if (kieu === "tuong") { mesh(lathe([[0.1, 0], [0.11, 0.03], [0.075, 0.09], [0.03, 0.13], [0, 0.14]], 24), B, 0, 0.79, 0, g); q(0.022, gold, 0, 0.95, 0); t([[0, 0.93, 0], [0, 1.0, -0.04], [0.02, 0.99, -0.11]], 0.018, 0.004, gold); for (const s of [-1, 1]) { q(0.075, B, s * 0.17, 0.6, -0.02, [1.1, 0.75, 1]); t([[s * 0.08, 0.8, 0], [s * 0.14, 0.85, -0.02]], 0.02, 0.008, gold); }
      t([[-0.19, 0.2, 0.17], [-0.05, 0.43, 0.2]], 0.015, 0.015, gold); t([[-0.05, 0.43, 0.2], [0.02, 0.55, 0.2]], 0.02, 0.012, B); q(0.04, gold, 0, 0.45, 0.16); }
    else { q(0.097, B, 0, 0.775, -0.008, [1, 0.62, 1]); q(0.025, gold, 0, 0.85, -0.008); t([[0.2, 0.17, 0.2], [0.14, 0.45, 0.19], [0.12, 0.62, 0.17]], 0.014, 0.012, gold); q(0.038, gold, 0.12, 0.65, 0.17); q(0.075, B, 0, 0.38, 0.07, [1.15, 1, 0.9]); }
  }
  function baiVi(x, y, z, chu, k = 1) {
    bx(0.34 * k, 0.08 * k, 0.16 * k, gold, x, y + 0.04 * k, z); bx(0.26 * k, 0.05 * k, 0.12 * k, lacq, x, y + 0.105 * k, z);
    bx(0.22 * k, 0.56 * k, 0.04 * k, gold, x, y + 0.41 * k, z);
    const m = relief(0.18, 0.5, (g, W, H) => { border(g, 0, 0, W, H, W * 0.13); [...chu].forEach((h, i) => han(g, h, W / 2, H * 0.17 + i * H * (chu.length > 4 ? 0.135 : 0.21), W * 0.52)); }, { depth: 0.02 }); m.scale.setScalar(k); m.position.set(x, y + 0.41 * k, z + 0.025 * k); S.add(m);
    for (const e of [-1, 1]) tube([[x + e * 0.11 * k, y + 0.68 * k, z], [x + e * 0.15 * k, y + 0.73 * k, z], [x + e * 0.1 * k, y + 0.76 * k, z]], 0.022 * k, 0.008 * k, gold, S, 8, 7);
    mesh(ball(0.04 * k), gold, x, y + 0.74 * k, z);
  }
  // bảng chữ Việt trên nền cờ đỏ sao vàng
  function bangBac(x, y, z) {
    const cv = document.createElement("canvas"); cv.width = 768; cv.height = 768; const g = cv.getContext("2d");
    g.fillStyle = "#b9120f"; g.fillRect(0, 0, 768, 768); g.strokeStyle = "#e8bd45"; g.lineWidth = 18; g.strokeRect(14, 14, 740, 740);
    g.fillStyle = "#ffd632"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 70 : 182; g.lineTo(384 + Math.cos(a) * r, 250 + Math.sin(a) * r); } g.fill();
    g.textAlign = "center"; g.font = "bold 58px serif"; g.fillText("CHỦ TỊCH", 384, 510); g.font = "bold 86px serif"; g.fillText("HỒ CHÍ MINH", 384, 610); g.font = "34px serif"; g.fillText("Không có gì quý hơn độc lập, tự do", 384, 694);
    const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    bx(1.22, 1.22, 0.05, gold, x, y, z - 0.03); mesh(new T.PlaneGeometry(1.14, 1.14), M({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.18, roughness: 0.6 }), x, y, z + 0.002);
  }

  // một ban thờ hai bên: vách, hoành, tượng hoặc bảng, bát hương và đủ lễ
  function banBen(x, y, z, o) {
    const cao = o.kieu === "tran" ? 3.22 : 2.75; bx(1.95, cao, 0.07, wood, x, y + cao / 2, z - 0.55); for (const s of [-1, 1]) bx(0.09, cao + 0.05, 0.12, lacq, x + s * 0.98, y + cao / 2 + 0.025, z - 0.53);
    altar(x, y, z, 1.75, 0.8, 0.98); const top = y + 1.03;
    if (o.bac) { bangBac(x, y + 1.95, z - 0.47); }
    else if (o.kieu === "tran") { bx(0.82, 0.28, 0.46, lacq, x, top + 0.14, z - 0.24); tuongTran({ parent: S, mesh, x, y: top + 0.28, z: z - 0.24, k: 0.84 }); hoanh(o.chu, x, y + 3.03, z - 0.47, 1.45, 0.3); }
    else { bx(0.7, 0.28, 0.3, lacq, x, top + 0.14, z - 0.22); tuong(x, top + 0.28, z - 0.22, 0.82, o.kieu); hoanh(o.chu, x, y + 2.42, z - 0.47, 1.45, 0.36); }
    batHuong(x, top, z + (o.kieu === "tran" ? 0.3 : 0.14), o.kieu === "tran" ? 0.34 : 0.55); for (const s of [-1, 1]) denDung(x + s * 1.14, y, z + 0.12, 0.92); for (const s of [-1, 1]) den(x + s * 0.74, top, z - 0.22, 0.6);
    loHoa(x - (o.bac ? 0.6 : 0.5), top, z - 0.2, o.bac ? 0.6 : 0.75, o.bac); mamQua(x + 0.5, top, z - 0.12, 0.75); ruou(x + (o.kieu === "tran" ? -0.31 : 0.04), top, z + 0.3, o.kieu === "tran" ? 0.58 : 0.72);
    oan(x - 0.54, top, z + 0.18, 0.85); trauCau(x + 0.56, top, z + 0.22, 0.85);
  }
  // bàn lễ thấp đặt trước ban chính
  // bàn lễ thấp đặt trước ban chính; lễ vật trên bàn do người xem dâng
  function banLe(x, y, z) { altar(x, y, z, 2.3, 0.7, 0.72); }

  // bàn dâng lễ: các món dựng sẵn nhưng ẩn, người xem bấm dâng món nào thì hiện món ấy
  function mamDang(x, y, z, k, man) {
    const tam = new T.Group(); tam.position.set(x, y, z); tam.scale.setScalar(k); const mon = {};
    const bay = {
      hoa: () => loHoa(-0.98, 0, -0.17, 0.62, true), qua: () => mamQua(-0.55, 0, -0.14, 0.72),
      banh: () => banhChung(0.56, 0, -0.17, 1.05), tra: () => tra(0.97, 0, -0.17, 0.72),
      ruou: () => ruou(-0.66, 0, 0.19, 0.66), co: () => (man === "co" ? mamCo(0, 0, 0.02) : xoiGa(0, 0, 0.04, 1.25)),
      trau: () => trauCau(0.62, 0, 0.18, 0.9), ma: () => tienVang(0.98, 0, 0.18, 0.95),
    };
    for (const key in bay) { const n = S.children.length; bay[key](); const g = new T.Group(); for (const o of S.children.slice(n)) g.add(o); S.add(tam); tam.add(g); g.visible = false; mon[key] = g; }
    return mon;
  }

  return { mamDang, denNhat, denDung, dong, tick, tra, mamQua, loHoa, banhChung, xoiGa, oan, trauCau, ruou, tienVang, tuong, baiVi, banBen, banLe };
}
