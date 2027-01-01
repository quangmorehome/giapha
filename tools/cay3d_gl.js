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
  " if(gl>0.){float flow=.5+.5*sin(vUV.y*4.5-uTime*3.4);float vein=1.-smoothstep(.15,.6,h);vec3 em=vec3(1.9,1.05,.22)*(.35+.9*vein)*(.55+.6*flow);col=col*(1.-.1*gl)+em*gl*.5;}\n" +
  " o=vec4(fin(col,vP),1.);}";
  SRC.leafVS = "#version 300 es\nlayout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aUV;layout(location=3) in vec4 aC;layout(location=4) in float aW;layout(location=5) in float aG;uniform mat4 uVP;uniform float uTime;out vec3 vP;out vec3 vN;out vec2 vUV;out vec4 vC;out float vG;\n" +
  "void main(){vec3 p=aP;float w=aW*.07;p.x+=w*(sin(uTime*1.6+aP.x*1.3+aP.z)*.6+sin(uTime*3.1+aP.y*2.1)*.4);p.y+=w*.5*sin(uTime*2.3+aP.z*1.7);p.z+=w*sin(uTime*1.9+aP.y+aP.x*.8)*.6;vP=p;vN=aN;vUV=aUV;vC=aC;vG=aG;gl_Position=uVP*vec4(p,1.);}";
  SRC.leafFS = GLSL_COMMON + "in vec3 vP;in vec3 vN;in vec2 vUV;in vec4 vC;in float vG;out vec4 o;uniform sampler2D uAt;\n" +
  "void main(){vec4 t=texture(uAt,vUV);if(t.a<.5)discard;vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;\n" +
  " vec3 alb=lin(vC.rgb)*(.55+.9*t.r);float sh=shadowAt(vP,N);vec3 col=shade(alb,N,vP,sh,vC.a,.45,.85);\n" +
  " float gl=clamp(vG,0.,1.);if(uDim>0.){float lu=dot(col,vec3(.3,.5,.2));col=mix(col,vec3(lu)*.5,uDim*(1.-gl));}\n" +
  " if(gl>0.)col+=vec3(.55,.36,.06)*gl;o=vec4(fin(col,vP),1.);}";
  SRC.plVS = "#version 300 es\nlayout(location=0) in vec3 aC;layout(location=1) in vec2 aK;layout(location=2) in vec3 aCol;layout(location=3) in float aS;layout(location=4) in float aI;layout(location=5) in float aPS;layout(location=6) in float aT;layout(location=7) in float aG;uniform float uGrow;out float vT;\n" +
  "uniform mat4 uVP;uniform vec3 uR;uniform vec3 uU;uniform float uSel;uniform float uHov;uniform float uScale;uniform vec3 uCam2;out vec2 vK;out vec3 vCol;out float vSt;out vec3 vP;\n" +
  "void main(){vT=aT;float a=(fract(sin(aI*12.9898)*43758.5)-.5)*(mod(aT,2.)>.5?.18:.8);float cs=cos(a),sn=sin(a);vec2 k=vec2(aK.x*cs-aK.y*sn,aK.x*sn+aK.y*cs);float st=aI==uSel?2.:(aI==uHov?1.:0.);float gk=clamp(uGrow-aG,0.,1.);float sz=aS*uScale*(gk*gk*(3.-2.*gk))*(1.+.5*sin(gk*3.14159))*clamp(length(uCam2-aC)/15.,1.,2.2)*(1.+.22*step(1.5,st)+.1*step(.5,st)*step(st,1.5));vec3 p=aC+(uR*k.x*.72+uU*k.y)*sz;vK=aK;vCol=aCol;vSt=st+(aPS>.5?10.:0.);vP=p;gl_Position=uVP*vec4(p,1.);}";
  SRC.plFS = "#version 300 es\nprecision highp float;in float vT;in vec2 vK;in vec3 vCol;in float vSt;in vec3 vP;out vec4 o;uniform sampler2D uAt;uniform float uDim;uniform vec3 uCam;uniform float uTime;uniform vec3 uFogC;uniform vec2 uFogR;\n" +
  "void main(){vec2 uv=(vec2(vK.x*.5+.5,vK.y*.5+.5))*.5;vec4 t=texture(uAt,uv);float lan=step(.5,mod(vT,2.)),bud=step(1.5,vT)*step(vT,2.5);float path=step(9.5,vSt);float st=vSt-path*10.;\n" +
  " vec3 c=vCol*(.55+.52*t.r);if(lan<.5&&bud<.5&&t.a<.5)discard;\n" +
  " if(lan>.5){vec2 k=vK;float body=length(vec2(k.x/.74,(k.y+.02)/.66));float cap=step(abs(k.x),.34)*step(.58,k.y)*step(k.y,.8);float foot=step(abs(k.x),.3)*step(-.8,k.y)*step(k.y,-.62);float tas=step(abs(k.x),.07)*step(k.y,-.78);if(body>1.&&cap+foot+tas<.5)discard;\n" +
  "  float glow=1.-clamp(body,0.,1.);float rib=pow(abs(sin(k.x/max(.25,sqrt(max(0.,1.-pow((k.y+.02)/.66,2.))))*5.2)),.35);c=mix(vec3(.93,.36,.08),vec3(1.,.93,.6),glow*1.15)*(.74+.26*rib);if(cap+foot+tas>.5&&body>.96)c=vec3(.55,.14,.08)+vec3(.4,.28,.05)*step(abs(k.x),.1);\n" +
  "  if(vT>2.5)c*=1.+.28*sin(uTime*4.);}\n" +
  " if(bud>.5){vec2 k=vK;float w=.52*sqrt(max(0.,1.-pow((k.y+.25)/.7,2.)));if(k.y>-.25)w=.52*max(0.,1.-pow((k.y+.25)/1.1,1.6));if(abs(k.x)>w||k.y<-.95)discard;c=mix(vec3(.45,.82,.34),vec3(1.,.86,.9),smoothstep(-.45,.65,k.y))*(.9+.18*(1.-abs(k.x)/.52));}\n" +
  "float hl=pow(max(0.,1.-length(vK-vec2(-.3,.35))*1.15),2.2);c+=vec3(1.,.95,.85)*hl*.16;float rim=pow(1.-clamp(length(vK*vec2(.9,.62)),0.,1.),.5);c*=.86+.3*rim;if(lan<.5&&bud<.5)c=mix(c,vec3(1.,.96,.8),smoothstep(.62,.95,length(vK*vec2(.9,.72)))*.35);\n" +
  " c+=vCol*.1;if(st>.5)c+=vec3(.14,.1,.03)*(st>1.5?1.:.5);if(path>.5)c+=vec3(.1,.07,.01);\n" +
  " if(uDim>0.&&path<.5&&st<.5){float lu=dot(c,vec3(.3,.5,.2));c=mix(c,vec3(lu)*.55,uDim);}\n" +
  " float d=length(uCam-vP);float f=smoothstep(uFogR.x,uFogR.y,d);c=mix(c,uFogC,f*.55);o=vec4(c,1.);}";
  SRC.haloFS = "#version 300 es\nprecision highp float;in float vT;uniform float uTime;in vec2 vK;in vec3 vCol;in float vSt;in vec3 vP;out vec4 o;void main(){float path=step(9.5,vSt);float st=vSt-path*10.;float a=st>1.5?.8:(st>.5?.5:(path>.5?.3:0.));if(vT>.5&&vT<1.5)a=max(a,.2);if(vT>2.5)a=max(a,.55+.3*sin(uTime*4.));if(a<=0.)discard;float r=length(vK);float g=exp(-r*r*4.)*a;o=vec4(vec3(1.,.62,.2)*g,g*.8);}";
