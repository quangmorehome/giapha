/*MOD:hoi*/
// Xưng hô & họ hàng gọn một chỗ, và danh sách mừng thọ trong trang Thiệp
(function (root) {
  "use strict";
  var GP = root.GP, U = GP.ui, P = U.pages, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})["nav.hoi"] = ["Xưng hô", "Kinship", "称谓"][i]; });
  function people() { return U.view().list.filter(function (p) { return p.level !== "hidden"; }); }
  function byId(id) { return people().filter(function (p) { return p.id === id; })[0]; }
  function who(p) { var g = U.gen(p); return U.link(p.id) + (g ? ' <small class="muted">' + L("đời ", "gen ", "第") + g + "</small>" : ""); }
  // Gia đình của người đang hỏi: cha mẹ, vợ/chồng, con, anh chị em
  function family(id) {
    var p = byId(id); if (!p) return "";
    var all = people(), sp = U.view().spouses.map(function (s) { return s.person_id === id ? s.spouse_person_id : s.spouse_person_id === id ? s.person_id : null; });
    var rows = [
      [L("Cha mẹ", "Parents", "父母"), [p.cha_id, p.me_id].map(function (i) { return i && byId(i); })],
      [L("Vợ/chồng", "Spouse", "配偶"), sp.map(function (i) { return i && byId(i); })],
      [L("Con", "Children", "子女"), all.filter(function (c) { return c.cha_id === id || c.me_id === id; })],
      [L("Anh chị em", "Siblings", "兄弟姐妹"), all.filter(function (c) { return c.id !== id && ((p.cha_id && c.cha_id === p.cha_id) || (p.me_id && c.me_id === p.me_id)); })]
    ];
    return '<div class="card"><h2>' + L("Gia đình của ", "Family of ", "家人：") + who(p) + '</h2><dl class="hoi-gd">' + rows.map(function (r) { var a = r[1].filter(Boolean); return "<dt>" + r[0] + "</dt><dd>" + (a.length ? a.map(function (x) { return U.link(x.id); }).join(" · ") : '<span class="muted">' + L("chưa ghi", "not recorded", "未记录") + "</span>") + "</dd>"; }).join("") + "</dl></div>";
  }
  var openTim = false;
  var oldDx = P["danh-xung"], timRaw = P["tim-ho-hang"];
  P["danh-xung"] = function (a) {
    var o = oldDx.apply(this, arguments); if (!o || typeof o.html !== "string") return o;
    var tpl = document.createElement("template"); tpl.innerHTML = o.html; var d = tpl.content;
    var title = L("Xưng hô & họ hàng", "Kinship & relatives", "称谓与亲属");
    var h1 = d.querySelector("h1"); if (h1) { h1.textContent = title; var mo = h1.nextElementSibling; if (mo && mo.tagName === "P") mo.textContent = L("Chọn người muốn hỏi để xem cách xưng hô và gia đình của người đó.", "Pick a person to see how to address them and their family.", "选择一人查看称谓与家人。"); }
    var labs = d.querySelectorAll(".filters2 > div > label.lab"); if (labs.length > 1) { labs[0].textContent = L("Bạn là", "You are", "您是"); labs[1].textContent = L("Muốn hỏi về", "Ask about", "想问"); }
    var qu = d.querySelector("#kin-qu"), rules = d.querySelector("details.card"); if (qu && rules) rules.appendChild(qu.parentNode);
    var out = d.querySelector("#kin-out"); if (out) { var fam = document.createElement("div"); fam.id = "hoi-gd"; out.after(fam); }
    var tim = timRaw && timRaw(), t2 = document.createElement("template"); t2.innerHTML = (tim && tim.html) || "";
    var f = t2.content.querySelector("#th-form"), res = t2.content.querySelector("#th-out");
    if (f && res) { var box = document.createElement("details"); box.className = "card"; box.id = "hoi-tim"; if (openTim) box.open = true; box.innerHTML = "<summary>" + esc(L("Không thấy người cần hỏi trong gia phả?", "Person not in the tree?", "家谱中没有此人？")) + "</summary>"; f.classList.remove("card"); box.appendChild(f); box.appendChild(res); d.appendChild(box); }
    var af = o.after;
    return Object.assign({}, o, { title: title, html: tpl.innerHTML, after: function () {
      if (af) af.apply(this, arguments);
      if (tim && tim.after) tim.after();
      var k = document.getElementById("kin-out"), g = document.getElementById("hoi-gd");
      if (k && g) { var draw = function () { var id = U.pkVal("kb"), h = id ? family(id) : ""; if (g.__h !== h) { g.__h = h; g.innerHTML = h; } }; new MutationObserver(draw).observe(k, { childList: true }); draw(); }
      openTim = false;
    } });
  };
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
