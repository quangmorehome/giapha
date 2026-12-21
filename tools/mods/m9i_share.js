/*MOD:share*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, S = GP.store, C = GP.cloud, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  function admin() { return S.S.viewer && S.S.viewer.role === "admin"; }
  var st = { q: "", root: "", rows: null, link: "", msg: "" };
  function persons() { return (S.S.data.persons || []).filter(function (p) { return !p.da_an; }); }
  function matches() {
    var q = (st.q || "").trim().toLowerCase(); if (!q) return [];
    var nrm = function (x) { try { return GP.checks.norm(x); } catch (e) { return String(x).toLowerCase(); } }, nq = nrm(q);
    return persons().filter(function (p) { return nrm(U.fullName(p)).indexOf(nq) >= 0; }).slice(0, 30);
  }
  function load() { if (!C || !C.shareList) return; C.shareList().then(function (r) { st.rows = r; U.rerender(); }, function (e) { st.rows = []; st.msg = e.message || "lỗi"; U.rerender(); }); }
  P["chia-se"] = function () {
    var T = L("Link chia sẻ cho người ngoài", "Share links for outsiders", "对外分享链接");
    if (!admin()) return { title: T, html: '<p class="muted">' + esc(L("Chỉ Quản trị dùng được.", "Admins only.", "仅管理员可用。")) + "</p>" };
    if (st.rows === null) { st.rows = []; load(); }
    var m = matches(), root = st.root && S.byId(st.root), sel = "";
    if (m.length) sel = '<select id="cs-sel" size="6" class="inp" data-on="cs-pick">' + m.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === st.root ? " selected" : "") + ">" + esc(U.fullName(p)) + (p.the_thu ? " — " + L("đời ", "gen ", "第") + p.the_thu : "") + (p.con_song === false ? "" : " (" + L("còn sống", "alive", "在世") + ")") + "</option>"; }).join("") + "</select>";
    var info = "";
    if (root) { var d = GP.publish.forShare(S.S.data, root.id); if (d) { var alive = d.persons.filter(function (p) { return p.con_song !== false; }).length; info = '<p class="cs-info">' + esc(L("Người gốc: ", "Root: ", "根：")) + "<b>" + esc(U.fullName(root)) + "</b> — " + esc(L("link sẽ cho xem ", "link will show ", "链接将显示 ")) + "<b>" + d.persons.length + "</b> " + esc(L("người", "people", "人")) + " (" + alive + " " + esc(L("người còn sống chỉ hiện tên", "living: name only", "在世者仅显示姓名")) + ").</p>"; } }
    var form = '<section class="card cs-card"><h2>' + esc(L("Tạo link mới", "New link", "新建链接")) + "</h2>" +
      '<label class="nn-f"><span>' + esc(L("1. Tìm người gốc của nhánh (ông/bà ngoại, hoặc người đứng đầu chi)", "1. Find the branch root", "1. 查找分支根")) + '</span><input id="cs-q" class="inp" type="search" value="' + esc(st.q) + '" placeholder="' + esc(L("gõ tên…", "type a name…", "输入姓名")) + '" data-act="">' + "</label>" +
      '<button type="button" class="btn small" data-act="cs-search">' + esc(L("Tìm", "Search", "查找")) + "</button>" + sel + info +
      '<label class="nn-f"><span>' + esc(L("2. Tên gọi link (để bạn nhớ)", "2. Label", "2. 标签")) + '</span><input id="cs-nhan" class="inp" type="text" placeholder="' + esc(L("VD: Nhà ngoại – chi ông Ba", "e.g. Maternal side", "")) + '"></label>' +
      '<label class="nn-f"><span>' + esc(L("3. Hết hạn sau", "3. Expires after", "3. 有效期")) + '</span><select id="cs-han" class="inp"><option value="30">30 ' + esc(L("ngày", "days", "天")) + '</option><option value="90" selected>90 ' + esc(L("ngày", "days", "天")) + '</option><option value="365">1 ' + esc(L("năm", "year", "年")) + '</option><option value="0">' + esc(L("Không hết hạn", "Never", "永久")) + "</option></select></label>" +
      '<button type="button" class="btn primary" data-act="cs-make"' + (root ? "" : " disabled") + ">" + esc(L("Tạo link", "Create link", "创建链接")) + "</button>" +
      (st.link ? '<div class="cs-out"><p><b>' + esc(L("Link đã tạo — chỉ hiện một lần, hãy sao chép ngay:", "Link created — shown once, copy it now:", "链接已创建——仅显示一次，请立即复制：")) + '</b></p><input class="inp" id="cs-link" readonly value="' + esc(st.link) + '"><p><button type="button" class="btn" data-act="cs-copy">📋 ' + esc(L("Sao chép", "Copy", "复制")) + '</button> <button type="button" class="btn" data-act="cs-share">📤 ' + esc(L("Gửi qua ứng dụng", "Share", "分享")) + "</button></p></div>" : "") + "</section>";
    var rows = (st.rows || []).map(function (r) { var ex = r.het_han ? new Date(r.het_han).toLocaleDateString() : L("không hạn", "no expiry", "永久"), dead = r.thu_hoi || (r.het_han && new Date(r.het_han) < new Date()); return '<li class="cs-row' + (dead ? " off" : "") + '"><b>' + esc(r.nhan || r.nguoi_goc) + "</b><br><small>" + esc(L("Gốc: ", "Root: ", "根：")) + esc(r.nguoi_goc) + " · " + esc(L("hạn ", "exp ", "到期 ")) + esc(ex) + " · " + (r.luot_xem || 0) + " " + esc(L("lượt xem", "views", "次查看")) + (dead ? " · <b>" + esc(r.thu_hoi ? L("đã thu hồi", "revoked", "已撤销") : L("hết hạn", "expired", "已过期")) + "</b>" : "") + "</small>" + (dead ? "" : ' <button type="button" class="btn small" data-act="cs-revoke" data-id="' + esc(r.id) + '">' + esc(L("Thu hồi", "Revoke", "撤销")) + "</button>") + "</li>"; }).join("");
    return { title: T, html: '<p class="muted">' + esc(L("Người nhận link xem được cây của nhánh đã chọn và các trang chung, không cần tài khoản, không thấy chi khác. Dữ liệu là bản chụp lúc tạo link; muốn cập nhật thì tạo link mới và thu hồi link cũ.", "Recipients see the chosen branch and common pages without an account. Data is a snapshot taken at creation.", "接收者无需账号即可查看所选分支。数据为创建时的快照。")) + "</p>" + form + '<h3>' + esc(L("Các link đã tạo", "Existing links", "已创建的链接")) + '</h3><ul class="cs-list">' + (rows || '<li class="muted">' + esc(L("Chưa có link nào.", "None yet.", "暂无。")) + "</li>") + "</ul>" + (st.msg ? '<p class="muted">' + esc(st.msg) + "</p>" : "") };
  };
  U.acts["cs-search"] = function () { var q = document.getElementById("cs-q"); st.q = q ? q.value : ""; st.root = ""; U.rerender(); };
  document.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target && e.target.id === "cs-q") { e.preventDefault(); U.acts["cs-search"](); } });
  document.addEventListener("change", function (e) { if (e.target && e.target.id === "cs-sel") { st.root = e.target.value; var q = document.getElementById("cs-q"); if (q) st.q = q.value; var n = document.getElementById("cs-nhan"); st.nhan = n ? n.value : ""; U.rerender(); } });
  U.acts["cs-make"] = function () {
    var root = st.root && S.byId(st.root); if (!root) return; var d = GP.publish.forShare(S.S.data, root.id); if (!d) return;
    var nhan = (document.getElementById("cs-nhan") || {}).value || "", han = +(document.getElementById("cs-han") || {}).value || 0;
    st.msg = L("Đang tạo…", "Creating…", "创建中…"); U.rerender();
    C.shareCreate({ nhan: nhan, nguoi_goc: U.fullName(root), data: d, het_han: han ? new Date(Date.now() + han * 864e5).toISOString() : null }).then(function (tok) {
      st.link = location.href.split("#")[0] + "#xem-" + tok; st.msg = ""; st.rows = null; U.rerender();
    }, function (e) { st.msg = L("Không tạo được: ", "Failed: ", "失败：") + (e.message || ""); U.rerender(); });
  };
  U.acts["cs-copy"] = function () { var i = document.getElementById("cs-link"); if (!i) return; i.select(); try { navigator.clipboard.writeText(i.value); } catch (e) { document.execCommand("copy"); } U.toast(L("Đã sao chép", "Copied", "已复制")); };
  U.acts["cs-share"] = function () { if (navigator.share) navigator.share({ title: L("Gia phả họ Tống", "Family tree", "家谱"), url: st.link }).catch(function () {}); else U.acts["cs-copy"](); };
  U.acts["cs-revoke"] = function (el) { if (!confirm(L("Thu hồi link này? Người đang giữ link sẽ không xem được nữa.", "Revoke this link?", "撤销此链接？"))) return; C.shareRevoke(el.getAttribute("data-id")).then(function () { st.rows = null; U.rerender(); }, function (e) { U.toast(e.message || "lỗi", true); }); };
  var od = P["du-lieu"];
  if (od) P["du-lieu"] = function () { var o = od.apply(this, arguments); if (o && typeof o.html === "string" && admin()) o.html = '<div class="row noprint"><a class="btn small" href="#chia-se">🔗 ' + esc(L("Link chia sẻ cho người ngoài", "Share links", "分享链接")) + "</a></div>" + o.html; return o; };
  // khách xem qua link: báo rõ và không có nút đăng xuất/đề xuất
  var oh = P["trang-chu"];
  if (oh) P["trang-chu"] = function () { var o = oh.apply(this, arguments); if (o && typeof o.html === "string" && C && C.st && C.st.share) o.html = '<section class="cs-banner">' + esc(L("Bạn đang xem bản chia sẻ riêng của một nhánh trong gia phả họ Tống. Chỉ hiện người thuộc nhánh này.", "You are viewing a private shared branch.", "您正在查看分享的家谱分支。")) + "</section>" + o.html; return o; };
})(typeof window !== "undefined" ? window : globalThis);
/*END:share*/
