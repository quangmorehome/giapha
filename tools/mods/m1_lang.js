/*MOD:lang*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.lang_ho", ["Làng họ", "Clan village", "家族村落"]);
  var ST = { sel: -1, raf: 0, hov: -2 };
  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function nm(p) { return U.nameOf ? U.nameOf(p.id) : (p.ten || ""); }
  function collect() {
    var V = U.view(), roots = U.rootsOf ? U.rootsOf() : [];
    function desc(id, seen) { seen = seen || {}; if (seen[id]) return []; seen[id] = 1; var out = [V.by[id]].filter(Boolean); U.famKids(id).forEach(function (k) { if (V.by[k.id]) out = out.concat(desc(k.id, seen)); }); return out; }
    if (!roots.length) return { root: null, chis: [] };
    var best = roots.slice().sort(function (a, b) { return desc(b.id).length - desc(a.id).length; })[0], anchor = best, anchors = U.famKids(best.id).filter(function (k) { return V.by[k.id]; });
    while (anchors.length === 1) { anchor = anchors[0]; anchors = U.famKids(anchor.id).filter(function (k) { return V.by[k.id]; }); }
    var chis = anchors.map(function (a) {
      var mem = desc(a.id), alive = mem.filter(function (p) { return p.con_song !== false; }).length, gens = mem.map(function (p) { return U.gen(p) || 0; }).filter(Boolean);
      var label = a.chi && String(a.chi).trim() ? a.chi : L("Chi ", "Branch ", "支·") + (a.ten || nm(a));
      return { a: a, name: label, mem: mem, alive: alive, g0: gens.length ? Math.min.apply(0, gens) : 0, g1: gens.length ? Math.max.apply(0, gens) : 0 };
    });
    return { root: best, anchor: anchor, chis: chis, total: desc(best.id).length };
  }
  P["lang-ho"] = function () {
    var D = collect();
    if (!D.root) return { title: t("nav.lang_ho"), html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">🏘️</span><div class="pg-tx"><h1>' + esc(t("nav.lang_ho")) + '</h1></div></header><p class="muted">' + L("Chưa có dữ liệu.", "No data yet.", "暂无数据。") + '</p>' };
    ST.D = D; ST.sel = -1;
    return { title: t("nav.lang_ho"), after: mount,
      html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">🏘️</span><div class="pg-tx"><h1>' + esc(t("nav.lang_ho")) + '</h1><p class="pg-sub">' + esc(L("Mỗi chi là một ngôi nhà; nhà càng lớn, chi càng đông người. Chạm vào nhà để xem người trong chi.", "Each branch is a house; the bigger the house, the more members. Tap a house to see its people.", "每一支是一座房子，房子越大，成员越多。点击房子查看该支成员。")) + '</p></div><i class="pg-orn" aria-hidden="true"></i></header>' +
        '<div class="lh-wrap"><canvas id="lh-cv" tabindex="0" aria-label="' + esc(L("Sa bàn làng họ", "Clan village model", "宗族村落沙盘")) + '"></canvas></div>' +
        '<div class="lh-chips" id="lh-chips">' + D.chis.map(function (c, i) { return '<button type="button" class="lh-chip" data-act="lh-sel" data-i="' + i + '">🏠 ' + esc(c.name) + ' <b>' + c.mem.length + '</b></button>'; }).join("") + "</div>" +
        '<div class="card lh-card" id="lh-card"><p class="muted">' + L("Chạm vào một ngôi nhà để xem chi tiết.", "Tap a house to see details.", "点击一座房子查看详情。") + '</p></div>' };
  };
  if (U.hubWrap) U.hubWrap("lang-ho");
  function card(i) {
    var D = ST.D, box = document.getElementById("lh-card"); if (!box) return;
    if (i < 0) { box.innerHTML = '<h2>🏯 ' + L('Từ đường ', 'Ancestral hall ', '祠堂 ') + esc(D.root.ho || "") + '</h2><p>' + L('Thủy tổ: ', 'Founder: ', '始祖：') + '<a href="#nguoi-' + esc(D.root.id) + '">' + esc(nm(D.root)) + '</a> · ' + L('Toàn họ ', 'Whole clan: ', '全族 ') + '<b>' + D.total + '</b> ' + L('người, ', 'people, ', '人，') + '<b>' + D.chis.length + '</b> ' + L('chi.', 'branches.', '支。') + '</p>'; return; }
    var c = D.chis[i], mem = c.mem.slice().sort(function (a, b) { return (U.gen(a) || 99) - (U.gen(b) || 99) || (a.thu_tu_con || 0) - (b.thu_tu_con || 0); });
    var chips = mem.slice(0, 40).map(function (p) { return '<a class="chip" href="#nguoi-' + esc(p.id) + '">' + (p.gioi_tinh === "nu" ? "👩" : "👨") + " " + esc(nm(p)) + "</a>"; }).join(" ");
    box.innerHTML = '<h2>🏠 ' + esc(c.name) + '</h2><p>' + L('Tổ chi: ', 'Branch head: ', '支祖：') + '<a href="#nguoi-' + esc(c.a.id) + '">' + esc(nm(c.a)) + '</a> · <b>' + c.mem.length + '</b> ' + L('người (còn sống ', 'people (living: ', '人（健在 ') + '<b>' + c.alive + '</b>' + L(')', ')', '）') + (c.g0 ? L(' · đời ', ' · gen. ', ' · 第') + c.g0 + (c.g1 > c.g0 ? "–" + c.g1 : "") : "") + '</p><div class="lh-mem">' + chips + (mem.length > 40 ? ' <span class="muted">… ' + L('và ', 'and ', '还有 ') + (mem.length - 40) + L(' người nữa', ' more', ' 人') + '</span>' : "") + "</div>";
    Array.prototype.forEach.call(document.querySelectorAll(".lh-chip"), function (b, j) { b.classList.toggle("on", j === i); });
  }
  U.acts["lh-sel"] = function (el) { ST.sel = +el.getAttribute("data-i"); card(ST.sel); };
  function mount() {
    var cv = document.getElementById("lh-cv"); if (!cv) return; var D = ST.D, ctx = cv.getContext("2d"), W = 0, H = 0, DPR = Math.min(2, G.devicePixelRatio || 1), houses = [], S = 1, OX = 0, OY = 0;
    var RM = G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cancelAnimationFrame(ST.raf);
    function layout() {
      var r = cv.parentNode.getBoundingClientRect(); W = Math.max(300, Math.round(r.width)); H = Math.round(Math.min(W * .85, 620)); cv.width = W * DPR; cv.height = H * DPR; cv.style.width = W + "px"; cv.style.height = H + "px";
      var lat = []; for (var i = 1; i <= 7; i++) for (var j = 1; j <= 7; j++) lat.push([i, j]);
      lat.sort(function (a, b) { return (a[0] + a[1]) - (b[0] + b[1]) || Math.abs(a[0] - a[1]) - Math.abs(b[0] - b[1]) || a[0] - b[0]; });
      houses = [{ gx: 0, gy: 0, k: 1.45, root: true, c: null }]; D.chis.forEach(function (c, n) { var q = lat[n % lat.length], mx = Math.max(1, D.chis.reduce(function (m, x) { return Math.max(m, x.mem.length); }, 1)); houses.push({ gx: q[0] * 3, gy: q[1] * 3, k: .7 + .45 * Math.sqrt(c.mem.length / mx), c: c, i: n, rot: hash(c.name) }); });
      var xs = [], ys = []; houses.forEach(function (h) { xs.push((h.gx - h.gy) * 48, (h.gx - h.gy) * 48 - 70, (h.gx - h.gy) * 48 + 70); ys.push((h.gx + h.gy) * 24 - 110, (h.gx + h.gy) * 24 + 70); });
      var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys);
      S = Math.min((W - 24) / (x1 - x0), (H - 24) / (y1 - y0), 1.6); OX = W / 2 - (x0 + x1) / 2 * S; OY = H / 2 - (y0 + y1) / 2 * S;
      houses.forEach(function (h) { h.x = OX + (h.gx - h.gy) * 48 * S; h.y = OY + (h.gx + h.gy) * 24 * S; });
    }
    function poly(pts, fill, stroke) { ctx.beginPath(); pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); } }
    function house(h, t0, sel) {
      var k = h.k * S, a = 40 * k, b = 20 * k, Hh = 30 * k, x = h.x, y = h.y, hue = h.root ? 42 : (hash(h.c.name) % 4) * 6 + 8;
      var roofL = h.root ? "#b8862b" : "hsl(" + hue + ",55%,34%)", roofR = h.root ? "#e0b050" : "hsl(" + hue + ",58%,44%)";
      ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.ellipse(x + 6 * k, y + 4 * k, a * 1.15, b * 1.1, 0, 0, 7); ctx.fill();
      var W_ = [x - a, y], S_ = [x, y + b], E_ = [x + a, y], N_ = [x, y - b], ap = [x, y - Hh - 30 * k], oh = 1.16;
      poly([W_, S_, [S_[0], S_[1] - Hh], [W_[0], W_[1] - Hh]], "#d8c7a0", "rgba(60,40,20,.5)"); poly([S_, E_, [E_[0], E_[1] - Hh], [S_[0], S_[1] - Hh]], "#efe0bb", "rgba(60,40,20,.5)");
      var Wp = [x - a * oh, y - Hh + 2 * k], Sp = [x, y + b * oh - Hh + 2 * k], Ep = [x + a * oh, y - Hh + 2 * k];
      poly([Wp, Sp, ap], roofL, "rgba(30,10,0,.6)"); poly([Sp, Ep, ap], roofR, "rgba(30,10,0,.6)");
      ctx.strokeStyle = "rgba(255,230,160,.35)"; ctx.lineWidth = 1; for (var q = 1; q < 5; q++) { var f = q / 5; ctx.beginPath(); ctx.moveTo(Sp[0] + (Wp[0] - Sp[0]) * f, Sp[1] + (Wp[1] - Sp[1]) * f); ctx.lineTo(Sp[0] + (ap[0] - Sp[0]) * f, Sp[1] + (ap[1] - Sp[1]) * f); ctx.stroke(); }
      ctx.fillStyle = "#4a2a14"; var dx = x + a * .5, dy = y + b * .5; poly([[dx - 7 * k, dy - Hh * .1], [dx + 7 * k, dy - Hh * .1 - 3 * k], [dx + 7 * k, dy - Hh * .85 - 3 * k], [dx - 7 * k, dy - Hh * .85]], "#5a3218", "#d9a441");
      var fl = .5 + .5 * Math.sin(t0 * 2 + h.gx); ctx.fillStyle = "rgba(255,190,80," + (.55 + .35 * fl) + ")"; poly([[x - a * .55, y + b * .45 - Hh * .35], [x - a * .3, y + b * .6 - Hh * .35], [x - a * .3, y + b * .6 - Hh * .7], [x - a * .55, y + b * .45 - Hh * .7]], ctx.fillStyle, "#7a5230");
      if (h.root) { ctx.fillStyle = "#b8232f"; ctx.fillRect(x + a * 1.05, y - Hh - 44 * k, 2, 40 * k); ctx.beginPath(); ctx.moveTo(x + a * 1.05 + 2, y - Hh - 44 * k); ctx.lineTo(x + a * 1.05 + 2 + 18 * k + 3 * Math.sin(t0 * 3), y - Hh - 38 * k); ctx.lineTo(x + a * 1.05 + 2, y - Hh - 32 * k); ctx.fill(); }
      if (!RM && (h.root || h.c.alive > 0)) for (var s = 0; s < 3; s++) { var ph = ((t0 * .25 + s / 3 + (h.gx % 5) * .13) % 1), sx = x + a * .18 + Math.sin(ph * 6 + s) * 5 * k, sy = y - Hh - 10 * k - ph * 34 * k; ctx.fillStyle = "rgba(235,235,235," + (.5 * (1 - ph)) + ")"; ctx.beginPath(); ctx.arc(sx, sy, (3 + ph * 7) * k, 0, 7); ctx.fill(); }
      if (sel) { ctx.strokeStyle = "rgba(255,214,120,.95)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y + 2, a * 1.3, b * 1.35, 0, 0, 7); ctx.stroke(); }
      ctx.font = "600 " + Math.max(11, 12 * Math.min(1.2, S)) + "px system-ui,sans-serif"; ctx.textAlign = "center"; var tx = h.root ? L("Từ đường", "Hall", "祠堂") + " · " + D.total : h.c.name + " · " + h.c.mem.length, tw = ctx.measureText(tx).width + 12, ty = y + b * 1.35 + 14 * S;
      ctx.fillStyle = "rgba(20,14,10,.72)"; ctx.beginPath(); (ctx.roundRect ? ctx.roundRect(x - tw / 2, ty - 11, tw, 17, 8) : ctx.rect(x - tw / 2, ty - 11, tw, 17)); ctx.fill(); ctx.fillStyle = sel ? "#ffd979" : "#f5ead0"; ctx.fillText(tx, x, ty + 2);
    }
    function tree(x, y, s, t0, seed) { var sw = Math.sin(t0 * 1.3 + seed) * 1.5 * s; ctx.fillStyle = "#5a3d22"; ctx.fillRect(x - 2 * s, y - 14 * s, 4 * s, 14 * s); ctx.fillStyle = "#2f7a3a"; ctx.beginPath(); ctx.ellipse(x + sw, y - 24 * s, 13 * s, 15 * s, 0, 0, 7); ctx.fill(); ctx.fillStyle = "#3d9448"; ctx.beginPath(); ctx.ellipse(x + sw - 3 * s, y - 28 * s, 8 * s, 9 * s, 0, 0, 7); ctx.fill(); }
    function draw(ts) {
      if (!RM && (document.hidden || (ST.lt && ts - ST.lt < 33))) { ST.raf = requestAnimationFrame(draw); return; } ST.lt = ts;
      var t0 = ts / 1000; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#9fd0f0"); g.addColorStop(.38, "#dff0ee"); g.addColorStop(.39, "#7fb85a"); g.addColorStop(1, "#4f8f3e"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.75)"; [[.15, .1], [.55, .07], [.8, .15]].forEach(function (c, i) { var cx = ((c[0] * W + t0 * (4 + i)) % (W + 120)) - 60; ctx.beginPath(); ctx.ellipse(cx, c[1] * H, 46, 12, 0, 0, 7); ctx.ellipse(cx + 24, c[1] * H - 6, 30, 11, 0, 0, 7); ctx.fill(); });
      ctx.fillStyle = "#5f8f6a"; ctx.beginPath(); ctx.moveTo(0, H * .39); for (var mx = 0; mx <= W; mx += 20) ctx.lineTo(mx, H * .39 - 30 - 22 * Math.sin(mx / 70) - 14 * Math.sin(mx / 33 + 2)); ctx.lineTo(W, H * .39); ctx.fill();
      var r0 = houses[0], pathY = r0.y;
      ctx.strokeStyle = "rgba(210,185,130,.85)"; ctx.lineWidth = 18 * S; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(r0.x, r0.y + 20 * S); houses.slice(1).forEach(function (h, i) { if (i < 3) ctx.lineTo(h.x, h.y); }); ctx.stroke();
      var rg = ctx.createLinearGradient(0, H * .62, W, H); rg.addColorStop(0, "rgba(90,170,220,.85)"); rg.addColorStop(1, "rgba(60,140,200,.85)"); ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(0, H * .86); for (var rx = 0; rx <= W; rx += 14) ctx.lineTo(rx, H * .86 + Math.sin(rx / 50 + t0) * 4 - rx * .05); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
      var items = []; houses.forEach(function (h, i) { items.push({ y: h.y, f: function () { house(h, t0, i === ST.sel + 1 || (i - 1 === ST.hov && ST.sel + 1 !== i)); } }); });
      for (var q = 0; q < 26; q++) { var sd = hash("t" + q), tx = ((sd % 1000) / 1000) * W, ty = H * .44 + (((sd >> 10) % 1000) / 1000) * H * .52; if (houses.some(function (h) { return Math.abs(h.x - tx) < 70 * S && Math.abs(h.y - ty) < 40 * S; })) continue; (function (tx, ty, sd) { items.push({ y: ty, f: function () { tree(tx, ty, S * (.8 + (sd % 5) / 10), t0, sd); } }); })(tx, ty, sd); }
      items.sort(function (a, b) { return a.y - b.y; }).forEach(function (o) { o.f(); });
      if (!RM || !ST.drawn) { ST.drawn = 1; ST.raf = requestAnimationFrame(draw); }
    }
    function pick(e) { var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, best = -2, bd = 1e9; houses.forEach(function (h, i) { var d = Math.hypot((x - h.x) / (50 * h.k * S), (y - (h.y - 20 * h.k * S)) / (48 * h.k * S)); if (d < 1 && d < bd) { bd = d; best = i - 1; } }); return best; }
    cv.onclick = function (e) { var i = pick(e); if (i === -2) return; ST.sel = i; card(i); };
    cv.onpointermove = function (e) { var i = pick(e); ST.hov = i; cv.style.cursor = i === -2 ? "default" : "pointer"; };
    layout(); ST.drawn = 0; card(-1); ST.raf = requestAnimationFrame(draw);
    G.addEventListener("resize", function () { if (cv.isConnected) layout(); });
    var chk = setInterval(function () { if (!cv.isConnected) { cancelAnimationFrame(ST.raf); clearInterval(chk); } }, 1500);
  }
  function toHub(id, key) { var H = U.HUBS && U.HUBS["coi-nguon"]; if (!H) return; if (!H.members.some(function (m) { return m[0] === id; })) H.members.push([id, key]); U.HUB_OF[id] = "coi-nguon"; U.navMap[id] = "coi-nguon"; U.hubWrap(id); }
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  toHub("lang-ho", "nav.lang_ho");
})(typeof window !== "undefined" ? window : globalThis);
/*END:lang*/
