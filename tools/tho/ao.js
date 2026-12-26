// Hồ bán nguyệt: sen, súng và đàn cá koi (dựng lại theo đàn cá của trang cây gia phả)
import * as T from "three";
import { rnd } from "./chung.js";
import { NHE } from "./muc.js";

export function ao({ S, inst, V3, Z, Rr }) {
  const Y = 0.24; // mặt nước
  const day = new T.Mesh(new T.CircleGeometry(Rr, 48, Math.PI, Math.PI), new T.MeshStandardMaterial({ color: 0x10261f, roughness: 1 })); day.rotation.x = -Math.PI / 2; day.position.set(0, 0.03, Z); S.add(day);
  const nuoc = new T.Mesh(new T.CircleGeometry(Rr, 48, Math.PI, Math.PI), new T.MeshStandardMaterial({ color: 0x3f7266, roughness: 0.04, metalness: 0.55, transparent: true, opacity: 0.34, depthWrite: false })); nuoc.rotation.x = -Math.PI / 2; nuoc.position.set(0, Y, Z); nuoc.renderOrder = 2; S.add(nuoc);

  /* ---------- lá, hoa ---------- */
  const ve = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
  const laT = ve(256, 256, (g) => { const q = g.createRadialGradient(128, 128, 4, 128, 128, 128); q.addColorStop(0, "#a9c46a"); q.addColorStop(0.2, "#5d8a35"); q.addColorStop(0.85, "#35601f"); q.addColorStop(1, "#6e8a34"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); g.strokeStyle = "rgba(205,225,140,.5)"; for (let i = 0; i < 19; i++) { const a = i * 0.331; g.lineWidth = 2; g.beginPath(); g.moveTo(128, 128); g.quadraticCurveTo(128 + Math.cos(a + 0.08) * 70, 128 + Math.sin(a + 0.08) * 70, 128 + Math.cos(a) * 122, 128 + Math.sin(a) * 122); g.stroke(); } });
  const canhT = ve(64, 128, (g) => { const q = g.createLinearGradient(0, 128, 0, 0); q.addColorStop(0, "#fff7e8"); q.addColorStop(0.5, "#fbe3ea"); q.addColorStop(1, "#e4558a"); g.fillStyle = q; g.fillRect(0, 0, 64, 128); g.strokeStyle = "rgba(190,50,100,.28)"; for (let i = 8; i < 64; i += 8) { g.beginPath(); g.moveTo(32, 128); g.quadraticCurveTo(i, 70, 32 + (i - 32) * 0.3, 0); g.stroke(); } });
  // lá sen: đĩa trũng, mép lượn
  const laG = new T.RingGeometry(0.02, 0.5, 40, 6), LP = laG.attributes.position;
  for (let i = 0; i < LP.count; i++) { const x = LP.getX(i), y = LP.getY(i), r = Math.hypot(x, y) / 0.5, a = Math.atan2(y, x); LP.setXYZ(i, x, r * r * 0.13 + Math.sin(a * 7) * 0.025 * r * r * r, y); }
  laG.computeVertexNormals();
  const sungG = new T.CircleGeometry(0.34, 30, 0.22, Math.PI * 2 - 0.44).rotateX(-Math.PI / 2);
  // cánh hoa khum
  const canhG = (L, W, cong) => { const p = new T.PlaneGeometry(1, L, 6, 8).translate(0, L / 2, 0), P = p.attributes.position; for (let i = 0; i < P.count; i++) { const t = P.getY(i) / L, u = P.getX(i) * 2, w = W * Math.pow(Math.sin(Math.PI * Math.min(0.96, 0.12 + t * 0.86)), 0.8) * (1 - Math.pow(t, 6)); P.setXYZ(i, u * w * 0.5, P.getY(i), (u * u * w * 0.38) - cong * t * t * L); } p.computeVertexNormals(); return p; };
  const M = (o) => new T.MeshStandardMaterial(Object.assign({ side: T.DoubleSide, roughness: 0.55 }, o));
  const la = [], cuong = [], sung = [], canh = [], hoaSung = [], guong = [], nhuy = [], nu = [];
  const Q = new T.Quaternion(), E = new T.Euler();
  const cum = [[-5.6, 1.8], [-4.2, 4.3], [-2.9, 5.9], [5.5, 2.0], [4.4, 4.1], [2.8, 6.0]];
  const trongAo = (x, z) => Math.hypot(x, z - Z) < Rr - 0.6 && z > Z + 0.5;
  for (const [cx, cz] of cum) {
    for (let i = 0; i < 11; i++) { const x = cx + (rnd() - 0.5) * 2.1, z = Z + cz + (rnd() - 0.5) * 1.7; if (!trongAo(x, z)) continue; const h = 0.3 + rnd() * 0.65, s = 0.6 + rnd() * 0.55; cuong.push({ p: V3(x, Y + h / 2 - 0.05, z), s: [1, h + 0.1, 1] }); la.push({ p: V3(x, Y + h, z), r: [(rnd() - 0.5) * 0.3, rnd() * 6, (rnd() - 0.5) * 0.3], s: [s, s, s] }); }
    for (let k = 0; k < 3; k++) {
      const x = cx + (rnd() - 0.5) * 1.7, z = Z + cz + (rnd() - 0.5) * 1.4; if (!trongAo(x, z)) continue; const h = 0.75 + rnd() * 0.45, c = V3(x, Y + h, z); cuong.push({ p: V3(x, Y + h / 2, z), s: [1, h, 1] });
      if (k === 2) { for (let i = 0; i < 6; i++) { E.set(0.16, i * 1.047, 0, "YXZ"); nu.push({ p: c, q: Q.setFromEuler(E).clone(), s: [0.8, 0.85, 0.8] }); } continue; }
      for (const [n, nghieng, s] of [[9, 1.15, 1.05], [8, 0.72, 0.98], [7, 0.34, 0.8]]) for (let i = 0; i < n; i++) { E.set(nghieng + (rnd() - 0.5) * 0.12, (i / n) * 6.283 + nghieng, 0, "YXZ"); canh.push({ p: c, q: Q.setFromEuler(E).clone(), s: [s, s, s] }); }
      guong.push({ p: V3(x, Y + h + 0.05, z) }); for (let i = 0; i < 14; i++) { const a = i * 0.449; nhuy.push({ p: V3(x + Math.cos(a) * 0.075, Y + h + 0.08, z + Math.sin(a) * 0.075), r: [Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4] }); }
    }
  }
  // súng nổi sát nước, chừa khoảng giữa cho cá
  for (let i = 0; i < 56; i++) { const a = 0.12 + rnd() * 2.9, r = 2 + rnd() * (Rr - 2.8), x = Math.cos(a) * r, z = Z + Math.sin(a) * r; if (!trongAo(x, z) || (Math.abs(x) < 2.2 && rnd() < 0.75)) continue; const s = 0.5 + rnd() * 0.6;
    sung.push({ p: V3(x, Y + 0.006 + rnd() * 0.006, z), r: [0, rnd() * 6, 0], s: [s, 1, s], c: [0x4d7a2c, 0x668f37, 0x3c6828, 0x7a7a30][(rnd() * 4) | 0] });
    if (i % 4 === 0) { const col = [0xffffff, 0xb58ae0, 0xf5d33c, 0xf078a8][(i / 4) % 4 | 0]; for (const [n, t, k] of [[11, 1.2, 1], [9, 0.75, 0.85], [6, 0.35, 0.65]]) for (let j = 0; j < n; j++) { E.set(t, (j / n) * 6.283 + t, 0, "YXZ"); hoaSung.push({ p: V3(x, Y + 0.05, z), q: Q.setFromEuler(E).clone(), s: [k, k, k], c: col }); } nhuy.push({ p: V3(x, Y + 0.1, z), s: [2.2, 1.6, 2.2] }); } }
  inst(laG, M({ map: laT }), la, false); inst(new T.CylinderGeometry(0.016, 0.022, 1, 6), M({ color: 0x5f7d35 }), cuong, false);
  inst(canhG(0.3, 0.17, 0.2), M({ map: canhT, emissive: 0x2a1218 }), canh, false); inst(canhG(0.27, 0.15, 0.3), M({ map: canhT, emissive: 0x2a1218 }), nu, false);
  inst(new T.CylinderGeometry(0.07, 0.035, 0.09, 14), M({ color: 0xc9bd3e }), guong, false); inst(new T.SphereGeometry(0.014, 6, 5), M({ color: 0xffc426, emissive: 0x6a4600 }), nhuy, false);
  inst(sungG, M({ roughness: 0.4 }), sung, false); inst(canhG(0.19, 0.075, 0.12), M({ emissive: 0x222222 }), hoaSung, false);

  /* ---------- cá koi ---------- */
  const prof = (pts) => (s) => { let i = 1; while (i < pts.length - 1 && s > pts[i][0]) i++; const [a, b] = [pts[i - 1], pts[i]]; return a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, (s - a[0]) / (b[0] - a[0]))); };
  const wP = prof([[0, 0.2], [0.03, 0.3], [0.08, 0.52], [0.14, 0.76], [0.2, 0.92], [0.28, 1], [0.36, 0.99], [0.5, 0.9], [0.65, 0.72], [0.8, 0.46], [0.92, 0.25], [1, 0.17]]);
  const hP = prof([[0, 0.2], [0.03, 0.3], [0.08, 0.52], [0.15, 0.78], [0.22, 0.93], [0.3, 1], [0.4, 0.98], [0.55, 0.86], [0.72, 0.62], [0.88, 0.43], [1, 0.37]]);
  const cap = (s) => { const k = 1 - Math.min(s / 0.03, 1); return Math.sqrt(1 - k * k); };
  const bw = (s) => 0.228 * wP(s) * cap(s), bh = (s) => 0.2 * hP(s) * cap(s);
  const luoi = (NU, NV, fn) => { const pos = [], uv = [], idx = []; for (let u = 0; u <= NU; u++) for (let v = 0; v <= NV; v++) { const r = fn(u / NU, v / NV); pos.push(r[0], r[1], r[2]); uv.push(r[3] || 0, r[4] || 0); } for (let u = 0; u < NU; u++) for (let v = 0; v < NV; v++) { const a = u * (NV + 1) + v, b = a + NV + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); } const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
  const SK = { kohaku: ["#f1ece1", 0xf7f0e6], tancho: ["#f3efe7", 0xf7f2ec], sanke: ["#f0eae0", 0xf5ede3], showa: ["#161514", 0x99948c], ogon: ["#d2a045", 0xe6bd6f], platinum: ["#d9dcdc", 0xebeef0], benigoi: ["#c9481b", 0xe68c5c] };
  const da = (kind) => ve(512, 256, (g) => {
    const R = (a, b) => a + rnd() * (b - a), red = "#c2331a", den = "#151312";
    const patch = (color, cx, cy, sx, sy, n = 9) => { g.fillStyle = color; for (let q = 0; q < n; q++) { g.beginPath(); g.ellipse(cx + R(-sx, sx) * 0.6, cy + R(-sy, sy) * 0.6, R(sx * 0.35, sx * 0.7), R(sy * 0.35, sy * 0.7), R(0, 3.14), 0, 7); g.fill(); } };
    g.fillStyle = SK[kind][0]; g.fillRect(0, 0, 512, 256);
    if (kind === "kohaku") for (const x of [70, 190, 310, 420]) patch(red, x + R(-25, 25), 128 + R(-18, 18), R(52, 76), R(56, 84), 12);
    if (kind === "tancho") { g.fillStyle = red; g.beginPath(); g.ellipse(58, 128, 24, 30, 0, 0, 7); g.fill(); }
    if (kind === "sanke") { for (const x of [80, 230, 380]) patch(red, x + R(-30, 30), 128 + R(-15, 15), R(36, 55), R(40, 62)); for (let t = 0; t < 7; t++) patch(den, R(130, 480), 128 + R(-58, 58), R(8, 16), R(8, 18), 4); }
    if (kind === "showa") { for (const x of [60, 200, 330, 450]) patch("#efe9de", x + R(-25, 25), 128 + R(-45, 45), R(26, 44), R(26, 48), 6); for (const x of [110, 260, 400]) patch(red, x + R(-25, 25), 128 + R(-30, 30), R(28, 46), R(30, 50), 7); }
    g.strokeStyle = "rgba(0,0,0,.14)"; g.lineWidth = 1.1; for (let row = 0, y = 4; y < 256; y += 8, row++) for (let x = 104 + (row % 2) * 5.5; x < 518; x += 11) { g.beginPath(); g.arc(x - 3, y, 6.2, -1.25, 1.25); g.stroke(); }
    g.fillStyle = "#0a0808"; for (const y of [95, 161]) { g.beginPath(); g.arc(52, y, 6, 0, 7); g.fill(); }
  });
  const dan = [], meshes = [];
  const kinds = ["kohaku", "tancho", "ogon", "showa", "sanke", "kohaku", "benigoi", "platinum", "sanke", "ogon", "showa", "kohaku"].slice(0, NHE ? 9 : 12);
  const tex = {};
  kinds.forEach((kd, q) => {
    tex[kd] = tex[kd] || da(kd);
    const g = new T.Group(), size = 0.34 + rnd() * 0.2;
    const than = luoi(NHE ? 22 : 34, 14, (s0, v) => { const s = Math.pow(s0, 1.3), th = (v - 0.5) * 6.2832; let y = Math.cos(th) * bh(s); if (y < 0) y *= 0.82; return [1 - 2 * s, y, Math.sin(th) * bw(s), s, v]; });
    const vayM = new T.MeshStandardMaterial({ color: SK[kd][1], roughness: 0.4, side: T.DoubleSide, transparent: true, opacity: 0.7 });
    const duoi = luoi(8, 6, (u, vv) => { const v = vv * 2 - 1, x = -0.98 - 0.66 * u * (0.7 + 0.3 * Math.pow(Math.abs(v), 1.4)); return [x, v * (0.07 + 0.3 * Math.pow(u, 0.75)) * 0.25, v * (0.04 + 0.34 * u)]; });
    const vayBen = [-1, 1].map((s) => luoi(8, 3, (u, rr) => { const th = -0.3 + u * 1.2, R = 0.5 * (0.6 + 0.4 * Math.cos((u * Math.PI) / 2)); return [0.42 - Math.sin(th) * R * rr, -0.05 - 0.05 * rr, s * (0.18 + Math.cos(th) * R * rr)]; }));
    const lung = luoi(10, 1, (f, j) => { const x = 0.3 - 0.74 * f; return [x, bh((1 - x) / 2) + 0.13 * Math.sin(Math.PI * Math.pow(f, 0.55)) * j, 0]; });
    const parts = [[than, new T.MeshStandardMaterial({ map: tex[kd], roughness: 0.32, metalness: kd === "ogon" || kd === "platinum" ? 0.35 : 0, emissive: 0xffffff, emissiveMap: tex[kd], emissiveIntensity: 0.22 })], [duoi, vayM], [vayBen[0], vayM], [vayBen[1], vayM], [lung, vayM]];
    for (const [geo, m] of parts) { const o = new T.Mesh(geo, m); o.userData.goc = geo.attributes.position.array.slice(); o.frustumCulled = false; g.add(o); meshes.push(o); }
    g.scale.setScalar(size); S.add(g);
    dan.push({ g, x: -3 + rnd() * 6, z: Z + 1.2 + rnd() * 3.6, a: rnd() * 6.28, v: 0.25 + rnd() * 0.35, f: 0.5 + rnd(), p: rnd() * 6, y: 0.11 + rnd() * 0.05 });
  });
  const gon = Array.from({ length: 10 }, () => { const o = new T.Mesh(new T.RingGeometry(0.93, 1, 40).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xdff4ec, transparent: true, opacity: 0, depthWrite: false })); o.renderOrder = 3; S.add(o); meshes.push(o); return { o, t: 9 }; });
  meshes.push(day, nuoc);
  let cho = 1, ke = 0;
  // cho cá ăn: rắc cám từ tay người xuống mặt nước, đàn cá bơi tới đớp
  const moiM = new T.MeshStandardMaterial({ color: 0xb9772e, emissive: 0x3a2206 }), moiG = new T.SphereGeometry(0.022, 6, 5), cam = []; let dich = null;
  function choAn(tu, x, z) {
    dich = { x, z, t: 14 };
    for (let i = 0; i < 4; i++) { const o = new T.Mesh(moiG, moiM), a = rnd() * 6.28, r = Math.sqrt(rnd()) * 0.22; o.scale.setScalar(0.55); o.position.copy(tu); S.add(o);
      cam.push({ o, tu: tu.clone(), den: V3(x + Math.cos(a) * r, Y + 0.012, z + Math.sin(a) * r), t: -i * 0.07, song: 5 + rnd() * 8 }); }
  }
  function tick(dt, now) {
    for (const k of dan) {
      let xoay = Math.sin(now * 0.23 * k.f + k.p) * 0.6 + Math.sin(now * 0.6 * k.f + k.p * 2) * 0.3;
      const hx = k.x + Math.cos(k.a) * 0.9, hz = k.z - Math.sin(k.a) * 0.9;
      if (Math.hypot(hx, hz - Z) > Rr - 0.7 || hz < Z + 0.7) { const t = Math.atan2(-(Z + 3 - k.z), -k.x), d = Math.atan2(Math.sin(t - k.a), Math.cos(t - k.a)); xoay = d * 2; }
      let v = k.v;
      if (dich) { const dx = dich.x - k.x, dz = dich.z - k.z, xa = Math.hypot(dx, dz), t = Math.atan2(-dz, dx), d = Math.atan2(Math.sin(t - k.a), Math.cos(t - k.a));
        if (xa > 0.35) { xoay = d * 2.6; v = k.v + Math.min(0.7, xa * 0.3); } else { xoay = 1.6 * (k.p % 2 > 1 ? 1 : -1); v = k.v * 0.5; } }
      k.a += xoay * dt; k.x += Math.cos(k.a) * v * dt; k.z -= Math.sin(k.a) * v * dt; k.p += dt * (2.5 + v * 6);
      k.g.position.set(k.x, k.y, k.z); k.g.rotation.y = k.a;
      for (const o of k.g.children) { const P = o.geometry.attributes.position, G = o.userData.goc; for (let i = 0; i < P.count; i++) { const x = G[i * 3], s = Math.max(0, (1 - x) / 2); P.array[i * 3 + 2] = G[i * 3 + 2] + Math.sin(k.p - s * 3.4) * (0.02 + 0.15 * s * s); } P.needsUpdate = true; }
    }
    if (dich && (dich.t -= dt) <= 0) dich = null;
    for (let i = cam.length - 1; i >= 0; i--) { const c = cam[i]; c.t += dt; if (c.t < 0) { c.o.visible = false; continue; } c.o.visible = true;
      const u = Math.min(1, c.t / 0.85); c.o.position.lerpVectors(c.tu, c.den, u); c.o.position.y += Math.sin(u * Math.PI) * 0.16;
      if (c.t > c.song || (c.t > 2.5 && dan.some((k) => Math.hypot(k.x + Math.cos(k.a) * 0.3 - c.den.x, k.z - Math.sin(k.a) * 0.3 - c.den.z) < 0.12))) { S.remove(c.o); cam.splice(i, 1); } }
    cho -= dt; if (cho < 0) { cho = dich ? 0.12 : 0.7 + rnd() * 1.6; const k = dan[(rnd() * dan.length) | 0], r = gon[ke++ % gon.length]; r.t = 0; r.o.position.set(k.x + Math.cos(k.a) * 0.4, Y + 0.012, k.z - Math.sin(k.a) * 0.4); }
    for (const r of gon) { r.t += dt; const q = r.t / 2.2; r.o.scale.setScalar(0.08 + q * 0.75); r.o.material.opacity = q < 1 ? 0.5 * (1 - q) : 0; }
  }
  tick(0, 0);
  return { tick, meshes, choAn };
}
