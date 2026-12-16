  // ======================= WebGL2: cây cổ thụ thật =======================
  var V3 = {
    sub: function (a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; },
    add: function (a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; },
    mul: function (a, k) { return [a[0] * k, a[1] * k, a[2] * k]; },
    dot: function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; },
    cross: function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; },
    len: function (a) { return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]); },
    norm: function (a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
    lerp: function (a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  };
  var M4 = {
    persp: function (f, a, n, fr) { var t = 1 / Math.tan(f / 2), o = new Float32Array(16); o[0] = t / a; o[5] = t; o[10] = (fr + n) / (n - fr); o[11] = -1; o[14] = 2 * fr * n / (n - fr); return o; },
    ortho: function (l, r, b, t, n, f) { var o = new Float32Array(16); o[0] = 2 / (r - l); o[5] = 2 / (t - b); o[10] = -2 / (f - n); o[12] = -(r + l) / (r - l); o[13] = -(t + b) / (t - b); o[14] = -(f + n) / (f - n); o[15] = 1; return o; },
    look: function (e, c, u) {
      var z = V3.norm(V3.sub(e, c)), x = V3.norm(V3.cross(u, z)), y = V3.cross(z, x);
      return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V3.dot(x, e), -V3.dot(y, e), -V3.dot(z, e), 1]);
    },
    mul: function (a, b) { var o = new Float32Array(16); for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) { var s = 0; for (var k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; }
  };
  function rnd(seed) { var s = seed >>> 0 || 1; return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return (s % 100000) / 100000; }; }

  var GLSL_COMMON = "#version 300 es\nprecision highp float;\nprecision highp sampler2DShadow;\n" +
  "uniform vec3 uCam; uniform vec3 uL; uniform float uTime; uniform float uDim; uniform vec3 uFogC; uniform vec2 uFogR; uniform mat4 uLVP; uniform float uShN; uniform sampler2DShadow uSh;\n" +
  "float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n" +
  "float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}\n" +
  "float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}\n" +
  "float shadowAt(vec3 wp,vec3 n){vec4 lp=uLVP*vec4(wp+n*.05,1.);vec3 c=lp.xyz/lp.w*.5+.5;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.)return 1.;float s=0.;float tx=1./uShN;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(uSh,vec3(c.xy+vec2(float(i),float(j))*tx*1.3,c.z-.0015));return s/9.;}\n" +
  "vec3 lin(vec3 c){return pow(c,vec3(2.2));}\n" +
  "vec3 shade(vec3 alb,vec3 N,vec3 wp,float sh,float ao,float spec,float tr){vec3 V=normalize(uCam-wp);vec3 L=normalize(uL);float nl=dot(N,L);float dif=max(nl,0.);vec3 sun=vec3(1.0,.80,.55)*2.6;vec3 sky=mix(vec3(.16,.11,.07),vec3(.20,.30,.46),N.y*.5+.5)*1.1;vec3 H=normalize(L+V);float sp=pow(max(dot(N,H),0.),42.)*spec;float back=max(-nl,0.)*tr;vec3 col=alb*(sun*dif*sh+sky*ao+vec3(1.,.7,.3)*back*sh*1.1)+sun*sp*sh*.55;float rim=pow(1.-max(dot(N,V),0.),3.);col+=vec3(1.,.72,.38)*rim*.16*ao*(.3+.7*sh);return col;}\n" +
  "vec3 fin(vec3 c,vec3 wp){float d=length(uCam-wp);float f=smoothstep(uFogR.x,uFogR.y,d);c=mix(c,lin(uFogC),f*.55);c=vec3(1.)-exp(-c*1.05);return pow(c,vec3(1./2.2));}\n";

  var SRC = {};
  SRC.barkVS = "#version 300 es\nlayout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aUV;layout(location=3) in float aG;uniform mat4 uVP;out vec3 vP;out vec3 vN;out vec2 vUV;out float vG;void main(){vP=aP;vN=aN;vUV=aUV;vG=aG;gl_Position=uVP*vec4(aP,1.);}";
  SRC.barkFS = GLSL_COMMON + "in vec3 vP;in vec3 vN;in vec2 vUV;in float vG;out vec4 o;uniform float uGy;\n" +
  "void main(){\n" +
  " vec2 q=vec2(vUV.x*15.,vUV.y*.9);float w=fbm(vec2(vUV.x*6.,vUV.y*.5)+3.1);\n" +
  " float fur=1.-abs(2.*vn(vec2(vUV.x*15.+w*3.,vUV.y*.8+w))-1.);fur=pow(fur,.8);\n" +
  " float fine=vn(vec2(vUV.x*26.,vUV.y*3.))*.5+vn(vec2(vUV.x*12.+5.,vUV.y*1.5))*.5;\n" +
  " float mac=fbm(vec2(vUV.x*4.+2.,vUV.y*.35));float plate=smoothstep(.35,.65,vn(vec2(vUV.x*9.+w*2.,vUV.y*1.1+mac*2.)));\n" +
  " float h=fur*.55+fine*.2+plate*.25;h*=.75+.5*mac;\n" +
  " vec3 dpx=dFdx(vP),dpy=dFdy(vP);vec3 N=normalize(vN);float hx=dFdx(h),hy=dFdy(h);vec3 R1=cross(dpy,N),R2=cross(N,dpx);float det=dot(dpx,R1);vec3 grad=sign(det)*(hx*R1+hy*R2);N=normalize(abs(det)*N-.7*grad);\n" +
  " vec3 crev=lin(vec3(.07,.05,.04)),ridge=lin(vec3(.55,.47,.38)),mid=lin(vec3(.27,.20,.15));\n" +
  " vec3 alb=mix(crev,mix(mid,ridge,smoothstep(.45,.95,h)),smoothstep(.1,.6,h));\n" +
  " float mossN=fbm(vP.xz*2.2+vP.y*1.3);float moss=smoothstep(.45,.7,mossN)*smoothstep(.2,.95,vN.y+.25)*(1.-smoothstep(1.2,5.,vP.y-uGy));\n" +
  " alb=mix(alb,lin(vec3(.60,.60,.55)),smoothstep(.55,.85,h)*.22*(1.-moss));alb=mix(alb,lin(vec3(.20,.33,.12)),moss*.85);float lich=smoothstep(.72,.8,vn(vP.xz*9.+vP.y*4.));alb=mix(alb,lin(vec3(.62,.66,.45)),lich*.35);\n" +
  " float ao=mix(.35,1.,smoothstep(0.,.65,h))*(.55+.45*smoothstep(uGy,uGy+3.,vP.y));\n" +
  " float sh=shadowAt(vP,N);vec3 col=shade(alb,N,vP,sh,ao,.16,0.);\n" +
  " float gl=clamp(vG,0.,1.);if(uDim>0.){float lu=dot(col,vec3(.3,.5,.2));col=mix(col,vec3(lu)*.55,uDim*(1.-gl));}\n" +
  " if(gl>0.){float pu=.5+.5*sin(vUV.y*5.-uTime*3.2);col=mix(col,vec3(1.5,.95,.25)*(.6+.5*pu),gl*.3);}\n" +
  " o=vec4(fin(col,vP),1.);}";
  SRC.leafVS = "#version 300 es\nlayout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aUV;layout(location=3) in vec4 aC;layout(location=4) in float aW;layout(location=5) in float aG;uniform mat4 uVP;uniform float uTime;out vec3 vP;out vec3 vN;out vec2 vUV;out vec4 vC;out float vG;\n" +
  "void main(){vec3 p=aP;float w=aW*.07;p.x+=w*(sin(uTime*1.6+aP.x*1.3+aP.z)*.6+sin(uTime*3.1+aP.y*2.1)*.4);p.y+=w*.5*sin(uTime*2.3+aP.z*1.7);p.z+=w*sin(uTime*1.9+aP.y+aP.x*.8)*.6;vP=p;vN=aN;vUV=aUV;vC=aC;vG=aG;gl_Position=uVP*vec4(p,1.);}";
  SRC.leafFS = GLSL_COMMON + "in vec3 vP;in vec3 vN;in vec2 vUV;in vec4 vC;in float vG;out vec4 o;uniform sampler2D uAt;\n" +
  "void main(){vec4 t=texture(uAt,vUV);if(t.a<.5)discard;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;\n" +
  " vec3 alb=lin(vC.rgb)*(.55+.9*t.r);float sh=shadowAt(vP,N);vec3 col=shade(alb,N,vP,sh,vC.a,.45,.85);\n" +
  " float gl=clamp(vG,0.,1.);if(uDim>0.){float lu=dot(col,vec3(.3,.5,.2));col=mix(col,vec3(lu)*.5,uDim*(1.-gl));}\n" +
  " if(gl>0.)col+=vec3(.16,.11,.03)*gl;o=vec4(fin(col,vP),1.);}";
  SRC.plVS = "#version 300 es\nlayout(location=0) in vec3 aC;layout(location=1) in vec2 aK;layout(location=2) in vec3 aCol;layout(location=3) in float aS;layout(location=4) in float aI;layout(location=5) in float aPS;\n" +
  "uniform mat4 uVP;uniform vec3 uR;uniform vec3 uU;uniform float uSel;uniform float uHov;uniform float uScale;out vec2 vK;out vec3 vCol;out float vSt;out vec3 vP;\n" +
  "void main(){float a=(fract(sin(aI*12.9898)*43758.5)-.5)*.8;float cs=cos(a),sn=sin(a);vec2 k=vec2(aK.x*cs-aK.y*sn,aK.x*sn+aK.y*cs);float st=aI==uSel?2.:(aI==uHov?1.:0.);float sz=aS*uScale*(1.+.22*step(1.5,st)+.1*step(.5,st)*step(st,1.5));vec3 p=aC+(uR*k.x*.72+uU*k.y)*sz;vK=aK;vCol=aCol;vSt=st+(aPS>.5?10.:0.);vP=p;gl_Position=uVP*vec4(p,1.);}";
  SRC.plFS = "#version 300 es\nprecision highp float;in vec2 vK;in vec3 vCol;in float vSt;in vec3 vP;out vec4 o;uniform sampler2D uAt;uniform float uDim;uniform vec3 uCam;uniform float uTime;uniform vec3 uFogC;uniform vec2 uFogR;\n" +
  "void main(){vec2 uv=(vec2(vK.x*.5+.5,vK.y*.5+.5))*.5;vec4 t=texture(uAt,uv);if(t.a<.5)discard;float path=step(9.5,vSt);float st=vSt-path*10.;\n" +
  " vec3 c=vCol*(.38+.5*t.r);float hl=pow(max(0.,1.-length(vK-vec2(-.3,.35))*1.15),2.2);c+=vec3(1.,.95,.85)*hl*.16;float rim=pow(1.-clamp(length(vK*vec2(.9,.62)),0.,1.),.5);c*=.82+.3*rim;\n" +
  " c+=vCol*.1;if(st>.5)c+=vec3(.14,.1,.03)*(st>1.5?1.:.5);if(path>.5)c+=vec3(.1,.07,.01);\n" +
  " if(uDim>0.&&path<.5&&st<.5){float lu=dot(c,vec3(.3,.5,.2));c=mix(c,vec3(lu)*.55,uDim);}\n" +
  " float d=length(uCam-vP);float f=smoothstep(uFogR.x,uFogR.y,d);c=mix(c,uFogC,f*.55);o=vec4(c,1.);}";
  SRC.haloFS = "#version 300 es\nprecision highp float;in vec2 vK;in vec3 vCol;in float vSt;in vec3 vP;out vec4 o;void main(){float path=step(9.5,vSt);float st=vSt-path*10.;float a=st>1.5?.55:(st>.5?.35:(path>.5?.16:0.));if(a<=0.)discard;float r=length(vK);float g=exp(-r*r*4.)*a;o=vec4(vec3(1.,.62,.2)*g,g*.8);}";
  SRC.grVS = "#version 300 es\nlayout(location=0) in vec3 aP;uniform mat4 uVP;out vec3 vP;void main(){vP=aP;gl_Position=uVP*vec4(aP,1.);}";
  SRC.grFS = GLSL_COMMON + "in vec3 vP;out vec4 o;uniform float uRG;uniform float uTr;uniform float uRiv;\n" +
  "void main(){float r=length(vP.xz);float n=fbm(vP.xz*1.6);float n2=vn(vP.xz*14.);vec3 g1=lin(vec3(.10,.15,.06)),g2=lin(vec3(.22,.28,.10)),dirt=lin(vec3(.17,.12,.08));\n" +
  " vec3 alb=mix(g1,g2,smoothstep(.3,.75,n));alb=mix(alb,g2*1.1,n2*.12);float soil=smoothstep(uTr*3.2,uTr*1.1,r)*(.6+.4*n);alb=mix(alb,dirt,soil);\n" +
  " float lit=smoothstep(.78,.86,vn(vP.xz*9.+7.));alb=mix(alb,lin(vec3(.62,.42,.14)),lit*.55*smoothstep(uRG*.15,uRG*.35,r+uTr*3.)*(1.-smoothstep(uRG*.5,uRG*.9,r)));\n" +
  " float ao=.55+.45*smoothstep(uTr*.9,uTr*3.5,r);float sh=shadowAt(vP,vec3(0,1,0));vec3 col=shade(alb,vec3(0,1,0),vP,sh,ao,.04,0.);\n" +
  " float th=atan(vP.z,vP.x);float rc=uRiv+2.6*sin(th*2.+1.)+1.3*sin(th*5.+.4)+.6*sin(th*11.);float dd=r-rc;float gap=smoothstep(.0,.7,abs(sin((th-2.3)*.5)))*smoothstep(0.,.35,abs(sin((th+.4)*.5)));float wd=(2.3+.9*sin(th*3.+2.))*gap;\n" +
  " float bank=1.-smoothstep(wd,wd+1.6,abs(dd));col=mix(col,lin(vec3(.10,.08,.06))*(.6+.4*sh),bank*.55*step(.05,wd));\n" +
  " if(wd>.05){float wm=1.-smoothstep(wd*.82,wd,abs(dd));vec3 V=normalize(uCam-vP);vec2 rp=vP.xz*vec2(2.2,2.2)+vec2(uTime*.3,-uTime*.2);vec3 wn=normalize(vec3((vn(rp)-.5)*.18+(vn(rp*3.1+uTime*.4)-.5)*.1,1.,(vn(rp+7.)-.5)*.18+(vn(rp*2.7-uTime*.5)-.5)*.1));\n" +
  "  float fr=pow(1.-max(dot(wn,V),0.),3.);vec3 mn=normalize(vec3(-.55,.50,.67));vec3 Rf=reflect(-V,wn);vec3 skyc=mix(vec3(.55,.36,.38),vec3(.14,.16,.34),clamp(Rf.y*1.6,0.,1.));\n" +
  "  vec3 wc=mix(lin(vec3(.03,.07,.09)),skyc*.8,.25+.65*fr);wc+=vec3(.7,.8,1.)*pow(max(dot(Rf,mn),0.),160.)*3.+vec3(1.,.7,.4)*pow(max(dot(Rf,normalize(uL)),0.),120.)*1.2;\n" +
  "  wc+=vec3(.6,.7,.8)*smoothstep(.62,.7,vn(rp*5.+uTime*.8))*.06;col=mix(col,wc,wm);}\n" +
  " col=mix(col,lin(uFogC)*.9,smoothstep(22.,uRG*.35,r));float f2=1.-smoothstep(uRG*.85,uRG,r);\n" +
  " o=vec4(fin(col,vP),f2);}";
  SRC.skyVS = "#version 300 es\nout vec2 vUv;void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));vUv=p*2.-1.;gl_Position=vec4(vUv,.9999,1.);}";
  SRC.skyFS = "#version 300 es\nprecision highp float;in vec2 vUv;out vec4 o;uniform vec3 uR;uniform vec3 uU;uniform vec3 uF;uniform float uTh;uniform float uAsp;uniform vec3 uL;uniform float uTime;\n" +
  "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n" +
  "float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}\n" +
  "float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}\n" +
  "void main(){vec3 d=normalize(uF+uR*vUv.x*uTh*uAsp+uU*vUv.y*uTh);float y=d.y;\n" +
  " vec3 top=vec3(.02,.04,.13),mid=vec3(.16,.16,.34),hor=vec3(.98,.60,.34),low=vec3(.55,.40,.52);\n" +
  " vec3 c=mix(hor,low,smoothstep(0.,.10,y));c=mix(c,mid,smoothstep(.06,.40,y));c=mix(c,top,smoothstep(.30,.95,y));c=mix(c,hor*.5,smoothstep(0.,-.25,y));\n" +
  " float s=max(dot(d,normalize(uL)),0.);c+=vec3(1.,.72,.38)*(pow(s,6.)*.30+pow(s,64.)*.7+pow(s,900.)*2.5);\n" +
  " vec2 sp=floor(vec2(atan(d.z,d.x)*60.,y*90.));float st=step(.985,h(sp))*smoothstep(.22,.55,y);c+=vec3(.9,.92,1.)*st*(.35+.4*h(sp+3.))*(.7+.3*sin(uTime*2.+h(sp)*30.));\n" +
  " vec3 mn=normalize(vec3(-.55,.50,.67));float md=dot(d,mn);\n" +
  " c+=vec3(.55,.62,.85)*(pow(max(md,0.),40.)*.35+pow(max(md,0.),260.)*.7);\n" +
  " if(md>.99925){vec3 ax=normalize(cross(mn,vec3(0,1,0)));vec3 ay=cross(ax,mn);vec2 q=vec2(dot(d,ax),dot(d,ay))/.0386;float cr=fbm(q*3.2+4.)*.55+fbm(q*9.)*.25;vec3 mc=mix(vec3(.80,.82,.88),vec3(1.,.97,.88),cr);mc*=.78+.35*(1.-smoothstep(.0,1.,length(q)*.0));c=mix(c,mc*1.35,smoothstep(.99925,.9994,md));}\n" +
  " float az=atan(d.z,d.x);\n" +
  " if(y>0.){vec2 cp=d.xz/(y+.22)*1.1+vec2(uTime*.012,uTime*.004);float cl=fbm(cp*1.5)*1.15+fbm(cp*4.+3.)*.25;float cov=smoothstep(.52,.80,cl)*smoothstep(.0,.07,y)*(1.-smoothstep(.55,.95,y));\n" +
  "  float lit=pow(max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(uL.x,0.,uL.z))),0.),2.);vec3 cc=mix(vec3(.30,.28,.48),vec3(1.,.66,.46),lit*smoothstep(.45,.0,y)*1.2+.0);cc+=vec3(.35,.4,.55)*pow(max(md,0.),6.)*.8;cc=mix(cc,cc*.55,smoothstep(.58,.95,cl)*.7);c=mix(c,cc,cov*.85);}\n" +
  " float m1=.035+.075*fbm(vec2(az*2.3,1.));float m2=.012+.05*fbm(vec2(az*3.7+9.,2.));\n" +
  " c=mix(c,mix(vec3(.30,.22,.34),hor*.5,smoothstep(.0,.08,m1-y)*.0+.0),step(y,m1)*step(0.,y)*.88);\n" +
  " c=mix(c,vec3(.15,.13,.22),step(y,m2)*step(0.,y)*.95);c=mix(c,vec3(.25,.20,.31),step(y,0.));\n" +
  " o=vec4(pow(c,vec3(.95)),1.);}";
  SRC.ptVS = "#version 300 es\nlayout(location=0) in vec3 aP;layout(location=1) in float aPh;uniform mat4 uVP;uniform float uTime;uniform float uPx;uniform vec3 uCam;out float vA;\n" +
  "void main(){vec3 p=aP+vec3(sin(uTime*.31+aPh*6.),sin(uTime*.47+aPh*9.)*.6,cos(uTime*.37+aPh*5.))*.55;gl_Position=uVP*vec4(p,1.);float d=length(uCam-p);gl_PointSize=clamp(uPx*(.07+.05*fract(aPh*7.))/d*10.,1.5,14.);vA=.35+.65*(.5+.5*sin(uTime*1.7+aPh*40.));}";
  SRC.ptFS = "#version 300 es\nprecision highp float;in float vA;out vec4 o;void main(){vec2 c=gl_PointCoord*2.-1.;float g=exp(-dot(c,c)*3.2)*vA;o=vec4(vec3(1.,.82,.45)*g,g);}";
  SRC.shVS = "#version 300 es\nlayout(location=0) in vec3 aP;uniform mat4 uLVP;void main(){gl_Position=uLVP*vec4(aP,1.);}";
  SRC.shFS = "#version 300 es\nprecision highp float;out vec4 o;void main(){o=vec4(1.);}";
  SRC.shLVS = "#version 300 es\nlayout(location=0) in vec3 aP;layout(location=2) in vec2 aUV;uniform mat4 uLVP;out vec2 vUV;void main(){vUV=aUV;gl_Position=uLVP*vec4(aP,1.);}";
  SRC.shLFS = "#version 300 es\nprecision highp float;in vec2 vUV;out vec4 o;uniform sampler2D uAt;void main(){if(texture(uAt,vUV).a<.5)discard;o=vec4(1.);}";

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

  function Tube(pts, rad, sides, mod, vb, gb, uvs) {
    var N = pts.length, T = [], i, j, nn, bb, base = vb.n, len = 0, ring = sides + 1;
    for (i = 0; i < N; i++) { var a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)]; T.push(V3.norm(V3.sub(b, a))); }
    var hlp = Math.abs(T[0][1]) < .9 ? [0, 1, 0] : [1, 0, 0]; nn = V3.norm(V3.cross(hlp, T[0]));
    for (i = 0; i < N; i++) {
      if (i > 0) { len += V3.len(V3.sub(pts[i], pts[i - 1])); nn = V3.sub(nn, V3.mul(T[i], V3.dot(nn, T[i]))); nn = V3.norm(nn); }
      bb = V3.cross(T[i], nn); var u = i / (N - 1), r = rad(u);
      for (j = 0; j <= sides; j++) {
        var ang = j / sides * 6.28318, d = V3.add(V3.mul(nn, Math.cos(ang)), V3.mul(bb, Math.sin(ang))), rr = r * (mod ? mod(ang, u) : 1), p = V3.add(pts[i], V3.mul(d, rr));
        vb.v.push(p[0], p[1], p[2], d[0], d[1], d[2], j / sides, len * (uvs || 1)); gb.push(0); vb.n++;
      }
    }
    for (i = 0; i < N - 1; i++) for (j = 0; j < sides; j++) { var a0 = base + i * ring + j, a1 = a0 + 1, b0 = a0 + ring, b1 = b0 + 1; vb.i.push(a0, b0, a1, a1, b0, b1); }
    return { start: base, count: vb.n - base };
  }
  function catmull(P, sub) {
    var out = [], n = P.length;
    for (var i = 0; i < n - 1; i++) {
      var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n - 1, i + 2)];
      for (var s = 0; s < sub; s++) { var t = s / sub, t2 = t * t, t3 = t2 * t, q = []; for (var k = 0; k < 3; k++) q.push(.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)); out.push(q); }
    }
    out.push(P[n - 1]); return out;
  }
  var PAL = [[.30, .50, .16], [.38, .58, .19], [.46, .66, .22], [.26, .43, .14], [.52, .66, .22], [.62, .62, .20]];
  var AUT = [[.78, .58, .18], [.70, .42, .12]];
  function leafQuad(fb, c, a, b, s, v, col, ao, wind, center, gl, nodeRange) {
    var n0 = V3.norm(V3.cross(a, b)), out = V3.norm(V3.sub(c, center)); if (V3.dot(n0, out) < 0) n0 = V3.mul(n0, -1);
    var N = V3.norm(V3.add(V3.mul(n0, .45), V3.mul(out, .55))), ox = (v % 2) * .5, oy = Math.floor(v / 2) * .5, base = fb.n, sw = s * .55;
    var K = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (var i = 0; i < 4; i++) {
      var p = V3.add(c, V3.add(V3.mul(a, K[i][1] * s), V3.mul(b, K[i][0] * sw)));
      fb.v.push(p[0], p[1], p[2], N[0], N[1], N[2], ox + (K[i][0] * .5 + .5) * .5, oy + (K[i][1] * .5 + .5) * .5, col[0], col[1], col[2], ao, wind * (K[i][1] > 0 ? 1 : .25)); gl.push(0); fb.n++;
    }
    fb.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  function buildGL(B) {
    var bark = { v: [], i: [], n: 0 }, bg = [], fol = { v: [], i: [], n: 0 }, fg = [], r = rnd(20240), gy = B.gy, nodes = B.nodes, items = B.items;
    var rt = Math.max(B.root.rad * 3.2, B.R * .17, 1.1);
    // ---- thân + rễ ----
    var trunkPts = [], topY = rt * .8; for (var k = 0; k <= 10; k++) { var u = k / 10; trunkPts.push([Math.sin(u * 3.1) * .12 * rt, gy - .6 + (topY - gy + .6) * u, Math.cos(u * 2.3) * .10 * rt]); }
    var tp = catmull(trunkPts, 4);
    Tube(tp, function (u) { var cap = u > .93 ? Math.sqrt(Math.max(.04, 1 - Math.pow((u - .93) / .07, 2))) : 1; return rt * (1.0 + 1.0 * Math.pow(1 - u, 5.5) + .12 * Math.sin(u * 9)) * cap; }, 44, function (a, u) { var f = Math.pow(1 - u, 3.4); var rd = Math.abs(Math.sin(a * 3.5 + .6 + u * 2.2)); return 1 + .30 * f * Math.pow(rd, 2.2) + .07 * Math.sin(a * 5 + u * 11) + .05 * Math.sin(a * 9 - u * 17 + 1.3) * (.5 + f) + .025 * Math.sin(a * 17 + u * 29) + .06 * Math.pow(Math.abs(Math.sin(a * 2 + u * 6.5)), 3) ; }, bark, bg, .5);
    var nRoot = 9;
    for (var q = 0; q < nRoot; q++) {
      var ang = q / nRoot * 6.28318 + r() * .5, len = rt * (2.4 + r() * 2.2), pts = [], dirA = ang;
      for (var s = 0; s <= 6; s++) { var t = s / 6; dirA += (r() - .5) * .35; var rr = rt * .45 + len * t; pts.push([Math.cos(dirA) * rr, gy + 1.5 * rt * Math.pow(1 - t, 2.2) - t * t * .55 * (1 + rt * .3) + (r() - .5) * .05, Math.sin(dirA) * rr]); }
      Tube(catmull(pts, 4), (function (r0) { return function (u) { return r0 * Math.pow(1 - u, 1.15) + .07; }; })(rt * .62), 14, function (a, u) { return 1 + .14 * Math.sin(a * 3 + u * 8) + .05 * Math.sin(a * 7 - u * 15); }, bark, bg, .8);
      // rễ phụ
      for (var m = 0; m < 2; m++) { var base = pts[2 + m], d2 = ang + (r() - .5) * 1.3, p2 = []; for (var z = 0; z <= 4; z++) { var tt = z / 4; p2.push([base[0] + Math.cos(d2) * tt * len * .35, base[1] - tt * .12 - tt * tt * .1, base[2] + Math.sin(d2) * tt * len * .35]); } Tube(catmull(p2, 3), function (u) { return rt * .22 * Math.pow(1 - u, 1.3) + .012; }, 8, null, bark, bg, 1); }
    }
    B.trunkVerts = bark.n;
    // ---- cành ----
    nodes.forEach(function (n) {
      n.vr = null; n.fr = null; if (!n.par) return; var src = n.br, P = [], N = src.length, len = 0, i;
      for (i = 1; i < N; i++) len += V3.len(V3.sub(src[i], src[i - 1]));
      var rn = rnd(hash(n.id) + 11);
      for (i = 0; i < N; i++) { var u = i / (N - 1), amp = Math.sin(u * 3.14159) * .16 * len, p = src[i].slice(); if (i > 0 && i < N - 1) { p[0] += (rn() - .5) * amp; p[1] += (rn() - .5) * amp * .6; p[2] += (rn() - .5) * amp; } P.push(p); }
      var pr = n.par, rAt, p0;
      if (pr.C && pr.rB) { var ia = Math.floor(.78 * (pr.C.length - 1)); p0 = pr.C[ia]; rAt = pr.rA + (pr.rB - pr.rA) * Math.pow(.78, .85); }
      else { p0 = [pr.x, pr.y - rt * .55, pr.z]; rAt = rt * 1.0; }
      P.unshift(p0);
      var C = catmull(P, 3), r1 = n.rad * 1.9, r0 = Math.min(rAt * .94, r1 * 2.5 + .03); if (r0 < r1) r0 = r1 * 1.15;
      n.rA = r0; n.rB = r1;
      var tube = Tube(C, function (u) { return r1 + (r0 - r1) * Math.pow(1 - u, 1.9); }, 12, function (a, u) { return 1 + .11 * Math.sin(a * 3 + u * 5 + n.ph) + .05 * Math.sin(a * 7 - u * 11) + .03 * Math.sin(a * 13 + u * 23) + .08 * Math.pow(Math.abs(Math.sin(a * 2 + u * 4 + n.ph)), 3) * (1 - u); }, bark, bg, .7);
      n.vr = [tube.start, tube.count]; n.C = C;
      // cành nhỏ phụ + lá
      var f0 = fol.n, nT = Math.max(2, Math.min(4, Math.round(len / 1.2)));
      for (var tI = 0; tI < nT; tI++) {
        var ti = Math.floor((.45 + .5 * (tI + rn() * .6) / nT) * (C.length - 1)), bp = C[ti], tg = V3.norm(V3.sub(C[Math.min(C.length - 1, ti + 1)], C[Math.max(0, ti - 1)]));
        var side = V3.norm(V3.cross(tg, [rn() - .5, .6 + rn() * .4, rn() - .5])), dir = V3.norm(V3.add(V3.add(V3.mul(tg, .45), V3.mul(side, .8)), [0, .22, 0])), tl = .55 + rn() * .5, tw = [bp];
        for (var z = 1; z <= 4; z++) { var tz = z / 4; tw.push(V3.add(bp, V3.add(V3.mul(dir, tl * tz), [(rn() - .5) * .08, -tz * tz * .16 * tl, (rn() - .5) * .08]))); }
        Tube(catmull(tw, 2), function (u) { return .028 * (1 - u * .8) + .006; }, 6, null, bark, bg, 1);
        var tip = tw[tw.length - 1], cen = V3.add(tip, [0, .05, 0]);
        for (var l = 0; l < 12; l++) addLeaf(cen, V3.add(tip, [(rn() - .5) * .5, (rn() - .35) * .38, (rn() - .5) * .5]), tl * .5, rn, n.d);
      }
      var cnt = Math.max(10, Math.min(60, Math.round(len * 11)));
      for (var l2 = 0; l2 < cnt; l2++) { var tt2 = .5 + .55 * rn(), pi = Math.min(C.length - 1, Math.floor(tt2 * (C.length - 1))), pp = C[pi]; addLeaf(V3.add(pp, [0, .15, 0]), V3.add(pp, [(rn() - .5) * .5, (rn() - .3) * .4, (rn() - .5) * .5]), .4, rn, n.d); }
      var tipC = [n.x, n.y + .1, n.z]; for (var l3 = 0; l3 < 40; l3++) addLeaf(tipC, V3.add(tipC, [(rn() - .5) * 1.5, (rn() - .3) * .9, (rn() - .5) * 1.5]), .8, rn, n.d);
      n.fr = [f0, fol.n - f0];
    });
    function addLeaf(center, c, spread, rn, d) {
      var a = V3.norm([(rn() - .5) * 1.4, -.3 - rn() * .9, (rn() - .5) * 1.4]), b = V3.norm(V3.cross(a, V3.norm([rn() - .5, rn() - .1, rn() - .5]))), col;
      if (rn() < .015) col = AUT[Math.floor(rn() * 2)]; else col = PAL[Math.floor(rn() * PAL.length)];
      var k = .78 + rn() * .38 - d * .012, dist = Math.min(1, V3.len(V3.sub(c, center)) / (spread * 1.3 + .3)), s = .19 + rn() * .10;
      leafQuad(fol, c, a, b, s, Math.floor(rn() * 4), [col[0] * k, col[1] * k, col[2] * k], .5 + .5 * dist, .4 + rn() * .6, center, fg);
    }
    // ---- lá rụng ----
    // ---- cành vợ/chồng ----
    items.forEach(function (it) {
      if (!it.isSp) return; var h = it.host, mid = V3.lerp([h.x, h.y, h.z], [it.x, it.y, it.z], .5); mid[1] += .1;
      var P = [[h.x, h.y, h.z], mid, [it.x, it.y + .06, it.z]], C = catmull(P, 4), tb = Tube(C, function (u) { return .03 * (1 - u * .5); }, 6, null, bark, bg, 1);
      it.vr = [tb.start, tb.count];
    });
    return { bark: bark, bg: bg, fol: fol, fg: fg };
  }

  function SceneGL(cv, gcv, wrap, B, gl) {
    var oc = cv.getContext("2d"), W = 0, H = 0, DPR = 1, FOV = .84, T = { x: 0, y: B.cy + .3, z: 0 };
    var cam = { yaw: .6, pitch: .3, dist: 14, vy: 0, vp: 0 }, tw = null, last = 0, idle = 0, alive = true, slow = 0, dimV = 0;
    var fitDist = 14, minD = 3.5, maxD = 40, path = {}, hover = "", VP = null, eye = [0, 0, 0], basis = null;
    var drag = false, ptrs = {}, pinch0 = 0, d0 = 0, moved = 0, t0 = 0, lx = 0, ly = 0, hitL = [];
    var font = (G.getComputedStyle(document.body).fontFamily || "sans-serif"), items = B.items, progs = {}, lost = false;
    var Lh = V3.norm([.52, .62, .58]), Rb = Math.max(B.R * 1.9 + 3, (B.maxD * B.dy + 3) * .9, 9), SH = 2048, gc = [0, B.cy, 0];
    function mkProg(vs, fs, name) {
      function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { G.console && console.error("GLSL " + name, gl.getShaderInfoLog(o)); throw new Error("shader " + name); } return o; }
      var p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error("LINK " + name, gl.getProgramInfoLog(p)); throw new Error("link " + name); } p._u = {}; return p;
    }
    function u(p, n) { if (!(n in p._u)) p._u[n] = gl.getUniformLocation(p, n); return p._u[n]; }
    function vbo(data, usage) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, usage || gl.STATIC_DRAW); return b; }
    function ibo(data) { var b = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; }
    function attr(loc, size, stride, off, div) { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride * 4, off * 4); if (div) gl.vertexAttribDivisor(loc, div); }

    progs.bark = mkProg(SRC.barkVS, SRC.barkFS, "bark"); progs.leaf = mkProg(SRC.leafVS, SRC.leafFS, "leaf"); progs.pl = mkProg(SRC.plVS, SRC.plFS, "pl"); progs.halo = mkProg(SRC.plVS, SRC.haloFS, "halo");
    progs.gr = mkProg(SRC.grVS, SRC.grFS, "ground"); progs.sky = mkProg(SRC.skyVS, SRC.skyFS, "sky"); progs.pt = mkProg(SRC.ptVS, SRC.ptFS, "pt"); progs.sh = mkProg(SRC.shVS, SRC.shFS, "sh"); progs.shl = mkProg(SRC.shLVS, SRC.shLFS, "shl");

    var geo = buildGL(B), M = {};
    // bark VAO
    M.bark = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.bark.vao);
    M.bark.vb = vbo(new Float32Array(geo.bark.v)); attr(0, 3, 8, 0); attr(1, 3, 8, 3); attr(2, 2, 8, 6);
    M.bark.gdata = new Float32Array(geo.bg); M.bark.gb = vbo(M.bark.gdata, gl.DYNAMIC_DRAW); attr(3, 1, 1, 0);
    M.bark.ib = ibo(new Uint32Array(geo.bark.i)); M.bark.n = geo.bark.i.length;
    // foliage VAO
    M.fol = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.fol.vao);
    M.fol.vb = vbo(new Float32Array(geo.fol.v)); attr(0, 3, 13, 0); attr(1, 3, 13, 3); attr(2, 2, 13, 6); attr(3, 4, 13, 8); attr(4, 1, 13, 12);
    M.fol.gdata = new Float32Array(geo.fg); M.fol.gb = vbo(M.fol.gdata, gl.DYNAMIC_DRAW); attr(5, 1, 1, 0);
    M.fol.ib = ibo(new Uint32Array(geo.fol.i)); M.fol.n = geo.fol.i.length;
    // shadow VAOs (cùng buffer)
    M.shB = gl.createVertexArray(); gl.bindVertexArray(M.shB); gl.bindBuffer(gl.ARRAY_BUFFER, M.bark.vb); attr(0, 3, 8, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, M.bark.ib);
    M.shF = gl.createVertexArray(); gl.bindVertexArray(M.shF); gl.bindBuffer(gl.ARRAY_BUFFER, M.fol.vb); attr(0, 3, 13, 0); attr(2, 2, 13, 6); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, M.fol.ib);
    // lá người (billboard)
    var pv = [], pi = [], ps = [];
    items.forEach(function (it, ix) {
      var col = it.dead ? [.88, .62, .20] : it.g === "f" ? [1, .45, .58] : it.g === "m" ? [.38, .85, .50] : [.90, .84, .42], K = [[-1, -1], [1, -1], [1, 1], [-1, 1]], b = pv.length / 10, sz = it.isSp ? .32 : .46;
      if (it.isSp && !it.dead) col = it.g === "f" ? [1, .55, .68] : [.45, .78, .95];
      for (var k = 0; k < 4; k++) { pv.push(it.x, it.y - .12, it.z, K[k][0], K[k][1], col[0], col[1], col[2], sz, ix); ps.push(0); }
      pi.push(b, b + 1, b + 2, b, b + 2, b + 3);
    });
    M.pl = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.pl.vao);
    M.pl.vb = vbo(new Float32Array(pv)); attr(0, 3, 10, 0); attr(1, 2, 10, 3); attr(2, 3, 10, 5); attr(3, 1, 10, 8); attr(4, 1, 10, 9);
    M.pl.sdata = new Float32Array(ps); M.pl.sb = vbo(M.pl.sdata, gl.DYNAMIC_DRAW); attr(5, 1, 1, 0); M.pl.ib = ibo(new Uint32Array(pi)); M.pl.n = pi.length;
    // mặt đất
    var gp = [], gi = [], RG = B.R * 14 + 140, SEG = 72, RINGS = 14;
    for (var ri = 0; ri <= RINGS; ri++) for (var si = 0; si <= SEG; si++) { var rr = Math.pow(ri / RINGS, 1.5) * RG, aa = si / SEG * 6.28318; gp.push(Math.cos(aa) * rr, B.gy, Math.sin(aa) * rr); }
    for (var ri2 = 0; ri2 < RINGS; ri2++) for (var si2 = 0; si2 < SEG; si2++) { var a0 = ri2 * (SEG + 1) + si2, b0 = a0 + SEG + 1; gi.push(a0, b0, a0 + 1, a0 + 1, b0, b0 + 1); }
    var RIV = B.R * 1.35 + 9; M.gr = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.gr.vao); M.gr.vb = vbo(new Float32Array(gp)); attr(0, 3, 3, 0); M.gr.ib = ibo(new Uint32Array(gi)); M.gr.n = gi.length;
    // hạt sáng
    var pp = [], rp = rnd(99); for (var pI = 0; pI < 90; pI++) { var pa = rp() * 6.28, pr = rp() * (B.R + 4); pp.push(Math.cos(pa) * pr, B.gy + .3 + rp() * (B.maxD * B.dy + 3), Math.sin(pa) * pr, rp()); }
    M.pt = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.pt.vao); M.pt.vb = vbo(new Float32Array(pp)); attr(0, 3, 4, 0); attr(1, 1, 4, 3); M.pt.n = 90;
    M.sky = { vao: gl.createVertexArray() };
    // atlas
    var tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, leafAtlas()); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    var an = gl.getExtension("EXT_texture_filter_anisotropic"); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    // bản đồ bóng
    var shTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, shTex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SH, SH);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    var fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shTex, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    var LVP = M4.mul(M4.ortho(-Rb, Rb, -Rb, Rb, .5, Rb * 5), M4.look([gc[0] + Lh[0] * Rb * 2.5, gc[1] + Lh[1] * Rb * 2.5, gc[2] + Lh[2] * Rb * 2.5], gc, [0, 1, 0]));
    function shadowPass() {
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, SH, SH); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.colorMask(false, false, false, false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3);
      gl.useProgram(progs.sh); gl.uniformMatrix4fv(u(progs.sh, "uLVP"), false, LVP); gl.bindVertexArray(M.shB); gl.drawElements(gl.TRIANGLES, M.bark.n, gl.UNSIGNED_INT, 0);
      gl.useProgram(progs.shl); gl.uniformMatrix4fv(u(progs.shl, "uLVP"), false, LVP); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u(progs.shl, "uAt"), 0); gl.bindVertexArray(M.shF); gl.drawElements(gl.TRIANGLES, M.fol.n, gl.UNSIGNED_INT, 0);
      gl.colorMask(true, true, true, true); gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    function setPath(id) {
      path = {}; var it = B.byKey[id], n = it && (it.isSp ? it.host : it); for (var x = n; x; x = x.par) path[x.id] = 1;
      var on = ST.mode === "me" && id ? 1 : 0, bgd = M.bark.gdata, fgd = M.fol.gdata, i;
      bgd.fill(0); fgd.fill(0); M.pl.sdata.fill(0);
      if (on) {
        B.nodes.forEach(function (nn) { if (!path[nn.id]) return; if (nn.vr) for (i = 0; i < nn.vr[1]; i++) bgd[nn.vr[0] + i] = 1; if (nn.fr) { var f0 = nn.fr[0]; for (i = 0; i < nn.fr[1]; i++) fgd[f0 + i] = 1; } });
        for (i = 0; i < 400 && i < 0; i++); // thân + rễ luôn sáng: các đỉnh đầu tiên của lưới vỏ cây
        var tr = B.trunkVerts; for (i = 0; i < tr; i++) bgd[i] = 1;
        items.forEach(function (itm, ix) { var h = itm.isSp ? itm.host : itm; if (path[h.id]) for (var k = 0; k < 4; k++) M.pl.sdata[ix * 4 + k] = 1; if (itm.isSp && itm.vr && path[h.id]) for (i = 0; i < itm.vr[1]; i++) bgd[itm.vr[0] + i] = 1; });
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, M.bark.gb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, bgd); gl.bindBuffer(gl.ARRAY_BUFFER, M.fol.gb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, fgd); gl.bindBuffer(gl.ARRAY_BUFFER, M.pl.sb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, M.pl.sdata);
    }
    function size() {
      var r = wrap.getBoundingClientRect(); W = Math.max(280, Math.round(r.width)); H = Math.max(300, Math.round(r.height));
      DPR = Math.min(G.devicePixelRatio || 1, slow > 8 ? 1.2 : (W * H > 700000 ? 1.5 : 2));
      gcv.width = cv.width = Math.round(W * DPR); gcv.height = cv.height = Math.round(H * DPR); gcv.style.width = cv.style.width = W + "px"; gcv.style.height = cv.style.height = H + "px"; oc.setTransform(DPR, 0, 0, DPR, 0, 0);
      var asp = W / H, tn = Math.tan(FOV / 2), need = Math.max(B.R * 1.5 / (tn * Math.min(1, asp)) , (B.maxD * B.dy + 3.4) * .6 / tn);
      var nf = Math.max(8, need * .54), keep = Math.abs(cam.dist - fitDist) < .02; fitDist = nf; maxD = nf * 2.4; if (keep) cam.dist = nf;
    }
    function camUpdate() {
      var cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
      eye = [T.x + cam.dist * cp * sy, T.y + cam.dist * sp, T.z - cam.dist * cp * cy];
      var view = M4.look(eye, [T.x, T.y, T.z], [0, 1, 0]), proj = M4.persp(FOV, W / H, .3, 260); VP = M4.mul(proj, view);
      basis = { r: [view[0], view[4], view[8]], u: [view[1], view[5], view[9]], f: [-view[2], -view[6], -view[10]] };
    }
    function project(x, y, z) {
      var m = VP, cx = m[0] * x + m[4] * y + m[8] * z + m[12], cy = m[1] * x + m[5] * y + m[9] * z + m[13], cw = m[3] * x + m[7] * y + m[11] * z + m[15];
      if (cw < .3) return null; return { x: (cx / cw * .5 + .5) * W, y: (1 - (cy / cw * .5 + .5)) * H, w: cw, ppu: H * .5 / (Math.tan(FOV / 2) * cw) };
    }
    function common(p) {
      gl.uniform3f(u(p, "uCam"), eye[0], eye[1], eye[2]); gl.uniform3f(u(p, "uL"), Lh[0], Lh[1], Lh[2]); gl.uniform1f(u(p, "uTime"), now); gl.uniform1f(u(p, "uDim"), dimV);
      gl.uniform3f(u(p, "uFogC"), .30, .24, .38); gl.uniform2f(u(p, "uFogR"), cam.dist * 1.2, cam.dist * 3.4); gl.uniformMatrix4fv(u(p, "uLVP"), false, LVP); gl.uniform1f(u(p, "uShN"), SH);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, shTex); gl.uniform1i(u(p, "uSh"), 1);
    }
    var now = 0;
    function render() {
      camUpdate(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, gcv.width, gcv.height); gl.clearColor(.1, .06, .1, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(progs.sky); gl.bindVertexArray(M.sky.vao);
      var p = progs.sky; gl.uniform3fv(u(p, "uR"), basis.r); gl.uniform3fv(u(p, "uU"), basis.u); gl.uniform3fv(u(p, "uF"), basis.f); gl.uniform1f(u(p, "uTh"), Math.tan(FOV / 2)); gl.uniform1f(u(p, "uAsp"), W / H); gl.uniform3f(u(p, "uL"), Lh[0], Lh[1], Lh[2]); gl.uniform1f(u(p, "uTime"), now); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      p = progs.gr; gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uRG"), RG); gl.uniform1f(u(p, "uTr"), Math.max(B.root.rad * 3.2, B.R * .17, 1.1)); gl.uniform1f(u(p, "uRiv"), RIV); gl.bindVertexArray(M.gr.vao); gl.drawElements(gl.TRIANGLES, M.gr.n, gl.UNSIGNED_INT, 0);
      gl.disable(gl.BLEND);
      p = progs.bark; gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uGy"), B.gy); gl.bindVertexArray(M.bark.vao); gl.drawElements(gl.TRIANGLES, M.bark.n, gl.UNSIGNED_INT, 0);
      p = progs.leaf; gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u(p, "uAt"), 0); gl.bindVertexArray(M.fol.vao); gl.drawElements(gl.TRIANGLES, M.fol.n, gl.UNSIGNED_INT, 0);
      var selIx = ST.sel && B.byKey[ST.sel] ? B.byKey[ST.sel].ix : -1, hovIx = hover && B.byKey[hover] ? B.byKey[hover].ix : -1;
      p = progs.pl; gl.useProgram(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform3fv(u(p, "uR"), basis.r); gl.uniform3fv(u(p, "uU"), basis.u); gl.uniform1f(u(p, "uSel"), selIx); gl.uniform1f(u(p, "uHov"), hovIx); gl.uniform1f(u(p, "uScale"), 1);
      gl.uniform3f(u(p, "uCam"), eye[0], eye[1], eye[2]); gl.uniform1f(u(p, "uDim"), dimV); gl.uniform1f(u(p, "uTime"), now); gl.uniform3f(u(p, "uFogC"), .30, .24, .38); gl.uniform2f(u(p, "uFogR"), cam.dist * 1.2, cam.dist * 3.4); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u(p, "uAt"), 0);
      gl.bindVertexArray(M.pl.vao); gl.drawElements(gl.TRIANGLES, M.pl.n, gl.UNSIGNED_INT, 0);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.depthMask(false);
      p = progs.halo; gl.useProgram(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform3fv(u(p, "uR"), basis.r); gl.uniform3fv(u(p, "uU"), basis.u); gl.uniform1f(u(p, "uSel"), selIx); gl.uniform1f(u(p, "uHov"), hovIx); gl.uniform1f(u(p, "uScale"), 2.1); gl.bindVertexArray(M.pl.vao); gl.drawElements(gl.TRIANGLES, M.pl.n, gl.UNSIGNED_INT, 0);
      p = progs.pt; gl.useProgram(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uTime"), now); gl.uniform1f(u(p, "uPx"), gcv.height / 700); gl.uniform3f(u(p, "uCam"), eye[0], eye[1], eye[2]); gl.bindVertexArray(M.pt.vao); gl.drawArrays(gl.POINTS, 0, M.pt.n);
      gl.depthMask(true); gl.disable(gl.BLEND);
    }
    function short2(s) { s = String(s || ""); var w = s.split(/\s+/); if (w.length > 2) s = w.slice(-2).join(" "); return s.length > 15 ? s.slice(0, 14) + "…" : s; }
    function overlay() {
      oc.clearRect(0, 0, W, H); hitL.length = 0; var list = [];
      items.forEach(function (it) { var q = project(it.x, it.y - .12, it.z); if (!q) { it.q = null; return; } it.q = q; var al = ST.mode === "me" && ST.sel && !(it.isSp ? path[it.host.id] : path[it.id]) ? .35 : 1; hitL.push({ id: it.key, x: q.x, y: q.y, r: Math.max(18, .42 * q.ppu * (it.isSp ? .75 : 1)), z: q.w }); list.push({ it: it, q: q, al: al }); });
      list.sort(function (a, b) { var as = a.it.key === ST.sel || a.it.key === hover ? 0 : 1, bs = b.it.key === ST.sel || b.it.key === hover ? 0 : 1; return as - bs || a.q.w - b.q.w; });
      var rects = [];
      list.forEach(function (l) {
        var it = l.it, q = l.q, strong = it.key === ST.sel || it.key === hover, ppu = q.ppu; if (!strong && ppu < 20) return;
        var fs = Math.max(10, Math.min(15, .3 * ppu * .55 + 5)), nm = (it.isSp ? "♥ " : "") + short2(it.name), ty = q.y + .46 * ppu * (it.isSp ? .75 : 1) + 4;
        oc.font = (strong ? "700 " : "600 ") + fs.toFixed(1) + "px " + font; var w = oc.measureText(nm).width + 14, h = fs + 8, x0 = q.x - w / 2;
        if (!strong) for (var i = 0; i < rects.length; i++) { var r = rects[i]; if (x0 < r[0] + r[2] && x0 + w > r[0] && ty < r[1] + r[3] && ty + h > r[1]) return; }
        rects.push([x0, ty, w, h]); oc.save(); oc.globalAlpha = l.al; oc.beginPath(); var rd = h / 2; oc.moveTo(x0 + rd, ty); oc.arcTo(x0 + w, ty, x0 + w, ty + h, rd); oc.arcTo(x0 + w, ty + h, x0, ty + h, rd); oc.arcTo(x0, ty + h, x0, ty, rd); oc.arcTo(x0, ty, x0 + w, ty, rd); oc.closePath();
        oc.fillStyle = strong ? "rgba(40,22,14,.82)" : "rgba(22,12,10,.55)"; oc.fill(); oc.lineWidth = 1; oc.strokeStyle = strong ? "rgba(255,214,120,.85)" : "rgba(255,214,120,.28)"; oc.stroke();
        oc.textAlign = "center"; oc.textBaseline = "middle"; oc.fillStyle = strong ? "#ffe39a" : it.dead ? "#ecd0a0" : "#fff3de"; oc.fillText(nm, q.x, ty + h / 2 + .5); oc.restore();
      });
    }
    function frame(ts) {
      if (!alive) return; if (!cv.isConnected) { alive = false; return; }
      if (lost) return; if (document.hidden) { last = 0; requestAnimationFrame(frame); return; }
      var dt = Math.min(.05, (ts - (last || ts)) / 1000); last = ts; now = ts / 1000;
      if (dt > .036) slow++; else if (slow > 0 && Math.random() < .02) slow--; if (slow > 45 && DPR > 1.25) { slow = 9; size(); }
      if (tw) { var uu = Math.min(1, (ts - tw.t0) / tw.d), e = ease(uu); T.x = tw.fx + (tw.tx - tw.fx) * e; T.y = tw.fy + (tw.ty - tw.fy) * e; T.z = tw.fz + (tw.tz - tw.fz) * e; cam.yaw = tw.fyaw + tw.dyaw * e; cam.pitch = tw.fp + (tw.tp - tw.fp) * e; cam.dist = tw.fd + (tw.td - tw.fd) * e; if (uu >= 1) tw = null; }
      else if (Math.abs(cam.vy) > .0004 || Math.abs(cam.vp) > .0004) { cam.yaw += cam.vy * dt * 60; cam.pitch = Math.max(.02, Math.min(1.3, cam.pitch + cam.vp * dt * 60)); var k = Math.pow(.93, dt * 60); cam.vy *= k; cam.vp *= k; idle = 0; }
      else if (ST.auto && !RM && !drag) { idle += dt; if (idle > 2.4) cam.yaw += dt * .09 * Math.min(1, (idle - 2.4) / 1.6); }
      var tgt = ST.mode === "me" && ST.sel ? .78 : 0; dimV += (tgt - dimV) * Math.min(1, dt * 6);
      try { render(); overlay(); } catch (er) { if (G.console) console.error(er); alive = false; return; }
      requestAnimationFrame(frame);
    }
    function pos(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function pick(p) { var best = null, bd = 1e9; hitL.forEach(function (h) { var d = Math.hypot(h.x - p.x, h.y - p.y); if (d < h.r && (d < bd - 2 || (Math.abs(d - bd) <= 2 && best && h.z < best.z))) { best = h; bd = d; } }); return best; }
    cv.addEventListener("pointerdown", function (e) {
      if (cv.setPointerCapture) { try { cv.setPointerCapture(e.pointerId); } catch (x) {} } var p = pos(e); ptrs[e.pointerId] = p; tw = null; idle = 0; var ks = Object.keys(ptrs);
      if (ks.length === 1) { drag = true; moved = 0; t0 = Date.now(); lx = p.x; ly = p.y; cam.vy = cam.vp = 0; } else if (ks.length === 2) { var a = ptrs[ks[0]], b = ptrs[ks[1]]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); d0 = cam.dist; }
    });
    cv.addEventListener("pointermove", function (e) {
      var p = pos(e); idle = 0; if (!ptrs[e.pointerId]) { if (e.pointerType === "mouse") { var h = pick(p), id = h ? h.id : ""; if (id !== hover) { hover = id; cv.style.cursor = id ? "pointer" : "grab"; } } return; }
      ptrs[e.pointerId] = p; var ks = Object.keys(ptrs);
      if (ks.length >= 2) { var a = ptrs[ks[0]], b = ptrs[ks[1]], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0 > 0) cam.dist = Math.max(minD, Math.min(maxD, d0 * pinch0 / Math.max(20, d))); moved = 99; return; }
      var dx = p.x - lx, dy = p.y - ly; moved += Math.abs(dx) + Math.abs(dy); lx = p.x; ly = p.y;
      if (moved > 6) { cam.yaw += dx * .0075; cam.pitch = Math.max(.02, Math.min(1.3, cam.pitch + dy * .0055)); cam.vy = dx * .0075 * .6; cam.vp = dy * .0055 * .6; }
    });
    function up(e) { var p = pos(e), was = ptrs[e.pointerId]; delete ptrs[e.pointerId]; var n = Object.keys(ptrs).length; if (n === 0) drag = false; if (n < 2) pinch0 = 0;
      if (was && moved < 7 && Date.now() - t0 < 500 && e.type === "pointerup") { var h = pick(p); if (h) api.select(h.id); else if (ST.mode === "all") api.select(""); } }
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    cv.addEventListener("wheel", function (e) { e.preventDefault(); idle = 0; tw = null; cam.dist = Math.max(minD, Math.min(maxD, cam.dist * Math.exp(e.deltaY * .0012))); }, { passive: false });
    cv.addEventListener("keydown", function (e) { var k = e.key, h = true; idle = 0; if (k === "ArrowLeft") cam.vy = -.03; else if (k === "ArrowRight") cam.vy = .03; else if (k === "ArrowUp") cam.vp = -.02; else if (k === "ArrowDown") cam.vp = .02; else if (k === "+" || k === "=") cam.dist = Math.max(minD, cam.dist * .88); else if (k === "-") cam.dist = Math.min(maxD, cam.dist * 1.14); else h = false; if (h) e.preventDefault(); });
    gcv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); lost = true; alive = false; if (G.console) console.warn("webgl lost"); if (cv.isConnected) { G.setTimeout(function () { if (G.GP && GP.ui.rerender) { ST.noGL = true; GP.ui.rerender(); } }, 50); } });
    var api = {
      select: function (id) { ST.sel = id; setPath(id); cardShow(id); if (id) api.focus(id); },
      focus: function (id) {
        var it = B.byKey[id]; if (!it) return; var zoomD = Math.max(minD + 1.5, Math.min(fitDist * .5, 9)), want = Math.atan2(it.z, it.x) + Math.PI / 2;
        tw = { t0: performance.now(), d: RM ? 1 : 1000, fx: T.x, fy: T.y, fz: T.z, tx: it.x * .88, ty: it.y, tz: it.z * .88, fyaw: cam.yaw, dyaw: angDiff(cam.yaw, want), fp: cam.pitch, tp: .2, fd: cam.dist, td: zoomD };
      },
      reset: function () { tw = { t0: performance.now(), d: RM ? 1 : 950, fx: T.x, fy: T.y, fz: T.z, tx: 0, ty: B.cy + .3, tz: 0, fyaw: cam.yaw, dyaw: 0, fp: cam.pitch, tp: .3, fd: cam.dist, td: fitDist }; },
      zoom: function (k) { tw = null; cam.dist = Math.max(minD, Math.min(maxD, cam.dist * k)); },
      size: size, stop: function () { alive = false; }, start: function () { shadowPass(); requestAnimationFrame(frame); }, cam: cam, gl: true
    };
    size(); cam.dist = fitDist; return api;
  }
