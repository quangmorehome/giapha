/*MOD:gen*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  var K = "gp.gen.col", N = 30, COL = (function () { var a = []; for (var i = 0; i < N; i++) a.push("hsl(" + Math.round((i * 137.508) % 360) + "," + (i % 2 ? 62 : 74) + "%," + (i % 3 === 0 ? 40 : i % 3 === 1 ? 47 : 34) + "%)"); return a; })();
  function on() { try { return localStorage.getItem(K) === "1"; } catch (e) { return false; } }
  function bar() {
    var a = on(), lg = COL.map(function (c, i) { return '<span class="gc-k"><i style="background:' + c + '"></i>' + (L("Đời ", "Gen ", "第") + (i + 1) + (i === N - 1 ? "+" : "")) + "</span>"; }).join("");
    return '<div class="row noprint gc-bar"><button type="button" class="fpill' + (a ? " on" : "") + '" data-act="gc-tog" aria-pressed="' + a + '">🎨 ' + esc(L("Tô màu theo đời", "Colour by generation", "按代着色")) + "</button>" + (a ? '<span class="gc-lg">' + lg + '<span class="gc-k"><i class="gc-dk"></i>' + esc(L("Đã mất: màu nhạt", "Deceased: faded", "已故：浅色")) + "</span></span>" : "") + "</div>";
  }
  function paint() {
    var by = (U.view() || {}).by || {}, A = on();
    document.documentElement.classList.toggle("gc-on", A);
    if (!A) return;
    function mark(el, id) { var p = by[id], g = p && U.gen ? U.gen(p) : 0; if (g) { el.setAttribute("data-gc", Math.min(N, g) - 1); el.style.setProperty("--gc", COL[Math.min(N, g) - 1]); if (p.con_song === false) el.setAttribute("data-dd", "1"); else el.removeAttribute("data-dd"); } }
    Array.prototype.forEach.call(document.querySelectorAll(".cs-nd[data-id]"), function (e) { mark(e, e.getAttribute("data-id")); });
    Array.prototype.forEach.call(document.querySelectorAll("a.dg-a[href^='#nguoi-']"), function (e) { mark(e, e.getAttribute("href").slice(7)); });
  }
  function wrap(route) {
    var old = P[route]; if (!old) return;
    P[route] = function () {
      var o = old.apply(this, arguments); if (!o || typeof o.html !== "string") return o;
      var i = o.html.indexOf('<svg'); var b = bar();
      o.html = b + o.html;
      var a = o.after; o.after = function () { if (a) a.apply(this, arguments); setTimeout(paint, 60); setTimeout(paint, 600); }; return o;
    };
  }
  ["cay-song", "so-do"].forEach(wrap);
  U.acts["gc-tog"] = function () { try { localStorage.setItem(K, on() ? "0" : "1"); } catch (e) {} U.rerender(); };
})(typeof window !== "undefined" ? window : globalThis);
/*END:gen*/
