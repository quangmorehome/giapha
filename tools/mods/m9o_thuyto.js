/*MOD:thuyto*/
// Trang "Đức Thủy Tổ" trong nhóm Gia phả: video kể chuyện từ tranh 3D, có lời đọc và phụ đề
(function (root) {
  "use strict";
  var GP = root.GP, U = GP && GP.ui; if (!U || !U.pages) return;
  var P = U.pages, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})["nav.thuy_to"] = ["Đức Thủy Tổ", "Founding ancestor", "始祖"][i]; });
  P["thuy-to"] = function () {
    var ten = L("Đức Thủy Tổ Tống Tất Thắng", "Founding ancestor Tống Tất Thắng", "始祖 宋必胜");
    return { title: ten, html: "<h1>" + esc(ten) + '</h1><div class="card"><video src="assets/video/thuy-to.mp4" poster="assets/video/thuy-to.jpg" controls playsinline preload="metadata" style="display:block;width:100%;height:auto;aspect-ratio:16/9;border-radius:12px"></video><p class="muted">' +
      esc(L("Tranh dựng minh hoạ, không phải chân dung thật. Thời lượng hơn 5 phút. Giọng đọc máy: Piper, dữ liệu VAIS-1000 (CC BY 4.0).", "Illustrations, not actual portraits. About 5 minutes, narrated in Vietnamese. Synthetic voice: Piper, VAIS-1000 data (CC BY 4.0).", "示意图画，并非真实肖像。约5分钟，越南语解说。合成语音：Piper，VAIS-1000 数据（CC BY 4.0）。")) + "</p></div>" };
  };
  var g = U.GROUPS.filter(function (x) { return x[0] === "gia-pha"; })[0];
  if (g && !g[2].some(function (x) { return x[0] === "thuy-to"; })) g[2].splice(1, 0, ["thuy-to", "nav.thuy_to"]);
})(typeof window !== "undefined" ? window : globalThis);
/*END:thuyto*/
