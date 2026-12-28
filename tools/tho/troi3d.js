// Bầu trời của Cây 3D (mây, mặt trời, trăng, sao, ngân hà, sao băng) vẽ lên vòm trời nhà thờ
import * as T from "three";
import { troiCay3d } from "./cay3d_lay.js";
export function bauTroi(S, skyMat) {
  const v = () => ({ value: new T.Vector3() }), U = { uSkyZ: v(), uSkyM: v(), uSkyH: v(), uSunD: v(), uMoonD: v(), uSunG: v(), uNight: { value: 0 }, uSunUp: { value: 0 }, uHaze: v(), uCloudL: v(), uCloudD: v(), uTime: { value: 0 } };
  const fs = troiCay3d().replace("#version 300 es\n", "").replace("in vec2 vUv;", "in vec3 vd;").replace(/vec3 d=normalize\(uF\+[^;]*;/, "vec3 d=normalize(vd);")
    .replace("void main()", "void chinh()") + "\nvoid main(){chinh();o.rgb=pow(max(o.rgb,0.),vec3(2.2));}";
  const m = new T.RawShaderMaterial({ glslVersion: T.GLSL3, side: T.BackSide, depthWrite: false, uniforms: U, fragmentShader: fs,
    vertexShader: "precision highp float;in vec3 position;out vec3 vd;uniform mat4 modelViewMatrix;uniform mat4 projectionMatrix;void main(){vd=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}" });
  const o = S.children.find((c) => c.userData.troi); o.material = m; o.onBeforeRender = () => (U.uTime.value = performance.now() / 1000);
  const xam = [0.56, 0.6, 0.65];
  return { dat(TD, may, h) {
    const tron = (u, a, k) => u.value.set(a[0] + (xam[0] * (1 - TD.night * 0.85) - a[0]) * k, a[1] + (xam[1] * (1 - TD.night * 0.85) - a[1]) * k, a[2] + (xam[2] * (1 - TD.night * 0.85) - a[2]) * k);
    tron(U.uSkyZ, TD.Z, may * 0.8); tron(U.uSkyM, TD.M, may * 0.8); tron(U.uSkyH, TD.H, may * 0.8); tron(U.uHaze, TD.haze, may * 0.8); tron(U.uCloudL, TD.cL, may * 0.5); tron(U.uCloudD, TD.cD, may * 0.5);
    skyMat.uniforms.chanTroi.value.copy(U.uSkyH.value);
    // mặt trời vẽ ở phía sau nhà (hướng mắt nhìn) và thấp, để còn thấy được trên trời; hướng nắng đổ bóng giữ nguyên
    const v = Math.min(1, Math.max(0, (h - 5.6) / 12.8)); U.uSunD.value.set(Math.cos(v * Math.PI) * 0.3, TD.sd[1] < -0.03 ? -0.3 : 0.17 + Math.sin(v * Math.PI) * 0.13, -0.76).normalize(); U.uMoonD.value.fromArray(TD.md); U.uSunG.value.fromArray(TD.sunG).multiplyScalar(1 - may * 0.9); U.uNight.value = TD.night; U.uSunUp.value = TD.sunUp * (1 - may);
  } };
}
