/*MOD:tuhao*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.tu_hao", ["Tự hào dòng họ", "Pride of the clan", "家族荣光"]);
  function nz(s) { return " " + String(s || "").toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim() + " "; }
  function has(n, ks) { return ks.some(function (k) { return n.indexOf(" " + k + " ") >= 0; }); }
  var CAT = [
    ["quan", "🏛️", ["Quan chức & Quân đội", "Officials & Military", "官员与军人"]],
    ["lanhdao", "⭐", ["Lãnh đạo, quản lý", "Leaders & Managers", "领导与管理"]],
    ["doanhnhan", "💼", ["Doanh nhân", "Entrepreneurs", "企业家"]],
    ["giaoduc", "📚", ["Nhà giáo", "Educators", "教师"]],
    ["chuyenmon", "🔧", ["Chuyên môn, nghiệp vụ", "Professionals", "专业人员"]],
    ["laodong", "🌾", ["Lao động, nghề tự do", "Workers & Self-employed", "劳动者与自由职业"]],
    ["tre", "🌱", ["Thế hệ tiếp nối", "The next generation", "新一代"]]
  ];
  function classify(txt) {
    var n = nz(txt); if (n.trim().length < 2) return null; if (n.indexOf(" bo cua ") === 0 || n.indexOf(" me cua ") === 0) return null;
    var sc = 0, cat = "";
    if (/^ (hoc sinh|sinh vien|sap di hoc|mam non)/.test(n)) return { cat: "tre", sc: 0 };
    if (has(n, ["thu truong", "thieu tuong", "quan cong", "dai ta", "trung tuong", "bo truong"]) || n.indexOf(" tap doan ") >= 0 && has(n, ["tong giam doc", "chu tich"])) { sc = 100; cat = "quan"; }
    else if (has(n, ["quan tri huyen", "tri huyen", "tu pham", "tong doc", "tinh bao", "quan doi", "bo doi", "chanh tong", "ly truong"])) { sc = 85; cat = "quan"; }
    else if (has(n, ["cuc truong", "cuc pho", "tong giam doc", "chu tich", "pho chu tich", "pho chu nhiem", "chu nhiem", "giam doc so", "pho giam doc so", "chi cuc truong", "pho chi cuc truong", "pho ti"])) { sc = 80; cat = "lanhdao"; }
    else if (has(n, ["giam doc", "pho giam doc", "truong phong", "pho phong", "pho truong phong", "truong ban", "quan doc", "ke toan truong", "chi cuc", "tp"])) { sc = 60; cat = "lanhdao"; }
    else if (has(n, ["chu doanh nghiep", "ceo", "quan ly cong ty", "sieu thi", "kinh doanh", "chu cong ty"])) { sc = 50; cat = "doanhnhan"; }
    else if (has(n, ["giao vien", "giang vien", "thay giao", "co giao"])) { sc = 40; cat = "giaoduc"; }
    else if (has(n, ["ky su", "ky thuat", "it", "chuyen vien", "bac si", "y si", "duoc", "ke toan", "kiem toan", "ngan hang", "thue", "can bo", "cong chuc"])) { sc = 30; cat = "chuyenmon"; }
    else if (has(n, ["nong dan", "tho may", "lai xe", "san xuat", "tu do", "xuat khau lao dong", "freelance", "frelance", "nong nghiep"])) { sc = 10; cat = "laodong"; }
    else { sc = 5; cat = "chuyenmon"; }
    if (cat === "lanhdao" && has(n, ["gia dinh", "cong ty gia dinh"])) cat = "doanhnhan";
    return { cat: cat, sc: sc };
  }
  function gen(p) { var g = p.the_thu != null ? +p.the_thu : (U.gen ? U.gen(p) : null); return isFinite(g) && g > 0 ? g : null; }
  function cut(s, n) { s = String(s || "").replace(/^[-\s]+/, "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1) + "…" : s; }
  function data() {
    var V = U.view(), list = V.list || [], by = {}, hon = [], gens = [];
    CAT.forEach(function (c) { by[c[0]] = []; });
    list.forEach(function (p) { var g = gen(p); if (g) gens.push(g); var c = classify(p.nghe); if (!c) return; var ach = Array.isArray(p.thanh_tich) ? p.thanh_tich.filter(function (x) { return typeof x === "string"; }).join("; ") : (p.thanh_tich || ""); var it = { p: p, c: c, g: g, nghe: p.nghe, ach: ach }; by[c.cat].push(it); if (c.sc >= 60 || (c.sc >= 80)) hon.push(it); });
    hon.sort(function (a, b) { return b.c.sc - a.c.sc || (a.g || 99) - (b.g || 99); });
    var mn = gens.length ? Math.min.apply(0, gens) : 0, mx = gens.length ? Math.max.apply(0, gens) : 0;
    return { list: list, by: by, hon: hon, doi: gens.length ? mx - mn + 1 : 0, mn: mn, mx: mx, tieusu: list.filter(function (p) { return p.tieu_su; }).length, thanhtich: list.filter(function (p) { return p.thanh_tich && p.thanh_tich.length; }).length };
  }
  function tile(n, lbl) { return '<div class="th-tile"><b data-n="' + n + '">' + n + "</b><span>" + esc(lbl) + "</span></div>"; }
  function stats(D) {
    var tr = D.by.quan.length + D.by.lanhdao.length;
    return '<div class="th-tiles">' + tile(D.list.length, L("Thành viên", "Members", "成员")) + tile(D.doi, L("Thế hệ", "Generations", "世代")) + tile(tr, L("Vị giữ trọng trách", "In leadership roles", "担任要职")) + tile(D.by.giaoduc.length, L("Nhà giáo", "Educators", "教师")) + tile(D.by.tre.length, L("Con cháu đang học", "Young learners", "在学子弟")) + "</div>";
  }
  function card(it, big) { var p = it.p; return '<a class="th-card' + (big ? " th-hero" : "") + '" href="#nguoi-' + esc(p.id) + '"><span class="th-gen">' + (it.g ? L("Đời ", "Gen ", "第") + it.g + (U.lang === "zh" ? "代" : "") : "") + '</span><b>' + esc(U.fullName(p)) + '</b><span class="th-job">' + esc(cut(it.nghe, big ? 160 : 110)) + "</span>" + (it.ach ? '<em class="th-ach">★ ' + esc(cut(it.ach, 90)) + "</em>" : "") + "</a>"; }
  function countUp(root) { root.querySelectorAll(".th-tile b[data-n]").forEach(function (b) { var n = +b.getAttribute("data-n"), t0 = null; if (!n) return; (function step(ts) { if (!b.isConnected) return; if (t0 == null) t0 = ts; var k = Math.min(1, (ts - t0) / 1100); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(performance.now()); }); }
  P["tu-hao"] = function () {
    var D = data(), top = D.hon.slice(0, 9), secs = CAT.filter(function (c) { return D.by[c[0]].length; }).map(function (c) {
      var arr = D.by[c[0]].slice().sort(function (a, b) { return b.c.sc - a.c.sc || (a.g || 99) - (b.g || 99); });
      return '<details class="th-sec"' + (c[0] === "quan" || c[0] === "lanhdao" ? " open" : "") + "><summary>" + c[1] + " " + esc(L(c[2][0], c[2][1], c[2][2])) + " <small>" + arr.length + '</small></summary><div class="th-grid">' + arr.slice(0, 60).map(function (it) { return card(it, false); }).join("") + "</div></details>";
    }).join("");
    var empty = !D.list.length ? '<p class="muted">' + L("Chưa có dữ liệu thành viên.", "No member data yet.", "暂无成员数据。") + "</p>" : "";
    var hint = (D.tieusu < Math.max(5, D.list.length / 4)) ? '<p class="muted th-hint">' + esc(L("Mẹo: ghi nghề nghiệp, chức vụ, tiểu sử và thành tích cho từng người thì trang này tự cập nhật và đầy đặn hơn.", "Tip: add occupation, position, biography and achievements for each person and this page fills itself in.", "提示：为每位成员填写职业、职务、生平和成就，本页会自动更新、更加丰富。")) + "</p>" : "";
    return { title: t("nav.tu_hao"), html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">🏅</span><div class="pg-tx"><h1>' + esc(t("nav.tu_hao")) + '</h1><p class="pg-sub">' + esc(L("Những người con của dòng họ đã và đang đóng góp cho quê hương, đất nước. Trang tự tổng hợp từ nghề nghiệp và thành tích trong gia phả.", "Sons and daughters of the clan who have served and are serving the homeland, compiled automatically from the family tree.", "为家乡与国家作出贡献的家族成员，由家谱中的职业与成就自动汇总。")) + "</p></div></header>" + stats(D) + (top.length ? '<div class="tuhao-top"><h2>' + L("Tấm gương nổi bật", "Distinguished members", "杰出成员") + '</h2><div class="th-grid">' + top.map(function (it) { return card(it, true); }).join("") + "</div></div>" : "") + secs + empty + hint, after: function () { var r = document.querySelector(".th-tiles"); if (r) countUp(r.parentNode); } };
  };
  var prev = P["trang-chu"];
  if (prev) P["trang-chu"] = function () {
    var o = prev.apply(this, arguments); if (!o || typeof o.html !== "string") return o;
    try {
      var D = data(), top = D.hon.slice(0, 3); if (!top.length) return o;
      var h = '<div class="th-home"><h2>🏅 ' + esc(t("nav.tu_hao")) + "</h2>" + '<div class="th-grid">' + top.map(function (it) { return card(it, false); }).join("") + '</div><a class="btn small" href="#tu-hao">' + L("Xem tất cả", "See all", "查看全部") + " →</a></section>";
      var tpl = document.createElement("template"); tpl.innerHTML = o.html; var d = tpl.content, st = d.querySelector(".stiles");
      if (st && st.parentNode) { st.insertAdjacentHTML("afterend", h); var box = document.createElement("div"); box.appendChild(d); o.html = box.innerHTML; }
      var a0 = o.after; o.after = function () { if (a0) a0.apply(this, arguments); var r = document.querySelector(".th-home"); if (r) countUp(r); };
    } catch (e) { if (G.console) console.error(e); }
    return o;
  };
  function toHub(id, key) { var H = U.HUBS && U.HUBS["coi-nguon"]; if (!H) return; if (!H.members.some(function (m) { return m[0] === id; })) H.members.push([id, key]); U.HUB_OF[id] = "coi-nguon"; U.navMap[id] = "coi-nguon"; U.hubWrap(id); }
  toHub("tu-hao", "nav.tu_hao");
})(typeof window !== "undefined" ? window : globalThis);
/*END:tuhao*/
