/*MOD:thiep3d*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc, KEY = "gp.thiep3d.v1";
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.thiep3d", ["Thiệp 3D ký lời chúc", "3D pop-up card", "3D立体贺卡"]);
  var OCC = {
    sinh: { ic: "🎂", n: ["Sinh nhật", "Birthday", "生日"], c1: "#f3d27c", c2: "#c2283a", t: ["Chúc mừng sinh nhật {ten}!", "Happy birthday, {ten}!", "{ten}，生日快乐！"], m: ["Chúc {ten} tuổi mới khỏe mạnh, bình an và luôn được con cháu quây quần.", "Wishing {ten} a healthy, peaceful new year surrounded by family.", "祝{ten}新的一岁健康平安，儿孙满堂。"] },
    tho: { ic: "🎋", n: ["Mừng thọ", "Longevity", "祝寿"], c1: "#ffd9a0", c2: "#8a1f2a", t: ["Mừng thọ {ten}", "Celebrating {ten}'s longevity", "恭祝{ten}寿辰"], m: ["Con cháu kính chúc {ten} sống lâu trăm tuổi, mạnh khỏe, là cây đại thụ che chở cho cả họ.", "Wishing {ten} a long and healthy life, the great tree that shelters our family.", "子孙恭祝{ten}松鹤延年，福寿康宁。"] },
    do: { ic: "🎓", n: ["Đỗ đạt", "Graduation", "金榜题名"], c1: "#cfe8ff", c2: "#1b2550", t: ["Chúc mừng {ten} đỗ đạt!", "Congratulations, {ten}!", "恭喜{ten}金榜题名！"], m: ["Cả họ tự hào về {ten}. Mong con tiếp tục học giỏi, nối tiếp truyền thống hiếu học của dòng họ.", "The whole family is proud of {ten}. Keep up the clan's tradition of learning.", "全族为{ten}骄傲，愿继续发扬家族好学传统。"] },
    tet: { ic: "🧧", n: ["Mừng xuân", "New Year", "新春"], c1: "#ffdf8a", c2: "#b3202f", t: ["Chúc mừng năm mới {ten}", "Happy New Year, {ten}", "{ten}，新年快乐"], m: ["Năm mới an khang thịnh vượng, vạn sự như ý, cả nhà sum vầy hạnh phúc.", "A prosperous, peaceful new year to you and your family.", "新春快乐，万事如意，阖家幸福。"] },
    cuoi: { ic: "💐", n: ["Hôn lễ", "Wedding", "婚礼"], c1: "#ffd6e0", c2: "#7a2a4a", t: ["Chúc mừng hạnh phúc {ten}", "Congratulations, {ten}", "恭贺{ten}新婚"], m: ["Chúc đôi uyên ương trăm năm hạnh phúc, sớm có tin vui, xây dựng tổ ấm vững bền.", "Wishing you a lifetime of happiness and a warm home together.", "祝新人百年好合，早生贵子。"] }
  };
  var FONTS = [["Dancing Script", "Dancing Script"], ["Pacifico", "Pacifico"], ["Lobster", "Lobster"], ["Charm", "Charm"], ["Patrick Hand", "Patrick Hand"], ["Mali", "Mali"], ["Itim", "Itim"], ["Be Vietnam Pro", "Be Vietnam Pro"]];
  var INKS = ["#1b2550", "#c2283a", "#1f7a4d", "#7a3fa0", "#2a2a2a", "#d9a441"];
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  var ST = { open: false, mode: "type", font: FONTS[0][0], ink: INKS[0], draw: null };
  function cur() { var o = load(); o.c = o.c || { occ: "sinh", pid: "", ten: "", msg: "", wishes: [] }; return o; }
  function fonts() { if (document.getElementById("t3-fonts")) return; var l = document.createElement("link"); l.id = "t3-fonts"; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Pacifico&family=Lobster:wght@400&family=Charm:wght@400;700&family=Patrick+Hand&family=Mali:wght@400;600&family=Itim&family=Dancing+Script:wght@600&display=swap"; document.head.appendChild(l); }
  function nameOf(c) { if (c.pid && U.view().by[c.pid]) return U.nameOf(c.pid); return c.ten || L("bạn", "you", "您"); }
  function fill(s, c) { return String(s).replace(/\{ten\}/g, nameOf(c)); }
  function title(c) { var o = OCC[c.occ] || OCC.sinh; return fill(L(o.t[0], o.t[1], o.t[2]), c); }
  function msg(c) { var o = OCC[c.occ] || OCC.sinh; return c.msg && c.msg.trim() ? c.msg : fill(L(o.m[0], o.m[1], o.m[2]), c); }
  function wishHtml(w, i) {
    return '<div class="t3-w" style="--r:' + ((i % 5) - 2) * 1.6 + 'deg"><button type="button" class="t3-x" data-act="t3-delw" data-i="' + i + '" aria-label="' + esc(L("Xóa", "Delete", "删除")) + '">✕</button>' +
      (w.img ? '<img alt="" src="' + w.img + '">' : '<p style="font-family:\'' + esc(w.font) + '\',cursive;color:' + esc(w.ink) + '">' + esc(w.t) + "</p>") + '<small>— ' + esc(w.n) + "</small></div>";
  }
  function cardHtml(c) {
    var o = OCC[c.occ] || OCC.sinh;
    return '<div class="t3-stage" style="--c1:' + o.c1 + ';--c2:' + o.c2 + '"><div class="t3-scene' + (ST.open ? " open" : "") + '" id="t3-scene"><div class="t3-card">' +
      '<div class="t3-page t3-right"><div class="t3-pop"><div class="t3-pop-in"><span class="t3-ic">' + o.ic + '</span><b>' + esc(nameOf(c)) + '</b></div></div><div class="t3-msg"><h3>' + esc(title(c)) + "</h3><p>" + esc(msg(c)) + '</p></div></div>' +
      '<div class="t3-cover"><div class="t3-front"><div class="t3-ring"></div><span class="t3-ic big">' + o.ic + '</span><h2>' + esc(title(c)) + '</h2><small>' + esc((GP.store.S.data.settings || {}).ten_dong_ho || "Họ Tống") + '</small></div>' +
      '<div class="t3-back"><div class="t3-notes">' + (c.wishes.length ? c.wishes.map(wishHtml).join("") : '<p class="t3-empty">' + esc(L("Chưa có lời chúc nào. Bấm “Ký lời chúc” để viết hoặc vẽ.", "No wishes yet. Tap “Sign the card” to write or draw.", "还没有祝福，点击“签名祝福”来书写或绘制。")) + "</p>") + "</div></div></div></div></div></div>";
  }
  function panelHtml() {
    var fb = FONTS.map(function (f) { return '<button type="button" class="' + (ST.font === f[0] ? "on" : "") + '" data-act="t3-font" data-f="' + esc(f[0]) + '" style="font-family:\'' + esc(f[1]) + "',cursive\">" + esc(L("Chúc mừng", "Hello", "你好")) + "</button>"; }).join("");
    var ib = INKS.map(function (k) { return '<button type="button" class="' + (ST.ink === k ? "on" : "") + '" data-act="t3-ink" data-k="' + k + '" style="--c:' + k + '" aria-label="' + k + '"></button>'; }).join("");
    return '<div class="t3-sign"><div class="t3-seg"><button type="button" class="' + (ST.mode === "type" ? "on" : "") + '" data-act="t3-mode" data-m="type">⌨ ' + esc(L("Gõ", "Type", "输入")) + '</button><button type="button" class="' + (ST.mode === "draw" ? "on" : "") + '" data-act="t3-mode" data-m="draw">✎ ' + esc(L("Vẽ", "Draw", "绘制")) + "</button></div>" +
      '<input id="t3-n" class="t3-in" maxlength="40" placeholder="' + esc(L("Tên người ký", "Your name", "签名人")) + '">' +
      (ST.mode === "type" ? '<textarea id="t3-t" class="t3-in" rows="3" maxlength="240" placeholder="' + esc(L("Viết lời chúc của bạn…", "Write your wish…", "写下你的祝福…")) + '"></textarea><div class="t3-fonts">' + fb + "</div>" : '<canvas id="t3-cv" width="600" height="300" class="t3-cv"></canvas><div class="t3-row"><button type="button" class="btn" data-act="t3-clear">' + esc(L("Xóa nét vẽ", "Clear", "清除")) + "</button></div>") +
      '<div class="t3-inks">' + ib + '</div><div class="t3-row"><button type="button" class="btn primary" data-act="t3-add">' + esc(L("Dán lên thiệp", "Add to card", "贴到贺卡上")) + '</button><button type="button" class="btn" data-act="t3-sign">' + esc(L("Đóng", "Close", "关闭")) + "</button></div></div>";
  }
  function page() {
    var o = cur(), c = o.c, V = U.view();
    var occ = Object.keys(OCC).map(function (k) { return '<button type="button" class="' + (c.occ === k ? "on" : "") + '" data-act="t3-occ" data-k="' + k + '">' + OCC[k].ic + " " + esc(L(OCC[k].n[0], OCC[k].n[1], OCC[k].n[2])) + "</button>"; }).join("");
    var ppl = '<option value="">' + esc(L("— nhập tên khác —", "— other name —", "— 其他姓名 —")) + "</option>" + V.list.filter(function (p) { return p.con_song !== false; }).map(function (p) { return '<option value="' + esc(p.id) + '"' + (c.pid === p.id ? " selected" : "") + ">" + esc(U.fullName(p)) + "</option>"; }).join("");
    return '<div class="t3-wrap"><h2 class="t3-h">' + esc(L("1. Chọn dịp", "1. Choose the occasion", "1. 选择场合")) + '</h2><div class="t3-chips">' + occ + "</div>" +
      '<h2 class="t3-h">' + esc(L("2. Người nhận và lời chúc chính", "2. Recipient and main greeting", "2. 收件人与主要祝福")) + '</h2><div class="t3-form"><select id="t3-p" class="t3-in" data-on="t3-pid">' + ppl + '</select><input id="t3-ten" class="t3-in" maxlength="60" placeholder="' + esc(L("Tên người nhận (nếu không chọn ở trên)", "Recipient name", "收件人姓名")) + '" value="' + esc(c.ten || "") + '"><textarea id="t3-msg" class="t3-in" rows="2" maxlength="300" placeholder="' + esc(L("Để trống để dùng lời chúc mẫu", "Leave empty for the default greeting", "留空使用默认祝福")) + '">' + esc(c.msg || "") + "</textarea></div>" +
      '<h2 class="t3-h">' + esc(L("3. Mở thiệp và nhờ mọi người ký", "3. Open the card and collect signatures", "3. 打开贺卡并收集签名")) + '</h2><div id="t3-card">' + cardHtml(c) + '</div><div class="t3-row"><button type="button" class="btn primary" data-act="t3-open" id="t3-bo">' + esc(ST.open ? L("Đóng thiệp", "Close card", "合上贺卡") : L("Mở thiệp", "Open the card", "打开贺卡")) + '</button><button type="button" class="btn" data-act="t3-sign">✍ ' + esc(L("Ký lời chúc", "Sign the card", "签名祝福")) + '</button><button type="button" class="btn" data-act="t3-png">⬇ ' + esc(L("Tải ảnh thiệp", "Download image", "下载图片")) + '</button></div><div id="t3-panel"></div>' +
      '<p class="muted">' + esc(L("Thiệp và lời chúc được lưu trên máy này. Đưa máy cho từng người trong nhà ký, rồi tải ảnh để gửi cả họ.", "The card and wishes are stored on this device. Pass the device around for signatures, then download the image to share.", "贺卡与祝福保存在本设备。请家人轮流签名，然后下载图片分享。")) + "</p></div>";
  }
  function redrawCard() { var h = document.getElementById("t3-card"); if (h) h.innerHTML = cardHtml(cur().c); }
  function upd(fn) { var o = cur(); fn(o.c); save(o); }
  U.acts["t3-occ"] = function (el) { upd(function (c) { c.occ = el.getAttribute("data-k"); }); U.rerender(); };
  U.acts["t3-open"] = function () { ST.open = !ST.open; var s = document.getElementById("t3-scene"); if (s) s.classList.toggle("open", ST.open); var b = document.getElementById("t3-bo"); if (b) b.textContent = ST.open ? L("Đóng thiệp", "Close card", "合上贺卡") : L("Mở thiệp", "Open the card", "打开贺卡"); };
  U.acts["t3-sign"] = function () { var p = document.getElementById("t3-panel"); if (!p) return; if (p.innerHTML) { p.innerHTML = ""; return; } ST.open = true; var s = document.getElementById("t3-scene"); if (s) s.classList.add("open"); p.innerHTML = panelHtml(); bindDraw(); p.scrollIntoView({ behavior: "smooth", block: "nearest" }); };
  function repanel() { var p = document.getElementById("t3-panel"); if (!p || !p.innerHTML) return; var n = (document.getElementById("t3-n") || {}).value, tx = (document.getElementById("t3-t") || {}).value; p.innerHTML = panelHtml(); if (n) document.getElementById("t3-n").value = n; if (tx && document.getElementById("t3-t")) document.getElementById("t3-t").value = tx; bindDraw(); }
  U.acts["t3-mode"] = function (el) { ST.mode = el.getAttribute("data-m"); repanel(); };
  U.acts["t3-font"] = function (el) { ST.font = el.getAttribute("data-f"); repanel(); };
  U.acts["t3-ink"] = function (el) { ST.ink = el.getAttribute("data-k"); repanel(); };
  U.acts["t3-clear"] = function () { var cv = document.getElementById("t3-cv"); if (cv) cv.getContext("2d").clearRect(0, 0, cv.width, cv.height); ST.dirty = false; };
  function bindDraw() {
    var cv = document.getElementById("t3-cv"); if (!cv) return; var x = cv.getContext("2d"), down = false, lx = 0, ly = 0; ST.dirty = false; x.lineCap = "round"; x.lineJoin = "round";
    function pt(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; }
    cv.onpointerdown = function (e) { down = true; var p = pt(e); lx = p[0]; ly = p[1]; cv.setPointerCapture(e.pointerId); x.fillStyle = ST.ink; x.beginPath(); x.arc(lx, ly, 3, 0, 7); x.fill(); ST.dirty = true; e.preventDefault(); };
    cv.onpointermove = function (e) { if (!down) return; var p = pt(e); x.strokeStyle = ST.ink; x.lineWidth = 6; x.beginPath(); x.moveTo(lx, ly); x.lineTo(p[0], p[1]); x.stroke(); lx = p[0]; ly = p[1]; e.preventDefault(); };
    cv.onpointerup = cv.onpointercancel = function () { down = false; };
  }
  U.acts["t3-add"] = function () {
    var n = ((document.getElementById("t3-n") || {}).value || "").trim() || L("Người thân", "Family", "亲人"), w;
    if (ST.mode === "type") { var tx = ((document.getElementById("t3-t") || {}).value || "").trim(); if (!tx) { U.toast && U.toast(L("Hãy viết lời chúc", "Please write a wish", "请写下祝福"), true); return; } w = { n: n, t: tx, font: ST.font, ink: ST.ink }; }
    else { var cv = document.getElementById("t3-cv"); if (!cv || !ST.dirty) { U.toast && U.toast(L("Hãy vẽ gì đó", "Please draw something", "请画点什么"), true); return; } w = { n: n, img: cv.toDataURL("image/png"), ink: ST.ink }; }
    upd(function (c) { c.wishes.push(w); }); redrawCard(); document.getElementById("t3-scene").classList.add("open"); ST.open = true;
    var t1 = document.getElementById("t3-t"); if (t1) t1.value = ""; U.acts["t3-clear"]();
  };
  U.acts["t3-delw"] = function (el) { var i = +el.getAttribute("data-i"); upd(function (c) { c.wishes.splice(i, 1); }); redrawCard(); document.getElementById("t3-scene").classList.toggle("open", ST.open); };
  U.ons = U.ons || {};
  U.ons["t3-pid"] = function (el) { upd(function (c) { c.pid = el.value; }); redrawCard(); document.getElementById("t3-scene").classList.toggle("open", ST.open); };
  function wrapText(x, s, w) { var out = [], line = ""; String(s).split(/\s+/).forEach(function (wd) { var tt = line ? line + " " + wd : wd; if (x.measureText(tt).width > w && line) { out.push(line); line = wd; } else line = tt; }); if (line) out.push(line); return out; }
  U.acts["t3-png"] = function () {
    var c = cur().c, o = OCC[c.occ] || OCC.sinh, W = 1600, H = 1100, cv = document.createElement("canvas"); cv.width = W; cv.height = H; var x = cv.getContext("2d");
    var go = function () {
      var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#14101f"); g.addColorStop(1, "#0d0b14"); x.fillStyle = g; x.fillRect(0, 0, W, H);
      var px = 80, py = 70, pw = 700, ph = 960;
      [[px, "#fbf3df"], [px + pw + 40, "#fbf3df"]].forEach(function (a) { x.fillStyle = "#000"; x.globalAlpha = .35; x.fillRect(a[0] + 10, py + 14, pw, ph); x.globalAlpha = 1; x.fillStyle = a[1]; x.fillRect(a[0], py, pw, ph); });
      x.textAlign = "center"; var serif = '"Times New Roman", Times, serif';
      x.fillStyle = o.c2; x.font = "bold 54px " + serif; var ty = py + 120; wrapText(x, title(c), pw - 100).forEach(function (l) { x.fillText(l, px + pw + 40 + pw / 2, ty + 0); ty += 66; });
      x.font = "150px serif"; x.fillText(o.ic, px + pw + 40 + pw / 2, py + 470);
      x.fillStyle = "#1d1a16"; x.font = "34px " + serif; ty = py + 600; wrapText(x, msg(c), pw - 140).slice(0, 8).forEach(function (l) { x.fillText(l, px + pw + 40 + pw / 2, ty); ty += 48; });
      var wy = py + 70, loaded = 0, ws = c.wishes.slice(0, 8);
      x.textAlign = "left";
      ws.forEach(function (w, i) {
        var row = Math.floor(i / 2), col = i % 2, bx = px + 28 + col * 330, by = wy + row * 220;
        if (w.img) { var im = new Image(); im.onload = function () { x.drawImage(im, bx, by, 310, 155); x.fillStyle = "#555"; x.font = "italic 22px " + serif; x.fillText("— " + w.n, bx + 10, by + 180); if (++loaded === imgs) done(); }; im.src = w.img; }
        else { x.fillStyle = w.ink; x.font = "34px '" + w.font + "', cursive"; var ly = by + 40; wrapText(x, w.t, 300).slice(0, 3).forEach(function (l) { x.fillText(l, bx, ly); ly += 42; }); x.fillStyle = "#555"; x.font = "italic 22px " + serif; x.fillText("— " + w.n, bx + 10, by + 180); }
      });
      var imgs = ws.filter(function (w) { return w.img; }).length; if (!imgs) done();
      function done() { var a = document.createElement("a"); a.download = "thiep-" + (c.occ || "sinh") + ".png"; a.href = cv.toDataURL("image/png"); document.body.appendChild(a); a.click(); a.remove(); }
    };
    try { var fl = FONTS.map(function (f) { return document.fonts.load("34px '" + f[0] + "'"); }); Promise.all(fl).then(go, go); } catch (e) { go(); }
  };
  P["thiep-3d"] = function () {
    return { title: t("nav.thiep3d"), after: function () {
      fonts();
      var tn = document.getElementById("t3-ten"), mg = document.getElementById("t3-msg");
      if (tn) tn.oninput = function () { upd(function (c) { c.ten = tn.value; }); redrawCard(); document.getElementById("t3-scene").classList.toggle("open", ST.open); };
      if (mg) mg.oninput = function () { upd(function (c) { c.msg = mg.value; }); redrawCard(); document.getElementById("t3-scene").classList.toggle("open", ST.open); };
    }, html: '<header class="pg-hero g-lich"><span class="pg-ico" aria-hidden="true">💌</span><div class="pg-tx"><h1>' + esc(t("nav.thiep3d")) + '</h1><p class="pg-sub">' + esc(L("Thiệp mở ra như thiệp pop-up. Mỗi người trong họ viết hoặc vẽ lời chúc lên thiệp.", "A card that opens like a pop-up. Everyone writes or draws a wish on it.", "像立体贺卡一样打开，每个人都可以写下或画出祝福。")) + "</p></div></header>" + page() };
  };
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  GP.mods.nav("lich", "thiep-3d", "nav.thiep3d");
})(typeof window !== "undefined" ? window : globalThis);
/*END:thiep3d*/
