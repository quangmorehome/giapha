/*MOD:bia*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.bia_mo", ["Bia mộ số (QR)", "Digital grave QR", "数字墓碑二维码"]);
  function url(id) { return location.origin + location.pathname + "#bia-a4-" + id; }
  function gio(p) {
    var m = p.mat || {}, l = m.lich || m, d = p.gio_ngay_am || l.ngay || l.day, mo = p.gio_thang_am || l.thang || l.month;
    return d && mo ? d + "/" + mo + L(" âm lịch", " (lunar)", " (农历)") : "";
  }
  function dead(p) { return p.con_song === false || (p.mat && (p.mat.nam || p.mat.ngay)); }
  function years(p) { return (p.sinh && p.sinh.nam || "?") + " – " + (p.mat && p.mat.nam || "?"); }
  function nrm(s) { return String(s || "").toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function card(p) {
    var g = gio(p), s = GP.qr.svg(url(p.id), 150);
    return '<div class="bm-card" data-id="' + esc(p.id) + '"><div class="bm-qr">' + s + '</div><div class="bm-tx"><b>' + esc(U.fullName(p)) + '</b><span>' + esc(years(p)) + (p.the_thu ? L(" · đời ", " · gen. ", " · 第")  + esc(String(U.gen ? U.gen(p) : "")) : "") + '</span>' + (g ? "<span>" + L("Giỗ: ", "Memorial: ", "忌日：") + esc(g) + "</span>" : "") +
      '<div class="bm-act"><a class="btn" href="#bia-a4-' + esc(p.id) + '">' + L("Xem trang A4", "View A4 page", "查看A4页") + '</a> <button class="btn" data-act="bm-png" data-id="' + esc(p.id) + '">' + L("Tải mã QR", "Download QR", "下载二维码") + '</button></div></div></div>';
  }
  function png(p) {
    var s = GP.qr.svg(url(p.id), 600), img = new Image();
    img.onload = function () {
      var c = document.createElement("canvas"); c.width = 700; c.height = 820; var x = c.getContext("2d");
      x.fillStyle = "#fff"; x.fillRect(0, 0, 700, 820); x.drawImage(img, 50, 40, 600, 600);
      x.fillStyle = "#222"; x.textAlign = "center"; x.font = "bold 38px \"Times New Roman\", Times, \"Liberation Serif\", serif"; x.fillText(U.fullName(p), 350, 700);
      x.font = "28px \"Times New Roman\", Times, \"Liberation Serif\", serif"; x.fillText(years(p), 350, 745); var g = gio(p); if (g) x.fillText(L("Giỗ: ", "Memorial: ", "忌日：") + g, 350, 785);
      var a = document.createElement("a"); a.download = "bia-mo-" + p.id + ".png"; a.href = c.toDataURL("image/png"); document.body.appendChild(a); a.click(); a.remove();
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
  }
  U.acts["bm-png"] = function (el) { var p = U.view().by[el.getAttribute("data-id")]; if (p) png(p); };
  U.acts["bm-print"] = function () { document.body.classList.add("bm-printing"); setTimeout(function () { window.print(); document.body.classList.remove("bm-printing"); }, 50); };
  P["bia-mo"] = function () {
    var list = U.view().list.filter(dead);
    return { title: t("nav.bia_mo"), after: function () {
      var q = document.getElementById("bm-q"), out = document.getElementById("bm-list");
      function draw() { var k = nrm(q.value); var l = list.filter(function (p) { return !k || nrm(U.fullName(p)).indexOf(k) >= 0; }); out.innerHTML = l.length ? l.map(card).join("") : '<p class="muted">' + L("Không có người phù hợp.", "No matching person.", "没有匹配的人。") + '</p>'; }
      q.oninput = draw; draw();
    },
    html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">🪦</span><div class="pg-tx"><h1>' + esc(t("nav.bia_mo")) + '</h1><p class="pg-sub">' + esc(L("Mỗi người đã khuất có một mã QR. In ra, khắc hoặc dán cạnh bia mộ: con cháu quét sẽ mở trang tiểu sử, ảnh, ngày giỗ và đường đi.", "Each deceased person has a QR code. Print or engrave it by the grave: descendants scan it to open the biography, photos, memorial day and directions.", "每位已故者都有一个二维码。打印或刻在墓碑旁：后人扫码即可查看生平、照片、忌日和路线。")) + '</p></div></header>' +
      '<div class="card"><input id="bm-q" type="search" placeholder="' + esc(L("Tìm theo tên", "Search by name", "按姓名搜索")) + '" class="bm-q"> <button class="btn" data-act="bm-print">' + L("In tất cả", "Print all", "全部打印") + '</button><p class="muted">' + list.length + ' ' + L("người. Mã QR trỏ tới địa chỉ hiện tại của trang web, nếu đổi tên miền cần in lại.", "people. QR codes point to this site\'s current address; reprint if the domain changes.", "人。二维码指向本网站当前地址，更换域名后需重新打印。") + '</p></div><div id="bm-list" class="bm-grid"></div>' };
  };
  function toHub(id, key) { var H = U.HUBS && U.HUBS["coi-nguon"]; if (!H) return; if (!H.members.some(function (m) { return m[0] === id; })) H.members.push([id, key]); U.HUB_OF[id] = "coi-nguon"; U.navMap[id] = "coi-nguon"; U.hubWrap(id); }

  // ---------- trang A4 mở khi quét mã (khổ 210×297mm, lề trái 3cm, các lề khác 2cm, chữ 14pt như Sách gia phả) ----------
  function sentsOf(s) { return (String(s || "").match(/[^.!?]+[.!?]*\s*/g) || []).map(function (x) { return x.trim(); }).filter(Boolean); }
  function pack(arr, first, rest) {
    var o = [], cur = "", lim = first;
    function flush() { if (cur) { o.push(cur); cur = ""; lim = rest; } }
    arr.forEach(function (x) {
      while (x.length > lim) { var k = x.lastIndexOf(" ", lim); if (k < lim / 2) k = lim; flush(); o.push(x.slice(0, k).trim()); x = x.slice(k).trim(); lim = rest; }
      if (cur && (cur + " " + x).length > lim) flush();
      cur = cur ? cur + " " + x : x;
    });
    flush(); return o;
  }
  function row(k, v) { return v ? '<tr><th>' + esc(k) + '</th><td>' + v + "</td></tr>" : ""; }
  function names(list) { return list.map(function (x) { return esc(U.fullName(x)); }).join(", "); }
  function a4pages(p) {
    var V = U.view(), clan = (GP.store.S.data.settings || {}).ten_dong_ho || "Họ Tống", head = L("Gia phả ", "Family tree · ", "家谱 · ") + String(clan).replace(/^\s*họ\s+/i, "Họ ");
    var g = U.graveOf ? U.graveOf(p.id) : null, f = p.cha_id && V.by[p.cha_id], mo = p.me_id && V.by[p.me_id];
    var sp = (U.spousesOf(p.id) || []).map(function (s) { return U.spouseName(s); }).filter(Boolean);
    var kids = (U.famKids(p.id) || []).filter(function (k) { return V.by[k.id]; });
    var gen = U.gen ? U.gen(p) : ""; var gi = gio(p);
    var tt = p.thanh_tich; if (typeof tt === "string") tt = tt.split(/\n|;/); tt = Array.isArray(tt) ? tt.filter(function (x) { return typeof x === "string" && x.trim(); }) : [];
    var grave = "";
    if (g) grave = "<b>" + esc(g.ten) + "</b>" + (g.dia_chi ? "<br>" + esc(g.dia_chi) : "") + (g.duong_di ? "<br><i>" + esc(L("Đường đi: ", "Directions: ", "路线：")) + "</i>" + esc(g.duong_di) : "") + (g.gio_tham_vieng ? "<br><i>" + esc(L("Giờ thăm viếng: ", "Visiting hours: ", "探访时间：")) + "</i>" + esc(g.gio_tham_vieng) : "") + (g.lien_he ? "<br><i>" + esc(L("Liên hệ: ", "Contact: ", "联系：")) + "</i>" + esc(g.lien_he) : "");
    else if (p.noi_an_tang) grave = esc(p.noi_an_tang);
    var qr = GP.qr.svg(url(p.id), 110), bio = pack(sentsOf(p.tieu_su), 700, 2300);
    var h1 = '<div class="bm4-kicker">' + esc(L("BẢN GHI TIỂU SỬ VÀ MỘ PHẦN", "BIOGRAPHY AND GRAVE RECORD", "生平与墓地记录")) + '</div><div class="bm4-name">' + esc(U.fullName(p)) + '</div><div class="bm4-yrs">' + esc(years(p)) + "</div>" +
      (p.ten_huy || p.dao_hieu ? '<div class="bm4-alt">' + esc([p.ten_huy ? L("Húy: ", "Posthumous: ", "讳：") + p.ten_huy : "", p.dao_hieu ? L("Đạo hiệu: ", "Dharma name: ", "法号：") + p.dao_hieu : ""].filter(Boolean).join(" · ")) + "</div>" : "") +
      '<table class="bm4-t">' + row(L("Đời", "Generation", "世代"), gen ? esc(String(gen)) : "") + row(L("Ngày giỗ", "Memorial day", "忌日"), gi ? esc(gi) : "") + row(L("Cha", "Father", "父"), f ? esc(U.fullName(f)) : "") + row(L("Mẹ", "Mother", "母"), mo ? esc(U.fullName(mo)) : "") +
      row(L("Vợ/chồng", "Spouse", "配偶"), sp.map(esc).join(", ")) + row(L("Con", "Children", "子女"), kids.length ? names(kids) : "") + row(L("Nơi an táng", "Resting place", "安葬地"), grave) + "</table>";
    var pages = [];
    function bioHtml(txt, first) { return (first ? '<h3 class="bm4-h">' + esc(L("Tiểu sử", "Biography", "生平")) + "</h3>" : "") + '<p class="bm4-p">' + esc(txt) + "</p>"; }
    var first = h1 + (bio.length ? bioHtml(bio[0], true) : '<p class="bm4-p muted">' + esc(L("Chưa có tiểu sử được ghi lại.", "No biography recorded yet.", "尚无生平记录。")) + "</p>");
    var rest = bio.slice(1).map(function (b) { return bioHtml(b, false); });
    var tail = (tt.length ? '<h3 class="bm4-h">' + esc(L("Công đức và thành tích", "Merits and achievements", "功德与成就")) + "</h3><ul class=\"bm4-ul\">" + tt.map(function (x) { return "<li>" + esc(x.trim()) + "</li>"; }).join("") + "</ul>" : "");
    pages.push(first); rest.forEach(function (r) { pages.push(r); });
    if (tail) { if (pages.length === 1 && tt.length <= 2 && (bio[0] || "").length <= 450) pages[0] += tail; else pages.push(tail); }
    var foot = '<div class="bm4-qr">' + qr + '<div>' + esc(L("Quét mã để mở hồ sơ trực tuyến", "Scan to open the online profile", "扫码打开在线档案")) + '<br><small>' + esc(url(p.id)) + "</small></div></div>";
    return { head: head, pages: pages, foot: foot };
  }
  function a4sheet(html, i, head, foot) { return '<div class="a4-box"><section class="a4 bm4"><div class="a4-hd">' + esc(head) + '</div><div class="a4-in">' + html + '</div>' + (i === 0 && foot ? foot : "") + '<div class="a4-no">' + (i + 1) + "</div></section></div>"; }
  var A4cur = null;
  function a4zoom() { var r = document.getElementById("bm4-root"); if (!r) return; r.style.setProperty("--z", Math.max(.3, Math.min(1.1, (Math.min(window.innerWidth, 900) - 20) / 793.7)).toFixed(3)); }
  U.acts["bm4-print"] = function () {
    if (!A4cur) return; var old = document.getElementById("a4-print"); if (old) old.remove();
    var d = document.createElement("div"); d.id = "a4-print"; d.innerHTML = A4cur.pages.map(function (h, i) { return a4sheet(h, i, A4cur.head, A4cur.foot); }).join(""); document.body.appendChild(d); document.body.classList.add("print-a4");
    var done = function () { document.body.classList.remove("print-a4"); var x = document.getElementById("a4-print"); if (x) x.remove(); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done); setTimeout(function () { try { window.print(); } catch (e) { done(); } }, 150);
  };
  P["bia-a4"] = function (id) {
    var p = U.view().by[id];
    if (!p) return { title: t("nav.bia_mo"), html: '<div class="card"><p>' + esc(L("Không tìm thấy người này.", "Person not found.", "找不到此人。")) + '</p><a class="btn" href="#bia-mo">' + esc(L("Về danh sách", "Back to list", "返回列表")) + "</a></div>" };
    A4cur = a4pages(p);
    return { title: U.fullName(p), after: function () { a4zoom(); window.removeEventListener("resize", a4zoom); window.addEventListener("resize", a4zoom); },
      html: '<div class="bm4-bar"><a class="btn" href="#bia-mo">← ' + esc(L("Về danh sách", "Back to list", "返回列表")) + '</a> <a class="btn" href="#nguoi-' + esc(p.id) + '">' + esc(L("Hồ sơ đầy đủ", "Full profile", "完整档案")) + '</a> <button class="btn primary" data-act="bm4-print">🖨 ' + esc(L("In / Lưu PDF", "Print / Save PDF", "打印 / 存为PDF")) + '</button></div><div class="a4-root" id="bm4-root"><div class="a4-stage">' + A4cur.pages.map(function (h, i) { return a4sheet(h, i, A4cur.head, A4cur.foot); }).join("") + "</div></div>" };
  };
  U.navMap["bia-a4"] = "coi-nguon";
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  toHub("bia-mo", "nav.bia_mo");
})(typeof window !== "undefined" ? window : globalThis);
/*END:bia*/
