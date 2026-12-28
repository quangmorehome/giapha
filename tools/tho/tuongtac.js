// Đợt 3: chạm xem ý nghĩa, đánh nhạc khí, thắp hương, ngày / đêm / ngày giỗ
import * as T from "three";
import { NHE } from "./muc.js";
import { gioVN } from "./mua.js";

// [mã, tên, giải nghĩa, tâm x,y,z, rộng,cao,sâu, hành động]
const ITEMS = [
  ["trong", "Trống đại", "Trống đánh mở đầu và giữ nhịp cho buổi tế, báo cho con cháu tề tựu.", -6.7, 2.0, -1.45, 1.5, 2.0, 1.5, "trong"],
  ["chuong", "Chuông đồng", "Tiếng chuông trầm ngân, nhắc mọi người lắng lòng trước khi hành lễ.", -4.95, 1.75, -1.8, 1.3, 1.9, 0.8, "chuong"],
  ["chieng", "Chiêng đồng", "Chiêng đi cùng trống trong nghi thức tế, điểm nhịp mỗi tuần lễ.", 6.7, 1.75, -1.45, 1.4, 2.0, 0.9, "chieng"],
  ["khanh", "Khánh đồng", "Khánh đồng âm với chữ “khánh” nghĩa là mừng, gửi mong ước phúc lành.", 4.95, 1.8, -1.8, 1.4, 1.8, 0.7, "khanh"],
  ["huongan", "Hương án tiền đường", "Bàn dâng hương, nơi con cháu đứng lễ trước khi vào trong.", 0, 1.5, -0.6, 2.2, 1.6, 0.9, "huong1"],
  ["phan", "Phản gỗ", "Nơi các cụ và con cháu ngồi nghỉ, uống nước, bàn việc họ.", 7.2, 1.2, 3, 2.3, 0.9, 1.7],
  ["phan2", "Phản gỗ", "Nơi các cụ và con cháu ngồi nghỉ, uống nước, bàn việc họ.", -7.2, 1.2, 3, 2.3, 0.9, 1.7],
  ["chong", "Chõng tre", "Chiếc chõng quen thuộc của làng quê Bắc Bộ, để ngồi hóng mát.", -7.4, 0.5, 12, 2.2, 0.9, 1.3],
  ["chong2", "Chõng tre", "Chiếc chõng quen thuộc của làng quê Bắc Bộ, để ngồi hóng mát.", 7.2, 0.5, 12.4, 2.2, 0.9, 1.3],
  ["lautra", "Lầu trà", "Nơi nghỉ chân, uống trà hàn huyên ngày họp họ, dưới bóng đại thụ tùng la hán.", -7.9, 1.0, 17.6, 2.6, 1.6, 2.6],
  ["hac", "Hạc đứng trên lưng rùa", "Rùa bền vững, hạc thanh cao: mong dòng họ trường tồn.", 1.6, 1.7, -0.5, 0.9, 2.1, 0.8],
  ["hac2", "Hạc đứng trên lưng rùa", "Rùa bền vững, hạc thanh cao: mong dòng họ trường tồn.", -1.6, 1.7, -0.5, 0.9, 2.1, 0.8],
  ["batbuu", "Bát bửu, chấp kích", "Bộ khí giới và bảo vật bày hai bên để tăng vẻ uy nghiêm, dùng khi rước.", 8.72, 2.0, 1.7, 0.8, 2.8, 3.6],
  ["batbuu2", "Bát bửu, chấp kích", "Bộ khí giới và bảo vật bày hai bên để tăng vẻ uy nghiêm, dùng khi rước.", -8.72, 2.0, 1.7, 0.8, 2.8, 3.6],
  ["tan", "Tàn, lọng", "Vật che trang trọng, tỏ lòng tôn kính với tiên tổ.", 2.4, 2.3, -2.15, 1.0, 2.6, 0.6],
  ["tan2", "Tàn, lọng", "Vật che trang trọng, tỏ lòng tôn kính với tiên tổ.", -2.4, 2.3, -2.15, 1.0, 2.6, 0.6],
  ["congdong", "Ban công đồng", "Thờ chung các vị tiên tổ. Hoành phi 敬如在 (Kính như tại): kính cẩn như người đang còn đó.", 0, 2.7, -9.3, 3.2, 3.0, 1.2],
  ["baivi", "Hậu đường: long ngai, bài vị", "Nơi tôn nghiêm nhất, đặt bài vị tiên tổ. Hoành phi 德流光 (Đức lưu quang): đức của tổ tiên toả sáng mãi.", 0, 3.3, -19.8, 2.4, 2.6, 0.8],
  ["giapha", "Hòm gia phả", "Cất giữ gia phả, sắc phong và giấy tờ quý của dòng họ.", 3.05, 2.7, -19.5, 0.9, 1.3, 0.7],
  ["giapha2", "Hòm gia phả", "Cất giữ gia phả, sắc phong và giấy tờ quý của dòng họ.", -3.05, 2.7, -19.5, 0.9, 1.3, 0.7],
  ["luhuong", "Lư hương ngoài sân", "Nén hương đầu tiên kính trời đất và tiên tổ trước khi vào nhà thờ.", 0, 1.4, 11.2, 2.4, 2.2, 2.0, "huong0"],
  ["binhphong", "Bình phong", "Chắn trước sân theo quan niệm phong thuỷ, giữ sự kín đáo, tụ khí lành.", 0, 1.6, 16.6, 4.0, 2.8, 0.8],
  ["bia", "Bia công đức", "Ghi công những người đóng góp dựng và tu sửa nhà thờ.", -9.2, 1.5, 13.5, 1.6, 2.6, 1.6],
  ["lau", "Lầu hoá vàng", "Nơi hoá vàng mã sau khi lễ xong.", 9.6, 1.5, 9.5, 1.7, 2.8, 1.7],
  ["thanlinh", "Ban Thần linh", "Thờ thần linh cai quản đất đai nơi dựng nhà thờ. Hoành phi 威靈顯赫 (Uy linh hiển hách).", -7.2, 1.9, 0.3, 1.9, 2.4, 0.9],
  ["thodia", "Ban Thổ địa", "Thờ Thổ công, Thổ địa trông coi, giữ yên đất hương hoả. Hoành phi 福德正神 (Phúc đức chính thần).", 7.2, 1.9, 0.3, 1.9, 2.4, 0.9],
  ["anhhung", "Ban Anh hùng dân tộc", "Tưởng nhớ Đức Thánh Trần Hưng Đạo và các bậc anh hùng có công giữ nước. Hoành phi 陳朝顯聖 (Trần triều hiển thánh).", -6.2, 2.5, -10.25, 1.9, 2.6, 0.9],
  ["bacho", "Ban thờ Bác Hồ", "Con cháu tưởng nhớ công ơn Chủ tịch Hồ Chí Minh.", 6.2, 2.5, -10.25, 1.9, 2.6, 0.9],
  ["chieumuc", "Ban tả chiêu", "Bài vị các vị tiên tổ đời sau, xếp bên trái theo lối chiêu mục.", -4.6, 2.9, -19.5, 1.8, 1.8, 0.8],
  ["chieumuc2", "Ban hữu mục", "Bài vị các vị tiên tổ đời sau, xếp bên phải theo lối chiêu mục.", 4.6, 2.9, -19.5, 1.8, 1.8, 0.8],
  ["cong", "Cổng nhà thờ", "宋族祠堂 (Tống tộc từ đường): nhà thờ họ Tống. Con cháu bước qua cổng là về với cội nguồn.", 0, 4.1, 29.5, 3.2, 1.4, 1.0],
  ["ho", "Hồ bán nguyệt", "Mặt nước trước nhà thờ, theo quan niệm xưa là nơi tụ phúc. Trong hồ có sen, súng và đàn cá koi.", 0, 0.3, 36.5, 12, 0.6, 6],
];
const AT_STOP = { ho: "ho", thanlinh: "thanlinh", thodia: "thodia", anhhung: "anhhung", bacho: "bacho", chieumuc: "chieumuc2", luhuong: "luhuong", chiengtrong: "chieng", trongchuong: "trong", trungduong: "congdong", haucung: "baivi", tdtrong: "huongan" };
const LABEL = { trong: "Đánh trống", chuong: "Thỉnh chuông", chieng: "Đánh chiêng", khanh: "Gõ khánh", huong0: "Thắp hương", huong1: "Thắp hương" };

