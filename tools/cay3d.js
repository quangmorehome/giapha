/* ---- cay3d.js: Cây gia phả 3D xoay được (Canvas 2D, không phụ thuộc thư viện) ---- */
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, t = U.t, esc = U.esc;
  var ST = { root: "", mode: "all", sel: "", me: "", auto: true, full: false, sp: true, noGL: false, tod: null, todPlay: false, snd: true };
  function T3(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  var RM = G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function kids(id) { return U.famKids(id).filter(function (c) { return (!U.fltHide || !U.fltHide(c, 1)) && !(ST.ng && U.dgSNoi && U.dgSNoi(c)); }); } // cây gốc ngoại tộc: dừng ở người thuộc nội tộc (con của con gái đã thuộc cây nội tộc)
  function yrs(p) { var a = p.sinh && p.sinh.nam, b = p.mat && p.mat.nam; return a || b ? (a || "?") + (p.con_song === false || b ? "–" + (b || "?") : "") : ""; }
  function short(s, n) { s = String(s || ""); var w = s.split(/\s+/); if (w.length > 2) s = w.slice(-2).join(" "); return s.length > n ? s.slice(0, n - 1) + "…" : s; }
  function ease(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function angDiff(a, b) { var d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; }

  function build(rootId) {
    var V = U.view(), seen = {}, nodes = [], by = {};
    function mk(p, par, d) {
      var n = { p: p, id: p.id, par: par, d: d, ch: [], leaves: 1, desc: 1 }; seen[p.id] = 1; nodes.push(n); by[p.id] = n;
      kids(p.id).forEach(function (c) { if (!seen[c.id] && V.by[c.id]) n.ch.push(mk(c, n, d + 1)); });
      if (n.ch.length) { n.leaves = 0; n.ch.forEach(function (c) { n.leaves += c.leaves; n.desc += c.desc; }); }
      return n;
    }
    var root = mk(V.by[rootId], null, 0), maxD = 0, cnt = {};
    nodes.forEach(function (n) { if (n.d > maxD) maxD = n.d; cnt[n.d] = (cnt[n.d] || 0) + 1; });
    var dy = 2.6, gap = 3.2, rad = [0];
    for (var d = 1; d <= maxD; d++) rad[d] = Math.max(rad[d - 1] + 6, cnt[d] * gap / (Math.PI * 2));
    (function az(n, a0, a1) {
      n.az = (a0 + a1) / 2; var tot = 0; n.ch.forEach(function (c) { tot += c.leaves + 0.35; }); var a = a0;
      n.ch.forEach(function (c) { var w = (a1 - a0) * (c.leaves + 0.35) / tot; az(c, a, a + w); a += w; });
    })(root, -Math.PI / 2, Math.PI * 1.5);
    var gy = -9;
    nodes.forEach(function (n) {
      var h = hash(n.id), r = rad[n.d];
      n.x = r * Math.cos(n.az); n.z = r * Math.sin(n.az); n.y = n.d * dy + ((h % 17) - 8) * 0.012 * n.d;
      n.dead = n.p.con_song === false; n.g = n.p.gioi_tinh === "nu" ? "f" : n.p.gioi_tinh === "nam" ? "m" : "n";
      n.ph = (h % 628) / 100; n.tilt = ((h % 61) - 30) / 100;
      n.sp = (U.spousesOf(n.id) || []).map(function (s) { return U.spouseName(s); }).filter(Boolean);
    });
    nodes.forEach(function (n) {
      if (!n.par) return; var p = n.par, N = 11, pts = [];
      var x1 = p.x + (n.x - p.x) * .32, z1 = p.z + (n.z - p.z) * .32, y1 = p.y + dy * .34;
      var x2 = n.x - (n.x - p.x) * .4, z2 = n.z - (n.z - p.z) * .4, y2 = n.y - dy * .12;
      for (var i = 0; i <= N; i++) {
        var u = i / N, v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, e = u * u * u;
        pts.push([a * p.x + b * x1 + c * x2 + e * n.x, a * p.y + b * y1 + c * y2 + e * n.y, a * p.z + b * z1 + c * z2 + e * n.z]);
      }
      n.br = pts; n.bw = 0.05 + 0.11 * Math.sqrt(n.desc / root.desc);
    });
    (function rd(n) { var a = 0; n.ch.forEach(function (c) { rd(c); a += c.rad * c.rad; }); n.rad = Math.max(.07, Math.sqrt(a)); })(root);
    var items = [], byKey = {};
    nodes.forEach(function (n) { n.key = n.id; n.name = U.nameOf(n.id); n.isSp = false; n.host = n; });
    items = nodes.slice();
    if (ST.sp) nodes.forEach(function (n) {
      var rdx = Math.cos(n.az), rdz = Math.sin(n.az), k = 0;
      (U.spousesOf(n.id) || []).forEach(function (sp) {
        var sid = sp.spouse_person_id; if (sid && by[sid]) return;
        var q = sid && V.by[sid], side = (k % 2 ? -1 : 1) * (.68 + Math.floor(k / 2) * .62);
        var key = sid ? sid : "s:" + n.id + ":" + k, g = q ? (q.gioi_tinh === "nu" ? "f" : q.gioi_tinh === "nam" ? "m" : "n") : (n.g === "m" ? "f" : n.g === "f" ? "m" : "n");
        items.push({ key: key, id: key, name: U.spouseName(sp), isSp: true, host: n, hasId: !!sid, p: q || null, g: g, dead: q ? q.con_song === false : n.dead,
          x: n.x - rdz * side + rdx * .12, y: n.y - .32 - Math.floor(k / 2) * .1, z: n.z + rdx * side + rdz * .12, ph: n.ph + k });
        k++;
      });
    });
    items.forEach(function (it, ix) { it.ix = ix; byKey[it.key] = it; });
    return { nodes: nodes, items: items, byKey: byKey, by: by, root: root, maxD: maxD, dy: dy, gy: gy, R: (rad[maxD] || 1) + (ST.sp ? .8 : 0), cy: (maxD * dy) / 2 + gy / 2 };
  }

  function Scene2D(cv, wrap, B) {
    var ctx = cv.getContext("2d"), W = 0, H = 0, DPR = 1, F = 600, T = { x: 0, y: B.cy, z: 0 };
    var cam = { yaw: .6, pitch: .32, dist: 12, vy: 0, vp: 0 }, tw = null, last = 0, idle = 0, alive = true, slow = 0;
    var hit = [], hover = "", fire = [], font = (G.getComputedStyle(document.body).fontFamily || "sans-serif");
    var fitDist = 12, minD = 3.2, maxD = 30, path = {};
    var drag = false, ptrs = {}, pinch0 = 0, d0 = 0, moved = 0, t0 = 0, lx = 0, ly = 0;
    for (var i = 0; i < 46; i++) fire.push({ a: Math.random() * 6.28, r: Math.random() * (B.R + 2.2), y: B.gy + Math.random() * (B.maxD * B.dy + 2), s: .2 + Math.random() * .6, p: Math.random() * 6.28 });
    function setPath(id) { path = {}; for (var n = B.by[id]; n; n = n.par) path[n.id] = 1; }
    function size() {
      var r = wrap.getBoundingClientRect(); DPR = Math.min(G.devicePixelRatio || 1, slow > 8 ? 1.25 : 2);
      W = Math.max(280, Math.round(r.width)); H = Math.max(300, Math.round(r.height));
      cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cv.style.width = W + "px"; cv.style.height = H + "px";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0); F = Math.min(W, H * 1.05) * 1.05;
      var nf = Math.max(8, B.R * 1.9, (B.maxD * B.dy + 1.9) * .9, 1.8 * B.R * F / W), keep = Math.abs(cam.dist - fitDist) < .02;
      fitDist = nf; maxD = nf * 2.2; if (keep) cam.dist = nf;
    }
    function proj(x, y, z) {
      x -= T.x; y -= T.y; z -= T.z;
      var cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      var cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), y2 = y * cp + z1 * sp, z2 = -y * sp + z1 * cp, zz = z2 + cam.dist;
      if (zz < .3) return null; var s = F / zz; return { x: W / 2 + x1 * s, y: H * .5 - y2 * s, s: s, z: zz };
    }
    function fog(z) { return 1 - Math.max(0, Math.min(1, (z - cam.dist * .55) / (cam.dist * 1.1))) * .55; }
    function dim(id) { return ST.mode === "me" && ST.sel && !path[id] ? .32 : 1; }
    function bg() {
      var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0e0a1a"); g.addColorStop(.55, "#2a1020"); g.addColorStop(1, "#4a1a1c"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var h = proj(0, B.gy, 0), gx = h ? h.x : W / 2, gyy = h ? h.y : H * .8, rg = ctx.createRadialGradient(gx, gyy, 0, gx, gyy, Math.max(W, H) * .7);
      rg.addColorStop(0, "rgba(255,196,96,.30)"); rg.addColorStop(.45, "rgba(180,70,50,.12)"); rg.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    }
    function ground() {
      var rings = [B.R * .35, B.R * .7, B.R * 1.05, B.R * 1.4 + .6], gy = B.gy;
      rings.forEach(function (R, k) {
        ctx.beginPath(); var ok = false;
        for (var i = 0; i <= 72; i++) { var a = i / 72 * 6.2832, q = proj(R * Math.cos(a), gy, R * Math.sin(a)); if (!q) continue; if (!ok) { ctx.moveTo(q.x, q.y); ok = true; } else ctx.lineTo(q.x, q.y); }
        ctx.strokeStyle = "rgba(255,210,130," + (.22 - k * .04) + ")"; ctx.lineWidth = 1; ctx.stroke();
      });
      var q0 = proj(0, gy, 0); if (!q0) return;
      for (var k = 0; k < 8; k++) { var a = k / 8 * 6.2832 + .3, q1 = proj(Math.cos(a) * rings[3], gy, Math.sin(a) * rings[3]); if (!q1) continue; ctx.beginPath(); ctx.moveTo(q0.x, q0.y); ctx.lineTo(q1.x, q1.y); ctx.strokeStyle = "rgba(255,210,130,.07)"; ctx.stroke(); }
    }
    function trunk() {
      var gy = B.gy, base = proj(0, gy, 0), top = proj(0, 0, 0); if (!base || !top) return;
      var wb = .62 * base.s, wt = .3 * top.s, g = ctx.createLinearGradient(base.x - wb, 0, base.x + wb, 0), dy = base.y - top.y;
      g.addColorStop(0, "#2a1409"); g.addColorStop(.45, "#6b3a1c"); g.addColorStop(1, "#1b0d06");
      ctx.beginPath(); ctx.moveTo(base.x - wb, base.y); ctx.bezierCurveTo(base.x - wb * .5, base.y - dy * .25, top.x - wt, top.y + dy * .35, top.x - wt, top.y);
      ctx.lineTo(top.x + wt, top.y); ctx.bezierCurveTo(top.x + wt, top.y + dy * .35, base.x + wb * .5, base.y - dy * .25, base.x + wb, base.y); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
      for (var k = 0; k < 5; k++) {
        var a = k / 5 * 6.2832 + .5, q = proj(Math.cos(a) * 1.5, gy, Math.sin(a) * 1.5); if (!q) continue;
        ctx.beginPath(); ctx.moveTo(base.x, base.y - wb * .3); ctx.quadraticCurveTo((base.x + q.x) / 2, base.y - wb * .1, q.x, q.y); ctx.lineWidth = Math.max(2, wb * .45); ctx.lineCap = "round"; ctx.strokeStyle = "#35190b"; ctx.stroke();
      }
    }
    function leaf(x, y, r, g, dead, a, glow, al, tilt) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(tilt + a); ctx.globalAlpha = al;
      if (glow) { ctx.shadowColor = "rgba(255,214,120,.95)"; ctx.shadowBlur = r * 1.1; }
      var c0 = dead ? "#e7b25c" : g === "f" ? "#ff9db0" : g === "m" ? "#8fe3a0" : "#e7d88a", c1 = dead ? "#8a5a1e" : g === "f" ? "#c24a66" : g === "m" ? "#1f8a55" : "#a08c3a";
      var gr = ctx.createLinearGradient(-r, -r, r, r); gr.addColorStop(0, c0); gr.addColorStop(1, c1); ctx.fillStyle = gr;
      ctx.beginPath(); ctx.moveTo(0, -r * 1.25); ctx.bezierCurveTo(r * 1.05, -r * .55, r * .95, r * .75, 0, r * 1.05); ctx.bezierCurveTo(-r * .95, r * .75, -r * 1.05, -r * .55, 0, -r * 1.25); ctx.closePath(); ctx.fill();
      ctx.shadowBlur = 0; ctx.lineWidth = Math.max(.6, r * .07); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.moveTo(0, -r * 1.1); ctx.lineTo(0, r * .95); ctx.stroke();
      ctx.restore();
    }
    function label(n, q, al, strong) {
      var s = q.s, fs = Math.max(9, Math.min(15, .28 * s)); if (s < 22 && !strong) return;
      ctx.save(); ctx.globalAlpha = al; ctx.font = (strong ? "700 " : "600 ") + fs.toFixed(1) + "px " + font; ctx.textAlign = "center"; ctx.textBaseline = "top";
      var tx = q.x, ty = q.y + .34 * s * 1.05, nm = short(U.nameOf(n.id), 15); ctx.lineWidth = 3; ctx.strokeStyle = "rgba(14,8,18,.85)"; ctx.lineJoin = "round"; ctx.strokeText(nm, tx, ty);
      ctx.fillStyle = strong ? "#ffe39a" : n.dead ? "#e9c58c" : "#fff2dc"; ctx.fillText(nm, tx, ty);
      if (s > 46 || strong) { var y2 = yrs(n.p), tt = T3("Đời " + U.gen(n.p), "Gen " + U.gen(n.p), "第" + U.gen(n.p) + "代") + (y2 ? " · " + y2 : ""); ctx.font = "500 " + Math.max(8, fs * .78).toFixed(1) + "px " + font; ctx.fillStyle = "rgba(255,226,170,.8)"; ctx.strokeText(tt, tx, ty + fs + 1); ctx.fillText(tt, tx, ty + fs + 1); }
      ctx.restore();
    }
    function frame(ts) {
      if (!alive) return;
      if (!cv.isConnected) { alive = false; return; }
      if (document.hidden) { requestAnimationFrame(frame); last = 0; return; }
      var dt = Math.min(.05, (ts - (last || ts)) / 1000); last = ts;
      if (dt > .034) slow++; else if (slow > 0 && Math.random() < .02) slow--;
      if (slow > 40 && DPR > 1.25) { slow = 9; size(); }
      if (tw) {
        var u = Math.min(1, (ts - tw.t0) / tw.d), e = ease(u);
        T.x = tw.fx + (tw.tx - tw.fx) * e; T.y = tw.fy + (tw.ty - tw.fy) * e; T.z = tw.fz + (tw.tz - tw.fz) * e; cam.yaw = tw.fyaw + tw.dyaw * e; cam.pitch = tw.fp + (tw.tp - tw.fp) * e; cam.dist = tw.fd + (tw.td - tw.fd) * e; if (u >= 1) tw = null;
      } else if (Math.abs(cam.vy) > .0004 || Math.abs(cam.vp) > .0004) {
        cam.yaw += cam.vy * dt * 60; cam.pitch = Math.max(-.12, Math.min(1.25, cam.pitch + cam.vp * dt * 60)); var k = Math.pow(.93, dt * 60); cam.vy *= k; cam.vp *= k; idle = 0;
      } else if (ST.auto && !RM && !drag) { idle += dt; if (idle > 2.2) cam.yaw += dt * .12 * Math.min(1, (idle - 2.2) / 1.5); }
      draw(ts / 1000); requestAnimationFrame(frame);
    }
    function draw(T0) {
      bg(); ground(); trunk(); hit.length = 0; var items = [], sel = ST.sel, labels = [];
      B.nodes.forEach(function (n) { n.q = proj(n.x, n.y, n.z); });
      B.nodes.forEach(function (n) {
        var q = n.q; if (!q) return;
        if (n.br && n.par.q) items.push({ t: 0, n: n, z: Math.max(n.par.q.z, q.z) + .02 });
        items.push({ t: 1, n: n, z: q.z });
      });
      items.sort(function (a, b) { return b.z - a.z; });
      ctx.fillStyle = "rgba(0,0,0,.22)";
      B.nodes.forEach(function (n) { var q = proj(n.x, B.gy, n.z); if (!q) return; ctx.beginPath(); ctx.ellipse(q.x, q.y, .3 * q.s, .3 * q.s * Math.max(.18, Math.sin(cam.pitch) * .9), 0, 0, 6.2832); ctx.fill(); });
      fire.forEach(function (f) {
        var a = f.a + T0 * .05 * f.s, y = f.y + Math.sin(T0 * f.s + f.p) * .25, q = proj(f.r * Math.cos(a), y, f.r * Math.sin(a)); if (!q) return;
        ctx.globalAlpha = Math.max(0, (.4 + .17 * Math.sin(T0 * 1.3 * f.s + f.p)) * fog(q.z)); ctx.fillStyle = "#ffd98a"; ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(.7, .05 * q.s), 0, 6.2832); ctx.fill();
      }); ctx.globalAlpha = 1;
      items.forEach(function (it) {
        var n = it.n, q = n.q, al = fog(q.z) * dim(n.id);
        if (it.t === 0) {
          var on = sel && path[n.id] && path[n.par.id], pts = n.br;
          for (var i = 0; i < pts.length - 1; i++) {
            var p0 = proj(pts[i][0], pts[i][1], pts[i][2]), p1 = proj(pts[i + 1][0], pts[i + 1][1], pts[i + 1][2]); if (!p0 || !p1) continue;
            var ww = Math.max(1, n.bw * (1.15 - .5 * i / pts.length) * (p0.s + p1.s) / 2); ctx.globalAlpha = al; ctx.lineCap = "round";
            if (on) { ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineWidth = ww * 2.4; ctx.strokeStyle = "rgba(255,210,110,.16)"; ctx.stroke(); }
            ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineWidth = ww; ctx.strokeStyle = on ? "#f3c25a" : "#5b3217"; ctx.stroke();
            if (!on && ww > 3) { ctx.beginPath(); ctx.moveTo(p0.x - ww * .18, p0.y - ww * .18); ctx.lineTo(p1.x - ww * .18, p1.y - ww * .18); ctx.lineWidth = ww * .3; ctx.strokeStyle = "rgba(255,200,130,.22)"; ctx.stroke(); }
          }
          if (on && !RM) {
            var uu = (T0 * .6 + (hash(n.id) % 10) / 10) % 1, k = Math.min(pts.length - 2, Math.floor(uu * (pts.length - 1))), pa = proj(pts[k][0], pts[k][1], pts[k][2]);
            if (pa) { ctx.globalAlpha = 1; ctx.fillStyle = "#fff4c4"; ctx.shadowColor = "#ffd36a"; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(pa.x, pa.y, Math.max(1.5, .05 * pa.s), 0, 6.2832); ctx.fill(); ctx.shadowBlur = 0; }
          }
          ctx.globalAlpha = 1; return;
        }
        var r = .34 * q.s, sw = RM ? 0 : Math.sin(T0 * 1.1 + n.ph) * .07, glow = n.id === sel || n.id === hover || (sel && path[n.id]);
        var px = q.x + (RM ? 0 : Math.sin(T0 * .8 + n.ph) * .015 * q.s), py = q.y;
        leaf(px, py, r * (n.id === sel ? 1.25 : 1), n.g, n.dead, sw, glow, al, n.tilt);
        if (n.sp.length && r > 7) { ctx.globalAlpha = al * .9; ctx.fillStyle = "#ff8aa6"; ctx.font = Math.max(8, r * .62) + "px " + font; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("♥", px + r * .95, py - r * .85); ctx.globalAlpha = 1; }
        hit.push({ id: n.id, x: px, y: py, r: Math.max(16, r * 1.5), z: q.z }); labels.push({ n: n, q: q, al: al, strong: n.id === sel || n.id === hover });
      });
      var rects = [];
      labels.sort(function (a, b) { return (b.strong ? 1 : 0) - (a.strong ? 1 : 0) || a.q.z - b.q.z; });
      labels.forEach(function (l) {
        if (!l.strong && l.q.s <= 26) return; var fs = Math.max(9, Math.min(15, .28 * l.q.s)), w = short(U.nameOf(l.n.id), 15).length * fs * .6, x0 = l.q.x - w / 2, y0 = l.q.y + .36 * l.q.s, h = fs * ((l.q.s > 46 || l.strong) ? 2.2 : 1.2), ok = true;
        if (!l.strong) for (var i = 0; i < rects.length; i++) { var r = rects[i]; if (x0 < r[0] + r[2] && x0 + w > r[0] && y0 < r[1] + r[3] && y0 + h > r[1]) { ok = false; break; } }
        if (ok) { rects.push([x0, y0, w, h]); label(l.n, l.q, l.al, l.strong); }
      });
      var vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .78); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.42)"); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
    }
    function pos(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function pick(p) {
      var best = null, bd = 1e9;
      hit.forEach(function (h) { var d = Math.hypot(h.x - p.x, h.y - p.y); if (d < h.r && (d < bd - 2 || (Math.abs(d - bd) <= 2 && best && h.z < best.z))) { best = h; bd = d; } });
      return best;
    }
    cv.addEventListener("pointerdown", function (e) {
      if (cv.setPointerCapture) { try { cv.setPointerCapture(e.pointerId); } catch (x) {} }
      var p = pos(e); ptrs[e.pointerId] = p; tw = null; idle = 0; var ks = Object.keys(ptrs);
      if (ks.length === 1) { drag = true; moved = 0; t0 = Date.now(); lx = p.x; ly = p.y; cam.vy = cam.vp = 0; }
      else if (ks.length === 2) { var a = ptrs[ks[0]], b = ptrs[ks[1]]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); d0 = cam.dist; }
    });
    cv.addEventListener("pointermove", function (e) {
      var p = pos(e); idle = 0;
      if (!ptrs[e.pointerId]) { if (e.pointerType === "mouse") { var h = pick(p), id = h ? h.id : ""; if (id !== hover) { hover = id; cv.style.cursor = id ? "pointer" : "grab"; } } return; }
      ptrs[e.pointerId] = p; var ks = Object.keys(ptrs);
      if (ks.length >= 2) { var a = ptrs[ks[0]], b = ptrs[ks[1]], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0 > 0) cam.dist = Math.max(minD, Math.min(maxD, d0 * pinch0 / Math.max(20, d))); moved = 99; return; }
      var dx = p.x - lx, dy = p.y - ly; moved += Math.abs(dx) + Math.abs(dy); lx = p.x; ly = p.y;
      if (moved > 6) { cam.yaw -= dx * .0085; cam.pitch = Math.max(-.12, Math.min(1.25, cam.pitch + dy * .0065)); cam.vy = -dx * .0085 * .6; cam.vp = dy * .0065 * .6; }
    });
    function up(e) {
      var p = pos(e), was = ptrs[e.pointerId]; delete ptrs[e.pointerId]; var n = Object.keys(ptrs).length; if (n === 0) drag = false; if (n < 2) pinch0 = 0;
      if (was && moved < 7 && Date.now() - t0 < 500 && e.type === "pointerup") { var h = pick(p); if (h) api.select(h.id); else if (ST.mode === "all") api.select(""); }
    }
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    cv.addEventListener("wheel", function (e) { e.preventDefault(); idle = 0; tw = null; cam.dist = Math.max(minD, Math.min(maxD, cam.dist * Math.exp(e.deltaY * .0012))); }, { passive: false });
    cv.addEventListener("keydown", function (e) {
      var k = e.key, h = true; idle = 0;
      if (k === "ArrowLeft") cam.vy = .03; else if (k === "ArrowRight") cam.vy = -.03; else if (k === "ArrowUp") cam.vp = .02; else if (k === "ArrowDown") cam.vp = -.02;
      else if (k === "+" || k === "=") cam.dist = Math.max(minD, cam.dist * .88); else if (k === "-") cam.dist = Math.min(maxD, cam.dist * 1.14); else h = false;
      if (h) e.preventDefault();
    });
    var api = {
      select: function (id) { ST.sel = id; if (id) setPath(id); else path = {}; cardShow(id); if (id) api.focus(id); },
      focus: function (id) {
        var n = B.by[id]; if (!n) return;
        var zoomD = Math.max(minD + 1.2, Math.min(fitDist * .55, 7.5)), want = Math.atan2(n.z, n.x) + Math.PI / 2;
        tw = { t0: performance.now(), d: RM ? 1 : 950, fx: T.x, fy: T.y, fz: T.z, tx: n.x * .85, ty: n.y, tz: n.z * .85, fyaw: cam.yaw, dyaw: angDiff(cam.yaw, want), fp: cam.pitch, tp: .22, fd: cam.dist, td: zoomD };
      },
      reset: function () { tw = { t0: performance.now(), d: RM ? 1 : 900, fx: T.x, fy: T.y, fz: T.z, tx: 0, ty: B.cy, tz: 0, fyaw: cam.yaw, dyaw: 0, fp: cam.pitch, tp: .32, fd: cam.dist, td: fitDist }; },
      zoom: function (k) { tw = null; cam.dist = Math.max(minD, Math.min(maxD, cam.dist * k)); },
      size: size, stop: function () { alive = false; }, start: function () { requestAnimationFrame(frame); },
      cam: cam
    };
    size(); return api;
  }

