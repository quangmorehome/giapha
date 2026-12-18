/*MOD:tim*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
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
      if (qn.length) { var o = overlap(qn, ct); sc += o * 50; if (o > 0) why.push(L("tên khớp ", "name match ", "姓名匹配 ") + Math.round(o * 100) + "%"); if (ct.length && qn[qn.length - 1] === toks(p.ten)[0]) { sc += 20; why.push(L("trùng tên gọi", "same given name", "名字相同")); } }
      var f = p.cha_id && V.by[p.cha_id], gf = f && f.cha_id && V.by[f.cha_id];
      if (q.cha) { var qc = toks(q.cha), of = f ? overlap(qc, toks(full(f))) : 0, og = gf ? overlap(qc, toks(full(gf))) : 0; if (of > 0) { sc += of * 30; why.push(L("tên cha giống ", "similar father's name ", "父名相近 ") + Math.round(of * 100) + "%"); } else if (og > 0) { sc += og * 18; why.push(L("tên ông giống (cha của người này)", "similar grandfather's name (this person's father)", "祖父名相近（此人之父）")); } }
      var que = p.que || p.noi_sinh || (p.sinh && p.sinh.noi) || ""; if (q.que && que) { var oq = overlap(toks(q.que), toks(que)); if (oq > 0) { sc += oq * 15; why.push(L("cùng quê", "same hometown", "同乡")); } }
      var y = +q.nam, py = p.sinh && p.sinh.nam; if (y && py) { var d = Math.abs(y - py); if (d <= 2) { sc += 15; why.push(L("năm sinh sát (", "birth year very close (", "出生年份很接近（") + py + ")"); } else if (d <= 6) { sc += 7; why.push(L("năm sinh gần (", "birth year close (", "出生年份相近（") + py + ")"); } }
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
      html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">🔍</span><div class="pg-tx"><h1>' + esc(t("nav.tim_ae")) + '</h1><p class="pg-sub">' + esc(L("Nhớ được gì nhập nấy: tên, tên cha, quê, năm sinh. Hệ thống gợi ý người trong gia phả có thể là họ hàng và chỗ có thể nối vào.", "Enter whatever you remember: name, father\'s name, hometown, birth year. The system suggests relatives in the tree and where they may connect.", "记得什么就填什么：姓名、父名、籍贯、出生年份。系统会提示家谱中可能的亲属及可接入的位置。")) + '</p></div><i class="pg-orn" aria-hidden="true"></i></header>' +
        '<form class="card th-form" id="th-form" autocomplete="off"><label>' + L('Họ tên người cần tìm', 'Full name of the person', '要找的人的姓名') + '<input name="ten" placeholder="' + L('VD: Tống Văn Ba', 'e.g. Tong Van Ba', '例：宋文三') + '" required></label><label>' + L('Tên cha (hoặc ông)', 'Father\'s (or grandfather\'s) name', '父亲（或祖父）姓名') + '<input name="cha" placeholder="' + L('VD: Tống Văn Bốn', 'e.g. Tong Van Bon', '例：宋文四') + '"></label><label>' + L('Quê quán', 'Hometown', '籍贯') + '<input name="que" placeholder="' + L('VD: Thanh Hóa', 'e.g. Thanh Hoa', '例：清化') + '"></label><label>' + L('Năm sinh (xấp xỉ)', 'Birth year (approx.)', '出生年份（大约）') + '<input name="nam" inputmode="numeric" maxlength="4" placeholder="' + L('VD: 1950', 'e.g. 1950', '例：1950') + '"></label><button class="btn primary" type="submit">🔎 ' + L('Tìm họ hàng', 'Find kin', '寻亲') + '</button></form>' +
        '<div id="th-out" aria-live="polite"></div>' };
  };
  if (U.hubWrap) U.hubWrap("tim-ho-hang");
  function mount() {
    var f = document.getElementById("th-form"), out = document.getElementById("th-out"); if (!f) return;
    f.onsubmit = function (e) {
      e.preventDefault(); var q = {}; ["ten", "cha", "que", "nam"].forEach(function (k) { q[k] = f.elements[k].value.trim(); });
      var r = find(q), ps = parents(q), h = "";
      if (!r.length) h = '<div class="card"><h2>' + L('Chưa thấy ai khớp', 'No match found', '未找到匹配') + '</h2><p>' + L('Thử bớt thông tin (chỉ tên gọi hoặc chỉ tên cha). Nếu chắc là họ hàng nhưng chưa có trong gia phả, hãy ', 'Try fewer details (just the given name or just the father\'s name). If you are sure they are kin but not in the tree yet, ', '请减少条件（只填名字或只填父名）。若确定是亲属但家谱中还没有，请') + (U.canWrite && U.canWrite() ? '<a href="#them">' + L('thêm người mới', 'add a new person', '添加新成员') + '</a>' : '<a href="#de-xuat">' + L('gửi đề xuất bổ sung', 'send a suggestion', '提交补充建议') + '</a>') + L(' kèm tên cha, năm sinh và quê để chi khác đối chiếu.', ' with the father\'s name, birth year and hometown so other branches can check.', '，并附上父名、出生年份和籍贯，供其他支系核对。') + '</p></div>';
      else h = '<div class="card"><h2>' + L('Kết quả gợi ý', 'Suggested matches', '建议结果') + ' (' + r.length + ')</h2><ol class="th-list">' + r.map(function (x) {
        var lvl = x.sc >= 70 ? L("Rất có thể", "Very likely", "很可能") : x.sc >= 45 ? L("Có thể", "Possible", "可能") : L("Tham khảo", "For reference", "仅供参考");
        return '<li><div class="th-top"><b>' + U.link(x.p.id) + '</b><span class="th-sc s' + (x.sc >= 70 ? 3 : x.sc >= 45 ? 2 : 1) + '">' + lvl + " · " + x.sc + '%</span></div><div class="th-bar"><i style="width:' + x.sc + '%"></i></div><p class="muted">' + esc(x.why.join(" · ")) + (x.p.sinh && x.p.sinh.nam ? L(" · sinh ", " · born ", " · 生于") + esc(x.p.sinh.nam) : "") + (U.gen(x.p) ? L(" · đời ", " · gen. ", " · 第") + U.gen(x.p) : "") + (x.f ? L(" · con của ", " · child of ", " · 之子/女：") + esc(U.nameOf(x.f.id)) : "") + "</p></li>";
      }).join("") + "</ol></div>";
      if (ps.length) h += '<div class="card"><h2>' + L('Chỗ có thể nối vào', 'Where it may connect', '可接入的位置') + '</h2><p class="muted">' + L('Người cần tìm có thể là con của:', 'The person you are looking for may be a child of:', '要找的人可能是以下人员的子女：') + '</p><ul class="plain">' + ps.map(function (x) { return "<li>" + U.link(x.p.id) + (x.p.sinh && x.p.sinh.nam ? L(" (sinh ", " (born ", "（生于") + esc(x.p.sinh.nam) + L(")", ")", "）") : "") + (U.gen(x.p) ? L(" · đời ", " · gen. ", " · 第") + U.gen(x.p) : "") + "</li>"; }).join("") + "</ul></div>";
      h += '<p class="muted">' + L('Gợi ý chỉ mang tính tham khảo, cần đối chiếu với người lớn tuổi và văn kiện trước khi nối cây.', 'Suggestions are for reference only; check with elders and documents before linking the tree.', '建议仅供参考，接入家谱前须与长辈和文献核对。') + '</p>'; out.innerHTML = h;
    };
  }
  function toHub(id, key) { var H = U.HUBS && U.HUBS["coi-nguon"]; if (!H) return; if (!H.members.some(function (m) { return m[0] === id; })) H.members.push([id, key]); U.HUB_OF[id] = "coi-nguon"; U.navMap[id] = "coi-nguon"; U.hubWrap(id); }
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  toHub("tim-ho-hang", "nav.tim_ae");
})(typeof window !== "undefined" ? window : globalThis);
/*END:tim*/
