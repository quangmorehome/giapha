// Nhà thờ họ 3D — đợt 1: cổng, sân, ba toà nhà. Đóng gói: esbuild → assets/tho/nhatho.js
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { FONT, rnd, relief, gv, spiral, petal, lotus, vine, border, han } from "./chung.js";
import HAN from "./han2.woff2";
import { noiThat } from "./noithat.js";
import { tuongTac } from "./tuongtac.js";
import { diBo } from "./dibo.js";
import { ao } from "./ao.js";
import { rua } from "./rua.js";
import { makeKhung } from "./mai.js";
import { makeDragon } from "./rong.js";
import { gop } from "./gop.js";
import { NHE, MUC } from "./muc.js";
import { MUA, LA } from "./mua.js";
import { luyTre, bayBay, laG, laMat } from "./canhvat.js";
import { cayAnh } from "./cayanh.js";
import { sonThuy } from "./sonthuy.js";
import { trang3d } from "./trang3d.js";
import { danCho } from "./cho.js";

const box = document.querySelector("#stage");
const R = new T.WebGLRenderer({ antialias: !NHE, powerPreference: "high-performance" });
R.setPixelRatio(Math.min(devicePixelRatio, NHE ? 1.35 : 2));
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 0.95;
box.appendChild(R.domElement);
const S = new T.Scene(); S.fog = new T.Fog(0xcfd9df, 70, 190);
const C = new T.PerspectiveCamera(50, 1, 0.3, 600);
const V3 = (x, y, z) => new T.Vector3(x, y, z);

