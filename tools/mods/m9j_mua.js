/*MOD:mua*/
;(function (G) {
  "use strict";
  var GP = G.GP, doc = G.document;
  // Dịp theo lịch; ?mua=noel|tet-duong|tet-am để xem thử
  function season(now, q) {
    var m = /[?&]mua=(noel|tet-duong|tet-am)\b/.exec(q || ""); if (m) return { k: m[1], preview: true };
    var d = now.getDate(), mo = now.getMonth() + 1, al = null;
    try { al = GP.lunar.solarToLunar(d, mo, now.getFullYear()); } catch (e) {}
    if (al && !al.leap && ((al.month === 12 && al.day >= 23) || (al.month === 1 && al.day <= 15))) return { k: "tet-am" };
    if ((mo === 12 && d >= 29) || (mo === 1 && d <= 3)) return { k: "tet-duong" };
    if (mo === 12 && d >= 20 && d <= 26) return { k: "noel" };
    return null;
  }
  GP.season = season;
  function fx(el, kind) {
    try { if (G.matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch (e) {}
    var cv = doc.createElement("canvas"), c = cv.getContext("2d"), W, H, P = [], B = [], last = 0, next = 0;
    cv.className = "mua-fx"; cv.setAttribute("aria-hidden", "true"); el.insertBefore(cv, el.querySelector(".sp-in"));
    function size() { var r = Math.min(2, G.devicePixelRatio || 1); W = el.clientWidth; H = el.clientHeight; cv.width = W * r; cv.height = H * r; c.setTransform(r, 0, 0, r, 0, 0); }
    size(); G.addEventListener("resize", size);
    var R = Math.random;
    if (kind !== "tet-duong") for (var i = 0, n = kind === "noel" ? 110 : 45; i < n; i++) P.push({ x: R() * W, y: R() * H, r: kind === "noel" ? 1 + R() * 2.6 : 4 + R() * 5, v: kind === "noel" ? 25 + R() * 45 : 30 + R() * 35, ph: R() * 7, col: kind === "noel" ? "#fff" : R() < .6 ? "#ff9db5" : "#ffd54a" });
    function frame(ts) {
      if (!cv.isConnected) { G.removeEventListener("resize", size); return; }
      var dt = Math.min(.05, (ts - (last || ts)) / 1000), t = ts / 1000; last = ts; c.clearRect(0, 0, W, H);
      if (kind === "tet-duong") {
        if (t > next) { next = t + .45 + R() * .5; var x = W * (.1 + R() * .8), y = H * (.08 + R() * .35), hue = Math.floor(R() * 360); for (var j = 0; j < 46; j++) { var a = j / 46 * 6.283, s = 50 + R() * 90; B.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, hue: hue }); } }
        B = B.filter(function (p) { p.life -= dt * .7; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 45 * dt; p.vx *= .99; if (p.life <= 0) return false; c.globalAlpha = Math.min(1, p.life * 1.4); c.strokeStyle = "hsl(" + p.hue + ",95%,70%)"; c.lineWidth = 1 + 1.6 * p.life; c.lineCap = "round"; c.beginPath(); c.moveTo(p.x - p.vx * .09, p.y - p.vy * .09); c.lineTo(p.x, p.y); c.stroke(); return true; });
      } else P.forEach(function (p) {
        p.y += p.v * dt; p.x += Math.sin(t * .9 + p.ph) * 18 * dt; if (p.y > H + 10) { p.y = -10; p.x = R() * W; }
        c.globalAlpha = .85; c.fillStyle = p.col; c.beginPath();
        if (kind === "noel") c.arc(p.x, p.y, p.r, 0, 7); else c.ellipse(p.x, p.y, p.r, p.r * .55, t * 1.3 + p.ph, 0, 7);
        c.fill();
      });
      c.globalAlpha = 1; G.requestAnimationFrame(frame);
    }
    G.requestAnimationFrame(frame);
  }
  function apply() {
    var el = doc.getElementById("splash"), s = season(new Date(), G.location.search); if (!el || !s || el.getAttribute("data-mua")) return;
    var dir = "assets/mua/" + s.k + "/", cur = "", pic = null, anim = null;
    var calm = false; try { calm = G.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    // Chọn đúng ảnh theo tỉ lệ màn hình: dọc (điện thoại, iPad dựng) · 4:3 (iPad ngang) · 16:9 (máy tính)
    function pick() {
      var w = el.clientWidth || G.innerWidth, h = el.clientHeight || G.innerHeight, r = w / h;
      return dir + (r < 1 ? "phone-1290x2796" : r < 1.55 ? "ipad-2732x2048" : w * (G.devicePixelRatio || 1) > 2700 ? "pc-3840x2160" : "pc-2560x1440") + ".webp";
    }
    // Lớp chuyển động Lottie; không tải được thì dùng hiệu ứng hạt vẽ sẵn
    function motion() {
      if (calm) return;
      function fail() { fx(el, s.k); }
      // Tết dương: có video pháo hoa nền đen (phao-hoa.mp4) thì chồng lên ảnh; chưa có thì tạm dùng pháo hoa vẽ
      if (s.k === "tet-duong") {
        var v = doc.createElement("video"); v.className = "mua-phao"; v.muted = true; v.loop = true; v.autoplay = true;
        v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
        v.onerror = function () { v.remove(); fail(); };
        v.src = dir + "phao-hoa.mp4"; el.insertBefore(v, el.querySelector(".sp-in"));
        var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
        return;
      }
      function run() {
        if (!el.isConnected) return;
        var box = doc.createElement("div"); box.className = "mua-lt"; box.setAttribute("aria-hidden", "true"); el.insertBefore(box, el.querySelector(".sp-in"));
        anim = G.lottie.loadAnimation({ container: box, renderer: "canvas", loop: true, autoplay: true, path: dir + "fx.json", rendererSettings: { preserveAspectRatio: "xMidYMid slice", clearCanvas: true } });
        anim.addEventListener("data_failed", function () { box.remove(); fail(); });
        var mo = new G.MutationObserver(function () { if (!el.isConnected) { anim.destroy(); mo.disconnect(); G.removeEventListener("resize", onSize); } }); mo.observe(doc.body, { childList: true });
      }
      if (G.lottie) return run();
      var sc = doc.createElement("script"); sc.src = "assets/lib/lottie.min.js"; sc.onload = run; sc.onerror = fail; doc.head.appendChild(sc);
    }
    function show(url, done) {
      cur = url; var img = new Image();
      img.onload = function () {
        if (cur !== url || !el.isConnected) return;
        if (!pic) { pic = doc.createElement("div"); pic.className = "mua-anh"; pic.setAttribute("aria-hidden", "true"); el.insertBefore(pic, el.firstChild); el.setAttribute("data-mua", s.k); el.setAttribute("data-anh", "1"); el.setAttribute("data-toi", s.k === "tet-duong" ? "1" : "0"); motion(); }
        pic.style.backgroundImage = 'url("' + url + '")';
      };
      img.onerror = done || null; img.src = url;
    }
    function onSize() { var u = pick(); if (u !== cur) show(u); if (anim) anim.resize(); }
    // Chưa có ảnh thì giữ nguyên màn chờ thường (trừ khi đang xem thử)
    show(pick(), function () { if (s.preview) { el.setAttribute("data-mua", s.k); fx(el, s.k); } });
    G.addEventListener("resize", onSize);
  }
  if (doc) { if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", apply); else G.setTimeout(apply, 0); }
})(typeof window !== "undefined" ? window : globalThis);
/*END:mua*/
