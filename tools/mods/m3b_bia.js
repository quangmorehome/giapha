/*MOD:bia*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.bia_mo", ["Bia mộ số (QR)", "Digital grave QR", "数字墓碑二维码"]);
  function url(id) { return location.origin + location.pathname + "#nguoi-" + id; }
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
      '<div class="bm-act"><a class="btn" href="#nguoi-' + esc(p.id) + '">" + L("Xem", "View", "查看") + "</a> <button class="btn" data-act="bm-png" data-id="' + esc(p.id) + '">" + L("Tải PNG", "Download PNG", "下载PNG") + "</button></div></div></div>';
  }
  function png(p) {
    var s = GP.qr.svg(url(p.id), 600), img = new Image();
    img.onload = function () {
      var c = document.createElement("canvas"); c.width = 700; c.height = 820; var x = c.getContext("2d");
      x.fillStyle = "#fff"; x.fillRect(0, 0, 700, 820); x.drawImage(img, 50, 40, 600, 600);
      x.fillStyle = "#222"; x.textAlign = "center"; x.font = "bold 38px sans-serif"; x.fillText(U.fullName(p), 350, 700);
      x.font = "28px sans-serif"; x.fillText(years(p), 350, 745); var g = gio(p); if (g) x.fillText(L("Giỗ: ", "Memorial: ", "忌日：") + g, 350, 785);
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
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  GP.mods.nav("gia-pha", "bia-mo", "nav.bia_mo");
})(typeof window !== "undefined" ? window : globalThis);
/*END:bia*/
