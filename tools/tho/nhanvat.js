// Nhân vật tham quan: người 3D Rocketbox (Microsoft, giấy phép MIT) mặc áo dài may thêm trong lúc chạy.
// Mô hình gốc đã gọn lại thành assets/tho/nguoi/*.glb (xem tools/tho/nguoi_conv.js).
import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export const LOAI = [["nam", "Nam"], ["nu", "Nữ"], ["cu", "Cụ ông"], ["ba", "Cụ bà"], ["be", "Bé trai"], ["gai", "Bé gái"]];
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const KIEU = {
  nam: { ao: ["#14306e", "#d9b45a"], quan: 0xece7da, khan: 0x101c48, hai: 0x14100c, ta: 0.62, nu: false, cao: 1.69, net: { mat: 1.03, moMat: 0.93, moi: 1.12, mui: 0.9, cuoi: 0.12, cam: 0.09 } },
  nu: { ao: ["#b3122a", "#f2cc6a"], quan: 0xf4efe6, khan: 0xc21c33, hai: 0x8e1220, ta: 0.84, nu: true, hoa: true, xoa: true, net: { mat: 1.07, moMat: 0.93, moi: 1.2, mui: 0.85, cuoi: 0.25, cam: 0.12 }, cao: 1.62 },
  cu: { ao: ["#560d14", "#d4a84a"], quan: 0xece7da, khan: 0x1a100e, hai: 0x14100c, ta: 0.66, nu: false, cao: 1.66, gia: true, net: { mui: 0.95, moi: 1.1 } },
  ba: { ao: ["#4a2410", "#d4a84a"], quan: 0x1a1412, khan: 0x241512, hai: 0x14100c, ta: 0.82, nu: true, hoa: true, gia: true, bac: true, xoa: true, glb: "cu", cao: 1.56, net: { mat: 1.04, moMat: 0.9, moi: 1.12, mui: 0.84, cuoi: 0.3, cam: 0.16, ma: 0.13 } },
  be: { ao: ["#e59a12", "#b3121c"], quan: 0xb81a20, khan: 0xc21c22, hai: 0x8e1220, ta: 0.5, nu: false, cao: 0.95, co: 0.73, dauTo: 1.34, chan: 0.82, tay: 0.86, map: 1.3, net: { moi: 1.15, mat: 1.22, mui: 0.64, cuoi: 0.35, ma: 0.04, ngan: 0.22 }, be: true },
  gai: { ao: ["#d92f66", "#ffd9a0"], quan: 0xf6f0e8, khan: 0, hai: 0x8e1220, ta: 0.6, nu: true, hoa: true, cao: 0.93, co: 0.72, dauTo: 1.33, chan: 0.82, tay: 0.86, map: 1.2, mai: true, net: { moi: 1.18, mat: 1.23, mui: 0.64, cuoi: 0.4, ma: 0.04, ngan: 0.21 }, be: true },
};
function gam(nen, chi, kieu) { // gấm thêu: chữ Thọ tròn (nam, cụ, bé) hoặc hoa sen (nữ)
  const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d");
  g.fillStyle = nen; g.fillRect(0, 0, 512, 512);
  g.globalAlpha = 0.05; g.strokeStyle = "#fff"; for (let i = 0; i < 512; i += 4) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); }
  const vong = (x, y, r, a) => { g.save(); g.translate(x, y); g.globalAlpha = a; g.strokeStyle = g.fillStyle = chi; g.lineWidth = r * 0.08;
    if (kieu === "sen") { for (const [goc, l] of [[0, 1], [-0.55, 0.88], [0.55, 0.88], [-1.1, 0.7], [1.1, 0.7]]) { g.save(); g.translate(0, r * 0.35); g.rotate(goc); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(r * 0.38, -r * l * 0.35, r * 0.2, -r * l * 0.95, 0, -r * l * 1.15); g.bezierCurveTo(-r * 0.2, -r * l * 0.95, -r * 0.38, -r * l * 0.35, 0, 0); g.stroke(); g.restore(); }
      g.beginPath(); g.moveTo(-r * 0.8, r * 0.55); g.quadraticCurveTo(0, r * 0.95, r * 0.8, r * 0.55); g.stroke(); }
    else { for (const q of [1, 0.84]) { g.beginPath(); g.arc(0, 0, r * q, 0, 6.2832); g.stroke(); } g.font = "bold " + Math.round(r * 1.15) + "px serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("壽", 0, r * 0.05); }
    g.restore(); };
  for (let j = 0; j <= 4; j++) for (let i = 0; i <= 4; i++) { vong(i * 128 + (j % 2) * 64, j * 128, 36, 0.6); vong(i * 128 + (j % 2) * 64 + 64, j * 128 + 64, 8, 0.4); }
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
const mat = (color, roughness = 0.6, o = {}) => new T.MeshStandardMaterial(Object.assign({ color, roughness, side: T.DoubleSide }, o));
const lua = (color, o = {}) => new T.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.55, sheen: 0.45, sheenRoughness: 0.35, sheenColor: 0xfff0d0, side: T.DoubleSide }, o));
const vat = (cha, geo, m) => { const o = new T.Mesh(geo, m); o.frustumCulled = false; cha.add(o); return o; };
const ong = (pts, r, seg = 24, canh = 8) => new T.TubeGeometry(new T.CatmullRomCurve3(pts), seg, r, canh);
// vải gấm trải theo toạ độ thân lúc đứng yên, không phụ thuộc bản đồ da của mô hình gốc
function vaiGam(tex, normalMap, buoc) {
  const m = new T.MeshStandardMaterial({ roughness: 0.62, metalness: 0.05, normalMap, side: T.DoubleSide });
  if (normalMap) m.normalScale.set(0.45, 0.45);
  m.onBeforeCompile = (sh) => {
    sh.uniforms.gam = { value: tex };
    sh.vertexShader = "attribute vec3 cho; attribute vec3 huong; varying vec3 vCho; varying vec3 vHuong;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vCho = cho; vHuong = huong;");
    sh.fragmentShader = "uniform sampler2D gam; varying vec3 vCho; varying vec3 vHuong;\n" + sh.fragmentShader.replace("#include <map_fragment>",
      "vec3 w = pow(abs(normalize(vHuong)), vec3(6.0)); w /= (w.x + w.y + w.z); float b = " + buoc.toFixed(4) + ";\n vec4 c = texture2D(gam, vCho.zy * b) * w.x + texture2D(gam, vCho.xz * b) * w.y + texture2D(gam, vCho.xy * b) * w.z; diffuseColor.rgb *= c.rgb;")
      .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * 0.08;");
  };
  m.customProgramCacheKey = () => "gam" + buoc;
  return m;
}

