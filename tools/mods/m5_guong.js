/*MOD:guong*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc, KEY = "gp.guong.v1";
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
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
  function snippet(p) { var s = (String(tt(p)).match(/[^.!?]+[.!?]*/) || [""])[0].trim(); return s.length > 140 ? s.slice(0, 137) + "…" : s; }
  function day(ts) { var d = new Date(ts); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function streak(a) { var set = {}; a.forEach(function (e) { set[day(e.t)] = 1; }); var n = 0, d = new Date(); if (!set[day(d)]) d.setDate(d.getDate() - 1); while (set[day(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }
  function res(m, th) {
    if (!m.length) return '<p class="muted">' + L('Chưa có tiền nhân nào có ghi tiểu sử/thành tích để đối chiếu. Hãy bổ sung tiểu sử trong gia phả.', 'No ancestor has a biography or achievements to compare with yet. Please add biographies to the family tree.', '暂无带生平或成就记录的先人可对照，请先在家谱中补充生平。') + '</p>';
    return m.map(function (x) { return '<div class="gg-match"><div class="gg-lbl">' + (x.s ? L("Việc này gợi nhớ tới", "This reminds us of", "此事让人想起") : L("Một tấm gương cho hôm nay", "A role model for today", "今日的榜样")) + '</div><b>' + U.link(x.p.id) + '</b><p>' + esc(snippet(x.p)) + "</p></div>"; }).join("");
  }
  U.acts["gg-add"] = function () {
    var ta = document.getElementById("gg-t"), v = (ta.value || "").trim(); if (!v) return;
    var a = load(), m = match(v), th = themeOf(v); a.unshift({ t: Date.now(), x: v, th: th ? th[0] : "", m: m.map(function (z) { return z.p.id; }) }); save(a.slice(0, 300));
    U.rerender && U.rerender(); setTimeout(function () { var r = document.getElementById("gg-res"); if (r) { r.innerHTML = '<div class="card"><h2>' + L('Đối chiếu với tiền nhân', 'Compared with our ancestors', '与先人对照') + '</h2>' + res(m, th) + "</div>"; r.scrollIntoView({ behavior: "smooth", block: "nearest" }); } }, 60);
  };
  U.acts["gg-del"] = function (el) { var a = load(); a.splice(+el.getAttribute("data-i"), 1); save(a); U.rerender && U.rerender(); };
  P["noi-guong"] = function () {
    var a = load(), V = U.view();
    return { title: t("nav.guong"), html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">📖</span><div class="pg-tx"><h1>' + esc(t("nav.guong")) + '</h1><p class="pg-sub">' + esc(L("Ghi một việc tốt hoặc một thành tích của bạn hôm nay. Trang sẽ đối chiếu với tiểu sử tiền nhân để bạn thấy mình đang nối tiếp ai.", "Record a good deed or achievement today. The page compares it with our ancestors\' biographies so you can see whom you are following.", "记录你今天的一件善事或成就，本页会与先人生平对照，让你看到自己在传承谁。")) + '</p></div></header>' +
      '<div class="card"><textarea id="gg-t" class="gg-ta" rows="3" placeholder="' + esc(L("Hôm nay bạn đã làm gì đáng nhớ? Ví dụ: Đạt điểm cao môn kết cấu, giúp bác hàng xóm…", "What did you do today worth remembering? E.g. got a high grade, helped a neighbour…", "今天你做了什么值得记住的事？例如：取得好成绩、帮助邻居…")) + '"></textarea><button class="btn" data-act="gg-add">' + L("Ghi và đối chiếu", "Save and compare", "记录并对照") + '</button><p class="muted">' + L('Nhật ký chỉ lưu trên thiết bị này, không gửi đi đâu.', 'The journal is stored only on this device and is sent nowhere.', '日记仅保存在本设备，不会上传。') + ' ' + a.length + ' ' + L('việc', 'entries', '条') + ' · ' + streak(a) + ' ' + L('ngày liên tiếp', 'day streak', '天连续') + '</p></div><div id="gg-res"></div>' +
      (a.length ? '<div class="card"><h2>' + L('Nhật ký của bạn', 'Your journal', '你的日记') + '</h2><ul class="gg-list">' + a.slice(0, 30).map(function (e, i) { var p = e.m && e.m[0] && V.by[e.m[0]]; return "<li><div><small>" + esc(new Date(e.t).toLocaleDateString(U.lang === "en" ? "en-GB" : U.lang === "zh" ? "zh-CN" : "vi-VN")) + (e.th ? " · " + esc(e.th) : "") + "</small><p>" + esc(e.x) + "</p>" + (p ? '<small>' + L('Giống tấm gương: ', 'Role model: ', '榜样：') + U.link(p.id) + "</small>" : "") + '</div><button class="btn" data-act="gg-del" data-i="' + i + '" aria-label="' + L("Xóa", "Delete", "删除") + '">✕</button></li>'; }).join("") + "</ul></div>" : "") };
  };
  function toHub(id, key) { var H = U.HUBS && U.HUBS["coi-nguon"]; if (!H) return; if (!H.members.some(function (m) { return m[0] === id; })) H.members.push([id, key]); U.HUB_OF[id] = "coi-nguon"; U.navMap[id] = "coi-nguon"; U.hubWrap(id); }
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  toHub("noi-guong", "nav.guong");
})(typeof window !== "undefined" ? window : globalThis);
/*END:guong*/
