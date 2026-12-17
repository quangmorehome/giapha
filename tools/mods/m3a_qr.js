/*MOD:qr*/
;(function (G) {
  "use strict";
  var GP = G.GP = G.GP || {};
  var EC = [null, [10, [[1, 16]]], [16, [[1, 28]]], [26, [[1, 44]]], [18, [[2, 32]]], [24, [[2, 43]]], [16, [[4, 27]]], [18, [[4, 31]]], [22, [[2, 38], [2, 39]]], [22, [[3, 36], [2, 37]]], [26, [[4, 43], [1, 44]]]];
  var AL = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
  var EXP = [], LOG = [];
  (function () { var x = 1; for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; })();
  function gmul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }
  function rsGen(n) { var g = [1]; for (var i = 0; i < n; i++) { var ng = new Array(g.length + 1).fill(0); for (var j = 0; j < g.length; j++) { ng[j] ^= g[j]; ng[j + 1] ^= gmul(g[j], EXP[i]); } g = ng; } return g; }
  function rsEnc(data, n) { var g = rsGen(n), r = new Array(n).fill(0); data.forEach(function (d) { var f = d ^ r[0]; r.shift(); r.push(0); if (f) for (var i = 0; i < n; i++) r[i] ^= gmul(g[i + 1], f); }); return r; }
  function utf8(s) { var o = []; unescape(encodeURIComponent(s)).split("").forEach(function (c) { o.push(c.charCodeAt(0)); }); return o; }
  function bch(v, poly, deg) { var d = v << deg; var pl = poly.toString(2).length; while (d.toString(2).length >= pl) d ^= poly << (d.toString(2).length - pl); return (v << deg) | d; }
  function build(text) {
    var bytes = utf8(text), ver = 0, i, j;
    for (i = 1; i <= 10; i++) { var cap = EC[i][1].reduce(function (a, b) { return a + b[0] * b[1]; }, 0); if (bytes.length + (i < 10 ? 2 : 3) <= cap) { ver = i; break; } }
    if (!ver) return null;
    var cw = EC[ver][1].reduce(function (a, b) { return a + b[0] * b[1]; }, 0), bits = [];
    function put(v, n) { for (var k = n - 1; k >= 0; k--) bits.push((v >> k) & 1); }
    put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); bytes.forEach(function (b) { put(b, 8); });
    for (i = 0; i < 4 && bits.length < cw * 8; i++) bits.push(0); while (bits.length % 8) bits.push(0);
    var data = []; for (i = 0; i < bits.length; i += 8) { var v = 0; for (j = 0; j < 8; j++) v = (v << 1) | bits[i + j]; data.push(v); }
    for (i = 0; data.length < cw; i++) data.push(i % 2 ? 0x11 : 0xec);
    var ecn = EC[ver][0], blocks = [], pos = 0;
    EC[ver][1].forEach(function (g) { for (var k = 0; k < g[0]; k++) { var d = data.slice(pos, pos + g[1]); pos += g[1]; blocks.push({ d: d, e: rsEnc(d, ecn) }); } });
    var out = [], maxd = Math.max.apply(0, blocks.map(function (b) { return b.d.length; }));
    for (i = 0; i < maxd; i++) blocks.forEach(function (b) { if (i < b.d.length) out.push(b.d[i]); });
    for (i = 0; i < ecn; i++) blocks.forEach(function (b) { out.push(b.e[i]); });
    var N = ver * 4 + 17, M = [], F = [];
    for (i = 0; i < N; i++) { M.push(new Array(N).fill(0)); F.push(new Array(N).fill(false)); }
    function setf(r, c, v) { if (r >= 0 && c >= 0 && r < N && c < N) { M[r][c] = v ? 1 : 0; F[r][c] = true; } }
    function finder(r, c) { for (var y = -1; y <= 7; y++) for (var x = -1; x <= 7; x++) { var on = x >= 0 && x <= 6 && y >= 0 && y <= 6 && (x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4)); setf(r + y, c + x, on); } }
    finder(0, 0); finder(0, N - 7); finder(N - 7, 0);
    for (i = 8; i < N - 8; i++) { setf(6, i, i % 2 === 0); setf(i, 6, i % 2 === 0); }
    var al = AL[ver]; al.forEach(function (r) { al.forEach(function (c) { var lm = al[al.length - 1]; if ((r === 6 && c === 6) || (r === 6 && c === lm) || (r === lm && c === 6)) return; for (var y = -2; y <= 2; y++) for (var x = -2; x <= 2; x++) setf(r + y, c + x, Math.max(Math.abs(x), Math.abs(y)) !== 1); }); });
    setf(N - 8, 8, true);
    for (i = 0; i < 9; i++) { F[8][i] = true; F[i][8] = true; } for (i = 0; i < 8; i++) { F[8][N - 1 - i] = true; F[N - 1 - i][8] = true; }
    if (ver >= 7) { var vi = bch(ver, 0x1f25, 12); for (i = 0; i < 18; i++) { var b = (vi >> i) & 1, a = Math.floor(i / 3), c2 = i % 3 + N - 11; setf(a, c2, b); setf(c2, a, b); } }
    var dbits = []; out.forEach(function (b) { for (var k = 7; k >= 0; k--) dbits.push((b >> k) & 1); });
    var cells = [], bi = 0, up = true;
    for (var col = N - 1; col > 0; col -= 2) { if (col === 6) col--; for (var n = 0; n < N; n++) { var r = up ? N - 1 - n : n; for (var cc = 0; cc < 2; cc++) { var c3 = col - cc; if (!F[r][c3]) cells.push([r, c3, bi < dbits.length ? dbits[bi++] : 0]); } } up = !up; }
    var MASK = [function (r, c) { return (r + c) % 2 === 0; }, function (r) { return r % 2 === 0; }, function (r, c) { return c % 3 === 0; }, function (r, c) { return (r + c) % 3 === 0; }, function (r, c) { return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; }, function (r, c) { return (r * c) % 2 + (r * c) % 3 === 0; }, function (r, c) { return ((r * c) % 2 + (r * c) % 3) % 2 === 0; }, function (r, c) { return ((r + c) % 2 + (r * c) % 3) % 2 === 0; }];
    function withMask(mk) {
      var X = M.map(function (row) { return row.slice(); });
      cells.forEach(function (q) { X[q[0]][q[1]] = q[2] ^ (MASK[mk](q[0], q[1]) ? 1 : 0); });
      var fi = bch((0 << 3) | mk, 0x537, 10) ^ 0x5412; // ECC M = 00
      for (var k = 0; k < 15; k++) { var bt = (fi >> k) & 1; var r1 = k < 6 ? k : k < 8 ? k + 1 : 8, c1 = k < 8 ? 8 : 14 - k + (k >= 9 ? 0 : 0); if (k < 8) { X[k < 6 ? k : k + 1][8] = bt; } else { X[8][k < 9 ? 15 - k - 0 : 14 - k] = bt; }
        if (k < 8) X[8][N - 1 - k] = bt; else X[N - 15 + k][8] = bt; }
      return X;
    }
    function pen(X) {
      var s = 0, r, c, run, k;
      for (var t = 0; t < 2; t++) for (r = 0; r < N; r++) { run = 1; for (c = 1; c <= N; c++) { var a = c < N ? (t ? X[c][r] : X[r][c]) : -1, b2 = t ? X[c - 1][r] : X[r][c - 1]; if (a === b2) run++; else { if (run >= 5) s += run - 2; run = 1; } } }
      for (r = 0; r < N - 1; r++) for (c = 0; c < N - 1; c++) if (X[r][c] === X[r][c + 1] && X[r][c] === X[r + 1][c] && X[r][c] === X[r + 1][c + 1]) s += 3;
      var pa = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], pb = pa.slice().reverse();
      for (r = 0; r < N; r++) for (c = 0; c <= N - 11; c++) for (var tt = 0; tt < 2; tt++) { var ok1 = true, ok2 = true; for (k = 0; k < 11; k++) { var v = tt ? X[c + k][r] : X[r][c + k]; if (v !== pa[k]) ok1 = false; if (v !== pb[k]) ok2 = false; } if (ok1) s += 40; if (ok2) s += 40; }
      var dk = 0; X.forEach(function (row) { row.forEach(function (v) { dk += v; }); }); s += Math.floor(Math.abs(dk * 100 / (N * N) - 50) / 5) * 10; return s;
    }
    var best = null, bp = 1e9; for (var m = 0; m < 8; m++) { var X = withMask(m), p = pen(X); if (p < bp) { bp = p; best = X; } }
    return best;
  }
  function svg(text, px, fg, bg) {
    var X = build(text); if (!X) return ""; var N = X.length, q = 3, d = "";
    X.forEach(function (row, r) { row.forEach(function (v, c) { if (v) d += "M" + (c + q) + " " + (r + q) + "h1v1h-1z"; }); });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (N + q * 2) + " " + (N + q * 2) + '" width="' + (px || 200) + '" height="' + (px || 200) + '" shape-rendering="crispEdges" role="img" aria-label="Mã QR"><rect width="100%" height="100%" fill="' + (bg || "#fff") + '"/><path d="' + d + '" fill="' + (fg || "#000") + '"/></svg>';
  }
  GP.qr = { matrix: build, svg: svg };
})(typeof window !== "undefined" ? window : globalThis);
/*END:qr*/
