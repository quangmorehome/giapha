// Bộ khung gỗ nhìn từ trong nhà: cột lim kê đá tảng, vì chồng rường, hoành, rui, ván bưng chạm
import * as T from "three";
import { NHE } from "./muc.js";

export function makeKhung({ S, mesh, bx, lathe, tube, inst, wood, stone, gold, lacq, relief, vine, lotus, gv }) {
  const lim = wood.clone(); lim.color.setHex(0xc99a80); lim.emissive.setHex(0x1c0b04); lim.clearcoat = 0.15; lim.roughness = 0.6;
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const im = (o) => ((o.castShadow = false), o);
  const chanTang = lathe([[0, 0], [0.27, 0], [0.31, 0.05], [0.3, 0.11], [0.23, 0.17], [0.215, 0.21], [0, 0.21]], 32);
  function column(x, y, z, h) {
    bx(0.66, 0.07, 0.66, stone, x, y + 0.01, z); mesh(chanTang, stone, x, y + 0.03, z);
    // thượng thu hạ thách
    mesh(lathe([[0, 0], [0.18, 0], [0.215, h * 0.14], [0.232, h * 0.34], [0.222, h * 0.55], [0.19, h * 0.82], [0.165, h - 0.04], [0, h - 0.04]], 32), lim, x, y + 0.23, z);
    // đấu vuông đầu cột
    bx(0.36, 0.09, 0.36, lim, x, y + h + 0.21, z); bx(0.48, 0.11, 0.48, lim, x, y + h + 0.3, z);
    for (const s of [-1, 1]) im(tube([[x, y + h - 0.12, z + s * 0.14], [x, y + h - 0.02, z + s * 0.42], [x, y + h + 0.16, z + s * 0.6], [x, y + h + 0.06, z + s * 0.72], [x, y + h - 0.02, z + s * 0.62]], 0.085, 0.028, lim, S, 20, 8)); // đầu dư
  }
  let van;
  function panel() {
    if (!van) van = relief(1.5, 0.42, (g, W, H) => { g.strokeStyle = gv(220); g.lineWidth = 9; g.strokeRect(5, 5, W - 10, H - 10); lotus(g, W / 2, H / 2, H * 0.34); for (const k of [-1, 1]) vine(g, W / 2 + k * H * 0.5, H / 2, W / 2 + k * W * 0.45, H / 2, H * 0.22, 4); }, { depth: 0.04 });
    return van.clone();
  }
  function khung({ z, fl, hw, hd, H, roofH, bays }) {
    const y0 = fl + H + 0.45, D = hd + 1.35, rh = hw - 0.3, eh = hw + 1.35, bw = (hw * 2) / bays;
    const yR = (a) => y0 + roofH * Math.pow(Math.max(0, 1 - a / D), 1.45);                    // cao độ mái tại khoảng cách a tới nóc
    const aAt = (y) => D * (1 - Math.pow(Math.max(0, Math.min(1, (y - y0) / roofH)), 1 / 1.45));
    const half = (a) => rh + (eh - rh) * (a / D);
    // hoành và thượng lương
    for (const v of [0, 0.15, 0.3, 0.45, 0.6, 0.76, 0.92]) for (const s of v ? [-1, 1] : [1]) { const a = v * D, L = half(a) * 2 - 0.5, r = v ? 0.07 : 0.12;
      const m = im(mesh(new T.CylinderGeometry(r, r, L, NHE ? 8 : 16), lim, 0, yR(a) - (v ? 0.21 : 0.3), z + s * a)); m.rotation.z = Math.PI / 2; }
    bx(hw * 1.2, 0.05, 0.05, lacq, 0, yR(0) - 0.47, z + 0.1); bx(hw * 1.2, 0.02, 0.07, gold, 0, yR(0) - 0.5, z + 0.1);
    // rui
    const rui = [], N = 10, step = NHE ? 0.56 : 0.36, q = new T.Quaternion(), X = V(1, 0, 0);
    for (const s of [-1, 1]) for (let x = -eh + 0.3; x <= eh - 0.3; x += step) for (let j = 0; j < N; j++) {
      const a0 = (j / N) * (D - 0.15), a1 = ((j + 1) / N) * (D - 0.15); if (Math.abs(x) > half(a0) - 0.12) continue;
      const p0 = V(x, yR(a0) - 0.11, z + s * a0), p1 = V(x, yR(a1) - 0.11, z + s * a1), d = p1.clone().sub(p0), L = d.length(); d.normalize();
      q.setFromAxisAngle(X, Math.atan2(-d.y, d.z)); rui.push({ p: p0.add(p1).multiplyScalar(0.5), q: q.clone(), s: [1, 1, L + 0.02] });
    }
    inst(new T.BoxGeometry(0.085, 0.05, 1), lim, rui, false);
    // vì kèo trên từng hàng cột
    for (let i = 0; i <= bays; i++) {
      const x = Math.max(-hw + 0.12, Math.min(hw - 0.12, -hw + i * bw));
      const tiers = [], top = yR(0) - 0.55;
      for (let y = fl + H + 0.55; y < top - 0.2 && tiers.length < 4; y += 0.43) { const a = Math.min(hd - 0.05, aAt(y + 0.42) - 0.05); if (a < 0.35) break; tiers.push([y, a]); }
      tiers.forEach(([y, a], k) => {
        im(tube([[x, y - 0.03, z - a - 0.12], [x, y + 0.04, z - a * 0.5], [x, y + 0.07, z], [x, y + 0.04, z + a * 0.5], [x, y - 0.03, z + a + 0.12]], k ? 0.08 : 0.11, k ? 0.08 : 0.11, lim, S, 24, NHE ? 10 : 14));
        const next = tiers[k + 1], za = next ? next[1] - 0.12 : 0;
        for (const s of next ? [-1, 1] : [0]) { const h = (next ? next[0] : top) - y; bx(0.16, h - 0.1, 0.18, lim, x, y + h / 2 + 0.03, z + s * za); bx(0.23, 0.07, 0.27, lim, x, y + h - 0.13, z + s * za); }
      });
      if (tiers.length > 1) { const [y, a] = tiers[0]; const w = Math.min(1.5, (tiers[1][1] - 0.4) * 2); if (w > 0.6) for (const s of [-1, 1]) { const m = panel(); m.position.set(x + s * 0.06, y + 0.25, z); m.rotation.y = (s * Math.PI) / 2; m.scale.x = w / 1.5; m.castShadow = false; S.add(m); } }
      // kẻ chạy theo mái và kẻ hiên
      for (const s of [-1, 1]) {
        const pts = []; for (let j = 0; j <= 6; j++) { const a = 0.12 + (j / 6) * (D - 0.4); pts.push([x, yR(a) - 0.4 + Math.sin((j / 6) * Math.PI) * 0.04, z + s * a]); }
        im(tube(pts, 0.085, 0.06, lim, S, 28, NHE ? 8 : 12));
      }
    }
    // xà dọc hai lớp
    for (const s of [-1, 1]) { const a = hd - 1.1; bx(hw * 2, 0.2, 0.14, lim, 0, fl + H + 0.05, z + s * a); bx(hw * 2, 0.025, 0.15, gold, 0, fl + H - 0.06, z + s * a); }
  }
  return { column, khung, lim };
}