// hạt mưa rơi ngoài trời (chừa ba toà nhà có mái)
import { todCalc } from "./cay3d_lay.js";
import { bauTroi } from "./troi3d.js";
function lamMua() {
  const N = 900, p = new Float32Array(N * 6), v = [], nha = [[1.6, 10, 5], [-8.2, 8.6, 3.6], [-17, 7.2, 3.8]];
  for (let i = 0; i < N; i++) { let x, z; do { x = (Math.random() - 0.5) * 40; z = -30 + Math.random() * 74; } while (nha.some((h) => Math.abs(x) < h[1] && Math.abs(z - h[0]) < h[2])); v.push([x, z, Math.random() * 14]); }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(p, 3));
  const o = new T.LineSegments(g, new T.LineBasicMaterial({ color: 0xcfe0f2, transparent: true, opacity: 0.45, depthWrite: false })); o.frustumCulled = false;
  function roi(now) { v.forEach((d, i) => { const y = 14 - ((now * 13 + d[2]) % 14); p.set([d[0], y, d[1], d[0] - 0.05, y + 0.55, d[1]], i * 6); }); g.attributes.position.needsUpdate = true; }
  roi(0); return { o, roi };
}

export function tuongTac({ S, C, R, box, sun, hemi, skyMat, smokeT, sunDir, denDem }) {
  /* ---------- âm thanh ---------- */
  let AC;
  const audio = () => { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); return AC; };
  function ring(base, partials, gain) { const a = audio(), t = a.currentTime, out = a.createGain(); out.gain.value = gain; out.connect(a.destination);
    for (const [m, amp, dur, det] of partials) for (const d of [0, det || 1.3]) { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = base * m + d; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(amp / 2, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g).connect(out); o.start(t); o.stop(t + dur); } }
  function drum(delay = 0) { const a = audio(), t = a.currentTime + delay;
    const o = a.createOscillator(), g = a.createGain(); o.frequency.setValueAtTime(125, t); o.frequency.exponentialRampToValueAtTime(52, t + 0.35); g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 1.1); o.connect(g).connect(a.destination); o.start(t); o.stop(t + 1.15);
    const n = a.createBuffer(1, a.sampleRate * 0.25, a.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3); const s = a.createBufferSource(), f = a.createBiquadFilter(), h = a.createGain(); f.type = "lowpass"; f.frequency.value = 700; h.gain.value = 0.5; s.buffer = n; s.connect(f).connect(h).connect(a.destination); s.start(t); }
  const SOUND = {
    trong() { [0, 0.55, 1.0, 1.3].forEach(drum); },
    chuong() { ring(148, [[1, 1, 8], [2, 0.5, 6], [2.76, 0.35, 4], [5.4, 0.15, 2.2]], 0.3); },
    chieng() { ring(98, [[1, 1, 6, 0.8], [1.48, 0.55, 5, 2.1], [2.09, 0.45, 4, 3.2], [2.56, 0.3, 3, 4], [3.9, 0.14, 1.8, 6]], 0.32); },
    khanh() { ring(392, [[1, 1, 4], [2.32, 0.5, 2.6], [3.86, 0.28, 1.6], [6.1, 0.1, 0.8]], 0.22); },
  };

  /* ---------- hương mới thắp ---------- */
  const burns = [], tipM = new T.MeshStandardMaterial({ color: 0xff6a20, emissive: 0xff4a08, emissiveIntensity: 1.6 }), bodyM = new T.MeshStandardMaterial({ color: 0x6a4522, roughness: 0.9 });
  const PLACE = { huong0: [0, 1.86, 11.85, 1.05], huong1: [0, 1.6, 1.25, 0.8], huong2: [0, 2.15, -7.27, 0.8], huong3: [0, 2.7, -17.57, 0.8], huong4: [-7.2, 1.86, 0.44, 0.6], huong5: [7.2, 1.86, 0.44, 0.6], huong6: [-6.2, 2.36, -9.95, 0.45], huong7: [6.2, 2.42, -10.11, 0.6], huong8: [-4.6, 2.98, -19.4, 0.6], huong9: [4.6, 2.98, -19.4, 0.6] };
  function thap(k) {
    if (burns.some((b) => b.k === k)) return false;
    const [x, y, z, s] = PLACE[k], sticks = [-0.045, 0, 0.045].map((dx) => { const g = new T.Group(); g.position.set(x + dx * s, y, z); g.scale.setScalar(s); g.rotation.z = -dx * 1.6; const body = new T.Mesh(new T.CylinderGeometry(0.0055, 0.0055, 1, 6), bodyM), tip = new T.Mesh(new T.SphereGeometry(0.0075, 8, 6), tipM); g.add(body, tip); S.add(g); return { g, body, tip }; });
    const puffs = Array.from({ length: 60 }, () => { const p = new T.Sprite(new T.SpriteMaterial({ map: smokeT, transparent: true, depthWrite: false, opacity: 0 })); S.add(p); return p; });
    burns.push({ k, t: 0, sticks, puffs, top: new T.Vector3(x, y, z), s });
    ring(174, [[1, 1, 6], [2, 0.45, 4], [2.76, 0.3, 3]], 0.25);
    return true;
  }

  /* ---------- chạm vào đồ vật ---------- */
  const hidden = new T.MeshBasicMaterial({ visible: false });
  const boxes = ITEMS.map((it) => { const m = new T.Mesh(new T.BoxGeometry(it[6], it[7], it[8]), hidden); m.position.set(it[3], it[4], it[5]); m.updateMatrixWorld(); m.userData.it = it; return m; });
  const card = document.getElementById("card"), ch = document.getElementById("ct"), cp = document.getElementById("cp"), ca = document.getElementById("ca");
  let cur = null;
  function show(it) { cur = it; if (!it) { card.hidden = true; return; } ch.textContent = it[1]; cp.textContent = it[2]; ca.hidden = !it[9]; if (it[9]) ca.textContent = LABEL[it[9]]; card.hidden = false; }
  const rings = [];
  function ripple(it) { const m = new T.Mesh(new T.TorusGeometry(0.45, 0.012, 8, 48), new T.MeshBasicMaterial({ color: 0xffd98a, transparent: true })); m.position.set(it[3], it[4], it[5] + it[8] / 2); S.add(m); rings.push({ m, t: 0 }); }
  function act() { if (!cur || !cur[9]) return; const a = cur[9]; try { if (SOUND[a]) { SOUND[a](); ripple(cur); } else if (!thap(a)) { cp.textContent = "Hương đang cháy, xin đợi tàn rồi thắp tiếp."; } } catch (e) {} }
  ca.onclick = act; document.getElementById("cx").onclick = () => show(null);
  const ray = new T.Raycaster(); let down = null;
  box.addEventListener("pointerdown", (e) => (down = [e.clientX, e.clientY]));
  box.addEventListener("pointerup", (e) => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8) return; const r = box.getBoundingClientRect();
    ray.setFromCamera(new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), C);
    const hit = ray.intersectObjects(boxes, false).find((h) => h.distance < 45); if (!hit) { show(null); return; }
    const it = hit.object.userData.it; show(it); if (SOUND[it[9]]) act(); });

  /* ---------- ngày giỗ: cờ ngũ sắc, dây đèn lồng ---------- */
  const fest = new T.Group(); fest.visible = false; S.add(fest);
  const flags = [], M = (c, e = 0) => new T.MeshStandardMaterial({ color: c, roughness: 0.6, side: T.DoubleSide, emissive: c, emissiveIntensity: e });
  const pole = M(0x7a1710), gold = M(0xd9a640, 0.15), five = [0xc0140e, 0x1f7a3a, 0xf2c21a, 0x1d4a9c, 0xf0ece0];
  function flag(x, z, n) { const g = new T.Group(); g.position.set(x, 0, z); fest.add(g); const p = new T.Mesh(new T.CylinderGeometry(0.035, 0.05, 4.2, 8), pole); p.position.y = 2.1; g.add(p);
    const geo = new T.PlaneGeometry(1.1, 1.1, 14, 14); geo.translate(0.6, 0, 0); const cloth = new T.Group(); cloth.position.y = 3.45; g.add(cloth);
    const layers = [1.16, 0.86, 0.6, 0.38, 0.18].map((s, i) => { const gg = geo.clone(), m = new T.Mesh(gg, M(five[(n + i) % 5])); gg.translate(-0.6, 0, 0); gg.scale(s, s, 1); gg.translate(0.64, 0, 0); m.userData.base = gg.attributes.position.array.slice(); m.userData.off = i * 0.004; m.castShadow = i === 0; cloth.add(m); return m; });
    const tip = new T.Mesh(new T.ConeGeometry(0.07, 0.3, 8), gold); tip.position.y = 4.35; g.add(tip); flags.push({ layers, ph: n * 1.7, side: x < 0 ? 1 : -1 }); }
  [-1, 1].forEach((s) => [8.8, 11.4, 14.6, 17.6, 21.6, 25.6].forEach((z, i) => flag(s * 5.9, z, i + (s > 0 ? 2 : 0))));
  [-1, 1].forEach((s, i) => flag(s * 7.2, 30.3, i * 3));
  const lamp = M(0xd0180c, 0.9);
  for (const z of [9.6, 15.2, 22.6]) for (let i = 0; i <= 16; i++) { const x = -12 + i * 1.5, y = 5.0 - 0.6 * Math.sin((i / 16) * Math.PI); const m = new T.Mesh(new T.SphereGeometry(0.17, 16, 12), lamp); m.scale.y = 0.85; m.position.set(x, y - 0.18, z); fest.add(m); for (const e of [-1, 1]) { const c = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, 0.04, 10), gold); c.position.set(x, y - 0.18 + e * 0.15, z); fest.add(c); }
    if (i < 16) { const nx = x + 1.5, ny = 5.0 - 0.6 * Math.sin(((i + 1) / 16) * Math.PI), w = new T.Mesh(new T.CylinderGeometry(0.008, 0.008, Math.hypot(1.5, ny - y), 4), pole); w.position.set((x + nx) / 2, (y + ny) / 2, z); w.rotation.z = Math.PI / 2 + Math.atan2(ny - y, 1.5); fest.add(w); } }

  /* ---------- ngày, đêm ---------- */
  const night = new T.Group(); night.visible = false; S.add(night);
  for (const [x, y, z, i, d] of NHE ? [[0, 4.2, 31.2, 14, 9], [0, 3, 12, 16, 20]] : [[-5, 1.5, 9, 6, 8], [5, 1.5, 9, 6, 8], [-5, 1.5, 14.2, 6, 8], [5, 1.5, 14.2, 6, 8], [0, 4.2, 31.2, 14, 9], [0, 2.3, 11.2, 8, 9], [-5, 1.5, 22, 6, 9], [5, 1.5, 22, 6, 9]]) { const l = new T.PointLight(0xffa040, i, d, 1.7); l.position.set(x, y, z); l.intensity *= 1.7; night.add(l); }
  const day = { sun: sun.color.getHex(), si: sun.intensity, hi: hemi.intensity, hc: hemi.color.getHex(), dat: hemi.groundColor.getHex(), env: S.environmentIntensity, exp: R.toneMappingExposure, fog: S.fog.color.getHex() };
  const nang0 = sunDir.clone(), mauSom = new T.Color(0xff9a50), suongSom = new T.Color(0xd9a98a);
  let che = "ngay", cho_ = 0;
  const U_TROI = { cloud: 0.55, fog: 0.7, rain: 1 }, xam = new T.Color(0xaab2b8);
  let troi = window.TROI ? window.TROI.kind() : "clear";
  const mua = lamMua(); S.add(mua.o); mua.o.visible = false;
  if (window.TROI) window.TROI.on(() => { const k = window.TROI.kind(); if (k === troi) return; troi = k; mode(che); });
  // bầu trời, màu nắng, đêm ngày: tính liên tục theo giờ bằng bảng màu của Cây 3D
  const troiU = bauTroi(S, skyMat), dem0 = night.children.map((l) => l.intensity), huongCu = new T.Vector3(), tmp = new T.Color();
  const tron = (a, b, k) => a + (b - a) * k;
  let gioTay = null, gioDang = 10, demCu = -1;
  function anhSang(h) {
    gioDang = h; const TD = todCalc(h), n = TD.night, se = TD.sd[1], vang = (1 - Math.min(1, Math.max(0, se / 0.2))) * (1 - n);
    const am = U_TROI[troi] || 0;
    skyMat.uniforms.night.value = n; skyMat.uniforms.vang.value = vang; skyMat.uniforms.may.value = am;
    troiU.dat(TD, am, h);
    const v = Math.min(1, Math.max(0, (h - 5.6) / 12.8)), cao = Math.sin(v * Math.PI);
    sunDir.set(Math.cos(v * Math.PI) * 0.85, 0.16 + cao * 0.78, 0.5).normalize().lerp(nang0, n).normalize();
    sun.color.setHex(day.sun).lerp(mauSom, vang).lerp(tmp.setHex(0x8ea8e0), n);
    hemi.color.setHex(day.hc).lerp(tmp.setHex(0x8a78a0), n); hemi.groundColor.setHex(day.dat).lerp(tmp.setHex(0xe09048), n);
    sun.intensity = tron(day.si * (1 - vang * 0.3), 0.8, n) * (1 - am * 0.6); hemi.intensity = tron(day.hi * (1 - vang * 0.15), 1.5, n) * (1 - am * 0.12);
    S.environmentIntensity = tron(day.env, 0.16, n); R.toneMappingExposure = tron(day.exp, 1.32, n);
    S.fog.color.setHex(day.fog).lerp(suongSom, vang * 0.7).lerp(xam, am * 0.8 * (1 - n)).lerp(tmp.setHex(0x3a2430), n);
    S.fog.near = troi === "fog" ? 18 : troi === "rain" ? 35 : 70; S.fog.far = troi === "fog" ? 105 : troi === "rain" ? 135 : 190;
    night.visible = n > 0.01; night.children.forEach((l, i) => (l.intensity = dem0[i] * n));
    if (denDem) { const bat = n > 0.4; denDem.visible = bat; if (denDem.userData.bat) denDem.userData.bat(bat); }
    sun.position.copy(sunDir).multiplyScalar(60);
    if (huongCu.distanceTo(sunDir) > 0.025 || Math.abs(n - demCu) > 0.2) { huongCu.copy(sunDir); demCu = n; R.shadowMap.needsUpdate = true; }
  }
  const theoGio = () => anhSang(gioTay ?? gioVN());
  function mode(m) {
    che = m; cho_ = 0; fest.visible = m === "gio"; R.shadowMap.needsUpdate = true;
    if (m === "tu") return theoGio();
    anhSang(m === "dem" ? 22 : 10);
  }

  return {
    mode, thap,
    mua: () => troi === "rain",
    gio(h) { gioTay = h; if (h != null) { che = "tu"; fest.visible = false; } if (che === "tu") theoGio(); },
    gioDang: () => gioDang,
    troi(k) { troi = k; if (che === "tu") theoGio(); else mode(che); },
    stop(v) { const id = AT_STOP[v]; show(id ? ITEMS.find((i) => i[0] === id) : null); },
    tick(dt, now) {
      if (mua.o.visible) mua.roi(now);
      if (che === "tu" && (cho_ += dt) > 30) { cho_ = 0; theoGio(); }
      for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i]; r.t += dt; r.m.scale.setScalar(1 + r.t * 2.2); r.m.material.opacity = Math.max(0, 1 - r.t); r.m.quaternion.copy(C.quaternion); if (r.t > 1) { S.remove(r.m); rings.splice(i, 1); } }
      for (let i = burns.length - 1; i >= 0; i--) { const b = burns[i]; b.t += dt; const up = Math.min(1, b.t / 1.5), q = Math.min(1, Math.max(0, (b.t - 1.5) / 18)), len = 0.46 * (1 - 0.9 * q);
        for (const k of b.sticks) { k.g.position.y = b.top.y + (1 - up) * 0.4; k.body.scale.y = len; k.body.position.y = len / 2; k.tip.position.y = len; k.tip.visible = q < 1; }
        b.puffs.forEach((p, j) => { const t = (now * 0.8 + j * 0.067) % 4, f = t / 4; p.position.set(b.top.x + Math.sin(t * 2 + j) * 0.12 * f + f * f * 0.3, b.top.y + len * b.s + t * 0.45, b.top.z + Math.cos(t * 1.7 + j) * 0.1 * f); const sc = (0.025 + f * 0.36) * (0.5 + b.s * 0.5); p.scale.set(sc, sc * 1.6, 1); p.material.opacity = up >= 1 && q < 1 ? Math.min(1, f * 8) * (1 - f) * 0.4 : 0; });
        if (b.t > 23) { b.sticks.forEach((k) => S.remove(k.g)); b.puffs.forEach((p) => S.remove(p)); burns.splice(i, 1); } }
      if (fest.visible) for (const f of flags) for (const m of f.layers) { const P = m.geometry.attributes.position, B = m.userData.base; for (let i = 0; i < P.count; i++) { const x = B[i * 3]; P.setZ(i, Math.sin(x * 5 - now * 4 + f.ph) * 0.13 * x + m.userData.off); P.setX(i, x * f.side); } P.needsUpdate = true; m.geometry.computeVertexNormals(); }
    },
  };
}
