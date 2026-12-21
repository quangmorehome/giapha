/*MOD:home*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, prev = P["trang-chu"];
  if (!prev) return;
  // Trang chủ: ô số liệu (Số người, Số đời…) lên đầu; thẻ Ủng hộ xuống cuối trang
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  function mirror() {
    var S = GP.store.S, role = (S.viewer && S.viewer.role) || "khach"; if (role === "khach") return "";
    var ps = ((S.data && S.data.persons) || []).filter(function (p) { var h = false; try { h = p.level === "full" && p.ten && (U.honor ? U.honor(p) : p.nghe); } catch (e) {} return h && p.con_song === false; });
    if (!ps.length) ps = ((S.data && S.data.persons) || []).filter(function (p) { return p.level === "full" && p.nghe; });
    if (!ps.length) return "";
    ps.sort(function (a, b) { return String(a.id) < String(b.id) ? -1 : 1; });
    var d = new Date(), day = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5), p = ps[(day + d.getFullYear()) % ps.length];
    var job = (U.honor && U.honor(p)) || p.nghe || "", tx = String(p.thanh_tich || p.tieu_su || "").replace(/\s+/g, " ").trim(), m = /^(.{40,150}?[.!?;])(\s|$)/.exec(tx); tx = m ? m[1] : tx.slice(0, 150);
    var nm = U.nameOf ? U.nameOf(p.id) : p.ten;
    return '<section class="hm-mirror"><small>' + U.esc(L("Tấm gương hôm nay", "Role model of the day", "今日楷模")) + '</small><h2>' + U.esc(nm) + '</h2>' + (job ? '<p class="hm-job">★ ' + U.esc(String(job).slice(0, 90)) + '</p>' : "") + (tx ? '<p class="hm-q">“' + U.esc(tx) + '”</p>' : "") + '<a class="btn small" href="#nguoi-' + U.esc(p.id) + '">' + U.esc(L("Xem hồ sơ", "View profile", "查看")) + ' →</a> <a class="btn small" href="#noi-guong">' + U.esc(L("Thêm tấm gương", "More", "更多")) + '</a></section>';
  }
  P["trang-chu"] = function () {
    var o = prev.apply(this, arguments); if (!o || typeof o.html !== "string") return o;
    try {
      var tpl = document.createElement("template"); tpl.innerHTML = o.html; var d = tpl.content;
      var st = d.querySelector(".stiles"), dn = d.querySelector(".homedn"), old = d.querySelector(".v0-old");
      if (st && old) { var first = old.querySelector(".datecard") || old.firstElementChild; if (first && first !== st) old.insertBefore(st, first); }
      if (dn) d.appendChild(dn);
      var box = document.createElement("div"); box.appendChild(d); o.html = box.innerHTML;
      var mr = mirror(); if (mr) { var i = o.html.indexOf('class="stiles"'); if (i > 0) { i = o.html.lastIndexOf("<", i); o.html = o.html.slice(0, i) + mr + o.html.slice(i); } else o.html = mr + o.html; }
    } catch (e) { if (G.console) console.error(e); }
    return o;
  };
})(typeof window !== "undefined" ? window : globalThis);
/*END:home*/
