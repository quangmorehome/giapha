/*MOD:lang*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  function addStr(k, a) { ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})[k] = a[i]; }); }
  addStr("nav.lang_ho", ["Làng họ", "Clan village", "家族村落"]);
  var ST = { sel: -1, raf: 0, hov: -2 };
  function hash(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function nm(p) { return U.nameOf ? U.nameOf(p.id) : (p.ten || ""); }
  function collect() {
    var V = U.view(), roots = U.rootsOf ? U.rootsOf() : [];
    function desc(id, seen) { seen = seen || {}; if (seen[id]) return []; seen[id] = 1; var out = [V.by[id]].filter(Boolean); U.famKids(id).forEach(function (k) { if (V.by[k.id]) out = out.concat(desc(k.id, seen)); }); return out; }
    if (!roots.length) return { root: null, chis: [] };
    var best = roots.slice().sort(function (a, b) { return desc(b.id).length - desc(a.id).length; })[0], anchor = best, anchors = U.famKids(best.id).filter(function (k) { return V.by[k.id]; });
    while (anchors.length === 1) { anchor = anchors[0]; anchors = U.famKids(anchor.id).filter(function (k) { return V.by[k.id]; }); }
    var chis = anchors.map(function (a) {
      var mem = desc(a.id), alive = mem.filter(function (p) { return p.con_song !== false; }).length, gens = mem.map(function (p) { return U.gen(p) || 0; }).filter(Boolean);
      var label = a.chi && String(a.chi).trim() ? a.chi : L("Chi ", "Branch ", "支·") + (a.ten || nm(a));
      var stars = mem.filter(function (p) { try { return U.honor && U.honor(p); } catch (e) { return false; } }).sort(function (x, y) { return (U.gen(x) || 99) - (U.gen(y) || 99); });
      return { a: a, name: label, mem: mem, stars: stars, alive: alive, g0: gens.length ? Math.min.apply(0, gens) : 0, g1: gens.length ? Math.max.apply(0, gens) : 0 };
    });
    var all = desc(best.id), set = {}; all.forEach(function (x) { set[x.id] = 1; }); return { root: best, anchor: anchor, chis: chis, total: all.length, set: set };
  }
  function shortLab(c) { var w = String(nm(c.a) || "").trim().split(/\s+/), t2 = w.slice(-2).join(" "); return c.o && c.o.orig ? L("Ngoại ", "Birth: ", "娘家 ") + t2 : t2; }
  function trunc(x, n) { x = String(x || ""); return x.length > n ? x.slice(0, n - 1) + "…" : x; }
  // ---- Nhà theo gia đình: vợ chồng (có con) = một nhà; người chưa lập gia đình ở nhà cha mẹ ----
  function households() {
    var V = U.view(), pid = {}, kids = {}, hid = {}, H = {}, order = [];
    V.list.forEach(function (p) { if (p.level !== "hidden" && !p.da_an) pid[p.id] = p; });
    Object.keys(pid).forEach(function (id) { var p = pid[id]; [p.cha_id, p.me_id].forEach(function (a) { if (a && pid[a]) (kids[a] = kids[a] || []).push(id); }); });
    function sps(id) { return (U.spousesOf(id) || []).filter(function (s) { return s.spouse_person_id && pid[s.spouse_person_id]; }).map(function (s) { return pid[s.spouse_person_id]; }); }
    function par(p) { return (p.cha_id && pid[p.cha_id]) || (p.me_id && pid[p.me_id]) || null; }
    function head(p) {
      if (hid[p.id]) return hid[p.id];
      var ss = sps(p.id), r;
      if (ss.length || (kids[p.id] || []).length) { if (p.gioi_tinh === "nu") { var hus = ss.filter(function (x) { return x.gioi_tinh !== "nu"; })[0]; r = hus ? hus.id : p.id; } else r = p.id; }
      else { var pa = par(p); r = pa ? head(pa) : p.id; }
      return (hid[p.id] = r);
    }
    Object.keys(pid).forEach(function (id) { var h = head(pid[id]); if (!H[h]) { H[h] = { id: h, head: pid[h], res: [], out: [], par: null }; order.push(h); } H[h].res.push(pid[id]); });
    order.forEach(function (h) {
      var o = H[h], hp = o.head, ss = sps(hp.id), seq = {}; ss.forEach(function (x, i) { seq[x.id] = i + 1; });
      o.res.sort(function (a, b) { var ra = a.id === h ? 0 : seq[a.id] ? seq[a.id] : 9, rb = b.id === h ? 0 : seq[b.id] ? seq[b.id] : 9; return ra - rb || (a.thu_tu_con || 99) - (b.thu_tu_con || 99); });
      var pa = par(hp); if (pa) { var ph = head(pa); if (ph !== h && H[ph]) o.par = ph; }
    });
    // con gái đã về nhà chồng: ghi ở nhà cha mẹ
    Object.keys(pid).forEach(function (id) { var p = pid[id], h = head(p), pa = par(p); if (h !== id && pa) { var ph = head(pa); if (ph !== h && H[ph]) H[ph].out.push({ p: p, to: h }); } });
    return { H: H, order: order, pid: pid, head: head, sps: sps };
  }
  function famName(o) { var hp = o.head; return (hp.gioi_tinh === "nu" ? L("Nhà bà ", "Mrs ", "") : L("Nhà ông ", "Mr ", "")) + nm(hp) + L("", " house", "家"); }
  function mkFam(o, ng) {
    var res = o.res, alive = res.filter(function (p) { return p.con_song !== false; }).length, gens = res.map(function (p) { return U.gen(p) || 0; }).filter(Boolean);
    var stars = res.filter(function (p) { try { return U.honor && U.honor(p); } catch (e) { return false; } });
    return { a: o.head, name: o.pseudo ? L("Nhà ngoại của ", "Birth home of ", "娘家 ") + nm(o.head) : famName(o), mem: res, stars: stars, alive: alive, g0: gens.length ? Math.min.apply(0, gens) : 0, g1: gens.length ? Math.max.apply(0, gens) : 0, ng: !!ng, pseudo: true, o: o, out: o.out, par: 0, split: [] };
  }
  // Ngoại tộc: mỗi làng là MỘT gia đình có quan hệ thật (cha mẹ, con, vợ chồng). Trùng họ không đủ để ở chung làng.
  function ngGroups(D0, HH) {
    var hs0 = [];
    HH.order.forEach(function (h) { if (!D0.set[h]) hs0.push(HH.H[h]); });
    // vợ/chồng ngoại về nhà chồng/vợ trong họ, chưa có cha mẹ trong dữ liệu: dựng "nhà ngoại" riêng
    Object.keys(HH.pid).forEach(function (id) {
      var p = HH.pid[id]; if (D0.set[id] || HH.head(p) === id) return;
      var hasPar = (p.cha_id && HH.pid[p.cha_id]) || (p.me_id && HH.pid[p.me_id]); if (hasPar) return;
      var hh = HH.head(p); if (!D0.set[hh]) return;
      hs0.push({ id: "ng:" + id, head: p, res: [p], out: [{ p: p, to: hh }], par: null, pseudo: true, orig: p });
    });
    var up = hs0.map(function (o, i) { return i; }), at = {};
    function find(i) { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }
    function join(a, b) { up[find(a)] = find(b); }
    hs0.forEach(function (o, i) { o.res.forEach(function (p) { if (!D0.set[p.id]) at[p.id] = i; }); });
    hs0.forEach(function (o, i) {
      o.res.concat((o.out || []).map(function (x) { return x.p; })).forEach(function (p) {
        if (D0.set[p.id]) return; // người trong họ không làm cầu nối giữa hai gia đình ngoại
        [p.cha_id, p.me_id].forEach(function (a) { if (a && at[a] != null) join(i, at[a]); });
        HH.sps(p.id).forEach(function (x) { if (at[x.id] != null) join(i, at[x.id]); });
        if (at[p.id] != null) join(i, at[p.id]);
      });
    });
    var g = {}; hs0.forEach(function (o, i) { var r = find(i); (g[r] = g[r] || []).push(o); });
    var vong = U.vongNha ? U.vongNha() : null; if (vong) Object.keys(g).forEach(function (r) { if (!g[r].some(function (o) { return o.res.some(function (p) { return vong[p.id]; }); })) delete g[r]; });
    // người trong họ mà gia đình này kết thông gia
    function link(hs) {
      var hit = null;
      hs.forEach(function (o) {
        o.res.concat((o.out || []).map(function (x) { return x.p; })).forEach(function (p) {
          if (hit) return;
          if (D0.set[p.id]) { if (HH.sps(p.id).some(function (x) { return !D0.set[x.id]; })) hit = p; return; }
          hit = HH.sps(p.id).filter(function (x) { return D0.set[x.id]; })[0] || null;
        });
      });
      return hit;
    }
    var chis = Object.keys(g).map(function (r) {
      var hs = g[r], seen = {}, mem = []; hs.forEach(function (o) { o.res.forEach(function (p) { if (!seen[p.id]) { seen[p.id] = 1; mem.push(p); } }); });
      var gens = mem.map(function (p) { return U.gen(p) || 0; }).filter(Boolean), stars = mem.filter(function (p) { try { return U.honor && U.honor(p); } catch (e) { return false; } });
      var top = hs.filter(function (o) { return !o.par || !hs.some(function (x) { return x.id === o.par; }); }).sort(function (a, b) { return b.res.length - a.res.length; })[0] || hs[0];
      var ho = String(top.head.ho || "").trim(), lk = link(hs);
      var name = (ho ? L("Họ ", "Family ", "") + ho : L("Gia đình ", "Family of ", "") + nm(top.head)) + (lk ? L(" · thông gia với ", " · married to ", " · 姻亲 ") + nm(lk) : L(" · chưa rõ quan hệ", " · no link recorded", " · 关系未明"));
      return { a: top.head, name: name, mem: mem, stars: stars, alive: mem.filter(function (p) { return p.con_song !== false; }).length, g0: gens.length ? Math.min.apply(0, gens) : 0, g1: gens.length ? Math.max.apply(0, gens) : 0, ng: true, hs: hs };
    }).sort(function (a, b) { return b.mem.length - a.mem.length; });
    return { root: D0.root, anchor: D0.anchor, chis: chis, total: chis.reduce(function (n, c) { return n + c.mem.length; }, 0), set: D0.set, ngoai: true };
  }
  // mô hình "xóm": mỗi nhà là một hộ; nhà đã tách nối đường tới nhà cha mẹ
  function xomModel(Dv, zi, HH) {
    var c = Dv.chis[zi], hs;
    if (c.hs) hs = c.hs; else { var ids = {}; c.mem.forEach(function (p) { ids[p.id] = 1; }); hs = HH.order.filter(function (h) { return ids[h]; }).map(function (h) { return HH.H[h]; }); }
    if (!hs.length) hs = [HH.H[HH.head(c.a)]].filter(Boolean);
    var inS = {}; hs.forEach(function (o) { inS[o.id] = o; });
    var kidsOf = {}; hs.forEach(function (o) { if (o.par && inS[o.par]) (kidsOf[o.par] = kidsOf[o.par] || []).push(o.id); });
    function size(id) { var n = 1; (kidsOf[id] || []).forEach(function (k) { n += size(k); }); return n; }
    var roots = hs.filter(function (o) { return !(o.par && inS[o.par]); }), center = null;
    if (!c.ng) { var ah = HH.head(c.a); center = inS[ah] || null; }
    if (!center) center = roots.slice().sort(function (a, b) { return size(b.id) - size(a.id) || b.res.length - a.res.length; })[0] || hs[0];
    var seq = [center], idx = {}; idx[center.id] = 0;
    for (var q = 0; q < seq.length; q++) (kidsOf[seq[q].id] || []).forEach(function (k) { if (idx[k] == null) { idx[k] = seq.length; seq.push(inS[k]); } });
    hs.forEach(function (o) { if (idx[o.id] == null) { idx[o.id] = seq.length; seq.push(o); } });
    var fams = seq.map(function (o) { var f = mkFam(o, c.ng); f.idx = idx[o.id]; f.par = (o.par && idx[o.par] != null && o.par !== o.id) ? idx[o.par] : 0; return f; });
    fams.forEach(function (f, i) { if (i && f.par != null) fams[f.par].split.push(i); });
    return { plain: true, fams: fams, chis: fams.slice(1), root: Dv.root, total: fams.reduce(function (n, f) { return n + f.mem.length; }, 0), title: c.name, ng: !!c.ng, HH: HH };
  }
  P["lang-ho"] = function () {
    var D0 = collect();
    if (!D0.root) return { title: t("nav.lang_ho"), html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">🏘️</span><div class="pg-tx"><h1>' + esc(t("nav.lang_ho")) + '</h1></div></header><p class="muted">' + L("Chưa có dữ liệu.", "No data yet.", "暂无数据。") + '</p>' };
    if (!ST.keep) { ST.mode = "noi"; ST.zoom = -1; } ST.keep = 0;
    var HH = households(), Dv = ST.mode === "ngoai" ? ngGroups(D0, HH) : D0, D = Dv;
    if (ST.zoom >= 0 && Dv.chis[ST.zoom]) D = xomModel(Dv, ST.zoom, HH); else ST.zoom = -1;
    ST.D0 = D0; ST.Dv = Dv; ST.D = D; ST.sel = -1; ST.hov = -2; ST.HH = HH;
    var tog = '<div class="lh-tog"><button type="button" class="btn small' + (ST.mode !== "ngoai" ? " primary" : "") + '" data-act="lh-mode" data-m="noi">🏠 ' + L("Nội tộc", "Clan", "内族") + '</button> <button type="button" class="btn small' + (ST.mode === "ngoai" ? " primary" : "") + '" data-act="lh-mode" data-m="ngoai">⚑ ' + L("Ngoại tộc", "In-laws & maternal", "外族") + '</button></div>';
    var sub = D.plain ? L("Mỗi gia đình có vợ/chồng, con cái là một ngôi nhà; người chưa lập gia đình ở chung nhà cha mẹ. Đường đất nối nhà cha mẹ tới nhà con đã ra ở riêng.", "Each family (couple with children) is its own house; unmarried members live in their parents' house. Roads link parents' houses to the houses of children who moved out.", "每个有配偶、子女的家庭为一座房子；未成家者与父母同住。道路连接父母之家与已分出的子女之家。") : (ST.mode === "ngoai" ? L("Mỗi họ ngoại là một xóm. Chạm vào nhà để xem, bấm “Vào xóm” để thấy từng gia đình.", "Each in-law/maternal surname is a hamlet. Tap a house, then “Enter hamlet” to see each family.", "每个外族姓氏为一个小村。点击房子，再点“进入村落”查看各家。") : L("Mỗi chi là một xóm; nhà càng lớn, chi càng đông người. Chạm vào nhà để xem, bấm “Vào xóm” để thấy từng gia đình.", "Each branch is a hamlet; the bigger the house, the more members. Tap a house, then “Enter hamlet” to see each family.", "每一支是一个小村，房子越大，成员越多。点击房子，再点“进入村落”查看各家。"));
    var bar = D.plain ? '<div class="lh-bar"><button type="button" class="btn small" data-act="lh-back">← ' + L("Toàn làng", "Whole village", "全村") + '</button> <b>' + esc(D.title) + '</b> · ' + D.fams.length + ' ' + L("nhà", "houses", "户") + ' · ' + D.total + ' ' + L("người", "people", "人") + '</div>' : "";
    return { title: t("nav.lang_ho"), after: mount,
      html: '<header class="pg-hero g-gia-pha"><span class="pg-ico" aria-hidden="true">🏘️</span><div class="pg-tx"><h1>' + esc(t("nav.lang_ho")) + '</h1><p class="pg-sub">' + esc(sub) + '</p></div><i class="pg-orn" aria-hidden="true"></i></header>' + tog + bar +
        (D.chis.length || D.plain ? '' : '<p class="muted">' + L("Chưa có dữ liệu ngoại tộc.", "No in-law data yet.", "暂无外族数据。") + '</p>') +
        '<div class="lh-wrap"><div class="lh-sc" id="lh-sc"><canvas id="lh-cv" tabindex="0" aria-label="' + esc(L("Sa bàn làng họ", "Clan village model", "宗族村落沙盘")) + '"></canvas></div></div>' +
        (D.plain ? "" : '<div class="lh-chips" id="lh-chips">' + D.chis.map(function (c, i) { return '<button type="button" class="lh-chip" data-act="lh-sel" data-i="' + i + '">' + (c.ng ? "⚑" : "🏠") + ' ' + esc(c.name) + ' <b>' + c.mem.length + '</b>' + (c.stars.length ? ' <span class="lh-st">★' + c.stars.length + '</span>' : '') + '</button>'; }).join("") + "</div>") +
        '<p class="muted lh-hint">↔ ' + L("Vuốt ngang để xem hết làng", "Swipe sideways to see the whole village", "左右滑动查看整个村落") + '</p><div class="card lh-card" id="lh-card"><p class="muted">' + L("Chạm vào một ngôi nhà để xem chi tiết.", "Tap a house to see details.", "点击一座房子查看详情。") + '</p></div>' };
  };
  if (U.hubWrap) U.hubWrap("lang-ho");
  function chip(p) { return '<a class="chip' + (p.con_song === false ? " muted" : "") + '" href="#nguoi-' + esc(p.id) + '">' + (p.gioi_tinh === "nu" ? "👩" : "👨") + " " + esc(nm(p)) + "</a> "; }
  function famCard(f, box) {
    var D = ST.D, role = {}, ss = ST.HH.sps(f.a.id); ss.forEach(function (x) { role[x.id] = 1; });
    var h = '<h2>' + (f.ng ? "⚑ " : "🏠 ") + esc(f.name) + '</h2><p>' + L('Chủ hộ: ', 'Head: ', '户主：') + '<a href="#nguoi-' + esc(f.a.id) + '">' + esc(nm(f.a)) + '</a> · <b>' + f.mem.length + '</b> ' + L('người ở trong nhà', 'living here', '人同住') + (f.g0 ? L(' · đời ', ' · gen. ', ' · 第') + f.g0 + (f.g1 > f.g0 ? "–" + f.g1 : "") : "") + '</p>';
    h += '<div class="lh-memrow">' + f.mem.map(function (p) { return (p.id === f.a.id ? "" : role[p.id] ? "💍 " : "") + chip(p); }).join("") + '</div>';
    if (f.o.orig) { var hus = ST.HH.pid[f.out[0] && f.out[0].to]; h += '<p class="muted">' + L("Chưa có cha mẹ trong dữ liệu. Đã về nhà chồng/vợ: ", "Parents not in the data. Now living in: ", "父母不在数据中。现居：") + (hus ? '<a href="#nguoi-' + esc(hus.id) + '">' + esc(nm(hus)) + '</a>' : "") + '</p>'; }
    if (f.par !== 0 || (f.idx > 0)) { var pf = D.fams[f.par]; if (pf && pf !== f) h += '<p>' + L('Nhà cha mẹ: ', 'Parents\' house: ', '父母之家：') + '<button type="button" class="btn small ghost" data-act="lh-jump" data-i="' + f.par + '">↖ ' + esc(trunc(pf.name, 28)) + '</button></p>'; }
    if (f.split.length) h += '<p><b>' + L('Đã ra ở riêng', 'Moved out', '已分家') + '</b> (' + f.split.length + ')</p><div class="lh-memrow">' + f.split.map(function (j) { var q = D.fams[j]; return '<button type="button" class="btn small ghost" data-act="lh-jump" data-i="' + j + '">↘ ' + esc(trunc(q.name, 26)) + '</button> '; }).join("") + '</div>';
    var out = f.out.filter(function (x) { return !f.o.orig; });
    if (out.length) h += '<p><b>' + L('Con gái đã về nhà chồng', 'Daughters married out', '已出嫁') + '</b></p><div class="lh-memrow">' + out.map(function (x) { var hus = ST.HH.pid[x.to]; return chip(x.p) + (hus ? '<small class="muted">→ ' + esc(nm(hus)) + '</small> ' : ""); }).join("") + '</div>';
    if (f.stars.length) h += '<div class="lh-stars"><b>★ ' + L('Người nổi bật', 'Notable', '杰出') + '</b><ul>' + f.stars.slice(0, 4).map(function (p) { var j = String(U.honor(p) || '').replace(/\s+/g, ' '); return '<li><a href="#nguoi-' + esc(p.id) + '">' + esc(nm(p)) + '</a>' + (j ? '<br><span class="muted">' + esc(trunc(j, 80)) + '</span>' : '') + '</li>'; }).join('') + '</ul></div>';
    box.innerHTML = h;
  }
  function cardOv(i) {
    var D = ST.D, box = document.getElementById("lh-card"); if (!box) return;
    if (i < 0) { box.innerHTML = '<h2>🏯 ' + L('Từ đường ', 'Ancestral hall ', '祠堂 ') + esc(D.root.ho || "") + '</h2><p>' + L('Thủy tổ: ', 'Founder: ', '始祖：') + '<a href="#nguoi-' + esc(D.root.id) + '">' + esc(nm(D.root)) + '</a> · ' + (D.ngoai ? L('Ngoại tộc: ', 'In-laws: ', '外族 ') : L('Toàn họ ', 'Whole clan: ', '全族 ')) + '<b>' + D.total + '</b> ' + L('người, ', 'people, ', '人，') + '<b>' + D.chis.length + '</b> ' + (D.ngoai ? L('gia đình.', 'families.', '个家庭。') : L('chi.', 'branches.', '支。')) + '</p>'; return; }
    var c = D.chis[i], mem = c.mem.slice().sort(function (a, b) { return (U.gen(a) || 99) - (U.gen(b) || 99) || (a.thu_tu_con || 0) - (b.thu_tu_con || 0); });
    var chips = "", lastG = null; mem.slice(0, 60).forEach(function (p) { var g = U.gen(p) || 0; if (g !== lastG) { chips += (lastG === null ? "" : "</div>") + '<div class="lh-gen"><b>' + (g ? L("Đời ", "Gen. ", "第") + g : "—") + '</b></div><div class="lh-memrow">'; lastG = g; } chips += '<a class="chip' + (p.con_song === false ? " muted" : "") + '" href="#nguoi-' + esc(p.id) + '">' + (p.gioi_tinh === "nu" ? "👩" : "👨") + " " + esc(nm(p)) + "</a> "; }); if (lastG !== null) chips += "</div>";
    box.innerHTML = '<h2>🏠 ' + esc(c.name) + '</h2><p>' + L('Tổ chi: ', 'Branch head: ', '支祖：') + '<a href="#nguoi-' + esc(c.a.id) + '">' + esc(nm(c.a)) + '</a> · <b>' + c.mem.length + '</b> ' + L('người (còn sống ', 'people (living: ', '人（健在 ') + '<b>' + c.alive + '</b>' + L(')', ')', '）') + (c.g0 ? L(' · đời ', ' · gen. ', ' · 第') + c.g0 + (c.g1 > c.g0 ? "–" + c.g1 : "") : "") + '</p>' + (c.stars.length ? '<div class="lh-stars"><b>★ ' + L('Người nổi bật', 'Notable members', '杰出成员') + '</b><ul>' + c.stars.slice(0, 6).map(function (p) { var j = String(U.honor(p) || '').replace(/\s+/g, ' '); return '<li><a href="#nguoi-' + esc(p.id) + '">' + esc(nm(p)) + '</a>' + (U.gen(p) ? ' <small>(' + L('đời ', 'gen. ', '第') + U.gen(p) + ')</small>' : '') + (j ? '<br><span class="muted">' + esc(j.length > 80 ? j.slice(0, 79) + '…' : j) + '</span>' : '') + '</li>'; }).join('') + '</ul></div>' : '') + '<div class="lh-mem">' + chips + (mem.length > 60 ? ' <span class="muted">… ' + L('và ', 'and ', '还有 ') + (mem.length - 60) + L(' người nữa', ' more', ' 人') + '</span>' : "") + "</div>";
    Array.prototype.forEach.call(document.querySelectorAll(".lh-chip"), function (b, j) { b.classList.toggle("on", j === i); });
  }
  function card(i) {
    var D = ST.D, box = document.getElementById("lh-card"); if (!box) return;
    if (D.plain) { var f = D.fams[i < 0 ? 0 : i + 1]; if (f) famCard(f, box); return; }
    cardOv(i); if (i < 0) return;
    var c = D.chis[i], n = c && (c.hs ? c.hs.length : 0);
    box.insertAdjacentHTML("afterbegin", '<p><button type="button" class="btn primary" data-act="lh-zoom" data-i="' + i + '">🔍 ' + L("Vào xóm này", "Enter hamlet", "进入村落") + (n ? " (" + n + " " + L("nhà", "houses", "户") + ")" : "") + '</button></p>');
  }
  U.acts["lh-sel"] = function (el) { ST.sel = +el.getAttribute("data-i"); card(ST.sel); };
  U.acts["lh-jump"] = function (el) { ST.sel = +el.getAttribute("data-i") - 1; card(ST.sel); };
  U.acts["lh-mode"] = function (el) { ST.mode = el.getAttribute("data-m"); ST.zoom = -1; ST.keep = 1; U.rerender(); };
  U.acts["lh-zoom"] = function (el) { ST.zoom = +el.getAttribute("data-i"); ST.keep = 1; U.rerender(); try { G.scrollTo(0, 0); } catch (e) {} };
  U.acts["lh-back"] = function () { ST.zoom = -1; ST.keep = 1; U.rerender(); };
  function mount() {
    var cv = document.getElementById("lh-cv"); if (!cv) return; var D = ST.D, ctx = cv.getContext("2d"), W = 0, H = 0, DPR = Math.min(2, G.devicePixelRatio || 1), houses = [], S = 1, OX = 0, OY = 0;
    var RM = G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cancelAnimationFrame(ST.raf);
    var GEN = ST.gen = (ST.gen || 0) + 1; ST.vis = true; ST.lt = 0; // mỗi lần dựng lại làng là một vòng hoạt cảnh riêng
    var SY = 0, ANCH = null, PROPS = [], MKT = { shop: [], eat: [] };
    function layout() {
      var r = cv.parentNode.getBoundingClientRect(), vw = Math.max(300, Math.round(r.width)), n = D.chis.length, cols = Math.ceil(n / 2), PL = !!D.plain, colW = 158, left = 430;
      W = Math.max(vw, left + cols * colW + 860); H = 640; BG = null; SP = {}; cv.width = W * DPR; cv.height = H * DPR; cv.style.width = W + "px"; cv.style.height = H + "px";
      var mx = Math.max(1, D.chis.reduce(function (m, x) { return Math.max(m, x.mem.length); }, 1));
      houses = [PL ? { k: .95, root: false, c: D.fams[0], i: -1, rot: hash(D.fams[0].name), par: 0 } : { k: 1.05, root: true, c: null }];
      D.chis.forEach(function (c, i) { houses.push({ k: .46 + .26 * Math.sqrt(c.mem.length / mx), c: c, i: i, rot: hash(c.name), par: c.par || 0 }); });
      S = 1; OX = 0; OY = 0; var topY = Math.round(H * .47 + 100); SY = topY + 56;
      houses[0].gx = 0; houses[0].gy = 0; houses[0].x = 330; houses[0].y = topY - 18;
      houses.slice(1).forEach(function (h, m) { var col = Math.floor(m / 2), row = m % 2; h.gx = col * 2 + row; h.gy = col; h.x = left + 70 + col * colW + (row ? colW / 2 : 0); h.y = row ? SY + 112 : topY; });
      ANCH = { pond: [210, Math.round(H * .905), 180, 44], ka: [470, Math.round(H * .935)], da: [[Math.min(W - 900, left + colW * 1.5), SY + 3], [Math.min(W - 860, left + colW * 3.5), SY + 4]], bu: [W - 215, SY + 128], gate: 56, ban: [170, SY + 50] };
      ANCH.ex = [[10, SY - 78, 118, SY + 80], [105, SY - 4, 240, SY + 70], [14, H * .905 - 56, 410, H], [430, H * .935 - 40, 520, H], [W - 310, SY - 180, W - 6, SY + 46], [W - 840, SY - 110, W - 300, SY + 100], [W - 290, SY + 80, W - 140, SY + 160]];
      PROPS = [{ k: "gate", x: ANCH.gate, y: SY, ys: SY + 27, lab: L("Cổng làng", "Village gate", "村门"), ly: SY - 126 }, { k: "dinh", x: W - 150, y: SY - 14, ys: SY - 12, lab: L("Đình làng", "Communal house", "村亭"), ly: SY - 204 }];
      [[1, W - 660], [2, W - 576], [5, W - 492], [6, W - 408]].forEach(function (q, i) { PROPS.push({ k: "stall", sd: q[0], x: q[1], y: SY + 78, ys: SY + 78, v: i % 2, st: true, col: ["#9a4a36", "#3b6f78", "#a8802e", "#6b4a80"][i] }); });
      [[0, W - 640], [3, W - 552], [4, W - 464]].forEach(function (q, i) { PROPS.push({ k: "stall", sd: q[0], x: q[1], y: SY - 22, ys: SY - 22, v: (i + 1) % 2, st: true, col: ["#3e7a4a", "#a8503a", "#7a5a30"][i] }); });
      PROPS.push({ k: "pho", sd: 0, x: W - 770, y: SY - 22, ys: SY - 22 });
      PROPS.lab = { x: W - 560, y: SY - 150, t: L("Chợ làng", "Village market", "乡村集市") };
      MKT = { shop: [], eat: [] };
      var shopCols = ["#b5446a", "#2f7a6a", "#c07a28", "#5a4a9a", "#a84a36", "#3c6aa8", "#7a8a3a"];
      for (var si = 0; si < 8; si++) MKT.shop.push({ x0: W - 790 + si * 56, L: 70 + (si * 41) % 120, v: 16 + (si % 3) * 5, pz: 1.4 + (si % 3) * .9, y: SY + (si % 2 ? 7 : -6), col: shopCols[si % 7], basket: si % 2 === 0, baby: si === 3, off: si * 2.7, ph: si * 1.3 });
      for (var ei = 0; ei < 3; ei++) MKT.eat.push({ x: W - 728 + ei * 17, y: SY - 11 + (ei % 2) * 3, col: ["#8a4a6a", "#4a6a8a", "#8a7a3a"][ei], ph: ei * 2.1, d: -1 });
    }
    // ===== Vẽ tả thực (sơn dầu): nền, nhà, cây đều vẽ thủ tục rồi lưu sẵn (cache) để mượt =====
    function rng(sd) { var a = sd | 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function mk(w, h) { var c = document.createElement("canvas"); c.width = Math.max(2, Math.ceil(w * DPR)); c.height = Math.max(2, Math.ceil(h * DPR)); var x = c.getContext("2d"); x.scale(DPR, DPR); return { c: c, x: x, w: w, h: h }; }
    function hsl(h, s, l, a) { return "hsla(" + h + "," + s + "%," + l + "%," + (a == null ? 1 : a) + ")"; }
    function blob(c, x, y, r, h, s, l, a) { var g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, hsl(h, s, l, a)); g.addColorStop(.65, hsl(h, s, l * .92, a * .8)); g.addColorStop(1, hsl(h, s, l * .8, 0)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    var ROAD = null, HZ = 0, BG = null, SP = {}, TREES = [], hour = new Date().getHours() + new Date().getMinutes() / 60, NF = (hour < 5 || hour >= 19) ? .5 : (hour >= 17.5 ? .22 : 0), NFA = NF, NFT = NF;
    function bakeBG() {
      var B = mk(W, H), c = B.x, R = rng(11); HZ = H * .3;
      var g = c.createLinearGradient(0, 0, 0, HZ + 12); g.addColorStop(0, "#5f9bd0"); g.addColorStop(.5, "#a9d2e8"); g.addColorStop(1, "#f6e8c8"); c.fillStyle = g; c.fillRect(0, 0, W, HZ + 12);
      var sx = W * .78, sy = HZ * .6, sg = c.createRadialGradient(sx, sy, 2, sx, sy, W * .4); sg.addColorStop(0, "rgba(255,247,215,.95)"); sg.addColorStop(.1, "rgba(255,233,175,.65)"); sg.addColorStop(1, "rgba(255,233,175,0)"); c.fillStyle = sg; c.fillRect(0, 0, W, HZ + 12);
      [[.62, 205, 28, 62, .011], [.42, 190, 24, 46, .018], [.26, 128, 28, 30, .028]].forEach(function (m, li) {
        var p1 = R() * 6, p2 = R() * 6, p3 = R() * 6, f = m[4], top = HZ - m[0] * HZ;
        c.beginPath(); c.moveTo(0, HZ + 4); for (var x = 0; x <= W; x += 3) { var yy = HZ - m[0] * HZ * (.5 + .27 * Math.sin(x * f + p1) + .17 * Math.sin(x * f * 2.7 + p2) + .06 * Math.sin(x * f * 7 + p3)); c.lineTo(x, yy); } c.lineTo(W, HZ + 4); c.closePath();
        var gg = c.createLinearGradient(0, top, 0, HZ); gg.addColorStop(0, hsl(m[1], m[2], m[3], 1)); gg.addColorStop(1, hsl(m[1], m[2] - 6, m[3] + 22, 1)); c.fillStyle = gg; c.fill();
        if (li === 2) { var drawFT = function (tx, ty, sz, hz, dark) { var h1 = 100 + R() * 40, trk = hsl(25, 30, 22, 1); c.fillStyle = trk; c.fillRect(tx - sz * .08, ty - sz * .1, sz * .16, sz * .5); [[0, -.55, .5], [-.32, -.3, .4], [.32, -.32, .4], [0, -.2, .5]].forEach(function (cc, ci) { var cx2 = tx + cc[0] * sz, cy2 = ty + cc[1] * sz, rr = cc[2] * sz, g3 = c.createRadialGradient(cx2 - rr * .35, cy2 - rr * .4, rr * .1, cx2, cy2, rr); g3.addColorStop(0, hsl(h1, 40, (dark ? 28 : 38) + ci * 2, 1)); g3.addColorStop(.7, hsl(h1 + 6, 38, dark ? 18 : 26, 1)); g3.addColorStop(1, hsl(h1 + 10, 36, dark ? 12 : 19, 1)); c.fillStyle = g3; c.beginPath(); c.arc(cx2, cy2, rr, 0, 7); c.fill(); }); };
          for (var row = 0; row < 2; row++) for (var tx = (row ? 4 : -3); tx < W + 10; tx += 9 + R() * 8) { var ry2 = HZ - m[0] * HZ * (.5 + .27 * Math.sin(tx * f + p1) + .17 * Math.sin(tx * f * 2.7 + p2)) + 6 + row * 7 + R() * 5; drawFT(tx, ry2 + 12 + row * 4, 7 + R() * 5 + row * 2, HZ, row); } }
        var mg = c.createLinearGradient(0, HZ - 26, 0, HZ + 4); mg.addColorStop(0, "rgba(255,255,255,0)"); mg.addColorStop(1, "rgba(255,255,255," + (.42 - li * .1) + ")"); c.fillStyle = mg; c.fillRect(0, HZ - 26, W, 30);
      });
      var gr = c.createLinearGradient(0, HZ, 0, H); gr.addColorStop(0, "#a9c96f"); gr.addColorStop(.25, "#86b254"); gr.addColorStop(1, "#4f8a39"); c.fillStyle = gr; c.fillRect(0, HZ, W, H - HZ);
      // ruộng lúa chín vàng, bậc thang thấp, có bờ ruộng
      (function () {
        var rows = [[HZ + 1, H * .042, 9, .5], [HZ + 1 + H * .042, H * .056, 7, 1]];
        rows.forEach(function (rw, ri) {
          var y0 = rw[0], hgt = rw[1], n = rw[2], x = -10, k2;
          for (k2 = 0; k2 < n; k2++) {
            var wd = (W + 40) / n * (.8 + R() * .4), x1 = Math.min(W + 30, x + wd), ripe = R() < .72, hue = ripe ? 40 + R() * 10 : 78 + R() * 20, sat = ripe ? 70 : 52, li = ripe ? 52 + R() * 9 : 42 + R() * 8, sk = (ri ? 16 : 8);
            var gg2 = c.createLinearGradient(0, y0, 0, y0 + hgt); gg2.addColorStop(0, hsl(hue, sat, li + 9, 1)); gg2.addColorStop(1, hsl(hue, sat + 4, li - 7, 1));
            c.fillStyle = gg2; c.beginPath(); c.moveTo(x + sk * .2, y0); c.lineTo(x1 + sk * .2, y0); c.lineTo(x1 - sk * .5, y0 + hgt); c.lineTo(x - sk * .5, y0 + hgt); c.closePath(); c.fill();
            var cnt = Math.round(wd * hgt / (ri ? 9 : 14)); for (var q2 = 0; q2 < cnt; q2++) { var sx2 = x + R() * wd, sy2 = y0 + 2 + R() * (hgt - 2), ln = ri ? 3.5 + R() * 3 : 2 + R() * 2; c.strokeStyle = hsl(hue + (R() - .5) * 8, sat + 8, li + (R() - .4) * 22, .75); c.lineWidth = .8; c.beginPath(); c.moveTo(sx2, sy2); c.quadraticCurveTo(sx2 + 1, sy2 - ln * .6, sx2 + (ripe ? 2 : .5), sy2 - ln); c.stroke(); if (ripe && R() < .5) { c.fillStyle = hsl(hue + 4, 80, 68, .9); c.beginPath(); c.ellipse(sx2 + 2, sy2 - ln, .9, 1.6, .5, 0, 7); c.fill(); } }
            c.strokeStyle = "rgba(96,134,64,.9)"; c.lineWidth = ri ? 2.2 : 1.4; c.beginPath(); c.moveTo(x - sk * .5, y0 + hgt); c.lineTo(x1 - sk * .5, y0 + hgt); c.stroke(); c.beginPath(); c.moveTo(x1 + sk * .2, y0); c.lineTo(x1 - sk * .5, y0 + hgt); c.stroke();
            x = x1 - 1;
          }
        });
        for (var hs = 0; hs < 5; hs++) { var hx = R() * W, hy = HZ + H * (.06 + R() * .03); c.fillStyle = "#c9a14a"; c.beginPath(); c.moveTo(hx - 6, hy + 6); c.quadraticCurveTo(hx, hy - 8, hx + 6, hy + 6); c.closePath(); c.fill(); c.strokeStyle = "rgba(100,70,20,.5)"; c.lineWidth = .7; c.stroke(); }
      })();
      // sông xa
      var ry = HZ + H * .105; var rg = c.createLinearGradient(0, ry, 0, ry + H * .05); rg.addColorStop(0, "#b6d8e4"); rg.addColorStop(1, "#6fa7bd"); c.fillStyle = rg; c.beginPath(); c.moveTo(0, ry); for (var x2 = 0; x2 <= W; x2 += 8) c.lineTo(x2, ry + Math.sin(x2 * .012) * 3); for (var x3 = W; x3 >= 0; x3 -= 8) c.lineTo(x3, ry + H * .045 + Math.sin(x3 * .012 + 1) * 4); c.closePath(); c.fill();
      c.strokeStyle = "rgba(255,255,255,.4)"; c.lineWidth = 1; for (var s2 = 0; s2 < 60; s2++) { var wx = R() * W, wy = ry + 4 + R() * H * .035; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + 6 + R() * 14, wy); c.stroke(); }
      // cỏ: hàng nghìn nét ngắn
      for (var n = 0; n < 3600; n++) { var gx = R() * W, gy = HZ + H * .16 + R() * (H - HZ - H * .16), sz = 2 + (gy - HZ) / H * 6; c.strokeStyle = hsl(78 + R() * 40, 38 + R() * 20, 24 + R() * 30, .55); c.lineWidth = .8 + R() * .8; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + (R() - .5) * 3, gy - sz); c.stroke(); }
      for (var fl = 0; fl < 90; fl++) { var fx2 = R() * W, fy2 = HZ + H * .2 + R() * (H - HZ - H * .22); c.fillStyle = ["#fff6c0", "#f7a8c0", "#ffd24a", "#ffffff"][fl % 4]; c.beginPath(); c.arc(fx2, fy2, 1 + R() * 1.4, 0, 7); c.fill(); }
      // đường làng nằm ngang; lối vào mỗi nhà loe dần rồi hòa vào đường (không bo tròn)
      (function () {
        var y0 = SY, wob = function (x) { return y0 + Math.sin(x / 190) * 7; };
        [["rgba(70,50,25,.42)", 26, 4], ["#cdb88c", 22, 0], ["#e3d3a9", 14, -4]].forEach(function (q) {
          c.strokeStyle = q[0]; c.lineWidth = q[1]; c.lineCap = "butt"; c.beginPath(); c.moveTo(-10, wob(-10)); for (var x = 0; x <= W + 10; x += 20) c.lineTo(x, wob(x)); c.stroke();
          c.fillStyle = q[0];
          houses.forEach(function (h) { var up = h.y < y0, gy = h.y + 22 * h.k + 2, ty = wob(h.x), w1 = 6 + q[2] / 2, w2 = 12 + q[2] / 2, yy = up ? ty - 3 : ty + 3; if (!up) gy = h.y - 66 * h.k; if (Math.abs(gy - yy) < 2) return; c.beginPath(); c.moveTo(h.x - w1, gy); c.lineTo(h.x + w1, gy); c.bezierCurveTo(h.x + w1, (gy + yy) / 2, h.x + w2, yy - (up ? 8 : -8), h.x + w2 + 2, yy); c.lineTo(h.x - w2 - 2, yy); c.bezierCurveTo(h.x - w2, yy - (up ? 8 : -8), h.x - w1, (gy + yy) / 2, h.x - w1, gy); c.closePath(); c.fill(); });
        });
        for (var pd = 0; pd < Math.round(W / 4); pd++) { c.fillStyle = "rgba(110,85,50," + (.15 + R() * .25) + ")"; c.fillRect(R() * W, y0 + (R() - .5) * 18, 1.4, 1.4); }
      })();
      // ao sen góc dưới
      var px = ANCH.pond[0], py = ANCH.pond[1]; var pg = c.createRadialGradient(px, py, 4, px, py, ANCH.pond[2]); pg.addColorStop(0, "#9ccbd8"); pg.addColorStop(1, "#5d97ad"); c.fillStyle = pg; c.beginPath(); c.ellipse(px, py, ANCH.pond[2], ANCH.pond[3], 0, 0, 7); c.fill(); c.strokeStyle = "rgba(60,90,50,.6)"; c.lineWidth = 2; c.stroke();
      for (var lp = 0; lp < 38; lp++) { var lx = px + (R() - .5) * ANCH.pond[2] * 1.5, ly = py + (R() - .5) * ANCH.pond[3] * 1.2; c.fillStyle = hsl(105 + R() * 20, 45, 30 + R() * 12, 1); c.beginPath(); c.ellipse(lx, ly, 7 + R() * 5, 3 + R() * 2, 0, 0, 6.0); c.fill(); if (lp % 4 === 0) { c.fillStyle = "#f6b3c8"; c.beginPath(); c.arc(lx, ly - 2, 3.2, 0, 7); c.fill(); c.fillStyle = "#fff0a0"; c.beginPath(); c.arc(lx, ly - 2, 1.2, 0, 7); c.fill(); } }
      BG = B;
    }
    function treeSprite(type, seed, f) {
      var key = type + seed + "_" + f.toFixed(2); if (SP[key]) return SP[key]; var R = rng(seed * 97 + 5), w, h, B, c;
      if (type === "da") { w = 96 * f; h = 104 * f; B = mk(w, h); c = B.x;
        var tg = c.createLinearGradient(w * .44, 0, w * .58, 0); tg.addColorStop(0, "#6b4c2e"); tg.addColorStop(.6, "#4b3320"); tg.addColorStop(1, "#33231a"); c.fillStyle = tg; c.beginPath(); c.moveTo(w * .42, h); c.quadraticCurveTo(w * .47, h * .78, w * .46, h * .48); c.lineTo(w * .56, h * .48); c.quadraticCurveTo(w * .55, h * .78, w * .62, h); c.closePath(); c.fill();
        c.strokeStyle = "rgba(60,40,25,.7)"; c.lineWidth = 1.2 * f; for (var ar = 0; ar < 7; ar++) { var ax = w * (.3 + R() * .4); c.beginPath(); c.moveTo(ax, h * .42); c.quadraticCurveTo(ax + (R() - .5) * 8 * f, h * .7, ax + (R() - .5) * 10 * f, h * .98); c.stroke(); }
        for (var b = 0; b < 78; b++) { var an = R() * 6.28, rd = Math.sqrt(R()), bx = w * .5 + Math.cos(an) * rd * w * .42, by = h * .34 + Math.sin(an) * rd * h * .27, lit = 1 - ((bx - w * .3) / w + (by) / h) * .7; blob(c, bx, by, (9 + R() * 10) * f, 108 + R() * 22, 42, 17 + lit * 14 + R() * 6, .95); }
        for (var s = 0; s < 150; s++) { var a2 = R() * 6.28, r2 = Math.sqrt(R()); c.fillStyle = hsl(95 + R() * 30, 55, 38 + R() * 22, .8); c.beginPath(); c.ellipse(w * .5 + Math.cos(a2) * r2 * w * .43, h * .3 + Math.sin(a2) * r2 * h * .25 - 3 * f, 1.8 * f, 1 * f, R() * 3, 0, 7); c.fill(); }
      } else if (type === "tre") { w = 70 * f; h = 96 * f; B = mk(w, h); c = B.x;
        for (var m = 0; m < 9; m++) { var bx0 = w * (.3 + R() * .4), lean = (R() - .5) * 26 * f, hh = h * (.62 + R() * .36); c.strokeStyle = hsl(86 + R() * 16, 42, 28 + R() * 14, 1); c.lineWidth = (1.7 + R()) * f; c.beginPath(); c.moveTo(bx0, h); c.quadraticCurveTo(bx0 + lean * .3, h - hh * .55, bx0 + lean, h - hh); c.stroke(); c.strokeStyle = "rgba(240,235,170,.45)"; c.lineWidth = .8 * f; for (var nd = 1; nd < 6; nd++) { var tt = nd / 6; c.beginPath(); c.moveTo(bx0 + lean * tt * tt - 1.4 * f, h - hh * tt); c.lineTo(bx0 + lean * tt * tt + 1.4 * f, h - hh * tt); c.stroke(); }
          for (var lf = 0; lf < 9; lf++) { var ly = h - hh * (.55 + R() * .45), lx = bx0 + lean * (1 - (ly - (h - hh)) / hh) ; c.strokeStyle = hsl(80 + R() * 40, 55, 30 + R() * 26, .9); c.lineWidth = 1.1 * f; c.beginPath(); c.moveTo(lx, ly); c.quadraticCurveTo(lx + (R() - .5) * 18 * f, ly + 2 * f, lx + (R() - .5) * 26 * f, ly + 9 * f + R() * 5 * f); c.stroke(); } }
      } else if (type === "cau") { w = 52 * f; h = 100 * f; B = mk(w, h); c = B.x;
        var pg2 = c.createLinearGradient(w * .45, 0, w * .56, 0); pg2.addColorStop(0, "#b7a27d"); pg2.addColorStop(1, "#7b6a4c"); c.fillStyle = pg2; c.beginPath(); c.moveTo(w * .46, h); c.quadraticCurveTo(w * .5, h * .5, w * .5, h * .22); c.lineTo(w * .55, h * .22); c.quadraticCurveTo(w * .56, h * .5, w * .57, h); c.closePath(); c.fill(); c.strokeStyle = "rgba(60,45,25,.35)"; c.lineWidth = .8; for (var rg3 = 0; rg3 < 14; rg3++) { var ry2 = h - rg3 * h * .055; c.beginPath(); c.moveTo(w * .46, ry2); c.lineTo(w * .57, ry2); c.stroke(); }
        for (var fr = 0; fr < 8; fr++) { var an2 = -Math.PI * (.05 + fr / 7 * .9), len = (20 + R() * 8) * f; c.strokeStyle = hsl(100 + R() * 20, 50, 26 + R() * 14, 1); c.lineWidth = 1.6 * f; c.beginPath(); c.moveTo(w * .52, h * .22); c.quadraticCurveTo(w * .52 + Math.cos(an2) * len * .6, h * .22 + Math.sin(an2) * len * .8 - 5 * f, w * .52 + Math.cos(an2) * len, h * .22 + Math.sin(an2) * len * .3 + 10 * f); c.stroke(); for (var lf2 = 1; lf2 < 8; lf2++) { var tt2 = lf2 / 8, qx2 = w * .52 + Math.cos(an2) * len * tt2, qy2 = h * .22 + (Math.sin(an2) * len * .8 - 5 * f) * 2 * tt2 * (1 - tt2) + (Math.sin(an2) * len * .3 + 10 * f) * tt2 * tt2; c.lineWidth = .8 * f; c.beginPath(); c.moveTo(qx2, qy2); c.lineTo(qx2 + 1 * f, qy2 + 6 * f); c.stroke(); } }
      } else { w = 64 * f; h = 56 * f; B = mk(w, h); c = B.x;
        c.fillStyle = "#6a5a3a"; c.fillRect(w * .46, h * .55, 3 * f, h * .45);
        for (var bl = 0; bl < 6; bl++) { var an3 = -2.9 + bl * .58 + R() * .2; c.save(); c.translate(w * .48, h * .6); c.rotate(an3); var lg = c.createLinearGradient(0, 0, 26 * f, 0); lg.addColorStop(0, hsl(95, 50, 30, 1)); lg.addColorStop(1, hsl(88, 55, 48, 1)); c.fillStyle = lg; c.beginPath(); c.ellipse(15 * f, 0, 17 * f, 5 * f, 0, 0, 7); c.fill(); c.strokeStyle = "rgba(255,255,200,.4)"; c.lineWidth = .8; c.beginPath(); c.moveTo(0, 0); c.lineTo(30 * f, 0); c.stroke(); c.restore(); }
      }
      return (SP[key] = { c: B.c, w: w, h: h });
    }
    // Tọa độ khối nhà trong phép chiếu iso: u,v ∈ [-1,1]; z là độ cao
    function pj(o, u, v, z) { return [o.x + (u - v) * o.a * .5, o.y + (u + v) * o.b * .5 - z]; }
    function quadFill(c, pts, fill, stroke) { c.beginPath(); pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1; c.stroke(); } }
    function lerp2(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
    function tiles(c, A, Bp, Cp, D, hue, sat, lit, R, f) { // A,B: mép mái; C,D: nóc
      var g = c.createLinearGradient(A[0], A[1], D[0], D[1]); g.addColorStop(0, hsl(hue, sat, lit + 6, 1)); g.addColorStop(1, hsl(hue, sat, lit - 7, 1)); quadFill(c, [A, Bp, Cp, D], g);
      var rows = 13, cols = 15; for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) {
        var t0 = i / rows, t1 = (i + 1) / rows, s0 = j / cols, s1 = (j + 1) / cols, l0 = lerp2(A, D, t0), r0 = lerp2(Bp, Cp, t0), l1 = lerp2(A, D, t1), r1 = lerp2(Bp, Cp, t1);
        var p00 = lerp2(l0, r0, s0), p10 = lerp2(l0, r0, s1), p01 = lerp2(l1, r1, s0), p11 = lerp2(l1, r1, s1), sh = (R() - .5) * 9 + ((j % 2) ? -4 : 3);
        c.beginPath(); c.moveTo(p00[0], p00[1]); c.lineTo(p10[0], p10[1]); c.lineTo(p11[0], p11[1]); c.lineTo(p01[0], p01[1]); c.closePath(); c.fillStyle = hsl(hue + (R() - .5) * 6, sat, lit + sh, .55); c.fill();
        c.strokeStyle = "rgba(25,10,0,.38)"; c.lineWidth = .6 * f + .2; c.stroke();
        if (R() < .05) { c.fillStyle = "rgba(90,130,70,.45)"; c.beginPath(); c.arc((p00[0] + p11[0]) / 2, (p00[1] + p11[1]) / 2, 1.3 * f + .5, 0, 7); c.fill(); }
      }
    }
    function tier(c, o, e, z0, wh, rh, pal, R, f, doors) {
      var Wl = [pj(o, -e, e, z0), pj(o, e, e, z0), pj(o, e, e, z0 + wh), pj(o, -e, e, z0 + wh)], Wr = [pj(o, e, e, z0), pj(o, e, -e, z0), pj(o, e, -e, z0 + wh), pj(o, e, e, z0 + wh)];
      var wl = c.createLinearGradient(Wl[0][0], 0, Wl[1][0], 0); wl.addColorStop(0, hsl(24, 40, 21, 1)); wl.addColorStop(1, hsl(24, 42, 30, 1)); quadFill(c, Wl, wl, "rgba(30,15,5,.6)");
      var wr = c.createLinearGradient(Wr[0][0], 0, Wr[1][0], 0); wr.addColorStop(0, hsl(26, 45, 40, 1)); wr.addColorStop(1, hsl(26, 45, 34, 1)); quadFill(c, Wr, wr, "rgba(30,15,5,.6)");
      [Wl, Wr].forEach(function (F, fi) { var n = 22; for (var i = 1; i < n; i++) { var t = i / n, a = lerp2(F[0], F[1], t), b = lerp2(F[3], F[2], t); c.strokeStyle = "rgba(20,8,0," + (.12 + R() * .12) + ")"; c.lineWidth = .7; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); } [0, 1 / 3, 2 / 3, 1].forEach(function (t) { var a = lerp2(F[0], F[1], t), b = lerp2(F[3], F[2], t); c.strokeStyle = "#4a2410"; c.lineWidth = 3 * f + 1; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.strokeStyle = "rgba(255,200,120,.25)"; c.lineWidth = .8; c.beginPath(); c.moveTo(a[0] - 1, a[1]); c.lineTo(b[0] - 1, b[1]); c.stroke(); }); });
      if (doors) { var d0 = lerp2(Wr[0], Wr[1], .22), d1 = lerp2(Wr[0], Wr[1], .78); [[d0, lerp2(d0, d1, .5)], [lerp2(d0, d1, .5), d1]].forEach(function (dp, di) { var a = dp[0], b = dp[1]; quadFill(c, [[a[0], a[1] - wh * .06], [b[0], b[1] - wh * .06], [b[0], b[1] - wh * .86], [a[0], a[1] - wh * .86]], di ? "#5b3216" : "#68391a", "#d9a441"); for (var q = 1; q < 5; q++) { c.strokeStyle = "rgba(0,0,0,.28)"; c.lineWidth = .7; c.beginPath(); c.moveTo(a[0] + (b[0] - a[0]) * q / 5, a[1] + (b[1] - a[1]) * q / 5 - wh * .06); c.lineTo(a[0] + (b[0] - a[0]) * q / 5, a[1] + (b[1] - a[1]) * q / 5 - wh * .86); c.stroke(); } c.fillStyle = "#e5b84a"; c.beginPath(); c.arc(a[0] + (b[0] - a[0]) * (di ? .1 : .9), a[1] + (b[1] - a[1]) * (di ? .1 : .9) - wh * .45, 1.3 * f + .6, 0, 7); c.fill(); });
        var w0 = lerp2(Wl[0], Wl[1], .28), w1 = lerp2(Wl[0], Wl[1], .72); quadFill(c, [[w0[0], w0[1] - wh * .3], [w1[0], w1[1] - wh * .3], [w1[0], w1[1] - wh * .75], [w0[0], w0[1] - wh * .75]], "#2a1a10", "#caa04a"); c.strokeStyle = "rgba(210,170,80,.7)"; c.lineWidth = .8; for (var gq = 1; gq < 6; gq++) { var gx = w0[0] + (w1[0] - w0[0]) * gq / 6, gy = w0[1] + (w1[1] - w0[1]) * gq / 6; c.beginPath(); c.moveTo(gx, gy - wh * .3); c.lineTo(gx, gy - wh * .75); c.stroke(); } }
      // mái
      var eo = e * 1.2, ez = z0 + wh - 1 * f, lift = 5 * f, top = z0 + wh + rh, rl = e * .5;
      var eW = pj(o, -eo, eo, ez + lift), eS = pj(o, eo, eo, ez - 2 * f), eE = pj(o, eo, -eo, ez + lift), eN = pj(o, -eo, -eo, ez + lift), r1 = pj(o, -rl, 0, top), r2 = pj(o, rl, 0, top);
      c.fillStyle = "rgba(0,0,0,.28)"; quadFill(c, [pj(o, -e, e, z0 + wh), pj(o, e, e, z0 + wh), pj(o, e, e, z0 + wh - 5 * f), pj(o, -e, e, z0 + wh - 5 * f)], "rgba(0,0,0,.35)");
      tiles(c, eE, eN, r1, r2, pal[0], pal[1], pal[2] - 12, R, f); tiles(c, eN, eW, r1, r1, pal[0], pal[1], pal[2] - 14, R, f);
      tiles(c, eW, eS, r2, r1, pal[0], pal[1], pal[2] - 4, R, f);
      var tg = c.createLinearGradient(eS[0], eS[1], r2[0], r2[1]); tiles(c, eS, eE, r2, r2, pal[0], pal[1], pal[2] + 8, R, f);
      c.strokeStyle = "rgba(20,8,0,.7)"; c.lineWidth = 1.3; c.beginPath(); c.moveTo(eW[0], eW[1]); c.quadraticCurveTo((eW[0] + eS[0]) / 2, (eW[1] + eS[1]) / 2 + 3 * f, eS[0], eS[1]); c.quadraticCurveTo((eS[0] + eE[0]) / 2, (eS[1] + eE[1]) / 2 + 3 * f, eE[0], eE[1]); c.stroke();
      c.strokeStyle = "rgba(255,225,160,.35)"; c.lineWidth = 1; c.beginPath(); c.moveTo(eW[0], eW[1] + 1); c.quadraticCurveTo((eW[0] + eS[0]) / 2, (eW[1] + eS[1]) / 2 + 4 * f, eS[0], eS[1] + 1); c.stroke();
      c.strokeStyle = pal[3]; c.lineWidth = 3.2 * f + 1; c.lineCap = "round"; c.beginPath(); c.moveTo(r1[0], r1[1]); c.lineTo(r2[0], r2[1]); c.stroke(); c.strokeStyle = "rgba(255,240,190,.5)"; c.lineWidth = 1; c.beginPath(); c.moveTo(r1[0], r1[1] - 1.4 * f); c.lineTo(r2[0], r2[1] - 1.4 * f); c.stroke();
      [r1, r2].forEach(function (rp, i) { c.fillStyle = pal[3]; c.beginPath(); c.moveTo(rp[0] - 3 * f, rp[1] + 1); c.quadraticCurveTo(rp[0] + (i ? 5 : -5) * f, rp[1] - 3 * f, rp[0] + (i ? 4 : -4) * f, rp[1] - 8 * f); c.quadraticCurveTo(rp[0] + (i ? 1 : -1) * f, rp[1] - 3 * f, rp[0] + 3 * f, rp[1] + 1); c.fill(); });
      return { r1: r1, r2: r2, eS: eS };
    }
    function houseSprite(h) {
      var k = h.k * S, key = (h.root ? "R" : "H" + h.i) + k.toFixed(2); if (SP[key]) return SP[key];
      var a = 80 * k, b = 40 * k, Hh = 30 * k, f = Math.max(.5, k * .9), w = a * 3.7, hh = Hh + b + (h.root ? 120 : 62) * k, B = mk(w, hh), c = B.x, R = rng(hash(h.root ? "root" : h.c.name)), o = { x: w / 2, y: hh - b * 1.35, a: a, b: b };
      // sân gạch
      var sc = [pj(o, -1.5, 1.5, 0), pj(o, 1.5, 1.5, 0), pj(o, 1.5, -1.5, 0), pj(o, -1.5, -1.5, 0)]; c.save(); var sg = c.createLinearGradient(0, sc[3][1], 0, sc[0][1]); sg.addColorStop(0, "#a8916a"); sg.addColorStop(1, "#c8b088"); quadFill(c, sc, sg, "rgba(60,40,20,.55)"); c.strokeStyle = "rgba(70,45,20,.35)"; c.lineWidth = .6; for (var g = 1; g < 9; g++) { var t = g / 9, p1 = lerp2(sc[0], sc[1], t), p2 = lerp2(sc[3], sc[2], t), q1 = lerp2(sc[0], sc[3], t), q2 = lerp2(sc[1], sc[2], t); c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.moveTo(q1[0], q1[1]); c.lineTo(q2[0], q2[1]); c.stroke(); } c.restore();
      // bóng đổ
      var shg = c.createRadialGradient(o.x + 10 * k, o.y + 8 * k, 4, o.x + 10 * k, o.y + 8 * k, a * 1.25); shg.addColorStop(0, "rgba(20,25,10,.45)"); shg.addColorStop(1, "rgba(20,25,10,0)"); c.fillStyle = shg; c.beginPath(); c.ellipse(o.x + 10 * k, o.y + 8 * k, a * 1.25, b * 1.2, 0, 0, 7); c.fill();
      // bệ đá
      var pw = 1.07, pl = [pj(o, -pw, pw, 0), pj(o, pw, pw, 0), pj(o, pw, pw, 5 * k), pj(o, -pw, pw, 5 * k)], pr = [pj(o, pw, pw, 0), pj(o, pw, -pw, 0), pj(o, pw, -pw, 5 * k), pj(o, pw, pw, 5 * k)]; quadFill(c, pl, "#7e7668", "rgba(0,0,0,.4)"); quadFill(c, pr, "#a29a8a", "rgba(0,0,0,.4)");
      var hue = h.root ? 8 : h.c.ng ? 205 : [10, 14, 20, 205, 8, 24][hash(h.c.name) % 6], pal = h.root ? [8, 52, 30, "#c99a3a"] : (hue === 205 ? [205, 9, 34, "#5b5f62"] : [hue, 55, 33, "#7a3a1c"]);
      var t1 = tier(c, o, .92, 5 * k, Hh, h.root ? 32 * k : 26 * k, pal, R, f, true);
      if (h.root) { var o2 = { x: o.x, y: o.y, a: a * .62, b: b * .62 }; tier(c, o2, .9, 5 * k + Hh + 20 * k, 14 * k, 18 * k, pal, R, f, false); }
      // bậc thềm + chậu cây
      for (var s = 0; s < 3; s++) { var s0 = pj(o, 1.0 + s * .09, .15, s * -1), s1 = pj(o, 1.0 + s * .09, -.15, 0); }
      [[-1.25, 1.25], [1.25, -1.25]].forEach(function (q, i) { var p = pj(o, q[0], q[1], 0); c.fillStyle = "#8a5a35"; c.beginPath(); c.ellipse(p[0], p[1], 6 * f, 3 * f, 0, 0, 7); c.fill(); blob(c, p[0], p[1] - 6 * f, 8 * f, 110 + i * 20, 50, 30, .95); if (i) { c.fillStyle = "#f08aa8"; c.beginPath(); c.arc(p[0] + 2 * f, p[1] - 8 * f, 1.8 * f, 0, 7); c.fill(); } });
      if (h.root) { // cột cờ + sư tử đá
        var fp = pj(o, 1.35, 1.35, 0); c.strokeStyle = "#3a2a1a"; c.lineWidth = 1.6 * f; c.beginPath(); c.moveTo(fp[0], fp[1]); c.lineTo(fp[0], fp[1] - 66 * k); c.stroke(); c.fillStyle = "#b8232f"; c.beginPath(); c.moveTo(fp[0], fp[1] - 66 * k); c.quadraticCurveTo(fp[0] + 12 * f, fp[1] - 62 * k, fp[0] + 22 * f, fp[1] - 66 * k); c.lineTo(fp[0] + 22 * f, fp[1] - 52 * k); c.quadraticCurveTo(fp[0] + 12 * f, fp[1] - 56 * k, fp[0], fp[1] - 52 * k); c.fill(); c.fillStyle = "#f2d24a"; c.beginPath(); c.arc(fp[0] + 11 * f, fp[1] - 59 * k, 2.6 * f, 0, 7); c.fill();
      }
      // lồng đèn treo mép mái
      var lt = pj(o, 1.16, 1.16, 5 * k + Hh - 3 * f); [[lt[0] - 14 * f, lt[1]], [lt[0] + 12 * f, lt[1] - 2 * f]].forEach(function (p) { c.strokeStyle = "#3a1c0c"; c.lineWidth = .8; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0], p[1] + 5 * f); c.stroke(); var lg = c.createRadialGradient(p[0] - 1, p[1] + 9 * f, 1, p[0], p[1] + 9 * f, 6 * f); lg.addColorStop(0, "#ff7a4a"); lg.addColorStop(1, "#a3151c"); c.fillStyle = lg; c.beginPath(); c.ellipse(p[0], p[1] + 9 * f, 3.6 * f, 4.6 * f, 0, 0, 7); c.fill(); c.fillStyle = "#e9b546"; c.fillRect(p[0] - 2 * f, p[1] + 4 * f, 4 * f, 1.2 * f); });
      var sp = { c: B.c, w: w, h: hh, ox: o.x, oy: o.y, o: o, t1: t1, k: k, Hh: Hh, lt: lt }; return (SP[key] = sp);
    }
    // ---- nét làng quê Việt: cổng làng, đình làng, chợ quê ----
    function propSprite(kind, seed) {
      var key = "P" + kind + (seed || 0); if (SP[key]) return SP[key]; var B, c, w, h, ax, ay, R = rng(hash(key));
      if (kind === "gate") {
        w = 110; h = 176; ax = 55; ay = 143; B = mk(w, h); c = B.x;
        var pil = function (x, by) { var g = c.createLinearGradient(x - 8, 0, x + 8, 0); g.addColorStop(0, "#8c4e30"); g.addColorStop(.5, "#c98a5e"); g.addColorStop(1, "#6f3d24"); c.fillStyle = g; c.fillRect(x - 8, by - 100, 16, 100); c.fillStyle = "#4e2a1a"; c.fillRect(x - 12, by - 7, 24, 7); c.fillRect(x - 11, by - 105, 22, 6); c.fillStyle = "rgba(255,225,160,.3)"; c.fillRect(x - 4, by - 90, 2, 78); c.fillStyle = "#d9a441"; c.beginPath(); c.arc(x, by - 110, 4.5, 0, 7); c.fill(); };
        pil(32, 116);
        c.strokeStyle = "#4a2414"; c.lineWidth = 9; c.beginPath(); c.moveTo(32, 18); c.lineTo(78, 70); c.stroke();
        var rg = c.createLinearGradient(0, 4, 0, 76); rg.addColorStop(0, "#7a2f1c"); rg.addColorStop(1, "#a9502e"); c.fillStyle = rg; c.beginPath(); c.moveTo(14, 10); c.lineTo(50, 10); c.quadraticCurveTo(70, 34, 100, 72); c.lineTo(56, 74); c.quadraticCurveTo(30, 44, 14, 10); c.fill(); c.strokeStyle = "rgba(255,200,140,.35)"; c.lineWidth = 1; for (var t = 0; t < 6; t++) { c.beginPath(); c.moveTo(16 + t * 6, 11); c.lineTo(58 + t * 8, 73); c.stroke(); }
        c.fillStyle = "#3a1a0e"; c.beginPath(); c.moveTo(12, 8); c.lineTo(52, 8); c.lineTo(52, 12); c.lineTo(12, 12); c.fill();
        c.fillStyle = "#c0392b"; c.beginPath(); c.ellipse(56, 84, 5, 7, 0, 0, 7); c.fill(); c.fillStyle = "#d9a441"; c.fillRect(54, 76, 4, 2);
        pil(78, 170);
      } else if (kind === "dinh") {
        w = 270; h = 190; ax = 135; ay = 182; B = mk(w, h); c = B.x;
        c.fillStyle = "rgba(40,30,15,.28)"; c.beginPath(); c.ellipse(135, 182, 120, 8, 0, 0, 7); c.fill();
        c.fillStyle = "#b8aa8c"; c.fillRect(18, 160, 234, 20); c.fillStyle = "#cfc2a2"; c.fillRect(30, 150, 210, 12); c.fillStyle = "#a89a7c"; c.fillRect(110, 168, 50, 14);
        c.fillStyle = "#3d2616"; c.fillRect(36, 98, 198, 54);
        for (var i = 0; i < 8; i++) { var cx = 40 + i * 27; var g = c.createLinearGradient(cx, 0, cx + 9, 0); g.addColorStop(0, "#8b241a"); g.addColorStop(.5, "#c0402e"); g.addColorStop(1, "#7a1f16"); c.fillStyle = g; c.fillRect(cx, 94, 9, 58); c.fillStyle = "#e0b04a"; c.fillRect(cx - 1, 148, 11, 4); }
        c.fillStyle = "#1f130b"; c.fillRect(100, 108, 70, 44); c.fillStyle = "rgba(255,190,90,.35)"; c.fillRect(104, 112, 62, 36);
        c.strokeStyle = "rgba(210,160,70,.7)"; c.lineWidth = 1; for (var j = 0; j < 4; j++) { c.beginPath(); c.moveTo(40 + j * 20, 100); c.lineTo(40 + j * 20, 150); c.moveTo(190 + j * 14, 100); c.lineTo(190 + j * 14, 150); c.stroke(); }
        var tile = function (pts, c1, c2, ribs, ra, rb) { var gg = c.createLinearGradient(0, ra, 0, rb); gg.addColorStop(0, c1); gg.addColorStop(1, c2); c.fillStyle = gg; c.beginPath(); pts(); c.fill(); c.strokeStyle = "rgba(255,210,150,.28)"; c.lineWidth = 1; for (var r = 0; r < ribs; r++) { var x0 = 50 + r * (170 / ribs); c.beginPath(); c.moveTo(x0, ra + 4); c.lineTo(x0 + (x0 - 135) * .3, rb - 3); c.stroke(); } };
        tile(function () { c.moveTo(2, 106); c.quadraticCurveTo(34, 102, 58, 62); c.lineTo(212, 62); c.quadraticCurveTo(236, 102, 268, 106); c.quadraticCurveTo(135, 122, 2, 106); }, "#8e3a22", "#6a2616", 22, 62, 112);
        tile(function () { c.moveTo(46, 66); c.quadraticCurveTo(64, 50, 80, 22); c.lineTo(190, 22); c.quadraticCurveTo(206, 50, 224, 66); c.quadraticCurveTo(135, 76, 46, 66); }, "#9a4226", "#74281a", 16, 22, 72);
        c.fillStyle = "#4a2012"; c.fillRect(74, 16, 122, 8);
        c.strokeStyle = "#d9a441"; c.lineWidth = 2.2; [[74, 1], [196, -1]].forEach(function (q) { c.beginPath(); c.moveTo(q[0], 18); c.quadraticCurveTo(q[0] - q[1] * 14, 10, q[0] - q[1] * 12, -0); c.quadraticCurveTo(q[0] - q[1] * 4, 6, q[0] - q[1] * 8, 14); c.stroke(); });
        c.fillStyle = "#c0392b"; c.fillRect(110, 80, 50, 14); c.strokeStyle = "#e0b04a"; c.lineWidth = 1.2; c.strokeRect(110.5, 80.5, 49, 13); c.fillStyle = "#f6dd96"; c.font = "700 10px serif"; c.textAlign = "center"; c.fillText("ĐÌNH", 135, 91);
      } else if (kind === "stall") {
        w = 92; h = 84; ax = 46; ay = 80; B = mk(w, h); c = B.x; var kd = seed % 7, TB = function (y0) { c.fillStyle = "#8a6a44"; c.fillRect(8, y0, 76, 8); c.fillStyle = "#6a4c2c"; c.fillRect(10, y0 + 8, 3, 80 - y0 - 8); c.fillRect(79, y0 + 8, 3, 80 - y0 - 8); };
        c.fillStyle = "rgba(40,30,15,.25)"; c.beginPath(); c.ellipse(46, 79, 40, 4, 0, 0, 7); c.fill();
        var awn = function (c1, c2, y0, hh) { c.fillStyle = "#6a4a2a"; c.fillRect(6, y0, 3, 80 - y0); c.fillRect(83, y0, 3, 80 - y0); for (var s = 0; s < 9; s++) { c.fillStyle = s % 2 ? c2 : c1; c.beginPath(); c.moveTo(2 + s * 9.8, y0); c.lineTo(11.8 + s * 9.8, y0); c.lineTo(12.2 + s * 9.8, y0 + hh); c.arc(7.3 + s * 9.8, y0 + hh, 4.9, 0, Math.PI); c.lineTo(2 + s * 9.8, y0); c.fill(); } c.strokeStyle = "rgba(60,30,10,.45)"; c.lineWidth = 1; c.strokeRect(2, y0, 88, hh); };
        var para = function (col, col2) { c.fillStyle = "#6a4a2a"; c.fillRect(45, 20, 3, 60); c.fillStyle = col; c.beginPath(); c.moveTo(0, 28); c.quadraticCurveTo(46, -6, 92, 28); c.quadraticCurveTo(70, 22, 46, 26); c.quadraticCurveTo(22, 22, 0, 28); c.fill(); c.fillStyle = col2; c.beginPath(); c.moveTo(30, 12); c.quadraticCurveTo(46, 2, 62, 12); c.quadraticCurveTo(46, 14, 30, 12); c.fill(); };
        var hl = function (x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); };
        if (kd === 0) { awn("#2e7d4a", "#f2f0dc", 14, 16); TB(52); for (var i = 0; i < 6; i++) { hl(16 + i * 12, 52, 6.5, 3.5, "#b8924e"); hl(16 + i * 12, 49, 5.5, 3.6, ["#6aa83c", "#e8742c", "#8bc04a", "#c0392b", "#7ab648", "#d9a441"][i]); } hl(78, 74, 8, 4, "#b8924e"); hl(78, 70, 7, 4, "#6aa83c"); }
        else if (kd === 1) { para("#c0392b", "#f6dd96"); TB(54); for (var j = 0; j < 5; j++) { hl(18 + j * 14, 53, 7, 3.5, "#b8924e"); for (var m = 0; m < 4; m++) hl(13 + j * 14 + m * 3.6, 49 - (m % 2) * 2, 3.2, 3.2, ["#f0a030", "#e8542c", "#d8c030", "#8bc04a", "#f0a030"][j]); } }
        else if (kd === 2) { awn("#2d6fa8", "#e8f0f4", 14, 15); TB(52); c.fillStyle = "#cfe4ec"; c.fillRect(12, 46, 68, 7); for (var k2 = 0; k2 < 6; k2++) { var fx = 16 + k2 * 11; hl(fx, 46, 5.2, 2.2, "#b8c8d0"); c.fillStyle = "#98aab4"; c.beginPath(); c.moveTo(fx + 4, 46); c.lineTo(fx + 8, 43); c.lineTo(fx + 8, 49); c.fill(); hl(fx - 2, 45.4, .8, .8, "#222"); } hl(70, 72, 9, 4, "#8ab"); }
        else if (kd === 3) { c.fillStyle = "#6a4a2a"; c.fillRect(6, 12, 3, 68); c.fillRect(83, 12, 3, 68); c.fillRect(4, 12, 84, 3); var cl = ["#c0392b", "#2e7d6b", "#d98a1b", "#3c64c4", "#8a4fb8", "#e8c46a", "#d94f7a", "#4aa0b8"]; for (var q = 0; q < 8; q++) { c.fillStyle = cl[q]; c.beginPath(); c.moveTo(10 + q * 9.4, 15); c.lineTo(17 + q * 9.4, 15); c.lineTo(17.5 + q * 9.4, 46 + (q % 3) * 3); c.quadraticCurveTo(14 + q * 9.4, 50 + (q % 3) * 3, 9.5 + q * 9.4, 46 + (q % 3) * 3); c.fill(); } TB(56); for (var q2 = 0; q2 < 4; q2++) { c.fillStyle = cl[(q2 * 2 + 1) % 8]; c.fillRect(14 + q2 * 16, 51, 12, 5); } }
        else if (kd === 4) { c.fillStyle = "#a8803a"; c.beginPath(); c.moveTo(0, 22); c.lineTo(46, 6); c.lineTo(92, 22); c.lineTo(88, 26); c.lineTo(46, 12); c.lineTo(4, 26); c.fill(); c.strokeStyle = "rgba(90,60,20,.5)"; for (var r = 0; r < 12; r++) { c.beginPath(); c.moveTo(46 + (r - 6) * 7, 10 + Math.abs(r - 6) * 2); c.lineTo(46 + (r - 6) * 7.4, 24); c.stroke(); } c.fillStyle = "#6a4a2a"; c.fillRect(6, 22, 3, 58); c.fillRect(83, 22, 3, 58); TB(54); for (var p = 0; p < 6; p++) { var pw = 6 + (p % 3) * 2, ph = 8 + (p % 2) * 6; c.fillStyle = ["#b8663a", "#8a4a2a", "#c98a5a"][p % 3]; c.beginPath(); c.ellipse(15 + p * 12.5, 54 - ph / 2, pw, ph / 2, 0, 0, 7); c.fill(); c.fillStyle = "rgba(255,230,190,.3)"; c.fillRect(12 + p * 12.5, 50 - ph / 2, 2, ph - 3); } hl(80, 72, 8, 6, "#a85a30"); }
        else if (kd === 5) { para("#e8c030", "#f6e08a"); TB(54); var fc = ["#e0457b", "#fff4f0", "#f0a030", "#c0392b", "#b070d0"]; for (var u = 0; u < 5; u++) { c.fillStyle = "#6a8a8a"; c.fillRect(13 + u * 14, 48, 9, 8); for (var v = 0; v < 6; v++) hl(14 + u * 14 + (v % 3) * 3.5, 45 - (v >> 1) * 3, 2.6, 2.6, fc[(u + v) % 5]); } }
        else { awn("#b8832e", "#f2e6c6", 14, 15); TB(52); for (var z = 0; z < 4; z++) { c.fillStyle = "#d8c8a0"; c.beginPath(); c.moveTo(12 + z * 14, 52); c.quadraticCurveTo(10 + z * 14, 40, 19 + z * 14, 38); c.quadraticCurveTo(28 + z * 14, 40, 26 + z * 14, 52); c.fill(); c.strokeStyle = "rgba(90,70,40,.5)"; c.beginPath(); c.moveTo(14 + z * 14, 44); c.lineTo(24 + z * 14, 44); c.stroke(); } hl(76, 50, 8, 3, "#cdb88c"); for (var bk = 0; bk < 4; bk++) hl(72 + bk * 3.4, 47.5, 2.4, 2.2, "#f4ecd0"); }
      } else if (kind === "pho") {
        w = 70; h = 70; ax = 35; ay = 62; B = mk(w, h); c = B.x; c.fillStyle = "rgba(40,30,15,.25)"; c.beginPath(); c.ellipse(35, 62, 30, 4, 0, 0, 7); c.fill();
        c.fillStyle = "#8a6a44"; c.fillRect(6, 38, 58, 6); c.fillStyle = "#6a4c2c"; c.fillRect(8, 44, 3, 18); c.fillRect(59, 44, 3, 18);
        c.fillStyle = "#555"; c.beginPath(); c.ellipse(22, 36, 14, 5, 0, 0, 7); c.fill(); c.fillStyle = "#777"; c.beginPath(); c.moveTo(8, 36); c.lineTo(10, 24); c.quadraticCurveTo(22, 20, 34, 24); c.lineTo(36, 36); c.fill(); c.fillStyle = "#e9e2d0"; c.beginPath(); c.ellipse(22, 24, 12, 3, 0, 0, 7); c.fill();
        [[46, "#e9e2d0"], [54, "#f2c07a"]].forEach(function (q) { c.fillStyle = q[1]; c.beginPath(); c.ellipse(q[0], 36, 5, 2, 0, 0, 7); c.fill(); });
        c.fillStyle = "#c0392b"; c.fillRect(2, 8, 66, 5); c.fillStyle = "#f6dd96"; c.font = "700 6px serif"; c.textAlign = "center"; c.fillText("PHỞ · BÚN", 35, 12.4);
        c.fillStyle = "#6a4a2a"; c.fillRect(2, 8, 2, 54); c.fillRect(66, 8, 2, 54);
      }
      return (SP[key] = { c: B.c, w: w, h: h, ax: ax, ay: ay });
    }
    function bakeTrees() {
      TREES = []; var R = rng(23), n = Math.round(W / 17 + 6);
      function free(x, y) { if (Math.abs(y - SY) < 46 || ANCH.ex.some(function (e) { return x > e[0] && x < e[2] && y > e[1] && y < e[3]; })) return false; return houses.every(function (h) { return Math.abs(x - h.x) > 70 * h.k + 36 || y < h.y - 100 * h.k - 22 || y > h.y + 54 * h.k + 78; }); }
      TREES.push({ t: "da", sd: 1, x: ANCH.ban[0], y: ANCH.ban[1], s: Math.max(.8, S) * 1.05, big: 1 });
      for (var i = 0; i < n * 3 && TREES.length < n; i++) { var x = R() * W, y = HZ + H * .2 + R() * (H - HZ - H * .22); if (!free(x, y)) continue; var kind = R(), t = kind < .26 ? "tre" : kind < .5 ? "cau" : kind < .62 ? "chuoi" : "da"; var depth = .5 + .6 * (y - HZ) / (H - HZ); TREES.push({ t: t, sd: 1 + Math.floor(R() * 4), x: x, y: y, s: depth * (t === "da" ? .36 : .62) * Math.max(.7, S) }); }
      for (var j = 0; j < 8; j++) TREES.push({ t: "tre", sd: 1 + j % 4, x: R() * W, y: HZ + H * .185 + R() * 6, s: .5 * Math.max(.7, S) });
      // rặng tre: dọc bờ sông, hai bên cổng làng, cuối làng
      for (var bx = 40; bx < W; bx += 210 + R() * 90) { if (bx > W - 640 && bx < W - 20) continue; for (var bj = 0; bj < 3; bj++) TREES.push({ t: "tre", sd: 1 + (bj + Math.round(bx)) % 4, x: bx + bj * 20 - 20, y: H * .515 + R() * 8, s: .95 + R() * .3 }); }
      [[16, SY - 62], [18, SY + 72], [W - 24, SY - 70], [W - 30, SY + 66], [W - 66, SY + 158], [24, H - 14], [W - 24, H - 10]].forEach(function (q, qi) { for (var bj = 0; bj < 3; bj++) TREES.push({ t: "tre", sd: 1 + (qi + bj) % 4, x: q[0] + bj * 17 - 17, y: q[1] + (bj % 2) * 5, s: 1 + (bj % 2) * .15 }); });
    }
    var CL = [[.12, .1, 1], [.5, .06, .7], [.82, .14, 1.2]], BR = [[.1, .12], [.4, .08], [.7, .16]];

    // ---- đời sống: người đội nón lá, trẻ con nô đùa thả diều, chó, gà, trâu
    var LIFE = null, LK = "", WX = "clear", RAIN = [], HIT = [], BUB = null;
    var SAY = { p: [["Chào con cháu họ Tống!", "Hello, family!", "你好，族人！"], ["Hôm nay trời đẹp, ra đồng thôi.", "Lovely day to head out to the fields.", "天气真好，下地去！"], ["Về thăm làng nhé!", "Come visit the village!", "常回家看看！"]], c: [["Cục tác, cục tác!", "Cluck cluck!", "咯咯哒！"]], d: [["Gâu gâu!", "Woof woof!", "汪汪！"]], k: [["Thả diều thôi!", "Let's fly the kite!", "放风筝啦！"], ["Đuổi bắt nào!", "Tag, you're it!", "来捉迷藏！"]], b: [["Ùm ò…", "Moo…", "哞…"]] };
    function hit(kind, x, y, f) { HIT.push([kind, x, y, f]); }
    function bez(i, t) { var h = houses[i + 1], h0 = houses[0], y = SY + (i % 2 ? 9 : -7); var x0 = 96; return [x0 + (h.x - x0) * t, y + Math.sin(((x0 + (h.x - x0) * t)) / 190) * 7]; }
    function buildLife() {
      var r = rng(hash("life" + houses.length)), n = houses.length - 1; LIFE = { w: [], c: [], d: [], k: [], b: 1, rw: [] };
      if (n < 1) return; var cols = ["#9a4a36", "#3b6f78", "#a8802e", "#6b4a80", "#4a7a45", "#b05a44"];
      LIFE.rw = []; for (var ri = 0; ri < 2; ri++) LIFE.rw.push({ ln: ri ? 1 : -1, t: r() * 2, sp: .012 + r() * .01, col: cols[(ri + 1) % cols.length], ph: r() * 6, basket: ri % 2 === 0 });
      LIFE.sw = [];
      LIFE.fw = []; var nfw = Math.max(5, Math.round(W / 170)); for (var fi = 0; fi < nfw; fi++) { var fx0 = W * (fi + .5) / nfw + (r() - .5) * 40; LIFE.fw.push({ x: fx0, y: HZ + H * (.052 + r() * .04), rx: (26 + r() * 30) * S, t: r() * 2, sp: .016 + r() * .008, col: cols[(fi + 1) % cols.length], ph: r() * 6, basket: fi % 3 === 0 }); }
      var okp = []; for (var pi = 0; pi < n; pi++) { var a1 = bez(pi, .2), a2 = bez(pi, .8); if (Math.hypot(a1[0] - a2[0], a1[1] - a2[1]) > 70 * S) okp.push(pi); }
      for (var i = 0; okp.length && i < Math.min(4, okp.length * 3); i++) LIFE.w.push({ path: okp[i % okp.length], t: r() * 2, sp: .011 + r() * .012, col: cols[i % cols.length], ph: r() * 6, basket: r() < .4 });
      for (var j = 0; j < Math.min(9, houses.length * 2); j++) { var h = houses[1 + (j * 2) % Math.max(1, houses.length - 1)] || houses[0]; var up = h.y < SY; LIFE.c.push({ x0: h.x + (r() < .5 ? -1 : 1) * (26 + r() * 22) * Math.max(.6, h.k), y0: up ? SY - 14 : SY + 18, ph: r() * 9, sp: .25 + r() * .4, col: r() < .5 ? "#b0682e" : "#efe4cc", wing: r() < .5 ? "#8a4a1e" : "#cdbf9f" }); }
      var ka = ANCH.ka; LIFE.ka = ka; LIFE.d.push({ cx: ANCH.da[0][0], cy: ANCH.da[0][1], rx: 46, ry: 3, sp: .3, col: "#a8763e", ph: 1 }, { cx: ANCH.da[1][0], cy: ANCH.da[1][1], rx: 40, ry: 3, sp: .4, col: "#e8dec8", ph: 2.4, spot: 1 });
      for (var q = 0; q < 4; q++) LIFE.k.push({ ph: q * 1.7, col: cols[(q + 2) % cols.length], r: 22 + q * 4, sp: .9 + q * .18, boy: q % 2 });
    }
    function pauseWalk(t, Lw, v, pz, off) { var wk = Lw / v, T = 2 * (wk + pz), u = (t + off) % T; if (u < wk) return { x: u * v, d: 1, wt: u }; if (u < wk + pz) return { x: Lw, d: 1, wt: wk }; if (u < 2 * wk + pz) return { x: Lw - (u - wk - pz) * v, d: -1, wt: u }; return { x: 0, d: -1, wt: 2 * wk + pz }; }
    function drawSeated(c, x, y, f, col, ph, t0, d) {
      c.save(); c.translate(x, y); c.lineCap = "round"; c.fillStyle = "rgba(0,0,0,.22)"; c.beginPath(); c.ellipse(0, 0, 6 * f, 2 * f, 0, 0, 7); c.fill();
      c.fillStyle = "#c0392b"; c.fillRect(-4 * f, -4.2 * f, 8 * f, 4.2 * f);
      c.strokeStyle = "#e9e2d0"; c.lineWidth = 2 * f; c.beginPath(); c.moveTo(-1 * f, -5.6 * f); c.lineTo(d * 5 * f, -7 * f); c.lineTo(d * 5 * f, -.8 * f); c.stroke();
      c.fillStyle = col; c.beginPath(); c.moveTo(-3 * f, -15 * f); c.lineTo(3 * f, -15 * f); c.lineTo(4 * f, -5.6 * f); c.lineTo(-4 * f, -5.6 * f); c.closePath(); c.fill();
      var up = Math.max(0, Math.sin(t0 * 1.7 + ph)), hx = d * (6 - up * 2.5) * f, hy = (-9.5 - up * 5.5) * f; c.strokeStyle = col; c.lineWidth = 1.7 * f; c.beginPath(); c.moveTo(d * 2.5 * f, -14 * f); c.lineTo(hx, hy); c.stroke();
      c.fillStyle = "#f4efe2"; c.beginPath(); c.ellipse(hx, hy + .6 * f, 2.2 * f, 1.4 * f, 0, 0, 7); c.fill(); c.fillStyle = "#d9904a"; c.beginPath(); c.ellipse(hx, hy - .2 * f, 1.8 * f, .7 * f, 0, 0, 7); c.fill();
      c.fillStyle = "#e8c19a"; c.beginPath(); c.ellipse(d * .6 * f, -18.2 * f, 2.7 * f, 3 * f, 0, 0, 7); c.fill(); c.fillStyle = "#e8d9a6"; c.strokeStyle = "#9a7e44"; c.lineWidth = .7 * f; c.beginPath(); c.moveTo(-8 * f, -18.8 * f); c.lineTo(0, -26.4 * f); c.lineTo(8 * f, -18.8 * f); c.quadraticCurveTo(0, -17 * f, -8 * f, -18.8 * f); c.fill(); c.stroke();
      c.restore();
    }
    function drawPerson(c, x, y, f, w, t0) {
      var wk = Math.sin(t0 * 5 + w.ph), sw = wk * 2.4 * f, bob = Math.abs(wk) * .5 * f, d = w.dir; c.save(); c.translate(x, y); c.lineCap = "round"; c.lineJoin = "round";
      c.fillStyle = "rgba(0,0,0,.24)"; c.beginPath(); c.ellipse(0, 0, 6 * f, 2 * f, 0, 0, 6.3); c.fill();
      c.strokeStyle = "#e9e2d0"; c.lineWidth = 2.1 * f; c.beginPath(); c.moveTo(-1.3 * f, -9 * f - bob); c.lineTo(-1.3 * f + sw, -.5 * f); c.moveTo(1.3 * f, -9 * f - bob); c.lineTo(1.3 * f - sw, -.5 * f); c.stroke();
      c.fillStyle = "#3a2a1c"; c.beginPath(); c.ellipse(-1.3 * f + sw + d * f, 0, 1.6 * f, .8 * f, 0, 0, 6.3); c.ellipse(1.3 * f - sw + d * f, 0, 1.6 * f, .8 * f, 0, 0, 6.3); c.fill();
      c.fillStyle = w.col; c.strokeStyle = "rgba(30,15,5,.55)"; c.lineWidth = .7 * f; c.beginPath(); c.moveTo(-3.2 * f, -19 * f - bob); c.lineTo(3.2 * f, -19 * f - bob); c.lineTo(4.4 * f, -8 * f - bob); c.lineTo(.4 * f, -6.4 * f - bob); c.lineTo(-4.4 * f, -8 * f - bob); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = "rgba(255,255,255,.28)"; c.lineWidth = .7 * f; c.beginPath(); c.moveTo(-1 * f, -18 * f - bob); c.lineTo(-1.6 * f, -9 * f - bob); c.stroke();
      c.strokeStyle = w.col; c.lineWidth = 1.7 * f; c.beginPath(); c.moveTo(-3 * f, -18 * f - bob); c.lineTo(-3.8 * f - sw * .4, -12 * f - bob); c.moveTo(3 * f, -18 * f - bob); c.lineTo(3.8 * f + sw * .4, -12 * f - bob); c.stroke();
      if (w.basket) { c.strokeStyle = "#6a4a22"; c.lineWidth = 1 * f; c.beginPath(); c.moveTo(-7 * f, -20 * f - bob); c.lineTo(7 * f, -20 * f - bob); c.stroke(); c.fillStyle = "#b8924e"; c.strokeStyle = "#7a5a2a"; c.lineWidth = .6 * f; [-7, 7].forEach(function (bx) { c.beginPath(); c.ellipse(bx * f, (-15.5 - Math.sin(t0 * 5 + w.ph + bx) * .5) * f - bob, 2.8 * f, 2.2 * f, 0, 0, 6.3); c.fill(); c.stroke(); }); }
      var hy = -21.8 * f - bob, fx = d * .5 * f; c.fillStyle = "#2b1d14"; c.beginPath(); c.ellipse(-d * .6 * f, hy + .2 * f, 3.1 * f, 3.4 * f, 0, 0, 6.3); c.fill(); c.fillStyle = "#e8c19a"; c.strokeStyle = "rgba(90,50,20,.5)"; c.lineWidth = .5 * f; c.beginPath(); c.ellipse(fx * .4, hy + .6 * f, 2.7 * f, 3 * f, 0, 0, 6.3); c.fill(); c.stroke();
      c.fillStyle = "#e8c19a"; c.beginPath(); c.ellipse(-d * 1.5 * f + fx * .4, hy + 1 * f, .7 * f, 1 * f, 0, 0, 6.3); c.fill();
      c.fillStyle = "#1a120c"; c.beginPath(); c.ellipse(fx + .1 * f, hy + .3 * f, .38 * f, .55 * f, 0, 0, 6.3); c.ellipse(fx + 1.5 * f * d + .1 * f, hy + .3 * f, .38 * f, .55 * f, 0, 0, 6.3); c.fill();
      c.fillStyle = "rgba(235,120,110,.55)"; c.beginPath(); c.arc(fx + .4 * f, hy + 1.6 * f, .6 * f, 0, 6.3); c.arc(fx + 1.8 * f * d, hy + 1.6 * f, .6 * f, 0, 6.3); c.fill();
      c.strokeStyle = "#8a3a2a"; c.lineWidth = .45 * f; c.beginPath(); c.arc(fx + .9 * f * d, hy + 1.7 * f, .7 * f, .2, 2.9); c.stroke();
      c.fillStyle = "#e8d9a6"; c.strokeStyle = "#9a7e44"; c.lineWidth = .7 * f; c.beginPath(); c.moveTo(-8 * f, -22.4 * f - bob); c.lineTo(0, -30 * f - bob); c.lineTo(8 * f, -22.4 * f - bob); c.quadraticCurveTo(0, -20.6 * f - bob, -8 * f, -22.4 * f - bob); c.fill(); c.stroke();
      c.strokeStyle = "rgba(120,92,40,.5)"; c.lineWidth = .5 * f; c.beginPath(); c.moveTo(0, -30 * f - bob); c.lineTo(-3.5 * f, -21.6 * f - bob); c.moveTo(0, -30 * f - bob); c.lineTo(3.5 * f, -21.6 * f - bob); c.stroke();
      c.restore();
    }
    function drawKid(c, x, y, f, k, t0, face) {
      var run = Math.sin(t0 * 9 + k.ph), jump = Math.max(0, Math.sin(t0 * 2.6 + k.ph * 2)) * 2.5 * f; c.save(); c.translate(x, y); c.lineCap = "round";
      c.fillStyle = "rgba(0,0,0,.2)"; c.beginPath(); c.ellipse(0, 0, 4.2 * f, 1.5 * f, 0, 0, 6.3); c.fill(); c.translate(0, -jump);
      c.strokeStyle = k.boy ? "#5a4a3a" : "#e6dcc6"; c.lineWidth = 1.6 * f; c.beginPath(); c.moveTo(-1 * f, -5.5 * f); c.lineTo(-1 * f + run * 2 * f, 0); c.moveTo(1 * f, -5.5 * f); c.lineTo(1 * f - run * 2 * f, 0); c.stroke();
      c.fillStyle = k.col; c.beginPath(); c.moveTo(-2.6 * f, -12 * f); c.lineTo(2.6 * f, -12 * f); c.lineTo(3.2 * f, -5.2 * f); c.lineTo(-3.2 * f, -5.2 * f); c.closePath(); c.fill();
      c.strokeStyle = k.col; c.lineWidth = 1.3 * f; c.beginPath(); c.moveTo(-2.5 * f, -11 * f); c.lineTo(-4.4 * f, (-14 - Math.abs(run) * 3) * f); c.moveTo(2.5 * f, -11 * f); c.lineTo(4.4 * f, (-14 - Math.abs(run) * 3) * f); c.stroke();
      c.fillStyle = "#e3b88e"; c.beginPath(); c.arc(0, -14.2 * f, 2.4 * f, 0, 6.3); c.fill();
      c.fillStyle = "#2a1c12"; c.beginPath(); c.arc(0, -15.2 * f, 2.5 * f, 3.3, 6.2); c.fill();
      c.restore();
    }
    function drawHen(c, x, y, f, k, t0) {
      var pk = Math.max(0, Math.sin(t0 * 2.2 + k.ph * 3)) > .6 ? 1 : 0, dh = pk * 3.4 * f; c.save(); c.translate(x, y); c.lineCap = "round";
      c.fillStyle = "rgba(0,0,0,.2)"; c.beginPath(); c.ellipse(0, 0, 5.5 * f, 1.8 * f, 0, 0, 6.3); c.fill();
      c.strokeStyle = "#d29a30"; c.lineWidth = .9 * f; c.beginPath(); c.moveTo(-.8 * f, -2.5 * f); c.lineTo(-.8 * f, 0); c.moveTo(1.6 * f, -2.5 * f); c.lineTo(1.6 * f, 0); c.stroke();
      c.strokeStyle = k.wing; c.lineWidth = 1.5 * f; [[-4.5, -6.5, -7.6, -9.6], [-4.2, -5, -8, -7], [-4.4, -4, -7.8, -4.4]].forEach(function (q) { c.beginPath(); c.moveTo(q[0] * f, q[1] * f); c.quadraticCurveTo((q[0] - 1.5) * f, (q[1] - 2) * f, q[2] * f, q[3] * f); c.stroke(); });
      c.fillStyle = k.col; c.strokeStyle = "rgba(60,30,10,.45)"; c.lineWidth = .6 * f; c.beginPath(); c.ellipse(0, -4.6 * f, 4.8 * f, 3.4 * f, -.1, 0, 6.3); c.fill(); c.stroke();
      c.fillStyle = k.wing; c.beginPath(); c.ellipse(-.6 * f, -4.4 * f, 2.8 * f, 1.7 * f, -.2, 0, 6.3); c.fill();
      c.fillStyle = k.col; c.beginPath(); c.moveTo(2.4 * f, -6 * f); c.lineTo(3.6 * f, (-9.4 + dh / f) * f); c.lineTo(5.2 * f, (-8.6 + dh / f) * f); c.lineTo(4.6 * f, -5.4 * f); c.closePath(); c.fill();
      c.beginPath(); c.arc(4.2 * f, (-9.4 * f + dh) / f * f, 1.8 * f, 0, 6.3); c.fill();
      c.fillStyle = "#d63a1c"; c.beginPath(); c.arc(4 * f, (-11.2 * f + dh) / f * f, .9 * f, 0, 6.3); c.arc(4.9 * f, (-11 * f + dh) / f * f, .7 * f, 0, 6.3); c.fill(); c.beginPath(); c.ellipse(4.9 * f, (-7.8 * f + dh) / f * f, .6 * f, 1 * f, 0, 0, 6.3); c.fill();
      c.fillStyle = "#e8a828"; c.beginPath(); c.moveTo(5.8 * f, (-9.6 * f + dh) / f * f); c.lineTo(7.5 * f, (-9 * f + dh) / f * f); c.lineTo(5.8 * f, (-8.6 * f + dh) / f * f); c.fill();
      c.fillStyle = "#111"; c.beginPath(); c.arc(4.9 * f, (-9.8 * f + dh) / f * f, .35 * f, 0, 6.3); c.fill();
      c.restore();
    }
    function drawDog(c, x, y, f, d, t0, face) {
      var run = Math.sin(t0 * 8 + d.ph), wag = Math.sin(t0 * 12 + d.ph) * 2.2 * f, base = d.col, dk = d.spot ? "#7a6a58" : "#7a4a22", lt = d.spot ? "#f6f0e2" : "#e9c48c"; c.save(); c.translate(x, y); c.scale(face, 1); c.lineCap = "round"; c.lineJoin = "round";
      c.fillStyle = "rgba(0,0,0,.22)"; c.beginPath(); c.ellipse(0, 0, 9 * f, 2.4 * f, 0, 0, 6.3); c.fill();
      [[-6, run, 1], [4, -run, 1], [-3.2, -run, 0], [6.6, run, 0]].forEach(function (q) { var fx = (q[0] + q[1] * 1.7) * f; c.strokeStyle = q[2] ? dk : base; c.lineWidth = 2.1 * f; c.beginPath(); c.moveTo(q[0] * f, -5 * f); c.lineTo(fx, -.6 * f); c.stroke(); c.fillStyle = "#f4ecdc"; c.beginPath(); c.ellipse(fx + .5 * f, -.5 * f, 1.5 * f, .9 * f, 0, 0, 6.3); c.fill(); });
      c.strokeStyle = base; c.lineWidth = 1.7 * f; c.beginPath(); c.moveTo(-8 * f, -8 * f); c.quadraticCurveTo(-12 * f, -11 * f + wag * .4, -11 * f + wag * .5, -15 * f); c.stroke();
      var bg = c.createLinearGradient(0, -11 * f, 0, -3 * f); bg.addColorStop(0, base); bg.addColorStop(1, dk); c.fillStyle = bg; c.strokeStyle = "rgba(50,28,10,.5)"; c.lineWidth = .6 * f; c.beginPath(); c.ellipse(0, -7 * f, 8.4 * f, 4 * f, -.04, 0, 6.3); c.fill(); c.stroke();
      c.fillStyle = lt; c.beginPath(); c.ellipse(5 * f, -5.4 * f, 3.4 * f, 2.4 * f, .3, 0, 6.3); c.fill();
      if (d.spot) { c.fillStyle = "#6b5a46"; c.beginPath(); c.ellipse(-2.4 * f, -8.6 * f, 3 * f, 1.8 * f, .2, 0, 6.3); c.fill(); }
      c.fillStyle = base; c.beginPath(); c.moveTo(5 * f, -9 * f); c.lineTo(8 * f, -13.4 * f); c.lineTo(11 * f, -11 * f); c.lineTo(8 * f, -6 * f); c.closePath(); c.fill();
      c.strokeStyle = "#c0272d"; c.lineWidth = 1 * f; c.beginPath(); c.moveTo(6.4 * f, -9.4 * f); c.lineTo(8.2 * f, -7 * f); c.stroke();
      c.fillStyle = base; c.strokeStyle = "rgba(50,28,10,.5)"; c.lineWidth = .6 * f; c.beginPath(); c.ellipse(10 * f, -12.6 * f, 3.5 * f, 3 * f, .1, 0, 6.3); c.fill(); c.stroke();
      c.fillStyle = lt; c.beginPath(); c.ellipse(13 * f, -11.4 * f, 2.6 * f, 1.8 * f, .15, 0, 6.3); c.fill();
      c.fillStyle = "#1a1210"; c.beginPath(); c.ellipse(15 * f, -12.2 * f, .8 * f, .6 * f, 0, 0, 6.3); c.fill();
      c.fillStyle = dk; c.beginPath(); c.moveTo(8.2 * f, -15 * f); c.lineTo(6.2 * f, -11.4 * f); c.lineTo(9 * f, -11.6 * f); c.closePath(); c.fill();
      c.fillStyle = "#1a1210"; c.beginPath(); c.arc(11 * f, -13.4 * f, .75 * f, 0, 6.3); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(11.2 * f, -13.6 * f, .28 * f, 0, 6.3); c.fill();
      c.strokeStyle = "#9a3a2a"; c.lineWidth = .4 * f; c.beginPath(); c.moveTo(14 * f, -10.4 * f); c.quadraticCurveTo(12.6 * f, -9.8 * f, 11.4 * f, -10.4 * f); c.stroke();
      c.restore();
    }
    function drawKite(c, x, y, f, t0) {
      c.save(); c.translate(x, y); var sw = Math.sin(t0 * 1.3) * 3 * f; c.rotate(Math.sin(t0 * .9) * .12);
      c.fillStyle = "#d9442a"; c.strokeStyle = "#7a1d10"; c.lineWidth = .7 * f; c.beginPath(); c.moveTo(0, -11 * f); c.lineTo(6 * f, -1 * f); c.lineTo(0, 11 * f); c.lineTo(-6 * f, -1 * f); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = "#f2c230"; c.beginPath(); c.moveTo(0, -11 * f); c.lineTo(6 * f, -1 * f); c.lineTo(0, -1 * f); c.closePath(); c.fill();
      c.strokeStyle = "rgba(100,40,20,.7)"; c.beginPath(); c.moveTo(0, -11 * f); c.lineTo(0, 11 * f); c.moveTo(-6 * f, -1 * f); c.lineTo(6 * f, -1 * f); c.stroke();
      c.strokeStyle = "#d9442a"; c.lineWidth = 1 * f; c.beginPath(); c.moveTo(0, 11 * f); c.bezierCurveTo(sw, 17 * f, -sw, 22 * f, sw * .6, 28 * f); c.stroke();
      c.restore();
    }
    function drawBuffalo(c, x, y, f, t0) {
      var gz = .5 + .5 * Math.sin(t0 * .45), gz2 = gz * gz * (3 - 2 * gz), th = .1 + gz2 * .72, tail = Math.sin(t0 * 2) * 3 * f, chew = Math.sin(t0 * 6) * .35 * f; c.save(); c.translate(x, y); c.lineCap = "round"; c.lineJoin = "round";
      c.fillStyle = "rgba(0,0,0,.26)"; c.beginPath(); c.ellipse(-2 * f, 0, 26 * f, 5 * f, 0, 0, 6.3); c.fill();
      var ink = "rgba(20,14,10,.7)";
      function leg(lx, far, hind) {
        c.fillStyle = far ? "#2b2623" : "#3c3631"; c.strokeStyle = ink; c.lineWidth = .6 * f; c.beginPath();
        if (hind) { c.moveTo((lx - 5) * f, -17 * f); c.quadraticCurveTo((lx - 7.5) * f, -9 * f, (lx - 3) * f, -5 * f); c.lineTo((lx - 3) * f, -1.5 * f); c.lineTo((lx + 2.6) * f, -1.5 * f); c.lineTo((lx + 2.4) * f, -6 * f); c.quadraticCurveTo((lx + 3.6) * f, -10 * f, (lx + 4.6) * f, -17 * f); }
        else { c.moveTo((lx - 4.2) * f, -17 * f); c.lineTo((lx - 3 * 1) * f, -5 * f); c.lineTo((lx - 3) * f, -1.5 * f); c.lineTo((lx + 2.8) * f, -1.5 * f); c.lineTo((lx + 2.6) * f, -5 * f); c.lineTo((lx + 4.4) * f, -17 * f); }
        c.closePath(); c.fill(); c.stroke();
        c.fillStyle = far ? "#7d7568" : "#9a9083"; c.fillRect((lx - 3) * f, -5.4 * f, 5.8 * f, 2.3 * f);
        c.fillStyle = "#15110e"; c.beginPath(); c.moveTo((lx - 3.3) * f, -1.7 * f); c.lineTo((lx + 3.1) * f, -1.7 * f); c.lineTo((lx + 3.6) * f, 0); c.lineTo((lx - 3.6) * f, 0); c.closePath(); c.fill();
      }
      leg(-18, 1, 1); leg(12, 1, 0);
      var bg = c.createLinearGradient(0, -30 * f, 0, -9 * f); bg.addColorStop(0, "#756c63"); bg.addColorStop(.45, "#514a44"); bg.addColorStop(1, "#2d2825");
      c.fillStyle = bg; c.strokeStyle = ink; c.lineWidth = .8 * f; c.beginPath();
      c.moveTo(-24 * f, -18 * f); c.bezierCurveTo(-25 * f, -25 * f, -17 * f, -27 * f, -9 * f, -26.5 * f); c.bezierCurveTo(-2 * f, -26 * f, 2 * f, -29 * f, 9 * f, -29.5 * f); c.bezierCurveTo(14 * f, -29.5 * f, 17 * f, -24 * f, 15 * f, -17 * f); c.bezierCurveTo(14 * f, -11 * f, 8 * f, -8.5 * f, 0, -8.5 * f); c.bezierCurveTo(-9 * f, -8.5 * f, -19 * f, -9.5 * f, -22 * f, -12 * f); c.bezierCurveTo(-24 * f, -14 * f, -24 * f, -16 * f, -24 * f, -18 * f); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = "rgba(255,255,255,.09)"; c.beginPath(); c.moveTo(-20 * f, -24 * f); c.bezierCurveTo(-10 * f, -27 * f, 2 * f, -28 * f, 10 * f, -27.6 * f); c.bezierCurveTo(0, -23 * f, -12 * f, -22 * f, -20 * f, -24 * f); c.fill();
      c.strokeStyle = "rgba(15,10,6,.28)"; c.lineWidth = .55 * f; for (var q = 0; q < 26; q++) { var hx = -21 + q * 1.35, hy = -23 + Math.sin(q * 1.7) * 2 + (q % 4) * 2.4; c.beginPath(); c.moveTo(hx * f, hy * f); c.quadraticCurveTo((hx - .4) * f, (hy + 1.3) * f, (hx - .9) * f, (hy + 2.8) * f); c.stroke(); }
      c.strokeStyle = "#3a332e"; c.lineWidth = 1.6 * f; c.beginPath(); c.moveTo(-23.5 * f, -19 * f); c.quadraticCurveTo(-27.5 * f, -13 * f + tail, -26 * f, -5 * f + tail); c.stroke();
      c.fillStyle = "#211c19"; c.beginPath(); c.ellipse(-26 * f, -3 * f + tail, 1.6 * f, 3.2 * f, .1, 0, 6.3); c.fill();
      leg(-12, 0, 1); leg(18, 0, 0);
      c.save(); c.translate(10 * f, -22 * f); c.rotate(th);
      var ng = c.createLinearGradient(0, -8 * f, 0, 9 * f); ng.addColorStop(0, "#615951"); ng.addColorStop(1, "#38322e"); c.fillStyle = ng; c.strokeStyle = ink; c.lineWidth = .7 * f;
      c.beginPath(); c.moveTo(-5 * f, -8 * f); c.quadraticCurveTo(5 * f, -8 * f, 14 * f, -5 * f); c.lineTo(14 * f, 6 * f); c.quadraticCurveTo(5 * f, 10 * f, -5 * f, 10 * f); c.closePath(); c.fill();
      c.strokeStyle = "rgba(225,220,208,.75)"; c.lineWidth = 1.3 * f; c.beginPath(); c.arc(6 * f, 9 * f, 7 * f, 3.9, 5.2); c.stroke();
      function horn(ox, oy, col, sc, rot) {
        c.save(); c.translate(ox * f, oy * f); c.rotate(rot - th * .8); c.scale(sc, sc); c.fillStyle = col; c.strokeStyle = "rgba(60,46,26,.8)"; c.lineWidth = .55 * f;
        c.beginPath(); c.moveTo(0, 1.6 * f); c.bezierCurveTo(-6 * f, 1.2 * f, -12 * f, 1 * f, -16 * f, -2.4 * f); c.bezierCurveTo(-18.4 * f, -4.4 * f, -19.4 * f, -7 * f, -19 * f, -9.4 * f); c.bezierCurveTo(-17.4 * f, -7 * f, -15 * f, -5 * f, -12 * f, -3.8 * f); c.bezierCurveTo(-8 * f, -2.6 * f, -3 * f, -2.4 * f, 0, -1.8 * f); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = "rgba(70,56,34,.4)"; c.lineWidth = .4 * f; for (var h = 1; h < 5; h++) { var hx = -3 * h, hy = -.4 * h - (h > 2 ? (h - 2) * 1.6 : 0); c.beginPath(); c.moveTo((hx + .3) * f, (hy + 1.4) * f); c.lineTo((hx - .3) * f, (hy - 1.6) * f); c.stroke(); }
        c.fillStyle = "#3d3426"; c.beginPath(); c.ellipse(-19 * f, -9 * f, .5 * f, 1 * f, .3, 0, 6.3); c.fill(); c.restore();
      }
      horn(11.5, -7.2, "#8f846c", .86, .98);
      var hg = c.createLinearGradient(11 * f, -6 * f, 27 * f, 9 * f); hg.addColorStop(0, "#655d54"); hg.addColorStop(1, "#3e3833"); c.fillStyle = hg; c.strokeStyle = ink; c.lineWidth = .7 * f;
      c.beginPath(); c.moveTo(10 * f, -5.5 * f); c.bezierCurveTo(15 * f, -8 * f, 21 * f, -5 * f, 25 * f, 1.5 * f); c.bezierCurveTo(28.5 * f, 6 * f, 28 * f, 10.5 * f, 24 * f, 11 * f + chew); c.bezierCurveTo(19 * f, 11.4 * f, 14 * f, 9 * f, 11.4 * f, 6 * f); c.bezierCurveTo(9.5 * f, 3 * f, 9 * f, -2 * f, 10 * f, -5.5 * f); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = "#8a7d70"; c.strokeStyle = "rgba(18,12,8,.5)"; c.lineWidth = .5 * f; c.beginPath(); c.ellipse(25.2 * f, 7.6 * f + chew * .5, 4.2 * f, 3.8 * f, .45, 0, 6.3); c.fill(); c.stroke();
      c.fillStyle = "#14100d"; c.beginPath(); c.ellipse(27 * f, 6.2 * f, .75 * f, 1.15 * f, .5, 0, 6.3); c.fill();
      c.strokeStyle = "rgba(20,14,10,.6)"; c.lineWidth = .5 * f; c.beginPath(); c.moveTo(22.2 * f, 10 * f); c.quadraticCurveTo(25 * f, 11 * f + chew, 28 * f, 9.6 * f); c.stroke();
      c.fillStyle = "#efe6d0"; c.beginPath(); c.ellipse(17.4 * f, .4 * f, 1.8 * f, 1.4 * f, .25, 0, 6.3); c.fill(); c.fillStyle = "#17120f"; c.beginPath(); c.ellipse(17.8 * f, .5 * f, 1.15 * f, 1.15 * f, 0, 0, 6.3); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(18.2 * f, .1 * f, .35 * f, 0, 6.3); c.fill();
      c.fillStyle = "#4a423b"; c.strokeStyle = ink; c.lineWidth = .6 * f; c.beginPath(); c.moveTo(11.6 * f, -3.2 * f); c.bezierCurveTo(7 * f, -6.4 * f, 1.4 * f, -5.6 * f, -1 * f, -2.4 * f); c.bezierCurveTo(3 * f, -.6 * f, 8 * f, 0, 11.8 * f, .2 * f); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = "rgba(190,140,120,.5)"; c.beginPath(); c.moveTo(10 * f, -2.8 * f); c.quadraticCurveTo(5 * f, -4.2 * f, 2 * f, -2.6 * f); c.quadraticCurveTo(6 * f, -1.4 * f, 10 * f, -1 * f); c.closePath(); c.fill();
      horn(14, -4.2, "#efe6cc", 1.08, .2);
      c.restore(); c.restore();
    }
    function nearHouse(x, y, m) { m = m || 0; return houses.some(function (h) { return Math.abs(x - h.x) < 64 * h.k * S + m && y > h.y - 56 * h.k * S - 85 * S - m && y < h.y + 54 * h.k * S + m; }); }
    function hitsHouse(x, y, hgt) { return nearHouse(x, y, 8 * S) || nearHouse(x, y - hgt, 8 * S) || nearHouse(x, y - hgt / 2, 8 * S); }
    function pickAnchor(rx, ry, taken, side) {
      var best = null, bs = -1, gx, gy, i, y0 = side ? H * .57 : H * .5, y1 = side ? H * .8 : H * .93; for (gx = rx + 8; gx < W - rx - 8; gx += 14) for (gy = y0; gy < y1; gy += 12) {
        if (side < 0 && gx > W * .34) continue; if (side > 0 && gx < W * .66) continue;
        var ok = true; for (i = 0; i < 16 && ok; i++) { var an = i / 16 * 6.283; if (nearHouse(gx + Math.cos(an) * rx, gy + Math.sin(an) * ry, 14 * S)) ok = false; }
        taken.forEach(function (t) { if (Math.hypot((gx - t[0]) / (rx + t[2]), (gy - t[1]) / (ry + t[3] + 20)) < 1.2) ok = false; }); if (!ok) continue;
        var sc = side ? gy / H * .3 + Math.abs(gx - W / 2) / W : gy / H + Math.min(gx, W - gx) / W * .6; if (sc > bs) { bs = sc; best = [gx, gy]; } }
      return best || [W * (taken.length ? .8 : .18), H * .86];
    }

    function lifeItems(t0, items) {
      var key = W + "x" + houses.length; if (!LIFE || LK !== key) { LK = key; buildLife(); }
      HIT.length = 0; var f = Math.max(.75, S) * 1.95, al = Math.max(0, 1 - NF * 8), rain = WX === "rain";
      var bx = ANCH.bu[0] + Math.sin(t0 * .04) * 10, by = ANCH.bu[1]; hit("b", bx, by - 12 * f, f * 14); items.push({ y: by, f: function () { drawBuffalo(ctx, bx, by, f * 1.05, t0); } });
      if (al <= .02 || (!LIFE.w.length && !LIFE.c.length)) return; if (rain) al *= .0;
      if (al <= 0) return;
      LIFE.w.forEach(function (w) { var u = (w.t + t0 * w.sp) % 2, tt = .24 + .52 * (u > 1 ? 2 - u : u), d = u > 1 ? -1 : 1, q = bez(w.path, tt); hit("p", q[0], q[1] - 12 * f, f * 9); items.push({ y: q[1], f: function () { ctx.globalAlpha = al; drawPerson(ctx, q[0], q[1], f, { col: w.col, ph: w.ph, basket: w.basket, dir: d }, t0); ctx.globalAlpha = 1; } }); });
      LIFE.c.forEach(function (k) { var x = k.x0 + Math.sin(t0 * k.sp + k.ph) * 16, y = k.y0 + Math.cos(t0 * k.sp * .7 + k.ph) * 2; hit("c", x, y - 5 * f, f * 8); items.push({ y: y, f: function () { ctx.globalAlpha = al; drawHen(ctx, x, y, f, k, t0); ctx.globalAlpha = 1; } }); });
      if (ROAD) LIFE.rw.forEach(function (w) { var u = (w.t + t0 * w.sp) % 2, tt = .08 + .72 * (u > 1 ? 2 - u : u), d = u > 1 ? -1 : 1, v = 1 - tt, q = [v * v * ROAD.x0 + 2 * v * tt * ROAD.mx + tt * tt * ROAD.x1, v * v * ROAD.y0 + 2 * v * tt * ROAD.my + tt * tt * ROAD.y1]; q[0] += (w.ln || 0) * 9 * S; if (hitsHouse(q[0], q[1], 60 * S)) return; hit("p", q[0], q[1] - 12 * f, f * 9); items.push({ y: q[1], f: function () { ctx.globalAlpha = al; drawPerson(ctx, q[0], q[1], f * (.8 + .35 * tt), { col: w.col, ph: w.ph, basket: w.basket, dir: d }, t0); ctx.globalAlpha = 1; } }); });
      (LIFE.sw || []).forEach(function (w) { var u = (w.t + t0 * w.sp) % 2, d = u > 1 ? -1 : 1, e = u > 1 ? 2 - u : u, qx = w.cx + (e * 2 - 1) * w.rx, qy = w.cy + (e * 2 - 1) * (w.dy || 0) / 2 + Math.sin(e * 6.3 + w.ph) * 3 * S; hit("p", qx, qy - 12 * f, f * 9); items.push({ y: qy, f: function () { ctx.globalAlpha = al; drawPerson(ctx, qx, qy, f * (.8 + .3 * qy / H), { col: w.col, ph: w.ph, basket: w.basket, dir: d }, t0); ctx.globalAlpha = 1; } }); });
      (LIFE.fw || []).forEach(function (w) { var u = (w.t + t0 * w.sp) % 2, d = u > 1 ? -1 : 1, e = u > 1 ? 2 - u : u, qx = w.x + (e * 2 - 1) * w.rx, qy = w.y; hit("p", qx, qy - 9 * f * .6, f * 6); items.push({ y: qy, f: function () { ctx.globalAlpha = al; drawPerson(ctx, qx, qy, f * .6, { col: w.col, ph: w.ph, basket: w.basket, dir: d }, t0); ctx.globalAlpha = 1; } }); });
      LIFE.d.forEach(function (d) { var a = t0 * d.sp + d.ph, x = d.cx + Math.cos(a) * d.rx * S, y = d.cy + Math.sin(a) * d.ry * S, face = -Math.sin(a) >= 0 ? 1 : -1; hit("d", x, y - 7 * f, f * 11); items.push({ y: y, f: function () { ctx.globalAlpha = al; drawDog(ctx, x, y, f * .85, d, t0, face); ctx.globalAlpha = 1; } }); });
      var ax = LIFE.ka[0], ay = LIFE.ka[1], k0 = null;
      LIFE.k.forEach(function (k, i) { var a = t0 * k.sp * .55 + k.ph, x = ax + Math.cos(a) * k.r * S * 1.1, y = ay + Math.sin(a * 1.3) * k.r * S * .5, face = -Math.sin(a) > 0 ? 1 : -1; if (!i) k0 = [x, y]; hit("k", x, y - 8 * f, f * 8); items.push({ y: y, f: function () { ctx.globalAlpha = al; drawKid(ctx, x, y, f * .95, k, t0, face); ctx.globalAlpha = 1; } }); });
      if (k0) { var kx = k0[0] + 18 * S + Math.sin(t0 * .7) * 8 * S, ky = k0[1] - H * .3 + Math.sin(t0 * 1.1) * 6 * S; items.push({ y: 1e5, f: function () { ctx.globalAlpha = al; ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(k0[0], k0[1] - 14 * f); ctx.quadraticCurveTo((k0[0] + kx) / 2 + 10 * S, (k0[1] + ky) / 2 + 20 * S, kx, ky + 10 * f * .6); ctx.stroke(); drawKite(ctx, kx, ky, f * .8, t0); ctx.globalAlpha = 1; } }); }
    }
    function weatherFx(t0) {
      if (WX === "clear") return;
      if (WX === "rain") {
        ctx.fillStyle = "rgba(50,65,85,.22)"; ctx.fillRect(0, 0, W, H);
        if (!RAIN.length) for (var i = 0; i < 170; i++) RAIN.push([Math.random(), Math.random(), .6 + Math.random() * .8]);
        ctx.strokeStyle = "rgba(210,225,240,.5)"; ctx.lineWidth = 1; ctx.beginPath();
        RAIN.forEach(function (r) { var x = ((r[0] * W - t0 * 90 * r[2]) % W + W) % W, y = ((r[1] * H + t0 * 520 * r[2]) % H); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 14 * r[2]); }); ctx.stroke();
      } else if (WX === "fog") {
        var fg = ctx.createLinearGradient(0, 0, 0, H); fg.addColorStop(0, "rgba(225,232,236,.55)"); fg.addColorStop(.5, "rgba(225,232,236,.36)"); fg.addColorStop(1, "rgba(225,232,236,.2)"); ctx.fillStyle = fg; ctx.fillRect(0, 0, W, H);
        for (var j = 0; j < 4; j++) { var yy = H * (.3 + j * .17), xx = ((t0 * (6 + j * 3) + j * 140) % (W + 400)) - 200, g2 = ctx.createRadialGradient(xx, yy, 0, xx, yy, 220); g2.addColorStop(0, "rgba(240,244,246,.4)"); g2.addColorStop(1, "rgba(240,244,246,0)"); ctx.fillStyle = g2; ctx.fillRect(xx - 220, yy - 120, 440, 240); }
      }
    }
    function draw(ts) {
      if (GEN !== ST.gen || !cv.isConnected) return;
      if (!RM && (document.hidden || ST.vis === false || (ST.lt && ts - ST.lt < (G.GP && G.GP.eco && G.GP.eco.on ? 90 : 30)))) { ST.raf = requestAnimationFrame(draw); return; } ST.lt = ts;
      NF += (NFT - NF) * .05; if (Math.abs(NFT - NF) < .002) NF = NFT;
      var t0 = ts / 1000; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H);
      if (!BG) { bakeBG(); bakeTrees(); }
      ctx.drawImage(BG.c, 0, 0, W, H);
      // mây trôi
      CL.forEach(function (q, i) { var cx = ((q[0] * W + t0 * (4 + i * 2)) % (W + 160)) - 80, cy = q[1] * H; for (var j = 0; j < 6; j++) { var g = ctx.createRadialGradient(cx + j * 16 * q[2], cy + (j % 2) * 5, 2, cx + j * 16 * q[2], cy + (j % 2) * 5, 26 * q[2]); g.addColorStop(0, "rgba(255,255,255,.8)"); g.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = g; ctx.fillRect(cx + j * 16 * q[2] - 30 * q[2], cy - 30 * q[2], 60 * q[2], 60 * q[2]); } });
      // chim bay
      ctx.strokeStyle = "rgba(40,40,50,.7)"; ctx.lineWidth = 1.2; BR.forEach(function (q, i) { var bx = ((q[0] * W + t0 * (14 + i * 3)) % (W + 40)) - 20, by = q[1] * H + Math.sin(t0 + i) * 6, fl = Math.sin(t0 * 8 + i) * 3; ctx.beginPath(); ctx.moveTo(bx - 6, by + fl); ctx.quadraticCurveTo(bx - 3, by - 3, bx, by); ctx.quadraticCurveTo(bx + 3, by - 3, bx + 6, by + fl); ctx.stroke(); });
      // lấp lánh mặt sông
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1; for (var w = 0; w < 10; w++) { var wx = ((w * 97 + t0 * 6) % W), wy = HZ + H * .12 + ((w * 37) % 10) * H * .003 * 3; ctx.globalAlpha = .3 + .5 * Math.abs(Math.sin(t0 * 2 + w)); ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 8, wy); ctx.stroke(); } ctx.globalAlpha = 1;
      var items = [];
      TREES.forEach(function (q) { items.push({ y: q.y, f: function () { var sp = treeSprite(q.t, q.sd, Math.max(.4, q.s)); var sw = Math.sin(t0 * 1.2 + q.x) * .012 * (q.t === "tre" ? 2 : 1); ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(sw); ctx.drawImage(sp.c, -sp.w / 2, -sp.h, sp.w, sp.h); ctx.restore(); } }); });
      var pf = Math.max(.75, S) * 1.7;
      var night = NFT >= .45, mk = WX === "rain" || night ? 0 : NFT >= .2 ? 1 : WX === "fog" ? 2 : 3;
      var selling = function (sd) { return mk === 3 || (mk === 2 && sd !== 2 && sd !== 5) || (mk === 1 && (sd === 0 || sd === 1 || sd === 6)); };
      PROPS.forEach(function (q) { items.push({ y: q.ys, f: function () { var sp = propSprite(q.k, q.sd || 0); ctx.drawImage(sp.c, q.x - sp.ax, q.y - sp.ay, sp.w, sp.h);
        if (q.k === "pho" && mk) for (var sm = 0; sm < 4; sm++) { var ph = (t0 * .35 + sm / 4) % 1, px = q.x - 13 + Math.sin(ph * 6 + sm) * 3, py = q.y - 40 - ph * 30, rr = 3 + ph * 7, sg = ctx.createRadialGradient(px, py, 0, px, py, rr); sg.addColorStop(0, "rgba(240,240,240," + .5 * (1 - ph) + ")"); sg.addColorStop(1, "rgba(240,240,240,0)"); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(px, py, rr, 0, 7); ctx.fill(); } } });
        if (q.st && !selling(q.sd)) items.push({ y: q.ys + .1, f: function () { ctx.fillStyle = "#6f6650"; ctx.beginPath(); ctx.moveTo(q.x - 24, q.y - 30); ctx.lineTo(q.x + 24, q.y - 30); ctx.lineTo(q.x + 31, q.y - 5); ctx.quadraticCurveTo(q.x, q.y + 1, q.x - 31, q.y - 5); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(45,35,20,.8)"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(q.x - 12, q.y - 30); ctx.lineTo(q.x - 17, q.y - 3); ctx.moveTo(q.x + 12, q.y - 30); ctx.lineTo(q.x + 17, q.y - 3); ctx.stroke(); } });
        if (q.st && selling(q.sd)) items.push({ y: q.ys - 3, f: function () { var bob = Math.sin(t0 * 2.2 + q.sd * 1.7) * 1.4; drawPerson(ctx, q.x + 2 + Math.sin(t0 * .5 + q.sd) * 2, q.y - 30 + bob, pf, { col: q.col, ph: q.sd, basket: false, dir: q.v ? 1 : -1 }, 0); } }); });
      MKT.shop.slice(0, [0, 2, 4, 8][mk]).forEach(function (m) { var w = pauseWalk(t0, Math.min(m.L, W - 310 - m.x0), m.v, m.pz, m.off); items.push({ y: m.y, f: function () { var x = m.x0 + w.x; drawPerson(ctx, x, m.y, pf, { col: m.col, ph: m.ph, basket: m.basket, dir: w.d }, w.wt);
        if (m.baby) { var bx = x + w.d * 4.6 * pf, by = m.y - 14.5 * pf; ctx.fillStyle = "#f2b6c4"; ctx.beginPath(); ctx.ellipse(bx, by, 2.8 * pf, 3.8 * pf, 0, 0, 7); ctx.fill(); ctx.fillStyle = "#f1c9a0"; ctx.beginPath(); ctx.arc(bx + w.d * .4 * pf, by - 4.8 * pf, 2.2 * pf, 0, 7); ctx.fill(); ctx.fillStyle = "#2b1d14"; ctx.beginPath(); ctx.arc(bx + w.d * .4 * pf, by - 5.8 * pf, 2.2 * pf, Math.PI, 0); ctx.fill(); } } }); });
      MKT.eat.slice(0, night && WX !== "rain" ? 1 : mk).forEach(function (e) { items.push({ y: e.y, f: function () { drawSeated(ctx, e.x, e.y, pf, e.col, e.ph, t0, e.d); } }); });
      houses.forEach(function (h, i) { items.push({ y: h.y + 27 * h.k * S, f: function () {
        var sp = houseSprite(h), sel = i === ST.sel + 1, hov = i - 1 === ST.hov && !sel, X = h.x - sp.ox, Y = h.y - sp.oy;
        if (sel || hov) { ctx.save(); ctx.globalCompositeOperation = "lighter"; var rg = ctx.createRadialGradient(h.x, h.y, 4, h.x, h.y, 80 * h.k * S); rg.addColorStop(0, "rgba(255,210,100," + (sel ? .55 : .3) + ")"); rg.addColorStop(1, "rgba(255,210,100,0)"); ctx.fillStyle = rg; ctx.beginPath(); ctx.ellipse(h.x, h.y, 80 * h.k * S, 40 * h.k * S, 0, 0, 7); ctx.fill(); ctx.restore(); }
        ctx.drawImage(sp.c, X, Y, sp.w, sp.h);
        var o = sp.o, k = sp.k, fl = .6 + .4 * Math.sin(t0 * 5 + h.gx * 2 + h.gy);
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        var wl = pj({ x: h.x, y: h.y, a: o.a, b: o.b }, 0, .92, 5 * k + sp.Hh * .52); var wg = ctx.createRadialGradient(wl[0] - o.a * .27, wl[1] + o.b * .27, 1, wl[0] - o.a * .27, wl[1] + o.b * .27, 16 * k); wg.addColorStop(0, "rgba(255,190,90," + (.4 + NF * .8) * fl + ")"); wg.addColorStop(1, "rgba(255,190,90,0)"); ctx.fillStyle = wg; ctx.fillRect(wl[0] - o.a * .27 - 18 * k, wl[1] + o.b * .27 - 18 * k, 36 * k, 36 * k);
        var lp = [sp.lt[0] + X - o.x + h.x - h.x + (h.x - h.x), 0]; var lx = h.x + (sp.lt[0] - sp.ox), ly = h.y + (sp.lt[1] - sp.oy);
        [-14, 12].forEach(function (dx) { var gg = ctx.createRadialGradient(lx + dx * k * .9, ly + 9 * k * .9, 1, lx + dx * k * .9, ly + 9 * k * .9, 12 * k); gg.addColorStop(0, "rgba(255,120,60," + (.5 + NF) * fl + ")"); gg.addColorStop(1, "rgba(255,120,60,0)"); ctx.fillStyle = gg; ctx.fillRect(lx + dx * k * .9 - 14 * k, ly - 6 * k, 28 * k, 30 * k); });
        ctx.restore();
        // khói bếp / khói hương
        var sx = sp.t1.r2[0] - sp.ox + h.x - 6 * k, sy = sp.t1.r2[1] - sp.oy + h.y; for (var q = 0; q < 6; q++) { var ph = ((t0 * .25 + q / 6 + h.gx * .13) % 1), px = sx + Math.sin(ph * 6 + q) * 4 * k + ph * 14 * k, py = sy - ph * 46 * k, r = (3 + ph * 9) * k; var sg = ctx.createRadialGradient(px, py, 0, px, py, r); sg.addColorStop(0, "rgba(235,235,235," + (.38 * (1 - ph)) + ")"); sg.addColorStop(1, "rgba(235,235,235,0)"); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.fill(); }
      } }); });
      lifeItems(t0, items);
      items.sort(function (a, b) { return a.y - b.y; }).forEach(function (o) { o.f(); });
      houses.forEach(function (h, i) { var sel = i === ST.sel + 1;
        // bảng tên chi
        var lab = h.root ? L("Từ đường", "Ancestral hall", "祠堂") : h.c.pseudo ? (h.c.ng ? "⚑ " : "") + shortLab(h.c) + " · " + h.c.mem.length + (h.c.stars.length ? " ★" : "") : h.c.name + (h.c.stars.length ? " ★" + h.c.stars.length : ""), fs = Math.max(10, Math.min(13, 11 * Math.sqrt(h.k) * S + 3));
        ctx.font = "600 " + fs + "px Be Vietnam Pro,Inter,sans-serif"; var tw = ctx.measureText(lab).width + 14, bx = h.x - tw / 2, by = h.y + 18 * h.k * S + 4;
        var pg = ctx.createLinearGradient(0, by, 0, by + fs + 8); pg.addColorStop(0, sel ? "#f6d27a" : "#6a3a1c"); pg.addColorStop(1, sel ? "#c9972e" : "#4a2410"); ctx.fillStyle = pg; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(bx, by, tw, fs + 8, 5) : ctx.rect(bx, by, tw, fs + 8); ctx.fill(); ctx.strokeStyle = "#d9a441"; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = sel ? "#4a1420" : "#f6e3b4"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(lab, h.x, by + (fs + 8) / 2 + .5);
      });
      ctx.font = "600 11px Be Vietnam Pro,Inter,sans-serif"; ctx.textAlign = "center"; ctx.lineWidth = 3; PROPS.concat(PROPS.lab ? [{ lab: PROPS.lab.t, x: PROPS.lab.x, ly: PROPS.lab.y }] : []).forEach(function (q) { if (!q.lab) return; ctx.strokeStyle = "rgba(40,25,10,.75)"; ctx.fillStyle = "rgba(255,244,214,.96)"; ctx.strokeText(q.lab, q.x, q.ly); ctx.fillText(q.lab, q.x, q.ly); });
      var SAY = [[L("Rau tươi đây!", "Fresh greens!", "新鲜蔬菜！")], [L("Cam ngọt lắm!", "Sweet oranges!", "橙子很甜！")], [L("Cá mới về!", "Fresh fish!", "新鲜鱼！")], [L("Vải đẹp đây!", "Fine cloth!", "好布料！")], [L("Bát gốm mới!", "New pottery!", "新陶器！")], [L("Hoa tươi đây!", "Fresh flowers!", "鲜花！")], [L("Bánh nóng đây!", "Hot cakes!", "热糕点！")]];
      ctx.font = "600 10px Be Vietnam Pro,Inter,sans-serif"; PROPS.forEach(function (q) { if (!q.st || !selling(q.sd)) return; var ph = (t0 * .42 + q.sd * 1.9) % 9; if (ph > 2.6) return; var tx = SAY[q.sd % 7][0], tw = ctx.measureText(tx).width + 12, bx = q.x - tw / 2, by = q.y - 100 - (q.y < SY ? 0 : 2); ctx.fillStyle = "rgba(255,250,235,.96)"; ctx.strokeStyle = "rgba(120,84,30,.9)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(bx, by, tw, 16, 6) : ctx.rect(bx, by, tw, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#3a2412"; ctx.fillText(tx, q.x, by + 11.5); });
      TREES.forEach(function (q) { if (!q.big) return; ctx.font = "600 11px Be Vietnam Pro,Inter,sans-serif"; ctx.textAlign = "center"; ctx.fillStyle = "rgba(255,244,214,.95)"; ctx.strokeStyle = "rgba(40,25,10,.7)"; ctx.lineWidth = 3; var tx = L("Cây đa đầu làng", "Village banyan", "村口榕树"); ctx.strokeText(tx, q.x, q.y + 14); ctx.fillText(tx, q.x, q.y + 14); });
      // ánh sáng hoàng hôn / đêm
      if (NF > 0) { ctx.fillStyle = "rgba(14,24,70," + NF * .75 + ")"; ctx.fillRect(0, 0, W, H); } else { var wg2 = ctx.createLinearGradient(0, 0, W, H); wg2.addColorStop(0, "rgba(255,238,190,.1)"); wg2.addColorStop(1, "rgba(60,80,40,.07)"); ctx.fillStyle = wg2; ctx.fillRect(0, 0, W, H); }
      if (night && WX !== "rain") PROPS.forEach(function (q) { if (q.k !== "pho") return; var lg = ctx.createRadialGradient(q.x, q.y - 26, 2, q.x, q.y - 26, 54); lg.addColorStop(0, "rgba(255,190,90,.55)"); lg.addColorStop(1, "rgba(255,190,90,0)"); ctx.fillStyle = lg; ctx.fillRect(q.x - 54, q.y - 80, 108, 108); });
      if (BUB && performance.now() < BUB.until) { ctx.font = "600 12px Be Vietnam Pro,Inter,sans-serif"; ctx.textAlign = "center"; var bw = ctx.measureText(BUB.t).width + 18, bx2 = Math.max(bw / 2 + 4, Math.min(W - bw / 2 - 4, BUB.x)), by2 = Math.max(26, BUB.y); ctx.fillStyle = "rgba(255,250,235,.97)"; ctx.strokeStyle = "rgba(120,84,30,.9)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.roundRect(bx2 - bw / 2, by2 - 22, bw, 24, 10); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(BUB.x - 5, by2 + 1); ctx.lineTo(BUB.x, by2 + 8); ctx.lineTo(BUB.x + 5, by2 + 1); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#4a3010"; ctx.fillText(BUB.t, bx2, by2 - 6); }
      weatherFx(t0);
      var vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .45, W / 2, H / 2, Math.max(W, H) * .8); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(20,15,5,.35)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
      if (!RM || !ST.drawn) { ST.drawn = 1; ST.raf = requestAnimationFrame(draw); }
    }
    function pick(e) { var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, best = -2, bd = 1e9; houses.forEach(function (h, i) { var d = Math.hypot((x - h.x) / (50 * h.k * S), (y - (h.y - 20 * h.k * S)) / (48 * h.k * S)); if (d < 1 && d < bd) { bd = d; best = i - 1; } }); return best; }
    cv.onclick = function (e) { var r0 = cv.getBoundingClientRect(), cx = e.clientX - r0.left, cy = e.clientY - r0.top, hb = null, bd = 1e9; HIT.forEach(function (q) { var d = Math.hypot(cx - q[1], cy - q[2]); if (d < Math.max(16, q[3]) && d < bd) { bd = d; hb = q; } }); if (hb) { var ls = SAY[hb[0]], ln = ls[Math.floor(Math.random() * ls.length)]; BUB = { t: L(ln[0], ln[1], ln[2]), x: hb[1], y: hb[2] - hb[3] * 1.3, until: performance.now() + 2800 }; return; } var i = pick(e); if (i === -2) return; ST.sel = i; card(i); };
    cv.onpointermove = function (e) { var i = pick(e); ST.hov = i; cv.style.cursor = i === -2 ? "default" : "pointer"; };

    // ---- âm thanh làng quê: ngày chim hót + gió nhẹ; đêm dế + chuông chùa xa
    var SN = { ac: null, tm: 0, on: false, nt: 0, bt: 0 }, wrapEl = cv.parentNode.parentNode, sb = document.createElement("button");
    function prefOn() { try { return G.localStorage.getItem("gp.lhsnd") !== "0"; } catch (e) { return true; } }
    sb.type = "button"; sb.className = "lh-snd"; sb.setAttribute("aria-label", L("Âm thanh làng quê", "Village sounds", "乡村声音")); sb.textContent = "🔇"; wrapEl.appendChild(sb);
    function snBuild() {
      var A = G.AudioContext || G.webkitAudioContext; if (!A) return false; var ac = SN.ac = new A(), sr = ac.sampleRate, i, l = 0, nb = ac.createBuffer(1, sr * 3, sr), d = nb.getChannelData(0);
      for (i = 0; i < d.length; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.5; }
      function gain(v) { var g = ac.createGain(); g.gain.value = v; return g; }
      function filt(t, f, q) { var x = ac.createBiquadFilter(); x.type = t; x.frequency.value = f; x.Q.value = q || .7; return x; }
      SN.m = gain(0); SN.m.connect(ac.destination); SN.dg = gain(0); SN.dg.connect(SN.m); SN.ng = gain(0); SN.ng.connect(SN.m);
      var ns = ac.createBufferSource(); ns.buffer = nb; ns.loop = true; ns.start(); var wf = filt("lowpass", 520, .3), wg = gain(.16), lf = ac.createOscillator(), lg = gain(.07); ns.connect(wf); wf.connect(wg); wg.connect(SN.dg); wg.connect(SN.ng); lf.frequency.value = .11; lf.connect(lg); lg.connect(wg.gain); lf.start();
      var cb = filt("bandpass", 4300, 1.1), dl = ac.createDelay(.5), fb = gain(.28), dlp = filt("lowpass", 3800, .5), dw = gain(.45);
      cb.connect(SN.ng); cb.connect(dl); dl.delayTime.value = .17; dl.connect(dlp); dlp.connect(fb); fb.connect(dl); dlp.connect(dw); dw.connect(SN.ng);
      SN.cr = [3800, 4100, 4400, 4700, 5000, 4250].map(function (fq) { var o = ac.createOscillator(), g = gain(0); o.type = "square"; o.frequency.value = fq; o.connect(g); g.connect(cb); o.start(); return { g: g.gain, o: o.frequency, t: ac.currentTime + Math.random() * 6, f: fq }; });
      SN.bn = ac.createGain(); SN.bn.gain.value = 1; SN.bn.connect(SN.ng);
      var wb2 = ac.createBuffer(1, sr * 2, sr), wd2 = wb2.getChannelData(0); for (i = 0; i < wd2.length; i++) wd2[i] = Math.random() * 2 - 1; var ws = ac.createBufferSource(); ws.buffer = wb2; ws.loop = true; ws.start(); var rh = filt("highpass", 900, .5), rl = filt("lowpass", 6500, .4); SN.rg = gain(0); ws.connect(rh); rh.connect(rl); rl.connect(SN.rg); SN.rg.connect(SN.m); return true;
    }
    function snSched() {
      var ac = SN.ac; if (!ac || ac.state !== "running") return; var n0 = ac.currentTime, v, i;
      if (SN.nt < n0) SN.nt = n0 + Math.random() * 2;
      while (SN.nt < n0 + 3) { // chim: một tổ tiếng hót luyến lên xuống
        var t = SN.nt, notes = 3 + (Math.random() * 4 | 0), base = 2300 + Math.random() * 1800, k;
        for (k = 0; k < notes; k++) { var o = ac.createOscillator(), g = ac.createGain(), f0 = base * (.85 + Math.random() * .4), du = .06 + Math.random() * .09; o.type = "sine"; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * (Math.random() < .5 ? 1.35 : .72), t + du); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.045, t + .012); g.gain.exponentialRampToValueAtTime(.0005, t + du + .02); o.connect(g); g.connect(SN.dg); o.start(t); o.stop(t + du + .04); t += du + .05 + Math.random() * .08; }
        SN.nt = t + 2.5 + Math.random() * 6;
      }
      SN.cr.forEach(function (c) { while (c.t < n0 + 2.4) { if (c.t < n0) c.t = n0; var t = c.t, calls = 1 + (Math.random() * 3 | 0), q, kk, base = c.f * (.98 + Math.random() * .04), amp = .004 + Math.random() * .006; for (q = 0; q < calls; q++) { var np = 4 + (Math.random() * 3 | 0); for (kk = 0; kk < np; kk++) { c.o.setValueAtTime(base, t); c.g.setValueAtTime(0, t); c.g.linearRampToValueAtTime(amp, t + .009); c.g.linearRampToValueAtTime(amp * .35, t + .016); c.g.linearRampToValueAtTime(0, t + .024); t += .031; } t += .22 + Math.random() * .08; } c.g.setValueAtTime(0, t); c.t = t + 1.5 + Math.random() * 4.5; } });
      if (NFT > .3) { if (SN.bt < n0) SN.bt = n0 + 6; while (SN.bt < n0 + 3) { var bt = SN.bt; [1, 2.01, 2.76, 5.4].forEach(function (m, j) { var o = ac.createOscillator(), g = ac.createGain(); o.type = "sine"; o.frequency.value = 196 * m; g.gain.setValueAtTime(0, bt); g.gain.linearRampToValueAtTime(.05 / (1 + j * .9), bt + .01); g.gain.exponentialRampToValueAtTime(.0003, bt + 6 - j); o.connect(g); g.connect(SN.bn); o.start(bt); o.stop(bt + 6.2); }); SN.bt = bt + 28 + Math.random() * 20; } }
    }
    function snLevel() { var ac = SN.ac; if (!ac) return; var tc = ac.currentTime, n = NFT > .3 ? 1 : 0; SN.m.gain.setTargetAtTime(SN.on ? .6 : 0, tc, .4); SN.dg.gain.setTargetAtTime(1 - n, tc, 1); SN.ng.gain.setTargetAtTime(n * 3.2, tc, 1); if (SN.rg) SN.rg.gain.setTargetAtTime(WX === "rain" ? .1 : 0, tc, .8); if (WX === "rain") SN.dg.gain.setTargetAtTime((1 - n) * .25, tc, 1); }
    function snOn(on) { SN.on = !!on; sb.textContent = on ? "🔊" : "🔇"; if (on) { try { if (!SN.ac && !snBuild()) return; if (SN.ac.state === "suspended") SN.ac.resume(); if (!SN.tm) SN.tm = setInterval(snSched, 500); snSched(); } catch (e) {} } snLevel(); }
    function snStop() { SN.on = false; if (SN.tm) { clearInterval(SN.tm); SN.tm = 0; } if (SN.ac) { try { SN.ac.close(); } catch (e) {} SN.ac = null; } }

    // ---- chọn ngày / hoàng hôn / đêm
    var tb = document.createElement("div"); tb.className = "lh-tod";
    [["auto", "⏱", L("Theo giờ máy", "Auto", "自动"), NFA], ["day", "☀️", L("Ban ngày", "Day", "白天"), 0], ["dusk", "🌇", L("Hoàng hôn", "Dusk", "黄昏"), .22], ["night", "🌙", L("Ban đêm", "Night", "夜晚"), .5]].forEach(function (m, i) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = m[1]; b.title = m[2]; b.setAttribute("aria-label", m[2]); b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.onclick = function (e) { e.stopPropagation(); NFT = m[3]; Array.prototype.forEach.call(tb.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); if (SN.ac) { snLevel(); snSched(); } };
      tb.appendChild(b);
    });
    wrapEl.appendChild(tb);

    var wb = document.createElement("div"); wb.className = "lh-tod lh-wx";
    // trời thật ở TP.HCM, trừ khi người xem tự chọn
    function troiThat() { var T = G.TROI; if (!T || ST.wxUser || !cv.isConnected || GEN !== ST.gen) return; var k = T.kind(); WX = k === "rain" || k === "fog" ? k : "clear"; Array.prototype.forEach.call(wb.children, function (x, i) { x.setAttribute("aria-pressed", ["clear", "rain", "fog"][i] === WX ? "true" : "false"); }); if (SN.ac) snLevel(); }
    [["clear", "🌤️", L("Trời quang", "Clear", "晴")], ["rain", "🌧️", L("Mưa", "Rain", "雨")], ["fog", "🌫️", L("Sương mù", "Fog", "雾")]].forEach(function (m, i) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = m[1]; b.title = m[2]; b.setAttribute("aria-label", m[2]); b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.onclick = function (e) { e.stopPropagation(); ST.wxUser = 1; WX = m[0]; Array.prototype.forEach.call(wb.children, function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); if (SN.ac) snLevel(); };
      wb.appendChild(b);
    });
    wrapEl.appendChild(wb);
    if (G.TROI) { if (ST.troiF) G.TROI.off(ST.troiF); ST.troiF = troiThat; G.TROI.on(troiThat); }
    sb.onclick = function (e) { e.stopPropagation(); var on = !SN.on; try { G.localStorage.setItem("gp.lhsnd", on ? "1" : "0"); } catch (x) {} snOn(on); };
    cv.addEventListener("pointerdown", function () { if (!SN.on && prefOn()) snOn(true); }, { passive: true });
    document.addEventListener("visibilitychange", function () { if (!SN.ac) return; if (document.hidden) SN.ac.suspend(); else if (SN.on) SN.ac.resume(); });
    layout(); ST.drawn = 0; card(-1); try { if (G.IntersectionObserver) new IntersectionObserver(function (en) { if (GEN === ST.gen && cv.isConnected) ST.vis = en[en.length - 1].isIntersecting; }).observe(cv); } catch (e) { } ST.raf = requestAnimationFrame(draw);
    G.addEventListener("resize", function () { if (cv.isConnected) layout(); });
    var chk = setInterval(function () { if (GEN !== ST.gen) clearInterval(chk); else if (!cv.isConnected) { cancelAnimationFrame(ST.raf); clearInterval(chk); snStop(); } }, 1500);
  }
  function toHub(id, key) { var H = U.HUBS && U.HUBS["coi-nguon"]; if (!H) return; if (!H.members.some(function (m) { return m[0] === id; })) H.members.push([id, key]); U.HUB_OF[id] = "coi-nguon"; U.navMap[id] = "coi-nguon"; U.hubWrap(id); }
  GP.mods = GP.mods || {};
  GP.mods.nav = GP.mods.nav || function (grp, id, key, kind) { var g = U.GROUPS.filter(function (x) { return x[0] === grp; })[0]; if (g && !g[2].some(function (x) { return x[0] === id; })) g[2].push(kind ? [id, key, kind] : [id, key]); };
  toHub("lang-ho", "nav.lang_ho");
})(typeof window !== "undefined" ? window : globalThis);
/*END:lang*/