function mayAo(goc, o, k) { // o: mô hình đã nạp (đơn vị cm, y hướng lên)
  let mesh; o.traverse((n) => { if (n.isSkinnedMesh && !mesh) mesh = n; });
  const da = []; o.traverse((n) => { if (n.isSkinnedMesh) da.push(n); });
  o.updateMatrixWorld(true);
  const X = (ten) => o.getObjectByName("Bip01_" + ten), P = (ten) => X(ten).getWorldPosition(V());
  const coY = P("Neck").y, hongY = P("Pelvis").y, tiLe = coY / 152;
  if (k.net && X("MUpperLip")) nanMat();
  function nanMat() { // chỉnh ngũ quan trên lưới: mắt, mũi, môi, cằm, má
    const N = k.net, p = V(), h = (x0, x1, x) => { const t = Math.max(0, Math.min(1, (x - x0) / (x1 - x0))); return t * t * (3 - 2 * t); };
    const mat2 = [P("LEye"), P("REye")], mui = P("MNose"), moiT = P("MUpperLip"), moiD = P("MBottomLip"), moiY = (moiT.y + moiD.y) / 2, matY = (mat2[0].y + mat2[1].y) / 2, mepX = Math.abs(P("LMouthCorner").x) || 2.4;
    const xong = new Set(); // các mảnh lưới dùng chung một mảng đỉnh: chỉ nắn một lần
    for (const m of da) { const A = m.geometry.attributes.position, nguoc = m.matrixWorld.clone().invert(); if (xong.has(A)) continue; xong.add(A);
      for (let i = 0; i < A.count; i++) { p.fromBufferAttribute(A, i).applyMatrix4(m.matrixWorld);
        if (p.y > matY + 7 || p.y < moiY - 12 || Math.abs(p.x) > 11) continue;
        const truoc = h(mat2[0].z - 7, mat2[0].z - 2, p.z); // chỉ nửa mặt trước
        if (N.mat && truoc) for (const e of mat2) { const dx = p.x - e.x, dy = p.y - e.y, w = (1 - h(1.7, 3.6, Math.hypot(dx, dy))) * h(e.z - 3, e.z - 1, p.z); if (w) { p.x += dx * (N.mat - 1) * w; p.y += dy * (N.mat * (N.moMat || 1) - 1) * w; } }
        if (N.mui) { const w = (1 - h(1.2, 3.2, Math.hypot(p.x - mui.x, (p.y - mui.y) * 0.8))) * truoc; p.x += (p.x - mui.x) * (N.mui - 1) * w; p.z -= Math.max(0, p.z - (mui.z - 1.6)) * (1 - N.mui) * w; }
        if (N.cuoi) { const d = Math.hypot(Math.abs(p.x) - mepX, p.y - moiY); p.y += N.cuoi * (1 - h(0.3, 2.2, d)) * truoc; }
        if (N.moi) { const w = (1 - h(mepX * 0.75, mepX * 1.3, Math.abs(p.x))) * (1 - h(1.0, 2.2, Math.abs(p.y - moiY))) * h(moiT.z - 1.5, moiT.z, p.z); p.y += (p.y - moiY) * (N.moi - 1) * w; p.z += (N.moi - 1) * 1.6 * w; }
        if (N.cam) { const w = h(moiY + 6, moiY - 1.5, p.y) * (1 - 0.6 * h(moiY - 4, moiY - 12, p.y)); p.x *= 1 - N.cam * w; }
        if (N.ma) { const w = (1 - h(0.5, 6.5, Math.hypot(Math.abs(p.x) - 3.8, p.y - (moiY + 1.5)))) * truoc; p.x *= 1 + N.ma * w; p.z += N.ma * 2.5 * w; }
        if (N.ngan && p.y < matY - 1) { const w = h(-10, -2, p.z - mat2[0].z) * (1 - h(moiY - 6, moiY - 12, p.y)); p.y += (matY - 1 - p.y) * N.ngan * w; }
        p.applyMatrix4(nguoc); A.setXYZ(i, p.x, p.y, p.z); }
      A.needsUpdate = true; }
  }
  const truc = ["L", "R"].map((c) => [P(c + "_Thigh"), P(c + "_Calf")]);
  const tex = gam(k.ao[0], k.ao[1], k.hoa ? "sen" : "tho");
  // gom đỉnh (thế đứng gốc, toạ độ thế giới)
  const phan = da.map((m) => {
    const g = m.geometry, n = g.attributes.position.count, cho = new Float32Array(n * 3), huong = new Float32Array(n * 3), loai = new Array(n), bone = new Array(n);
    const nm = new T.Matrix3().getNormalMatrix(m.matrixWorld), p = V(), q = V(), si = g.attributes.skinIndex, sw = g.attributes.skinWeight;
    for (let i = 0; i < n; i++) {
      p.fromBufferAttribute(g.attributes.position, i).applyMatrix4(m.matrixWorld); q.fromBufferAttribute(g.attributes.normal, i).applyMatrix3(nm).normalize();
      p.toArray(cho, i * 3); q.toArray(huong, i * 3);
      let b = 0, w = -1; for (let j = 0; j < 4; j++) if (sw.getComponent(i, j) > w) { w = sw.getComponent(i, j); b = si.getComponent(i, j); }
      const t = m.skeleton.bones[b].name.replace("Bip01_", ""); bone[i] = t;
      loai[i] = /Hand|Finger/.test(t) ? "tay" : /Foot|Toe/.test(t) ? "giay" : /Thigh|Calf/.test(t) || (t === "Pelvis" && p.y < hongY - 3 * tiLe) ? "quan" : /Spine|Pelvis|Clavicle|UpperArm|Forearm/.test(t) ? (p.y < coY + 1.5 * tiLe || !/Spine2|Clavicle/.test(t) ? "ao" : "da") : /Neck/.test(t) && p.y < coY + 0.5 * tiLe ? "ao" : "da";
    }
    return { m, g, n, cho, huong, loai, bone };
  });
  // chia lại mặt lưới theo loại vải
  let thanTex = null; for (const mm of [].concat(mesh.material)) if (mm.name === "body") thanTex = mm;
  const ao = vaiGam(tex, thanTex && thanTex.normalMap, 1 / (34 * tiLe));
  const quan = new T.MeshStandardMaterial({ color: k.quan, roughness: 0.5, normalMap: thanTex && thanTex.normalMap, side: T.DoubleSide, emissive: k.quan, emissiveIntensity: 0.07 });
  quan.normalScale.set(0.4, 0.4);
  const hai = mat(k.hai, 0.32, { metalness: 0.15, emissive: k.hai, emissiveIntensity: 0.1 }); // hài vải thay cho giày của mô hình gốc
  for (const F of phan) {
    const goc0 = [].concat(F.m.material), idx = F.g.index.array, nhom = F.g.groups.length ? F.g.groups : [{ start: 0, count: idx.length, materialIndex: 0 }], mats = [...goc0, ao, quan, hai], xo = mats.map(() => []);
    for (const gr of nhom) for (let t = gr.start; t < gr.start + gr.count; t += 3) {
      const a = idx[t], b = idx[t + 1], c = idx[t + 2], l = [F.loai[a], F.loai[b], F.loai[c]];
      const chung = l[0] === l[1] || l[0] === l[2] ? l[0] : l[1];
      const toc = goc0[gr.materialIndex].name === "opacity";
      xo[toc ? gr.materialIndex : chung === "ao" ? goc0.length : chung === "quan" ? goc0.length + 1 : chung === "giay" ? goc0.length + 2 : gr.materialIndex].push(a, b, c);
    }
    const moi = []; F.g.clearGroups();
    xo.forEach((list, i) => { if (list.length) { F.g.addGroup(moi.length, list.length, i); for (const v of list) moi.push(v); } });
    F.g.setIndex(moi); F.m.material = mats;
    F.g.setAttribute("cho", new T.BufferAttribute(F.cho, 3)); F.g.setAttribute("huong", new T.BufferAttribute(F.huong, 3));
    // nới quần rộng ống, áo phủ thêm một lớp mỏng
    const nguoc = F.m.matrixWorld.clone().invert(), p = V(), h = V();
    for (let i = 0; i < F.n; i++) {
      const l = F.loai[i]; if (l !== "quan" && l !== "ao") continue;
      p.fromArray(F.cho, i * 3); h.fromArray(F.huong, i * 3);
      let d = 0.35 + (k.map || 0); if (l === "quan") { const s = Math.max(0, Math.min(1, (hongY - p.y) / hongY)); d = 0.3 + s * s * (k.nu ? 2.6 : 2.2); h.y *= 0.15; }
      p.addScaledVector(h, d * tiLe);
      if (l === "quan") { // váy, hông của mô hình gốc: thu sát vào đùi để không chọc qua tà
        const c = p.x >= 0 ? truc[0] : truc[1];
        if (p.y > c[1].y && p.y < hongY + 8) { const u = Math.max(0, Math.min(1, (c[0].y - p.y) / (c[0].y - c[1].y))), ax = c[0].x + (c[1].x - c[0].x) * u, az = c[0].z + (c[1].z - c[0].z) * u, dx = p.x - ax, dz = p.z - az, r = Math.hypot(dx, dz), rm = (8.4 - 1.6 * u) * tiLe; if (r > rm) { p.x = ax + (dx * rm) / r; p.z = az + (dz * rm) / r; } } }
      p.applyMatrix4(nguoc); F.g.attributes.position.setXYZ(i, p.x, p.y, p.z);
    }
    F.g.attributes.position.needsUpdate = true;
  }
  for (const F of phan) for (const mm of [].concat(F.m.material)) {
    if (mm === ao || mm === quan || mm === hai) continue;
    if (k.be && mm.name === "head") { mm.normalScale.set(0.12, 0.12); mm.roughness = 0.75; }
    if (k.bac && mm.name === "opacity") mm.visible = false;
    if (k.bac && mm.name === "head") { nhanNheo(mm); if (mm.normalMap) mm.normalScale.set(0.2, 0.2); mm.customProgramCacheKey = () => "nhan"; }
    else if (mm.name === "head" && X("LEye")) { veMat(mm); mm.customProgramCacheKey = () => "mat"; }
    if (mm.map) { mm.emissive.set(0xffffff); mm.emissiveMap = mm.map; mm.emissiveIntensity = 0.1; mm.map.anisotropy = 4; }
  }

  function veMat(mm) { // con ngươi đen lớn; đàn ông thêm lông mày rậm, xếch nhẹ
    const mt = P("LEye"), to = ((k.net && k.net.mat) || 1.04) / 1.04, namGioi = !k.nu && !k.be;
    mm.onBeforeCompile = (sh) => {
      sh.uniforms.mat_ = { value: new T.Vector4(Math.abs(mt.x), mt.y, mt.z, to) };
      sh.uniforms.may_ = { value: new T.Vector4(...(k.gia ? [0.2, 0.18, 0.16] : [0.012, 0.008, 0.006]), namGioi ? 1 : 0) };
      sh.vertexShader = "attribute vec3 cho; varying vec3 vK;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vK = cho;");
      sh.fragmentShader = "uniform vec4 mat_, may_; varying vec3 vK;\n" + sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
        float ax = abs(vK.x), y = vK.y, truoc = smoothstep(mat_.z - 4.0, mat_.z - 1.0, vK.z), u = ax - mat_.x, to = mat_.w;
        float giua = mat_.y + 1.7 + u * 0.1 - max(0.0, u - 0.8) * 0.5, day = 0.72 - max(0.0, u) * 0.18;
        float soi = 0.78 + 0.22 * sin(vK.x * 23.0 + y * 11.0) * sin(vK.x * 9.0 - y * 17.0);
        float may = (1.0 - smoothstep(day * 0.55, day, abs(y - giua))) * smoothstep(-1.9, -1.3, u) * (1.0 - smoothstep(1.7, 2.4, u));
        diffuseColor.rgb = mix(diffuseColor.rgb, may_.rgb, min(1.0, may * soi * 1.1) * may_.w * truoc);
        float r = length(vec2(u, (y - mat_.y) * 1.05)) / to;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.008, 0.005, 0.004), truoc * (1.0 - smoothstep(0.6, 0.7, r)) * (1.0 - smoothstep(0.5, 0.62, abs(y - mat_.y) / to)));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9), truoc * (1.0 - smoothstep(0.1, 0.17, length(vec2(vK.x - sign(vK.x) * mat_.x - 0.2, y - mat_.y - 0.2)) / to)));`);
    };
  }
  function nhanNheo(mm) {
    const mt = P("LEye"), mo = P("MUpperLip").add(P("MBottomLip")).multiplyScalar(0.5);
    mm.onBeforeCompile = (sh) => {
      sh.uniforms.gia = { value: new T.Vector4(Math.abs(mt.x), mt.y, mo.y, mt.z) };
      sh.vertexShader = "attribute vec3 cho; varying vec3 vK;\n" + sh.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n vK = cho;");
      sh.fragmentShader = "uniform vec4 gia; varying vec3 vK;\nfloat net(float d, float r){ return 1.0 - smoothstep(0.0, r, abs(d)); }\n" + sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
        float ax = abs(vK.x), y = vK.y, truoc = smoothstep(gia.w - 7.0, gia.w - 3.0, vK.z), sang = dot(diffuseColor.rgb, vec3(0.333));
        if (sang < 0.22 && (y > gia.y + 2.0 || vK.z < gia.w - 4.0)) diffuseColor.rgb = vec3(0.3, 0.29, 0.27) + diffuseColor.rgb * 1.4; // tóc bạc
        float n = 0.0;
        for (int i = 0; i < 3; i++) n = max(n, net(y - (gia.y + 3.7 + float(i) * 1.15) - sin(vK.x * 0.9 + float(i)) * 0.18, 0.22) * (1.0 - smoothstep(2.5, 4.8, ax))); // trán
        float ma = gia.x + 1.7; n = max(n, net(y - gia.y - (ax - ma) * 0.7, 0.17) * step(ma, ax) * (1.0 - step(ma + 1.8, ax))); n = max(n, net(y - gia.y + 0.8 + (ax - ma) * 0.2, 0.17) * step(ma, ax) * (1.0 - step(ma + 1.6, ax))); // đuôi mắt
        float t = clamp((gia.y - 2.6 - y) / (gia.y - 2.6 - gia.z + 1.2), 0.0, 1.0); n = max(n, net(ax - (1.7 + t * 1.5), 0.34) * step(y, gia.y - 2.6) * step(gia.z - 1.4, y)); // rãnh cười
        n = max(n, net(y - (gia.y - 1.7) + (ax - gia.x) * (ax - gia.x) * 0.12, 0.3) * (1.0 - smoothstep(0.9, 1.9, abs(ax - gia.x)))); // bọng mắt
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(sang) * vec3(1.02, 0.93, 0.85), 0.28 * truoc);
        vec3 da = vec3(0.56, 0.33, 0.23);
        if (sang > 0.04) diffuseColor.rgb = mix(diffuseColor.rgb, da, 0.45 * truoc * step(y, gia.y + 5.5) * smoothstep(0.9, 1.6, abs(y - gia.y) + max(0.0, abs(ax - gia.x) - 1.0))); // da mịn, hiền hơn
        diffuseColor.rgb = mix(diffuseColor.rgb, da, 0.55 * truoc * smoothstep(0.7, 1.0, y - gia.y) * (1.0 - smoothstep(2.1, 2.6, y - gia.y)) * (1.0 - smoothstep(5.0, 6.0, ax))); // lông mày thưa
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.42, 0.11, 0.1), 0.6 * truoc * (1.0 - smoothstep(0.7, 1.1, length(vec2(ax / 2.4, (y - gia.z) / 0.85))))); // môi
        diffuseColor.rgb *= 1.0 - 0.26 * n * truoc;
        float cx_ = ax - gia.x, may = gia.y + 2.25 - cx_ * cx_ * 0.12; // lông mày cong, hiền
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.1, 0.075, 0.06), truoc * net(y - may, 0.55 - abs(cx_) * 0.1) * (1.0 - smoothstep(1.7, 2.3, abs(cx_))));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.22, 0.18), 0.22 * truoc * (1.0 - smoothstep(0.5, 2.0, length(vec2(ax - gia.x - 0.7, y - gia.y + 3.0))))); // má hồng
        float mm_ = length(vec2(cx_, (y - gia.y) * 1.05)); // con ngươi đen to hơn
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.008, 0.005, 0.004), truoc * (1.0 - smoothstep(0.6, 0.7, mm_)) * (1.0 - smoothstep(0.5, 0.62, abs(y - gia.y))));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9), truoc * (1.0 - smoothstep(0.1, 0.17, length(vec2(vK.x - sign(vK.x) * gia.x - 0.2, y - gia.y - 0.2)))));`).replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance = diffuseColor.rgb * 0.1;");
    };
  }
  const tatCa = (dk, f) => { for (const F of phan) for (let i = 0; i < F.n; i++) if (dk(F, i)) f(F.cho[i * 3], F.cho[i * 3 + 1], F.cho[i * 3 + 2]); };
  const hop = (dk) => { const b = new T.Box3(), p = V(); tatCa(dk, (x, y, z) => b.expandByPoint(p.set(x, y, z))); return b; };
  const gan = (ten, nhom) => { goc.add(nhom); nhom.updateMatrixWorld(true); X(ten).attach(nhom); return nhom; };
  const cm = () => new T.Group(); // đang may ở thế đứng gốc nên toạ độ là cm
  const vang = mat(0xf0c860, 0.28, { metalness: 0.75, emissive: 0x3a2800 }), vien = mat(k.ao[1], 0.4, { metalness: 0.35, emissive: k.ao[1], emissiveIntensity: 0.12 });

  /* ----- tà áo trước, sau ----- */
  const eoY = hongY + 9 * tiLe;
  const eo = hop((F, i) => /Spine|Pelvis|Thigh/.test(F.bone[i]) && Math.abs(F.cho[i * 3 + 1] - eoY) < 4 * tiLe);
  const mong = hop((F, i) => /Pelvis|Thigh|Spine/.test(F.bone[i]) && Math.abs(F.cho[i * 3 + 1] - (hongY - 5 * tiLe)) < 5 * tiLe);
  const dai = k.ta * (eoY - 6), cz = (mong.max.z + mong.min.z) / 2;
  const w0 = (eo.max.x - eo.min.x) / 2 + 0.25, w1 = (mong.max.x - mong.min.x) / 2 + 2.2;
  const taAo = vaiGam(tex, null, 1 / (34 * tiLe));
  const ta = [1, -1].map((s) => {
    const nhom = cm(); goc.add(nhom);
    const r0 = (s > 0 ? eo.max.z - cz : cz - eo.min.z) + 0.3, r1 = (s > 0 ? mong.max.z - cz : cz - mong.min.z) + 1.3;
    const hinh = (u, v) => { const y = v * dai, t = Math.min(1, y / (16 * tiLe)), a = (u - 0.5) * 2 * (1.48 - v * 0.5), w = w0 + (w1 - w0) * t + v * (k.nu ? 3 : 5), r = r0 + (r1 - r0) * t + v * 2.5; return V(Math.sin(a) * w * s, -y + Math.abs(u - 0.5) * v * 3, Math.pow(Math.max(0, Math.cos(a)), 0.3) * r * s * (1 + Math.sin(u * 19) * 0.02 * v)); };
    const nu = 28, nv = 20, pos = [], cho = [], uv = [], id = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = hinh(i / nu, j / nv); pos.push(p.x, p.y, p.z); cho.push(p.x, p.y + eoY, p.z + cz); uv.push(i / nu, j / nv); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; id.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(id); g.computeVertexNormals();
    g.setAttribute("cho", new T.Float32BufferAttribute(cho, 3)); g.setAttribute("huong", g.attributes.normal.clone());
    vat(nhom, g, taAo);
    for (const u of [0, 1]) vat(nhom, ong(Array.from({ length: 11 }, (_, i) => hinh(u, i / 10)), 0.3 * tiLe, 30, 5), vien);
    vat(nhom, ong(Array.from({ length: 21 }, (_, i) => hinh(i / 20, 1)), 0.38 * tiLe, 48, 5), vien);
    return nhom;
  });

  /* ----- cổ đứng, hàng khuy chéo ----- */
  const co = hop((F, i) => /Neck|Spine2|Clavicle|Head/.test(F.bone[i]) && Math.abs(F.cho[i * 3 + 1] - (coY + 2.5 * tiLe)) < 1.5 * tiLe && Math.abs(F.cho[i * 3]) < 9 * tiLe);
  { const n = cm(); n.position.copy(co.getCenter(V())); n.position.y = coY + 2.2 * tiLe;
    const rx = (co.max.x - co.min.x) / 2 + 0.25, rz = (co.max.z - co.min.z) / 2 + 0.25, h = 4.2 * tiLe;
    vat(n, new T.CylinderGeometry(0.96, 1.04, h, 40, 1, true), mat(k.ao[0], 0.55)).scale.set(rx, 1, rz);
    const v = vat(n, new T.TorusGeometry(1, 0.045, 6, 48), vien); v.rotation.x = Math.PI / 2; v.position.y = h / 2; v.scale.set(rx * 0.97, rz * 0.97, 4);
    gan("Neck", n); }
  const truoc = (x, y) => { let z = -1e9; tatCa((F, i) => (F.loai[i] === "ao") && Math.abs(F.cho[i * 3] - x) < 2.6 * tiLe && Math.abs(F.cho[i * 3 + 1] - y) < 2.6 * tiLe, (a, b, c) => { if (c > z) z = c; }); return z > -1e8 ? z : null; };
  const nga = P("Spine2").y;
  const duong = [[0, coY + 1], [4, coY - 4], [9, coY - 10], [13.5, coY - 17], [14, coY - 28], [13, hongY + 14]].map(([x, y]) => { const xx = -x * tiLe * (k.nu ? 0.85 : 1), yy = y === coY + 1 || y > nga - 30 ? y : y; const z = truoc(xx, yy); return z === null ? null : V(xx, yy, z + 0.7); }).filter(Boolean);
  if (duong.length > 2) {
    const c = new T.CatmullRomCurve3(duong);
    const tren = cm(); vat(tren, new T.TubeGeometry(c, 60, 0.28 * tiLe, 6), vien);
    for (const t of [0.04, 0.24, 0.44, 0.64, 0.92]) { const p = c.getPoint(t); vat(tren, new T.SphereGeometry(0.95 * tiLe, 12, 10), vang).position.set(p.x, p.y, p.z + 0.4); }
    gan("Spine2", tren);
  }

  /* ----- khăn xếp, tóc dài, râu ----- */
  const dinh = hop((F, i) => F.bone[i] === "Head" || /Eye|Brow|Nose/.test(F.bone[i]));
  if (k.khan && !k.xoa && !k.bac) { const khan = lua(k.khan, { emissive: k.khan, emissiveIntensity: 0.08 }), n = cm();
    const day = dinh.max.y - 7.6 * tiLe;
    const chum = hop((F, i) => (F.bone[i] === "Head" || /Brow/.test(F.bone[i])) && F.cho[i * 3 + 1] > day + 0.5 * tiLe); // cả phần đầu phía trên vành khăn
    const rx = (chum.max.x - chum.min.x) / 2 + 0.35, rz = (chum.max.z - chum.min.z) / 2 + 0.35, cao = dinh.max.y - day;
    n.position.set(0, day, (chum.max.z + chum.min.z) / 2); n.rotation.x = -0.1;
    const vong = (y, r, he, lech) => vat(n, ong(Array.from({ length: 33 }, (_, j) => { const a = (j / 32) * 6.2832; return V(Math.sin(a) * rx * he, y + Math.cos(a) * lech, Math.cos(a) * rz * he); }), r, 80, 8), khan);
    for (let i = 0; i < 4; i++) vong(i * 1.05 * tiLe, 0.78 * tiLe, 1.01 - i * 0.006, (0.2 + i * 0.22) * tiLe);
    for (const s of [-1, 1]) vat(n, ong([V(s * rx * 0.55, 0, rz * 0.88), V(0, 3 * tiLe, rz * 1.06), V(-s * rx * 0.25, 4.6 * tiLe, rz * 0.98)], 0.55 * tiLe), khan);
    // chỏm khăn trùm kín đỉnh đầu
    const H = Math.max(3, cao - 3 * tiLe + 1.4), chop = vat(n, new T.SphereGeometry(1, 36, 14, 0, 6.2832, 0, Math.PI / 2), khan);
    chop.scale.set(rx * 1.015, H, rz * 1.015); chop.position.y = 3 * tiLe;
    vat(n, new T.CylinderGeometry(1, 1, 3.2 * tiLe, 36, 1, true), khan).scale.set(rx * 0.995, 1, rz * 0.995); n.children[n.children.length - 1].position.y = 1.5 * tiLe;
    gan("Head", n); }
  if (k.xoa) tocDai();
  if (k.mai) toTe();
  function toBac() { // cụ bà: búi tóc cao trên đỉnh đầu, trâm gỗ, tóc mái thưa
    const soi = mat(0xd6d3cc, 0.6, { emissive: 0x2c2a27 }), dam = mat(0xa9a59d, 0.65, { emissive: 0x201e1c }), n = cm();
    const chum = hop((F, i) => F.bone[i] === "Head" && F.cho[i * 3 + 1] > dinh.max.y - 8 * tiLe);
    const rx = (chum.max.x - chum.min.x) / 2, zc = (chum.max.z + chum.min.z) / 2, top = dinh.max.y;
    const by = top + 1.3 * tiLe, bz = zc - 2.2 * tiLe;
    const cs = document.createElement("canvas"); cs.width = 256; cs.height = 128; const g2 = cs.getContext("2d"); g2.fillStyle = "#b9b6b0"; g2.fillRect(0, 0, 256, 128);
    for (let i = 0; i < 500; i++) { const x = Math.random() * 256, y = Math.random() * 128; g2.strokeStyle = ["#f4f2ec", "#d6d3cc", "#8e8a83", "#77736c"][(Math.random() * 4) | 0]; g2.lineWidth = 0.6 + Math.random(); g2.beginPath(); g2.moveTo(x, y); g2.quadraticCurveTo(x + 30, y + 6, x + 60, y + 18); g2.stroke(); }
    const tb = new T.CanvasTexture(cs); tb.colorSpace = T.SRGBColorSpace; tb.wrapS = tb.wrapT = T.RepeatWrapping;
    const bui = new T.MeshStandardMaterial({ map: tb, roughness: 0.55, emissive: 0x151412 });
    const qua = vat(n, new T.SphereGeometry(4.3 * tiLe, 32, 24), bui); qua.position.set(0, by, bz); qua.scale.set(1.08, 0.82, 1);
    const cuon = vat(n, new T.TorusGeometry(3.7 * tiLe, 1.25 * tiLe, 12, 40), bui); cuon.position.set(0, by - 2.5 * tiLe, bz); cuon.rotation.x = 1.57;
    vat(n, ong([V(-7 * tiLe, by - 1.2 * tiLe, bz), V(7 * tiLe, by + 1.4 * tiLe, bz)], 0.32 * tiLe, 4, 8), mat(0x5a2a14, 0.35));
    const truocZ = (x, y) => { let z = -1e9; tatCa((F, i) => F.bone[i] !== "Neck" && Math.abs(F.cho[i * 3] - x) < 1.1 && Math.abs(F.cho[i * 3 + 1] - y) < 1.1, (a, b, d) => { if (d > z) z = d; }); return z > -1e8 ? z : zc; };
    const mt = P("LEye").y;
    const om = (x, y, d) => V(x, y, truocZ(x, y) + d);
    for (const s of [-1, 1]) for (let i = 0; i < 16; i++) { const t = i / 15, lech = Math.sin(i * 7.3 + s) * 0.25;
      const x1 = s * (0.8 + t * rx * 0.45), y1 = mt + (6.3 - t * 1.1) * tiLe + lech * 0.6, x2 = s * (2.6 + t * (rx * 0.86 - 2.6)), y2 = mt + (4.5 - t * 2.8) * tiLe + lech;
      vat(n, ong([om(s * 0.1 * i / 4, top - 1.5 * tiLe, 0.05), om(x1 * 0.6, (top + y1) / 2 - 0.4, 0.3), om(x1, y1, 0.3), om(x2, y2, 0.2)], 0.045 * tiLe, 24, 3), i % 3 ? soi : dam); }
    const vang = mat(0xf0c860, 0.3, { metalness: 0.7, emissive: 0x3a2800 }), rong = (chum.max.x - chum.min.x) / 2;
    for (const s of [-1, 1]) vat(n, new T.SphereGeometry(0.75 * tiLe, 12, 10), vang).position.set(s * (rong - 0.2), P("LEye").y - 4.2 * tiLe, zc - 0.6);
    gan("Head", n);
  }
  function toTe() { // bé gái: tóc mái ngang và hai búi buộc nơ đỏ
    const toc = mat(0x17100d, 0.45, { metalness: 0.08 }), no = mat(0xd3142a, 0.5, { emissive: 0x3a0408 }), n = cm();
    const chum = hop((F, i) => F.bone[i] === "Head" && F.cho[i * 3 + 1] > dinh.max.y - 7 * tiLe);
    const rx = (chum.max.x - chum.min.x) / 2, cz2 = (chum.max.z + chum.min.z) / 2, dayY = dinh.max.y;
    const truocZ = (x, y) => { let z = -1e9; tatCa((F, i) => F.bone[i] !== "Neck" && Math.abs(F.cho[i * 3] - x) < 1.1 && Math.abs(F.cho[i * 3 + 1] - y) < 1.1, (a, b, d) => { if (d > z) z = d; }); return z > -1e8 ? z : cz2; };
    for (let i = -11; i <= 11; i++) { const x = (i / 11) * rx * 0.74, duoi = dayY - (6.6 + Math.abs(i) * 0.1 + (i % 2 ? 0.35 : 0)) * tiLe, tren = dayY - 2.2 * tiLe;
      vat(n, ong([V(x * 0.55, tren + 0.6, truocZ(x * 0.55, tren) - 0.6), V(x * 0.85, (tren + duoi) / 2 + 0.6, truocZ(x * 0.85, (tren + duoi) / 2) + 0.35), V(x, duoi, truocZ(x, duoi) + 0.25)], 0.42 * tiLe, 10, 5), toc); }
    for (const s of [-1, 1]) { const x = s * rx * 0.72, y = dayY - 0.6 * tiLe, z = cz2 - 0.5;
      vat(n, new T.SphereGeometry(3.3 * tiLe, 24, 18), toc).position.set(x, y, z);
      const r = vat(n, new T.TorusGeometry(2.3 * tiLe, 0.55 * tiLe, 8, 28), no); r.position.set(x * 0.88, y - 2.1 * tiLe, z); r.rotation.set(Math.PI / 2, 0, -s * 0.5);
      for (const t of [-1, 1]) { const c = vat(n, new T.ConeGeometry(1.1 * tiLe, 2.6 * tiLe, 10), no); c.position.set(x * 0.88 + t * 1.4, y - 2 * tiLe, z + 2.4 * tiLe); c.rotation.z = t * Math.PI / 2; } }
    gan("Head", n);
  }
  function tocDai() { // tóc đen dài buông sau lưng, hai lọn trước vai
    const c = document.createElement("canvas"); c.width = 256; c.height = 512; const g = c.getContext("2d");
    g.fillStyle = k.bac ? "#b9b6b0" : "#150e0b"; g.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 700; i++) { const x = Math.random() * 256, sang = Math.random(); g.strokeStyle = k.bac ? (sang > 0.75 ? "rgba(248,246,240,.7)" : sang > 0.4 ? "rgba(190,186,178,.6)" : "rgba(112,108,102,.55)") : sang > 0.93 ? "rgba(150,110,80,.55)" : sang > 0.5 ? "rgba(62,44,34,.6)" : "rgba(4,3,2,.6)"; g.lineWidth = 0.6 + Math.random() * 1.6; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 8, 150, x - 8, 330, x + (Math.random() - 0.5) * 14, 512); g.stroke(); }
    g.globalCompositeOperation = "destination-out"; for (let x = 0; x < 256; x += 3) { const l = 8 + Math.random() * 60; g.beginPath(); g.moveTo(x - 2, 512); g.lineTo(x + 1.5, 512 - l); g.lineTo(x + 5, 512); g.fill(); }
    const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4;
    const toc = new T.MeshStandardMaterial({ map: tex, roughness: 0.42, metalness: 0.08, alphaTest: 0.5, side: T.DoubleSide });
    const tren = dinh.max.y - 10 * tiLe, duoi = coY - 30 * tiLe, L = tren - duoi;
    const dau = hop((F, i) => F.bone[i] === "Head" && F.cho[i * 3 + 1] > coY + 6 * tiLe);
    const zc = (dau.max.z + dau.min.z) / 2, rx = (dau.max.x - dau.min.x) / 2 + 0.4, rz = zc - dau.min.z + 0.4;
    const lungZ = (y) => { let z = 1e9; tatCa((F, i) => F.loai[i] !== "tay" && Math.abs(F.cho[i * 3]) < 7 && Math.abs(F.cho[i * 3 + 1] - y) < 2.5, (a, b, d) => { if (d < z) z = d; }); return z < 1e8 ? z : zc - 8; };
    const tron = (x) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
    const nv = 30, nu = 26, hang = [];
    for (let j = 0; j <= nv; j++) { const v = j / nv, y = tren - 0.2 - v * (L - 0.2), q = tron((coY + 9 * tiLe - y) / (12 * tiLe));
      const vom = Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, (y - (tren - 9 * tiLe)) / (9.4 * tiLe)), 2))); // ôm tròn đỉnh đầu
      const sau = Math.min(lungZ(y) - 1.0, zc - 4);
      hang.push({ y, w: rx * vom * (1 - q) + (11.5 - 5 * tron((v - 0.6) / 0.4)) * tiLe * q, d: rz * vom * (1 - q) + 3.2 * q, z: zc * (1 - q) + (sau + 3.4) * q, mo: 1.78 * (1 - q) + 1.45 * q }); }
    const cam = coY + 6 * tiLe; // từ ngang cằm trở xuống tóc bắt đầu gợn sóng
    const song = (y, pha) => { const q = tron((cam - y) / (10 * tiLe)); return [Math.sin(y * 0.62 / tiLe + pha) * 1.25 * q * tiLe, Math.cos(y * 0.62 / tiLe + pha) * 0.7 * q * tiLe]; };
    const dai = (diem, rong, pha, lech = 0, N = 44) => { // một lọn tóc: dải cong, giữa phồng, gợn sóng và thon ở ngọn
      const cg = new T.CatmullRomCurve3(diem), pos = [], uv = [], id = [];
      for (let j = 0; j <= N; j++) { const v = j / N, p = cg.getPoint(v), [sx, sz] = song(p.y, pha), w = rong * tiLe * Math.min(1, 0.45 + v * 3) * (1 - 0.6 * Math.pow(v, 2.2)), x = p.x + sx, z = p.z + sz;
        pos.push(x - w, p.y, z - 0.45, x, p.y, z + 0.45, x + w, p.y, z - 0.45); uv.push(lech, 1 - v, lech + 0.12, 1 - v, lech + 0.24, 1 - v); }
      for (let j = 0; j < N; j++) for (let i = 0; i < 2; i++) { const q = j * 3 + i, r = q + 3; id.push(q, r, q + 1, r, r + 1, q + 1); }
      const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); geo.setIndex(id); geo.computeVertexNormals();
      const n = cm(); vat(n, geo, toc); gan("Neck", n); };
    tex.wrapS = T.RepeatWrapping;
    for (let t = 0; t < 4; t++) for (let j = 1; j < nv; j++) { hang[j].z = (hang[j - 1].z + 2 * hang[j].z + hang[j + 1].z) / 4; hang[j].d = (hang[j - 1].d + 2 * hang[j].d + hang[j + 1].d) / 4; } // làm mượt, không gấp khúc
    for (const [dz, he] of [[0, 0.95], [-0.5, 0.82]]) { // khối tóc sau lưng
      const pos = [], uv = [], id = [];
      for (let j = 0; j <= nv; j++) { const h = hang[j], v = j / nv; for (let i = 0; i <= nu; i++) { const u = i / nu, a = (u - 0.5) * 2 * h.mo, [sx, sz] = song(h.y, Math.floor(u * 7) * 1.3); pos.push(Math.sin(a) * h.w * he * (1 + 0.12 * tron((v - 0.5) * 3)) + sx * 0.6, h.y, h.z - Math.cos(a) * h.d + dz * Math.min(1, j / 5) - Math.abs(sz) * 0.7); uv.push(u * 1.4 + dz, 1 - v); } }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; id.push(a, b, a + 1, b, b + 1, a + 1); }
      const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); geo.setIndex(id); geo.computeVertexNormals();
      const n = cm(); vat(n, geo, toc); gan("Neck", n);
    }
  }
  if (k.bac) toBac();
  if (k.gia && !k.nu && X("MUpperLip")) {
    const rau = mat(0xe6e2da, 0.8, { emissive: 0x3a3834 }), moi = P("MUpperLip"), moiD = P("MBottomLip"), n = cm();
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) vat(n, ong([V(s * 0.2, moi.y + 0.7 - i * 0.07, moi.z + 1.1), V(s * (2 + i * 0.12), moi.y + 0.2 - i * 0.12, moi.z + 0.7), V(s * (3 + i * 0.14), moiD.y - 1.2 - i * 0.3, moi.z - 0.3)], 0.09, 12, 4), rau);
    for (let i = -10; i <= 10; i++) for (let j = 0; j < 2; j++) { const x = i * 0.22, l = 8.5 - Math.abs(i) * 0.45 + j; vat(n, ong([V(x, moiD.y - 1.7 - j * 0.3, moiD.z - 0.2 - Math.abs(i) * 0.12 - j * 0.3), V(x * 0.95, moiD.y - 2 - l * 0.45, moiD.z + 0.7 - Math.abs(i) * 0.1), V(x * 0.4 + Math.sin(i * 2) * 0.3, moiD.y - 2 - l, moiD.z - 0.3)], 0.1, 10, 4), rau); }
    gan("Head", n);
  }
  o.traverse((m) => { if (m.isMesh) { m.frustumCulled = false; m.castShadow = false; m.receiveShadow = false; } });
  for (const t of ta) for (const m of t.children) { m.userData.goc = m.geometry.attributes.position.array.slice(); m.userData.doi = m.userData.goc.slice(); }
  return { ta, X, eoY, hongY, cz, dai, tiLe, z0: [eo.max.z - cz + 0.3, mong.max.z - cz + 1.3], z1: [cz - eo.min.z + 0.3, cz - mong.min.z + 1.3], nu: k.nu };
}