/*__GL__*/
  var SC = null, BD = null;
  function cardShow(id) {
    var c = document.getElementById("c3-card"); if (!c) return;
    var n = BD && id && BD.byKey[id]; if (!n) { c.className = "c3-card"; c.innerHTML = ""; return; }
    var line = [], real = !n.isSp || n.hasId, pid = n.id;
    if (n.isSp) { line.push(T3((n.g === "f" ? "Vợ" : n.g === "m" ? "Chồng" : "Vợ/chồng") + " của " + U.nameOf(n.host.id), (n.g === "f" ? "Wife" : n.g === "m" ? "Husband" : "Spouse") + " of " + U.nameOf(n.host.id), U.nameOf(n.host.id) + "的" + (n.g === "f" ? "妻子" : n.g === "m" ? "丈夫" : "配偶"))); if (n.dead) line.push(T3("Đã mất", "Deceased", "已故")); }
    else { var p = n.p, ys = yrs(p), g = U.gen(p); if (g) line.push(T3("Đời " + g, "Gen " + g, "第" + g + "代")); if (ys) line.push(ys); line.push(n.dead ? T3("Đã mất", "Deceased", "已故") : T3("Còn sống", "Living", "健在")); if (n.ch.length) line.push(n.ch.length + T3(" con", " children", "个子女")); }
    if (n.soon !== undefined) line.push(n.soon > 0 ? T3("Giỗ sau " + n.soon + " ngày", "Memorial in " + n.soon + " days", n.soon + "天后忌日") : T3("Giỗ hôm nay", "Memorial today", "今天忌日"));
    c.className = "c3-card on";
    c.innerHTML = '<b class="c3-n">' + esc(n.name) + "</b><small>" + esc(line.join(" · ")) + "</small>" + (!n.isSp && n.sp.length ? "<small>♥ " + esc(n.sp.join(", ")) + "</small>" : "") +
      '<div class="c3-bt">' + (real ? '<a class="btn" href="#nguoi-' + esc(pid) + '">' + T3("Xem hồ sơ", "View profile", "查看档案") + '</a>' : "") + (real && !n.isSp ? '<button type="button" class="btn" data-act="c3-me" data-id="' + esc(pid) + '">' + T3("Tôi là người này", "This is me", "这是我") + '</button>' : "") + '<button type="button" class="btn ghost" data-act="c3-x" aria-label="' + T3("Đóng", "Close", "关闭") + '">✕</button></div>';
  }
  function dn(id) { return (function c(i, s) { if (s[i]) return 0; s[i] = 1; return 1 + kids(i).reduce(function (a, k) { return a + c(k.id, s); }, 0); })(id, {}); }

  function todNow() { if (ST.tod == null) { var d = new Date(); ST.tod = d.getHours() + d.getMinutes() / 60; } return ST.tod; }
  function todFmt(h) { h = ((h % 24) + 24) % 24; var hh = Math.floor(h), mm = Math.floor((h - hh) * 60); return (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm; }
  P["cay-3d"] = function () {
    var V = U.view(), noi = U.rootsOf().filter(function (p) { return kids(p.id).length; }); if (!noi.length) noi = U.rootsOf();
    var ngAll = (U.dgNgoaiRoots ? U.dgNgoaiRoots() : []).filter(function (p) { var h = {}; noi.forEach(function (q) { h[q.id] = 1; }); return !h[p.id]; }), ngSet = {}; ngAll.forEach(function (p) { ngSet[p.id] = 1; });
    (function () { var drop = {}; ngAll.forEach(function (p) { if (drop[p.id]) return; (U.spousesOf(p.id) || []).forEach(function (sp) { if (sp.spouse_person_id && sp.spouse_person_id !== p.id) drop[sp.spouse_person_id] = 1; }); }); var kc = {}; ngAll.forEach(function (p) { if (drop[p.id]) return; var ks = U.famKids(p.id).map(function (k) { return k.id; }); if (ks.some(function (k) { return kc[k]; })) drop[p.id] = 1; else ks.forEach(function (k) { kc[k] = 1; }); }); ngAll = ngAll.filter(function (p) { return !drop[p.id]; }); ngSet = {}; ngAll.forEach(function (p) { ngSet[p.id] = 1; }); })(); // vợ chồng cùng một gia đình: chỉ một gốc
    var roots = noi.concat(ngAll);
    if (!roots.length) return { title: T3("Cây 3D", "3D tree", "3D家族树"), html: "<h1>🌌 " + T3("Cây 3D", "3D tree", "3D家族树") + "</h1><p class='muted'>" + esc(t("lich.khong_co")) + "</p>" };
    function dnx(id, ng) { var o = ST.ng; ST.ng = ng; var n = dn(id); ST.ng = o; return n; }
    if (!ST.root || !V.by[ST.root] || !roots.some(function (p) { return p.id === ST.root; })) ST.root = (noi.length ? noi : roots).slice().sort(function (a, b) { return dnx(b.id, false) - dnx(a.id, false); })[0].id;
    ST.ng = !!ngSet[ST.root];
    var vp = U.viewerPid && U.viewerPid(); if (!ST.me && vp) ST.me = vp;
    function opt(p, ng) { return '<option value="' + esc(p.id) + '"' + (p.id === ST.root ? " selected" : "") + ">" + esc(U.nameOf(p.id)) + " · " + dnx(p.id, ng) + "</option>"; }
    var opts = roots.length > 1 ? '<select id="c3-root" class="c3-sel" data-on="c3-root" aria-label="' + T3("Chọn gốc cây", "Choose root", "选择根") + '">' + (ngAll.length ? '<optgroup label="' + T3("Nội tộc", "Clan", "内族") + '">' : "") + noi.map(function (p) { return opt(p, false); }).join("") + (ngAll.length ? '</optgroup><optgroup label="' + T3("Ngoại tộc (thông gia)", "In-laws", "外族（姻亲）") + '">' + ngAll.map(function (p) { return opt(p, true); }).join("") + "</optgroup>" : "") + "</select>" : "";
    return {
      title: T3("Cây 3D", "3D tree", "3D家族树"), after: mount,
      html: "<h1>🌌 " + T3("Cây 3D", "3D tree", "3D家族树") + "</h1><p class='muted c3-intro'>" + T3("Vuốt để xoay, hai ngón để phóng to, chạm vào lá để xem người đó. Chế độ “Tôi là ai” làm sáng đường từ bạn lên thủy tổ.", "Swipe to rotate, pinch to zoom, tap a leaf to see the person. “Who am I” lights the path from you to the founding ancestor.", "滑动旋转，双指缩放，点击树叶查看人物。“我是谁”会点亮从您到始祖的路径。") + "</p>" +
        '<div class="c3-wrap" id="c3-wrap"><canvas id="c3-gl"></canvas><canvas id="c3-cv" tabindex="0" aria-label="' + T3("Cây gia phả 3D", "3D family tree", "3D家族树") + '"></canvas>' +
        '<div class="c3-bar"><div class="c3-seg"><button type="button" data-act="c3-mode" data-k="all" class="on">' + T3("Toàn cảnh", "Overview", "全景") + '</button><button type="button" data-act="c3-mode" data-k="me">' + T3("Tôi là ai", "Who am I", "我是谁") + '</button></div>' + opts + "</div>" +
        '<div class="c3-tools"><button type="button" data-act="c3-z" data-v="0.8" aria-label="' + T3("Phóng to", "Zoom in", "放大") + '">＋</button><button type="button" data-act="c3-z" data-v="1.25" aria-label="' + T3("Thu nhỏ", "Zoom out", "缩小") + '">−</button><button type="button" data-act="c3-reset" aria-label="' + T3("Về toàn cảnh", "Reset view", "返回全景") + '">⟲</button><button type="button" data-act="c3-grow" aria-label="' + T3("Xem cây lớn theo đời", "Grow by generation", "按代生长") + '" title="' + T3("Xem cây lớn theo đời", "Grow by generation", "按代生长") + '">🌱</button><button type="button" data-act="c3-fish" aria-label="' + T3("Xem cá koi", "See koi", "看锦鲤") + '">🐟</button><button type="button" data-act="c3-sp" id="c3-sp" aria-label="' + T3("Hiện vợ/chồng", "Show spouses", "显示配偶") + '" class="on">♥</button><button type="button" data-act="c3-auto" id="c3-auto" aria-label="' + T3("Tự xoay", "Auto rotate", "自动旋转") + '">⏸</button><button type="button" data-act="c3-full" aria-label="' + T3("Toàn màn hình", "Full screen", "全屏") + '">⛶</button></div>' +
        '<div class="c3-tod" id="c3-tod-w"><button type="button" class="c3-todp" id="c3-todp" data-act="c3-todp" aria-label="' + T3("Chạy ngày đêm", "Day-night cycle", "昼夜循环") + '">▶</button><button type="button" class="c3-todp" id="c3-wx" data-act="c3-wx" aria-label="' + T3("Thời tiết", "Weather", "天气") + '" title="' + T3("Thời tiết", "Weather", "天气") + '">🌤️</button><button type="button" class="c3-todp" id="c3-snd" data-act="c3-snd" aria-label="' + T3("Âm thanh thiên nhiên", "Nature sounds", "自然声音") + '" title="' + T3("Âm thanh: thác, suối, dế", "Waterfall, stream, crickets", "瀑布、溪流、蟋蟀") + '">' + (sndPref() ? "🔊" : "🔇") + '</button><div class="c3-todr"><input type="range" id="c3-tod" min="0" max="24" step="0.02" value="' + todNow() + '" aria-label="' + T3("Thời gian trong ngày", "Time of day", "时间") + '"><div class="c3-todi"><span>🌙</span><span>🌅</span><span>☀️</span><span>🌇</span><span>🌙</span></div></div><b id="c3-tod-t">' + todFmt(todNow()) + '</b></div>' +
        '<div class="c3-me" id="c3-me"></div><div class="c3-card" id="c3-card"></div></div>' +
        '<p class="muted c3-leg"><span class="lg m"></span>' + T3("Nam", "Male", "男") + ' <span class="lg f"></span>' + T3("Nữ", "Female", "女") + ' <span class="lg d"></span>' + T3("Đã mất (đèn lồng, nhấp nháy là sắp giỗ)", "Deceased (lantern; blinking = memorial soon)", "已故（灯笼，闪烁为忌日将近）") + ' · ' + T3("Nụ: trẻ nhỏ", "Bud: young child", "花蕾：幼儿") + ' · <a href="#cay-song">' + T3("Xem cây phẳng", "Flat tree", "平面树") + '</a></p>'
    };
  };
  if (U.hubWrap) U.hubWrap("cay-3d");
  function meUi() {
    var box = document.getElementById("c3-me"); if (!box) return;
    if (ST.mode !== "me") { box.className = "c3-me"; box.innerHTML = ""; return; }
    box.className = "c3-me on";
    box.innerHTML = '<label>' + T3("Tôi là", "I am", "我是") + ' <select id="c3-pick" data-on="c3-pick"><option value="">— ' + T3("chọn tên", "choose a name", "选择姓名") + ' —</option>' + BD.nodes.map(function (n) { return '<option value="' + esc(n.id) + '"' + (n.id === ST.sel ? " selected" : "") + ">" + esc(U.nameOf(n.id)) + (U.gen(n.p) ? T3(" · đời " + U.gen(n.p), " · gen " + U.gen(n.p), " · 第" + U.gen(n.p) + "代") : "") + "</option>"; }).join("") + "</select></label>";
  }
  function segSync() { var w = document.getElementById("c3-wrap"); if (w) Array.prototype.forEach.call(w.querySelectorAll(".c3-seg button"), function (b) { b.classList.toggle("on", b.getAttribute("data-k") === ST.mode); }); }
  function mount() {
    var cv = document.getElementById("c3-cv"), wrap = document.getElementById("c3-wrap"), gcv = document.getElementById("c3-gl"); if (!cv || !wrap) return;
    if (SC) SC.stop(); BD = build(ST.root); var gl = null, sc = null;
    if (!cv.getContext || !cv.getContext("2d") && !gcv) { wrap.innerHTML = '<p class="muted">Thiết bị không hỗ trợ vẽ 3D. <a href="#cay-song">Xem cây phẳng</a></p>'; return; }
    if (!ST.noGL && gcv) { try { gl = gcv.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance" }); if (gl) sc = SceneGL(cv, gcv, wrap, BD, gl); } catch (e) { if (G.console) console.warn("GL lỗi, dùng bản 2D", e); sc = null; } }
    if (!sc) { if (gcv) gcv.style.display = "none"; wrap.classList.add("c3-2d"); sc = Scene2D(cv, wrap, BD); }
    ST.snd = sndPref(); SC = sc; SC.start(); segSync();
    var tsl = document.getElementById("c3-tod"), tlb = document.getElementById("c3-tod-t"), tbt = document.getElementById("c3-todp");
    if (tsl) { tsl.value = todNow(); if (tbt) tbt.textContent = ST.todPlay ? "⏸" : "▶"; tsl.addEventListener("input", function () { ST.todPlay = false; ST.tod = parseFloat(tsl.value); if (tlb) tlb.textContent = todFmt(ST.tod); if (tbt) tbt.textContent = "▶"; }); }
    var sb = document.getElementById("c3-sp"); if (sb) sb.classList.toggle("on", ST.sp);
    if (ST.sel && !BD.byKey[ST.sel]) ST.sel = "";
    if (G.TROI) { if (ST.troiF) G.TROI.off(ST.troiF); ST.troiF = troiThat; G.TROI.on(troiThat); }
    if (ST.wxUser) troiVe(ST.wx || "clear");
    meUi();
    if (ST.sel) SC.select(ST.sel); else if (ST.mode === "me" && ST.me && BD.byKey[ST.me]) { SC.select(ST.me); var pk = document.getElementById("c3-pick"); if (pk) pk.value = ST.me; }
    if (G.ResizeObserver) { var ro = new ResizeObserver(function () { if (!cv.isConnected) { ro.disconnect(); return; } SC.size(); }); ro.observe(wrap); }
  }
  function setFull(on) { ST.full = on; var w = document.getElementById("c3-wrap"); if (w) w.classList.toggle("full", on); document.documentElement.classList.toggle("c3-lock", on); if (SC) setTimeout(SC.size, 60); }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ST.full) setFull(false); });
  G.addEventListener("hashchange", function () { if (ST.full) setFull(false); });

  U.acts["c3-mode"] = function (el) {
    ST.mode = el.getAttribute("data-k") === "me" ? "me" : "all"; segSync(); meUi();
    if (ST.mode === "me") { var id = ST.sel && BD.by[ST.sel] ? ST.sel : (ST.me && BD.by[ST.me] ? ST.me : ""); if (id) { SC.select(id); var pk = document.getElementById("c3-pick"); if (pk) pk.value = id; } }
    else { SC.select(""); SC.reset(); }
  };
  U.ons["c3-pick"] = function (el) { SC.select(el.value || ""); };
  U.ons["c3-root"] = function (el) { ST.root = el.value; ST.ng = !!(U.dgNgoaiRoots && U.dgNgoaiRoots().some(function (p) { return p.id === el.value; }) && !U.rootsOf().some(function (p) { return p.id === el.value; })); ST.sel = ""; U.rerender(); };
  U.acts["c3-z"] = function (el) { if (SC) SC.zoom(+el.getAttribute("data-v")); };
  U.acts["c3-fish"] = function () {
    if (!SC || !SC.fish) return; var s = SC.fish(), w = document.getElementById("c3-wrap"); if (!w) return;
    var el = document.getElementById("c3-fl"); if (!el) { el = document.createElement("div"); el.id = "c3-fl"; el.className = "c3-fl"; w.appendChild(el); }
    el.textContent = s || T3("Về toàn cảnh", "Overview", "返回全景"); el.style.opacity = 1; clearTimeout(el._t); el._t = setTimeout(function () { el.style.opacity = 0; }, 3000);
  };
  U.acts["c3-reset"] = function () { if (SC) { SC.select(""); SC.reset(); } };
  U.acts["c3-x"] = function () { if (SC) { SC.select(""); if (ST.mode === "all") SC.reset(); } };
  U.acts["c3-me"] = function (el) { ST.me = el.getAttribute("data-id"); ST.mode = "me"; segSync(); meUi(); SC.select(ST.me); var pk = document.getElementById("c3-pick"); if (pk) pk.value = ST.me; };
  U.acts["c3-sp"] = function () { ST.sp = !ST.sp; ST.sel = ""; U.rerender(); };
  function sndPref() { try { return G.localStorage.getItem("gp.c3snd") !== "0"; } catch (e) { return true; } }
  var WXS = ["clear", "rain", "fog"], WXI = ["🌤️", "🌧️", "🌫️"], wxRaf = 0;
  function wxStop() { if (wxRaf) cancelAnimationFrame(wxRaf); wxRaf = 0; var o = document.getElementById("c3-wxc"); if (o) o.remove(); var f = document.getElementById("c3-fog"); if (f) f.remove(); }
  function wxApply(k) {
    wxStop(); ST.wx = k; if (SC && SC.rain) SC.rain(k === "rain"); var w = document.getElementById("c3-wrap"); if (!w || k === "clear") return;
    if (k === "fog") { var f = document.createElement("div"); f.id = "c3-fog"; f.className = "c3-fog"; w.appendChild(f); return; }
    var cvx = document.createElement("canvas"); cvx.id = "c3-wxc"; cvx.className = "c3-wxc"; w.appendChild(cvx); var cx = cvx.getContext("2d"), dr = [], i; for (i = 0; i < 220; i++) dr.push([Math.random(), Math.random(), .6 + Math.random() * .8]);
    (function loop(ts) { if (!cvx.isConnected) return; var W = cvx.clientWidth, H = cvx.clientHeight, dp = Math.min(2, G.devicePixelRatio || 1); if (cvx.width !== W * dp) { cvx.width = W * dp; cvx.height = H * dp; } cx.setTransform(dp, 0, 0, dp, 0, 0); cx.clearRect(0, 0, W, H); cx.fillStyle = "rgba(40,55,75,.18)"; cx.fillRect(0, 0, W, H); cx.strokeStyle = "rgba(215,228,245,.5)"; cx.lineWidth = 1; cx.beginPath(); var t = ts / 1000; dr.forEach(function (r) { var x = ((r[0] * W - t * 80 * r[2]) % W + W) % W, y = (r[1] * H + t * 560 * r[2]) % H; cx.moveTo(x, y); cx.lineTo(x - 5, y + 15 * r[2]); }); cx.stroke(); wxRaf = requestAnimationFrame(loop); })(performance.now());
  }
  function troiVe(k) { if (!document.getElementById("c3-wrap")) return; wxApply(k); var b = document.getElementById("c3-wx"); if (b) b.textContent = WXI[WXS.indexOf(k)]; }
  // trời thật ở TP.HCM, trừ khi người xem tự chọn
  function troiThat() { if (ST.wxUser || !G.TROI) return; var k = G.TROI.kind(); troiVe(k === "rain" || k === "fog" ? k : "clear"); }
  U.acts["c3-wx"] = function (el) { ST.wxUser = 1; var k = WXS[(WXS.indexOf(ST.wx || "clear") + 1) % 3]; wxApply(k); el.textContent = WXI[WXS.indexOf(k)]; };
  U.acts["c3-snd"] = function (el) { var on = !(SC && SC.playing && SC.playing()); try { G.localStorage.setItem("gp.c3snd", on ? "1" : "0"); } catch (e) {} ST.snd = on; el.textContent = on ? "🔊" : "🔇"; if (SC && SC.sound) SC.sound(on); };
  U.acts["c3-todp"] = function (el) { ST.todPlay = !ST.todPlay; el.textContent = ST.todPlay ? "⏸" : "▶"; };
  U.acts["c3-grow"] = function () { if (SC && SC.grow) SC.grow(); };
  U.acts["c3-auto"] = function (el) { ST.auto = !ST.auto; el.textContent = ST.auto ? "⏸" : "▶"; };
  U.acts["c3-full"] = function () { setFull(!ST.full); };
})(typeof window !== "undefined" ? window : globalThis);
