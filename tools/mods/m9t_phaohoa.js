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
        if (e.loai === "le" && ["tet1", "tet_duong", "trung_thu", "giao_thua", "ram_gieng"].indexOf(e.khoa) >= 0 && !seenLe[e.khoa]) { seenLe[e.khoa] = 1; var nm = U.t("le." + e.khoa); out.push({ left: left, date: e.ngay, say: nm.length > 14 ? nm.split(/\s+/).slice(-2).join(" ") : nm, title: nm, sub: L("Ngày lễ", "Holiday", "节日"), head: L("Vui đón", "Celebrating", "喜迎") }); }
      });
      var y = t0.getFullYear();
      view.list.forEach(function (p) { if (p.con_song !== false && p.sinh && +p.sinh.nam >= y - 1) out.push({ left: 99, say: U.nameOf(p.id).split(/\s+/).slice(-2).join(" "), title: U.nameOf(p.id), sub: L("Thành viên mới của dòng họ", "New family member", "家族新成员"), head: L("Chào mừng bé", "Welcome", "欢迎宝宝") }); });
    } catch (er) { if (root.console) console.warn(er); }
    return out.sort(function (a, b) { return a.left - b.left; });
  }
  function when(j) { return j.left === 99 ? "" : j.left === 0 ? L("Hôm nay", "Today", "今天") : L("Còn " + j.left + " ngày", "In " + j.left + " days", j.left + "天后") + " (" + j.date[0] + "/" + j.date[1] + ")"; }
  var COL = [[45, 100], [350, 95], [195, 95], [130, 80], [285, 90], [18, 100], [55, 100]];
  function start(box, list) {
    var cv = box.querySelector("canvas"), c = cv.getContext("2d"), cap = box.querySelector(".ph-cap");
    var still = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var seq2 = 0, flash = null, W = 0, H = 0, D = 1, rockets = [], dots = [], letters = [], cur = null, idx = 0, auto = 0, ac = null, sound = false;
    var bg = document.createElement("canvas"), stars = [];
    function size() {
      var r = box.getBoundingClientRect(); W = Math.round(r.width); H = Math.round(r.height); D = Math.min(root.devicePixelRatio || 1, 2); cv.width = W * D; cv.height = H * D; c.setTransform(D, 0, 0, D, 0, 0);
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
      var flt = ac.createBiquadFilter(); flt.type = "lowpass"; flt.frequency.value = f || 700; var gn = ac.createGain(); gn.gain.value = .35; n.buffer = b; n.connect(flt); flt.connect(gn); gn.connect(ac.destination); n.start();
    }
    function launch(x, y) { var k = COL[Math.random() * COL.length | 0]; rockets.push({ x: W * (.5 + (Math.random() - .5) * .3), y: H - 30, tx: x, ty: y, t: 0, h: k[0], s: k[1] }); }
    function burst(x, y, h, s) {
      var joy = cur && cur.left !== 99, n = still ? 40 : 130, kind = (seq2++ % 5), sp = Math.min(W, H) / 112;
      flash = { x: x, y: y, h: h, a: 1 };
      for (var i = 0; i < n; i++) {
        var a = i / n * 6.283, v = sp * (.25 + Math.random() * .85), vx, vy, g = .03, dk = .009 + Math.random() * .011, col = h;
        if (kind === 0) { v = i % 3 ? sp : sp * .55; if (!(i % 3)) col = (h + 150) % 360; }           // hai vòng đồng tâm
        vx = Math.cos(a) * v; vy = Math.sin(a) * v;
        if (kind === 1) { col = 42; g = .045; dk = .005 + Math.random() * .004; vx *= .8; vy *= .8; } // liễu vàng rủ
        if (kind === 2 && joy) { var hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); vx = hx / 16 * sp; vy = hy / 16 * sp; col = 345; g = .012; } // trái tim
        if (kind === 3 && i % 2) col = (h + 60) % 360;
        dots.push({ x: x, y: y, px: x, py: y, vx: vx, vy: vy, g: g, life: 1, dk: dk, h: col, s: s, tw: kind === 4 || i % 7 === 0 });
      }
      boom(500 + Math.random() * 500);
    }
    // tên viết bằng các đốm sáng
    function write(text) {
      var o = document.createElement("canvas"); o.width = W; o.height = 160; var g = o.getContext("2d"), fs = 60;
      do { g.font = "800 " + fs + "px system-ui,sans-serif"; fs -= 3; } while (g.measureText(text).width > W - 36 && fs > 20);
      g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff"; g.fillText(text, W / 2, 80);
      var d = g.getImageData(0, 0, W, 160).data, step = fs > 36 ? 4 : 3, top = H * .36 - 80, now = performance.now(); letters = [];
      for (var y = 0; y < 160; y += step) for (var x = 0; x < W; x += step) if (d[(y * W + x) * 4 + 3] > 140) letters.push({ tx: x, ty: y + top, x: W / 2, y: H * .36, t0: now + Math.random() * 250, ph: Math.random() * 6.28, h: 30 + 30 * x / W });
    }
    function celebrate(j) {
      cur = j; cap.innerHTML = "<small>" + esc(j.head) + "</small><b>" + esc(j.title) + "</b><small>" + esc([j.sub, when(j)].filter(Boolean).join(" · ")) + "</small>";
      letters = []; for (var i = 0; i < 4; i++) setTimeout(launch, i * 260, W * (.16 + .68 * Math.random()), H * (.12 + .4 * Math.random()));
      setTimeout(function () { if (cv.isConnected && cur === j) write(j.say); }, 1100); auto = performance.now() + 8000;
    }
    var last = 0, amb = 0;
    function frame(ts) {
      if (!cv.isConnected) { root.removeEventListener("resize", size); if (ac) ac.close(); return; }
      root.requestAnimationFrame(frame); var dt = Math.min(3, (ts - (last || ts)) / 16.7); last = ts;
      c.globalCompositeOperation = "source-over"; c.globalAlpha = 1 - Math.pow(.8, dt); c.drawImage(bg, 0, 0, W, H); c.globalAlpha = 1; c.globalCompositeOperation = "lighter";
      rockets = rockets.filter(function (r) { r.t += .022 * dt; var e = 1 - Math.pow(1 - Math.min(1, r.t), 2), x = r.x + (r.tx - r.x) * e, y = r.y + (r.ty - r.y) * e; c.fillStyle = "#ffe9b0"; c.beginPath(); c.arc(x, y, 2.2, 0, 6.283); c.fill(); if (r.t >= 1) { burst(r.tx, r.ty, r.h, r.s); return false; } return true; });
      dots = dots.filter(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= Math.pow(.975, dt); p.vy = p.vy * Math.pow(.975, dt) + p.g * dt; p.life -= p.dk * dt; if (p.life <= 0) return false; var al = p.tw && p.life < .6 ? (Math.random() < .5 ? 0 : 1) * p.life * 1.4 : p.life; c.strokeStyle = "hsla(" + p.h + "," + p.s + "%," + (55 + 25 * p.life) + "%," + al + ")"; c.lineWidth = 1 + 2.2 * p.life; c.lineCap = "round"; c.beginPath(); c.moveTo(p.px, p.py); c.lineTo(p.x, p.y); c.stroke(); p.px = p.x; p.py = p.y; return true; });
      if (flash) { var fg = c.createRadialGradient(flash.x, flash.y, 0, flash.x, flash.y, 120); fg.addColorStop(0, "hsla(" + flash.h + ",100%,75%," + .32 * flash.a + ")"); fg.addColorStop(1, "hsla(" + flash.h + ",100%,60%,0)"); c.fillStyle = fg; c.fillRect(flash.x - 120, flash.y - 120, 240, 240); flash.a -= .09 * dt; if (flash.a <= 0) flash = null; }
      // bóng pháo trên mặt nước
      var wy = H - 40; c.save(); c.globalAlpha = .16 * Math.min(1, dt); dots.forEach(function (p) { var ry = wy + (H - 74 - p.y) * .07; if (ry > wy - 6 && ry < H) { c.fillStyle = "hsl(" + p.h + ",90%,65%)"; c.fillRect(p.x + Math.sin(ts / 140 + ry) * 3 - 4, ry, 8, 1.6); } }); c.restore();
      letters.forEach(function (p) { if (ts < p.t0) return; var k = Math.min(1, (ts - p.t0) / 900), e = 1 - Math.pow(1 - k, 3), x = p.x + (p.tx - p.x) * e, y = p.y + (p.ty - p.y) * e, a = .5 + .25 * Math.sin(ts / 190 + p.ph); c.fillStyle = "hsla(" + p.h + ",100%,70%," + a + ")"; c.fillRect(x - 1.2, y - 1.2, 2.6, 2.6); });
      if (!still && ts > amb) { amb = ts + 900 + Math.random() * 900; launch(W * (.1 + .8 * Math.random()), H * (.08 + .22 * Math.random())); }
      if (list.length > 1 && auto && ts > auto) { idx = (idx + 1) % list.length; celebrate(list[idx]); }
    }
    cv.onclick = function (e) { var r = cv.getBoundingClientRect(); launch(e.clientX - r.left, e.clientY - r.top); };
    var chips = box.parentNode.querySelectorAll(".ph-list button"); Array.prototype.forEach.call(chips, function (b) { b.onclick = function () { idx = +b.getAttribute("data-i"); celebrate(list[idx]); box.scrollIntoView({ block: "center", behavior: "smooth" }); }; });
    box.querySelector(".ph-full").onclick = function () { box.classList.toggle("full"); size(); if (cur) write(cur.say); };
    box.querySelector(".ph-snd").onclick = function () { sound = !sound; if (sound && !ac) { var A = root.AudioContext || root.webkitAudioContext; if (A) ac = new A(); } if (ac && sound) ac.resume(); this.textContent = sound ? "🔊" : "🔇"; };
    root.addEventListener("resize", size); size(); root.requestAnimationFrame(frame);
    celebrate(list[0] || { left: 99, head: L("Chúc", "Wishing", "祝"), title: L("Cả nhà an khang", "Peace to all", "阖家安康"), sub: "", say: L("An Khang", "Joy", "安康") });
    if (!list.length) cap.querySelector("small:last-child").textContent = "";
  }
  var seq = 0;
  P["phao-hoa"] = function () {
    var id = "ph-" + (++seq), list = joys(), title = L("Pháo hoa ngày vui", "Fireworks", "喜庆烟花");
    var tries = 0; (function wait() { var el = document.getElementById(id); if (el) return start(el, list); if (++tries < 60) root.setTimeout(wait, 30); })();
    var items = list.map(function (j, i) { return "<button type='button' class='btn' data-i='" + i + "'><b>" + esc(j.title) + "</b><small>" + esc([j.sub, when(j)].filter(Boolean).join(" · ")) + "</small></button>"; }).join("");
    return { title: title, html: "<h1>" + esc(title) + "</h1><div><div class='ph' id='" + id + "'><canvas role='img' aria-label='" + esc(title) + "'></canvas><div class='ph-cap' aria-live='polite'></div><div class='ph-bt'><button type='button' class='ph-snd' aria-label='" + L("Tiếng pháo", "Sound", "声音") + "'>🔇</button><button type='button' class='ph-full' aria-label='" + L("Toàn màn hình", "Full screen", "全屏") + "'>⛶</button></div></div>" +
      "<p class='muted'>" + esc(list.length ? L("Chạm lên trời để bắn pháo. Chạm một tên dưới đây để mừng riêng người đó.", "Tap the sky to launch. Tap a name below to celebrate.", "轻触天空放烟花，点名字单独庆祝。") : L("30 ngày tới chưa có sinh nhật hay ngày lễ nào. Bạn vẫn có thể chạm lên trời để bắn pháo.", "No birthdays or holidays in the next 30 days. You can still tap the sky.", "未来30天暂无喜事，仍可轻触天空放烟花。")) + "</p><div class='ph-list'>" + items + "</div>" + (list.length ? "<p><a class='btn' href='#thiep'>" + L("Làm thiệp gửi lời chúc", "Make a card", "制作贺卡") + "</a></p>" : "") + "</div>" };
  };
  var g = U.GROUPS.filter(function (x) { return x[0] === "lich"; })[0];
  if (g && !g[2].some(function (x) { return x[0] === "phao-hoa"; })) g[2].splice(2, 0, ["phao-hoa", "nav.phao_hoa"]);
})(typeof window !== "undefined" ? window : globalThis);
/*END:phaohoa*/
