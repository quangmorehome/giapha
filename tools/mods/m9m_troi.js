/*MOD:troi*/
// Thời tiết + không khí TP.HCM trên trang Lịch; lối vào nhà thờ họ và bàn thờ (trang riêng cho nhẹ)
(function (root) {
  "use strict";
  var GP = root.GP, U = GP && GP.ui; if (!U || !U.pages || !root.document) return;
  var P = U.pages, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})["nav.nha_tho"] = ["Nhà thờ & bàn thờ", "Ancestral house", "祠堂与神龛"][i]; });
  function val(v, u) { return v === null || v === undefined ? "–" : Math.round(v) + u; }
  function body() {
    var T = root.TROI, d = T && T.data;
    if (!d) return '<p class="muted">' + L("Đang lấy số liệu… (cần có mạng)", "Loading… (needs a connection)", "加载中…（需要网络）") + "</p>";
    var h = '<div class="troi-row"><div class="troi-o"><span class="troi-ico" aria-hidden="true">' + T.icon() + "</span><b>" + val(d.nhiet, "°C") + "</b><span>" + esc(T.ten(U.lang)) + "</span><small>" +
      L("Cảm giác ", "Feels ", "体感 ") + val(d.cam, "°") + " · " + L("Ẩm ", "Humidity ", "湿度 ") + val(d.am, "%") + " · " + L("Gió ", "Wind ", "风 ") + val(d.gio, " km/h") + "</small></div>";
    if (d.aqi !== null && d.aqi !== undefined) {
      var m = T.muc(d.aqi, U.lang);
      h += '<div class="troi-o" style="border-color:' + m.mau + '"><span class="troi-aqi" style="background:' + m.mau + '">AQI ' + Math.round(d.aqi) + "</span><b>" + esc(m.ten) + "</b><span>" + esc(m.khuyen) + "</span><small>PM2.5 " + val(d.pm25, "") + " · PM10 " + val(d.pm10, "") + " µg/m³</small></div>";
    }
    var t = new Date(d.at);
    return h + '</div><p class="muted troi-src">' + L("Cập nhật ", "Updated ", "更新于 ") + t.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" }) + ' · <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a></p>';
  }
  function card() { return '<section class="card troi"><h3>🌤️ ' + L("Thời tiết và không khí TP. Hồ Chí Minh", "Ho Chi Minh City weather and air", "胡志明市天气与空气") + '</h3><div id="troi-body">' + body() + "</div></section>"; }
  function paint() { var b = document.getElementById("troi-body"); if (b) b.innerHTML = body(); }
  var subbed = false;
  function sub() { if (root.TROI && !subbed) { subbed = true; root.TROI.on(paint); } else if (root.TROI) { paint(); root.TROI.refresh(); } }
  var lich = P.lich;
  P.lich = function () {
    var o = lich.apply(this, arguments); if (!o || typeof o.html !== "string") return o;
    var i = o.html.indexOf('<div id="cal-body">'); o.html = i >= 0 ? o.html.slice(0, i) + card() + o.html.slice(i) : o.html + card();
    var af = o.after; o.after = function () { if (af) af.apply(this, arguments); sub(); };
    return o;
  };
  function door(href, ico, ten, mo) { return '<a class="card nt-door" href="' + href + '"><span class="nt-ico" aria-hidden="true">' + ico + "</span><span><b>" + esc(ten) + "</b><small>" + esc(mo) + "</small></span></a>"; }
  function doors() {
    if (U.guestLocked && U.guestLocked("nha-tho")) return '<div class="nt-doors"><div class="card nt-door"><span class="nt-ico" aria-hidden="true">🔒</span><span><b>' + esc(L("Nhà thờ họ và bàn thờ", "Ancestral house and altar", "祠堂与神龛")) + "</b><small>" + esc(L("Đăng nhập để vào xem", "Sign in to enter", "登录后查看")) + "</small></span></div></div>";
    return '<div class="nt-doors">' + door("nha-tho.html", "🏯", L("Nhà thờ họ 3D", "Ancestral house 3D", "3D祠堂"), L("Đi dạo trong sân, lên ba cấp nhà, thắp hương, dâng lễ", "Walk the yard and halls, offer incense", "漫步庭院、上香献礼")) +
      door("thap-huong.html", "🪔", L("Bàn thờ gia tiên", "Family altar", "祖先神龛"), L("Thắp hương tưởng nhớ tổ tiên", "Offer incense to the ancestors", "上香缅怀先祖")) + "</div>";
  }
  P["nha-tho"] = function () {
    return { title: L("Nhà thờ & bàn thờ", "Ancestral house", "祠堂与神龛"), html: "<h1>🏯 " + esc(L("Nhà thờ họ và bàn thờ", "Ancestral house and altar", "祠堂与神龛")) + '</h1><p class="muted">' +
      esc(L("Mở trên trang riêng cho nhẹ máy; lần đầu tải hơi lâu. Bấm “← Gia phả” để quay lại.", "Opens on its own page; the first load takes a moment.", "单独页面打开，首次加载稍慢。")) + "</p>" + doors() };
  };
  var g = U.GROUPS.filter(function (x) { return x[0] === "gia-pha"; })[0];
  if (g && !g[2].some(function (x) { return x[0] === "nha-tho"; })) g[2].push(["nha-tho", "nav.nha_tho"]);
  var home = P["trang-chu"];
  P["trang-chu"] = function () {
    var o = home.apply(this, arguments); if (!o || typeof o.html !== "string") return o;
    var tpl = document.createElement("template"); tpl.innerHTML = o.html;
    var box = document.createElement("div"); box.innerHTML = doors();
    var first = tpl.content.firstElementChild; // ngay dưới phần đầu trang
    if (first && first.nextSibling) first.parentNode.insertBefore(box.firstChild, first.nextSibling); else tpl.content.appendChild(box.firstChild);
    var out = document.createElement("div"); out.appendChild(tpl.content);
    var r = {}; for (var k in o) r[k] = o[k]; r.html = out.innerHTML; return r;
  };
})(typeof window !== "undefined" ? window : globalThis);
/*END:troi*/
