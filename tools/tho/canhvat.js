// Luỹ tre làng, cây đổi theo mùa (bàng, phượng), lá rơi, hoa bay, đom đóm
import * as T from "three";
import { rnd } from "./chung.js";
import { MUA, LA } from "./mua.js";
const V = (x, y, z) => new T.Vector3(x, y, z);
const chon = (a) => a[(rnd() * a.length) | 0];
const laG = () => { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0, 0.5, 0.45, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, -0.5, 0.45, 0], 3)); g.computeVertexNormals(); return g; };

export function luyTre({ S, inst, tube, M }) {
  const than = M({ color: 0x8a9a3a, roughness: 0.55 }), thanVang = M({ color: 0xb59a45, roughness: 0.55 }), la = [], dot = [];
  const khom = (x, z, to = 1) => { for (let i = 0; i < 11; i++) { const a = rnd() * 6.28, r = rnd() * 0.9, bx = x + Math.cos(a) * r, bz = z + Math.sin(a) * r, h = (6 + rnd() * 3.5) * to, ng = 0.5 + rnd() * 1.3;
      const c = new T.CatmullRomCurve3([V(bx, 0, bz), V(bx + Math.cos(a) * ng * 0.15, h * 0.45, bz + Math.sin(a) * ng * 0.15), V(bx + Math.cos(a) * ng * 0.55, h * 0.82, bz + Math.sin(a) * ng * 0.55), V(bx + Math.cos(a) * ng * 1.5, h * 0.93, bz + Math.sin(a) * ng * 1.5)]);
      tube(c.points.map((p) => p.toArray()), 0.055, 0.012, rnd() < 0.25 ? thanVang : than, S, 9, 5);
      for (let k = 1; k < 9; k++) dot.push({ p: c.getPointAt(k / 10), s: [1 - k * 0.09, 1, 1 - k * 0.09] });
      for (let k = 0; k < 48; k++) { const t = 0.2 + rnd() * 0.8, p = c.getPointAt(t).add(V(rnd() - 0.5, rnd() * 0.5 - 0.3, rnd() - 0.5)); const l = 0.5 + rnd() * 0.35; la.push({ p, r: [1.6 + rnd() * 1.4, rnd() * 6.28, rnd() - 0.5], s: [l * 0.3, l, 1], c: chon(LA.tre) }); } } };
  // hai rặng tre hai bên: hai hàng so le, chạy dài từ sau hậu đường tới quá ao
  for (const s of [-1, 1]) for (const [hang, k] of [[15.4, 1], [18.2, 1.2]]) for (let z = -34 + (k > 1 ? 1.7 : 0); z <= 48; z += 3.5) khom(s * (hang + rnd() * 1.2), z + rnd(), k);
  for (let x = -13; x <= 13; x += 3.6) khom(x + rnd(), -27.5 - rnd() * 2, 1.15);
  inst(laG(), M({ color: 0xffffff, roughness: 0.7, side: T.DoubleSide }), la, false);
  inst(new T.CylinderGeometry(0.062, 0.062, 0.035, 6), M({ color: 0x5f6a28, roughness: 0.6 }), dot, false);
}

