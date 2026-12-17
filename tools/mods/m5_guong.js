/*MOD:guong*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc, KEY = "gp.guong.v1";
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.guong", ["Noi gương tiền nhân", "Follow ancestors", "效法先人"]);
  function nz(s) { return String(s || "").toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
  var THEMES = [
    ["Học tập", ["hoc", "thi", "sach", "bai", "diem", "tot nghiep", "chu", "thay", "khoa"]],
    ["Hiếu thảo", ["cha", "me", "ong", "ba", "bo me", "hieu", "tho", "gio", "tham", "cham soc"]],
    ["Giúp người", ["giup", "tu thien", "cuu", "gop", "quyen", "nghia", "thuong", "te do"]],
    ["Chăm chỉ lao động", ["lam", "viec", "ruong", "vuon", "buon", "nghe", "cong", "xay", "cay", "chan"]],
    ["Giữ gìn gia phong", ["tu duong", "mo", "dong ho", "gia pha", "truyen thong", "to tien", "tu"]],
    ["Can đảm", ["linh", "chien", "quan", "bao ve", "dung cam", "khang chien", "cuu nuoc"]]
  ];
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  function themeOf(txt) { var n = " " + nz(txt) + " ", best = null, bs = 0; THEMES.forEach(function (th) { var s = 0; th[1].forEach(function (k) { if (n.indexOf(" " + k) >= 0) s++; }); if (s > bs) { bs = s; best = th; } }); return best; }
  function tt(p) { var a = p.thanh_tich; if (Array.isArray(a)) a = a.filter(function (x) { return typeof x === "string"; }).join(" "); return [p.tieu_su, a, p.ghi_chu].filter(Boolean).join(" "); }
  function match(txt) {
    var th = themeOf(txt), qw = nz(txt).split(" ").filter(function (w) { return w.length > 2; }), out = [];
    U.view().list.forEach(function (p) {
      if (p.con_song !== false) return; var body = " " + nz(tt(p)) + " "; if (body.trim().length < 5) return;
      var s = 0, hit = []; qw.forEach(function (w) { if (body.indexOf(" " + w) >= 0) { s += 2; hit.push(w); } });
      if (th) th[1].forEach(function (k) { if (body.indexOf(" " + k) >= 0) s += 1; });
      if (s > 0) out.push({ p: p, s: s, th: th });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    if (!out.length) { var ds = U.view().list.filter(function (p) { return p.con_song === false && tt(p); }); if (ds.length) { var d = new Date(); out.push({ p: ds[(d.getDate() + d.getMonth()) % ds.length], s: 0, th: th }); } }
    return out.slice(0, 2);
  }
  function snippet(p) { var s = String(tt(p)).split(/(?<=[.!?])\s+/)[0] || ""; return s.length > 140 ? s.slice(0, 137) + "…" : s; }
  function day(ts) { var d = new Date(ts); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function streak(a) { var set = {}; a.forEach(function (e) { set[day(e.t)] = 1; }); var n = 0, d = new Date(); if (!set[day(d)]) d.setDate(d.getDate() - 1); while (set[day(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }
  function res(m, th) {
    if (!m.length) return '<p class="muted">Chưa có tiền nhân nào có ghi tiểu sử/thành tích để đối chiếu. Hãy bổ sung tiểu sử trong gia phả.</p>';
    return m.map(function (x) { return '<div class="gg-match"><div class="gg-lbl">' + (x.s ? "Việc này gợi nhớ tới" : "Một tấm gương cho hôm nay") + '</div><b>' + U.link(x.p.id) + '</b><p>' + esc(snippet(x.p)) + "</p></div>"; }).join("");
  }
  U.acts["gg-add"] = function () {
    var ta = document.getElementById("gg-t"), v = (ta.value || "").trim(); if (!v) return;
    var a = load(), m = match(v), th = themeOf(v); a.unshift({ t: Date.now(), x: v, th: th ? th[0] : "", m: m.map(function (z) { return z.p.id; }) }); save(a.slice(0, 300));
    U.rerender && U.rerender(); setTimeout(function () { var r = document.getElementById("gg-res"); if (r) { r.innerHTML = '<div class="card"><h2>Đối chiếu với tiền nhân</h2>' + res(m, th) + "</div>"; r.scrollIntoView({ behavior: "smooth", block: "nearest" }); } }, 60);
  };
  U.acts["gg-del"] = function (el) { var a = load(); a.splice(+el.getAttribute("data-i"), 1); save(a); U.rerender && U.rerender(); };
  P["noi-guong"] = function () {
    var a = load(), V = U.view();
    return { title: t("nav.guong"), html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">📖</span><div class="pg-tx"><h1>' + esc(t("nav.guong")) + '</h1><p class="pg-sub">Ghi một việc tốt hoặc một thành tích của bạn hôm nay. Trang sẽ đối chiếu với tiểu sử tiền nhân để bạn thấy mình đang nối tiếp ai.</p></div></header>' +
      '<div class="card"><textarea id="gg-t" class="gg-ta" rows="3" placeholder="Hôm nay bạn đã làm gì đáng nhớ? Ví dụ: Đạt điểm cao môn kết cấu, giúp bác hàng xóm…"></textarea><button class="btn" data-act="gg-add">Ghi và đối chiếu</button><p class="muted">Nhật ký chỉ lưu trên thiết bị này, không gửi đi đâu. Đã ghi ' + a.length + " việc · liên tiếp " + streak(a) + " ngày.</p></div><div id=\"gg-res\"></div>" +
      (a.length ? '<div class="card"><h2>Nhật ký của bạn</h2><ul class="gg-list">' + a.slice(0, 30).map(function (e, i) { var p = e.m && e.m[0] && V.by[e.m[0]]; return "<li><div><small>" + esc(new Date(e.t).toLocaleDateString("vi-VN")) + (e.th ? " · " + esc(e.th) : "") + "</small><p>" + esc(e.x) + "</p>" + (p ? '<small>Giống tấm gương: ' + U.link(p.id) + "</small>" : "") + '</div><button class="btn" data-act="gg-del" data-i="' + i + '" aria-label="Xóa">✕</button></li>'; }).join("") + "</ul></div>" : "") };
  };
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  GP.mods.nav("gia-pha", "noi-guong", "nav.guong");
})(typeof window !== "undefined" ? window : globalThis);
/*END:guong*/
