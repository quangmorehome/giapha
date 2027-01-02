/*MOD:phimho*/
// Phim tua dòng họ: trình chiếu từ đời đầu đến nay, có nhạc, lưu được thành video
(function (root) {
  "use strict";
  var GP = root.GP, U = GP && GP.ui; if (!U || !U.pages) return;
  var P = U.pages, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  ["vi", "en", "zh"].forEach(function (l, i) { (GP.STR[l] = GP.STR[l] || {})["nav.phim_ho"] = ["Phim dòng họ", "Family film", "家族影片"][i]; });
  function scenes() {
    var list = U.view().list, byId = {}, memo = {};
    list.forEach(function (p) { byId[p.id] = p; });
    function gen(p, seen) { if (memo[p.id] !== undefined) return memo[p.id]; seen = seen || {}; if (seen[p.id]) return 0; seen[p.id] = 1; var up = byId[p.cha_id] || byId[p.me_id]; return (memo[p.id] = up ? gen(up, seen) + 1 : 0); }
    var gens = [];
    list.forEach(function (p) { if (!p.cha_id && !p.me_id) return; var g = gen(p); (gens[g] = gens[g] || []).push(p); });
    // người không ghi cha mẹ nhưng có con là tổ đời đầu (dâu rể không tính)
    var root0 = list.filter(function (p) { return !byId[p.cha_id] && !byId[p.me_id] && list.some(function (k) { return k.cha_id === p.id; }); }).filter(function (p) { return list.some(function (k) { return k.cha_id === p.id && gen(k) === 1; }); });
    if (root0.length) gens[0] = root0;
    gens = gens.filter(Boolean);
    var years = list.map(function (p) { return +(p.sinh && p.sinh.nam) || 0; }).filter(Boolean), first = years.length ? Math.min.apply(null, years) : 0;
    var out = [{ kind: "title", d: 5000, a: L("Dòng chảy một dòng họ", "The story of a family", "家族长河"), b: first ? L("Từ năm " + first + " đến hôm nay", "From " + first + " to today", first + " 年至今") : "" }];
    gens.forEach(function (ps, i) {
      ps.sort(function (a, b) { return (+(a.sinh && a.sinh.nam) || 9999) - (+(b.sinh && b.sinh.nam) || 9999); });
      var ys = ps.map(function (p) { return +(p.sinh && p.sinh.nam) || 0; }).filter(Boolean);
      for (var k = 0; k < ps.length && k < 32; k += 8) out.push({ kind: "gen", d: 5200, n: i + 1, a: L("Đời thứ " + (i + 1), "Generation " + (i + 1), "第 " + (i + 1) + " 代"), b: ys.length ? Math.min.apply(null, ys) + (Math.max.apply(null, ys) > Math.min.apply(null, ys) ? " – " + Math.max.apply(null, ys) : "") : "", more: k + 8 >= 32 && ps.length > 32 ? ps.length - 32 : 0,
        names: ps.slice(k, k + 8).map(function (p) { return { n: U.nameOf(p.id), y: p.con_song === false ? [p.sinh && p.sinh.nam || "?", p.mat && p.mat.nam || "?"].join("–") : p.sinh && p.sinh.nam || "", dead: p.con_song === false }; }) });
    });
    var dead = list.filter(function (p) { return p.con_song === false; }).length;
    out.push({ kind: "stat", d: 5500, a: L("Hôm nay", "Today", "今天"), stats: [[gens.length, L("đời", "generations", "代")], [list.length, L("thành viên", "members", "成员")], [list.length - dead, L("người đang sống", "living", "在世")]] });
    if (dead) out.push({ kind: "title", d: 5500, a: L("Nhớ về tiên tổ", "In remembrance", "缅怀先祖"), b: L("Cây có cội, nước có nguồn", "Every river has a source", "树有根，水有源") });
    out.push({ kind: "title", d: 5000, a: L("Con cháu muôn đời sum vầy", "Together for generations", "子孙团圆"), b: "Gia phả dòng họ" });
    return { list: out, count: list.length };
  }
  var HEAD = '"Be Vietnam Pro", system-ui, sans-serif', NAME = '"Playfair Display", "Noto Serif", Georgia, serif';
  function ease(k) { k = Math.max(0, Math.min(1, k)); return 1 - Math.pow(1 - k, 3); }
  function start(box, data) {
    var S = data.list, cv = box.querySelector("canvas"), c = cv.getContext("2d");
    var W = 720, H = 1280, t = 0, last = 0, playing = false, ac = null, out = null, gain = null, music = 0, note = 0, busy = false, rec = null;
    cv.width = W; cv.height = H;
    var total = S.reduce(function (n, s) { return n + s.d; }, 0);
    var flies = []; for (var i = 0; i < 70; i++) flies.push([Math.random(), Math.random(), Math.random() * 6.28, .3 + Math.random()]);
    var playBtn = box.querySelector(".pm-play"), bar = box.querySelector(".pm-bar i");
    function fit(text, font, size, max) { do { c.font = font.replace("#", size); size -= 2; } while (c.measureText(text).width > max && size > 16); }
    function line(text, x, y, font, size, color, alpha) { if (!text || alpha <= 0) return; c.globalAlpha = alpha; fit(text, font, size, W - 80); c.fillStyle = color; c.fillText(text, x, y); c.globalAlpha = 1; }
    function draw(time) {
      var acc = 0, i = 0; while (i < S.length - 1 && time >= acc + S[i].d) acc += S[i++].d;
      var s = S[i], el = time - acc, a = Math.min(ease(el / 700), i === S.length - 1 ? 1 : ease((s.d - el) / 600)), warm = i / S.length;
      var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#070a1f"); g.addColorStop(1, "hsl(" + (265 + 90 * warm) + ",45%," + (10 + 9 * warm) + "%)"); c.fillStyle = g; c.fillRect(0, 0, W, H);
      var r = c.createRadialGradient(W / 2, H * .42, 0, W / 2, H * .42, H * .5); r.addColorStop(0, "rgba(255,190,100,.16)"); r.addColorStop(1, "rgba(255,190,100,0)"); c.fillStyle = r; c.fillRect(0, 0, W, H);
      flies.forEach(function (f) { var y = ((f[1] - time / 60000 * f[3]) % 1 + 1) % 1; c.globalAlpha = .25 + .35 * Math.abs(Math.sin(time / 900 + f[2])); c.fillStyle = "#ffe2a8"; c.beginPath(); c.arc(f[0] * W + Math.sin(time / 2000 + f[2]) * 18, y * H, 1.4 + f[3], 0, 6.283); c.fill(); }); c.globalAlpha = 1;
      // dòng chảy: sợi vàng xuyên suốt phim
      c.strokeStyle = "rgba(232,201,138,.35)"; c.lineWidth = 2; c.beginPath(); for (var y = 0; y <= H; y += 24) { var x = 54 + Math.sin(y / 190 + time / 2600) * 20; if (y) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke();
      var dot = (time / total) * H; c.fillStyle = "#ffe9b0"; c.beginPath(); c.arc(54 + Math.sin(dot / 190 + time / 2600) * 20, dot, 7, 0, 6.283); c.fill();
      c.textAlign = "center"; c.textBaseline = "middle"; c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 12;
      var rise = (1 - ease(el / 900)) * 30;
      if (s.kind === "title") {
        line(s.a, W / 2, H * .43 + rise, "600 #px " + NAME, 62, "#f6e3b4", a);
        var w = 240 * ease((el - 500) / 900); c.globalAlpha = a; c.fillStyle = "#e8c98a"; c.fillRect(W / 2 - w / 2, H * .43 + 62, w, 2); c.globalAlpha = 1;
        line(s.b, W / 2, H * .43 + 118, "300 #px " + HEAD, 32, "#e9e2d4", a * ease((el - 900) / 800));
      } else if (s.kind === "gen") {
        line(s.a, W / 2, 150 + rise, "600 #px " + NAME, 70, "#f6e3b4", a);
        line(s.b, W / 2, 222, "300 #px " + HEAD, 30, "#e9e2d4", a);
        s.names.forEach(function (p, j) {
          var k = ease((el - 500 - j * 190) / 700), yy = 340 + j * 103 + (1 - k) * 26;
          line(p.n, W / 2 + 20, yy, "600 #px " + NAME, 42, p.dead ? "#ecd29a" : "#ffffff", a * k);
          line(String(p.y), W / 2 + 20, yy + 38, "300 #px " + HEAD, 23, "rgba(233,226,212,.75)", a * k);
        });
        if (s.more) line(L("… và " + s.more + " người nữa", "… and " + s.more + " more", "…… 另有 " + s.more + " 人"), W / 2, H - 90, "300 #px " + HEAD, 28, "#e9e2d4", a);
      } else {
        line(s.a, W / 2, 240, "600 #px " + NAME, 60, "#f6e3b4", a);
        s.stats.forEach(function (v, j) { var k = ease((el - 400 - j * 450) / 1400); line(String(Math.round(v[0] * k)), W / 2, 470 + j * 240, "600 #px " + NAME, 130, "#ffffff", a * Math.min(1, k * 3)); line(v[1], W / 2, 565 + j * 240, "300 #px " + HEAD, 32, "#e8c98a", a * k); });
      }
      c.shadowBlur = 0; bar.style.width = Math.min(100, time / total * 100) + "%";
    }
    // nhạc nền ngũ cung tự tạo, không dùng bản nhạc có sẵn
    function audio() {
      if (!ac) { var A = root.AudioContext || root.webkitAudioContext; if (!A) return; ac = new A(); gain = ac.createGain(); gain.connect(ac.destination); if (ac.createMediaStreamDestination) { out = ac.createMediaStreamDestination(); gain.connect(out); } }
      ac.resume();
    }
    var SCALE = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3], TUNE = [0, 2, 3, 4, 3, 2, 1, 0, 2, 4, 5, 4, 3, 1, 2, 0];
    function tone(f, dur, vol, type) { var o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0.0001, n); g.gain.exponentialRampToValueAtTime(vol, n + .03); g.gain.exponentialRampToValueAtTime(0.0001, n + dur); o.connect(g); g.connect(gain); o.start(n); o.stop(n + dur + .05); }
    function beat() { if (!ac) return; tone(SCALE[TUNE[note % TUNE.length]], 2.2, .13, "triangle"); tone(SCALE[TUNE[note % TUNE.length]] * 2, 1.2, .025, "sine"); if (note % 4 === 0) tone(SCALE[[0, 3, 4, 0][(note / 4) % 4]] / 2, 3.4, .11, "sine"); note++; }
    function loop(ts) {
      if (!cv.isConnected) { clearInterval(music); if (rec && rec.state !== "inactive") rec.stop(); if (ac) ac.close(); return; }
      root.requestAnimationFrame(loop);
      if (playing) { t += Math.min(250, ts - (last || ts)); if (t >= total) { t = total - 1; stop(); } } last = ts; draw(playing || t ? t : 2000);
    }
    function play(from) { if (from !== undefined) { t = from; note = 0; } else if (t >= total - 1) { t = 0; note = 0; } audio(); playing = true; playBtn.textContent = "⏸"; clearInterval(music); beat(); music = setInterval(beat, 720); }
    function stop() { playing = false; playBtn.textContent = "▶"; clearInterval(music); if (rec && rec.state !== "inactive") rec.stop(); }
    playBtn.onclick = function () { if (busy) return; if (playing) stop(); else play(); };
    cv.onclick = playBtn.onclick;
    box.querySelector(".pm-full").onclick = function () { box.classList.toggle("full"); };
    var wrap = box.parentNode, btn = wrap.querySelector(".pm-rec"), panel = wrap.querySelector(".pm-out");
    var secs = Math.ceil(total / 1000);
    btn.onclick = function () {
      if (busy) { stop(); return; }
      panel.hidden = false;
      if (!root.MediaRecorder || !cv.captureStream) { panel.textContent = L("Trình duyệt này chưa quay được video. Hãy dùng Safari hoặc Chrome bản mới, hoặc ghi màn hình.", "This browser cannot record video.", "此浏览器无法录制视频。"); return; }
      audio(); var stream = cv.captureStream(30); if (out) out.stream.getAudioTracks().forEach(function (x) { stream.addTrack(x); });
      var type = ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm"].filter(function (x) { return MediaRecorder.isTypeSupported(x); })[0], parts = [];
      try { rec = new MediaRecorder(stream, type ? { mimeType: type, videoBitsPerSecond: 4e6 } : {}); } catch (e) { if (root.console) console.warn(e); panel.textContent = L("Không quay được video trên máy này.", "Recording failed.", "录制失败。"); return; }
      busy = true; panel.textContent = L("Đang quay " + secs + " giây. Giữ màn hình mở, đừng chuyển trang.", "Recording " + secs + "s. Keep this page open.", "录制 " + secs + " 秒，请勿离开页面。"); btn.textContent = L("Dừng và lưu phần đã quay", "Stop and save", "停止并保存");
      rec.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
      rec.onstop = function () {
        busy = false; btn.textContent = L("🎬 Lưu thành video", "🎬 Save as video", "🎬 保存视频"); if (!cv.isConnected) return;
        var mime = (rec.mimeType || type || "video/webm").split(";")[0], name = "phim-dong-ho" + (mime.indexOf("mp4") >= 0 ? ".mp4" : ".webm"), blob = new Blob(parts, { type: mime }), url = URL.createObjectURL(blob), file = null;
        try { file = new File([blob], name, { type: mime }); } catch (e) {}
        var can = file && navigator.canShare && navigator.canShare({ files: [file] });
        panel.innerHTML = "<video controls playsinline src='" + url + "'></video><div class='pm-row'>" + (can ? "<button type='button' class='btn pm-share'>" + L("Gửi video", "Send", "发送") + "</button>" : "") + "<a class='btn' download='" + name + "' href='" + url + "'>" + L("Tải về máy", "Download", "下载") + "</a></div>";
        if (can) panel.querySelector(".pm-share").onclick = function () { navigator.share({ files: [file] }).catch(function () {}); };
      };
      rec.start(1000); play(0);
    };
    root.requestAnimationFrame(loop);
  }
  var seq = 0;
  P["phim-ho"] = function () {
    var id = "pm-" + (++seq), data = scenes(), title = L("Phim dòng họ", "Family film", "家族影片");
    var tries = 0; if (data.count) (function wait() { var el = document.getElementById(id); if (el) return start(el, data); if (++tries < 60) root.setTimeout(wait, 30); })();
    var secs = Math.ceil(data.list.reduce(function (n, s) { return n + s.d; }, 0) / 1000);
    return { title: title, html: "<h1>" + esc(title) + "</h1>" + (data.count ? "<p class='muted'>" + esc(L("Phim dài khoảng " + secs + " giây, đi từ đời đầu đến hôm nay. Bấm ▶ để xem.", "About " + secs + " seconds, from the first generation to today.", "约 " + secs + " 秒，从第一代至今。")) + "</p><div><div class='pm' id='" + id + "'><canvas role='img' aria-label='" + esc(title) + "'></canvas><div class='pm-bar'><i></i></div><div class='pm-bt'><button type='button' class='pm-play' aria-label='" + L("Phát hoặc tạm dừng", "Play or pause", "播放/暂停") + "'>▶</button><button type='button' class='pm-full' aria-label='" + L("Toàn màn hình", "Full screen", "全屏") + "'>⛶</button></div></div><p><button type='button' class='btn pm-rec'>" + L("🎬 Lưu thành video", "🎬 Save as video", "🎬 保存视频") + "</button></p><div class='pm-out' hidden></div></div>" : "<p class='muted'>" + esc(L("Chưa có dữ liệu để dựng phim.", "No data yet.", "暂无数据。")) + "</p>") };
  };
  var g = U.GROUPS.filter(function (x) { return x[0] === "tu-lieu"; })[0];
  if (g && !g[2].some(function (x) { return x[0] === "phim-ho"; })) g[2].splice(1, 0, ["phim-ho", "nav.phim_ho"]);
})(typeof window !== "undefined" ? window : globalThis);
/*END:phimho*/
