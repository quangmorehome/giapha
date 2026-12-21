/*MOD:eco*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  var K = "gp.eco", low = false;
  function mode() { try { return localStorage.getItem(K) || "auto"; } catch (e) { return "auto"; } }
  function calc() {
    var m = mode(), sd = false; try { sd = !!(navigator.connection && navigator.connection.saveData); } catch (e) {}
    var on = m === "on" || (m === "auto" && (low || sd));
    GP.eco = GP.eco || {}; GP.eco.on = on; GP.eco.low = low; document.documentElement.classList.toggle("eco", on);
  }
  GP.eco = { on: false };
  calc();
  try { if (navigator.getBattery) navigator.getBattery().then(function (b) { function u() { low = !b.charging && b.level <= .2; calc(); } u(); b.addEventListener("levelchange", u); b.addEventListener("chargingchange", u); }); } catch (e) {}
  function lbl() { var m = mode(), t = m === "on" ? L("Bật", "On", "开") : m === "off" ? L("Tắt", "Off", "关") : L("Tự động", "Auto", "自动"); return "🔋 " + L("Tiết kiệm pin", "Battery saver", "省电") + ": " + t + (GP.eco.on ? " ✓" : ""); }
  U.acts["eco-tog"] = function (el) { var m = mode(), n = m === "auto" ? "on" : m === "on" ? "off" : "auto"; try { localStorage.setItem(K, n); } catch (e) {} calc(); el.textContent = lbl(); if (U.rerender) U.rerender(); };
  function wrap(route) {
    var old = P[route]; if (!old) return;
    P[route] = function () { var o = old.apply(this, arguments); if (o && typeof o.html === "string") o.html = '<div class="row noprint"><button type="button" class="fpill" data-act="eco-tog" title="' + esc(L("Giảm hiệu ứng, đỡ nóng máy. Tự động bật khi pin ≤ 20%.", "Fewer effects, cooler phone. Auto when battery ≤ 20%.", "减少特效。电量≤20%时自动开启。")) + '">' + esc(lbl()) + "</button></div>" + o.html; return o; };
  }
  ["lang-ho", "cay-3d"].forEach(wrap);
})(typeof window !== "undefined" ? window : globalThis);
/*END:eco*/
