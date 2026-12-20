/*MOD:hoso*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, prev = P.nguoi;
  if (!prev) return;
  // Hồ sơ người: đưa "Vinh danh & sự nghiệp" và "Tiểu sử & câu chuyện" lên ngay dưới thẻ đầu trang (khi đã có nội dung)
  P.nguoi = function () {
    var o = prev.apply(this, arguments); if (!o || typeof o.html !== "string") return o;
    try {
      var tpl = document.createElement("template"); tpl.innerHTML = o.html; var d = tpl.content, root = d.querySelector(".hs-v0"); if (!root) return o;
      var anchor = root.querySelector("section.hd") || root.querySelector("section.card.sec"); if (!anchor) return o;
      var moved = 0;
      [".honor", ".story"].forEach(function (sel) {
        var s = root.querySelector("section" + sel); if (!s || s === anchor) return;
        var txt = (s.textContent || "").replace(/\s+/g, " ").trim(); if (txt.length < 70 || /Chưa có|No (story|biography)/i.test(txt.slice(0, 80)) && txt.length < 140) return;
        s.parentNode.removeChild(s); anchor.parentNode.insertBefore(s, anchor); moved++;
      });
      if (moved) { var box = document.createElement("div"); box.appendChild(d); o.html = box.innerHTML; }
    } catch (e) { if (G.console) console.error(e); }
    return o;
  };
})(typeof window !== "undefined" ? window : globalThis);
/*END:hoso*/
