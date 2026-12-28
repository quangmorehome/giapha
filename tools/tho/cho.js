// Chó giữ nhà: một chó lớn và hai chó con lông vàng — nằm ngủ, đi tuần, đuổi nhau
import * as T from "three";
import { blocked, floorAt } from "./dibo.js";
import { tru } from "./tru.js";

export function danCho({ S }) {
  const M = (c, r = 0.85) => new T.MeshStandardMaterial({ color: c, roughness: r });
  const vang = M(0xc8823a), kem = M(0xf1d9ae), sam = M(0x8a5222), den = M(0x17100c, 0.35), hong = M(0xd9646a, 0.6);
  const them = (p, g, m, x, y, z, s) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); if (s) o.scale.set(...s); o.castShadow = false; p.add(o); return o; };
  const cau = new T.SphereGeometry(1, 20, 14), con = (r, h) => new T.CapsuleGeometry(r, h, 6, 14);
  function cho(con_) {
    const g = new T.Group(), than = new T.Group(); g.add(than); S.add(g);
    them(than, con(0.15, 0.34), vang, 0, 0, 0).rotation.x = Math.PI / 2;
    them(than, cau, vang, 0, 0.015, 0.16, [0.17, 0.18, 0.17]); them(than, cau, kem, 0, -0.06, 0.15, [0.12, 0.12, 0.16]); // ngực
    them(than, cau, vang, 0, 0.01, -0.18, [0.155, 0.16, 0.16]);
    const co = them(than, con(0.085, 0.12), vang, 0, 0.13, 0.27); co.rotation.x = 0.75;
    const dau = new T.Group(); dau.position.set(0, 0.24, 0.34); than.add(dau); if (con_) dau.scale.setScalar(1.3);
    them(dau, cau, vang, 0, 0, 0, [0.125, 0.115, 0.12]);
    them(dau, con(0.055, 0.07), kem, 0, -0.035, 0.13).rotation.x = Math.PI / 2;
    them(dau, cau, den, 0, -0.015, 0.215, [0.03, 0.024, 0.022]);
    const luoi = them(dau, cau, hong, 0, -0.095, 0.15, [0.022, 0.008, 0.04]);
    const mat = [-1, 1].map((s) => them(dau, cau, den, s * 0.052, 0.028, 0.105, [0.017, 0.02, 0.012]));
    for (const s of [-1, 1]) { them(dau, cau, kem, s * 0.05, 0.062, 0.095, [0.018, 0.01, 0.012]); const tai = new T.Group(); tai.position.set(s * 0.078, 0.085, -0.01); tai.rotation.z = -s * (con_ ? 0.95 : 0.3); dau.add(tai);
      them(tai, new T.ConeGeometry(0.048, 0.13, 10), sam, 0, 0.045, 0, [1, 1, 0.45]); them(tai, new T.ConeGeometry(0.028, 0.085, 8), hong, 0, 0.035, 0.014, [1, 1, 0.3]); }
    const duoi = new T.Group(); duoi.position.set(0, 0.07, -0.31); than.add(duoi);
    const cg = new T.CatmullRomCurve3([[0, 0, 0], [0, 0.11, -0.09], [0, 0.23, -0.06], [0, 0.25, 0.04]].map((a) => new T.Vector3(...a)));
    them(duoi, new T.TubeGeometry(cg, 14, 0.033, 10), vang, 0, 0, 0); them(duoi, cau, kem, 0, 0.25, 0.045, [0.034, 0.034, 0.034]);
    const chan = [[-1, 0.19], [1, 0.19], [-1, -0.2], [1, -0.2]].map(([s, z]) => { const c = new T.Group(); c.position.set(s * 0.1, -0.05, z); than.add(c); them(c, con(0.045, 0.2), vang, 0, -0.14, 0); them(c, cau, kem, 0, -0.28, 0.022, [0.052, 0.034, 0.068]); return c; });
    return { g, than, dau, duoi, chan, mat, luoi, con: con_, pha: Math.random() * 6 };
  }
  const lon = cho(false), be = [cho(true), cho(true)];
  be.forEach((b) => b.g.scale.setScalar(0.55)); lon.g.scale.setScalar(1.08);
  // dáng: nằm = hạ thân, duỗi chân trước, gập chân sau
  function dang(c, x, z, huong, di, ngu, t, dt) {
    c.g.position.set(x, floorAt(x, z), z); let d = huong - c.g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); c.g.rotation.y += d * Math.min(1, dt * 8);
    c.nam = (c.nam || 0) + ((ngu ? 1 : 0) - (c.nam || 0)) * Math.min(1, dt * 3); const n = c.nam;
    const nhip = t * (c.con ? 13 : 7.5) + c.pha, nhay = di && c.con ? Math.abs(Math.sin(nhip * 0.5)) * 0.09 : 0;
    c.than.position.y = 0.34 * (1 - n) + 0.15 * n + nhay + (ngu ? Math.sin(t * 2 + c.pha) * 0.006 : 0);
    c.chan.forEach((ch, i) => { const truoc = i < 2, buoc = di ? Math.sin(nhip + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.55 : 0; ch.rotation.x = buoc * (1 - n) + (truoc ? -1.5 : -1.35) * n; ch.rotation.z = truoc ? 0 : (i === 2 ? -0.25 : 0.25) * n; });
    c.dau.position.y = 0.24 - 0.2 * n; c.dau.rotation.x = 0.18 * n + (di || ngu ? 0 : Math.sin(t * 0.7 + c.pha) * 0.12); c.dau.rotation.y = !di && !ngu ? Math.sin(t * 0.5 + c.pha) * 0.5 : 0;
    c.mat.forEach((m) => (m.scale.y = 0.02 - 0.017 * n)); c.luoi.visible = n < 0.3 && (di || Math.sin(t + c.pha) > 0);
    c.duoi.rotation.z = ngu ? 0 : Math.sin(t * (di ? 12 : 6) + c.pha) * 0.4; c.duoi.rotation.x = -0.9 * n;
  }
  // đi lại tự do khắp sân: chọn chỗ đến bất kỳ mà đường thẳng tới đó không vướng gì
  const thoang = (x0, z0, x1, z1) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.25) || 1; for (let i = 1; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, z = z0 + ((z1 - z0) * i) / n; if (blocked(x, z) || floorAt(x, z) > 0.01) return false; } return true; };
  const timCho = (c, gan) => { for (let i = 0; i < 30; i++) { const x = gan ? gan.x + (Math.random() - 0.5) * 3 : (Math.random() - 0.5) * 23, z = gan ? gan.z + (Math.random() - 0.5) * 3 : 8 + Math.random() * 20.5; if (Math.hypot(x - c.x, z - c.z) > (gan ? 0.5 : 3) && thoang(c.x, c.z, x, z)) return [x, z]; } return null; };
  const dat = (c, x, z) => Object.assign(c, { x, z, h: 0, viec: "nghi", con_lai: Math.random() * 2, dich: null });
  dat(lon, -3.2, 23.2); dat(be[0], 3, 26.5); dat(be[1], 4, 27);
  function song(c, dt, dem, t) {
    if ((c.con_lai -= dt) <= 0 || (c.viec === "di" && !c.dich)) {
      const r = Math.random();
      if (dem) { // đêm: về nằm cạnh cổng
        const [gx, gz] = c === lon ? [-3.2, 23.2] : c === be[0] ? [-2.4, 23.5] : [-2.3, 22.6];
        if (Math.hypot(gx - c.x, gz - c.z) > 0.4 && thoang(c.x, c.z, gx, gz)) { c.viec = "di"; c.dich = [gx, gz]; c.con_lai = 20; } else { c.viec = "ngu"; c.con_lai = 10; }
      } else if (r < (c.con ? 0.72 : 0.6)) { const ban = c === be[1] && r < 0.45 ? be[0] : c === be[0] && r < 0.15 ? lon : null; c.dich = timCho(c, ban) || timCho(c); c.viec = c.dich ? "di" : "nghi"; c.chay = c.con ? Math.random() < 0.75 : Math.random() < 0.2; c.con_lai = 16; }
      else if (r < 0.87) { c.viec = "nghi"; c.con_lai = 1.5 + Math.random() * 4; }
      else { c.viec = "ngu"; c.con_lai = 6 + Math.random() * (c.con ? 6 : 14); }
    }
    let di = false;
    if (c.viec === "di" && c.dich) { const dx = c.dich[0] - c.x, dz = c.dich[1] - c.z, d = Math.hypot(dx, dz), v = (c.con ? (c.chay ? 2.3 : 0.8) : c.chay ? 2 : 0.85) * dt;
      if (d <= v + 0.02) { c.dich = null; c.viec = "nghi"; c.con_lai = c.con ? Math.random() * 1.5 : 1 + Math.random() * 4; } else { c.x += (dx / d) * v; c.z += (dz / d) * v; c.h = Math.atan2(dx, dz); di = true; } }
    dang(c, c.x, c.z, c.h, di, c.viec === "ngu", t, dt);
  }
  let t = 0, truoc = null;
  return (dt, dem, mua) => {
    t += dt; if (dem !== truoc) { truoc = dem; for (const c of [lon, ...be]) c.con_lai = dem ? 0 : Math.random() * 2; }
    [lon, ...be].forEach((c, i) => {
      const r = tru(c, mua, c, -3.6, [[-3.9, 3.1], [-4.6, 4.3], [-3.5, 4.6]][i], dt, 2.4);
      if (!r) return song(c, dt, dem, t);
      c.x = r.x; c.z = r.z; if (r.di) c.h = r.h; else c.h = 0; c.viec = "nghi"; c.dich = null; c.con_lai = 1; dang(c, c.x, c.z, c.h, r.di, false, t, dt);
    });
  };
}
