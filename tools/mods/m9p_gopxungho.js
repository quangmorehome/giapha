/*MOD:gopxungho*/
// Xưng hô nằm chung cụm Sơ đồ & Thống kê; bỏ trang "Cội nguồn của tôi" (đã có mục Tổ tiên 3D)
(function (root) {
  "use strict";
  var GP = root.GP, U = GP && GP.ui; if (!U || !U.HUBS || !U.HUBS["so-do"]) return;
  var H = U.HUBS, P = U.pages, m = H["so-do"].members;
  if (!m.some(function (x) { return x[0] === "danh-xung"; })) m.splice(1, 0, ["danh-xung", "nav.hoi"]);
  delete H["danh-xung"];
  ["danh-xung", "tim-ho-hang"].forEach(function (k) { U.HUB_OF[k] = "so-do"; U.navMap[k] = "so-do"; });
  delete U.HUB_OF["coi-nguon"]; U.navMap["coi-nguon"] = "so-do";
  U.GROUPS.forEach(function (g) { g[2] = g[2].filter(function (n) { return n[0] !== "danh-xung" && n[0] !== "coi-nguon"; }); });
  P["coi-nguon"] = function (a) { return P["so-do"](a); }; // đường dẫn cũ vẫn mở được
  var home = P["trang-chu"];
  P["trang-chu"] = function () {
    var o = home.apply(this, arguments);
    if (o && o.html) o = Object.assign({}, o, { html: o.html.replace(/<section class="card cn-home">[\s\S]*?<\/section>/, "") });
    return o;
  };
})(typeof window !== "undefined" ? window : globalThis);
/*END:gopxungho*/
