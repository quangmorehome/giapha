/*MOD:menu*/
// Sắp lại menu: Gia phả · Giỗ và sự kiện · Tổ tiên và tư liệu · Văn hóa (thu gọn) · Tài khoản
(function (root) {
  "use strict";
  var GP = root.GP, U = GP && GP.ui; if (!U || !U.GROUPS) return;
  var G = U.GROUPS, have = {}, byId = {};
  G.forEach(function (g) { byId[g[0]] = 1; g[2].forEach(function (n) { if (!have[n[0]]) have[n[0]] = n; }); });
  function take(id, key, kind) {
    var n = have[id]; delete have[id];
    if (!n) { if (!U.pages[id]) return null; n = kind ? [id, key, kind] : [id, key]; }
    else if (key) n[1] = key;
    return n;
  }
  function list(a) { return a.map(function (x) { return take(x[0], x[1], x[2]); }).filter(Boolean); }
  var home = list([["trang-chu"]]);
  var gp = list([["danh-sach"], ["so-do"], ["lang-ho", "nav.lang_ho"], ["coi-nguon", "nav.xung_coi"], ["sach"]]);
  var sk = list([["lich"], ["ngay-le", "nav.ngay_le"], ["gieo-que"], ["thiep"]]);
  var tl = list([["phong-anh"], ["ban-do"], ["di-tich"], ["khuyen-hoc"], ["gia-huan"], ["bai-viet"]]);
  var vh = list([["anh-hung"], ["tho-ca"], ["phong-tuc"]]);
  var tk = list([["tai-khoan"], ["de-xuat"], ["gioi-thieu"], ["ung-ho"], ["du-lieu"], ["kiem-tra"], ["quan-tri"]]);
  Object.keys(have).forEach(function (k) { tk.push(have[k]); }); // không làm mất mục nào
  G.length = 0;
  G.push(["trang-chu", "nav.trang_chu", home], ["gia-pha", "nav.g_gia_pha", gp], ["lich", "nav.g_su_kien", sk],
    ["tu-lieu", "nav.g_tu_lieu", tl], ["van-hoa", "nav.g_van_hoa", vh], ["he-thong", "nav.g_he_thong", tk]);
  U.navMap["lang-ho"] = "lang-ho"; U.navMap["ngay-le"] = "ngay-le"; U.navMap["ngay-tet"] = "ngay-le";
})(typeof window !== "undefined" ? window : globalThis);
/*END:menu*/
