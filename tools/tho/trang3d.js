// Gắn các phần chép từ Cây 3D vào nhà thờ
import * as T from "three";
import { shaderCay3d, hinhCay3d, tiengCay3d, muaCay3d, todFmt, thanhGio, CSS_CAY3D } from "./cay3d_lay.js";

export function trang3d({ S, C, box, skyMat, TT, ngon }) {
  const G = window, SRC = shaderCay3d(), M = {}, TD = { night: 0 }, SND = { on: false, bt: 0, rain: false };

  // ----- hoa đào, bướm, chim: dùng đúng shader và đúng cách xếp của Cây 3D -----
  let du = {}, ds = [];
  const gia = { createVertexArray: () => (du = {}), bindVertexArray: (v) => (du = v) };
  const vbo = (a) => (ds = a);
  const attr = (loc, size, stride, off, div) => { (du.a || (du.a = [])).push({ loc, size, stride: stride || size, off: off || 0, div: div || 0, data: ds }); };
  hinhCay3d(gia, vbo, attr, M, { R: 16, maxD: 1, dy: 6, gy: 0 }, { hAt: () => 0 }, 1);
  const U = { uVP: { value: new T.Matrix4() }, uTime: { value: 0 }, uPx: { value: 1 }, uCam: { value: new T.Vector3() }, uWind: { value: new T.Vector3(0.12, 0, 0.05) }, uH: { value: M.peH }, uLum: { value: 1 }, uDay: { value: 1 }, uBr: { value: 1 } };
  const DOI = new T.Vector3(0, 0, 10), tam = new T.Matrix4(); // tâm đàn hoa, bướm, chim đặt giữa sân
  const bo = (s) => s.replace("#version 300 es\n", "");
  const sangTuyenTinh = (s) => bo(s).replace("void main()", "void chinh()") + "\nvoid main(){chinh();o.rgb=pow(max(o.rgb,0.),vec3(2.2));}"; // bộ dựng của nhà thờ tự đổi gamma
  const tao = (vs, fs, v, ten, count, inst, o = {}, diem = false) => {
    const g = inst ? new T.InstancedBufferGeometry() : new T.BufferGeometry();
    for (const a of v.vao.a) { const b = a.div ? new T.InstancedInterleavedBuffer(a.data, a.stride) : new T.InterleavedBuffer(a.data, a.stride); g.setAttribute(ten[a.loc], new T.InterleavedBufferAttribute(b, a.size, a.off)); }
    g.setDrawRange(0, count); if (inst) g.instanceCount = inst; g.boundingSphere = new T.Sphere(new T.Vector3(), 1e3);
    const m = new T.RawShaderMaterial(Object.assign({ glslVersion: T.GLSL3, uniforms: U, vertexShader: bo(vs), fragmentShader: sangTuyenTinh(fs), side: T.DoubleSide }, o));
    const obj = diem ? new T.Points(g, m) : new T.Mesh(g, m); obj.frustumCulled = false;
    obj.onBeforeRender = (r, sc, cam) => { U.uTime.value = performance.now() / 1000; U.uPx.value = r.domElement.height / 1100; U.uCam.value.copy(cam.position).sub(DOI); U.uVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(tam.makeTranslation(DOI.x, DOI.y, DOI.z)); m.uniformsNeedUpdate = true; };
    S.add(obj); return obj;
  };
  const M2 = {}; hinhCay3d(gia, vbo, attr, M2, { R: 1.6, maxD: 1, dy: 3.6, gy: 0 }, { hAt: () => 0 }, 1); // đàn hoa quanh gốc tùng
  const TUNG = new T.Vector3(-9.6, 0, 24.9), U2 = Object.assign({}, U, { uVP: { value: new T.Matrix4() }, uCam: { value: new T.Vector3() }, uWind: { value: new T.Vector3(0.008, 0, 0.004) }, uH: { value: 6 }, uLum: { value: 1 } });
  const vsHoa = SRC.peVS.replace("(1.2+u*2.5)", "(.35+u*.9)").replace("430./d,8.,70.)", "110./d,2.,11.)");
  const pe = tao(vsHoa, SRC.peFS, M2.pe, ["aP", "aK"], 170, 0, { transparent: true, depthWrite: false, uniforms: U2 }, true);
  pe.onBeforeRender = (r, sc, cam) => { U.uTime.value = performance.now() / 1000; U2.uPx.value = r.domElement.height / 1100; U2.uCam.value.copy(cam.position).sub(TUNG); U2.uVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(tam.makeTranslation(TUNG.x, 0, TUNG.z)); pe.material.uniformsNeedUpdate = true; };
  const bf = tao(SRC.bfVS.replace("sd*L.z)*2.1;", "sd*L.z)*.55;"), SRC.bfFS, M.bf, ["aL", "aUV", "aT", "aC", "aK"], M.bfN, M.bf.n, { transparent: true, depthWrite: false }); // chỉ thu nhỏ cho vừa người
  const bd = tao(SRC.bdVS, SRC.bdFS, M.bd, ["aL", "aI0", "aI1"], M.bdN, M.bd.n);

  // ----- âm thanh, mưa/sương, thanh giờ: nguyên từ Cây 3D -----
  const tieng = tiengCay3d(G, SND, TD);
  const vung = document.createElement("div"); vung.id = "c3-wrap"; vung.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2"; document.body.appendChild(vung);
  const ST = {}, wx = muaCay3d(G, ST, { rain: (on) => { SND.rain = !!on; if (SND.ac) tieng.sndLevel(); } });
  const css = document.createElement("style");
  css.textContent = CSS_CAY3D + "\n#c3-tod-w{position:fixed;z-index:6}#c3-zoom{position:fixed;left:8px;top:50%;transform:translateY(-50%);z-index:6;display:flex;flex-direction:column;gap:8px}body.walk #c3-zoom,body.walk #c3-tod-w{display:none}";
  document.head.appendChild(css);
  const T3 = (vi, en, zh) => (ngon() === "zh" ? zh : ngon() === "en" ? en : vi);
  const gioMay = () => { const d = new Date(Date.now() + 7 * 36e5); return d.getUTCHours() + d.getUTCMinutes() / 60; };
  const hop = document.createElement("div"); hop.innerHTML = thanhGio(T3, gioMay, () => false); const thanh = hop.firstChild; document.body.appendChild(thanh);
  const $ = (id) => thanh.querySelector("#" + id), sl = $("c3-tod"), lb = $("c3-tod-t"), bp = $("c3-todp"), bw = $("c3-wx"), bs = $("c3-snd");
  let chay = false, chon = false;
  const dat = (h) => { document.querySelectorAll("#modes button").forEach((b) => b.setAttribute("aria-pressed", "false")); chon = true; sl.value = h; lb.textContent = todFmt(h); TT.gio(h); };
  sl.addEventListener("input", () => { chay = false; bp.textContent = "▶"; dat(parseFloat(sl.value)); });
  bp.addEventListener("click", () => { chay = !chay; h0 = TT.gioDang(); bp.textContent = chay ? "⏸" : "▶"; });
  const troi = (k) => { wx.wxApply(k); bw.textContent = wx.WXI[wx.WXS.indexOf(k)]; TT.troi(k); };
  bw.addEventListener("click", () => troi(wx.WXS[(wx.WXS.indexOf(ST.wx || "clear") + 1) % 3]));
  bs.addEventListener("click", () => { const on = !SND.on; tieng.sndOn(on); bs.textContent = on ? "🔊" : "🔇"; });
  document.addEventListener("visibilitychange", () => { if (SND.ac) document.hidden ? SND.ac.suspend() : SND.on && SND.ac.resume(); });
  if (window.TROI) { const k = window.TROI.kind(); if (k === "rain" || k === "fog") troi(k); }
  // bấm 🕒 ☀️ 🌙 thì bỏ giờ đã kéo
  const modes = document.getElementById("modes"); if (modes) modes.addEventListener("click", () => { chon = false; chay = false; bp.textContent = "▶"; TT.gio(null); });
  const xep = () => { const n = document.getElementById("nav"), r = n && n.getBoundingClientRect(); thanh.style.bottom = (r && r.height ? innerHeight - r.top + 6 : 10) + "px"; };
  addEventListener("resize", xep); xep(); setTimeout(xep, 800);

  let h0 = +sl.value;
  return (dt) => {
    if (chay) { h0 = (h0 + dt * 0.4) % 24; dat(h0); }
    else { const h = TT.gioDang(); if (document.activeElement !== sl) sl.value = h; lb.textContent = todFmt(h); }
    const dem = skyMat.uniforms.night.value;
    // đứng trong nhà thì không thấy mưa rơi trước mặt
    const p = C.position, trong = p.y < 4.6 && Math.abs(p.x) < 9.2 && p.z < 5.8 && p.z > -23, mn = document.getElementById("c3-wxc"); if (mn) mn.style.display = trong ? "none" : "";
    if (dem !== TD.night) { TD.night = dem; if (SND.ac) tieng.sndLevel(); }
    U.uDay.value = 1 - dem; U2.uLum.value = 1 - 0.2 * dem; U.uBr.value = 0.35 + 0.65 * (1 - dem);
    bf.visible = dem < 0.6 && !TT.mua(); bd.visible = dem < 0.85 && !TT.mua();
  };
}
