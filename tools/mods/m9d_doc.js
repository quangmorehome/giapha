/*MOD:doc*/
;(function (G) {
  "use strict";
  var GP = G.GP, U = GP.ui, P = U.pages, esc = U.esc;
  function L(v, e, z) { return U.lang === "en" ? e : U.lang === "zh" ? z : v; }
  var KV = "gp.rd.view", KF = "gp.rd.fs", KS = "gp.rd.sp", KVO = "gp.rd.voice2";
  function ls(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function ss(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var VIEW = ls(KV, "doc"), FS = +ls(KF, "1.1") || 1.1, SPD = +ls(KS, "1") || 1, VOICE = ls(KVO, "");
  var LAST = null, PROBE = false, Q = [], SP = { on: false, pause: false, i: 0, gen: 0 };
  // Giọng thu sẵn (assets/doc): mỗi đoạn một file, tên theo mã băm của chữ; sửa chữ thì tự quay về giọng máy
  var MAN = null, KT = [], AU = null, BAD = {};
  function hs(t) { var x = 0x811c9dc5; for (var i = 0; i < t.length; i++) x = Math.imul(x ^ t.charCodeAt(i), 0x01000193) >>> 0; return ("0000000" + x.toString(16)).slice(-8) + "-" + t.length.toString(16); }
  function useRec() { return !!MAN && (VOICE === "" || VOICE === "rec"); }
  function recOf(k) { if (!useRec() || !KT[k]) return ""; var h = hs(KT[k]); return MAN[h] && !BAD[h] ? h : ""; }
  function loadMan() {
    if (MAN || !G.fetch) return;
    G.fetch("assets/doc/index.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (a) {
      if (!a || !a.length) return; MAN = {}; a.forEach(function (h) { MAN[h] = 1; });
      var sel = document.getElementById("rd-voice"); if (sel) sel.outerHTML = voiceSel();
    }).catch(function () {});
  }
  function hush() { try { G.speechSynthesis.cancel(); } catch (e) {} if (AU) { AU.onended = AU.onerror = null; try { AU.pause(); } catch (e) {} } }
  function playRec(h, k, gen) {
    if (!AU) AU = new G.Audio();
    var fail = function () { if (!SP.on || gen !== SP.gen || BAD[h]) return; BAD[h] = 1; next(); };
    AU.onended = function () { if (!SP.on || gen !== SP.gen) return; while (SP.i < Q.length && Q[SP.i].k === k) SP.i++; spSync(); setTimeout(function () { if (SP.on && !SP.pause && gen === SP.gen) next(); }, 250 / SPD); };
    AU.onerror = fail; AU.src = "assets/doc/" + h + ".mp3"; AU.defaultPlaybackRate = AU.playbackRate = SPD;
    spSync(); var pr = AU.play(); if (pr && pr.catch) pr.catch(function (e) { if (e && e.name !== "AbortError") fail(); });
  }
  var ps = P.sach;
  P.sach = function () {
    if (U.docBook) { LAST = U.docBook; if (PROBE) return { title: U.docBook.clan, html: "<div></div>" }; }
    return ps.apply(this, arguments);
  };
  var po = P.tap;
  var gt = P["gioi-thieu"];
  if (gt) P["gioi-thieu"] = function () { var o = gt.apply(this, arguments); if (o && typeof o.html === "string") o = Object.assign({}, o, { html: o.html + '<p class="muted">' + esc(L("Giọng đọc thu sẵn trong sách được tạo bằng Piper, mô hình vi_VN-vais1000 (bộ dữ liệu VAIS-1000, giấy phép CC BY 4.0).", "Recorded narration: Piper voice vi_VN-vais1000 (VAIS-1000 dataset, CC BY 4.0).", "朗读语音：Piper vi_VN-vais1000（VAIS-1000 数据集，CC BY 4.0）。")) + "</p>" }); return o; };
  function can() { return "speechSynthesis" in G && typeof G.SpeechSynthesisUtterance !== "undefined"; }
  function viVoices() { try { return (G.speechSynthesis.getVoices() || []).filter(function (v) { return /^vi/i.test(v.lang) || /viet/i.test(v.name); }); } catch (e) { return []; } }
  function score(v) { var n = v.name || "", s = 0; if (/neural|online|natural/i.test(n)) s += 5; if (/google/i.test(n)) s += 3; if (/premium|enhanced/i.test(n)) s += 2; if (!v.localService) s += 1; if (/compact/i.test(n)) s -= 2; return s; }
  function pickVoice() { var vs = viVoices(); if (!vs.length) return null; var m = vs.filter(function (v) { return v.voiceURI === VOICE || v.name === VOICE; })[0]; if (m) return m; return vs.slice().sort(function (a, b) { return score(b) - score(a); })[0]; }
  function sents(s) {
    var parts = String(s).replace(/\s+/g, " ").trim().split(/(?<=[.!?…;:])\s+/), out = [], cur = "";
    parts.forEach(function (x) { if (cur && (cur + " " + x).length > 200) { out.push(cur); cur = x; } else cur = cur ? cur + " " + x : x; });
    if (cur) out.push(cur); return out;
  }
  function build(d) {
    var tmp = document.createElement("div"), h = "";
    h += '<div class="rd-cover"><small>' + esc(d.tag || "") + "</small><h1>" + esc(d.clan || "") + "</h1>" + (d.sub ? "<p><em>" + esc(d.sub) + "</em></p>" : "") + "</div>";
    (d.front || []).forEach(function (f) { h += "<h2>" + esc(f[0]) + "</h2>" + String(f[1]).split(/\n\s*\n/).map(function (x) { return "<p>" + esc(x) + "</p>"; }).join(""); });
    (d.arts || []).forEach(function (a) { h += "<h2>" + esc(a.title) + "</h2>" + a.html; });
    if (d.docRefs) h += "<h2>" + esc(L("Ghi chú", "Notes", "注")) + "</h2>" + d.docRefs;
    tmp.innerHTML = h; Q = []; KT = []; var k = 0; loadMan();
    Array.prototype.forEach.call(tmp.querySelectorAll("h1,h2,h3,h4,p,li"), function (el) {
      var tx = (el.textContent || "").replace(/\s+/g, " ").trim(); if (!tx) return; el.setAttribute("data-k", k); KT[k] = /^H/.test(el.tagName) ? tx + "." : tx;
      sents(/^H/.test(el.tagName) ? tx + "." : tx).forEach(function (s, j) { Q.push({ t: s, k: k, first: j === 0 }); }); k++;
    });
    return tmp.innerHTML;
  }
  function spSync() {
    var b = document.getElementById("rd-say"), p = document.getElementById("rd-pause"), st = document.getElementById("rd-st"); if (!b) return;
    b.textContent = SP.on ? "⏹ " + L("Dừng", "Stop", "停止") : "🔊 " + L("Nghe kể", "Listen", "收听"); b.classList.toggle("on", SP.on);
    if (p) { p.hidden = !SP.on; p.textContent = SP.pause ? "▶ " + L("Tiếp", "Resume", "继续") : "⏸ " + L("Tạm dừng", "Pause", "暂停"); }
    if (st) st.textContent = SP.on && Q.length ? Math.min(SP.i + 1, Q.length) + "/" + Q.length : "";
    Array.prototype.forEach.call(document.querySelectorAll("#rd-root .rd-say"), function (e) { e.classList.remove("rd-say"); });
    if (SP.on && Q[SP.i]) { var el = document.querySelector('#rd-root [data-k="' + Q[SP.i].k + '"]'); if (el) { el.classList.add("rd-say"); if (Q[SP.i].first && el.scrollIntoView) { try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { el.scrollIntoView(); } } } }
  }
  function stop() { SP.gen++; hush(); SP.on = false; SP.pause = false; SP.i = 0; spSync(); }
  function next() {
    if (!SP.on) return; if (SP.i >= Q.length) { stop(); return; }
    var gen = SP.gen, q = Q[SP.i], rh = recOf(q.k); if (rh) { playRec(rh, q.k, gen); return; } var u = new G.SpeechSynthesisUtterance(q.t); u.lang = "vi-VN"; u.rate = Math.min(2, 0.95 * SPD); u.pitch = 1; u.volume = 1;
    var v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; }
    u.onend = function () { if (!SP.on || gen !== SP.gen) return; SP.i++; spSync(); var nq = Q[SP.i]; setTimeout(function () { if (SP.on && gen === SP.gen) next(); }, (nq && nq.first ? 380 : 120) / SPD); };
    u.onerror = function (e) { if (!SP.on || gen !== SP.gen) return; if (e && (e.error === "canceled" || e.error === "interrupted")) return; SP.i++; next(); };
    spSync(); G.speechSynthesis.speak(u);
  }
  function startFrom(i) { SP.gen++; hush(); SP.on = true; SP.pause = false; SP.i = i || 0; if (Q[SP.i] && recOf(Q[SP.i].k)) next(); else setTimeout(next, 60); } // iPhone chỉ cho phát âm thanh ngay trong lúc chạm
  U.acts["rd-say"] = function () { if (!can() || !Q.length) return; if (SP.on) { stop(); return; } startFrom(0); };
  U.acts["rd-pause"] = function () { if (!SP.on) return; var rec = Q[SP.i] && recOf(Q[SP.i].k) && AU; try { if (SP.pause) { SP.pause = false; if (rec) { if (AU.ended) next(); else AU.play(); } else G.speechSynthesis.resume(); } else { SP.pause = true; if (rec) AU.pause(); else G.speechSynthesis.pause(); } } catch (e) {} spSync(); };
  U.acts["rd-speed"] = function (el) { SPD = +el.getAttribute("data-v") || 1; ss(KS, SPD); if (AU) AU.defaultPlaybackRate = AU.playbackRate = SPD; Array.prototype.forEach.call(document.querySelectorAll("[data-act=rd-speed]"), function (b) { var on = +b.getAttribute("data-v") === SPD; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }); if (SP.on) startFrom(SP.i); };
  U.acts["rd-view"] = function (el) { stop(); VIEW = el.getAttribute("data-k") === "page" ? "page" : "doc"; ss(KV, VIEW); U.rerender(); };
  U.acts["rd-fs"] = function (el) { FS = Math.max(.9, Math.min(1.8, FS + (+el.getAttribute("data-d")))); ss(KF, FS); var r = document.getElementById("rd-root"); if (r) r.style.setProperty("--rd-fs", FS + "rem"); };
  U.acts["rd-jump"] = function (el) { var k = +el.getAttribute("data-k"); for (var i = 0; i < Q.length; i++) if (Q[i].k === k) { if (can()) startFrom(i); return; } };
  document.addEventListener("click", function (e) { var el = e.target && e.target.closest && e.target.closest("#rd-root [data-k]"); if (!el || !SP.on || e.target.closest("a,button")) return; U.acts["rd-jump"](el); });
  document.addEventListener("change", function (e) { var s = e.target; if (s && s.id === "rd-voice") { VOICE = s.value; ss(KVO, VOICE); if (SP.on) startFrom(SP.i); } });
  G.addEventListener("hashchange", function () { if (SP.on && location.hash.indexOf("#tap-") !== 0) stop(); });
  G.addEventListener("pagehide", function () { if (SP.on) stop(); });
  if (can()) try { G.speechSynthesis.onvoiceschanged = function () { var s = document.getElementById("rd-voice"); if (s) s.outerHTML = voiceSel(); }; } catch (e) {}
  function voiceSel() {
    var vs = viVoices(); if (!MAN && vs.length < 2) return '<span id="rd-voice" hidden></span>'; var cur = useRec() ? null : pickVoice();
    return '<select id="rd-voice" class="rd-sel" aria-label="' + esc(L("Giọng đọc", "Voice", "声音")) + '">' + (MAN ? '<option value="rec"' + (useRec() ? " selected" : "") + ">" + esc(L("Giọng thu sẵn", "Recorded voice", "录制声音")) + "</option>" : "") + vs.map(function (v) { return '<option value="' + esc(v.voiceURI || v.name) + '"' + (cur && cur.name === v.name ? " selected" : "") + ">" + esc(v.name) + "</option>"; }).join("") + "</select>";
  }
  function ctl() {
    var sp = [1, 1.5, 2].map(function (v) { return '<button type="button" class="fpill' + (SPD === v ? " on" : "") + '" data-act="rd-speed" data-v="' + v + '" aria-pressed="' + (SPD === v) + '">' + (v === 1.5 ? "1,5" : v) + "x</button>"; }).join("");
    var listen = can() ? '<div class="rd-row"><button type="button" class="fpill" id="rd-say" data-act="rd-say">🔊 ' + esc(L("Nghe kể", "Listen", "收听")) + '</button><button type="button" class="fpill" id="rd-pause" data-act="rd-pause" hidden>⏸</button><span class="rd-sp" role="group" aria-label="' + esc(L("Tốc độ đọc", "Speed", "语速")) + '">' + sp + "</span>" + voiceSel() + '<span class="muted" id="rd-st"></span></div>' : "";
    return '<div class="rd-ctl noprint">' + '<div class="rd-row"><span role="group"><button type="button" class="fpill' + (VIEW === "doc" ? " on" : "") + '" data-act="rd-view" data-k="doc" aria-pressed="' + (VIEW === "doc") + '">📜 ' + esc(L("Đọc cuộn", "Scroll", "滚动阅读")) + '</button> <button type="button" class="fpill' + (VIEW === "page" ? " on" : "") + '" data-act="rd-view" data-k="page" aria-pressed="' + (VIEW === "page") + '">📖 ' + esc(L("Trang sách", "Book pages", "书页")) + "</button></span>" +
      (VIEW === "doc" ? '<span class="rd-fz"><button type="button" class="btn small" data-act="rd-fs" data-d="-.1" aria-label="A-">A−</button><button type="button" class="btn small" data-act="rd-fs" data-d=".1" aria-label="A+">A+</button></span>' : "") + "</div>" + listen + "</div>";
  }
  P.tap = function (key) {
    PROBE = VIEW === "doc"; LAST = null; var o; try { o = po.apply(this, arguments); } finally { PROBE = false; }
    if (!o || typeof o.html !== "string" || !LAST) return o;
    var back = (/href="#([^"]+)"/.exec(o.html) || [])[1] || "thu-vien", d = LAST, rd = build(d);
    var backRow = '<div class="row noprint"><a class="btn" href="#' + esc(back) + '">← ' + esc(L("Về thư viện", "Library", "返回")) + "</a></div>";
    if (VIEW === "doc") return { title: o.title, html: backRow + ctl() + '<article id="rd-root" class="rd-root" style="--rd-fs:' + FS + 'rem">' + rd + "</article>", after: function () { spSync(); } };
    var box = document.createElement("div"); box.innerHTML = o.html; var a = box.querySelector(".ah-listen"); if (a) a.remove(); var f = box.querySelector(":scope > .row.noprint"); if (f) f.remove();
    return { title: o.title, html: backRow + ctl() + box.innerHTML, after: o.after };
  };
})(typeof window !== "undefined" ? window : globalThis);
/*END:doc*/
