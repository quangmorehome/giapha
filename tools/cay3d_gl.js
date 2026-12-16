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
  "uniform vec3 uSunC; uniform vec3 uAmbT; uniform vec3 uAmbB; uniform float uFogK; uniform float uExp;\n" +
  "float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\n" +
  "float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}\n" +
  "float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}\n" +
  "float shadowAt(vec3 wp,vec3 n){vec4 lp=uLVP*vec4(wp+n*.05,1.);vec3 c=lp.xyz/lp.w*.5+.5;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.)return 1.;float s=0.;float tx=1./uShN;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(uSh,vec3(c.xy+vec2(float(i),float(j))*tx*1.3,c.z-.0015));return s/9.;}\n" +
  "vec3 lin(vec3 c){return pow(c,vec3(2.2));}\n" +
  "vec3 shade(vec3 alb,vec3 N,vec3 wp,float sh,float ao,float spec,float tr){vec3 V=normalize(uCam-wp);vec3 L=normalize(uL);float nl=dot(N,L);float dif=max(nl,0.);vec3 sky=mix(uAmbB,uAmbT,N.y*.5+.5);vec3 H=normalize(L+V);float sp=pow(max(dot(N,H),0.),42.)*spec;float back=max(-nl,0.)*tr;vec3 col=alb*(uSunC*dif*sh+sky*ao+uSunC*back*sh*.45)+uSunC*sp*sh*.2;float rim=pow(1.-max(dot(N,V),0.),3.);col+=uSunC*rim*.05*ao*(.3+.7*sh);return col;}\n" +
  "vec3 fin(vec3 c,vec3 wp){float d=length(uCam-wp);float f=smoothstep(uFogR.x,uFogR.y,d);c=mix(c,lin(uFogC),f*uFogK);c=vec3(1.)-exp(-c*uExp);return pow(c,vec3(1./2.2));}\n";
  var SKYFN = "uniform vec3 uSkyZ;uniform vec3 uSkyM;uniform vec3 uSkyH;uniform vec3 uSunD;uniform vec3 uMoonD;uniform vec3 uSunG;uniform float uNight;uniform float uSunUp;\n" +
  "vec3 skyBase(vec3 d){float y=d.y;vec3 c=mix(uSkyH,uSkyM,smoothstep(0.,.22,y));c=mix(c,uSkyZ,smoothstep(.15,.9,y));float s=max(dot(d,uSunD),0.);c+=uSunG*(pow(s,5.)*.20+pow(s,40.)*.45);float m=max(dot(d,uMoonD),0.);c+=vec3(.5,.6,.9)*uNight*(pow(m,30.)*.16+pow(m,500.)*.6);return c;}\n";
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
  " vec3 crev=lin(vec3(.13,.08,.05)),ridge=lin(vec3(.78,.58,.37)),mid=lin(vec3(.48,.33,.20));\n" +
  " vec3 alb=mix(crev,mix(mid,ridge,smoothstep(.45,.95,h)),smoothstep(.1,.6,h));\n" +
  " float mossN=fbm(vP.xz*2.2+vP.y*1.3);float moss=smoothstep(.45,.7,mossN)*smoothstep(.2,.95,vN.y+.25)*(1.-smoothstep(1.2,5.,vP.y-uGy));\n" +
  " alb=mix(alb,lin(vec3(.60,.57,.50)),smoothstep(.7,.95,h)*.12*(1.-moss));alb=mix(alb,lin(vec3(.20,.33,.12)),moss*.85);float lich=smoothstep(.72,.8,vn(vP.xz*9.+vP.y*4.));alb=mix(alb,lin(vec3(.62,.66,.45)),lich*.35);\n" +
  " float ao=mix(.35,1.,smoothstep(0.,.65,h))*(.55+.45*smoothstep(uGy,uGy+3.,vP.y));\n" +
  " float sh=shadowAt(vP,N);vec3 col=shade(alb,N,vP,sh,ao,.16,0.);\n" +
  " float gl=clamp(vG,0.,1.);if(uDim>0.){float lu=dot(col,vec3(.3,.5,.2));col=mix(col,vec3(lu)*.55,uDim*(1.-gl));}\n" +
  " if(gl>0.){float pu=.5+.5*sin(vUV.y*5.-uTime*3.2);col=mix(col,vec3(1.6,1.0,.25)*(.7+.5*pu),gl*.6);}\n" +
  " o=vec4(fin(col,vP),1.);}";
  SRC.leafVS = "#version 300 es\nlayout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aUV;layout(location=3) in vec4 aC;layout(location=4) in float aW;layout(location=5) in float aG;uniform mat4 uVP;uniform float uTime;out vec3 vP;out vec3 vN;out vec2 vUV;out vec4 vC;out float vG;\n" +
  "void main(){vec3 p=aP;float w=aW*.07;p.x+=w*(sin(uTime*1.6+aP.x*1.3+aP.z)*.6+sin(uTime*3.1+aP.y*2.1)*.4);p.y+=w*.5*sin(uTime*2.3+aP.z*1.7);p.z+=w*sin(uTime*1.9+aP.y+aP.x*.8)*.6;vP=p;vN=aN;vUV=aUV;vC=aC;vG=aG;gl_Position=uVP*vec4(p,1.);}";
  SRC.leafFS = GLSL_COMMON + "in vec3 vP;in vec3 vN;in vec2 vUV;in vec4 vC;in float vG;out vec4 o;uniform sampler2D uAt;\n" +
  "void main(){vec4 t=texture(uAt,vUV);if(t.a<.5)discard;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;\n" +
  " vec3 alb=lin(vC.rgb)*(.55+.9*t.r);float sh=shadowAt(vP,N);vec3 col=shade(alb,N,vP,sh,vC.a,.45,.85);\n" +
  " float gl=clamp(vG,0.,1.);if(uDim>0.){float lu=dot(col,vec3(.3,.5,.2));col=mix(col,vec3(lu)*.5,uDim*(1.-gl));}\n" +
  " if(gl>0.)col+=vec3(.55,.36,.06)*gl;o=vec4(fin(col,vP),1.);}";
  SRC.plVS = "#version 300 es\nlayout(location=0) in vec3 aC;layout(location=1) in vec2 aK;layout(location=2) in vec3 aCol;layout(location=3) in float aS;layout(location=4) in float aI;layout(location=5) in float aPS;\n" +
  "uniform mat4 uVP;uniform vec3 uR;uniform vec3 uU;uniform float uSel;uniform float uHov;uniform float uScale;out vec2 vK;out vec3 vCol;out float vSt;out vec3 vP;\n" +
  "void main(){float a=(fract(sin(aI*12.9898)*43758.5)-.5)*.8;float cs=cos(a),sn=sin(a);vec2 k=vec2(aK.x*cs-aK.y*sn,aK.x*sn+aK.y*cs);float st=aI==uSel?2.:(aI==uHov?1.:0.);float sz=aS*uScale*(1.+.22*step(1.5,st)+.1*step(.5,st)*step(st,1.5));vec3 p=aC+(uR*k.x*.72+uU*k.y)*sz;vK=aK;vCol=aCol;vSt=st+(aPS>.5?10.:0.);vP=p;gl_Position=uVP*vec4(p,1.);}";
  SRC.plFS = "#version 300 es\nprecision highp float;in vec2 vK;in vec3 vCol;in float vSt;in vec3 vP;out vec4 o;uniform sampler2D uAt;uniform float uDim;uniform vec3 uCam;uniform float uTime;uniform vec3 uFogC;uniform vec2 uFogR;\n" +
  "void main(){vec2 uv=(vec2(vK.x*.5+.5,vK.y*.5+.5))*.5;vec4 t=texture(uAt,uv);if(t.a<.5)discard;float path=step(9.5,vSt);float st=vSt-path*10.;\n" +
  " vec3 c=vCol*(.38+.5*t.r);float hl=pow(max(0.,1.-length(vK-vec2(-.3,.35))*1.15),2.2);c+=vec3(1.,.95,.85)*hl*.16;float rim=pow(1.-clamp(length(vK*vec2(.9,.62)),0.,1.),.5);c*=.82+.3*rim;\n" +
  " c+=vCol*.1;if(st>.5)c+=vec3(.14,.1,.03)*(st>1.5?1.:.5);if(path>.5)c+=vec3(.1,.07,.01);\n" +
  " if(uDim>0.&&path<.5&&st<.5){float lu=dot(c,vec3(.3,.5,.2));c=mix(c,vec3(lu)*.55,uDim);}\n" +
  " float d=length(uCam-vP);float f=smoothstep(uFogR.x,uFogR.y,d);c=mix(c,uFogC,f*.55);o=vec4(c,1.);}";
  SRC.haloFS = "#version 300 es\nprecision highp float;in vec2 vK;in vec3 vCol;in float vSt;in vec3 vP;out vec4 o;void main(){float path=step(9.5,vSt);float st=vSt-path*10.;float a=st>1.5?.8:(st>.5?.5:(path>.5?.3:0.));if(a<=0.)discard;float r=length(vK);float g=exp(-r*r*4.)*a;o=vec4(vec3(1.,.62,.2)*g,g*.8);}";
