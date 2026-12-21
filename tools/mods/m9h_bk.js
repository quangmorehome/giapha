/*MOD:bk*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, esc = U.esc, KL = "gp.bk.last", KS = "gp.bk.snooze", DAYS = 30;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  function g(k) { try { return +localStorage.getItem(k) || 0; } catch (e) { return 0; } }
  function s(k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }
  function admin() { var r = GP.store.S.viewer && GP.store.S.viewer.role; return r === "admin"; }
  var dl = U.download;
  U.download = function (name) { try { if (/^gia-pha-sao-luu/.test(String(name))) s(KL, Date.now()); } catch (e) {} return dl.apply(this, arguments); };
  function days() { var t = g(KL); return t ? Math.floor((Date.now() - t) / 864e5) : null; }
  function banner() {
    if (!admin()) return ""; var d = days(); if (d !== null && d < DAYS) return ""; if (Date.now() < g(KS)) return "";
    var msg = d === null ? L("Thiết bị này chưa có bản sao lưu nào.", "No backup made on this device yet.", "此设备尚未备份。") : L("Đã " + d + " ngày chưa sao lưu.", d + " days since last backup.", "已 " + d + " 天未备份。");
    return '<section class="bk-warn" role="alert"><b>💾 ' + esc(msg) + "</b> " + esc(L("Nên tải bản sao lưu mã hoá mỗi tháng.", "A monthly encrypted backup is advised.", "建议每月下载加密备份。")) + ' <a class="btn small" href="#du-lieu">' + esc(L("Sao lưu ngay", "Back up now", "立即备份")) + '</a> <button type="button" class="btn small" data-act="bk-snooze">' + esc(L("Nhắc lại sau 7 ngày", "Remind in 7 days", "7天后提醒")) + "</button></section>";
  }
  U.acts["bk-snooze"] = function () { s(KS, Date.now() + 7 * 864e5); U.rerender(); };
  var old = P["trang-chu"];
  if (old) P["trang-chu"] = function () { var o = old.apply(this, arguments); if (o && typeof o.html === "string") { var b = banner(); if (b) o.html = b + o.html; } return o; };
  var od = P["du-lieu"];
  if (od) P["du-lieu"] = function () { var o = od.apply(this, arguments); if (o && typeof o.html === "string" && admin()) { var d = days(), t = d === null ? L("chưa có trên thiết bị này", "none on this device", "此设备无") : new Date(g(KL)).toLocaleDateString(); o.html = '<p class="muted">💾 ' + esc(L("Lần sao lưu cuối", "Last backup", "上次备份")) + ": " + esc(t) + "</p>" + o.html; } return o; };
})(typeof window !== "undefined" ? window : globalThis);
/*END:bk*/