export function nhanVat(loai) {
  const k = KIEU[loai] || KIEU.nam, goc = new T.Group(), co = k.co || 1, S0 = 0.01 * co;
  // bóng đổ mềm dưới chân
  const cv = document.createElement("canvas"); cv.width = cv.height = 128; const cg = cv.getContext("2d"), gr = cg.createRadialGradient(64, 64, 6, 64, 64, 62);
  gr.addColorStop(0, "rgba(0,0,0,.6)"); gr.addColorStop(0.5, "rgba(0,0,0,.3)"); gr.addColorStop(1, "rgba(0,0,0,0)"); cg.fillStyle = gr; cg.fillRect(0, 0, 128, 128);
  const bong = vat(goc, new T.PlaneGeometry(0.85, 0.85), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthWrite: false })); bong.rotation.x = -Math.PI / 2; bong.position.y = 0.012;

  // nén hương cầm tay
  const huong = new T.Group(); huong.visible = false; goc.add(huong);
  for (const i of [-1, 0, 1]) { vat(huong, new T.CylinderGeometry(0.0028, 0.0028, 0.34, 6), mat(0x8a5a22, 0.8)).position.set(i * 0.012, 0.13, 0); vat(huong, new T.CylinderGeometry(0.003, 0.0028, 0.06, 6), mat(0xa81c14, 0.7)).position.set(i * 0.012, -0.02, 0); vat(huong, new T.SphereGeometry(0.0055, 8, 6), new T.MeshBasicMaterial({ color: 0xff7a22 })).position.set(i * 0.012, 0.302, 0); }
  const khoiM = Array.from({ length: 14 }, (_, i) => { const m = vat(huong, new T.SphereGeometry(0.009, 8, 6), new T.MeshBasicMaterial({ color: 0xe8e2da, transparent: true, depthWrite: false })); m.userData.p = i / 14; return m; });

  let M = null, mixer = null, di = null, dung = null, v0 = 0, cu = null, tc = 0, tayW = 0, gap = 0, gio = 0, ngoi = null, ngoiW = 0, racW = 0; const dichTay = V(0, -0.02, 0.25);
  const giu = new Map(); // khớp bị chỉnh tay: trả về trước khi hoạt cảnh ghi tiếp
  goc.userData.cao = k.cao;
  new GLTFLoader().load("assets/tho/nguoi/" + (k.glb || loai) + ".glb?v=5", (gltf) => {
    const o = gltf.scene; o.scale.setScalar(0.01);
    const khung = new T.Group(); khung.add(o);
    // may áo ở thế đứng gốc, lúc nhân vật còn ở gốc toạ độ
    const tam = new T.Group(); tam.add(khung);
    o.scale.setScalar(1); const may = mayAo(o, o, k); o.scale.setScalar(S0); o.updateMatrixWorld(true);
    for (const t of may.ta) { t.removeFromParent(); goc.add(t); t.scale.setScalar(S0); }
    if (k.dauTo) may.X("Head").scale.set(0.95, 1.03, 1.07).multiplyScalar(k.dauTo); // đầu to, mặt tròn
    if (k.chan) { // dáng trẻ nhỏ: chân tay ngắn và mũm mĩm (trục x của xương chạy dọc chi)
      o.updateMatrixWorld(true); const y0 = may.X("L_Foot").getWorldPosition(V()).y;
      for (const c of ["L", "R"]) { may.X(c + "_Thigh").scale.set(k.chan, 1.1, 1.1); may.X(c + "_UpperArm").scale.set(k.tay, 1.1, 1.1); }
      o.updateMatrixWorld(true); may.ha = y0 - may.X("L_Foot").getWorldPosition(V()).y; } // hạ người cho chân chạm đất
    goc.add(o); M = may; M.o = o; M.o.position.y = M.ha || 0; goc.updateMatrixWorld(true);
    const sp = M.X("Spine").getWorldPosition(V()); goc.worldToLocal(sp); M.eo0 = M.X("Spine").worldToLocal(goc.localToWorld(V(sp.x, M.eoY * S0, M.cz * S0)));
    M.ha = M.ha || 0; M.o.position.y = M.ha; M.hong0 = M.hongY * S0 + M.ha;
    for (const c of gltf.animations) for (const t of c.tracks) if (t.name === "Bip01.position") { // bỏ phần trôi tới, giữ nhịp nhún
      const n = t.times.length, d = [0, 1, 2].map((a) => t.values[(n - 1) * 3 + a] - t.values[a]);
      for (let i = 0; i < n; i++) for (let a = 0; a < 3; a++) t.values[i * 3 + a] -= (d[a] * (t.times[i] - t.times[0])) / (t.times[n - 1] - t.times[0] || 1);
    }
    mixer = new T.AnimationMixer(o);
    di = mixer.clipAction(gltf.animations.find((c) => c.name === "di")); dung = mixer.clipAction(gltf.animations.find((c) => c.name === "dung"));
    dung.setLoop(T.LoopPingPong); di.play(); dung.play(); di.setEffectiveWeight(0);
    goc.userData.san = true; goc.userData.tick(0.001, 0);
  }, undefined, (e) => console.warn("Không nạp được nhân vật", e));

  /* ----- chỉnh khớp theo hướng muốn tới (toạ độ thế giới) ----- */
  const a = V(), b = V(), q = new T.Quaternion(), qb = new T.Quaternion(), qp = new T.Quaternion();
  const luu = (bo) => { if (!giu.has(bo)) giu.set(bo, bo.quaternion.clone()); };
  function xoay(bo, dq, w) { // xoay thêm dq (trong thế giới) với độ đậm w
    luu(bo); bo.getWorldQuaternion(qb); bo.parent.getWorldQuaternion(qp);
    qb.premultiply(new T.Quaternion().slerp(dq, w)); bo.quaternion.copy(qp.invert().multiply(qb)); bo.updateWorldMatrix(false, true);
  }
  function chi(bo, con, dich, w) { bo.getWorldPosition(a); con.getWorldPosition(b); b.sub(a).normalize(); xoay(bo, q.setFromUnitVectors(b, dich).clone(), w); }
  function tayToi(s, dich, w, xoayGoc) {
    const c = s > 0 ? "L" : "R", U = M.X(c + "_UpperArm"), F = M.X(c + "_Forearm"), H = M.X(c + "_Hand");
    const S = U.getWorldPosition(V()), E = F.getWorldPosition(V()), W = H.getWorldPosition(V()), A = S.distanceTo(E), B = E.distanceTo(W);
    const v = dich.clone().sub(S), d = Math.min(v.length(), A + B - 0.003); v.normalize();
    const goc0 = Math.acos(Math.max(-1, Math.min(1, (A * A + d * d - B * B) / (2 * A * d))));
    const cuc = V(s * 0.75, -0.75, -0.25).applyQuaternion(xoayGoc), n = cuc.sub(v.clone().multiplyScalar(cuc.dot(v))).normalize();
    const u = v.clone().multiplyScalar(Math.cos(goc0)).addScaledVector(n, Math.sin(goc0));
    chi(U, F, u, w); const E2 = F.getWorldPosition(V()); chi(F, H, S.clone().addScaledVector(v, d).sub(E2).normalize(), w);
    // bàn tay dựng đứng, hai lòng bàn tay úp vào nhau
    const f2 = M.X(c + "_Finger2"), f1 = M.X(c + "_Finger1"), f4 = M.X(c + "_Finger4"); if (!f2 || !f1 || !f4) return;
    const len = V(-s * 0.08, 0.93, 0.34).applyQuaternion(xoayGoc).normalize(); chi(H, f2, len, w);
    const h0 = H.getWorldPosition(V()), long = f1.getWorldPosition(V()).sub(h0).cross(f4.getWorldPosition(V()).sub(h0)).multiplyScalar(-s).normalize();
    const muon = V(-s, 0, 0).applyQuaternion(xoayGoc);
    long.addScaledVector(len, -long.dot(len)).normalize(); muon.addScaledVector(len, -muon.dot(len)).normalize();
    xoay(H, q.setFromUnitVectors(long, muon).clone(), w);
  }
  // tà áo: mỗi hàng vải được đẩy ra vừa đủ để không cho chân chọc qua, hàng dưới buông theo hàng trên
  const NH = 20; let day = [new Float32Array(NH + 1), new Float32Array(NH + 1)];
  const cuc = (v) => goc.worldToLocal(M.X(v).getWorldPosition(V()));
  function uonTa(dt, toc) {
    const tl = M.tiLe, hong = cuc("Pelvis"), eo = goc.worldToLocal(M.X("Spine").localToWorld(M.eo0.clone()));
    const goc0 = V(hong.x, hong.y + (M.eoY - M.hongY) * S0, hong.z + M.cz * S0);
    const lech = eo.sub(goc0).divideScalar(S0); // eo nghiêng theo lưng khi cúi
    const chan = ["L", "R"].map((c) => ["Thigh", "Calf", "Foot"].map((n) => cuc(c + "_" + n).sub(goc0).divideScalar(S0)));
    const ngoiT = ngoiW > 0.5;
    M.ta.forEach((t, i) => {
      const sau = i === 1, s = sau ? -1 : 1, zz = sau ? M.z1 : M.z0; t.position.copy(goc0); t.rotation.set(0, 0, 0);
      const nghi = (v) => { const y = v * M.dai, q = Math.min(1, y / (16 * tl)); return zz[0] + (zz[1] - zz[0]) * q + v * 2.5; };
      const can = new Float32Array(NH + 1);
      for (let j = 1; j <= NH; j++) { const v = j / NH, y = -v * M.dai; let z = -1e9;
        for (const [h, g, b] of chan) for (const [a, c, r0, r1] of [[h, g, 10.4, 7.8], [g, b, 7.8, M.nu ? 9.6 : 9.4]]) {
          const hi = Math.max(a.y, c.y) + 3, lo = Math.min(a.y, c.y) - 1; if (y > hi || y < lo) continue;
          const u = Math.max(0, Math.min(1, (y - a.y) / (c.y - a.y || 1e-3)));
          z = Math.max(z, s * (a.z + (c.z - a.z) * u) + (r0 + (r1 - r0) * u) * tl); }
        can[j] = Math.min(20 * tl, Math.max(0, z + 3.6 - nghi(v))); }
      for (let j = 2; j <= NH; j++) can[j] = Math.max(can[j], can[j - 1]); // đã chìa ra thì phía dưới buông theo
      for (let j = NH; j > 0; j--) if (can[j] > 0) for (let m = j - 1; m > 0; m--) can[m] = Math.max(can[m], (can[j] * m) / j); // căng từ eo xuống, không gãy khúc
      const D = day[i]; for (let j = 0; j <= NH; j++) D[j] += (can[j] - D[j]) * Math.min(1, dt * (can[j] > D[j] ? 40 : 7));
      // đường vải phủ khi ngồi: trước theo mặt đùi rồi buông qua gối, sau lót xuống mặt ghế
      let duong = null;
      if (ngoiT) { const g = chan[0][1].clone().add(chan[1][1]).multiplyScalar(0.5), h = chan[0][0].clone().add(chan[1][0]).multiplyScalar(0.5);
        duong = sau ? [[0, -zz[0]], [h.y - 4 * tl, -11 * tl], [h.y - 10 * tl, -14.5 * tl], [h.y - 50 * tl, -15 * tl]] : [[0, zz[0]], [h.y + 9.6 * tl, h.z + 7 * tl], [g.y + 9 * tl, g.z + 3 * tl], [g.y + 3 * tl, g.z + 9 * tl], [g.y - 40 * tl, g.z + 9.5 * tl]]; }
      if (ngoiT && M.kieuNgoi === "xep") { const h = chan[0][0].clone().add(chan[1][0]).multiplyScalar(0.5);
        duong = sau ? [[0, -zz[0]], [h.y - 4 * tl, -11 * tl], [h.y - 10 * tl, -15 * tl], [h.y - 11 * tl, -40 * tl]] : [[0, zz[0]], [h.y + 9.6 * tl, h.z + 7 * tl], [h.y + 3 * tl, h.z + 20 * tl], [h.y - 1 * tl, h.z + 34 * tl], [h.y - 7 * tl, h.z + 48 * tl]]; }
      const theo = (d) => { for (let m = 1; m < duong.length; m++) { const [y0, z0] = duong[m - 1], [y1, z1] = duong[m], l = Math.hypot(y1 - y0, z1 - z0); if (d <= l || m === duong.length - 1) { const u = d / (l || 1); return [y0 + (y1 - y0) * u, z0 + (z1 - z0) * u]; } d -= l; } };
      const lac = Math.min(1, toc) * 1.1;
      for (const m of t.children) {
        const G = m.userData.goc, A = m.geometry.attributes.position;
        for (let n = 0; n < A.count; n++) {
          const x = G[n * 3], y = G[n * 3 + 1], z = G[n * 3 + 2], v = Math.max(0, Math.min(1, -y / M.dai)), f = v * NH, j = Math.min(NH - 1, f | 0), u = f - j;
          const tren = Math.max(0, 1 - v * 2.6);
          if (duong) { const [ny, nz] = theo(-y * (M.kieuNgoi === "xep" ? 0.45 : 1)); A.setXYZ(n, x * (0.96 - v * 0.16), ny + lech.y * tren, nz + (z - s * nghi(v)) * 0.25 + lech.z * tren); continue; }
          const giua = Math.min(1, (s * z) / Math.max(1, nghi(v)) * 1.25), them = (D[j] + (D[j + 1] - D[j]) * u) * Math.max(0.6, giua);
          A.setXYZ(n, x + lech.x * tren, y + lech.y * tren, z + s * them + lech.z * tren + Math.sin(gio * 7 + x * 0.22 + i * 2) * lac * v * v);
        }
        A.needsUpdate = true; if (m.material === t.children[0].material) m.geometry.computeVertexNormals();
      }
    });
  }
  const ham = (x0, x1, x) => { const t = Math.max(0, Math.min(1, (x - x0) / (x1 - x0))); return t * t * (3 - 2 * t); };
  goc.userData.lam = (ten) => { cu = ten; tc = 0; };
  goc.userData.tayPhai = () => (M ? M.X("R_Finger2").getWorldPosition(V()) : goc.position.clone().add(V(0, 1, 0)));
  // ngồi: { kieu: "tra" | "nghi", cao: độ cao mặt ghế so với đất } hoặc null để đứng dậy
  goc.userData.ngoi = (n) => { ngoi = n; if (n) { cu = null; gio = 0; } };
  const su = mat(0xf4f1e8, 0.25), lamSu = mat(0x24508c, 0.3), nauTu = mat(0x6b3a26, 0.3), nuocTra = mat(0x8a6a1e, 0.2);
  const chen = new T.Group(); chen.visible = false; goc.add(chen);
  { vat(chen, new T.CylinderGeometry(0.032, 0.02, 0.042, 18, 1, true), su); const day_ = vat(chen, new T.CircleGeometry(0.02, 18), su); day_.rotation.x = -Math.PI / 2; day_.position.y = -0.021; const n = vat(chen, new T.CircleGeometry(0.028, 18), nuocTra); n.rotation.x = -Math.PI / 2; n.position.y = 0.01; const v = vat(chen, new T.TorusGeometry(0.0315, 0.0016, 6, 24), lamSu); v.rotation.x = Math.PI / 2; v.position.y = 0.019; }
  // ấm: vòi quay về phía +x (bên tay trái nhân vật), quai ở -x
  const am = new T.Group(); am.visible = false; goc.add(am);
  { vat(am, new T.SphereGeometry(0.046, 18, 14), nauTu).scale.y = 0.82; vat(am, new T.CylinderGeometry(0.022, 0.027, 0.012, 14), nauTu).position.y = 0.04; vat(am, new T.SphereGeometry(0.009, 8, 6), nauTu).position.y = 0.052;
    const voi = vat(am, new T.CylinderGeometry(0.006, 0.011, 0.06, 8), nauTu); voi.position.set(0.062, 0.012, 0); voi.rotation.z = -1.05;
    const quai = vat(am, new T.TorusGeometry(0.028, 0.007, 8, 18), nauTu); quai.position.set(-0.052, 0.004, 0); }
  const tia = vat(goc, new T.CylinderGeometry(0.0028, 0.0022, 1, 6), new T.MeshBasicMaterial({ color: 0xb8862a, transparent: true, opacity: 0.85 })); tia.visible = false;
  // bát thức ăn cho cá
  const bat = new T.Group(); bat.visible = false; goc.add(bat);
  { vat(bat, new T.CylinderGeometry(0.058, 0.034, 0.042, 18, 1, true), nauTu); const d_ = vat(bat, new T.CircleGeometry(0.034, 18), nauTu); d_.rotation.x = -Math.PI / 2; d_.position.y = -0.021; const t_ = vat(bat, new T.CircleGeometry(0.05, 18), mat(0xc9a15a, 0.9)); t_.rotation.x = -Math.PI / 2; t_.position.y = 0.01; }
  function tayDat(s, dich, w, xg) { // đặt cổ tay vào một điểm, giữ nguyên dáng bàn tay
    const c = s > 0 ? "L" : "R", U = M.X(c + "_UpperArm"), F = M.X(c + "_Forearm"), H = M.X(c + "_Hand");
    const S = U.getWorldPosition(V()), E = F.getWorldPosition(V()), W = H.getWorldPosition(V()), A = S.distanceTo(E), B = E.distanceTo(W);
    const v = dich.clone().sub(S), d = Math.min(v.length(), A + B - 0.003); v.normalize();
    const g0 = Math.acos(Math.max(-1, Math.min(1, (A * A + d * d - B * B) / (2 * A * d))));
    const c0 = V(s * 0.7, -0.6, -0.4).applyQuaternion(xg), n = c0.sub(v.clone().multiplyScalar(c0.dot(v))).normalize();
    chi(U, F, v.clone().multiplyScalar(Math.cos(g0)).addScaledVector(n, Math.sin(g0)), w);
    const E2 = F.getWorldPosition(V()); chi(F, H, S.clone().addScaledVector(v, d).sub(E2).normalize(), w);
  }
  function ngua(s, huongNgon, long, w) { // xoay bàn tay: ngón chỉ theo huongNgon, lòng bàn tay quay về long
    const c = s > 0 ? "L" : "R", H = M.X(c + "_Hand"), f2 = M.X(c + "_Finger2"), f1 = M.X(c + "_Finger1"), f4 = M.X(c + "_Finger4"); if (!f2 || !f1 || !f4) return;
    const len = huongNgon.clone().normalize(); chi(H, f2, len, w);
    const h0 = H.getWorldPosition(V()), n = f1.getWorldPosition(V()).sub(h0).cross(f4.getWorldPosition(V()).sub(h0)).multiplyScalar(-s).normalize(), m = long.clone();
    n.addScaledVector(len, -n.dot(len)).normalize(); m.addScaledVector(len, -m.dot(len)).normalize();
    xoay(H, q.setFromUnitVectors(n, m).clone(), w);
  }
  const giuaTay = (c) => { const h = M.X(c + "_Hand").getWorldPosition(V()), f = M.X(c + "_Finger2"); if (f) h.lerp(f.getWorldPosition(V()), 0.9); return h; };
  function dangNgoi(dt, xg) {
    ngoiW += ((ngoi ? 1 : 0) - ngoiW) * Math.min(1, dt * 7);
    if (ngoiW < 0.01) { ngoiW = 0; M.o.position.y = M.ha; chen.visible = am.visible = tia.visible = false; bong.visible = true; return; }
    if (ngoi) M.kieuNgoi = ngoi.kieu;
    const w = ngoiW, cao = ngoi ? ngoi.cao : M.cao0, tl = M.tiLe * co, nghi = M.kieuNgoi === "nghi", xep = M.kieuNgoi === "xep"; M.cao0 = cao;
    M.o.position.y = M.ha + (cao + (xep ? 0.11 : 0.095) * tl - M.hong0) * w; goc.updateMatrixWorld(true);
    const truoc = V(0, 0, 1).applyQuaternion(xg), ngang = V(1, 0, 0).applyQuaternion(xg), len = V(0, 1, 0);
    for (const [c, s] of [["L", 1], ["R", -1]]) {
      const Th = M.X(c + "_Thigh"), Ca = M.X(c + "_Calf"), Fo = M.X(c + "_Foot"), To = M.X(c + "_Toe0");
      const huongXg = (x, y, z) => V(x, y, z).normalize().applyQuaternion(xg);
      if (xep) { // xếp bằng: đùi mở ra hai bên, cẳng chân gập chéo vào trong
        chi(Th, Ca, huongXg(s * 0.82, -0.04, 0.57), w);
        chi(Ca, Fo, huongXg(-s * 0.97, s > 0 ? -0.1 : -0.02, s > 0 ? 0.08 : 0.3), w);
        if (To) chi(Fo, To, huongXg(-s * 0.9, -0.15, 0.25), w);
      } else {
        chi(Th, Ca, huongXg(s * 0.1, -0.06, 1), w);
        chi(Ca, Fo, huongXg(s * 0.02, -1, nghi ? 0.22 : 0.04), w);
        if (To) chi(Fo, To, huongXg(s * 0.06, -0.45, 0.9), w);
      }
    }
    if (nghi) for (const [ten, g] of [["Spine1", -0.1], ["Head", -0.04]]) xoay(M.X(ten), q.setFromAxisAngle(ngang, g + Math.sin(gio * 0.7) * 0.01).clone(), w);
    // một lượt trà 10 giây: rót (1 → 3,8 giây) rồi mới nâng chén uống (4,6 → 8 giây)
    const p = gio % 10, rot = ham(0.3, 1.3, p) * (1 - ham(3.5, 4.3, p)), uong = ham(4.6, 5.8, p) * (1 - ham(7, 8.2, p));
    const dui = (c, k) => { const v = M.X(c + "_Thigh").getWorldPosition(V()).lerp(M.X(c + "_Calf").getWorldPosition(V()), k); v.y += 0.1 * tl; return v; };
    if (nghi) { tayDat(1, dui("L", 0.72), w, xg); tayDat(-1, dui("R", 0.72), w, xg); }
    else {
      const nguc = M.X("Spine2").getWorldPosition(V()), mieng = M.X("Head").getWorldPosition(V()).addScaledVector(truoc, 0.19 * tl).addScaledVector(ngang, 0.04 * tl); mieng.y -= 0.07 * tl;
      // tay phải cầm chén quanh thân chén, tay trái đặt úp trên mép bàn; cổ tay luôn cao hơn mặt bàn
      const [bc] = (ngoi && ngoi.ban) || [0.78, 0.5], tren = (x, y, z) => goc.localToWorld(V(x, y, z));
      const nghiChen = tren(-0.15, bc + 0.04, 0.38), giuaDuong = tren(-0.12, bc + 0.14, 0.37);
      const cho_ = uong < 0.5 ? nghiChen.lerp(giuaDuong, uong * 2) : giuaDuong.lerp(mieng.clone().addScaledVector(ngang, -0.09 * tl).addScaledVector(truoc, -0.04 * tl).add(V(0, -0.04, 0)), uong * 2 - 1);
      tayDat(-1, cho_, w, xg);
      ngua(-1, V(0.5, 0.1 + uong * 0.25, 0.86).applyQuaternion(xg), ngang, w);
      tayDat(1, tren(0.16, bc + 0.035, 0.36), w, xg);
      ngua(1, V(-0.35, -0.05, 0.94).applyQuaternion(xg), V(0, -1, 0), w);
      const tach = giuaTay("R").addScaledVector(ngang, 0.03); tach.y += 0.008;
      chen.position.copy(goc.worldToLocal(tach)); chen.rotation.x = -0.6 * uong;
      tia.visible = false;
      if (uong > 0.3) xoay(M.X("Head"), q.setFromAxisAngle(ngang, -0.12 * uong).clone(), w);
    }
    chen.visible = !!ngoi && !nghi && w > 0.7; am.visible = false;
    if (!chen.visible) tia.visible = false;
    bong.visible = w < 0.5;
  }
  goc.userData.tick = (dt, toc) => { // toc: tốc độ đi (m/s)
    gio += dt; if (!mixer) return;
    v0 += (Math.min(1, toc / 1.0) - v0) * Math.min(1, dt * 9);
    if (v0 > 0.2 && cu !== "dua") { cu = null; }
    for (const [bo, goc1] of giu) bo.quaternion.copy(goc1); giu.clear();
    di.setEffectiveWeight(v0); dung.setEffectiveWeight(1 - v0);
    di.setEffectiveTimeScale(Math.max(0.6, toc / (1.35 * co)));
    mixer.update(dt); goc.updateMatrixWorld(true);
    dangNgoi(dt, goc.getWorldQuaternion(new T.Quaternion()));
    // cử chỉ: chap chắp tay, vai vái, huong dâng hương, dua đưa hai tay, nhan đón hương, cam cắm hương, rac cho cá ăn
    let chap = 0, cui = 0, rac = 0, dich = V(0, -0.02, 0.25);
    if (cu && !ngoiW) { tc += dt;
      const het = cu === "vai" ? 6.4 : cu === "cam" ? 2.5 : cu === "rac" ? 5.7 : 1e9;
      const vao = ham(0, 0.8, tc), ra = 1 - ham(het - 0.8, het, tc);
      if (cu === "chap" || cu === "vai" || cu === "huong") chap = vao * ra;
      if (cu === "huong") { const c_ = ham(0.8, 1.9, tc) * (1 - ham(7.3, 7.9, tc)); dich = V(0, -0.02 + c_ * 0.21, 0.25 + c_ * 0.04); }
      if (cu === "vai" || cu === "huong") for (let i = 0; i < 3; i++) { const t0 = (cu === "huong" ? 2.4 : 0.8) + i * 1.7; cui = Math.max(cui, ham(t0, t0 + 0.7, tc) * (1 - ham(t0 + 0.9, t0 + 1.55, tc))); }
      if (cu === "dua") { chap = 1; dich = V(0, -0.1, 0.4); }
      if (cu === "nhan") { chap = vao; cui = 0.75 * vao; dich = V(0, -0.2, 0.4); }
      if (cu === "cam") { chap = 1 - ham(1.8, 2.4, tc); cui = 0.95 * ham(0, 0.9, tc) * (1 - ham(1.7, 2.4, tc)); dich = V(0, -0.2, 0.46); }
      if (cu === "rac") { rac = ham(0, 0.5, tc) * ra; cui = 0.55 * rac; }
      if (tc > het) cu = null;
    }
    dichTay.lerp(dich, Math.min(1, dt * (tayW < 0.05 ? 60 : 6)));
    tayW += (chap - tayW) * Math.min(1, dt * 12); gap += (cui - gap) * Math.min(1, dt * 12); racW += (rac - racW) * Math.min(1, dt * 10);
    const xg = goc.getWorldQuaternion(new T.Quaternion()), ngang = V(1, 0, 0).applyQuaternion(xg), tl = k.cao / 1.68;
    if (gap > 0.002) for (const [ten, g] of [["Spine1", 0.36], ["Spine2", 0.2], ["Neck", 0.12]]) xoay(M.X(ten), q.setFromAxisAngle(ngang, g * gap).clone(), 1);
    huong.visible = tayW > 0.6 && (cu === "huong" || cu === "dua" || (cu === "cam" && tc < 1.45) || (cu === "nhan" && !!goc.userData.coHuong));
    if (tayW > 0.01) {
      const nghieng = xg.clone().premultiply(new T.Quaternion().setFromAxisAngle(ngang, gap * 0.45));
      const nguc = M.X("Spine2").getWorldPosition(V());
      const giua = dichTay.clone().multiplyScalar(tl).applyQuaternion(nghieng).add(nguc);
      if (cu === "cam" && goc.userData.dich) { const d = goc.userData.dich; giua.lerp(V(d.x, d.y + 0.11, d.z), ham(0.15, 1.1, tc) * (1 - ham(1.7, 2.3, tc))); }
      for (const s of [1, -1]) tayToi(s, V(s * 0.03 * tl, -0.035 * tl, -0.01).applyQuaternion(nghieng).add(giua), tayW, nghieng);
      huong.position.copy(goc.worldToLocal(giua.clone())); huong.position.y += 0.02; huong.position.z += 0.005;
      for (const m of khoiM) { const p = (m.userData.p + gio * 0.28) % 1; m.position.set(Math.sin(p * 9 + m.userData.p * 20) * 0.018 * p, 0.31 + p * 0.32, Math.cos(p * 7) * 0.012 * p); m.scale.setScalar(0.5 + p * 1.8); m.material.opacity = (1 - p) * 0.28; }
    }
    bat.visible = racW > 0.5;
    if (racW > 0.01) { // tay trái giữ bát, tay phải bốc rồi vẩy nhẹ về phía ao
      const tr = V(0, 0, 1).applyQuaternion(xg), nguc = M.X("Spine2").getWorldPosition(V());
      const diem = (x, y, z) => nguc.clone().addScaledVector(ngang, x * tl).addScaledVector(tr, z * tl).add(V(0, y * tl, 0));
      tayDat(1, diem(0.11, -0.23, 0.33), racW, xg); ngua(1, V(-0.6, 0, 0.8).applyQuaternion(xg), V(0, 1, 0), racW);
      const ch = giuaTay("L"); ch.y += 0.032; bat.position.copy(goc.worldToLocal(ch.clone()));
      // bốc trong bát rồi hất nhẹ cổ tay ra trước, tay không vung ra sau
      const p = (Math.max(0, tc - 0.5) % 1.6) / 1.6, v = ham(0.35, 0.55, p) * (1 - ham(0.7, 0.95, p));
      const boc = ch.clone().addScaledVector(ngang, -0.07 * tl); boc.y += (0.05 + 0.02 * Math.sin(Math.min(1, p / 0.35) * Math.PI * 2)) * tl;
      const hat = boc.clone().addScaledVector(tr, 0.09 * tl).addScaledVector(ngang, -0.04 * tl); hat.y += 0.015 * tl;
      tayDat(-1, boc.lerp(hat, v), racW, xg);
      ngua(-1, V(0.25, -0.45 + v * 0.55, 0.85).applyQuaternion(xg), V(0, -1, 0), racW * 0.8);
    }
    uonTa(dt, toc);
  };
  return goc;
}
