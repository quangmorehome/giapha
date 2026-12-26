// Đổi mô hình Rocketbox (FBX + ảnh đã thu nhỏ) thành glb gọn. Nguồn: github.com/microsoft/Microsoft-Rocketbox (MIT). Chạy trong trình duyệt: conv(thư mục, "m"|"f").
import * as T from "three";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
const tex = async (u, mime, srgb) => { try { const t = await new T.TextureLoader().loadAsync(u); t.userData.mimeType = mime; if (srgb) t.colorSpace = T.SRGBColorSpace; return t; } catch (e) { return null; } };
const BO = /(Eyebrow|Nose|Lip|lip|Blink|Caninus|Mouth|Cheek|Masseter|Tongue|Footsteps)/;
window.conv = async (dir, gt) => {
  const F = new FBXLoader(); const o = await F.loadAsync("src/" + dir + "/model.fbx");
  let mesh; o.traverse((n) => { if (n.isSkinnedMesh) mesh = n; if (n.isBone) n.name = n.name.replace("Bip02", "Bip01"); });
  o.updateMatrixWorld(true); const hong = o.getObjectByName("Bip01").getWorldPosition(new T.Vector3()).y / 90;
  const clips = [];
  for (const [ten, u] of [["di", gt + "_walk_neutral_01"], ["dung", gt + "_idle_neutral_01"]]) {
    const a = (await F.loadAsync("src/" + u + ".fbx")).animations[0];
    const giu = a.tracks.filter((t) => { const [bo, kieu] = t.name.split("."); if (BO.test(bo) || /Nub$/.test(bo)) return false; if (!o.getObjectByName(bo)) return false; return kieu === "quaternion" || (kieu === "position" && /^(Bip01|Bip01_Pelvis)$/.test(bo)); });
    const c = new T.AnimationClip(ten, ten === "dung" ? Math.min(a.duration, 6) : a.duration, giu.map((t) => { const u = t.clone(); if (/position$/.test(u.name) && hong < 0.95) u.values = u.values.map((v) => v * hong); return u; }));
    if (ten === "dung") c.tracks = c.tracks.map((t) => { let n = 0; while (n < t.times.length && t.times[n] <= 6) n++; const s = t.getValueSize(); return new t.constructor(t.name, t.times.slice(0, n), t.values.slice(0, n * s)); });
    c.optimize(); clips.push(c);
  }
  const mats = [];
  for (const m of [].concat(mesh.material)) {
    const n = m.name, loai = /head/.test(n) ? "head" : /body/.test(n) ? "body" : "opacity";
    const M = new T.MeshStandardMaterial({ roughness: loai === "head" ? 0.6 : 0.75 }); M.name = loai;
    if (loai === "opacity") { M.map = await tex("src/" + dir + "/opacity_color.png", "image/png", true); M.alphaTest = 0.45; M.side = T.DoubleSide; }
    else { M.map = await tex("src/" + dir + "/" + loai + "_color.jpg", "image/jpeg", true); M.normalMap = await tex("src/" + dir + "/" + loai + "_normal.jpg", "image/jpeg"); }
    mats.push(M);
  }
  const g = mesh.geometry; for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv", "skinIndex", "skinWeight"].includes(k)) g.deleteAttribute(k);
  const g2 = mergeVertices(g); g2.groups = g.groups; mesh.geometry = g2; mesh.material = mats;
  o.animations = [];
  const bin = await new GLTFExporter().parseAsync(o, { binary: true, animations: clips, onlyVisible: false });
  const u8 = new Uint8Array(bin); let s = ""; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768));
  return [btoa(s), JSON.stringify({ groups: g.groups, verts: g2.attributes.position.count, mats: mats.map((m) => m.name), par: o.getObjectByName("Bip01").parent.type, rot: mesh.parent.type })];
};
