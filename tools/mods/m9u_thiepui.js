/*MOD:thiepui*/
// Trang Thiệp: đưa ảnh xem trước lên đầu để chọn tới đâu thấy tới đó
(function (root) {
  "use strict";
  var GP = root.GP, U = GP && GP.ui; if (!U || !U.pages || !U.pages.thiep) return;
  var old = U.pages.thiep;
  U.pages.thiep = function (a) {
    var r = old.apply(this, arguments), after = r.after;
    r.after = function () {
      if (after) after.apply(this, arguments);
      var cv = document.getElementById("th-cv"); if (!cv) return;
      var box = cv.parentNode.classList.contains("thc") ? cv : cv.parentNode, form = document.querySelector("main .fpills");
      if (!form) return; var card = form.closest(".card"); if (!card || card.contains(box)) return;
      var stage = document.createElement("div"); stage.className = "th-stage"; stage.appendChild(box); form.after(stage); card.classList.add("th-form");
      Array.prototype.forEach.call(document.querySelectorAll("main .fpills"), function (row) { var on = row.querySelector(".fpill.on"); if (on) row.scrollLeft = on.getBoundingClientRect().left - row.getBoundingClientRect().left - 20; });
    };
    return r;
  };
})(typeof window !== "undefined" ? window : globalThis);
/*END:thiepui*/
