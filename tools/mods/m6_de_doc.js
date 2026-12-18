/*MOD:dedoc*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc, KEY = "gp.dedoc.v1";
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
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
    return { title: t("nav.de_doc"), html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">👓</span><div class="pg-tx"><h1>' + esc(t("nav.de_doc")) + '</h1><p class="pg-sub">' + esc(L("Chữ to, nền tương phản, bớt hiệu ứng, dành cho các cụ và người mắt kém. Áp dụng cho cả trang và nhớ trên máy này.", "Large text, high contrast and fewer effects for elders and people with poor eyesight. Applies to the whole site and is remembered on this device.", "大字体、高对比度、减少动效，适合长辈和视力不佳者。适用于整个网站，并记住在本设备上。")) + '</p></div></header>' +
      '<div class="card"><h2>' + L("Cỡ chữ", "Text size", "字体大小") + '</h2><div class="dd-row">' + sz(100, L("Thường", "Normal", "标准")) + sz(125, L("Lớn", "Large", "大")) + sz(150, L("Rất lớn", "Very large", "特大")) + sz(180, L("Cực lớn", "Huge", "超大")) + '</div></div>' +
      '<div class="card"><h2>' + L("Màu sắc", "Colours", "颜色") + '</h2><div class="dd-row"><button class="btn' + (o.hc ? " dd-cur" : "") + '" data-act="dd-hc">' + (o.hc ? "✓ " : "") + L('Tương phản cao', 'High contrast', '高对比度') + '</button><button class="btn' + (o.calm ? " dd-cur" : "") + '" data-act="dd-calm">' + (o.calm ? "✓ " : "") + L('Giảm hiệu ứng chuyển động', 'Reduce motion', '减少动态效果') + '</button></div></div>' +
      '<div class="card"><h2>' + L("Xem thử", "Preview", "预览") + '</h2><p>' + L("Tống Văn Mẫu Một (1820 – 1890). Giỗ ngày 12 tháng 3 âm lịch.", "Tong Van Mau Mot (1820 – 1890). Memorial day: 12th of the 3rd lunar month.", "宋文某一（1820 – 1890）。忌日：农历三月十二。") + '</p></div>' };
  };
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  GP.mods.nav("gia-pha", "de-doc", "nav.de_doc");
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply); else apply();
})(typeof window !== "undefined" ? window : globalThis);
/*END:dedoc*/