export function cayMua({ S, inst, tube, M, wood }) {
  const la = [], hoa = [];
  const tan = (list, c, r, dep, n, mau, co) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.28, q = Math.sqrt(rnd()) * r, s = co * (0.7 + rnd() * 0.6); list.push({ p: V(c.x + Math.cos(a) * q, c.y + (rnd() - 0.5) * dep, c.z + Math.sin(a) * q), r: [1.3 + rnd() * 0.7, rnd() * 6.28, rnd() - 0.5], s: [s * 0.62, s, 1], c: chon(mau) }); } };
  // bàng: tán xoè nhiều tầng; đông lá đỏ và thưa
  const bangNho = (x, z) => { tube([[x, 0, z], [x + 0.1, 2.4, z], [x, 4.8, z]], 0.24, 0.08, wood, S, 10, 8);
    const mau = { xuan: [0x7ab533, 0x8fc63f], ha: [0x2f6a22, 0x418028], thu: [0x8c8a26, 0xc08a20, 0x567024], dong: [0xb8321c, 0xd4561e, 0x8e2a18, 0xc98a26] }[MUA];
    for (const [y, R, so] of [[2.3, 2.3, 5], [3.5, 1.9, 5], [4.6, 1.2, 4]]) for (let i = 0; i < so; i++) { const a = (i / so) * 6.28 + y, e = V(x + Math.cos(a) * R, y + 0.35, z + Math.sin(a) * R); tube([[x, y - 0.2, z], [(x + e.x) / 2, y + 0.2, (z + e.z) / 2], e.toArray()], 0.075, 0.02, wood, S, 6, 5); tan(la, e, 0.75, 0.35, MUA === "dong" ? 55 : 100, mau, 0.27); } };
  // phượng: tán dù rộng; hè đỏ rực
  const phuongNho = (x, z) => { tube([[x, 0, z], [x - 0.15, 1.6, z], [x, 2.8, z]], 0.26, 0.17, wood, S, 8, 8);
    for (let i = 0; i < 7; i++) { const a = i * 0.9, R = i ? 2.2 : 0, e = V(x + Math.cos(a) * R, i ? 4.4 : 5, z + Math.sin(a) * R); tube([[x, 2.6, z], [(x + e.x) / 2, 4.1, (z + e.z) / 2], e.toArray()], 0.11, 0.025, wood, S, 7, 5);
      tan(la, e, 1.35, 0.55, MUA === "dong" ? 45 : MUA === "ha" ? 90 : 170, MUA === "thu" ? [0x8a9a30, 0xb0a234] : [0x4a7c28, 0x5e9030], 0.2);
      if (MUA === "ha") tan(hoa, V(e.x, e.y + 0.25, e.z), 1.25, 0.35, 120, [0xe0301a, 0xf2521c, 0xc81a10], 0.2); } };
  // hai cây cổ thụ cạnh ao: bàng tầng tán nằm ngang, lá to mọc thành chùm ở đầu cành (xanh xen ít lá đỏ)
  const bangGia = (x, z) => {
    tube([[x, 0, z], [x + 0.18, 2.2, z - 0.1], [x - 0.08, 4.6, z], [x, 7.2, z]], 0.55, 0.12, wood, S, 14, 10);
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3; tube([[x + Math.cos(a) * 1.15, 0, z + Math.sin(a) * 1.15], [x + Math.cos(a) * 0.5, 0.16, z + Math.sin(a) * 0.5], [x + Math.cos(a) * 0.2, 0.95, z + Math.sin(a) * 0.2]], 0.07, 0.22, wood, S, 6, 6); }
    const xanh = { xuan: [0x7ab533, 0x8fc63f, 0x5e9a2a], ha: [0x2f6a22, 0x418028, 0x35752a], thu: [0x4f7a24, 0x6b8a2a, 0x8c8a26], dong: [0x3f6b24, 0x557f2a, 0x6e8c2e] }[MUA];
    const do_ = [0xb8321c, 0xd4561e, 0xc98a26], tiLeDo = { xuan: 0.03, ha: 0.04, thu: 0.22, dong: 0.2 }[MUA];
    const chum = (c) => { for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, q = 0.12 + rnd() * 0.38, s = 0.3 + rnd() * 0.16; list(c, a, q, s); } };
    const list = (c, a, q, s) => la.push({ p: V(c.x + Math.cos(a) * q, c.y + (rnd() - 0.4) * 0.24, c.z + Math.sin(a) * q), r: [1.25 + rnd() * 0.5, -a + 1.57, rnd() * 0.5 - 0.25], s: [s * 0.72, s, 1], c: chon(rnd() < tiLeDo ? do_ : xanh) });
    for (const [y, R, so] of [[3.1, 4.1, 8], [4.6, 3.4, 7], [6.0, 2.5, 6], [7.2, 1.3, 4]]) for (let i = 0; i < so; i++) {
      const a = (i / so) * 6.28 + y * 1.7, e = V(x + Math.cos(a) * R, y + 0.3, z + Math.sin(a) * R), g = V(x + Math.cos(a) * R * 0.55, y, z + Math.sin(a) * R * 0.55);
      tube([[x, y - 0.3, z], g.toArray(), e.toArray()], 0.13, 0.02, wood, S, 8, 6);
      chum(e); chum(g.clone().setY(y + 0.15));
      for (const lech of [-0.5, 0.5]) { const n = V(x + Math.cos(a + lech * 0.7) * R * 0.82, y + 0.25, z + Math.sin(a + lech * 0.7) * R * 0.82); tube([g.toArray(), n.toArray()], 0.04, 0.012, wood, S, 3, 5); chum(n); }
    }
    chum(V(x, 7.6, z));
  };
  // phượng già: gốc to chia chạc thấp, tán dù rất rộng
  const phuongGia = (x, z) => {
    tube([[x, 0, z], [x - 0.2, 1.3, z], [x, 2.4, z]], 0.6, 0.38, wood, S, 10, 10);
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.6; tube([[x + Math.cos(a) * 1.2, 0, z + Math.sin(a) * 1.2], [x + Math.cos(a) * 0.5, 0.18, z + Math.sin(a) * 0.5], [x + Math.cos(a) * 0.22, 0.9, z + Math.sin(a) * 0.22]], 0.07, 0.22, wood, S, 6, 6); }
    for (let i = 0; i < 12; i++) { const ngoai = i < 8, a = ngoai ? i * 0.785 : (i - 8) * 1.57 + 0.4, R = ngoai ? 3.7 : 1.7, e = V(x + Math.cos(a) * R, ngoai ? 5.5 + (i % 2) * 0.35 : 6.7, z + Math.sin(a) * R);
      tube([[x, 2.2, z], [x + Math.cos(a) * R * 0.35, 4.3, z + Math.sin(a) * R * 0.35], e.toArray()], 0.22, 0.03, wood, S, 9, 6);
      tan(la, e, 1.55, 0.6, MUA === "dong" ? 200 : MUA === "ha" ? 150 : 260, MUA === "thu" ? [0x8a9a30, 0xb0a234] : [0x4a7c28, 0x5e9030], 0.22);
      if (ngoai) tan(la, V(x + Math.cos(a + 0.39) * R * 0.66, 5.7, z + Math.sin(a + 0.39) * R * 0.66), 1.4, 0.5, MUA === "dong" ? 150 : 180, MUA === "thu" ? [0x8a9a30, 0xb0a234] : [0x4a7c28, 0x5e9030], 0.22);
      if (MUA === "ha") tan(hoa, V(e.x, e.y + 0.28, e.z), 1.45, 0.35, 150, [0xe0301a, 0xf2521c, 0xc81a10], 0.22); }
  };
  bangGia(-10.8, 31.2); phuongGia(10.8, 31.2);
  for (const s of [-1, 1]) [-12.8, -17.3, -21.8].forEach((z, i) => ((i + (s > 0 ? 1 : 0)) % 2 ? phuongNho : bangNho)(s * 10.3, z));
  const m = M({ color: 0xffffff, roughness: 0.7, side: T.DoubleSide });
  inst(laG(), m, la, false); if (hoa.length) inst(laG(), m, hoa, false);
}

