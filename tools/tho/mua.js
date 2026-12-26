// Mùa và giờ thật theo Việt Nam (UTC+7). Thử: ?mua=xuan|ha|thu|dong&gio=18
const q = new URLSearchParams(location.search);
const vn = () => new Date(Date.now() + 7 * 3600e3);
const thang = vn().getUTCMonth() + 1;
export const MUA = ["xuan", "ha", "thu", "dong"].includes(q.get("mua")) ? q.get("mua") : thang >= 2 && thang <= 4 ? "xuan" : thang >= 5 && thang <= 7 ? "ha" : thang >= 8 && thang <= 10 ? "thu" : "dong";
export const gioVN = () => { const g = parseFloat(q.get("gio")); if (g >= 0 && g < 24) return g; const d = vn(); return d.getUTCHours() + d.getUTCMinutes() / 60; };
export const LA = { // lá cây làng, lá tre
  xuan: { cay: [0x5f9a2e, 0x78b33a, 0x4c8526, 0x8cc24a], tre: [0x6fa332, 0x88b83c, 0x5a8f2a] },
  ha: { cay: [0x2f5220, 0x416a28, 0x376024, 0x2a481c], tre: [0x3f6f24, 0x54842c, 0x33601f] },
  thu: { cay: [0x8a8a2a, 0xb89a2c, 0x6a7a26, 0xc27a22], tre: [0x8a9a32, 0xa8a438, 0x6d842a] },
  dong: { cay: [0x44582a, 0x5c6430, 0x3a4c24, 0x6d5c2c], tre: [0x5f7a34, 0x7d8a3c, 0x4a682c] },
}[MUA];
