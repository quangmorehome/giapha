/*MOD:menu*/
// Sắp lại menu: Gia phả · Giỗ và sự kiện · Tổ tiên và tư liệu · Văn hóa (thu gọn) · Tài khoản
(function (root) {
  "use strict";
  var GP = root.GP, U = GP && GP.ui; if (!U || !U.GROUPS) return;
  // Mỗi trang chỉ nằm ở MỘT nơi: hàng nút trong trang không được dẫn sang nhóm khác
  var H = U.HUBS, P = U.pages;
  var wrapped = {}; Object.keys(U.HUB_OF).forEach(function (k) { wrapped[k] = 1; }); // trang đã có hàng nút, không bọc lần hai
  function hub(lead, label, members) {
    H[lead] = { label: label, members: members };
    members.forEach(function (m) { U.HUB_OF[m[0]] = lead; U.navMap[m[0]] = lead; if (!wrapped[m[0]]) U.hubWrap(m[0]); });
  }
  Object.keys(U.HUB_OF).forEach(function (k) { if (["coi-nguon", "phong-tuc", "khuyen-hoc"].indexOf(U.HUB_OF[k]) >= 0) { delete U.HUB_OF[k]; delete U.navMap[k]; } });
  delete H["coi-nguon"]; delete H["phong-tuc"]; delete H["khuyen-hoc"];
  hub("danh-xung", "hub.xung_ho", [["danh-xung", "nav.hoi"], ["coi-nguon", "nav.coi_nguon"]]);
  U.navMap["tim-ho-hang"] = "danh-xung";
  hub("phong-tuc", "hub.tin_nguong", [["phong-tuc", "nav.phong_tuc"], ["van-khan", "nav.van_khan"], ["dao-mau", "nav.dao_mau"], ["phong-thuy", "nav.phong_thuy"], ["gieo-que", "nav.gieo_que"]]);
  hub("ban-do", "hub.mo_phan", [["ban-do", "nav.ban_do"], ["di-tich", "nav.di_tich"], ["bia-mo", "nav.bia_mo"]]);
  hub("noi-guong", "hub.vinh_danh", [["noi-guong", "nav.guong"], ["khuyen-hoc", "nav.khuyen_hoc", "u"], ["danh-nhan", "nav.danh_nhan", "w"]]);
  U.navMap["ngay-tet"] = "ngay-le"; U.navMap["ngay-le"] = "ngay-le"; delete U.HUB_OF["ngay-le"];
  // Làng họ nằm chung cụm với Sơ đồ & Thống kê
  if (H["so-do"]) { H["so-do"].members.push(["lang-ho", "nav.lang_ho"]); U.HUB_OF["lang-ho"] = "so-do"; U.navMap["lang-ho"] = "so-do"; }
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
  var gp = list([["danh-sach"], ["so-do"], ["danh-xung", "hub.xung_ho"], ["sach"]]);
  var sk = list([["lich"], ["ngay-le", "nav.ngay_le"], ["thiep"]]);
  var tl = list([["phong-anh"], ["ban-do", "hub.mo_phan"], ["noi-guong", "hub.vinh_danh"], ["gia-huan"], ["bai-viet"]]);
  var vh = list([["anh-hung"], ["tho-ca"], ["phong-tuc"]]);
  var tk = list([["tai-khoan"], ["de-xuat"], ["gioi-thieu"], ["ung-ho"], ["du-lieu"], ["kiem-tra"], ["quan-tri"]]);
  ["coi-nguon", "tim-ho-hang", "di-tich", "bia-mo", "khuyen-hoc", "danh-nhan", "gieo-que", "van-khan", "lang-ho"].forEach(function (k) { delete have[k]; }); // đã nằm trong cụm
  Object.keys(have).forEach(function (k) { tk.push(have[k]); }); // không làm mất mục nào
  G.length = 0;
  G.push(["trang-chu", "nav.trang_chu", home], ["gia-pha", "nav.g_gia_pha", gp], ["lich", "nav.g_su_kien", sk],
    ["tu-lieu", "nav.g_tu_lieu", tl], ["van-hoa", "nav.g_van_hoa", vh], ["he-thong", "nav.g_he_thong", tk]);
  // Khách không xem được bản đồ: mục "Mộ phần" mở thẳng bia mộ để không mất lối vào
  function grave() { return U.gHidden && U.gHidden("ban-do") ? "bia-mo" : "ban-do"; }
  tl.forEach(function (n) { if (n[0] === "ban-do") Object.defineProperty(n, 0, { get: grave }); });
  ["ban-do", "di-tich", "bia-mo"].forEach(function (k) { Object.defineProperty(U.navMap, k, { get: grave, configurable: true, enumerable: true }); });
})(typeof window !== "undefined" ? window : globalThis);
/*END:menu*/
