// Núi, thác, sông suối, cỏ hoa: chuyển nguyên công thức địa hình, màu và chuyển động từ "Cây 3D" (tools/cay3d_gl.js)
import * as T from "three";

const clamp = (x) => Math.min(1, Math.max(0, x));
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const hsh = (i, j) => { const n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return n - Math.floor(n); };
const vnz = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let fx = x - i, fy = y - j; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); const a = hsh(i, j), b = hsh(i + 1, j), c = hsh(i, j + 1), d = hsh(i + 1, j + 1); return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy; };
const fbmz = (x, y, o) => { let s = 0, a = 0.5; for (let k = 0; k < o; k++) { s += a * vnz(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= 0.5; } return s; };

export function sonThuy({ S, u, NHE }) {
  const gy = -0.03, RF = 56, Rr = 52, RT = 235, CZ = 8; // tâm khu nhà thờ ở z = 8
  const L = [[-2.5, 235], [-2.45, 185], [-2.3, 150], [-2.05, 128], [-1.8, 96], [-1.5, 80], [-1.2, Rr + 24], [-0.8, Rr + 16], [-0.35, Rr + 13], [0.15, Rr + 20], [0.6, Rr + 32], [1.0, 104], [1.35, 130], [1.6, 165], [1.75, 232]];
  const duong = new T.CatmullRomCurve3(L.map(([a, r]) => new T.Vector3(r * Math.cos(a), 0, r * Math.sin(a))));
  const NP = (L.length - 1) * 6 + 1, pts = Array.from({ length: NP }, (_, i) => { const p = duong.getPoint(i / (NP - 1)); return [p.x, p.z]; }), kf = 18, kEnd = 36, WF = pts[kf];
  const raw = (x, z) => {
    const r = Math.hypot(x, z), fl = ss(RF + 6, RF + 70, r), ang = Math.atan2(z, x);
    const hills = (fbmz(x * 0.018, z * 0.018, 4) - 0.48) * 11 * fl + (fbmz(x * 0.06 + 5, z * 0.06, 3) - 0.5) * 2.2 * ss(RF, RF + 30, r), rip = (fbmz(x * 0.35, z * 0.35, 3) - 0.5) * 0.25 * ss(RF, RF + 10, r);
    const mw = 0.55 + 0.9 * fbmz(Math.cos(ang) * 1.6 + 4, Math.sin(ang) * 1.6 + 4, 3), mr = ss(125, 215, r), rid = 1 - Math.abs(2 * fbmz(x * 0.017 + 3, z * 0.017 - 2, 5) - 1);
    const m = Math.pow(rid, 1.5) * 52 * mw * mr + fbmz(x * 0.03, z * 0.03, 4) * 14 * mr + (fbmz(x * 0.07 + 8, z * 0.07, 4) - 0.5) * 9 * mr, dx = x - WF[0], dz = z - WF[1];
    return gy + hills + rip + m + 22 * Math.exp(-(dx * dx + dz * dz) / 1800) * ss(RF, RF + 30, r);
  };
  const yw = [], wd = [];
  for (let k = 0; k < NP; k++) {
    if (k < kf) { const rv = raw(...pts[k]) - 0.8; yw.push(k ? Math.min(yw[k - 1], rv) : rv); }
    else if (k <= kEnd) { const t = (k - kf) / (kEnd - kf); yw.push(gy - 0.65 + 5.2 * Math.pow(1 - t, 2.2)); }
    else yw.push(gy - 0.65);
    wd.push((k < kf ? 2.6 + 1.6 * (k / kf) : 4.2 + 4.6 * ss(kf, kEnd, k) - (k > kEnd ? 2 * ss(kEnd, NP - 1, k) : 0)) * (1.35 + 0.45 * ss(kf, kEnd, k)));
  }
  yw[kf - 1] = Math.max(yw[kf - 1], gy + 12);
  const riv = (x, z) => {
    let best = 1e9, by = 0, bw = 1;
    for (let q = 0; q < NP - 1; q++) {
      const ax = pts[q][0], az = pts[q][1], dx = pts[q + 1][0] - ax, dz = pts[q + 1][1] - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1));
      const d = (x - ax - dx * t) ** 2 + (z - az - dz * t) ** 2;
      if (d < best) { best = d; by = yw[q] + (yw[q + 1] - yw[q]) * t; bw = wd[q] + (wd[q + 1] - wd[q]) * t; }
    }
    return { d: Math.sqrt(best), y: by, w: bw };
  };
  const bed = (q) => q.y - 1.7 + Math.max(0, q.d - q.w * 0.62) * (1.7 / (q.w * 0.32) + 0.3);
  const cao = (x, z) => Math.min(raw(x, z), bed(riv(x, z)));

  // ----- ánh sáng và bầu trời theo đúng bảng màu của Cây 3D (10 giờ, 18 giờ, nửa đêm) -----
  const uni = { night: u.night, vang: u.vang, may: u.may, uT: { value: 0 }, uWF: { value: new T.Vector3(WF[0], 0, WF[1] + CZ) } };
  const CHUNG = `uniform float night;uniform float vang;uniform float may;uniform float uT;varying vec3 vP;
  float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}
  vec3 lin(vec3 c){return pow(c,vec3(2.2));}
  vec3 theo(vec3 d,vec3 c,vec3 n){return mix(mix(mix(d,c,vang),d*.62+.2,may*.6),n,night);}
  vec3 sunC(){return theo(vec3(3.,2.85,2.6),vec3(2.4,1.3,.6),vec3(.09,.14,.3));}
  vec3 ambT(){return theo(vec3(.36,.52,.7),vec3(.4,.28,.36),vec3(.24,.36,.66));}
  vec3 skyH(){return theo(vec3(.74,.86,.98),vec3(1.,.48,.2),vec3(.05,.07,.16));}
  vec3 huongNang(){return night>.5?normalize(vec3(-.35,.45,-.82)):normalize(vec3(.55,.62,.56));}
  vec4 xong(vec3 c,float a){c=vec3(1.)-exp(-c*(1.45+1.6*night));c=mix(c,c*1.5+vec3(.004,.009,.024),night);return vec4(c,a);}
  vec3 mu(vec3 c){float d=length(cameraPosition-vP);float hz=(1.-exp(-d*.0022))*smoothstep(45.,190.,d);c=mix(c,lin(skyH()),clamp(hz,0.,.34));return c+vec3(.012,.022,.055)*night*smoothstep(55.,170.,d);}
  `;
  const VS = "varying vec3 vP;varying vec3 vN;varying vec2 vUV;varying float vW;attribute float aw;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normal;vUV=uv;vW=aw;gl_Position=projectionMatrix*viewMatrix*w;}";
  const mo = (fs, o = {}) => new T.ShaderMaterial(Object.assign({ uniforms: uni, fog: false, side: T.DoubleSide, vertexShader: VS, fragmentShader: CHUNG + fs }, o));

  // ----- mặt đất và núi -----
  const RINGS = NHE ? 90 : 120, SEG = NHE ? 200 : 260, pos = [], wet = [], idx = [];
  for (let i = 0; i <= RINGS; i++) { const rr = RT * Math.pow(i / RINGS, 1.35);
    for (let j = 0; j <= SEG; j++) { const a = (j % SEG) / SEG * 6.28318, x = rr * Math.cos(a), z = rr * Math.sin(a), q = riv(x, z); pos.push(x, Math.min(raw(x, z), bed(q)), z); wet.push(1 - ss(q.w * 0.7, q.w * 1.9, q.d)); } }
  for (let i = 0; i < RINGS; i++) for (let j = 0; j < SEG; j++) { const a = i * (SEG + 1) + j, b = a + SEG + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const gd = new T.BufferGeometry(); gd.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); gd.setAttribute("aw", new T.Float32BufferAttribute(wet, 1)); gd.setIndex(idx); gd.computeVertexNormals();
  const dat = new T.Mesh(gd, mo(`varying vec3 vN;varying float vW;
  void main(){vec3 N=normalize(vN);float up=N.y;vec2 xz=vP.xz;float r=length(xz-vec2(0.,8.));
   float n=fbm(xz*.9),n2=vn(xz*13.),n3=vn(xz*55.);
   vec3 g1=lin(vec3(.14,.34,.07)),g2=lin(vec3(.30,.52,.11)),g3=lin(vec3(.50,.62,.16));
   vec3 alb=mix(g1,g2,smoothstep(.25,.75,n));alb=mix(alb,g3,smoothstep(.62,.9,fbm(xz*.25+4.))*.55);alb*=.80+.35*n3*.7+.2*n2;
   float fl=step(.982,vn(xz*9.))*smoothstep(.4,.6,n)*(1.-smoothstep(45.,80.,r));
   vec3 fc=mix(vec3(.95,.85,.25),vec3(.97,.97,1.),step(.5,vn(xz*9.+3.)));alb=mix(alb,lin(fc),fl*.9);
   float slope=1.-smoothstep(.22,.5,up);vec3 rock=lin(mix(vec3(.20,.20,.15),vec3(.33,.31,.24),fbm(xz*.4+vP.y*.3)));alb=mix(alb,rock,slope);
   float hh=vP.y;vec3 forest=lin(vec3(.11,.32,.07))*(.7+.6*vn(xz*3.));alb=mix(alb,forest,smoothstep(2.,9.,hh)*(1.-smoothstep(40.,62.,hh))*(1.-slope*.3));
   alb=mix(alb,rock*(.85+.3*n),smoothstep(46.,70.,hh));
   alb=mix(alb,alb*.4+lin(vec3(.06,.05,.04)),vW*.85);
   float dif=max(dot(N,huongNang()),0.);vec3 amb=mix(vec3(.15,.12,.08)*(1.-night),ambT(),up*.5+.5);
   gl_FragColor=xong(mu(alb*(sunC()*dif+amb)),1.);}`));
  dat.position.z = CZ; dat.frustumCulled = false; S.add(dat);
  // bóng nhà và cây vẫn đổ xuống đất
  const bong = new T.Mesh(new T.PlaneGeometry(64, 96), new T.ShadowMaterial({ opacity: 0.3 })); bong.rotation.x = -Math.PI / 2; bong.position.set(0, -0.022, 8); bong.receiveShadow = true; S.add(bong);

  // ----- sông và thác -----
  const wp = [], wuv = [], wf = [], wi = []; let ln = 0;
  for (let k = 0; k < NP; k++) {
    const p = pts[k], a = pts[Math.max(0, k - 1)], b = pts[Math.min(NP - 1, k + 1)], tx = b[0] - a[0], tz = b[1] - a[1], tl = Math.hypot(tx, tz) || 1, nx = -tz / tl, nz = tx / tl;
    if (k) ln += Math.hypot(p[0] - a[0], p[1] - a[1]);
    const doc = (i, j) => Math.abs(yw[j] - yw[i]) / Math.max(0.5, Math.hypot(pts[j][0] - pts[i][0], pts[j][1] - pts[i][1])), f = (k < NP - 1 && doc(k, k + 1) > 0.9) || (k && doc(k - 1, k) > 0.9) ? 1 : 0, w = wd[k] * 0.95;
    wp.push(p[0] + nx * w, yw[k] + 0.03, p[1] + nz * w, p[0] - nx * w, yw[k] + 0.03, p[1] - nz * w); wuv.push(-1, ln, 1, ln); wf.push(f, f);
    if (k < NP - 1) { const o = k * 2; wi.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
  }
  const gn = new T.BufferGeometry(); gn.setAttribute("position", new T.Float32BufferAttribute(wp, 3)); gn.setAttribute("uv", new T.Float32BufferAttribute(wuv, 2)); gn.setAttribute("aw", new T.Float32BufferAttribute(wf, 1)); gn.setIndex(wi); gn.computeVertexNormals();
  const nuoc = new T.Mesh(gn, mo(`varying vec2 vUV;varying float vW;uniform vec3 uWF;
  void main(){vec3 V=normalize(cameraPosition-vP);float edge=abs(vUV.x),fl=uT,vF=vW;
   vec2 rp=vec2(vUV.x*3.,vUV.y*.45-fl*(.7+vF*4.));float n1=vn(rp*2.),n2=vn(rp*5.+3.);
   vec3 wn=normalize(vec3((n1-.5)*.25+(n2-.5)*.12,1.,(vn(rp*2.+9.)-.5)*.25));
   float fr=pow(1.-max(dot(wn,V),0.),2.6);vec3 R=reflect(-V,wn);R.y=abs(R.y);
   vec3 skyc=lin(mix(skyH(),theo(vec3(.13,.38,.84),vec3(.09,.12,.38),vec3(.008,.012,.045)),smoothstep(0.,.7,R.y)));
   vec3 wc=mix(mix(lin(vec3(.02,.10,.13)),lin(vec3(.08,.26,.22)),smoothstep(.5,1.,edge)*.8),skyc*1.05,.3+.7*fr);
   wc+=sunC()*pow(max(dot(R,huongNang()),0.),180.)*(.6+.8*n2)+vec3(.5,.6,1.)*night*pow(max(dot(R,huongNang()),0.),60.)*.6;
   float foam=smoothstep(.76,1.,edge)*(.4+.6*vn(rp*9.));
   vec3 fcol=vec3(.9,.95,1.)*(.25+.75*dot(sunC(),vec3(.3))/3.)+ambT()*.9;
   if(vF>.5){float st=vn(vec2(vUV.x*22.,vUV.y*.8-fl*7.)),st2=vn(vec2(vUV.x*50.+3.,vUV.y*1.6-fl*11.));float w=smoothstep(.35,.75,st*.6+st2*.5);wc=mix(wc*1.4,fcol,w*.85+.2);foam=0.;}
   float pool=(1.-smoothstep(3.,14.,length(vP.xz-uWF.xz)))*(1.-step(.5,vF));foam+=pool*(.5+.5*vn(vP.xz*4.-fl));
   wc=mix(wc,fcol,clamp(foam,0.,1.)*.9);
   float al=(1.-smoothstep(.86,1.,edge)*.92)*(vF>.5?1.:mix(.75,.95,fr));
   gl_FragColor=xong(mu(wc),al);}`, { transparent: true, depthWrite: false }));
  nuoc.position.z = CZ; nuoc.frustumCulled = false; nuoc.onBeforeRender = () => { uni.uT.value = performance.now() / 1000; }; S.add(nuoc);

  // ----- cỏ và hoa dại đung đưa theo gió -----
  const the = new T.PlaneGeometry(1, 1); the.translate(0, 0.5, 0);
  const g2 = new T.InstancedBufferGeometry(), P0 = the.attributes.position.array, U0 = the.attributes.uv.array, P = [], U = [], I = [];
  for (const goc of [0, Math.PI / 2]) { const o = P.length / 3; for (let i = 0; i < 4; i++) { P.push(P0[i * 3] * Math.cos(goc), P0[i * 3 + 1], P0[i * 3] * Math.sin(goc)); U.push(U0[i * 2], U0[i * 2 + 1]); } for (const v of the.index.array) I.push(v + o); }
  g2.setAttribute("position", new T.Float32BufferAttribute(P, 3)); g2.setAttribute("uv", new T.Float32BufferAttribute(U, 2)); g2.setIndex(I);
  const N = NHE ? 3500 : 9000, ai = [], aj = []; let s = 7;
  const r_ = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const trong = (x, z) => (Math.abs(x) < 14.6 && z > -26.5 && z < 30.5) || Math.hypot(x, z - 32.7) < 10; // trong tường và ao
  while (ai.length < N * 4) {
    const x = (r_() - 0.5) * 80, z = -38 + r_() * 104; if (trong(x, z)) continue;
    const q = riv(x, z - CZ); if (q.d < q.w * 1.25) continue;
    const hoa = r_() < 0.08; ai.push(x, Math.min(raw(x, z - CZ), bed(q)) - 0.02, z, (hoa ? 0.28 : 0.34) * (0.6 + r_() * 0.8)); aj.push(r_() * 3.14, hoa ? 1 : 0, r_(), r_() * 6.28);
  }
  g2.setAttribute("aI", new T.InstancedBufferAttribute(new Float32Array(ai), 4)); g2.setAttribute("aJ", new T.InstancedBufferAttribute(new Float32Array(aj), 4)); g2.instanceCount = N;
  const co = new T.Mesh(g2, mo(`varying vec2 vUV;varying vec4 vJ;
  void main(){float y=vUV.y,x=vUV.x*2.-1.,a=0.;vec3 col;
   if(vJ.y<.5){for(int i=0;i<5;i++){float fi=float(i);float bx=(fi-2.)*.36+(h21(vec2(fi,vJ.z))-.5)*.2;float lean=(h21(vec2(fi+7.,vJ.z))-.5)*.7;float hh=.55+.45*h21(vec2(fi+3.,vJ.z));
     if(y<hh&&abs(x-bx-lean*y*y)<(1.-y/hh)*.15)a=1.;}
    col=mix(lin(vec3(.05,.22,.03)),lin(vec3(.42,.70,.15)),y)*(.8+.4*vJ.z);}
   else{float stem=step(abs(x),.05)*step(y,.72);vec2 t=vec2(x,(y-.8)*.9);float hd=1.-smoothstep(.17,.23,length(t));a=max(stem,hd);
    vec3 pc=vJ.z<.1?vec3(1.,.96,.9):(vJ.z<.84?vec3(1.,.82,.1):(vJ.z<.92?vec3(1.,.55,.72):vec3(.72,.58,1.)));
    col=mix(lin(vec3(.08,.32,.05)),lin(pc),hd);col=mix(col,lin(vec3(1.,.8,.2)),(1.-smoothstep(.04,.07,length(t)))*.8*hd);}
   if(a<.5)discard;
   gl_FragColor=xong(mu(col*(ambT()*1.4+sunC()*.5)*(.55+.45*y)),1.);}`, {
    vertexShader: `uniform float uT;attribute vec4 aI;attribute vec4 aJ;varying vec3 vP;varying vec2 vUV;varying vec4 vJ;
    void main(){float c=cos(aJ.x),s=sin(aJ.x);vec3 q=vec3(position.x*c-position.z*s,position.y,position.x*s+position.z*c)*aI.w;
     float sw=sin(uT*1.6+aI.x*.7+aI.z*.5+aJ.w)*.5+sin(uT*2.7+aI.z*1.1)*.3;q.x+=sw*.14*uv.y*uv.y*aI.w;q.z+=sw*.09*uv.y*uv.y*aI.w;
     vP=aI.xyz+q;vUV=uv;vJ=aJ;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}` }));
  co.frustumCulled = false; S.add(co);
}
