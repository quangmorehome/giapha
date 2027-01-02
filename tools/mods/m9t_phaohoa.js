/*MOD:phaohoa*/
// Pháo hoa ngày vui: sinh nhật, thành viên mới, ngày lễ trong 30 ngày tới; tên được viết bằng pháo hoa
(function (root) {
  "use strict";
  var GP = root.GP, U = GP && GP.ui; if (!U || !U.pages) return;
  var P = U.pages, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})["nav.phao_hoa"] = ["Pháo hoa ngày vui", "Fireworks", "喜庆烟花"][i]; });
  function joys() {
    var out = [];
    try {
      var t0 = new Date(), t1 = new Date(t0.getTime() + 30 * 864e5), dm = function (d) { return [d.getDate(), d.getMonth() + 1, d.getFullYear()]; }, jd = GP.lunar.jdFromDate, today = jd.apply(null, dm(t0)), seenLe = {};
      var view = U.view(), seen = {};
      GP.io.upcoming(view.list, dm(t0), dm(t1)).forEach(function (e) {
        var left = jd.apply(null, e.ngay) - today;
        if (e.loai === "sinh" && !seen[e.id]) { seen[e.id] = 1; out.push({ left: left, date: e.ngay, say: U.nameOf(e.id).split(/\s+/).slice(-2).join(" "), title: U.nameOf(e.id), sub: L("Sinh nhật", "Birthday", "生日") + (e.tuoi > 0 ? " · " + e.tuoi + L(" tuổi", " years", "岁") : ""), head: L("Chúc mừng sinh nhật", "Happy birthday", "生日快乐") }); }
        if (e.loai === "le" && ["tet1", "tet_duong", "trung_thu", "giao_thua", "ram_gieng"].indexOf(e.khoa) >= 0 && !seenLe[e.khoa]) { seenLe[e.khoa] = 1; var nm = U.t("le." + e.khoa); if (e.khoa === "tet_duong") { var ny = e.ngay[2]; out.push({ tet: true, left: left, date: e.ngay, say: L("Năm Mới " + ny, "Happy " + ny, "新年快乐"), title: L("Tết Dương lịch " + ny, "New Year " + ny, ny + " 元旦"), sub: L("Ngày lễ", "Holiday", "节日"), head: L("Chúc mừng năm mới", "Happy New Year", "新年快乐") }); } else out.push({ tet: e.khoa === "tet1" || e.khoa === "giao_thua", left: left, date: e.ngay, say: nm.length > 14 ? nm.split(/\s+/).slice(-2).join(" ") : nm, title: nm, sub: L("Ngày lễ", "Holiday", "节日"), head: L("Vui đón", "Celebrating", "喜迎") }); }
      });
      var y = t0.getFullYear();
      view.list.forEach(function (p) { if (p.con_song !== false && p.sinh && +p.sinh.nam >= y - 1) out.push({ left: 99, say: U.nameOf(p.id).split(/\s+/).slice(-2).join(" "), title: U.nameOf(p.id), sub: L("Thành viên mới của dòng họ", "New family member", "家族新成员"), head: L("Chào mừng bé", "Welcome", "欢迎宝宝") }); });
    } catch (er) { if (root.console) console.warn(er); }
    return out.sort(function (a, b) { return a.left - b.left; });
  }
  function when(j) { return j.left === 99 ? "" : j.left === 0 ? L("Hôm nay", "Today", "今天") : L("Còn " + j.left + " ngày", "In " + j.left + " days", j.left + "天后") + " (" + j.date[0] + "/" + j.date[1] + ")"; }
  var OCC = [
    [function () { return L("Chúc mừng sinh nhật", "Happy birthday", "生日快乐"); }, function () { return L("Chúc luôn mạnh khỏe, bình an và nhiều niềm vui.", "Wishing you health, peace and joy.", "祝健康平安，喜乐常伴。"); }],
    [function () { return L("Kính mừng thượng thọ", "Happy longevity", "恭祝福寿"); }, function () { return L("Kính chúc phúc thọ an khang, vui vầy cùng con cháu.", "Long life surrounded by family.", "福寿安康，儿孙满堂。"); }],
    [function () { return L("Chúc mừng hạnh phúc", "Congratulations", "新婚快乐"); }, function () { return L("Trăm năm hạnh phúc, thuận vợ thuận chồng.", "A lifetime of happiness together.", "百年好合。"); }],
    [function () { return L("Mừng tân gia", "Happy new home", "乔迁之喜"); }, function () { return L("Nhà mới bình an, làm ăn phát đạt.", "Peace and prosperity in your new home.", "新居平安，事业兴旺。"); }],
    [function () { return L("Chúc mừng năm mới", "Happy New Year", "新年快乐"); }, function () { return L("An khang thịnh vượng, vạn sự như ý.", "Health and prosperity.", "万事如意。"); }],
    [function () { return L("Chúc mừng", "Congratulations", "祝贺"); }, function () { return L("Cả dòng họ chung vui cùng bạn.", "The whole family celebrates with you.", "全族同喜。"); }]
  ];
  var COL = [[45, 100], [350, 95], [195, 95], [130, 80], [285, 90], [18, 100], [55, 100]];
  function start(box, list) {
    var cv = box.querySelector("canvas"), c = cv.getContext("2d"), cap = box.querySelector(".ph-cap");
    var still = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var seq2 = 0, flash = null, W = 0, H = 0, D = 1, rockets = [], dots = [], letters = [], cur = null, idx = 0, auto = 0, ac = null, sound = false;
    var bg = document.createElement("canvas"), stars = [];
    function size() {
      var r = box.getBoundingClientRect(); W = Math.round(r.width); H = Math.round(r.height); D = box.classList.contains("rec") ? 720 / W : Math.min(root.devicePixelRatio || 1, 2); cv.width = W * D; cv.height = H * D; c.setTransform(D, 0, 0, D, 0, 0);
      bg.width = W; bg.height = H; var g = bg.getContext("2d"), s = g.createLinearGradient(0, 0, 0, H); s.addColorStop(0, "#04061a"); s.addColorStop(.75, "#1a1440"); s.addColorStop(1, "#3b1c3c"); g.fillStyle = s; g.fillRect(0, 0, W, H);
      stars = []; for (var i = 0; i < 90; i++) { g.fillStyle = "rgba(255,255,255," + (.2 + Math.random() * .6) + ")"; g.fillRect(Math.random() * W, Math.random() * H * .6, 1.2, 1.2); }
      // làng quê: mái đình, nhà và luỹ tre
      g.fillStyle = "#0a0716"; var base = H - 74, x = 0, i2 = 0;
      var wg = g.createLinearGradient(0, base, 0, H); wg.addColorStop(0, "#161038"); wg.addColorStop(1, "#05040f"); g.fillStyle = wg; g.fillRect(0, base, W, H - base); g.fillStyle = "#0a0716";
      var mg = g.createRadialGradient(W * .16, H * .12, 8, W * .16, H * .12, 70); mg.addColorStop(0, "rgba(255,240,200,.5)"); mg.addColorStop(1, "rgba(255,240,200,0)"); g.fillStyle = mg; g.fillRect(0, 0, W * .45, H * .3); g.fillStyle = "#fff2cc"; g.beginPath(); g.arc(W * .16, H * .12, 15, 0, 6.283); g.fill(); g.fillStyle = "#0a0716";
      while (x < W) { var w = 44 + (i2 * 37 % 40), h = 18 + (i2 * 23 % 26); g.beginPath(); g.moveTo(x - 6, base - h + 4); g.quadraticCurveTo(x + w / 2, base - h - 26, x + w + 6, base - h + 4); g.lineTo(x + w - 4, base - h + 4); g.lineTo(x + w - 4, base); g.lineTo(x + 4, base); g.lineTo(x + 4, base - h + 4); g.fill(); g.fillStyle = "#ffcf6a"; if (i2 % 2) g.fillRect(x + w / 2 - 4, base - h + 10, 8, 9); g.fillStyle = "#0a0716"; x += w + 14; i2++; }
      c.drawImage(bg, 0, 0, W, H);
    }
    function boom(f) {
      if (!sound || !ac) return; var n = ac.createBufferSource(), len = ac.sampleRate * .7, b = ac.createBuffer(1, len, ac.sampleRate), d = b.getChannelData(0); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5);
      var flt = ac.createBiquadFilter(); flt.type = "lowpass"; flt.frequency.value = f || 700; var gn = ac.createGain(); gn.gain.value = .35; n.buffer = b; n.connect(flt); flt.connect(gn); gn.connect(ac.destination); if (out) gn.connect(out); n.start();
    }
    var fx = document.createElement("canvas"), f = fx.getContext("2d"), sprites = {}, later = [], txt = null, glints = [], flashes = [], smoke = [], fountains = [], shot = 0;
    var GOLD = 43;
    function sprite(h) {
      h = ((h % 360) + 360) % 360 | 0; if (sprites[h]) return sprites[h];
      var o = document.createElement("canvas"); o.width = o.height = 64; var g = o.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      r.addColorStop(0, "#fff"); r.addColorStop(.17, "hsla(" + h + ",100%,85%,1)"); r.addColorStop(.23, "hsla(" + h + ",100%,66%,.24)"); r.addColorStop(.5, "hsla(" + h + ",100%,55%,.06)"); r.addColorStop(1, "hsla(" + h + ",100%,50%,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return (sprites[h] = o);
    }
    function unit() { return Math.min(W, H * .8) / 390; }
    function launch(x, y, type) {
      var k = COL[Math.random() * COL.length | 0], sx = W * .5 + (x - W * .5) * .35;
      rockets.push({ x: sx, y: H - 74, px: sx, py: H - 74, tx: x, ty: y, t: 0, h: k[0], type: type });
    }
    function add(x, y, a, v, o) { if (dots.length > 3400) return; dots.push({ h2: o.h2, ev: o.ev, at: o.at, wig: o.wig, strobe: o.strobe, ph: Math.random() * 6.28, trail: o.trail, x: x, y: y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, dk: o.dk, g: o.g, dr: o.dr || .965, h: o.h, sz: o.sz, tw: o.tw, cr: o.cr }); }
    function ring(x, y, n, v, o, jitter) { var a0 = Math.random() * 6.283; for (var i = 0; i < n; i++) add(x, y, a0 + i / n * 6.283 + (Math.random() - .5) * (jitter || 0), v * (1 - (jitter ? Math.random() * jitter * .5 : 0)), o); }
    function burst(x, y, h, type) {
      var k = unit(), q = still ? .35 : 1, joy = cur && cur.left !== 99;
      if (type === undefined) type = [6, 0, 7, 9, 8, 1, 10, 2, 11, 3, 4][shot++ % 11]; if (type === 5) type = 8;
      flashes.push({ x: x, y: y, h: h, a: 1 });
      if (type === 0) {          // mẫu đơn: cầu hoa hai lớp, nhuỵ vàng
        for (var i = 0; i < 190 * q; i++) { var u = Math.random() * 2 - 1, a = Math.random() * 6.283, rr = Math.sqrt(1 - u * u * .85); add(x, y, a, 5.4 * k * rr, { dk: .008 + Math.random() * .006, g: .028, h: h, sz: 9 }); }
        ring(x, y, 60 * q, 2.6 * k, { dk: .012, g: .025, h: GOLD, sz: 8, tw: 1 }, .15);
      } else if (type === 1) {   // liễu vàng rủ
        for (var j = 0; j < 150 * q; j++) add(x, y, Math.random() * 6.283, k * (1.2 + Math.random() * 3.6), { dk: .0042 + Math.random() * .003, g: .034, dr: .955, h: GOLD, sz: 7, tw: j % 3 === 0 });
      } else if (type === 2) {   // cúc: tia dài, đầu nổ lách tách
        ring(x, y, 72 * q, 5.6 * k, { dk: .011, g: .03, h: h, sz: 10, cr: 1 });
        ring(x, y, 48 * q, 3.4 * k, { dk: .012, g: .03, h: h + 150, sz: 8 });
      } else if (type === 3) {   // vành đai nghiêng quanh lõi sáng
        var tilt = Math.random() * 3.14;
        for (var m = 0; m < 96 * q; m++) { var an = m / (96 * q) * 6.283, ex = Math.cos(an) * 5.8, ey = Math.sin(an) * 2.1, vx = ex * Math.cos(tilt) - ey * Math.sin(tilt), vy = ex * Math.sin(tilt) + ey * Math.cos(tilt); add(x, y, Math.atan2(vy, vx), Math.hypot(vx, vy) * k, { dk: .01, g: .018, h: h + 60, sz: 10 }); }
        ring(x, y, 90 * q, 2.4 * k, { dk: .011, g: .025, h: h, sz: 9 }, .9);
      } else if (type === 4) {   // mưa kim tuyến
        for (var n = 0; n < 220 * q; n++) add(x, y, Math.random() * 6.283, k * Math.random() * 5, { dk: .007 + Math.random() * .008, g: .022, h: n % 4 ? GOLD : h, sz: 7, tw: 1 });
      } else if (type === 6) {   // pháo mẹ nở ra pháo con
        var kids = 7; for (var i6 = 0; i6 < kids; i6++) add(x, y, i6 / kids * 6.283 + Math.random() * .4, k * (3.4 + Math.random() * 1.2), { dk: .012, g: .022, h: GOLD, sz: 10, trail: 1, ev: "mini", at: .48 + Math.random() * .14 });
        ring(x, y, 40 * q, 1.7 * k, { dk: .018, g: .02, h: h, sz: 7 }, .8);
      } else if (type === 7) {   // tách bốn (crossette), tách hai lần
        for (var i7 = 0; i7 < 12; i7++) add(x, y, i7 / 12 * 6.283, 4.4 * k, { dk: .0095, g: .016, h: h, sz: 11, trail: 1, ev: "cross", at: .6 });
        ring(x, y, 30 * q, 1.2 * k, { dk: .02, g: .02, h: GOLD, sz: 6, tw: 1 }, .6);
      } else if (type === 8) {   // đổi màu ba tầng
        ring(x, y, 84 * q, 5.4 * k, { dk: .009, g: .026, h: h, h2: h + 120, sz: 10 }, .05);
        ring(x, y, 54 * q, 3.5 * k, { dk: .009, g: .026, h: h + 200, h2: GOLD, sz: 9 }, .05);
        ring(x, y, 30 * q, 1.7 * k, { dk: .01, g: .026, h: GOLD, h2: 350, sz: 8 }, .05);
      } else if (type === 9) {   // cây cọ
        for (var a9 = 0; a9 < 9; a9++) { var an9 = -1.5708 + (a9 - 4) * .62 + (Math.random() - .5) * .2, v9 = k * (4.6 + Math.random()); for (var j9 = 0; j9 < 13 * q; j9++) add(x, y, an9 + (Math.random() - .5) * .07, v9 * (.45 + j9 / 22), { dk: .0075, g: .055, dr: .962, h: j9 > 10 ? 130 : GOLD, sz: 7 + j9 * .25, tw: j9 % 4 === 0 }); }
      } else if (type === 10) {  // rắn lửa ngoằn ngoèo rồi nổ lách tách
        for (var i10 = 0; i10 < 26 * q; i10++) add(x, y, Math.random() * 6.283, k * (1.5 + Math.random() * 2.6), { dk: .012, g: .012, h: i10 % 2 ? h : GOLD, sz: 8, wig: .55, ev: "crackle", at: .22 });
      } else if (type === 11) {  // mây chớp trắng
        for (var i11 = 0; i11 < 150 * q; i11++) add(x, y, Math.random() * 6.283, k * Math.sqrt(Math.random()) * 4.2, { dk: .006 + Math.random() * .005, g: .012, dr: .945, h: i11 % 5 ? 210 : h, sz: 8, strobe: 1 });
      }
      smoke.push({ x: x, y: y, r: 24 * k, a: .05 });
      boom(380 + Math.random() * 600);
    }
    function event(p) {
      var k = unit();
      if (p.ev === "mini") { flashes.push({ x: p.x, y: p.y, h: p.h, a: .45 }); var hh = COL[Math.random() * COL.length | 0][0]; ring(p.x, p.y, still ? 10 : 34, 2.7 * k, { dk: .018, g: .025, h: hh, sz: 8 }, .25); ring(p.x, p.y, still ? 4 : 10, 1.1 * k, { dk: .025, g: .02, h: GOLD, sz: 6, tw: 1 }, .5); boom(900 + Math.random() * 900); }
      else if (p.ev === "cross") { var base = Math.atan2(p.vy, p.vx); for (var i = 0; i < 4; i++) add(p.x, p.y, base + .785 + i * 1.5708, 3 * k, { dk: .019, g: .02, h: p.h + 40, sz: 8, trail: 1, ev: "pop", at: .35 }); boom(1600); }
      else if (p.ev === "pop") { for (var j = 0; j < 4; j++) add(p.x, p.y, Math.random() * 6.283, .5 + Math.random() * 1.6 * k, { dk: .05, g: .02, h: GOLD, sz: 5, tw: 1 }); }
      else if (p.ev === "crackle") { for (var m = 0; m < 7; m++) add(p.x, p.y, Math.random() * 6.283, .8 + Math.random() * 2.4 * k, { dk: .055, g: .02, h: 55, sz: 6, strobe: 1 }); if (Math.random() < .25) boom(2600); }
    }
    // Chữ trên trời: từng ký tự hiện dần, nét mảnh, không viền
    var HEAD = '"Be Vietnam Pro", system-ui, sans-serif', NAME = '"Playfair Display", "Noto Serif", Georgia, serif', WISH = '"Lora", "Noto Serif", Georgia, serif';
    function wrap(g, text, max) {
      var words = text.split(/\s+/), lines = [], line = "";
      words.forEach(function (w) { var t = line ? line + " " + w : w; if (line && g.measureText(t).width > max) { lines.push(line); line = w; } else line = t; });
      if (line) lines.push(line); return lines;
    }
    function write(j) {
      var u = Math.min(1.5, W / 390), max = W - 40 * u, rows = [], g = c;
      function block(text, font, size, min, lh, color, gap, delay, maxLines) {
        var lines; for (;;) { g.font = font.replace("#", Math.round(size * u)); lines = wrap(g, text, max); if (size <= min || (lines.length <= maxLines && !lines.some(function (l) { return g.measureText(l).width > max; }))) break; size -= 1; }
        var fs = Math.round(size * u);
        lines.forEach(function (l, i) { rows.push({ text: l, font: g.font, fs: fs, h: fs * lh, gap: i ? 0 : gap * u, color: color, delay: delay + i * 180 }); });
      }
      block(j.head, "500 #px " + HEAD, 18, 16, 1.5, "#e9e2d4", 0, 0, 2);
      block(j.title, "700 #px " + NAME, 42, 30, 1.25, "name", 10, 350, 3);
      rows.push({ line: true, h: 1, gap: 16 * u, delay: 900 });
      if (j.wish) block(j.wish, "500 #px " + WISH, 20, 17, 1.5, "#f8f2e4", 18, 1100, 5);
      if (j.sub) block(j.sub, "500 #px " + HEAD, 16, 15, 1.5, "#d9d2c2", 12, 1500, 2);
      var total = rows.reduce(function (n, r) { return n + r.h + r.gap; }, 0), y = H * .46 - total / 2;
      rows.forEach(function (r) { y += r.gap; r.y = y + r.h / 2; y += r.h; });
      txt = { rows: rows, u: u, t0: performance.now(), mid: H * .46, half: total / 2 + 60 * u };
    }
    // mỗi dòng vẽ sẵn một lần thành ảnh; khi chạy chỉ dịch và làm rõ dần nên không giật
    function bake(r) {
      var o = document.createElement("canvas"), g = o.getContext("2d"); g.font = r.font;
      var tw = Math.ceil(g.measureText(r.text).width), pad = 16, w = tw + pad * 2, h = Math.ceil(r.h) + pad * 2;
      o.width = w * D; o.height = h * D; g.setTransform(D, 0, 0, D, 0, 0); g.font = r.font; g.textBaseline = "middle"; g.textAlign = "center";
      var fill = r.color; if (fill === "name") { fill = g.createLinearGradient(pad, 0, pad + tw, h); fill.addColorStop(0, "#f3dfb2"); fill.addColorStop(.5, "#fffaf0"); fill.addColorStop(1, "#e8c98a"); }
      g.shadowColor = "rgba(0,0,0,.65)"; g.shadowBlur = 8 * D; g.shadowOffsetY = 2 * D; g.fillStyle = fill; g.fillText(r.text, w / 2, h / 2);
      r.img = o; r.w = w; r.bh = h; r.D = D;
    }
    function drawText(ts) {
      if (!txt) return; var el = ts - txt.t0, u = txt.u, fade = Math.min(1, el / 900);
      c.save(); c.globalCompositeOperation = "source-over";
      c.translate(W / 2, txt.mid); c.scale(1, txt.half / (W * .62));
      var sc = c.createRadialGradient(0, 0, 0, 0, 0, W * .66); sc.addColorStop(0, "rgba(6,6,22," + .62 * fade + ")"); sc.addColorStop(.6, "rgba(6,6,22," + .36 * fade + ")"); sc.addColorStop(1, "rgba(6,6,22,0)");
      c.fillStyle = sc; c.fillRect(-W, -W, W * 2, W * 2); c.restore();
      c.save(); c.globalCompositeOperation = "source-over";
      txt.rows.forEach(function (r) {
        var k = Math.max(0, Math.min(1, (el - r.delay) / 900)); if (!k) return; var e = 1 - Math.pow(1 - k, 3);
        if (r.line) { var w = 120 * u * e, lg = c.createLinearGradient(W / 2 - w / 2, 0, W / 2 + w / 2, 0); lg.addColorStop(0, "rgba(232,201,138,0)"); lg.addColorStop(.5, "rgba(232,201,138,.95)"); lg.addColorStop(1, "rgba(232,201,138,0)"); c.globalAlpha = 1; c.fillStyle = lg; c.fillRect(W / 2 - w / 2, r.y, w, Math.max(1, u)); return; }
        if (!r.img || r.D !== D) bake(r);
        c.globalAlpha = e; c.drawImage(r.img, (W - r.w) / 2, r.y - r.bh / 2 + (1 - e) * 12 * u, r.w, r.bh);
      });
      c.restore();
    }
    function show(joy) {
      var now = performance.now(), u = function (t, x, y, type) { later.push({ at: now + t, x: W * x, y: H * y, type: type }); };
      later = []; fountains = [{ x: W * .18, start: now, end: now + 2600, h: 345 }, { x: W * .82, start: now, end: now + 2600, h: 195 }];
      u(0, .5, .2, 6); u(900, .24, .3, 7); u(1200, .76, .3, 7);
      u(2300, .5, .14, 9); u(3300, .3, .18, 8); u(3700, .72, .52, 10);
      u(4700, .68, .16, 2); u(5200, .28, .55, 11); u(6000, .5, .22, 1);
      // cao trào
      for (var i = 0; i < (still ? 3 : 9); i++) u(7600 + i * 170, .12 + .095 * i, .16 + .2 * Math.abs(Math.sin(i * 1.7)), [0, 2, 8, 3, 6, 0, 8, 2, 7][i]);
      u(9500, .5, .17, 6); u(9700, .22, .24, 1); u(9750, .78, .24, 1);
      fountains.push({ x: W * .35, start: now + 7600, end: now + 9800, h: 130 }, { x: W * .65, start: now + 7600, end: now + 9800, h: 285 });
    }
    function celebrate(j) {
      cur = j; cap.textContent = [j.head, j.title, j.wish, j.sub].filter(Boolean).join(". ");
      txt = null; shot = 0; show(j.left !== 99);
      var go = function () { setTimeout(function () { if (cv.isConnected && cur === j) write(j); }, 700); };
      if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('600 40px "Playfair Display"', j.title), document.fonts.load('italic 600 18px "Lora"', j.wish || "a"), document.fonts.load('400 14px "Be Vietnam Pro"', j.head)]).then(go, go); else go();
      auto = performance.now() + 13500;
    }
    // quay lại đúng cảnh đang bắn thành video để gửi
    var out = null, busy = false;
    function audio() { if (!ac) { var A = root.AudioContext || root.webkitAudioContext; if (A) ac = new A(); } if (ac) { ac.resume(); if (!out && ac.createMediaStreamDestination) out = ac.createMediaStreamDestination(); } }
    function record(btn, panel) {
      if (busy) return;
      if (!root.MediaRecorder || !cv.captureStream) { panel.hidden = false; panel.innerHTML = "<p>" + L("Trình duyệt này chưa quay được video. Bạn hãy mở trang bằng Safari hoặc Chrome bản mới, hoặc dùng tính năng ghi màn hình của điện thoại.", "This browser cannot record. Use a recent Safari or Chrome, or screen recording.", "此浏览器无法录制，请使用新版 Safari 或 Chrome，或手机录屏。") + "</p>"; return; }
      busy = true; audio(); var wasSound = sound; sound = true; btn.disabled = true; panel.hidden = true;
      box.classList.remove("full"); box.classList.add("rec"); size(); box.scrollIntoView({ block: "center" });
      var j = cur, stream = cv.captureStream(30); if (out) out.stream.getAudioTracks().forEach(function (t) { stream.addTrack(t); });
      var type = ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm"].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0];
      var rec, parts = [];
      function done() { busy = false; sound = wasSound; btn.disabled = false; btn.textContent = L("🎬 Tạo video để gửi", "🎬 Make a video", "🎬 生成视频"); box.classList.remove("rec"); if (cv.isConnected) { size(); celebrate(j); } }
      try { rec = new MediaRecorder(stream, type ? { mimeType: type, videoBitsPerSecond: 6e6 } : {}); } catch (e) { if (root.console) console.warn(e); done(); panel.hidden = false; panel.textContent = L("Không quay được video trên máy này. Hãy dùng ghi màn hình.", "Recording failed. Use screen recording.", "录制失败，请使用手机录屏。"); return; }
      rec.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
      rec.onstop = function () {
        var mime = (rec.mimeType || type || "video/webm").split(";")[0], name = "phao-hoa-" + (j.title || "chuc-mung").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) + (mime.indexOf("mp4") >= 0 ? ".mp4" : ".webm");
        var blob = new Blob(parts, { type: mime }), url = URL.createObjectURL(blob), file = null;
        try { file = new File([blob], name, { type: mime }); } catch (e) {}
        var can = file && navigator.canShare && navigator.canShare({ files: [file] });
        done(); if (!cv.isConnected) return;
        panel.innerHTML = "<video controls playsinline src='" + url + "'></video><div class='ph-row'>" + (can ? "<button type='button' class='btn ph-share'>" + L("Gửi video", "Send", "发送") + "</button>" : "") + "<a class='btn' download='" + esc(name) + "' href='" + url + "'>" + L("Tải về máy", "Download", "下载") + "</a></div>";
        panel.hidden = false; panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
        if (can) panel.querySelector(".ph-share").onclick = function () { navigator.share({ files: [file], title: j.title }).catch(function () {}); };
      };
      celebrate(j); auto = 0; rec.start(500);
      var left = 13; (function tick() { if (!cv.isConnected) { try { rec.stop(); } catch (e) {} return; } btn.textContent = L("Đang quay… còn " + left + " giây", "Recording… " + left + "s", "录制中… " + left + "秒"); if (left-- > 0) root.setTimeout(tick, 1000); else rec.stop(); })();
    }
    var last = 0, amb = 0;
    function frame(ts) {
      if (!cv.isConnected) { root.removeEventListener("resize", size); if (ac) ac.close(); return; }
      root.requestAnimationFrame(frame); var dt = Math.min(3, (ts - (last || ts)) / 16.7); last = ts;
      if (fx.width !== cv.width || fx.height !== cv.height) { fx.width = cv.width; fx.height = cv.height; f.setTransform(D, 0, 0, D, 0, 0); }
      later = later.filter(function (l) { if (ts < l.at) return true; launch(l.x, l.y, l.type); return false; });
      f.globalCompositeOperation = "destination-out"; f.globalAlpha = 1; f.fillStyle = "rgba(0,0,0," + (1 - Math.pow(.7, dt)) + ")"; f.fillRect(0, 0, W, H); f.globalCompositeOperation = "lighter"; f.lineCap = "round";
      rockets = rockets.filter(function (r) {
        r.t += .017 * dt; var e = 1 - Math.pow(1 - Math.min(1, r.t), 2), x = r.x + (r.tx - r.x) * e + Math.sin(r.t * 22) * 1.6 * (1 - r.t), y = r.y + (r.ty - r.y) * e;
        f.strokeStyle = "rgba(255,205,120,.85)"; f.lineWidth = 2.2; f.beginPath(); f.moveTo(r.px, r.py); f.lineTo(x, y); f.stroke(); f.drawImage(sprite(GOLD), x - 9, y - 9, 18, 18);
        if (Math.random() < .6) add(x, y, 1.57 + (Math.random() - .5), Math.random() * 1.2, { dk: .05, g: .03, h: 30, sz: 5 });
        r.px = x; r.py = y; if (r.t >= 1) { burst(r.tx, r.ty, r.h, r.type); return false; } return true;
      });
      fountains = fountains.filter(function (o) { if (ts > o.end) return false; if (ts < o.start) return true; for (var i = 0; i < (still ? 1 : 5); i++) add(o.x, H - 74, -1.5708 + (Math.random() - .5) * .55, (2 + Math.random() * 4.6) * unit(), { dk: .017, g: .11, dr: .985, h: Math.random() < .7 ? GOLD : o.h, sz: 6, tw: Math.random() < .4 }); return true; });
      var born = [], fired = [];
      dots = dots.filter(function (p) {
        var drag = Math.pow(p.dr, dt); p.vx *= drag; p.vy = p.vy * drag + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= p.dk * dt;
        if (p.wig) { p.ph += .35 * dt; p.x += Math.cos(p.ph) * p.wig * 3 * dt * -p.vy / (Math.hypot(p.vx, p.vy) + .2); p.y += Math.cos(p.ph) * p.wig * 3 * dt * p.vx / (Math.hypot(p.vx, p.vy) + .2); }
        if (p.ev && p.life <= p.at) { fired.push(p); return false; }
        if (p.h2 !== undefined && p.life < .55) { p.h = p.h2; p.h2 = undefined; }
        if (p.trail && Math.random() < .7) add(p.x, p.y, Math.random() * 6.283, Math.random() * .5, { dk: .05, g: .02, h: GOLD, sz: 4, tw: 1 });
        if (p.life <= 0) { if (p.cr && Math.random() < .7) born.push(p); return false; }
        if (p.strobe) { p.ph += .5 * dt; if (Math.sin(p.ph) < .35) { p.px = p.x; p.py = p.y; return true; } }
        var al = Math.min(1, p.life * 1.6); if (p.tw && p.life < .7) al *= Math.random() < .45 ? .1 : 1.3;
        f.globalAlpha = Math.min(1, al); f.strokeStyle = "hsl(" + p.h + ",100%," + (58 + 30 * p.life * p.life) + "%)"; f.lineWidth = .45 + p.life * .85; f.beginPath(); f.moveTo(p.px, p.py); f.lineTo(p.x, p.y); f.stroke();
        var r = p.sz * (.4 + .4 * p.life); f.drawImage(sprite(p.h), p.x - r, p.y - r, r * 2, r * 2); f.fillStyle = "hsl(" + p.h + ",100%," + (78 + 20 * p.life) + "%)"; f.beginPath(); f.arc(p.x, p.y, .35 + p.life * .85, 0, 6.283); f.fill(); p.px = p.x; p.py = p.y; return true;
      });
      fired.forEach(event);
      born.forEach(function (p) { for (var i = 0; i < 3; i++) add(p.x, p.y, Math.random() * 6.283, .6 + Math.random() * 1.4, { dk: .06, g: .02, h: GOLD, sz: 5, tw: 1 }); });
      f.globalAlpha = 1;
      // ghép: trời, quầng loé, pháo, bóng nước, chữ
      c.globalCompositeOperation = "source-over"; c.globalAlpha = 1; c.drawImage(bg, 0, 0, W, H); c.globalCompositeOperation = "lighter";
      flashes = flashes.filter(function (p) { var R = 190 * unit(), g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, R); g.addColorStop(0, "hsla(" + p.h + ",100%,72%," + .12 * p.a + ")"); g.addColorStop(1, "hsla(" + p.h + ",100%,55%,0)"); c.fillStyle = g; c.fillRect(p.x - R, p.y - R, R * 2, R * 2); p.a -= .04 * dt; return p.a > 0; });
      c.globalCompositeOperation = "source-over"; smoke = smoke.filter(function (m) { m.r += .5 * dt; m.x += .14 * dt; m.a -= .0007 * dt; if (m.a <= 0) return false; var g = c.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 1.8); g.addColorStop(0, "rgba(150,140,170," + m.a + ")"); g.addColorStop(1, "rgba(150,140,170,0)"); c.fillStyle = g; c.fillRect(m.x - m.r * 2, m.y - m.r * 2, m.r * 4, m.r * 4); return true; }); c.globalCompositeOperation = "lighter";
      c.drawImage(fx, 0, 0, W, H);
      var wy = H - 74, strip = 3; c.globalAlpha = .34;
      for (var yy = 0; yy < 74; yy += strip) { var src = wy - yy * (wy / 90); if (src < 0) break; c.drawImage(fx, 0, src * D, W * D, strip * D * 3, Math.sin(ts / 260 + yy * .55) * (1 + yy * .07), wy + yy, W, strip); }
      c.globalAlpha = 1; drawText(ts);
      if (!still && ts > amb && !later.length) { amb = ts + 1100 + Math.random() * 900; launch(W * (.12 + .76 * Math.random()), H * (Math.random() < .5 ? .1 + .15 * Math.random() : .52 + .14 * Math.random())); }
      if (!busy && list.length > 1 && auto && ts > auto) { idx = (idx + 1) % list.length; celebrate(list[idx]); }
    }
    cv.onclick = function (e) { var r = cv.getBoundingClientRect(); launch(e.clientX - r.left, e.clientY - r.top); };
    var chips = box.parentNode.querySelectorAll(".ph-list button"); Array.prototype.forEach.call(chips, function (b) { b.onclick = function () { idx = +b.getAttribute("data-i"); celebrate(list[idx]); box.scrollIntoView({ block: "center", behavior: "smooth" }); }; });
    var wrapEl = box.parentNode, form = wrapEl.querySelector(".ph-make");
    if (form) {
      var q = function (k) { return form.querySelector(k); }, find = q(".ph-find"), res = q(".ph-res"), occ = q(".ph-occ"), name = q(".ph-name"), wish = q(".ph-wish");
      var make = function () { var o = OCC[+occ.value]; return { left: 99, head: o[0](), title: name.value.trim() || L("Cả nhà thân yêu", "Dear family", "亲爱的家人"), wish: wish.value.trim() || o[1](), sub: "" }; };
      var people = null;
      function norm(v) { return String(v || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim(); }
      function load() {
        var list2 = U.view().list, byId = {}; list2.forEach(function (p) { byId[p.id] = p; });
        people = list2.filter(function (p) { return p.con_song !== false; }).map(function (p) {
          var n = U.nameOf(p.id), up = byId[p.cha_id] || byId[p.me_id];
          return { n: n, k: norm(n), info: [p.sinh && p.sinh.nam ? L("sinh " + p.sinh.nam, "born " + p.sinh.nam, p.sinh.nam + " 年生") : "", up ? L("con " + U.nameOf(up.id), "child of " + U.nameOf(up.id), U.nameOf(up.id) + " 之子女") : ""].filter(Boolean).join(" · ") };
        }).sort(function (a, b) { return a.n.localeCompare(b.n, "vi"); });
      }
      find.oninput = function () {
        if (!people) load();
        var words = norm(find.value).split(/\s+/).filter(Boolean); res.innerHTML = ""; if (!words.length) return;
        var hit = people.filter(function (p) { return words.every(function (w) { return (p.k + " " + norm(p.info)).indexOf(w) >= 0; }); });
        // người có tên gọi (chữ cuối) trùng từ vừa gõ được xếp lên đầu
        var last = words[words.length - 1], rank = function (p) { var g = p.k.split(/\s+/).pop(); return g === last ? 0 : g.indexOf(last) === 0 ? 1 : p.k.indexOf(words.join(" ")) >= 0 ? 2 : 3; };
        hit.sort(function (a, b) { return rank(a) - rank(b); });
        hit.slice(0, 20).forEach(function (p) {
          var b = document.createElement("button"); b.type = "button"; b.innerHTML = "<b>" + esc(p.n) + "</b><small>" + esc(p.info) + "</small>";
          b.onclick = function () { name.value = p.n; find.value = p.n; res.innerHTML = ""; };
          res.appendChild(b);
        });
        var note = !hit.length ? L("Không tìm thấy. Bạn có thể tự gõ tên ở ô dưới.", "No match. Type the name below.", "未找到，请在下方输入。") : hit.length > 20 ? L("Còn " + (hit.length - 20) + " người nữa, hãy gõ thêm họ đệm, năm sinh hoặc tên cha.", (hit.length - 20) + " more, keep typing.", "还有 " + (hit.length - 20) + " 人，请继续输入。") : "";
        if (note) { var m = document.createElement("p"); m.className = "muted"; m.textContent = note; res.appendChild(m); }
      };
      occ.onchange = function () { wish.value = OCC[+occ.value][1](); };
      q(".ph-go2").onclick = function () { auto = 0; celebrate(make()); auto = 0; box.scrollIntoView({ block: "center", behavior: "smooth" }); };
      q(".ph-rec").onclick = function () { var j = make(); if (name.value.trim()) cur = j; record(this, wrapEl.querySelector(".ph-out")); };
    }
    box.querySelector(".ph-full").onclick = function () { box.classList.toggle("full"); size(); if (cur) write(cur.say); };
    box.querySelector(".ph-snd").onclick = function () { sound = !sound; if (sound && !ac) { var A = root.AudioContext || root.webkitAudioContext; if (A) ac = new A(); } if (ac && sound) ac.resume(); this.textContent = sound ? "🔊" : "🔇"; };
    root.addEventListener("resize", size); size(); root.requestAnimationFrame(frame);
    celebrate(list[0] || { left: 99, head: L("Kính chúc", "Wishing", "恭祝"), title: L("Cả nhà an khang", "Peace to all", "阖家安康"), sub: "", wish: "" });
  }
  var seq = 0;
  P["phao-hoa"] = function () {
    var id = "ph-" + (++seq), list = joys(), title = L("Pháo hoa ngày vui", "Fireworks", "喜庆烟花");
    var tries = 0; (function wait() { var el = document.getElementById(id); if (el) return start(el, list); if (++tries < 60) root.setTimeout(wait, 30); })();
    list.forEach(function (j) { if (j.wish === undefined) j.wish = j.tet ? OCC[4][1]() : j.left === 99 ? L("Chúc bé hay ăn chóng lớn.", "Grow up healthy.", "健康成长。") : j.sub.indexOf(L("Sinh nhật", "Birthday", "生日")) === 0 ? OCC[0][1]() : ""; });
    var make = "<div class='card ph-make'><h2>" + L("Tự làm lời chúc", "Make your own", "自定义祝福") + "</h2>" +
      "<label>" + L("Tìm người trong dòng họ", "Find a relative", "查找族人") + "<input class='inp ph-find' type='search' autocomplete='off' placeholder='" + L("Gõ tên, năm sinh hoặc tên cha", "Name, birth year or parent", "姓名、出生年或父名") + "'></label><div class='ph-res'></div>" +
      "<label>" + L("Tên hiện trên trời", "Name in the sky", "天空中的名字") + "<input class='inp ph-name' maxlength='40'></label>" +
      "<label>" + L("Dịp", "Occasion", "场合") + "<select class='inp ph-occ'>" + OCC.map(function (o, i) { return "<option value='" + i + "'>" + esc(o[0]()) + "</option>"; }).join("") + "</select></label>" +
      "<label>" + L("Lời chúc", "Message", "祝福语") + "<textarea class='inp ph-wish' rows='3' maxlength='120'>" + esc(OCC[0][1]()) + "</textarea></label>" +
      "<button type='button' class='btn ph-go2'>" + L("Xem thử trên trời", "Preview", "预览") + "</button>" +
      "<button type='button' class='btn ph-rec'>" + L("🎬 Tạo video để gửi", "🎬 Make a video", "🎬 生成视频") + "</button></div><div class='ph-out' hidden></div>";
    var items = list.map(function (j, i) { return "<button type='button' class='btn' data-i='" + i + "'><b>" + esc(j.title) + "</b><small>" + esc([j.sub, when(j)].filter(Boolean).join(" · ")) + "</small></button>"; }).join("");
    return { title: title, html: "<h1>" + esc(title) + "</h1><div><div class='ph' id='" + id + "'><canvas role='img' aria-label='" + esc(title) + "'></canvas><div class='ph-cap' aria-live='polite'></div><div class='ph-bt'><button type='button' class='ph-snd' aria-label='" + L("Tiếng pháo", "Sound", "声音") + "'>🔇</button><button type='button' class='ph-full' aria-label='" + L("Toàn màn hình", "Full screen", "全屏") + "'>⛶</button></div></div>" +
      "<p class='muted'>" + esc(list.length ? L("Chạm lên trời để bắn pháo. Chạm một tên dưới đây để mừng riêng người đó.", "Tap the sky to launch. Tap a name below to celebrate.", "轻触天空放烟花，点名字单独庆祝。") : L("30 ngày tới chưa có sinh nhật hay ngày lễ nào. Bạn vẫn có thể chạm lên trời để bắn pháo.", "No birthdays or holidays in the next 30 days. You can still tap the sky.", "未来30天暂无喜事，仍可轻触天空放烟花。")) + "</p>" + make + "<div class='card ph-make'><h2>" + L("Màn chào ngày lễ", "Holiday welcome screen", "节日欢迎画面") + "</h2><p class='muted'>" + L("Tự hiện khi mở trang đúng ngày lễ, mỗi máy một lần trong ngày.", "Shows once a day on holidays.", "节日当天首次打开时显示。") + "</p><label>" + L("Chọn dịp để xem thử", "Pick a holiday", "选择节日") + "<select class='inp'>" + Object.keys(LE).map(function (k) { return "<option value='" + k + "'>" + esc(LE[k](new Date().getFullYear())[1]) + "</option>"; }).join("") + "</select></label><button type='button' class='btn ph-try'>" + L("Xem thử màn chào", "Preview", "预览") + "</button></div>" + "<div class='ph-list'>" + items + "</div>" + (list.length ? "<p><a class='btn' href='#thiep'>" + L("Làm thiệp gửi lời chúc", "Make a card", "制作贺卡") + "</a></p>" : "") + "</div>" };
  };
  // Màn chào pháo hoa khi mở trang đúng dịp lễ vui (mỗi máy một lần trong ngày). Ngày giỗ, Vu Lan, Thanh minh không bắn pháo.
  // khoa: [tiêu đề nhỏ, chữ lớn trên trời, lời chúc]
  var LE = {
    tet_duong: function (y) { return [L("Chúc mừng năm mới", "Happy New Year", "新年快乐"), L("Năm Mới " + y, "Happy " + y, "新年快乐"), OCC[4][1]()]; },
    giao_thua: function () { return [L("Đêm giao thừa", "New Year's Eve", "除夕"), L("Giao Thừa", "Lunar Eve", "除夕夜"), L("Tiễn năm cũ, đón năm mới bình an, sum vầy.", "Farewell to the old year, welcome the new.", "辞旧迎新，阖家团圆。")]; },
    tet1: function () { return [L("Chúc mừng năm mới", "Happy New Year", "新年快乐"), L("Xuân Mới", "Lunar New Year", "春节"), OCC[4][1]()]; },
    ram_gieng: function () { return [L("Vui đón", "Celebrating", "喜迎"), L("Nguyên Tiêu", "Lanterns", "元宵节"), L("Rằm tháng Giêng an lành, cả nhà hòa thuận.", "Peace and harmony to the family.", "元宵安康，阖家和睦。")]; },
    gio_to: function () { return [L("Mùng 10 tháng 3, nhớ ơn Vua Hùng", "Hùng Kings' Day", "雄王祭"), L("Giỗ Tổ", "Hùng Kings", "雄王祭"), L("Uống nước nhớ nguồn, đời đời ghi nhớ công ơn tổ tiên.", "Remember the source of the water we drink.", "饮水思源，铭记祖恩。")]; },
    giai_phong: function () { return [L("Mừng ngày lễ", "Holiday", "节日快乐"), L("30 tháng 4", "April 30", "4月30日"), L("Đất nước thống nhất, gia đình sum họp.", "A united country, a family together.", "山河统一，阖家团聚。")]; },
    lao_dong: function () { return [L("Mừng ngày lễ", "Holiday", "节日快乐"), L("Mùng 1/5", "May 1", "5月1日"), L("Chúc cả nhà nghỉ lễ vui vẻ, mạnh khỏe.", "Enjoy the holiday.", "节日愉快，身体健康。")]; },
    quoc_khanh: function () { return [L("Mừng ngày lễ", "Holiday", "节日快乐"), L("Quốc Khánh", "September 2", "国庆节"), L("Mừng Tết Độc lập, chúc cả nhà bình an, hạnh phúc.", "Happy Independence Day.", "国庆快乐，阖家幸福。")]; },
    trung_thu: function () { return [L("Vui đón", "Celebrating", "喜迎"), L("Trung Thu", "Mid-Autumn", "中秋节"), L("Trăng rằm sum vầy, chúc các cháu vui khỏe, ngoan ngoãn.", "A bright moon and a warm reunion.", "月圆人团圆。")]; }
  };
  function leHomNay() {
    try {
      var d = new Date(), dm = [d.getDate(), d.getMonth() + 1, d.getFullYear()];
      var e = GP.io.upcoming(U.view().list, dm, dm).filter(function (x) { return x.loai === "le" && LE[x.khoa]; })[0];
      return e ? e.khoa : null;
    } catch (er) { if (root.console) console.warn(er); return null; }
  }
  function hello(khoa, mo) {
    var now = new Date(), t = LE[khoa](now.getFullYear() + (khoa === "tet_duong" && now.getMonth() === 11 ? 1 : 0)), j = { tet: true, left: 0, head: t[0], say: t[1], title: t[1], wish: t[2], sub: "" };
    var w = document.createElement("div"); w.className = "ph-hello"; w.setAttribute("role", "dialog"); w.setAttribute("aria-modal", "true"); w.setAttribute("aria-label", t[0] + " " + t[1]);
    w.innerHTML = "<div class='ph full'><canvas></canvas><div class='ph-cap'></div><div class='ph-bt'><button type='button' class='ph-snd' aria-label='" + L("Tiếng pháo", "Sound", "声音") + "'>🔇</button><button type='button' class='ph-full' hidden></button></div><button type='button' class='ph-go'>" + (mo ? L("Chạm để vào trang", "Tap to enter", "点击进入") : L("Vào trang gia phả", "Enter", "进入族谱")) + "</button></div>";
    document.body.appendChild(w); var go = w.querySelector(".ph-go"); go.onclick = function () { w.remove(); if (mo && U.startChime) { try { if (localStorage.getItem("gp.snd.start") !== "0") U.startChime(); } catch (e) {} } }; go.focus();
    w.addEventListener("keydown", function (e) { if (e.key === "Escape") w.remove(); });
    start(w.querySelector(".ph"), [j]);
  }
  function greet() {
    var khoa = leHomNay(); if (!khoa) return;
    var d = new Date(), key = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    try { if (localStorage.getItem("gp.phaohoa.chao") === key) return; localStorage.setItem("gp.phaohoa.chao", key); } catch (e) {}
    if (location.hash !== "#phao-hoa") hello(khoa);
  }
  // Trang mở đầu trong dịp lễ, Tết: thay video pháo hoa cũ bằng màn chào mới
  function moDau() {
    var el = document.getElementById("splash"); if (!el) { root.setTimeout(greet, 2500); return; }
    var s = GP.season && GP.season(new Date(), root.location.search), khoa = leHomNay() || (s && s.k === "tet-duong" ? "tet_duong" : s && s.k === "tet-am" ? "tet1" : null);
    if (!khoa) return;
    el.remove(); var d = new Date(); try { localStorage.setItem("gp.phaohoa.chao", d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate()); } catch (e) {}
    hello(khoa, true);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { root.setTimeout(moDau, 0); }); else root.setTimeout(moDau, 0);
  // Nút "Xem thử màn chào" trên trang pháo hoa
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".ph-try"); if (!b) return;
    var s = b.parentNode.querySelector("select"); hello(s.value);
  });
  var g = U.GROUPS.filter(function (x) { return x[0] === "lich"; })[0];
  if (g && !g[2].some(function (x) { return x[0] === "phao-hoa"; })) g[2].splice(2, 0, ["phao-hoa", "nav.phao_hoa"]);
})(typeof window !== "undefined" ? window : globalThis);
/*END:phaohoa*/
