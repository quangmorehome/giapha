/*MOD:cugia*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.cu_gia", ["Màn hình đơn giản", "Simple screen", "简易界面"]);
  function B() { return [["🔍", L("Tìm một người", "Find a person", "查找一个人"), "danh-sach"], ["🌳", L("Xem sơ đồ gia phả", "View the family tree", "查看家谱图"), "so-do"], ["🕯️", L("Ngày giỗ sắp tới", "Upcoming memorial days", "即将到来的忌日"), "lich"], ["📍", L("Đường đến từ đường, mộ", "Directions to the shrine and graves", "前往祠堂和墓地的路线"), "ban-do"], ["👓", L("Chỉnh chữ to", "Make text larger", "调大字体"), "de-doc"]]; }
  P["don-gian"] = function () {
    return { title: t("nav.cu_gia"), html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">🏠</span><div class="pg-tx"><h1>' + esc(L("Gia phả Họ Tống", "Tong Family Tree", "宋氏家谱")) + '</h1><p class="pg-sub">' + L("Bấm vào một ô bên dưới.", "Tap one of the boxes below.", "请点击下面的一个方块。") + '</p></div></header><div class="cg-grid">' +
      B().map(function (b) { return '<a class="cg-btn" href="#' + b[2] + '"><span>' + b[0] + "</span><b>" + esc(b[1]) + "</b></a>"; }).join("") + "</div>" };
  };
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  GP.mods.nav("gia-pha", "don-gian", "nav.cu_gia");
})(typeof window !== "undefined" ? window : globalThis);
/*END:cugia*/