SRC.grVS = "#version 300 es\nlayout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in float aW;uniform mat4 uVP;out vec3 vP;out vec3 vN;out float vW;void main(){vP=aP;vN=aN;vW=aW;gl_Position=uVP*vec4(aP,1.);}";
  SRC.grFS = GLSL_COMMON + "in vec3 vP;in vec3 vN;in float vW;out vec4 o;uniform float uTr;uniform float uGy;uniform float uHazeD;uniform vec3 uHazeC;\n" +
  "void main(){\n" +
  " vec3 N=normalize(vN);float r=length(vP.xz);float up=N.y;\n" +
  " float n=fbm(vP.xz*.9);float n2=vn(vP.xz*13.);float n3=vn(vP.xz*55.);\n" +
  " vec3 g1=lin(vec3(.14,.34,.07)),g2=lin(vec3(.30,.52,.11)),g3=lin(vec3(.50,.62,.16));\n" +
  " vec3 alb=mix(g1,g2,smoothstep(.25,.75,n));alb=mix(alb,g3,smoothstep(.62,.9,fbm(vP.xz*.25+4.))*.55);\n" +
  " alb*=.80+.35*n3*.7+.2*n2;\n" +
  " float fl=step(.982,vn(vP.xz*9.))*smoothstep(.4,.6,n)*(1.-smoothstep(30.,70.,r));\n" +
  " vec3 fc=mix(vec3(.95,.85,.25),vec3(.97,.97,1.),step(.5,vn(vP.xz*9.+3.)));alb=mix(alb,lin(fc),fl*.9);\n" +
  " float dirtM=smoothstep(uTr*3.8,uTr*1.2,r)*(.6+.4*n);alb=mix(alb,lin(vec3(.26,.17,.10)),dirtM);\n" +
  " float slope=1.-smoothstep(.42,.72,up);\n" +
  " vec3 rock=lin(mix(vec3(.34,.30,.27),vec3(.52,.47,.42),fbm(vP.xz*.4+vP.y*.3)));\n" +
  " alb=mix(alb,rock,slope);\n" +
  " float hh=vP.y-uGy;\n" +
  " vec3 forest=lin(vec3(.05,.17,.05))*(.7+.6*vn(vP.xz*3.));alb=mix(alb,forest,smoothstep(2.,9.,hh)*(1.-smoothstep(22.,36.,hh))*(1.-slope*.7));alb=mix(alb,rock*(.85+.3*n),smoothstep(24.,40.,hh));\n" +
  " float snow=smoothstep(42.,54.,hh+(fbm(vP.xz*.1)-.5)*16.)*smoothstep(.3,.7,up);alb=mix(alb,lin(vec3(.95,.97,1.)),snow);\n" +
  " alb=mix(alb,alb*.4+lin(vec3(.06,.05,.04)),vW*.85);\n" +
  " float sh=shadowAt(vP,N);float ao=(.6+.4*smoothstep(uTr*.9,uTr*3.5,r));\n" +
  " vec3 col=shade(alb,N,vP,sh,ao,.03,0.);\n" +
  " float d=length(uCam-vP);float hz=1.-exp(-d*uHazeD);hz*=smoothstep(25.,170.,d);\n" +
  " col=mix(col,lin(uHazeC),clamp(hz,0.,.97));\n" +
  " o=vec4(fin(col,vP),1.);\n" +
  "}\n";
  SRC.wtVS = "#version 300 es\nlayout(location=0) in vec3 aP;layout(location=1) in vec2 aUV;layout(location=2) in float aF;uniform mat4 uVP;out vec3 vP;out vec2 vUV;out float vF;void main(){vP=aP;vUV=aUV;vF=aF;gl_Position=uVP*vec4(aP,1.);}";
  SRC.wtFS = GLSL_COMMON + SKYFN + "in vec3 vP;in vec2 vUV;in float vF;out vec4 o;uniform vec3 uWF;\n" +
  "void main(){\n" +
  " vec3 V=normalize(uCam-vP);float edge=abs(vUV.x);float fl=uTime;\n" +
  " vec2 rp=vec2(vUV.x*3.,vUV.y*.45-fl*(.7+vF*4.));\n" +
  " float n1=vn(rp*2.),n2=vn(rp*5.+3.);\n" +
  " vec3 wn=normalize(vec3((n1-.5)*.25+(n2-.5)*.12,1.,(vn(rp*2.+9.)-.5)*.25));\n" +
  " float fr=pow(1.-max(dot(wn,V),0.),2.6);vec3 R=reflect(-V,wn);R.y=abs(R.y);\n" +
  " vec3 skyc=lin(skyBase(normalize(R)));\n" +
  " vec3 deep=lin(vec3(.02,.10,.13)),shal=lin(vec3(.08,.26,.22));\n" +
  " vec3 wc=mix(mix(deep,shal,smoothstep(.5,1.,edge)*.8),skyc*1.05,.3+.7*fr);\n" +
  " wc+=uSunG*pow(max(dot(R,uSunD),0.),180.)*3.*(.6+.8*n2)+vec3(.5,.6,1.)*uNight*pow(max(dot(R,uMoonD),0.),220.)*2.5;\n" +
  " float foam=smoothstep(.76,1.,edge)*(.4+.6*vn(rp*9.))+0.;\n" +
  " if(vF>.5){float st=vn(vec2(vUV.x*22.,vUV.y*.8-fl*7.));float st2=vn(vec2(vUV.x*50.+3.,vUV.y*1.6-fl*11.));float w=smoothstep(.35,.75,st*.6+st2*.5);\n" +
  "  vec3 wh=vec3(.9,.95,1.)*(.35+.65*dot(uSunC,vec3(.3))/3.+.12);wc=mix(wc*1.4,wh,w*.85+.2);foam=0.;}\n" +
  " float dwf=length(vP.xz-uWF.xz);float pool=(1.-smoothstep(2.,10.,dwf))*(1.-step(.5,vF));foam+=pool*(.5+.5*vn(vP.xz*4.-fl));\n" +
  " vec3 fcol=vec3(.9,.95,1.)*(.25+.75*dot(uSunC,vec3(.3))/3.)+uAmbT*.9;\n" +
  " wc=mix(wc,fcol,clamp(foam,0.,1.)*.9);\n" +
  " float alpha=1.-smoothstep(.86,1.,edge)*.92;\n" +
  " o=vec4(fin(wc,vP),alpha);\n" +
  "}\n";
  SRC.anVS = "#version 300 es\n" + "layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec3 aC;uniform mat4 uVP;uniform mat4 uM;out vec3 vP;out vec3 vN;out vec3 vC;\n" +
  "void main(){vec4 w=uM*vec4(aP,1.);vP=w.xyz;vN=mat3(uM)*aN;vC=aC;gl_Position=uVP*w;}\n";
  SRC.anFS = GLSL_COMMON + "in vec3 vP;in vec3 vN;in vec3 vC;out vec4 o;uniform float uGy0;uniform float uBlob;\n" +
  "void main(){\n" +
  " if(uBlob>.5){float a=.42*(1.-smoothstep(.15,1.,vC.x));o=vec4(0.,0.,0.,a);return;}\n" +
  " vec3 N=normalize(vN);float fur=.82+.3*vn(vP.xz*38.+vP.y*26.)+.1*vn(vP.xz*110.);\n" +
  " vec3 alb=lin(vC)*fur;float sh=1.;float ao=.5+.5*smoothstep(0.,.28,vP.y-uGy0);\n" +
  " vec3 col=shade(alb,N,vP,sh,ao,.05,.2);o=vec4(fin(col,vP),1.);\n" +
  "}\n";
  SRC.skyVS = "#version 300 es\nout vec2 vUv;void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));vUv=p*2.-1.;gl_Position=vec4(vUv,.9999,1.);}";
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
  SRC.ptVS = "#version 300 es\nlayout(location=0) in vec3 aP;layout(location=1) in float aPh;uniform mat4 uVP;uniform float uTime;uniform float uPx;uniform vec3 uCam;out float vA;\n" +
  "void main(){vec3 p=aP+vec3(sin(uTime*.31+aPh*6.),sin(uTime*.47+aPh*9.)*.6,cos(uTime*.37+aPh*5.))*.55;gl_Position=uVP*vec4(p,1.);float d=length(uCam-p);gl_PointSize=clamp(uPx*(.07+.05*fract(aPh*7.))/d*10.,1.5,14.);vA=.35+.65*(.5+.5*sin(uTime*1.7+aPh*40.));}";
  SRC.ptFS = "#version 300 es\nprecision highp float;in float vA;out vec4 o;uniform float uPA;void main(){vec2 c=gl_PointCoord*2.-1.;float g=exp(-dot(c,c)*3.2)*vA*uPA;o=vec4(vec3(1.,.9,.5)*g,g);}";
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
        vb.v.push(p[0], p[1], p[2], d[0], d[1], d[2], j / sides * Math.max(.4, r * 1.1), len * (uvs || 1)); gb.push(0); vb.n++;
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
  var PAL = [[.34, .70, .17], [.44, .78, .21], [.27, .62, .14], [.55, .80, .24], [.20, .52, .12], [.40, .72, .20]];
  var AUT = [[.90, .70, .16], [.85, .45, .10]];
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

  // ======== môi trường: giờ trong ngày, địa hình, sông, thú ========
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
    var Z = kfAt(h, "Z"), M = kfAt(h, "M"), H = kfAt(h, "H"), el = (h - 6) / 12 * Math.PI, az0 = .7;
    var sd = V3.norm([Math.cos(el) * Math.cos(az0), Math.sin(el) * .9, Math.cos(el) * Math.sin(az0)]), md = V3.norm([-sd[0], -sd[1] * .6, -sd[2]]), se = sd[1];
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
  function hsh(i, j) { var n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return n - Math.floor(n); }
  function vnz(x, y) { var i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); var a = hsh(i, j), b = hsh(i + 1, j), c = hsh(i, j + 1), d = hsh(i + 1, j + 1); return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy; }
  function fbmz(x, y, o) { var s = 0, a = .5; for (var k = 0; k < o; k++) { s += a * vnz(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= .5; } return s; }
  function buildTerrain(B) {
    var gy = B.gy, RF = B.R + 9, Rr = B.R * 1.25 + 9, RT = 235, i, j, k;
    var L = [[-2.5, 235], [-2.45, 185], [-2.3, 150], [-2.05, 128], [-1.8, 86], [-1.5, 56], [-1.2, Rr + 14], [-.8, Rr + 3], [-.35, Rr], [.15, Rr + 6], [.6, Rr + 22], [1.0, 64], [1.35, 100], [1.6, 150], [1.75, 232]];
    var pts = catmull(L.map(function (a) { return [a[1] * Math.cos(a[0]), 0, a[1] * Math.sin(a[0])]; }), 6), NP = pts.length, kf = 18, kEnd = 36, WF = pts[kf];
    function raw(x, z) {
      var r = Math.sqrt(x * x + z * z), fl = ss(RF + 6, RF + 70, r), ang = Math.atan2(z, x);
      var hills = (fbmz(x * .018, z * .018, 4) - .48) * 11 * fl + (fbmz(x * .06 + 5, z * .06, 3) - .5) * 2.2 * ss(RF, RF + 30, r), rip = (fbmz(x * .35, z * .35, 3) - .5) * .25;
      var mw = .55 + .9 * fbmz(Math.cos(ang) * 1.6 + 4, Math.sin(ang) * 1.6 + 4, 3), mr = ss(125, 215, r), rid = 1 - Math.abs(2 * fbmz(x * .017 + 3, z * .017 - 2, 5) - 1);
      var m = Math.pow(rid, 1.5) * 52 * mw * mr + fbmz(x * .03, z * .03, 4) * 14 * mr + (fbmz(x * .07 + 8, z * .07, 4) - .5) * 9 * mr, dx = x - WF[0], dz = z - WF[2], mass = 22 * Math.exp(-(dx * dx + dz * dz) / 3600);
      return gy + hills + rip + m + mass;
    }
    var yw = [], wd = [];
    for (k = 0; k < NP; k++) {
      if (k < kf) { var rv = raw(pts[k][0], pts[k][2]) - .8; yw.push(k ? Math.min(yw[k - 1], rv) : rv); }
      else if (k <= kEnd) { var t = (k - kf) / (kEnd - kf); yw.push(gy - .65 + 5.2 * Math.pow(1 - t, 2.2)); }
      else yw.push(gy - .65);
      wd.push(k < kf ? 2.6 + 1.6 * (k / kf) : 4.2 + 4.6 * ss(kf, kEnd, k) - (k > kEnd ? 2.0 * ss(kEnd, NP - 1, k) : 0));
    }
    yw[kf - 1] = Math.max(yw[kf - 1], gy + 12);
    function riv(x, z) {
      var best = 1e9, by = 0, bw = 1;
      for (var q = 0; q < NP - 1; q++) {
        var ax = pts[q][0], az = pts[q][2], dx = pts[q + 1][0] - ax, dz = pts[q + 1][2] - az, l2 = dx * dx + dz * dz || 1, t = ((x - ax) * dx + (z - az) * dz) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t;
        var px = ax + dx * t, pz = az + dz * t, d = (x - px) * (x - px) + (z - pz) * (z - pz);
        if (d < best) { best = d; by = yw[q] + (yw[q + 1] - yw[q]) * t; bw = wd[q] + (wd[q + 1] - wd[q]) * t; }
      }
      return { d: Math.sqrt(best), y: by, w: bw };
    }
    function hAt(x, z) { var q = riv(x, z); return Math.min(raw(x, z), q.y - .5 + Math.max(0, q.d - q.w * .6) * .9); }
    var RINGS = 110, SEG = 240, pos = [], wet = [], idx = [], nrm;
    for (i = 0; i <= RINGS; i++) {
      var rr = RT * Math.pow(i / RINGS, 1.6);
      for (j = 0; j <= SEG; j++) {
        var a = j / SEG * 6.28318, x = rr * Math.cos(a), z = rr * Math.sin(a), q = riv(x, z), h = Math.min(raw(x, z), q.y - .5 + Math.max(0, q.d - q.w * .6) * .9);
        pos.push(x, h, z); wet.push(1 - ss(q.w * .7, q.w * 1.9, q.d));
      }
    }
    for (i = 0; i < RINGS; i++) for (j = 0; j < SEG; j++) { var a0 = i * (SEG + 1) + j, b0 = a0 + SEG + 1; idx.push(a0, b0, a0 + 1, a0 + 1, b0, b0 + 1); }
    nrm = new Float32Array(pos.length);
    for (i = 0; i < idx.length; i += 3) {
      var ia = idx[i] * 3, ib = idx[i + 1] * 3, ic = idx[i + 2] * 3, e1 = [pos[ib] - pos[ia], pos[ib + 1] - pos[ia + 1], pos[ib + 2] - pos[ia + 2]], e2 = [pos[ic] - pos[ia], pos[ic + 1] - pos[ia + 1], pos[ic + 2] - pos[ia + 2]], cr = V3.cross(e2, e1);
      [ia, ib, ic].forEach(function (o) { nrm[o] += cr[0]; nrm[o + 1] += cr[1]; nrm[o + 2] += cr[2]; });
    }
    for (i = 0; i <= RINGS; i++) {
      var s0 = i * (SEG + 1) * 3, s1 = s0 + SEG * 3;
      for (k = 0; k < 3; k++) { var sm = nrm[s0 + k] + nrm[s1 + k]; nrm[s0 + k] = nrm[s1 + k] = sm; }
      if (i === 0) { var tx = 0, ty = 0, tz2 = 0; for (j = 0; j <= SEG; j++) { tx += nrm[j * 3]; ty += nrm[j * 3 + 1]; tz2 += nrm[j * 3 + 2]; } for (j = 0; j <= SEG; j++) { nrm[j * 3] = tx; nrm[j * 3 + 1] = ty; nrm[j * 3 + 2] = tz2; } }
    }
    for (i = 0; i < nrm.length; i += 3) { var nl = Math.sqrt(nrm[i] * nrm[i] + nrm[i + 1] * nrm[i + 1] + nrm[i + 2] * nrm[i + 2]) || 1; nrm[i] /= nl; nrm[i + 1] /= nl; nrm[i + 2] /= nl; }
    var tv = new Float32Array(pos.length / 3 * 7); for (i = 0; i < pos.length / 3; i++) { tv[i * 7] = pos[i * 3]; tv[i * 7 + 1] = pos[i * 3 + 1]; tv[i * 7 + 2] = pos[i * 3 + 2]; tv[i * 7 + 3] = nrm[i * 3]; tv[i * 7 + 4] = nrm[i * 3 + 1]; tv[i * 7 + 5] = nrm[i * 3 + 2]; tv[i * 7 + 6] = wet[i]; }
    // dải nước
    var rv2 = [], ri2 = [], ln = 0;
    for (k = 0; k < NP; k++) {
      var p0 = pts[k], tg = k > 0 && k < NP - 1 ? [pts[k + 1][0] - pts[k - 1][0], pts[k + 1][2] - pts[k - 1][2]] : (k === 0 ? [pts[1][0] - p0[0], pts[1][2] - p0[2]] : [p0[0] - pts[k - 1][0], p0[2] - pts[k - 1][2]]), tl = Math.hypot(tg[0], tg[1]) || 1, nx = -tg[1] / tl, nz = tg[0] / tl;
      if (k > 0) ln += Math.hypot(p0[0] - pts[k - 1][0], p0[2] - pts[k - 1][2]);
      var w = wd[k] * .95, st1 = k < NP - 1 ? Math.abs(yw[k + 1] - yw[k]) / Math.max(.5, Math.hypot(pts[k + 1][0] - p0[0], pts[k + 1][2] - p0[2])) : 0, st0 = k > 0 ? Math.abs(yw[k] - yw[k - 1]) / Math.max(.5, Math.hypot(p0[0] - pts[k - 1][0], p0[2] - pts[k - 1][2])) : 0, fF = (st1 > .9 || st0 > .9) ? 1 : 0;
      rv2.push(p0[0] + nx * w, yw[k] + .03, p0[2] + nz * w, -1, ln, fF, p0[0] - nx * w, yw[k] + .03, p0[2] - nz * w, 1, ln, fF);
      if (k < NP - 1) { var b = k * 2; ri2.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    }
    var wv = []; for (k = 0; k < rv2.length; k += 12) { wv.push(rv2[k], rv2[k + 1], rv2[k + 2], rv2[k + 3], rv2[k + 4], rv2[k + 5]); wv.push(rv2[k + 6], rv2[k + 7], rv2[k + 8], rv2[k + 9], rv2[k + 10], rv2[k + 11]); }
    return { tv: tv, idx: idx, wv: new Float32Array(wv), wi: ri2, hAt: hAt, WF: [WF[0], yw[kf], WF[2]], Rr: Rr };
  }
  // ---- thú vật (lưới ellipsoid đơn giản) ----
  function ell(m, c, r, col) {
    var LA = 8, LO = 12, b = m.v.length / 9, i, j;
    for (i = 0; i <= LA; i++) { var th = i / LA * Math.PI, st = Math.sin(th), ct = Math.cos(th); for (j = 0; j <= LO; j++) { var ph = j / LO * 6.28318, x = st * Math.cos(ph), z = st * Math.sin(ph), nx = x / r[0], ny = ct / r[1], nz = z / r[2], nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1; m.v.push(c[0] + x * r[0], c[1] + ct * r[1], c[2] + z * r[2], nx / nl, ny / nl, nz / nl, col[0], col[1], col[2]); } }
    for (i = 0; i < LA; i++) for (j = 0; j < LO; j++) { var a = b + i * (LO + 1) + j, bb = a + LO + 1; m.i.push(a, bb, a + 1, a + 1, bb, bb + 1); }
  }
  function animalSpecs() {
    var S = {}, m, bd, hd;
    // hươu
    bd = { v: [], i: [] }; hd = { v: [], i: [] }; var T = [.64, .43, .25], Tl = [.82, .68, .5], D = [.38, .26, .15];
    ell(bd, [0, .78, 0], [.55, .26, .22], T); ell(bd, [-.4, .8, 0], [.3, .27, .23], T); ell(bd, [.1, .64, 0], [.45, .15, .19], Tl); ell(bd, [-.72, .9, 0], [.06, .1, .05], [.95, .92, .85]);
    [[.38, .1], [.38, -.1], [-.4, .1], [-.4, -.1]].forEach(function (l) { ell(bd, [l[0], .4, l[1]], [.045, .40, .045], D); ell(bd, [l[0], .03, l[1]], [.05, .04, .05], [.12, .09, .07]); });
    ell(hd, [.32, 0, 0], [.36, .11, .09], T); ell(hd, [.80, -.02, 0], [.2, .1, .08], T); ell(hd, [.99, -.04, 0], [.07, .05, .05], [.1, .07, .06]); ell(hd, [.74, .1, .1], [.04, .11, .025], D); ell(hd, [.74, .1, -.1], [.04, .11, .025], D); ell(hd, [.86, .03, .07], [.02, .02, .02], [.04, .03, .03]); ell(hd, [.86, .03, -.07], [.02, .02, .02], [.04, .03, .03]);
    S.deer = { body: bd, head: hd, pivot: [.5, .82, 0], scale: 1, phi0: .85, phi1: -.95 };
    // nai con (đốm)
    bd = { v: [], i: [] }; hd = { v: [], i: [] };
    ell(bd, [0, .78, 0], [.55, .26, .22], [.70, .48, .27]); ell(bd, [-.4, .8, 0], [.3, .27, .23], [.70, .48, .27]); ell(bd, [.1, .64, 0], [.45, .15, .19], [.9, .8, .62]);
    for (var q = 0; q < 12; q++) ell(bd, [-.55 + q * .09, 1.02 - Math.abs(q - 5) * .004 + (q % 2 ? .01 : -.005), (q % 3 - 1) * .11], [.035, .012, .035], [.96, .93, .86]);
    [[.38, .1], [.38, -.1], [-.4, .1], [-.4, -.1]].forEach(function (l) { ell(bd, [l[0], .4, l[1]], [.05, .40, .05], [.5, .34, .2]); });
    ell(hd, [.32, 0, 0], [.36, .12, .1], [.7, .48, .27]); ell(hd, [.80, -.02, 0], [.21, .11, .09], [.72, .5, .29]); ell(hd, [.99, -.04, 0], [.07, .05, .05], [.1, .07, .06]); ell(hd, [.74, .1, .11], [.045, .12, .03], [.5, .34, .2]); ell(hd, [.74, .1, -.11], [.045, .12, .03], [.5, .34, .2]);
    S.fawn = { body: bd, head: hd, pivot: [.5, .82, 0], scale: .62, phi0: .8, phi1: -.95 };
    // thỏ
    bd = { v: [], i: [] }; hd = { v: [], i: [] };
    ell(bd, [0, .22, 0], [.30, .19, .16], [.76, .72, .66]); ell(bd, [-.3, .24, 0], [.06, .06, .06], [.97, .96, .94]); ell(bd, [-.16, .09, .1], [.13, .08, .05], [.66, .62, .56]); ell(bd, [-.16, .09, -.1], [.13, .08, .05], [.66, .62, .56]); ell(bd, [.2, .07, .07], [.04, .07, .04], [.7, .66, .6]); ell(bd, [.2, .07, -.07], [.04, .07, .04], [.7, .66, .6]);
    ell(hd, [.12, 0, 0], [.13, .1, .085], [.78, .74, .68]); ell(hd, [.23, -.02, 0], [.04, .03, .04], [.9, .6, .6]); ell(hd, [.04, .2, .035], [.026, .15, .02], [.8, .74, .68]); ell(hd, [.04, .2, -.035], [.026, .15, .02], [.8, .74, .68]); ell(hd, [.17, .04, .06], [.018, .018, .018], [.05, .04, .04]); ell(hd, [.17, .04, -.06], [.018, .018, .018], [.05, .04, .04]);
    S.rabbit = { body: bd, head: hd, pivot: [.24, .3, 0], scale: 1.7, phi0: .45, phi1: -.7 };
    // gấu con
    bd = { v: [], i: [] }; hd = { v: [], i: [] };
    ell(bd, [0, .4, 0], [.44, .31, .29], [.26, .17, .10]); ell(bd, [-.26, .42, 0], [.3, .3, .27], [.26, .17, .10]);
    [[.26, .17], [.26, -.17], [-.3, .17], [-.3, -.17]].forEach(function (l) { ell(bd, [l[0], .15, l[1]], [.11, .16, .1], [.2, .13, .08]); });
    ell(hd, [.16, 0, 0], [.2, .17, .16], [.28, .18, .11]); ell(hd, [.33, -.05, 0], [.1, .075, .08], [.62, .47, .32]); ell(hd, [.42, -.02, 0], [.03, .025, .03], [.05, .04, .04]); ell(hd, [.07, .17, .12], [.06, .06, .03], [.24, .15, .09]); ell(hd, [.07, .17, -.12], [.06, .06, .03], [.24, .15, .09]); ell(hd, [.28, .05, .07], [.018, .018, .018], [.03, .03, .03]); ell(hd, [.28, .05, -.07], [.018, .018, .018], [.03, .03, .03]);
    S.bear = { body: bd, head: hd, pivot: [.44, .5, 0], scale: 1.3, phi0: .1, phi1: -.7 };
    return S;
  }
  function mT(x, y, z) { var o = new Float32Array(16); o[0] = o[5] = o[10] = o[15] = 1; o[12] = x; o[13] = y; o[14] = z; return o; }
  function mRy(a) { var c = Math.cos(a), s = Math.sin(a), o = new Float32Array(16); o[0] = c; o[2] = -s; o[5] = 1; o[8] = s; o[10] = c; o[15] = 1; return o; }
  function mRz(a) { var c = Math.cos(a), s = Math.sin(a), o = new Float32Array(16); o[0] = c; o[1] = s; o[4] = -s; o[5] = c; o[10] = 1; o[15] = 1; return o; }
  function mS(k) { var o = new Float32Array(16); o[0] = o[5] = o[10] = k; o[15] = 1; return o; }
  function buildGL(B, hAt) {
    var bark = { v: [], i: [], n: 0 }, bg = [], fol = { v: [], i: [], n: 0 }, fg = [], r = rnd(20240), gy = B.gy, nodes = B.nodes, items = B.items;
    var rt = Math.max(B.root.rad * 2.5, B.R * .14, 1.0);
    // ---- thân + rễ ----
    var trunkPts = [], topY = rt * .35; for (var k = 0; k <= 10; k++) { var u = k / 10; trunkPts.push([Math.sin(u * 3.1) * .12 * rt, gy - .6 + (topY - gy + .6) * u, Math.cos(u * 2.3) * .10 * rt]); }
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
      var C = catmull(P, 3), r1 = n.rad * (n.ch.length ? 3.3 : 1.7), r0 = Math.min(rAt * .94, r1 * 2.5 + .03); if (r0 < r1) r0 = r1 * 1.15;
      n.rA = r0; n.rB = r1;
      var tube = Tube(C, function (u) { return r1 + (r0 - r1) * Math.pow(1 - u, 1.9); }, 12, function (a, u) { return 1 + .11 * Math.sin(a * 3 + u * 5 + n.ph) + .05 * Math.sin(a * 7 - u * 11) + .03 * Math.sin(a * 13 + u * 23) + .08 * Math.pow(Math.abs(Math.sin(a * 2 + u * 4 + n.ph)), 3) * (1 - u); }, bark, bg, .7);
      n.vr = [tube.start, tube.count]; n.C = C;
      // cành nhỏ + lá bám vào cành
      var f0 = fol.n, nT = Math.max(4, Math.min(14, Math.round(len * 3.4))) + (n.ch.length ? 0 : 5);
      for (var tI = 0; tI < nT; tI++) {
        var tf = .28 + .72 * ((tI + rn() * .8) / nT), ti = Math.min(C.length - 2, Math.max(1, Math.floor(tf * (C.length - 1)))), bp = C[ti], tg = V3.norm(V3.sub(C[ti + 1], C[ti - 1]));
        var side = V3.norm(V3.cross(tg, [rn() - .5, .5 + rn() * .5, rn() - .5])), sgn = rn() < .5 ? -1 : 1, dir = V3.norm(V3.add(V3.add(V3.mul(tg, .55), V3.mul(side, sgn * .9)), [0, .35, 0])), tl = .5 + rn() * .6, tw = [V3.sub(bp, V3.mul(dir, .05))];
        for (var z = 1; z <= 4; z++) { var tz = z / 4; tw.push(V3.add(bp, V3.add(V3.mul(dir, tl * tz), [(rn() - .5) * .06, -tz * tz * .12 * tl + tz * .04, (rn() - .5) * .06]))); }
        var tc = catmull(tw, 2); Tube(tc, function (u) { return .032 * (1 - u * .75) + .006; }, 6, null, bark, bg, 1);
        var nL = 7 + Math.floor(rn() * 4) + (n.ch.length ? 0 : 3), cen0 = V3.sub(bp, [0, .35, 0]);
        for (var l = 0; l < nL; l++) {
          var uu = .3 + .7 * l / (nL - 1), qi = Math.min(tc.length - 1, Math.floor(uu * (tc.length - 1))), q = tc[qi], tq = V3.norm(V3.sub(tc[Math.min(tc.length - 1, qi + 1)], tc[Math.max(0, qi - 1)]));
          var la = V3.norm(V3.add(V3.add(V3.mul(tq, .5), V3.mul(V3.norm([rn() - .5, rn() - .35, rn() - .5]), .85)), [0, .12, 0])), lb = V3.norm(V3.cross(la, V3.norm([rn() - .5, rn() - .1, rn() - .5]))), ls = .19 + rn() * .11;
          var lcol = rn() < .02 ? AUT[Math.floor(rn() * 2)] : PAL[Math.floor(rn() * PAL.length)], kk = .86 + rn() * .3 - n.d * .01;
          leafQuad(fol, V3.add(q, V3.mul(la, ls * .95)), la, lb, ls, Math.floor(rn() * 4), [Math.min(1, lcol[0] * kk), Math.min(1, lcol[1] * kk), Math.min(1, lcol[2] * kk)], .62 + .38 * uu, .4 + rn() * .6, cen0, fg);
        }
      }
      n.fr = [f0, fol.n - f0];
    });
    function addLeaf(center, c, spread, rn, d) {
      var a = V3.norm([(rn() - .5) * 1.4, -.3 - rn() * .9, (rn() - .5) * 1.4]), b = V3.norm(V3.cross(a, V3.norm([rn() - .5, rn() - .1, rn() - .5]))), col;
      if (rn() < .015) col = AUT[Math.floor(rn() * 2)]; else col = PAL[Math.floor(rn() * PAL.length)];
      var k = .78 + rn() * .38 - d * .012, dist = Math.min(1, V3.len(V3.sub(c, center)) / (spread * 1.3 + .3)), s = .19 + rn() * .10;
      leafQuad(fol, c, a, b, s, Math.floor(rn() * 4), [col[0] * k, col[1] * k, col[2] * k], .5 + .5 * dist, .4 + rn() * .6, center, fg);
    }
    // ---- lá rụng ----
    // ---- lá rụng ----
    var rr0 = B.R + 4; for (var fl = 0; fl < 130; fl++) {
      var fa = r() * 6.2832, fd = rt * 1.6 + Math.sqrt(r()) * rr0, fx = Math.cos(fa) * fd, fz = Math.sin(fa) * fd, fc = [fx, hAt(fx, fz) + .02, fz], ra = r() * 6.2832, aa = [Math.cos(ra), 0, Math.sin(ra)], bb = [-Math.sin(ra), 0, Math.cos(ra)];
      var cc = r() < .55 ? AUT[Math.floor(r() * 2)] : PAL[Math.floor(r() * PAL.length)], kq = .55 + r() * .4; leafQuad(fol, fc, aa, bb, .13 + r() * .07, Math.floor(r() * 4), [cc[0] * kq, cc[1] * kq, cc[2] * kq], .9, 0, [fc[0], fc[1] - 1, fc[2]], fg);
    }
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
    var cam = { yaw: .6, pitch: .17, dist: 14, vy: 0, vp: 0 }, tw = null, last = 0, idle = 0, alive = true, slow = 0, dimV = 0;
    var fitDist = 14, minD = 3.5, maxD = 40, path = {}, hover = "", VP = null, eye = [0, 0, 0], basis = null;
    var drag = false, ptrs = {}, pinch0 = 0, d0 = 0, moved = 0, t0 = 0, lx = 0, ly = 0, hitL = [];
    var font = (G.getComputedStyle(document.body).fontFamily || "sans-serif"), items = B.items, progs = {}, lost = false;
    var Lh = V3.norm([.52, .62, .58]), Rb = Math.max(B.R * 1.9 + 3, (B.maxD * B.dy + 3 - B.gy - 2.8) * .9, 9), SH = 2048, gc = [0, B.cy, 0];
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
    progs.gr = mkProg(SRC.grVS, SRC.grFS, "ground"); progs.wt = mkProg(SRC.wtVS, SRC.wtFS, "water"); progs.an = mkProg(SRC.anVS, SRC.anFS, "animal"); progs.sky = mkProg(SRC.skyVS, SRC.skyFS, "sky"); progs.pt = mkProg(SRC.ptVS, SRC.ptFS, "pt"); progs.sh = mkProg(SRC.shVS, SRC.shFS, "sh"); progs.shl = mkProg(SRC.shLVS, SRC.shLFS, "shl");

    var TR = buildTerrain(B), geo = buildGL(B, TR.hAt), M = {}, TD = null, TDh = -1, lightDirty = false, lastSh = 0;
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
      var col = it.dead ? [.88, .62, .20] : it.g === "f" ? [1, .45, .58] : it.g === "m" ? [.38, .85, .50] : [.90, .84, .42], K = [[-1, -1], [1, -1], [1, 1], [-1, 1]], b = pv.length / 10, sz = it.isSp ? .4 : .56;
      if (it.isSp && !it.dead) col = it.g === "f" ? [1, .55, .68] : [.45, .78, .95];
      for (var k = 0; k < 4; k++) { pv.push(it.x, it.y - .12, it.z, K[k][0], K[k][1], col[0], col[1], col[2], sz, ix); ps.push(0); }
      pi.push(b, b + 1, b + 2, b, b + 2, b + 3);
    });
    M.pl = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.pl.vao);
    M.pl.vb = vbo(new Float32Array(pv)); attr(0, 3, 10, 0); attr(1, 2, 10, 3); attr(2, 3, 10, 5); attr(3, 1, 10, 8); attr(4, 1, 10, 9);
    M.pl.sdata = new Float32Array(ps); M.pl.sb = vbo(M.pl.sdata, gl.DYNAMIC_DRAW); attr(5, 1, 1, 0); M.pl.ib = ibo(new Uint32Array(pi)); M.pl.n = pi.length;
    // địa hình + sông + thác
    var RIV = 0, RG = 235;
    M.gr = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.gr.vao); M.gr.vb = vbo(TR.tv); attr(0, 3, 7, 0); attr(1, 3, 7, 3); attr(2, 1, 7, 6); M.gr.ib = ibo(new Uint32Array(TR.idx)); M.gr.n = TR.idx.length;
    M.wt = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.wt.vao); M.wt.vb = vbo(TR.wv); attr(0, 3, 6, 0); attr(1, 2, 6, 3); attr(2, 1, 6, 5); M.wt.ib = ibo(new Uint32Array(TR.wi)); M.wt.n = TR.wi.length;
    // thú
    var SP = animalSpecs(), AN = {};
    Object.keys(SP).forEach(function (kk) {
      var sp = SP[kk], o = { sp: sp };
      ["body", "head"].forEach(function (g) {
        var m = sp[g], vv = gl.createVertexArray(); gl.bindVertexArray(vv); var vb = vbo(new Float32Array(m.v)); attr(0, 3, 9, 0); attr(1, 3, 9, 3); attr(2, 3, 9, 6); var ib = ibo(new Uint32Array(m.i)); o[g] = { vao: vv, n: m.i.length };
      });
      AN[kk] = o;
    });
    var bl = [], bli = [], BS = 18; bl.push(0, 0, 0, 0, 1, 0, 0, 0, 0); for (var bI = 0; bI <= BS; bI++) { var ba = bI / BS * 6.28318; bl.push(Math.cos(ba), 0, Math.sin(ba), 0, 1, 0, 1, 0, 0); if (bI) bli.push(0, bI, bI + 1); }
    M.blob = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.blob.vao); vbo(new Float32Array(bl)); attr(0, 3, 9, 0); attr(1, 3, 9, 3); attr(2, 3, 9, 6); ibo(new Uint32Array(bli)); M.blob.n = bli.length;
    var rA = Math.min(TR.Rr - 4, Math.max(B.root.rad * 2.5, B.R * .14, 1.0) * 4.6 + 2.5);
    var ANI = [
      { k: "deer", a: -.9, r: rA, yaw: 1.2, ph: 0, mode: "graze" }, { k: "fawn", a: -.62, r: rA - .6, yaw: 2.4, ph: 2.3, mode: "graze" }, { k: "bear", a: 2.2, r: rA - .4, yaw: -.8, ph: 1.1, mode: "graze" },
      { k: "rabbit", a: .9, r: rA - 1, yaw: 0, ph: 0, mode: "hop", hr: 1.5, hs: .35 }, { k: "rabbit", a: 3.9, r: rA, yaw: 0, ph: 3, mode: "hop", hr: 1.2, hs: -.3 }];
    ANI.forEach(function (an) { an.x = Math.cos(an.a) * an.r; an.z = Math.sin(an.a) * an.r; an.y = TR.hAt(an.x, an.z); });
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
    var LVP = null;
    function applyTod(force) {
      var h = ST.tod; if (h == null) { var dd = new Date(); h = ST.tod = dd.getHours() + dd.getMinutes() / 60; }
      if (!force && Math.abs(h - TDh) < 1e-4) return; TDh = h; TD = todCalc(h); Lh = TD.Ld;
      LVP = M4.mul(M4.ortho(-Rb, Rb, -Rb, Rb, .5, Rb * 5), M4.look([gc[0] + Lh[0] * Rb * 2.5, gc[1] + Lh[1] * Rb * 2.5, gc[2] + Lh[2] * Rb * 2.5], gc, [0, 1, 0])); lightDirty = true;
    }
    function fmtT(h) { h = ((h % 24) + 24) % 24; var hh = Math.floor(h), mm = Math.floor((h - hh) * 60); return (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm; }
    function syncUI() { var sl = document.getElementById("c3-tod"), lb = document.getElementById("c3-tod-t"); if (sl && document.activeElement !== sl) sl.value = ST.tod; if (lb) lb.textContent = fmtT(ST.tod); }
    applyTod(true);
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
      var asp = W / H, tn = Math.tan(FOV / 2), need = Math.max(B.R * 1.5 / (tn * Math.min(1, asp)) , (B.maxD * B.dy + 3.4 - B.gy - 2.8) * .6 / tn);
      var nf = Math.max(8, need * .82), keep = Math.abs(cam.dist - fitDist) < .02; fitDist = nf; maxD = nf * 2.4; if (keep) cam.dist = nf;
    }
    function camUpdate() {
      var cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
      eye = [T.x + cam.dist * cp * sy, T.y + cam.dist * sp, T.z - cam.dist * cp * cy];
      var view = M4.look(eye, [T.x, T.y, T.z], [0, 1, 0]), proj = M4.persp(FOV, W / H, .3, 520); VP = M4.mul(proj, view);
      basis = { r: [view[0], view[4], view[8]], u: [view[1], view[5], view[9]], f: [-view[2], -view[6], -view[10]] };
    }
    function project(x, y, z) {
      var m = VP, cx = m[0] * x + m[4] * y + m[8] * z + m[12], cy = m[1] * x + m[5] * y + m[9] * z + m[13], cw = m[3] * x + m[7] * y + m[11] * z + m[15];
      if (cw < .3) return null; return { x: (cx / cw * .5 + .5) * W, y: (1 - (cy / cw * .5 + .5)) * H, w: cw, ppu: H * .5 / (Math.tan(FOV / 2) * cw) };
    }
    function skyU(p) {
      gl.uniform3fv(u(p, "uSkyZ"), TD.Z); gl.uniform3fv(u(p, "uSkyM"), TD.M); gl.uniform3fv(u(p, "uSkyH"), TD.H); gl.uniform3fv(u(p, "uSunD"), TD.sd); gl.uniform3fv(u(p, "uMoonD"), TD.md); gl.uniform3fv(u(p, "uSunG"), TD.sunG); gl.uniform1f(u(p, "uNight"), TD.night); gl.uniform1f(u(p, "uSunUp"), TD.sunUp);
    }
    function common(p) {
      gl.uniform3f(u(p, "uCam"), eye[0], eye[1], eye[2]); gl.uniform3f(u(p, "uL"), Lh[0], Lh[1], Lh[2]); gl.uniform1f(u(p, "uTime"), now); gl.uniform1f(u(p, "uDim"), dimV);
      gl.uniform3fv(u(p, "uFogC"), TD.haze); gl.uniform2f(u(p, "uFogR"), cam.dist * 1.2, cam.dist * 3.4); gl.uniformMatrix4fv(u(p, "uLVP"), false, LVP); gl.uniform1f(u(p, "uShN"), SH);
      gl.uniform3fv(u(p, "uSunC"), TD.Lc); gl.uniform3fv(u(p, "uAmbT"), TD.ambT); gl.uniform3fv(u(p, "uAmbB"), TD.ambB); gl.uniform1f(u(p, "uFogK"), .3); gl.uniform1f(u(p, "uExp"), TD.exp);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, shTex); gl.uniform1i(u(p, "uSh"), 1);
    }
    var now = 0;
    function drawAnimals() {
      var p = progs.an, i;
      gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP);
      // bóng đổ mờ
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.uniform1f(u(p, "uBlob"), 1); gl.bindVertexArray(M.blob.vao);
      ANI.forEach(function (an) { var sp = AN[an.k].sp, sc = sp.scale * (an.k === "rabbit" ? .75 : an.k === "bear" ? .55 : .8), px = an.cx, pz = an.cz; gl.uniformMatrix4fv(u(p, "uM"), false, M4.mul(mT(px, an.cy + .04, pz), M4.mul(mRy(an.cyaw), M4.mul(mS(sc), (function () { var s2 = new Float32Array(16); s2[0] = 1.1; s2[5] = 1; s2[10] = .55; s2[15] = 1; return s2; })())))); gl.drawElements(gl.TRIANGLES, M.blob.n, gl.UNSIGNED_INT, 0); });
      gl.depthMask(true); gl.disable(gl.BLEND); gl.uniform1f(u(p, "uBlob"), 0);
      ANI.forEach(function (an) {
        var A = AN[an.k], sp = A.sp, base = M4.mul(mT(an.cx, an.cy, an.cz), M4.mul(mRy(an.cyaw), mS(sp.scale)));
        gl.uniform1f(u(p, "uGy0"), an.cy); gl.uniformMatrix4fv(u(p, "uM"), false, base); gl.bindVertexArray(A.body.vao); gl.drawElements(gl.TRIANGLES, A.body.n, gl.UNSIGNED_INT, 0);
        var hm = M4.mul(base, M4.mul(mT(sp.pivot[0], sp.pivot[1] + an.hy, sp.pivot[2]), mRz(an.phi)));
        gl.uniformMatrix4fv(u(p, "uM"), false, hm); gl.bindVertexArray(A.head.vao); gl.drawElements(gl.TRIANGLES, A.head.n, gl.UNSIGNED_INT, 0);
      });
    }
    function animUpdate() {
      ANI.forEach(function (an) {
        var sp = AN[an.k].sp, t = now + an.ph * 5;
        if (an.mode === "hop") {
          var aa = an.a + t * an.hs * .12, c0 = an.r, hx = Math.cos(an.a) * c0, hz = Math.sin(an.a) * c0, ang = t * an.hs * .5; an.cx = hx + Math.cos(ang) * an.hr; an.cz = hz + Math.sin(ang) * an.hr; an.cyaw = Math.atan2(-Math.cos(ang) * Math.sign(an.hs), -Math.sin(ang) * Math.sign(an.hs)) + Math.PI * (an.hs < 0 ? 0 : 0);
          var hop = Math.max(0, Math.sin(t * 5.2)); an.cy = TR.hAt(an.cx, an.cz) + hop * .22; an.phi = sp.phi0 + (sp.phi1 - sp.phi0) * (.5 + .5 * Math.sin(t * 5.2 + 1)) * .4; an.hy = 0;
        } else {
          an.cx = an.x; an.cz = an.z; an.cy = an.y; an.cyaw = an.yaw + Math.sin(t * .13) * .5;
          var g = Math.pow(Math.max(0, Math.sin(t * .42)), .6), nib = .06 * Math.sin(t * 7) * g; an.phi = sp.phi0 + (sp.phi1 - sp.phi0) * g + nib; an.hy = 0;
        }
      });
    }
    function render() {
      camUpdate(); animUpdate(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, gcv.width, gcv.height); gl.clearColor(TD.H[0], TD.H[1], TD.H[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(progs.sky); gl.bindVertexArray(M.sky.vao);
      var p = progs.sky; skyU(p); gl.uniform3fv(u(p, "uR"), basis.r); gl.uniform3fv(u(p, "uU"), basis.u); gl.uniform3fv(u(p, "uF"), basis.f); gl.uniform1f(u(p, "uTh"), Math.tan(FOV / 2)); gl.uniform1f(u(p, "uAsp"), W / H); gl.uniform1f(u(p, "uTime"), now);
      gl.uniform3fv(u(p, "uHaze"), TD.haze); gl.uniform3fv(u(p, "uCloudL"), TD.cL); gl.uniform3fv(u(p, "uCloudD"), TD.cD); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
      p = progs.gr; gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uGy"), B.gy); gl.uniform1f(u(p, "uTr"), Math.max(B.root.rad * 2.5, B.R * .14, 1.0)); gl.uniform1f(u(p, "uHazeD"), .0058); gl.uniform3fv(u(p, "uHazeC"), TD.haze); gl.bindVertexArray(M.gr.vao); gl.drawElements(gl.TRIANGLES, M.gr.n, gl.UNSIGNED_INT, 0);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      p = progs.wt; gl.useProgram(p); common(p); skyU(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform3fv(u(p, "uWF"), TR.WF); gl.bindVertexArray(M.wt.vao); gl.drawElements(gl.TRIANGLES, M.wt.n, gl.UNSIGNED_INT, 0);
      gl.disable(gl.BLEND);
      drawAnimals();
      p = progs.bark; gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uGy"), B.gy); gl.bindVertexArray(M.bark.vao); gl.drawElements(gl.TRIANGLES, M.bark.n, gl.UNSIGNED_INT, 0);
      p = progs.leaf; gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u(p, "uAt"), 0); gl.bindVertexArray(M.fol.vao); gl.drawElements(gl.TRIANGLES, M.fol.n, gl.UNSIGNED_INT, 0);
      var selIx = ST.sel && B.byKey[ST.sel] ? B.byKey[ST.sel].ix : -1, hovIx = hover && B.byKey[hover] ? B.byKey[hover].ix : -1;
      gl.disable(gl.DEPTH_TEST);
      p = progs.pl; gl.useProgram(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform3fv(u(p, "uR"), basis.r); gl.uniform3fv(u(p, "uU"), basis.u); gl.uniform1f(u(p, "uSel"), selIx); gl.uniform1f(u(p, "uHov"), hovIx); gl.uniform1f(u(p, "uScale"), 1);
      gl.uniform3f(u(p, "uCam"), eye[0], eye[1], eye[2]); gl.uniform1f(u(p, "uDim"), dimV); gl.uniform1f(u(p, "uTime"), now); gl.uniform3fv(u(p, "uFogC"), TD.haze); gl.uniform2f(u(p, "uFogR"), cam.dist * 1.2, cam.dist * 3.4); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u(p, "uAt"), 0);
      gl.bindVertexArray(M.pl.vao); gl.drawElements(gl.TRIANGLES, M.pl.n, gl.UNSIGNED_INT, 0);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.depthMask(false);
      p = progs.halo; gl.useProgram(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform3fv(u(p, "uR"), basis.r); gl.uniform3fv(u(p, "uU"), basis.u); gl.uniform1f(u(p, "uSel"), selIx); gl.uniform1f(u(p, "uHov"), hovIx); gl.uniform1f(u(p, "uScale"), 2.1); gl.bindVertexArray(M.pl.vao); gl.drawElements(gl.TRIANGLES, M.pl.n, gl.UNSIGNED_INT, 0);
      gl.enable(gl.DEPTH_TEST);
      p = progs.pt; gl.useProgram(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uTime"), now); gl.uniform1f(u(p, "uPx"), gcv.height / 700); gl.uniform1f(u(p, "uPA"), .22 + .9 * TD.night); gl.uniform3f(u(p, "uCam"), eye[0], eye[1], eye[2]); gl.bindVertexArray(M.pt.vao); gl.drawArrays(gl.POINTS, 0, M.pt.n);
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
      if (ST.todPlay) { ST.tod = (ST.tod + dt * .4) % 24; syncUI(); }
      applyTod(false); if (lightDirty && ts - lastSh > 100) { shadowPass(); lastSh = ts; lightDirty = false; }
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
      reset: function () { tw = { t0: performance.now(), d: RM ? 1 : 950, fx: T.x, fy: T.y, fz: T.z, tx: 0, ty: B.cy + .3, tz: 0, fyaw: cam.yaw, dyaw: 0, fp: cam.pitch, tp: .17, fd: cam.dist, td: fitDist }; },
      zoom: function (k) { tw = null; cam.dist = Math.max(minD, Math.min(maxD, cam.dist * k)); },
      size: size, stop: function () { alive = false; }, start: function () { shadowPass(); requestAnimationFrame(frame); }, cam: cam, gl: true
    };
    size(); cam.dist = fitDist; return api;
  }
