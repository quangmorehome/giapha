/*MOD:dedoc*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc, KEY = "gp.dedoc.v1";
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.de_doc", ["Chế độ dễ đọc", "Easy-read mode", "易读模式"]);
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function apply() {
    var o = load(), h = document.documentElement, b = document.body; if (!b) return;
    h.style.setProperty("--dd-scale", o.size || 100); b.classList.toggle("dd-on", !!o.size && o.size > 100);
    b.classList.toggle("dd-contrast", !!o.hc); b.classList.toggle("dd-calm", !!o.calm);
  }
  U.acts["dd-size"] = function (el) { var o = load(); o.size = +el.getAttribute("data-v"); save(o); apply(); U.rerender && U.rerender(); };
  U.acts["dd-hc"] = function () { var o = load(); o.hc = !o.hc; save(o); apply(); U.rerender && U.rerender(); };
  U.acts["dd-calm"] = function () { var o = load(); o.calm = !o.calm; save(o); apply(); U.rerender && U.rerender(); };
  P["de-doc"] = function () {
    var o = load(), s = o.size || 100;
    function sz(v, l) { return '<button class="btn' + (s === v ? " dd-cur" : "") + '" data-act="dd-size" data-v="' + v + '">' + l + "</button>"; }
    return { title: t("nav.de_doc"), html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">👓</span><div class="pg-tx"><h1>' + esc(t("nav.de_doc")) + '</h1><p class="pg-sub">Chữ to, nền tương phản, bớt hiệu ứng, dành cho các cụ và người mắt kém. Áp dụng cho cả trang và nhớ trên máy này.</p></div></header>' +
      '<div class="card"><h2>Cỡ chữ</h2><div class="dd-row">' + sz(100, "Thường") + sz(125, "Lớn") + sz(150, "Rất lớn") + sz(180, "Cực lớn") + '</div></div>' +
      '<div class="card"><h2>Màu sắc</h2><div class="dd-row"><button class="btn' + (o.hc ? " dd-cur" : "") + '" data-act="dd-hc">' + (o.hc ? "✓ " : "") + 'Tương phản cao</button><button class="btn' + (o.calm ? " dd-cur" : "") + '" data-act="dd-calm">' + (o.calm ? "✓ " : "") + 'Giảm hiệu ứng chuyển động</button></div></div>' +
      '<div class="card"><h2>Xem thử</h2><p>Tống Văn Mẫu Một (1820 – 1890). Giỗ ngày 12 tháng 3 âm lịch.</p></div>' };
  };
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  GP.mods.nav("gia-pha", "de-doc", "nav.de_doc");
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
})(typeof window !== "undefined" ? window : globalThis);
/*END:dedoc*/