SRC.grVS = "#version 300 es\nlayout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in float aW;uniform mat4 uVP;out vec3 vP;out vec3 vN;out float vW;void main(){vP=aP;vN=aN;vW=aW;gl_Position=uVP*vec4(aP,1.);}";
  SRC.grFS = GLSL_COMMON + "in vec3 vP;in vec3 vN;in float vW;out vec4 o;uniform float uTr;uniform float uGy;uniform float uHazeD;uniform vec3 uHazeC;uniform float uCloud;\n" +
  "void main(){\n" +
  " vec3 N=normalize(vN);float r=length(vP.xz);float up=N.y;\n" +
  " float n=fbm(vP.xz*.9);float n2=vn(vP.xz*13.);float n3=vn(vP.xz*55.);\n" +
  " vec3 g1=lin(vec3(.14,.34,.07)),g2=lin(vec3(.30,.52,.11)),g3=lin(vec3(.50,.62,.16));\n" +
  " vec3 alb=mix(g1,g2,smoothstep(.25,.75,n));alb=mix(alb,g3,smoothstep(.62,.9,fbm(vP.xz*.25+4.))*.55);\n" +
  " alb*=.80+.35*n3*.7+.2*n2;\n" +
  " float fl=step(.982,vn(vP.xz*9.))*smoothstep(.4,.6,n)*(1.-smoothstep(30.,70.,r));\n" +
  " vec3 fc=mix(vec3(.95,.85,.25),vec3(.97,.97,1.),step(.5,vn(vP.xz*9.+3.)));alb=mix(alb,lin(fc),fl*.9);\n" +
  " float dirtM=smoothstep(uTr*2.3,uTr*1.05,r)*(.5+.4*n);alb=mix(alb,lin(vec3(.26,.17,.10)),dirtM);\n" +
  " float slope=1.-smoothstep(.22,.5,up);\n" +
  " vec3 rock=lin(mix(vec3(.20,.20,.15),vec3(.33,.31,.24),fbm(vP.xz*.4+vP.y*.3)));\n" +
  " alb=mix(alb,rock,slope);\n" +
  " float hh=vP.y-uGy;\n" +
  " vec3 forest=lin(vec3(.11,.32,.07))*(.7+.6*vn(vP.xz*3.));alb=mix(alb,forest,smoothstep(2.,9.,hh)*(1.-smoothstep(40.,62.,hh))*(1.-slope*.3));alb=mix(alb,rock*(.85+.3*n),smoothstep(46.,70.,hh));\n" +
  " float snow=smoothstep(66.,84.,hh+(fbm(vP.xz*.1)-.5)*16.)*smoothstep(.3,.7,up);alb=mix(alb,lin(vec3(.95,.97,1.)),snow);\n" +
  " alb=mix(alb,alb*.4+lin(vec3(.06,.05,.04)),vW*.85);\n" +
  " float sh=shadowAt(vP,N);float ao=(.6+.4*smoothstep(uTr*.9,uTr*3.5,r));\n" +
  " vec3 col=shade(alb,N,vP,sh,ao,.03,0.);\n" +
  " col*=1.-.42*uCloud*smoothstep(.5,.68,fbm(vP.xz*.011+vec2(uTime*.012,uTime*.005)));\n" +
  " float d=length(uCam-vP);float hz=1.-exp(-d*uHazeD);hz*=smoothstep(25.,170.,d);\n" +
  " col=mix(col,lin(uHazeC),clamp(hz,0.,.2));\n" +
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
  " float alpha=(1.-smoothstep(.86,1.,edge)*.92)*(vF>.5?1.:mix(.5,.9,fr));\n" +
  " o=vec4(fin(wc,vP),alpha);\n" +
  "}\n";
  SRC.gsVS = "#version 300 es\n" + "layout(location=0) in vec3 aQ;layout(location=1) in vec2 aUV;layout(location=2) in vec4 aI;layout(location=3) in vec4 aJ;\n" +
  "uniform mat4 uVP;uniform float uTime;out vec2 vUV;out vec3 vP;out vec4 vJ;\n" +
  "void main(){float c=cos(aJ.x),s=sin(aJ.x);vec3 q=vec3(aQ.x*c-aQ.z*s,aQ.y,aQ.x*s+aQ.z*c)*aI.w;\n" +
  " float sw=sin(uTime*1.6+aI.x*.7+aI.z*.5+aJ.w)*.5+sin(uTime*2.7+aI.z*1.1)*.3;\n" +
  " q.x+=sw*.14*aUV.y*aUV.y*aI.w;q.z+=sw*.09*aUV.y*aUV.y*aI.w;\n" +
  " vec3 p=aI.xyz+q;vP=p;vUV=aUV;vJ=aJ;gl_Position=uVP*vec4(p,1.);}\n";
  SRC.gsFS = GLSL_COMMON + "in vec2 vUV;in vec3 vP;in vec4 vJ;out vec4 o;\n" +
  "void main(){\n" +
  " float y=vUV.y;float x=vUV.x*2.-1.;float a=0.;vec3 col;\n" +
  " if(vJ.y<.5){\n" +
  "  for(int i=0;i<5;i++){float fi=float(i);float bx=(fi-2.)*.36+(h21(vec2(fi,vJ.z))-.5)*.2;float lean=(h21(vec2(fi+7.,vJ.z))-.5)*.7;float hh=.55+.45*h21(vec2(fi+3.,vJ.z));\n" +
  "   float w=(1.-y/hh)*.15;float cx=bx+lean*y*y;if(y<hh&&abs(x-cx)<w)a=1.;}\n" +
  "  col=mix(lin(vec3(.05,.22,.03)),lin(vec3(.42,.70,.15)),y)*(.8+.4*vJ.z);\n" +
  " }else{\n" +
  "  float stem=step(abs(x),.05)*step(y,.72);float hd=1.-smoothstep(.17,.23,length(vec2(x,(y-.8)*.9)));a=max(stem,hd);\n" +
  "  vec3 pc=vJ.z<.1?vec3(1.,.96,.9):(vJ.z<.84?vec3(1.,.82,.1):(vJ.z<.92?vec3(1.,.55,.72):vec3(.72,.58,1.)));\n" +
  "  col=mix(lin(vec3(.08,.32,.05)),lin(pc),hd);col=mix(col,lin(vec3(1.,.8,.2)),(1.-smoothstep(.04,.07,length(vec2(x,(y-.8)*.9))))*.8*hd);\n" +
  " }\n" +
  " if(a<.5)discard;\n" +
  " vec3 lit=uAmbT*1.4+uSunC*.5;col*=lit*(.55+.45*y);\n" +
  " o=vec4(fin(col,vP),1.);\n" +
  "}\n";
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
  SRC.kcVS = "#version 300 es\n" +
  "layout(location=0) in vec3 aP;layout(location=1) in vec2 aUV;layout(location=2) in vec3 aN;layout(location=3) in float aPart;\n" +
  "uniform mat4 uVP;uniform mat4 uM;uniform float uAmp,uPh,uBend,uFin,uDroop,uTurn,uSweep,uSlow;\n" +
  "out vec3 vP;out vec3 vN;out vec2 vUV;out float vPart;\n" +
  "float off(float x){float t=(1.-x)*.5;return uAmp*(.16+.84*pow(t,1.7))*sin(uPh-5.2*t)+uBend*t*t;}\n" +
  "vec3 fin6(vec3 l,vec3 hg,float sg,float dr,float sw,float fl){\n" +
  " l.z*=sg;float th=-sw*sg;float c=cos(th),s=sin(th);vec3 r=vec3(l.x*c+l.z*s,l.y,-l.x*s+l.z*c);\n" +
  " float ph=sg*(dr+fl);c=cos(ph);s=sin(ph);r=vec3(r.x,r.y*c-r.z*s,r.y*s+r.z*c);return hg+r;}\n" +
  "void main(){\n" +
  " vec3 p=aP;vec3 n=aN;int part=int(aPart+.5);\n" +
  " if(part<=2){p.z+=off(p.x);if(part==2)p.z-=p.y*uTurn*.25;}\n" +
  " else if(part<=4){float sg=part==3?1.:-1.;vec3 hg=vec3(.52,-.05,sg*.185+off(.52));\n" +
  "  float fl=(.1+.2*uSlow)*sin(uFin+(part==3?0.:1.2));p=fin6(p,hg,sg,uDroop*.5+.55,uSweep,fl);n=vec3(0.,1.,0.);}\n" +
  " else{float sg=part==5?1.:-1.;vec3 hg=vec3(-.08,-.1,sg*.12+off(-.08));\n" +
  "  float fl=(.08+.12*uSlow)*sin(uFin*.8+(part==5?.5:2.));p=fin6(p,hg,sg,.95,.55,fl);n=vec3(0.,1.,0.);}\n" +
  " vec4 w=uM*vec4(p,1.);vP=w.xyz;vN=normalize(mat3(uM)*n);vUV=aUV;vPart=aPart;gl_Position=uVP*w;}\n";
  SRC.kcFS = GLSL_COMMON + "in vec3 vP;in vec3 vN;in vec2 vUV;in float vPart;out vec4 o;\n" +
  "uniform sampler2D uSkin;uniform vec3 uFinC;uniform float uDeep;\n" +
  "void main(){\n" +
  " vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;int part=int(vPart+.5);\n" +
  " vec3 alb;float a=1.;\n" +
  " if(part==0){alb=lin(texture(uSkin,vUV).rgb);}\n" +
  " else{\n" +
  "  float st=.78+.22*sin((part==1?vUV.x:vUV.x*1.)*(part==1?30.:26.));\n" +
  "  alb=lin(uFinC)*st;\n" +
  "  if(part==1)a=.74*(1.-.35*vUV.y);else if(part==2)a=.8;else a=.62+.2*smoothstep(0.,.3,vUV.y);\n" +
  " }\n" +
  " float nl=max(dot(N,normalize(uL)),0.);\n" +
  " vec3 col=alb*(uAmbT*.9+uSunC*(.3+.35*nl)+.06);\n" +
  " col=mix(col,lin(vec3(.03,.13,.13))*(uAmbT+.1),uDeep*.5);\n" +
  " o=vec4(fin(col,vP),a);\n" +
  "}\n";
  SRC.rpVS = "#version 300 es\n" +
  "layout(location=0) in vec2 aQ;layout(location=1) in vec4 aI;layout(location=2) in float aM;\n" +
  "uniform mat4 uVP;out vec2 vQ;out float vA;\n" +
  "void main(){float r=.25+aM*aI.w;vQ=aQ;vA=aI.w;gl_Position=uVP*vec4(aI.x+aQ.x*r,aI.y+.06,aI.z+aQ.y*r,1.);}\n";
  SRC.rpFS = "#version 300 es\n" +
  "precision highp float;in vec2 vQ;in float vA;out vec4 o;uniform vec3 uC;uniform float uLum;\n" +
  "void main(){float d=length(vQ);if(d>1.)discard;float ring=smoothstep(.09,0.,abs(d-.86))+.5*smoothstep(.07,0.,abs(d-.62));\n" +
  " float al=ring*pow(1.-vA,1.6)*.6*smoothstep(0.,.05,vA);o=vec4(uC*uLum,al);}\n";
  SRC.drVS = "#version 300 es\n" +
  "layout(location=0) in vec4 aP;uniform mat4 uVP;uniform float uPx;uniform vec3 uCam;out float vL;\n" +
  "void main(){vL=aP.w;float d=length(uCam-aP.xyz);gl_PointSize=clamp(uPx*70./d,3.,16.);gl_Position=uVP*vec4(aP.xyz,1.);}\n";
  SRC.drFS = "#version 300 es\n" +
  "precision highp float;in float vL;out vec4 o;uniform float uLum;\n" +
  "void main(){vec2 c=gl_PointCoord*2.-1.;float d=length(c);if(d>1.)discard;float al=(1.-d*d)*clamp(vL*1.5,0.,1.)*.85;o=vec4(vec3(.82,.92,1.)*uLum,al);}\n";
  SRC.ltVS = "#version 300 es\n" +
  "layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec3 aC;layout(location=3) in vec2 aUV;layout(location=4) in float aK;\n" +
  "uniform mat4 uVP;uniform float uTime;out vec3 vP;out vec3 vN;out vec3 vC;out vec2 vUV;out float vK;\n" +
  "void main(){vec3 p=aP;p.y+=.025*sin(uTime*.8+aP.x*.25+aP.z*.21);vP=p;vN=aN;vC=aC;vUV=aUV;vK=aK;gl_Position=uVP*vec4(p,1.);}\n";
  SRC.ltFS = GLSL_COMMON + "in vec3 vP;in vec3 vN;in vec3 vC;in vec2 vUV;in float vK;out vec4 o;\n" +
  "void main(){\n" +
  " vec3 N=normalize(vN);vec3 V=normalize(uCam-vP);if(dot(N,V)<0.)N=-N;\n" +
  " vec3 alb;float tr=0.;float sp=.15;\n" +
  " if(vK<.5){\n" +
  "  float r=length(vUV);float a=atan(vUV.y,vUV.x);\n" +
  "  float v1=smoothstep(.022,0.,abs(fract(a*2.7056+.5)-.5)*.37*r)*smoothstep(.04,.2,r);\n" +
  "  float v2=smoothstep(.012,0.,abs(fract(a*8.117+.5)-.5)*.124*r)*smoothstep(.35,.6,r)*.5;\n" +
  "  float bl=fbm(vUV*5.)-.5;\n" +
  "  alb=mix(lin(vec3(.10,.36,.17)),lin(vec3(.30,.64,.30)),(1.-r)*.7+bl*.5)*vC.x;\n" +
  "  alb=mix(alb,lin(vec3(.58,.82,.46)),(v1+v2)*.55);\n" +
  "  alb*=1.-smoothstep(.88,1.,r)*.35;\n" +
  "  tr=.12;sp=.45;\n" +
  " } else {alb=lin(vC);tr=.55;sp=.3;}\n" +
  " vec3 col=shade(alb,N,vP,1.,1.,sp,tr);\n" +
  " if(vK>.5)col+=alb*.04;\n" +
  " o=vec4(fin(col,vP),1.);\n" +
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
  SRC.ptVS = "#version 300 es\nlayout(location=0) in vec3 aP;layout(location=1) in float aPh;uniform mat4 uVP;uniform float uTime;uniform float uPx;uniform vec3 uCam;out float vA;\n" +
  "void main(){vec3 p=aP+vec3(sin(uTime*.31+aPh*6.),sin(uTime*.47+aPh*9.)*.6,cos(uTime*.37+aPh*5.))*.55;gl_Position=uVP*vec4(p,1.);float d=length(uCam-p);gl_PointSize=clamp(uPx*(.07+.05*fract(aPh*7.))/d*10.,1.5,14.);vA=.35+.65*(.5+.5*sin(uTime*1.7+aPh*40.));}";
  SRC.ptFS = "#version 300 es\nprecision highp float;in float vA;out vec4 o;uniform float uPA;void main(){vec2 c=gl_PointCoord*2.-1.;float g=exp(-dot(c,c)*3.2)*vA*uPA;o=vec4(vec3(1.,.9,.5)*g,g);}";
  SRC.ffVS = "#version 300 es\nlayout(location=0) in vec3 aP;layout(location=1) in float aPh;uniform mat4 uVP;uniform float uTime;uniform float uPx;uniform vec3 uCam;out float vA;\n" +
  "void main(){float h=aPh;float t=uTime;float sp=.35+.35*fract(h*7.);vec3 p=aP+vec3(sin(t*sp+h*6.)*2.6+sin(t*sp*2.3+h*17.)*.8,sin(t*.5+h*9.)*.7+sin(t*1.9+h*21.)*.12,cos(t*sp*.83+h*5.)*2.6+cos(t*sp*1.9+h*13.)*.8);gl_Position=uVP*vec4(p,1.);float d=length(uCam-p);gl_PointSize=clamp(uPx*(.7+.4*fract(h*3.))/d*300.,8.,40.);\n" +
  "float T=2.6+fract(h*11.)*2.8;float ph=mod(t+h*97.,T);float dur=.55+.4*fract(h*5.);float e=ph<dur?sin(3.14159*ph/dur):0.;float e2=ph>dur+.28&&ph<dur+.28+dur*.55?sin(3.14159*(ph-dur-.28)/(dur*.55)):0.;vA=pow(max(e,e2*.8),1.6);}";
  SRC.ffFS = "#version 300 es\nprecision highp float;in float vA;out vec4 o;uniform float uPA;void main(){vec2 c=gl_PointCoord*2.-1.;float r=dot(c,c);float g=(exp(-r*3.)*.9+exp(-r*14.)*1.2)*vA*uPA;o=vec4(mix(vec3(.4,1.,.18),vec3(.88,1.,.55),exp(-r*10.)),g);}";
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
    var Z = kfAt(h, "Z"), M = kfAt(h, "M"), H = kfAt(h, "H"), tS = (h - 6) / 12, el = Math.sin(tS * Math.PI) * .3, az0 = 2.16 + (tS - .5) * 2.3, tM = h < 6 ? (h + 6) / 12 : (h - 18) / 12, elM = Math.sin(tM * Math.PI) * .3, azM = 2.16 + (tM - .5) * 2.3;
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
  function hsh(i, j) { var n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return n - Math.floor(n); }
  function vnz(x, y) { var i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); var a = hsh(i, j), b = hsh(i + 1, j), c = hsh(i, j + 1), d = hsh(i + 1, j + 1); return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy; }
  function fbmz(x, y, o) { var s = 0, a = .5; for (var k = 0; k < o; k++) { s += a * vnz(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= .5; } return s; }
  function buildTerrain(B) {
    var gy = B.gy, RF = B.R + 9, Rr = B.R * 1.25 + 9, RT = 235, i, j, k;
    var L = [[-2.5, 235], [-2.45, 185], [-2.3, 150], [-2.05, 128], [-1.8, 86], [-1.5, 56], [-1.2, Rr + 24], [-.8, Rr + 16], [-.35, Rr + 13], [.15, Rr + 20], [.6, Rr + 32], [1.0, 64], [1.35, 100], [1.6, 150], [1.75, 232]];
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
      wd.push((k < kf ? 2.6 + 1.6 * (k / kf) : 4.2 + 4.6 * ss(kf, kEnd, k) - (k > kEnd ? 2.0 * ss(kEnd, NP - 1, k) : 0)) * (1.35 + .45 * ss(kf, kEnd, k)));
    }
    yw[kf - 1] = Math.max(yw[kf - 1], gy + 12);
    function riv(x, z) {
      var best = 1e9, by = 0, bw = 1, bpx = 0, bpz = 0;
      for (var q = 0; q < NP - 1; q++) {
        var ax = pts[q][0], az = pts[q][2], dx = pts[q + 1][0] - ax, dz = pts[q + 1][2] - az, l2 = dx * dx + dz * dz || 1, t = ((x - ax) * dx + (z - az) * dz) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t;
        var px = ax + dx * t, pz = az + dz * t, d = (x - px) * (x - px) + (z - pz) * (z - pz);
        if (d < best) { best = d; bpx = px; bpz = pz; by = yw[q] + (yw[q + 1] - yw[q]) * t; bw = wd[q] + (wd[q + 1] - wd[q]) * t; }
      }
      return { d: Math.sqrt(best), y: by, w: bw, px: bpx, pz: bpz };
    }
    function bedH(q) { return q.y - 1.7 + Math.max(0, q.d - q.w * .62) * (1.7 / (q.w * .32) + .3); }
    function hAt(x, z) { var q = riv(x, z); return Math.min(raw(x, z), bedH(q)); }
    var RINGS = 110, SEG = 240, pos = [], wet = [], idx = [], nrm;
    for (i = 0; i <= RINGS; i++) {
      var rr = RT * Math.pow(i / RINGS, 1.6);
      for (j = 0; j <= SEG; j++) {
        var a = j / SEG * 6.28318, x = rr * Math.cos(a), z = rr * Math.sin(a), q = riv(x, z), h = Math.min(raw(x, z), bedH(q));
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
    return { tv: tv, idx: idx, wv: new Float32Array(wv), wi: ri2, hAt: hAt, WF: [WF[0], yw[kf], WF[2]], Rr: Rr, riv: riv, pts: pts, NP: NP, wd: wd, kEnd: kEnd };
  }
  // ---- thú vật (lưới ellipsoid đơn giản) ----
  function ell(m, c, r, col) {
    var LA = 14, LO = 22, b = m.v.length / 9, i, j;
    for (i = 0; i <= LA; i++) { var th = i / LA * Math.PI, st = Math.sin(th), ct = Math.cos(th); for (j = 0; j <= LO; j++) { var ph = j / LO * 6.28318, x = st * Math.cos(ph), z = st * Math.sin(ph), nx = x / r[0], ny = ct / r[1], nz = z / r[2], nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1, shd = 1.12 - .2 * Math.min(1.2, Math.max(0, (c[1] + ct * r[1]) / 1.0)); var pX = c[0] + x * r[0], pY = c[1] + ct * r[1], pZ = c[2] + z * r[2], bx = nx / nl, by = ny / nl, bz = nz / nl; if (m.c0) { var qx = pX - m.c0[0], qy = pY - m.c0[1], qz = pZ - m.c0[2], ql = Math.sqrt(qx * qx + qy * qy + qz * qz) || 1; bx = bx * .45 + qx / ql * .55; by = by * .45 + qy / ql * .55; bz = bz * .45 + qz / ql * .55; var bl2 = Math.sqrt(bx * bx + by * by + bz * bz) || 1; bx /= bl2; by /= bl2; bz /= bl2; }
      m.v.push(pX, pY, pZ, bx, by, bz, col[0] * shd, col[1] * shd, col[2] * shd); } }
    for (i = 0; i < LA; i++) for (j = 0; j < LO; j++) { var a = b + i * (LO + 1) + j, bb = a + LO + 1; m.i.push(a, bb, a + 1, a + 1, bb, bb + 1); }
  }
  function animalSpecs() {
    var S = {};
    function mesh() { return { v: [], i: [] }; }
    function leg(len, th, col, hoof) { var m = mesh(); ell(m, [0, -len * .2, 0], [th * 1.7, len * .27, th * 1.6], col); ell(m, [0, -len * .55, 0], [th * .95, len * .34, th * .9], col); ell(m, [0, -len * .86, 0], [th * .75, len * .16, th * .75], col); ell(m, [th * .4, -len + th * .55, 0], [th * 1.3, th * .85, th * 1.05], hoof); return m; }
    var bd, hd, lg;
    bd = mesh(); hd = mesh(); bd.c0 = [0, .78, 0]; hd.c0 = [.25, 0, 0]; var T = [.64, .43, .25], Tl = [.84, .70, .52], D = [.42, .28, .16], H = [.10, .08, .06];
    ell(bd, [-.38, .84, 0], [.3, .29, .24], T); ell(bd, [-.02, .8, 0], [.44, .27, .23], T); ell(bd, [.3, .84, 0], [.28, .3, .21], T); ell(bd, [-.02, .66, 0], [.42, .14, .19], Tl); ell(bd, [.46, .9, 0], [.2, .22, .16], T); ell(bd, [-.72, .9, 0], [.06, .1, .05], [.95, .92, .85]);
    ell(hd, [0, 0, 0], [.15, .14, .13], T); ell(hd, [.2, .02, 0], [.26, .1, .085], T); ell(hd, [.48, -.03, 0], [.17, .085, .07], T); ell(hd, [.63, -.05, 0], [.09, .05, .045], Tl); ell(hd, [.71, -.05, 0], [.028, .024, .03], H); ell(hd, [.42, .1, .09], [.03, .1, .022], D); ell(hd, [.42, .1, -.09], [.03, .1, .022], D); ell(hd, [.55, .03, .06], [.016, .016, .016], [.03, .03, .03]); ell(hd, [.55, .03, -.06], [.016, .016, .016], [.03, .03, .03]);
    lg = leg(.76, .05, D, H);
    var LP = [[.38, .74, .1, 0], [.38, .74, -.1, 3.14], [-.4, .74, .1, 3.14], [-.4, .74, -.1, 0]];
    S.deer = { body: bd, head: hd, pivot: [.5, .82, 0], scale: 1, phi0: .85, phi1: -.95, legs: LP.map(function (l) { return { m: lg, piv: [l[0], l[1], l[2]], ph: l[3] }; }), amp: .7 };
    bd = mesh(); hd = mesh(); bd.c0 = [0, .78, 0]; hd.c0 = [.25, 0, 0]; var F = [.72, .50, .28];
    ell(bd, [-.38, .84, 0], [.3, .29, .24], F); ell(bd, [-.02, .8, 0], [.44, .27, .23], F); ell(bd, [.3, .84, 0], [.28, .3, .21], F); ell(bd, [-.02, .66, 0], [.42, .14, .19], [.92, .82, .64]); ell(bd, [.46, .9, 0], [.2, .22, .16], F);
    for (var q = 0; q < 12; q++) ell(bd, [-.55 + q * .09, 1.02, (q % 3 - 1) * .11], [.035, .012, .035], [.97, .94, .88]);
    ell(hd, [0, 0, 0], [.15, .14, .13], F); ell(hd, [.2, .02, 0], [.26, .11, .09], F); ell(hd, [.48, -.03, 0], [.17, .09, .075], F); ell(hd, [.63, -.05, 0], [.09, .055, .048], [.74, .52, .3]); ell(hd, [.71, -.05, 0], [.03, .025, .03], H); ell(hd, [.42, .1, .1], [.034, .11, .025], D); ell(hd, [.42, .1, -.1], [.034, .11, .025], D); ell(hd, [.55, .03, .065], [.017, .017, .017], [.03, .03, .03]); ell(hd, [.55, .03, -.065], [.017, .017, .017], [.03, .03, .03]);
    lg = leg(.76, .055, [.55, .38, .22], H);
    S.fawn = { body: bd, head: hd, pivot: [.5, .82, 0], scale: .66, phi0: .8, phi1: -.95, legs: LP.map(function (l) { return { m: lg, piv: [l[0], l[1], l[2]], ph: l[3] }; }), amp: .9 };
    bd = mesh(); hd = mesh(); bd.c0 = [-.05, .26, 0]; hd.c0 = [.08, 0, 0]; var RC = [.64, .56, .46], RW = [.96, .94, .9];
    ell(bd, [-.16, .3, 0], [.27, .27, .22], RC); ell(bd, [.02, .27, 0], [.3, .21, .18], RC); ell(bd, [.2, .26, 0], [.2, .18, .15], RC); ell(bd, [-.12, .2, .15], [.22, .16, .07], RC); ell(bd, [-.12, .2, -.15], [.22, .16, .07], RC); ell(bd, [.05, .13, 0], [.3, .1, .15], RW); ell(bd, [-.44, .36, 0], [.085, .085, .085], RW);
    ell(hd, [0, 0, 0], [.14, .13, .12], RC); ell(hd, [.1, -.01, 0], [.16, .12, .11], RC); ell(hd, [.2, -.04, 0], [.1, .075, .075], RW); ell(hd, [.28, -.035, 0], [.04, .035, .045], [.9, .55, .58]); ell(hd, [.16, .05, .085], [.024, .026, .02], [.05, .04, .04]); ell(hd, [.16, .05, -.085], [.024, .026, .02], [.05, .04, .04]);
    ell(hd, [-.01, .12, .05], [.04, .1, .022], RC); ell(hd, [-.04, .26, .055], [.036, .11, .02], RC); ell(hd, [-.08, .38, .055], [.026, .08, .016], RC); ell(hd, [-.01, .12, -.05], [.04, .1, .022], RC); ell(hd, [-.04, .26, -.055], [.036, .11, .02], RC); ell(hd, [-.08, .38, -.055], [.026, .08, .016], RC);
    ell(hd, [-.03, .26, .045], [.018, .1, .01], [.94, .7, .7]); ell(hd, [-.03, .26, -.045], [.018, .1, .01], [.94, .7, .7]);
    var rfl = leg(.2, .04, RC, RW), rhl = leg(.2, .07, RC, RW);
    S.rabbit = { body: bd, head: hd, pivot: [.3, .36, 0], scale: .6, phi0: .5, phi1: -.7, legs: [{ m: rfl, piv: [.2, .2, .07], ph: 0 }, { m: rfl, piv: [.2, .2, -.07], ph: 0 }, { m: rhl, piv: [-.22, .22, .13], ph: 2.2 }, { m: rhl, piv: [-.22, .22, -.13], ph: 2.2 }], amp: 1.0 };
    bd = mesh(); hd = mesh(); bd.c0 = [-.04, .42, 0]; hd.c0 = [.12, 0, 0];
    ell(bd, [-.3, .42, 0], [.34, .32, .28], [.27, .18, .11]); ell(bd, [0, .42, 0], [.4, .31, .27], [.27, .18, .11]); ell(bd, [.26, .5, 0], [.28, .31, .26], [.27, .18, .11]); ell(bd, [0, .26, 0], [.38, .14, .22], [.3, .2, .12]);
    ell(hd, [0, 0, 0], [.2, .2, .18], [.27, .18, .11]); ell(hd, [.16, 0, 0], [.2, .17, .16], [.29, .19, .12]); ell(hd, [.33, -.05, 0], [.1, .075, .08], [.64, .48, .33]); ell(hd, [.42, -.02, 0], [.03, .025, .03], [.05, .04, .04]); ell(hd, [.07, .17, .12], [.06, .06, .03], [.25, .16, .09]); ell(hd, [.07, .17, -.12], [.06, .06, .03], [.25, .16, .09]); ell(hd, [.28, .05, .07], [.018, .018, .018], [.03, .03, .03]); ell(hd, [.28, .05, -.07], [.018, .018, .018], [.03, .03, .03]);
    lg = leg(.32, .1, [.22, .14, .09], [.12, .08, .05]);
    S.bear = { body: bd, head: hd, pivot: [.44, .5, 0], scale: 1.0, phi0: .1, phi1: -.7, legs: [[.26, .3, .17, 0], [.26, .3, -.17, 3.14], [-.3, .3, .17, 3.14], [-.3, .3, -.17, 0]].map(function (l) { return { m: lg, piv: [l[0], l[1], l[2]], ph: l[3] }; }), amp: .6 };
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
      var C = catmull(P, 3), r1 = n.rad * (n.ch.length ? 4.6 : 2.1), r0 = Math.min(rAt * .94, r1 * 2.5 + .03); if (r0 < r1) r0 = r1 * 1.15;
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
      if (len > 4.5 && n.d >= 1) {
        // trụ chống (chỉ vài cành xa nhất): xoắn, to dần xuống đất
        if (len > 7.5 && rn() < .55) {
          var hi = Math.floor((.62 + .3 * rn()) * (C.length - 1)), hb = C[Math.min(C.length - 1, hi)], hg = hAt(hb[0], hb[2]), hH = hb[1] - hg;
          if (hH > 2.5) {
            var hp = [], hph = rn() * 6.28, rx = hb[0], rz = hb[2], rl = Math.hypot(rx, rz) || 1, ox = rx / rl * hH * .1 * (rn() - .2), oz = rz / rl * hH * .1 * (rn() - .2);
            for (var hs = 0; hs <= 9; hs++) { var ht = hs / 9; hp.push([hb[0] + ox * ht + Math.sin(ht * 5 + hph) * .22 * (1 - ht * .4), hb[1] - hH * ht, hb[2] + oz * ht + Math.cos(ht * 4.2 + hph) * .2 * (1 - ht * .4)]); }
            Tube(catmull(hp, 3), (function (hh) { return function (u) { return .09 + .05 * (1 - u) + .30 * Math.pow(u, 3.2) * Math.min(1.4, hh / 7); }; })(hH), 12, function (a, u) { return 1 + .22 * Math.sin(a * 3 + u * 11) + .1 * Math.sin(a * 6 - u * 17); }, bark, bg, 1);
          }
        }
        // dây rễ thưa rủ lơ lửng, dài ngắn khác nhau
        var ns = 2 + Math.floor(rn() * 3);
        for (var sI = 0; sI < ns; sI++) {
          var si = Math.floor((.35 + .6 * rn()) * (C.length - 1)), sb = C[Math.min(C.length - 1, si)], sg2 = hAt(sb[0], sb[2]), sH = sb[1] - sg2; if (sH < 1.2) continue;
          var sl = sH * (.18 + .5 * rn()), sp2 = [], sph = rn() * 6.28; for (var ss2 = 0; ss2 <= 5; ss2++) { var st2 = ss2 / 5; sp2.push([sb[0] + Math.sin(st2 * 3 + sph) * .12 * st2, sb[1] - sl * st2, sb[2] + Math.cos(st2 * 2.6 + sph) * .1 * st2]); }
          Tube(catmull(sp2, 3), function (u) { return .035 * (1 - u * .7) + .008; }, 6, null, bark, bg, 1);
        }
      }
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
    var cam = { yaw: .6, pitch: .1, dist: 14, vy: 0, vp: 0 }, tw = null, panY = false, FK = -1, FSt = 0, last = 0, idle = 0, alive = true, slow = 0, dimV = 0;
    var fitDist = 14, minD = 2.2, maxD = 40, path = {}, hover = "", VP = null, eye = [0, 0, 0], basis = null;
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
    progs.gr = mkProg(SRC.grVS, SRC.grFS, "ground"); progs.wt = mkProg(SRC.wtVS, SRC.wtFS, "water"); progs.an = mkProg(SRC.anVS, SRC.anFS, "animal"); progs.gs = mkProg(SRC.gsVS, SRC.gsFS, "grass"); progs.pe = mkProg(SRC.peVS, SRC.peFS, "petal"); progs.bf = mkProg(SRC.bfVS, SRC.bfFS, "bfly"); progs.bd = mkProg(SRC.bdVS, SRC.bdFS, "bird"); progs.kc = mkProg(SRC.kcVS, SRC.kcFS, "koi"); progs.rp = mkProg(SRC.rpVS, SRC.rpFS, "ripple"); progs.dr = mkProg(SRC.drVS, SRC.drFS, "drop"); progs.lt = mkProg(SRC.ltVS, SRC.ltFS, "lotus"); progs.sky = mkProg(SRC.skyVS, SRC.skyFS, "sky"); progs.pt = mkProg(SRC.ptVS, SRC.ptFS, "pt"); progs.ff = mkProg(SRC.ffVS, SRC.ffFS, "firefly"); progs.sh = mkProg(SRC.shVS, SRC.shFS, "sh"); progs.shl = mkProg(SRC.shLVS, SRC.shLFS, "shl");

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
    gdMax = 0; var soon = {}, yNow = new Date().getFullYear();
    try {
      var t0 = new Date(), t1 = new Date(t0.getTime() + 30 * 864e5), dm = function (d) { return [d.getDate(), d.getMonth() + 1, d.getFullYear()]; }, jd = GP.lunar.jdFromDate;
      GP.io.upcoming(U.view().list, dm(t0), dm(t1)).forEach(function (e) { if (e.loai !== "gio") return; var left = jd.apply(null, e.ngay) - jd.apply(null, dm(t0)); if (soon[e.id] === undefined || left < soon[e.id]) soon[e.id] = left; });
    } catch (er) { if (G.console) console.warn(er); }
    items.forEach(function (it, ix) {
      it.gd = 0; for (var up = it.isSp ? it.host : it; up.par; up = up.par) it.gd++; if (it.gd > gdMax) gdMax = it.gd;
      var by = it.p && it.p.sinh && +it.p.sinh.nam, sd = soon[it.id];
      it.soon = it.dead && sd !== undefined ? sd : undefined;
      it.kind = it.soon !== undefined ? 3 : it.dead ? 1 : by && yNow - by <= 3 ? 2 : 0;
      var col = it.dead ? [.88, .62, .20] : it.g === "f" ? [1, .45, .58] : it.g === "m" ? [.38, .85, .50] : [.90, .84, .42], K = [[-1, -1], [1, -1], [1, 1], [-1, 1]], b = pv.length / 12, sz = (it.isSp ? .55 : .74) * (it.kind === 2 ? .72 : it.kind === 3 ? 1.18 : 1);
      if (it.isSp && !it.dead) col = it.g === "f" ? [1, .55, .68] : [.45, .78, .95];
      for (var k = 0; k < 4; k++) { pv.push(it.x, it.y - .12, it.z, K[k][0], K[k][1], col[0], col[1], col[2], sz, ix, it.kind, it.gd); ps.push(0); }
      pi.push(b, b + 1, b + 2, b, b + 2, b + 3);
    });
    M.pl = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.pl.vao);
    M.pl.vb = vbo(new Float32Array(pv)); attr(0, 3, 12, 0); attr(1, 2, 12, 3); attr(2, 3, 12, 5); attr(3, 1, 12, 8); attr(4, 1, 12, 9); attr(6, 1, 12, 10); attr(7, 1, 12, 11);
    M.pl.sdata = new Float32Array(ps); M.pl.sb = vbo(M.pl.sdata, gl.DYNAMIC_DRAW); attr(5, 1, 1, 0); M.pl.ib = ibo(new Uint32Array(pi)); M.pl.n = pi.length;
    // địa hình + sông + thác
    var RIV = 0, RG = 235;
    M.gr = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.gr.vao); M.gr.vb = vbo(TR.tv); attr(0, 3, 7, 0); attr(1, 3, 7, 3); attr(2, 1, 7, 6); M.gr.ib = ibo(new Uint32Array(TR.idx)); M.gr.n = TR.idx.length;
    M.wt = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.wt.vao); M.wt.vb = vbo(TR.wv); attr(0, 3, 6, 0); attr(1, 2, 6, 3); attr(2, 1, 6, 5); M.wt.ib = ibo(new Uint32Array(TR.wi)); M.wt.n = TR.wi.length;
    // thú
    var rtT = Math.max(B.root.rad * 2.5, B.R * .14, 1.0), SP = animalSpecs(), AN = {}, KA = Math.max(2.4, rtT * 1.5);
    Object.keys(SP).forEach(function (kk) {
      var sp = SP[kk], o = { sp: sp, legs: [] };
      function mk(m) { var vv = gl.createVertexArray(); gl.bindVertexArray(vv); vbo(new Float32Array(m.v)); attr(0, 3, 9, 0); attr(1, 3, 9, 3); attr(2, 3, 9, 6); ibo(new Uint32Array(m.i)); return { vao: vv, n: m.i.length }; }
      o.body = mk(sp.body); o.head = mk(sp.head); sp.legs.forEach(function (lg) { var g = mk(lg.m); g.piv = lg.piv; g.ph = lg.ph; o.legs.push(g); });
      AN[kk] = o;
    });
    var bl = [], bli = [], BS = 18; bl.push(0, 0, 0, 0, 1, 0, 0, 0, 0); for (var bI = 0; bI <= BS; bI++) { var ba = bI / BS * 6.28318; bl.push(Math.cos(ba), 0, Math.sin(ba), 0, 1, 0, 1, 0, 0); if (bI) bli.push(0, bI, bI + 1); }
    M.blob = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.blob.vao); vbo(new Float32Array(bl)); attr(0, 3, 9, 0); attr(1, 3, 9, 3); attr(2, 3, 9, 6); ibo(new Uint32Array(bli)); M.blob.n = bli.length;
    var RMIN = rtT * 4.4, RMAX = Math.max(RMIN + 26, TR.Rr - 7), lastNow = 0, NL = 5, dl = (RMAX - RMIN - 6) / (NL - 1);
    function laneR(k) { return RMIN + 3 + k * dl; }
    var ANI = [
      { k: "deer", lane: 0, om: .12, th: .5, dir: 1, gf: .3, gb: .9, gp: 0 },
      { k: "bear", lane: 1, om: .2, th: 3, dir: -1, gf: .17, gb: 2.4, gp: 1 },
      { k: "fawn", lane: 2, om: .2, th: 3, dir: -1, follow: 1, G: .3, gs: .5, gph: 0 },
      { k: "rabbit", lane: 3, om: .17, th: 5.2, dir: 1, gf: .23, gb: 2.2, gp: 2 },
      { k: "rabbit", lane: 4, om: .17, th: 5.2, dir: 1, follow: 3, G: .32, gs: .45, gph: 2 }];
    ANI.forEach(function (an, i) { an.scale = SP[an.k].scale * KA; an.rad = an.scale * .5; an.g = 1; an.pth = an.th; an.spd = 0; an.phase = i * 2; an.phi = SP[an.k].phi0; an.gr = 0; an.bob = 0; an.ph = i * 1.7; an.x = 0; an.z = 0; an.y = 0; an.yaw = 0; an.init = false; });
    function placeAn(an) {
      var th = an.th, r = laneR(an.lane) + dl * .1 * Math.sin(th * 2.3 + an.lane * 1.7), rp = dl * .23 * Math.cos(th * 2.3 + an.lane * 1.7);
      an.x = Math.cos(th) * r; an.z = Math.sin(th) * r;
      var tx = an.dir * (rp * Math.cos(th) - r * Math.sin(th)), tz = an.dir * (rp * Math.sin(th) + r * Math.cos(th));
      an.yaw = Math.atan2(-tz, tx); an.tl = Math.hypot(tx, tz);
    }
    // hạt sáng
    var pp = [], rp = rnd(99); for (var pI = 0; pI < 90; pI++) { var pa = rp() * 6.28, pr = rp() * (B.R + 4); pp.push(Math.cos(pa) * pr, B.gy + .3 + rp() * (B.maxD * B.dy + 3), Math.sin(pa) * pr, rp()); }
    // đom đóm xanh (chỉ hiện ban đêm)
    var fp = [], rf = rnd(7), fN = 110; for (var fI = 0; fI < fN; fI++) { var fa = rf() * 6.28, fr = 2 + Math.sqrt(rf()) * (B.R + 3); fp.push(Math.cos(fa) * fr, B.gy + .7 + rf() * 3.6, Math.sin(fa) * fr, rf()); }
    M.ff = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.ff.vao); M.ff.vb = vbo(new Float32Array(fp)); attr(0, 3, 4, 0); attr(1, 1, 4, 3); M.ff.n = fN;
    M.pt = { vao: gl.createVertexArray() }; gl.bindVertexArray(M.pt.vao); M.pt.vb = vbo(new Float32Array(pp)); attr(0, 3, 4, 0); attr(1, 1, 4, 3); M.pt.n = 90;
    // cỏ + hoa
    var gsI = [], rg = rnd(4242), nG = 7000, nF = 1664, rIn = rtT * 1.2, rOut = TR.Rr - 3;
    for (var gI = 0; gI < nG + nF; gI++) {
      var gf = gI >= nG, ga = rg() * 6.28318, gr = rIn + Math.pow(rg(), gf ? .8 : .62) * (rOut - rIn), gx = Math.cos(ga) * gr, gz = Math.sin(ga) * gr, gyv = TR.hAt(gx, gz), nearT = Math.max(0, 1 - gr / (rIn * 3.5));
      var gsc = gf ? 1.0 + rg() * .6 : (.9 + rg() * .9) * (1 + nearT * .55); if (gyv < B.gy - .45) continue;
      gsI.push(gx, gyv - .03, gz, gsc, rg() * 6.28, gf ? 1 : 0, rg(), rg() * 6.28);
    }
    M.gs = { vao: gl.createVertexArray(), n: gsI.length / 8 }; gl.bindVertexArray(M.gs.vao);
    vbo(new Float32Array([-1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, -1, 1, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 1, -1, 0, 1])); attr(0, 3, 5, 0); attr(1, 2, 5, 3); ibo(new Uint32Array([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]));
    vbo(new Float32Array(gsI)); attr(2, 4, 8, 0, 1); attr(3, 4, 8, 4, 1);
    // cánh hoa đào
    var pe = [], rpe = rnd(31337), topY = B.maxD * B.dy + 3; M.peH = topY - B.gy + 2; var nPe = 90;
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
    // ===== CÁ KOI =====
    var KOI = { list: [], rip: [], drops: [] };
    (function () {
      var TAU2 = 6.28318;
      function prof(pts) { return function (s) { var i = 1; while (i < pts.length - 1 && s > pts[i][0]) i++; var x0 = pts[i - 1][0], y0 = pts[i - 1][1], x1 = pts[i][0], y1 = pts[i][1], pa = pts[Math.max(i - 2, 0)], pb = pts[Math.min(i + 1, pts.length - 1)], m0 = (y1 - pa[1]) / (x1 - pa[0]), m1 = (pb[1] - y0) / (pb[0] - x0), h = x1 - x0, t = Math.min(1, Math.max(0, (s - x0) / h)), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * h * m0 + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * h * m1; }; }
      var wP = prof([[0, .2], [.03, .3], [.08, .52], [.14, .76], [.2, .92], [.28, 1], [.36, .99], [.5, .9], [.65, .72], [.8, .46], [.92, .25], [1, .17]]);
      var hP = prof([[0, .2], [.03, .3], [.08, .52], [.15, .78], [.22, .93], [.3, 1], [.4, .98], [.55, .86], [.72, .62], [.88, .43], [1, .37]]);
      function cap(s) { var k = 1 - Math.min(s / .03, 1); return Math.sqrt(1 - k * k); }
      function bw(s) { return .228 * wP(s) * cap(s); } function bh(s) { return .2 * hP(s) * cap(s); }
      var V = [], I = [], BY = .02;
      function pv(x, y, z, u, v, nx, ny, nz, part) { V.push(x, y, z, u, v, nx, ny, nz, part); return V.length / 9 - 1; }
      // thân
      var NS = 36, NR = 14, b0 = 0;
      for (var i = 0; i <= NS + 1; i++) {
        var closed = i > NS, s = closed ? 1 : Math.pow(i / NS, 1.4), x = closed ? -1.02 : 1 - 2 * s, ww = closed ? 0 : bw(s), hh = closed ? 0 : bh(s);
        for (var j = 0; j <= NR; j++) { var v = j / NR, th = (v - .5) * TAU2, y = Math.cos(th) * hh; if (y < 0) y *= .82; pv(x, y + BY, Math.sin(th) * ww, s, v, 0, 1, 0, 0); }
      }
      var bodyIdx = [];
      for (i = 0; i <= NS; i++) for (j = 0; j < NR; j++) { var a = i * (NR + 1) + j, b = a + NR + 1; bodyIdx.push(a, b, a + 1, b, b + 1, a + 1); }
      var nA = new Float32Array((NS + 2) * (NR + 1) * 3);
      for (i = 0; i < bodyIdx.length; i += 3) {
        var A = bodyIdx[i] * 9, Bq = bodyIdx[i + 1] * 9, C = bodyIdx[i + 2] * 9, e1 = [V[Bq] - V[A], V[Bq + 1] - V[A + 1], V[Bq + 2] - V[A + 2]], e2 = [V[C] - V[A], V[C + 1] - V[A + 1], V[C + 2] - V[A + 2]], cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
        [bodyIdx[i], bodyIdx[i + 1], bodyIdx[i + 2]].forEach(function (q) { nA[q * 3] += cr[0]; nA[q * 3 + 1] += cr[1]; nA[q * 3 + 2] += cr[2]; });
      }
      for (i = 0; i < nA.length / 3; i++) { var nl = Math.hypot(nA[i * 3], nA[i * 3 + 1], nA[i * 3 + 2]) || 1; V[i * 9 + 5] = nA[i * 3] / nl; V[i * 9 + 6] = nA[i * 3 + 1] / nl; V[i * 9 + 7] = nA[i * 3 + 2] / nl; }
      I = bodyIdx.slice();
      function grid(NU, NV, fn, part, rev) {
        var base = V.length / 9;
        for (var u = 0; u <= NU; u++) for (var w = 0; w <= NV; w++) { var r = fn(u / NU, w / NV); pv(r[0], r[1], r[2], r[3], r[4], 0, 1, 0, part); }
        for (u = 0; u < NU; u++) for (w = 0; w < NV; w++) { var a2 = base + u * (NV + 1) + w, b2 = a2 + NV + 1; I.push(a2, a2 + 1, b2, b2, a2 + 1, b2 + 1); }
      }
      grid(8, 6, function (u, vv) { var v = vv * 2 - 1, x = -1 - .66 * u * (.7 + .3 * Math.pow(Math.abs(v), 1.4)), hh = .068 + .42 * Math.pow(u, .75); return [x, v * hh, 0, vv, u]; }, 1);
      grid(12, 2, function (f, jj) { var x = .3 - .74 * f, s = (1 - x) * .5, hgt = .13 * Math.pow(Math.sin(Math.PI * Math.pow(f, .55)), .8) * jj; return [x, hgt, bh(s), f, jj]; }, 2);
      function pec(len, part) {
        grid(10, 4, function (u, rr) { var th = -.3 + u * 1.3 * .95, R = (.6 + .4 * Math.pow(Math.cos(u * Math.PI / 2), .7)) * (.82 + .18 * Math.sin(Math.PI * Math.min(u * 3.2, 1) / 2)); return [-Math.sin(th) * R * rr * len, -.06 * rr * rr * len, Math.cos(th) * R * rr * len, u, rr]; }, part);
      }
      pec(.54, 3); pec(.54, 4); pec(.32, 5); pec(.32, 6);
      KOI.vao = gl.createVertexArray(); gl.bindVertexArray(KOI.vao); vbo(new Float32Array(V));
      attr(0, 3, 9, 0); attr(1, 2, 9, 3); attr(2, 3, 9, 5); attr(3, 1, 9, 8); ibo(new Uint32Array(I)); KOI.n = I.length;
      // da (vân) cho từng giống
      var KW2 = 512, KH2 = 256;
      function rr2(a, b) { return a + Math.random() * (b - a); }
      var SK = { kohaku: ['#f1ece1', [.97, .94, .9]], tancho: ['#f3efe7', [.97, .95, .93]], sanke: ['#f0eae0', [.96, .93, .89]], showa: ['#161514', [.6, .58, .55]], ogon: ['#d2a045', [.9, .74, .43]], yamabuki: ['#e2c467', [.93, .84, .56]], platinum: ['#d9dcdc', [.92, .93, .94]], benigoi: ['#c9481b', [.9, .55, .36]] };
      function skin(kind) {
        var c = document.createElement("canvas"); c.width = KW2; c.height = KH2; var g = c.getContext("2d");
        g.fillStyle = SK[kind][0]; g.fillRect(0, 0, KW2, KH2);
        function patch(color, cx, cy, sx, sy, n) { g.fillStyle = color; for (var q = 0; q < (n || 9); q++) { g.beginPath(); g.ellipse(cx + rr2(-sx, sx) * .6, cy + rr2(-sy, sy) * .6, rr2(sx * .35, sx * .7), rr2(sy * .35, sy * .7), rr2(0, 3.14), 0, TAU2); g.fill(); } }
        var red = "#c2331a", black = "#151312", white = "#efe9de", t;
        try { g.filter = "blur(1.4px)"; } catch (e) { }
        if (kind === "kohaku") for (t = 0; t < 4; t++) { if (Math.random() < .85) patch(red, [70, 190, 310, 420][t] + rr2(-25, 25), 128 + rr2(-18, 18), rr2(38, 60), rr2(42, 70)); }
        if (kind === "tancho") { g.fillStyle = red; g.beginPath(); g.ellipse(58, 128, 24, 30, 0, 0, TAU2); g.fill(); }
        if (kind === "sanke") { [80, 230, 380].forEach(function (cx) { patch(red, cx + rr2(-30, 30), 128 + rr2(-15, 15), rr2(36, 55), rr2(40, 62)); }); for (t = 0; t < 7; t++) patch(black, rr2(130, 480), 128 + rr2(-58, 58), rr2(8, 16), rr2(8, 18), 4); }
        if (kind === "showa") { [60, 200, 330, 450].forEach(function (cx) { patch(white, cx + rr2(-25, 25), 128 + rr2(-45, 45), rr2(26, 44), rr2(26, 48), 6); }); [110, 260, 400].forEach(function (cx) { patch(red, cx + rr2(-25, 25), 128 + rr2(-30, 30), rr2(28, 46), rr2(30, 50), 7); }); }
        g.filter = "none";
        if (kind !== "showa") { var lg = g.createLinearGradient(0, 0, 0, KH2); lg.addColorStop(0, "rgba(255,246,228,.6)"); lg.addColorStop(.26, "rgba(255,246,228,0)"); lg.addColorStop(.74, "rgba(255,246,228,0)"); lg.addColorStop(1, "rgba(255,246,228,.6)"); g.fillStyle = lg; g.fillRect(0, 0, KW2, KH2); }
        var metal = kind === "ogon" || kind === "yamabuki" || kind === "platinum";
        g.lineWidth = 1.1;
        for (var row = 0, y = 4; y < KH2; y += 8, row++) for (var x2 = 104 + (row % 2) * 5.5; x2 < KW2 + 6; x2 += 11) {
          g.strokeStyle = "rgba(0,0,0," + (metal ? .2 : .1) + ")"; g.beginPath(); g.arc(x2 - 3, y, 6.2, -1.25, 1.25); g.stroke();
          if (metal) { g.strokeStyle = "rgba(255,255,255,.2)"; g.beginPath(); g.arc(x2 - 4.2, y, 6.2, -1.1, 1.1); g.stroke(); }
        }
        g.strokeStyle = "rgba(0,0,0,.22)"; g.lineWidth = 2; g.beginPath(); g.moveTo(98, 52); g.quadraticCurveTo(114, 128, 98, 204); g.stroke();
        g.fillStyle = "rgba(10,8,8,.95)"; [95, 161].forEach(function (ey) { g.beginPath(); g.arc(52, ey, 5.5, 0, TAU2); g.fill(); g.fillStyle = "rgba(255,255,255,.7)"; g.beginPath(); g.arc(50, ey - 2, 1.6, 0, TAU2); g.fill(); g.fillStyle = "rgba(10,8,8,.95)"; });
        var tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
        return tx;
      }
      // đàn cá dọc đoạn sông gần đảo
      var cand = []; for (var kq = TR.kEnd + 3; kq < TR.NP - 3; kq++) if (Math.hypot(TR.pts[kq][0], TR.pts[kq][2]) < TR.Rr + 48) cand.push(kq);
      if (!cand.length) cand = [TR.kEnd + 6];
      var kinds = ["kohaku", "tancho", "ogon", "showa", "sanke", "kohaku", "yamabuki", "platinum", "benigoi", "sanke"], tex = {}, rk = rnd(2024);
      kinds.forEach(function (kd, q) {
        if (!tex[kd]) tex[kd] = skin(kd);
        var tgA = q < 6 ? .3 : -1.0, ci = cand.reduce(function (bst, c2) { var da = Math.abs(Math.atan2(TR.pts[c2][2], TR.pts[c2][0]) - tgA), db = Math.abs(Math.atan2(TR.pts[bst][2], TR.pts[bst][0]) - tgA); return da < db ? c2 : bst; }, cand[0]); ci = Math.max(TR.kEnd + 3, Math.min(TR.NP - 4, ci + Math.floor((rk() - .5) * 6))); var pp = TR.pts[ci], nn = TR.pts[Math.min(TR.NP - 1, ci + 1)], tg = Math.atan2(-(nn[2] - pp[2]), nn[0] - pp[0]), lat = (rk() - .5) * TR.wd[ci] * .7;
        var k = { kind: kd, tex: tex[kd], finC: SK[kd][1], x: pp[0] - Math.sin(tg) * 0 + lat * .0 + (rk() - .5) * 6, z: pp[2] + (rk() - .5) * 6, a: tg + (rk() - .5) * 1.5, size: (q === 2 ? 1.3 : .85 + rk() * .5) * 1.2, seed: rk() * 100, f1: .6 + rk() * .8, f2: .6 + rk() * .8,
          phase: rk() * 6.28, finPh: rk() * 6.28, amp: .05, turn: 0, speed: .5, base: .9 + rk() * .8, droop: (rk() < .5 ? -1 : 1) * (.5 + rk() * .3), sweep: .6, yo: -.6, yoT: -.6, mode: "cruise", until: 2 + rk() * 10, mouthAt: 0, jump: null, nextJump: 6 + rk() * 25, pitch: 0, slap: 0 };
        KOI.list.push(k);
      });
      KOI.cool = 0;
      // gợn nước
      KOI.rq = gl.createVertexArray(); gl.bindVertexArray(KOI.rq); vbo(new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1])); attr(0, 2, 2, 0);
      KOI.rbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, KOI.rbuf); gl.bufferData(gl.ARRAY_BUFFER, 40 * 5 * 4, gl.DYNAMIC_DRAW); attr(1, 4, 5, 0, 1); attr(2, 1, 5, 4, 1);
      KOI.rdata = new Float32Array(40 * 5);
      KOI.dv = gl.createVertexArray(); gl.bindVertexArray(KOI.dv); KOI.dbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, KOI.dbuf); gl.bufferData(gl.ARRAY_BUFFER, 160 * 4 * 4, gl.DYNAMIC_DRAW); attr(0, 4, 4, 0); KOI.ddata = new Float32Array(160 * 4);
    })();
    function kRipple(x, y, z, mr) { KOI.rip.push({ x: x, y: y, z: z, t0: now, mr: mr || 3, life: 1.9 }); if (KOI.rip.length > 38) KOI.rip.shift(); }
    function kDrops(x, y, z, n, pw) { for (var q = 0; q < n; q++) { var a = Math.random() * 6.28, h = (.4 + Math.random()) * pw; KOI.drops.push({ x: x, y: y, z: z, vx: Math.cos(a) * h, vy: (2 + Math.random() * 2.6) * pw, vz: Math.sin(a) * h, life: .8 + Math.random() * .5, t: 0 }); } if (KOI.drops.length > 160) KOI.drops.splice(0, KOI.drops.length - 160); }
    function koiUpdate(dt) {
      var ks = KOI.list, t = now;
      ks.forEach(function (k, ki) {
        var q = TR.riv(k.x, k.z); k.wy = q.y + .03;
        if (t > k.until) { if (k.mode !== "cruise") { k.mode = "cruise"; k.until = t + 6 + Math.random() * 12; } else { var r = Math.random(); if (r < .22) { k.mode = "rest"; k.until = t + 3 + Math.random() * 5; } else if (r < .4) { k.mode = "surface"; k.until = t + 4 + Math.random() * 3; k.mouthAt = 0; } else k.until = t + 5 + Math.random() * 10; } }
        var turn = Math.sin(t * .23 * k.f1 + k.seed) * .45 + Math.sin(t * .61 * k.f2 + k.seed * 2) * .28, want = k.base * (.45 + .75 * Math.pow(.5 + .5 * Math.sin(t * .19 * k.f2 + k.seed * 3), 2));
        k.yoT = -.62;
        if (k.mode === "rest") { want = .05; turn *= .3; k.yoT = -.75; }
        if (k.mode === "surface") { want = k.base * .3; k.yoT = -.1; if (k.yo > -.2 && t > k.mouthAt) { var hx = k.x + Math.cos(k.a) * k.size * 1.0, hz = k.z - Math.sin(k.a) * k.size * 1.0; kRipple(hx, k.wy, hz, 1.6); k.mouthAt = t + 1.1 + Math.random() * 1.2; if (Math.random() < .22) { var tx2 = k.x - Math.cos(k.a) * k.size * 1.1, tz2 = k.z + Math.sin(k.a) * k.size * 1.1; kRipple(tx2, k.wy, tz2, 2.4); kDrops(tx2, k.wy + .1, tz2, 12, .9); } } }
        var ex = q.d - q.w * .45; if (ex > 0) { var ta = Math.atan2(-(q.pz - k.z), q.px - k.x), df = Math.atan2(Math.sin(ta - k.a), Math.cos(ta - k.a)); turn += Math.max(-2.5, Math.min(2.5, df * 3)) * Math.min(1.6, ex / (q.w * .15)); }
        var ax = 0, az = 0, cx = 0, cz = 0, nn = 0;
        ks.forEach(function (o) { if (o === k) return; var dx = o.x - k.x, dz = o.z - k.z, dd = Math.hypot(dx, dz); if (dd < 11) { ax += Math.cos(o.a); az += Math.sin(o.a); cx += dx; cz += dz; nn++; } var sp = (k.size + o.size) * 1.15; if (dd < sp) { var aw = Math.atan2(-dz, dx), d2 = Math.atan2(Math.sin(aw - k.a), Math.cos(aw - k.a)); turn += (d2 > 0 ? -1 : 1) * (sp - dd) * 1.4; } });
        if (nn && k.mode === "cruise") { var d3 = Math.atan2(Math.sin(Math.atan2(az, ax) - k.a), Math.cos(Math.atan2(az, ax) - k.a)); turn += d3 * .25; var d4 = Math.atan2(Math.sin(Math.atan2(-cz, cx) - k.a), Math.cos(Math.atan2(-cz, cx) - k.a)); turn += Math.max(-1, Math.min(1, d4)) * .18; }
        if (!k.jump && t > k.nextJump && KOI.cool < t && k.mode === "cruise" && ex < 0) { k.jump = { vy: 4.6 + Math.random() * 1.6, vh: Math.max(want, 2.2) + .6 }; k.nextJump = t + 12 + Math.random() * 28; KOI.cool = t + 4; kRipple(k.x, k.wy, k.z, 2.2); kDrops(k.x, k.wy + .1, k.z, 8, .8); k.up = false; }
        var maxT = .5 + 1.9 * k.speed; k.turn += (Math.max(-maxT, Math.min(maxT, turn)) - k.turn) * Math.min(1, dt * 3); k.a += k.turn * dt;
        var eff = Math.max(0, Math.min(1.5, (want - k.speed) / k.base)); k.speed += (want - k.speed) * Math.min(1, dt * (want > k.speed ? 2.2 : .6));
        if (k.jump) {
          var J = k.jump; k.yo += J.vy * dt; J.vy -= 9.5 * dt; k.x += Math.cos(k.a) * J.vh * dt; k.z -= Math.sin(k.a) * J.vh * dt; k.pitch = Math.atan2(J.vy, J.vh) * .9;
          if (k.yo > -.1) k.up = true;
          if (k.up && k.yo < -.35) { k.jump = null; k.pitch = 0; kRipple(k.x, k.wy, k.z, 3.4); kDrops(k.x, k.wy + .1, k.z, 22, 1.25); k.speed = k.base; }
        } else { k.x += Math.cos(k.a) * k.speed * dt; k.z -= Math.sin(k.a) * k.speed * dt; k.yo += (k.yoT - k.yo) * Math.min(1, dt * .9); k.pitch *= Math.exp(-4 * dt); }
        var sf = Math.min(1.4, k.speed / (k.base * 1.3)); k.phase += dt * (1.6 + 4.2 * sf / Math.sqrt(k.size) + 5 * eff + (k.jump ? 8 : 0)); k.finPh += dt * (2.6 + 3.2 * sf + 4 * eff);
        k.amp += (Math.min(.045 + .085 * sf + .13 * Math.min(eff, 1.2) + .02 * Math.abs(k.turn) + (k.jump ? .1 : 0), .27) - k.amp) * Math.min(1, dt * 5);
        k.bend = Math.max(-.26, Math.min(.26, -k.turn * .085));
        k.slow = 1 - Math.min(sf, 1); k.sweep += ((.1 + .52 * Math.min(sf * 1.1, 1)) - k.sweep) * Math.min(1, dt * 3);
      });
      var D = KOI.drops; for (var di = D.length - 1; di >= 0; di--) { var p = D[di]; p.t += dt; p.vy -= 9.8 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.t > p.life) D.splice(di, 1); }
      var R = KOI.rip; for (var ri = R.length - 1; ri >= 0; ri--) if (t - R[ri].t0 > R[ri].life) R.splice(ri, 1);
    }
    function koiDraw(p0) {
      var p = progs.kc; gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.bindVertexArray(KOI.vao);
      KOI.list.forEach(function (k) {
        var m = M4.mul(mT(k.x, k.wy + k.yo, k.z), M4.mul(mRy(k.a), M4.mul(mRz(k.pitch), mS(k.size))));
        gl.uniformMatrix4fv(u(p, "uM"), false, m);
        gl.uniform1f(u(p, "uAmp"), k.amp); gl.uniform1f(u(p, "uPh"), k.phase); gl.uniform1f(u(p, "uBend"), k.bend); gl.uniform1f(u(p, "uFin"), k.finPh); gl.uniform1f(u(p, "uDroop"), k.droop); gl.uniform1f(u(p, "uTurn"), k.turn); gl.uniform1f(u(p, "uSweep"), k.sweep); gl.uniform1f(u(p, "uSlow"), k.slow);
        gl.uniform3fv(u(p, "uFinC"), k.finC); gl.uniform1f(u(p, "uDeep"), Math.max(0, Math.min(1, -k.yo / .9)));
        gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, k.tex); gl.uniform1i(u(p, "uSkin"), 2);
        gl.drawElements(gl.TRIANGLES, KOI.n, gl.UNSIGNED_INT, 0);
      });
      gl.activeTexture(gl.TEXTURE0); gl.disable(gl.BLEND);
    }
    function koiFx() {
      var R = KOI.rip, d = KOI.rdata, i;
      if (R.length) {
        for (i = 0; i < R.length; i++) { var r = R[i]; d[i * 5] = r.x; d[i * 5 + 1] = r.y; d[i * 5 + 2] = r.z; d[i * 5 + 3] = (now - r.t0) / r.life; d[i * 5 + 4] = r.mr; }
        var p = progs.rp; gl.useProgram(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform3f(u(p, "uC"), .85 + .1 * TD.wS, .92 + .06 * TD.wS, 1); gl.uniform1f(u(p, "uLum"), .35 + .65 * TD.wS);
        gl.bindVertexArray(KOI.rq); gl.bindBuffer(gl.ARRAY_BUFFER, KOI.rbuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d.subarray(0, R.length * 5)); gl.depthMask(false); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, R.length); gl.depthMask(true);
      }
      var D = KOI.drops, dd = KOI.ddata;
      if (D.length) {
        for (i = 0; i < D.length; i++) { var q = D[i]; dd[i * 4] = q.x; dd[i * 4 + 1] = q.y; dd[i * 4 + 2] = q.z; dd[i * 4 + 3] = 1 - q.t / q.life; }
        var p2 = progs.dr; gl.useProgram(p2); gl.uniformMatrix4fv(u(p2, "uVP"), false, VP); gl.uniform1f(u(p2, "uPx"), gcv.height / 700); gl.uniform3f(u(p2, "uCam"), eye[0], eye[1], eye[2]); gl.uniform1f(u(p2, "uLum"), .4 + .6 * TD.wS);
        gl.bindVertexArray(KOI.dv); gl.bindBuffer(gl.ARRAY_BUFFER, KOI.dbuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, dd.subarray(0, D.length * 4)); gl.depthMask(false); gl.drawArrays(gl.POINTS, 0, D.length); gl.depthMask(true);
      }
    }

    // ===== SEN (lá + hoa) =====
    var LOT = { n: 0 };
    (function () {
      var V = [], I = [], rl = rnd(777), TAU3 = 6.28318;
      function R(a, b) { return a + rl() * (b - a); }
      function grid(NU, NV, fn, kind, tf) {
        var base = V.length / 12, u, v, q, p;
        for (u = 0; u <= NU; u++) for (v = 0; v <= NV; v++) { q = fn(u / NU, v / NV); p = tf(q[0], q[1], q[2]); V.push(p[0], p[1], p[2], 0, 1, 0, q[3], q[4], q[5], q[6], q[7], kind); }
        for (u = 0; u < NU; u++) for (v = 0; v < NV; v++) { var a = base + u * (NV + 1) + v, b = a + NV + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
      }
      function mk(tx, ty, yaw, s, px, py, pz) {
        var cx = Math.cos(tx), sx = Math.sin(tx), cy = Math.cos(yaw), sy = Math.sin(yaw);
        return function (x, y, z) { var y1 = y * cx - z * sx, z1 = y * sx + z * cx, x2 = x * cy + z1 * sy, z2 = -x * sy + z1 * cy; return [px + x2 * s, py + y1 * s, pz + z2 * s]; };
      }
      function mix3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
      var PB = [.98, .88, .84], PM = [.97, .47, .68], PT = [.88, .12, .42], PE = [.98, .61, .77], SI = [.43, .48, .27], ST2 = [.54, .42, .35];
      function petalFn(len, wid, cf) {
        return function (a, b) {
          var uu = a - .5, t = b, w = wid * Math.pow(Math.sin(Math.PI * Math.min(t * .92 + .04, 1)), .75) * (1 - .35 * t * t), c = cf(t, Math.abs(uu) * 2);
          return [uu * 2 * w, uu * uu * 4 * w * .45 + t * t * len * .12, t * len, c[0], c[1], c[2], 0, 0];
        };
      }
      function pcol(t, e) { var c = t < .35 ? mix3(PB, PM, t / .35) : mix3(PM, PT, Math.pow((t - .35) / .65, 1.3)); return mix3(c, PE, e * e * .25 * (1 - t)); }
      function scol(t) { return mix3(SI, ST2, t * t); }
      function flower(x, y, z, fs) {
        var y0 = R(0, TAU3), i, a;
        function ring(n, tilt, s, ya, jit, len, wid, cf) { for (var q = 0; q < n; q++) { var tf = mk(-(tilt + R(-jit, jit)), 0, q / n * TAU3 + ya + R(-.12, .12), s * R(.9, 1.08) * fs, x, y, z); grid(5, 9, petalFn(len, wid, cf), 1, tf); } }
        ring(4, .12, 1, y0, .05, .58, .17, function (t) { return scol(t); });
        ring(9, .38, 1, y0 + .35, .1, .62, .15, pcol); ring(8, .72, .95, y0 + .7, .12, .55, .14, pcol); ring(7, 1.02, .9, y0 + 1.1, .12, .46, .12, pcol);
        for (i = 0; i < 18; i++) { a = i / 18 * TAU3; grid(1, 3, (function (aa) { return function (u2, v2) { var t = v2, w = .014 * (1 - t * .5); return [(u2 - .5) * 2 * w, t * .02, .05 + t * .13, .96, .74, .12, 0, 0]; }; })(a), 1, mk(-.28 - R(0, .25), 0, a, fs, x, y + .03 * fs, z)); }
        grid(10, 1, function (u2, v2) { var an = u2 * TAU3; return [Math.cos(an) * .065, .03 + v2 * .05, Math.sin(an) * .065, .86, .66, .16, 0, 0]; }, 1, mk(0, 0, 0, fs, x, y, z));
        grid(6, 4, function (u2, v2) { var an = u2 * TAU3, r = (1 - v2) * .065; return [Math.cos(an) * r, .08, Math.sin(an) * r, .78, .6, .14, 0, 0]; }, 1, mk(0, 0, 0, fs, x, y, z));
      }
      function pad(x, y, z, rad) {
        var o = { notch: R(.06, .16), p1: R(0, TAU3), p2: R(0, TAU3), curl: R(.3, 1.2), tone: R(.82, 1.08) }, yaw = R(0, TAU3), tf = mk(0, 0, yaw, rad, x, y, z);
        grid(44, 6, function (u2, v2) {
          var a = o.notch + u2 * (TAU3 - 2 * o.notch), dn = Math.min(a - o.notch, TAU3 - o.notch - a), Rr2 = 1 + .03 * Math.sin(3 * a + o.p1) + .02 * Math.sin(7 * a + o.p2); Rr2 *= 1 - .12 * Math.exp(-(dn * dn) / .03);
          var rr = v2, r = rr * Rr2, yy = Math.pow(Math.max(0, rr - .78) / .22, 2) * o.curl * .07 + rr * .012 * Math.sin(a * 5 + o.p1);
          return [Math.cos(a) * r, yy, Math.sin(a) * r, o.tone, o.tone, o.tone, Math.cos(a) * rr, Math.sin(a) * rr];
        }, 0, tf);
      }
      var cand = []; for (var kq = TR.kEnd + 4; kq < TR.NP - 4; kq++) if (Math.hypot(TR.pts[kq][0], TR.pts[kq][2]) < TR.Rr + 62) cand.push(kq);
      var placed = [], tries = 0, nFl = 0;
      function tryPlace(k, lat, rad) {
        var pp = TR.pts[k], nn = TR.pts[k + 1], tx2 = nn[0] - pp[0], tz2 = nn[2] - pp[2], tl = Math.hypot(tx2, tz2) || 1, x = pp[0] - tz2 / tl * lat, z = pp[2] + tx2 / tl * lat, q = TR.riv(x, z);
        if (q.d > q.w * .86 - rad * .5) return false;
        for (var i = 0; i < placed.length; i++) if (Math.hypot(placed[i].x - x, placed[i].z - z) < (placed[i].r + rad) * .86) return false;
        placed.push({ x: x, z: z, r: rad, y: q.y, k: k, lat: lat }); return true;
      }
      while (placed.length < 30 && tries++ < 700) {
        var k0 = cand[Math.floor(rl() * cand.length)], w0 = TR.wd[k0] * .95, sg = rl() < .5 ? -1 : 1, rad0 = R(1.3, 2.7);
        if (!tryPlace(k0, sg * R(.3, .8) * w0, rad0)) continue;
        for (var nb = 0, nbn = Math.floor(R(0, 3.5)); nb < nbn; nb++) { var kk = Math.max(TR.kEnd + 4, Math.min(TR.NP - 5, k0 + Math.floor(R(-2, 2.5)))); tryPlace(kk, sg * R(.25, .85) * TR.wd[kk] * .95, R(1.0, 2.2)); }
      }
      placed.forEach(function (p, i) { pad(p.x, p.y + .09, p.z, p.r); if (p.r > 1.7 && nFl < 10 && i % 2 === 0) { nFl++; flower(p.x + R(-.2, .2) * p.r, p.y + .12, p.z + R(-.2, .2) * p.r, R(2.2, 3.1)); } });
      var n = V.length / 12, N = new Float32Array(n * 3), j;
      for (j = 0; j < I.length; j += 3) {
        var ia = I[j] * 12, ib = I[j + 1] * 12, ic = I[j + 2] * 12, e1x = V[ib] - V[ia], e1y = V[ib + 1] - V[ia + 1], e1z = V[ib + 2] - V[ia + 2], e2x = V[ic] - V[ia], e2y = V[ic + 1] - V[ia + 1], e2z = V[ic + 2] - V[ia + 2], cx2 = e1y * e2z - e1z * e2y, cy2 = e1z * e2x - e1x * e2z, cz2 = e1x * e2y - e1y * e2x;
        [I[j], I[j + 1], I[j + 2]].forEach(function (q) { N[q * 3] += cx2; N[q * 3 + 1] += cy2; N[q * 3 + 2] += cz2; });
      }
      for (j = 0; j < n; j++) { var nl2 = Math.hypot(N[j * 3], N[j * 3 + 1], N[j * 3 + 2]) || 1; V[j * 12 + 3] = N[j * 3] / nl2; V[j * 12 + 4] = N[j * 3 + 1] / nl2; V[j * 12 + 5] = N[j * 3 + 2] / nl2; }
      LOT.vao = gl.createVertexArray(); gl.bindVertexArray(LOT.vao); vbo(new Float32Array(V));
      attr(0, 3, 12, 0); attr(1, 3, 12, 3); attr(2, 3, 12, 6); attr(3, 2, 12, 9); attr(4, 1, 12, 11); ibo(new Uint32Array(I)); LOT.n = I.length;
    })();
    function lotusDraw() {
      if (!LOT.n) return; var p = progs.lt; gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.bindVertexArray(LOT.vao); gl.drawElements(gl.TRIANGLES, LOT.n, gl.UNSIGNED_INT, 0);
    }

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
      var on = id ? 1 : 0, bgd = M.bark.gdata, fgd = M.fol.gdata, i;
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
      DPR = Math.min(G.devicePixelRatio || 1, slow > 8 ? 1.2 : (W * H > 700000 ? 1.5 : 2)); if (G.GP && G.GP.eco && G.GP.eco.on) DPR = 1;
      gcv.width = cv.width = Math.round(W * DPR); gcv.height = cv.height = Math.round(H * DPR); gcv.style.width = cv.style.width = W + "px"; gcv.style.height = cv.style.height = H + "px"; oc.setTransform(DPR, 0, 0, DPR, 0, 0);
      var asp = W / H, tn = Math.tan(FOV / 2), need = Math.max(B.R * 1.5 / (tn * Math.min(1, asp)) , (B.maxD * B.dy + 3.4 - B.gy - 2.8) * .6 / tn);
      var nf = Math.max(8, need * (asp < .8 ? .62 : .7)), keep = Math.abs(cam.dist - fitDist) < .02; fitDist = nf; maxD = nf * 4; if (keep) cam.dist = nf;
    }
    function camUpdate() {
      var cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
      eye = [T.x + cam.dist * cp * sy, T.y + cam.dist * sp, T.z - cam.dist * cp * cy]; var gE = TR.hAt(eye[0], eye[2]) + .7; if (eye[1] < gE) eye[1] = gE;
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
      var p = progs.an;
      gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.uniform1f(u(p, "uBlob"), 1); gl.bindVertexArray(M.blob.vao);
      var sq = new Float32Array(16); sq[0] = 1.15; sq[5] = 1; sq[10] = .6; sq[15] = 1;
      ANI.forEach(function (an) { gl.uniformMatrix4fv(u(p, "uM"), false, M4.mul(mT(an.x, an.y + .05, an.z), M4.mul(mRy(an.yaw), M4.mul(mS(an.scale * .8), sq)))); gl.drawElements(gl.TRIANGLES, M.blob.n, gl.UNSIGNED_INT, 0); });
      gl.depthMask(true); gl.disable(gl.BLEND); gl.uniform1f(u(p, "uBlob"), 0);
      ANI.forEach(function (an) {
        var A = AN[an.k], sp = A.sp, base = M4.mul(mT(an.x, an.y + an.bob, an.z), M4.mul(mRy(an.yaw), mS(an.scale)));
        gl.uniform1f(u(p, "uGy0"), an.y); gl.uniformMatrix4fv(u(p, "uM"), false, base); gl.bindVertexArray(A.body.vao); gl.drawElements(gl.TRIANGLES, A.body.n, gl.UNSIGNED_INT, 0);
        var mv = Math.min(1, an.spd / 1.2), rb = an.k === "rabbit";
        A.legs.forEach(function (lg) { var ang = Math.sin(an.phase * (rb ? .5 : 1) + lg.ph) * sp.amp * mv; gl.uniformMatrix4fv(u(p, "uM"), false, M4.mul(base, M4.mul(mT(lg.piv[0], lg.piv[1], lg.piv[2]), mRz(ang)))); gl.bindVertexArray(lg.vao); gl.drawElements(gl.TRIANGLES, lg.n, gl.UNSIGNED_INT, 0); });
        gl.uniformMatrix4fv(u(p, "uM"), false, M4.mul(base, M4.mul(mT(sp.pivot[0], sp.pivot[1], sp.pivot[2]), mRz(an.phi)))); gl.bindVertexArray(A.head.vao); gl.drawElements(gl.TRIANGLES, A.head.n, gl.UNSIGNED_INT, 0);
      });
    }
    function animUpdate() {
      var dt = Math.min(.05, Math.max(0, now - lastNow)); lastNow = now; if (!dt && an0done()) return;
      ANI.forEach(function (an) {
        var sp = SP[an.k];
        if (an.follow == null) { an.g = Math.max(0, Math.min(1, Math.sin(now * an.gf + an.gp) * 2.2 + an.gb - 1.0)); an.th += an.dir * an.om * an.g * dt; }
        else { var dr = ANI[an.follow]; an.g = dr.g; an.th = dr.th + dr.dir * an.G * an.g * Math.sin(an.gs * now + an.gph); }
        placeAn(an); an.y += ((TR.hAt(an.x, an.z)) - an.y) * (an.init ? Math.min(1, dt * 12) : 1); an.init = true;
        var w = dt ? Math.abs(an.th - an.pth) / dt : 0; an.pth = an.th; an.spd += (w * an.tl - an.spd) * Math.min(1, dt * 6);
        var gT = an.g < .3 ? 1 : 0; an.gr += (gT - an.gr) * Math.min(1, dt * 2.5);
        an.phase += dt * an.spd * 3.6 / an.scale;
        an.phi = sp.phi0 + (sp.phi1 - sp.phi0) * an.gr + (an.gr > .6 ? .06 * Math.sin(now * 5 + an.ph) : .04 * Math.sin(an.phase));
        an.bob = an.k === "rabbit" ? Math.abs(Math.sin(an.phase * .5)) * .16 * Math.min(1, an.spd / 2) * an.scale : Math.abs(Math.sin(an.phase)) * .03 * an.scale * Math.min(1, an.spd / 1.5);
      });
    }
    function an0done() { return ANI[0].init; }
    function render() {
      camUpdate(); animUpdate(); koiUpdate(Math.min(.05, Math.max(0, now - (KOI.last || now)))); KOI.last = now; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, gcv.width, gcv.height); gl.clearColor(TD.H[0], TD.H[1], TD.H[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.useProgram(progs.sky); gl.bindVertexArray(M.sky.vao);
      var p = progs.sky; skyU(p); gl.uniform3fv(u(p, "uR"), basis.r); gl.uniform3fv(u(p, "uU"), basis.u); gl.uniform3fv(u(p, "uF"), basis.f); gl.uniform1f(u(p, "uTh"), Math.tan(FOV / 2)); gl.uniform1f(u(p, "uAsp"), W / H); gl.uniform1f(u(p, "uTime"), now);
      gl.uniform3fv(u(p, "uHaze"), TD.haze); gl.uniform3fv(u(p, "uCloudL"), TD.cL); gl.uniform3fv(u(p, "uCloudD"), TD.cD); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
      p = progs.gr; gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uGy"), B.gy); gl.uniform1f(u(p, "uTr"), Math.max(B.root.rad * 2.5, B.R * .14, 1.0)); gl.uniform1f(u(p, "uFogK"), .0); gl.uniform1f(u(p, "uCloud"), TD.wS); gl.uniform1f(u(p, "uHazeD"), .0010); gl.uniform3f(u(p, "uHazeC"), TD.haze[0] * .8 + TD.M[0] * .2, TD.haze[1] * .8 + TD.M[1] * .2, TD.haze[2] * .8 + TD.M[2] * .2); gl.bindVertexArray(M.gr.vao); gl.drawElements(gl.TRIANGLES, M.gr.n, gl.UNSIGNED_INT, 0);
      koiDraw();
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      p = progs.wt; gl.useProgram(p); common(p); skyU(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform3fv(u(p, "uWF"), TR.WF); gl.bindVertexArray(M.wt.vao); gl.drawElements(gl.TRIANGLES, M.wt.n, gl.UNSIGNED_INT, 0);
      koiFx();
      gl.disable(gl.BLEND);
      lotusDraw();
      drawAnimals();
      p = progs.bark; gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uGy"), B.gy); gl.bindVertexArray(M.bark.vao); gl.drawElements(gl.TRIANGLES, M.bark.n, gl.UNSIGNED_INT, 0);
      p = progs.leaf; gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u(p, "uAt"), 0); gl.bindVertexArray(M.fol.vao); gl.drawElements(gl.TRIANGLES, M.fol.n, gl.UNSIGNED_INT, 0);
      p = progs.gs; gl.useProgram(p); common(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.bindVertexArray(M.gs.vao); gl.drawElementsInstanced(gl.TRIANGLES, 12, gl.UNSIGNED_INT, 0, M.gs.n);
      if (TD.night < .85) { p = progs.bd; gl.useProgram(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uTime"), now); gl.uniform1f(u(p, "uBr"), .35 + .65 * TD.wS); gl.bindVertexArray(M.bd.vao); gl.disable(gl.CULL_FACE); gl.drawArraysInstanced(gl.TRIANGLES, 0, M.bdN, M.bd.n); }
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      p = progs.pe; gl.useProgram(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uTime"), now); gl.uniform1f(u(p, "uPx"), gcv.height / 700); gl.uniform3f(u(p, "uCam"), eye[0], eye[1], eye[2]); gl.uniform3f(u(p, "uWind"), .5, 0, .22); gl.uniform1f(u(p, "uH"), M.peH); gl.uniform1f(u(p, "uLum"), .3 + .7 * (1 - TD.night)); gl.bindVertexArray(M.pe.vao); gl.drawArrays(gl.POINTS, 0, M.pe.n);
      if (TD.night < .6) { p = progs.bf; gl.useProgram(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uTime"), now); gl.uniform1f(u(p, "uDay"), 1 - TD.night); gl.bindVertexArray(M.bf.vao); gl.drawArraysInstanced(gl.TRIANGLES, 0, M.bfN, M.bf.n); }
      gl.depthMask(true); gl.disable(gl.BLEND);
      var selIx = ST.sel && B.byKey[ST.sel] ? B.byKey[ST.sel].ix : -1, hovIx = hover && B.byKey[hover] ? B.byKey[hover].ix : -1;
      gl.disable(gl.DEPTH_TEST);
      p = progs.pl; gl.useProgram(p); gl.uniform1f(u(p, "uGrow"), growNow()); gl.uniform3f(u(p, "uCam2"), eye[0], eye[1], eye[2]); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform3fv(u(p, "uR"), basis.r); gl.uniform3fv(u(p, "uU"), basis.u); gl.uniform1f(u(p, "uSel"), selIx); gl.uniform1f(u(p, "uHov"), hovIx); gl.uniform1f(u(p, "uScale"), 1);
      gl.uniform3f(u(p, "uCam"), eye[0], eye[1], eye[2]); gl.uniform1f(u(p, "uDim"), dimV); gl.uniform1f(u(p, "uTime"), now); gl.uniform3fv(u(p, "uFogC"), TD.haze); gl.uniform2f(u(p, "uFogR"), cam.dist * 1.2, cam.dist * 3.4); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u(p, "uAt"), 0);
      gl.bindVertexArray(M.pl.vao); gl.drawElements(gl.TRIANGLES, M.pl.n, gl.UNSIGNED_INT, 0);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.depthMask(false);
      p = progs.halo; gl.useProgram(p); gl.uniform1f(u(p, "uGrow"), growNow()); gl.uniform1f(u(p, "uTime"), now); gl.uniform3f(u(p, "uCam2"), eye[0], eye[1], eye[2]); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform3fv(u(p, "uR"), basis.r); gl.uniform3fv(u(p, "uU"), basis.u); gl.uniform1f(u(p, "uSel"), selIx); gl.uniform1f(u(p, "uHov"), hovIx); gl.uniform1f(u(p, "uScale"), 2.1); gl.bindVertexArray(M.pl.vao); gl.drawElements(gl.TRIANGLES, M.pl.n, gl.UNSIGNED_INT, 0);
      gl.enable(gl.DEPTH_TEST);
      p = progs.pt; gl.useProgram(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uTime"), now); gl.uniform1f(u(p, "uPx"), gcv.height / 700); gl.uniform1f(u(p, "uPA"), .22 + .9 * TD.night); gl.uniform3f(u(p, "uCam"), eye[0], eye[1], eye[2]); gl.bindVertexArray(M.pt.vao); gl.drawArrays(gl.POINTS, 0, M.pt.n);
      if (TD.night > .12) { p = progs.ff; gl.useProgram(p); gl.uniformMatrix4fv(u(p, "uVP"), false, VP); gl.uniform1f(u(p, "uTime"), now); gl.uniform1f(u(p, "uPx"), gcv.height / 700); gl.uniform1f(u(p, "uPA"), Math.min(1, (TD.night - .12) / .35)); gl.uniform3f(u(p, "uCam"), eye[0], eye[1], eye[2]); gl.bindVertexArray(M.ff.vao); gl.drawArrays(gl.POINTS, 0, M.ff.n); }
      gl.depthMask(true); gl.disable(gl.BLEND);
    }
    function short2(s) { s = String(s || ""); var w = s.split(/\s+/); if (w.length > 2) s = w.slice(-2).join(" "); return s.length > 15 ? s.slice(0, 14) + "…" : s; }
    function drawRoad() {
      var it = ST.sel && B.byKey[ST.sel]; if (!it) return; var n = it.isSp ? it.host : it, pts = [];
      for (var x = n; x; x = x.par) { var m = B.byKey[x.id], q = m && project(m.x, m.y - .12, m.z); if (q) pts.push(q); }
      if (pts.length < 2) return;
      oc.save(); oc.lineCap = "round"; oc.lineJoin = "round";
      function trace() { oc.beginPath(); oc.moveTo(pts[0].x, pts[0].y); for (var i = 1; i < pts.length; i++) { var a = pts[i - 1], b = pts[i]; oc.bezierCurveTo(a.x, (a.y + b.y) / 2, b.x, (a.y + b.y) / 2, b.x, b.y); } }
      trace(); oc.strokeStyle = "rgba(255,170,40,.35)"; oc.lineWidth = 11; oc.shadowColor = "#ffb020"; oc.shadowBlur = 16; oc.stroke();
      trace(); oc.strokeStyle = "#ffe9a8"; oc.lineWidth = 2.6; oc.shadowBlur = 6; oc.stroke();
      if (!RM) { oc.setLineDash([2, 22]); oc.lineDashOffset = -(performance.now() / 28) % 24; oc.strokeStyle = "#fff"; oc.lineWidth = 5; trace(); oc.stroke(); oc.setLineDash([]); }
      pts.forEach(function (q, i) { oc.beginPath(); oc.arc(q.x, q.y, i === pts.length - 1 ? 7 : 4, 0, 6.283); oc.fillStyle = "#fff2bf"; oc.fill(); });
      oc.restore();
    }
    var gdMax, growT = 0, grow = 99;
    function growNow() { if (!growT) return 99; var g = (performance.now() - growT) / 1300; if (g > gdMax + 1.6) { growT = 0; return 99; } return g; }
    function overlay() {
      grow = growNow(); oc.clearRect(0, 0, W, H); hitL.length = 0; var list = [];
      items.forEach(function (it) { var q = project(it.x, it.y - .12, it.z); if (!q) { it.q = null; return; } it.q = q; var al = ST.mode === "me" && ST.sel && !(it.isSp ? path[it.host.id] : path[it.id]) ? .35 : 1; hitL.push({ id: it.key, x: q.x, y: q.y, r: Math.max(18, .42 * q.ppu * (it.isSp ? .75 : 1)), z: q.w }); list.push({ it: it, q: q, al: al }); });
      list.sort(function (a, b) { var as = a.it.key === ST.sel || a.it.key === hover ? 0 : 1, bs = b.it.key === ST.sel || b.it.key === hover ? 0 : 1; var ap = path[a.it.id] && !a.it.isSp ? 0 : 1, bp = path[b.it.id] && !b.it.isSp ? 0 : 1; return as - bs || ap - bp || a.q.w - b.q.w; });
      drawRoad();
      var rects = [];
      if (growT) {
        var gt = T3("Đời thứ " + (Math.min(gdMax, Math.floor(grow)) + 1), "Generation " + (Math.min(gdMax, Math.floor(grow)) + 1), "第" + (Math.min(gdMax, Math.floor(grow)) + 1) + "代");
        oc.save(); oc.font = "700 20px " + font; oc.textAlign = "center"; oc.shadowColor = "rgba(0,0,0,.85)"; oc.shadowBlur = 8; oc.fillStyle = "#ffe9a8"; oc.fillText(gt, W / 2, 92); oc.restore();
      }
      list.forEach(function (l) {
        if (growT && l.it.gd + .6 > grow) return;
        var it = l.it, q = l.q, strong = it.key === ST.sel || it.key === hover, ppu = q.ppu; var onP = ST.sel && path[it.isSp ? it.host.id : it.id] && !it.isSp; if (!strong && !onP && ppu < 4) return;
        var fs = Math.max(11.5, Math.min(17, .3 * ppu * .55 + 6.5)), nm = (it.isSp ? "♥ " : "") + short2(it.name), ty = q.y + .46 * ppu * (it.isSp ? .75 : 1) + 4;
        oc.font = (strong ? "700 " : "600 ") + fs.toFixed(1) + "px " + font; var w = oc.measureText(nm).width + 14, h = fs + 8, x0 = q.x - w / 2;
        if (!strong) for (var i = 0; i < rects.length; i++) { var r = rects[i]; if (x0 < r[0] + r[2] && x0 + w > r[0] && ty < r[1] + r[3] && ty + h > r[1]) return; }
        rects.push([x0, ty, w, h]); oc.save(); oc.globalAlpha = l.al; oc.beginPath(); var rd = h / 2; oc.moveTo(x0 + rd, ty); oc.arcTo(x0 + w, ty, x0 + w, ty + h, rd); oc.arcTo(x0 + w, ty + h, x0, ty + h, rd); oc.arcTo(x0, ty + h, x0, ty, rd); oc.arcTo(x0, ty, x0 + w, ty, rd); oc.closePath();
        oc.fillStyle = strong || onP ? "rgba(48,26,10,.9)" : "rgba(16,9,8,.74)"; oc.fill(); oc.lineWidth = 1; oc.strokeStyle = strong || onP ? "rgba(255,214,120,.95)" : "rgba(255,214,120,.34)"; oc.stroke();
        oc.textAlign = "center"; oc.textBaseline = "middle"; oc.fillStyle = strong || onP ? "#ffe39a" : it.dead ? "#ecd0a0" : "#fff3de"; oc.fillText(nm, q.x, ty + h / 2 + .5); oc.restore();
      });
    }
    var offscreen = false; try { if (G.IntersectionObserver) new IntersectionObserver(function (en) { offscreen = !en[0].isIntersecting; }).observe(cv); } catch (e) { }
    function frame(ts) {
      if (!alive) return; if (!cv.isConnected) { alive = false; sndStop(); return; }
      if (lost) return; if (offscreen && !document.hidden) { last = 0; requestAnimationFrame(frame); return; } if (document.hidden) { last = 0; if (SND.ac && SND.ac.state === "running") SND.ac.suspend(); requestAnimationFrame(frame); return; } if (SND.ac && SND.on && SND.ac.state === "suspended") SND.ac.resume();
      if (G.GP && G.GP.eco && G.GP.eco.on && last && ts - last < 41) { requestAnimationFrame(frame); return; }
      var dt = Math.min(.05, (ts - (last || ts)) / 1000); last = ts; now = ts / 1000;
      if (dt > .036) slow++; else if (slow > 0 && Math.random() < .02) slow--; if (slow > 45 && DPR > 1.25) { slow = 9; size(); }
      if (tw) { var uu = Math.min(1, (ts - tw.t0) / tw.d), e = ease(uu); T.x = tw.fx + (tw.tx - tw.fx) * e; T.y = tw.fy + (tw.ty - tw.fy) * e; T.z = tw.fz + (tw.tz - tw.fz) * e; cam.yaw = tw.fyaw + tw.dyaw * e; cam.pitch = tw.fp + (tw.tp - tw.fp) * e; cam.dist = tw.fd + (tw.td - tw.fd) * e; if (uu >= 1) tw = null; }
      else if (Math.abs(cam.vy) > .0004 || Math.abs(cam.vp) > .0004) { cam.yaw += cam.vy * dt * 60; cam.pitch = Math.max(.02, Math.min(1.5, cam.pitch + cam.vp * dt * 60)); var k = Math.pow(.93, dt * 60); cam.vy *= k; cam.vp *= k; idle = 0; }
      else if (ST.auto && !RM && !drag) { idle += dt; if (idle > 2.4) cam.yaw += dt * .09 * Math.min(1, (idle - 2.4) / 1.6); }
      if (!tw && FK >= 0) { var fk = KOI.list[FK], ff = Math.min(1, dt * 3); T.x += (fk.x - T.x) * ff; T.z += (fk.z - T.z) * ff; T.y += ((fk.wy + fk.yo * .6) - T.y) * ff; }
      else if (!tw && panY) { T.y += (Math.max(B.gy - 1, TR.hAt(T.x, T.z)) + .5 - T.y) * Math.min(1, dt * 4); }
      var tgt = ST.mode === "me" && ST.sel ? .78 : 0; dimV += (tgt - dimV) * Math.min(1, dt * 6);
      if (ST.todPlay) { ST.tod = (ST.tod + dt * .4) % 24; syncUI(); }
      applyTod(false); if (SND.ac && SND.on) sndLevel(); if (lightDirty && ts - lastSh > 100) { shadowPass(); lastSh = ts; lightDirty = false; }
      try { render(); overlay(); } catch (er) { if (G.console) console.error(er); alive = false; return; }
      requestAnimationFrame(frame);
    }
    function pos(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function pick(p) { var best = null, bd = 1e9; hitL.forEach(function (h) { var d = Math.hypot(h.x - p.x, h.y - p.y); if (d < h.r && (d < bd - 2 || (Math.abs(d - bd) <= 2 && best && h.z < best.z))) { best = h; bd = d; } }); return best; }
    function panBy(dx, dy) { var sc = cam.dist * .0019, c = Math.cos(cam.yaw), sn = Math.sin(cam.yaw); T.x += (c * dx - sn * dy) * sc; T.z += (sn * dx + c * dy) * sc; var rr = Math.hypot(T.x, T.z); if (rr > 170) { T.x *= 170 / rr; T.z *= 170 / rr; } panY = true; FK = -1; FSt = 0; }
    var panBtn = false, pcx = 0, pcy = 0;
    cv.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    cv.addEventListener("pointerdown", function (e) {
      if (cv.setPointerCapture) { try { cv.setPointerCapture(e.pointerId); } catch (x) {} } var p = pos(e); ptrs[e.pointerId] = p; tw = null; idle = 0; var ks = Object.keys(ptrs); if (ks.length === 1) panBtn = e.button === 2 || e.shiftKey || e.ctrlKey || e.metaKey;
      if (ks.length === 1) { drag = true; moved = 0; t0 = Date.now(); lx = p.x; ly = p.y; cam.vy = cam.vp = 0; } else if (ks.length === 2) { var a = ptrs[ks[0]], b = ptrs[ks[1]]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); d0 = cam.dist; pcx = (a.x + b.x) / 2; pcy = (a.y + b.y) / 2; }
    });
    cv.addEventListener("pointermove", function (e) {
      var p = pos(e); idle = 0; if (!ptrs[e.pointerId]) { if (e.pointerType === "mouse") { var h = pick(p), id = h ? h.id : ""; if (id !== hover) { hover = id; cv.style.cursor = id ? "pointer" : "grab"; } } return; }
      ptrs[e.pointerId] = p; var ks = Object.keys(ptrs);
      if (ks.length >= 2) { var a = ptrs[ks[0]], b = ptrs[ks[1]], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0 > 0) cam.dist = Math.max(minD, Math.min(maxD, d0 * pinch0 / Math.max(20, d))); var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; panBy(-(mx - pcx), -(my - pcy)); pcx = mx; pcy = my; moved = 99; return; }
      var dx = p.x - lx, dy = p.y - ly; moved += Math.abs(dx) + Math.abs(dy); lx = p.x; ly = p.y;
      if (moved > 6 && panBtn) { panBy(-dx, -dy); } else if (moved > 6) { cam.yaw += dx * .0075; cam.pitch = Math.max(.02, Math.min(1.5, cam.pitch + dy * .0055)); cam.vy = dx * .0075 * .6; cam.vp = dy * .0055 * .6; }
    });
    function up(e) { var p = pos(e), was = ptrs[e.pointerId]; delete ptrs[e.pointerId]; var n = Object.keys(ptrs).length; if (n === 0) drag = false; if (n < 2) pinch0 = 0;
      if (was && moved < 7 && Date.now() - t0 < 500 && e.type === "pointerup") { var h = pick(p); if (h) api.select(h.id); else if (ST.mode === "all") api.select(""); } }
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    cv.addEventListener("wheel", function (e) { e.preventDefault(); idle = 0; tw = null; cam.dist = Math.max(minD, Math.min(maxD, cam.dist * Math.exp(e.deltaY * .0012))); }, { passive: false });
    cv.addEventListener("keydown", function (e) { var k = e.key, h = true; idle = 0; if (k === "ArrowLeft") cam.vy = -.03; else if (k === "ArrowRight") cam.vy = .03; else if (k === "ArrowUp") cam.vp = -.02; else if (k === "ArrowDown") cam.vp = .02; else if (k === "+" || k === "=") cam.dist = Math.max(minD, cam.dist * .88); else if (k === "-") cam.dist = Math.min(maxD, cam.dist * 1.14); else h = false; if (h) e.preventDefault(); });
    gcv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); lost = true; alive = false; if (G.console) console.warn("webgl lost"); if (cv.isConnected) { G.setTimeout(function () { if (G.GP && GP.ui.rerender) { ST.noGL = true; GP.ui.rerender(); } }, 50); } });
    // âm thanh: ban ngày thác đổ + suối róc rách, ban đêm dế rả rích (WebAudio tổng hợp, không cần file)
    var SND = { ac: null, tm: 0, on: false, bt: 0 };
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
    cv.addEventListener("pointerdown", function () { if (ST.snd !== false && !SND.on) sndOn(true); }, { once: false, passive: true });
    var api = {
      select: function (id) { ST.sel = id; setPath(id); cardShow(id); if (id) api.focus(id); },
      focus: function (id) {
        FK = -1; FSt = 0; panY = false;
        var it = B.byKey[id]; if (!it) return; var zoomD = Math.max(minD + 1.5, fitDist * .7), want = Math.atan2(it.z, it.x) + Math.PI / 2;
        tw = { t0: performance.now(), d: RM ? 1 : 1000, fx: T.x, fy: T.y, fz: T.z, tx: it.x * .45, ty: (it.y + B.cy) / 2 - (W < H ? 1.2 : .6), tz: it.z * .45, fyaw: cam.yaw, dyaw: angDiff(cam.yaw, want), fp: cam.pitch, tp: .2, fd: cam.dist, td: zoomD };
      },
      grow: function () { api.select(""); api.reset(); growT = performance.now(); },
      reset: function () { FK = -1; FSt = 0; panY = false; tw = { t0: performance.now(), d: RM ? 1 : 950, fx: T.x, fy: T.y, fz: T.z, tx: 0, ty: B.cy + .3, tz: 0, fyaw: cam.yaw, dyaw: 0, fp: cam.pitch, tp: .1, fd: cam.dist, td: fitDist }; },
      fish: function () {
        var ks = KOI.list, nm = { kohaku: "Kohaku · đỏ trắng", tancho: "Tancho · chấm đỏ", ogon: "Ogon · vàng kim", showa: "Showa · đen đỏ trắng", sanke: "Sanke · tam sắc", yamabuki: "Yamabuki · vàng", platinum: "Platinum · bạch kim", benigoi: "Benigoi · đỏ" };
        FSt = (FSt + 1) % (ks.length + 2); panY = false;
        if (FSt === 0) { FK = -1; api.reset(); return ""; }
        if (FSt === 1) { FK = -1; var cx = 0, cz = 0, q; for (q = 0; q < 6; q++) { cx += ks[q].x; cz += ks[q].z; } tw = { t0: performance.now(), d: RM ? 1 : 1100, fx: T.x, fy: T.y, fz: T.z, tx: cx / 6, ty: ks[0].wy - .3, tz: cz / 6, fyaw: cam.yaw, dyaw: 0, fp: cam.pitch, tp: 1.05, fd: cam.dist, td: 30 }; return "Toàn cảnh đàn cá"; }
        FK = FSt - 2; var k = ks[FK]; tw = { t0: performance.now(), d: RM ? 1 : 1100, fx: T.x, fy: T.y, fz: T.z, tx: k.x, ty: k.wy - .3, tz: k.z, fyaw: cam.yaw, dyaw: 0, fp: cam.pitch, tp: .75, fd: cam.dist, td: 5 + k.size * 2.5 }; return "Cá " + (FK + 1) + "/" + ks.length + " · " + (nm[k.kind] || k.kind);
      },
      zoom: function (k) { tw = null; cam.dist = Math.max(minD, Math.min(maxD, cam.dist * k)); },
      size: size, sound: sndOn, rain: function (on) { SND.rain = !!on; if (SND.ac) sndLevel(); }, playing: function () { return SND.on; }, stop: function () { alive = false; sndStop(); }, start: function () { shadowPass(); requestAnimationFrame(frame); }, cam: cam, gl: true
    };
    size(); cam.dist = fitDist; return api;
  }
