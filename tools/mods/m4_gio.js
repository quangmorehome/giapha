/*MOD:gio*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.trinh_chieu", ["Trình chiếu ngày giỗ", "Memorial slideshow", "忌日放映"]);
  function dead(p) { return p.con_song === false; }
  function gio(p) { return p.gio_ngay_am && p.gio_thang_am ? p.gio_ngay_am + "/" + p.gio_thang_am + L(" âm lịch", " (lunar)", " (农历)") : ""; }
  function yrs(p) { return (p.sinh && p.sinh.nam || "?") + " – " + (p.mat && p.mat.nam || "?"); }
  function sents(s) { return (String(s || "").match(/[^.!?]+[.!?]*\s*/g) || []).map(function (x) { return x.trim(); }).filter(Boolean); }
  function chunks(arr, n) { // gộp câu thành đoạn ≤ n ký tự; câu quá dài thì cắt ở dấu cách
    var o = [], cur = "";
    arr.forEach(function (x) {
      while (x.length > n) { var k = x.lastIndexOf(" ", n); if (k < n / 2) k = n; if (cur) { o.push(cur); cur = ""; } o.push(x.slice(0, k).trim()); x = x.slice(k).trim(); }
      if (cur && (cur + " " + x).length > n) { o.push(cur); cur = ""; }
      cur = cur ? cur + " " + x : x;
    });
    if (cur) o.push(cur); return o;
  }
  function slides(p) {
    var V = U.view(), o = [], img = p.anh_dai_dien;
    o.push({ k: "title", h: '<div class="gs-big">' + esc(U.fullName(p)) + '</div><div class="gs-sub">' + esc(yrs(p)) + "</div>" + (gio(p) ? '<div class="gs-sub">' + L('Ngày giỗ: ', 'Memorial day: ', '忌日：') + esc(gio(p)) + "</div>" : "") + (p.dao_hieu ? '<div class="gs-sm">' + L('Đạo hiệu: ', 'Dharma name: ', '法号：') + esc(p.dao_hieu) + "</div>" : "") });
    if (img && /^(https?:|data:|\.\/|\/)/.test(String(img))) o.push({ k: "img", h: '<img class="gs-img" alt="" src="' + esc(img) + '">' });
    chunks(sents(p.tieu_su), 180).forEach(function (c) { o.push({ k: "bio", h: '<div class="gs-txt">' + esc(c) + "</div>" }); });
    var tt = p.thanh_tich; if (typeof tt === "string") tt = tt.split(/\n|;/); if (Array.isArray(tt)) tt.filter(function (x) { return typeof x === "string" && x.trim(); }).slice(0, 6).forEach(function (x) { o.push({ k: "tt", h: '<div class="gs-lbl">' + L('Công đức · thành tích', 'Merits and achievements', '功德与成就') + '</div><div class="gs-txt">' + esc(x.trim()) + "</div>" }); });
    var kids = U.famKids ? U.famKids(p.id) : []; kids = (kids || []).map(function (k) { return V.by[k.id || k] || k; }).filter(function (k) { return k && k.id; });
    if (kids.length) o.push({ k: "kids", h: '<div class="gs-lbl">' + L('Con cháu nối dõi', 'Descendants', '子孙后代') + '</div><div class="gs-txt">' + kids.map(function (k) { return esc(U.fullName(k)); }).join(" · ") + "</div>" });
    o.push({ k: "end", h: '<div class="gs-big">' + L('Con cháu nhớ ơn', 'Remembered with gratitude', '子孙铭记感恩') + '</div><div class="gs-sub">' + L('Uống nước nhớ nguồn', 'Remember the source when you drink the water', '饮水思源') + '</div>' });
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
  function close() { if (!ST) return; clearTimeout(ST.tm); music(false); ST.root.remove(); document.removeEventListener("keydown", ST.key); ST = null; }
  function show() {
    var s = ST.sl[ST.i]; ST.stage.className = "gs-stage k-" + s.k; ST.stage.innerHTML = '<div class="gs-in">' + s.h + "</div>";
    ST.bar.style.width = ((ST.i + 1) / ST.sl.length * 100) + "%"; ST.cnt.textContent = (ST.i + 1) + "/" + ST.sl.length + " · " + ST.name;
  }
  function go(d) { if (!ST) return; var n = ST.i + d; if (n >= ST.sl.length) { if (ST.qi < ST.queue.length - 1) { ST.qi++; load(); return; } ST.i = ST.sl.length - 1; ST.play = false; ST.pp.textContent = "▶"; return; } if (n < 0) n = 0; ST.i = n; show(); }
  function load() { var p = ST.queue[ST.qi]; ST.sl = slides(p); ST.i = 0; ST.name = U.fullName(p); show(); }
  function start(list) {
    close(); if (!list.length) return;
    var r = document.createElement("div"); r.className = "gs-root";
    r.innerHTML = '<div class="gs-bar"><i></i></div><div class="gs-stage"></div><div class="gs-ctl"><span class="gs-cnt"></span><button data-g="prev" aria-label="' + L("Lùi", "Back", "上一页") + '">‹</button><button data-g="pp" aria-label="' + L("Phát/dừng", "Play/pause", "播放/暂停") + '">❚❚</button><button data-g="next" aria-label="' + L("Tiến", "Next", "下一页") + '">›</button><button data-g="mus" aria-label="' + L("Nhạc", "Music", "音乐") + '">♪</button><button data-g="x" aria-label="' + L("Đóng", "Close", "关闭") + '">✕</button></div>';
    document.body.appendChild(r);
    ST = { root: r, stage: r.querySelector(".gs-stage"), bar: r.querySelector(".gs-bar i"), cnt: r.querySelector(".gs-cnt"), pp: r.querySelector('[data-g=pp]'), queue: list, qi: 0, play: true, mus: false };
    ST.key = function (e) { if (e.key === "Escape") close(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); else if (e.key === " ") { e.preventDefault(); r.querySelector("[data-g=pp]").click(); } };
    document.addEventListener("keydown", ST.key);
    r.onclick = function (e) { var b = e.target.closest("[data-g]"); if (!b) { return; } var a = b.getAttribute("data-g");
      if (a === "x") close(); else if (a === "prev") go(-1); else if (a === "next") go(1);
      else if (a === "pp") { ST.play = !ST.play; b.textContent = ST.play ? "❚❚" : "▶"; }
      else if (a === "mus") { ST.mus = !ST.mus; music(ST.mus); b.classList.toggle("on", ST.mus); } };
    (function tick() { if (!ST) return; ST.tm = setTimeout(function () { if (ST && ST.play) go(1); tick(); }, 6000 + Math.min(9000, ((ST.sl && ST.sl[ST.i] && ST.sl[ST.i].h || "").length) * 12)); })();
    load();
    try { if (r.requestFullscreen) r.requestFullscreen().catch(function () {}); } catch (e) {}
  }
  U.acts["gs-one"] = function (el) { var p = U.view().by[el.getAttribute("data-id")]; if (p) start([p]); };
  U.acts["gs-all"] = function () { start(U.view().list.filter(dead).sort(function (a, b) { return (a.the_thu || 0) - (b.the_thu || 0); })); };
  function nextDays(p) { try { var g = GP.io.gioInfo(p); if (!g) return null; var td = U.today(), LU = GP.lunar, j0 = LU.jdFromDate(td[0], td[1], td[2]), rule = (GP.store.S.data.settings || {}).gio_thang_thieu || "cuoi"; for (var y = td[2]; y <= td[2] + 2; y++) { var a = LU.anniversary(g.ngay, g.thang, y, { leap: g.nhuan, rule: rule }); if (a && a.solar) { var d = LU.jdFromDate(a.solar[0], a.solar[1], a.solar[2]) - j0; if (d >= 0) return d; } } } catch (e) { } return null; }
  function row(p, d) { var tag = d == null ? "" : d === 0 ? ' <em class="gs-due">' + L("Hôm nay", "Today", "今天") + "</em>" : d <= 30 ? ' <em class="gs-due">' + L("còn " + d + " ngày", d + " days left", "还有" + d + "天") + "</em>" : ""; return '<li><span><b>' + esc(U.fullName(p)) + "</b> <small>" + esc(gio(p) || L("chưa rõ ngày giỗ", "memorial day unknown", "忌日不详")) + "</small>" + tag + '</span><button class="btn" data-act="gs-one" data-id="' + esc(p.id) + '" aria-label="' + esc(L("Chiếu", "Play", "放映")) + '">▶</button></li>'; }
  P["trinh-chieu-gio"] = function () {
    var LST = U.view().list.filter(dead).map(function (p) { return [p, nextDays(p)]; }), KN = LST.filter(function (x) { return x[1] != null; }).sort(function (a, b) { return a[1] - b[1]; }), UK = LST.filter(function (x) { return x[1] == null; });
    return { title: t("nav.trinh_chieu"), html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">🕯️</span><div class="pg-tx"><h1>' + esc(t("nav.trinh_chieu")) + '</h1><p class="pg-sub">' + esc(L("Chiếu tiểu sử, công đức và con cháu của tiền nhân cho cả họ cùng xem trong ngày giỗ. Tự chuyển trang, có nhạc nền nhẹ, bấm ✕ hoặc Esc để thoát.", "Show the ancestors\' biographies, merits and descendants to the whole clan on the memorial day. Auto-advances with soft background music; press ✕ or Esc to exit.", "在忌日向全族放映先人的生平、功德与后代。自动翻页，配有轻柔背景音乐，点击✕或按Esc退出。")) + '</p></div></header>' +
      '<div class="card"><button class="btn" data-act="gs-all">▶ ' + L("Chiếu toàn bộ tiền nhân (theo đời)", "Play all ancestors (by generation)", "放映全部先人（按世代）") + '</button><p class="muted">' + L("Hoặc chọn một vị để chiếu riêng (người sắp đến ngày giỗ xếp trước):", "Or pick one person (nearest memorial day first):", "或选择一位单独放映（最近的忌日在前）：") + '</p><ul class="gs-list">' + KN.map(function (x) { return row(x[0], x[1]); }).join("") + '</ul>' + (UK.length ? '<details class="gs-more"><summary>' + L("Chưa rõ ngày giỗ (" + UK.length + ")", "Memorial day unknown (" + UK.length + ")", "忌日不详（" + UK.length + "）") + '</summary><ul class="gs-list">' + UK.map(function (x) { return row(x[0], null); }).join("") + '</ul></details>' : "") + '</div>' };
  };
  function toHub(id, key) { var H = U.HUBS && U.HUBS["coi-nguon"]; if (!H) return; if (!H.members.some(function (m) { return m[0] === id; })) H.members.push([id, key]); U.HUB_OF[id] = "coi-nguon"; U.navMap[id] = "coi-nguon"; U.hubWrap(id); }
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  toHub("trinh-chieu-gio", "nav.trinh_chieu");
})(typeof window !== "undefined" ? window : globalThis);
/*END:gio*/
