/*MOD:hoadang*/
// Đêm hoa đăng: mỗi người đã khuất là một ngọn đèn sen trên sông; ai sắp giỗ thì đèn to, sáng và ở gần
(function (root) {
  "use strict";
  var GP = root.GP, U = GP && GP.ui; if (!U || !U.pages) return;
  var P = U.pages, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})["nav.hoa_dang"] = ["Đêm hoa đăng", "Lantern night", "河灯之夜"][i]; });
  function memorials() {
    var soon = {};
    try {
      var t0 = new Date(), t1 = new Date(t0.getTime() + 30 * 864e5), dm = function (d) { return [d.getDate(), d.getMonth() + 1, d.getFullYear()]; }, jd = GP.lunar.jdFromDate;
      GP.io.upcoming(U.view().list, dm(t0), dm(t1)).forEach(function (e) { if (e.loai !== "gio") return; var n = jd.apply(null, e.ngay) - jd.apply(null, dm(t0)); if (!soon[e.id] || n < soon[e.id].left) soon[e.id] = { left: n, date: e.ngay }; });
    } catch (er) { if (root.console) console.warn(er); }
    return U.view().list.filter(function (p) { return p.con_song === false; }).map(function (p) {
      var b = p.sinh && p.sinh.nam, d = p.mat && p.mat.nam;
      return { id: p.id, name: U.nameOf(p.id), years: b || d ? (b || "?") + "–" + (d || "?") : "", mat: p.level === "full" && p.mat && U.dateTxt ? U.dateTxt(p.mat) : "", soon: soon[p.id] };
    });
  }
  var released = [];   // id những đèn đã thả trong phiên này, để đổi trang quay lại vẫn còn trên sông
  var SPOTS = [[.5, .66], [.27, .54], [.73, .58], [.39, .8], [.64, .84], [.16, .72], [.85, .74], [.52, .44]];
  function fold(v) { return String(v).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase(); }
  function canvas(w, h) { var k = document.createElement("canvas"); k.width = Math.max(1, Math.round(w)); k.height = Math.max(1, Math.round(h)); return k; }
  // đèn sen vẽ sẵn một lần: đài lá, ba lớp cánh, lõi sáng
  function lotusSprite(outer, mid, tip) {
    var k = canvas(240, 170), g = k.getContext("2d"); g.translate(120, 126);
    function petal(a, w, h, c0, c1, dy) {
      g.save(); g.translate(0, dy || 0); g.rotate(a);
      var f = g.createLinearGradient(0, 0, 0, -h); f.addColorStop(0, c0); f.addColorStop(.55, c1); f.addColorStop(1, tip);
      g.fillStyle = f; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-w * 1.25, -h * .2, -w * .8, -h * .72, 0, -h); g.bezierCurveTo(w * .8, -h * .72, w * 1.25, -h * .2, 0, 0); g.fill();
      g.strokeStyle = "rgba(255,244,214,.55)"; g.lineWidth = 1.2; g.stroke();
      g.strokeStyle = "rgba(255,240,200,.28)"; g.beginPath(); g.moveTo(0, -6); g.quadraticCurveTo(w * .12, -h * .5, 0, -h * .9); g.stroke(); g.restore();
    }
    var pad = g.createRadialGradient(0, 8, 4, 0, 8, 104); pad.addColorStop(0, "#c8a24c"); pad.addColorStop(.35, "#2f7a58"); pad.addColorStop(1, "#0d3d34");
    g.fillStyle = pad; g.beginPath(); g.ellipse(0, 12, 104, 27, 0, .22, 6.06); g.lineTo(0, 12); g.fill();
    [-1.32, 1.32, -.96, .96].forEach(function (a) { petal(a, 25, Math.abs(a) > 1.1 ? 88 : 96, "#ffcf8a", outer, 6); });
    [-.6, .6, -.22, .22].forEach(function (a) { petal(a, 25, Math.abs(a) > .4 ? 98 : 104, "#ffe6ae", mid, 2); });
    var core = g.createRadialGradient(0, -38, 2, 0, -38, 62); core.addColorStop(0, "rgba(255,250,215,.95)"); core.addColorStop(1, "rgba(255,196,90,0)");
    g.fillStyle = core; g.beginPath(); g.arc(0, -38, 62, 0, 6.283); g.fill();
    [-1.12, 1.12, -.7, .7, -.28, .28, 0].forEach(function (a) { petal(a, 24, Math.abs(a) > .9 ? 54 : Math.abs(a) > .5 ? 50 : 42, "#fff3cf", mid, 14); });
    return k;
  }
  function start(box) {
    var all = memorials(), byId = {}; all.forEach(function (m) { byId[m.id] = m; });
    var cv = box.querySelector("canvas"), c = cv.getContext("2d"), card = box.querySelector(".hd-card"), toast = box.querySelector(".hd-toast");
    var still = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    all.sort(function (a, b) { return (a.soon ? a.soon.left : 99) - (b.soon ? b.soon.left : 99); });
    var lamps = [];
    function addLamp(m, i) { var z = m.soon ? .6 + .3 * rnd() : .04 + .9 * ((i * .618) % 1); var l = { m: m, z: z, x: rnd(), ph: rnd() * 6.28, v: .0025 + .006 * z, rel: null }; lamps.push(l); return l; }
    var W = 0, H = 0, D = 1, hz = 0, S = 1, sel = null, hit = [], rip = [], bg = null, toastT = 0;
    // màn hình hẹp thì ít đèn hơn cho thoáng
    all.slice(0, box.clientWidth < 600 ? 14 : 28).forEach(addLamp);
    var stars = []; for (var s = 0; s < 150; s++) stars.push([rnd(), rnd() * rnd(), rnd() * 6.28, .5 + rnd() * 1.2]);
    var fly = []; for (var k = 0; k < 11; k++) fly.push([rnd(), rnd(), .35 + rnd() * .65, rnd() * 6.28]);
    var waves = []; for (var w = 0; w < 130; w++) waves.push([rnd(), Math.pow(rnd(), 1.4), rnd() * 6.28, rnd()]);
    var glow = canvas(128, 128);
    (function () { var g = glow.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,206,120,.8)"); r.addColorStop(.3, "rgba(255,150,60,.3)"); r.addColorStop(1, "rgba(255,110,40,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); })();
    var pink = lotusSprite("#c93d6b", "#f2748c", "#ffb3bd"), gold = lotusSprite("#d9772b", "#ffb94f", "#ffe59a"), rose = lotusSprite("#8f4fb4", "#d58bd8", "#f6c6ee");
    function halo(g, x, y, r, a) { g.save(); g.globalAlpha = a; g.globalCompositeOperation = "lighter"; g.drawImage(glow, x - r, y - r, r * 2, r * 2); g.restore(); }
    // mái đình cong
    function roof(g, x, y, w, h) { g.beginPath(); g.moveTo(x - w * .62, y - h * .18); g.quadraticCurveTo(x - w * .4, y - h * .12, x - w * .26, y - h); g.lineTo(x + w * .26, y - h); g.quadraticCurveTo(x + w * .4, y - h * .12, x + w * .62, y - h * .18); g.quadraticCurveTo(x + w * .42, y + h * .12, x + w * .34, y); g.lineTo(x - w * .34, y); g.quadraticCurveTo(x - w * .42, y + h * .12, x - w * .62, y - h * .18); g.fill(); }
    function paintBg() {
      bg = canvas(W * D, H * D); var g = bg.getContext("2d"); g.setTransform(D, 0, 0, D, 0, 0);
      var f = g.createLinearGradient(0, 0, 0, hz); f.addColorStop(0, "#040b22"); f.addColorStop(.55, "#122a55"); f.addColorStop(.86, "#3d4373"); f.addColorStop(1, "#8a6578"); g.fillStyle = f; g.fillRect(0, 0, W, hz);
      var mx = W * .76, my = hz * .34, mr = Math.max(20, Math.min(W, H) * .05);
      halo(g, mx, my, mr * 5, .35);
      f = g.createRadialGradient(mx - mr * .35, my - mr * .35, 1, mx, my, mr); f.addColorStop(0, "#fffdf0"); f.addColorStop(1, "#f2d99a"); g.fillStyle = f; g.beginPath(); g.arc(mx, my, mr, 0, 6.283); g.fill();
      g.fillStyle = "rgba(190,160,100,.22)"; [[-.25, .1, .26], [.3, -.2, .17], [.2, .38, .13]].forEach(function (a) { g.beginPath(); g.arc(mx + a[0] * mr, my + a[1] * mr, a[2] * mr, 0, 6.283); g.fill(); });
      [["#2c355f", .6, 1.7], ["#1b2547", .36, 4.1]].forEach(function (m) { g.fillStyle = m[0]; g.beginPath(); g.moveTo(0, hz); for (var x = 0; x <= W + 8; x += 8) { var u = x / W; g.lineTo(x, hz - hz * m[1] * (.5 + .28 * Math.sin(u * 5 + m[2]) + .14 * Math.sin(u * 11 + m[2] * 2) + .05 * Math.sin(u * 37))); } g.lineTo(W, hz); g.fill(); });
      // sương chân núi
      f = g.createLinearGradient(0, hz * .68, 0, hz); f.addColorStop(0, "rgba(190,170,200,0)"); f.addColorStop(1, "rgba(200,165,180,.28)"); g.fillStyle = f; g.fillRect(0, hz * .68, W, hz * .32);
      // bờ xa: lũy tre, cây đa, đình làng
      var u = Math.max(.6, Math.min(1.5, W / 700)); g.fillStyle = "#0a1128";
      for (var x = -10; x < W + 10; x += 9 * u) { var r = (6 + 9 * rnd()) * u; g.beginPath(); g.ellipse(x, hz - 2, r, r * (.7 + rnd() * .5), 0, 0, 6.283); g.fill(); }
      g.strokeStyle = "#0a1128"; g.lineWidth = 1.6 * u;
      [.03, .06, .09, .91, .95, .98].forEach(function (p) { var bx = W * p, h = (34 + 22 * rnd()) * u, lean = (p < .5 ? 1 : -1) * 14 * u; g.beginPath(); g.moveTo(bx, hz); g.quadraticCurveTo(bx, hz - h * .7, bx + lean, hz - h); g.stroke(); for (var i = 0; i < 16; i++) { var q = .35 + .65 * rnd(); g.beginPath(); g.ellipse(bx + lean * q * q + (rnd() - .5) * 16 * u, hz - h * q, 6 * u, 1.6 * u, (rnd() - .5) * 1.6, 0, 6.283); g.fill(); } });
      var tx = W * .17; for (var b = 0; b < 26; b++) { g.beginPath(); g.arc(tx + (rnd() - .5) * 66 * u, hz - 24 * u - rnd() * 22 * u, (8 + rnd() * 9) * u, 0, 6.283); g.fill(); } g.fillRect(tx - 7 * u, hz - 28 * u, 14 * u, 28 * u);
      var dx = W * .52, dw = 92 * u; g.fillRect(dx - dw * .38, hz - 20 * u, dw * .76, 20 * u); roof(g, dx, hz - 19 * u, dw, 17 * u); g.fillRect(dx - dw * .2, hz - 44 * u, dw * .4, 10 * u); roof(g, dx, hz - 43 * u, dw * .62, 13 * u);
      for (var d = -2; d <= 2; d++) { var wx = dx + d * dw * .13; halo(g, wx, hz - 9 * u, 11 * u, .85); g.fillStyle = "#ffc86e"; g.fillRect(wx - 2.4 * u, hz - 14 * u, 4.8 * u, 10 * u); }
      // mặt sông
      f = g.createLinearGradient(0, hz, 0, H); f.addColorStop(0, "#4b466c"); f.addColorStop(.12, "#1d3158"); f.addColorStop(.55, "#0b1d3b"); f.addColorStop(1, "#030a1a"); g.fillStyle = f; g.fillRect(0, hz, W, H - hz);
      g.save(); g.globalAlpha = .38; g.fillStyle = "#050a1c"; g.fillRect(dx - dw * .36, hz, dw * .72, 14 * u); g.beginPath(); g.ellipse(tx, hz, 40 * u, 26 * u, 0, 0, 3.1416); g.fill(); g.restore();
      for (var e = -2; e <= 2; e++) { g.fillStyle = "rgba(255,190,100,.22)"; g.fillRect(dx + e * dw * .13 - 1.5 * u, hz + 4, 3 * u, 26 * u); }
    }
    function size() { var r = box.getBoundingClientRect(); D = Math.min(root.devicePixelRatio || 1, 2); W = r.width; H = r.height; hz = H * .33; S = Math.max(.72, Math.min(1.35, W / 760)); cv.width = W * D; cv.height = H * D; c.setTransform(D, 0, 0, D, 0, 0); var keep = seed; seed = 11; paintBg(); seed = keep; }
    function scene(t) {
      c.drawImage(bg, 0, 0, W, H);
      c.fillStyle = "#fff"; stars.forEach(function (s) { c.globalAlpha = (.2 + .6 * Math.abs(Math.sin(t * .6 + s[2]))) * (1 - s[1]); c.fillRect(s[0] * W, s[1] * hz * .72, s[3], s[3]); }); c.globalAlpha = 1;
      // đèn trời
      fly.forEach(function (s) { var q = ((s[1] - t * .004 * s[2]) % 1 + 1) % 1, y = q * hz * .88, x = s[0] * W + Math.sin(t * .25 + s[3]) * 14, r = 5.5 * s[2]; c.globalAlpha = Math.min(1, q * 4, (1 - q) * 6); halo(c, x, y, r * 4.5, .6 * c.globalAlpha); c.fillStyle = "#ffb45c"; c.beginPath(); c.moveTo(x - r * .55, y - r); c.quadraticCurveTo(x, y - r * 1.5, x + r * .55, y - r); c.lineTo(x + r * .75, y + r * .7); c.lineTo(x - r * .75, y + r * .7); c.fill(); });
      c.globalAlpha = 1;
      var mx = W * .76, wh = H - hz;
      waves.forEach(function (v) { var y = hz + 3 + v[1] * wh, len = (10 + 46 * v[1]) * (.6 + v[3]), x = ((v[0] * (W + 200) + t * (3 + 9 * v[1])) % (W + 200)) - 100, a = .05 + .09 * Math.abs(Math.sin(t * .9 + v[2])); c.fillStyle = "rgba(165,200,255," + a.toFixed(3) + ")"; c.fillRect(x, y, len, .6 + v[1] * 1.2); });
      for (var j = 0; j < 30; j++) { var q = j / 30, ww = (8 + 46 * q) * (.35 + .65 * Math.abs(Math.sin(t * 1.1 + j * 1.7))); c.fillStyle = "rgba(255,232,170," + (.4 * (1 - q)).toFixed(3) + ")"; c.fillRect(mx - ww / 2 + Math.sin(t * .8 + j) * (2 + q * 9), hz + 4 + q * wh * .72, ww, 1.2 + q * 1.4); }
    }
    function yOf(z) { return hz + 26 + Math.pow(z, 1.3) * (H - hz - 70); }
    function sOf(z) { return (.2 + z * .5) * S; }
    function lotus(p, t) {
      var l = p.l, x = p.x, y = p.y, sc = p.s, lit = !!l.rel, spr = lit ? gold : l.m.soon ? gold : l.ph > 4.4 ? rose : pink, fl = .92 + .08 * Math.sin(t * 6 + l.ph) * Math.sin(t * 2.3 + l.ph);
      var W0 = 240 * sc, H0 = 170 * sc;
      // bóng sáng và ảnh phản chiếu gợn theo sóng
      c.save(); c.globalCompositeOperation = "lighter"; c.globalAlpha = .42 * fl; c.drawImage(glow, x - 150 * sc, y - 26 * sc, 300 * sc, 74 * sc); c.restore();
      c.save(); for (var i = 0; i < 9; i++) { var sh = 170 / 9 * .62; c.globalAlpha = .3 * (1 - i / 9); c.drawImage(spr, 0, 118 - (i + 1) * sh * .95, 240, sh, x - W0 / 2 + Math.sin(t * 2.2 + i * .9 + l.ph) * (1 + i * .55) * sc * 5, y + (14 + i * 11) * sc, W0, 7.5 * sc); } c.restore();
      halo(c, x, y - 46 * sc, (sel === l.m || lit || l.m.soon ? 172 : 124) * sc * fl, .75);
      c.drawImage(spr, x - W0 / 2, y - 126 * sc, W0, H0);
      // ngọn nến
      var fy = y - 40 * sc, fh = 40 * sc * fl, sway = Math.sin(t * 3.3 + l.ph) * 3 * sc;
      halo(c, x, fy - fh * .5, 34 * sc, .95);
      c.fillStyle = "#fffbe4"; c.beginPath(); c.moveTo(x + sway, fy - fh); c.bezierCurveTo(x + 9 * sc, fy - fh * .45, x + 9 * sc, fy, x, fy); c.bezierCurveTo(x - 9 * sc, fy, x - 9 * sc, fy - fh * .45, x + sway, fy - fh); c.fill();
    }
    function short(m) { return m.name.split(/\s+/).slice(-3).join(" "); }
    function label(x, y, text, strong, rects) {
      c.font = (strong ? "600 14px " : "500 12px ") + "Georgia,'Times New Roman',serif"; var w = c.measureText(text).width + 18, h = strong ? 24 : 20, x0 = Math.max(6, Math.min(W - w - 6, x - w / 2));
      y = Math.min(y, H - h - 4);
      if (!strong) for (var i = 0; i < rects.length; i++) { var r = rects[i]; if (x0 < r[0] + r[2] + 4 && x0 + w + 4 > r[0] && y < r[1] + r[3] && y + h > r[1]) return; }
      rects.push([x0, y, w, h]); c.beginPath(); if (c.roundRect) c.roundRect(x0, y, w, h, h / 2); else c.rect(x0, y, w, h);
      c.fillStyle = strong ? "rgba(70,34,10,.88)" : "rgba(4,10,28,.55)"; c.fill(); if (strong) { c.strokeStyle = "rgba(255,214,130,.85)"; c.lineWidth = 1; c.stroke(); }
      c.fillStyle = strong ? "#ffe8ac" : "#eee6d2"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, x0 + w / 2, y + h / 2 + .5);
    }
    var ease = function (a) { return a < .5 ? 2 * a * a : 1 - Math.pow(-2 * a + 2, 2) / 2; };
    function place(l, t, ts) {
      var x, z = l.z;
      if (l.rel) {
        var a = still ? 1 : Math.max(0, Math.min(1, (ts - l.rel.t0) / 16000)), k = ease(a), sp = l.rel.spot;
        x = .5 + (sp[0] - .5) * k + Math.sin(a * 6) * .06 * (1 - a) + Math.sin(t * .18 + l.ph) * .025 * a; z = 1.08 + (sp[1] - 1.08) * k;
        if (a < 1 && ts - l.rel.rip > 900) { l.rel.rip = ts; rip.push({ x: x * W, y: yOf(z), t0: ts, s: sOf(z) }); }
      } else {
        x = ((l.x + t * l.v) % 1.2 + 1.2) % 1.2 - .1;
        // đèn đang trôi lượn tránh chỗ đèn đã thả để không che nhau
        lamps.forEach(function (o) {
          if (!o.rel) return; var sp = o.rel.spot, dx = Math.abs(x - sp[0]), reach = W < 600 ? .36 : .2; if (dx >= reach) return;
          var need = .34 * Math.min(1, 1.6 * (1 - dx / reach)) * (still ? 1 : Math.max(0, Math.min(1, (ts - o.rel.t0) / 16000))), dz = z - sp[1], side = dz < 0 ? -1 : 1;
          if (sp[1] + side * need > 1 || sp[1] + side * need < 0) side = -side;
          if (Math.abs(dz) < need) z = sp[1] + side * need;
        });
      }
      return { l: l, x: x * W, y: yOf(z) + Math.sin(t * 1.2 + l.ph) * 2.5 * z, s: sOf(z) * (l.rel ? 1.25 : l.m.soon ? 1.18 : 1) };
    }
    var last = 0;
    function frame(ts) {
      if (!cv.isConnected) { root.removeEventListener("resize", size); return; }
      root.requestAnimationFrame(frame); if (ts - last < 32) return; last = ts;
      if (Math.abs(box.clientWidth - W) > 2 || Math.abs(box.clientHeight - H) > 2) size();
      var t = still ? 0 : ts / 1000; scene(t); hit = [];
      var pos = lamps.map(function (l) { return place(l, t, ts); }).sort(function (a, b) { return a.y - b.y; });
      rip = rip.filter(function (r) { var a = (ts - r.t0) / 3200; if (a > 1) return false; c.strokeStyle = "rgba(255,214,140," + (.45 * (1 - a)).toFixed(3) + ")"; c.lineWidth = 1.3; c.beginPath(); c.ellipse(r.x, r.y + 8 * r.s, (60 + 190 * a) * r.s, (14 + 44 * a) * r.s, 0, 0, 6.283); c.stroke(); return true; });
      pos.forEach(function (p) { lotus(p, t); hit.push({ x: p.x, y: p.y - 40 * p.s, r: Math.max(24, 80 * p.s), m: p.l.m }); });
      var rects = [], rank = function (p) { return sel === p.l.m ? 0 : p.l.rel ? 1 : p.l.m.soon ? 2 : 3; };
      pos.slice().sort(function (a, b) { return rank(a) - rank(b) || b.y - a.y; }).forEach(function (p) {
        var k = rank(p); if (k === 3 && p.l.z < .42) return; label(p.x, p.y + 30 * p.s, short(p.l.m), k < 3, rects);
      });
      var mist = c.createLinearGradient(0, hz - 14, 0, hz + 40); mist.addColorStop(0, "rgba(180,170,215,0)"); mist.addColorStop(.35, "rgba(180,170,215," + (.1 + .04 * Math.sin(t * .4)).toFixed(3) + ")"); mist.addColorStop(1, "rgba(180,170,215,0)"); c.fillStyle = mist; c.fillRect(0, hz - 14, W, 54);
    }
    function find(m) { return lamps.filter(function (l) { return l.m === m; })[0]; }
    function say(text) { toast.textContent = text; toast.classList.add("on"); root.clearTimeout(toastT); toastT = root.setTimeout(function () { toast.classList.remove("on"); }, 4500); }
    // thả đèn: đưa chính ngọn đèn của người đó về bờ gần rồi cho trôi ra, sau đó ở lại trên sông
    function release(m, quiet) {
      var l = find(m) || addLamp(m, lamps.length), at = released.indexOf(m.id);
      if (at < 0) at = released.push(m.id) - 1;
      l.rel = { t0: quiet ? -1e9 : root.performance.now(), rip: 0, spot: SPOTS[at % SPOTS.length] };
    }
    function show(m) {
      sel = m; if (!m) { card.hidden = true; return; }
      var line = [m.years, m.mat ? L("Mất: ", "Died: ", "卒：") + m.mat : ""].filter(Boolean).join(" · ");
      card.innerHTML = "<b>" + esc(m.name) + "</b>" + (line ? "<small>" + esc(line) + "</small>" : "") +
        (m.soon ? "<small class='hd-soon'>" + esc((m.soon.left > 0 ? L("Giỗ sau " + m.soon.left + " ngày", "Memorial in " + m.soon.left + " days", m.soon.left + "天后忌日") : L("Giỗ hôm nay", "Memorial today", "今天忌日")) + " (" + m.soon.date[0] + "/" + m.soon.date[1] + ")") + "</small>" : "") +
        "<div class='hd-bt'><button type='button' class='btn hd-tha'>" + L("Thả đèn tưởng nhớ", "Float a lantern", "放河灯") + "</button><a class='btn' href='#nguoi-" + esc(m.id) + "'>" + L("Hồ sơ", "Profile", "档案") + "</a><button type='button' class='btn hd-x' aria-label='" + L("Đóng", "Close", "关闭") + "'>✕</button></div>";
      card.hidden = false;
      card.querySelector(".hd-x").onclick = function () { show(null); };
      card.querySelector(".hd-tha").onclick = function () { release(m); card.hidden = true; say(L("Đã thả đèn tưởng nhớ ", "Lantern floated for ", "已为其放灯：") + m.name); };
    }
    cv.onclick = function (e) { var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, best = null, bd = 1e9; hit.forEach(function (h) { var d = Math.hypot(h.x - x, h.y - y); if (d < h.r && d < bd) { bd = d; best = h; } }); show(best && best.m); };
    var q = box.parentNode.querySelector(".hd-find"), res = box.parentNode.querySelector(".hd-res");
    q.oninput = function () {
      var words = fold(q.value).split(/\s+/).filter(Boolean);
      var found = words.length ? all.filter(function (m) { var n = fold(m.name + " " + m.years); return words.every(function (w) { return n.indexOf(w) >= 0; }); }) : [];
      res.innerHTML = found.slice(0, 20).map(function (m) { return "<button type='button' data-id='" + esc(m.id) + "'><b>" + esc(m.name) + "</b><small>" + esc(m.years) + "</small></button>"; }).join("") + (words.length && !found.length ? "<p class='muted'>" + esc(L("Không tìm thấy người này.", "No match.", "未找到。")) + "</p>" : found.length > 20 ? "<p class='muted'>" + esc(L("Còn " + (found.length - 20) + " người, gõ thêm để thu hẹp.", (found.length - 20) + " more, keep typing.", "还有" + (found.length - 20) + "人，请继续输入。")) + "</p>" : "");
      res.hidden = !words.length;
    };
    res.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; var m = byId[b.getAttribute("data-id")]; res.hidden = true; q.value = ""; q.blur(); show(m); box.scrollIntoView({ block: "nearest" }); };
    box.querySelector(".hd-full").onclick = function () { box.classList.toggle("full"); size(); };
    released.forEach(function (id) { if (byId[id]) release(byId[id], true); });
    root.addEventListener("resize", size); size(); root.requestAnimationFrame(frame);
  }
  var seq = 0;
  P["hoa-dang"] = function () {
    var id = "hd-" + (++seq), list = memorials(), title = L("Đêm hoa đăng", "Lantern night", "河灯之夜");
    var tries = 0; (function wait() { var el = document.getElementById(id); if (el) return start(el); if (++tries < 60) root.setTimeout(wait, 30); })();
    var find = L("Gõ tên người để thả đèn", "Type a name to float a lantern", "输入姓名放河灯");
    return { title: title, html: "<h1>" + esc(title) + "</h1>" + (list.length ? "<p class='muted'>" + esc(L("Mỗi ngọn đèn là một người đã khuất. Đèn vàng lớn là sắp đến giỗ. Chạm vào đèn để tưởng nhớ.", "Each lantern is a departed relative. Large golden ones have a memorial soon. Tap a lantern.", "每盏灯代表一位先人。金色大灯者忌日将近。轻触河灯以缅怀。")) + "</p><div><input type='search' class='inp hd-find' autocomplete='off' placeholder='" + esc(find) + "' aria-label='" + esc(find) + "'><div class='hd-res' hidden></div><div class='hd' id='" + id + "'><canvas role='img' aria-label='" + esc(title) + "'></canvas><button type='button' class='hd-full' aria-label='" + L("Toàn màn hình", "Full screen", "全屏") + "'>⛶</button><div class='hd-card' hidden></div><div class='hd-toast' role='status'></div></div></div>" : "<p class='muted'>" + esc(L("Chưa có người đã khuất trong phần bạn được xem.", "No departed relatives visible to you.", "暂无可查看的先人记录。")) + "</p>") };
  };
  var g = U.GROUPS.filter(function (x) { return x[0] === "lich"; })[0];
  if (g && !g[2].some(function (x) { return x[0] === "hoa-dang"; })) g[2].splice(1, 0, ["hoa-dang", "nav.hoa_dang"]);
})(typeof window !== "undefined" ? window : globalThis);
/*END:hoadang*/
