// TỆP SINH TỰ ĐỘNG bởi tools/tho/lay_cay3d.py từ mã Cây 3D. Đừng sửa tay.
/* eslint-disable */
export function shaderCay3d() { var SRC = {};
SRC.peVS = "#version 300 es\n" + "layout(location=0) in vec3 aP;layout(location=1) in vec3 aK;uniform mat4 uVP;uniform float uTime;uniform float uPx;uniform vec3 uCam;uniform vec3 uWind;uniform float uH;out vec3 vC;out float vA;out float vR;\n" +
  "void main(){float u=fract(uTime*.04*(.7+aK.y*.6)+aK.x);vec3 p=aP;p.y-=u*uH;\n" +
  " p.xz+=uWind.xz*u*55.*(.6+aK.y*.8)+vec2(sin(uTime*.9+aK.x*30.+u*9.),cos(uTime*.7+aK.x*21.+u*7.))*(1.2+u*2.5);\n" +
  " p.y+=sin(uTime*1.7+aK.x*40.)*.25;\n" +
  " gl_Position=uVP*vec4(p,1.);float d=length(uCam-p);gl_PointSize=clamp(uPx*(.7+.6*aK.y)*430./d,8.,70.);\n" +
  " vA=smoothstep(0.,.05,u)*(1.-smoothstep(.92,1.,u));vR=aK.x*6.28+uTime*(1.+aK.y);\n" +
  " vC=aK.z<.5?vec3(1.,.74,.82):(aK.z<.8?vec3(1.,.88,.92):vec3(1.,.62,.74));}\n";
  SRC.peFS = "#version 300 es\n" + "precision highp float;in vec3 vC;in float vA;in float vR;out vec4 o;uniform float uLum;\n" +
  "void main(){vec2 c=gl_PointCoord*2.-1.;float cs=cos(vR),sn=sin(vR);vec2 q=vec2(c.x*cs-c.y*sn,c.x*sn+c.y*cs);float e=length(vec2(q.x*.8,q.y*1.35));if(e>1.)discard;\n" +
  " float g=1.-e*e*.45;vec3 col=vC*(.78+.3*g)*uLum;o=vec4(col,.92*vA);}\n";
  SRC.bfVS = "#version 300 es\n" + "layout(location=0) in vec3 aL;layout(location=1) in vec2 aUV;layout(location=2) in float aT;layout(location=3) in vec3 aC;layout(location=4) in vec3 aK;\n" +
  "uniform mat4 uVP;uniform float uTime;out vec2 vUV;out float vT;out float vH;\n" +
  "vec3 pth(float t){return aC+vec3(cos(t)*aK.y+sin(t*2.3)*aK.y*.3,sin(t*1.7)*.9+sin(t*.6)*.6,sin(t*1.13+1.)*aK.y);}\n" +
  "void main(){float t=uTime*aK.z+aK.x*20.;vec3 p=pth(t);vec3 fw=pth(t+.06)-pth(t-.06);fw.y*=.35;fw=normalize(fw);\n" +
  " vec3 sd=normalize(cross(vec3(0.,1.,0.),fw));vec3 up=cross(fw,sd);\n" +
  " float a=(sin(uTime*13.+aK.x*30.)*.85+.25);vec3 L=aL;float sz=abs(L.z);\n" +
  " if(aT>.5){float zz=L.z*cos(a);L.y+=sz*sin(a);L.z=zz;}\n" +
  " vec3 w=p+(fw*L.x+up*L.y+sd*L.z)*2.1;vUV=aUV;vT=aT;vH=aK.x;gl_Position=uVP*vec4(w,1.);}\n";
  SRC.bfFS = "#version 300 es\n" + "precision highp float;in vec2 vUV;in float vT;in float vH;out vec4 o;uniform float uDay;\n" +
  "void main(){\n" +
  " if(vT<.5){o=vec4(vec3(.08,.06,.05)*(.5+.7*uDay),1.);return;}\n" +
  " float u=vUV.x,v=vUV.y;float fore=vT<1.5?1.:0.;\n" +
  " vec2 q=fore>.5?vec2((u-.48)/.52,(v-.55)/.5):vec2((u-.42)/.5,(v-.5)/.45);\n" +
  " float e=length(q);if(fore>.5)e=max(e,(v>.7?(u-.55)*0.:0.)+0.);\n" +
  " if(e>1.)discard;\n" +
  " float h=fract(vH*7.3);vec3 col=h<.25?vec3(1.,.5,.08):(h<.5?vec3(1.,.86,.2):(h<.75?vec3(.28,.55,1.):vec3(.97,.96,.92)));\n" +
  " vec3 col2=h<.25?vec3(.75,.12,.05):(h<.5?vec3(1.,.55,.1):(h<.75?vec3(.12,.2,.7):vec3(.75,.8,.9)));\n" +
  " col=mix(col,col2,smoothstep(.1,.9,e)*.6+.25*abs(sin(u*14.+v*3.))*(1.-e));\n" +
  " float ang=atan(q.y,q.x);float vein=smoothstep(.86,1.,abs(sin(ang*8.+u*3.)))*(1.-e*.5);col*=1.-.28*vein;\n float sc=fract(sin(dot(floor(vUV*64.),vec2(12.9,78.2)))*43758.5);col*=.84+.26*sc;\n col=mix(col,vec3(.07,.05,.045),smoothstep(.5,1.,e)*.8);col=mix(vec3(dot(col,vec3(.33))),col,.82);\n" +
  " float sp=smoothstep(.2,.11,length(q-vec2(.5,.62)*(fore>.5?1.:.8)))*step(.5,fore)+smoothstep(.15,.08,length(q-vec2(.4,-.2)))*(1.-fore);\n" +
  " col=mix(col,vec3(1.),sp*.85);\n" +
  " o=vec4(col*(.4+.5*uDay),1.);}\n";
  SRC.bdVS = "#version 300 es\n" + "layout(location=0) in vec4 aL;layout(location=1) in vec4 aI0;layout(location=2) in vec4 aI1;uniform mat4 uVP;uniform float uTime;out float vS;out float vB;\n" +
  "void main(){float a=aI0.w+aI0.z*uTime;float sg=sign(aI0.z);vec3 c=vec3(cos(a)*aI0.x,aI0.y+sin(uTime*.6+aI0.w*3.)*1.5,sin(a)*aI0.x);\n" +
  " vec3 fwd=normalize(vec3(-sin(a)*sg,0.,cos(a)*sg));vec3 rt=normalize(cross(fwd,vec3(0.,1.,0.)));\n" +
  " float ph=fract(sin(aI1.x*12.9+aI1.y*78.2)*43758.5)*6.28;float w=aL.w;float fs=sin(uTime*aI1.z+ph-w*1.3)*.5;\n" +
  " vec3 L=aL.xyz;L.y+=w*fs*1.1+w*w*.12;L.z*=cos(fs*w*.9);L.x-=w*w*.12*(1.-fs);\n" +
  " vec3 p=c+fwd*(L.x*aI1.w-aI1.x)+rt*(L.z*aI1.w+aI1.y)+vec3(0.,1.,0.)*(L.y*aI1.w+sin(uTime*aI1.z+ph)*.1*aI1.w);\n" +
  " vS=w;vB=aL.w<-.5?1.:0.;gl_Position=uVP*vec4(p,1.);}\n";
  SRC.bdFS = "#version 300 es\n" + "precision highp float;in float vS;in float vB;out vec4 o;uniform float uBr;\n" +
  "void main(){vec3 c=mix(vec3(.95,.95,.97),vec3(.10,.10,.13),smoothstep(.74,.94,vS));c=mix(c,vec3(.55,.52,.45),vB*.0);o=vec4(c*uBr,1.);}\n";
  return SRC; }
