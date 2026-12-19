/*MOD:home*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, prev = P["trang-chu"];
  if (!prev) return;
  // Trang chủ: ô số liệu (Số người, Số đời…) lên đầu; thẻ Ủng hộ xuống cuối trang
  P["trang-chu"] = function () {
    var o = prev.apply(this, arguments); if (!o || typeof o.html !== "string") return o;
    try {
      var tpl = document.createElement("template"); tpl.innerHTML = o.html; var d = tpl.content;
      var st = d.querySelector(".stiles"), dn = d.querySelector(".homedn"), old = d.querySelector(".v0-old");
      if (st && old) { var first = old.querySelector(".datecard") || old.firstElementChild; if (first && first !== st) old.insertBefore(st, first); }
      if (dn) d.appendChild(dn);
      var box = document.createElement("div"); box.appendChild(d); o.html = box.innerHTML;
    } catch (e) { if (G.console) console.error(e); }
    return o;
  };
})(typeof window !== "undefined" ? window : globalThis);
/*END:home*/
