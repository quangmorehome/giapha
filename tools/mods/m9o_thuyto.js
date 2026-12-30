/*MOD:thuyto*/
// Trang "Đức Thủy Tổ" trong nhóm Gia phả: video dựng 3D
(function (root) {
  "use strict";
  var GP = root.GP, U = GP && GP.ui; if (!U || !U.pages) return;
  var P = U.pages, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})["nav.thuy_to"] = ["Đức Thủy Tổ", "Founding ancestor", "始祖"][i]; });
  P["thuy-to"] = function () {
    var ten = L("Đức Thủy Tổ Tống Tất Thắng", "Founding ancestor Tống Tất Thắng", "始祖 宋必胜");
    return { title: ten, html: "<h1>" + esc(ten) + '</h1><div class="card"><video src="assets/video/thuy-to.mp4" poster="assets/video/thuy-to.jpg" controls autoplay muted loop playsinline preload="metadata" style="display:block;width:100%;height:auto;aspect-ratio:1280/644;border-radius:12px"></video><p class="muted">' +
      esc(L("Hình ảnh dựng minh hoạ, không phải chân dung thật. Bấm biểu tượng loa để nghe tiếng.", "An illustrative rendering, not an actual portrait. Tap the speaker icon for sound.", "示意动画，并非真实肖像。点按喇叭图标开启声音。")) + "</p></div>" };
  };
  var g = U.GROUPS.filter(function (x) { return x[0] === "gia-pha"; })[0];
  if (g && !g[2].some(function (x) { return x[0] === "thuy-to"; })) g[2].splice(1, 0, ["thuy-to", "nav.thuy_to"]);
})(typeof window !== "undefined" ? window : globalThis);
/*END:thuyto*/