var V3 = { norm: function (a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; } };
var KF = [
    { h: 0, Z: [.008, .012, .045], M: [.02, .035, .10], H: [.05, .07, .16] },
    { h: 4.8, Z: [.01, .02, .07], M: [.05, .07, .18], H: [.14, .12, .26] },
    { h: 5.7, Z: [.10, .16, .42], M: [.48, .38, .58], H: [1, .58, .34] },
    { h: 7, Z: [.16, .36, .78], M: [.50, .64, .90], H: [.95, .82, .70] },
    { h: 10, Z: [.13, .38, .84], M: [.40, .65, .96], H: [.74, .86, .98] },
    { h: 14.5, Z: [.14, .37, .82], M: [.42, .64, .93], H: [.76, .86, .97] },
    { h: 16.8, Z: [.17, .33, .72], M: [.58, .62, .80], H: [.98, .84, .64] },
    { h: 18.1, Z: [.09, .12, .38], M: [.60, .34, .46], H: [1, .48, .20] },
    { h: 19, Z: [.03, .045, .16], M: [.20, .14, .30], H: [.55, .28, .30] },
    { h: 20.2, Z: [.01, .016, .06], M: [.03, .05, .13], H: [.09, .10, .22] },
    { h: 24, Z: [.008, .012, .045], M: [.02, .035, .10], H: [.05, .07, .16] }];
  function ss(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function kfAt(h, key) {
    for (var i = 0; i < KF.length - 1; i++) if (h >= KF[i].h && h <= KF[i + 1].h) { var t = (h - KF[i].h) / (KF[i + 1].h - KF[i].h), a = KF[i][key], b = KF[i + 1][key]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
    return KF[0][key];
  }
  function todCalc(h) {
    h = ((h % 24) + 24) % 24;
    var Z = kfAt(h, "Z"), M = kfAt(h, "M"), H = kfAt(h, "H"), tS = (h - 6) / 12, el = Math.sin(tS * Math.PI) * .3, az0 = 2.16 + (tS - .5) * 2.3, tM = h < 6 ? (h + 6) / 12 : (h - 18) / 12, elM = Math.sin(tM * Math.PI) * .3, azM = -1.9 + (tM - .5) * 2.3;
    var sd = V3.norm([Math.cos(el) * Math.cos(az0), Math.sin(el) * .9, Math.cos(el) * Math.sin(az0)]), md = V3.norm([Math.cos(elM) * Math.cos(azM), Math.sin(elM), Math.cos(elM) * Math.sin(azM)]), se = sd[1];
    var wS = ss(-.10, .10, se), k = ss(0, .45, se), sunRaw = [1, .52 + .43 * k, .25 + .61 * k], sI = 3.1 * ss(-.04, .25, se);
    var mI = ss(0, .3, md[1]) * (1 - wS), night = 1 - ss(-.14, .02, se);
    var Lc = [sunRaw[0] * sI + .09 * mI, sunRaw[1] * sI + .14 * mI, sunRaw[2] * sI + .30 * mI];
    var Ld = se > -.04 ? sd : md; Ld = V3.norm([Ld[0], Math.max(Ld[1], .22), Ld[2]]);
    var i, ambT = [], ambB = [], nA = [.012, .02, .05], cL = [], cD = [], dayL = [1, .55 + .44 * k, .35 + .61 * k], nL = [.12, .15, .26];
    for (i = 0; i < 3; i++) {
      ambT.push((M[i] * .7 + Z[i] * .3) * .62 + nA[i] * night);
      ambB.push([.15, .12, .08][i] * wS + [.015, .02, .04][i] * night);
      cL.push(dayL[i] * wS * (.35 + .65 * wS) + nL[i] * night);
      cD.push((M[i] * .45 + .10 + (i === 2 ? .02 : 0)) * wS + [.015, .022, .05][i] * (1 - wS));
    }
    var sg = ss(-.06, .2, se);
    return { Z: Z, M: M, H: H, sd: sd, md: md, Ld: Ld, Lc: Lc, ambT: ambT, ambB: ambB, haze: H, night: night, sunUp: ss(0, .12, se), sunG: [sunRaw[0] * sg, sunRaw[1] * sg, sunRaw[2] * sg], cL: cL, cD: cD, exp: 1 + 1.1 * night, wS: wS };
  }
  export { todCalc };
export function troiCay3d() { var SKYFN = "uniform vec3 uSkyZ;uniform vec3 uSkyM;uniform vec3 uSkyH;uniform vec3 uSunD;uniform vec3 uMoonD;uniform vec3 uSunG;uniform float uNight;uniform float uSunUp;\n" +
  "vec3 skyBase(vec3 d){float y=d.y;vec3 c=mix(uSkyH,uSkyM,smoothstep(0.,.22,y));c=mix(c,uSkyZ,smoothstep(.15,.9,y));float s=max(dot(d,uSunD),0.);c+=uSunG*(pow(s,5.)*.20+pow(s,40.)*.45);float m=max(dot(d,uMoonD),0.);c+=vec3(.5,.6,.9)*uNight*(pow(m,30.)*.16+pow(m,500.)*.6);return c;}\n";
  var SRC = {};
SRC.skyFS = "#version 300 es\nprecision highp float;\n" + SKYFN + "in vec2 vUv;out vec4 o;uniform vec3 uR;uniform vec3 uU;uniform vec3 uF;uniform float uTh;uniform float uAsp;uniform float uTime;uniform vec3 uHaze;uniform vec3 uCloudL;uniform vec3 uCloudD;\n" +
  "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n" +
  "float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}\n" +
  "float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}\n" +
  "float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}\n" +
  "void main(){\n" +
  " vec3 d=normalize(uF+uR*vUv.x*uTh*uAsp+uU*vUv.y*uTh);float y=d.y;\n" +
  " vec3 c=skyBase(d);\n" +
  " c=mix(c,uHaze,(1.-smoothstep(0.,.20,abs(y)))*.5);\n" +
  " c=mix(c,uHaze,clamp(-y/.08,0.,1.));\n" +
  " float nt=uNight*smoothstep(-.02,.14,y);\n" +
  " if(nt>.01){\n" +
  "  vec3 q=d*170.;vec3 id=floor(q);vec3 f=fract(q)-.5;float r=h3(id);\n" +
  "  vec3 jit=(vec3(h3(id+1.),h3(id+2.),h3(id+3.))-.5)*.5;\n" +
  "  float st=step(.962,r)*smoothstep(.2,.0,length(f-jit))*(.75+.25*sin(uTime*2.+r*90.))*(.45+.9*h3(id+7.));\n" +
  "  vec3 q2=d*62.;vec3 id2=floor(q2);vec3 f2=fract(q2)-.5;float r2=h3(id2+11.);\n" +
  "  float st2=step(.984,r2)*smoothstep(.32,.0,length(f2))*(.6+.4*sin(uTime*1.3+r2*50.));\n" +
  "  vec3 gN=normalize(vec3(.32,.78,.54));vec3 t1=normalize(cross(gN,vec3(0.,1.,0.)));vec3 t2=cross(gN,t1);\n" +
  "  float lat=dot(d,gN);vec2 gp=vec2(dot(d,t1),dot(d,t2));\n" +
  "  float band=exp(-lat*lat/.02);float core=exp(-lat*lat/.0045)*(.45+.55*smoothstep(-.2,.8,gp.x));\n" +
  "  float cl=fbm(gp*5.+lat*11.)*1.1+fbm(gp*14.+lat*30.+4.)*.4;\n" +
  "  float dust=smoothstep(.52,.72,fbm(gp*7.+lat*24.+9.))*band;\n" +
  "  vec3 mw=mix(vec3(.28,.36,.78),vec3(1.,.82,.62),core)*(band*(.22+.95*cl)*.95)*(1.-dust*.8);\n" +
  "  float fine=step(.94-band*cl*.08,h3(floor(d*430.)))*band*.5;\n" +
  "  c+=(vec3(.85,.9,1.)*(st*1.7+st2*1.2)+mw+vec3(.9,.92,1.)*fine)*nt;\n" +
  "  for(int i=0;i<7;i++){\n" +
  "   float fi=float(i);float P=1.9+fi*.9;float ph=uTime/P+fi*.381;float cyc=floor(ph);float tt=fract(ph)*P/.75;\n" +
  "   if(tt<1.){\n" +
  "    float r1=h(vec2(cyc,fi*7.3)),r2=h(vec2(cyc+3.1,fi*5.1)),r3=h(vec2(cyc+7.7,fi*2.9));\n" +
  "    vec3 s0=normalize(vec3(r1*2.-1.,.1+r2*.5,r3*2.-1.));\n" +
  "    vec3 vd=normalize(vec3(.62,-.3,.35)+(vec3(r2,r3,r1)-.5)*.14);vd=normalize(vd-s0*dot(vd,s0));\n" +
  "    float ln=.36+.22*r1;\n" +
  "    vec3 hd=normalize(s0+vd*ln*tt);vec3 tl=normalize(s0+vd*max(0.,ln*tt-.22-.1*r2));\n" +
  "    vec3 ab=tl-hd;float tp=clamp(dot(d-hd,ab)/max(dot(ab,ab),1e-6),0.,1.);\n" +
  "    float dd=length(d-(hd+ab*tp));\n" +
  "    float br=(smoothstep(.0042,0.,dd)+smoothstep(.016,0.,dd)*.22)*pow(1.-tp,1.5)+smoothstep(.014,0.,length(d-hd))*.7;\n" +
  "    br*=smoothstep(0.,.1,tt)*smoothstep(1.,.65,tt);\n" +
  "    c+=vec3(.92,.96,1.)*br*2.1*nt;\n" +
  "   }\n" +
  "  }\n" +
  " }\n" +
  " float sd=dot(d,uSunD);\n" +
  " if(uSunUp>.001&&y>-.02){\n" +
  "  c+=uSunG*smoothstep(.99955,.9998,sd)*7.;\n" +
  "  vec3 sax=normalize(cross(uSunD,vec3(0.,1.,0.)));vec3 say=cross(uSunD,sax);float ang=atan(dot(d,say),dot(d,sax));\n" +
  "  float rays=(.5+.5*vn(vec2(ang*7.,uTime*.05)))*(.5+.5*vn(vec2(ang*19.+3.,-uTime*.03)));\n" +
  "  c+=uSunG*pow(max(sd,0.),10.)*rays*.45*uSunUp;\n" +
  " }\n" +
  " float md=dot(d,uMoonD);\n" +
  " if(uNight>.01&&md>.9992){\n" +
  "  vec3 ax=normalize(cross(uMoonD,vec3(0.,1.,0.)));vec3 ay=cross(ax,uMoonD);vec2 q=vec2(dot(d,ax),dot(d,ay))/.0369;float rr=length(q);\n" +
  "  float cr=fbm(q*3.+4.)*.6+fbm(q*8.)*.25;float maria=smoothstep(.42,.6,fbm(q*1.6+2.));\n" +
  "  vec3 mc=mix(vec3(.88,.9,.96),vec3(.45,.5,.6),maria*.55)*(.85+.3*cr);\n" +
  "  c=mix(c,mc*2.4,(1.-smoothstep(.96,1.,rr))*uNight*smoothstep(-.03,.03,y));\n" +
  " }\n" +
  " if(y>-.03){\n" +
  "  vec2 cp=d.xz/(max(y,0.)+.2)*1.25+vec2(uTime*.010,uTime*.004);\n" +
  "  float cl=fbm(cp*1.4)*1.1+fbm(cp*3.3+7.)*.3;\n" +
  "  float cov=smoothstep(.50,.78,cl)*smoothstep(.0,.06,y)*(1.-smoothstep(.7,1.,y)*.5);\n" +
  "  vec2 so=normalize(uSunD.xz+vec2(1e-4))*.20;\n" +
  "  float cl2=fbm((cp+so)*1.4)*1.1+fbm((cp+so)*3.3+7.)*.3;\n" +
  "  float lt=clamp((cl-cl2)*5.+.55,0.,1.);float thick=smoothstep(.55,.95,cl);\n" +
  "  vec3 cc=mix(uCloudD,uCloudL,lt*(1.-thick*.5));\n" +
  "  cc+=uSunG*pow(max(sd,0.),6.)*.40*(1.-thick*.6)*uSunUp;\n" +
  "  cc+=vec3(.35,.42,.65)*uNight*pow(max(md,0.),8.)*.7;\n" +
  "  c=mix(c,cc,cov*.93);\n" +
  " }\n" +
  " o=vec4(pow(c,vec3(.95)),1.);\n" +
  "}\n";
   return SRC.skyFS; }
  function rnd(seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return (s % 100000) / 100000; }; }
function leafAtlas() {
    var c = document.createElement("canvas"); c.width = c.height = 512; var x = c.getContext("2d"), r = rnd(7);
    for (var v = 0; v < 4; v++) {
      var ox = (v % 2) * 256, oy = Math.floor(v / 2) * 256; x.save(); x.translate(ox + 128, oy + 128);
      var w = 82 + r() * 14, L = 112 + r() * 10, bend = (r() - .5) * 18;
      x.beginPath(); x.moveTo(0, L); x.bezierCurveTo(w * 1.15 + bend, L * .55, w * 1.0 + bend, -L * .35, bend * .5, -L); x.bezierCurveTo(-w * 1.0 + bend, -L * .35, -w * 1.15 + bend, L * .55, 0, L); x.closePath();
      var g = x.createLinearGradient(-w, 0, w, 0); g.addColorStop(0, "#9a9a9a"); g.addColorStop(.5, "#fafafa"); g.addColorStop(1, "#bdbdbd"); x.fillStyle = g; x.fill();
      x.clip(); x.lineCap = "round"; x.strokeStyle = "rgba(60,60,60,.85)"; x.lineWidth = 5; x.beginPath(); x.moveTo(0, L); x.quadraticCurveTo(bend * .6, 0, bend * .5, -L * .98); x.stroke();
      x.lineWidth = 2.2; x.strokeStyle = "rgba(70,70,70,.55)";
      for (var i = 0; i < 9; i++) { var t = i / 9, yy = L - t * L * 1.8, xx = bend * (.5 - Math.abs(yy / L) * .0); x.beginPath(); x.moveTo(xx * .4, yy); x.quadraticCurveTo(w * .5, yy - 16, w * 1.05, yy - 54); x.stroke(); x.beginPath(); x.moveTo(xx * .4, yy); x.quadraticCurveTo(-w * .5, yy - 16, -w * 1.05, yy - 54); x.stroke(); }
      x.restore();
    }
    return c;
  }

  export { leafAtlas };
export function hinhCay3d(gl, vbo, attr, M, B, TR, rtT) {
    var pe = [], rpe = rnd(31337), topY = B.maxD * B.dy + 3; M.peH = topY - B.gy + 2; var nPe = 302;
    for (var pI2 = 0; pI2 < nPe; pI2++) { var pa2 = rpe() * 6.283, pr2 = Math.sqrt(rpe()) * (B.R * 1.2 + 3); pe.push(Math.cos(pa2) * pr2, B.gy + (topY - B.gy) * (.45 + .55 * rpe()), Math.sin(pa2) * pr2, rpe(), rpe(), rpe()); }
    M.pe = { vao: gl.createVertexArray(), n: nPe }; gl.bindVertexArray(M.pe.vao); vbo(new Float32Array(pe)); attr(0, 3, 6, 0); attr(1, 3, 6, 3);
    // bướm
    var nBf = 20, bf = [], rbf = rnd(555); for (var bI2 = 0; bI2 < nBf; bI2++) { var ba2 = rbf() * 6.283, br2 = rtT * 1.8 + rbf() * (B.R * 1.0 + 6), bx2 = Math.cos(ba2) * br2, bz2 = Math.sin(ba2) * br2; bf.push(bx2, TR.hAt(bx2, bz2) + 1.5 + rbf() * 2.2, bz2, rbf(), 2.5 + rbf() * 4, .4 + rbf() * .35); }
    var bw = [];
    function bq(x0, x1, z0, z1, t, sg) { var A = [[x0, 0, z0, 0, 0], [x1, 0, z0, 0, 1], [x1, 0, z1, 1, 1], [x0, 0, z1, 1, 0]]; [0, 1, 2, 0, 2, 3].forEach(function (k) { var q = A[k]; bw.push(q[0], q[1], q[2], q[3], q[4], t); }); }
    [1, -1].forEach(function (sg) { bq(-.12, .5, 0, sg * .82, 1, sg); bq(-.55, .02, 0, sg * .62, 2, sg); });
    [[.0, 0, 0, 0, 0, 0], [.4, 0, 0, 0, 0, 0], [.2, .05, 0, 0, 0, 0]].forEach(function (v) { bw.push.apply(bw, v); });
    [[-.5, .0, 0], [.4, 0, .0], [-.05, .0, .05]].forEach(function (v) { bw.push(v[0], v[1] + .02, v[2], 0, 0, 0); });
    M.bfN = bw.length / 6;
    M.bf = { vao: gl.createVertexArray(), n: nBf }; gl.bindVertexArray(M.bf.vao); vbo(new Float32Array(bw)); attr(0, 3, 6, 0); attr(1, 2, 6, 3); attr(2, 1, 6, 5); vbo(new Float32Array(bf)); attr(3, 3, 6, 0, 1); attr(4, 3, 6, 3, 1);
    // chim (thân thoi + cánh thon, đuôi)
    var bm = [];
    function bt(a, b, c) { [a, b, c].forEach(function (q) { bm.push(q[0], q[1], q[2], q[3] === undefined ? 0 : q[3]); }); }
    var bN = [.55, 0, 0], bTl = [-.5, 0, 0], bU = [0, .09, 0], bD = [0, -.08, 0], bR = [0, 0, .08], bL = [0, 0, -.08];
    bt(bN, bU, bR); bt(bN, bR, bD); bt(bN, bD, bL); bt(bN, bL, bU); bt(bTl, bR, bU); bt(bTl, bD, bR); bt(bTl, bL, bD); bt(bTl, bU, bL);
    bt([-.42, 0, 0], [-.9, 0, .11], [-.9, 0, -.11]);
    [1, -1].forEach(function (sg) {
      for (var sI = 0; sI < 5; sI++) {
        var s0 = sI / 5, s1 = (sI + 1) / 5;
        function Lp(t) { return [.22 - .24 * t, 0, sg * (.07 + t * .95), t]; }
        function Tp(t) { return [-.24 + .06 * t - .1 * Math.sin(t * 3.14) * .5, 0, sg * (.07 + t * .95), t]; }
        if (sg > 0) { bt(Lp(s0), Tp(s0), Lp(s1)); bt(Tp(s0), Tp(s1), Lp(s1)); } else { bt(Lp(s0), Lp(s1), Tp(s0)); bt(Tp(s0), Lp(s1), Tp(s1)); }
      }
    });
    M.bdN = bm.length / 4;
    var bdi = [];
    [[48, 26, .16, 0, 6, 1.5], [70, 36, -.11, 2.2, 4, 1.7], [30, 18, .24, 4, 4, 1.2], [58, 23, -.13, 5.1, 5, 1.4]].forEach(function (fk) {
      for (var bi = 0; bi < fk[4]; bi++) { var row = Math.ceil(bi / 2), sd = bi % 2 ? 1 : -1; bdi.push(fk[0], fk[1], fk[2], fk[3], bi ? row * 3.4 * fk[5] : 0, bi ? sd * row * 3.8 * fk[5] : 0, 5.5 + (bi % 3) * .8, fk[5]); }
    });
    M.bd = { vao: gl.createVertexArray(), n: bdi.length / 8 }; gl.bindVertexArray(M.bd.vao);
    vbo(new Float32Array(bm)); attr(0, 4, 4, 0);
    vbo(new Float32Array(bdi)); attr(1, 4, 8, 0, 1); attr(2, 4, 8, 4, 1);
}
export function tiengCay3d(G, SND, TD) {
    function sndBuild() {
      var A = G.AudioContext || G.webkitAudioContext; if (!A) return false; var ac = SND.ac = new A(), sr = ac.sampleRate, i, l = 0;
      var brown = ac.createBuffer(1, sr * 3, sr), bd = brown.getChannelData(0), white = ac.createBuffer(1, sr * 3, sr), wd = white.getChannelData(0);
      for (i = 0; i < bd.length; i++) { var w = Math.random() * 2 - 1; wd[i] = w; l = (l + .02 * w) / 1.02; bd[i] = l * 3.5; }
      function src(b) { var n = ac.createBufferSource(); n.buffer = b; n.loop = true; n.start(); return n; }
      function filt(t, f, q) { var x = ac.createBiquadFilter(); x.type = t; x.frequency.value = f; x.Q.value = q || .7; return x; }
      function gain(v) { var g = ac.createGain(); g.gain.value = v; return g; }
      function lfo(f, depth, target) { var o = ac.createOscillator(), g = gain(depth); o.frequency.value = f; o.connect(g); g.connect(target); o.start(); }
      SND.m = gain(0); SND.m.connect(ac.destination); var rh = filt("highpass", 900, .5), rl = filt("lowpass", 6500, .4); SND.rg = gain(0); src(white).connect(rh); rh.connect(rl); rl.connect(SND.rg); SND.rg.connect(SND.m);
      var dg = SND.dg = gain(0); dg.connect(SND.m); var ng = SND.ng = gain(0); ng.connect(SND.m);
      // suối róc rách: nền nước êm (nhiễu nâu lọc thấp) + nhiều bọt nước nhỏ rơi lách tách
      var f1 = filt("lowpass", 650, .3), hp = filt("highpass", 120, .5), g1 = gain(.22); src(brown).connect(f1); f1.connect(hp); hp.connect(g1); g1.connect(dg); lfo(.19, .05, g1.gain);
      var f3 = filt("lowpass", 2400, .2), g3 = gain(.012); src(white).connect(f3); f3.connect(g3); g3.connect(dg); lfo(.31, .005, g3.gain);
      // dế: vài giọng thưa, mỗi lần kêu vài tiếng "rit-rit" mềm, cách quãng không đều
      var cb = filt("bandpass", 4300, 1.1), cm = gain(1), dl = ac.createDelay(.5), fb = gain(.28), dlp = filt("lowpass", 3800, .5), dw = gain(.45);
      cb.connect(cm); cm.connect(ng); cb.connect(dl); dl.delayTime.value = .17; dl.connect(dlp); dlp.connect(fb); fb.connect(dl); dlp.connect(dw); dw.connect(ng);
      SND.cr = [3800, 4100, 4400, 4700, 5000, 4250].map(function (fq) { var o = ac.createOscillator(), g = gain(0); o.type = "square"; o.frequency.value = fq; o.connect(g); g.connect(cb); o.start(); lfo(.5 + Math.random() * .6, fq * .006, o.frequency); return { g: g.gain, o: o.frequency, t: ac.currentTime + Math.random() * 6, f: fq }; });
      return true;
    }
    function sndSched() {
      var ac = SND.ac; if (!ac || ac.state !== "running") return; var now0 = ac.currentTime;
      if (SND.bt < now0) SND.bt = now0;
      while (SND.bt < now0 + 2.2) {
        var bt = SND.bt, o = ac.createOscillator(), g = ac.createGain(), f0 = 380 + Math.random() * 900, dur = .03 + Math.random() * .05;
        o.type = "sine"; o.frequency.setValueAtTime(f0, bt); o.frequency.exponentialRampToValueAtTime(f0 * (1.6 + Math.random() * .9), bt + dur);
        g.gain.setValueAtTime(0, bt); g.gain.linearRampToValueAtTime(.02 + Math.random() * .035, bt + .006); g.gain.exponentialRampToValueAtTime(.0004, bt + dur + .03);
        o.connect(g); g.connect(SND.dg); o.start(bt); o.stop(bt + dur + .05); SND.bt = bt + .08 + Math.random() * .34;
      }
      SND.cr.forEach(function (v) {
        while (v.t < now0 + 2.4) {
          if (v.t < now0) v.t = now0;
          var t = v.t, calls = 1 + (Math.random() * 3 | 0), c, k, base = v.f * (.98 + Math.random() * .04), amp = .004 + Math.random() * .006;
          for (c = 0; c < calls; c++) {
            var np = 4 + (Math.random() * 3 | 0);
            for (k = 0; k < np; k++) { v.o.setValueAtTime(base, t); v.g.setValueAtTime(0, t); v.g.linearRampToValueAtTime(amp, t + .009); v.g.linearRampToValueAtTime(amp * .35, t + .016); v.g.linearRampToValueAtTime(0, t + .024); t += .031; }
            t += .22 + Math.random() * .08;
          }
          v.g.setValueAtTime(0, t); v.t = t + 1.5 + Math.random() * 4.5;
        }
      });
    }
    function sndLevel() {
      var ac = SND.ac; if (!ac) return; var n = TD.night, tc = ac.currentTime;
      SND.m.gain.setTargetAtTime(SND.on ? .55 : 0, tc, .35); SND.rg.gain.setTargetAtTime(SND.rain ? .16 : 0, tc, .6); SND.dg.gain.setTargetAtTime(Math.pow(1 - n, 1.3) * 2, tc, .8); SND.ng.gain.setTargetAtTime(Math.pow(n, 1.3) * 3.2, tc, .8);
    }
    function sndOn(on) {
      SND.on = !!on;
      if (on) { try { if (!SND.ac && !sndBuild()) return; if (SND.ac.state === "suspended") SND.ac.resume(); if (!SND.tm) SND.tm = G.setInterval(sndSched, 500); sndSched(); sndLevel(); } catch (er) { if (G.console) console.warn("âm thanh lỗi", er); } }
      else if (SND.ac) sndLevel();
    }
    function sndStop() { SND.on = false; if (SND.tm) { G.clearInterval(SND.tm); SND.tm = 0; } if (SND.ac) { try { SND.ac.close(); } catch (er) {} SND.ac = null; } }
    return { sndOn: sndOn, sndLevel: sndLevel, sndStop: sndStop };
}
export function muaCay3d(G, ST, SC) {
  var WXS = ["clear", "rain", "fog"], WXI = ["🌤️", "🌧️", "🌫️"], wxRaf = 0;
  function wxStop() { if (wxRaf) cancelAnimationFrame(wxRaf); wxRaf = 0; var o = document.getElementById("c3-wxc"); if (o) o.remove(); var f = document.getElementById("c3-fog"); if (f) f.remove(); }
  function wxApply(k) {
    wxStop(); ST.wx = k; if (SC && SC.rain) SC.rain(k === "rain"); var w = document.getElementById("c3-wrap"); if (!w || k === "clear") return;
    if (k === "fog") { var f = document.createElement("div"); f.id = "c3-fog"; f.className = "c3-fog"; w.appendChild(f); return; }
    var cvx = document.createElement("canvas"); cvx.id = "c3-wxc"; cvx.className = "c3-wxc"; w.appendChild(cvx); var cx = cvx.getContext("2d"), dr = [], i; for (i = 0; i < 220; i++) dr.push([Math.random(), Math.random(), .6 + Math.random() * .8]);
    (function loop(ts) { if (!cvx.isConnected) return; var W = cvx.clientWidth, H = cvx.clientHeight, dp = Math.min(2, G.devicePixelRatio || 1); if (cvx.width !== W * dp) { cvx.width = W * dp; cvx.height = H * dp; } cx.setTransform(dp, 0, 0, dp, 0, 0); cx.clearRect(0, 0, W, H); cx.fillStyle = "rgba(40,55,75,.18)"; cx.fillRect(0, 0, W, H); cx.strokeStyle = "rgba(215,228,245,.5)"; cx.lineWidth = 1; cx.beginPath(); var t = ts / 1000; dr.forEach(function (r) { var x = ((r[0] * W - t * 80 * r[2]) % W + W) % W, y = (r[1] * H + t * 560 * r[2]) % H; cx.moveTo(x, y); cx.lineTo(x - 5, y + 15 * r[2]); }); cx.stroke(); wxRaf = requestAnimationFrame(loop); })(performance.now());
  }
  return { wxApply: wxApply, wxStop: wxStop, WXS: WXS, WXI: WXI };
}
export function todFmt(h) { h = ((h % 24) + 24) % 24; var hh = Math.floor(h), mm = Math.floor((h - hh) * 60); return (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm; }
export function thanhGio(T3, todNow, sndPref) { return '<div class="c3-tod" id="c3-tod-w"><button type="button" class="c3-todp" id="c3-todp" data-act="c3-todp" aria-label="' + T3("Chạy ngày đêm", "Day-night cycle", "昼夜循环") + '">▶</button><button type="button" class="c3-todp" id="c3-wx" data-act="c3-wx" aria-label="' + T3("Thời tiết", "Weather", "天气") + '" title="' + T3("Thời tiết", "Weather", "天气") + '">🌤️</button><button type="button" class="c3-todp" id="c3-snd" data-act="c3-snd" aria-label="' + T3("Âm thanh thiên nhiên", "Nature sounds", "自然声音") + '" title="' + T3("Âm thanh: thác, suối, dế", "Waterfall, stream, crickets", "瀑布、溪流、蟋蟀") + '">' + (sndPref() ? "🔊" : "🔇") + '</button><div class="c3-todr"><input type="range" id="c3-tod" min="0" max="24" step="0.02" value="' + todNow() + '" aria-label="' + T3("Thời gian trong ngày", "Time of day", "时间") + '"><div class="c3-todi"><span>🌙</span><span>🌅</span><span>☀️</span><span>🌇</span><span>🌙</span></div></div><b id="c3-tod-t">' + todFmt(todNow()) + '</b></div>'; }
export const CSS_CAY3D = '.c3-tod{position:absolute;left:10px;right:10px;bottom:10px;display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:16px;background:rgba(16,10,24,.62);border:1px solid rgba(255,214,120,.32);color:#fbeed0;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);z-index:3}\n.c3-todp{flex:none;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,214,120,.45);background:rgba(20,10,22,.7);color:#f5e3b8;font-size:1rem;cursor:pointer}\n.c3-todr{flex:1;min-width:0;position:relative}\n.c3-todi{display:flex;justify-content:space-between;font-size:.8rem;margin-top:2px;opacity:.9;line-height:1}\n#c3-tod{-webkit-appearance:none;appearance:none;width:100%;height:12px;border-radius:8px;border:1px solid rgba(255,255,255,.25);outline:none;margin:0;background:linear-gradient(90deg,#070a22 0%,#0b1233 14%,#e89452 25%,#7cc6ff 37%,#9fd8ff 50%,#9fd0f0 62%,#f0a05a 72%,#b6475a 78%,#0b1233 87%,#070a22 100%)}\n#c3-tod::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7d8,#f3c35a 60%,#b9801a);border:2px solid #fff3c4;box-shadow:0 2px 8px rgba(0,0,0,.55);cursor:grab}\n#c3-tod::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7d8,#f3c35a 60%,#b9801a);border:2px solid #fff3c4;cursor:grab}\n.c3-tod b{flex:none;font-variant-numeric:tabular-nums;min-width:3.2em;text-align:right;color:#ffe39a}\n.c3-wxc{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}\n.c3-fog{position:absolute;inset:0;pointer-events:none;z-index:3;background:linear-gradient(180deg,rgba(225,232,236,.5),rgba(225,232,236,.28) 55%,rgba(225,232,236,.4));animation:c3fog 14s ease-in-out infinite alternate}\n@keyframes c3fog{from{opacity:.75;transform:translateX(-1.5%)}to{opacity:1;transform:translateX(1.5%)}}';