/* ---------- trời, nắng ---------- */
const sunDir = V3(0.55, 0.62, 0.56).normalize();
const skyMat = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: sunDir }, night: { value: 0 }, vang: { value: 0 }, may: { value: 0 }, gio: { value: 0 }, chanTroi: { value: V3(0.74, 0.86, 0.98) } },
  vertexShader: "varying vec3 vd;void main(){vd=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader: `varying vec3 vd;uniform vec3 sun;uniform float night;uniform float vang;uniform float may;uniform float gio;
  float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
  void main(){vec3 d=normalize(vd);float y=max(d.y,0.);vec3 c=mix(vec3(.66,.74,.80),vec3(.13,.30,.58),pow(y,.55));
  float cl=smoothstep(.48,.82,fbm(d.xz/(y+.12)*1.4));c=mix(c,vec3(.92,.91,.89),cl*smoothstep(.02,.25,y)*.85);
  c=mix(c,mix(vec3(1.,.52,.24),vec3(.30,.26,.46),pow(y,.45)),vang*(1.-smoothstep(.0,.8,y))*.85);
  float s=max(dot(d,sun),0.);c+=vec3(1.,.75,.45)*(pow(s,600.)*3.+pow(s,8.)*.18);
  c=mix(c,mix(vec3(.62,.66,.70),vec3(.40,.45,.52),cl),may*.85);
  c+=vec3(1.,.93,.75)*smoothstep(.99925,.99955,s)*2.2*(1.-may*.9);
  if(night>.5){vec3 k=mix(vec3(.80,.36,.10),vec3(.20,.13,.30),smoothstep(.0,.13,y));k=mix(k,vec3(.035,.07,.20),smoothstep(.08,.5,y));
  float len=smoothstep(.05,.3,y);
  // sao, dải ngân hà, sao băng: theo Cây 3D
  vec3 q=d*170.;vec3 id=floor(q);vec3 f=fract(q)-.5;float r=h3(id);vec3 jit=(vec3(h3(id+1.),h3(id+2.),h3(id+3.))-.5)*.5;
  float st=step(.962,r)*smoothstep(.2,.0,length(f-jit))*(.75+.25*sin(gio*2.+r*90.))*(.45+.9*h3(id+7.));
  vec3 gN=normalize(vec3(.62,-.52,.59));vec3 t1=normalize(cross(gN,vec3(0.,1.,0.)));vec3 t2=cross(gN,t1);float lat=dot(d,gN);vec2 gp=vec2(dot(d,t1),dot(d,t2));
  float band=exp(-lat*lat/.02);float core=exp(-lat*lat/.0045)*(.45+.55*smoothstep(-.2,.8,gp.x));
  float cm=fbm(gp*5.+lat*11.)*1.1+fbm(gp*14.+lat*30.+4.)*.4;float dust=smoothstep(.52,.72,fbm(gp*7.+lat*24.+9.))*band;
  vec3 mw=mix(vec3(.28,.36,.78),vec3(1.,.82,.62),core)*(band*(.22+.95*cm)*.95)*(1.-dust*.8);
  float fine=step(.94-band*cm*.08,h3(floor(d*430.)))*band*.5;
  k+=(vec3(.85,.9,1.)*st*1.7+mw*.7+vec3(.9,.92,1.)*fine)*len;
  for(int i=0;i<3;i++){float fi=float(i);float P=3.9+fi*2.3;float ph=gio/P+fi*.381;float cyc=floor(ph);float tt=fract(ph)*P/.75;
   if(tt<1.){float r1=h(vec2(cyc,fi*7.3)),r2=h(vec2(cyc+3.1,fi*5.1)),r3=h(vec2(cyc+7.7,fi*2.9));
    vec3 s0=normalize(vec3(r1*2.-1.,.1+r2*.5,r3*2.-1.));vec3 v=normalize(vec3(.62,-.3,.35)+(vec3(r2,r3,r1)-.5)*.14);v=normalize(v-s0*dot(v,s0));float ln=.36+.22*r1;
    vec3 hd=normalize(s0+v*ln*tt);vec3 tl=normalize(s0+v*max(0.,ln*tt-.22-.1*r2));vec3 ab=tl-hd;float tp=clamp(dot(d-hd,ab)/max(dot(ab,ab),1e-6),0.,1.);float dd=length(d-(hd+ab*tp));
    float br=(smoothstep(.0042,0.,dd)+smoothstep(.016,0.,dd)*.22)*pow(1.-tp,1.5)+smoothstep(.014,0.,length(d-hd))*.7;
    k+=vec3(.92,.96,1.)*br*smoothstep(0.,.1,tt)*smoothstep(1.,.65,tt)*2.1*len;}}
  // chòm Bắc Đẩu
  vec3 bd[7];bd[0]=vec3(.30,.56,-.77);bd[1]=vec3(.36,.55,-.75);bd[2]=vec3(.41,.52,-.75);bd[3]=vec3(.47,.50,-.73);bd[4]=vec3(.47,.44,-.76);bd[5]=vec3(.56,.43,-.71);bd[6]=vec3(.57,.50,-.65);
  for(int i=0;i<7;i++){float m=dot(d,normalize(bd[i]));k+=vec3(1.,.97,.88)*(smoothstep(.999985,.999995,m)*1.4+pow(max(m,0.),20000.)*.25);}
  vec3 md=normalize(vec3(-.35,.3,-.89));float mo=dot(d,md);float dia=smoothstep(.99885,.99905,mo);vec3 mf=vec3(1.,.95,.80)*(1.-smoothstep(.42,.68,fbm(d.xy*95.))*.3);
  k=mix(k,mf*1.25,dia);k+=vec3(.9,.9,.8)*(pow(max(mo,0.),300.)*.25+pow(max(mo,0.),30.)*.07)*(1.-dia);c=mix(k,vec3(.10,.07,.16),cl*.55*(1.-dia*.8));}
  gl_FragColor=vec4(c,1.);}` });
{ const troi = new T.Mesh(new T.SphereGeometry(300, 48, 24), skyMat); troi.userData.troi = true; S.add(troi); }
{ const es = new T.Scene(); es.add(new T.Mesh(new T.SphereGeometry(50, 32, 16), skyMat)); const gp = new T.Mesh(new T.CircleGeometry(48, 32), new T.MeshBasicMaterial({ color: 0x8a6a50 })); gp.rotation.x = -Math.PI / 2; gp.position.y = -2; es.add(gp);
  S.environment = new T.PMREMGenerator(R).fromScene(es, 0.02).texture; S.environmentIntensity = 0.55; }
S.add(new T.HemisphereLight(0xcfe0f5, 0x7a5a40, 0.7));
const hemi = S.children[S.children.length - 1];
const sun = new T.DirectionalLight(0xffe2b8, 2.8); sun.position.copy(sunDir).multiplyScalar(60); sun.castShadow = true; sun.shadow.mapSize.set(NHE ? 1024 : 2048, NHE ? 1024 : 2048); R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 34, bottom: -30, near: 10, far: 140 }); S.add(sun);

/* ---------- vật liệu ---------- */
function cv(w, h, draw, rx = 1, ry = 1, srgb = true) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = NHE ? 4 : 16; return t; }
const speck = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { const v = rnd() < 0.5 ? 0 : 255; g.fillStyle = "rgba(" + v + "," + v + "," + v + "," + rnd() * a + ")"; g.beginPath(); g.arc(rnd() * w, rnd() * h, 0.5 + rnd() * 3, 0, 7); g.fill(); } };
function bricks(rx, ry, base, mortar, nx, ny, offset) {
  const paint = (bump) => (g, w, h) => { g.fillStyle = bump ? "#333" : mortar; g.fillRect(0, 0, w, h); const bw = w / nx, bh = h / ny; for (let j = 0; j < ny; j++) for (let i = -1; i <= nx; i++) { const x = i * bw + (offset && j % 2 ? bw / 2 : 0), k = rnd(); g.fillStyle = bump ? "#bbb" : base(k); g.fillRect(x + 3, j * bh + 3, bw - 6, bh - 6); } speck(g, w, h, 2600, bump ? 0.25 : 0.16); };
  return { map: cv(1024, 1024, paint(false), rx, ry), bumpMap: cv(1024, 1024, paint(true), rx, ry, false), bumpScale: 2.5 };
}
const M = (o) => new T.MeshStandardMaterial(o);
const terra = (k) => "rgb(" + (150 + k * 40 | 0) + "," + (68 + k * 24 | 0) + "," + (44 + k * 14 | 0) + ")";
const yardM = M(Object.assign({ roughness: 0.82 }, bricks(10, 14, terra, "#6b4a38", 6, 6, false)));
const wallM = M(Object.assign({ roughness: 0.9 }, bricks(6, 2, (k) => "rgb(" + (214 + k * 20 | 0) + "," + (187 + k * 18 | 0) + "," + (132 + k * 18 | 0) + ")", "#c9b68c", 8, 18, true)));
const brickM = M(Object.assign({ roughness: 0.88 }, bricks(5, 2, terra, "#cbbfa8", 8, 20, true)));
const stoneT = cv(512, 512, (g, w, h) => { g.fillStyle = "#8f897c"; g.fillRect(0, 0, w, h); speck(g, w, h, 5000, 0.3); });
const stone = M({ map: stoneT, bumpMap: stoneT, bumpScale: 1.5, roughness: 0.85 });
const mossStone = M({ map: stoneT, color: 0xb9c2a4, roughness: 0.9 });
const woodT = cv(512, 512, (g, w, h) => { g.fillStyle = "#5a2a14"; g.fillRect(0, 0, w, h); for (let i = 0; i < 320; i++) { const x = rnd() * w; g.strokeStyle = rnd() < 0.7 ? "rgba(20,6,0,.4)" : "rgba(200,120,70,.16)"; g.lineWidth = 0.5 + rnd() * 2.5; g.beginPath(); for (let y = 0; y <= h; y += 16) g.lineTo(x + Math.sin(y * 0.02 + i) * 4, y); g.stroke(); } });
const wood = new T.MeshPhysicalMaterial({ map: woodT, roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.3 });
const lacq = new T.MeshPhysicalMaterial({ color: 0x6e120a, roughness: 0.35, clearcoat: 0.7 });
const gold = M({ color: 0xd9a640, metalness: 1, roughness: 0.32 });
const bronze = M({ color: 0x6f5230, metalness: 0.9, roughness: 0.45 });
const lime = M({ map: stoneT, color: 0xd9d2bd, roughness: 0.9 });
const darkLime = M({ map: stoneT, color: 0x8a7a68, roughness: 0.8 });
// đá xanh Ninh Bình: chóp trụ, đỉnh đầu tường, đầu cột
const daXanh = M({ map: stoneT, bumpMap: stoneT, bumpScale: 1.8, color: 0x647374, roughness: 0.62 });

function mesh(geo, mat, x = 0, y = 0, z = 0, p = S) { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; p.add(m); return m; }
const rb = (w, h, d, r = 0.04) => NHE && Math.min(w, h, d) < 0.16 ? new T.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, NHE ? 1 : 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
const bx = (w, h, d, mat, x, y, z, p) => mesh(rb(w, h, d), mat, x, y, z, p);
const cyl = (a, b, h, s = 24) => new T.CylinderGeometry(a, b, h, s);
const lathe = (pts, s = 48) => new T.LatheGeometry(pts.map((p) => new T.Vector2(p[0], p[1])), s);
const ball = (r) => new T.SphereGeometry(r, NHE ? 12 : 20, NHE ? 9 : 14);
function tube(pts, r0, r1, mat, p = S, seg = 48, radial = 12) { if (NHE) { seg = Math.max(2, Math.ceil(seg * 0.6)); radial = Math.max(4, Math.ceil(radial * 0.6)); } const c = new T.CatmullRomCurve3(pts.map((a) => V3(...a))), geo = new T.TubeGeometry(c, seg, 1, radial), P = geo.attributes.position, v = V3(), q = V3(); for (let i = 0; i <= seg; i++) { c.getPointAt(i / seg, q); const r = r0 + (r1 - r0) * (i / seg); for (let j = 0; j <= radial; j++) { const k = i * (radial + 1) + j; v.fromBufferAttribute(P, k).sub(q).multiplyScalar(r).add(q); P.setXYZ(k, v.x, v.y, v.z); } } return mesh(geo, mat, 0, 0, 0, p); }
const inst = (geo, mat, list, cast = true) => { const m = new T.InstancedMesh(geo, mat, list.length), o = new T.Object3D(), c = new T.Color(); list.forEach((it, i) => { o.position.copy(it.p); o.scale.set(...(it.s || [1, 1, 1])); if (it.q) o.quaternion.copy(it.q); else o.rotation.set(...(it.r || [0, 0, 0])); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (it.c !== undefined) m.setColorAt(i, c.setHex(it.c)); }); m.castShadow = cast; m.receiveShadow = true; S.add(m); return m; };

/* ---------- đất, sân ---------- */
mesh(new T.PlaneGeometry(26, 54), yardM, 0, 0.01, 3).rotation.x = -Math.PI / 2;
bx(3.2, 0.04, 17, stone, 0, 0.02, 12.5); // đường thần đạo
for (const x of [-1.75, 1.75]) bx(0.3, 0.1, 17, stone, x, 0.05, 12.5);

/* ---------- mái ngói mũi hài, đầu đao cong ---------- */
const tileShape = new T.Shape(); tileShape.moveTo(-0.1, 0.11); tileShape.lineTo(0.1, 0.11); tileShape.lineTo(0.1, -0.05); tileShape.quadraticCurveTo(0.07, -0.13, 0, -0.16); tileShape.quadraticCurveTo(-0.07, -0.13, -0.1, -0.05); tileShape.closePath();
const tileG = NHE ? new T.ShapeGeometry(tileShape, 2).scale(1.3, 1.3, 1) : new T.ExtrudeGeometry(tileShape, { depth: 0.028, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 1, curveSegments: 4 });
const tileM = M({ map: stoneT, color: 0xffffff, roughness: 0.78, side: NHE ? T.DoubleSide : T.FrontSide });
const lotT = cv(256, 256, (g, w, h) => { g.fillStyle = "#4a2414"; g.fillRect(0, 0, w, h); for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const k = rnd(); g.fillStyle = "rgb(" + (132 + k * 36 | 0) + "," + (62 + k * 20 | 0) + "," + (38 + k * 12 | 0) + ")"; g.fillRect((i * w) / 6 + 2, (j * h) / 6 + 2, w / 6 - 4, h / 6 - 4); } });
const lotM = M({ map: lotT, emissiveMap: lotT, emissive: 0x3a3a3a, roughness: 0.95, side: T.DoubleSide });
const tileCols = [0x9c4a2e, 0x8a3e28, 0xa85634, 0x7d3a28, 0x934a33, 0x6f3a2c, 0xa0603c];
const vien = [], denTreo = [], vungSang = []; // đèn trang trí ban đêm
function roof(cx, cz, y0, ridgeHalf, eaveHalf, depthHalf, H, lift) {
  const curve = (v) => y0 + H * Math.pow(1 - v, 1.45);
  const slope = (s) => (u, v) => V3(cx + u * (ridgeHalf + (eaveHalf - ridgeHalf) * v), curve(v) + lift * v * v * v * Math.pow(Math.abs(u), 5), cz + s * v * depthHalf);
  const end = (s) => (u, v) => V3(cx + s * (ridgeHalf + (eaveHalf - ridgeHalf) * v), curve(v) + lift * v * v * v * Math.pow(Math.abs(u), 5), cz - s * u * depthHalf * v);
  const tiles = [], under = lotM;
  for (const [f, flip, len] of [[slope(1), 1, ridgeHalf + eaveHalf], [slope(-1), -1, ridgeHalf + eaveHalf], [end(1), 1, depthHalf], [end(-1), -1, depthHalf]]) {
    const NU = 48, NV = 20, pos = [], idx = [], uv = [];
    for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) { const p = f((i / NU) * 2 - 1, j / NV); pos.push(p.x, p.y - 0.06, p.z); uv.push(((i / NU) * len * 2) / 1.2, ((j / NV) * Math.hypot(depthHalf, H)) / 1.2); }
    for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const a = j * (NU + 1) + i, b = a + NU + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); mesh(g, under).castShadow = false;
    const rows = Math.ceil(Math.hypot(depthHalf, H) / (NHE ? 0.19 : 0.14));
    for (let j = 0; j <= rows; j++) {
      const v = 0.02 + (j / rows) * 0.98, w = f(-1, v).distanceTo(f(1, v)), n = Math.max(1, Math.round(w / (NHE ? 0.27 : 0.2)));
      for (let i = 0; i < n; i++) {
        const u = -1 + ((i + 0.5 + (j % 2) * 0.5) / n) * 2; if (u > 1) continue;
        const p = f(u, v), tu = f(Math.min(1, u + 0.01), v).sub(f(Math.max(-1, u - 0.01), v)).normalize(), tv = f(u, Math.min(1, v + 0.01)).sub(f(u, Math.max(0, v - 0.01))).normalize();
        let nn = V3().crossVectors(tu, tv); if (nn.y < 0) nn.negate(); nn.normalize();
        const up = tv.clone().negate(), right = V3().crossVectors(up, nn).normalize(), q = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(right, V3().crossVectors(nn, right), nn));
        q.multiply(new T.Quaternion().setFromAxisAngle(V3(1, 0, 0), 0.13));
        tiles.push({ p: p.addScaledVector(nn, -0.012), q, c: tileCols[(rnd() * tileCols.length) | 0] });
      }
    }
  }
  inst(tileG, tileM, tiles, !NHE);
  const top = y0 + H, doc = (f, u0, u1, v0, v1, n, dy) => vien.push(Array.from({ length: n + 1 }, (_, k) => { const p = f(u0 + ((u1 - u0) * k) / n, v0 + ((v1 - v0) * k) / n); p.y += dy; return p; }));
  for (const s of [-1, 1]) { doc(slope(s), -1, 1, 1, 1, 24, 0.02); doc(end(s), -1, 1, 1, 1, 12, 0.02); for (const u of [-1, 1]) doc(slope(s), u, u, 0, 1, 12, 0.3); }
  vien.push([V3(cx - ridgeHalf - 0.2, top + 0.38, cz), V3(cx + ridgeHalf + 0.2, top + 0.38, cz)]);
  // bờ nóc
  bx(ridgeHalf * 2 + 0.2, 0.34, 0.26, darkLime, cx, top + 0.12, cz); bx(ridgeHalf * 2 + 0.4, 0.08, 0.34, lime, cx, top + 0.32, cz); bx(ridgeHalf * 2 + 0.3, 0.06, 0.32, lime, cx, top - 0.02, cz);
  for (let x = -ridgeHalf + 0.3; x < ridgeHalf - 0.2; x += 0.42) for (const s of [-1, 1]) mesh(new T.TorusGeometry(0.09, 0.025, 8, 20), lime, cx + x, top + 0.13, cz + s * 0.135);
  // bờ dải và đầu đao
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pts = []; for (let k = 0; k <= 8; k++) { const p = slope(sz)(sx, k / 8); pts.push([p.x, p.y + 0.1, p.z]); }
    tube(pts, 0.14, 0.11, darkLime, S, 40); tube(pts.map((p) => [p[0], p[1] + 0.12, p[2]]), 0.05, 0.05, lime, S, 40, 8);
    const e = slope(sz)(sx, 1), d = V3(sx * 0.75, 0, sz * 0.66);
    const K = Math.min(1, depthHalf / 3.9), at = (a, b) => [e.x + d.x * a * K, e.y + b * K, e.z + d.z * a * K];
    tube([at(0, 0.1), at(0.42, 0.24), at(0.68, 0.6), at(0.52, 0.95), at(0.26, 0.9), at(0.3, 0.72)], 0.13 * K, 0.025 * K, darkLime, S, 40);
    tube([at(0.3, 0.2), at(0.62, 0.3), at(0.92, 0.55)], 0.06 * K, 0.008, lime, S, 16, 8);
    // con sô ngồi trên bờ dải
    if (K < 0.9) continue;
    const m = slope(sz)(sx, 0.62); mesh(ball(0.16), mossStone, m.x, m.y + 0.33, m.z).scale.set(0.8, 1, 1.1); mesh(ball(0.1), mossStone, m.x + sx * 0.08, m.y + 0.52, m.z + sz * 0.07);
  }
  return top;
}
const conT = cv(512, 512, (g, w, h) => { g.fillStyle = "#a3a29d"; g.fillRect(0, 0, w, h); speck(g, w, h, 6000, 0.16); });
const beTong = M({ map: conT, bumpMap: conT, bumpScale: 1.2, roughness: 0.93 });
const vayT = cv(512, 512, (g, w, h) => { g.fillStyle = "#777"; g.fillRect(0, 0, w, h); for (let j = -1; j <= 8; j++) for (let i = -1; i <= 8; i++) { const x = i * 64 + (j % 2) * 32, y = j * 64; const gr = g.createRadialGradient(x + 14, y + 32, 4, x + 14, y + 32, 46); gr.addColorStop(0, "#ddd"); gr.addColorStop(1, "#555"); g.fillStyle = gr; g.beginPath(); g.arc(x, y + 32, 40, -Math.PI / 2, Math.PI / 2); g.fill(); g.strokeStyle = "#222"; g.lineWidth = 5; g.stroke(); } }, 44, 3, false);
const vay = M({ map: conT, bumpMap: vayT, bumpScale: 5, roughness: 0.93 });
const rong = makeDragon({ mesh, rnd, mat: beTong, bodyMat: vay });
function dragon(cx, y, z, dir, len) { // lưỡng long chầu nguyệt
  const at = (t, h) => [cx + dir * len * t, y + h, z];
  rong({ path: [at(0, 0.62), at(0.1, 0.28), at(0.24, 0.62), at(0.4, 0.2), at(0.56, 0.66), at(0.72, 0.22), at(0.84, 0.45), at(0.9, 0.78)], r: 0.14, headDir: [dir, 0.1, 0], headScale: 0.7, legs: [0.4, 0.72], parent: S });
}
function moon(x, y, z) { mesh(cyl(0.34, 0.34, 0.14, 40), lacq, x, y, z).rotation.x = Math.PI / 2; mesh(new T.TorusGeometry(0.35, 0.05, 10, 40), gold, x, y, z); for (let i = -5; i <= 5; i++) { const a = Math.PI / 2 + i * 0.36, r = 0.44; tube([[x + Math.cos(a) * r, y + Math.sin(a) * r, z], [x + Math.cos(a + 0.12) * (r + 0.14), y + Math.sin(a + 0.12) * (r + 0.14), z], [x + Math.cos(a) * (r + 0.3), y + Math.sin(a) * (r + 0.3), z]], 0.05, 0.004, gold, S, 12, 6); } bx(0.6, 0.2, 0.3, darkLime, x, y - 0.45, z); }

/* ---------- ba toà nhà ---------- */
const { column, khung, lim } = makeKhung({ S, mesh, bx, lathe, tube, inst, wood, stone, gold, lacq, relief, vine, lotus, gv });
const bars = [];
function door(x, y, z, w, h, ry = 0) { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; S.add(g);
  bx(w, h, 0.07, wood, 0, h / 2, 0, g);
  for (const [py, ph] of [[h * 0.16, h * 0.22], [h * 0.38, h * 0.14]]) { bx(w * 0.76, ph, 0.03, lacq, 0, py, 0.045, g); mesh(new T.TorusGeometry(Math.min(w, ph) * 0.22, 0.016, 8, 24), gold, 0, py, 0.066, g); }
  bx(w * 0.8, h * 0.44, 0.02, M({ color: 0x140a05, roughness: 1 }), 0, h * 0.71, 0.036, g);
  for (let i = 0; i < 6; i++) bx(0.028, h * 0.44, 0.035, wood, -w * 0.4 + (w * 0.8 * i) / 5, h * 0.71, 0.056, g);
  for (let i = 0; i < 7; i++) bx(w * 0.8, 0.028, 0.03, wood, 0, h * 0.5 + (h * 0.42 * i) / 6, 0.056, g);
}
function hall({ z, floor, hw, hd, H, roofH, bays, open, mo, xs }) {
  // nền đá bó vỉa
  bx(hw * 2 + 1.4, floor, hd * 2 + 1.4, brickM, 0, floor / 2, z); bx(hw * 2 + 1.6, 0.14, hd * 2 + 1.6, stone, 0, floor, z);
  const fl = floor + 0.07, bw = (hw * 2) / bays;
  for (let i = 0; i < bays; i++) { const x = (xs[i] + xs[i + 1]) / 2; denTreo.push(V3(x, fl + H - 0.25, z + hd + 0.3)); vungSang.push([x, fl + 0.02, z + hd - 0.7, 1.7]); }
  for (let i = 0; i <= bays; i++) { const x = xs[i]; column(x, fl, z + hd, H); column(x, fl, z + hd - 1.5, H); column(x, fl, z - hd, H); if (hd > 3) column(x, fl, z - 0.2, H); }
  // tường hồi và tường hậu
  for (const s of [-1, 1]) { bx(0.3, H + 0.3, hd * 2 + 0.5, brickM, s * (hw + 0.48), fl + H / 2 + 0.15, z); const w = new T.Group(); w.position.set(s * (hw + 0.65), fl + H * 0.55, z); w.rotation.y = s * Math.PI / 2; S.add(w); mesh(new T.TorusGeometry(0.55, 0.08, 10, 40), lime, 0, 0, 0, w); mesh(new T.CircleGeometry(0.55, 40), M({ color: 0x1c100a }), 0, 0, -0.01, w); for (const a of [0, 1, 2, 3]) bx(1.05, 0.07, 0.05, lime, 0, 0, 0.02, w).rotation.z = (a * Math.PI) / 4; }
  if (!open) bx(hw * 2 + 1.2, H + 0.3, 0.3, brickM, 0, fl + H / 2 + 0.15, z - hd - 0.5);
  // cửa bức bàn: gian giữa mở
  const dz = z + hd - 1.5, mid = (bays - 1) / 2;
  for (let i = 0; i < bays; i++) {
    const x0 = xs[i], bw = xs[i + 1] - x0, n = 4, pw = (bw - 0.4) / n;
    for (let k = 0; k < n; k++) {
      if (mo.includes(i)) { if (k === 0 || k === 3) door(x0 + 0.2 + (k === 0 ? 0 : bw - 0.4), fl, dz - pw / 2, pw, H - 0.45, k === 0 ? Math.PI / 2 : -Math.PI / 2); }
      else door(x0 + 0.2 + pw * (k + 0.5), fl, dz, pw - 0.015, H - 0.45);
    }
    bx(bw - 0.2, 0.16, 0.16, wood, x0 + bw / 2, fl + H - 0.28, dz);
  }
  // xà, kẻ hiên, diềm
  for (const zz of [z + hd, z + hd - 1.5, z - hd]) bx(hw * 2 + 0.5, 0.26, 0.2, wood, 0, fl + H + 0.33, zz);
  for (let i = 0; i <= bays; i++) { const x = xs[i]; tube([[x, fl + H - 0.1, z + hd], [x, fl + H + 0.3, z + hd + 0.45], [x, fl + H + 0.2, z + hd + 0.9]], 0.11, 0.05, wood, S, 20, 8); }
  const fr = relief(hw * 2, 0.34, (g, W, H2) => { vine(g, 8, H2 / 2, W - 8, H2 / 2, H2 * 0.24, bays * 8); g.strokeStyle = gv(220); g.lineWidth = 8; g.strokeRect(4, 4, W - 8, H2 - 8); }, { depth: 0.04 });
  fr.position.set(0, fl + H + 0.02, z + hd + 0.11); S.add(fr);
  khung({ z, fl, hw, hd, H, roofH, bays, xs });
  const top = roof(0, z, fl + H + 0.45, hw - 0.3, hw + 1.35, hd + 1.35, roofH, 0.75);
  dragon(-hw + 0.6, top + 0.3, z, 1, hw - 1.3); dragon(hw - 0.6, top + 0.3, z, -1, hw - 1.3); moon(0, top + 0.95, z);
  return fl;
}
const HALLS = [{ z: 1.6, floor: 0.6, hw: 9.2, hd: 4.2, H: 2.8, roofH: 2.7, bays: 5, open: true, mo: [1, 2, 3], xs: [-9.2, -5.95, -2.7, 2.7, 5.95, 9.2] }, { z: -8.2, floor: 1.15, hw: 7.8, hd: 2.8, H: 2.95, roofH: 2.4, bays: 5, open: true, mo: [1, 2, 3], xs: [-7.8, -5.2, -2.7, 2.7, 5.2, 7.8] }, { z: -17, floor: 1.7, hw: 6.4, hd: 3, H: 3.15, roofH: 2.6, bays: 3, mo: [0, 1, 2], xs: [-6.4, -3, 3, 6.4] }];
for (const h of HALLS) hall(h);
// bậc thềm giữa (rồng đá) và hai lối bên
function steps(z, y0, y1, w, x = 0, rongDa = true) {
  const n = Math.ceil((y1 - y0) / 0.14), rise = (y1 - y0) / n;
  for (let i = 0; i < n; i++) bx(w, rise * (i + 1), 0.34, stone, x, y0 + (rise * (i + 1)) / 2, z + (n - 1 - i) * 0.32);
  if (!rongDa) return;
  const L = n * 0.32, H = y1 - y0;
  for (const s of [-1, 1]) {
    const px = x + s * (w / 2 + 0.28);
    // bệ đá liền khối đỡ thân rồng
    const sh = new T.Shape(); sh.moveTo(-0.45, 0); sh.lineTo(-0.45, H + 0.16); sh.lineTo(0.05, H + 0.16); sh.lineTo(L, 0.24); sh.lineTo(L + 0.62, 0.24); sh.lineTo(L + 0.62, 0);
    const wedge = mesh(new T.ExtrudeGeometry(sh, { depth: 0.44, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }), beTong, px + 0.22, y0, z - 0.17); wedge.rotation.y = -Math.PI / 2;
    const at = (t, up) => [px, y0 + H + 0.16 - (H - 0.08) * t + up, z - 0.17 + 0.05 + (L - 0.05) * t];
    rong({ path: [[px, y0 + H + 0.3, z - 0.55], at(0.05, 0.2), at(0.25, 0.12), at(0.45, 0.28), at(0.65, 0.14), at(0.84, 0.3), [px, y0 + 0.55, z + L - 0.1], [px, y0 + 0.98, z + L + 0.08]], r: 0.135, headDir: [s * 0.14, 0.12, 1], headScale: 0.84, legs: [0.36, 0.7], parent: S });
  }
}
// thềm trước tiền đường
steps(6.68, 0, 0.67, 3.0); for (const x of [-3.68, 3.68]) steps(6.68, 0, 0.67, 2.2, x, false);
// sân trong giữa các toà và bậc lên cấp trên
bx(12.4, 0.67, 1.7, stone, 0, 0.335, -3.95); bx(12.4, 1.22, 1.9, stone, 0, 0.61, -12.55);
steps(-4.53, 0.67, 1.22, 2.6); for (const x of [-3.5, 3.5]) steps(-4.53, 0.67, 1.22, 2.0, x, false);
steps(-13.13, 1.22, 1.77, 2.6); for (const x of [-3.5, 3.5]) steps(-13.13, 1.22, 1.77, 2.0, x, false);

for (const [zc, h, L, d] of [[-3.95, 0.67, 1.4, 1.5], [-12.45, 1.22, 2.2, 1.6]]) { const n = Math.ceil(h / 0.14); for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const t = (h * (n - i)) / n; bx(L / n + 0.01, t, d, stone, s * (6.2 + ((i + 0.5) * L) / n), t / 2, zc); } }
/* ---------- cổng, tường bao, bình phong ---------- */
// bảng gỗ sơn son thiếp vàng đặt trên mái; chữ đọc từ phải sang trái
function bangMai(text, y, z, w, h) {
  mesh(rb(w + 0.16, h + 0.16, 0.1), wood, 0, y, z - 0.05);
  const cs = [...text].reverse(), n = cs.length;
  const m = relief(w, h, (g, W, H) => { border(g, 0, 0, W, H, H * 0.14); cs.forEach((c, i) => han(g, c, W * 0.07 + ((i + 0.5) * W * 0.86) / n, H / 2, Math.min(H * 0.6, (W * 0.8) / n))); }, { depth: 0.05 });
  m.position.set(0, y, z + 0.02); S.add(m);
  for (const s of [-1, 1]) bx(0.14, 0.5, 0.14, wood, s * w * 0.36, y - h / 2 - 0.2, z - 0.1);
}
function pillar(x, z, h, w) { bx(w + 0.3, 0.5, w + 0.3, stone, x, 0.25, z); bx(w, h, w, wallM, x, h / 2 + 0.4, z); for (const y of [0.7, h - 0.2, h + 0.4]) bx(w + 0.16, 0.14, w + 0.16, lime, x, y, z); bx(w + 0.06, 0.5, w + 0.06, daXanh, x, h + 0.75, z); bx(w + 0.24, 0.1, w + 0.24, daXanh, x, h + 1.05, z);
  // đỉnh trụ: đế sen và búp sen
  mesh(lathe([[0, 0], [w * 0.34, 0], [w * 0.22, 0.12], [w * 0.44, 0.26], [w * 0.3, 0.3], [0, 0.3]]), daXanh, x, h + 1.1, z);
  mesh(lathe([[0, 0], [w * 0.2, 0.02], [w * 0.36, 0.2], [w * 0.3, 0.42], [w * 0.1, 0.62], [0, 0.72]]), daXanh, x, h + 1.38, z);
  for (let k = 0; k < 8; k++) { const g = new T.Group(); g.position.set(x, h + 1.4, z); g.rotation.y = k * Math.PI / 4; S.add(g); const l = mesh(new T.ConeGeometry(w * 0.13, 0.42, 4), daXanh, 0, 0.14, w * 0.34, g); l.rotation.x = 0.35; l.scale.z = 0.4; } }
function couplet(text, x, y, z, w, h) { mesh(rb(w + 0.08, h + 0.08, 0.06), stone, x, y, z - 0.02); const m = relief(w, h, (g, W, H) => { border(g, 0, 0, W, H, W * 0.14); [...text].forEach((c, i) => han(g, c, W / 2, H * 0.09 + (i * H * 0.82) / (text.length - 1), Math.min(W * 0.58, H / text.length * 0.8))); }, { depth: 0.04 }); m.position.set(x, y, z + 0.02); S.add(m); }
function smallRoof(x, z, y, hw, hd) { roof(x, z, y, hw * 0.6, hw, hd, 0.75, 0.35); }
function wallSeg(x0, z0, x1, z1) { const L = Math.hypot(x1 - x0, z1 - z0), a = -Math.atan2(z1 - z0, x1 - x0), x = (x0 + x1) / 2, z = (z0 + z1) / 2; bx(L, 1.5, 0.3, wallM, x, 0.75, z).rotation.y = a; bx(L, 0.3, 0.36, brickM, x, 0.15, z).rotation.y = a; bx(L, 0.16, 0.5, daXanh, x, 1.58, z).rotation.y = a; bx(L, 0.1, 0.3, daXanh, x, 1.71, z).rotation.y = a; const n = Math.floor(L / 3.2); for (let i = 1; i < n; i++) { const t = i / n; bx(0.46, 1.9, 0.46, wallM, x0 + (x1 - x0) * t, 0.95, z0 + (z1 - z0) * t); mesh(lathe([[0, 0], [0.3, 0], [0.34, 0.1], [0.1, 0.3], [0, 0.4]], 16), daXanh, x0 + (x1 - x0) * t, 1.9, z0 + (z1 - z0) * t); } }
const GZ = 29.5;
wallSeg(-13, GZ, -5.6, GZ); wallSeg(5.6, GZ, 13, GZ); wallSeg(-13, -23.5, -13, GZ); wallSeg(13, -23.5, 13, GZ); wallSeg(-13, -23.5, 13, -23.5);
function gate() {
  for (const s of [-1, 1]) {
    pillar(s * 2.25, GZ, 4.2, 0.95); pillar(s * 5.2, GZ, 2.9, 0.75);
    bx(2.1, 2.4, 0.4, wallM, s * 3.72, 1.2, GZ); bx(1.1, 1.75, 0.46, M({ color: 0x120904 }), s * 3.72, 0.88, GZ); mesh(new T.TorusGeometry(0.55, 0.09, 8, 32, Math.PI), lime, s * 3.72, 1.76, GZ + 0.24); mesh(new T.CircleGeometry(0.55, 32, 0, Math.PI), M({ color: 0x120904 }), s * 3.72, 1.76, GZ + 0.232);
    bx(2.3, 0.3, 0.5, lime, s * 3.72, 2.5, GZ); smallRoof(s * 3.72, GZ, 2.65, 1.25, 0.65);
    // hai cánh cổng gỗ mở vào trong
    door(s * 1.705, 0.05, GZ - 1.33, 1.65, 2.95, -s * Math.PI / 2);
    mesh(cyl(0.085, 0.085, 3.1, 12), wood, s * 1.72, 1.55, GZ - 0.51); // trụ quay gắn cánh vào lưng trụ cổng
    for (const y of [0.45, 1.55, 2.65]) bx(0.09, 0.09, 0.42, darkLime, s * 1.72, y, GZ - 0.66); // bản lề
  }
  bx(3.72, 0.2, 0.2, wood, 0, 3.14, GZ - 0.52); // ngưỡng trên giữ hai trụ quay
  bx(3.6, 0.42, 0.55, wallM, 0, 3.45, GZ); bx(3.7, 0.12, 0.65, lime, 0, 3.7, GZ); bx(3.0, 0.95, 0.4, wallM, 0, 4.2, GZ); bx(3.7, 0.16, 0.65, lime, 0, 4.75, GZ);
  const top = roof(0, GZ, 4.85, 1.35, 2.35, 0.95, 1.0, 0.5); moon(0, top + 0.75, GZ);
  const pl = relief(2.8, 0.78, (g, W, H) => { border(g, 0, 0, W, H, H * 0.16); ["堂", "祠", "族", "宋"].forEach((c, i) => han(g, c, W * 0.17 + i * W * 0.22, H / 2, H * 0.52)); }, { depth: 0.05 });
  pl.position.set(0, 4.2, GZ + 0.23); S.add(pl);
  bangMai("郡國公府", 5.55, GZ + 0.8, 2.4, 0.62);
  couplet("祖德流芳千載盛", 2.25, 2.45, GZ + 0.6, 0.62, 3.1); couplet("兒孫積善萬年榮", -2.25, 2.45, GZ + 0.6, 0.62, 3.1);
}
bangMai("宋宗家族", 4.72, 6.75, 3.3, 0.82);
function screen(z) { // bình phong cuốn thư
  bx(3.8, 0.3, 0.9, stone, 0, 0.15, z); bx(3.4, 0.35, 0.6, brickM, 0, 0.47, z); bx(3.0, 1.55, 0.34, wallM, 0, 1.42, z);
  for (const s of [-1, 1]) { bx(0.34, 2.0, 0.46, wallM, s * 1.66, 1.64, z); mesh(lathe([[0, 0], [0.24, 0], [0.28, 0.1], [0.08, 0.28], [0, 0.45]], 20), daXanh, s * 1.66, 2.64, z); }
  bx(3.3, 0.16, 0.5, daXanh, 0, 2.27, z); smallRoof(0, z, 2.38, 1.7, 0.45);
  for (const s of [1, -1]) { const m = relief(2.7, 1.35, (g, W, H) => { border(g, 0, 0, W, H, H * 0.13); g.strokeStyle = gv(230); g.lineWidth = H * 0.035; g.beginPath(); g.arc(W / 2, H / 2, H * 0.3, 0, 7); g.stroke(); han(g, s > 0 ? "福" : "壽", W / 2, H / 2, H * 0.36); for (const k of [-1, 1]) { lotus(g, W / 2 + k * W * 0.31, H / 2, H * 0.14); vine(g, W / 2 + k * H * 0.36, H * 0.3, W / 2 + k * W * 0.42, H * 0.3, H * 0.07, 3); vine(g, W / 2 + k * H * 0.36, H * 0.7, W / 2 + k * W * 0.42, H * 0.7, H * 0.07, 3); } }, { depth: 0.06 }); m.position.set(0, 1.45, z + s * 0.2); if (s < 0) m.rotation.y = Math.PI; S.add(m); }
}
/* ---------- lư hương lớn, bia, lầu hoá vàng, đèn đá ---------- */
const smokeSrc = [];
function urn(x, z) {
  bx(2.2, 0.22, 2.2, stone, x, 0.11, z); bx(1.6, 0.22, 1.6, stone, x, 0.33, z);
  for (let i = 0; i < 3; i++) { const a = i * 2.094 + Math.PI / 2, c = Math.cos(a), s = Math.sin(a); tube([[x + c * 0.5, 1.15, z + s * 0.5], [x + c * 0.76, 0.86, z + s * 0.76], [x + c * 0.55, 0.62, z + s * 0.55], [x + c * 0.68, 0.45, z + s * 0.68]], 0.17, 0.09, bronze, S, 24); }
  mesh(lathe([[0, 0.85], [0.55, 0.9], [0.85, 1.15], [0.92, 1.45], [0.76, 1.66], [0.7, 1.76], [0.88, 1.84], [0.9, 1.93], [0.74, 1.93], [0.66, 1.78], [0, 1.76]], 80), bronze, x, 0, z);
  for (const [r, y] of [[0.87, 1.18], [0.9, 1.5], [0.89, 1.93]]) { const t = mesh(new T.TorusGeometry(r, 0.03, 8, 72), gold, x, y, z); t.rotation.x = Math.PI / 2; }
  for (const s of [-1, 1]) tube([[x + s * 0.82, 1.6, z], [x + s * 1.2, 1.78, z], [x + s * 1.24, 2.16, z], [x + s * 0.98, 2.3, z], [x + s * 0.82, 1.98, z]], 0.1, 0.07, bronze, S, 32);
  mesh(cyl(0.7, 0.7, 0.04, 48), M({ color: 0x9a9086, roughness: 1 }), x, 1.8, z);
  const st = []; for (let i = 0; i < 30; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 0.42; st.push({ p: V3(x + Math.cos(a) * r, 2.01, z + Math.sin(a) * r), r: [Math.sin(a) * r * 0.35, 0, -Math.cos(a) * r * 0.35] }); }
  inst(cyl(0.0045, 0.0045, 0.42, 5), M({ color: 0x8c5326, roughness: 0.9 }), st); inst(ball(0.0065), M({ color: 0xc2551e, emissive: 0xd23c08, emissiveIntensity: 1.2 }), st.map((o) => ({ p: V3(o.p.x + Math.sin(o.r[2]) * -0.21, o.p.y + 0.21, o.p.z + Math.sin(o.r[0]) * 0.21) })), false);
  smokeSrc.push(V3(x, 2.5, z));
}
urn(0, 11.2);
function stele(x, z, ry) { const g = new T.Group(); g.position.set(x, 0, z); g.rotation.y = ry; S.add(g); bx(1.7, 0.2, 0.9, stone, 0, 0.1, 0, g); rua({ mesh, mat: mossStone, y: 0.18, k: 0.66, ry: -Math.PI / 2, parent: g }); bx(1.1, 1.6, 0.22, stone, 0, 1.45, 0, g); mesh(cyl(0.55, 0.55, 0.22, 32, 1), stone, 0, 2.25, 0, g).rotation.x = Math.PI / 2;
  const t = cv(512, 768, (c, w, h) => { c.fillStyle = "#77736a"; c.fillRect(0, 0, w, h); speck(c, w, h, 3000, 0.25); c.strokeStyle = "#3b372f"; c.lineWidth = 10; c.strokeRect(20, 20, w - 40, h - 40); c.fillStyle = "#2c2821"; c.textAlign = "center"; c.font = "90px Tho, serif"; c.fillText("功德", w / 2, 120); c.font = "30px Tho, serif"; for (let i = 0; i < 9; i++) for (let j = 0; j < 14; j++) c.fillText("祖德流芳千載盛兒孫積善萬年榮"[(rnd() * 14) | 0], 70 + i * 47, 210 + j * 37); });
  mesh(new T.PlaneGeometry(0.95, 1.45), M({ map: t, roughness: 0.8 }), 0, 1.45, 0.115, g); }
function burner(x, z) { bx(1.5, 0.3, 1.5, stone, x, 0.15, z); bx(1.15, 1.2, 1.15, brickM, x, 0.9, z); bx(0.55, 0.6, 1.18, M({ color: 0x0d0604 }), x, 0.72, z); mesh(ball(0.16), M({ color: 0xff7a20, emissive: 0xff5a08, emissiveIntensity: 3 }), x, 0.5, z + 0.45).scale.y = 0.5; bx(1.35, 0.12, 1.35, lime, x, 1.56, z); roof(x, z, 1.65, 0.2, 0.85, 0.85, 0.7, 0.3); mesh(lathe([[0, 0], [0.14, 0], [0.18, 0.12], [0.06, 0.24], [0.1, 0.32], [0, 0.44]], 16), mossStone, x, 2.4, z); }
function lantern(x, z) { bx(0.55, 0.2, 0.55, stone, x, 0.1, z); mesh(cyl(0.12, 0.17, 0.9, 8), mossStone, x, 0.65, z); bx(0.5, 0.1, 0.5, stone, x, 1.15, z); bx(0.34, 0.36, 0.34, M({ color: 0xffe2a8, emissive: 0xffb050, emissiveIntensity: 0.9 }), x, 1.38, z); for (const a of [-1, 1]) for (const b of [-1, 1]) bx(0.07, 0.4, 0.07, stone, x + a * 0.18, 1.38, z + b * 0.18); mesh(new T.ConeGeometry(0.48, 0.34, 4), mossStone, x, 1.76, z).rotation.y = Math.PI / 4; mesh(ball(0.09), mossStone, x, 1.97, z); }
for (const s of [-1, 1]) for (const z of [9, 14.2, 20.4, 25.4]) lantern(s * 5.0, z);
// chậu cây cảnh
const bush = [];
for (const s of [-1, 1]) for (const x of [5.6, 7.4, 9.2]) { const z = 7.6; mesh(lathe([[0, 0], [0.26, 0], [0.42, 0.22], [0.36, 0.46], [0.4, 0.52], [0, 0.48]], 24), M({ color: 0x2f4a6b, roughness: 0.2 }), s * x, 0, z); tube([[s * x, 0.45, z], [s * x + 0.14, 0.75, z], [s * x - 0.08, 1.0, z], [s * x, 1.2, z]], 0.07, 0.025, wood, S, 16, 6); for (const [dx, y, r] of [[0.22, 0.8, 0.22], [-0.24, 1.02, 0.2], [0, 1.28, 0.25]]) for (let i = 0; i < 150; i++) { const a = rnd() * 6.28, q = Math.sqrt(rnd()) * r; bush.push({ p: V3(s * x + dx + Math.cos(a) * q, y + (rnd() - 0.5) * 0.1 + (r - q) * 0.25, z + Math.sin(a) * q), r: [rnd() * 0.8 - 0.4, rnd() * 6, 0], c: [0x3d6b28, 0x4d7d2e, 0x345c22][(rnd() * 3) | 0] }); } }
/* ---------- cây cau, cây đại, luỹ tre ---------- */
function leafGeo(len, wid, droop) { const g = new T.PlaneGeometry(wid, len, 2, 8); g.translate(0, len / 2, 0); const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const t = P.getY(i) / len; P.setX(i, P.getX(i) * Math.sin(Math.PI * (0.06 + t * 0.92))); P.setZ(i, -droop * t * t * len - Math.abs(P.getX(i)) * 0.35); } g.computeVertexNormals(); return g; }
const leafM = M({ color: 0xffffff, roughness: 0.65, side: T.DoubleSide });
const leaflets = [], petals5 = [];
function areca(x, z, h) {
  tube([[x, 0, z], [x + 0.06, h * 0.5, z], [x - 0.03, h, z]], 0.17, 0.12, M({ map: stoneT, color: 0xa7a58d, roughness: 0.9 }), S, 24, 12);
  for (let y = 0.35; y < h - 0.4; y += 0.32) { const t = mesh(new T.TorusGeometry(0.155 - (y / h) * 0.035, 0.014, 6, 20), darkLime, x + 0.05 * Math.sin((y / h) * 3), y, z); t.rotation.x = Math.PI / 2; }
  tube([[x - 0.03, h, z], [x - 0.03, h + 0.9, z]], 0.13, 0.08, M({ color: 0x6f8f3a, roughness: 0.5 }), S, 8, 12);
  for (let k = 0; k < 11; k++) { const a = k * 2.4, L = 2.1 + rnd() * 0.6, up = 0.6 + rnd() * 0.7, d = V3(Math.cos(a), 0, Math.sin(a)), at = (t) => V3(x - 0.03, h + 0.85, z).addScaledVector(d, L * t).add(V3(0, up * Math.sin(t * 2.2) - t * t * 0.9, 0));
    tube([0, 0.33, 0.66, 1].map((t) => at(t).toArray()), 0.035, 0.008, M({ color: 0x55722c }), S, 16, 6);
    for (let i = 2; i < 30; i++) for (const s of [-1, 1]) { const t = i / 30, side = V3(-d.z * s, -0.45, d.x * s).addScaledVector(d, 0.7).normalize(), q = new T.Quaternion().setFromUnitVectors(V3(0, 1, 0), side), sc = Math.sin(Math.PI * t) * 0.75 + 0.3; leaflets.push({ p: at(t), q, s: [sc, sc, sc], c: [0x4f7a24, 0x5d8a2c, 0x446b20][(rnd() * 3) | 0] }); } }
  for (let i = 0; i < 26; i++) mesh(ball(0.055), M({ color: 0x8aa53a, roughness: 0.4 }), x + rnd() * 0.4 - 0.2, h - 0.05 - rnd() * 0.4, z + rnd() * 0.4 - 0.2);
}
for (const s of [-1, 1]) { areca(s * 11.3, 7, 6.2); areca(s * 10.6, 12, 5.4); areca(s * 11.6, 17.5, 6.8); if (s > 0) { areca(11.0, 22.8, 5.8); areca(11.5, 27, 6.4); } }
function frangipani(x, z) {
  const bark = M({ map: stoneT, color: 0xb3a890, roughness: 0.95 });
  const branch = (p, dir, len, r, depth) => { const e = p.clone().addScaledVector(dir, len), m = p.clone().lerp(e, 0.5).add(V3(rnd() * 0.3 - 0.15, rnd() * 0.15, rnd() * 0.3 - 0.15)); tube([p.toArray(), m.toArray(), e.toArray()], r, r * 0.68, bark, S, 10, 8);
    if (depth > 0) for (let k = 0; k < 3; k++) { const a = k * 2.09 + rnd(); branch(e, V3(Math.cos(a) * 0.75, 0.6 + rnd() * 0.4, Math.sin(a) * 0.75).normalize(), len * 0.74, r * 0.66, depth - 1); }
    else { for (let i = 0; i < (MUA === "dong" ? 4 : 16); i++) { const a = i * 2.4, q = new T.Quaternion().setFromUnitVectors(V3(0, 1, 0), V3(Math.cos(a), 0.15 + rnd() * 0.6, Math.sin(a)).normalize()); leaflets.push({ p: e.clone(), q, s: [1.9, 1.05, 1], c: [0x3f6a26, 0x527f2d, 0x365a20][(rnd() * 3) | 0] }); }
      for (let f = 0; f < (MUA === "dong" ? 0 : MUA === "ha" ? 9 : 5); f++) { const o = e.clone().add(V3(rnd() * 0.3 - 0.15, 0.2 + rnd() * 0.12, rnd() * 0.3 - 0.15)); for (let k = 0; k < 5; k++) petals5.push({ p: o, r: [-1.25, k * 1.2566, 0], c: 0xfdf6e4 }); mesh(ball(0.022), M({ color: 0xf2c53a, emissive: 0x3a2800 }), o.x, o.y + 0.012, o.z); } } };
  branch(V3(x, 0, z), V3(0.05, 1, 0).normalize(), 1.2, 0.26, 2);
}
frangipani(-10, 10); frangipani(8.6, 15);
// bồn đất viền đá quanh gốc các cây trong sân (không để cây mọc thẳng lên từ gạch)
{ const dat = M({ color: 0x3b2a1a, roughness: 1 }), co = M({ color: 0x4f7a2c, roughness: 0.9 });
  const bon = (x, z, r = 0.62) => { mesh(lathe([[r - 0.1, 0], [r + 0.06, 0], [r + 0.06, 0.17], [r - 0.1, 0.17], [r - 0.1, 0]], 8), stone, x, 0, z); mesh(cyl(r - 0.09, r - 0.09, 0.11, 8), dat, x, 0.055, z); mesh(cyl(r * 0.55, r * 0.66, 0.05, 8), co, x, 0.125, z); };
  bon(-10, 10, 0.8); bon(8.6, 15, 0.8);
  for (const s of [-1, 1]) { bon(s * 11.3, 7); bon(s * 10.6, 12); bon(s * 11.6, 17.5); for (const z of [-12.8, -17.3, -21.8]) bon(s * 10.4, z, 0.7); }
  bon(11.0, 22.8); bon(11.5, 27); }
burner(9.6, 9.5);
// vách sau ban thờ tiền đường: che gian giữa, hai gian bên làm lối vào trung đường
function vachTien(z) {
  const nen = 0.67, giua = (w, h, y, chu, doc) => { const m = relief(w, h, (g, W, H) => { border(g, 0, 0, W, H, Math.min(W, H) * 0.14); const n = chu.length; [...(doc ? chu : [...chu].reverse().join(""))].forEach((c, i) => han(g, c, doc ? W / 2 : W / 2 + (i - (n - 1) / 2) * H * 0.7, doc ? H / 2 + (i - (n - 1) / 2) * H * 0.2 : H / 2, doc ? W * 0.52 : H * 0.5)); }, { depth: 0.05 }); m.position.set(0, y, z + 0.1); S.add(m); return m; };
  bx(5.15, 3.05, 0.14, lacq, 0, nen + 1.52, z);
  for (const y of [nen + 0.06, nen + 2.3, nen + 3.02]) bx(5.2, 0.09, 0.19, gold, 0, y, z);
  for (const x of [-2.55, -1.62, 1.62, 2.55]) bx(0.07, 3.05, 0.19, gold, x, nen + 1.52, z);
  giua(2.6, 0.6, nen + 2.66, "木本水源"); // hoành phi "Mộc bản thuỷ nguyên": cây có gốc, nước có nguồn
  for (const [x, chu] of [[2.08, "祖功宗德"], [-2.08, "子孝孫賢"]]) giua(0.62, 2.0, nen + 1.16, chu, true).position.x = x;
  for (const mat of [1, -1]) { const m = relief(2.9, 1.9, (g, W, H) => { border(g, 0, 0, W, H, H * 0.09); g.strokeStyle = gv(230); g.lineWidth = H * 0.03; g.beginPath(); g.arc(W / 2, H * 0.44, H * 0.27, 0, 7); g.stroke(); han(g, "壽", W / 2, H * 0.44, H * 0.34); for (const k of [-1, 1]) { vine(g, W / 2 + k * H * 0.32, H * 0.3, W / 2 + k * W * 0.42, H * 0.3, H * 0.13, 4); vine(g, W / 2 + k * H * 0.32, H * 0.66, W / 2 + k * W * 0.42, H * 0.66, H * 0.13, 4); lotus(g, W / 2 + k * W * 0.26, H * 0.82, H * 0.11); } }, { depth: 0.05 }); m.position.set(0, nen + 1.2, z + mat * 0.1); if (mat < 0) m.rotation.y = Math.PI; S.add(m); }
}
/* ---------- tùng la hán tỉa mâm mây: đại thụ và bonsai ---------- */
const laKimT = cv(256, 256, (g, w, h) => { g.fillStyle = "#24441f"; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const x = rnd() * w, y = rnd() * h, a = rnd() * 6.28; g.strokeStyle = ["#3f6b30", "#4f7d38", "#2f5626", "#628f45", "#1b3518"][(rnd() * 5) | 0]; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 8, y + Math.sin(a) * 8); g.stroke(); } }, 3, 2);
const voT = cv(256, 512, (g, w, h) => { g.fillStyle = "#6a5242"; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { const x = rnd() * w, y = rnd() * h, l = 20 + rnd() * 70; g.strokeStyle = ["#3b2c22", "#4a382b", "#86705c", "#9a8672", "#58432f"][(rnd() * 5) | 0]; g.lineWidth = 1 + rnd() * 4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + rnd() * 14 - 7, y + l / 2, x + rnd() * 10 - 5, y + l); g.stroke(); } }, 2, 2);
const tanM = M({ map: laKimT, color: 0xd8e6c8, roughness: 0.95 }), voM = M({ map: voT, bumpMap: voT, bumpScale: 2.5, roughness: 0.95 }), laKim = [];
const meo = (g, k, f) => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), n = 1 + k * (Math.sin(x * f + y * 2) * Math.sin(z * f - y * 3) + 0.5 * Math.sin((x - z) * f * 2.1)); P.setXYZ(i, x * n, y * n, z * n); } g.computeVertexNormals(); return g; };
// một mâm lá: vòm tròn gọn, đáy phẳng, mặt phủ chùm lá ngắn
function mamLa(x, y, z, r, cao = 0.42) {
  const h = r * cao;
  mesh(meo(new T.SphereGeometry(1, 36, 12, 0, 6.2832, 0, Math.PI / 2), 0.05, 9), tanM, x, y, z).scale.set(r, h, r);
  mesh(new T.SphereGeometry(1, 36, 6, 0, 6.2832, Math.PI / 2, Math.PI / 2), tanM, x, y, z).scale.set(r * 0.99, h * 0.25, r * 0.99);
  const n = Math.round(r * r * (NHE ? 240 : 520)) + 60;
  for (let i = 0; i < n; i++) { const a = rnd() * 6.28, q = Math.sqrt(rnd()), dy = Math.sqrt(1 - q * q * 0.98); laKim.push({ p: V3(x + Math.cos(a) * q * r * 1.02, y + dy * h * 1.02, z + Math.sin(a) * q * r * 1.02), r: [Math.sin(a) * q * 1.3 + rnd() * 0.5 - 0.25, rnd() * 6.28, -Math.cos(a) * q * 1.3 + rnd() * 0.5 - 0.25], c: [0x3f6d32, 0x55843f, 0x335c2a, 0x6a9a4c][(rnd() * 4) | 0] }); }
}
const reCay = (cx, cz, y, r, dai, n) => { for (let k = 0; k < n; k++) { const a = (k / n) * 6.2832 + rnd() * 0.5, l = dai * (0.7 + rnd() * 0.5), c = Math.cos(a), d = Math.sin(a); tube([[cx, y + r * 1.8, cz], [cx + c * r * 1.1, y + r * 0.55, cz + d * r * 1.1], [cx + c * l * 0.7, y + r * 0.2, cz + d * l * 0.7], [cx + c * l, y - r * 0.15, cz + d * l]], r * 0.55, r * 0.08, voM, S, 12, 8); } };
function daiTung(cx, cz) {
  // thân một gốc to, lượn nhẹ, thuôn dần
  const than = [[cx, -0.05, cz], [cx + 0.18, 1.1, cz + 0.05], [cx - 0.22, 2.3, cz + 0.12], [cx - 0.05, 3.5, cz - 0.18], [cx + 0.35, 4.7, cz], [cx + 0.1, 5.9, cz + 0.1], [cx + 0.25, 7.0, cz]];
  tube(than.slice(0, 4), 0.62, 0.36, voM, S, 40, 20); tube(than.slice(3), 0.36, 0.1, voM, S, 40, 16);
  reCay(cx, cz, 0.02, 0.42, 1.45, 8);
  // cành ngang đỡ từng mâm: [dx, cao, dz, bán kính, cao thân nơi mọc]
  for (const [dx, y, dz, r, y0] of [[2.7, 3.9, -0.9, 1.35, 2.9], [-1.8, 4.2, -1.2, 1.15, 3.3], [0.8, 4.4, 2.8, 1.3, 3.4], [1.0, 5.1, -2.6, 1.3, 4.1], [3.3, 5.1, 1.3, 1.25, 4.0], [-1.7, 5.3, 1.6, 1.2, 4.4], [2.1, 6.1, -0.4, 1.3, 5.2], [-1.1, 6.3, -0.7, 1.15, 5.5], [0.8, 6.6, 1.4, 1.15, 5.8], [0.3, 7.15, 0, 1.6, 6.5]]) {
    const x = cx + dx, z = cz + dz;
    tube([[cx, y0, cz], [cx + dx * 0.35, y0 + (y - y0) * 0.35, cz + dz * 0.35], [cx + dx * 0.7, y - 0.3, cz + dz * 0.7], [x, y + 0.02, z]], 0.17, 0.06, voM, S, 20, 10);
    mamLa(x, y, z, r); mamLa(x + r * 0.5, y - 0.08, z + r * 0.3, r * 0.6); mamLa(x - r * 0.4, y - 0.05, z - r * 0.45, r * 0.55);
  }
  // nền cỏ rêu mịn quanh gốc, vài gò rêu, đá cuội trắng xám xếp viền
  const ox = -9.35, oz = 24.6, rx = 3.15, rz = 3.8;
  const coT = cv(256, 256, (g, w, h) => { g.fillStyle = "#4c7030"; g.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { g.fillStyle = "hsla(" + (75 + rnd() * 35) + ",45%," + (22 + rnd() * 26) + "%,.7)"; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 3); } }, 4, 4);
  const coM = M({ map: coT, bumpMap: coT, bumpScale: 1.5, roughness: 1 });
  mesh(new T.CircleGeometry(1, 64).rotateX(-Math.PI / 2), coM, ox, 0.04, oz).scale.set(rx, 1, rz);
  for (const [dx, dz, r, h] of [[0, 0, 1.5, 0.14], [1.4, 1.6, 0.8, 0.12], [-1.2, -1.8, 0.9, 0.12], [1.5, -1.7, 0.6, 0.1], [-1.5, 1.9, 0.7, 0.1]]) mesh(meo(new T.SphereGeometry(1, 32, 8, 0, 6.2832, 0, Math.PI / 2), 0.07, 4), coM, cx + dx * 0.8, 0.02, cz + dz).scale.set(r, h, r);
  const daM = [0xd9d6cc, 0xc4c1b8, 0xe6e3da].map((c) => M({ map: stoneT, bumpMap: stoneT, bumpScale: 3, color: c, emissive: 0x222220, roughness: 0.85 })), da = [0, 1, 2, 3].map((k) => meo(new T.SphereGeometry(1, 20, 14), 0.13 + k * 0.02, 2.2 + k * 0.7));
  const vienDa = (a, r, ra) => { const m = mesh(da[(rnd() * 4) | 0], daM[(rnd() * 3) | 0], ox + Math.cos(a) * rx * ra, r * 0.3, oz + Math.sin(a) * rz * ra); m.scale.set(r * (1 + rnd() * 0.3), r * (0.55 + rnd() * 0.25), r * 0.85); m.rotation.y = Math.PI / 2 - Math.atan2(Math.cos(a) * rz, -Math.sin(a) * rx) + rnd() * 0.4; };
  for (let a = 0; a < 6.2; a += 0.11 + rnd() * 0.04) vienDa(a, 0.17 + rnd() * 0.12, 1);
  for (let i = 0; i < 14; i++) vienDa(rnd() * 6.28, 0.07 + rnd() * 0.07, 1.04);
}
// bonsai trên đôn đá
function bonsai(x, z, k) {
  const chau = M({ color: [0x2f4a6b, 0x7a3a26, 0x3d5348][k % 3], roughness: 0.25 }), h = [0.55, 0.42, 0.68][k % 3], d = k % 2 ? 1 : -1;
  bx(0.95, 0.08, 0.62, stone, x, h, z); for (const s of [-1, 1]) bx(0.12, h, 0.52, stone, x + s * 0.32, h / 2, z);
  mesh(lathe([[0, 0], [0.34, 0], [0.42, 0.18], [0.45, 0.19], [0.4, 0.21], [0, 0.19]], 32), chau, x, h + 0.04, z).scale.z = 0.66;
  const y = h + 0.23, P = (dx, dy, dz = 0) => [x + dx * d, y + dy, z + dz];
  tube([P(-0.12, -0.03), P(0.02, 0.2), P(-0.14, 0.42), P(0.04, 0.62), P(0, 0.82)], 0.085, 0.022, voM, S, 28, 10);
  reCay(x - 0.12 * d, z, y - 0.02, 0.055, 0.24, 5);
  for (const [dx, dy, dz, r, y0] of [[0.42, 0.3, 0.02, 0.27, 0.2], [-0.4, 0.5, -0.04, 0.24, 0.42], [0.26, 0.66, 0.06, 0.21, 0.55], [0, 0.86, 0, 0.25, 0.75]]) { tube([P(-0.05, y0), P(dx * 0.6, dy - 0.06, dz), P(dx, dy, dz)], 0.03, 0.014, voM, S, 10, 6); mamLa(...P(dx, dy, dz), r, 0.48); }
  mesh(ball(0.07), mossStone, x + 0.22 * d, y, z + 0.08).scale.y = 0.6;
}
daiTung(-9.6, 24.9);
[[-3.7, 25.2], [3.7, 25.2], [8.2, 18.2], [8.0, 22.6], [8.2, 26.6]].forEach(([x, z], i) => bonsai(x, z, i));
inst(laG(0.07, 0.11), laMat(), laKim, false);
/* ---------- lầu trà bát giác ---------- */
function lauTra(cx, cz) {
  const go = M({ color: 0x7a2a18, roughness: 0.45 }), ngoi = M({ map: stoneT, color: 0xb05a34, roughness: 0.75, side: T.DoubleSide }), su = M({ color: 0xe8ecec, roughness: 0.2 });
  const goc = (i, r, y) => { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; return [cx + Math.cos(a) * r, y, cz + Math.sin(a) * r]; };
  const tru = (rt, rb, h, y, m) => { mesh(cyl(rt, rb, h, 8), m, cx, y, cz).rotation.y = Math.PI / 8; };
  tru(2.05, 2.15, 0.07, 0.035, stone); tru(1.9, 1.9, 0.03, 0.075, brickM);
  for (let i = 0; i < 8; i++) {
    const [x, , z] = goc(i, 1.7, 0);
    mesh(cyl(0.14, 0.17, 0.16, 10), stone, x, 0.28, z); mesh(cyl(0.085, 0.095, 2.2, 12), go, x, 1.4, z);
    tube([goc(i, 1.7, 2.42), goc(i + 1, 1.7, 2.42)], 0.07, 0.07, go, S, 1, 6); tube([goc(i, 1.7, 2.22), goc(i + 1, 1.7, 2.22)], 0.03, 0.03, gold, S, 1, 6);
    if (i !== 7 && i !== 1) { for (const y of [0.45, 0.82]) tube([goc(i, 1.7, y), goc(i + 1, 1.7, y)], 0.04, 0.04, go, S, 1, 6); // chừa hai lối vào
      for (let k = 1; k < 7; k++) { const a = goc(i, 1.7, 0), b = goc(i + 1, 1.7, 0); bx(0.035, 0.38, 0.035, go, a[0] + ((b[0] - a[0]) * k) / 7, 0.63, a[2] + ((b[2] - a[2]) * k) / 7); } }
    // bờ mái cong lên ở góc, hai tầng
    for (const [r0, y0, r1, y1] of [[2.55, 2.55, 1.0, 3.25], [1.45, 3.45, 0.08, 4.35]]) {
      tube([goc(i, r1, y1 + 0.04), goc(i, (r0 + r1) / 2, (y0 + y1) / 2 - 0.08), goc(i, r0, y0 + 0.04), goc(i, r0 + 0.22, y0 + 0.3)], 0.075, 0.03, darkLime, S, 16, 6);
      vien.push([goc(i, r0, y0), goc(i + 1, r0, y0)].map((p) => V3(...p)));
    }
    if (i % 2 === 0) { const d = V3(...goc(i, 2.05, 2.15)); d.day = 0.55; denTreo.push(d); }
  }
  for (const [rt, rb, h, y] of [[1.0, 2.55, 0.7, 2.9], [0.06, 1.45, 0.9, 3.9]]) { const m = mesh(new T.CylinderGeometry(rt, rb, h, 8, 1, true), ngoi, cx, y, cz); m.rotation.y = -Math.PI / 8 + Math.PI / 2; }
  tru(0.95, 0.95, 0.3, 3.35, go);
  mesh(ball(0.17), gold, cx, 4.48, cz); mesh(ball(0.1), gold, cx, 4.72, cz); mesh(cyl(0.01, 0.03, 0.22, 8), gold, cx, 4.9, cz);
  // bàn đá, đôn ngồi, ấm chén
  mesh(cyl(0.16, 0.24, 0.6, 12), mossStone, cx, 0.39, cz); mesh(cyl(0.62, 0.62, 0.09, 32), stone, cx, 0.725, cz);
  for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2 + Math.PI / 4; mesh(lathe([[0, 0], [0.18, 0], [0.24, 0.2], [0.18, 0.4], [0, 0.4]], 16), mossStone, cx + Math.cos(a) * 1.0, 0.09, cz + Math.sin(a) * 1.0).scale.y = 0.93; }
  mesh(ball(0.13), su, cx, 0.865, cz).scale.y = 0.85; mesh(ball(0.035), su, cx, 0.995, cz);
  tube([[cx + 0.1, 0.845, cz], [cx + 0.2, 0.885, cz], [cx + 0.25, 0.965, cz]], 0.028, 0.016, su, S, 8, 6); mesh(new T.TorusGeometry(0.07, 0.015, 6, 16), su, cx - 0.14, 0.875, cz);
  for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2; mesh(cyl(0.05, 0.035, 0.06, 12), su, cx + Math.cos(a) * 0.36, 0.8, cz + Math.sin(a) * 0.36); }
  vungSang.push([cx, 0.1, cz, 2.3]);
}
lauTra(-7.9, 17.6);
/* ---------- đêm lên đèn: viền mái, đèn lồng, quầng sáng trên sân ---------- */
const denDem = new T.Group(); denDem.visible = false; S.add(denDem);
const longDen = new T.Group();
function lenDen() {
  const sang = (c, o) => new T.MeshBasicMaterial(Object.assign({ color: c, toneMapped: false, fog: false }, o));
  const ong = vien.map((p) => new T.TubeGeometry(new T.CatmullRomCurve3(p), p.length * 2, 0.045, 4));
  denDem.add(new T.Mesh(mergeGeometries(ong), sang(0xffd98a)));
  // dãy đèn dọc hai bên sân, quanh hồ và trên tường trước
  for (const s of [-1, 1]) { for (let z = 10; z <= 26; z += 4) vungSang.push([s * 8.2, 0.05, z, 2.6]); for (const z of [9, 14.2, 20.4, 25.4]) vungSang.push([s * 5.0, 0.06, z, 2.2]); }
  // đèn lồng treo dưới tán đại thụ
  for (const [x, y, z] of [[-6.7, 3.2, 23.9], [-6.4, 3.9, 26.5], [-8.7, 3.3, 21.9], [-8.3, 3.5, 27.8], [-5.4, 3.7, 25.2]]) { const d = V3(x, y, z); d.day = y > 3.5 ? 0.9 : 0.8; denTreo.push(d); }
  const hoaDang = [];
  for (let a = 0.2; a < 3; a += 0.31) hoaDang.push(V3(Math.cos(a) * (5.2 + (a * 7) % 1.4), 0.17, GZ + 3.2 + Math.sin(a) * (5.2 + (a * 5) % 1.4)));
  for (const x of [-4.5, -2, 2, 4.5]) vungSang.push([x, 0.09, GZ + 4.5, 1.1]); // ánh đèn loang mặt hồ
  vungSang.push([0, 0.07, 11.2, 3.2], [0, 0.07, GZ - 1.5, 3], [0, 0.07, 19, 5]);
  const m4 = new T.Matrix4(), rai = (g, m, ds, dat) => { const o = new T.InstancedMesh(g, m, ds.length); ds.forEach((p, i) => o.setMatrixAt(i, dat(p))); longDen.add(o); };
  const day = (p) => p.day || 0.28, tai = (dy) => (p) => m4.makeTranslation(p.x, p.y + dy, p.z);
  // thân đèn lồng Hội An: múi tre nổi, bọc lụa đỏ sáng giữa
  const lua = cv(256, 64, (g, w, h) => { const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, "#8a1408"); d.addColorStop(0.5, "#ffb347"); d.addColorStop(1, "#8a1408"); g.fillStyle = d; g.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) { const x = (i * w) / 12; const s = g.createLinearGradient(x, 0, x + w / 12, 0); s.addColorStop(0, "rgba(60,0,0,.65)"); s.addColorStop(0.5, "rgba(255,200,120,.12)"); s.addColorStop(1, "rgba(60,0,0,.65)"); g.fillStyle = s; g.fillRect(x, 0, w / 12, h); } });
  rai(lathe([[0.07, -0.17], [0.15, -0.12], [0.2, 0], [0.15, 0.12], [0.07, 0.17]], 24), sang(0xffffff, { map: lua, side: T.DoubleSide }), denTreo, tai(0));
  const nap = mergeGeometries([new T.CylinderGeometry(0.08, 0.08, 0.04, 16).translate(0, 0.185, 0), new T.CylinderGeometry(0.08, 0.06, 0.04, 16).translate(0, -0.185, 0)]);
  rai(nap, sang(0xc9962e), denTreo, tai(0));
  rai(new T.CylinderGeometry(0.012, 0.045, 0.17, 8).translate(0, -0.29, 0), sang(0xb01d12), denTreo, tai(0));
  rai(new T.CylinderGeometry(0.008, 0.008, 1, 4).translate(0, 0.5, 0), sang(0x3a2416), denTreo, (p) => m4.makeScale(1, day(p), 1).setPosition(p.x, p.y + 0.2, p.z));
  rai(new T.CylinderGeometry(0.16, 0.09, 0.1, 8, 1, true), sang(0xff8fa0, { side: T.DoubleSide }), hoaDang, tai(0));
  rai(new T.SphereGeometry(0.05, 8, 6), sang(0xfff0b0), hoaDang, tai(0.03));
  const hao = cv(128, 128, (g, w, h) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.35, "rgba(255,255,255,.38)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); });
  const mai = [[tileM, 0x6a2c0c], [lotM, 0x8a4a20]].map(([m, c]) => ({ m, c, cu: m.emissive.getHex() }));
  denDem.userData.bat = (b) => { mai.forEach((x) => x.m.emissive.setHex(b ? x.c : x.cu)); // ngói hắt ánh đèn
    longDen.children.forEach((o) => { const c = (o.userData.goc ||= o.material.color.clone()); o.material.color.copy(c).multiplyScalar(b ? 1 : 0.55); }); };
  const cong = { map: hao, transparent: true, depthWrite: false, blending: T.AdditiveBlending };
  denDem.add(new T.Points(new T.BufferGeometry().setFromPoints(denTreo.concat(hoaDang)), new T.PointsMaterial(Object.assign({ color: 0xff9a30, size: 1.0, opacity: 0.55, toneMapped: false, fog: false }, cong))));
  const nen = new T.InstancedMesh(new T.PlaneGeometry(2, 2).rotateX(-Math.PI / 2), sang(0xff9c38, Object.assign({ opacity: 0.55 }, cong)), vungSang.length);
  vungSang.forEach((v, i) => nen.setMatrixAt(i, m4.makeScale(v[3], 1, v[3]).setPosition(v[0], v[1], v[2]))); denDem.add(nen);
}
const lettered = () => { stele(-9.2, 13.5, Math.PI / 2.4); screen(16.6); gate(); vachTien(-1.5); };
inst(laG(0.1, 0.09), laMat(), bush);
// luỹ tre (cây lớn ngoài tường là cây ảnh, dựng sau khi gộp hình)
luyTre({ S, inst, tube, M });
inst(leafGeo(0.55, 0.11, 0.25), leafM, leaflets);
inst(leafGeo(0.1, 0.065, -0.25), M({ color: 0xffffff, roughness: 0.5, side: T.DoubleSide, emissive: 0x2a281c }), petals5, false);

/* ---------- hồ bán nguyệt ---------- */
let AO;
{ const Z = GZ + 3.2, Rr = 7.5;
  const rim = []; for (let i = 0; i <= 64; i++) { const a = (i / 64) * Math.PI; rim.push([Math.cos(a) * Rr, 0.2, Z + Math.sin(a) * Rr]); }
  tube(rim, 0.22, 0.22, stone, S, 120); bx(Rr * 2 + 0.4, 0.32, 0.4, stone, 0, 0.14, Z);
  for (let i = 0; i <= 14; i++) { const x = -Rr + (i * Rr * 2) / 14; bx(0.16, 0.7, 0.16, stone, x, 0.55, Z - 0.05); mesh(ball(0.11), mossStone, x, 0.98, Z - 0.05); } bx(Rr * 2, 0.1, 0.1, stone, 0, 0.72, Z - 0.05);
  AO = ao({ S, inst, V3, Z, Rr });
}

/* ---------- khói ---------- */
const smokeT = cv(128, 128, (g) => { for (let i = 0; i < 26; i++) { const x = 34 + rnd() * 60, y = 34 + rnd() * 60, r = 14 + rnd() * 24, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, "rgba(255,255,255,.11)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); } });
const puffs = Array.from({ length: 140 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: smokeT, transparent: true, depthWrite: false, opacity: 0, color: 0xe6e2de })); S.add(s); return { s, a: (i / 140) * 6 }; });

/* ---------- hậu kỳ, điểm dừng ---------- */
const comp = { render: () => R.render(S, C), setSize() {} };
// [mắt x,y,z, nhìn x,y,z, nửa rộng cần thấy]
const STOPS = {
  toancanh: [27, 25, 52, 0, 1.5, 3, 18],
  cong: [0, 4.2, 45, 0, 3.4, 29, 6.4],
  san: [0, 8.8, 24.6, 0, 1.4, 4, 9.5, 1.0],
  luhuong: [3.6, 3.2, 16, -0.2, 1.7, 10.7, 2.2],
  tienduong: [4.3, 3.4, 11.4, -0.2, 2.3, -6, 5.5],
  tdtrong: [0, 2.45, 4.1, 0, 1.6, -1, 2.8, 1.05],
  chiengtrong: [2.7, 2.8, 1.8, 5.9, 1.7, -1.5, 1.7, 1.0],
  trongchuong: [-2.7, 2.8, 1.8, -5.9, 1.7, -1.5, 1.7, 1.0],
  trungduong: [0, 3.5, -6, 0, 2.15, -9.5, 2.2, 1.2],
  haucung: [0, 3.55, -15.2, 0, 3.25, -19.8, 1.45, 1.1],
  phan: [4.3, 3.1, 4.1, 8.2, 1.85, 1.1, 1.8, 1.0],
  lautra: [-2.6, 3.3, 19.0, -7.9, 1.4, 17.6, 1.8, 1.0],
  maigo: [0, 1.9, 4.5, 0, 4.1, -0.4, 1.2, 1.0],
  ho: [2.5, 4.6, 42.5, 0, 0.2, 35.2, 4.2, 1.0],
  le_tien: [0, 3.0, 3.2, 0, 1.3, 0.55, 1.25, 1.75],
  le_trung: [0, 3.55, -6.1, 0, 1.85, -8.7, 1.25, 1.75],
  le_hau: [0, 3.7, -16.7, 0, 2.15, -19.1, 0.85, 1.75],
  thanlinh: [-5.6, 2.9, 3.9, -7.2, 1.8, 0.1, 1.2, 1.0],
  thodia: [5.6, 2.9, 3.9, 7.2, 1.8, 0.1, 1.2, 1.0],
  anhhung: [-5.3, 3.5, -7.7, -6.25, 3.05, -10.5, 0.9, 1.0],
  thanhtuong: [-6.13, 3.99, -9.65, -6.25, 3.86, -10.5, 0.21, 1.4],
  bacho: [4.9, 3.1, -8.05, 6.25, 2.55, -10.5, 0.9, 1.0],
  chieumuc: [4.6, 3.6, -16.4, 4.6, 2.75, -19.6, 1.05, 1.15],
  bacap: [5, 31, 30, 0, 1.5, -8, 17, 1.8],
};
let stop = "cong", yaw = 0, pitch = 0, first = true;
const eye = V3(0, 0, 0), aim = V3(0, 0, 0), e2 = V3(0, 0, 0), a2 = V3(0, 0, 0);
function target() {
  const s = STOPS[stop]; a2.set(s[3], s[4], s[5]); e2.set(s[0], s[1], s[2]).sub(a2);
  const need = s[6] / (Math.tan((C.fov * Math.PI) / 360) * C.aspect), d = e2.length(); if (need > d) e2.multiplyScalar(Math.min(need, d * (s[7] || (stop === "san" || stop === "tienduong" || stop === "luhuong" ? 1.15 : 2.2))) / d);
  e2.multiplyScalar(zoom);
  e2.add(a2); if (s[1] < 6) e2.y = s[1];
}
let px = null, py = 0;
const walk = diBo({ C, box, S, onHuong: (d) => window.NhaTho.huong(d), onCa: (tu, x, z) => AO.choAn(tu, x, z), ao: { z: GZ + 3.2, r: 7.5 } });
// thu phóng: chụm hai ngón, lăn chuột hoặc nút ＋ －
let zoom = 1; const ngon2 = new Map(); let cach = 0;
const thuPhong = (k) => { zoom = Math.max(0.3, Math.min(2, zoom * k)); };
box.addEventListener("wheel", (e) => { if (walk.on) return; e.preventDefault(); thuPhong(e.deltaY > 0 ? 1.1 : 0.9); }, { passive: false });
for (const ev of ["pointerup", "pointercancel"]) box.addEventListener(ev, (e) => { ngon2.delete(e.pointerId); cach = 0; });
box.addEventListener("pointerdown", (e) => { ngon2.set(e.pointerId, [e.clientX, e.clientY]); });
box.addEventListener("pointermove", (e) => { if (!ngon2.has(e.pointerId)) return; ngon2.set(e.pointerId, [e.clientX, e.clientY]); if (ngon2.size < 2 || walk.on) return; const [a, b] = [...ngon2.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (cach && d) thuPhong(cach / d); cach = d; px = null; });
{ const h = document.createElement("div"); h.id = "c3-zoom"; for (const [c, k, ten] of [["＋", 0.8, "Phóng to"], ["－", 1.25, "Thu nhỏ"]]) { const b = document.createElement("button"); b.type = "button"; b.className = "c3-todp"; b.textContent = c; b.setAttribute("aria-label", ten); b.onclick = () => thuPhong(k); h.appendChild(b); } document.body.appendChild(h); }
box.addEventListener("pointerdown", (e) => { if (walk.on) return; px = e.clientX; py = e.clientY; box.setPointerCapture(e.pointerId); });
box.addEventListener("pointermove", (e) => { if (px === null || ngon2.size > 1) return; yaw = Math.max(-1.2, Math.min(1.2, yaw + (e.clientX - px) * 0.005)); pitch = Math.max(-0.35, Math.min(0.5, pitch + (e.clientY - py) * 0.004)); px = e.clientX; py = e.clientY; });
box.addEventListener("pointerup", () => (px = null)); box.addEventListener("pointercancel", () => (px = null));
function size() { const w = box.clientWidth, h = box.clientHeight; R.setSize(w, h, false); comp.setSize(w, h); R.domElement.style.width = w + "px"; R.domElement.style.height = h + "px"; C.aspect = w / h; C.fov = document.body.classList.contains("walk") ? (w < h ? 66 : 52) : w < h ? 58 : 42; C.updateProjectionMatrix(); }
new ResizeObserver(size).observe(box); size();
let trangTick = null, TT = null, NT = null, choTick = null, bayTick = null;
// lễ vật được đưa lên, hạ xuống từ tốn
const leDong = new Map();
function leTick(dt) {
  if (!leDong.size) return;
  for (const [g, a] of leDong) {
    if ((a.cho -= dt) > 0) continue;
    a.p = Math.max(0, Math.min(1, a.p + (a.bat ? dt : -dt) / 0.9));
    const e = a.p * a.p * (3 - 2 * a.p); g.visible = a.p > 0; g.position.set(0, (1 - e) * 0.32, (1 - e) * 0.22);
    if (a.p === (a.bat ? 1 : 0)) leDong.delete(g);
  }
  R.shadowMap.needsUpdate = true;
}
// phim giới thiệu toàn bộ nhà thờ, khoảng 29 giây: [giây, mắt, điểm nhìn, lời]
const PHIM = [[0, [27, 24, 52], [0, 1.5, 6], "Toàn cảnh nhà thờ họ Tống"], [4, [6, 7, 48], [0, 1.5, 32], "Hồ bán nguyệt trước cổng"], [8, [0, 3.2, 37], [0, 3.6, 29], "Cổng: Quận Quốc công phủ"],
  [11.5, [0, 3, 27], [0, 1.6, 14], "Sân, lư hương, bình phong"], [15, [3.6, 3.6, 15], [0, 1.6, 6], "Tiền đường"], [18.5, [0, 2.9, 4.4], [0, 1.7, -3], "Gian giữa tiền đường"],
  [20.3, [4.1, 3.0, -1.4], [1.2, 1.9, -6.5], "Lối bên vào trung đường"], [22, [2.4, 3.2, -4.4], [0, 2.1, -10], "Trung đường"], [25.5, [0, 3.7, -13.8], [0, 2.8, -19], "Hậu đường"], [29, [0, 3.6, -15], [0, 2.9, -19], "Hậu đường"]];
let phim = null;
const loiPhim = document.querySelector("#tip small"), loiCu = loiPhim ? loiPhim.textContent : "";
const duong = [1, 2].map((k) => new T.CatmullRomCurve3(PHIM.map((m) => new T.Vector3(...m[k])), false, "centripetal"));
function hetPhim() { if (!phim) return; phim = null; first = true; if (loiPhim) loiPhim.textContent = loiCu; }
addEventListener("pointerdown", (e) => { if (phim && !(e.target.closest && e.target.closest("#gt"))) hetPhim(); }, true);
function chayPhim(dt) {
  const t = phim.t = (performance.now() - (phim.t0 ||= performance.now())) / 1000; if (t >= 29) { hetPhim(); stop = "toancanh"; yaw = pitch = 0; return; }
  let i = 0; while (i < PHIM.length - 2 && t >= PHIM[i + 1][0]) i++;
  const u = (i + (t - PHIM[i][0]) / (PHIM[i + 1][0] - PHIM[i][0])) / (PHIM.length - 1);
  eye.copy(duong[0].getPoint(u)); aim.copy(duong[1].getPoint(u)); C.position.copy(eye); C.lookAt(aim);
  if (loiPhim && loiPhim.textContent !== PHIM[i][3]) loiPhim.textContent = PHIM[i][3];
}
let last = performance.now();
function frame(ms) {
  const dt = Math.min(0.05, (ms - last) / 1000); last = ms; const now = ms / 1000;
  target(); const k = first ? 1 : 1 - Math.pow(0.12, dt); first = false; eye.lerp(e2, k); aim.lerp(a2, k);
  if (phim && !walk.on) chayPhim(dt);
  else if (!walk.on) { const off = eye.clone().sub(aim), r = off.length(), th = Math.atan2(off.x, off.z) - yaw, ph = Math.max(0.02, Math.min(1.4, Math.asin(off.y / r) + pitch));
  C.position.set(aim.x + r * Math.cos(ph) * Math.sin(th), aim.y + r * Math.sin(ph), aim.z + r * Math.cos(ph) * Math.cos(th)); C.lookAt(aim); }
  if (walk.on) walk.tick(dt);
  walk.canh(dt, !walk.on, skyMat.uniforms.night.value > 0.5, !!TT && TT.mua());
  for (const p of puffs) { const t = (now * 0.7 + p.a) % 6, q = t / 6, o = smokeSrc[0]; p.s.position.set(o.x + Math.sin(t * 1.6 + p.a) * 0.25 * q + q * q * 0.9, o.y + t * 0.55, o.z + Math.cos(t * 1.3 + p.a * 2) * 0.2 * q); const sc = 0.12 + q * 1.1; p.s.scale.set(sc, sc * 1.4, 1); p.s.material.opacity = Math.min(1, q * 8) * (1 - q) * 0.28; }
  AO.tick(dt, now); leTick(dt); if (choTick) { const dem = skyMat.uniforms.night.value > 0.5; choTick(dt, dem, !!TT && TT.mua()); bayTick(dt, now, dem); } if (NT) NT.tick(now); if (TT) TT.tick(dt, now); if (trangTick) trangTick(dt);
  comp.render(); requestAnimationFrame(frame);
}
new FontFace("Tho", "url(" + HAN + ")").load().then((f) => document.fonts.add(f)).catch(() => {}).then(() => {
  // chữ Hán chỉ dựng sau khi phông đã nạp
  lettered(); NT = noiThat({ S, mesh, bx, cyl, lathe, ball, tube, rb, inst, wood, lacq, gold, bronze, M, V3 }); const giu = new Set(AO.meshes), mon = Object.values(NT.dang).flatMap((d) => Object.values(d));
  mon.forEach((g) => { gop(g, new Set()); g.traverse((o) => o.isMesh && giu.add(o)); });
  lenDen(); gop(S, giu); S.add(longDen); cayAnh({ S, R, u: skyMat.uniforms }); choTick = danCho({ S }); bayTick = bayBay({ S }); sonThuy({ S, u: skyMat.uniforms, NHE }); R.shadowMap.needsUpdate = true; TT = tuongTac({ S, C, R, box, sun, hemi, skyMat, smokeT, sunDir, denDem }); trangTick = trang3d({ S, C, box, skyMat, TT, ngon: () => (localStorage.getItem("gp.lang") || "vi") }); window.NhaTho.ready = true; const nut = document.querySelector('#modes [aria-pressed="true"]'); TT.mode(nut ? nut.getAttribute("data-m") : "tu"); requestAnimationFrame(frame);
});
window.NhaTho = { gioiThieu() { if (walk.on) return; phim = { t: 0 }; }, view(v, jump) { hetPhim(); if (!STOPS[v]) return; if (walk.on) { walk.set(false); first = true; } stop = v; yaw = pitch = 0; zoom = 1; if (jump) first = true; if (TT) TT.stop(v); },
  mode(m) { if (TT) TT.mode(m); R.shadowMap.needsUpdate = true; },
  muc: MUC,
  dang(dien, mon, bat) { const d = NT && NT.dang[dien]; if (!d || !d[mon]) return; const g = d[mon]; if (!!g.userData.bat === !!bat) return; g.userData.bat = !!bat;
    const cu = leDong.get(g), cho = [...leDong.values()].filter((a) => a.bat === !!bat && a.cho > 0).length * 0.35;
    leDong.set(g, { bat: !!bat, cho, p: cu ? cu.p : bat ? 0 : 1 }); },
  daDang(dien) { const d = NT && NT.dang[dien]; return d ? Object.keys(d).filter((k) => d[k].userData.bat) : []; },
  huong(dien) { return TT ? TT.thap({ san: "huong0", tien: "huong1", trung: "huong2", hau: "huong3", thanlinh: "huong4", thodia: "huong5", tran: "huong6", bacho: "huong7", chieu: "huong8", muc: "huong9" }[dien]) : false; },
  cam(e, a) { walk.set(false); stop = "_"; STOPS._ = [...e, ...a, 0.1, 1]; first = true; },
  get info() { R.info.autoReset = false; R.info.reset(); R.render(S, C); const i = { calls: R.info.render.calls, tris: R.info.render.triangles }; R.info.autoReset = true; return i; },
  walk(v) { walk.set(v, stop); px = null; if (!v) first = true; if (TT) TT.stop(null); },
  lam(ten) { walk.lam(ten); }, nguoi(l) { return l ? walk.chon(l) : walk.loai; },
  get pos() { return walk.pos; }, ready: false };
