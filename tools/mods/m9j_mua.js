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
        B = B.filter(function (p) { p.life -= dt * .7; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 45 * dt; p.vx *= .99; if (p.life <= 0) return false; c.globalAlpha = p.life; c.fillStyle = "hsl(" + p.hue + ",95%,68%)"; c.beginPath(); c.arc(p.x, p.y, 2.1, 0, 7); c.fill(); return true; });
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
    var img = new Image(), url = "assets/mua/" + s.k + (G.innerWidth > G.innerHeight ? "-ngang" : "-doc") + ".jpg";
    function layer(cls) { var d = doc.createElement("div"); d.className = cls; d.setAttribute("aria-hidden", "true"); d.style.backgroundImage = 'url("' + url + '")'; return d; }
    // Màn rộng hơn hẳn tỉ lệ ảnh (16:9, 21:9): hiện TRỌN ảnh, hai bên là chính ảnh đó làm nhòe; còn lại thì phủ kín
    function fit() {
      var wide = img.width > img.height && el.clientWidth / el.clientHeight > img.width / img.height * 1.08;
      el.classList.toggle("mua-wide", wide);
    }
    // Ảnh giữ nguyên chất lượng gốc; chuyển động (tuyết, pháo hoa, cánh hoa) vẽ trực tiếp nên mượt và nét
    img.onload = function () {
      el.setAttribute("data-mua", s.k); el.setAttribute("data-anh", "1"); fx(el, s.k);
      var bg = layer("mua-nen"), pic = layer("mua-anh"); el.insertBefore(pic, el.firstChild); el.insertBefore(bg, pic);
      fit(); G.addEventListener("resize", fit);
    };
    // Chưa có ảnh thì giữ nguyên màn chờ thường (trừ khi đang xem thử)
    img.onerror = function () { if (s.preview) { el.setAttribute("data-mua", s.k); fx(el, s.k); } };
    img.src = url;
  }
  if (doc) { if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", apply); else G.setTimeout(apply, 0); }
})(typeof window !== "undefined" ? window : globalThis);
/*END:mua*/
