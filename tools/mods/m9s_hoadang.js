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
  function start(box) {
    var all = memorials(), cv = box.querySelector("canvas"), c = cv.getContext("2d"), card = box.querySelector(".hd-card");
    var still = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    // sắp giỗ lên trước và ở gần bờ; còn lại xáo đều trên sông
    all.sort(function (a, b) { return (a.soon ? a.soon.left : 99) - (b.soon ? b.soon.left : 99); });
    var shown = all.slice(0, 60), n = shown.length;
    var lamps = shown.map(function (m, i) { var z = m.soon ? .72 + .22 * rnd() : .06 + .86 * ((i * .618) % 1); return { m: m, z: z, x: m.soon ? .18 + .64 * ((i * .382 + .2) % 1) : rnd(), ph: rnd() * 6.28, v: .004 + .012 * z }; });
    var stars = []; for (var s = 0; s < 110; s++) stars.push([rnd(), rnd(), rnd() * 6.28, .5 + rnd() * 1.3]);
    var sky = []; for (var k = 0; k < 9; k++) sky.push([rnd(), rnd(), .35 + rnd() * .65]);
    var W = 0, H = 0, hz = 0, sel = null, hit = [], rel = [], rip = [];
    var glow = document.createElement("canvas"); glow.width = glow.height = 128;
    (function () { var g = glow.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,214,130,.85)"); r.addColorStop(.35, "rgba(255,150,60,.32)"); r.addColorStop(1, "rgba(255,120,40,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); })();
    function size() { var r = box.getBoundingClientRect(), d = Math.min(root.devicePixelRatio || 1, 2); W = r.width; H = r.height; hz = H * .36; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0); }
    function halo(x, y, r, a) { c.save(); c.globalAlpha = a; c.globalCompositeOperation = "lighter"; c.drawImage(glow, x - r, y - r, r * 2, r * 2); c.restore(); }
    function petal(x, y, w, h, tilt, col1, col2) {
      c.save(); c.translate(x, y); c.rotate(tilt); var g = c.createLinearGradient(0, 0, 0, -h); g.addColorStop(0, col1); g.addColorStop(1, col2); c.fillStyle = g;
      c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-w, -h * .25, -w * .65, -h * .8, 0, -h); c.bezierCurveTo(w * .65, -h * .8, w, -h * .25, 0, 0); c.fill(); c.restore();
    }
    function lotus(x, y, s, t, ph, strong) {
      var fl = .9 + .1 * Math.sin(t * 7 + ph);
      halo(x, y - 12 * s, (strong ? 84 : 52) * s * fl, strong ? 1 : .8);
      c.fillStyle = "rgba(30,90,70,.9)"; c.beginPath(); c.ellipse(x, y + 2 * s, 23 * s, 6 * s, 0, 0, 6.283); c.fill();
      [[-1.05, 20], [1.05, 20], [-.55, 23], [.55, 23]].forEach(function (a) { petal(x, y + s, 9 * s, a[1] * s, a[0], "#ffd9a0", "#d9486b"); });
      // ngọn lửa
      c.fillStyle = "#fff6cf"; c.beginPath(); var fy = y - 10 * s, fh = 16 * s * fl; c.moveTo(x, fy - fh); c.quadraticCurveTo(x + 5 * s, fy - fh * .3, x, fy); c.quadraticCurveTo(x - 5 * s, fy - fh * .3, x, fy - fh); c.fill();
      [[-.3, 18], [.3, 18], [0, 13]].forEach(function (a) { petal(x, y + 3 * s, 10 * s, a[1] * s, a[0], "#fff0c8", "#ee6d86"); });
    }
    function scene(t) {
      var g = c.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, "#050a24"); g.addColorStop(.7, "#16204d"); g.addColorStop(1, "#43335f"); c.fillStyle = g; c.fillRect(0, 0, W, hz);
      stars.forEach(function (s) { c.globalAlpha = .35 + .5 * Math.abs(Math.sin(t * .8 + s[2])); c.fillStyle = "#fff"; c.fillRect(s[0] * W, s[1] * hz * .85, s[3], s[3]); }); c.globalAlpha = 1;
      var mx = W * .8, my = hz * .3; halo(mx, my, 70, .45); c.fillStyle = "#fff3cf"; c.beginPath(); c.arc(mx, my, 20, 0, 6.283); c.fill();
      sky.forEach(function (s) { var y = ((s[1] - t * .006 * s[2]) % 1 + 1) % 1 * hz, x = s[0] * W + Math.sin(t * .3 + s[1] * 9) * 10, r = 5 * s[2]; halo(x, y, r * 5, .7); c.fillStyle = "#ffb055"; c.beginPath(); c.moveTo(x - r * .8, y - r); c.lineTo(x + r * .8, y - r); c.lineTo(x + r * .55, y + r); c.lineTo(x - r * .55, y + r); c.fill(); });
      [["#1b1c45", .17, 3.1], ["#0d102b", .09, 5.3]].forEach(function (m) { c.fillStyle = m[0]; c.beginPath(); c.moveTo(0, hz); for (var x = 0; x <= W + 20; x += 20) c.lineTo(x, hz - H * m[1] * (.45 + .35 * Math.abs(Math.sin(x / W * m[2] + m[2])) + .2 * Math.abs(Math.sin(x / W * m[2] * 3.7)))); c.lineTo(W, hz); c.fill(); });
      g = c.createLinearGradient(0, hz, 0, H); g.addColorStop(0, "#3a2d58"); g.addColorStop(.25, "#101b45"); g.addColorStop(1, "#040a1c"); c.fillStyle = g; c.fillRect(0, hz, W, H - hz);
      for (var i = 0; i < 26; i++) { var yy = hz + Math.pow(i / 26, 1.5) * (H - hz); c.fillStyle = "rgba(160,190,255," + (.05 + .03 * Math.sin(t + i)) + ")"; c.fillRect(((i * 137 + t * 9) % (W + 200)) - 150, yy, 60 + i * 5, 1); }
      for (var j = 0; j < 14; j++) { var q = j / 14; c.fillStyle = "rgba(255,236,180," + (.22 * (1 - q)) + ")"; var ww = 30 * (1 - q * .5) * (.5 + .5 * Math.abs(Math.sin(t * 1.3 + j))); c.fillRect(mx - ww / 2, hz + 5 + q * (H - hz) * .6, ww, 2); }
    }
    function label(x, y, text, strong, rects) {
      c.font = (strong ? "700 13px " : "600 12px ") + "system-ui,sans-serif"; var w = c.measureText(text).width + 14, x0 = Math.max(4, Math.min(W - w - 4, x - w / 2));
      if (!strong) for (var i = 0; i < rects.length; i++) { var r = rects[i]; if (x0 < r[0] + r[2] && x0 + w > r[0] && y < r[1] + 20 && y + 20 > r[1]) return; }
      rects.push([x0, y, w]); c.fillStyle = strong ? "rgba(60,30,8,.88)" : "rgba(5,8,24,.66)"; c.beginPath(); if (c.roundRect) c.roundRect(x0, y, w, 20, 10); else c.rect(x0, y, w, 20); c.fill();
      c.fillStyle = strong ? "#ffe39a" : "#f3ead2"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, x0 + w / 2, y + 10.5);
    }
    var last = 0;
    function frame(ts) {
      if (!cv.isConnected) { root.removeEventListener("resize", size); return; }
      root.requestAnimationFrame(frame); if (ts - last < 32) return; last = ts;
      var t = still ? 0 : ts / 1000; scene(t); hit = [];
      var pos = lamps.map(function (l) { var x = ((l.x + t * l.v) % 1.16 + 1.16) % 1.16 - .08, y = hz + 14 + Math.pow(l.z, 1.35) * (H - hz - 52) + Math.sin(t * 1.4 + l.ph) * 2 * l.z; return { l: l, x: x * W, y: y, s: (.34 + l.z * .78) * (l.m.soon ? 1.3 : 1) }; }).sort(function (a, b) { return a.y - b.y; });
      pos.forEach(function (p) {
        for (var i = 0; i < 6; i++) { var w = (16 - i * 2) * p.s * (.7 + .3 * Math.sin(t * 3 + i + p.l.ph)); c.fillStyle = "rgba(255,170,80," + (.3 - i * .045) + ")"; c.fillRect(p.x - w / 2 + Math.sin(t * 2 + i) * 2, p.y + (8 + i * 6) * p.s, w, 2 * p.s); }
        var pulse = p.l.m.soon ? 1 + .25 * Math.sin(t * 3) : 1; if (p.l.m.soon) halo(p.x, p.y - 12 * p.s, 70 * p.s * pulse, .6);
        lotus(p.x, p.y, p.s, t, p.l.ph, sel === p.l.m); hit.push({ x: p.x, y: p.y - 10 * p.s, r: Math.max(22, 26 * p.s), m: p.l.m });
      });
      var rects = [];
      pos.slice().sort(function (a, b) { var k = function (p) { return sel === p.l.m ? 0 : p.l.m.soon ? 1 : 2; }; return k(a) - k(b) || b.y - a.y; }).forEach(function (p) {
        if (p.l.z < .45 && sel !== p.l.m) return; label(p.x, p.y + 12 * p.s, p.l.m.name.split(/\s+/).slice(-3).join(" "), sel === p.l.m || !!p.l.m.soon, rects);
      });
      // đèn vừa thả: trôi từ bờ ra xa
      rel = rel.filter(function (r) {
        var a = (ts - r.t0) / 14000; if (a > 1) return false;
        var y = H - 36 - (H - hz - 70) * a, x = W * .5 + Math.sin(a * 5) * W * .1, s = 1.9 - 1.4 * a; c.globalAlpha = Math.min(1, (1 - a) * 4);
        lotus(x, y, s, t, 0, true); label(x, y + 12 * s, r.m.name, true, []); c.globalAlpha = 1;
        if (ts - r.rip > 700) { r.rip = ts; rip.push({ x: x, y: y, t0: ts }); } return true;
      });
      rip = rip.filter(function (r) { var a = (ts - r.t0) / 2400; if (a > 1) return false; c.strokeStyle = "rgba(255,214,140," + .5 * (1 - a) + ")"; c.lineWidth = 1.5; c.beginPath(); c.ellipse(r.x, r.y + 4, 24 + 70 * a, 7 + 18 * a, 0, 0, 6.283); c.stroke(); return true; });
    }
    function show(m) {
      sel = m; if (!m) { card.hidden = true; return; }
      var line = [m.years, m.mat ? L("Mất: ", "Died: ", "卒：") + m.mat : ""].filter(Boolean).join(" · ");
      card.innerHTML = "<b>" + esc(m.name) + "</b>" + (line ? "<small>" + esc(line) + "</small>" : "") +
        (m.soon ? "<small class='hd-soon'>" + esc((m.soon.left > 0 ? L("Giỗ sau " + m.soon.left + " ngày", "Memorial in " + m.soon.left + " days", m.soon.left + "天后忌日") : L("Giỗ hôm nay", "Memorial today", "今天忌日")) + " (" + m.soon.date[0] + "/" + m.soon.date[1] + ")") + "</small>" : "") +
        "<div class='hd-bt'><button type='button' class='btn hd-tha'>" + L("Thả đèn tưởng nhớ", "Float a lantern", "放河灯") + "</button><a class='btn' href='#nguoi-" + esc(m.id) + "'>" + L("Hồ sơ", "Profile", "档案") + "</a><button type='button' class='btn hd-x' aria-label='" + L("Đóng", "Close", "关闭") + "'>✕</button></div>";
      card.hidden = false;
      card.querySelector(".hd-x").onclick = function () { show(null); };
      card.querySelector(".hd-tha").onclick = function () { rel.push({ m: m, t0: performance.now(), rip: 0 }); card.hidden = true; };
    }
    cv.onclick = function (e) { var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, best = null, bd = 1e9; hit.forEach(function (h) { var d = Math.hypot(h.x - x, h.y - y); if (d < h.r && d < bd) { bd = d; best = h; } }); show(best && best.m); };
    var pick = box.parentNode.querySelector(".hd-pick"); if (pick) pick.onchange = function () { var m = all.filter(function (x) { return x.id === pick.value; })[0]; if (!m) return; if (!lamps.some(function (l) { return l.m === m; })) lamps.push({ m: m, z: .8, x: .5, ph: 0, v: .008 }); show(m); };
    box.querySelector(".hd-full").onclick = function () { box.classList.toggle("full"); size(); };
    root.addEventListener("resize", size); size(); root.requestAnimationFrame(frame);
  }
  var seq = 0;
  P["hoa-dang"] = function () {
    var id = "hd-" + (++seq), list = memorials(), title = L("Đêm hoa đăng", "Lantern night", "河灯之夜");
    var tries = 0; (function wait() { var el = document.getElementById(id); if (el) return start(el); if (++tries < 60) root.setTimeout(wait, 30); })();
    var opts = list.slice().sort(function (a, b) { return a.name.localeCompare(b.name, "vi"); }).map(function (m) { return "<option value='" + esc(m.id) + "'>" + esc(m.name) + (m.years ? " (" + esc(m.years) + ")" : "") + "</option>"; }).join("");
    return { title: title, html: "<h1>" + esc(title) + "</h1>" + (list.length ? "<p class='muted'>" + esc(L("Mỗi ngọn đèn là một người đã khuất. Đèn to, sáng là sắp đến giỗ. Chạm vào đèn để tưởng nhớ.", "Each lantern is a departed relative. Large bright ones have a memorial soon. Tap a lantern.", "每盏灯代表一位先人。大而亮者忌日将近。轻触河灯以缅怀。")) + "</p><div><select class='inp hd-pick' aria-label='" + L("Tìm người", "Find", "查找") + "'><option value=''>" + L("— Tìm đèn theo tên —", "— Find by name —", "— 按姓名查找 —") + "</option>" + opts + "</select><div class='hd' id='" + id + "'><canvas role='img' aria-label='" + esc(title) + "'></canvas><button type='button' class='hd-full' aria-label='" + L("Toàn màn hình", "Full screen", "全屏") + "'>⛶</button><div class='hd-card' hidden></div></div></div>" : "<p class='muted'>" + esc(L("Chưa có người đã khuất trong phần bạn được xem.", "No departed relatives visible to you.", "暂无可查看的先人记录。")) + "</p>") };
  };
  var g = U.GROUPS.filter(function (x) { return x[0] === "lich"; })[0];
  if (g && !g[2].some(function (x) { return x[0] === "hoa-dang"; })) g[2].splice(1, 0, ["hoa-dang", "nav.hoa_dang"]);
})(typeof window !== "undefined" ? window : globalThis);
/*END:hoadang*/
