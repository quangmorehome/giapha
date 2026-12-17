/*MOD:tim*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc;
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.tim_ae", ["Tìm họ hàng", "Find kin", "寻亲"]);
  function nz(s) { return String(s || "").toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim(); }
  function toks(s) { return nz(s).split(" ").filter(Boolean); }
  function full(p) { return [p.ho, p.ten_dem, p.ten, p.ten_thuong_goi, p.ten_huy, p.dao_hieu].filter(Boolean).join(" "); }
  function overlap(q, c) { if (!q.length) return 0; var n = 0; q.forEach(function (w) { if (c.indexOf(w) >= 0) n++; }); return n / q.length; }
  function find(q) {
    var V = U.view(), out = [];
    V.list.forEach(function (p) {
      var sc = 0, why = [], ct = toks(full(p)), qn = toks(q.ten);
      if (qn.length) { var o = overlap(qn, ct); sc += o * 50; if (o > 0) why.push("tên khớp " + Math.round(o * 100) + "%"); if (ct.length && qn[qn.length - 1] === toks(p.ten)[0]) { sc += 20; why.push("trùng tên gọi"); } }
      var f = p.cha_id && V.by[p.cha_id], gf = f && f.cha_id && V.by[f.cha_id];
      if (q.cha) { var qc = toks(q.cha), of = f ? overlap(qc, toks(full(f))) : 0, og = gf ? overlap(qc, toks(full(gf))) : 0; if (of > 0) { sc += of * 30; why.push("tên cha giống " + Math.round(of * 100) + "%"); } else if (og > 0) { sc += og * 18; why.push("tên ông giống (cha của người này)"); } }
      var que = p.que || p.noi_sinh || (p.sinh && p.sinh.noi) || ""; if (q.que && que) { var oq = overlap(toks(q.que), toks(que)); if (oq > 0) { sc += oq * 15; why.push("cùng quê"); } }
      var y = +q.nam, py = p.sinh && p.sinh.nam; if (y && py) { var d = Math.abs(y - py); if (d <= 2) { sc += 15; why.push("năm sinh sát (" + py + ")"); } else if (d <= 6) { sc += 7; why.push("năm sinh gần (" + py + ")"); } }
      if (sc >= 18) out.push({ p: p, sc: Math.min(99, Math.round(sc)), why: why, f: f });
    });
    return out.sort(function (a, b) { return b.sc - a.sc; }).slice(0, 8);
  }
  function parents(q) {
    var V = U.view(), y = +q.nam, qc = toks(q.cha); if (!qc.length) return [];
    return V.list.map(function (p) { var o = overlap(qc, toks(full(p))), py = p.sinh && p.sinh.nam, ok = !y || !py || (y - py >= 16 && y - py <= 55); return { p: p, o: o, ok: ok }; }).filter(function (x) { return x.o >= .5 && x.ok && x.p.gioi_tinh !== "nu"; }).sort(function (a, b) { return b.o - a.o; }).slice(0, 4);
  }
  P["tim-ho-hang"] = function () {
    return { title: t("nav.tim_ae"), after: mount,
      html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">🔍</span><div class="pg-tx"><h1>' + esc(t("nav.tim_ae")) + '</h1><p class="pg-sub">Nhớ được gì nhập nấy: tên, tên cha, quê, năm sinh. Hệ thống gợi ý người trong gia phả có thể là họ hàng và chỗ có thể nối vào.</p></div><i class="pg-orn" aria-hidden="true"></i></header>' +
        '<form class="card th-form" id="th-form" autocomplete="off"><label>Họ tên người cần tìm<input name="ten" placeholder="VD: Tống Văn Ba" required></label><label>Tên cha (hoặc ông)<input name="cha" placeholder="VD: Tống Văn Bốn"></label><label>Quê quán<input name="que" placeholder="VD: Thanh Hóa"></label><label>Năm sinh (xấp xỉ)<input name="nam" inputmode="numeric" maxlength="4" placeholder="VD: 1950"></label><button class="btn primary" type="submit">🔎 Tìm họ hàng</button></form>' +
        '<div id="th-out" aria-live="polite"></div>' };
  };
  if (U.hubWrap) U.hubWrap("tim-ho-hang");
  function mount() {
    var f = document.getElementById("th-form"), out = document.getElementById("th-out"); if (!f) return;
    f.onsubmit = function (e) {
      e.preventDefault(); var q = {}; ["ten", "cha", "que", "nam"].forEach(function (k) { q[k] = f.elements[k].value.trim(); });
      var r = find(q), ps = parents(q), h = "";
      if (!r.length) h = '<div class="card"><h2>Chưa thấy ai khớp</h2><p>Thử bớt thông tin (chỉ tên gọi hoặc chỉ tên cha). Nếu chắc là họ hàng nhưng chưa có trong gia phả, hãy ' + (U.canWrite && U.canWrite() ? '<a href="#them">thêm người mới</a>' : '<a href="#de-xuat">gửi đề xuất bổ sung</a>') + " kèm tên cha, năm sinh và quê để chi khác đối chiếu.</p></div>";
      else h = '<div class="card"><h2>Kết quả gợi ý (' + r.length + ')</h2><ol class="th-list">' + r.map(function (x) {
        var lvl = x.sc >= 70 ? "Rất có thể" : x.sc >= 45 ? "Có thể" : "Tham khảo";
        return '<li><div class="th-top"><b>' + U.link(x.p.id) + '</b><span class="th-sc s' + (x.sc >= 70 ? 3 : x.sc >= 45 ? 2 : 1) + '">' + lvl + " · " + x.sc + '%</span></div><div class="th-bar"><i style="width:' + x.sc + '%"></i></div><p class="muted">' + esc(x.why.join(" · ")) + (x.p.sinh && x.p.sinh.nam ? " · sinh " + esc(x.p.sinh.nam) : "") + (U.gen(x.p) ? " · đời " + U.gen(x.p) : "") + (x.f ? " · con của " + esc(U.nameOf(x.f.id)) : "") + "</p></li>";
      }).join("") + "</ol></div>";
      if (ps.length) h += '<div class="card"><h2>Chỗ có thể nối vào</h2><p class="muted">Người cần tìm có thể là con của:</p><ul class="plain">' + ps.map(function (x) { return "<li>" + U.link(x.p.id) + (x.p.sinh && x.p.sinh.nam ? " (sinh " + esc(x.p.sinh.nam) + ")" : "") + (U.gen(x.p) ? " · đời " + U.gen(x.p) : "") + "</li>"; }).join("") + "</ul></div>";
      h += '<p class="muted">Gợi ý chỉ mang tính tham khảo, cần đối chiếu với người lớn tuổi và văn kiện trước khi nối cây.</p>'; out.innerHTML = h;
    };
  }
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  GP.mods.nav("gia-pha", "tim-ho-hang", "nav.tim_ae");
})(typeof window !== "undefined" ? window : globalThis);
/*END:tim*/
