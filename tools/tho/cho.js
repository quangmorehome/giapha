// Chó giữ nhà: một chó lớn và hai chó con lông vàng — nằm ngủ, đi tuần, đuổi nhau
import * as T from "three";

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
    c.g.position.set(x, 0, z); let d = huong - c.g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); c.g.rotation.y += d * Math.min(1, dt * 8);
    c.nam = (c.nam || 0) + ((ngu ? 1 : 0) - (c.nam || 0)) * Math.min(1, dt * 3); const n = c.nam;
    const nhip = t * (c.con ? 13 : 7.5) + c.pha, nhay = di && c.con ? Math.abs(Math.sin(nhip * 0.5)) * 0.09 : 0;
    c.than.position.y = 0.34 * (1 - n) + 0.15 * n + nhay + (ngu ? Math.sin(t * 2 + c.pha) * 0.006 : 0);
    c.chan.forEach((ch, i) => { const truoc = i < 2, buoc = di ? Math.sin(nhip + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.55 : 0; ch.rotation.x = buoc * (1 - n) + (truoc ? -1.5 : -1.35) * n; ch.rotation.z = truoc ? 0 : (i === 2 ? -0.25 : 0.25) * n; });
    c.dau.position.y = 0.24 - 0.2 * n; c.dau.rotation.x = 0.18 * n + (di || ngu ? 0 : Math.sin(t * 0.7 + c.pha) * 0.12); c.dau.rotation.y = !di && !ngu ? Math.sin(t * 0.5 + c.pha) * 0.5 : 0;
    c.mat.forEach((m) => (m.scale.y = 0.02 - 0.017 * n)); c.luoi.visible = n < 0.3 && (di || Math.sin(t + c.pha) > 0);
    c.duoi.rotation.z = ngu ? 0 : Math.sin(t * (di ? 12 : 6) + c.pha) * 0.4; c.duoi.rotation.x = -0.9 * n;
  }
  let t = 0;
  return (dt, dem) => {
    t += dt;
    // chó lớn: nằm canh cạnh cổng, thỉnh thoảng đứng dậy đi tuần
    const k = t % 40; let z = 27.2, h = 2.7, di = false, ngu = dem || k < 18;
    if (!dem && k >= 20) { const u = k - 20; if (u < 6) { z = 27.2 - u * 0.85; h = Math.PI; di = true; } else if (u < 10) { z = 22.1; h = -1.2; } else if (u < 16) { z = 22.1 + (u - 10) * 0.85; h = 0; di = true; } else z = 27.2; }
    dang(lon, -3.7, z, h, di, ngu, t, dt);
    // chó con: đuổi nhau rồi lăn ra ngủ
    const m = t % 26, nghi = dem || m > 17;
    be.forEach((b, i) => { if (!nghi) b.g2 = (b.g2 === undefined ? i * 2.2 : b.g2) + dt * (1.7 + Math.sin(t * 0.8 + i * 2) * 0.5); const a = b.g2 === undefined ? i * 2.2 : b.g2, r = 0.95 + Math.sin(a * 2.3 + i) * 0.22;
      dang(b, 3.0 + Math.sin(a) * r, 26.9 + Math.cos(a) * r, a + Math.PI / 2 + (nghi ? i * 2.4 : 0), !nghi, nghi, t, dt); });
  };
}
