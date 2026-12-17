/*MOD:cugia*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc;
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.cu_gia", ["Màn hình đơn giản", "Simple screen", "简易界面"]);
  var B = [["🔍", "Tìm một người", "danh-sach"], ["🌳", "Xem sơ đồ gia phả", "so-do"], ["🕯️", "Ngày giỗ sắp tới", "lich"], ["📍", "Đường đến từ đường, mộ", "ban-do"], ["👓", "Chỉnh chữ to", "de-doc"]];
  P["don-gian"] = function () {
    return { title: t("nav.cu_gia"), html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">🏠</span><div class="pg-tx"><h1>Gia phả Họ Tống</h1><p class="pg-sub">Bấm vào một ô bên dưới.</p></div></header><div class="cg-grid">' +
      B.map(function (b) { return '<a class="cg-btn" href="#' + b[2] + '"><span>' + b[0] + "</span><b>" + esc(b[1]) + "</b></a>"; }).join("") + "</div>" };
  };
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  GP.mods.nav("gia-pha", "don-gian", "nav.cu_gia");
})(typeof window !== "undefined" ? window : globalThis);
/*END:cugia*/
