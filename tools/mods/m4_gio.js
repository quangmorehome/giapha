/*MOD:gio*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc;
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.trinh_chieu", ["Trình chiếu ngày giỗ", "Memorial slideshow", "忌日放映"]);
  function dead(p) { return p.con_song === false; }
  function gio(p) { return p.gio_ngay_am && p.gio_thang_am ? p.gio_ngay_am + "/" + p.gio_thang_am + " âm lịch" : ""; }
  function yrs(p) { return (p.sinh && p.sinh.nam || "?") + " – " + (p.mat && p.mat.nam || "?"); }
  function sents(s) { return String(s || "").split(/(?<=[.!?])\s+/).filter(Boolean); }
  function chunks(arr, n) { var o = []; for (var i = 0; i < arr.length; i += n) o.push(arr.slice(i, i + n).join(" ")); return o; }
  function slides(p) {
    var V = U.view(), o = [], img = p.anh_dai_dien;
    o.push({ k: "title", h: '<div class="gs-big">' + esc(U.fullName(p)) + '</div><div class="gs-sub">' + esc(yrs(p)) + "</div>" + (gio(p) ? '<div class="gs-sub">Ngày giỗ: ' + esc(gio(p)) + "</div>" : "") + (p.dao_hieu ? '<div class="gs-sm">Đạo hiệu: ' + esc(p.dao_hieu) + "</div>" : "") });
    if (img && /^(https?:|data:|\.\/|\/)/.test(String(img))) o.push({ k: "img", h: '<img class="gs-img" alt="" src="' + esc(img) + '">' });
    chunks(sents(p.tieu_su), 2).forEach(function (c) { o.push({ k: "bio", h: '<div class="gs-txt">' + esc(c) + "</div>" }); });
    var tt = p.thanh_tich; if (typeof tt === "string") tt = tt.split(/\n|;/); if (Array.isArray(tt)) tt.filter(function (x) { return typeof x === "string" && x.trim(); }).slice(0, 6).forEach(function (x) { o.push({ k: "tt", h: '<div class="gs-lbl">Công đức · thành tích</div><div class="gs-txt">' + esc(x.trim()) + "</div>" }); });
    var kids = U.famKids ? U.famKids(p.id) : []; kids = (kids || []).map(function (k) { return V.by[k.id || k] || k; }).filter(function (k) { return k && k.id; });
    if (kids.length) o.push({ k: "kids", h: '<div class="gs-lbl">Con cháu nối dõi</div><div class="gs-txt">' + kids.map(function (k) { return esc(U.fullName(k)); }).join(" · ") + "</div>" });
    o.push({ k: "end", h: '<div class="gs-big">Con cháu nhớ ơn</div><div class="gs-sub">Uống nước nhớ nguồn</div>' });
    return o;
  }
  var ST = null;
  function music(on) {
    if (!on) { if (ST && ST.au) { try { ST.au.close(); } catch (e) {} ST.au = null; } return; }
    try {
      var A = new (G.AudioContext || G.webkitAudioContext)(), g = A.createGain(); g.gain.value = 0.0001; g.gain.exponentialRampToValueAtTime(0.06, A.currentTime + 3); g.connect(A.destination);
      [196, 246.94, 293.66, 392].forEach(function (f, i) { var o = A.createOscillator(), l = A.createOscillator(), lg = A.createGain(); o.type = "sine"; o.frequency.value = f; l.frequency.value = 0.1 + i * 0.04; lg.gain.value = 0.3; var og = A.createGain(); og.gain.value = 0.5; l.connect(lg); lg.connect(og.gain); o.connect(og); og.connect(g); o.start(); l.start(); });
      ST.au = A;
    } catch (e) {}
  }
  function close() { if (!ST) return; clearInterval(ST.tm); music(false); ST.root.remove(); document.removeEventListener("keydown", ST.key); ST = null; }
  function show() {
    var s = ST.sl[ST.i]; ST.stage.className = "gs-stage k-" + s.k; ST.stage.innerHTML = '<div class="gs-in">' + s.h + "</div>";
    ST.bar.style.width = ((ST.i + 1) / ST.sl.length * 100) + "%"; ST.cnt.textContent = (ST.i + 1) + "/" + ST.sl.length + " · " + ST.name;
  }
  function go(d) { if (!ST) return; var n = ST.i + d; if (n >= ST.sl.length) { if (ST.qi < ST.queue.length - 1) { ST.qi++; load(); return; } ST.i = ST.sl.length - 1; ST.play = false; ST.pp.textContent = "▶"; return; } if (n < 0) n = 0; ST.i = n; show(); }
  function load() { var p = ST.queue[ST.qi]; ST.sl = slides(p); ST.i = 0; ST.name = U.fullName(p); show(); }
  function start(list) {
    close(); if (!list.length) return;
    var r = document.createElement("div"); r.className = "gs-root";
    r.innerHTML = '<div class="gs-bar"><i></i></div><div class="gs-stage"></div><div class="gs-ctl"><span class="gs-cnt"></span><button data-g="prev" aria-label="Lùi">‹</button><button data-g="pp" aria-label="Phát/dừng">❚❚</button><button data-g="next" aria-label="Tiến">›</button><button data-g="mus" aria-label="Nhạc">♪</button><button data-g="x" aria-label="Đóng">✕</button></div>';
    document.body.appendChild(r);
    ST = { root: r, stage: r.querySelector(".gs-stage"), bar: r.querySelector(".gs-bar i"), cnt: r.querySelector(".gs-cnt"), pp: r.querySelector('[data-g=pp]'), queue: list, qi: 0, play: true, mus: false };
    ST.key = function (e) { if (e.key === "Escape") close(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); else if (e.key === " ") { e.preventDefault(); r.querySelector("[data-g=pp]").click(); } };
    document.addEventListener("keydown", ST.key);
    r.onclick = function (e) { var b = e.target.closest("[data-g]"); if (!b) { return; } var a = b.getAttribute("data-g");
      if (a === "x") close(); else if (a === "prev") go(-1); else if (a === "next") go(1);
      else if (a === "pp") { ST.play = !ST.play; b.textContent = ST.play ? "❚❚" : "▶"; }
      else if (a === "mus") { ST.mus = !ST.mus; music(ST.mus); b.classList.toggle("on", ST.mus); } };
    ST.tm = setInterval(function () { if (ST && ST.play) go(1); }, 7000);
    load();
    try { if (r.requestFullscreen) r.requestFullscreen().catch(function () {}); } catch (e) {}
  }
  U.acts["gs-one"] = function (el) { var p = U.view().by[el.getAttribute("data-id")]; if (p) start([p]); };
  U.acts["gs-all"] = function () { start(U.view().list.filter(dead).sort(function (a, b) { return (a.the_thu || 0) - (b.the_thu || 0); })); };
  P["trinh-chieu-gio"] = function () {
    var L = U.view().list.filter(dead).sort(function (a, b) { return (a.gio_thang_am || 99) - (b.gio_thang_am || 99) || (a.gio_ngay_am || 99) - (b.gio_ngay_am || 99); });
    return { title: t("nav.trinh_chieu"), html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">🕯️</span><div class="pg-tx"><h1>' + esc(t("nav.trinh_chieu")) + '</h1><p class="pg-sub">Chiếu tiểu sử, công đức và con cháu của tiền nhân cho cả họ cùng xem trong ngày giỗ. Tự chuyển trang, có nhạc nền nhẹ, bấm ✕ hoặc Esc để thoát.</p></div></header>' +
      '<div class="card"><button class="btn" data-act="gs-all">▶ Chiếu toàn bộ tiền nhân (theo đời)</button><p class="muted">Hoặc chọn một vị để chiếu riêng (xếp theo ngày giỗ):</p><ul class="gs-list">' + L.map(function (p) { return '<li><span><b>' + esc(U.fullName(p)) + "</b> <small>" + esc(gio(p) || "chưa rõ ngày giỗ") + '</small></span><button class="btn" data-act="gs-one" data-id="' + esc(p.id) + '">▶</button></li>'; }).join("") + "</ul></div>" };
  };
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  GP.mods.nav("gia-pha", "trinh-chieu-gio", "nav.trinh_chieu");
})(typeof window !== "undefined" ? window : globalThis);
/*END:gio*/