export function bayBay({ S }) { // thêm sau khi gộp hình, vì chuyển động
  const mau = { xuan: [0xf6a5b8, 0xffd0da, 0xffffff], ha: [], thu: [0xd9a020, 0xc2721c, 0xa8a030], dong: [0xb8321c, 0xd4561e, 0xb98a2a] }[MUA];
  const N = mau.length ? 90 : 0, o = new T.Object3D(), c = new T.Color();
  const la = new T.InstancedMesh(laG(), new T.MeshStandardMaterial({ color: 0xffffff, side: T.DoubleSide }), Math.max(1, N)); la.count = N; la.frustumCulled = false; S.add(la);
  const hat = Array.from({ length: N }, (_, i) => { la.setColorAt(i, c.setHex(chon(mau))); return { x: (Math.random() - 0.5) * 26, y: Math.random() * 6, z: -2 + Math.random() * 34, p: Math.random() * 6.28 }; });
  const dd = new Float32Array(60 * 3), goc = Array.from({ length: 60 }, () => [(Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 8), 0.4 + Math.random() * 2.2, 2 + Math.random() * 38, Math.random() * 6.28]);
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(dd, 3));
  const dom = new T.Points(g, new T.PointsMaterial({ color: 0xe8ff7a, size: 0.09, transparent: true, depthWrite: false })); dom.visible = false; dom.frustumCulled = false; S.add(dom);
  return (dt, now, dem) => {
    hat.forEach((h, i) => { h.y -= dt * 0.45; if (h.y < 0.05) { h.y = 4 + Math.random() * 3; h.x = (Math.random() - 0.5) * 26; h.z = -2 + Math.random() * 34; }
      // không rơi xuyên mái nhà
      o.position.set(h.x + Math.sin(now * 0.9 + h.p) * 0.5, h.y, h.z); o.visible = true; o.rotation.set(now * 1.3 + h.p, h.p, Math.sin(now + h.p)); o.scale.setScalar(h.z < 7 && Math.abs(h.x) < 11 ? 0 : 0.1); o.updateMatrix(); la.setMatrixAt(i, o.matrix); });
    if (N) la.instanceMatrix.needsUpdate = true;
    dom.visible = dem;
    if (dem) { goc.forEach(([x, y, z, p], i) => { dd[i * 3] = x + Math.sin(now * 0.6 + p) * 0.8; dd[i * 3 + 1] = y + Math.sin(now * 0.9 + p * 2) * 0.35; dd[i * 3 + 2] = z + Math.cos(now * 0.5 + p) * 0.8; }); g.attributes.position.needsUpdate = true; dom.material.opacity = 0.65 + 0.35 * Math.sin(now * 3); }
  };
}

