// Gộp các khối tĩnh cùng vật liệu thành một để máy vẽ ít lần hơn
import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export function gop(S, skip) {
  S.updateMatrixWorld(true);
  const bag = new Map(), old = [], c = new T.Vector3();
  const key = (m) => [m.type, m.color.getHex(), m.roughness, m.metalness, m.emissive && m.emissive.getHex(), m.emissiveIntensity, m.map && m.map.uuid, m.bumpMap && m.bumpMap.uuid, m.alphaMap && m.alphaMap.uuid, m.roughnessMap && m.roughnessMap.uuid, m.metalnessMap && m.metalnessMap.uuid, m.emissiveMap && m.emissiveMap.uuid, m.transparent, m.clearcoat, m.side, m.envMapIntensity, m.vertexColors].join("|");
  S.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || skip.has(o) || !o.material.isMeshStandardMaterial || !o.visible) return;
    c.setFromMatrixPosition(o.matrixWorld);
    const k = key(o.material) + "|" + o.castShadow + "|" + (c.z > 7 ? 2 : c.z > -12 ? 1 : 0);
    if (!bag.has(k)) bag.set(k, { m: o.material, cast: o.castShadow, list: [] });
    bag.get(k).list.push(o); 
  });
  for (const b of bag.values()) {
    const geos = b.list.map((o) => {
      const src = o.geometry, g = new T.BufferGeometry(), n = src.attributes.position.count;
      for (const a of ["position", "normal", "uv"]) g.setAttribute(a, src.attributes[a] ? src.attributes[a].clone() : new T.BufferAttribute(new Float32Array(n * 2), 2));
      if (b.m.vertexColors) g.setAttribute("color", src.attributes.color.clone());
      g.setIndex(src.index ? src.index.clone() : [...Array(n).keys()]);
      g.applyMatrix4(o.matrixWorld);
      if (o.matrixWorld.determinant() < 0) { const I = g.index.array; for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 2]; I[i + 2] = t; } }
      return g;
    });
    const merged = mergeGeometries(geos, false);
    if (!merged) continue;
    const m = new T.Mesh(merged, b.m); m.castShadow = b.cast; m.receiveShadow = true; m.matrixAutoUpdate = false; S.add(m); old.push(...b.list);
    geos.forEach((g) => g.dispose());
  }
  old.forEach((o) => o.parent.remove(o));
}
