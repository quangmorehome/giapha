/*MOD:bio*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, S = GP.store, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  var skip = {}, cur = null;
  function canE(p) { try { return GP.privacy.canEdit(p, S.S.viewer); } catch (e) { return false; } }
  function isEd() { var r = S.S.viewer && S.S.viewer.role; return r === "admin" || r === "editor"; }
  function all() { return (S.S.data.persons || []).filter(function (p) { return p && !p.da_an && canE(p); }); }
  function missing() { return all().filter(function (p) { return !String(p.tieu_su || "").trim(); }).sort(function (a, b) { return (a.the_thu || 99) - (b.the_thu || 99) || String(U.fullName(a)).localeCompare(U.fullName(b)); }); }
  function pick() { var m = missing().filter(function (p) { return !skip[p.id]; }); return m[0] || null; }
  function fld(id, lab, val, ph, area) { return '<label class="nn-f"><span>' + esc(lab) + "</span>" + (area ? '<textarea id="' + id + '" rows="5" placeholder="' + esc(ph || "") + '">' + esc(val || "") + "</textarea>" : '<input id="' + id + '" type="text" value="' + esc(val || "") + '" placeholder="' + esc(ph || "") + '">') + "</label>"; }
  P["nhap-nhanh"] = function () {
    if (!isEd()) return { title: L("Nhập tiểu sử", "Add biographies", "录入小传"), html: '<p class="muted">' + esc(L("Chỉ Biên tập viên và Admin dùng được.", "Editors and admins only.", "仅编辑和管理员可用。")) + "</p>" };
    var A = all(), M = missing(), done = A.length - M.length, p = pick(); cur = p;
    var bar = '<div class="nn-prog"><div style="width:' + (A.length ? Math.round(done * 100 / A.length) : 0) + '%"></div></div><p class="muted">' + esc(L("Đã có tiểu sử", "Biographies done", "已有小传")) + ": " + done + "/" + A.length + "</p>";
    if (!p) return { title: L("Nhập tiểu sử", "Add biographies", "录入小传"), html: bar + '<p>' + esc(L("Đã hết người cần nhập (hoặc bạn đã bỏ qua hết).", "Nobody left to fill in.", "没有待录入的人。")) + '</p><button class="btn" data-act="nn-reset">' + esc(L("Xem lại người đã bỏ qua", "Show skipped", "显示已跳过")) + "</button>" };
    var par = [p.cha_id, p.me_id].filter(Boolean).map(function (i) { return U.nameOf ? U.nameOf(i) : ""; }).filter(Boolean).join(" & ");
    var h = bar + '<section class="card nn-card"><h2>' + esc(U.fullName(p)) + '</h2><p class="muted">' + (p.the_thu ? esc(L("Đời ", "Gen ", "第")) + p.the_thu : "") + (par ? " · " + esc(L("con của ", "child of ", "父母：")) + esc(par) : "") + (p.con_song === false ? " · " + esc(L("đã mất", "deceased", "已故")) : "") + "</p>" +
      fld("nn-nghe", L("Nghề nghiệp / chức vụ", "Occupation / title", "职业/职务"), p.nghe, L("VD: Giáo viên, Thượng tướng…", "e.g. Teacher", "")) +
      fld("nn-ns", L("Nơi sinh / quê quán", "Birthplace", "出生地"), p.noi_sinh, "") +
      (p.con_song === false ? fld("nn-at", L("Nơi an táng", "Burial place", "安葬地"), p.noi_an_tang, "") : "") +
      fld("nn-tt", L("Thành tích, khen thưởng (nếu có)", "Achievements", "成就"), p.thanh_tich, "", true) +
      fld("nn-ts", L("Tiểu sử (vài câu ngắn)", "Short biography", "小传"), p.tieu_su, L("Chỉ ghi điều chắc chắn. Không rõ thì để trống.", "Only what you are sure of.", ""), true) +
      '<div class="row"><button class="btn primary" data-act="nn-save">' + esc(L("Lưu & người tiếp theo", "Save & next", "保存并继续")) + '</button> <button class="btn" data-act="nn-skip">' + esc(L("Bỏ qua", "Skip", "跳过")) + '</button> <a class="btn small" href="#nguoi-' + esc(p.id) + '">' + esc(L("Mở hồ sơ", "Profile", "档案")) + "</a></div></section>";
    return { title: L("Nhập tiểu sử nhanh", "Quick biographies", "快速录入小传"), html: h };
  };
  function v(id) { var e = document.getElementById(id); return e ? e.value.trim() : null; }
  U.acts["nn-save"] = function () {
    if (!cur) return; var ch = {}, m = { nghe: "nn-nghe", noi_sinh: "nn-ns", noi_an_tang: "nn-at", thanh_tich: "nn-tt", tieu_su: "nn-ts" };
    Object.keys(m).forEach(function (k) { var x = v(m[k]); if (x !== null && x !== String(cur[k] || "")) ch[k] = x; });
    if (!ch.tieu_su && !String(cur.tieu_su || "").trim()) { if (!Object.keys(ch).length) { U.toast(L("Chưa nhập gì. Bấm Bỏ qua nếu muốn qua người khác.", "Nothing entered.", "未填写"), true); return; } skip[cur.id] = 1; }
    var id = cur.id, r = U.attempt(function () { return S.updatePerson(id, ch); });
    if (r.ok) { U.toast(L("Đã lưu", "Saved", "已保存")); U.rerender(); window.scrollTo(0, 0); }
  };
  U.acts["nn-skip"] = function () { if (cur) skip[cur.id] = 1; U.rerender(); window.scrollTo(0, 0); };
  U.acts["nn-reset"] = function () { skip = {}; U.rerender(); };
  var old = P["danh-sach"];
  if (old) P["danh-sach"] = function () { var o = old.apply(this, arguments); if (o && typeof o.html === "string" && isEd()) o.html = '<div class="row noprint"><a class="btn small" href="#nhap-nhanh">✍️ ' + esc(L("Nhập tiểu sử nhanh", "Quick biographies", "快速录入小传")) + "</a></div>" + o.html; return o; };
})(typeof window !== "undefined" ? window : globalThis);
/*END:bio*/