// núi non nhiều lớp, sông, suối và thác ngoài luỹ tre; đổi màu theo ngày đêm
export function sonThuy({ S, u }) {
  const uni = { night: u.night, vang: u.vang, may: u.may, t: { value: 0 } };
  const chung = "uniform float night;uniform float vang;uniform float may;uniform float t;";
  const theoGio = "c=mix(c,c*vec3(1.25,.8,.62),vang*.6);c=mix(c,vec3(.50,.55,.60),may*.4);if(night>.5)c=c*vec3(.13,.17,.30)+vec3(.008,.012,.035);";
  const nui = (R, cao, mau, suong, pha) => {
    const N = 220, pos = [], hh = [];
    const dinh = (i) => { const a = (i % N) / N * 6.2832; return cao * (0.5 + 0.28 * Math.sin(a * 5 + pha) + 0.16 * Math.sin(a * 11 + pha * 2.3) + 0.08 * Math.sin(a * 29 + pha * 4.1) + 0.04 * Math.sin(a * 67 + pha)); };
    for (let i = 0; i < N; i++) { const p = (k, y) => { const a = k / N * 6.2832; return [Math.cos(a) * R, y, Math.sin(a) * R]; }, h0 = Math.max(3, dinh(i)), h1 = Math.max(3, dinh(i + 1));
      pos.push(...p(i, -1), ...p(i + 1, -1), ...p(i + 1, h1), ...p(i, -1), ...p(i + 1, h1), ...p(i, h0)); hh.push(0, 0, 1, 0, 1, 1); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("hh", new T.Float32BufferAttribute(hh, 1));
    const m = new T.ShaderMaterial({ side: T.DoubleSide, fog: false, uniforms: Object.assign({ mau: { value: new T.Color(mau) }, suong: { value: suong } }, uni),
      vertexShader: "attribute float hh;varying float vh;varying vec3 w;void main(){vh=hh;w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: chung + "uniform vec3 mau;uniform float suong;varying float vh;varying vec3 w;void main(){vec3 c=mau*(.82+.3*vh)*(.92+.08*sin(w.x*.35+w.y*.9)*sin(w.z*.3));c=mix(c,vec3(.60,.69,.76),clamp(suong+(1.-vh)*.35,0.,1.));" + theoGio + "gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}" });
    const o = new T.Mesh(g, m); o.frustumCulled = false; S.add(o); };
  nui(108, 19, 0x1f4a2c, 0.16, 1.3); nui(126, 34, 0x27506a, 0.42, 4.2);
  const nuoc = new T.ShaderMaterial({ side: T.DoubleSide, fog: false, uniforms: uni,
    vertexShader: "varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: chung + "varying vec2 q;void main(){float s=sin(q.y*2.4-t*2.2+sin(q.x*9.)*1.6)*sin(q.y*.9-t*1.1+q.x*17.);float bo=smoothstep(.0,.16,q.x)*smoothstep(1.,.84,q.x);vec3 c=mix(vec3(.20,.24,.13),mix(vec3(.10,.30,.38),vec3(.62,.78,.82),smoothstep(.45,.95,s)),bo);" + theoGio + "if(night>.5)c+=vec3(.45,.5,.6)*smoothstep(.7,.98,s)*bo*.35;gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}" });
  const dai = (pts, rong, y) => { const c = new T.CatmullRomCurve3(pts.map(([x, z, h]) => V(x, h ?? y, z))), N = 160, pos = [], uv = [], idx = [], dai_ = c.getLength();
    for (let i = 0; i <= N; i++) { const k = i / N, p = c.getPointAt(k), tg = c.getTangentAt(k), n = V(-tg.z, 0, tg.x).normalize().multiplyScalar(rong / 2);
      pos.push(p.x - n.x, p.y, p.z - n.z, p.x + n.x, p.y, p.z + n.z); uv.push(0, k * dai_, 1, k * dai_); if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    const o = new T.Mesh(g, nuoc); o.frustumCulled = false; o.onBeforeRender = () => { uni.t.value = performance.now() / 1000; }; S.add(o); };
  // sông lớn bên trái, chảy từ chân thác xuống trước làng; suối nhỏ bên phải
  dai([[-33, -52], [-27, -34], [-31, -12], [-26, 8], [-30, 28], [-25, 46], [-12, 58], [8, 62], [34, 68], [70, 84]], 6, 0.03);
  dai([[58, -60], [40, -40], [29, -24], [25, -4], [29, 16], [24, 34], [28, 52], [34, 68]], 2.2, 0.04);
  // vách đá và thác
  const da = new T.MeshStandardMaterial({ color: 0x6a6e66, roughness: 0.95, flatShading: true }), reu = new T.MeshStandardMaterial({ color: 0x46603a, roughness: 0.95, flatShading: true });
  for (const [x, y, z, r, m] of [[-40, 3, -63, 7, da], [-28, 3, -64, 6.5, da], [-34, 8, -67, 7, da], [-43, 10, -66, 4.5, reu], [-25, 9, -67, 4, reu], [-34, 14.5, -71, 4.5, reu], [-46, 1, -56, 4, reu], [-21, 1, -58, 3.5, da]]) {
    const g = new T.IcosahedronGeometry(r, 3), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = P.getX(i) / r, b = P.getY(i) / r, c = P.getZ(i) / r, k = 1 + 0.22 * Math.sin(a * 5 + x) * Math.sin(b * 7 + z) + 0.16 * Math.sin(c * 11 + a * 9) + 0.08 * Math.sin(b * 23 + c * 17); P.setXYZ(i, a * r * k, (Math.round(b * k * 6) / 6 * 0.6 + b * k * 0.4) * r * 1.25, c * r * k); } g.computeVertexNormals(); const o = new T.Mesh(g, m); o.position.set(x, y, z); o.rotation.y = rnd() * 6; S.add(o); }
  dai([[-34, -66, 15], [-34, -61.5, 13.6], [-33.7, -58.6, 9], [-33.4, -57, 3], [-33, -55, 0.15], [-33, -51, 0.05]], 3, 0);
}
