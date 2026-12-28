// Trời mưa thì chạy vào tiền đường trú, tạnh thì quay ra theo đúng lối cũ
export function tru(o, mua, o0, lan, cho, dt, v) {
  if (mua && !o.tru) o.tru = { k: 0, nha: [o0.x, o0.z] };
  const s = o.tru; if (!s) return null;
  const duong = [[lan, Math.max(13, Math.min(22, s.nha[1]))], [lan, 12.5], [lan, 6.5], cho];
  const dich = mua ? duong[s.k] : s.k > 0 ? duong[s.k - 1] : s.nha;
  if (!dich) return { x: o0.x, z: o0.z, h: 0, di: false }; // đã tới chỗ trú
  const dx = dich[0] - o0.x, dz = dich[1] - o0.z, d = Math.hypot(dx, dz), b = Math.min(d, v * dt);
  if (d - b < 0.05) { if (mua) s.k++; else if (s.k > 0) s.k--; else o.tru = null; }
  return { x: o0.x + (d ? (dx / d) * b : 0), z: o0.z + (d ? (dz / d) * b : 0), h: d > 0.01 ? Math.atan2(dx, dz) : 0, di: d > 0.01 };
}
