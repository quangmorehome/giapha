// Nhân vật tham quan: người 3D Rocketbox (Microsoft, giấy phép MIT) mặc áo dài may thêm trong lúc chạy.
// Mô hình gốc đã gọn lại thành assets/tho/nguoi/*.glb (xem tools/tho/nguoi_conv.js).
import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export const LOAI = [["nam", "Nam"], ["nu", "Nữ"], ["cu", "Cụ ông"], ["be", "Bé"]];
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const KIEU = {
  nam: { ao: ["#14306e", "#d9b45a"], quan: 0xece7da, khan: 0x101c48, hai: 0x14100c, ta: 0.62, nu: false, cao: 1.69 },
  nu: { ao: ["#b3122a", "#f2cc6a"], quan: 0xf4efe6, khan: 0xc21c33, hai: 0x8e1220, ta: 0.97, nu: true, cao: 1.62 },
  cu: { ao: ["#560d14", "#d4a84a"], quan: 0xece7da, khan: 0x1a100e, hai: 0x14100c, ta: 0.66, nu: false, cao: 1.66, gia: true },
  be: { ao: ["#e59a12", "#b3121c"], quan: 0xb81a20, khan: 0xc21c22, hai: 0x8e1220, ta: 0.6, nu: false, cao: 1.28, be: true },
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
  const tex = gam(k.ao[0], k.ao[1], k.nu ? "sen" : "tho");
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
      let d = 0.35; if (l === "quan") { const s = Math.max(0, Math.min(1, (hongY - p.y) / hongY)); d = 0.3 + s * s * (k.nu ? 4.2 : 2.8); h.y *= 0.15; }
      p.addScaledVector(h, d * tiLe).applyMatrix4(nguoc); F.g.attributes.position.setXYZ(i, p.x, p.y, p.z);
    }
    F.g.attributes.position.needsUpdate = true;
  }
  for (const F of phan) for (const mm of [].concat(F.m.material)) {
    if (mm === ao || mm === quan || mm === hai) continue;
    if (mm.map) { mm.emissive.set(0xffffff); mm.emissiveMap = mm.map; mm.emissiveIntensity = 0.1; mm.map.anisotropy = 4; }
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
  const w0 = (eo.max.x - eo.min.x) / 2 + 0.25, w1 = (mong.max.x - mong.min.x) / 2 + 1.0;
  const taAo = vaiGam(tex, null, 1 / (34 * tiLe));
  const ta = [1, -1].map((s) => {
    const nhom = cm(); goc.add(nhom);
    const r0 = (s > 0 ? eo.max.z - cz : cz - eo.min.z) + 0.3, r1 = (s > 0 ? mong.max.z - cz : cz - mong.min.z) + 1.3;
    const hinh = (u, v) => { const y = v * dai, t = Math.min(1, y / (16 * tiLe)), a = (u - 0.5) * 2 * (1.48 - v * 0.5), w = w0 + (w1 - w0) * t + v * (k.nu ? 3 : 5), r = r0 + (r1 - r0) * t + v * 2.5; return V(Math.sin(a) * w * s, -y + Math.abs(u - 0.5) * v * 3, Math.cos(a) * r * s * (1 + Math.sin(u * 19) * 0.03 * v)); };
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

  /* ----- khăn xếp / khăn vấn, râu ----- */
  const dinh = hop((F, i) => F.bone[i] === "Head" || /Eye|Brow|Nose/.test(F.bone[i]));
  const tran = hop((F, i) => (F.bone[i] === "Head" || /Brow/.test(F.bone[i])) && Math.abs(F.cho[i * 3 + 1] - (dinh.max.y - 5.5 * tiLe)) < 1.2 * tiLe);
  { const khan = lua(k.khan, { emissive: k.khan, emissiveIntensity: 0.08 }), n = cm();
    const rx = (tran.max.x - tran.min.x) / 2 + 0.5, rz = (tran.max.z - tran.min.z) / 2 + 0.5;
    n.position.set(0, dinh.max.y - (k.nu ? 8.4 : 7.3) * tiLe, (tran.max.z + tran.min.z) / 2); n.rotation.x = k.nu ? -0.34 : -0.14;
    const vong = (y, r, he, lech) => vat(n, ong(Array.from({ length: 33 }, (_, j) => { const a = (j / 32) * 6.2832; return V(Math.sin(a) * rx * he, y + Math.cos(a) * lech, Math.cos(a) * rz * he); }), r, 80, 8), khan);
    if (k.nu) { for (let i = 0; i < 4; i++) vong(i * 1.25, 1.15, 1.06 - i * 0.012, 0.3); const v = vong(1.2, 0.22, 1.15, 0.3); v.material = vang; }
    else {
      for (let i = 0; i < 4; i++) vong(i * 1.05 * tiLe, 0.78 * tiLe, 1.02 - i * 0.008, (0.25 + i * 0.28) * tiLe);
      for (const s of [-1, 1]) vat(n, ong([V(s * rx * 0.55, 0, rz * 0.9), V(0, 3 * tiLe, rz * 1.1), V(-s * rx * 0.25, 4.8 * tiLe, rz * 0.98)], 0.6 * tiLe), khan);
      const chop = vat(n, new T.SphereGeometry(1, 32, 12, 0, 6.2832, 0, Math.PI / 2), khan); chop.scale.set(rx * 0.99, 3.4 * tiLe, rz * 0.99); chop.position.y = 2.6 * tiLe;
    }
    gan("Head", n); }
  if (k.gia && X("MUpperLip")) {
    const rau = mat(0xe6e2da, 0.8, { emissive: 0x3a3834 }), moi = P("MUpperLip"), moiD = P("MBottomLip"), n = cm();
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) vat(n, ong([V(s * 0.2, moi.y + 0.7 - i * 0.07, moi.z + 1.1), V(s * (2 + i * 0.12), moi.y + 0.2 - i * 0.12, moi.z + 0.7), V(s * (3 + i * 0.14), moiD.y - 1.2 - i * 0.3, moi.z - 0.3)], 0.09, 12, 4), rau);
    for (let i = -10; i <= 10; i++) for (let j = 0; j < 2; j++) { const x = i * 0.22, l = 8.5 - Math.abs(i) * 0.45 + j; vat(n, ong([V(x, moiD.y - 1.7 - j * 0.3, moiD.z - 0.2 - Math.abs(i) * 0.12 - j * 0.3), V(x * 0.95, moiD.y - 2 - l * 0.45, moiD.z + 0.7 - Math.abs(i) * 0.1), V(x * 0.4 + Math.sin(i * 2) * 0.3, moiD.y - 2 - l, moiD.z - 0.3)], 0.1, 10, 4), rau); }
    gan("Head", n);
  }
  o.traverse((m) => { if (m.isMesh) { m.frustumCulled = false; m.castShadow = false; m.receiveShadow = false; } });
  return { ta, X, eoY, hongY, cz };
}

export function nhanVat(loai) {
  const k = KIEU[loai] || KIEU.nam, goc = new T.Group();
  // bóng đổ mềm dưới chân
  const cv = document.createElement("canvas"); cv.width = cv.height = 128; const cg = cv.getContext("2d"), gr = cg.createRadialGradient(64, 64, 6, 64, 64, 62);
  gr.addColorStop(0, "rgba(0,0,0,.6)"); gr.addColorStop(0.5, "rgba(0,0,0,.3)"); gr.addColorStop(1, "rgba(0,0,0,0)"); cg.fillStyle = gr; cg.fillRect(0, 0, 128, 128);
  const bong = vat(goc, new T.PlaneGeometry(0.85, 0.85), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv), transparent: true, depthWrite: false })); bong.rotation.x = -Math.PI / 2; bong.position.y = 0.012;

  // nén hương cầm tay
  const huong = new T.Group(); huong.visible = false; goc.add(huong);
  for (const i of [-1, 0, 1]) { vat(huong, new T.CylinderGeometry(0.0028, 0.0028, 0.34, 6), mat(0x8a5a22, 0.8)).position.set(i * 0.012, 0.13, 0); vat(huong, new T.CylinderGeometry(0.003, 0.0028, 0.06, 6), mat(0xa81c14, 0.7)).position.set(i * 0.012, -0.02, 0); vat(huong, new T.SphereGeometry(0.0055, 8, 6), new T.MeshBasicMaterial({ color: 0xff7a22 })).position.set(i * 0.012, 0.302, 0); }
  const khoiM = Array.from({ length: 14 }, (_, i) => { const m = vat(huong, new T.SphereGeometry(0.009, 8, 6), new T.MeshBasicMaterial({ color: 0xe8e2da, transparent: true, depthWrite: false })); m.userData.p = i / 14; return m; });

  let M = null, mixer = null, di = null, dung = null, v0 = 0, cu = null, tc = 0, tayW = 0, gap = 0, gio = 0;
  const giu = new Map(); // khớp bị chỉnh tay: trả về trước khi hoạt cảnh ghi tiếp
  goc.userData.cao = k.cao;
  new GLTFLoader().load("assets/tho/nguoi/" + loai + ".glb", (gltf) => {
    const o = gltf.scene; o.scale.setScalar(0.01);
    const khung = new T.Group(); khung.add(o);
    // may áo ở thế đứng gốc, lúc nhân vật còn ở gốc toạ độ
    const tam = new T.Group(); tam.add(khung);
    o.scale.setScalar(1); const may = mayAo(o, o, k); o.scale.setScalar(0.01); o.updateMatrixWorld(true);
    for (const t of may.ta) { t.removeFromParent(); goc.add(t); t.scale.setScalar(0.01); }
    goc.add(o); M = may; M.o = o;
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
  const ham = (x0, x1, x) => { const t = Math.max(0, Math.min(1, (x - x0) / (x1 - x0))); return t * t * (3 - 2 * t); };
  goc.userData.lam = (ten) => { cu = ten; tc = 0; };
  goc.userData.tick = (dt, toc) => { // toc: tốc độ đi (m/s)
    gio += dt; if (!mixer) return;
    v0 += (Math.min(1, toc / 1.0) - v0) * Math.min(1, dt * 9);
    if (v0 > 0.2) cu = null;
    for (const [bo, goc1] of giu) bo.quaternion.copy(goc1); giu.clear();
    di.setEffectiveWeight(v0); dung.setEffectiveWeight(1 - v0);
    di.setEffectiveTimeScale(Math.max(0.6, toc / (1.35 * (k.cao / 1.68))));
    mixer.update(dt); goc.updateMatrixWorld(true);
    let chap = 0, cui = 0, cao = 0;
    if (cu) { tc += dt;
      const het = cu === "chap" ? 1e9 : cu === "vai" ? 6.4 : 8.6, batDau = cu === "huong" ? 2.4 : 0.8;
      chap = ham(0, 0.8, tc) * (1 - ham(het - 0.8, het, tc));
      if (cu === "huong") cao = ham(0.8, 1.9, tc) * (1 - ham(het - 1.4, het - 0.6, tc));
      if (cu !== "chap") for (let i = 0; i < 3; i++) { const t0 = batDau + i * 1.7; cui = Math.max(cui, ham(t0, t0 + 0.7, tc) * (1 - ham(t0 + 0.9, t0 + 1.55, tc))); }
      if (tc > het) cu = null;
    }
    tayW += (chap - tayW) * Math.min(1, dt * 12); gap += (cui - gap) * Math.min(1, dt * 12);
    const xg = goc.getWorldQuaternion(new T.Quaternion()), ngang = V(1, 0, 0).applyQuaternion(xg);
    if (gap > 0.002) for (const [ten, g] of [["Spine", 0.26], ["Spine1", 0.22], ["Spine2", 0.12], ["Neck", 0.14]]) xoay(M.X(ten), q.setFromAxisAngle(ngang, g * gap).clone(), 1);
    huong.visible = cu === "huong" && tayW > 0.6;
    if (tayW > 0.01) {
      const tl = k.cao / 1.68, nghieng = xg.clone().premultiply(new T.Quaternion().setFromAxisAngle(ngang, gap * 0.55));
      const nguc = M.X("Spine2").getWorldPosition(V());
      const giua = V(0, -0.02 + cao * 0.21, 0.25 + cao * 0.04).multiplyScalar(tl).applyQuaternion(nghieng).add(nguc);
      for (const s of [1, -1]) tayToi(s, V(s * (cu === "huong" ? 0.032 : 0.02) * tl, -0.035 * tl, -0.01).applyQuaternion(nghieng).add(giua), tayW, nghieng);
      huong.position.copy(goc.worldToLocal(giua.clone())); huong.position.y += 0.02; huong.position.z += 0.005;
      for (const m of khoiM) { const p = (m.userData.p + gio * 0.28) % 1; m.position.set(Math.sin(p * 9 + m.userData.p * 20) * 0.018 * p, 0.31 + p * 0.32, Math.cos(p * 7) * 0.012 * p); m.scale.setScalar(0.5 + p * 1.8); m.material.opacity = (1 - p) * 0.28; }
    }
    // tà áo theo hông, hất theo đùi
    const hong = goc.worldToLocal(M.X("Pelvis").getWorldPosition(V()));
    let truocG = 0, sauG = 0; for (const c of ["L", "R"]) { const d = goc.worldToLocal(M.X(c + "_Calf").getWorldPosition(V())).sub(goc.worldToLocal(M.X(c + "_Thigh").getWorldPosition(V()))), g = Math.atan2(d.z, -d.y); truocG = Math.max(truocG, g); sauG = Math.min(sauG, g); }
    M.ta.forEach((t, i) => { t.position.set(hong.x, hong.y + (M.eoY - M.hongY) * 0.01, hong.z + M.cz * 0.01); t.rotation.x = i ? -sauG * 0.85 + gap * 0.05 : -truocG * 0.9; });
  };
  return goc;
}
