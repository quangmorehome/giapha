/*MOD:hoso*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, prev = P.nguoi;
  if (!prev) return;
  // Hồ sơ người: đưa "Vinh danh & sự nghiệp" và "Tiểu sử & câu chuyện" lên ngay dưới thẻ đầu trang (khi đã có nội dung)
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  var RING = ["#e8b84a", "#5fbf9a", "#6f9be0", "#e0705a", "#4fb8c8", "#b58be0"];
  function svgRing(gen) {
    var c = RING[(gen || 0) % RING.length], pet = "", i, d = "";
    for (i = 0; i < 12; i++) pet += '<ellipse cx="80" cy="19" rx="6.5" ry="14" transform="rotate(' + i * 30 + ' 80 80)" fill="' + c + '" fill-opacity=".22" stroke="' + c + '" stroke-opacity=".8" stroke-width=".8"/>';
    for (i = 0; i < 12; i++) pet += '<circle cx="80" cy="9" r="1.6" transform="rotate(' + (i * 30 + 15) + ' 80 80)" fill="' + c + '"/>';
    d = '<path d="M6 96c8-14 20-10 22 0-6-4-12-2-14 4 8 2 12 8 8 14M154 96c-8-14-20-10-22 0 6-4 12-2 14 4-8 2-12 8-8 14" fill="none" stroke="' + c + '" stroke-opacity=".7" stroke-width="1.3" stroke-linecap="round"/>';
    return '<svg class="av-ring" viewBox="0 0 160 160" aria-hidden="true"><defs><radialGradient id="avg1" cx="50%" cy="50%" r="50%"><stop offset="55%" stop-color="' + c + '" stop-opacity="0"/><stop offset="100%" stop-color="' + c + '" stop-opacity=".38"/></radialGradient></defs><circle cx="80" cy="80" r="78" fill="url(#avg1)"/>' + pet + '<circle cx="80" cy="80" r="63" fill="none" stroke="' + c + '" stroke-opacity=".6" stroke-width="1" stroke-dasharray="2 4"/>' + d + "</svg>";
  }
  function descCount(id, seen) { seen = seen || {}; var n = 0; (U.famKids(id) || []).forEach(function (k) { if (!seen[k.id]) { seen[k.id] = 1; n += 1 + descCount(k.id, seen); } }); return n; }
  function cut(x, n) { x = String(x || "").replace(/^[-\s]+/, "").replace(/\s+/g, " ").trim(); return x.length > n ? x.slice(0, n - 1) + "…" : x; }
  function hero(root) {
    var ph = root.querySelector(".bv-ph"), av = ph && ph.querySelector(".av"), btn = root.querySelector("[data-act=av-pick]"), id = btn && btn.getAttribute("data-id"), V = U.view(), p = id && V.by[id]; if (!ph || !av || !p) return;
    if (!ph.querySelector("img")) { ph.classList.add("av-orn"); ph.insertAdjacentHTML("afterbegin", svgRing(U.gen ? U.gen(p) : 0)); }
    var sub = root.querySelector(".bv-sub"); if (!sub) return;
    var kids = (U.famKids(id) || []).length, dc = descCount(id), job = p.nghe && String(p.nghe).trim(), h = "";
    if (job) h += '<p class="bv-job"><span aria-hidden="true">🏅</span> ' + U.esc(cut(job, 90)) + "</p>";
    if (kids) h += '<p class="bv-kin">' + kids + " " + L("con", "children", "子女") + (dc > kids ? " · " + dc + " " + L("hậu duệ", "descendants", "后裔") : "") + "</p>";
    if (h) sub.insertAdjacentHTML("afterend", h);
  }
  P.nguoi = function () {
    var o = prev.apply(this, arguments); if (!o || typeof o.html !== "string") return o;
    try {
      var tpl = document.createElement("template"); tpl.innerHTML = o.html; var d = tpl.content, root = d.querySelector(".hs-v0"); if (!root) return o;
      var hc = root.querySelector(".pcard"); if (hc) hero(hc);
      var anchor = root.querySelector("section.hd") || root.querySelector("section.card.sec"); if (!anchor) return o;
      var moved = 0;
      [".honor", ".story"].forEach(function (sel) {
        var s = root.querySelector("section" + sel); if (!s || s === anchor) return;
        var txt = (s.textContent || "").replace(/\s+/g, " ").trim(); if (txt.length < 70 || /Chưa có|No (story|biography)/i.test(txt.slice(0, 80)) && txt.length < 140) return;
        s.parentNode.removeChild(s); anchor.parentNode.insertBefore(s, anchor); moved++;
      });
      { var box = document.createElement("div"); box.appendChild(d); o.html = box.innerHTML; }
    } catch (e) { if (G.console) console.error(e); }
    return o;
  };
})(typeof window !== "undefined" ? window : globalThis);
/*END:hoso*/
