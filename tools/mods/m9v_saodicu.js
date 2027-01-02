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
  // bản đồ thật: 34 tỉnh, thành mới và ranh giới các nước (bando-geo.json), phép chiếu Mercator
  var geoP = null;
  function loadGeo() { return geoP || (geoP = fetch("bando-geo.json").then(function (r) { if (!r.ok) throw new Error("bando-geo " + r.status); return r.json(); }).catch(function (e) { geoP = null; throw e; })); }
  function mx(lng) { return (lng + 180) / 360; }
  function my(lat) { var s = Math.sin(lat * Math.PI / 180); return .5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI); }
  function ring(a) { var q = [], x0 = 1, y0 = 1, x1 = 0, y1 = 0, prev = null; for (var i = 0; i < a.length; i += 2) { var lng = a[i] / 1000; if (prev !== null) { while (lng - prev > 180) lng -= 360; while (prev - lng > 180) lng += 360; } prev = lng; var x = mx(lng), y = my(a[i + 1] / 1000); q.push(x, y); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } return { p: q, b: [x0, y0, x1, y1] }; }
  function inside(p, x, y) { var c = false; for (var i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { if ((p[i + 1] > y) !== (p[j + 1] > y) && x < (p[j] - p[i]) * (y - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) c = !c; } return c; }
  var NUOC = [["Trung Quốc", 25.2, 106], ["Lào", 19.2, 102.6], ["Thái Lan", 15.8, 101], ["Campuchia", 12.6, 104.8], ["Myanmar", 20.5, 96.5], ["Malaysia", 3.8, 102.2], ["Philippines", 13, 122.5], ["Đài Loan", 23.7, 121], ["Nhật Bản", 36, 138], ["Hàn Quốc", 36.4, 128], ["Indonesia", -2, 113], ["Ấn Độ", 22, 79], ["Nga", 60, 90], ["Úc", -25, 134], ["Hoa Kỳ", 39, -100], ["Canada", 57, -105], ["Pháp", 46.5, 2.5], ["Đức", 51, 10]];
  function prepare(geo, data) {
    var prov = geo.vn.map(function (v) { var rs = v.r.map(ring), m = rs[0], cx = 0, cy = 0, A = 0, p = m.p; for (var i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { var f = p[j] * p[i + 1] - p[i] * p[j + 1]; A += f; cx += (p[j] + p[i]) * f; cy += (p[j + 1] + p[i + 1]) * f; } return { n: v.n, r: rs, c: [cx / (3 * A), cy / (3 * A)], star: null, size: (m.b[2] - m.b[0]) * (m.b[3] - m.b[1]) }; });
    function provOf(lat, lng) { var x = mx(lng), y = my(lat), hit = prov.filter(function (v) { return v.r.some(function (r) { return inside(r.p, x, y); }); })[0]; if (hit) return hit; if (lat < 8 || lat > 23.5 || lng < 102 || lng > 110) return null; var best = null, bd = 1e-6; prov.forEach(function (v) { v.r.forEach(function (r) { for (var i = 0; i < r.p.length; i += 2) { var d = Math.pow(r.p[i] - x, 2) + Math.pow(r.p[i + 1] - y, 2); if (d < bd) { bd = d; best = v; } } }); }); return best; }
    // gộp tên tỉnh cũ vào tỉnh, thành mới chứa nó
    var by = {}, list = [];
    data.list.forEach(function (s) {
      var v = provOf(s.lat, s.lng), key = v ? v.n : s.n, t = by[key];
      if (!t) { var own = v && KEYS.filter(function (x) { return x.p.n === v.n; })[0]; t = by[key] = { n: key, x: v ? (own ? mx(own.p.lng) : v.c[0]) : mx(s.lng), y2: v ? (own ? my(own.p.lat) : v.c[1]) : my(s.lat), who: [], y: 9999, from: [], prov: v }; list.push(t); if (v) v.star = t; }
      if (v && s.n !== v.n) t.from.push(s.n);
      t.who = t.who.concat(s.who); t.y = Math.min(t.y, s.y);
    });
    list.forEach(function (s) { s.who.sort(function (a, b) { return (a.y || 9999) - (b.y || 9999); }); });
    list.sort(function (a, b) { return a.y - b.y || b.who.length - a.who.length; });
    return { list: list, prov: prov, asia: geo.asia.map(ring), world: geo.world.map(ring), isl: geo.isl.map(function (p) { return [mx(p[0]), my(p[1])]; }) };
  }
  function start(box, data, M) {
    var cv = box.querySelector("canvas"), c = cv.getContext("2d"), card = box.querySelector(".saodc-card");
    var still = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var W = 0, H = 0, D = 1, k = 1, ox = 0, oy = 0, hit = [], sel = null, t0 = performance.now(), zoom = "vn", moved = false, list = M.list, off = document.createElement("canvas"), dirty = true;
    function X(x) { return ox + x * k; } function Y(y) { return oy + y * k; }
    var far = list.some(function (s) { return !s.prov; });
    var VNB = [mx(102), my(23.6), mx(117), my(7.6)];
    function fit() {
      var b = VNB.slice(); if (zoom === "all") list.forEach(function (s) { b = [Math.min(b[0], s.x), Math.min(b[1], s.y2), Math.max(b[2], s.x), Math.max(b[3], s.y2)]; });
      k = Math.min((W - (zoom === "all" ? 60 : 16)) / (b[2] - b[0]), (H - 100) / (b[3] - b[1])); ox = W / 2 - (b[0] + b[2]) / 2 * k; oy = H / 2 + 14 - (b[1] + b[3]) / 2 * k; dirty = true; moved = false;
    }
    function size() { var r = box.getBoundingClientRect(); if (!r.width) return; var changed = !moved; W = r.width; H = r.height; D = Math.min(root.devicePixelRatio || 1, 2); cv.width = off.width = W * D; cv.height = off.height = H * D; if (changed) fit(); dirty = true; }
    function zoomAt(f, x, y) { var nk = Math.max(W * .9, Math.min(k * f, W * 900)); f = nk / k; ox = x - (x - ox) * f; oy = y - (y - oy) * f; k = nk; moved = true; dirty = true; }
    function glow(x, y, r, a, col) { var g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, "rgba(" + col + "," + a + ")"); g.addColorStop(1, "rgba(" + col + ",0)"); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
    function seen(r) { return X(r.b[2]) > 0 && X(r.b[0]) < W && Y(r.b[3]) > 0 && Y(r.b[1]) < H; }
    function path(g, r) { var p = r.p; g.moveTo(X(p[0]), Y(p[1])); for (var i = 2; i < p.length; i += 2) g.lineTo(X(p[i]), Y(p[i + 1])); g.closePath(); }
    // nền bản đồ chỉ vẽ lại khi kéo, phóng hoặc đổi vùng chọn
    function land() {
      var g = off.getContext("2d"); g.setTransform(D, 0, 0, D, 0, 0);
      var sea = g.createLinearGradient(0, 0, 0, H); sea.addColorStop(0, "#061230"); sea.addColorStop(1, "#0b1f47"); g.fillStyle = sea; g.fillRect(0, 0, W, H);
      g.lineJoin = "round"; g.beginPath(); (k > W * 9 ? M.asia : M.world).forEach(function (r) { if (seen(r)) path(g, r); }); g.fillStyle = "#1b2440"; g.fill(); g.strokeStyle = "rgba(170,185,225,.45)"; g.lineWidth = .8; g.stroke();
      M.prov.forEach(function (v, i) {
        g.beginPath(); v.r.forEach(function (r) { if (seen(r)) path(g, r); });
        var n = v.star ? v.star.who.length : 0;
        g.fillStyle = sel && sel.prov === v ? "#8a6424" : v.star === list[0] ? "#6d4f22" : n ? "#4a3f52" : ["#25386a", "#2a3f74", "#223362"][i % 3]; g.fill();
        g.strokeStyle = n ? "rgba(255,214,130,.9)" : "rgba(180,205,255,.55)"; g.lineWidth = n ? 1.1 : .7; g.stroke();
      });
      g.fillStyle = "#b9d0ff"; M.isl.forEach(function (p) { g.beginPath(); g.arc(X(p[0]), Y(p[1]), 1.5, 0, 6.283); g.fill(); });
      g.textAlign = "center"; g.textBaseline = "middle";
      var put = function (text, x, y, font, col) { g.font = font; g.lineWidth = 3; g.strokeStyle = "rgba(4,10,28,.85)"; g.strokeText(text, x, y); g.fillStyle = col; g.fillText(text, x, y); };
      NUOC.forEach(function (n) { var x = X(mx(n[2])), y = Y(my(n[1])); if (k > W * 4 && x > 20 && x < W - 20 && y > 60 && y < H - 30) put(n[0], x, y, "600 12px system-ui,sans-serif", "rgba(190,200,230,.75)"); });
      if (k > W * 5) {
      put("B I Ể N   Đ Ô N G", X(mx(112.6)), Y(my(13.4)), "italic 500 12px system-ui,sans-serif", "rgba(140,185,245,.8)");
      [["Quần đảo Hoàng Sa", "(Đà Nẵng)", 17.1, 112.6], ["Quần đảo Trường Sa", "(Khánh Hòa)", 9.3, 113.9]].forEach(function (d) { var x = Math.min(W - 58, X(mx(d[3]))), y = Y(my(d[2])); put(d[0], x, y + 16, "600 10.5px system-ui,sans-serif", "#cfe0ff"); put(d[1], x, y + 29, "500 10px system-ui,sans-serif", "#cfe0ff"); });
      }
      // tên tỉnh: tỉnh to trước, chỗ chật thì bỏ; phóng to sẽ hiện thêm
      var used = [];
      M.prov.slice().sort(function (a, b) { return b.size - a.size; }).forEach(function (v) {
        if (v.star || k < W * 18) return; var x = X(v.c[0]), y = Y(v.c[1]); if (x < 0 || x > W || y < 0 || y > H) return;
        g.font = "500 10.5px system-ui,sans-serif"; var w = g.measureText(v.n).width;
        if (used.some(function (u) { return Math.abs(u[0] - x) < (u[2] + w) / 2 + 3 && Math.abs(u[1] - y) < 13; })) return;
        used.push([x, y, w]); put(v.n, x, y, g.font, "rgba(215,228,255,.85)");
      });
      g.font = "10px system-ui,sans-serif"; g.textAlign = "left"; g.fillStyle = "rgba(190,205,240,.7)"; g.fillText("© OpenStreetMap · Natural Earth", 8, H - 8);
      dirty = false;
    }
    function frame(ts) {
      if (!cv.isConnected) { root.removeEventListener("resize", size); return; }
      root.requestAnimationFrame(frame); if (!W) { size(); return; }
      var t = still ? 0 : ts / 1000, el = still ? 1e9 : ts - t0;
      if (dirty) land(); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(off, 0, 0); c.setTransform(D, 0, 0, D, 0, 0);
      var o = { x: X(list[0].x), y: Y(list[0].y2) }; hit = [];
      list.forEach(function (s, i) {
        var q = { x: X(s.x), y: Y(s.y2) }, p1 = Math.max(0, Math.min(1, (el - 300 - i * 420) / 1200)), e = 1 - Math.pow(1 - p1, 3);
        if (i && p1 > 0) {
          var cx = (o.x + q.x) / 2 - (q.y - o.y) * .22, cy = (o.y + q.y) / 2 + (q.x - o.x) * .22;
          var at = function (u) { return { x: (1 - u) * (1 - u) * o.x + 2 * (1 - u) * u * cx + u * u * q.x, y: (1 - u) * (1 - u) * o.y + 2 * (1 - u) * u * cy + u * u * q.y }; };
          c.strokeStyle = "rgba(255,205,120," + (sel && sel !== s ? .2 : .8) + ")"; c.lineWidth = 1.3; c.beginPath(); c.moveTo(o.x, o.y); for (var u = .04; u <= e + .001; u += .04) { var p = at(u); c.lineTo(p.x, p.y); } c.stroke();
          var head = at(p1 < 1 ? e : (t * .22 + i * .17) % 1); glow(head.x, head.y, 8, .95, "255,230,170");
        }
        if (p1 <= 0) return;
        var r = 3 + Math.min(8, Math.sqrt(s.who.length) * 1.5), tw = 1 + .14 * Math.sin(t * 2 + i);
        glow(q.x, q.y, r * 3.6 * tw * e, i ? .5 : .75, i ? "150,190,255" : "255,200,90");
        c.strokeStyle = i ? "rgba(220,232,255,.85)" : "#ffe09a"; c.lineWidth = 1; c.beginPath(); c.moveTo(q.x - r * 2 * tw * e, q.y); c.lineTo(q.x + r * 2 * tw * e, q.y); c.moveTo(q.x, q.y - r * 2 * tw * e); c.lineTo(q.x, q.y + r * 2 * tw * e); c.stroke();
        c.fillStyle = "#fff"; c.beginPath(); c.arc(q.x, q.y, r * .55 * e, 0, 6.283); c.fill();
        hit.push({ x: q.x, y: q.y, r: Math.max(22, r * 2), s: s });
      });
      var rects = [];
      list.slice().sort(function (a, b) { return (b === sel) - (a === sel) || b.who.length - a.who.length; }).forEach(function (s) {
        var qx = X(s.x), qy = Y(s.y2); if (qx < -20 || qx > W + 20 || qy < -20 || qy > H + 20) return;
        c.font = "600 12px system-ui,sans-serif"; var text = s.n + " · " + s.who.length, w = c.measureText(text).width + 12, x = Math.max(4, Math.min(W - w - 4, qx + 10)), y = qy - 24;
        if (s !== sel && rects.some(function (r) { return x < r[0] + r[2] && x + w > r[0] && y < r[1] + 18 && y + 18 > r[1]; })) return;
        rects.push([x, y, w]); c.fillStyle = s === sel ? "rgba(70,40,8,.94)" : "rgba(6,10,32,.82)"; c.fillRect(x, y, w, 18); c.fillStyle = s === list[0] ? "#ffdf94" : "#e8eeff"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(text, x + 6, y + 9.5); c.textBaseline = "alphabetic";
      });
    }
    function show(s, v) {
      sel = s || (v ? { prov: v } : null); dirty = true; if (!sel) { card.hidden = true; return; }
      var head = "<div class='saodc-top'><b>" + esc(s ? s.n : v.n) + "</b><button type='button' class='saodc-x' aria-label='" + L("Đóng", "Close", "关闭") + "'>✕</button></div>";
      card.innerHTML = head + (!s ? "<small>" + esc(L("Chưa ghi ai ở đây.", "Nobody recorded here.", "此地暂无记录。")) + "</small>" : "<small>" + esc((s === list[0] ? L("Đất gốc · ", "Origin · ", "祖籍 · ") : "") + s.who.length + L(" người", " people", " 人") + (s.y < 9999 ? L(" · sớm nhất sinh ", " · earliest born ", " · 最早生于 ") + s.y : "") + (s.from.length ? L(" · gồm ", " · includes ", " · 含 ") + s.from.join(", ") : "")) + "</small><ul>" + s.who.map(function (w) { return "<li><a href='#nguoi-" + esc(w.id) + "'>" + esc(w.name) + "</a>" + (w.y ? " <small>" + w.y + "</small>" : "") + "</li>"; }).join("") + "</ul>");
      card.hidden = false; card.querySelector(".saodc-x").onclick = function () { show(null); };
    }
    // kéo, chụm hai ngón, lăn chuột
    var pts = {}, down = null;
    var pos = function (e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.onpointerdown = function (e) { pts[e.pointerId] = pos(e); down = Object.keys(pts).length === 1 ? pos(e) : null; try { cv.setPointerCapture(e.pointerId); } catch (x) {} };
    cv.onpointermove = function (e) {
      var old = pts[e.pointerId]; if (!old) return; var now = pos(e), ids = Object.keys(pts);
      if (ids.length === 1) { if (down && Math.hypot(now[0] - down[0], now[1] - down[1]) < 8) return; down = null; ox += now[0] - old[0]; oy += now[1] - old[1]; moved = true; dirty = true; }
      else { var other = pts[ids[0] == e.pointerId ? ids[1] : ids[0]], d0 = Math.hypot(old[0] - other[0], old[1] - other[1]), d1 = Math.hypot(now[0] - other[0], now[1] - other[1]); if (d0 > 0 && d1 > 0) zoomAt(d1 / d0, (now[0] + other[0]) / 2, (now[1] + other[1]) / 2); ox += (now[0] - old[0]) / 2; oy += (now[1] - old[1]) / 2; }
      pts[e.pointerId] = now;
    };
    cv.onpointercancel = function (e) { delete pts[e.pointerId]; down = null; };
    cv.onpointerup = function (e) {
      delete pts[e.pointerId]; if (!down) return; var q = down, best = null, bd = 1e9; down = null;
      hit.forEach(function (h) { var d = Math.hypot(h.x - q[0], h.y - q[1]); if (d < h.r && d < bd) { bd = d; best = h; } });
      if (best) return show(best.s);
      var x = (q[0] - ox) / k, y = (q[1] - oy) / k, v = M.prov.filter(function (v) { return v.r.some(function (r) { return inside(r.p, x, y); }); })[0];
      show(v && v.star, v);
    };
    cv.addEventListener("wheel", function (e) { e.preventDefault(); var q = pos(e); zoomAt(Math.exp(-e.deltaY * .0015), q[0], q[1]); }, { passive: false });
    box.querySelector(".saodc-play").onclick = function () { show(null); zoom = "vn"; fit(); t0 = performance.now(); };
    box.querySelector(".saodc-full").onclick = function () { box.classList.toggle("full"); moved = false; size(); };
    box.querySelector(".saodc-in").onclick = function () { zoomAt(1.6, W / 2, H / 2); };
    box.querySelector(".saodc-out").onclick = function () { zoomAt(1 / 1.6, W / 2, H / 2); };
    var z = box.querySelector(".saodc-zoom"); if (!far) z.hidden = true; z.onclick = function () { zoom = zoom === "vn" ? "all" : "vn"; fit(); };
    root.addEventListener("resize", size); size(); root.requestAnimationFrame(frame);
  }
  var seq = 0;
  P["sao-di-cu"] = function () {
    var id = "saodc-" + (++seq), data = gather(), title = L("Bản đồ sao di cư", "Migration star map", "迁徙星图");
    var tries = 0; if (data.list.length) (function wait() { var el = document.getElementById(id); if (!el) { if (++tries < 60) root.setTimeout(wait, 30); return; }
      loadGeo().then(function (geo) { if (el.isConnected) start(el, data, prepare(geo, data)); }).catch(function (e) { if (root.console) console.warn(e); el.innerHTML = "<p style='color:#f6eeda;padding:20px'>" + esc(L("Chưa tải được bản đồ. Hãy kiểm tra mạng rồi mở lại trang này.", "Could not load the map.", "地图加载失败。")) + "</p>"; }); })();
    return { title: title, html: "<h1>" + esc(title) + "</h1>" + (data.list.length ? "<p class='muted'>" + esc(L("Mỗi ngôi sao là một nơi có người trong dòng họ. Sao vàng là nơi có người sinh sớm nhất. Chạm vào sao để xem tên.", "Each star is a place where relatives are recorded. Gold marks the earliest. Tap a star.", "每颗星是族人所在之地，金星为最早之地。")) + "</p><div><div class='saodc' id='" + id + "'><canvas role='img' aria-label='" + esc(title) + "'></canvas><div class='saodc-bt'><button type='button' class='saodc-play' aria-label='" + L("Xem lại hành trình", "Replay", "重播") + "'>↻</button><button type='button' class='saodc-in' aria-label='" + L("Phóng to", "Zoom in", "放大") + "'>+</button><button type='button' class='saodc-out' aria-label='" + L("Thu nhỏ", "Zoom out", "缩小") + "'>−</button><button type='button' class='saodc-zoom' aria-label='" + L("Xem cả nước ngoài", "World view", "查看海外") + "'>🌏</button><button type='button' class='saodc-full' aria-label='" + L("Toàn màn hình", "Full screen", "全屏") + "'>⛶</button></div><div class='saodc-card' hidden></div></div></div>" : "<p class='muted'>" + esc(L("Chưa có ai ghi nơi sinh hoặc địa chỉ có tên tỉnh, thành.", "No recorded places yet.", "尚无地点记录。")) + "</p>") +
      (data.miss ? "<p class='muted'>" + esc(L(data.miss + " người chưa ghi tỉnh, thành nên chưa lên bản đồ. Hãy bổ sung Nơi sinh trong hồ sơ.", data.miss + " people have no recognised place yet.", data.miss + " 人尚无可识别地点。")) + "</p>" : "") };
  };
  var g = U.GROUPS.filter(function (x) { return x[0] === "tu-lieu"; })[0];
  if (g && !g[2].some(function (x) { return x[0] === "sao-di-cu"; })) g[2].splice(2, 0, ["sao-di-cu", "nav.sao_di_cu"]);
})(typeof window !== "undefined" ? window : globalThis);
/*END:saodicu*/
