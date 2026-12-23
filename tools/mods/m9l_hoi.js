/*MOD:hoi*/
// Hỏi gia phả (gộp xưng hô + tìm họ hàng) và danh sách mừng thọ trong trang Thiệp
(function (root) {
  "use strict";
  var GP = root.GP, U = GP.ui, P = U.pages, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})["nav.hoi"] = ["Hỏi xưng hô, tìm người", "Ask kinship", "询问称谓"][i]; });
  function nz(s) { return String(s || "").toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  function people() { return U.view().list.filter(function (p) { return p.level !== "hidden"; }); }
  function byId(id) { return people().filter(function (p) { return p.id === id; })[0]; }
  function me() { var id = GP.store.S.viewer.person_id || (U.lsGet && U.lsGet("gp.hoi.toi")); return id && byId(id) ? id : null; }
  function aliases(p) {
    var a = [U.fullName(p), [p.ten_dem, p.ten].filter(Boolean).join(" "), p.ten_thuong_goi, p.ten_huy, p.ten];
    return a.map(nz).filter(Boolean);
  }
  // Tìm tên dài nhất xuất hiện trong câu; trả về mọi người cùng khớp tên đó
  function findName(q) {
    var best = "", hit = [];
    people().forEach(function (p) {
      aliases(p).forEach(function (a) {
        if ((" " + q + " ").indexOf(" " + a + " ") < 0) return;
        if (a.length > best.length) { best = a; hit = [p]; } else if (a === best && hit.indexOf(p) < 0) hit.push(p);
      });
    });
    return best ? { name: best, list: hit, rest: (" " + q + " ").replace(" " + best + " ", " | ").trim() } : null;
  }
  function who(p) { var g = U.gen(p); return U.link(p.id) + (g ? ' <small class="muted">' + L("đời ", "gen ", "第") + g + "</small>" : ""); }
  function ul(a) { return a.length ? '<ul class="plain">' + a.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" : '<p class="muted">' + L("Gia phả chưa ghi.", "Not recorded.", "未记录。") + "</p>"; }
  function dates(q, loai) {
    var LU = GP.lunar, td = U.today(), end = LU.jdToDate(LU.jdFromDate(td[0], td[1], td[2]) + 400), m = q.match(/thang (\d{1,2})\b/), title, keep;
    var ev = GP.io.upcoming(U.view().list, [1, td[1], td[2]], end, { gioThieu: GP.store.S.data.settings.gio_thang_thieu }).filter(function (e) { return e.loai === loai; });
    var nm = td[1] % 12 + 1, ny = td[2] + (td[1] === 12 ? 1 : 0);
    if (/thang sau|thang toi/.test(q)) { title = L("Tháng sau (dương lịch)", "Next month", "下个月"); keep = function (e) { return e.ngay[1] === nm && e.ngay[2] === ny; }; }
    else if (m) { var n = +m[1]; title = L("Tháng " + n + " âm lịch", "Lunar month " + n, "农历" + n + "月"); keep = function (e) { return LU.solarToLunar(e.ngay[0], e.ngay[1], e.ngay[2]).month === n; }; }
    else { title = L("Tháng này (dương lịch)", "This month", "本月"); keep = function (e) { return e.ngay[1] === td[1] && e.ngay[2] === td[2]; }; }
    var seen = {}, out = ev.filter(keep).filter(function (e) { if (seen[e.id]) return false; seen[e.id] = 1; return true; }).map(function (e) {
      var l = LU.solarToLunar(e.ngay[0], e.ngay[1], e.ngay[2]);
      return U.link(e.id) + " — " + e.ngay[0] + "/" + e.ngay[1] + "/" + e.ngay[2] + " (" + l.day + "/" + l.month + L(" âm", " lunar", " 农历") + ")";
    });
    return "<h3>" + esc((loai === "gio" ? L("Ngày giỗ · ", "Memorials · ", "忌日 · ") : L("Sinh nhật · ", "Birthdays · ", "生日 · ")) + title) + "</h3>" + ul(out);
  }
  function relation(a, b) {
    var x = U.kinTerm(a, b), y = U.kinTerm(b, a);
    if (!x) return "<p>" + U.link(a) + " · " + U.link(b) + ": " + L("chưa tìm thấy quan hệ trong gia phả.", "no relation found.", "未找到关系。") + "</p>";
    return "<p>" + U.link(a) + L(" gọi ", " calls ", " 称呼 ") + U.link(b) + L(" là ", ": ", "：") + '<b class="term">' + esc(x) + "</b></p><p>" + U.link(b) + L(" gọi ", " calls ", " 称呼 ") + U.link(a) + L(" là ", ": ", "：") + '<b class="term">' + esc(y) + "</b></p>";
  }
  function answer(raw, forced) {
    var q = nz(raw); if (!q) return "";
    var n1 = findName(q), rest = n1 ? n1.rest : q;
    if (!forced && !n1) {
      if (/\bgio\b/.test(q)) return dates(q, "gio");
      if (/sinh nhat/.test(q)) return dates(q, "sinh");
    }
    if (!forced && !n1) return "<p>" + L("Mình chưa nhận ra tên nào trong câu. Hãy gõ đúng tên trong gia phả, ví dụ: “tôi gọi Mẫu Tám là gì”, “con của …”, “giỗ tháng này”.", "No name recognised.", "未识别到姓名。") + "</p>";
    if (!forced && n1.list.length > 1) return "<p>" + L("Có nhiều người tên này, bạn chọn:", "Several people match:", "有多位同名：") + '</p><div class="row">' + n1.list.slice(0, 12).map(function (p) { return '<button type="button" class="chip" data-act="hoi-pick" data-id="' + esc(p.id) + '">' + esc(U.fullName(p)) + (U.gen(p) ? " · " + L("đời ", "gen ", "第") + U.gen(p) : "") + "</button>"; }).join("") + "</div>";
    var p = forced ? byId(forced) : n1.list[0]; if (!p) return "";
    var all = people(), r = " " + rest.replace("|", " ") + " ";
    var kids = all.filter(function (c) { return c.cha_id === p.id || c.me_id === p.id; });
    var sps = U.view().spouses.map(function (s) { return s.person_id === p.id ? s.spouse_person_id : s.spouse_person_id === p.id ? s.person_id : null; }).filter(function (id) { return id && byId(id); });
    if (/ (con|cac con|con cai) cua /.test(r)) return "<h3>" + L("Con của ", "Children of ", "子女：") + who(p) + "</h3>" + ul(kids.map(who));
    if (/ (cha|bo|ba|me|cha me|bo me) cua /.test(r)) return "<h3>" + L("Cha mẹ của ", "Parents of ", "父母：") + who(p) + "</h3>" + ul([p.cha_id, p.me_id].filter(function (i) { return i && byId(i); }).map(function (i) { return who(byId(i)); }));
    if (/ (vo|chong) cua /.test(r)) return "<h3>" + L("Vợ/chồng của ", "Spouse of ", "配偶：") + who(p) + "</h3>" + ul(sps.map(function (i) { return who(byId(i)); }));
    if (/ (anh em|chi em|anh chi em) (ruot )?cua /.test(r)) return "<h3>" + L("Anh chị em của ", "Siblings of ", "兄弟姐妹：") + who(p) + "</h3>" + ul(all.filter(function (c) { return c.id !== p.id && ((p.cha_id && c.cha_id === p.cha_id) || (p.me_id && c.me_id === p.me_id)); }).map(who));
    var n2 = n1 && findName(rest.replace("|", " ").trim());
    if (n2 && n2.list[0].id !== p.id) return relation(p.id, n2.list[0].id);
    var m = me();
    if (m && m !== p.id) return relation(m, p.id);
    if (!m) return "<p>" + who(p) + "</p><p>" + L("Để biết cách xưng hô, cho mình biết bạn là ai:", "Who are you?", "请选择您本人：") + '</p><select class="inp" data-on="hoi-toi" data-id="' + esc(p.id) + '"><option value="">…</option>' + all.map(function (x) { return '<option value="' + esc(x.id) + '">' + esc(U.fullName(x)) + (U.gen(x) ? " · " + L("đời ", "gen ", "第") + U.gen(x) : "") + "</option>"; }).join("") + "</select>";
    return "<p>" + who(p) + "</p>";
  }
  var last = "", picked = null, openTim = false;
  function show() { var o = document.getElementById("hoi-out"); if (o) o.innerHTML = answer(last, picked); }
  U.acts["hoi-pick"] = function (el) { picked = el.getAttribute("data-id"); show(); };
  U.acts["hoi-mau"] = function (el) { var i = document.getElementById("hoi-q"); if (!i) return; i.value = el.textContent; last = i.value; picked = null; show(); };
  U.ons["hoi-toi"] = function (el) { if (!el.value) return; if (U.lsSet) U.lsSet("gp.hoi.toi", el.value); picked = el.getAttribute("data-id"); show(); };
  var oldDx = P["danh-xung"], timRaw = P["tim-ho-hang"];
  P["danh-xung"] = function (a) {
    var o = oldDx.apply(this, arguments); if (!o || typeof o.html !== "string") return o;
    var tpl = document.createElement("template"); tpl.innerHTML = o.html;
    var tim = timRaw && timRaw(), t2 = document.createElement("template"); t2.innerHTML = (tim && tim.html) || "";
    var h1 = tpl.content.querySelector("h1"), box = document.createElement("div");
    box.innerHTML = '<form class="card" id="hoi-f" autocomplete="off"><label class="lab" for="hoi-q">' + esc(L("Hỏi gia phả", "Ask the family tree", "询问家谱")) + '</label><div class="row"><input class="inp" id="hoi-q" style="flex:1;min-width:0" value="' + esc(last) + '" placeholder="' + esc(L("VD: tôi gọi Mẫu Tám là gì", "e.g. a name", "例如：姓名")) + '"><button class="btn primary">' + L("Hỏi", "Ask", "问") + '</button></div><div class="row"><button type="button" class="chip" data-act="hoi-mau">giỗ tháng này</button><button type="button" class="chip" data-act="hoi-mau">giỗ tháng sau</button></div><div id="hoi-out" aria-live="polite"></div></form><h2>' + esc(L("Xưng hô giữa hai người", "Between two people", "两人之间的称谓")) + "</h2>";
    if (h1) { h1.textContent = L("Xưng hô & họ hàng", "Kinship & relatives", "称谓与亲属"); h1.after.apply(h1, Array.prototype.slice.call(box.childNodes)); }
    var f = t2.content.querySelector("#th-form"), out = t2.content.querySelector("#th-out");
    if (f && out) { var d = document.createElement("details"); d.className = "card"; d.id = "hoi-tim"; if (openTim) d.open = true; d.innerHTML = "<summary>" + esc(L("Người cần tìm chưa có trong gia phả? Dò theo tên cha, quê, năm sinh", "Not in the tree? Search by father, hometown, year", "按父名、籍贯、出生年查找")) + "</summary>"; f.classList.remove("card"); d.appendChild(f); d.appendChild(out); tpl.content.appendChild(d); }
    var af = o.after;
    return Object.assign({}, o, { title: L("Xưng hô & họ hàng", "Kinship & relatives", "称谓与亲属"), html: tpl.innerHTML, after: function () {
      if (af) af.apply(this, arguments);
      if (tim && tim.after) tim.after();
      var fm = document.getElementById("hoi-f"); if (fm) fm.onsubmit = function (e) { e.preventDefault(); last = document.getElementById("hoi-q").value; picked = null; show(); };
      if (last) show();
      openTim = false;
    } });
  };
  // đường link cũ "Tìm họ hàng" mở trang gộp, mở sẵn phần dò tìm
  P["tim-ho-hang"] = function () { openTim = true; return P["danh-xung"](); };

  // ---------- Mừng thọ ----------
  function year() { var td = U.today(), l = GP.lunar.solarToLunar(td[0], td[1], td[2]); return l.month >= 11 ? l.year + 1 : l.year; }
  function elders() {
    var y = year();
    return people().filter(function (p) { return p.con_song !== false && p.sinh && p.sinh.nam; }).map(function (p) { return { p: p, t: y - p.sinh.nam + 1 }; })
      .filter(function (x) { return x.t === 70 || x.t === 80 || x.t === 90 || (x.t >= 100 && x.t < 120); }).sort(function (a, b) { return b.t - a.t; });
  }
  function card() {
    var y = year(), a = elders();
    return '<details class="card" id="mt"><summary>🎂 ' + esc(L("Mừng thọ đầu năm ", "Longevity honours ", "贺寿 ") + y) + " (" + a.length + ")</summary>" +
      (a.length ? '<ul class="plain">' + a.map(function (x) { return "<li>" + who(x.p) + " — <b>" + x.t + L(" tuổi", " years", "岁") + "</b> (" + L("sinh ", "born ", "生于") + x.p.sinh.nam + ') <button type="button" class="btn small" data-act="mt-thiep" data-id="' + esc(x.p.id) + '">💌 ' + L("Làm thiệp", "Make card", "制卡") + "</button></li>"; }).join("") + '</ul><div class="row"><button type="button" class="btn" data-act="mt-chep">📋 ' + L("Chép danh sách", "Copy list", "复制名单") + '</button><button type="button" class="btn" data-act="mt-in">🖨️ ' + L("In danh sách", "Print", "打印") + "</button></div>"
        : '<p class="muted">' + L("Chưa có cụ nào tròn 70, 80, 90 hoặc từ 100 tuổi (theo năm sinh đã nhập).", "None found.", "暂无。") + "</p>") +
      '<p class="muted">' + L("Tính theo tuổi ta (tính cả tuổi mụ). Người chưa nhập năm sinh sẽ không có trong danh sách.", "Vietnamese age reckoning.", "按虚岁计算。") + "</p></details>";
  }
  var oldTh = P.thiep;
  P.thiep = function () {
    var o = oldTh.apply(this, arguments); if (!o || typeof o.html !== "string") return o;
    var i = o.html.indexOf("</h1>"); if (i < 0) return o;
    return Object.assign({}, o, { html: o.html.slice(0, i + 5) + card() + o.html.slice(i + 5) });
  };
  U.acts["mt-thiep"] = function (el) {
    var id = el.getAttribute("data-id"), fake = { getAttribute: function () { return "tho"; } };
    U.acts["th-kind"](fake); U.ons["th-person"]({ value: id });
    setTimeout(function () { var c = document.getElementById("th-cv"); if (c) c.scrollIntoView({ block: "center" }); }, 300);
  };
  U.acts["mt-chep"] = function () {
    var s = L("Danh sách mừng thọ năm ", "Longevity list ", "贺寿名单 ") + year() + "\n" + elders().map(function (x, i) { return (i + 1) + ". " + U.fullName(x.p) + " — " + x.t + L(" tuổi", "", "岁"); }).join("\n");
    navigator.clipboard.writeText(s).then(function () { U.toast(L("Đã chép danh sách", "Copied", "已复制")); }, function () { U.toast(L("Không chép được", "Copy failed", "复制失败"), true); });
  };
  U.acts["mt-in"] = function () {
    document.body.classList.add("in-mt");
    var done = function () { document.body.classList.remove("in-mt"); root.removeEventListener("afterprint", done); };
    root.addEventListener("afterprint", done); root.print();
  };
})(typeof window !== "undefined" ? window : globalThis);
/*END:hoi*/
