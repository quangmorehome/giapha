/*MOD:saodicu*/
// Bản đồ sao di cư: mỗi nơi có người trong dòng họ là một chòm sao, nối về đất gốc
(function (root) {
  "use strict";
  var GP = root.GP, U = GP && GP.ui; if (!U || !U.pages) return;
  var P = U.pages, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})["nav.sao_di_cu"] = ["Bản đồ sao di cư", "Migration star map", "迁徙星图"][i]; });
  // tọa độ gần đúng của tỉnh, thành và vài nước hay gặp
  var PLACES = ("Hà Nội,21.03,105.85;Hải Phòng,20.86,106.68;Đà Nẵng,16.05,108.2;Hồ Chí Minh,10.78,106.7;Sài Gòn,10.78,106.7;Cần Thơ,10.04,105.78;Huế,16.46,107.59;Thừa Thiên,16.46,107.59;An Giang,10.38,105.44;Vũng Tàu,10.41,107.14;Bà Rịa,10.5,107.17;Bắc Giang,21.28,106.2;Bắc Kạn,22.15,105.83;Bạc Liêu,9.29,105.72;Bắc Ninh,21.19,106.07;Bến Tre,10.24,106.38;Bình Định,13.78,109.22;Bình Dương,11.0,106.65;Bình Phước,11.75,106.72;Bình Thuận,10.93,108.1;Cà Mau,9.18,105.15;Cao Bằng,22.67,106.26;Đắk Lắk,12.67,108.05;Đắk Nông,12.0,107.69;Điện Biên,21.39,103.02;Đồng Nai,10.95,106.82;Biên Hòa,10.95,106.82;Đồng Tháp,10.46,105.63;Gia Lai,13.98,108.0;Hà Giang,22.82,104.98;Hà Nam,20.54,105.91;Hà Tĩnh,18.34,105.9;Hà Tây,20.97,105.77;Hải Dương,20.94,106.31;Hậu Giang,9.78,105.47;Hòa Bình,20.82,105.34;Hưng Yên,20.65,106.05;Khánh Hòa,12.24,109.19;Nha Trang,12.24,109.19;Kiên Giang,10.01,105.08;Kon Tum,14.35,108.0;Lai Châu,22.4,103.46;Lâm Đồng,11.94,108.44;Đà Lạt,11.94,108.44;Lạng Sơn,21.85,106.76;Lào Cai,22.48,103.97;Long An,10.54,106.41;Nam Định,20.42,106.17;Nghệ An,18.68,105.68;Ninh Bình,20.25,105.97;Ninh Thuận,11.57,108.99;Phú Thọ,21.32,105.4;Phú Yên,13.09,109.3;Quảng Bình,17.47,106.62;Quảng Nam,15.57,108.47;Quảng Ngãi,15.12,108.8;Quảng Ninh,20.95,107.08;Quảng Trị,16.82,107.1;Sóc Trăng,9.6,105.98;Sơn La,21.33,103.92;Tây Ninh,11.31,106.1;Thái Bình,20.45,106.34;Thái Nguyên,21.59,105.85;Thanh Hóa,19.81,105.78;Tiền Giang,10.36,106.36;Trà Vinh,9.93,106.34;Tuyên Quang,21.82,105.21;Vĩnh Long,10.25,105.97;Vĩnh Phúc,21.31,105.6;Yên Bái,21.72,104.91;" +
    "Trung Quốc,31.2,112;Nhật Bản,35.7,139.7;Hàn Quốc,37.5,127;Đài Loan,25,121.5;Thái Lan,13.75,100.5;Lào,17.97,102.6;Campuchia,11.55,104.9;Singapore,1.35,103.8;Malaysia,3.1,101.7;Nga,55.7,37.6;Đức,52.5,13.4;Pháp,48.85,2.35;Anh Quốc,51.5,-0.1;Hoa Kỳ,39,-98;Mỹ Quốc,39,-98;USA,39,-98;Canada,45.4,-75.7;Úc,-33.9,151.2;Australia,-33.9,151.2").split(";").map(function (x) { var a = x.split(","); return { n: a[0], lat: +a[1], lng: +a[2] }; });
  function plain(s) { return " " + String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " "; }
  var KEYS = PLACES.map(function (p) { return { p: p, k: plain(p.n) }; });
  // tên tỉnh thường đứng cuối địa chỉ nên lấy chỗ khớp xa nhất về bên phải
  function find(text) { var t = plain(text), best = null, at = -1; KEYS.forEach(function (x) { var i = t.lastIndexOf(x.k); if (i > at) { at = i; best = x.p; } }); return best; }
  function gather() {
    var by = {}, miss = 0;
    U.view().list.forEach(function (p) {
      var text = p.noi_sinh || p.dia_chi || p.noi_an_tang; if (!text) { miss++; return; }
      var pl = find(text); if (!pl) { miss++; return; }
      var s = by[pl.n] || (by[pl.n] = { n: pl.n, lat: pl.lat, lng: pl.lng, who: [], y: 9999 });
      var y = +(p.sinh && p.sinh.nam) || 0; s.who.push({ id: p.id, name: U.nameOf(p.id), y: y }); if (y && y < s.y) s.y = y;
    });
    var list = Object.keys(by).map(function (k) { return by[k]; });
    list.forEach(function (s) { s.who.sort(function (a, b) { return (a.y || 9999) - (b.y || 9999); }); });
    // đất gốc: nơi có người sinh sớm nhất
    list.sort(function (a, b) { return a.y - b.y || b.who.length - a.who.length; });
    return { list: list, miss: miss };
  }
  var VN = [[23.3,105.3],[22.8,106.7],[21.5,108],[20.6,106.7],[19.8,105.9],[18.8,105.7],[17.9,106.5],[16.5,107.6],[16,108.3],[15,108.9],[13.8,109.25],[12.3,109.25],[11.5,109],[10.5,107.6],[10.4,107],[9.6,106.4],[8.7,104.9],[10,104.9],[10.4,104.4],[11,105.8],[11.9,106.4],[13,107.5],[14.7,107.5],[16,107.2],[17.2,106.5],[18.2,105.7],[19,104.6],[20,104.6],[20.8,104.2],[21.5,103],[22.4,102.2],[22.8,103.4],[22.5,104],[23.3,105.3]];
  function start(box, data) {
    var cv = box.querySelector("canvas"), c = cv.getContext("2d"), card = box.querySelector(".saodc-card");
    var still = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var W = 0, H = 0, D = 1, proj, hit = [], sel = null, t0 = performance.now(), zoom = "vn", stars = [];
    for (var i = 0; i < 220; i++) stars.push([Math.random(), Math.random(), Math.random() * 6.28, Math.random() * 1.3 + .3]);
    var far = data.list.some(function (s) { return s.lng < 100 || s.lng > 112 || s.lat > 24 || s.lat < 8; });
    function fit() {
      var pts = (zoom === "all" ? data.list.map(function (s) { return [s.lat, s.lng]; }).concat(VN) : VN);
      var la = pts.map(function (p) { return p[0]; }), ln = pts.map(function (p) { return p[1]; }), a = Math.min.apply(null, la), b = Math.max.apply(null, la), l = Math.min.apply(null, ln), r = Math.max.apply(null, ln);
      var k = Math.min((W - 70) / (r - l || 1), (H - 130) / (b - a || 1)), ox = (W - (r - l) * k) / 2, oy = (H - (b - a) * k) / 2 + 10;
      proj = function (lat, lng) { return { x: ox + (lng - l) * k, y: oy + (b - lat) * k }; };
    }
    function size() { var r = box.getBoundingClientRect(); W = r.width; H = r.height; D = Math.min(root.devicePixelRatio || 1, 3); cv.width = W * D; cv.height = H * D; c.setTransform(D, 0, 0, D, 0, 0); fit(); }
    function glow(x, y, r, a, col) { var g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(" + col + "," + a + ")"); g.addColorStop(1, "rgba(" + col + ",0)"); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
    function frame(ts) {
      if (!cv.isConnected) { root.removeEventListener("resize", size); return; }
      root.requestAnimationFrame(frame);
      var t = still ? 0 : ts / 1000, el = still ? 1e9 : ts - t0;
      var bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#04081d"); bg.addColorStop(1, "#131138"); c.fillStyle = bg; c.fillRect(0, 0, W, H);
      stars.forEach(function (s) { c.globalAlpha = .2 + .45 * Math.abs(Math.sin(t * .6 + s[2])); c.fillStyle = "#cfd8ff"; c.fillRect(s[0] * W, s[1] * H, s[3], s[3]); }); c.globalAlpha = 1;
      c.beginPath(); VN.forEach(function (p, i) { var q = proj(p[0], p[1]); if (i) c.lineTo(q.x, q.y); else c.moveTo(q.x, q.y); }); c.closePath();
      c.fillStyle = "rgba(110,140,255,.07)"; c.fill(); c.strokeStyle = "rgba(150,180,255,.38)"; c.lineWidth = 1; c.setLineDash([2, 4]); c.stroke(); c.setLineDash([]);
      [["Hoàng Sa", 16.5, 112], ["Trường Sa", 9.5, 112.5]].forEach(function (d) { var q = proj(d[1], d[2]); if (q.x > W - 4) q.x = W - 40; c.fillStyle = "rgba(170,195,255,.65)"; for (var k = 0; k < 6; k++) c.fillRect(q.x + Math.cos(k * 2.1) * 9, q.y + Math.sin(k * 1.7) * 6, 2, 2); c.font = "11px system-ui,sans-serif"; c.textAlign = "center"; c.fillText(d[0], q.x, q.y + 20); });
      var org = data.list[0], o = proj(org.lat, org.lng); hit = [];
      data.list.forEach(function (s, i) {
        var q = proj(s.lat, s.lng), k = Math.max(0, Math.min(1, (el - 300 - i * 420) / 1200)), e = 1 - Math.pow(1 - k, 3);
        if (i && k > 0) {
          var mx = (o.x + q.x) / 2 - (q.y - o.y) * .22, my = (o.y + q.y) / 2 + (q.x - o.x) * .22;
          var at = function (u) { return { x: (1 - u) * (1 - u) * o.x + 2 * (1 - u) * u * mx + u * u * q.x, y: (1 - u) * (1 - u) * o.y + 2 * (1 - u) * u * my + u * u * q.y }; };
          c.strokeStyle = "rgba(255,205,120," + (sel && sel !== s ? .16 : .55) + ")"; c.lineWidth = 1.1; c.beginPath(); c.moveTo(o.x, o.y); for (var u = .04; u <= e + .001; u += .04) { var p = at(u); c.lineTo(p.x, p.y); } c.stroke();
          var head = at(k < 1 ? e : (t * .22 + i * .17) % 1); glow(head.x, head.y, 8, .95, "255,230,170");
        }
        if (k <= 0) return;
        var r = 3 + Math.min(9, Math.sqrt(s.who.length) * 1.7), tw = 1 + .14 * Math.sin(t * 2 + i);
        glow(q.x, q.y, r * 4.2 * tw * e, i ? .45 : .7, i ? "150,190,255" : "255,200,90");
        c.strokeStyle = i ? "rgba(220,232,255,.85)" : "#ffe09a"; c.lineWidth = 1; c.beginPath(); c.moveTo(q.x - r * 2 * tw * e, q.y); c.lineTo(q.x + r * 2 * tw * e, q.y); c.moveTo(q.x, q.y - r * 2 * tw * e); c.lineTo(q.x, q.y + r * 2 * tw * e); c.stroke();
        c.fillStyle = "#fff"; c.beginPath(); c.arc(q.x, q.y, r * .55 * e, 0, 6.283); c.fill();
        hit.push({ x: q.x, y: q.y, r: Math.max(22, r * 2), s: s });
      });
      var rects = [];
      data.list.slice().sort(function (a, b) { return (b === sel) - (a === sel) || b.who.length - a.who.length; }).forEach(function (s) {
        var q = proj(s.lat, s.lng); c.font = "600 12px system-ui,sans-serif"; var text = s.n + " · " + s.who.length, w = c.measureText(text).width + 12, x = Math.max(4, Math.min(W - w - 4, q.x + 10)), y = q.y - 22;
        if (s !== sel && rects.some(function (r) { return x < r[0] + r[2] && x + w > r[0] && y < r[1] + 18 && y + 18 > r[1]; })) return;
        rects.push([x, y, w]); c.fillStyle = s === sel ? "rgba(70,40,8,.92)" : "rgba(6,10,32,.7)"; c.fillRect(x, y, w, 18); c.fillStyle = s === data.list[0] ? "#ffdf94" : "#e8eeff"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(text, x + 6, y + 9.5); c.textBaseline = "alphabetic";
      });
    }
    function show(s) {
      sel = s; if (!s) { card.hidden = true; return; }
      card.innerHTML = "<div class='saodc-top'><b>" + esc(s.n) + "</b><button type='button' class='saodc-x' aria-label='" + L("Đóng", "Close", "关闭") + "'>✕</button></div><small>" + esc((s === data.list[0] ? L("Đất gốc · ", "Origin · ", "祖籍 · ") : "") + s.who.length + L(" người", " people", " 人") + (s.y < 9999 ? L(" · sớm nhất sinh ", " · earliest born ", " · 最早生于 ") + s.y : "")) + "</small><ul>" + s.who.map(function (w) { return "<li><a href='#nguoi-" + esc(w.id) + "'>" + esc(w.name) + "</a>" + (w.y ? " <small>" + w.y + "</small>" : "") + "</li>"; }).join("") + "</ul>";
      card.hidden = false; card.querySelector(".saodc-x").onclick = function () { show(null); };
    }
    cv.onclick = function (e) { var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, best = null, bd = 1e9; hit.forEach(function (h) { var d = Math.hypot(h.x - x, h.y - y); if (d < h.r && d < bd) { bd = d; best = h; } }); show(best && best.s); };
    box.querySelector(".saodc-play").onclick = function () { show(null); t0 = performance.now(); };
    box.querySelector(".saodc-full").onclick = function () { box.classList.toggle("full"); size(); };
    var z = box.querySelector(".saodc-zoom"); if (!far) z.hidden = true; z.onclick = function () { zoom = zoom === "vn" ? "all" : "vn"; fit(); };
    root.addEventListener("resize", size); size(); root.requestAnimationFrame(frame);
  }
  var seq = 0;
  P["sao-di-cu"] = function () {
    var id = "saodc-" + (++seq), data = gather(), title = L("Bản đồ sao di cư", "Migration star map", "迁徙星图");
    var tries = 0; if (data.list.length) (function wait() { var el = document.getElementById(id); if (el) return start(el, data); if (++tries < 60) root.setTimeout(wait, 30); })();
    return { title: title, html: "<h1>" + esc(title) + "</h1>" + (data.list.length ? "<p class='muted'>" + esc(L("Mỗi ngôi sao là một nơi có người trong dòng họ. Sao vàng là nơi có người sinh sớm nhất. Chạm vào sao để xem tên.", "Each star is a place where relatives are recorded. Gold marks the earliest. Tap a star.", "每颗星是族人所在之地，金星为最早之地。")) + "</p><div><div class='saodc' id='" + id + "'><canvas role='img' aria-label='" + esc(title) + "'></canvas><div class='saodc-bt'><button type='button' class='saodc-play' aria-label='" + L("Xem lại hành trình", "Replay", "重播") + "'>↻</button><button type='button' class='saodc-zoom' aria-label='" + L("Xem cả nước ngoài", "World view", "查看海外") + "'>🌏</button><button type='button' class='saodc-full' aria-label='" + L("Toàn màn hình", "Full screen", "全屏") + "'>⛶</button></div><div class='saodc-card' hidden></div></div></div>" : "<p class='muted'>" + esc(L("Chưa có ai ghi nơi sinh hoặc địa chỉ có tên tỉnh, thành.", "No recorded places yet.", "尚无地点记录。")) + "</p>") +
      (data.miss ? "<p class='muted'>" + esc(L(data.miss + " người chưa ghi tỉnh, thành nên chưa lên bản đồ. Hãy bổ sung Nơi sinh trong hồ sơ.", data.miss + " people have no recognised place yet.", data.miss + " 人尚无可识别地点。")) + "</p>" : "") };
  };
  var g = U.GROUPS.filter(function (x) { return x[0] === "tu-lieu"; })[0];
  if (g && !g[2].some(function (x) { return x[0] === "sao-di-cu"; })) g[2].splice(2, 0, ["sao-di-cu", "nav.sao_di_cu"]);
})(typeof window !== "undefined" ? window : globalThis);
/*END:saodicu*/
