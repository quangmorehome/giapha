(()=>{var qu=0,$c=1,Yu=2;var xs=1,Zu=2,hr=3,Vn=0,ln=1,Se=2,Li=0,ur=1,Ni=2,Qc=3,jc=4,Ju=5;var vs=100,Ku=101,$u=102,Qu=103,ju=104,tf=200,ef=201,nf=202,sf=203,th=204,eh=205,rf=206,of=207,af=208,lf=209,cf=210,hf=211,uf=212,ff=213,df=214,Ma=0,Sa=1,ba=2,qs=3,Ta=4,wa=5,Aa=6,Ea=7,nh=0,pf=1,mf=2,mi=0,xo=1,vo=2,yo=3,ys=4,Mo=5,So=6,bo=7;var ih=300,Di=301,$i=302,To=303,wo=304,Wi=1e3,hi=1001,Ca=1002,Be=1003,ja=1004;var sh=1005;var Sn=1006,gf=1007;var Ms=1008;var Cn=1009,rh=1010,oh=1011,fr=1012,tl=1013,ei=1014,wn=1015,je=1016,el=1017,nl=1018,Ss=1020,ah=35902,lh=35899,ch=1021,hh=1022,ni=1023,fi=1026,gi=1027,il=1028,sl=1029,Qi=1030,rl=1031;var ol=1033,Ao=33776,Eo=33777,Co=33778,Ro=33779,al=35840,ll=35841,cl=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37488,ml=37489,Po=37490,gl=37491,_l=37808,xl=37809,vl=37810,yl=37811,Ml=37812,Sl=37813,bl=37814,Tl=37815,wl=37816,Al=37817,El=37818,Cl=37819,Rl=37820,Pl=37821,Il=36492,Ll=36494,Nl=36495,Dl=36283,Ul=36284,Io=36285,Fl=36286;var kr=2300,Ra=2301,va=2302,zc=2303,Gc=2400,Vc=2401,kc=2402;var _f=3200;var Ol=0,xf=1,ii="",Le="srgb",Hr="srgb-linear",Wr="linear",Me="srgb";var ya=7680;var vf=519,yf=512,Mf=513,Sf=514,uh=515,bf=516,Tf=517,fh=518,dh=519,ph=35044;var mh="300 es",Bn=2e3,Ys=2001;function ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ld={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ld.Float16Array=Float16Array);function cd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wf(){let i=Xr("canvas");return i.style.display="block",i}var au={},Zs=null;function qr(...i){let t="THREE."+i.shift();Zs?Zs("log",t,...i):console.log(t,...i)}function Af(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=Af(i);let t="THREE."+i.shift();if(Zs)Zs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=Af(i);let t="THREE."+i.shift();if(Zs)Zs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zn(...i){let t=i.join(" ");t in au||(au[t]=!0,Qt(...i))}function Ef(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cf={[Ma]:Ma,[ba]:Aa,[Ta]:Ta,[qs]:wa,[Sa]:Sa,[Aa]:ba,[Ea]:Ea,[wa]:qs},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uc=Math.PI/180,Pa=180/Math.PI;function ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function hd(i,t){return(i%t+t)%t}function fc(i,t,e){return(1-e)*i+e*t}function Bl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let b=Math.acos(m),C=Math.sin(b);g=Math.sin(g*b)/C,a=Math.sin(a*b)/C,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new Y,lu=new ke,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],b=s[1],C=s[4],R=s[7],T=s[2],E=s[5],_=s[8];return r[0]=o*x+a*b+l*T,r[3]=o*m+a*C+l*E,r[6]=o*g+a*R+l*_,r[1]=c*x+h*b+d*T,r[4]=c*m+h*C+d*E,r[7]=c*g+h*R+d*_,r[2]=u*x+f*b+p*T,r[5]=u*m+f*C+p*E,r[8]=u*g+f*R+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pc.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pc=new ee,cu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){let i={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hr]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var fe=ud();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,Ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Xr("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fd=0,Js=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mc(s[o].image)):r.push(mc(s[o]))}else r=mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var dd=0,gc=new Y,bn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=Sn,o=Ms,a=ni,l=Cn,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ji(),this.name="",this.source=new Js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=ih;bn.DEFAULT_ANISOTROPY=1;var Ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,R=(f+1)/2,T=(g+1)/2,E=(h+u)/4,_=(d+x)/4,A=(p+m)/4;return C>R&&C>T?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=E/n,r=_/n):R>T?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=E/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=A/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Js(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends La{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yr=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,md)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Gi.crossVectors(n,Pn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Gi.crossVectors(n,Pn)),Gi.normalize(),ko.crossVectors(Pn,Gi),s[0]=Gi.x,s[4]=ko.x,s[8]=Pn.x,s[1]=Gi.y,s[5]=ko.y,s[9]=Pn.y,s[2]=Gi.z,s[6]=ko.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],b=n[3],C=n[7],R=n[11],T=n[15],E=s[0],_=s[4],A=s[8],H=s[12],z=s[1],Q=s[5],nt=s[9],K=s[13],tt=s[2],ot=s[6],st=s[10],rt=s[14],ht=s[3],X=s[7],q=s[11],B=s[15];return r[0]=o*E+a*z+l*tt+c*ht,r[4]=o*_+a*Q+l*ot+c*X,r[8]=o*A+a*nt+l*st+c*q,r[12]=o*H+a*K+l*rt+c*B,r[1]=h*E+d*z+u*tt+f*ht,r[5]=h*_+d*Q+u*ot+f*X,r[9]=h*A+d*nt+u*st+f*q,r[13]=h*H+d*K+u*rt+f*B,r[2]=p*E+x*z+m*tt+g*ht,r[6]=p*_+x*Q+m*ot+g*X,r[10]=p*A+x*nt+m*st+g*q,r[14]=p*H+x*K+m*rt+g*B,r[3]=b*E+C*z+R*tt+T*ht,r[7]=b*_+C*Q+R*ot+T*X,r[11]=b*A+C*nt+R*st+T*q,r[15]=b*H+C*K+R*rt+T*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],b=l*f-c*u,C=a*f-c*d,R=a*u-l*d,T=o*f-c*h,E=o*u-l*h,_=o*d-a*h;return e*(x*b-m*C+g*R)-n*(p*b-m*T+g*E)+s*(p*C-x*T+g*_)-r*(p*R-x*E+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],b=e*a-n*o,C=e*l-s*o,R=e*c-r*o,T=n*l-s*a,E=n*c-r*a,_=s*c-r*l,A=h*x-d*p,H=h*m-u*p,z=h*g-f*p,Q=d*m-u*x,nt=d*g-f*x,K=u*g-f*m,tt=b*K-C*nt+R*Q+T*z-E*H+_*A;if(tt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ot=1/tt;return t[0]=(a*K-l*nt+c*Q)*ot,t[1]=(s*nt-n*K-r*Q)*ot,t[2]=(x*_-m*E+g*T)*ot,t[3]=(u*E-d*_-f*T)*ot,t[4]=(l*z-o*K-c*H)*ot,t[5]=(e*K-s*z+r*H)*ot,t[6]=(m*R-p*_-g*C)*ot,t[7]=(h*_-u*R+f*C)*ot,t[8]=(o*nt-a*z+c*A)*ot,t[9]=(n*z-e*nt-r*A)*ot,t[10]=(p*E-x*R+g*b)*ot,t[11]=(d*R-h*E-f*b)*ot,t[12]=(a*H-o*Q-l*A)*ot,t[13]=(e*Q-n*H+s*A)*ot,t[14]=(x*C-p*T-m*b)*ot,t[15]=(h*T-d*C+u*b)*ot,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,m=o*d,g=a*d,b=l*c,C=l*h,R=l*d,T=n.x,E=n.y,_=n.z;return s[0]=(1-(x+g))*T,s[1]=(f+R)*T,s[2]=(p-C)*T,s[3]=0,s[4]=(f-R)*E,s[5]=(1-(u+g))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(p+C)*_,s[9]=(m-b)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cs.set(s[0],s[1],s[2]).length(),a=Cs.set(s[4],s[5],s[6]).length(),l=Cs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yn.copy(this);let c=1/o,h=1/a,d=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,e.setFromRotationMatrix(Yn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Bn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ys)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Bn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ys)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Cs=new Y,Yn=new ge,pd=new Y(0,0,0),md=new Y(1,1,1),Gi=new Y,ko=new Y,Pn=new Y,uu=new ge,fu=new ke,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fu.setFromEuler(this),this.setFromQuaternion(fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gd=0,du=new Y,Rs=new ke,Si=new ge,Ho=new Y,Pr=new Y,_d=new Y,xd=new ke,pu=new Y(1,0,0),mu=new Y(0,1,0),gu=new Y(0,0,1),_u={type:"added"},vd={type:"removed"},Ps={type:"childadded",child:null},_c={type:"childremoved",child:null},xc=!0,vc=!0,on=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Qn,n=new ke,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ee}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=xc,this.matrixWorldAutoUpdate=vc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(pu,t)}rotateY(t){return this.rotateOnAxis(mu,t)}rotateZ(t){return this.rotateOnAxis(gu,t)}translateOnAxis(t,e){return du.copy(t).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pu,t)}translateY(t){return this.translateOnAxis(mu,t)}translateZ(t){return this.translateOnAxis(gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ho.copy(t):Ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Pr,Ho,this.up):Si.lookAt(Ho,Pr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(Si),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vd),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc=t}};on.DEFAULT_UP=new Y(0,1,0);var Kt=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},yd={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},If={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=hd(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yc(o,r,t+1/3),this.g=yc(o,r,t),this.b=yc(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=If[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return fe.workingToColorSpace(pn.copy(this),t),Math.round(le(pn.r*255,0,255))*65536+Math.round(le(pn.g*255,0,255))*256+Math.round(le(pn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Le){fe.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(hs),Zn.s===0&&(Zn.h=hs.h),hs.s===0&&(hs.h=Zn.h);let n=fc(Zn.h,hs.h,e),s=fc(Zn.s,hs.s,e),r=fc(Zn.l,hs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Yt;Yt.NAMES=If;var Zr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qs=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new Y,bi=new Y,Mc=new Y,Ti=new Y,Is=new Y,Ls=new Y,xu=new Y,Sc=new Y,bc=new Y,Tc=new Y,wc=new Ae,Ac=new Ae,Ec=new Ae,js=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),bi.subVectors(n,e),Mc.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(bi),l=Jn.dot(Mc),c=bi.dot(bi),h=bi.dot(Mc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(o,Ti.y),l.addScaledVector(a,Ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return wc.setScalar(0),Ac.setScalar(0),Ec.setScalar(0),wc.fromBufferAttribute(t,e),Ac.fromBufferAttribute(t,n),Ec.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wc,r.x),o.addScaledVector(Ac,r.y),o.addScaledVector(Ec,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),bi.subVectors(t,e),Jn.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Jn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,n),Ls.subVectors(r,n),Sc.subVectors(t,n);let l=Is.dot(Sc),c=Ls.dot(Sc);if(l<=0&&c<=0)return e.copy(n);bc.subVectors(t,s);let h=Is.dot(bc),d=Ls.dot(bc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Is,o);Tc.subVectors(t,r);let f=Is.dot(Tc),p=Ls.dot(Tc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ls,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return xu.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(xu,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(Is,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ir),Xo.subVectors(this.max,Ir),Ns.subVectors(t.a,Ir),Ds.subVectors(t.b,Ir),Us.subVectors(t.c,Ir),!Cc(Md,Ns,Ds,Us,Xo)))return!1;Vi.subVectors(Ds,Ns),ki.subVectors(Us,Ds),us.subVectors(Ns,Us);let e=[0,-Vi.z,Vi.y,0,-ki.z,ki.y,0,-us.z,us.y,Vi.z,0,-Vi.x,ki.z,0,-ki.x,us.z,0,-us.x,-Vi.y,Vi.x,0,-ki.y,ki.x,0,-us.y,us.x,0];return Cc(e,Ns,Ds,Us,Xo)?(qo.crossVectors(Vi,ki),e=[qo.x,qo.y,qo.z],Cc(e,Ns,Ds,Us,Xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Kn=new Y,Wo=new pi,Ns=new Y,Ds=new Y,Us=new Y,Vi=new Y,ki=new Y,us=new Y,Ir=new Y,Xo=new Y,qo=new Y,fs=new Y,Md=[1,0,0,0,1,0,0,0,1];function Cc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qe=new Y,Yo=new xt,Sd=0,gn=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?zl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pf(t,this.array)}};var tr=class extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var er=class extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},bd=new pi,Lr=new Y,Rc=new Y,Xi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Rc)),this.expandByPoint(Lr.copy(t.center).sub(Rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Td=0,On=new ge,Pc=new on,Fs=new Y,In=new pi,Nr=new pi,li=new Y,Zo=new Y,Jo=new Y,ve=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?er:tr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Zo.addVectors(this.boundingBox.min,In.min),Jo.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Zo),this.boundingBox.expandByPoint(Jo)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Zo.addVectors(In.min,Nr.min),Jo.addVectors(In.max,Nr.max),In.expandByPoint(Zo),In.expandByPoint(Jo)):(In.expandByPoint(Nr.min),In.expandByPoint(Nr.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)li.fromBufferAttribute(a,c),l&&(Fs.fromBufferAttribute(t,c),li.add(Fs)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)a[H]=new Y,l[H]=new Y;let h=new Y,d=new Y,u=new Y,f=new xt,p=new xt,x=new xt,m=new Y,g=new Y;function b(H,z,Q){c[H]=c[z]=c[Q]=1,h.fromBufferAttribute(n,H),d.fromBufferAttribute(n,z),u.fromBufferAttribute(n,Q),f.fromBufferAttribute(r,H),p.fromBufferAttribute(r,z),x.fromBufferAttribute(r,Q),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let nt=1/(p.x*x.y-x.x*p.y);isFinite(nt)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(nt),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(nt),a[H].add(m),a[z].add(m),a[Q].add(m),l[H].add(g),l[z].add(g),l[Q].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let H=0,z=C.length;H<z;++H){let Q=C[H],nt=Q.start,K=Q.count;for(let tt=nt,ot=Math.min(t.count,nt+K);tt<ot;tt+=3)b(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}let R=new Y,T=new Y,E=new Y,_=new Y;function A(H){E.fromBufferAttribute(s,H),_.copy(E);let z=a[H];R.copy(z),R.sub(E.multiplyScalar(E.dot(z))).normalize(),R.lengthSq()===0&&(Math.abs(_.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(_,R).normalize()),T.crossVectors(_,z);let nt=T.dot(l[H])<0?-1:1;o.setXYZW(H,R.x,R.y,R.z,nt)}for(let H=0,z=n.count;H<z;++H)c[H]&&A(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,d=new Y;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new gn(u,h,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ph,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new Y,nr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?zl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pf(t,this.data.array)}},Ic=new Y,wd=new Y,Ad=new ee,$n=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ic.subVectors(n,e).cross(wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ad.getNormalMatrix(t),s=this.coplanarPoint(Ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ed=0,Ci=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=ur,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=eh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Gn=class extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Os,Dr=new Y,Bs=new Y,zs=new Y,Gs=new xt,Ur=new xt,Lf=new ge,Ko=new Y,Fr=new Y,$o=new Y,yu=new xt,Lc=new xt,Mu=new xt,jn=class extends on{constructor(t=new Gn){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jr(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new nr(n,3,0,!1)),Os.setAttribute("uv",new nr(n,2,3,!1))}this.geometry=Os,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),Lf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Qo(Ko.set(-.5,-.5,0),zs,o,Bs,s,r),Qo(Fr.set(.5,-.5,0),zs,o,Bs,s,r),Qo($o.set(.5,.5,0),zs,o,Bs,s,r),yu.set(0,0),Lc.set(1,0),Mu.set(1,1);let a=t.ray.intersectTriangle(Ko,Fr,$o,!1,Dr);if(a===null&&(Qo(Fr.set(-.5,.5,0),zs,o,Bs,s,r),Lc.set(0,1),a=t.ray.intersectTriangle(Ko,$o,Fr,!1,Dr),a===null))return;let l=t.ray.origin.distanceTo(Dr);l<t.near||l>t.far||e.push({distance:l,point:Dr.clone(),uv:js.getInterpolation(Dr,Ko,Fr,$o,yu,Lc,Mu,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Qo(i,t,e,n,s,r){Gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ur.x=r*Gs.x-s*Gs.y,Ur.y=s*Gs.x+r*Gs.y):Ur.copy(Gs),i.copy(t),i.x+=Ur.x,i.y+=Ur.y,i.applyMatrix4(Lf)}var Ai=new Y,Nc=new Y,jo=new Y,ta=new Y,Kr=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nc.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),ta.copy(this.origin).sub(Nc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(jo),a=ta.dot(this.direction),l=-ta.dot(jo),c=ta.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nc).addScaledVector(jo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,b=n.y-o.y,C=n.z-o.z,R=Math.abs(l),T=Math.abs(c),E=Math.abs(h),_,A,H,z,Q,nt,K,tt,ot,st,rt,ht;if(R>=T&&R>=E?(H=l,nt=d,ot=p,ht=g,l>=0?(_=c,A=h,z=u,Q=f,K=x,tt=m,st=b,rt=C):(_=h,A=c,z=f,Q=u,K=m,tt=x,st=C,rt=b)):T>=E?(H=c,nt=u,ot=x,ht=b,c>=0?(_=h,A=l,z=f,Q=d,K=m,tt=p,st=C,rt=g):(_=l,A=h,z=d,Q=f,K=p,tt=m,st=g,rt=C)):(H=h,nt=f,ot=m,ht=C,h>=0?(_=l,A=c,z=d,Q=u,K=p,tt=x,st=g,rt=b):(_=c,A=l,z=u,Q=d,K=x,tt=p,st=b,rt=g)),H===0)return null;let X=_/H,q=A/H,B=1/H,k=z-X*nt,J=Q-q*nt,O=K-X*ot,V=tt-q*ot,y=st-X*ht,I=rt-q*ht,P=y*V-I*O,U=k*I-J*y,N=O*J-V*k;if(s){if(P<0||U<0||N<0)return null}else if((P<0||U<0||N<0)&&(P>0||U>0||N>0))return null;let L=P+U+N;if(L===0)return null;let v=B*(P*nt+U*ot+N*ht);return(L>0?v<0:v>0)?null:this.at(v/L,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Su=new ge,ds=new Kr,ea=new Xi,bu=new Y,na=new Y,ia=new Y,sa=new Y,Tu=new Y,wu=new Y,Au=new Y,ra=new xt,oa=new xt,aa=new xt,Dc=new Ae,la=new Ae,Eu=new Y,ca=new Y,ie=class extends on{constructor(t=new ve,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){la.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Dc.fromBufferAttribute(o[c],e),a?la.addScaledVector(Dc,d):la.addScaledVector(Dc.sub(n),d))}n.add(la)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(ea.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ea,bu)===null||ds.origin.distanceToSquared(bu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),ds.copy(t.ray).applyMatrix4(Su),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],b=Math.max(m.start,f.start),C=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let R=b,T=C;R<T;R+=3){let E=a.getX(R),_=a.getX(R+1),A=a.getX(R+2);s=ha(this,g,t,n,c,h,d,E,_,A),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let b=a.getX(m),C=a.getX(m+1),R=a.getX(m+2);s=ha(this,o,t,n,c,h,d,b,C,R),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],b=Math.max(m.start,f.start),C=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let R=b,T=C;R<T;R+=3){let E=R,_=R+1,A=R+2;s=ha(this,g,t,n,c,h,d,E,_,A),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let b=m,C=m+1,R=m+2;s=ha(this,o,t,n,c,h,d,b,C,R),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cd(i,t,e,n,s,r,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vn,a),l===null)return null;ca.copy(a),ca.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:i}}function ha(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,na),i.getVertexAttribute("position",l,ia),i.getVertexAttribute("position",c,sa);let h=Cd(i,t,e,n,na,ia,sa,Eu);if(h){let d=new Y;js.getBarycoord(Eu,na,ia,sa,d),s&&(i.getVertexAttribute("uv",a,ra),i.getVertexAttribute("uv",l,oa),i.getVertexAttribute("uv",c,aa),h.uv=new xt().addScaledVector(ra,d.x).addScaledVector(oa,d.y).addScaledVector(aa,d.z)),r&&(i.getVertexAttribute("uv1",a,ra),i.getVertexAttribute("uv1",l,oa),i.getVertexAttribute("uv1",c,aa),h.uv1=new xt().addScaledVector(ra,d.x).addScaledVector(oa,d.y).addScaledVector(aa,d.z)),o&&(i.getVertexAttribute("normal",a,Tu),i.getVertexAttribute("normal",l,wu),i.getVertexAttribute("normal",c,Au),h.normal=new Y().addScaledVector(Tu,d.x).addScaledVector(wu,d.y).addScaledVector(Au,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Y,materialIndex:0};js.getNormal(na,ia,sa,u.normal),h.face=u,h.barycoord=d}return h}var $r=class extends bn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Be,h=Be,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class extends gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new ge,Cu=new ge,ua=[],Ru=new pi,Rd=new ge,Or=new ie,Br=new Xi,Qr=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Ru.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Ru)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Br.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Cu.multiplyMatrices(n,Vs),Or.matrixWorld=Cu,Or.raycast(t,ua);for(let o=0,a=ua.length;o<a;o++){let l=ua[o];l.instanceId=r,l.object=this,e.push(l)}ua.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $r(new Float32Array(s*this.count),s,this.count,il,wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new Xi,Pd=new xt(.5,.5),fa=new Y,qi=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],b=r[12],C=r[13],R=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,g-p,T-b).normalize(),s[1].setComponents(c+o,f+h,g+p,T+b).normalize(),s[2].setComponents(c+a,f+d,g+x,T+C).normalize(),s[3].setComponents(c-a,f-d,g-x,T-C).normalize(),n)s[4].setComponents(l,u,m,R).normalize(),s[5].setComponents(c-l,f-u,g-m,T-R).normalize();else if(s[4].setComponents(c-l,f-u,g-m,T-R).normalize(),e===Bn)s[5].setComponents(c+l,f+u,g+m,T+R).normalize();else if(e===Ys)s[5].setComponents(l,u,m,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=Pd.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new ge,Da=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var jr=class extends bn{constructor(t=[],e=Di,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},an=class extends bn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends bn{constructor(t,e,n=ei,s,r,o,a=Be,l=Be,c,h=fi,d=1){if(h!==fi&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},to=class extends Ri{constructor(t,e=ei,n=Di,s,r,o=Be,a=Be,l,c=fi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},eo=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ye=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function p(x,m,g,b,C,R,T,E,_,A,H){let z=R/_,Q=T/A,nt=R/2,K=T/2,tt=E/2,ot=_+1,st=A+1,rt=0,ht=0,X=new Y;for(let q=0;q<st;q++){let B=q*Q-K;for(let k=0;k<ot;k++){let J=k*z-nt;X[x]=J*b,X[m]=B*C,X[g]=tt,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),d.push(k/_),d.push(1-q/A),rt+=1}}for(let q=0;q<A;q++)for(let B=0;B<_;B++){let k=u+B+ot*q,J=u+B+ot*(q+1),O=u+(B+1)+ot*(q+1),V=u+(B+1)+ot*q;l.push(k,J,V),l.push(J,O,V),ht+=6}a.addGroup(f,ht,H),f+=ht,u+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var En=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Y,h=new xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;b(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function b(){let R=new Y,T=new Y,E=0,_=(e-t)/n;for(let A=0;A<=r;A++){let H=[],z=A/r,Q=z*(e-t)+t;for(let nt=0;nt<=s;nt++){let K=nt/s,tt=K*l+a,ot=Math.sin(tt),st=Math.cos(tt);T.x=Q*ot,T.y=-z*n+m,T.z=Q*st,d.push(T.x,T.y,T.z),R.set(ot,_,st).normalize(),u.push(R.x,R.y,R.z),f.push(K,1-z),H.push(p++)}x.push(H)}for(let A=0;A<s;A++)for(let H=0;H<r;H++){let z=x[H][A],Q=x[H+1][A],nt=x[H+1][A+1],K=x[H][A+1];(t>0||H!==0)&&(h.push(z,Q,K),E+=3),(e>0||H!==r-1)&&(h.push(Q,nt,K),E+=3)}c.addGroup(g,E,0),g+=E}function C(R){let T=p,E=new xt,_=new Y,A=0,H=R===!0?t:e,z=R===!0?1:-1;for(let nt=1;nt<=s;nt++)d.push(0,m*z,0),u.push(0,z,0),f.push(.5,.5),p++;let Q=p;for(let nt=0;nt<=s;nt++){let tt=nt/s*l+a,ot=Math.cos(tt),st=Math.sin(tt);_.x=H*st,_.y=m*z,_.z=H*ot,d.push(_.x,_.y,_.z),u.push(0,z,0),E.x=ot*.5+.5,E.y=st*.5*z+.5,f.push(E.x,E.y),p++}for(let nt=0;nt<s;nt++){let K=T+nt,tt=Q+nt;R===!0?h.push(tt,tt+1,K):h.push(tt+1,tt,K),A+=3}c.addGroup(g,A,R===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ze=class i extends Ue{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],o=[],a=new Y,l=new ge;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},sr=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ua=class extends sr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Iu=new Y,Lu=new Y,Uc=new gh,Fc=new gh,Oc=new gh,Je=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),c=Lu);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Iu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Uc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),Fc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),Oc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Fc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Oc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Uc.calc(l),Fc.calc(l),Oc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Id(i,t){let e=1-i;return e*e*t}function Ld(i,t){return 2*(1-i)*i*t}function Nd(i,t){return i*i*t}function Gr(i,t,e,n){return Id(i,t)+Ld(i,e)+Nd(i,n)}function Dd(i,t){let e=1-i;return e*e*e*t}function Ud(i,t){let e=1-i;return 3*e*e*i*t}function Fd(i,t){return 3*(1-i)*i*i*t}function Od(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return Dd(i,t)+Ud(i,e)+Fd(i,n)+Od(i,s)}var no=class extends Nn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(t,s.x,r.x,o.x,a.x),Vr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends Nn{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(t,s.x,r.x,o.x,a.x),Vr(t,s.y,r.y,o.y,a.y),Vr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},io=class extends Nn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends Nn{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends Nn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yi=class extends Nn{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y),Gr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Nu(a,l.x,c.x,h.x,d.x),Nu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Ba=Object.freeze({__proto__:null,ArcCurve:Ua,CatmullRomCurve3:Je,CubicBezierCurve:no,CubicBezierCurve3:Fa,EllipseCurve:sr,LineCurve:io,LineCurve3:Oa,QuadraticBezierCurve:so,QuadraticBezierCurve3:Yi,SplineCurve:ro}),za=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ba[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ba[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oo=class extends za{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new io(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new so(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new no(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ro(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new sr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Tn=class extends oo{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new oo().fromJSON(s))}return this}};function Bd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Nf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Hd(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ao(r,o,e,a,l,c,0),o}function Nf(i,t,e,n,s){let r;if(s===tp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Du(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Du(o/n|0,i[o],i[o+1],r);return r&&rr(r,r.next)&&(co(r),r=r.next),r}function ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(co(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ao(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Gd(i,n,s,r):zd(i)){t.push(l.i,i.i,c.i),co(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vd(ms(i),t),ao(i,t,e,n,s,r,2)):o===2&&kd(i,t,e,n,s,r):ao(ms(i),t,e,n,s,r,1);break}}}function zd(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&zr(s,a,r,l,o,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Gd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),x=Math.max(a,l,c),m=Math.max(h,d,u),g=Hc(f,p,t,e,n),b=Hc(x,m,t,e,n),C=i.prevZ,R=i.nextZ;for(;C&&C.z>=g&&R&&R.z<=b;){if(C.x>=f&&C.x<=x&&C.y>=p&&C.y<=m&&C!==s&&C!==o&&zr(a,h,l,d,c,u,C.x,C.y)&&Oe(C.prev,C,C.next)>=0||(C=C.prevZ,R.x>=f&&R.x<=x&&R.y>=p&&R.y<=m&&R!==s&&R!==o&&zr(a,h,l,d,c,u,R.x,R.y)&&Oe(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;C&&C.z>=g;){if(C.x>=f&&C.x<=x&&C.y>=p&&C.y<=m&&C!==s&&C!==o&&zr(a,h,l,d,c,u,C.x,C.y)&&Oe(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;R&&R.z<=b;){if(R.x>=f&&R.x<=x&&R.y>=p&&R.y<=m&&R!==s&&R!==o&&zr(a,h,l,d,c,u,R.x,R.y)&&Oe(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function Vd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&Uf(n,e,e.next,s)&&lo(n,s)&&lo(s,n)&&(t.push(n.i,e.i,s.i),co(e),co(e.next),e=i=s),e=e.next}while(e!==i);return ms(e)}function kd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$d(o,a)){let l=Ff(o,a);o=ms(o,o.next),l=ms(l,l.next),ao(o,t,e,n,s,r,0),ao(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Nf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Kd(c))}s.sort(Wd);for(let r=0;r<s.length;r++)e=Xd(s[r],e);return e}function Wd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xd(i,t){let e=qd(i,t);if(!e)return t;let n=Ff(e,i);return ms(n,n.next),ms(e,e.next)}function qd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Df(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);lo(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Yd(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Yd(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Zd(i,t,e,n){let s=i;do s.z===0&&(s.z=Hc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jd(s)}function Jd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Hc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Kd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Df(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function zr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Df(i,t,e,n,s,r,o,a)}function $d(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qd(i,t)&&(lo(i,t)&&lo(t,i)&&jd(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||rr(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function Uf(i,t,e,n){let s=pa(Oe(i,t,e)),r=pa(Oe(i,t,n)),o=pa(Oe(e,n,i)),a=pa(Oe(e,n,t));return!!(s!==r&&o!==a||s===0&&da(i,e,t)||r===0&&da(i,n,t)||o===0&&da(e,i,n)||a===0&&da(e,t,n))}function da(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pa(i){return i>0?1:i<0?-1:0}function Qd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Uf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lo(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function jd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ff(i,t){let e=Wc(i.i,i.x,i.y),n=Wc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Du(i,t,e,n){let s=Wc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xc=class{static triangulate(t,e,n=2){return Bd(t,e,n)}},ui=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Uu(t),Fu(n,t);let o=t.length;e.forEach(Uu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Fu(n,e[l]);let a=Xc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ti=class i extends ve{constructor(t=new Tn([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:ep,C,R=!1,T,E,_,A;if(g){C=g.getSpacedPoints(h),R=!0,u=!1;let S=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,S),E=new Y,_=new Y,A=new Y}u||(m=0,f=0,p=0,x=0);let H=a.extractPoints(c),z=H.shape,Q=H.holes;!ui.isClockWise(z)&&(z=z.reverse());for(let S=0,M=Q.length;S<M;S++){let G=Q[S];ui.isClockWise(G)&&(Q[S]=G.reverse())}function K(S){let G=10000000000000001e-36,$=S[0];for(let Z=1;Z<=S.length;Z++){let at=Z%S.length,ft=S[at],yt=ft.x-$.x,vt=ft.y-$.y,Vt=yt*yt+vt*vt,et=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs($.x),Math.abs($.y)),Ce=G*et*et;if(Vt<=Ce){S.splice(at,1),Z--;continue}$=ft}}K(z),Q.forEach(K);let tt=Q.length,ot=z;for(let S=0;S<tt;S++){let M=Q[S];z=z.concat(M)}function st(S,M,G){return M||Zt("ExtrudeGeometry: vec does not exist"),S.clone().addScaledVector(M,G)}let rt=z.length;function ht(S,M,G){let $,Z,at,ft=S.x-M.x,yt=S.y-M.y,vt=G.x-S.x,Vt=G.y-S.y,et=ft*ft+yt*yt,Ce=ft*Vt-yt*vt;if(Math.abs(Ce)>Number.EPSILON){let se=Math.sqrt(et),me=Math.sqrt(vt*vt+Vt*Vt),At=M.x-yt/se,Ge=M.y+ft/se,Jt=G.x-Vt/me,te=G.y+vt/me,W=((Jt-At)*Vt-(te-Ge)*vt)/(ft*Vt-yt*vt);$=At+ft*W-S.x,Z=Ge+yt*W-S.y;let D=$*$+Z*Z;if(D<=2)return new xt($,Z);at=Math.sqrt(D/2)}else{let se=!1;ft>Number.EPSILON?vt>Number.EPSILON&&(se=!0):ft<-Number.EPSILON?vt<-Number.EPSILON&&(se=!0):Math.sign(yt)===Math.sign(Vt)&&(se=!0),se?($=-yt,Z=ft,at=Math.sqrt(et)):($=ft,Z=yt,at=Math.sqrt(et/2))}return new xt($/at,Z/at)}let X=[];for(let S=0,M=ot.length,G=M-1,$=S+1;S<M;S++,G++,$++)G===M&&(G=0),$===M&&($=0),X[S]=ht(ot[S],ot[G],ot[$]);let q=[],B,k=X.concat();for(let S=0,M=tt;S<M;S++){let G=Q[S];B=[];for(let $=0,Z=G.length,at=Z-1,ft=$+1;$<Z;$++,at++,ft++)at===Z&&(at=0),ft===Z&&(ft=0),B[$]=ht(G[$],G[at],G[ft]);q.push(B),k=k.concat(B)}let J;if(m===0)J=ui.triangulateShape(ot,Q);else{let S=[],M=[];for(let G=0;G<m;G++){let $=G/m,Z=f*Math.cos($*Math.PI/2),at=p*Math.sin($*Math.PI/2)+x;for(let ft=0,yt=ot.length;ft<yt;ft++){let vt=st(ot[ft],X[ft],at);U(vt.x,vt.y,-Z),$===0&&S.push(vt)}for(let ft=0,yt=tt;ft<yt;ft++){let vt=Q[ft];B=q[ft];let Vt=[];for(let et=0,Ce=vt.length;et<Ce;et++){let se=st(vt[et],B[et],at);U(se.x,se.y,-Z),$===0&&Vt.push(se)}$===0&&M.push(Vt)}}J=ui.triangulateShape(S,M)}let O=J.length,V=p+x;for(let S=0;S<rt;S++){let M=u?st(z[S],k[S],V):z[S];R?(_.copy(T.normals[0]).multiplyScalar(M.x),E.copy(T.binormals[0]).multiplyScalar(M.y),A.copy(C[0]).add(_).add(E),U(A.x,A.y,A.z)):U(M.x,M.y,0)}for(let S=1;S<=h;S++)for(let M=0;M<rt;M++){let G=u?st(z[M],k[M],V):z[M];R?(_.copy(T.normals[S]).multiplyScalar(G.x),E.copy(T.binormals[S]).multiplyScalar(G.y),A.copy(C[S]).add(_).add(E),U(A.x,A.y,A.z)):U(G.x,G.y,d/h*S)}for(let S=m-1;S>=0;S--){let M=S/m,G=f*Math.cos(M*Math.PI/2),$=p*Math.sin(M*Math.PI/2)+x;for(let Z=0,at=ot.length;Z<at;Z++){let ft=st(ot[Z],X[Z],$);U(ft.x,ft.y,d+G)}for(let Z=0,at=Q.length;Z<at;Z++){let ft=Q[Z];B=q[Z];for(let yt=0,vt=ft.length;yt<vt;yt++){let Vt=st(ft[yt],B[yt],$);R?U(Vt.x,Vt.y+C[h-1].y,C[h-1].x+G):U(Vt.x,Vt.y,d+G)}}}y(),I();function y(){let S=s.length/3;if(u){let M=0,G=rt*M;for(let $=0;$<O;$++){let Z=J[$];N(Z[2]+G,Z[1]+G,Z[0]+G)}M=h+m*2,G=rt*M;for(let $=0;$<O;$++){let Z=J[$];N(Z[0]+G,Z[1]+G,Z[2]+G)}}else{for(let M=0;M<O;M++){let G=J[M];N(G[2],G[1],G[0])}for(let M=0;M<O;M++){let G=J[M];N(G[0]+rt*h,G[1]+rt*h,G[2]+rt*h)}}n.addGroup(S,s.length/3-S,0)}function I(){let S=s.length/3,M=0;P(ot,M),M+=ot.length;for(let G=0,$=Q.length;G<$;G++){let Z=Q[G];P(Z,M),M+=Z.length}n.addGroup(S,s.length/3-S,1)}function P(S,M){let G=S.length;for(;--G>=0;){let $=G,Z=G-1;Z<0&&(Z=S.length-1);for(let at=0,ft=h+m*2;at<ft;at++){let yt=rt*at,vt=rt*(at+1),Vt=M+$+yt,et=M+Z+yt,Ce=M+Z+vt,se=M+$+vt;L(Vt,et,Ce,se)}}}function U(S,M,G){l.push(S),l.push(M),l.push(G)}function N(S,M,G){v(S),v(M),v(G);let $=s.length/3,Z=b.generateTopUV(n,s,$-3,$-2,$-1);w(Z[0]),w(Z[1]),w(Z[2])}function L(S,M,G,$){v(S),v(M),v($),v(M),v(G),v($);let Z=s.length/3,at=b.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);w(at[0]),w(at[1]),w(at[3]),w(at[1]),w(at[2]),w(at[3])}function v(S){s.push(l[S*3+0]),s.push(l[S*3+1]),s.push(l[S*3+2])}function w(S){r.push(S.x),r.push(S.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return np(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ba[s.type]().fromJSON(s)),new i(n,t.options)}},ep={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-d),new xt(u,1-p),new xt(x,1-g)]:[new xt(a,1-l),new xt(h,1-d),new xt(f,1-p),new xt(m,1-g)]}};function np(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pi=class i extends ve{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new Y,u=new xt,f=new Y,p=new Y,x=new Y,m=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let b=0;b<=e;b++){let C=n+b*h*s,R=Math.sin(C),T=Math.cos(C);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*R,d.y=t[E].y,d.z=t[E].x*T,o.push(d.x,d.y,d.z),u.x=b/e,u.y=E/(t.length-1),a.push(u.x,u.y);let _=l[3*E+0]*R,A=l[3*E+1],H=l[3*E+0]*T;c.push(_,A,H)}}for(let b=0;b<e;b++)for(let C=0;C<t.length-1;C++){let R=C+b*t.length,T=R,E=R+t.length,_=R+t.length+1,A=R+1;r.push(T,E,A),r.push(_,A,E)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ee=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let b=g*u-o;for(let C=0;C<c;C++){let R=C*d-r;p.push(R,-b,0),x.push(0,0,1),m.push(C/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let C=b+c*g,R=b+c*(g+1),T=b+1+c*(g+1),E=b+1+c*g;f.push(C,R,E),f.push(R,T,E)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},or=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new Y,p=new xt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let b=g+m,C=b,R=b+n+1,T=b+n+2,E=b+1;a.push(C,R,E),a.push(R,T,E)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gs=class i extends ve{constructor(t=new Tn([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;ui.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let b=p[m];ui.isClockWise(b)===!0&&(p[m]=b.reverse())}let x=ui.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let b=p[m];f=f.concat(b)}for(let m=0,g=f.length;m<g;m++){let b=f[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,g=x.length;m<g;m++){let b=x[m],C=b[0]+d,R=b[1]+d,T=b[2]+d;n.push(C,R,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ip(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function ip(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var he=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new Y,u=new Y,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let b=[],C=g/n,R=o+C*a,T=t*Math.cos(R),E=Math.sqrt(t*t-T*T),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let H=A/e,z=s+H*r;d.x=-E*Math.cos(z),d.y=T,d.z=E*Math.sin(z),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(H+_,1-C),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let C=h[g][b+1],R=h[g][b],T=h[g+1][b],E=h[g+1][b+1];(g!==0||o>0)&&f.push(C,R,E),(g!==n-1||l<Math.PI)&&f.push(R,T,E)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ye=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new Y,f=new Y,p=new Y;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let b=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(b),f.y=(t+e*Math.cos(m))*Math.sin(b),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,b=(s+1)*(x-1)+m-1,C=(s+1)*(x-1)+m,R=(s+1)*x+m;l.push(g,b,R),l.push(b,C,R)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var We=class i extends ve{constructor(t=new Yi(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Y,l=new Y,c=new xt,h=new Y,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function x(){for(let C=0;C<e;C++)m(C);m(r===!1?e:0),b(),g()}function m(C){h=t.getPointAt(C/e,h);let R=o.normals[C],T=o.binormals[C];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,A=Math.sin(_),H=-Math.cos(_);l.x=H*R.x+A*T.x,l.y=H*R.y+A*T.y,l.z=H*R.z+A*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let C=1;C<=e;C++)for(let R=1;R<=s;R++){let T=(s+1)*(C-1)+(R-1),E=(s+1)*C+(R-1),_=(s+1)*C+R,A=(s+1)*(C-1)+R;p.push(T,E,A),p.push(E,_,A)}}function b(){for(let C=0;C<=e;C++)for(let R=0;R<=s;R++)c.x=C/e,c.y=R/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ou(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=bs(i[e]);for(let s in n)t[s]=n[s]}return t}function Ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _h(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Ui={clone:bs,merge:_n},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ar=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fe=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qe=class extends Fe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ga=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Va=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends Zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vc:r=t,a=2*e-n;break;case kc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:o=t,l=2*n-e;break;case kc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,C=(-1-f)*m+(1.5+f)*x+.5*p,R=f*m-f*x;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+b*o[c+T]+C*o[l+T]+R*o[d+T];return r}},Ha=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Wa=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xa=class extends Zi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*u+p*2,b=d[g],C=d[g+1],R=t*u+p*2,T=h[R],E=h[R+1],_=lp(n,e,b,T,s);r[p]=Of(_,x,C,E,m)}return r}};function Of(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ap(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function lp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Of(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ap(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ma(t.settings)&&(n.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Ra:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break;case zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ma(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ma(this.settings)&&(zu(this.settings.inTangents,t),zu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Ra;var Ji=class extends Dn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=kr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="color";var Ya=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Ya.prototype.ValueTypeName="number";var Za=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},ho=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Dn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=kr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="vector";var Ka=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new Ka,$a=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},uo=class extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bc=new ge,Gu=new Y,Vu=new Y,fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ys||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ga=new Y,_a=new ke,ci=new Y,po=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ga,_a,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,_a,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ga,_a,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,_a,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new Y,ku=new xt,Hu=new xt,mn=class extends po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Hu),e.subVectors(Hu,ku)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qc=class extends fo{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Ii=class extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_s=class extends po{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yc=class extends fo{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hs=-90,Ws=1,cr=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Hs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new mn(Hs,Ws,t,e);r.layers=this.layers,this.add(r);let o=new mn(Hs,Ws,t,e);o.layers=this.layers,this.add(o);let a=new mn(Hs,Ws,t,e);a.layers=this.layers,this.add(a);let l=new mn(Hs,Ws,t,e);l.layers=this.layers,this.add(l);let c=new mn(Hs,Ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qa=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},go=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=cp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function cp(){this._document.hidden===!1&&this.reset()}var xh="\\[\\]\\.:\\/",hp=new RegExp("["+xh+"]","g"),vh="[^"+xh+"]",up="[^"+xh.replace("\\.","")+"]",fp=/((?:WC+[\/:])*)/.source.replace("WC",vh),dp=/(WCOD+)?/.source.replace("WCOD",up),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),gp=new RegExp("^"+fp+dp+pp+mp+"$"),_p=["material","materials","bones","map"],xa=["__proto__","constructor","prototype"],Zc=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(t){let e=gp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_p.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(xa.includes(n)||xa.includes(e.objectIndex)||xa.includes(s)||xa.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Zc;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kx=new Float32Array(1);var Wu=new ge,_o=class{constructor(t,e,n=0,s=1/0){this.ray=new Kr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wu),this}intersectObject(t,e=!0,n=[]){return Jc(t,this,n,e),n.sort(Xu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Jc(t[s],this,n,e);return n.sort(Xu),n}};function Xu(i,t){return i.distance-t.distance}function Jc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Jc(r[o],t,e,!0)}}var Kc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function yh(i,t,e,n){let s=xp(n);switch(e){case ch:return i*t;case il:return i*t/s.components*s.byteLength;case sl:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case ol:return i*t*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case al:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case fl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:case Po:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Ll:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Io:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xp(i){switch(i){case Cn:case rh:return{byteLength:1,components:1};case fr:case oh:case je:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case ei:case tl:case wn:return{byteLength:4,components:1};case ah:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function o0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tp(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ap=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Np=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Bp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,um=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,gm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Sm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,bm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Am=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Dm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ym=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$m=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ig=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ng=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Xg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$g=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,i1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ce={alphahash_fragment:wp,alphahash_pars_fragment:Ap,alphamap_fragment:Ep,alphamap_pars_fragment:Cp,alphatest_fragment:Rp,alphatest_pars_fragment:Pp,aomap_fragment:Ip,aomap_pars_fragment:Lp,batching_pars_vertex:Np,batching_vertex:Dp,begin_vertex:Up,beginnormal_vertex:Fp,bsdfs:Op,iridescence_fragment:Bp,bumpmap_pars_fragment:zp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Hp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:Zp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Kp,displacementmap_vertex:$p,emissivemap_fragment:Qp,emissivemap_pars_fragment:jp,colorspace_fragment:tm,colorspace_pars_fragment:em,envmap_fragment:nm,envmap_common_pars_fragment:im,envmap_pars_fragment:sm,envmap_pars_vertex:rm,envmap_physical_pars_fragment:gm,envmap_vertex:om,fog_vertex:am,fog_pars_vertex:lm,fog_fragment:cm,fog_pars_fragment:hm,gradientmap_pars_fragment:um,lightmap_pars_fragment:fm,lights_lambert_fragment:dm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:_m,lights_toon_pars_fragment:xm,lights_phong_fragment:vm,lights_phong_pars_fragment:ym,lights_physical_fragment:Mm,lights_physical_pars_fragment:Sm,lights_fragment_begin:bm,lights_fragment_maps:Tm,lights_fragment_end:wm,lightprobes_pars_fragment:Am,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Pm,map_fragment:Im,map_pars_fragment:Lm,map_particle_fragment:Nm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Om,morphcolor_vertex:Bm,morphnormal_vertex:zm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Vm,normal_fragment_begin:km,normal_fragment_maps:Hm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:$m,opaque_fragment:Qm,packing:jm,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:_g,transmission_fragment:xg,transmission_pars_fragment:vg,uv_pars_fragment:yg,uv_pars_vertex:Mg,uv_vertex:Sg,worldpos_vertex:bg,background_vert:Tg,background_frag:wg,backgroundCube_vert:Ag,backgroundCube_frag:Eg,cube_vert:Cg,cube_frag:Rg,depth_vert:Pg,depth_frag:Ig,distance_vert:Lg,distance_frag:Ng,equirect_vert:Dg,equirect_frag:Ug,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:Gg,meshlambert_frag:Vg,meshmatcap_vert:kg,meshmatcap_frag:Hg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:$g,points_vert:Qg,points_frag:jg,shadow_vert:t1,shadow_frag:e1,sprite_vert:n1,sprite_frag:i1},Do=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ye(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Li});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===Ms&&(e.minFilter=Sn),new cr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cr(1,10,null),this._boxMesh=new ie(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Di||t.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hl(i,t,e){return new Do(i,{minFilter:Ms,generateMipmaps:t,type:je,colorSpace:Hr,depthBuffer:e})}function mr(i,t,e){return new Ke({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:ln,blending:Li,depthTest:!1,depthWrite:!1})}function zf(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gf(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s1=256,Vf=256,r1=512,bh=class{constructor(t){this._cubeMapGenerator=new kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Bl(6/r),16),s1),a=Math.min(2*o,Vf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Hl(o,!1,!1),n.texture.minFilter=Sn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=o1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Di||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bl(s),Vf),r1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function o1(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ut={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},xi={basic:{uniforms:_n([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:_n([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:_n([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:_n([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:_n([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:_n([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:_n([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:_n([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:_n([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:_n([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:_n([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:_n([Ut.common,Ut.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:_n([Ut.lights,Ut.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};xi.physical={uniforms:_n([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Gl={r:0,b:0,g:0},a1=new ge,a0=new ee;a0.set(-1,0,0,0,1,0,0,0,1);function l1(i,t,e,n,s,r){let o=new Yt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let _=E.mapping;(_===Di||_===$i||_===To||_===wo)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(T):E=t.get(E)}return E}function m(T){let E=T.background,_=f.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(T,_));let A=T.backgroundBlurriness;if(_.texture!==E||_.version!==E.pmremVersion||_.blurriness!==A){let H=E.image;if(!(H&&(E.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;p===null&&(p=new bh(i)),_.renderTarget=p.fromTexture(E,A,_.renderTarget),_.texture!==E&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),E.addEventListener("dispose",_.onTextureDispose),_.texture=E),_.version=E.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function g(T){let E=!1,_=x(T);_===null?C(o,a):_&&_.isColor&&(C(_,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(T,E){let _=x(E);_&&_.isCubeTexture?(c===void 0&&(c=new ie(new Ye(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:bs(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,H,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a1.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(a0),c.material.toneMapped=fe.getTransfer(_.colorSpace)!==Me,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ie(new Ee(2,2),new Ke({name:"BackgroundMaterial",uniforms:bs(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=fe.getTransfer(_.colorSpace)!==Me,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function C(T,E){T.getRGB(Gl,_h(i)),e.buffers.color.setClear(Gl.r,Gl.g,Gl.b,E,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,E=1){o.set(T),a=E,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,C(o,a)},render:g,addToRenderList:b,dispose:R}}function c1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(Q,nt,K,tt,ot){let st=!1,rt=d(Q,tt,K,nt);r!==rt&&(r=rt,c(r.object)),st=f(Q,tt,K,ot),st&&p(Q,tt,K,ot),ot!==null&&t.update(ot,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,R(Q,nt,K,tt),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ot).buffer))}function l(){return i.createVertexArray()}function c(Q){return i.bindVertexArray(Q)}function h(Q){return i.deleteVertexArray(Q)}function d(Q,nt,K,tt){let ot=tt.wireframe===!0,st=n[nt.id];st===void 0&&(st={},n[nt.id]=st);let rt=Q.isInstancedMesh===!0?Q.id:0,ht=st[rt];ht===void 0&&(ht={},st[rt]=ht);let X=ht[K.id];X===void 0&&(X={},ht[K.id]=X);let q=X[ot];return q===void 0&&(q=u(l()),X[ot]=q),q}function u(Q){let nt=[],K=[],tt=[];for(let ot=0;ot<e;ot++)nt[ot]=0,K[ot]=0,tt[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:nt,enabledAttributes:K,attributeDivisors:tt,object:Q,attributes:{},index:null}}function f(Q,nt,K,tt){let ot=r.attributes,st=nt.attributes,rt=0,ht=K.getAttributes();for(let X in ht)if(ht[X].location>=0){let B=ot[X],k=st[X];if(k===void 0&&(X==="instanceMatrix"&&Q.instanceMatrix&&(k=Q.instanceMatrix),X==="instanceColor"&&Q.instanceColor&&(k=Q.instanceColor)),B===void 0||B.attribute!==k||k&&B.data!==k.data)return!0;rt++}return r.attributesNum!==rt||r.index!==tt}function p(Q,nt,K,tt){let ot={},st=nt.attributes,rt=0,ht=K.getAttributes();for(let X in ht)if(ht[X].location>=0){let B=st[X];B===void 0&&(X==="instanceMatrix"&&Q.instanceMatrix&&(B=Q.instanceMatrix),X==="instanceColor"&&Q.instanceColor&&(B=Q.instanceColor));let k={};k.attribute=B,B&&B.data&&(k.data=B.data),ot[X]=k,rt++}r.attributes=ot,r.attributesNum=rt,r.index=tt}function x(){let Q=r.newAttributes;for(let nt=0,K=Q.length;nt<K;nt++)Q[nt]=0}function m(Q){g(Q,0)}function g(Q,nt){let K=r.newAttributes,tt=r.enabledAttributes,ot=r.attributeDivisors;K[Q]=1,tt[Q]===0&&(i.enableVertexAttribArray(Q),tt[Q]=1),ot[Q]!==nt&&(i.vertexAttribDivisor(Q,nt),ot[Q]=nt)}function b(){let Q=r.newAttributes,nt=r.enabledAttributes;for(let K=0,tt=nt.length;K<tt;K++)nt[K]!==Q[K]&&(i.disableVertexAttribArray(K),nt[K]=0)}function C(Q,nt,K,tt,ot,st,rt){rt===!0?i.vertexAttribIPointer(Q,nt,K,ot,st):i.vertexAttribPointer(Q,nt,K,tt,ot,st)}function R(Q,nt,K,tt){x();let ot=tt.attributes,st=K.getAttributes(),rt=nt.defaultAttributeValues;for(let ht in st){let X=st[ht];if(X.location>=0){let q=ot[ht];if(q===void 0&&(ht==="instanceMatrix"&&Q.instanceMatrix&&(q=Q.instanceMatrix),ht==="instanceColor"&&Q.instanceColor&&(q=Q.instanceColor)),q!==void 0){let B=q.normalized,k=q.itemSize,J=t.get(q);if(J===void 0)continue;let O=J.buffer,V=J.type,y=J.bytesPerElement,I=V===i.INT||V===i.UNSIGNED_INT||q.gpuType===tl;if(q.isInterleavedBufferAttribute){let P=q.data,U=P.isInterleavedBuffer===!0?P.stride:P.itemSize,N=q.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let L=0;L<X.locationSize;L++)g(X.location+L,P.meshPerAttribute);Q.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let L=0;L<X.locationSize;L++)m(X.location+L);i.bindBuffer(i.ARRAY_BUFFER,O);for(let L=0;L<X.locationSize;L++)C(X.location+L,k/X.locationSize,V,B,U*y,(N+k/X.locationSize*L)*y,I)}else{if(q.isInstancedBufferAttribute){for(let P=0;P<X.locationSize;P++)g(X.location+P,q.meshPerAttribute);Q.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let P=0;P<X.locationSize;P++)m(X.location+P);i.bindBuffer(i.ARRAY_BUFFER,O);for(let P=0;P<X.locationSize;P++)C(X.location+P,k/X.locationSize,V,B,k*y,k/X.locationSize*P*y,I)}}else if(rt!==void 0){let B=rt[ht];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(X.location,B);break;case 3:i.vertexAttrib3fv(X.location,B);break;case 4:i.vertexAttrib4fv(X.location,B);break;default:i.vertexAttrib1fv(X.location,B)}}}}b()}function T(){H();for(let Q in n){let nt=n[Q];for(let K in nt){let tt=nt[K];for(let ot in tt){let st=tt[ot];for(let rt in st)h(st[rt].object),delete st[rt];delete tt[ot]}}delete n[Q]}}function E(Q){if(n[Q.id]===void 0)return;let nt=n[Q.id];for(let K in nt){let tt=nt[K];for(let ot in tt){let st=tt[ot];for(let rt in st)h(st[rt].object),delete st[rt];delete tt[ot]}}delete n[Q.id]}function _(Q){for(let nt in n){let K=n[nt];for(let tt in K){let ot=K[tt];if(ot[Q.id]===void 0)continue;let st=ot[Q.id];for(let rt in st)h(st[rt].object),delete st[rt];delete ot[Q.id]}}}function A(Q){for(let nt in n){let K=n[nt],tt=Q.isInstancedMesh===!0?Q.id:0,ot=K[tt];if(ot!==void 0){for(let st in ot){let rt=ot[st];for(let ht in rt)h(rt[ht].object),delete rt[ht];delete ot[st]}delete K[tt],Object.keys(K).length===0&&delete n[nt]}}}function H(){z(),o=!0,r!==s&&(r=s,c(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:z,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function h1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function u1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ni&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let A=_===je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Cn&&_!==wn&&!A&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:R,maxSamples:T,samples:E}}function f1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $n,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,C=b*4,R=g.clippingState||null;l.value=R,R=h(p,u,C,f);for(let T=0;T!==C;++T)R[T]=e[T];g.clippingState=R,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,R=f;C!==x;++C,R+=4)o.copy(d[C]).applyMatrix4(b,a),o.normal.toArray(m,R),m[R+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var kf=256,d1=3,p1=20,l0=256,c0=16,m1=3,g1=new Y,_1=new Yt,pr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=g1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(_1));let m=new cr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kf,Bl(t))}_fromTexture(t,e){t.mapping===Di||t.mapping===$i?this._setSize(t.image.length===0?kf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hl(t,!1,!1),n=Math.log2(t)-d1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x1(),this._integrationMaterial=v1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/c0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-m1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(l0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=y1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function x1(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function v1(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function y1(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function M1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===To||f===wo)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Do(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===To||f===wo,x=f===Di||f===$i;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new pr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new pr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===To?u.mapping=Di:f===wo&&(u.mapping=$i),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function S1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function b1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=x!==null?x.count:m.count-1,C=m.count>=65535?er:tr,R=new C(Math.ceil(b/3)*6,1),T=R.array;if(x!==null){let _=x.array;g=x.version;for(let A=0,H=0;A<b;A+=3){let z=_[A+0],Q=_[A+1],nt=_[A+2];T[H++]=z,T[H++]=Q,T[H++]=Q,T[H++]=nt,T[H++]=nt,T[H++]=z}}else{g=m.version;for(let _=0,A=0;_<b;_+=3){let H=_+0,z=_+1,Q=_+2;T[A++]=H,T[A++]=z,T[A++]=z,T[A++]=Q,T[A++]=Q,T[A++]=H}}R.version=g;let E=r.get(p);E&&t.remove(E),r.set(p,R)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function T1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function w1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let H=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],C=0;f===!0&&(C=1),p===!0&&(C=2),x===!0&&(C=3);let R=a.attributes.position.count*C,T=1;R>t.maxTextureSize&&(T=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let E=new Float32Array(R*T*4*d),_=new Yr(E,R,T,d);_.type=wn,_.needsUpdate=!0;let A=C*4;for(let z=0;z<d;z++){let Q=m[z],nt=g[z],K=b[z],tt=R*T*4*z;for(let ot=0;ot<Q.count;ot++){let st=ot*A;f===!0&&(s.fromBufferAttribute(Q,ot),E[tt+st+0]=s.x,E[tt+st+1]=s.y,E[tt+st+2]=s.z,E[tt+st+3]=0),p===!0&&(s.fromBufferAttribute(nt,ot),E[tt+st+4]=s.x,E[tt+st+5]=s.y,E[tt+st+6]=s.z,E[tt+st+7]=0),x===!0&&(s.fromBufferAttribute(K,ot),E[tt+st+8]=s.x,E[tt+st+9]=s.y,E[tt+st+10]=s.z,E[tt+st+11]=K.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new xt(R,T)},n.set(a,u),a.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function E1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var C1={[xo]:"LINEAR_TONE_MAPPING",[vo]:"REINHARD_TONE_MAPPING",[yo]:"CINEON_TONE_MAPPING",[ys]:"ACES_FILMIC_TONE_MAPPING",[So]:"AGX_TONE_MAPPING",[bo]:"NEUTRAL_TONE_MAPPING",[Mo]:"CUSTOM_TONE_MAPPING"};function R1(i,t,e,n,s,r){let o=new He(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ve;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let d=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ie(h,d),f=new _s(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,b=null,C=[],R=!1,T=performance.now();this.setSize=function(E,_){o.setSize(E,_),a!==null&&a.setSize(E,_),l!==null&&l.setSize(E,_);for(let A=0;A<C.length;A++){let H=C[A];H.setSize&&H.setSize(E,_)}},this.setEffects=function(E){C=E,R=C.length>0&&C[0].isRenderPass===!0;let _=o.width,A=o.height;C.length>0&&a===null&&(a=new He(_,A,{type:je,depthBuffer:!1,stencilBuffer:!1}),l=new He(_,A,{type:je,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&C.some(z=>z.needsDepthTexture===!0);H!==(o.depthTexture!==null)&&(H===!0&&c===null&&(c=new Ri(_,A),r===!0&&(c.format=gi,c.type=Ss)),o.dispose(),o.depthTexture=H?c:null,o.resolveDepthBuffer=H,o.storeMultisampledDepthBuffer=H);for(let z=0;z<C.length;z++){let Q=C[z];Q.setSize&&Q.setSize(_,A),H&&Q.needsDepthTexture===!0&&Q.setDepthTexture&&Q.setDepthTexture(c)}},this.begin=function(E,_){if(m||E.toneMapping===mi&&C.length===0)return!1;if(b=_,_!==null){let A=_.width,H=_.height;(o.width!==A||o.height!==H)&&this.setSize(A,H)}return R===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=mi,!0},this.hasRenderPass=function(){return R},this.end=function(E){E.toneMapping=g,m=!0;let _=performance.now(),A=(_-T)/1e3;T=_;let H=o,z=a;for(let Q=0;Q<C.length;Q++){let nt=C[Q];nt.enabled!==!1&&(nt.render(E,z,H,A),nt.needsSwap!==!1&&(H=z,z=z===a?l:a))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,d.defines={},fe.getTransfer(p)===Me&&(d.defines.SRGB_TRANSFER="");let Q=C1[x];Q&&(d.defines[Q]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=H.texture,E.setRenderTarget(b),E.render(u,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var h0=new bn,u0=new Ri(1,1),f0=new to(1),d0=new Yr,p0=new Na,m0=new jr,Hf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xl(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),en(e,n)}}function U1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),en(e,n)}}function F1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),en(e,n)}}function O1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function V1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function ql(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ql(u0):r=h0,e.setTexture2D(t||r,s)}function q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||p0,s)}function Y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ql(f0):r=m0,e.setTextureCube(t||r,s)}function Z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||d0,s)}function J1(i){switch(i){case 5126:return P1;case 35664:return I1;case 35665:return L1;case 35666:return N1;case 35674:return D1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return z1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return k1;case 36295:return H1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return Z1}}function K1(i,t){i.uniform1fv(this.addr,t)}function $1(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function Q1(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function j1(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function t_(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function e_(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function n_(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function i_(i,t){i.uniform1iv(this.addr,t)}function s_(i,t){i.uniform2iv(this.addr,t)}function r_(i,t){i.uniform3iv(this.addr,t)}function o_(i,t){i.uniform4iv(this.addr,t)}function a_(i,t){i.uniform1uiv(this.addr,t)}function l_(i,t){i.uniform2uiv(this.addr,t)}function c_(i,t){i.uniform3uiv(this.addr,t)}function h_(i,t){i.uniform4uiv(this.addr,t)}function u_(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ql(u0):o=h0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function f_(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||p0,r[o])}function d_(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ql(f0):o=m0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function p_(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||d0,r[o])}function m_(i){switch(i){case 5126:return K1;case 35664:return $1;case 35665:return Q1;case 35666:return j1;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=J1(e.type)}},wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m_(e.type)}},Ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Zf(i,t){i.seq.push(t),i.map[t.id]=t}function g_(i,t,e){let n=i.name,s=n.length;for(Mh.lastIndex=0;;){let r=Mh.exec(n),o=Mh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zf(e,c===void 0?new Th(a,i,t):new wh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Ah(a),Zf(e,d)),e=d}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);g_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Jf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var __=37297,x_=0;function v_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Kf=new ee;function y_(i){fe._getMatrix(Kf,fe.workingColorSpace,i);let t=`mat3( ${Kf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $f(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+v_(i.getShaderSource(t),a)}else return r}function M_(i,t){let e=y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S_={[xo]:"Linear",[vo]:"Reinhard",[yo]:"Cineon",[ys]:"ACESFilmic",[So]:"AgX",[bo]:"Neutral",[Mo]:"Custom"};function b_(i,t){let e=S_[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vl=new Y;function T_(){fe.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),t=Vl.y.toFixed(4),e=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function A_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function No(i){return i!==""}function Qf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(C_,R_)}function R_(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eh(e)}var P_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t0(i){return i.replace(P_,I_)}function I_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function e0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var L_={[xs]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function N_(i){return L_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D_={[$i]:"ENVMAP_MODE_REFRACTION"};function U_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F_={[nh]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};function O_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F_[i.combine]||"ENVMAP_BLENDING_NONE"}function B_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=N_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=U_(e),d=O_(e),u=w_(e),f=A_(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(No).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(No).join(`
`),m.length>0&&(m+=`
`)):(x=[e0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),m=[e0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ce.tonemapping_pars_fragment:"",e.toneMapping!==mi?b_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,M_("linearToOutputTexel",e.outputColorSpace),T_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(No).join(`
`)),o=Eh(o),o=Qf(o,e),o=jf(o,e),a=Eh(a),a=Qf(a,e),a=jf(a,e),o=t0(o),a=t0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+x+o,C=g+m+a,R=Jf(s,s.VERTEX_SHADER,b),T=Jf(s,s.FRAGMENT_SHADER,C);s.attachShader(p,R),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(z){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(p)||"",nt=s.getShaderInfoLog(R)||"",K=s.getShaderInfoLog(T)||"",tt=Q.trim(),ot=nt.trim(),st=K.trim(),rt=!0,ht=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,R,T);else{let X=$f(s,R,"vertex"),q=$f(s,T,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+tt+`
`+X+`
`+q)}else tt!==""?Qt("WebGLProgram: Program Info Log:",tt):(ot===""||st==="")&&(ht=!1);ht&&(z.diagnostics={runnable:rt,programLog:tt,vertexShader:{log:ot,prefix:x},fragmentShader:{log:st,prefix:m}})}s.deleteShader(R),s.deleteShader(T),_=new dr(s,p),A=E_(s,p)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(p,__)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=T,this}var z_=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rh(t),e.set(t,n)),n}},Rh=class{constructor(t){this.id=z_++,this.code=t,this.usedTimes=0}};function G_(i){return i===Qi||i===Po||i===Io}function V_(i,t,e,n,s,r){let o=new Ks,a=new Ch,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,A,H,z,Q,nt){let K=z.fog,tt=Q.geometry,ot=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?z.environment:null,st=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,rt=t.get(_.envMap||ot,st),ht=u[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&Qt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let q=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,B=q!==void 0?q.length:0,k=0;tt.morphAttributes.position!==void 0&&(k=1),tt.morphAttributes.normal!==void 0&&(k=2),tt.morphAttributes.color!==void 0&&(k=3);let J,O,V,y;if(ht){let Dt=xi[ht];J=Dt.vertexShader,O=Dt.fragmentShader}else{J=_.vertexShader,O=_.fragmentShader;let Dt=a.getVertexShaderStage(_),ae=a.getFragmentShaderStage(_);a.update(_,Dt,ae),V=Dt.id,y=ae.id}let I=i.getRenderTarget(),P=i.state.buffers.depth.getReversed(),U=Q.isInstancedMesh===!0,N=Q.isBatchedMesh===!0,L=!!_.map,v=!!_.matcap,w=!!rt,S=w&&rt.isPMREMTexture===!0,M=!!_.aoMap,G=!!_.lightMap,$=!!_.bumpMap&&_.wireframe===!1,Z=!!_.normalMap,at=!!_.displacementMap,ft=!!_.emissiveMap,yt=!!_.metalnessMap,vt=!!_.roughnessMap,Vt=_.anisotropy>0,et=_.clearcoat>0,Ce=_.diffuseRoughness>0,se=_.dispersion>0,me=_.retroreflectivity>0,At=_.iridescence>0,Ge=_.sheen>0,Jt=_.transmission>0,te=Vt&&!!_.anisotropyMap,W=et&&!!_.clearcoatMap,D=et&&!!_.clearcoatNormalMap,lt=et&&!!_.clearcoatRoughnessMap,St=Ce&&!!_.diffuseRoughnessMap,_t=At&&!!_.iridescenceMap,Et=At&&!!_.iridescenceThicknessMap,Rt=Ge&&!!_.sheenColorMap,mt=Ge&&!!_.sheenRoughnessMap,gt=!!_.specularMap,Ct=!!_.specularColorMap,Bt=!!_.specularIntensityMap,j=Jt&&!!_.transmissionMap,pt=Jt&&!!_.thicknessMap,bt=!!_.gradientMap,wt=!!_.alphaMap,Lt=_.alphaTest>0,Nt=!!_.alphaHash,$t=!!_.extensions,Tt=mi;_.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let re=S?rt.isCompressedCubeTexture?rt.image[0].mipmaps:rt.mipmaps:null,Wt={shaderID:ht,shaderType:_.type,shaderName:_.name,vertexShader:J,fragmentShader:O,defines:_.defines,customVertexShaderID:V,customFragmentShaderID:y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:N,batchingColor:N&&Q._colorsTexture!==null,instancing:U,instancingColor:U&&Q.instanceColor!==null,instancingMorph:U&&Q.morphTexture!==null,outputColorSpace:I===null?i.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:L,matcap:v,envMap:w,envMapMode:w&&rt.mapping,envMapPMREM:S,envMapMaxLod:S?re.length-1:null,envMapSize:S?re[0].width:null,aoMap:M,lightMap:G,bumpMap:$,normalMap:Z,displacementMap:at,emissiveMap:ft,normalMapObjectSpace:Z&&_.normalMapType===xf,normalMapTangentSpace:Z&&_.normalMapType===Ol,packedNormalMap:Z&&_.normalMapType===Ol&&G_(_.normalMap.format),metalnessMap:yt,roughnessMap:vt,anisotropy:Vt,anisotropyMap:te,clearcoat:et,clearcoatMap:W,clearcoatNormalMap:D,clearcoatRoughnessMap:lt,diffuseRoughness:Ce,diffuseRoughnessMap:St,dispersion:se,retroreflection:me,iridescence:At,iridescenceMap:_t,iridescenceThicknessMap:Et,sheen:Ge,sheenColorMap:Rt,sheenRoughnessMap:mt,specularMap:gt,specularColorMap:Ct,specularIntensityMap:Bt,transmission:Jt,transmissionMap:j,thicknessMap:pt,gradientMap:bt,opaque:_.transparent===!1&&_.blending===ur&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:Lt,alphaHash:Nt,combine:_.combine,mapUv:L&&f(_.map.channel),aoMapUv:M&&f(_.aoMap.channel),lightMapUv:G&&f(_.lightMap.channel),bumpMapUv:$&&f(_.bumpMap.channel),normalMapUv:Z&&f(_.normalMap.channel),displacementMapUv:at&&f(_.displacementMap.channel),emissiveMapUv:ft&&f(_.emissiveMap.channel),metalnessMapUv:yt&&f(_.metalnessMap.channel),roughnessMapUv:vt&&f(_.roughnessMap.channel),anisotropyMapUv:te&&f(_.anisotropyMap.channel),clearcoatMapUv:W&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:D&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:mt&&f(_.sheenRoughnessMap.channel),specularMapUv:gt&&f(_.specularMap.channel),specularColorMapUv:Ct&&f(_.specularColorMap.channel),specularIntensityMapUv:Bt&&f(_.specularIntensityMap.channel),transmissionMapUv:j&&f(_.transmissionMap.channel),thicknessMapUv:pt&&f(_.thicknessMap.channel),alphaMapUv:wt&&f(_.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(Z||Vt),vertexNormals:!!tt.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!tt.attributes.uv&&(L||wt),fog:!!K,useFog:_.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||tt.attributes.normal===void 0&&Z===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:P,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:tt.attributes.position!==void 0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:k,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:nt.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:L&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===Me,decodeVideoTextureEmissive:ft&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===Me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Se,flipSided:_.side===ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$t&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&_.extensions.multiDraw===!0||N)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function x(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let H in _.defines)A.push(H),A.push(_.defines[H]);return _.isRawShaderMaterial===!1&&(m(A,_),g(A,_)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function g(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function b(_){let A=u[_.type],H;if(A){let z=xi[A];H=Ui.clone(z.uniforms)}else H=_.uniforms;return H}function C(_,A){let H=h.get(A);return H!==void 0?++H.usedTimes:(H=new B_(i,A,_,s),c.push(H),h.set(A,H)),H}function R(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:C,releaseProgram:R,releaseShaderCache:T,programs:c,dispose:E}}function k_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function H_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function n0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function i0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,m,g){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=p,b.materialVariant=o(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=m,b.group=g),t++,b}function l(u,f,p,x,m,g,b){b.reversedDepth===!0&&(m=-m);let C=a(u,f,p,x,m,g);p.transmission>0?n.push(C):p.transparent===!0?s.push(C):e.push(C)}function c(u,f,p,x,m,g){let b=a(u,f,p,x,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,f){e.length>1&&e.sort(u||H_),n.length>1&&n.sort(f||n0),s.length>1&&s.sort(f||n0)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function W_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new i0,i.set(n,[o])):s>=r.length?(o=new i0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function X_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Yt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y_=0;function Z_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J_(i){let t=new X_,e=q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new ge,o=new ge;function a(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,g=0,b=0,C=0,R=0,T=0,E=0,_=0,A=0,H=0;c.sort(Z_);for(let Q=0,nt=c.length;Q<nt;Q++){let K=c[Q],tt=K.color,ot=K.intensity,st=K.distance,rt=null;if(K.shadow&&K.shadow.map&&(K.shadow.map.texture.format===Qi?rt=K.shadow.map.texture:rt=K.shadow.map.depthTexture||K.shadow.map.texture),K.isAmbientLight)h+=tt.r*ot,d+=tt.g*ot,u+=tt.b*ot;else if(K.isSunLight){let ht=t.get(K);if(ht.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let X=K.shadow,q=e.get(K);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=rt;let B=X.getViewportCount();for(let k=0;k<B;k++)n.sunShadowMatrix[x+k]=X.getMatrix(k),n.sunShadowCascade[x+k]=X._cascadeData[k];x+=B,p++}n.sun[f]=ht,f++}else if(K.isDirectionalLight){let ht=t.get(K);if(ht.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let X=K.shadow,q=e.get(K);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=K.shadow.matrix,T++}n.directional[m]=ht,m++}else if(K.isSpotLight){let ht=t.get(K);ht.position.setFromMatrixPosition(K.matrixWorld),ht.color.copy(tt).multiplyScalar(ot),ht.distance=st,ht.coneCos=Math.cos(K.angle),ht.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),ht.decay=K.decay,n.spot[b]=ht;let X=K.shadow;if(K.map&&(n.spotLightMap[A]=K.map,A++,X.updateMatrices(K),K.castShadow&&H++),n.spotLightMatrix[b]=X.matrix,K.castShadow){let q=e.get(K);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.spotShadow[b]=q,n.spotShadowMap[b]=rt,_++}b++}else if(K.isRectAreaLight){let ht=t.get(K);ht.color.copy(tt).multiplyScalar(ot),ht.halfWidth.set(K.width*.5,0,0),ht.halfHeight.set(0,K.height*.5,0),n.rectArea[C]=ht,C++}else if(K.isPointLight){let ht=t.get(K);if(ht.color.copy(K.color).multiplyScalar(K.intensity),ht.distance=K.distance,ht.decay=K.decay,K.castShadow){let X=K.shadow,q=e.get(K);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=rt,n.pointShadowMatrix[g]=K.shadow.matrix,E++}n.point[g]=ht,g++}else if(K.isHemisphereLight){let ht=t.get(K);ht.skyColor.copy(K.color).multiplyScalar(ot),ht.groundColor.copy(K.groundColor).multiplyScalar(ot),n.hemi[R]=ht,R++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let z=n.hash;(z.sunLength!==f||z.directionalLength!==m||z.pointLength!==g||z.spotLength!==b||z.rectAreaLength!==C||z.hemiLength!==R||z.numSunShadows!==p||z.numDirectionalShadows!==T||z.numPointShadows!==E||z.numSpotShadows!==_||z.numSpotMaps!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=C,n.point.length=g,n.hemi.length=R,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-H,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=H,z.sunLength=f,z.directionalLength=m,z.pointLength=g,z.spotLength=b,z.rectAreaLength=C,z.hemiLength=R,z.numSunShadows=p,z.numDirectionalShadows=T,z.numPointShadows=E,z.numSpotShadows=_,z.numSpotMaps=A,n.version=Y_++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let b=0,C=c.length;b<C;b++){let R=c[b];if(R.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(g),d++}else if(R.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(R.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(R.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(R.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(R.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(g),f++}else if(R.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function s0(i){let t=new J_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function K_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new s0(i),t.set(s,[a])):r>=o.length?(a=new s0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var $_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,j_=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],tx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],r0=new ge,Lo=new Y,Sh=new Y;function ex(i,t,e){let n=new qi,s=new xt,r=new xt,o=new Ae,a=new Ga,l=new Va,c={},h=e.maxTextureSize,d={[Vn]:ln,[ln]:Vn,[Se]:Se},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:$_,fragmentShader:Q_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ie(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xs;let g=this.type;this.render=function(E,_,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Zu&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xs);let H=i.getRenderTarget(),z=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),nt=i.state;nt.setBlending(Li),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);let K=g!==this.type;K&&_.traverse(function(tt){tt.material&&(Array.isArray(tt.material)?tt.material.forEach(ot=>ot.needsUpdate=!0):tt.material.needsUpdate=!0)});for(let tt=0,ot=E.length;tt<ot;tt++){let st=E[tt],rt=st.shadow;if(rt===void 0){Qt("WebGLShadowMap:",st,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let ht=rt.getFrameExtents();s.multiply(ht),r.copy(rt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,rt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,rt.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(rt.camera._reversedDepth=X,rt.map===null||K===!0){if(rt.map!==null&&(rt.map.depthTexture!==null&&(rt.map.depthTexture.dispose(),rt.map.depthTexture=null),rt.map.dispose()),this.type===hr){if(st.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}rt.map=new He(s.x,s.y,{format:Qi,type:je,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),rt.map.texture.name=st.name+".shadowMap",rt.map.depthTexture=new Ri(s.x,s.y,wn),rt.map.depthTexture.name=st.name+".shadowMapDepth",rt.map.depthTexture.format=fi,rt.map.depthTexture.compareFunction=null,rt.map.depthTexture.minFilter=Be,rt.map.depthTexture.magFilter=Be}else st.isPointLight?(rt.map=new Do(s.x),rt.map.depthTexture=new to(s.x,ei)):(rt.map=new He(s.x,s.y),rt.map.depthTexture=new Ri(s.x,s.y,ei)),rt.map.depthTexture.name=st.name+".shadowMap",rt.map.depthTexture.format=fi,this.type===xs?(rt.map.depthTexture.compareFunction=X?fh:uh,rt.map.depthTexture.minFilter=Sn,rt.map.depthTexture.magFilter=Sn):(rt.map.depthTexture.compareFunction=null,rt.map.depthTexture.minFilter=Be,rt.map.depthTexture.magFilter=Be);rt.camera.updateProjectionMatrix()}rt.map.isWebGLCubeRenderTarget!==!0&&(rt.map.width!==s.x||rt.map.height!==s.y)&&rt.map.setSize(s.x,s.y);let q=rt.map.isWebGLCubeRenderTarget?6:rt.getViewportCount();st.isPointLight!==!0&&rt.updateMatrices(st,A);let B=(rt.camera.layers.mask&4294967294)!==0?rt.camera.layers:A.layers;for(let k=0;k<q;k++){let J=rt.getCamera(k);if(st.isPointLight){let O=rt.camera,V=rt.matrix,y=st.distance||O.far;y!==O.far&&(O.far=y,O.updateProjectionMatrix()),Lo.setFromMatrixPosition(st.matrixWorld),O.position.copy(Lo),Sh.copy(O.position),Sh.add(j_[k]),O.up.copy(tx[k]),O.lookAt(Sh),O.updateMatrixWorld(),V.makeTranslation(-Lo.x,-Lo.y,-Lo.z),r0.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),rt._frustum.setFromProjectionMatrix(r0,O.coordinateSystem,O.reversedDepth)}if(rt.map.isWebGLCubeRenderTarget)i.setRenderTarget(rt.map,k),i.clear();else{k===0&&(i.setRenderTarget(rt.map),i.clear());let O=rt.getViewport(k);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),nt.viewport(o)}n=rt.getFrustum(k),R(_,A,J,st,B,this.type)}rt.isPointLightShadow!==!0&&this.type===hr&&b(rt,A),rt.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(H,z,Q)};function b(E,_){let A=t.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new He(s.x,s.y,{format:Qi,type:je}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,A,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,A,f,x,null)}function C(E,_,A,H){let z=null,Q=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(Q!==void 0)z=Q;else if(z=A.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let nt=z.uuid,K=_.uuid,tt=c[nt];tt===void 0&&(tt={},c[nt]=tt);let ot=tt[K];ot===void 0&&(ot=z.clone(),tt[K]=ot,_.addEventListener("dispose",T)),z=ot}if(z.visible=_.visible,z.wireframe=_.wireframe,H===hr?z.side=_.shadowSide!==null?_.shadowSide:_.side:z.side=_.shadowSide!==null?_.shadowSide:d[_.side],z.alphaMap=_.alphaMap,z.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,z.map=_.map,z.clipShadows=_.clipShadows,z.clippingPlanes=_.clippingPlanes,z.clipIntersection=_.clipIntersection,z.displacementMap=_.displacementMap,z.displacementScale=_.displacementScale,z.displacementBias=_.displacementBias,z.wireframeLinewidth=_.wireframeLinewidth,z.linewidth=_.linewidth,A.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let nt=i.properties.get(z);nt.light=A}return z}function R(E,_,A,H,z,Q){if(E.visible===!1)return;if(E.layers.test(z)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&Q===hr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let tt=t.update(E),ot=E.material;if(Array.isArray(ot)){let st=tt.groups;for(let rt=0,ht=st.length;rt<ht;rt++){let X=st[rt],q=ot[X.materialIndex];if(q&&q.visible){let B=C(E,q,H,Q);E.onBeforeShadow(i,E,_,A,tt,B,X),i.renderBufferDirect(A,null,tt,B,E,X),E.onAfterShadow(i,E,_,A,tt,B,X)}}}else if(ot.visible){let st=C(E,ot,H,Q);E.onBeforeShadow(i,E,_,A,tt,st,null),i.renderBufferDirect(A,null,tt,st,E,null),E.onAfterShadow(i,E,_,A,tt,st,null)}}let K=E.children;for(let tt=0,ot=K.length;tt<ot;tt++)R(K[tt],_,A,H,z,Q)}function T(E){E.target.removeEventListener("dispose",T);for(let A in c){let H=c[A],z=E.target.uuid;z in H&&(H[z].dispose(),delete H[z])}}}function nx(i,t){function e(){let j=!1,pt=new Ae,bt=null,wt=new Ae(0,0,0,0);return{setMask:function(Lt){bt!==Lt&&!j&&(i.colorMask(Lt,Lt,Lt,Lt),bt=Lt)},setLocked:function(Lt){j=Lt},setClear:function(Lt,Nt,$t,Tt,re){re===!0&&(Lt*=Tt,Nt*=Tt,$t*=Tt),pt.set(Lt,Nt,$t,Tt),wt.equals(pt)===!1&&(i.clearColor(Lt,Nt,$t,Tt),wt.copy(pt))},reset:function(){j=!1,bt=null,wt.set(-1,0,0,0)}}}function n(){let j=!1,pt=!1,bt=null,wt=null,Lt=null;return{setReversed:function(Nt){if(pt!==Nt){let $t=t.get("EXT_clip_control");Nt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),pt=Nt;let Tt=Lt;Lt=null,this.setClear(Tt)}},getReversed:function(){return pt},setTest:function(Nt){Nt?P(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(Nt){bt!==Nt&&!j&&(i.depthMask(Nt),bt=Nt)},setFunc:function(Nt){if(pt&&(Nt=Cf[Nt]),wt!==Nt){switch(Nt){case Ma:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Nt}},setLocked:function(Nt){j=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,pt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){j=!1,bt=null,wt=null,Lt=null,pt=!1}}}function s(){let j=!1,pt=null,bt=null,wt=null,Lt=null,Nt=null,$t=null,Tt=null,re=null;return{setTest:function(Wt){j||(Wt?P(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(Wt){pt!==Wt&&!j&&(i.stencilMask(Wt),pt=Wt)},setFunc:function(Wt,Dt,ae){(bt!==Wt||wt!==Dt||Lt!==ae)&&(i.stencilFunc(Wt,Dt,ae),bt=Wt,wt=Dt,Lt=ae)},setOp:function(Wt,Dt,ae){(Nt!==Wt||$t!==Dt||Tt!==ae)&&(i.stencilOp(Wt,Dt,ae),Nt=Wt,$t=Dt,Tt=ae)},setLocked:function(Wt){j=Wt},setClear:function(Wt){re!==Wt&&(i.clearStencil(Wt),re=Wt)},reset:function(){j=!1,pt=null,bt=null,wt=null,Lt=null,Nt=null,$t=null,Tt=null,re=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,b=null,C=null,R=null,T=null,E=null,_=null,A=new Yt(0,0,0),H=0,z=!1,Q=null,nt=null,K=null,tt=null,ot=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),rt=!1,ht=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(X)[1]),rt=ht>=1):X.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),rt=ht>=2);let q=null,B={},k=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),O=new Ae().fromArray(k),V=new Ae().fromArray(J);function y(j,pt,bt,wt){let Lt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(j,Nt),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<bt;$t++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(pt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Nt}let I={};I[i.TEXTURE_2D]=y(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(i.DEPTH_TEST),o.setFunc(qs),Z(!1),at($c),P(i.CULL_FACE),G(Li);function P(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function U(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function N(j,pt){return j===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pt&&u[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),u[i.DRAW_FRAMEBUFFER]=pt,u[i.READ_FRAMEBUFFER]=pt,!0):u[j]===pt?!1:(i.bindFramebuffer(j,pt),u[j]=pt,!0)}function L(j){return j===i.FRAMEBUFFER&&(j=i.DRAW_FRAMEBUFFER),u[j]||null}function v(j,pt){let bt=p,wt=!1;if(j){bt=f.get(pt),bt===void 0&&(bt=[],f.set(pt,bt));let Lt=j.textures;if(bt.length!==Lt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,$t=Lt.length;Nt<$t;Nt++)bt[Nt]=i.COLOR_ATTACHMENT0+Nt;bt.length=Lt.length,wt=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(bt)}function w(j){return x!==j?(i.useProgram(j),x=j,!0):!1}let S={[vs]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[$u]:i.FUNC_REVERSE_SUBTRACT};S[Qu]=i.MIN,S[ju]=i.MAX;let M={[tf]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[th]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function G(j,pt,bt,wt,Lt,Nt,$t,Tt,re,Wt){if(j===Li){m===!0&&(U(i.BLEND),m=!1);return}if(m===!1&&(P(i.BLEND),m=!0),j!==Ju){if(j!==g||Wt!==z){if((b!==vs||T!==vs)&&(i.blendEquation(i.FUNC_ADD),b=vs,T=vs),Wt)switch(j){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.ONE,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",j);break}else switch(j){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",j);break}C=null,R=null,E=null,_=null,A.set(0,0,0),H=0,g=j,z=Wt}return}Lt=Lt||pt,Nt=Nt||bt,$t=$t||wt,(pt!==b||Lt!==T)&&(i.blendEquationSeparate(S[pt],S[Lt]),b=pt,T=Lt),(bt!==C||wt!==R||Nt!==E||$t!==_)&&(i.blendFuncSeparate(M[bt],M[wt],M[Nt],M[$t]),C=bt,R=wt,E=Nt,_=$t),(Tt.equals(A)===!1||re!==H)&&(i.blendColor(Tt.r,Tt.g,Tt.b,re),A.copy(Tt),H=re),g=j,z=!1}function $(j,pt){j.side===Se?U(i.CULL_FACE):P(i.CULL_FACE);let bt=j.side===ln;pt&&(bt=!bt),Z(bt),j.blending===ur&&j.transparent===!1?G(Li):G(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let wt=j.stencilWrite;a.setTest(wt),wt&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),yt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(j){Q!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),Q=j)}function at(j){j!==qu?(P(i.CULL_FACE),j!==nt&&(j===$c?i.cullFace(i.BACK):j===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),nt=j}function ft(j){j!==K&&(rt&&i.lineWidth(j),K=j)}function yt(j,pt,bt){j?(P(i.POLYGON_OFFSET_FILL),(tt!==pt||ot!==bt)&&(tt=pt,ot=bt,o.getReversed()&&(pt=-pt,bt=-bt),i.polygonOffset(pt,bt))):U(i.POLYGON_OFFSET_FILL)}function vt(j){j?P(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function Vt(j){j===void 0&&(j=i.TEXTURE0+st-1),q!==j&&(i.activeTexture(j),q=j)}function et(j,pt,bt){bt===void 0&&(q===null?bt=i.TEXTURE0+st-1:bt=q);let wt=B[bt];wt===void 0&&(wt={type:void 0,texture:void 0},B[bt]=wt),(wt.type!==j||wt.texture!==pt)&&(q!==bt&&(i.activeTexture(bt),q=bt),i.bindTexture(j,pt||I[j]),wt.type=j,wt.texture=pt)}function Ce(){let j=B[q];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(j){Zt("WebGLState:",j)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(j){Zt("WebGLState:",j)}}function At(){try{i.texSubImage2D(...arguments)}catch(j){Zt("WebGLState:",j)}}function Ge(){try{i.texSubImage3D(...arguments)}catch(j){Zt("WebGLState:",j)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(j){Zt("WebGLState:",j)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(j){Zt("WebGLState:",j)}}function W(){try{i.texStorage2D(...arguments)}catch(j){Zt("WebGLState:",j)}}function D(){try{i.texStorage3D(...arguments)}catch(j){Zt("WebGLState:",j)}}function lt(){try{i.texImage2D(...arguments)}catch(j){Zt("WebGLState:",j)}}function St(){try{i.texImage3D(...arguments)}catch(j){Zt("WebGLState:",j)}}function _t(j){return d[j]!==void 0?d[j]:i.getParameter(j)}function Et(j,pt){d[j]!==pt&&(i.pixelStorei(j,pt),d[j]=pt)}function Rt(j){O.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),O.copy(j))}function mt(j){V.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),V.copy(j))}function gt(j,pt){let bt=c.get(pt);bt===void 0&&(bt=new WeakMap,c.set(pt,bt));let wt=bt.get(j);wt===void 0&&(wt=i.getUniformBlockIndex(pt,j.name),i.uniformBlockBinding(pt,wt,wt),bt.set(j,wt))}function Ct(j,pt,bt){let Lt=c.get(pt).get(j);l[Lt]!==bt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,bt),l[Lt]=bt)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,B={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,b=null,C=null,R=null,T=null,E=null,_=null,A=new Yt(0,0,0),H=0,z=!1,Q=null,nt=null,K=null,tt=null,ot=null,O.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:U,bindFramebuffer:N,getBoundFramebuffer:L,drawBuffers:v,useProgram:w,setBlending:G,setMaterial:$,setFlipSided:Z,setCullFace:at,setLineWidth:ft,setPolygonOffset:yt,setScissorTest:vt,activeTexture:Vt,bindTexture:et,unbindTexture:Ce,compressedTexImage2D:se,compressedTexImage3D:me,texImage2D:lt,texImage3D:St,pixelStorei:Et,getParameter:_t,updateUBOMapping:gt,uniformBlockBinding:Ct,texStorage2D:W,texStorage3D:D,texSubImage2D:At,texSubImage3D:Ge,compressedTexSubImage2D:Jt,compressedTexSubImage3D:te,scissor:Rt,viewport:mt,reset:Bt}}function ix(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(W=>p.delete(W)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(W,D){return m?new OffscreenCanvas(W,D):Xr("canvas")}function b(W,D,lt){let St=1,_t=te(W);if((_t.width>lt||_t.height>lt)&&(St=lt/Math.max(_t.width,_t.height)),St<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let Et=Math.floor(St*_t.width),Rt=Math.floor(St*_t.height);u===void 0&&(u=g(Et,Rt));let mt=D?g(Et,Rt):u;return mt.width=Et,mt.height=Rt,mt.getContext("2d").drawImage(W,0,0,Et,Rt),Qt("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+Et+"x"+Rt+")."),mt}else return"data"in W&&Qt("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),W;return W}function C(W){return W.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:W.generateMipmaps}function R(W){i.generateMipmap(W)}function T(W){return W.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?i.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(W,D,lt,St,_t,Et=!1){if(W!==null){if(i[W]!==void 0)return i[W];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let Rt;St&&(Rt=t.get("EXT_texture_norm16"),Rt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=D;if(D===i.RED&&(lt===i.FLOAT&&(mt=i.R32F),lt===i.HALF_FLOAT&&(mt=i.R16F),lt===i.UNSIGNED_BYTE&&(mt=i.R8),lt===i.UNSIGNED_SHORT&&Rt&&(mt=Rt.R16_EXT),lt===i.SHORT&&Rt&&(mt=Rt.R16_SNORM_EXT)),D===i.RED_INTEGER&&(lt===i.UNSIGNED_BYTE&&(mt=i.R8UI),lt===i.UNSIGNED_SHORT&&(mt=i.R16UI),lt===i.UNSIGNED_INT&&(mt=i.R32UI),lt===i.BYTE&&(mt=i.R8I),lt===i.SHORT&&(mt=i.R16I),lt===i.INT&&(mt=i.R32I)),D===i.RG&&(lt===i.FLOAT&&(mt=i.RG32F),lt===i.HALF_FLOAT&&(mt=i.RG16F),lt===i.UNSIGNED_BYTE&&(mt=i.RG8),lt===i.UNSIGNED_SHORT&&Rt&&(mt=Rt.RG16_EXT),lt===i.SHORT&&Rt&&(mt=Rt.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(lt===i.UNSIGNED_BYTE&&(mt=i.RG8UI),lt===i.UNSIGNED_SHORT&&(mt=i.RG16UI),lt===i.UNSIGNED_INT&&(mt=i.RG32UI),lt===i.BYTE&&(mt=i.RG8I),lt===i.SHORT&&(mt=i.RG16I),lt===i.INT&&(mt=i.RG32I)),D===i.RGB_INTEGER&&(lt===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),lt===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),lt===i.UNSIGNED_INT&&(mt=i.RGB32UI),lt===i.BYTE&&(mt=i.RGB8I),lt===i.SHORT&&(mt=i.RGB16I),lt===i.INT&&(mt=i.RGB32I)),D===i.RGBA_INTEGER&&(lt===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),lt===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),lt===i.UNSIGNED_INT&&(mt=i.RGBA32UI),lt===i.BYTE&&(mt=i.RGBA8I),lt===i.SHORT&&(mt=i.RGBA16I),lt===i.INT&&(mt=i.RGBA32I)),D===i.RGB&&(lt===i.UNSIGNED_SHORT&&Rt&&(mt=Rt.RGB16_EXT),lt===i.SHORT&&Rt&&(mt=Rt.RGB16_SNORM_EXT),lt===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),lt===i.UNSIGNED_INT_10F_11F_11F_REV&&(mt=i.R11F_G11F_B10F)),D===i.RGBA){let gt=Et?Wr:fe.getTransfer(_t);lt===i.FLOAT&&(mt=i.RGBA32F),lt===i.HALF_FLOAT&&(mt=i.RGBA16F),lt===i.UNSIGNED_BYTE&&(mt=gt===Me?i.SRGB8_ALPHA8:i.RGBA8),lt===i.UNSIGNED_SHORT&&Rt&&(mt=Rt.RGBA16_EXT),lt===i.SHORT&&Rt&&(mt=Rt.RGBA16_SNORM_EXT),lt===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),lt===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function _(W,D){let lt;return W?D===null||D===ei||D===Ss?lt=i.DEPTH24_STENCIL8:D===wn?lt=i.DEPTH32F_STENCIL8:D===fr&&(lt=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===ei||D===Ss?lt=i.DEPTH_COMPONENT24:D===wn?lt=i.DEPTH_COMPONENT32F:D===fr&&(lt=i.DEPTH_COMPONENT16),lt}function A(W,D){return C(W)===!0||W.isFramebufferTexture&&W.minFilter!==Be&&W.minFilter!==Sn?Math.log2(Math.max(D.width,D.height))+1:W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?D.mipmaps.length:1}function H(W){let D=new WeakRef(W);n.get(W).__ref=D,p.add(D),x.register(W,D,D)}function z(W){let D=n.get(W).__ref;D!==void 0&&(p.delete(D),x.unregister(D))}function Q(W){K(W.target)}function nt(W){tt(W.target)}function K(W){W.removeEventListener("dispose",Q),z(W),st(W),W.isVideoTexture&&h.delete(W),W.isHTMLTexture&&d.delete(W)}function tt(W){W.removeEventListener("dispose",nt),z(W),ht(W)}function ot(){for(let W of p){let D=W.deref();D!==void 0&&(D.isRenderTarget===!0?tt(D):K(D))}p.clear(),d.clear()}function st(W){let D=n.get(W);if(D.__webglInit===void 0)return;let lt=W.source,St=f.get(lt);if(St){let _t=St[D.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&rt(W),Object.keys(St).length===0&&f.delete(lt)}n.remove(W)}function rt(W){let D=n.get(W);i.deleteTexture(D.__webglTexture);let lt=W.source,St=f.get(lt);delete St[D.__cacheKey],o.memory.textures--}function ht(W){let D=n.get(W);D.__depthDisposeCallback&&D.__depthDisposeCallback();let lt=W.depthTexture;if(lt&&lt.renderTarget===W&&K(lt),W.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(D.__webglFramebuffer[_t]))for(let Et=0;Et<D.__webglFramebuffer[_t].length;Et++)i.deleteFramebuffer(D.__webglFramebuffer[_t][Et]);else i.deleteFramebuffer(D.__webglFramebuffer[_t]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[_t])}else{if(Array.isArray(D.__webglFramebuffer))for(let _t=0;_t<D.__webglFramebuffer.length;_t++)i.deleteFramebuffer(D.__webglFramebuffer[_t]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let _t=0;_t<D.__webglColorRenderbuffer.length;_t++)D.__webglColorRenderbuffer[_t]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[_t]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let St=W.textures;for(let _t=0,Et=St.length;_t<Et;_t++){let Rt=n.get(St[_t]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(St[_t])}n.remove(W)}let X=0;function q(){X=0}function B(){return X}function k(W){X=W}function J(){let W=X;return W>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,W}function O(W){let D=[];return D.push(W.wrapS),D.push(W.wrapT),D.push(W.wrapR||0),D.push(W.magFilter),D.push(W.minFilter),D.push(W.anisotropy),D.push(W.internalFormat),D.push(W.format),D.push(W.type),D.push(W.generateMipmaps),D.push(W.mipmapsAutoUpdate),D.push(W.premultiplyAlpha),D.push(W.flipY),D.push(W.unpackAlignment),D.push(W.colorSpace),D.join()}function V(W,D){let lt=n.get(W);if(W.isVideoTexture&&Ge(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&lt.__version!==W.version){let St=W.image;if(St===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{G(lt,W,D);return}}else W.isExternalTexture&&(lt.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture,i.TEXTURE0+D)}function y(W,D){let lt=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&lt.__version!==W.version){G(lt,W,D);return}else W.isExternalTexture&&(lt.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,lt.__webglTexture,i.TEXTURE0+D)}function I(W,D){let lt=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&lt.__version!==W.version){G(lt,W,D);return}e.bindTexture(i.TEXTURE_3D,lt.__webglTexture,i.TEXTURE0+D)}function P(W,D){let lt=n.get(W);if(W.version>0&&lt.__version!==W.version){$(lt,W,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture,i.TEXTURE0+D)}let U={[Wi]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Ca]:i.MIRRORED_REPEAT},N={[Be]:i.NEAREST,[ja]:i.NEAREST_MIPMAP_NEAREST,[sh]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[gf]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},L={[yf]:i.NEVER,[dh]:i.ALWAYS,[Mf]:i.LESS,[uh]:i.LEQUAL,[Sf]:i.EQUAL,[fh]:i.GEQUAL,[bf]:i.GREATER,[Tf]:i.NOTEQUAL};function v(W,D){let lt=D.magFilter,St=D.minFilter;if(D.type===wn&&D.format!==fi&&D.format!==gi&&t.has("OES_texture_float_linear")===!1&&((lt!==Be||St!==Be&&St!==ja)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),lt=Be,St=St!==Be&&St!==Sn&&D.mipmaps.length>0?ja:Be),i.texParameteri(W,i.TEXTURE_WRAP_S,U[D.wrapS]),i.texParameteri(W,i.TEXTURE_WRAP_T,U[D.wrapT]),(W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY)&&i.texParameteri(W,i.TEXTURE_WRAP_R,U[D.wrapR]),i.texParameteri(W,i.TEXTURE_MAG_FILTER,N[lt]),i.texParameteri(W,i.TEXTURE_MIN_FILTER,N[St]),D.compareFunction&&(i.texParameteri(W,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(W,i.TEXTURE_COMPARE_FUNC,L[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Be||D.minFilter!==sh&&D.minFilter!==Ms||D.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let _t=t.get("EXT_texture_filter_anisotropic");i.texParameterf(W,_t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function w(W,D){let lt=!1;W.__webglInit===void 0&&(W.__webglInit=!0,D.addEventListener("dispose",Q),H(D));let St=D.source,_t=f.get(St);_t===void 0&&(_t={},f.set(St,_t));let Et=O(D);if(Et!==W.__cacheKey){_t[Et]===void 0&&(_t[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,lt=!0),_t[Et].usedTimes++;let Rt=_t[W.__cacheKey];Rt!==void 0&&(_t[W.__cacheKey].usedTimes--,Rt.usedTimes===0&&rt(D)),W.__cacheKey=Et,W.__webglTexture=_t[Et].texture}return lt}function S(W,D,lt){return Math.floor(Math.floor(W/lt)/D)}function M(W,D,lt,St){let Et=W.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,lt,St,D.data);else{Et.sort((Bt,j)=>Bt.start-j.start);let Rt=0;for(let Bt=1;Bt<Et.length;Bt++){let j=Et[Rt],pt=Et[Bt],bt=j.start+j.count,wt=S(pt.start,D.width,4),Lt=S(j.start,D.width,4);pt.start<=bt+1&&wt===Lt&&S(pt.start+pt.count-1,D.width,4)===wt?j.count=Math.max(j.count,pt.start+pt.count-j.start):(++Rt,Et[Rt]=pt)}Et.length=Rt+1;let mt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let Bt=0,j=Et.length;Bt<j;Bt++){let pt=Et[Bt],bt=Math.floor(pt.start/4),wt=Math.ceil(pt.count/4),Lt=bt%D.width,Nt=Math.floor(bt/D.width),$t=wt,Tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Nt,$t,Tt,lt,St,D.data)}W.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function G(W,D,lt){let St=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(St=i.TEXTURE_3D);let _t=w(W,D),Et=D.source;e.bindTexture(St,W.__webglTexture,i.TEXTURE0+lt);let Rt=n.get(Et);if(Et.version!==Rt.__version||_t===!0){if(e.activeTexture(i.TEXTURE0+lt),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let Tt=fe.getPrimaries(fe.workingColorSpace),re=D.colorSpace===ii?null:fe.getPrimaries(D.colorSpace),Wt=D.colorSpace===ii||Tt===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let gt=b(D.image,!1,s.maxTextureSize);gt=Jt(D,gt);let Ct=r.convert(D.format,D.colorSpace),Bt=r.convert(D.type),j=E(D.internalFormat,Ct,Bt,D.normalized,D.colorSpace,D.isVideoTexture);v(St,D);let pt,bt=D.mipmaps,wt=D.isVideoTexture!==!0,Lt=Rt.__version===void 0||_t===!0,Nt=Et.dataReady,$t=A(D,gt);if(D.isDepthTexture)j=_(D.format===gi,D.type),Lt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,j,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,j,gt.width,gt.height,0,Ct,Bt,null));else if(D.isDataTexture)if(bt.length>0){wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,$t,j,bt[0].width,bt[0].height);for(let Tt=0,re=bt.length;Tt<re;Tt++)pt=bt[Tt],wt?Nt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,pt.width,pt.height,Ct,Bt,pt.data):e.texImage2D(i.TEXTURE_2D,Tt,j,pt.width,pt.height,0,Ct,Bt,pt.data);D.generateMipmaps=!1}else wt?(Lt&&e.texStorage2D(i.TEXTURE_2D,$t,j,gt.width,gt.height),Nt&&M(D,gt,Ct,Bt)):e.texImage2D(i.TEXTURE_2D,0,j,gt.width,gt.height,0,Ct,Bt,gt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){wt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,j,bt[0].width,bt[0].height,gt.depth);for(let Tt=0,re=bt.length;Tt<re;Tt++)if(pt=bt[Tt],D.format!==ni)if(Ct!==null)if(wt){if(Nt)if(D.layerUpdates.size>0){let Wt=yh(pt.width,pt.height,D.format,D.type);for(let Dt of D.layerUpdates){let ae=pt.data.subarray(Dt*Wt/pt.data.BYTES_PER_ELEMENT,(Dt+1)*Wt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,Dt,pt.width,pt.height,1,Ct,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,pt.width,pt.height,gt.depth,Ct,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,j,pt.width,pt.height,gt.depth,0,pt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,pt.width,pt.height,gt.depth,Ct,Bt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,j,pt.width,pt.height,gt.depth,0,Ct,Bt,pt.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,$t,j,bt[0].width,bt[0].height);for(let Tt=0,re=bt.length;Tt<re;Tt++)pt=bt[Tt],D.format!==ni?Ct!==null?wt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,pt.width,pt.height,Ct,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,j,pt.width,pt.height,0,pt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Nt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,pt.width,pt.height,Ct,Bt,pt.data):e.texImage2D(i.TEXTURE_2D,Tt,j,pt.width,pt.height,0,Ct,Bt,pt.data)}else if(D.isDataArrayTexture)if(wt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,j,gt.width,gt.height,gt.depth),Nt)if(D.layerUpdates.size>0){let Tt=yh(gt.width,gt.height,D.format,D.type);for(let re of D.layerUpdates){let Wt=gt.data.subarray(re*Tt/gt.data.BYTES_PER_ELEMENT,(re+1)*Tt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,gt.width,gt.height,1,Ct,Bt,Wt)}D.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Bt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,gt.width,gt.height,gt.depth,0,Ct,Bt,gt.data);else if(D.isData3DTexture)wt?(Lt&&e.texStorage3D(i.TEXTURE_3D,$t,j,gt.width,gt.height,gt.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Bt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,j,gt.width,gt.height,gt.depth,0,Ct,Bt,gt.data);else if(D.isFramebufferTexture){if(Lt)if(wt)e.texStorage2D(i.TEXTURE_2D,$t,j,gt.width,gt.height);else{let Tt=gt.width,re=gt.height;for(let Wt=0;Wt<$t;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,j,Tt,re,0,Ct,Bt,null),Tt>>=1,re>>=1}}else if(D.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Tt=i.canvas;if(Tt.getAttribute("content")!=="drawable"&&Tt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==Tt){Tt.appendChild(gt),d.add(D),Tt.onpaint=ae=>{let Xe=ae.changedElements;for(let Xn of d)Xe.includes(Xn.image)&&(Xn.needsUpdate=!0)},Tt.requestPaint();return}let re;try{re=Tt.getElementImageDefaultSize(gt)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;Tt.requestPaint();return}let Wt=Math.ceil(re.width),Dt=Math.ceil(re.height);if(Wt===0||Dt===0)return;(Lt||W.__width!==Wt||W.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Wt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),W.__width=Wt,W.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:Wt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(wt&&Lt){let Tt=te(bt[0]);e.texStorage2D(i.TEXTURE_2D,$t,j,Tt.width,Tt.height)}for(let Tt=0,re=bt.length;Tt<re;Tt++)pt=bt[Tt],wt?Nt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Ct,Bt,pt):e.texImage2D(i.TEXTURE_2D,Tt,j,Ct,Bt,pt);D.generateMipmaps=!1}else if(wt){if(Lt){let Tt=te(gt);e.texStorage2D(i.TEXTURE_2D,$t,j,Tt.width,Tt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Bt,gt)}else e.texImage2D(i.TEXTURE_2D,0,j,Ct,Bt,gt);C(D)&&D.mipmapsAutoUpdate===!0&&R(St),Rt.__version=Et.version,D.onUpdate&&D.onUpdate(D)}W.__version=D.version}function $(W,D,lt){if(D.image.length!==6)return;let St=w(W,D),_t=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+lt);let Et=n.get(_t);if(_t.version!==Et.__version||St===!0){e.activeTexture(i.TEXTURE0+lt);let Rt=fe.getPrimaries(fe.workingColorSpace),mt=D.colorSpace===ii?null:fe.getPrimaries(D.colorSpace),gt=D.colorSpace===ii||Rt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ct=D.isCompressedTexture||D.image[0].isCompressedTexture,Bt=D.image[0]&&D.image[0].isDataTexture,j=[];for(let Dt=0;Dt<6;Dt++)!Ct&&!Bt?j[Dt]=b(D.image[Dt],!0,s.maxCubemapSize):j[Dt]=Bt?D.image[Dt].image:D.image[Dt],j[Dt]=Jt(D,j[Dt]);let pt=j[0],bt=r.convert(D.format,D.colorSpace),wt=r.convert(D.type),Lt=E(D.internalFormat,bt,wt,D.normalized,D.colorSpace),Nt=D.isVideoTexture!==!0,$t=Et.__version===void 0||St===!0,Tt=_t.dataReady,re=A(D,pt);v(i.TEXTURE_CUBE_MAP,D);let Wt;if(D.isDepthTexture){if(Lt=_(D.format===gi,D.type),$t)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,pt.width,pt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,pt.width,pt.height,0,bt,wt,null)}else if(Ct){Nt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Lt,pt.width,pt.height);for(let Dt=0;Dt<6;Dt++){Wt=j[Dt].mipmaps;for(let ae=0;ae<Wt.length;ae++){let Xe=Wt[ae];D.format!==ni?bt!==null?Nt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ae,0,0,Xe.width,Xe.height,bt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ae,Lt,Xe.width,Xe.height,0,Xe.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ae,0,0,Xe.width,Xe.height,bt,wt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ae,Lt,Xe.width,Xe.height,0,bt,wt,Xe.data)}}}else{if(Wt=D.mipmaps,Nt&&$t){Wt.length>0&&re++;let Dt=te(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,Lt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Bt){Nt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,j[Dt].width,j[Dt].height,bt,wt,j[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,j[Dt].width,j[Dt].height,0,bt,wt,j[Dt].data);for(let ae=0;ae<Wt.length;ae++){let Xn=Wt[ae].image[Dt].image;Nt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ae+1,0,0,Xn.width,Xn.height,bt,wt,Xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ae+1,Lt,Xn.width,Xn.height,0,bt,wt,Xn.data)}}else{Nt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,bt,wt,j[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,bt,wt,j[Dt]);for(let ae=0;ae<Wt.length;ae++){let Xe=Wt[ae];Nt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ae+1,0,0,bt,wt,Xe.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ae+1,Lt,bt,wt,Xe.image[Dt])}}}C(D)&&D.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),Et.__version=_t.version,D.onUpdate&&D.onUpdate(D)}W.__version=D.version}function Z(W,D,lt,St,_t,Et){let Rt=r.convert(lt.format,lt.colorSpace),mt=r.convert(lt.type),gt=E(lt.internalFormat,Rt,mt,lt.normalized,lt.colorSpace),Ct=n.get(D),Bt=n.get(lt);if(Bt.__renderTarget=D,!Ct.__hasExternalTextures){let j=Math.max(1,D.width>>Et),pt=Math.max(1,D.height>>Et);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,Et,gt,j,pt,D.depth,0,Rt,mt,null):e.texImage2D(_t,Et,gt,j,pt,0,Rt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,W),At(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,_t,Bt.__webglTexture,0,me(D)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,_t,Bt.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(W,D,lt){if(i.bindRenderbuffer(i.RENDERBUFFER,W),D.depthBuffer){let St=D.depthTexture,_t=St&&St.isDepthTexture?St.type:null,Et=_(D.stencilBuffer,_t),Rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(D),Et,D.width,D.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(D),Et,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Et,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,W)}else{let St=D.textures;for(let _t=0;_t<St.length;_t++){let Et=St[_t],Rt=r.convert(Et.format,Et.colorSpace),mt=r.convert(Et.type),gt=E(Et.internalFormat,Rt,mt,Et.normalized,Et.colorSpace);At(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(D),gt,D.width,D.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(D),gt,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,gt,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(W,D,lt){let St=D.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,W),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=n.get(D.depthTexture);_t.__renderTarget=D;let Et=St?D.depthTexture.image[0]:D.depthTexture.image;(!_t.__webglTexture||Et.width!==D.width||Et.height!==D.height)&&(Et.width=D.width,Et.height=D.height,D.depthTexture.needsUpdate=!0),St?P(D.depthTexture,0):V(D.depthTexture,0);let Rt=_t.__webglTexture,mt=me(D),gt=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+lt:i.TEXTURE_2D,Ct=D.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===fi)At(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,gt,Rt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,gt,Rt,0);else if(D.depthTexture.format===gi)At(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,gt,Rt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,gt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(W){let D=n.get(W),lt=W.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==W.depthTexture){let St=W.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),St){let _t=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,St.removeEventListener("dispose",_t)};St.addEventListener("dispose",_t),D.__depthDisposeCallback=_t}D.__boundDepthTexture=St}if(W.depthTexture&&!D.__autoAllocateDepthBuffer)if(lt)for(let St=0;St<6;St++)ft(D.__webglFramebuffer[St],W,St);else W.texture.mipmaps.length>0?ft(D.__webglFramebuffer[0],W,0):ft(D.__webglFramebuffer,W,0);else if(lt){D.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[St]),D.__webglDepthbuffer[St]===void 0)D.__webglDepthbuffer[St]=i.createRenderbuffer(),at(D.__webglDepthbuffer[St],W,!1);else{let _t=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=D.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Et)}}else if(W.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),at(D.__webglDepthbuffer,W,!1);else{let _t=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(W,D,lt){let St=n.get(W);D!==void 0&&Z(St.__webglFramebuffer,W,W.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),lt!==void 0&&yt(W)}function Vt(W){let D=W.texture,lt=n.get(W),St=n.get(D);W.addEventListener("dispose",nt),H(W);let _t=W.textures,Et=W.isWebGLCubeRenderTarget===!0,Rt=_t.length>1;if(Rt||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=D.version,o.memory.textures++),Et){lt.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(D.mipmaps.length>0){lt.__webglFramebuffer[mt]=[];for(let gt=0;gt<D.mipmaps.length;gt++)lt.__webglFramebuffer[mt][gt]=i.createFramebuffer()}else lt.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(D.mipmaps.length>0){lt.__webglFramebuffer=[];for(let mt=0;mt<D.mipmaps.length;mt++)lt.__webglFramebuffer[mt]=i.createFramebuffer()}else lt.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let mt=0,gt=_t.length;mt<gt;mt++){let Ct=n.get(_t[mt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(W.samples>0&&At(W)===!1){lt.__webglMultisampledFramebuffer=i.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let mt=0;mt<_t.length;mt++){let gt=_t[mt];lt.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,lt.__webglColorRenderbuffer[mt]);let Ct=r.convert(gt.format,gt.colorSpace),Bt=r.convert(gt.type),j=E(gt.internalFormat,Ct,Bt,gt.normalized,gt.colorSpace,W.isXRRenderTarget===!0),pt=me(W);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,j,W.width,W.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),W.depthBuffer&&(lt.__webglDepthRenderbuffer=i.createRenderbuffer(),at(lt.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),v(i.TEXTURE_CUBE_MAP,D);for(let mt=0;mt<6;mt++)if(D.mipmaps.length>0)for(let gt=0;gt<D.mipmaps.length;gt++)Z(lt.__webglFramebuffer[mt][gt],W,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,gt);else Z(lt.__webglFramebuffer[mt],W,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);C(D)?R(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let mt=0,gt=_t.length;mt<gt;mt++){let Ct=_t[mt],Bt=n.get(Ct),j=i.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(j=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,Bt.__webglTexture),v(j,Ct),Z(lt.__webglFramebuffer,W,Ct,i.COLOR_ATTACHMENT0+mt,j,0),C(Ct)&&R(j)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(mt=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,St.__webglTexture),v(mt,D),D.mipmaps.length>0)for(let gt=0;gt<D.mipmaps.length;gt++)Z(lt.__webglFramebuffer[gt],W,D,i.COLOR_ATTACHMENT0,mt,gt);else Z(lt.__webglFramebuffer,W,D,i.COLOR_ATTACHMENT0,mt,0);C(D)?R(mt):D.mipmaps.length>0&&i.texParameteri(mt,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}W.depthBuffer&&yt(W)}function et(W){let D=W.textures;for(let lt=0,St=D.length;lt<St;lt++){let _t=D[lt];if(C(_t)&&_t.mipmapsAutoUpdate===!0){let Et=T(W),Rt=n.get(_t).__webglTexture;e.bindTexture(Et,Rt),R(Et),e.unbindTexture()}}}let Ce=[];function se(W){if(W.samples>0){if(At(W)===!1){let D=W.textures,lt=W.width,St=W.height,_t=i.COLOR_BUFFER_BIT,Et=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(W),mt=D.length>1;if(mt)for(let Ct=0;Ct<D.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),W.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ct=0;Ct<D.length;Ct++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ct]);let Bt=n.get(D[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,lt,St,0,0,lt,St,_t,i.NEAREST),l===!0&&(Ce.length=0,Ce.push(i.COLOR_ATTACHMENT0+Ct),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&Ce.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Ct=0;Ct<D.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ct]);let Bt=n.get(D[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){let D=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function me(W){return Math.min(s.maxSamples,W.samples)}function At(W){let D=n.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ge(W){let D=o.render.frame;h.get(W)!==D&&(h.set(W,D),W.update())}function Jt(W,D){let lt=W.colorSpace,St=W.format,_t=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||lt!==Hr&&lt!==ii&&(fe.getTransfer(lt)===Me?(St!==ni||_t!==Cn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",lt)),D}function te(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=q,this.getTextureUnits=B,this.setTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=y,this.setTexture3D=I,this.setTextureCube=P,this.rebindTextures=vt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=At,this.dispose=ot}function sx(i,t){function e(n,s=ii){let r,o=fe.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===oh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===je)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===ni)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===ol)return i.RGBA_INTEGER;if(n===Ao||n===Eo||n===Co||n===Ro)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===Po||n===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===fl)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===xl||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===Tl||n===wl||n===Al||n===El||n===Cl||n===Rl||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Ul||n===Io||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:rx,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Ph,g={},b=e.getContextAttributes(),C=null,R=null,T=[],E=[],_=new xt,A=null,H=null,z=new mn;z.viewport=new Ae;let Q=new mn;Q.viewport=new Ae;let nt=[z,Q],K=new Qa,tt=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let V=T[O];return V===void 0&&(V=new $s,T[O]=V),V.getTargetRaySpace()},this.getControllerGrip=function(O){let V=T[O];return V===void 0&&(V=new $s,T[O]=V),V.getGripSpace()},this.getHand=function(O){let V=T[O];return V===void 0&&(V=new $s,T[O]=V),V.getHandSpace()};function st(O){let V=E.indexOf(O.inputSource);if(V===-1)return;let y=T[V];y!==void 0&&(y.update(O.inputSource,O.frame,c||o),y.dispatchEvent({type:O.type,data:O.inputSource}))}function rt(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",ht);for(let O=0;O<T.length;O++){let V=E[O];V!==null&&(E[O]=null,T[O].disconnect(V))}tt=null,ot=null,m.reset();for(let O in g)delete g[O];if(t.setRenderTarget(C),f=null,u=null,d=null,s=null,R=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(_.width,_.height,!1),H!==null){let O=H.camera;O.fov=H.fov,O.zoom=H.zoom,O.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",ht),b.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let y=null,I=null,P=null;b.depth&&(P=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,y=b.stencil?gi:fi,I=b.stencil?Ss:ei);let U={colorFormat:e.RGBA8,depthFormat:P,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(U),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),R=new He(u.textureWidth,u.textureHeight,{format:ni,type:Cn,depthTexture:new Ri(u.textureWidth,u.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,y),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let y={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),R=new He(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ht(O){for(let V=0;V<O.removed.length;V++){let y=O.removed[V],I=E.indexOf(y);I>=0&&(E[I]=null,T[I].disconnect(y))}for(let V=0;V<O.added.length;V++){let y=O.added[V],I=E.indexOf(y);if(I===-1){for(let U=0;U<T.length;U++)if(U>=E.length){E.push(y),I=U;break}else if(E[U]===null){E[U]=y,I=U;break}if(I===-1)break}let P=T[I];P&&P.connect(y)}}function X(O,V){V===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(V.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let V=O.near,y=O.far;m.texture!==null&&(m.depthNear>0&&(V=m.depthNear),m.depthFar>0&&(y=m.depthFar)),K.near=Q.near=z.near=V,K.far=Q.far=z.far=y,(tt!==K.near||ot!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),tt=K.near,ot=K.far),K.layers.mask=O.layers.mask|6,z.layers.mask=K.layers.mask&-5,Q.layers.mask=K.layers.mask&-3;let I=O.parent,P=K.cameras;X(K,I);for(let U=0;U<P.length;U++)X(P[U],I);K.projectionMatrix.copy(z.projectionMatrix),K.projectionMatrixInverse.copy(z.projectionMatrixInverse),H===null&&O.isPerspectiveCamera&&(H={camera:O,fov:O.fov,zoom:O.zoom}),q(O,K,I)};function q(O,V,y){y===null?O.matrix.copy(V.matrixWorld):(O.matrix.copy(y.matrixWorld),O.matrix.invert(),O.matrix.multiply(V.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(V.projectionMatrix),O.projectionMatrixInverse.copy(V.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Pa*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(O){return g[O]};let B=null;function k(O,V){if(h=V.getViewerPose(c||o),p=V,h!==null){let y=h.views;f!==null&&(t.setRenderTargetFramebuffer(R,f.framebuffer),t.setRenderTarget(R));let I=!1;y.length!==K.cameras.length&&(K.cameras.length=0,I=!0);for(let L=0;L<y.length;L++){let v=y[L],w=null;if(f!==null)w=f.getViewport(v);else{let M=d.getViewSubImage(u,v);w=M.viewport,L===0&&(t.setRenderTargetTextures(R,M.colorTexture,M.depthStencilTexture),t.setRenderTarget(R))}let S=nt[L];S===void 0&&(S=new mn,S.layers.enable(L),S.viewport=new Ae,nt[L]=S),S.matrix.fromArray(v.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.projectionMatrix.fromArray(v.projectionMatrix),S.projectionMatrixInverse.copy(S.projectionMatrix).invert(),S.viewport.set(w.x,w.y,w.width,w.height),L===0&&(K.matrix.copy(S.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),I===!0&&K.cameras.push(S)}let P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let L=d.getDepthInformation(y[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(P&&P.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let L=0;L<y.length;L++){let v=y[L].camera;if(v){let w=g[v];w||(w=new eo,g[v]=w);let S=d.getCameraImage(v);w.sourceTexture=S}}}}for(let y=0;y<T.length;y++){let I=E[y],P=T[y];I!==null&&P!==void 0&&P.update(I,V,c||o)}B&&B(O,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),p=null}let J=new o0;J.setAnimationLoop(k),this.setAnimationLoop=function(O){B=O},this.dispose=function(){}}},ax=new ge,g0=new ee;g0.set(-1,0,0,0,1,0,0,0,1);function lx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,_h(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,C,R){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,R)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,b,C):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),C=b.envMap,R=b.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(R)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(g0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=C*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ln&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cx(i,t,e,n){let s={},r={};function o(b,C){let R=C.program;n.uniformBlockBinding(b,R,s[b.id])}function a(b,C){let R=s[b.id];R===void 0&&(p(b),R=l(b),s[b.id]=R,b.addEventListener("dispose",m));let T=C.program;n.updateUBOMapping(b,T);let E=t.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function l(b){let C=i.createBuffer(),R=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(b){let C=s[b.id],R=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let E=0,_=R.length;E<_;E++){let A=R[E];if(Array.isArray(A))for(let H=0,z=A.length;H<z;H++)h(A[H],E,H,T);else h(A,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,C,R,T){if(u(b,C,R,T)===!0){let E=b.__offset,_=b.value;if(Array.isArray(_)){let A=0;for(let H=0;H<_.length;H++){let z=_[H],Q=x(z,!0);d(z,b.__data,A),A+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function d(b,C,R){typeof b=="number"||typeof b=="boolean"?C[R]=b:b.isMatrix3?(C[R]=b.elements[0],C[R+1]=b.elements[1],C[R+2]=b.elements[2],C[R+3]=0,C[R+4]=b.elements[3],C[R+5]=b.elements[4],C[R+6]=b.elements[5],C[R+7]=0,C[R+8]=b.elements[6],C[R+9]=b.elements[7],C[R+10]=b.elements[8],C[R+11]=0):ArrayBuffer.isView(b)?C.set(b.subarray(0,C.length-R),R):b.toArray(C,R)}function u(b,C,R,T){let E=b.value,_=C+"_"+R;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);let A=T[_],H=!1;for(let z=0;z<E.length;z++)f(E[z],A,z)===!0&&(H=!0);return H}return f(E,T,_)}function f(b,C,R){if(C[R]===void 0)return typeof b=="number"||typeof b=="boolean"?C[R]=b:ArrayBuffer.isView(b)?C[R]=b.slice():C[R]=b.clone(),!0;{let T=C[R];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return C[R]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function p(b){let C=b.uniforms,R=0,T=16;for(let _=0,A=C.length;_<A;_++){let H=Array.isArray(C[_])?C[_]:[C[_]];for(let z=0,Q=H.length;z<Q;z++){let nt=H[z],K=Array.isArray(nt.value)?nt.value:[nt.value],tt=Array.isArray(C[_])||Array.isArray(nt.value),ot=R;for(let rt=0,ht=K.length;rt<ht;rt++){let X=K[rt],q=x(X,tt),B=R%T,k=B%q.boundary,J=B+k;R+=k,J!==0&&T-J<q.storage&&(R+=T-J),rt===0&&(ot=R),R+=q.storage}let st=nt.type==="int"?Int32Array:nt.type==="uint"?Uint32Array:Float32Array;nt.__data=new st((R-ot)/Float32Array.BYTES_PER_ELEMENT),nt.__offset=ot}}let E=R%T;return E>0&&(R+=T-E),b.__size=R,b.__cache={},this}function x(b,C){let R={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(R.boundary=4,R.storage=4):b.isVector2?(R.boundary=8,R.storage=8):b.isVector3||b.isColor?(R.boundary=16,R.storage=12):b.isVector4?(R.boundary=16,R.storage=16):b.isMatrix3?(R.boundary=16,R.storage=48):b.isMatrix4?(R.boundary=16,R.storage=64):b.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(R.boundary=16,R.storage=b.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",b),C===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function m(b){let C=b.target;C.removeEventListener("dispose",m),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:g}}var hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function ux(){return _i===null&&(_i=new $r(hx,16,16,Qi,je),_i.name="DFG_LUT",_i.minFilter=Sn,_i.magFilter=Sn,_i.wrapS=hi,_i.wrapT=hi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Wl=class{constructor(t={}){let{canvas:e=wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([ol,rl,sl]),g=new Set([Cn,ei,fr,Ss,el,nl]),b=new Uint32Array(4),C=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,_=[],A=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,Q=!1,nt=null,K=null,tt=null,ot=null;this._outputColorSpace=Le;let st=0,rt=0,ht=null,X=-1,q=null,B=new Ae,k=new Ae,J=null,O=new Yt(0),V=0,y=e.width,I=e.height,P=1,U=null,N=null,L=new Ae(0,0,y,I),v=new Ae(0,0,y,I),w=!1,S=new qi,M=new Da,G=!1,$=!1,Z=new ge,at=new Y,ft=new Ae,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Vt(){return ht===null?P:1}let et=n;function Ce(F,it){return e.getContext(F,it)}let se,me,At,Ge,Jt,te,W,D,lt,St,_t,Et,Rt,mt,gt,Ct,Bt,j,pt,bt,wt,Lt,Nt;try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),et===null){let it="webgl2";if(et=Ce(it,F),et===null)throw Ce(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(F){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Zt("WebGLRenderer: "+F.message),F}function $t(){se=new S1(et),se.init(),wt=new sx(et,se),me=new u1(et,se,t,wt),At=new nx(et,se),me.reversedDepthBuffer&&u&&At.buffers.depth.setReversed(!0),K=et.createFramebuffer(),tt=et.createFramebuffer(),ot=et.createFramebuffer(),Ge=new w1(et),Jt=new k_,te=new ix(et,se,At,Jt,me,wt,Ge),W=new M1(z),D=new Tp(et),Lt=new c1(et,D),lt=new b1(et,D,Ge,Lt),St=new E1(et,lt,D,Lt,Ge),j=new A1(et,me,te),gt=new f1(Jt),_t=new V_(z,W,se,me,Lt,gt),Et=new lx(z,Jt),Rt=new W_,mt=new K_(se),Bt=new l1(z,W,At,St,p,l),Ct=new ex(z,St,me),Nt=new cx(et,Ge,me,At),pt=new h1(et,se,Ge),bt=new T1(et,se,Ge),Ge.programs=_t.programs,z.capabilities=me,z.extensions=se,z.properties=Jt,z.renderLists=Rt,z.shadowMap=Ct,z.state=At,z.info=Ge}x!==Cn&&(H=new R1(x,e.width,e.height,a,s,r));let Tt=new Ih(z,et);this.xr=Tt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let F=se.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=se.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(F){F===void 0||F===P||(P=F,this.setSize(y,I,!1))},this.getSize=function(F){return F.set(y,I)},this.setSize=function(F,it,dt=!0){if(Tt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}y=F,I=it,e.width=Math.floor(F*P),e.height=Math.floor(it*P),dt===!0&&(e.style.width=F+"px",e.style.height=it+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,F,it)},this.getDrawingBufferSize=function(F){return F.set(y*P,I*P).floor()},this.setDrawingBufferSize=function(F,it,dt){y=F,I=it,P=dt,e.width=Math.floor(F*dt),e.height=Math.floor(it*dt),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,F,it)},this.setEffects=function(F){if(x===Cn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let it=0;it<F.length;it++)if(F[it].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(B)},this.getViewport=function(F){return F.copy(L)},this.setViewport=function(F,it,dt,ct){F.isVector4?L.set(F.x,F.y,F.z,F.w):L.set(F,it,dt,ct),At.viewport(B.copy(L).multiplyScalar(Vt()).round())},this.getScissor=function(F){return F.copy(v)},this.setScissor=function(F,it,dt,ct){F.isVector4?v.set(F.x,F.y,F.z,F.w):v.set(F,it,dt,ct),At.scissor(k.copy(v).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return w},this.setScissorTest=function(F){At.setScissorTest(w=F)},this.setOpaqueSort=function(F){U=F},this.setTransparentSort=function(F){N=F},this.getClearColor=function(F){return F.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(F=!0,it=!0,dt=!0){let ct=0;if(F){let ut=!1;if(ht!==null){let Pt=ht.texture.format;ut=m.has(Pt)}if(ut){let Pt=ht.texture.type,zt=g.has(Pt),It=Bt.getClearColor(),Ft=Bt.getClearAlpha(),qt=It.r,jt=It.g,de=It.b;zt?(b[0]=qt,b[1]=jt,b[2]=de,b[3]=Ft,et.clearBufferuiv(et.COLOR,0,b)):(C[0]=qt,C[1]=jt,C[2]=de,C[3]=Ft,et.clearBufferiv(et.COLOR,0,C))}else ct|=et.COLOR_BUFFER_BIT}it&&(ct|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(ct|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&et.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),nt=F},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),H!==null&&H.dispose(),Bt.dispose(),Rt.dispose(),mt.dispose(),te.dispose(),Jt.dispose(),W.dispose(),St.dispose(),lt.dispose(),Lt.dispose(),Nt.dispose(),_t.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",$h),Tt.removeEventListener("sessionend",Qh),as.stop()};function re(F){F.preventDefault(),qr("WebGLRenderer: Context Lost."),Q=!0}function Wt(){qr("WebGLRenderer: Context Restored."),Q=!1;let F=Ge.autoReset,it=Ct.enabled,dt=Ct.autoUpdate,ct=Ct.needsUpdate,ut=Ct.type;$t(),Ge.autoReset=F,Ct.enabled=it,Ct.autoUpdate=dt,Ct.needsUpdate=ct,Ct.type=ut}function Dt(F){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ae(F){let it=F.target;it.removeEventListener("dispose",ae),Xe(it)}function Xe(F){Xn(F),Jt.remove(F)}function Xn(F){let it=Jt.get(F).programs;it!==void 0&&(it.forEach(function(dt){_t.releaseProgram(dt)}),(F.isShaderMaterial||F.isNodeMaterial)&&_t.releaseShaderCache(F))}this.renderBufferDirect=function(F,it,dt,ct,ut,Pt){it===null&&(it=yt);let zt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,It=sd(F,it,dt,ct,ut);At.setMaterial(ct,zt);let Ft=dt.index,qt=1;if(ct.wireframe===!0){if(Ft=lt.getWireframeAttribute(dt),Ft===void 0)return;qt=2}let jt=dt.drawRange,de=dt.attributes.position,kt=jt.start*qt,ue=(jt.start+jt.count)*qt;Pt!==null&&(kt=Math.max(kt,Pt.start*qt),ue=Math.min(ue,(Pt.start+Pt.count)*qt)),Ft!==null?(kt=Math.max(kt,0),ue=Math.min(ue,Ft.count)):de!=null&&(kt=Math.max(kt,0),ue=Math.min(ue,de.count));let Ve=ue-kt;if(Ve<0||Ve===1/0)return;Lt.setup(ut,ct,It,dt,Ft);let Re,we=pt;if(Ft!==null&&(Re=D.get(Ft),we=bt,we.setIndex(Re)),ut.isMesh)ct.wireframe===!0?(At.setLineWidth(ct.wireframeLinewidth*Vt()),we.setMode(et.LINES)):we.setMode(et.TRIANGLES);else if(ut.isLine){let un=ct.linewidth;un===void 0&&(un=1),At.setLineWidth(un*Vt()),ut.isLineSegments?we.setMode(et.LINES):ut.isLineLoop?we.setMode(et.LINE_LOOP):we.setMode(et.LINE_STRIP)}else ut.isPoints?we.setMode(et.POINTS):ut.isSprite&&we.setMode(et.TRIANGLES);if(ut.isBatchedMesh)if(se.get("WEBGL_multi_draw"))we.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let un=ut._multiDrawStarts,Gt=ut._multiDrawCounts,yn=ut._multiDrawCount,be=Ft?D.get(Ft).bytesPerElement:1,ls=Jt.get(ct).currentProgram.getUniforms();for(let fn=0;fn<yn;fn++)ls.setValue(et,"_gl_DrawID",fn),we.render(un[fn]/be,Gt[fn])}else if(ut.isInstancedMesh)we.renderInstances(kt,Ve,ut.count);else if(dt.isInstancedBufferGeometry){let un=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Gt=Math.min(dt.instanceCount,un);we.renderInstances(kt,Ve,Gt)}else we.render(kt,Ve)};function Kh(F,it,dt,ct){nt!==null&&F.isNodeMaterial&&nt.setObject(ct,F),G===!0&&gt.setState(F,dt,!1),F.transparent===!0&&F.side===Se&&F.forceSinglePass===!1?(F.side=ln,F.needsUpdate=!0,Rr(F,it,ct),F.side=Vn,F.needsUpdate=!0,Rr(F,it,ct),F.side=Se):Rr(F,it,ct)}this.compile=function(F,it,dt=null){dt===null&&(dt=F),nt!==null&&nt.renderStart(F,it,dt),E=mt.get(dt),E.init(it),A.push(E),dt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(it.layers)&&(E.pushLight(ut),ut.castShadow&&E.pushShadow(ut))}),F!==dt&&F.traverseVisible(function(ut){ut.isLight&&ut.layers.test(it.layers)&&(E.pushLight(ut),ut.castShadow&&E.pushShadow(ut))}),E.setupLights(),nt!==null&&nt.updateLights(E.state.lightsArray),$=this.localClippingEnabled,G=gt.init(this.clippingPlanes,$),G===!0&&gt.setGlobalState(this.clippingPlanes,it),nt!==null&&Ct.render(E.state.shadowsArray,dt,it);let ct=new Set;return F.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Pt=ut.material;if(Pt)if(Array.isArray(Pt))for(let zt=0;zt<Pt.length;zt++){let It=Pt[zt];Kh(It,dt,it,ut),ct.add(It)}else Kh(Pt,dt,it,ut),ct.add(Pt)}),E=A.pop(),nt!==null&&nt.renderEnd(),ct},this.compileAsync=function(F,it,dt=null){let ct=this.compile(F,it,dt);return new Promise(ut=>{function Pt(){if(ct.forEach(function(zt){let Ft=Jt.get(zt).currentProgram;(Ft===void 0||Ft.isReady())&&ct.delete(zt)}),ct.size===0){ut(F);return}setTimeout(Pt,10)}se.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let cc=null;function nd(F){cc&&cc(F)}function $h(){as.stop()}function Qh(){as.start()}let as=new o0;as.setAnimationLoop(nd),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(F){cc=F,Tt.setAnimationLoop(F),F===null?as.stop():as.start()},Tt.addEventListener("sessionstart",$h),Tt.addEventListener("sessionend",Qh),this.render=function(F,it){if(it!==void 0&&it.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;nt!==null&&nt.renderStart(F,it);let dt=Tt.enabled===!0&&Tt.isPresenting===!0,ct=H!==null&&(ht===null||dt)&&H.begin(z,ht);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(it),it=Tt.getCamera()),F.isScene===!0&&F.onBeforeRender(z,F,it,ht),E=mt.get(F,A.length),E.init(it),E.state.textureUnits=te.getTextureUnits(),A.push(E),Z.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?M.setFromArrayCamera(it):S.setFromProjectionMatrix(Z,Bn,it.reversedDepth),$=this.localClippingEnabled,G=gt.init(this.clippingPlanes,$),T=Rt.get(F,_.length),T.init(),_.push(T),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let zt=z.xr.getDepthSensingMesh();zt!==null&&hc(zt,it,-1/0,z.sortObjects)}hc(F,it,0,z.sortObjects),T.finish(),nt!==null&&nt.updateLights(E.state.lightsArray),z.sortObjects===!0&&T.sort(U,N),vt=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,vt&&Bt.addToRenderList(T,F),this.info.autoReset===!0&&this.info.reset(),G===!0&&gt.beginShadows();let ut=E.state.shadowsArray;if(Ct.render(ut,F,it),G===!0&&gt.endShadows(),(ct&&H.hasRenderPass())===!1){let zt=T.opaque,It=T.transmissive;if(E.setupLights(),it.isArrayCamera){let Ft=it.cameras;if(It.length>0)for(let qt=0,jt=Ft.length;qt<jt;qt++){let de=Ft[qt];tu(zt,It,F,de)}vt&&Bt.render(F);for(let qt=0,jt=Ft.length;qt<jt;qt++){let de=Ft[qt];jh(T,F,de,de.viewport)}}else It.length>0&&tu(zt,It,F,it),vt&&Bt.render(F),jh(T,F,it)}ht!==null&&rt===0&&(te.updateMultisampleRenderTarget(ht),te.updateRenderTargetMipmap(ht)),ct&&H.end(z),F.isScene===!0&&F.onAfterRender(z,F,it),Lt.resetDefaultState(),X=-1,q=null,A.pop(),A.length>0?(E=A[A.length-1],te.setTextureUnits(E.state.textureUnits),G===!0&&gt.setGlobalState(z.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,nt!==null&&nt.renderEnd()};function hc(F,it,dt,ct){if(F.visible===!1)return;if(F.layers.test(it.layers)){if(F.isGroup)dt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(it);else if(F.isLight)E.pushLight(F),F.castShadow&&E.pushShadow(F);else if(F.isSprite){let zt=it.isArrayCamera?M:S;if(!F.frustumCulled||F.intersectsFrustum(zt)){ct&&ft.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Z);let It=St.update(F),Ft=F.material;Ft.visible&&T.push(F,It,Ft,dt,ft.z,null,it)}}else if(F.isMesh||F.isLine||F.isPoints){let zt=it.isArrayCamera?M:S;if(!F.frustumCulled||F.intersectsFrustum(zt)){let It=St.update(F),Ft=F.material;if(ct&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ft.copy(F.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ft.copy(It.boundingSphere.center)),ft.applyMatrix4(F.matrixWorld).applyMatrix4(Z)),Array.isArray(Ft)){let qt=It.groups;for(let jt=0,de=qt.length;jt<de;jt++){let kt=qt[jt],ue=Ft[kt.materialIndex];ue&&ue.visible&&T.push(F,It,ue,dt,ft.z,kt,it)}}else Ft.visible&&T.push(F,It,Ft,dt,ft.z,null,it)}}}let Pt=F.children;for(let zt=0,It=Pt.length;zt<It;zt++)hc(Pt[zt],it,dt,ct)}function jh(F,it,dt,ct){let{opaque:ut,transmissive:Pt,transparent:zt}=F;E.setupLightsView(dt),G===!0&&gt.setGlobalState(z.clippingPlanes,dt),ct&&At.viewport(B.copy(ct)),ut.length>0&&Go(ut,it,dt),Pt.length>0&&Go(Pt,it,dt),zt.length>0&&Go(zt,it,dt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function tu(F,it,dt,ct){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ct.id]===void 0){let kt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ct.id]=new He(1,1,{generateMipmaps:!0,type:kt?je:Cn,minFilter:Ms,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Pt=E.state.transmissionRenderTarget[ct.id],zt=ct.viewport||B;Pt.setSize(zt.z*z.transmissionResolutionScale,zt.w*z.transmissionResolutionScale);let It=z.getRenderTarget(),Ft=z.getActiveCubeFace(),qt=z.getActiveMipmapLevel();z.setRenderTarget(Pt),z.getClearColor(O),V=z.getClearAlpha(),V<1&&z.setClearColor(16777215,.5),z.clear(),vt&&Bt.render(dt);let jt=z.toneMapping;z.toneMapping=mi;let de=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),E.setupLightsView(ct),G===!0&&gt.setGlobalState(z.clippingPlanes,ct),Go(F,dt,ct),te.updateMultisampleRenderTarget(Pt),te.updateRenderTargetMipmap(Pt),se.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ue=0,Ve=it.length;ue<Ve;ue++){let Re=it[ue],{object:we,geometry:un,material:Gt,group:yn}=Re;if(Gt.side===Se&&we.layers.test(ct.layers)){let be=Gt.side;Gt.side=ln,Gt.needsUpdate=!0,eu(we,dt,ct,un,Gt,yn),Gt.side=be,Gt.needsUpdate=!0,kt=!0}}kt===!0&&(te.updateMultisampleRenderTarget(Pt),te.updateRenderTargetMipmap(Pt))}z.setRenderTarget(It,Ft,qt),z.setClearColor(O,V),de!==void 0&&(ct.viewport=de),z.toneMapping=jt}function Go(F,it,dt){let ct=it.isScene===!0?it.overrideMaterial:null;for(let ut=0,Pt=F.length;ut<Pt;ut++){let zt=F[ut],{object:It,geometry:Ft,group:qt}=zt,jt=zt.material;jt.allowOverride===!0&&ct!==null&&(jt=ct),It.layers.test(dt.layers)&&eu(It,it,dt,Ft,jt,qt)}}function eu(F,it,dt,ct,ut,Pt){nt!==null&&ut.isNodeMaterial&&nt.setObject(F,ut),F.onBeforeRender(z,it,dt,ct,ut,Pt),F.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ut.onBeforeRender(z,it,dt,ct,F,Pt),ut.transparent===!0&&ut.side===Se&&ut.forceSinglePass===!1?(ut.side=ln,ut.needsUpdate=!0,z.renderBufferDirect(dt,it,ct,ut,F,Pt),ut.side=Vn,ut.needsUpdate=!0,z.renderBufferDirect(dt,it,ct,ut,F,Pt),ut.side=Se):z.renderBufferDirect(dt,it,ct,ut,F,Pt),F.onAfterRender(z,it,dt,ct,ut,Pt)}function nu(F){let it=0;for(let dt of F)dt.texture!==null&&it++;return it}function Rr(F,it,dt){it.isScene!==!0&&(it=yt);let ct=Jt.get(F),ut=E.state.lights,Pt=E.state.shadowsArray,zt=ut.state.version,It=_t.getParameters(F,ut.state,Pt,it,dt,E.state.lightProbeGridArray),Ft=_t.getProgramCacheKey(It),qt=ct.programs;ct.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?it.environment:null,ct.fog=it.fog;let jt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;ct.envMap=W.get(F.envMap||ct.environment,jt),ct.envMapRotation=ct.environment!==null&&F.envMap===null?it.environmentRotation:F.envMapRotation,qt===void 0&&(F.addEventListener("dispose",ae),qt=new Map,ct.programs=qt,ct.programVariants=new Map);let de=qt.get(Ft);if(de!==void 0){if(ct.currentProgram===de&&ct.lightsStateVersion===zt)return su(F,It),de}else It.uniforms=_t.getUniforms(F),nt!==null&&F.isNodeMaterial&&nt.build(F,dt,It),F.onBeforeCompile(It,z),de=_t.acquireProgram(It,Ft),qt.set(Ft,de),ct.uniforms=It.uniforms;let kt=ct.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(kt.clippingPlanes=gt.uniform),su(F,It),ct.needsLights=od(F),ct.lightsStateVersion=zt,ct.needsLights&&(kt.ambientLightColor.value=ut.state.ambient,kt.sunLights.value=ut.state.sun,kt.sunLightShadows.value=ut.state.sunShadow,kt.directionalLights.value=ut.state.directional,kt.directionalLightShadows.value=ut.state.directionalShadow,kt.spotLights.value=ut.state.spot,kt.spotLightShadows.value=ut.state.spotShadow,kt.rectAreaLights.value=ut.state.rectArea,kt.ltc_1.value=ut.state.rectAreaLTC1,kt.ltc_2.value=ut.state.rectAreaLTC2,kt.pointLights.value=ut.state.point,kt.pointLightShadows.value=ut.state.pointShadow,kt.hemisphereLights.value=ut.state.hemi,kt.sunShadowMatrix.value=ut.state.sunShadowMatrix,kt.sunShadowCascade.value=ut.state.sunShadowCascade,kt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,kt.spotLightMatrix.value=ut.state.spotLightMatrix,kt.spotLightMap.value=ut.state.spotLightMap,kt.pointShadowMatrix.value=ut.state.pointShadowMatrix),ct.numLightProbeGrids=nu(E.state.lightProbeGridArray),ct.currentProgram=de,ct.uniformsList=null,de}function id(F,it,dt,ct,ut){let Pt=Jt.get(F),zt=Pt.currentProgram.id+","+ct+","+ut,It=Pt.programVariants.get(zt);return It===void 0?(It=Rr(F,it,dt),Pt.programVariants.set(zt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=ct,Pt.toneMapping=ut),It}function iu(F){if(F.uniformsList===null){let it=F.currentProgram.getUniforms();F.uniformsList=dr.seqWithValue(it.seq,F.uniforms)}return F.uniformsList}function su(F,it){let dt=Jt.get(F);dt.outputColorSpace=it.outputColorSpace,dt.batching=it.batching,dt.batchingColor=it.batchingColor,dt.instancing=it.instancing,dt.instancingColor=it.instancingColor,dt.instancingMorph=it.instancingMorph,dt.skinning=it.skinning,dt.morphTargets=it.morphTargets,dt.morphNormals=it.morphNormals,dt.morphColors=it.morphColors,dt.morphTargetsCount=it.morphTargetsCount,dt.numClippingPlanes=it.numClippingPlanes,dt.numIntersection=it.numClipIntersection,dt.vertexAlphas=it.vertexAlphas,dt.vertexTangents=it.vertexTangents,dt.toneMapping=it.toneMapping}function sd(F,it,dt,ct,ut){it.isScene!==!0&&(it=yt),te.resetTextureUnits();let Pt=it.fog,zt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?it.environment:null,It=ht===null?z.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:fe.workingColorSpace,Ft=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,qt=W.get(ct.envMap||zt,Ft),jt=ct.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,de=!!dt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),kt=!!dt.morphAttributes.position,ue=!!dt.morphAttributes.normal,Ve=!!dt.morphAttributes.color,Re=mi;ct.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Re=z.toneMapping);let we=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,un=we!==void 0?we.length:0,Gt=Jt.get(ct),yn=E.state.lights;if(G===!0&&($===!0||F!==q)){let Pe=F===q&&ct.id===X;gt.setState(ct,F,Pe)}let be=!1,ls=!1;ct.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==yn.state.version||ut.isBatchedMesh&&Gt.batching===!1||!ut.isBatchedMesh&&Gt.batching===!0||ut.isBatchedMesh&&Gt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Gt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Gt.instancing===!1||!ut.isInstancedMesh&&Gt.instancing===!0||ut.isSkinnedMesh&&Gt.skinning===!1||!ut.isSkinnedMesh&&Gt.skinning===!0||ut.isInstancedMesh&&Gt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Gt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Gt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Gt.instancingMorph===!1&&ut.morphTexture!==null||Gt.envMap!==qt||ct.fog===!0&&Gt.fog!==Pt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==gt.numPlanes||Gt.numIntersection!==gt.numIntersection)||Gt.vertexAlphas!==jt||Gt.vertexTangents!==de||Gt.morphTargets!==kt||Gt.morphNormals!==ue||Gt.morphColors!==Ve||Gt.morphTargetsCount!==un||Gt.numLightProbeGrids!==nu(E.state.lightProbeGridArray)?be=!0:(Gt.outputColorSpace!==It||Gt.toneMapping!==Re)&&(ls=!0):(be=!0,Gt.__version=ct.version);let fn=Gt.currentProgram;(be===!0||ls===!0)&&(fn=ls===!0?id(ct,it,ut,It,Re):Rr(ct,it,ut),nt&&ct.isNodeMaterial&&nt.onUpdateProgram(ct,fn,Gt));let Vo=!1,zi=!1,cs=!1,xe=fn.getUniforms(),rn=Gt.uniforms;if(At.useProgram(fn.program)&&(Vo=!0,zi=!0,cs=!0),ct.id!==X&&(X=ct.id,zi=!0),Vo||q!==F){At.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),xe.setValue(et,"projectionMatrix",F.projectionMatrix),xe.setValue(et,"viewMatrix",F.matrixWorldInverse);let $e=xe.map.cameraPosition;$e!==void 0&&$e.setValue(et,at.setFromMatrixPosition(F.matrixWorld)),me.logarithmicDepthBuffer&&xe.setValue(et,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&xe.setValue(et,"isOrthographic",F.isOrthographicCamera===!0),q!==F&&(q=F,zi=!0,cs=!0)}if(Gt.needsLights&&(yn.state.sunShadowMap.length>0&&xe.setValue(et,"sunShadowMap",yn.state.sunShadowMap,te),yn.state.directionalShadowMap.length>0&&xe.setValue(et,"directionalShadowMap",yn.state.directionalShadowMap,te),yn.state.spotShadowMap.length>0&&xe.setValue(et,"spotShadowMap",yn.state.spotShadowMap,te),yn.state.pointShadowMap.length>0&&xe.setValue(et,"pointShadowMap",yn.state.pointShadowMap,te)),ut.isSkinnedMesh){xe.setOptional(et,ut,"bindMatrix"),xe.setOptional(et,ut,"bindMatrixInverse");let Pe=ut.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),xe.setValue(et,"boneTexture",Pe.boneTexture,te))}ut.isBatchedMesh&&(xe.setOptional(et,ut,"batchingTexture"),xe.setValue(et,"batchingTexture",ut._matricesTexture,te),xe.setOptional(et,ut,"batchingIdTexture"),xe.setValue(et,"batchingIdTexture",ut._indirectTexture,te),xe.setOptional(et,ut,"batchingColorTexture"),ut._colorsTexture!==null&&xe.setValue(et,"batchingColorTexture",ut._colorsTexture,te));let qn=dt.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&j.update(ut,dt,fn),(zi||Gt.receiveShadow!==ut.receiveShadow)&&(Gt.receiveShadow=ut.receiveShadow,xe.setValue(et,"receiveShadow",ut.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&it.environment!==null&&(rn.envMapIntensity.value=it.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=ux()),zi){if(xe.setValue(et,"toneMappingExposure",z.toneMappingExposure),Gt.needsLights&&rd(rn,cs),Pt&&ct.fog===!0&&Et.refreshFogUniforms(rn,Pt),Et.refreshMaterialUniforms(rn,ct,P,I,E.state.transmissionRenderTarget[F.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Pe=R,$e=0;for(let ai of E.state.lightProbeGridArray)ai.texture!==null&&(Pe.textures[$e]=ai.texture,Pe.min[$e]=ai.boundingBox.min,Pe.max[$e]=ai.boundingBox.max,Pe.resolution[$e]=ai.resolution,Pe.intensity[$e]=ai.intensity,$e++);for(let ai in Pe)Pe[ai].length=$e;rn.probesSH.value=Pe.textures,rn.probesMin.value=Pe.min,rn.probesMax.value=Pe.max,rn.probesResolution.value=Pe.resolution,rn.probesIntensity.value=Pe.intensity}dr.upload(et,iu(Gt),rn,te)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(dr.upload(et,iu(Gt),rn,te),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&xe.setValue(et,"center",ut.center),xe.setValue(et,"modelViewMatrix",ut.modelViewMatrix),xe.setValue(et,"normalMatrix",ut.normalMatrix),xe.setValue(et,"modelMatrix",ut.matrixWorld),ct.uniformsGroups!==void 0){let Pe=ct.uniformsGroups;for(let $e=0,ai=Pe.length;$e<ai;$e++){let ou=Pe[$e];Nt.update(ou,fn),Nt.bind(ou,fn)}}return fn}function rd(F,it){F.ambientLightColor.needsUpdate=it,F.sunLights.needsUpdate=it,F.sunLightShadows.needsUpdate=it,F.directionalLights.needsUpdate=it,F.directionalLightShadows.needsUpdate=it,F.pointLights.needsUpdate=it,F.pointLightShadows.needsUpdate=it,F.spotLights.needsUpdate=it,F.spotLightShadows.needsUpdate=it,F.rectAreaLights.needsUpdate=it,F.hemisphereLights.needsUpdate=it}function od(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return rt},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(F,it,dt){let ct=Jt.get(F);ct.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Jt.get(F.texture).__webglTexture=it,Jt.get(F.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:dt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,it){let dt=Jt.get(F);dt.__webglFramebuffer=it,dt.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(F,it=0,dt=0){ht=F,st=it,rt=dt;let ct=null,ut=!1,Pt=!1;if(F){let It=Jt.get(F);if(It.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(et.FRAMEBUFFER,It.__webglFramebuffer),B.copy(F.viewport),k.copy(F.scissor),J=F.scissorTest,At.viewport(B),At.scissor(k),At.setScissorTest(J),X=-1;return}else if(It.__webglFramebuffer===void 0)te.setupRenderTarget(F);else if(It.__hasExternalTextures)te.rebindTextures(F,Jt.get(F.texture).__webglTexture,Jt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let jt=F.depthTexture;if(It.__boundDepthTexture!==jt){if(jt!==null&&Jt.has(jt)&&(F.width!==jt.image.width||F.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(F)}}let Ft=F.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Pt=!0);let qt=Jt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(qt[it])?ct=qt[it][dt]:ct=qt[it],ut=!0):F.samples>0&&te.useMultisampledRTT(F)===!1?ct=Jt.get(F).__webglMultisampledFramebuffer:Array.isArray(qt)?ct=qt[dt]:ct=qt,B.copy(F.viewport),k.copy(F.scissor),J=F.scissorTest}else B.copy(L).multiplyScalar(P).round(),k.copy(v).multiplyScalar(P).round(),J=w;if(dt!==0&&(ct=K),At.bindFramebuffer(et.FRAMEBUFFER,ct)&&At.drawBuffers(F,ct),At.viewport(B),At.scissor(k),At.setScissorTest(J),ut){let It=Jt.get(F.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+it,It.__webglTexture,dt)}else if(Pt){let It=it;for(let Ft=0;Ft<F.textures.length;Ft++){let qt=Jt.get(F.textures[Ft]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+Ft,qt.__webglTexture,dt,It)}}else if(F!==null&&dt!==0){let It=Jt.get(F.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,It.__webglTexture,dt)}X=-1};function ru(F){let it=Jt.get(F);return(it.__readFormat!==F.format||it.__readType!==F.type)&&(it.__readFormat=F.format,it.__readType=F.type,it.__formatReadable=me.textureFormatReadable(F.format),it.__typeReadable=me.textureTypeReadable(F.type)),it}this.readRenderTargetPixels=function(F,it,dt,ct,ut,Pt,zt,It=0){if(!(F&&F.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Jt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let qt=At.getBoundFramebuffer(et.READ_FRAMEBUFFER);At.bindFramebuffer(et.READ_FRAMEBUFFER,Ft);try{let jt=F.textures[It],de=jt.format,kt=jt.type;F.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+It);let ue=ru(jt);if(ue.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=F.width-ct&&dt>=0&&dt<=F.height-ut&&et.readPixels(it,dt,ct,ut,wt.convert(de),wt.convert(kt),Pt)}finally{At.bindFramebuffer(et.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(F,it,dt,ct,ut,Pt,zt,It=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Jt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(it>=0&&it<=F.width-ct&&dt>=0&&dt<=F.height-ut){let qt=At.getBoundFramebuffer(et.READ_FRAMEBUFFER);At.bindFramebuffer(et.READ_FRAMEBUFFER,Ft);let jt=F.textures[It],de=jt.format,kt=jt.type;F.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+It);let ue=ru(jt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Ve),et.bufferData(et.PIXEL_PACK_BUFFER,Pt.byteLength,et.STREAM_READ),et.readPixels(it,dt,ct,ut,wt.convert(de),wt.convert(kt),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(et.READ_FRAMEBUFFER,qt);let Re=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Ef(et,Re,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Ve),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,Pt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(Ve),et.deleteSync(Re),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,it=null,dt=0){let ct=Math.pow(2,-dt),ut=Math.floor(F.image.width*ct),Pt=Math.floor(F.image.height*ct),zt=it!==null?it.x:0,It=it!==null?it.y:0;te.setTexture2D(F,0),At.activeTexture(et.TEXTURE0),et.copyTexSubImage2D(et.TEXTURE_2D,dt,0,0,zt,It,ut,Pt),At.unbindTexture()},this.copyTextureToTexture=function(F,it,dt=null,ct=null,ut=0,Pt=0){let zt,It,Ft,qt,jt,de,kt,ue,Ve,Re=F.isCompressedTexture?F.mipmaps[Pt]:F.image;if(dt!==null)zt=dt.max.x-dt.min.x,It=dt.max.y-dt.min.y,Ft=dt.isBox3?dt.max.z-dt.min.z:1,qt=dt.min.x,jt=dt.min.y,de=dt.isBox3?dt.min.z:0;else{let xe=Math.pow(2,-ut);zt=Math.floor(F.width*xe),It=Math.floor(F.height*xe),F.isDataArrayTexture?Ft=Re.depth:F.isData3DTexture?Ft=Math.floor(Re.depth*xe):Ft=1,qt=0,jt=0,de=0}ct!==null?(kt=ct.x,ue=ct.y,Ve=ct.z):(kt=0,ue=0,Ve=0);let we=wt.convert(it.format),un=wt.convert(it.type),Gt;it.isData3DTexture?(te.setTexture3D(it,0),Gt=et.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(te.setTexture2DArray(it,0),Gt=et.TEXTURE_2D_ARRAY):(te.setTexture2D(it,0),Gt=et.TEXTURE_2D),At.activeTexture(et.TEXTURE0),At.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,it.flipY),At.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),At.pixelStorei(et.UNPACK_ALIGNMENT,it.unpackAlignment);let yn=At.getParameter(et.UNPACK_ROW_LENGTH),be=At.getParameter(et.UNPACK_IMAGE_HEIGHT),ls=At.getParameter(et.UNPACK_SKIP_PIXELS),fn=At.getParameter(et.UNPACK_SKIP_ROWS),Vo=At.getParameter(et.UNPACK_SKIP_IMAGES);At.pixelStorei(et.UNPACK_ROW_LENGTH,Re.width),At.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Re.height),At.pixelStorei(et.UNPACK_SKIP_PIXELS,qt),At.pixelStorei(et.UNPACK_SKIP_ROWS,jt),At.pixelStorei(et.UNPACK_SKIP_IMAGES,de);let zi=F.isDataArrayTexture||F.isData3DTexture,cs=it.isDataArrayTexture||it.isData3DTexture;if(F.isDepthTexture){let xe=Jt.get(F),rn=Jt.get(it),qn=Jt.get(xe.__renderTarget),Pe=Jt.get(rn.__renderTarget);At.bindFramebuffer(et.READ_FRAMEBUFFER,qn.__webglFramebuffer),At.bindFramebuffer(et.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let $e=0;$e<Ft;$e++)zi&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Jt.get(F).__webglTexture,ut,de+$e),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Jt.get(it).__webglTexture,Pt,Ve+$e)),et.blitFramebuffer(qt,jt,qt+zt,jt+It,kt,ue,kt+zt,ue+It,et.DEPTH_BUFFER_BIT,et.NEAREST);At.bindFramebuffer(et.READ_FRAMEBUFFER,null),At.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ut!==0||F.isRenderTargetTexture||Jt.has(F)){let xe=Jt.get(F),rn=Jt.get(it);At.bindFramebuffer(et.READ_FRAMEBUFFER,tt),At.bindFramebuffer(et.DRAW_FRAMEBUFFER,ot);for(let qn=0;qn<Ft;qn++)zi?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,xe.__webglTexture,ut,de+qn):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,xe.__webglTexture,ut),cs?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,rn.__webglTexture,Pt,Ve+qn):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,rn.__webglTexture,Pt),ut!==0?et.blitFramebuffer(qt,jt,qt+zt,jt+It,kt,ue,kt+zt,ue+It,et.COLOR_BUFFER_BIT,et.NEAREST):cs?et.copyTexSubImage3D(Gt,Pt,kt,ue,Ve+qn,qt,jt,zt,It):et.copyTexSubImage2D(Gt,Pt,kt,ue,qt,jt,zt,It);At.bindFramebuffer(et.READ_FRAMEBUFFER,null),At.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else cs?F.isDataTexture||F.isData3DTexture?et.texSubImage3D(Gt,Pt,kt,ue,Ve,zt,It,Ft,we,un,Re.data):it.isCompressedArrayTexture?et.compressedTexSubImage3D(Gt,Pt,kt,ue,Ve,Re.width,Re.height,Ft,we,Re.data):et.texSubImage3D(Gt,Pt,kt,ue,Ve,zt,It,Ft,we,un,Re):F.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,Pt,kt,ue,zt,It,we,un,Re.data):F.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,Pt,kt,ue,Re.width,Re.height,we,Re.data):et.texSubImage2D(et.TEXTURE_2D,Pt,kt,ue,zt,It,we,un,Re);At.pixelStorei(et.UNPACK_ROW_LENGTH,yn),At.pixelStorei(et.UNPACK_IMAGE_HEIGHT,be),At.pixelStorei(et.UNPACK_SKIP_PIXELS,ls),At.pixelStorei(et.UNPACK_SKIP_ROWS,fn),At.pixelStorei(et.UNPACK_SKIP_IMAGES,Vo),Pt===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&et.generateMipmap(Gt),At.unbindTexture()},this.initRenderTarget=function(F){Jt.get(F).__webglFramebuffer===void 0&&te.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?te.setTextureCube(F,0):F.isData3DTexture?te.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?te.setTexture2DArray(F,0):te.setTexture2D(F,0),At.unbindTexture()},this.resetState=function(){st=0,rt=0,ht=null,At.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var _r={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},fx=new _s(-1,1,1,-1,0,1),Lh=class extends ve{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},dx=new Lh,ts=class{constructor(t){this._mesh=new ie(dx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,fx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Yl=class extends Un{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ui.clone(t.uniforms),this.material=new Ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ts(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Uo=class extends Un{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Zl=class extends Un{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Jl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new xt);this._width=n.width,this._height=n.height,e=new He(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yl(_r),this.copyPass.material.blending=Li,this.timer=new go}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Uo!==void 0&&(o instanceof Uo?n=!0:o instanceof Zl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Kl=class extends Un{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Yt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var _0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var xr=class i extends Un{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new xt(t.x,t.y):new xt(256,256),this.clearColor=new Yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new He(r,o,{type:je,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new He(r,o,{type:je,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new He(r,o,{type:je,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=_0;this.highPassUniforms=Ui.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ke({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new xt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ui.clone(_r.uniforms),this.blendMaterial=new Ke({uniforms:this.copyUniforms,vertexShader:_r.vertexShader,fragmentShader:_r.fragmentShader,premultipliedAlpha:!0,blending:Ni,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Yt,this._oldClearAlpha=1,this._basic=new Ln,this._fsQuad=new ts(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ke({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new xt(.5,.5)},direction:{value:new xt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};xr.BlurDirectionX=new xt(1,0);xr.BlurDirectionY=new xt(0,1);var Fo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var $l=class extends Un{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ui.clone(Fo.uniforms),this.material=new ar({name:Fo.name,uniforms:this.uniforms,vertexShader:Fo.vertexShader,fragmentShader:Fo.fragmentShader}),this._fsQuad=new ts(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ys?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===So?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Oo=new Y;function kn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Oo.copy(t),Oo[n]=0,Oo.normalize();let c=.5*o/(o+a),h=1-Oo.angleTo(i)/l;return Math.sign(Oo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var vr=class i extends Ye{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new Y,c=new Y,h=new Y(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new Y,m=.5/o;for(let g=0,b=0;g<d.length;g+=3,b+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[b+0]=kn(x,c,"z","y",r,n),f[b+1]=1-kn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[b+0]=1-kn(x,c,"z","y",r,n),f[b+1]=1-kn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[b+0]=1-kn(x,c,"x","z",r,t),f[b+1]=kn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[b+0]=1-kn(x,c,"x","z",r,t),f[b+1]=1-kn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[b+0]=1-kn(x,c,"x","y",r,t),f[b+1]=1-kn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[b+0]=kn(x,c,"x","y",r,t),f[b+1]=1-kn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function v0(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=x0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let p=x0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function x0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?wn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new gn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var px=new Float64Array(1),_2=new Int32Array(px.buffer);var Nh=(()=>{try{let i=new URLSearchParams(location.search).get("q");if(i==="cao"||i==="nhe")return localStorage.setItem("nt.q",i),i;let t=localStorage.getItem("nt.q");if(t==="cao"||t==="nhe")return t}catch{}return matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"nhe":"cao"})(),Ot=Nh==="nhe";var y0=11,Mt=()=>(y0=y0*16807%2147483647)/2147483647;function Dh(i,t,e,n){let s=new Float32Array(i.length),r=new Float32Array(i.length),o=2*n+1;for(let a=0;a<e;a++){let l=0;for(let c=-n;c<=n;c++)l+=i[a*t+Math.min(t-1,Math.max(0,c))];for(let c=0;c<t;c++)s[a*t+c]=l/o,l+=i[a*t+Math.min(t-1,c+n+1)]-i[a*t+Math.max(0,c-n)]}for(let a=0;a<t;a++){let l=0;for(let c=-n;c<=n;c++)l+=s[Math.min(e-1,Math.max(0,c))*t+a];for(let c=0;c<e;c++)r[c*t+a]=l/o,l+=s[Math.min(e-1,c+n+1)*t+a]-s[Math.max(0,c-n)*t+a]}return r}function sn(i,t,e,n={}){let s=Math.round(i*(Ot?230:380)),r=Math.round(t*(Ot?230:380)),o=s/i,a=document.createElement("canvas");a.width=s,a.height=r;let l=a.getContext("2d",{willReadFrequently:!0});l.fillStyle="#000",l.fillRect(0,0,s,r),l.lineCap=l.lineJoin="round",e(l,s,r,o);let c=l.getImageData(0,0,s,r).data,h=new Float32Array(s*r);for(let _=0;_<s*r;_++)h[_]=c[_*4]/255;let d=Dh(Dh(h,s,r,Ot?2:3),s,r,Ot?1:2),u=Dh(h,s,r,Ot?5:8),f=l.createImageData(s,r),p=l.createImageData(s,r),x=l.createImageData(s,r);for(let _=0;_<s*r;_++){let A=Math.min(1,Math.max(0,(h[_]-.06)*5)),H=Math.max(.35,Math.min(1.15,1+(d[_]-u[_])*1.6)),z=[255*H,196*H,84*H],Q=A<1?1-Math.min(.5,u[_]*.9):1,nt=[112*Q,9*Q,7*Q];for(let K=0;K<3;K++){let tt=Math.min(255,nt[K]*(1-A)+z[K]*A);f.data[_*4+K]=tt,x.data[_*4+K]=tt*(A>.5?.16:.05)}p.data[_*4+1]=255*(.24*(1-A)+.3*A),p.data[_*4+2]=255*.92*A,f.data[_*4+3]=p.data[_*4+3]=x.data[_*4+3]=255}let m=(_,A)=>{let H=document.createElement("canvas");H.width=s,H.height=r,H.getContext("2d").putImageData(_,0,0);let z=new an(H);return A&&(z.colorSpace=Le),z.anisotropy=8,z},g=m(p),b=new Qe({map:m(f,1),roughnessMap:g,metalnessMap:g,roughness:1,metalness:1,emissive:16777215,emissiveMap:m(x,1),clearcoat:.35,clearcoatRoughness:.2,side:Se});if(n.cut){let _=document.createElement("canvas");_.width=s,_.height=r;let A=_.getContext("2d");A.fillStyle="#000",A.fillRect(0,0,s,r),A.fillStyle="#fff",A.beginPath(),n.cut(A,s,r,o),A.fill(),b.alphaMap=new an(_),b.alphaTest=.5}let C=new Ee(i,t,Math.round(i*(Ot?45:110)),Math.round(t*(Ot?45:110))),R=C.attributes.position,T=C.attributes.uv;for(let _=0;_<R.count;_++){let A=Math.min(s-1,Math.floor(T.getX(_)*s)),H=Math.min(r-1,Math.floor((1-T.getY(_))*r));R.setZ(_,d[H*s+A]*(n.depth||.07))}C.computeVertexNormals();let E=new ie(C,b);return E.castShadow=E.receiveShadow=!n.cut,E}var nn=i=>"rgb("+i+","+i+","+i+")";function Ts(i,t,e,n,s,r,o,a=0){i.strokeStyle=nn(o);for(let l=0;l<46;l++){let c=h=>{let d=a+s*h*.19,u=n*(1-h/52);return[t+Math.cos(d)*u,e+Math.sin(d)*u]};i.lineWidth=r*(1-l/56),i.beginPath(),i.moveTo(...c(l)),i.lineTo(...c(l+1)),i.stroke()}}function yr(i,t,e,n,s,r,o){i.save(),i.translate(t,e),i.rotate(n),i.fillStyle=nn(o),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(s*.3,-r,s*.8,-r*.7,s,0),i.bezierCurveTo(s*.8,r*.7,s*.3,r,0,0),i.fill(),i.strokeStyle=nn(Math.round(o*.45)),i.lineWidth=Math.max(1.5,r*.12),i.beginPath(),i.moveTo(s*.15,0),i.lineTo(s*.78,0),i.stroke(),i.restore()}function si(i,t,e,n){for(let s=0;s<12;s++)yr(i,t,e,s*Math.PI/6,n,n*.34,170);for(let s=0;s<8;s++)yr(i,t,e,s*Math.PI/4+.4,n*.66,n*.27,235);i.fillStyle=nn(255),i.beginPath(),i.arc(t,e,n*.2,0,7),i.fill()}function xn(i,t,e,n,s,r,o){let a=n-t,l=s-e,c=Math.hypot(a,l),h=a/c,d=l/c,u=p=>{let x=Math.sin(p*o*Math.PI)*r;return[t+a*p-d*x,e+l*p+h*x]};i.strokeStyle=nn(190),i.lineWidth=r*.3,i.beginPath();for(let p=0;p<=120;p++)i.lineTo(...u(p/120));i.stroke();let f=Math.atan2(d,h);for(let p=0;p<o;p++){let x=(p+.5)/o,[m,g]=u(x),b=p%2?-1:1,C=t+a*x+d*r*b*.55,R=e+l*x-h*r*b*.55;Ts(i,C,R,r*.85,b,r*.34,215,f+b*1.2),yr(i,m,g,f-b*.7,r*1.25,r*.34,165),yr(i,m,g,f+b*2.3,r*1.1,r*.3,140)}}function Uh(i,t,e,n,s,r){let o=Math.hypot(n-t,s-e),a=Math.floor(o/(r*2.6));i.fillStyle=nn(220);for(let l=0;l<=a;l++)i.beginPath(),i.arc(t+(n-t)*l/a,e+(s-e)*l/a,r,0,7),i.fill()}function An(i,t,e,n,s,r){i.strokeStyle=nn(230),i.lineWidth=r*.14,i.strokeRect(t+r*.08,e+r*.08,n-r*.16,s-r*.16),i.strokeRect(t+r*.94,e+r*.94,n-r*1.88,s-r*1.88);let o=Math.max(2,Math.round((n-2*r)/(r*1.5))),a=Math.max(2,Math.round((s-2*r)/(r*1.5)));for(let l of[e+r*.5,e+s-r*.5])xn(i,t+r,l,t+n-r,l,r*.22,o);for(let l of[t+r*.5,t+n-r*.5])xn(i,l,e+r,l,e+s-r,r*.22,a);for(let[l,c]of[[t,e],[t+n-r,e],[t,e+s-r],[t+n-r,e+s-r]])si(i,l+r/2,c+r/2,r*.44)}function Fn(i,t,e,n,s){i.font=s+"px Tho, serif",i.textAlign="center",i.textBaseline="middle",i.strokeStyle=nn(120),i.lineWidth=s*.07,i.strokeText(t,e,n),i.fillStyle=nn(255),i.fillText(t,e,n)}var M0="data:font/woff2;base64,d09GMgABAAAAADMQABIAAAAAWIgAADKvAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGYFkGyAcQgZgP1NUQVQqAINkEQgKgZ5o/VkBNgIkA3QLdAAEIAWEEAcgDAcXJBh0G1FGM6PBxgEAUmyKKColT7L/ywEHh4WV48JjUZqgEtvWfjsI1U5VVejgG7u6x+7Vl84+lpVRmQijx/MKGMLKM5sRehbsOIwuc09hyP+vOUJjn+TCE7/W3vzZEzGgVLpYKJswaTTiXkSblki80KhXkXQJ9xme32aPSgklv2I1BmCgEiWYgVGNzphRM2bOuWzX6fo2l3lRLougnff/ZR9ZBgrxp7/Zv35gq+a3hDuCPWriqZhtPi3oXBOJ3PV/17Rncza7lCD9Y3i+E35ywmxCtvbOFnhAuQLmbukAMyCXvf5vOuvLTnlPGj224ZnHXEu/bWkdfcugJNg44DRCSvcFX5OrMnhN0snCtlYcdIjqU0OMBLjnnA2+rzlToL03O9+rAklAoa82sQWSpGz9+LlhaZRKiFFMtqH2P+Zvd5h0dXN08P/TWbYz0oH3QnaAqkMsOqxS3buiTdNIfzSWZ0Yje6X12bL2Yn4PDu0jkoNaX8C5MG2K7sog4eupbtKWiBV1KZoyJsMlEiqa7mryQcZh3n9lPvSoOtBE5R7O+1jM5lW8FlXaKGD0IkWJSIHsCZ2DBD00EhwNbOdqRRHw3nPZhcD7eCX5wPZ5JenA9ntVJcAbmtXVOZCYseZo5RPW+0+EhmUAhK2kEUJ9asCsGyQMyNX5nAyEq/7HhIu/orS4hNXC3AiiZiwPgIVY7GrGjTZA2Iq6oxcHShAwRgybobNmBTGtOm0AqSCqm+qmuqlundw6Ym7a04tqhwK4rfQBTB4nkik8QpBwPBvh6PVujY4wDZD2F0elOmPdAC8QozDQAZ/6A9AWEtgCUdxv1ARfX86rgl0t17AqVW0HCCCBRhLR+IOMlC6skULhBhb6IiwkQhsRGfE1ckWUIupdTHucfTw8/kdCWyJMH65P1hfq+/QTyX+kVKUuT92fXZT9W45LLi7XNNc+1zl3Wf72wswiQXFAsaxkqGRHtXvNg/rY+pT6tPrBBnVDSEts2+525/7niwoHceOVE4GTpSlh9gUJjP5/aadvZu/2w9t3byduy9t6ditjc+fGFxvxGyjr+9eT155Yu2fthrXda5tW81etXlm/Mn1q21TQkvkl9CVg8uPku8mF45Wjx0deLf5j8cvh8eG63k89oZ03O690Xu5c3vFXx/Pm+00LGtGVERUXyp3zT+e9yr3AmbDS9ZhvM6X6oIoIfCzC0R1ZPLpYHYUxTLjJobewAawkz0HKqGCkNQ+QpGQsHGxiWJV4wtyKfvYb/qM9op3Ugecsvrdvyy7JkyKkDIpG3rQmRFmEowi/kqFIu2Y6cwaixlotQdfMbQr4p0crKiHLbrSzIXN3BPdNwIal5n7mLD16defJuUsYWdygVpt1awpeQXGL7GA4NSDC4lEUO1x0kBrhsTJOr89V0gXAkpFCtE71kyraVw+5OPPMklw0KWaFDh17oLSt1OkmtDNmA2h7O13OhElUeKj3BKm7vjbbFlURUTf4J1Vk/Uubdu4UzWatBHR9E58KjespHOx7MDfFCw4UrviofpAXoFEdIHruxS4s/UUDDMQnkReE4WRP4PXdiUsLXC7dTVGKBqvgkdhBazllXoK2lyCHR1IfOErAKICW/SvqQMy3wVFlAIO0vP3peOuXxiWYp26ADGxygohFpYYAeMrrtmq752cJmJlhz8XxnYSk8gKjvozs0Zcldkwp1Fn6v8F506ZFWoyz4p0T3JWPr9Zj7u2RvvVwX0NIlYbnZZ3D/2CNlmC56IYhhxaqFV3ol0HK63vvzJ0dElBpFRqhh540u+JI9v4YvXs9Ir4S2fd/Dq04x0snuid5v8rIt5wSAVdFg9r8o4walhgjekh9cgZZI+1xjZyeNizS9JBmZBhheGR72ndKpevfu9qC/S8aY+aLTJ1zKc6Oox3iPFCp9jcqrQh1bCE5V3X28RPZngEHVKI+x0aDS5UuoaZGg32qZ0rY3WiDJVqvne+aGGhbLjMZKeHIozE7J45jsutuv8OUhN1skitE6iyFks8EqpEC5p/FATrorQY33WYhKYLJPLKhxC/gvt32LtTdUyNZJZOjtwO9uiIdlnTmo3n17AaNMQ1tZ6q6ilSEIUxboIkaOV4Dq0WM4CCakVOxInuVDko0bjlymZK+h/8FsJVaCHLdIZpQlDJPFHpeTXIg/F4VdJFKW2NNxeh8+Xg0tdES79Cq+JW7iqqQsEOoFo2cqC+DCYrhcrjalBrUHAeIbysV6qbbEJ/rlRCCHAg0NTzYMaUWz9tH+6WgaTruNeCkoAGZdNg2Oe8I2D45Nhhpr4w7w8mOmKRS3VR78W5YrcTZ/s3qIIcDNkMBgUVdSIX+mYzEnVdCXpa6lNoJ3tLA7yMgkIO/bmGsm0iKSxCyFf5QOrGOXU5c13ko4DYSqYunSGec6y9CFYiRRJbP44FDDBRloAjjCyiaf0ImrjeFx0AexhRyTzUmdeNaZ4NEF46jVwWtn3LZqrxLaNKL4qi52f3gX1K4l/U5ntW/1c9ASADcPv3YMgwi06nCSKTeJD4gneyOZ8GoGT29hXOb5uM1khWMbNsrr89N/fha0ppMPj+tpKWY1ntrl+PI44fOC7I2nSZIId8vVkgdrpshGfuHNqrCnWkRummInLNuz9dTv6OI+kC1iylHV/weo3FlO6czr66KSeS8PYDCt5bYgH4MVkpfG7vTgsORDidDwkBiftQ1uQ0tFHb09T7EWWXMAZ+GlTECndHw8cA62QaTwSzc9rG7XFZq2feeiB1dk89M2mkV9RWSDMaFxt9VwNnIEUTReugvvHF1hDkjpHfy92sKOcaB13EmhrYFB/ocPuYdrd0Yl6e45+a00Q4+3htrcEChaufRackxBtogzFND6IEHpt/5Z/b27NS/I2zNbtdfAxPZc+O9U+m7BIXJrHZT7WA65nTzGa05lPVlYyJb1O/pr5TL1HT/lyycIWs4+hw+74D2PEE5l2/PHKf6Bdmmtdqz0RPvtLhnygBfI9OKtBuTJ9XJzrAbCA5/tjeZ6S7pvDKMHxxnB7Uyg8oOO5lkfVqpdMQ3Wm2C1KAlt6BzcLqJ112SRFYPTUNIQLnIKgJfkt4Qm6RH2dDgUDZHnG2qKeWIbqOhF28VManwEkAhvdOx1w6lt8EqCSX7b1BVNI7HG71DEu/4vdQMxkLDDgfnGi/Ga3EkDzV5Cg+1vl3XNLSsqXb9/h8sGRL2xXewbNaKD/xXtRNPktkr/Uc9agCVVLHBplYLQIRiEw8gReT5MQtmEJecOHSZvkWVctwdRxd0Fr621NHEzeJJu5n2P1QC5TJS9z5ylXOX/SGf84x55pImNYIVCLNBU2rTdBQKSNJmb5JF29rIo16XA7KZ9ZJmXLg++rgi9VUsIXfc+0ShDJtspEZD7HUEEYm6D5yup4o1XekOL406FuZMEkKCXKktWI9p42CaPJzcTF2E1Dwu/H/mIHOpN8cRxWwsBSnNOIxOqj8CGOoBBwTwGi84J8DfvjwauUaQ9ukHL72iochGLDaYA3+S7WHG53Q/hU//SgeR3Mp03wXZiihzgDAJM36Ek2joNAq4r6ODwvOQl7h5iMT05i31v72+SOTOyUOZWJGZ42xo0RD3plAJ4+GmLImZwnhQq4pzxowvmaEIvqz/pWU31RALV+3vaAAIVfA+D2XX/M24vCkMSzwMFiyh15SdJHhDTuDiQ4VBYBYLBiqEUoAeLZafn96Gc+9TiIFQ4bJ3Cum0kQX8W3OIt8T75RAkoa5VAJ4jP5NfnfyKpe1A2hKrzRUZbcmI9Zq409wZF4lv3Jdb6IXFndx5OUtjEFk9cqQlMCG7igh74Hy5qYtqi88klQfwL1SbCJLJLUztfFu4nbPFjsCgPNhnA7RMU22WJexKWYaOEPEnBMdBsI4sDo07QMZPu980adO/wEnQj5eCglh8TnjXLkezqZTB3K8TL9rEc9vHDNufNbXGUMdecUk2e2CZ1Y0CaQa6KZIQngcRGEd9L5X6wa2Dun7jP2QRfC0NJLKsPRBQ38OSKXaq3UhBc3ifosVWkztn0PdR1fppsMxwNWVBXaa8Kvaq26cNtU/eVcMEeyKG3wCHQK8fwlKtd/4a2BJBuEM6pqWWVvcUdIdlwZ390qCbutYQZlfOwgNpAorkEsSOTnULMsLzkFhkD8QiV3GCyjJ9zSqQkViq9RbYYzzV2CK81bxyMajGVB6LJgobHYsk0cwATo/wBQ0d3VA5AUaCGNgxkCFpfBQ6e3RK79OcG3hDO4RSSzkBbfNKugAHqpw1pStFIVAu1I3a6a6DxWUizD03CSiYN8Mkbx1cAJFAujTGmXtZeTgs934LkyRiyoq3jpKyK8LosSmdIAQz4D7YojBiVAiA6zITztXrg0v4wswzqIJdLQU5fHHqmeSNW3ukbCRODPQ7Ug20flHzxlJY3z4p/clGlXFIyg1jihBUSCNNgHl7W2Iw/XP7kQKQF7F4J1BE9q8hu9cCHaQDGFUBSCCrssaRWGUKvilPLQtX/iHb/9nQZcyMslJgEqMDmmsGQZ2UpMGTQ/Q0BZQfnIn56OgQHEUNco8gmYpM52o5edSmcMo3GgrADJJK7wDnHY8fa8hyfqKBtSchQpIwO7VBTSodFmVtgSAAsnBogZWcePDZBgQpDt/VQ0GycYd1zcF2OO5IJrup93kh+rhObLkACvJZTEKfEv+pnGAswPSpANdrEOy5KR8BL4SgzATLWrGK19ob0pYAxgld2y+IQba2UDDIJDlZkGuPvnzEF7lYNsg/TaaW2JGwAJMqKVpW+QiGMqY+sukVCVXbeLty6FR5BYngKSoroP1B4zkKIZ8qI7eozZ94xYZPR2KcLessnr8yhjjxxJ9Ly4YwKyWSbVsM5zqWxYBnNWBlDeucJN+kXZfJhzpbbwlMZI2F5HO8PBYYDYXJK0yKCW8hn7/YguVJ3MDiLSjqdaGVD6Q2cLEuIiapRcjk8nHwr8gcfZhVi1xN/KAywW/AdlFKj7xUyRCm4/DSP54sSrTi7c0/klPvVa7Q5xavUvMVZxJ+/nVybg7+Qz2V2aqT9e7dGkEKRxPV8KKF3W83b8kV08tvlXAuvZ86r3SNEUaLtMl9LasDOWErecLU2HTRDEJQy8zb7H8uDkw1pKB/l9yFNQ7Kz2em9R73/4J7hTuzSwKtnW/ok0N5tt48LlC603UJLfL7S02xwzpz0gk0O6xpL1C1WfDoE6j7n6Jvh0IzMjTH2TFIVftG3Crqx2iBKYFF1RqaLMclHtL/FIOTZboR4CHrQQPosxwyEFXMotsTb27/xeABWTVG2A4cKEs65gePrljZkyWDyoMRAiTCi+gc+5Iei1BDGyLZ6qy/QqY6Y5mSbaM0pnbPSY2h7/er1TvRRQu8vBNWnywTj+5ism3a1ljp0w7NyyhKVL8aXsz6YqXWMPdDLjZdCXeMMvjAmoZvUNOPl/HYH74reyU56LEotoTpm0DsM643oN7mHXJfDTV0I5qDH9GM2Uak7A2WXCeFccITndLrTactMhltBhDZjSMVQiw0lehzZ/1fnrMen9klEL84sJw02v6D987VA3vOxzhKJO75LsXdc6uFL6sj7vYC4sjahZNyE9W2fTbvRGv7mtUflF3rmYhPnl0n2fMS2OxkPu/g1RAKnHoEWftjCJWe5//ouvLd73wvLYjlhVERXs8S95lTmzSr3BUF4Om3lBKLCr16Q+1eE9wvS1gubtZ2d8SoUrDJyHDDKehNK3vm+dS8p3rQmR8XnHvc8zHlS9xeT2W9s+29Z4EoSwnERWTun/V3EFMc8wo3tLQEu09sD98sPQnYmVwfX6pDXt76Ba069/HB4E0Bp6jphR6Me881SKswU26hQCWAR5GSRZaypXsD8HRjjamMM53iQDI3kSk2xsy4hRAeMYfp40aDQVKqPlw/xmxkJjpviuXAColVnKrMKyvBuT0YCwl7keG28hTYO3zLnPmJkGs4BEx33NFlvG7v7+YSdkfz6cNk3Lxi0cTcP38HJoLVg8+Fr8DthNsHPWIsnUqal4a5b9jh2mDZF64fwTIwHMJGmo5q2rJyXVz+R/VOPHzoMIFhGpdEj07yOR3tDs/ZjExyXpncPp1eZeoT4pxRImwxHgCYhcYJzKxAuzCscstrF4iZaBNdERf4e1Aq2LPypbmEPdax9RAZNy8vHhelHI/0TqAamvNudb6zTrcpPuQ0ijPB+hIP0AMppkND6+IKsAk7cYjxS8Zik2k/D85kuX3tXo9Kddqo753Oqzb3CeVnVom6jMfAzTIzyOy/KbxE3ZYp9HvbiRwsZrNcSduEAXNrUXtkttLnUV0V0vlKOS4QS3eIpDxdn/QG+gu99jF0K4qb5R0C/D/T+Ky/ROsHsCaYD4QD9HCaxdDKdXHLOAoeHt61GW8CKVNosenepyNdz0hXoBO8xvKq1kVVM33LPJo6RRvAOar1N4ydojdk6/czlR/b3DHfaOFwho+vn994Kv0txk7eFTz97Qy+3+ywNmri4307L4bg5z2II75zJdjLNCHSJYjLNjzYdMXSkfw/AjaFCKG1UOFWSAIBt12hOm1dwZUPyH7SrHEHL7z6opYphA0dPYG1I0ZYniSSkDl8psHoAXLZr4q8Ybt9whTIQbe9oS002svWCskhU2HpyP2MjYLJtK7pqgq36WytYaVkJ/MU7Gb1zcnLi1y/zSpQmbrwl4S13IBllkHH+4Ao8sK47IKcvM5kL/kwKh4ORRJn7DbxBwVsHKIb+X7Y3sxzBff7b3Dng6Ncwhk2XAHc3CvhOeD2HFMq4fSpCafc7L+5s2J1e8q3rBopEXaHK6o2hx12P5a2xmeJt6sqpDFVjaOXoaQcX+7SgGbMXS9OcO156DxwO9ntwAG7ovhy4iA9JnVlYzTvVoJnJXEFPU4Ws04NdKaJuEML9wcQnqM2qODB5lsPF4XvsYRUnxgHQFNDpIT1ryGhbRYMGqJo8mHDd+s3YGDmIMM+bxVozI38wLoZVhwgDZCCDkM/oDW7A1QdmQLntyfN5X1MDi3tP3RUi5kxyxdM+myEZkDOYPLYLqR7qCl0xVv3tBx3mWYxomP/zfrmDoXFbKxdubIv16NOKytfE7XLeyc59M4nsGfVezcJJ8Gwgb0RjCzYxcN8IiAN6XlT4JxS3l/sKsM+MN52FjqLyp0xw+SYKy//f3dxhf/FIl2DLUGnba7NeQ+KH0s5F2IyZlbm/rmXhD1idWC812kDtEF+QwQWCVVQ0CzaIwyibyXgxdLGJAHh+lbEgiAGO9pqTpUMRkvXGklY5bH3mMqkHq/5t89e24NaTJTD+zZpxi0X3zMv76HP8qPNK2R8raslbpqmIWuevRgohIm9OWDtk61+MhCvCJewRFxi3Ty4W/5LwniQ/VQWoAYF2RES1rVNNwkqZU1Z7Ls3x6MciNn2mMCnd3cp48Dikl1mEnaE02GYLAZUJLeSJayJjAELdQQY7j/uivlEOEf9/SQJ91i+a/nbiJPQSdWMO2hya4HaL6Ge/eBQLxLwi+oSBE7PpxEhHGMmItEBMi/xHikegVVtINqcnnHMVfE0SHbNkSlaDBFcH47A4LKx+0ukBJnDd/UarzopXtoJPjVxnanoEvvf4vevGF3g2Z2mqtnhd452FZ7pnbxyGsyCfEDWGN8WTJon4IdKd2IxMh7zfzEY9F0FrUvjygNbstWOLwqRcZUQ67cgDfQfZLy7mbdGHa9+fH1p+lCsLCxMGyOdABe5tZwORqtRseU2Os7tzetIeh6n0bTNzPAW6FbEAVSwbX903XhajXlhmmNNmf9C+hBM1ykCVT+OSkx6DFKT8UJki82aqNtOy/58veXGJbDUJJqeRIp0GGSyA4B5PEVrEskI3VFWwMK7MaI0m4qmly0sdq6P8qkfi9jkvpMQM1PpvFJocjgAP2Y3HT2s9am2ieWdxpyJO/wmAixoiJKwPkPJ1IMHbzr+LnyexaPIb53HvfKA5aIvmR2ULs3tJRWdttJcW82aaev7V0q13vFUGRZxyv4x8WN73Wvgx3KXME0MI8Cy/3hELrg9ZyeTcJqbrhwywn+HX3TnqmIc4jGC5+YU+wQigFHlq3CkSbzRMmJESEfl0ucPSvyrvDKJ35Xh4nBT7hjUD0xexM2QcJdprsOv9y1XxIG2ktVkCcs3fuQfVSIYKd3Fk7B7/1QPlsYKUDLFzt57zd/y+iyS6j2e95ybXrZi3OKqcpcnbLURn11U3bSTZH1j1rU5yDoEzVv22xV1JxFQ3w5j8TnYx7GfoVcbuXb5M7E0BwG7GsaLZgfmUEt44C++Y6HGUouEurcuFWQTwfXWCCyhHmPbf/ma5o8pY05RwMKAHuF1nCDHN8e+B6BGXpdIC8Jjwxf0e5/rsTQudqm3TSSIEpJzHQbAnrbzUtuZXye/1DqOwA6jMhEkmfHTgGFzlgRUg1EQCki0XeIyM/7OcDN9qFUoRpHr+82ZpbeMt4Eea4xDxMfGwmUH4EYqtvyfMVPRZ8qZsLC0wII6R78C56JDnb/ybo9+aReOuQRRdMcaIvJj321JUCmrc2ORsAmlWOttRXhgFsoJySNPf2hkT1uF0VlnJgtKFJ1CUj2eBPuHbyLT2OjQ1KEdO2xjSf7xs4BQgyWc3AsF9gG3Uxs1GkNVLPL13aK4IlvdnYsoDDiGyjJVr3SibqsfE/7/ybULuTkA2gT9syUGmcKz2XdOBvfBWYSd37rMPryjY2VaGNep9uqzYH5VV9QMVHBIvOTr/EdB9eE+bdPJ29nRW4KO4C7TutGCUi73UU8ZGGlew5OwQg3bgJcEccCbe3yoGA3akofJEpaNoe+SVISh+GXrF4RpOQXi+HJFLa3CIp/Y6i8Jxuveb41ZYxvoodp659I5MAIpL3ukYZf+dRg82mw7+PkaL6fJFYNDKnV9xdSpi/GSrGxNXwGyUtyYzpOvcDqhqVnx9AhLOo3ZLIa2QcCm6Ex4DvBeQRv7WUFQCtiz4z09eo64nTlQeBY4O8eQSjj3MJ7dFzns/yNJUY575Psyt/UtSfWbiIgvuaf6z+rvHc1LepcA9v47oRmpPSdRf+YOzTFW/I2WmQeYPXTcq9WDNTtu8CXs/Biu/wY/sv2U4ujZQB8tJbj15EyJd9ea+MGQ9a6J50PTwZ4TKBkGQ5gAw8sOLHD1W3cBjXQz5QS93hwt+mIuySyoz1LZ1p0L6/XvxX5fkyD6ZG6eritTbqpLDCwUF1zFlUijwWBRlISFo4wfhDim5vhw9/UpY6E+tfZaxxnyzpAYs6CMyGGzXIqniE64DWnIBCtLQkQTpNf4NVHS2l/sorLnPfYsEuMQ3GM+zH8tcgMbMko+1bJcBriDWO8j3sx/qVXa8vTcs7UfnLugrtkKJVprM3Cx0G0d9prTShwqBJFoFy0wznlX8tAWBYSt7WDb5goJu9Xw0vJ7roeerDZSxvelkuLJ6dqZavMwWNXAsVtrxq62DW4awVstQWuNooXEWEv3sxZMtbnU4YyLjKzmxzwutOxyqhfc7Mf992wAN07T0l9jQXde8FU8IjbvA5XNjzLSJbqb4+2uCWofpj90fpj6UHcdWg3pYI18n+KCUPVn+GWkJ9/kP81LtLGzCfftRViYspjMZ9cbnuy3EmFpsISgXFVDnVheJCr6a7eD3Rc3eGJlebHCsfahV4FLmVXeVPlN23vXL6I/uptxcJngxg1oc99tBfi7/bWEudYgMSrG/fS4hHxwl2VM0p9bHkNePMA0/jXXkl6/AmOhHaijbGdAT/PZFDxgf85YxdtqchiW4E3H3HVvV+XFJbh1jjnkmVVkoWNksrK0I2dBPXI9oSCZkv3S2axw67aqc8TX5TKccc9hfDJiF+hGVmGr3G9nH9wy0uqelyxtWK7ZwzsLy11KJeX5btX3NRWG2zg4Tp2UuSf0+G62OI8tS7rwJEXt+feqE4jL+VQabK1ThRMJhTxnRzO/tAPqhrp6X1EYA4TrA08fRJllhjqFqThRf2WwNOYaK7mpolGND3XZszJFuI/4peNm/U2QR5x1PKBfF6E84hTutMVoN+xg8qtJaB2UJZWWpsb4vIHX4ldTc7e4td+wM9P1LTrVSZy5PoMz3vSQGk/YCu/0g4GqsMxfEtYWA3fVEgcx1TVtYXOo7USfbAc51UcHxsrWUSTsPuiFOI91op+PfTv0pyrJwZdqF1taobLcYOe5HBfz/yAsnDhgZ4jJH4mvsFwU4ZSVIsw3qUK0As3bzJye0MrLe29IB9/dIqAIxHvzRkCdxp2GDpke9xoXkfMxO4Rs6SDeX9GcpnJ6K0IsCGaynKMUomEh6TByxMiSNfsc769sSDu2LxEpD2AxDDt3Q7uRb4ym38+LeidcmHW+pSXpCXZLI3xz2fmoQpIAr5BUph7Zi8imtJgGtpZdnyEWb92WdY7wutUdZ9z1H7UZ/HIvgz1jzp2Y75Afl6KzifXitWC65HPz0HEoW6brylMnw9tcmfJg+1C01chvJ+I6SQD2bBhHrMevT7OCTkOnRtTH8+1Ru3/dubqo6YrxydY0126lf9FkxAbRerLuTCQ4ex0tlXDKDfuArScSQOA4gAD6GBJCHr2OD1A3Z6ocX4y4MqRam2A0deXR46oaEnhzchZLasB/2od3mhKYKLTkMeFgWXO6R40qSLqNdjQTh5HKEvVwv27h8En+ESAlyEPC/GPL3A4i/pHin/4Iji1kuwNv/xeb8b/V6wX4OSwqIoDFYicJQIfnXeihMxrhyqV3afv1iNV8aw4Q53EiYxYVVNbFfhNvUCiRIX4lGzWPTRZdtmrqenBmV5u8O1rbeS7pASN/W+B93Ct5FEZTaQrtHenIIP7qazIcB/7FUGBcY1FObcgFx40KBTLIu2g66CKrUSza9Yl9MrErUtl6IOGqScbe2DtEykg82rKEB+29qQYdUZ2vJaxHBtUbVzC754uFhB1umAJW6VRxDJASrSTMkYqYKmUqGE0fNcJ8IlB/mg5RzHqGHpdFTU35jdqvIstnKPh5eSqK5sqFIl3JocHNFYFMC3vD6PnXi3ZZ6mbDnnFd9x+Cdq6dmiHh5j30i3hYGU0lCnzVYN1t2o9d/wBm09i7/GBsAY2MEYVFTEr3kO1vA56VjYL6R87vxuPYXbzFAVvU1ahg1YHQZOPEI8nRMXn4EPssVIurXGokb80II/0q6hhDlSiN79X/YT2BZkX+75WmV2bcsflfRXgXH/lm1YwqUym7fTCdczdOcKtyVTUF+wimx7BCAwIrfPX0hCBLXQw7xbUNRsY9gslRzLAAbaV/Ej0v1Co4np3mkqdeJZdXFMe8fz2oc7xcBQgQxR16Df3ujr1suR4V3mTKfVfiAEYGz/AkbIwhY7RKAULNINMTf874jLjyVqHUsCheidHqv642MDMs5D2QApF05vnf121WLTu1EET8V4a4N+Cayl0Olq/EXonMA7dfcMn/QBh8vHNLSBY4u+ujm4STp584YYSbV8xPA6sbDk/dWcow+0i01amnTzfcIYH0KBieNIlD7KPiHtkCOoSf4xJVgYY8DRrGyEg4MrG80qteK8vcKT4n/9e4IXJ38YKmmO+68xLNsz36BuVy1+uk3n/hq/JEGAuxXpoboK37KivwzgX+FpNK2W0vOVPHtI8RO6ltFGMrlAzWdRmcKfT080uLeotpYNTH/nH8D/9Oigntsi2iKpKWwwpmgz3BASfmzIhrBwrO6uyilcPCiher2XEcPTOaKpPEtyGIpXozjNSebtu0DpGKk89OTAAaoDF9+9WEYOe1J4qk+4h/Re3J+CcYF+38aWF52R8BwRtuFfwgJLusV3UnZhdxnMSa2/CAZpvV9CvIlp+IcWrteAXGACqgH3kOyS5zCxmd7pMX11J3YyO5SbVWlfaZDhbybt+KX3L8sMPixI5Q0Sa3cMfdhCNJkSDlLmnt8obdcXbBig5h/ovtrHB2FCOUEBC3GI56yTgBx5Y70mOb1iHTcLLZiQ2vaYDGFPfp4DHWljJazA395Lt3yX+HIBPsbaIVle+Tl/7xodjF58gedrs2MiY8Xp5D8tcFqp37wWSnjK911lvpMzYr7QeRezFpSNKHhw/1WV1l2+ymYEUYIwQOiXyKlD53w0X4fKRZfVA6OmRssU3YYoR7RJWTqPn83IRErVmttWsLsd0nX0zAbHnTifz5jcm8MH09BKd36UG/F821WCgGvJbvB+2po0YSdo7hMvCgnXdwhh168+SYAw+3J11CPSdzafmeoNXjH+gVc9juEyUzICRU/U/PrHM2LzvPyljNipCay+PgYJ2QHWKhI4MpZ2OV3EmBgqUNLviAJoIy6lMMPg/zuQNnZaiM7eugIQK4JozkCAgKgLx7IB/ojcBpicD4vQq30mZt5BJtwJhtosVVzI2092w9WFi6xgjziWAHtR21IOwp1a93tUoKWO3W/LzDJM0km55M1ljoshCoW4xTCIy7A124YC0iDSffPzHxmgaoDGG3GhFq9VtTmPtpB6uBk8p5HSra7kVreMUtP83IDaC9Sxgr1XX8MEsULLNvhGdRU6iZRnqCytxHgSCkh/AwRrY0RvIoIg0r3z9R85oOLB07pUZKfvR/CfROFiP6p+cbJUnn1v5boXw98a7Nugg+9tIzh1w/agh/4F/Uy0K33nOnPf/rF3hzgL2H1Fu+lZhplEhOUFwjSOkqUe/w/JDQ3kjGlusevBeTa/nlmVkxtkuUPtIu+lgYI18RApK8PCTMTsMvr0joDRQCQ09d90BO59OMi7vnbDv4NIGGvNhjUcECvfukWqvYRD+YLlyRVBordLw+6WB/8gOxp3/Z8/dk0Gr+DEOoxx0UH4HWQSt+h1ZCa25DKyHAiQo5QMHPy6mj0jh/MOXnDIlqsN7pPGb3GaIytK84boFVErJikMuUVndBXVrcHjDjzA8Dj3uvSxiDrk5tvLb9Zu4NXmUmGhAu9gnsSVL7eH5chFiH6KR+LvKLBxGunhLmN5D7Efro7ryTgJuH4+SmBve8kPCJm5T8lT+PlBM6YKeHv//zCPVypG1JhXLQbuO06pCSNCO6cmcblb7oPKEUX5K/31rtSMlOaYmxweZxq22q8TWir3C8VFyaqGJfR6ezcz46J5ibRPU32uYQnr5ZiSEIegmR0+sntUmnitrqN2SkcBIDnZtbUweAd4sEHPfdKWFkGcicTE2v57hXYGeyxsfjSw9mI6bNKv8HRIdoMP0+HorW4kIdF76abpuFzpqP4Hf3I1cDS9aejuLFUorao3MZ9Kbd9FvePuhaoKqmIlZItVAVDfU3hTvVHgsu9K90Kl8TDdn2AQ94m1hWnywUv21HergyGQ9w+9BICWT83Av0iUKhmP+e4eblKRgUlc05hI2AKqDiM+rWqxcFYkMc2uan2/bj9/AW49dc+HP0YOvn5Mm/ZiJZzyTDnHsfSvBXp3ANgJb3ZYqVjWnH9q1w7A2xDEX5XSB+f2mRwK5TGXjyUuK5A5aI7CDPv1dhEPNb6MYhihDUyq0sSrkrKHdph7r770EnoUPnQQDbUsLUGGbffdHiw1zGnk4vPg/NWq3Fv+tC7qZYcVb1lo7ekAuyjzrOVZs+9FnPeKxV11Xl2FhYqSuHFjdHOtVeCS+WVfErTydBAX2A7YlG8CD6MSHoEnhB/q5VXOArhPbZE3R4PIFeDBnlVOb8+wMsLFlDlrDMDG1mtWLZghSh+O0UokjMYP3lvQ5iQl8X+skbU4VBb7MQqc4M5r6oWKgRMsxAjVDDci0u1Gn01XTrecJZ2hq8ZydyDbBkzXQUj8lZvxXeQXZBF+3GKXOBqpryHFsLS1VZ71BdpEPtg7A8aalr6a4wuf2UNr2rNPowdo4xhn0nWUUzQi3is/gtnmQ0t7F5Th++ie3RbzWB1zRvuCQ1miynGHCrOG9zhXrvc84fgdl9moTZbaAeuZUTgRgOtJWuQQeM8bD5ZUlaYo4los73u38XPrTe/H52csivWDo80eequBwflm66NkWuxTbjLluOI7/+dYpxa8AxGJ5sttNqP/dVU9CLsmxX0SdKaE2MhtVLFoTZRI38zNRY86clHmyEjoh/BGkgVTakgYyuNlbFCcXPjyJ5301MyC8/ot784FAhD9DsToFMwJr5Tt9wEIC3lDDRaG2pBGB38fjMpz7hh7y0wOlPKuZPvOCedj0RN68wbpuWC8BCTxOIK0O/JXNpyna8WNqQJHSc4yFSxAwmD10BVQR3fxEUQ8V3GamEclv/pMUncCavFJHyJpOe5FgEItB6k3skoVhhXp3y7g8uigBmD+ASZlstt59i1t79KCt6k1g0ZrOC/r7V0wW93I3VSj0tFaiOOMxlmx5mrYcvnWiZ8JiYqqAvIJ1if8j2jQ8AIpljp/WSv5cabcVtR0TCTYPxG3ir7PodEVfFNs3w1agYBFGwQlhl5fOldd+Er9SQpBK/+AEPdTJhhvwuGBSQtegmD1axOzer0agqbxwR687c1ewQDhY0uC8//vS/ihEFywq6B93NaicfOA89hh4ZNTaCNc2nm85Lsw0n0J+r39e1z2AB3DMD0T3XHyJDEjmcRpKniH35ix1BuL+nhDVowC6IpQ+QFZ91zOAllIXAo21vnFrl9xfhVtmziC1oHbPfc0Fy0URCGa9A71u80GvAeBwR8iobrC0/Q5GwJYYp3BRUAYkCFXXZap836DRGp3XE7tUKioi04vHUs0XthNY1FgTm5AW6klyODAbu725m1kFkUgOXe/kn0VuGSDbv6/sdcsimL9h7ypusw5wQcSraxYrWNKHf2wN2uYEWOhTUc+SIZw4RXF9djiPU4x6vcf6idmxZRHjajv+j9Y1Ga9sB24RKgJOyN4kNNlp862f9f53IN1VUtHWqKV3rBYZEw9CSPK6f1JAkwM89REWGsdie4j+h29CtqvmNH6kF4c5WfNZSA6MrBkidPSWsEwY/4ODfjdhMj7VO6Ih9s/trkyaRZZv3aZQ9bL+WHYZ0Uph0ysq05kvRyjJT42wfMO79G3Q3k+svb04V4Od+IAaLWOyQWC5EgPCpHZz8xt9j3i8n+QF/hV8qeMtHH+tSby18L3D/guZp6/XLPaKJeC1xexivIT66nZl+naKQVaQZbrjV3ly7xTq4WTS+n1O1/EJNbU3NbHlteUuKpiRC4DgXjCBepJmM2qRDfMi186X2NA1S9IU/AU4fqXxWC/TLrADgzlD4zCLoDfh8hBcQAUr0cglrq7A/XRIFmgujJKy3O/XrSdjLNMcuGaUS5BL2OixNbovyvKoTdhhPwDctTqm77kiV9awj+6ckV4+Qwet0KRoXj72b2MxlEwFDp6n5dHfTYjgueodEbSxfZ3o6B0kIpet2uMlYDN8QEGLvIWFOCfuTxPqrguXBZz3dqV9FxF2mObadKIclE7Y7LI/tDfa+4ip1H6Avga/uj668bc/L6yD5JRdXjpIAcMNR+DjsrdRmyJ4ITOSyqq4/BNzBkDAZz0eLlP1N7+HhZL+WwI5/GpQM9ux4KZFwhhxXqMThIMXRg8+6xPg33lcLgrxkEuZjVn6nnw4kdd4XRhZRVrtpuHlPeDX8Fmuvz2BAz8mCM9baa60mO4aW/b9JgXgXGagOP2z1HItal6OEh1hcaXL12M2y7L9mabPZ1f4fN0aQeknewEhNpn1DkLCkJ2jadbXR6h1E3GPFw/5I7wAoQIWnPXbVMjJmy5tQFOwHiz11jQ9qXREQ9grqxEMWRU3AWueF9Cq2II2OGJuAvGMzymS226yrvNsINVbqB/hxKUVYfXPbhKghQ9J7WGfYQsHNy8MxKCqHYz6S29rYX4IaAW8gxEj+NehaJ4cokzSVb7OcdVgw5cWXxfASHXWyhBgAoaVJ2oAXRLwpmpSFtxeYlFzVE4PxUdhg2hh+WU28gDNnhgjlmjCH8/P7ifwguTv67Q8mWmg0SxoXmy8wYxV6albdl2U4tpLigMepjHMkCxnQwWC+U69a/vZfJNOg43G3TFdEuDZW0szOy41iUQ/btEyfjR/3LZVqSEnEt50NLf7XFKazTsPQB+jweeRZL477wK5AIEa7S5gTBmZhiFxRXRKLeDYe4mWRbS20pm/xYRNSOdL+be3LS79OmU6V749y4FJN1Xr9kgMEp0aURpDxfu/0wruLEXc8t8R7ezsCm6DyGCVjyV2lgRSaiOf18CRK5PICE/JxB5BrHwHFcH9L03h+2VmEuJRPoW2zaYC6obu2yEUFxsHrsgfZdmFQVNARvcLqzqpSNTqBQt1mt8sTVzR7PVl2cVCi4Uiiot6zEnGYIjudPqDNUNHt8df51feG0lA/Eo4RLoBEkUzC+mQo65gDxLuAz8w0vAJu4QH6kek4n1xX50JHic4z/CRA35jn0JmeoMnjNDRbxDWUxvRnHkTyvzMYKI8fYdgUl4OMO3bPhm1VT+IS+2+HRztQ4UJvxvVgCEC/Jnp47Lv+7zqwsGSEzGevMWB7quwjyFXvU5Zt7dtkcLmSZkN5vyl+9mWNiBntnIP/5q0M/Yyo09NTaTEIlUNQCP2prhGWFgvf6bAZvqPMWkEO3VodoTlbcCNRIQ/xF+CdjfNvO2UC6yizqtBH2W3PTlScMPrYqWSLJ4O9l0y+hHOiDQRnus8tl1TwPvL+6kB39chQQRr5tvDL9yrsP91G/TI4jRy8tNEn5hrfTKnxiRClEx0tvc+6pADrjNAXlx3HVj8+3xX5zYR5b1ryzrLn1pbO83HbNQ0gIwmWByIjF7dkupH3YTY/ROOb+BtLCsJEn+G3kQo+4+Pel2hrZxNu3Z1SNAHiFeokQFYR4c46zgYqT//UTObbqHoJ9E58Ecdbvpx7avfnJlEcMQAIA++wnhf895DoBCJ/3/DUvrp9opcWLGgYWEwFYOIhxkG/PiYibFZMGKMxAeZ4dEalL2XdvM5AgppQpyDC7D0yWdusRhhBhcUEiPnmmB2ZShBmAiwdzCkStB1WtRgVEGKPF0M+vY6D4Sd+HBwyo+MQRFodRlaPQ5Hi/Vg0oohcQwSibMR3tApe9tjL5MCcBzfuvLggHUzw3VAmS6kM2bZuL0/VNKqML75am3eVXq0ZllmwYpk5GBzKquCZizL1CvlyjBdNsXgqdYZV5LFgSeQSrZuTK/o0ZyoUKVsQ1fdeBQ/L3KbL9+QikDsxjTCV1xAzMBGgw0azu4jYhl6l/KwzKmGeijySIrOK1ZTInW49sWLrF8pOWM7G6mB0FyISR4E4OI4WBZGLYHVw5uDhxjpiHcfYBcsCe/3H1WNrlrxwgPioftXZaCw2BgFc+MqZTFjicMNGcmPGslDoc3ECQDDDAXMZdMQ4TGPGrARjzYzRbIMIB9syqGxYwsACAA==";function Ql({parent:i,mat:t,matNoi:e}){let n=new Kt;i.add(n);let s=(a,l,c=0,h=0,d=0)=>{let u=new ie(a,l);return u.position.set(c,h,d),u.castShadow=u.receiveShadow=!0,n.add(u),u},r=(a,l=56)=>new Pi(a.map(c=>new xt(c[0],c[1])),l),o=(a,l,c,h=20)=>s(new We(new Je(a.map(d=>new Y(...d))),h,l,8),c);s(r([[0,.055],[.13,.06],[.215,.1],[.248,.165],[.225,.235],[.195,.265],[.2,.285],[.25,.318],[.246,.334],[.212,.33],[.195,.29],[0,.29]]),t);for(let[a,l]of[[.218,.102],[.232,.222],[.197,.27],[.249,.326]])s(new ye(a,.009,8,56),e,0,l,0).rotation.x=Math.PI/2;for(let a=0;a<24;a++){let l=a/24*6.2832;s(new he(.02,8,6),e,Math.cos(l)*.2,.09,Math.sin(l)*.2).scale.set(.8,1.5,.8)}for(let a of[-1,1]){let l=s(new ye(.048,.007,8,28),e,0,.165,a*.249);for(let[c,h,d,u]of[[.062,.008,0,.024],[.046,.008,0,.004],[.064,.008,0,-.018],[.008,.066,0,0]])s(new Ye(c,h,.008),e,d,.165+u,a*.25);for(let c of[-1,1])o([[c*.065,.165,a*.238],[c*.11,.195,a*.222],[c*.15,.175,a*.198],[c*.13,.145,a*.208],[c*.105,.162,a*.222]],.007,e,24)}for(let a of[-1,1])o([[a*.2,.27,0],[a*.3,.3,0],[a*.325,.385,0],[a*.275,.415,0],[a*.25,.375,0],[a*.275,.355,0]],.019,t,32),o([[a*.23,.17,0],[a*.305,.215,0],[a*.3,.3,0]],.015,t),s(new he(.028,10,8),e,a*.296,.302,0);for(let a=0;a<3;a++){let l=a*6.2832/3+Math.PI/2,c=Math.cos(l),h=Math.sin(l);o([[c*.17,.12,h*.17],[c*.225,.07,h*.225],[c*.19,.012,h*.19]],.03,t),s(new he(.042,10,8),e,c*.21,.098,h*.21),s(new he(.036,10,8),t,c*.19,.022,h*.19).scale.y=.6}return n}function S0(i){let t=7,e=()=>(t=t*16807%2147483647)/2147483647;function n(B,k,J){let O=document.createElement("canvas");O.width=B,O.height=k,J(O.getContext("2d"),B,k);let V=new an(O);return V.colorSpace=Le,V.anisotropy=8,V}function s(B,k){return n(512,512,(J,O,V)=>{J.fillStyle=B,J.fillRect(0,0,O,V);for(let y=0;y<260;y++){let I=e()*V,P=2+e()*9,U=.004+e()*.012,N=e()*6;J.strokeStyle=e()<.7?k:"rgba(190,110,60,.14)",J.lineWidth=.5+e()*2.2,J.beginPath();for(let L=0;L<=O;L+=8)J.lineTo(L,I+Math.sin(L*U+N)*P);J.stroke()}})}let r=s("#4a1c0e","rgba(20,4,0,.45)"),o=new Qe({map:r,roughness:.38,clearcoat:.6,clearcoatRoughness:.25}),a=new Qe({color:7211784,roughness:.32,clearcoat:.8,clearcoatRoughness:.2}),l=new Fe({color:14724424,metalness:1,roughness:.3}),c=new Fe({color:9067044,metalness:.95,roughness:.34}),h=(B,k=.6,J={})=>new Fe(Object.assign({color:B,roughness:k},J)),d=new Qe({color:15855592,roughness:.12,clearcoat:1});function u(B,k,J=0,O=0,V=0,y=i){let I=new ie(B,k);return I.position.set(J,O,V),I.castShadow=I.receiveShadow=!0,y.add(I),I}let f=(B,k,J,O=.02)=>new vr(B,k,J,3,Math.min(O,B/2.1,k/2.1,J/2.1)),p=(B,k=48)=>new Pi(B.map(J=>new xt(J[0],J[1])),k),x=B=>new he(B,24,18),m=(B,k,J,O=24)=>new Ue(B,k,J,O),g=(B,k,J,O,V,y,I)=>{let P=u(new ye(B,k,10,48),J,O,V,y,I);return P.rotation.x=Math.PI/2,P},b=(B=0,k=0,J=0)=>{let O=new Kt;return O.position.set(B,k,J),i.add(O),O};function C(B,k,J,O=.1){let V=b();u(f(B,k,.09),l,0,0,0,V);let y=u(new Ee(B-.07,k-.07),new Fe({map:J,roughness:.55,metalness:.15,emissive:16777215,emissiveMap:J,emissiveIntensity:O,envMapIntensity:.4}),0,0,.047,V);return y.castShadow=!1,V}function R(){let B=b(0,3.6,-1.17);u(f(3.12,.96,.07,.03),l,0,0,-.04,B),B.add(sn(3.04,.88,(O,V,y,I)=>{An(O,0,0,V,y,y*.19),O.strokeStyle=nn(200),O.lineWidth=5,O.strokeRect(y*.23,y*.23,V-y*.46,y*.54),["\u5149","\u6D41","\u5FB7"].forEach((P,U)=>Fn(O,P,V/2+(U-1)*y*.66,y*.51,y*.49));for(let P of[-1,1]){let U=V/2+P*y*1.3;si(O,U,y/2,y*.12),Ts(O,U,y*.34,y*.09,P,y*.035,200,1.5),Ts(O,U,y*.66,y*.09,-P,y*.035,200,-1.5)}},{depth:.085}));let k=sn(2.2,.55,(O,V,y)=>{let I=V/2,P=y*.62,U=y*.25;for(let N=-6;N<=6;N++){let L=-Math.PI/2+N*.29;yr(O,I+Math.cos(L)*U*.9,P+Math.sin(L)*U*.9,L,y*(N%2?.24:.34),y*.05,200)}O.fillStyle=nn(230),O.beginPath(),O.arc(I,P,U,0,7),O.fill(),Ts(O,I,P,U*.72,1,U*.16,110);for(let N of[-1,1])xn(O,I+N*U*1.3,y*.8,I+N*V*.47,y*.88,y*.11,5),Ts(O,I+N*U*1.9,y*.6,y*.17,N,y*.07,220,2)},{cut:(O,V,y)=>{O.moveTo(0,y),O.quadraticCurveTo(V*.28,y*.55,V*.38,y*.2),O.quadraticCurveTo(V/2,-y*.2,V*.62,y*.2),O.quadraticCurveTo(V*.72,y*.55,V,y)},depth:.07});k.position.set(0,4.34,-1.17),i.add(k),[["\u7956\u529F\u5B97\u5FB7\u5343\u5E74\u76DB",1.93],["\u5B50\u5B5D\u5B6B\u8CE2\u842C\u4EE3\u69AE",-1.93]].forEach(([O,V])=>{let y=b(V,2.45,-1.02);u(f(.56,3.1,.07,.03),l,0,0,-.04,y),y.add(sn(.5,3.04,(I,P,U)=>{An(I,0,0,P,U,P*.17),[...O].forEach((N,L)=>{let v=U*.1+L*U*.8/6;Fn(I,N,P/2,v,P*.52)})},{depth:.07}))});let J=sn(3.3,1,(O,V,y,I)=>{O.strokeStyle=nn(230),O.lineWidth=12,O.strokeRect(4,4,V-8,y*.1),Uh(O,8,y*.165,V-8,y*.165,y*.025),xn(O,20,y*.31,V-20,y*.31,y*.09,14),si(O,V/2,y*.37,y*.15);for(let P of[-1,1]){let U=V/2+P*V*.445;xn(O,U,y*.36,U,y*.96,y*.085,4),si(O,U,y*.37,y*.1),xn(O,U-P*V*.04,y*.45,V/2+P*V*.14,y*.36,y*.05,8)}},{depth:.06,cut:(O,V,y)=>{O.moveTo(0,0),O.lineTo(V,0),O.lineTo(V,y),O.lineTo(V*.9,y),O.bezierCurveTo(V*.91,y*.55,V*.8,y*.6,V*.72,y*.44),O.bezierCurveTo(V*.66,y*.58,V*.56,y*.38,V*.5,y*.56),O.bezierCurveTo(V*.44,y*.38,V*.34,y*.58,V*.28,y*.44),O.bezierCurveTo(V*.2,y*.6,V*.09,y*.55,V*.1,y),O.lineTo(0,y),O.closePath()}});J.position.set(0,2.5,-1.07),i.add(J)}function T(B,k,J,O,V){u(f(B,.11,k,.03),o,0,J-.055,V),u(f(B-.06,.03,.03),l,0,J-.115,V+k/2-.02);let y=B-.3,I=sn(y,.4,(U,N,L)=>{An(U,0,0,N,L,L*.2);for(let v of[-1,1])xn(U,N/2+v*L*.45,L/2,N/2+v*(N/2-L*.4),L/2,L*.14,6);U.fillStyle="#000",U.beginPath(),U.arc(N/2,L/2,L*.34,0,7),U.fill(),U.strokeStyle=nn(230),U.lineWidth=L*.04,U.stroke(),U.fillStyle=nn(255),U.font=L*.46+"px Tho, serif",U.textAlign="center",U.textBaseline="middle",U.fillText("\u58FD",N/2,L/2)},{depth:.045});I.position.set(0,J-.33,V+k/2-.09),i.add(I);let P=J-.1-O;for(let U of[-1,1])for(let N of[-1,1]){let L=U*(B/2-.14),v=V+N*(k/2-.13);u(f(.17,P,.17,.05),o,L,O+P/2,v);for(let w of[J-.56,O+.3])u(f(.2,.05,.2,.02),l,L,w,v);u(f(.26,.13,.26,.06),l,L,O+.065,v)}}T(3.9,1.5,0,-1.9,-.45),T(3,.95,-.82,-1.9,.9),R();function _(B,k,J,O){let V=new Tn;return V.moveTo(0,0),V.quadraticCurveTo(k,B*.45,0,B),V.quadraticCurveTo(-k,B*.45,0,0),u(new gs(V,12),J,0,0,0,O)}let A=n(512,512,(B,k,J)=>{B.fillStyle="#c8913c",B.fillRect(0,0,k,J);for(let O=0;O<1400;O++)B.fillStyle=e()<.5?"rgba(90,50,10,.07)":"rgba(255,225,150,.06)",B.beginPath(),B.arc(e()*k,e()*J,1+e()*7,0,7),B.fill()}),H=n(1024,256,(B,k,J)=>{B.fillStyle="#666",B.fillRect(0,0,k,J),B.lineCap="round";for(let O of[J*.18,J*.82])Uh(B,0,O,k,O,7);for(let O=0;O<6;O++){let V=(O+.5)*(k/6);si(B,V,J/2,J*.2),Ts(B,V+k/12,J/2,J*.16,O%2?1:-1,12,220)}});H.colorSpace=ii,H.wrapS=Wi;let z=new Qe({map:A,metalness:1,roughness:.24,clearcoat:.5,clearcoatRoughness:.15,envMapIntensity:1.7}),Q=z.clone();Q.bumpMap=H,Q.bumpScale=6;let nt=(B,k,J,O,V,y=40)=>{let I=new Je(B.map(v=>new Y(...v))),P=new We(I,y,1,14),U=P.attributes.position,N=new Y,L=new Y;for(let v=0;v<=y;v++){I.getPointAt(v/y,L);let w=k+(J-k)*(v/y);for(let S=0;S<=14;S++){let M=v*15+S;N.fromBufferAttribute(U,M).sub(L).multiplyScalar(w).add(L),U.setXYZ(M,N.x,N.y,N.z)}}return u(P,O,0,0,0,V)};{let B=b(0,0,-.45);u(f(.62,.06,.4),o,0,.03,0,B),u(f(.54,.05,.34),l,0,.085,0,B);for(let k=0;k<3;k++){let J=k*Math.PI*2/3+Math.PI/2,O=Math.cos(J),V=Math.sin(J);nt([[O*.15,.36,V*.15],[O*.22,.27,V*.22],[O*.17,.17,V*.17],[O*.21,.12,V*.21]],.055,.028,z,B,20),u(x(.045),z,O*.19,.3,V*.19,B)}u(p([[0,.26],[.15,.27],[.25,.34],[.29,.44],[.26,.53],[.2,.58],[.2,.62],[.255,.65],[.26,.68],[.22,.69]],96),Q,0,0,0,B);for(let k of[.34,.58,.66])g(k===.34?.25:k===.58?.205:.262,.012,l,0,k,0,B);u(p([[.23,.68],[.2,.74],[.13,.81],[.06,.85],[.06,.88],[0,.88]],96),Q,0,0,0,B);for(let k of[-1,1])nt([[k*.24,.54,0],[k*.37,.6,0],[k*.39,.73,0],[k*.3,.79,0],[k*.26,.69,0]],.036,.022,z,B),u(x(.03),z,k*.39,.73,0,B);u(x(.065),z,0,.93,-.01,B).scale.set(1,.85,1.25),u(x(.048),z,0,1,.07,B),u(x(.026),z,0,.985,.115,B);for(let k of[-1,1])u(new Ze(.016,.05,10),z,k*.03,1.052,.06,B).rotation.z=-k*.5,nt([[k*.04,.93,.05],[k*.05,.875,.09]],.022,.018,z,B,8);nt([[0,.94,-.08],[0,1.02,-.13],[0,1.08,-.08]],.028,.008,z,B,16)}for(let B of[-1,1]){let k=b(B*.82,0,-.3);k.scale.set(B<0?1:-1,1,1),u(f(.42,.05,.28),o,0,.025,0,k),u(new he(.15,40,20,0,Math.PI*2,0,Math.PI/2),Q,-.01,.07,0,k).scale.set(1.15,.6,.85),g(.15,.014,z,-.01,.07,0,k).scale.set(1.15,.85,1),nt([[.13,.085,0],[.2,.1,0],[.235,.15,0]],.032,.026,z,k,12),u(x(.035),z,.245,.16,0,k).scale.set(1.3,.9,1);for(let[J,O]of[[.1,.11],[-.1,.11],[.1,-.11],[-.1,-.11]])u(x(.035),z,J,.07,O,k).scale.y=.6;for(let J of[-.045,.045]){nt([[.02,.15,J],[-.035,.37,J],[0,.6,J]],.015,.022,z,k,16);for(let O of[-.04,0,.04])nt([[.02,.165,J],[.085,.15,J+O]],.01,.004,z,k,6)}u(x(.13),Q,-.03,.66,0,k).scale.set(1.25,.82,.8);for(let J of[-1,1])for(let O=0;O<6;O++){let V=_(.3-O*.018,.05,z,k);V.position.set(.03-O*.012,.73-O*.028,J*(.095+O*.004)),V.rotation.z=1.85+O*.1,V.rotation.y=J*.12}for(let J=-2;J<=2;J++)nt([[-.14,.66,J*.02],[-.27,.62,J*.04],[-.34,.5+Math.abs(J)*.02,J*.055]],.022,.004,z,k,16);nt([[.06,.69,0],[.18,.8,0],[.11,.93,0],[.07,1.05,0],[.12,1.13,0]],.052,.022,z,k,48),u(x(.037),z,.13,1.14,0,k).scale.x=1.3,nt([[.16,1.138,0],[.3,1.1,0]],.017,.003,z,k,10);for(let J of[-.028,.028])u(x(.008),h(1707269,.2),.145,1.15,J,k);nt([[.11,1.175,0],[.06,1.2,0],[.01,1.18,0]],.009,.003,z,k,10);for(let J=0;J<5;J++){let O=new Kt;O.position.set(.3,1.09,0),O.rotation.y=J*1.26,k.add(O),_(.085,.035,z,O).rotation.x=.5}u(x(.018),l,.3,1.11,0,k)}for(let B of[-1.5,1.5]){let k=b(B,0,-.66);u(p([[0,0],[.13,0],[.135,.04],[.085,.08],[.082,.5],[.115,.58],[.12,.6],[.095,.6],[.075,.52]],64),Q,0,0,0,k);for(let J of[.09,.3,.48])g(.087,.009,l,0,J,0,k);for(let J=0;J<9;J++){let O=J*2.4,V=.015+J%3*.018;u(m(.005,.005,.45,6),h(9198124,.9),Math.cos(O)*V,.68,Math.sin(O)*V,k).rotation.set(Math.sin(O)*V*1.4,0,-Math.cos(O)*V*1.4)}}let K=new Y(0,0,.02);{let B=b(K.x,0,K.z);Ql({parent:B,mat:Q,matNoi:z}),u(m(.2,.2,.02,48),h(9274745,1),0,.29,0,B)}let tt=[],ot=n(64,128,B=>{let k=B.createRadialGradient(32,86,2,32,76,52);k.addColorStop(0,"rgba(255,255,230,1)"),k.addColorStop(.3,"rgba(255,200,80,.95)"),k.addColorStop(.65,"rgba(255,110,20,.45)"),k.addColorStop(1,"rgba(255,80,0,0)"),B.fillStyle=k,B.beginPath(),B.moveTo(32,4),B.bezierCurveTo(44,46,62,70,56,96),B.bezierCurveTo(48,128,16,128,8,96),B.bezierCurveTo(2,70,20,46,32,4),B.fill()});for(let B of[-1.2,1.2]){let k=b(B,0,-.18);u(p([[0,0],[.18,0],[.185,.03],[.15,.06],[.16,.09],[.07,.14],[.035,.22],[.055,.27],[.095,.33],[.09,.38],[.04,.44],[.03,.52],[.05,.56],[.03,.6],[.035,.66],[.13,.71],[.135,.735],[.11,.735],[0,.72]],80),z,0,0,0,k);for(let[V,y]of[[.165,.05],[.095,.355],[.133,.728]])g(V,.01,l,0,y,0,k);u(m(.056,.06,.46,32),h(11735564,.35,{emissive:2753024}),0,.96,0,k),u(m(.004,.004,.04,6),h(2236962,1),0,1.21,0,k);let J=new jn(new Gn({map:ot,blending:Ni,depthWrite:!1,color:16763024}));J.center.set(.5,.15),J.position.set(0,1.21,0),J.scale.set(.1,.22,1),k.add(J);let O=new Ii(16752704,1.6,5,1.8);O.position.set(0,1.35,.2),k.add(O),tt.push({f:J,l:O,p:B})}let st={},rt=(B,k)=>{let J=new Kt;k(J),J.visible=!1,i.add(J),st[B]={g:J,t:0}},ht=h(3107626,.55,{side:Se});rt("hoa",B=>{u(p([[0,0],[.11,0],[.16,.12],[.17,.24],[.07,.4],[.065,.5],[.11,.55],[.085,.55],[0,.5]]),d,-1.66,0,-.1,B);let O=h(15899572,.5,{side:Se}),V=h(16773870,.5,{side:Se});[[0,1.3,0],[-.22,1.08,.06],[.2,1.12,.03],[-.06,.96,.17],[.14,.9,.16]].forEach(([y,I,P],U)=>{u(new We(new Yi(new Y(-1.66,.45,-.1),new Y(-1.66+y*.2,.8,-.1+P*.3),new Y(-1.66+y,I,-.1+P)),16,.011,6),ht,0,0,0,B);let N=new Kt;N.position.set(-1.66+y,I,-.1+P),N.rotation.x=.35,B.add(N);for(let L=0;L<2;L++)for(let v=0;v<8;v++){let w=new Kt;w.rotation.y=v/8*Math.PI*2+L*.4,N.add(w);let S=_(.15-L*.03,.07,U%3===2?V:O,w);S.rotation.x=1.05-L*.6}u(x(.028),h(15254842,.6),0,.02,0,N)});for(let y=0;y<6;y++){let I=new Kt;I.position.set(-1.66,.55,-.1),I.rotation.y=y*1.1,B.add(I),_(.36,.13,ht,I).rotation.x=.9+y%2*.35}});function X(B,k,J,O,V){u(p([[0,0],[O*.5,0],[O*.3,.05],[O*.25,.13],[O,.17],[O*1.05,.2],[O*.95,.2],[0,.18]]),c,B,k,J,V)}rt("qua",B=>{X(1.64,0,-.1,.3,B),u(x(.15),h(11122746,.55),1.64,.34,-.1-.04,B);for(let O=0;O<5;O++){let V=new Yi(new Y(-.2,.08,0),new Y(0,-.05,0),new Y(.2,.1,0)),y=u(new We(V,16,.036,10),h(14267946,.45),1.64+(O-2)*.012,.23,-.1+.08+O*.04,B);y.rotation.y=(O-2)*.09}[[-.17,.27,.07,15235343],[.18,.27,.06,15235343],[.1,.42,.03,12788250],[-.11,.42,.02,14239772]].forEach(([O,V,y,I])=>u(x(.08),h(I,.45),1.64+O,V,-.1+y,B))}),rt("tra",B=>{u(f(.62,.035,.24),a,-.62,.018,.14,B);for(let k of[-1,0,1]){let J=-.62+k*.19;u(p([[0,0],[.04,0],[.07,.1],[.062,.1],[.038,.015],[0,.015]]),d,J,.035,.14,B),u(m(.058,.058,.004),h(k?9071134:12572902,.05),J,.115,.14,B)}}),rt("ruou",B=>{u(p([[0,0],[.09,0],[.13,.08],[.13,.18],[.04,.31],[.033,.42],[.05,.45],[0,.45]]),d,.95,0,.1,B),g(.128,.008,l,.95,.13,.1,B),u(x(.038),a,.95,.47,.1,B),u(f(.5,.035,.2),a,.52,.018,.17,B);for(let k of[-1,0,1])u(p([[0,0],[.028,0],[.05,.075],[.043,.075],[.025,.012],[0,.012]]),d,.52+k*.15,.035,.17,B)});let q=-.82;rt("banh",B=>{let k=h(3495711,.7),J=h(14272906,.8);[[0,0],[0,.13]].forEach(([,O],V)=>{let y=new Kt;y.position.set(-1.1,q+.065+O,.82),y.rotation.y=V*.3,B.add(y),u(f(.38,.125,.38,.025),k,0,0,0,y);for(let I of[-.09,.09])u(f(.014,.135,.39),J,I,0,0,y),u(f(.39,.135,.014),J,0,0,I,y)}),X(-.62,q,1.14,.17,B),[[0,.24,0],[-.07,.23,.04],[.07,.23,.04],[0,.23,-.07],[0,.31,0]].forEach(([O,V,y],I)=>u(m(.055,.06,.055),h(I%2?13212245:14200938,.65),-.62+O,q+V,1.14+y,B))}),rt("co",B=>{u(m(.6,.57,.035,64),c,.05,q+.018,.88,B),g(.59,.016,l,.05,q+.04,.88,B);let k=(J,O,V,y)=>{u(p([[0,0],[V*.6,0],[V,.05],[V*.93,.055],[V*.55,.018],[0,.018]]),d,J,q+.035,O,B),y(J,q+.06,O)};k(-.2,.74,.21,(J,O,V)=>{let y=u(x(.14),h(12595228,.75),J,O-.01,V,B);y.scale.y=.62;for(let I=0;I<90;I++){let P=e()*6.28,U=Math.sqrt(e())*.13;u(x(.011),h(13910826,.6),J+Math.cos(P)*U,O-.01+.087*Math.sqrt(Math.max(0,1-(U/.14)**2)),V+Math.sin(P)*U,B).castShadow=!1}}),k(.26,.86,.27,(J,O,V)=>{let y=new Qe({color:13208108,roughness:.42,clearcoat:.5}),I=(P,U,N,L,v,w,S)=>{let M=u(x(P),y,J+v,O+w,V+S,B);return M.scale.set(U,N,L),M};I(.12,1.3,.8,.95,.02,.08,0),I(.06,1,.9,.9,.16,.1,0);for(let P of[-1,1])I(.075,1.35,.6,.3,.03,.13,P*.1).rotation.z=.45;u(new We(new Je([new Y(J-.08,O+.1,V),new Y(J-.155,O+.16,V),new Y(J-.165,O+.215,V)]),14,.028,10),y,0,0,0,B),I(.034,1.15,1,.85,-.172,.222,0),u(new Ze(.01,.035,8),y,J-.218,O+.216,V,B).rotation.z=Math.PI/2+.15,u(x(.022),h(10292504,.7),J-.232,O+.206,V,B),u(x(.016),h(10295826,.7),J-.17,O+.257,V,B).scale.set(1.5,.8,.4)}),k(-.28,1.08,.13,(J,O,V)=>{for(let y=0;y<6;y++)u(m(.028,.028,.1),h(13209469,.6),J+(y%3-1)*.06,O+(y>2?.045:0),V,B).rotation.x=Math.PI/2}),k(.18,1.14,.12,(J,O,V)=>{u(x(.075),h(7311156,.7),J,O-.01,V,B).scale.y=.5})}),rt("trau",B=>{X(.98,q,1.16,.2,B);for(let k=0;k<7;k++){let J=new Kt;J.position.set(.96,q+.205+k*.004,1.16),J.rotation.y=k*.9,B.add(J),_(.18,.11,h(4160812,.5,{side:Se}),J).rotation.x=Math.PI/2-.08}for(let[k,J]of[[0,0],[.07,.04],[-.04,.07]])u(x(.038),h(7114543,.4),.98+k,q+.27,1.14+J,B).scale.y=1.35}),rt("ma",B=>{let k=h(15318335,.75);for(let J=0;J<9;J++){let O=u(f(.3,.018,.22,.004),k,1.24+(e()-.5)*.02,q+.01+J*.02,.74,B);O.rotation.y=(e()-.5)*.15}u(f(.11,.004,.11),h(11735564,.5),1.24,q+.19,.74,B)});for(let B in st)st[B].g.visible=!0;return u(f(2.3,.84,.5),o,0,.42,-.98),u(f(2.32,.03,.52),l,0,.83,-.98),{flames:tt}}function b0({parent:i,mesh:t,vang:e,x:n,y:s,z:r,s:o=.092}){let a=new Kt;a.position.set(n,s,r),a.scale.setScalar(o),i.add(a);let l=(X,q,B=0,k=0,J=0)=>t(X,q,B,k,J,a),c=e.clone();c.vertexColors=!0,c.metalness=.82,c.roughness=.38,c.emissiveIntensity=.7,c.side=Vn;let h=e.clone();h.color.setHex(14459958),h.roughness=.42;let d=e.clone();d.color.setHex(15380800),d.roughness=.5;let u=e.clone();u.color.setHex(16507808),u.roughness=.2;let f=e.clone();f.color.setHex(3810308),f.roughness=.12,f.emissive=new Yt(0);let p=e.clone();p.color.setHex(9067538),p.roughness=.2;let x=e.clone(),m=(X,q)=>Math.exp(-((X/q)**2)),g=(X,q,B,k,J,O)=>m(X-B,J)*m(q-k,O),b=(X,q,B)=>{let k=Math.min(1,Math.max(0,(B-X)/(q-X)));return k*k*(3-2*k)},C=(X,q)=>{if(q<=X[0][0])return X[0][1];for(let B=1;B<X.length;B++)if(q<=X[B][0]){let[k,J]=X[B-1],[O,V]=X[B],y=X[Math.max(0,B-2)][1],I=X[Math.min(X.length-1,B+1)][1],P=(q-k)/(O-k);return .5*(2*J+(V-y)*P+(2*y-5*J+4*V-I)*P*P+(3*J-y-3*V+I)*P*P*P)}return X[X.length-1][1]},R=[[-1.2,.03],[-1.13,.3],[-1,.47],[-.82,.63],[-.6,.79],[-.32,.9],[-.05,.96],[.2,.93],[.45,.95],[.72,.94],[.95,.8],[1.1,.52],[1.2,.02]],T=[[-1.2,.3],[-1.13,.6],[-1,.74],[-.82,.8],[-.6,.85],[-.3,.9],[0,.89],[.25,.95],[.5,.97],[.75,.9],[.95,.72],[1.1,.45],[1.2,.05]],E=[[-1.2,.02],[-.9,.2],[-.6,.45],[-.2,.82],[.2,1.05],[.6,1.08],[.95,.85],[1.2,.05]],_=X=>-.615-.3*X*X+.012*Math.cos(X*20)*m(X,.12);function A(X,q){let B=Math.abs(X),k=0;k+=.11*g(B,q,.38,.33,.27,.085),k+=.035*g(X,q,0,.36,.11,.1),k-=.018*g(B,q,.072,.38,.024,.09),k+=.045*g(B,q,.34,.66,.26,.19);for(let[P,U]of[[.6,.009],[.74,.007]])k-=U*m(q-P-.02*Math.cos(X*7),.022)*m(X,.45);k-=.2*g(B,q,.38,.13,.19,.125),k+=.016*g(B,q,.37,-.05,.18,.05),k-=.04*g(B,q,.88,.42,.15,.25),k+=.16*g(B,q,.63,-.1,.15,.11),k-=.11*g(B,q,.58,-.5,.15,.17);let J=b(.36,-.29,q)*b(-.43,-.31,q);k+=J*(.27+.02*m(q-0,.1))*m(X,.075+.055*b(.2,-.3,q)),k+=.1*g(X,q,0,-.27,.095,.075),k+=.14*g(B,q,.14,-.32,.065,.062),k-=.05*m(Math.hypot(B-.14,(q+.32)*1.1)-.095,.018)*b(.12,.17,B),k-=.05*g(B,q,.085,-.395,.045,.02);let O=Math.min(1,Math.max(0,(-.3-q)/.42));q<-.26&&q>-.8&&(k+=(-.1*m(B-(.23+.27*Math.pow(O,.8)),.032)+.055*m(B-(.32+.27*Math.pow(O,.8)),.055))*m(q+.52,.22)),k+=.02*g(B,q,.055,-.49,.022,.06)-.022*g(X,q,0,-.49,.028,.065),k+=.06*g(X,q,0,-.63,.34,.16);let V=_(X),y=b(.34,.2,B),I=V+.066-.018*m(X,.06)+.01*m(B-.09,.06)-.2*X*X;return k+=.11*y*b(I+.012,I-.008,q)*b(V-.004,V+.025,q),k+=.135*b(.31,.1,B)*m(q-(V-.068),.046),k-=.085*b(.34,.26,B)*m(q-V,.014),k-=.035*g(X,q,0,-.775,.2,.038),k-=.03*g(B,q,.33,V,.035,.035),k+=.085*g(X,q,0,-.93,.25,.11),k}let H=(X,q)=>{let B=Math.max(.03,C(R,q)),k=Math.min(.985,Math.abs(X)/B),J=Math.pow(k,1/.86),O=Math.sqrt(1-J*J);return C(T,q)*Math.pow(O,.82)+A(X,q)*b(.2,.7,O)};{let X=Ot?150:240,q=Ot?170:260,B=[],k=[],J=[];for(let V=0;V<=q;V++){let y=V/q*2-1,I=-.1+(y<0?1.1:1.3)*(.6*y+.4*y*y*y),P=Math.max(.001,C(R,I)),U=C(T,I),N=C(E,I);for(let L=0;L<=X;L++){let v=L/X*2-1,w=Math.PI*(.38*v+.62*v*v*v),S=Math.sin(w),M=Math.cos(w),G=P*Math.sign(S)*Math.pow(Math.abs(S),.86),$=b(.2,.7,M),Z=(M>=0?U:-N)*Math.pow(Math.abs(M),.82)+($>0?A(G,I)*$:0);B.push(G,I,Z);let at=Math.abs(G),ft=_(G),yt=1,vt=0;$>.3&&(yt-=.16*g(at,I,.63,-.33,.17,.1)+.3*g(at,I,.38,.2,.17,.06)+.5*m(I-ft,.012)*b(.34,.26,at)+.55*g(at,I,.085,-.398,.04,.018),yt-=.16*m(Math.hypot(at-.14,(I+.32)*1.1)-.095,.016)*b(.12,.17,at)+.14*m(I+.775,.028)*m(G,.18),I<-.28&&I>-.8&&(yt-=.45*m(at-(.23+.27*Math.pow(Math.min(1,Math.max(0,(-.3-I)/.42)),.8)),.032)*m(I+.52,.2)),vt=b(.3,.2,at)*b(ft-.11,ft-.085,I)*b(ft+.075,ft+.045,I)),k.push(yt*(1-.08*vt),yt*(1-.27*vt),yt*(1-.34*vt))}}for(let V=0;V<q;V++)for(let y=0;y<X;y++){let I=V*(X+1)+y,P=I+X+1;J.push(I,I+1,P,P,I+1,P+1)}let O=new ve;O.setAttribute("position",new Xt(B,3)),O.setAttribute("color",new Xt(k,3)),O.setIndex(J),O.computeVertexNormals(),l(O,c)}let z=(X,q,B,k=20,J=O=>Math.pow(1-O,.75)*b(-.15,.12,O)+.04)=>{let O=new Je(X.map(N=>new Y(...N))),V=Ot?4:6;Ot&&(k=Math.max(6,Math.round(k*.55)));let y=new We(O,k,1,V),I=y.attributes.position,P=new Y,U=new Y;for(let N=0;N<=k;N++){O.getPointAt(N/k,U);let L=q*J(N/k);for(let v=0;v<=V;v++){let w=N*(V+1)+v;P.fromBufferAttribute(I,w).sub(U).multiplyScalar(L).add(U),I.setXYZ(w,P.x,P.y,P.z)}}return y.computeVertexNormals(),l(y,B)},Q=7,nt=()=>(Q=Q*16807%2147483647)/2147483647-.5;for(let X of[-1,1]){let q=X*.375,B=.13,k=.215,J=.19,O=H(q,B)-k+.082,V=(N,L,v=0)=>O+Math.sqrt(Math.max(0,(k+v)**2-N*N-L*L)),y=N=>.16*N*X,I=N=>.078*Math.pow(Math.max(0,1-(N/J)**2),.8)+y(N),P=N=>-.044*Math.max(0,1-(N/J)**2)+y(N);l(new he(k,40,30),u,q,B,O);let U=(N,L,v,w,S)=>{let M=l(new he(k+L,32,8,0,Math.PI*2,0,Math.asin(N/(k+L))),v,q,B,O);M.rotation.x=Math.PI/2-Math.asin(S/k),M.rotation.z=-Math.asin(w/k)};U(.08,.0025,p,-X*.006,.006),U(.042,.0045,f,-X*.006,.006),l(new he(.012,10,8),u,q+.016,B+.028,V(.022,.022,.005));for(let[N,L,v]of[[I,1,.1],[P,-1,.078]]){let M=[],G=[],$=[];for(let ft=0;ft<=7;ft++)for(let yt=0;yt<=36;yt++){let vt=-J*1.12+yt/36*J*2.24,Vt=ft/7,et=N(vt)+L*v*Vt,Ce=V(vt,et,.018),se=Ce*(1-b(.35,1,Vt))+(H(q+vt,B+et)+.006)*b(.35,1,Vt);M.push(q+vt,B+et,se);let me=1-.14*m(Vt-.45,.12)*(L>0?1:.5);G.push(me,me,me)}for(let ft=0;ft<7;ft++)for(let yt=0;yt<36;yt++){let vt=ft*37+yt,Vt=vt+36+1;L>0?$.push(vt,vt+1,Vt,Vt,vt+1,Vt+1):$.push(vt,Vt,vt+1,Vt,Vt+1,vt+1)}let Z=new ve;Z.setAttribute("position",new Xt(M,3)),Z.setAttribute("color",new Xt(G,3)),Z.setIndex($),Z.computeVertexNormals(),l(Z,c);let at=[];for(let ft=0;ft<=12;ft++){let yt=-J+ft/12*J*2;at.push([q+yt,B+N(yt),V(yt,N(yt),.022)])}z(at,L>0?.017:.0085,L>0?d:p,32,ft=>.45+.55*Math.sin(Math.PI*ft))}{let N=[];for(let L=0;L<=10;L++){let v=-J*.9+L/10*J*1.9,w=I(v)+.033;N.push([q+v,B+w,Math.max(H(q+v,B+w)+.008,V(v,w,.022))])}z(N,.0065,p,24,L=>Math.sin(Math.PI*(.05+.9*L)))}z([[q+X*J*.95,B+y(X*J),V(J*.95,.02,.02)],[q+X*.22,B+.05,H(q+X*.22,B+.05)+.004],[q+X*.29,B+.085,H(q+X*.29,B+.085)-.004]],.008,d,10)}let K=X=>.285+.17*Math.pow(X,.85)-.02*Math.pow(X,6);for(let X of[-1,1])for(let q=0;q<110;q++){let B=q%55/54,k=.11+.56*B+nt()*.02,J=K(B)+nt()*.085*(1-.6*B),O=k+.15+B*.04,V=K(Math.min(1.25,B+.27))+.012+nt()*.03,y=(I,P,U)=>[X*I,P,H(I,P)+U];z([y(k,J,-.006),y((k+O)/2,(J+V)/2+.012,.026),y(O,V,.012)],.016*(1-.45*B*B),d,8)}let tt=(X,q)=>H(X,q),ot=h.clone();ot.color.setHex(13670960);for(let X of[-1,1])for(let q=0;q<26;q++){let B=q%13/12,k=.02+B*.17+nt()*.012,J=-.462-B*.035+nt()*.02;z([[X*k,J,tt(k,J)-.006],[X*(k+.06),J-.04,tt(k+.06,J-.04)+.025],[X*(k+.13),J-.13-B*.03,tt(k+.13,J-.13)+.012]],.015,q%3?ot:h,14)}for(let X=0;X<144;X++){let q=X%3,B=(X/3|0)/47-.5,k=B*.56+nt()*.02,J=-.84-q*.08-B*B*.3+nt()*.07,O=Math.sin(X*1.7)*.045,V=1.85-Math.abs(B)*1.4+nt()*.22;z([[k,J,tt(k,J)-.02],[k*1.08+O,J-V*.26,1.04-q*.055-B*B*.6],[k*.72-O,J-V*.55,1.14-q*.05-B*B*.4],[k*.4+O*.8,J-V*.8,1.17-q*.045],[k*.14-O*.3,J-V,1.2-q*.04+nt()*.07]],.031,h,34)}for(let X=-5;X<=5;X++){let q=X*.012;z([[q*.9,-.76,tt(q,-.76)-.008],[q*.8,-.86,tt(q,-.86)+.035],[q*.15,-1.02+Math.abs(q),tt(0,-.93)+.075]],.0105,X%2?ot:h,10)}let st=e.clone();st.color.setHex(12159016),st.roughness=.46;for(let X of[-1,1]){for(let q=0;q<14;q++){let B=q/13;z([[X*.9,.72,.46-B*.5],[X*.985,.48-B*.04,.34-B*.46],[X*1,.34-B*.1,.1-B*.46],[X*.9,.2-B*.2,-.3-B*.45]],.024,st,16)}for(let q=0;q<6;q++){let B=q/5;z([[X*.93,.42-B*.08,.4-B*.09],[X*.985,.24-B*.07,.36-B*.07],[X*.96,.08-B*.06,.34-B*.04]],.022,h,12)}}for(let X of[-1,1]){let q=(J,O)=>z(J.map(([V,y,I])=>[X*V,y,I]),O,e,24,()=>1);q([[.94,.14,.14],[1.04,.3,.02],[1.06,.16,-.14],[1.02,-.14,-.08],[.97,-.3,.03],[.93,-.22,.12]],.045),q([[.97,.1,.06],[1,.16,-.03],[.99,-.06,-.05],[.96,-.12,.03]],.03),l(new he(.17,20,14),e,X*.945,0,-.01).scale.set(.35,1.45,.9),l(new he(.09,16,12),e,X*.93,-.27,.02).scale.set(.5,1.2,.8)}l(new he(1,48,32,Math.PI*.94,Math.PI*1.12),st,0,.12,-.1).scale.set(1,1.08,1.02);for(let X=0;X<46;X++){let q=Math.PI*(.6+.8*(X/45)),B=Math.sin(q),k=Math.cos(q);z([[B*.99,.72,k*1.03-.1],[B*1.02,.15,k*1.04-.1],[B*.86,-.42,k*.9-.1],[B*.62,-.72,k*.62-.1]],.035,st,18)}let rt=e.clone();rt.color.setHex(13868084),rt.roughness=.42;let ht=(X,q,B,k,J)=>{let O=[];for(let V=0;V<48;V++){let y=V/48*Math.PI*2,I=Math.sin(y),P=Math.cos(y),U=X+.1*P-.1+k*I,N=C(R,Math.min(1.05,U))+q,L=(P>=0?C(T,Math.min(1.05,U)):C(E,U))+q;O.push(new Y(N*Math.sign(I)*Math.pow(Math.abs(I),.86),U,L*Math.sign(P)*Math.pow(Math.abs(P),.82)))}l(new We(new Je(O,!0),160,B,12,!0),J)};ht(.85,.12,.115,0,x),[[1.01,.18,.08],[1.17,.17,.12],[1.31,.07,.15]].forEach(([X,q,B],k)=>{ht(X,q,.12,B,k%2?x:rt),ht(X+.015,q-.006,.12,-B,k%2?rt:x)}),l(new he(1.11,56,28,0,Math.PI*2,0,Math.PI/2),x,0,1.17,-.09).scale.set(1,.62,1.08);for(let X of[-1,1]){let q=z([[X*.14,.78,-1.1],[X*.3,.3,-1.2],[X*.34,-.3,-1.13],[X*.42,-.85,-1.08]],.17,rt,24,k=>.55+.45*k),B=q.geometry.attributes.position;for(let k=0;k<B.count;k++)B.setZ(k,-1.14+(B.getZ(k)+1.14)*.45);q.geometry.computeVertexNormals()}{let X=C(T,.97)+.31;for(let q=0;q<8;q++){let B=q/8*6.2832;l(new he(.05,10,8),x,Math.cos(B)*.095,1.02+Math.sin(B)*.095,X-.03).scale.set(1,1,.6)}l(new he(.07,18,14),u,0,1.02,X)}return a}function T0({parent:i,mesh:t,x:e,y:n,z:s,k:r=1}){let o=new Kt;o.position.set(e,n,s),o.scale.setScalar(r),i.add(o);let a=(y,I,P,U)=>{let N=document.createElement("canvas");N.width=y,N.height=I,P(N.getContext("2d"),y,I);let L=new an(N);return U&&(L.colorSpace=Le),L.anisotropy=8,L},l=new Fe({color:15907912,metalness:.92,roughness:.34,emissive:3810820,side:Se}),c=l.clone();c.color.setHex(12881708),c.roughness=.44;let h=(y,I=5)=>{let P=l.clone();return P.bumpMap=y,P.bumpScale=I,P},d=Ot?56:96,u=(y,I,P=0,U=0,N=0)=>t(y,I,P,U,N,o),f=(y,I,P,U,N,L)=>{let v=u(new he(y,Ot?14:24,Ot?10:18),I,P,U,N);return L&&v.scale.set(...L),v},p=(y,I,P,U=l,N=24)=>{let L=new Je(y.map(G=>new Y(...G))),v=new We(L,N,1,12),w=v.attributes.position,S=new Y,M=new Y;for(let G=0;G<=N;G++){L.getPointAt(G/N,M);let $=I+(P-I)*(G/N);for(let Z=0;Z<=12;Z++){let at=G*13+Z;S.fromBufferAttribute(w,at).sub(M).multiplyScalar($).add(M),w.setXYZ(at,S.x,S.y,S.z)}}return v.computeVertexNormals(),u(v,U)},x=(y,I,P,U,N,L=Math.PI/2,v=1,w=l)=>{let S=u(new ye(y,I,8,d),w,P,U,N);return S.rotation.x=L,S.scale.y=v,S},m=(y,I,P=0)=>{let U=[],N=[],L=[],v=d,w=y[0][0],S=y[y.length-1][0];y.forEach(([G,$,Z,at=0])=>{let ft=(G-w)/(S-w);for(let yt=0;yt<=v;yt++){let vt=(yt/v-.5)*6.2832,Vt=1+P*Math.pow(1-ft,1.6)*(Math.sin(vt*9+.6)*.7+Math.sin(vt*17)*.3);U.push(Math.sin(vt)*$*Vt,G,Math.cos(vt)*Z*Vt+at),N.push(yt/v,ft)}});for(let G=0;G<y.length-1;G++)for(let $=0;$<v;$++){let Z=G*(v+1)+$,at=Z+v+1;L.push(Z,Z+1,at,at,Z+1,at+1)}let M=new ve;return M.setAttribute("position",new Xt(U,3)),M.setAttribute("uv",new Xt(N,2)),M.setIndex(L),M.computeVertexNormals(),u(M,I)},g=.24,b=new Ue(.29*Math.SQRT2,.35*Math.SQRT2,g,4,1).rotateY(Math.PI/4);u(b,l,0,g/2+.035,0).scale.z=.62,u(new Ye(.73,.035,.47),c,0,.018,0),u(new Ye(.6,.025,.39),l,0,g+.047,0);let C=a(1024,384,(y,I,P)=>{y.fillStyle="#c89530",y.fillRect(0,0,I,P),y.strokeStyle="#5a3a06",y.lineWidth=9,y.strokeRect(14,14,I-28,P-28),y.lineWidth=4,y.strokeRect(34,34,I-68,P-68),y.fillStyle="#4a2e02",y.textAlign="center",y.font="bold 58px serif",y.fillText("QU\u1ED0C C\xD4NG TI\u1EBET CH\u1EBE",I/2,116),y.fillText("H\u01AFNG \u0110\u1EA0O \u0110\u1EA0I V\u01AF\u01A0NG",I/2,190),y.font="bold 100px serif",y.fillText("TR\u1EA6N QU\u1ED0C TU\u1EA4N",I/2,312)},!0),R=u(new Ee(.5,.19),new Fe({map:C,metalness:.45,roughness:.4,emissive:16777215,emissiveMap:C,emissiveIntensity:.16}),0,g/2+.035,.214);R.rotation.x=-Math.atan(.06*.62/g);let T=g+.06;for(let y of[-1,1])p([[y*.085,T+.42,0],[y*.11,T+.22,.01],[y*.125,T+.05,.015]],.078,.062,l,10),x(.068,.009,y*.118,T+.17,.012),f(.066,l,y*.132,T+.035,.06,[.95,.6,1.75]),p([[y*.135,T+.03,.14],[y*.14,T+.04,.19],[y*.142,T+.085,.185]],.034,.012,l,10),x(.06,.008,y*.132,T+.012,.06,Math.PI/2,1.75);let E=a(1024,512,(y,I,P)=>{y.fillStyle="#808080",y.fillRect(0,0,I,P),y.lineCap="round";let U=(N,L)=>{y.lineWidth=N,y.strokeStyle="#fff",y.beginPath(),L(),y.stroke(),y.lineWidth=N*.4,y.strokeStyle="#222",y.beginPath(),L(),y.stroke()};for(let N=0;N<3;N++)for(let L=-1;L<22;L++)for(let v of[30,19,9])U(5,()=>y.arc(L*50+N%2*25,P-16-N*24,v,Math.PI,0));for(let N=-1;N<7;N++){let L=N*170+60;U(9,()=>{y.moveTo(L,P-92),y.bezierCurveTo(L+20,P-210,L+110,P-230,L+130,P-150),y.bezierCurveTo(L+142,P-100,L+80,P-96,L+78,P-140)}),U(7,()=>{y.arc(L+42,P-150,26,0,4.6)}),U(7,()=>{y.moveTo(L+120,P-100),y.quadraticCurveTo(L+150,P-190,L+182,P-112)})}U(8,()=>{y.moveTo(0,P-6),y.lineTo(I,P-6)}),U(6,()=>{y.moveTo(I*.5,0),y.quadraticCurveTo(I*.54,P*.6,I*.62,P)})});m([[T+.2,.3,.2,.012],[T+.3,.27,.175,.008],[T+.45,.215,.14],[T+.6,.17,.12],[T+.71,.155,.11]],h(E,7),.085),m([[T+.2,.3,.2,.012],[T+.205,.285,.188,.012]],c,.085);let _=new Ee(1,1,16,20),A=_.attributes.position;for(let y=0;y<A.count;y++){let I=A.getX(y)*2,P=.5-A.getY(y),U=.07+.075*P;A.setXYZ(y,I*U+.012*P,T+.69-P*.47,.122+.105*Math.pow(P,1.3)-I*I*.028+Math.sin(I*5)*.006*P)}_.computeVertexNormals(),u(_,h(E,6));for(let y of[-1,1])p([[y*.072,T+.69,.098],[y*.105,T+.48,.14],[y*.155,T+.22,.205]],.006,.006,c,16);let H=a(512,256,(y,I,P)=>{y.fillStyle="#808080",y.fillRect(0,0,I,P),y.strokeStyle="#a8a8a8",y.lineWidth=4;for(let U=0;U<5;U++)for(let N=0;N<9;N++)y.beginPath(),y.arc(N*62+U%2*31,U*56+20,17,.5,5.4),y.stroke()});m([[T+.71,.155,.11],[T+.8,.165,.118],[T+.92,.215,.135],[T+1.01,.23,.13],[T+1.08,.195,.11],[T+1.125,.115,.085],[T+1.15,.065,.065]],h(H,2.5)),m([[T+1.135,.072,.07,.004],[T+1.178,.058,.058,.006]],h(H,3)),x(.059,.006,0,T+1.178,.006,Math.PI/2,1,c),x(.065,.0035,0,T+1.159,.005,Math.PI/2,1,c),x(.073,.007,0,T+1.138,.004),p([[.05,T+1.135,.06],[.105,T+1.05,.112],[.165,T+.92,.112],[.17,T+.78,.09]],.008,.008,c,24);let z=a(512,512,(y,I)=>{y.fillStyle="#666",y.fillRect(0,0,I,I),y.lineCap="round",y.lineJoin="round";let P=(N,L,v="#fff")=>{y.lineWidth=N,y.strokeStyle=v,y.beginPath(),L(),y.stroke()};P(22,()=>y.rect(14,14,I-28,I-28)),P(8,()=>y.rect(44,44,I-88,I-88));let U=()=>{y.moveTo(256,190),y.bezierCurveTo(390,185,420,330,320,385),y.bezierCurveTo(230,435,110,380,125,285),y.bezierCurveTo(135,225,215,235,210,295),y.bezierCurveTo(212,345,300,345,300,295)};P(46,U),P(30,U,"#aaa");for(let N=0;N<26;N++){let L=N/26*6.2832,v=262+Math.cos(L)*130,w=302+Math.sin(L)*88;P(5,()=>y.arc(v,w,14,L-.6,L+2.2))}y.fillStyle="#ddd",y.beginPath(),y.ellipse(256,155,58,52,0,0,7),y.fill();for(let N of[-1,1]){let L=v=>256+N*v;y.fillStyle="#fff",y.beginPath(),y.arc(L(24),142,15,0,7),y.fill(),y.fillStyle="#222",y.beginPath(),y.arc(L(24),143,7,0,7),y.fill(),P(10,()=>{y.moveTo(L(28),108),y.quadraticCurveTo(L(50),70,L(100),66)}),P(7,()=>{y.moveTo(L(58),82),y.lineTo(L(66),56)}),P(6,()=>{y.moveTo(L(20),182),y.bezierCurveTo(L(80),215,L(95),150,L(150),170)});for(let v=0;v<4;v++)P(8,()=>{y.moveTo(L(52),135+v*17),y.quadraticCurveTo(L(92),128+v*24,L(100-v*6),108+v*30)});P(12,()=>{y.moveTo(L(108),300),y.quadraticCurveTo(L(160),270,L(168),232)});for(let v of[-20,0,20])P(6,()=>{y.moveTo(L(166),238),y.lineTo(L(168+v),206)});for(let[v,w]of[[165,100],[172,368]])P(7,()=>y.arc(L(v),w,24,.3,5.4)),P(6,()=>y.arc(L(v-4),w+3,10,.3,5.4))}P(8,()=>y.arc(256,178,26,.2,2.94),"#333"),P(7,()=>y.arc(256,160,12,3.3,6.1),"#333");for(let N=0;N<7;N++)for(let L of[30,17])P(5,()=>y.arc(76+N*60,462,L,Math.PI,0))}),Q=new Ee(.19,.175,12,12),nt=Q.attributes.position;for(let y=0;y<nt.count;y++){let I=nt.getX(y);nt.setZ(y,-I*I*1.9+nt.getY(y)*.02)}Q.computeVertexNormals();let K=h(z,9);K.map=a(512,512,y=>{y.drawImage(z.image,0,0),y.globalCompositeOperation="screen",y.fillStyle="#777",y.fillRect(0,0,512,512)},!0),u(Q,K,0,T+.925,.145);for(let y of[-1,1])p([[y*.096,T+.838,.133],[y*.096,T+1.012,.135]],.006,.006,l,4),p([[-.096,T+.925+y*.088,.13],[0,T+.925+y*.088,.15],[.096,T+.925+y*.088,.13]],.006,.006,l,12);m([[T+.7,.166,.122],[T+.745,.168,.124],[T+.79,.17,.122]],c);for(let y of[.703,.787])x(.169,.008,0,T+y,0,Math.PI/2,.73);for(let y=-3;y<=3;y++){let I=y*.36;f(.018,l,Math.sin(I)*.17,T+.745,Math.cos(I)*.126,[1.3,1,.55])}f(.034,l,.085,T+.715,.118,[1,1,.7]),x(.026,.009,.085,T+.715,.143,0);for(let y of[0,1])p([[.085,T+.7,.14],[.09+y*.035,T+.58,.17+y*.004],[.085+y*.055,T+.45,.175]],.014,.008,l,16);let tt=new Ee(1,1,36,24),ot=tt.attributes.position;for(let y=0;y<ot.count;y++){let I=ot.getX(y)*2,P=.5-ot.getY(y),U=.2+.15*Math.pow(P,.8);ot.setXYZ(y,I*U,T+1.09-P*1,-.1-.135*P+Math.pow(Math.abs(I),2.2)*.085*(1-P*.6)+Math.sin(I*11+P*2)*.026*P)}tt.computeVertexNormals(),u(tt,c);let st=y=>new Y(...y),rt=(y,I,P,U,N)=>{let L=st(y),v=st(I).normalize(),w=new Y(0,0,1).addScaledVector(v,-v.z).normalize(),S=new Y().crossVectors(v,w).multiplyScalar(P),M=(Z,at,ft=U)=>L.clone().addScaledVector(v,Z).addScaledVector(w,Math.cos(at)*ft).addScaledVector(S,Math.sin(at)*ft).toArray();[.03,.01,-.01,-.03].forEach((Z,at)=>{let ft=at===3?.0088:.0102,yt=U+ft*.8;p([M(Z,-1.1,yt),M(Z,-.15,yt+.006),M(Z,.9,yt),M(Z,2,yt),M(Z-.002,2.9,yt-.002)],ft*1.08,ft*.8,l,18),f(ft*1.12,l,...M(Z,-.1,yt+.005)),f(ft*.8,l,...M(Z-.002,2.9,yt-.002))});let G=st(M(0,-1.45,U+.016));f(.03,l,G.x,G.y,G.z,[.8,1.35,1]).quaternion.setFromUnitVectors(new Y(0,1,0),v),p([M(.028,-1.6,U+.022),M(.05,-2.4,U+.016),M(.04,-3.45,U+.008)],.015,.009,l,12),f(.009,l,...M(.04,-3.45,U+.008)),p([G.toArray(),G.clone().lerp(st(N),.55).toArray(),N],.026,.03,l,10)},ht=(y,I,P,U)=>{let N=(w,S,M,G=[0,0,0])=>w.map(($,Z)=>$+(S[Z]-$)*M+G[Z]);p([y,N(y,I,.5,[Math.sign(y[0])*.012,0,0]),I],.072,.062,l,18),f(.062,l,...I),f(.056,l,...y),p([I,N(I,P,.5),P],.062,.054,l,18);let L=st(P).sub(st(I)).normalize();for(let[w,S]of[[0,.054]]){let M=st(P).addScaledVector(L,-w);u(new ye(S,.006,8,d),c,M.x,M.y,M.z).quaternion.setFromUnitVectors(new Y(0,0,1),L)}f(.046,c,...st(P).addScaledVector(L,-.012).toArray()),p([N(I,P,.65,[0,-.025,0]),N(I,U,.6),U],.045,.01,l,16).geometry.computeBoundingBox(),p([I,N(I,U,.6),U],.052,.008,c,16)},X=-.095,q=.215;ht([-.17,T+1.045,0],[-.272,T+.855,.005],[-.178,T+.848,.168],[-.262,T+.64,.04]),p([[X-.008,T+.71,q],[X+.008,T+1.03,q]],.025,.025,l,4);for(let[y,I,P]of[[.71,-.008,.033],[.74,-.0065,.029],[1,.0065,.029],[1.03,.008,.033]])x(P-.006,.007,X+I,T+y,q);f(.02,l,X+.01,T+1.05,q),f(.019,l,X-.01,T+.69,q),rt([X-.001,T+.852,q],[.05,1,0],1,.025,[-.172,T+.848,.172]);let B=st([.228,T+.755,.152]),k=st([.352,T+.03,.07]),J=B.clone().sub(k).normalize(),O=y=>B.clone().lerp(k,y),V=(y,I,P,U,N=l)=>p([O(y).toArray(),O(I).toArray()],P,U,N,8);ht([.17,T+1.045,0],[.292,T+.85,-.012],[.296,T+.718,.112],[.305,T+.55,-.005]),V(.02,.185,.016,.016,c);for(let y of[.04,.165])V(y-.006,y+.006,.02,.02);{let y=O(0);f(.027,l,y.x,y.y,y.z,[1.1,.85,.8]).quaternion.setFromUnitVectors(new Y(0,1,0),J)}rt(O(.105).toArray(),J.toArray(),-1,.016,[.292,T+.712,.118]);{let y=O(.2),I=new Kt;I.position.copy(y),I.quaternion.setFromUnitVectors(new Y(0,1,0),J),o.add(I),t(new Ye(.11,.022,.04),l,0,0,0,I);for(let P of[-1,1])t(new he(.019,14,10),l,P*.06,.006,0,I);t(new he(.024,16,12),c,0,-.008,0,I).scale.set(1,1.2,.95)}{let y=O(.21),I=O(1),P=y.distanceTo(I),U=new Ue(.027,.019,P,20),N=u(U,c,...y.clone().lerp(I,.5).toArray());N.scale.z=.6,N.quaternion.setFromUnitVectors(new Y(0,1,0),J);for(let L of[.24,.45,.72,.97]){let v=O(L),w=.028-.009*(L-.21),S=x(w,.006,v.x,v.y,v.z);S.quaternion.setFromUnitVectors(new Y(0,0,1),J),S.scale.set(1,.65,1)}f(.022,l,I.x,I.y,I.z,[1,1.2,.7])}return p([[0,T+1.13,.004],[0,T+1.24,.014]],.05,.048,l,4),b0({parent:o,mesh:t,vang:l,x:0,y:T+1.29,z:.022,s:.094}),o}function w0({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:l,lacq:c,gold:h,bronze:d,brass:u,M:f,altar:p,batHuong:x,den:m,hoanh:g,grp:b}){let C=new Qe({color:15659244,roughness:.12,clearcoat:1}),R={},T=(v,w=.5)=>R[v+":"+w]=R[v+":"+w]||f({color:v,roughness:w}),E=(v,w,S,M,G=C)=>t(s([[0,0],[M*.55,0],[M*.6,.012],[M,.035],[M*.96,.045],[0,.022]],28),G,v,w,S);function _(v,w,S,M=1){t(s([[0,0],[.11,0],[.05,.05],[.06,.1],[.22,.13],[.21,.145],[0,.135]],32),u,v,w,S).scale.setScalar(M);let G=($,Z,at,ft,yt)=>t(r(ft*M),yt,v+$*M,w+Z*M,S+at*M);G(0,.24,-.02,.095,T(13226058,.45)),o([[v,w+.32*M,S-.02*M],[v,w+.37*M,S-.02*M]],.008*M,.006*M,T(5925666),i,2,5);for(let $=0;$<9;$++){let Z=-.5+$*.26;o([[v+Math.cos(Z)*.07*M,w+.16*M,S+Math.sin(Z)*.07*M],[v+Math.cos(Z)*.19*M,w+.16*M,S+Math.sin(Z)*.19*M],[v+Math.cos(Z)*.22*M,w+.25*M,S+Math.sin(Z)*.22*M]],.026*M,.012*M,T(15254060),i,8,7)}[[-.13,.19,.04,15235343],[-.11,.19,-.09,12788250],[.02,.19,-.14,15245328],[.13,.19,-.08,8824878],[-.07,.2,.12,12788250]].forEach(([$,Z,at,ft])=>G($,Z,at,.052,T(ft,.4)))}function A(v,w,S,M=1,G=!1){t(s([[0,0],[.07,0],[.11,.12],[.05,.28],[.08,.36],[0,.34]],28),C,v,w,S).scale.setScalar(M);for(let $=0;$<11;$++){let Z=(Mt()-.5)*.36*M,at=(.48+Mt()*.32)*M,ft=(Mt()-.5)*.1*M;o([[v,w+.3*M,S],[v+Z,w+at,S+ft]],.006,.006,T(4155942),i,2,5);let yt=G?$%3?15899572:16773870:[16041500,13115167,16774894][$%3],vt=t(r(.042*M),T(yt),v+Z,w+at,S+ft);vt.scale.y=G?1.4:.7,$%2&&t(r(.05*M),T(4880940),v+Z*.6,w+at*.72,S+ft).scale.set(1,.18,.55)}}function H(v,w,S,M=1){for(let[G,$,Z]of[[-.085,0,0],[.085,0,0],[0,.085,0]]){e(.16*M,.078*M,.16*M,T(5204778,.7),v+G*M,w+(.04+$)*M,S+Z*M);for(let at of[-1,1])e(.009*M,.082*M,.163*M,T(12067610),v+(G+at*.028)*M,w+(.04+$)*M,S+Z*M)}}function z(v,w,S,M=1){E(v,w,S,.17*M);let G=t(r(.12*M),T(14178076,.85),v,w+.04*M,S);G.scale.y=.55;let $=T(14721594,.35);t(r(.075*M),$,v,w+.14*M,S).scale.set(1.35,.9,1),o([[v+.07*M,w+.16*M,S],[v+.12*M,w+.22*M,S],[v+.11*M,w+.27*M,S]],.028*M,.018*M,$,i,8,8),t(r(.028*M),$,v+.115*M,w+.28*M,S),t(r(.013*M),T(12788250),v+.11*M,w+.308*M,S);for(let Z of[-1,1])t(r(.038*M),$,v-.02*M,w+.14*M,S+Z*.065*M).scale.set(1.5,.8,.5)}function Q(v,w,S,M=1){E(v,w,S,.13*M,u);for(let[G,$,Z]of[[-.05,.02,15853256],[.05,.02,15853256],[0,-.05,14169386]])t(n(.022*M,.038*M,.11*M,16),T(Z),v+G*M,w+.085*M,S+$*M),t(n(.024*M,.024*M,.012*M,16),T(14263580,.3),v+G*M,w+.144*M,S+$*M)}function nt(v,w,S,M=1){E(v,w,S,.12*M);for(let G=0;G<6;G++){let $=G*.5-1.3,Z=t(r(.05*M),T(4028970,.45),v+Math.sin($)*.05*M,w+(.05+G*.003)*M,S+Math.cos($)*.03*M);Z.scale.set(.7,.14,1.2),Z.rotation.y=$}for(let G=0;G<3;G++)t(r(.028*M),T(10135602,.4),v+(G-1)*.05*M,w+.085*M,S-.02*M).scale.y=1.25}function K(v,w,S,M=1){t(s([[0,0],[.055,0],[.085,.08],[.07,.15],[.022,.2],[.02,.27],[.033,.29],[0,.29]],24),C,v-.2*M,w,S).scale.setScalar(M),t(r(.028*M),T(12067610),v-.2*M,w+.31*M,S),e(.3*M,.018*M,.11*M,c,v+.03*M,w+.01*M,S);for(let G=-1;G<=1;G++)t(s([[0,0],[.022,0],[.038,.048],[.033,.048],[0,.014]],16),C,v+(.03+G*.095)*M,w+.019*M,S).scale.setScalar(M)}function tt(v,w,S,M=1){E(v,w,S,.13*M,u);for(let G=0;G<5;G++)e(.16*M,.014*M,.09*M,T(G%2?14263580:13119518,.6),v+(Mt()-.5)*.01,w+(.03+G*.015)*M,S)}function ot(v,w,S,M=1){let G=T(7027238,.3);e(.4*M,.018*M,.17*M,c,v,w+.01*M,S),t(r(.065*M),G,v-.11*M,w+.075*M,S).scale.y=.8,t(n(.028*M,.034*M,.018*M,12),G,v-.11*M,w+.135*M,S),o([[v-.06*M,w+.07*M,S],[v-.01*M,w+.11*M,S]],.012*M,.007*M,G,i,4,6);for(let $=0;$<2;$++)t(s([[0,0],[.02,0],[.035,.045],[.03,.045],[0,.012]],14),C,v+(.06+$*.085)*M,w+.019*M,S).scale.setScalar(M)}function st(v,w,S){t(n(.5,.47,.035,48),u,v,w+.018,S).scale.z=.62;let M=w+.036,G=(Z,at,ft)=>{t(s([[0,0],[.035,0],[.085,.075],[.078,.075],[0,.04]],24),C,v+Z,M,S+at),t(n(.072,.072,.008,20),T(ft,.3),v+Z,M+.062,S+at)},$=(Z,at)=>E(v+Z,M,S+at,.1);G(0,-.02,13148746),G(-.3,-.1,9075258),$(.19,-.1);for(let Z=0;Z<6;Z++)t(n(.028,.028,.022,14),T(15124660),v+.19+Math.cos(Z*1.05)*.045,M+.05,S-.1+Math.sin(Z*1.05)*.045);$(-.17,.1);for(let Z=0;Z<5;Z++)e(.028,.02,.085,T(12614202),v-.23+Z*.03,M+.05,S+.1);$(.14,.11);for(let Z=0;Z<6;Z++)o([[v+.09+Z%3*.035,M+.05+(Z>2?.03:0),S+.075],[v+.11+Z%3*.035,M+.05+(Z>2?.03:0),S+.145]],.017,.017,T(11561502,.6),i,2,8);$(.36,.04),t(r(.075),T(16052452,.85),v+.36,M+.035,S+.04).scale.y=.55,$(-.37,.07);for(let Z=0;Z<9;Z++)t(r(.022),T(4885034),v-.37+(Mt()-.5)*.09,M+.05,S+.07+(Mt()-.5)*.09).scale.y=.6;for(let Z=-2;Z<=2;Z++)o([[v+Z*.035,M+.012,S+.2],[v+Z*.035+.02,M+.012,S+.3]],.005,.004,c,i,2,5)}let rt=f({color:16766106,emissive:16751156,emissiveIntensity:1.5,roughness:.9}),ht=document.createElement("canvas");ht.width=ht.height=128;{let v=ht.getContext("2d"),w=v.createRadialGradient(64,64,4,64,64,64);w.addColorStop(0,"rgba(255,190,90,.75)"),w.addColorStop(.35,"rgba(255,140,40,.25)"),w.addColorStop(1,"rgba(255,120,20,0)"),v.fillStyle=w,v.fillRect(0,0,128,128)}let X=new an(ht),q=[];function B(v,w,S,M){let G=b(v,w,S);G.scale.setScalar(M);let $=(at,ft,yt)=>t(at,ft,0,yt,0,G);$(s([[0,0],[.085,0],[.125,.028],[.11,.045],[0,.045]],6),u,0),$(n(.066,.066,.15,6),rt,.12);for(let at=0;at<6;at++){let ft=at/6*6.2832;t(n(.008,.008,.155,6),d,Math.sin(ft)*.078,.12,Math.cos(ft)*.078,G);let yt=ft+.5236;t(a(.008,.15,.004),d,Math.sin(yt)*.06,.12,Math.cos(yt)*.06,G).rotation.y=yt}for(let at of[.048,.1,.145,.195])$(s([[.072,0],[.084,0],[.084,.009],[.072,.009]],6),d,at);$(s([[0,.195],[.165,.195],[.172,.212],[.115,.222],[.07,.25],[.035,.285],[0,.29]],6),u,0);for(let at=0;at<6;at++){let ft=at/6*6.2832,yt=Math.sin(ft),vt=Math.cos(ft);o([[yt*.15,.208,vt*.15],[yt*.182,.214,vt*.182],[yt*.196,.242,vt*.196]],.012,.004,u,G,6,6)}$(s([[0,0],[.022,.004],[.032,.028],[.012,.052],[0,.068]],16),h,.287);let Z=new jn(new Gn({map:X,transparent:!0,depthWrite:!1,blending:Ni,opacity:.6}));Z.position.set(v,w+.13*M,S+.05),Z.scale.setScalar(.85*M),q.push({sp:Z,p:Mt()*6})}function k(v,w,S,M=1){t(s([[0,0],[.11,0],[.085,.03],[.03,.07],[.026,.13],[.05,.16],[0,.16]],6),u,v,w,S).scale.setScalar(M),B(v,w+.155*M,S,M)}function J(v,w,S,M=1){t(s([[0,0],[.19,0],[.17,.05],[.08,.11],[.045,.2],[.035,.5],[.055,.55],[.035,.6],[.04,.88],[.085,.95],[0,.95]],24),d,v,w,S).scale.setScalar(M),B(v,w+.945*M,S,M*1.25)}let O=()=>{for(let v of q)i.add(v.sp)},V=v=>{for(let w of q)w.sp.material.opacity=.52+Math.sin(v*3.1+w.p)*.07+Math.sin(v*7.7+w.p*2)*.04};function y(v,w,S,M=1,G="quan"){let $=b(v,w,S);$.scale.setScalar(M);let Z=d,at=(vt,Vt,et,Ce,se,me)=>{let At=t(r(vt),Vt,et,Ce,se,$);return me&&At.scale.set(...me),At},ft=(vt,Vt,et,Ce=Z)=>o(vt,Vt,et,Ce,$,16,10);e(.62,.08,.46,h,0,.04,0,$),e(.52,.1,.38,Z,0,.13,0,$),e(.56,.5,.06,Z,0,.43,-.2,$);for(let vt of[-1,1])ft([[vt*.29,.14,-.18],[vt*.3,.38,-.16],[vt*.3,.38,.14],[vt*.34,.4,.2]],.032,.032,h),ft([[vt*.28,.66,-.2],[vt*.37,.73,-.2]],.03,.022,h);t(s([[0,0],[.27,0],[.25,.07],[.16,.13],[0,.14]],32),Z,0,.17,.02,$).scale.set(1,1.5,.8),t(s([[0,0],[.15,0],[.13,.12],[.17,.28],[.14,.34],[.05,.38],[0,.38]],32),Z,0,.28,-.03,$).scale.z=.72;let yt=t(new ye(.15,.018,8,32),h,0,.39,-.02,$);yt.rotation.x=Math.PI/2,yt.scale.y=.76;for(let vt of[-1,1])ft([[vt*.13,.6,-.03],[vt*.24,.46,.02],[vt*.17,.39,.13],[vt*.05,.43,.17]],.065,.045),at(.032,Z,vt*.04,.44,.18),at(.055,Z,vt*.09,.19,.23,[1,.6,1.5]);at(.092,Z,0,.73,0,[.95,1.12,.95]),at(.018,Z,0,.72,.092,[.8,1.4,1]);for(let vt of[-1,1])ft([[vt*.012,.755,.09],[vt*.042,.766,.082],[vt*.066,.75,.062]],.007,.004),at(.011,Z,vt*.034,.737,.082,[1.4,.6,1]),at(.022,Z,vt*.093,.72,0,[.6,1.3,1]);for(let vt=-2;vt<=2;vt++)ft([[vt*.022,.675,.075],[vt*.033,.58-(2-Math.abs(vt))*.02,.13],[vt*.028,.5-(2-Math.abs(vt))*.03,.13]],.013,.003);if(G==="quan"){t(n(.085,.095,.07,24),Z,0,.82,-.005,$),t(n(.06,.08,.08,24),Z,0,.88,-.03,$);for(let vt of[-1,1])e(.15,.04,.012,h,vt*.15,.84,-.08,$).rotation.z=vt*.15;e(.035,.22,.012,h,0,.53,.19,$).rotation.x=-.25}else if(G==="tuong"){t(s([[.1,0],[.11,.03],[.075,.09],[.03,.13],[0,.14]],24),Z,0,.79,0,$),at(.022,h,0,.95,0),ft([[0,.93,0],[0,1,-.04],[.02,.99,-.11]],.018,.004,h);for(let vt of[-1,1])at(.075,Z,vt*.17,.6,-.02,[1.1,.75,1]),ft([[vt*.08,.8,0],[vt*.14,.85,-.02]],.02,.008,h);ft([[-.19,.2,.17],[-.05,.43,.2]],.015,.015,h),ft([[-.05,.43,.2],[.02,.55,.2]],.02,.012,Z),at(.04,h,0,.45,.16)}else at(.097,Z,0,.775,-.008,[1,.62,1]),at(.025,h,0,.85,-.008),ft([[.2,.17,.2],[.14,.45,.19],[.12,.62,.17]],.014,.012,h),at(.038,h,.12,.65,.17),at(.075,Z,0,.38,.07,[1.15,1,.9])}function I(v,w,S,M,G=1){e(.34*G,.08*G,.16*G,h,v,w+.04*G,S),e(.26*G,.05*G,.12*G,c,v,w+.105*G,S),e(.22*G,.56*G,.04*G,h,v,w+.41*G,S);let $=sn(.18,.5,(Z,at,ft)=>{An(Z,0,0,at,ft,at*.13),[...M].forEach((yt,vt)=>Fn(Z,yt,at/2,ft*.17+vt*ft*(M.length>4?.135:.21),at*.52))},{depth:.02});$.scale.setScalar(G),$.position.set(v,w+.41*G,S+.025*G),i.add($);for(let Z of[-1,1])o([[v+Z*.11*G,w+.68*G,S],[v+Z*.15*G,w+.73*G,S],[v+Z*.1*G,w+.76*G,S]],.022*G,.008*G,h,i,8,7);t(r(.04*G),h,v,w+.74*G,S)}function P(v,w,S){let M=document.createElement("canvas");M.width=768,M.height=768;let G=M.getContext("2d");G.fillStyle="#b9120f",G.fillRect(0,0,768,768),G.strokeStyle="#e8bd45",G.lineWidth=18,G.strokeRect(14,14,740,740),G.fillStyle="#ffd632",G.beginPath();for(let Z=0;Z<10;Z++){let at=-Math.PI/2+Z*Math.PI/5,ft=Z%2?70:182;G.lineTo(384+Math.cos(at)*ft,250+Math.sin(at)*ft)}G.fill(),G.textAlign="center",G.font="bold 58px serif",G.fillText("CH\u1EE6 T\u1ECACH",384,510),G.font="bold 86px serif",G.fillText("H\u1ED2 CH\xCD MINH",384,610),G.font="34px serif",G.fillText("Kh\xF4ng c\xF3 g\xEC qu\xFD h\u01A1n \u0111\u1ED9c l\u1EADp, t\u1EF1 do",384,694);let $=new an(M);$.colorSpace=Le,$.anisotropy=8,e(1.22,1.22,.05,h,v,w,S-.03),t(new Ee(1.14,1.14),f({map:$,emissive:16777215,emissiveMap:$,emissiveIntensity:.18,roughness:.6}),v,w,S+.002)}function U(v,w,S,M){let G=M.kieu==="tran"?3.22:2.75;e(1.95,G,.07,l,v,w+G/2,S-.55);for(let Z of[-1,1])e(.09,G+.05,.12,c,v+Z*.98,w+G/2+.025,S-.53);p(v,w,S,1.75,.8,.98);let $=w+1.03;M.bac?P(v,w+1.95,S-.47):M.kieu==="tran"?(e(.82,.28,.46,c,v,$+.14,S-.24),T0({parent:i,mesh:t,x:v,y:$+.28,z:S-.24,k:.84}),g(M.chu,v,w+3.03,S-.47,1.45,.3)):(e(.7,.28,.3,c,v,$+.14,S-.22),y(v,$+.28,S-.22,.82,M.kieu),g(M.chu,v,w+2.42,S-.47,1.45,.36)),x(v,$,S+(M.kieu==="tran"?.3:.14),M.kieu==="tran"?.34:.55);for(let Z of[-1,1])J(v+Z*1.14,w,S+.12,.92);for(let Z of[-1,1])m(v+Z*.74,$,S-.22,.6);A(v-(M.bac?.6:.5),$,S-.2,M.bac?.6:.75,M.bac),_(v+.5,$,S-.12,.75),K(v+(M.kieu==="tran"?-.31:.04),$,S+.3,M.kieu==="tran"?.58:.72),Q(v-.54,$,S+.18,.85),nt(v+.56,$,S+.22,.85)}function N(v,w,S){p(v,w,S,2.3,.7,.72)}function L(v,w,S,M,G){let $=new Kt;$.position.set(v,w,S),$.scale.setScalar(M);let Z={},at={hoa:()=>A(-.98,0,-.17,.62,!0),qua:()=>_(-.55,0,-.14,.72),banh:()=>H(.56,0,-.17,1.05),tra:()=>ot(.97,0,-.17,.72),ruou:()=>K(-.66,0,.19,.66),co:()=>G==="co"?st(0,0,.02):z(0,0,.04,1.25),trau:()=>nt(.62,0,.18,.9),ma:()=>tt(.98,0,.18,.95)};for(let ft in at){let yt=i.children.length;at[ft]();let vt=new Kt;for(let Vt of i.children.slice(yt))vt.add(Vt);i.add($),$.add(vt),vt.visible=!1,Z[ft]=vt}return Z}return{mamDang:L,denNhat:k,denDung:J,dong:O,tick:V,tra:ot,mamQua:_,loHoa:A,banhChung:H,xoiGa:z,oan:Q,trauCau:nt,ruou:K,tienVang:tt,tuong:y,baiVi:I,banBen:U,banLe:N}}function jl({mesh:i,mat:t,x:e=0,y:n=0,z:s=0,k:r=.2,ry:o=0,parent:a}){let l=new Kt;l.position.set(e,n,s),l.rotation.y=o,l.scale.setScalar(r),a.add(l);let c=new he(1,Ot?56:96,Ot?20:36,0,Math.PI*2,0,Math.PI/2),h=c.attributes.position,d=[[-.7,0],[-.36,0],[0,0],[.36,0],[.7,0]];for(let x of[-1,1])for(let m of[-.54,-.19,.18,.53])d.push([m,x*.5]);for(let x=0;x<h.count;x++){let m=h.getX(x),g=h.getY(x),b=h.getZ(x),C=Math.hypot(m,b),R=1;if(C<.82){let T=9,E=9;for(let[A,H]of d){let z=Math.hypot(m-A,b-H);z<T?(E=T,T=z):z<E&&(E=z)}R=E-T<.055?.93:1.02+Math.max(0,.16-T)*.22+(Math.abs(T-.1)<.018?-.022:0)}else C<.87?R=.925:R=(Math.atan2(b,m)/(Math.PI*2)*22+22)%1<.09?.95:1.035;h.setXYZ(x,m*R*1.18,g*R*.66,b*R*.96)}c.computeVertexNormals(),i(c,t,0,.34,0,l);let u=i(new ye(1,.085,8,Ot?44:88),t,0,.34,0,l);u.rotation.x=Math.PI/2,u.scale.set(1.18,.96,1);let f=(x,m,g,b,C)=>{let R=i(new he(x,20,14),t,m,g,b,l);return C&&R.scale.set(...C),R};f(1,0,.3,0,[1.04,.2,.82]);let p=(x,m,g)=>{let b=new Je(x.map(_=>new Y(..._))),C=new We(b,14,1,12),R=C.attributes.position,T=new Y,E=new Y;for(let _=0;_<=14;_++){b.getPointAt(_/14,E);let A=m+(g-m)*(_/14);for(let H=0;H<=12;H++){let z=_*13+H;T.fromBufferAttribute(R,z).sub(E).multiplyScalar(A).add(E),R.setXYZ(z,T.x,T.y,T.z)}}C.computeVertexNormals(),i(C,t,0,0,0,l)};p([[.95,.36,0],[1.28,.42,0],[1.46,.62,0],[1.56,.74,0]],.27,.19);for(let x of[0,1]){let m=i(new ye(.245-x*.03,.025,6,20),t,1.2+x*.12,.4+x*.09,0,l);m.rotation.set(0,Math.PI/2,0),m.rotateX(.5+x*.2)}f(.25,1.66,.77,0,[1.3,.88,.98]),f(.14,1.92,.72,0,[1.1,.75,1]),p([[2.04,.71,-.07],[1.86,.66,-.2],[1.62,.66,-.23]],.016,.012),p([[2.04,.71,.07],[1.86,.66,.2],[1.62,.66,.23]],.016,.012);for(let x of[-1,1])f(.062,1.74,.85,x*.19),p([[1.64,.9,x*.2],[1.76,.945,x*.2],[1.86,.87,x*.17]],.035,.015),f(.024,2.05,.76,x*.05);for(let x of[1,-1])for(let m of[-1,1]){let g=x*.72,b=g+x*.36;p([[g,.34,m*.6],[g+x*.22,.3,m*.95],[b,.1,m*1.02]],.24,.17),f(.19,b+.04,.09,m*1.03,[1.25,.52,1.05]);for(let C=-1;C<=1;C++){let R=i(new Ze(.04,.16,8),t,b+.29,.05,m*1.03+C*.11,l);R.rotation.z=-Math.PI/2-.2}}return p([[-1.05,.34,0],[-1.34,.22,0],[-1.55,.08,.1]],.12,.015),l}function A0({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,inst:l,wood:c,lacq:h,gold:d,bronze:u,M:f,V3:p}){let x=new Qe({color:13144380,metalness:1,roughness:.25,clearcoat:.5,envMapIntensity:1.6}),m=V=>f({color:V,roughness:.55,side:Se}),g=m(10687502),b=m(14263580),C=f({color:14205850,roughness:.7}),R=(V,y,I,P=0)=>{let U=new Kt;return U.position.set(V,y,I),U.rotation.y=P,i.add(U),U},T=(V,y,I,P,U,N,L,v=!0)=>{let w=t(new ye(V,y,Ot?6:10,Ot?20:40),I,P,U,N,L);return v&&(w.rotation.x=Math.PI/2),w},E=f({color:16756800,emissive:16747040,emissiveIntensity:7}),_=(V,y,I,P,U=9,N=!1)=>{if(Ot&&!N)return;let L=new Ii(16754768,P,U,1.7);L.position.set(V,y,I),i.add(L)};function A(V,y,I,P,U,N,L=i){e(P,.1,U,c,V,y+N,I,L),e(P-.05,.03,U-.02,d,V,y+N-.07,I,L);let v=sn(P-.2,.42,(w,S,M)=>{An(w,0,0,S,M,M*.2),xn(w,M*.3,M/2,S/2-M*.35,M/2,M*.14,4),xn(w,S/2+M*.35,M/2,S-M*.3,M/2,M*.14,4),si(w,S/2,M/2,M*.3)},{depth:.04});v.position.set(V,y+N-.31,I+U/2-.08),L.add(v);for(let w of[-1,1])for(let S of[-1,1])e(.13,N-.05,.13,c,V+w*(P/2-.1),y+(N-.05)/2,I+S*(U/2-.1),L),e(.18,.1,.18,d,V+w*(P/2-.1),y+.05,I+S*(U/2-.1),L)}function H(V,y,I,P=1){let U=Ql({parent:i,mat:u,matNoi:x});U.position.set(V,y,I),U.scale.setScalar(P),t(n(.2*P,.2*P,.02,32),f({color:9274745,roughness:1}),V,y+.29*P,I);for(let N=-3;N<=3;N++)t(n(.006,.006,.4,6),h,V+N*.025*P,y+.46*P,I-Math.abs(N)*.008),t(r(.011),E,V+N*.025*P,y+.46*P+.2,I-Math.abs(N)*.008)}function z(V,y,I,P=1){t(s([[0,0],[.15,0],[.12,.05],[.04,.14],[.08,.24],[.03,.36],[.035,.52],[.11,.58],[0,.57]]),x,V,y,I).scale.setScalar(P),t(n(.045,.048,.32,16),h,V,y+.73*P,I).scale.setScalar(P),t(r(.028),E,V,y+.93*P,I).scale.set(P,P*2,P)}function Q(V,y,I,P=1){let U=R(V,y,I);U.scale.setScalar(P);for(let N=0;N<3;N++){let L=N*Math.PI*2/3+Math.PI/2,v=Math.cos(L),w=Math.sin(L);o([[v*.15,.25,w*.15],[v*.21,.14,w*.21],[v*.16,.02,w*.16]],.055,.03,x,U,12,8)}t(s([[0,.16],[.16,.17],[.28,.3],[.26,.42],[.19,.48],[.25,.54],[.2,.58],[.12,.7],[.04,.76],[0,.76]],64),x,0,0,0,U),T(.27,.012,d,0,.36,0,U);for(let N of[-1,1])o([[N*.24,.42,0],[N*.37,.48,0],[N*.37,.64,0],[N*.25,.6,0]],.034,.022,x,U,20,8);t(r(.07),x,0,.83,0,U)}function nt(V,y,I,P,U){let N=R(V,y,I);N.scale.set(U*P,P,P),jl({mesh:t,mat:u,y:-.005,k:.21,parent:N});for(let L of[-1,1])o([[.02,.2,L*.05],[-.05,.42,L*.05],[0,.66,L*.05]],.018,.026,x,N,12,8);t(r(.14),x,-.03,.72,0,N).scale.set(1.25,.82,.8);for(let L of[-1,1])for(let v=0;v<5;v++)o([[.06-v*.02,.8-v*.04,L*.1],[-.15,.76-v*.05,L*.14],[-.33,.62-v*.04,L*.1]],.024,.004,x,N,10,6);o([[.06,.75,0],[.2,.86,0],[.12,1,0],[.08,1.14,0],[.13,1.22,0]],.055,.024,x,N,32,10),t(r(.04),x,.14,1.23,0,N).scale.x=1.3,o([[.17,1.23,0],[.33,1.19,0]],.018,.003,x,N,8,6),t(r(.035),d,.34,1.19,0,N)}function K(V,y,I,P,U,N){t(a(U+.1,N+.1,.08),d,y,I,P-.03);let L=sn(U,N,(v,w,S)=>{An(v,0,0,w,S,S*.17),[...V].reverse().forEach((M,G,$)=>Fn(v,M,w/2+(G-($.length-1)/2)*S*.72,S*.52,S*.5))},{depth:.06});L.position.set(y,I,P+.02),i.add(L)}function tt(V,y,I,P,U,N){t(a(U+.07,N+.07,.07),d,y,I,P-.03);let L=sn(U,N,(v,w,S)=>{An(v,0,0,w,S,w*.15),[...V].forEach((M,G)=>Fn(v,M,w/2,S*.1+G*S*.8/(V.length-1),w*.54))},{depth:.045});L.position.set(y,I,P+.02),i.add(L)}function ot(V,y,I){o([[V,y+.75,I],[V,y+.3,I]],.008,.008,c,i,2,5);let P=R(V,y,I);t(r(.24),f({color:12851215,emissive:11016712,emissiveIntensity:.9,roughness:.5}),0,0,0,P).scale.y=.85;for(let U of[-1,1])t(n(.1,.1,.05,20),d,0,U*.21,0,P);for(let U=-3;U<=3;U++)t(n(.005,.005,.22,4),b,U*.018,-.34,0,P)}let st=w0({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:c,lacq:h,gold:d,bronze:u,brass:x,M:f,altar:A,batHuong:H,den:z,hoanh:K,grp:R}),rt={};{A(0,.67,-.6,2.7,.85,1.05),H(0,.67+1.1,-.45,.9),Q(0,.67+1.1,-.8,.55);for(let v of[-1,1])z(v*.82,.67+1.1,-.6,.8),nt(v*1.85,.67,-.5,1.25,-v);st.ruou(.04,.67+1.1,-.24,.8),st.trauCau(-.3,.67+1.1,-.72,.9);for(let v of[-1,1])st.denNhat(v*1.18,.67+1.1,-.45,.85);st.banLe(0,.67,.62),rt.tien=st.mamDang(0,.67+.77,.62,1,"xoi"),st.banBen(-7.2,.67,.3,{chu:"\u5A01\u9748\u986F\u8D6B",kieu:"quan"}),st.banBen(7.2,.67,.3,{chu:"\u798F\u5FB7\u6B63\u795E",kieu:"ong"}),t(s([[0,0],[.12,0],[.07,.1],[.2,.14],[0,.13]]),x,.52,.67+1.1,-.5);for(let v=0;v<9;v++)t(r(.065),f({color:[15235343,14267946,8824878,12788250][v%4],roughness:.45}),.52+Math.cos(v*.8)*(v<6?.11:.04),.67+1.27+(v<6?0:.09),-.5+Math.sin(v*.8)*(v<6?.1:.04));t(s([[0,0],[.07,0],[.11,.12],[.05,.28],[.08,.36],[0,.34]]),new Qe({color:15659244,roughness:.12,clearcoat:1}),-.52,.67+1.1,-.5);for(let v=0;v<9;v++){let w=(Mt()-.5)*.34,S=.5+Mt()*.3;o([[-.52,.67+1.4,-.5],[-.52+w,.67+1.1+S,-.5]],.007,.007,f({color:4155942}),i,3,5),t(r(.05),f({color:v%3?15899572:16773870,roughness:.5}),-.52+w,.67+1.1+S,-.5).scale.y=1.3}let y=f({color:13215850,roughness:.9});for(let v of[-1,1])for(let w of[3]){let S=v*7.2;for(let M=-1;M<=1;M++)e(.72,.13,1.6,c,S+M*.735,.67+.55,w);e(2.26,.07,1.66,c,S,.67+.46,w);for(let M of[-1,1])for(let G of[-1,1])t(s([[0,0],[.13,0],[.07,.08],[.12,.3],[.09,.43],[0,.43]],20),c,S+M*.98,.67,w+G*.68);e(1.7,.012,1.2,y,S,.67+.622,w);for(let M of[-1,1])e(1.7,.006,.1,g,S,.67+.63,w+M*.52);e(.5,.035,.34,h,S,.67+.65,w),t(r(.085),f({color:7027238,roughness:.3}),S-.1,.67+.74,w).scale.y=.8,o([[S-.03,.67+.73,w],[S+.04,.67+.77,w]],.014,.008,f({color:7027238}),i,4,6);for(let M of[-1,1])t(n(.035,.025,.05,12),f({color:15659244,roughness:.15}),S+.15,.67+.695,w+M*.08)}{let v=R(-6.7,.67,-1.45,.5);for(let S of[-1,1])o([[S*.5,0,.35],[S*.42,1,0]],.07,.06,c,v,6,8),o([[S*.5,0,-.35],[S*.42,1,0]],.07,.06,c,v,6,8);let w=new Kt;w.position.y=1.35,w.rotation.x=Math.PI/2,v.add(w),t(s([[.52,-.42],[.63,-.2],[.66,0],[.63,.2],[.52,.42]],48),h,0,0,0,w);for(let S of[-1,1]){t(n(.52,.52,.02,48),C,0,S*.42,0,w),T(.53,.035,d,0,S*.41,0,w);for(let M=0;M<28;M++)t(r(.026),d,Math.cos(M/28*6.283)*.565,S*.35,Math.sin(M/28*6.283)*.565,w)}o([[.62,.05,.5],[.3,.9,.55]],.03,.02,c,v,4,8),t(r(.08),g,.3,.9,.55,v)}let I=(v,w,S,M,G)=>{let $=R(v,.67,w,S);for(let Z of[-1,1])e(.11,G,.11,c,Z*M/2,G/2,0,$),e(.18,.1,.62,c,Z*M/2,.05,0,$),t(r(.09),d,Z*M/2,G+.06,0,$);return o([[-M/2-.2,G-.04,0],[-M/4,G+.08,0],[0,G+.02,0],[M/4,G+.08,0],[M/2+.2,G-.04,0]],.075,.075,h,$,24,10),T(.1,.018,d,0,G+.18,0,$,!1),$};{let v=I(6.7,-1.45,-.45,1.35,1.95),w=t(s([[0,.13],[.11,.12],[.16,.06],[.44,.04],[.52,.01],[.52,-.07],[.49,-.07],[.48,-.02],[0,-.01]],56),x,0,1.05,0,v);w.rotation.x=Math.PI/2;for(let S of[.26,.38])T(S,.008,u,0,1.05,.05,v,!1);for(let S of[-1,1])o([[S*.3,1.45,0],[S*.45,1.94,0]],.01,.01,g,v,2,5)}{let v=I(4.95,-1.8,0,1.3,1.85),w=new Tn;w.moveTo(-.52,-.2),w.quadraticCurveTo(-.55,.08,-.34,.1),w.quadraticCurveTo(-.22,.36,0,.37),w.quadraticCurveTo(.22,.36,.34,.1),w.quadraticCurveTo(.55,.08,.52,-.2),w.quadraticCurveTo(.3,-.04,.16,-.2),w.quadraticCurveTo(0,-.02,-.16,-.2),w.quadraticCurveTo(-.3,-.04,-.52,-.2),t(new ti(w,{depth:.06,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3}),x,0,1.12,-.03,v),T(.1,.016,d,0,1.19,.07,v,!1),t(r(.04),d,0,1.19,.07,v),o([[0,1.5,0],[0,1.84,0]],.012,.012,g,v,2,6)}{let v=I(-4.95,-1.8,0,1.2,1.95);t(s([[.4,0],[.42,.06],[.34,.16],[.3,.55],[.24,.7],[.1,.78],[0,.79]],56),u,0,.75,0,v);for(let[w,S]of[[.41,.8],[.31,1.12],[.29,1.3]])T(w,.018,x,0,S,0,v);T(.09,.03,u,0,1.6,0,v,!1),o([[0,1.67,0],[0,1.94,0]],.014,.014,g,v,2,6)}let P=(v,w,S,M)=>{let G=new Tn;return v.forEach(($,Z)=>Z?G.lineTo($[0],$[1]):G.moveTo($[0],$[1])),t(new ti(G,{depth:.014,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),x,w,S,-.007,M)},U=(v,w,S,M=.3,G=.04)=>t(new Ze(G,M,4),x,v,w+M/2+.03,0,S),N=(v,w,S,M)=>P([[.02*M,.02],[.14*M,-.06],[.2*M,.1],[.14*M,.27],[.02*M,.17],[.09*M,.1]],v,w,S),L=[(v,w,S)=>{P([[-.028,.04],[-.028,.46],[0,.56],[.028,.46],[.028,.04]],v,w,S),e(.17,.03,.05,d,v,w+.04,0,S)},(v,w,S)=>P([[-.02,0],[-.03,.34],[.03,.56],[.17,.6],[.1,.46],[.12,.3],[.06,.12],[.03,0]],v,w,S),(v,w,S)=>{t(r(.11),x,v,w+.14,0,S);for(let M=0;M<8;M++){let G=M*.785;t(new Ze(.022,.08,6),x,v+Math.cos(G)*.13,w+.14+Math.sin(G)*.13,0,S).rotation.z=G-Math.PI/2}U(v,w+.22,S,.12,.03)},(v,w,S)=>{N(v,w+.04,S,1),N(v,w+.04,S,-1),U(v,w+.24,S,.2)},(v,w,S)=>{o([[v,w,0],[v-.07,w+.14,0],[v+.07,w+.28,0],[v-.05,w+.42,0],[v,w+.56,0]],.028,.004,x,S,24,6)},(v,w,S)=>{U(v,w,S,.42),N(v,w,S,1),N(v,w,S,-1)},(v,w,S)=>{o([[v-.14,w+.3,0],[v-.11,w+.1,0],[v,w+.04,0],[v+.11,w+.1,0],[v+.14,w+.3,0]],.018,.012,x,S,24,6),U(v,w,S,.4,.028)},(v,w,S)=>{U(v,w+.06,S,.36,.06),t(n(.012,.07,.14,8),g,v,w+.02,0,S)},(v,w,S)=>{e(.34,.05,.05,x,v,w+.06,0,S);for(let M=-3;M<=3;M++)t(new Ze(.018,.14,6),x,v+M*.052,w+.15,0,S)},(v,w,S)=>{U(v,w,S,.3),o([[v,w+.14,0],[v+.15,w+.2,0],[v+.18,w+.08,0],[v+.11,w+.02,0]],.022,.004,x,S,16,6)},(v,w,S)=>{P([[-.02,0],[-.04,.2],[-.02,.5],[.1,.64],[.09,.48],[.2,.44],[.1,.34],[.11,.14],[.03,0]],v,w,S),t(r(.04),d,v,w,0,S)},(v,w,S)=>{N(v,w+.06,S,1),U(v,w+.2,S,.16,.03),e(.11,.1,.03,x,v-.07,w+.14,0,S)},(v,w,S)=>{for(let M of[-1,1])t(r(.065),x,v+M*.075,w+.16,0,S),o([[v,w,0],[v+M*.075,w+.12,0]],.012,.012,x,S,4,6);U(v,w+.12,S,.22,.025)},(v,w,S)=>{for(let M of[-1,1])o([[v,w+.02,0],[v+M*.08,w+.22,0],[v+M*.17,w+.3,0],[v+M*.17,w+.19,0]],.02,.005,x,S,20,6);U(v,w,S,.34,.025)},(v,w,S)=>{t(s([[0,0],[.04,.02],[.07,.16],[.02,.36],[0,.42]],16),x,v,w+.04,0,S)},(v,w,S)=>{let M=t(new En(.17,24,Math.PI*.08,Math.PI*.84),b,v,w+.04,0,S);M.scale.y=1.7;for(let G=0;G<5;G++){let $=.3+G*.63;o([[v,w+.04,.012],[v+Math.cos($)*.17,w+.04+Math.sin($)*.29,.012]],.006,.006,d,S,2,5)}},(v,w,S)=>{for(let M=0;M<6;M++){let G=new Kt;G.position.set(v,w+.1,0),G.rotation.y=M*1.047,S.add(G),t(new Ze(.045,.24,4),d,0,.09,.06,G).rotation.x=.38}t(r(.055),g,v,w+.18,0,S)},(v,w,S)=>{t(new ye(.11,.018,Ot?5:8,Ot?16:32),x,v,w+.17,0,S);for(let M=0;M<6;M++){let G=M*1.047;t(new Ze(.022,.1,6),x,v+Math.cos(G)*.17,w+.17+Math.sin(G)*.17,0,S).rotation.z=G-Math.PI/2}}];for(let v of[-1,1]){let w=R(v*8.72,.67,1.7,-v*Math.PI/2);e(3.5,.12,.34,c,0,.2,0,w),e(3.5,.1,.18,c,0,1.2,0,w),e(3.5,.03,.2,d,0,1.27,0,w);for(let S of[-1,0,1])e(.1,1.35,.14,c,S*1.72,.68,-.04,w),t(r(.07),d,S*1.72,1.4,-.04,w);for(let S=0;S<9;S++){let M=-1.52+S*.38;t(n(.022,.022,2.05,8),h,M,1.12,.05,w);let G=new Kt;G.position.set(0,0,.05),w.add(G),T(.04,.014,d,M,2.16,0,G),t(n(.004,.065,.18,8),g,M,2.05,0,G),L[(v>0?9:0)+S](M,2.16,G)}}for(let v of[-1,1])for(let[w,S,M]of[[2.15,b,.34],[2.65,g,.28]]){let G=R(v*w,.67,-2.15);t(n(.2,.26,.16,16),c,0,.08,0,G),t(n(.022,.022,2.5,8),h,0,1.3,0,G),t(new Ue(M,M,.46,32,1,!0),S,0,2.2,0,G),t(new Ze(M,.2,32,1,!0),S,0,2.53,0,G),t(new Ue(M*1.02,M*1.02,.12,32,1,!0),S===g?b:g,0,1.91,0,G);for(let $ of[1.97,2.43])T(M,.012,d,0,$,0,G);t(r(.06),d,0,2.67,0,G)}for(let v of[-3.7,3.7])ot(v,.67+2.3,3.6);_(0,.67+2.4,1.6,10,11,!0),_(-6.5,.67+2.3,1,5,8),_(6.5,.67+2.3,1,5,8)}{e(3.6,.16,1.3,c,0,1.22+.08,-8.9-.2),A(0,1.22+.16,-8.9,2.6,.85,1.05);let I=1.22+1.21;H(0,I+.05,-8.9+.15,.95),e(.5,.26,.36,c,0,I+.18,-8.9-.2),Q(0,I+.31,-8.9-.2,.6);for(let P of[-1,1])z(P*.95,I+.05,-8.9,.85),nt(P*1.85,1.22,-8.9+.1,1.35,-P),t(s([[0,0],[.1,0],[.065,.06],[.065,.36],[.09,.42],[0,.4]]),x,P*.62,I+.05,-8.9-.15);for(let P=-1;P<=1;P++)t(s([[0,0],[.04,0],[.065,.09],[0,.08]],20),x,P*.16,I+.05,-8.9+.34);e(3.3,3,.1,c,0,1.22+1.5,-8.9-.82),K("\u656C\u5982\u5728",0,1.22+2.6,-8.9-.72,2.2,.55),tt("\u6728\u51FA\u5343\u679D\u7531\u6709\u672C",1.48,1.22+1.35,-8.9-.72,.34,2.2),tt("\u6C34\u6D41\u842C\u6D3E\u6EAF\u5F9E\u6E90",-1.48,1.22+1.35,-8.9-.72,.34,2.2),st.loHoa(-.52,I+.05,-8.9-.05,.8,!0),st.oan(.5,I+.05,-8.9+.02,1.25),st.tra(.5,I+.05,-8.9+.28,.9);for(let P of[-1,1])st.denNhat(P*1.18,I+.05,-8.9+.1,.9);st.banLe(0,1.22,-7.55),rt.trung=st.mamDang(0,1.22+.77,-7.55,1,"co"),st.banBen(-6.2,1.22,-8.9-.25,{chu:"\u9673\u671D\u986F\u8056",kieu:"tran"}),st.banBen(6.2,1.22,-8.9-.25,{bac:!0});for(let P of[-3.1,3.1])ot(P,1.22+2.35,-6);_(0,1.22+2.5,-7,10,10,!0),_(-6.2,1.22+2,-8.9+.8,3,6),_(6.2,1.22+2,-8.9+.8,3,6)}{let I=R(0,2.7199999999999998,-19);if(I.scale.setScalar(.5),S0(I),Ot){let N=[];I.traverse(L=>L.isPointLight&&N.push(L)),N.forEach(L=>L.parent.remove(L))}rt.hau=st.mamDang(0,1.77+.54,-18.55,.66,"co");let P=new Kt;P.position.set(0,.85,-.98),I.add(P),e(1.15,.14,.5,d,0,.07,0,P),e(1,.16,.42,h,0,.22,0,P);for(let N of[-1,1])e(.09,.62,.09,d,N*.46,.6,-.13,P),e(.08,.3,.08,d,N*.46,.44,.16,P),o([[N*.46,.62,-.15],[N*.5,.6,.05],[N*.48,.64,.18],[N*.56,.76,.24]],.055,.035,d,P,20,8),t(r(.065),d,N*.58,.79,.26,P);o([[-.55,.95,-.14],[-.3,1.02,-.14],[0,1.22,-.14],[.3,1.02,-.14],[.55,.95,-.14]],.05,.05,d,P,32,10);let U=sn(.44,.92,(N,L,v)=>{An(N,0,0,L,v,L*.14),[..."\u5B8B\u65CF\u5148\u7956\u795E\u4F4D"].forEach((w,S)=>Fn(N,w,L/2,v*.13+S*v*.148,L*.4))},{depth:.04});U.position.set(0,.78,-.02),P.add(U);for(let N of[-3.05,3.05])e(.9,.12,.6,c,N,1.77+.9,-19),e(.8,.9,.5,h,N,1.77+.45,-19),e(.62,.34,.4,c,N,1.77+1.13,-19),T(.08,.012,d,N,1.77+1.13,-18.79,i,!1);e(7.4,3.1,.06,f({map:c.map,color:9071192,roughness:.6}),0,1.77+1.55,-19.63);for(let N of[-1,1]){let L=N*1.85;e(.66,.85,.52,h,L,1.77+.425,-18.8),e(.72,.06,.58,d,L,1.77+.88,-18.8),st.tuong(L,1.77+.91,-18.8,1,"quan");let v=N*4.6;A(v,1.77,-19,1.75,.8,1);let w=1.77+1.05;for(let S=-1;S<=1;S++)st.baiVi(v+S*.46,w,-19.22+Math.abs(S)*.04,"\u5148\u7956\u795E\u4F4D",S?.82:.98);K(N<0?"\u5DE6\u662D":"\u53F3\u7A46",v,1.77+2.35,-19.55,.95,.4),H(v,w,-18.9,.55);for(let S of[-1,1])z(v+S*.74,w,-19.1,.6);st.mamQua(v-.5,w,-18.85,.7),st.loHoa(v+.52,w,-18.9,.7,!0),st.ruou(v+.03,w,-18.68,.65)}for(let N of[-1,1])st.denDung(N*1.28,1.77,-18.55,1),st.denDung(N*4.6+N*1.1,1.77,-18.8,.95);_(0,1.77+2.6,-16.8,10,10,!0),_(0,1.77+1.2,-17.7,3,5)}st.dong();let ht=f({color:10262410,roughness:.75}),X=f({color:14673628,roughness:.15}),q=f({color:7027238,roughness:.35}),B=(V,y,I)=>{t(r(.11),q,V,y+.085,I).scale.y=.8,t(n(.05,.06,.03,12),q,V,y+.18,I),o([[V+.08,y+.08,I],[V+.19,y+.15,I]],.02,.011,q,i,4,6),t(new ye(.06,.013,Ot?4:6,Ot?10:16),q,V-.13,y+.09,I);for(let[P,U]of[[.26,.13],[-.24,.17],[.05,-.27]])t(n(.042,.03,.06,14),X,V+P,y+.03,I+U)};for(let[V,y]of[[-8.2,17.2],[8.4,18.2]]){t(s([[0,0],[.38,0],[.22,.14],[.19,.55],[.3,.66],[0,.66]],32),ht,V,0,y),t(n(.72,.68,.11,48),ht,V,.72,y),B(V,.78,y);for(let I=0;I<4;I++){let P=I*1.571+.6;t(s([[0,0],[.2,0],[.27,.12],[.28,.26],[.22,.42],[0,.44]],24),ht,V+Math.cos(P)*1.08,0,y+Math.sin(P)*1.08)}}let k=f({color:12032597,roughness:.55}),J=f({color:9204278,roughness:.6}),O=(V,y,I=.042)=>{o([V,y],I,I,k,i,6,8);for(let P of[.04,.5,.96])t(r(I*1.18),J,V[0]+(y[0]-V[0])*P,V[1]+(y[1]-V[1])*P,V[2]+(y[2]-V[2])*P)};for(let[V,y]of[[-7.4,12],[7.2,12.4]]){for(let I of[-1,1])for(let P of[-1,1])O([V+I*.95,0,y+P*.52],[V+I*.95,.5,y+P*.52],.05);for(let I of[-1,1])O([V-1.05,.46,y+I*.55],[V+1.05,.46,y+I*.55],.05),O([V-.95,.18,y+I*.52],[V+.95,.18,y+I*.52],.028);for(let I=0;I<17;I++)e(.095,.028,1.14,k,V-.98+I*.1225,.52,y);B(V-.35,.54,y);for(let I=0;I<2;I++){let P=t(new En(.24,24,.5,2.2),f({color:14206868,roughness:.8,side:Se}),V+.45,.545+I*.008,y+.15);P.rotation.x=-Math.PI/2}}return{tick:st.tick,dang:rt}}var E0=[["trong","Tr\u1ED1ng \u0111\u1EA1i","Tr\u1ED1ng \u0111\xE1nh m\u1EDF \u0111\u1EA7u v\xE0 gi\u1EEF nh\u1ECBp cho bu\u1ED5i t\u1EBF, b\xE1o cho con ch\xE1u t\u1EC1 t\u1EF1u.",-6.7,2,-1.45,1.5,2,1.5,"trong"],["chuong","Chu\xF4ng \u0111\u1ED3ng","Ti\u1EBFng chu\xF4ng tr\u1EA7m ng\xE2n, nh\u1EAFc m\u1ECDi ng\u01B0\u1EDDi l\u1EAFng l\xF2ng tr\u01B0\u1EDBc khi h\xE0nh l\u1EC5.",-4.95,1.75,-1.8,1.3,1.9,.8,"chuong"],["chieng","Chi\xEAng \u0111\u1ED3ng","Chi\xEAng \u0111i c\xF9ng tr\u1ED1ng trong nghi th\u1EE9c t\u1EBF, \u0111i\u1EC3m nh\u1ECBp m\u1ED7i tu\u1EA7n l\u1EC5.",6.7,1.75,-1.45,1.4,2,.9,"chieng"],["khanh","Kh\xE1nh \u0111\u1ED3ng","Kh\xE1nh \u0111\u1ED3ng \xE2m v\u1EDBi ch\u1EEF \u201Ckh\xE1nh\u201D ngh\u0129a l\xE0 m\u1EEBng, g\u1EEDi mong \u01B0\u1EDBc ph\xFAc l\xE0nh.",4.95,1.8,-1.8,1.4,1.8,.7,"khanh"],["huongan","H\u01B0\u01A1ng \xE1n ti\u1EC1n \u0111\u01B0\u1EDDng","B\xE0n d\xE2ng h\u01B0\u01A1ng, n\u01A1i con ch\xE1u \u0111\u1EE9ng l\u1EC5 tr\u01B0\u1EDBc khi v\xE0o trong.",0,1.5,-.6,2.2,1.6,.9,"huong1"],["phan","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",7.2,1.2,3,2.3,.9,1.7],["phan2","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",-7.2,1.2,3,2.3,.9,1.7],["chong","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",-7.4,.5,12,2.2,.9,1.3],["chong2","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",7.2,.5,12.4,2.2,.9,1.3],["banda","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",-8.2,.6,17.2,2.4,1.2,2.4],["banda2","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",8.4,.6,18.2,2.4,1.2,2.4],["hac","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",1.6,1.7,-.5,.9,2.1,.8],["hac2","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",-1.6,1.7,-.5,.9,2.1,.8],["batbuu","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",8.72,2,1.7,.8,2.8,3.6],["batbuu2","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",-8.72,2,1.7,.8,2.8,3.6],["tan","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",2.4,2.3,-2.15,1,2.6,.6],["tan2","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",-2.4,2.3,-2.15,1,2.6,.6],["congdong","Ban c\xF4ng \u0111\u1ED3ng","Th\u1EDD chung c\xE1c v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u656C\u5982\u5728 (K\xEDnh nh\u01B0 t\u1EA1i): k\xEDnh c\u1EA9n nh\u01B0 ng\u01B0\u1EDDi \u0111ang c\xF2n \u0111\xF3.",0,2.7,-9,3.2,3,1.2],["baivi","H\u1EADu cung: long ngai, b\xE0i v\u1ECB","N\u01A1i t\xF4n nghi\xEAm nh\u1EA5t, \u0111\u1EB7t b\xE0i v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u5FB7\u6D41\u5149 (\u0110\u1EE9c l\u01B0u quang): \u0111\u1EE9c c\u1EE7a t\u1ED5 ti\xEAn to\u1EA3 s\xE1ng m\xE3i.",0,3.3,-19.3,2.4,2.6,.8],["giapha","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",3.05,2.7,-19,.9,1.3,.7],["giapha2","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",-3.05,2.7,-19,.9,1.3,.7],["luhuong","L\u01B0 h\u01B0\u01A1ng ngo\xE0i s\xE2n","N\xE9n h\u01B0\u01A1ng \u0111\u1EA7u ti\xEAn k\xEDnh tr\u1EDDi \u0111\u1EA5t v\xE0 ti\xEAn t\u1ED5 tr\u01B0\u1EDBc khi v\xE0o nh\xE0 th\u1EDD.",0,1.4,11.2,2.4,2.2,2,"huong0"],["binhphong","B\xECnh phong","Ch\u1EAFn tr\u01B0\u1EDBc s\xE2n theo quan ni\u1EC7m phong thu\u1EF7, gi\u1EEF s\u1EF1 k\xEDn \u0111\xE1o, t\u1EE5 kh\xED l\xE0nh.",0,1.6,16.6,4,2.8,.8],["bia","Bia c\xF4ng \u0111\u1EE9c","Ghi c\xF4ng nh\u1EEFng ng\u01B0\u1EDDi \u0111\xF3ng g\xF3p d\u1EF1ng v\xE0 tu s\u1EEDa nh\xE0 th\u1EDD.",-9.2,1.5,13.5,1.6,2.6,1.6],["lau","L\u1EA7u ho\xE1 v\xE0ng","N\u01A1i ho\xE1 v\xE0ng m\xE3 sau khi l\u1EC5 xong.",9.6,1.5,9.5,1.7,2.8,1.7],["thanlinh","Ban Th\u1EA7n linh","Th\u1EDD th\u1EA7n linh cai qu\u1EA3n \u0111\u1EA5t \u0111ai n\u01A1i d\u1EF1ng nh\xE0 th\u1EDD. Ho\xE0nh phi \u5A01\u9748\u986F\u8D6B (Uy linh hi\u1EC3n h\xE1ch).",-7.2,1.9,.3,1.9,2.4,.9],["thodia","Ban Th\u1ED5 \u0111\u1ECBa","Th\u1EDD Th\u1ED5 c\xF4ng, Th\u1ED5 \u0111\u1ECBa tr\xF4ng coi, gi\u1EEF y\xEAn \u0111\u1EA5t h\u01B0\u01A1ng ho\u1EA3. Ho\xE0nh phi \u798F\u5FB7\u6B63\u795E (Ph\xFAc \u0111\u1EE9c ch\xEDnh th\u1EA7n).",7.2,1.9,.3,1.9,2.4,.9],["anhhung","Ban Anh h\xF9ng d\xE2n t\u1ED9c","T\u01B0\u1EDFng nh\u1EDB \u0110\u1EE9c Th\xE1nh Tr\u1EA7n H\u01B0ng \u0110\u1EA1o v\xE0 c\xE1c b\u1EADc anh h\xF9ng c\xF3 c\xF4ng gi\u1EEF n\u01B0\u1EDBc. Ho\xE0nh phi \u9673\u671D\u986F\u8056 (Tr\u1EA7n tri\u1EC1u hi\u1EC3n th\xE1nh).",-6.2,2.5,-9.15,1.9,2.6,.9],["bacho","Ban th\u1EDD B\xE1c H\u1ED3","Con ch\xE1u t\u01B0\u1EDFng nh\u1EDB c\xF4ng \u01A1n Ch\u1EE7 t\u1ECBch H\u1ED3 Ch\xED Minh.",6.2,2.5,-9.15,1.9,2.6,.9],["chieumuc","Ban t\u1EA3 chi\xEAu","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn tr\xE1i theo l\u1ED1i chi\xEAu m\u1EE5c.",-4.6,2.9,-19,1.8,1.8,.8],["chieumuc2","Ban h\u1EEFu m\u1EE5c","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn ph\u1EA3i theo l\u1ED1i chi\xEAu m\u1EE5c.",4.6,2.9,-19,1.8,1.8,.8],["cong","C\u1ED5ng nh\xE0 th\u1EDD","\u5B8B\u65CF\u7960\u5802 (T\u1ED1ng t\u1ED9c t\u1EEB \u0111\u01B0\u1EDDng): nh\xE0 th\u1EDD h\u1ECD T\u1ED1ng. Con ch\xE1u b\u01B0\u1EDBc qua c\u1ED5ng l\xE0 v\u1EC1 v\u1EDBi c\u1ED9i ngu\u1ED3n.",0,4.1,21.5,3.2,1.4,1],["ho","H\u1ED3 b\xE1n nguy\u1EC7t","M\u1EB7t n\u01B0\u1EDBc tr\u01B0\u1EDBc nh\xE0 th\u1EDD, theo quan ni\u1EC7m x\u01B0a l\xE0 n\u01A1i t\u1EE5 ph\xFAc. Trong h\u1ED3 c\xF3 sen, s\xFAng v\xE0 \u0111\xE0n c\xE1 koi.",0,.3,28.5,12,.6,6]],gx={ho:"ho",thanlinh:"thanlinh",thodia:"thodia",anhhung:"anhhung",bacho:"bacho",chieumuc:"chieumuc2",luhuong:"luhuong",chiengtrong:"chieng",trongchuong:"trong",trungduong:"congdong",haucung:"baivi",tdtrong:"huongan"},_x={trong:"\u0110\xE1nh tr\u1ED1ng",chuong:"Th\u1EC9nh chu\xF4ng",chieng:"\u0110\xE1nh chi\xEAng",khanh:"G\xF5 kh\xE1nh",huong0:"Th\u1EAFp h\u01B0\u01A1ng",huong1:"Th\u1EAFp h\u01B0\u01A1ng"};function C0({S:i,C:t,R:e,box:n,sun:s,hemi:r,skyMat:o,smokeT:a,sunDir:l}){let c,h=()=>(c=c||new(window.AudioContext||window.webkitAudioContext),c.resume(),c);function d(I,P,U){let N=h(),L=N.currentTime,v=N.createGain();v.gain.value=U,v.connect(N.destination);for(let[w,S,M,G]of P)for(let $ of[0,G||1.3]){let Z=N.createOscillator(),at=N.createGain();Z.frequency.value=I*w+$,at.gain.setValueAtTime(1e-4,L),at.gain.exponentialRampToValueAtTime(S/2,L+.012),at.gain.exponentialRampToValueAtTime(1e-4,L+M),Z.connect(at).connect(v),Z.start(L),Z.stop(L+M)}}function u(I=0){let P=h(),U=P.currentTime+I,N=P.createOscillator(),L=P.createGain();N.frequency.setValueAtTime(125,U),N.frequency.exponentialRampToValueAtTime(52,U+.35),L.gain.setValueAtTime(.9,U),L.gain.exponentialRampToValueAtTime(.001,U+1.1),N.connect(L).connect(P.destination),N.start(U),N.stop(U+1.15);let v=P.createBuffer(1,P.sampleRate*.25,P.sampleRate),w=v.getChannelData(0);for(let $=0;$<w.length;$++)w[$]=(Math.random()*2-1)*Math.pow(1-$/w.length,3);let S=P.createBufferSource(),M=P.createBiquadFilter(),G=P.createGain();M.type="lowpass",M.frequency.value=700,G.gain.value=.5,S.buffer=v,S.connect(M).connect(G).connect(P.destination),S.start(U)}let f={trong(){[0,.55,1,1.3].forEach(u)},chuong(){d(148,[[1,1,8],[2,.5,6],[2.76,.35,4],[5.4,.15,2.2]],.3)},chieng(){d(98,[[1,1,6,.8],[1.48,.55,5,2.1],[2.09,.45,4,3.2],[2.56,.3,3,4],[3.9,.14,1.8,6]],.32)},khanh(){d(392,[[1,1,4],[2.32,.5,2.6],[3.86,.28,1.6],[6.1,.1,.8]],.22)}},p=[],x=new Fe({color:16738848,emissive:16730632,emissiveIntensity:5}),m=new Fe({color:6964514,roughness:.9}),g={huong0:[0,1.82,11.65,1.35],huong1:[0,2,-.28,.85],huong2:[0,2.74,-8.75,.85],huong3:[0,2.86,-18.99,.45]};function b(I){if(p.some(S=>S.k===I))return!1;let[P,U,N,L]=g[I],v=[-.09,0,.09].map(S=>{let M=new Kt;M.position.set(P+S*L,U,N),M.scale.setScalar(L),M.rotation.z=-S*1.2;let G=new ie(new Ue(.018,.018,1,8),m),$=new ie(new he(.028,12,8),x);return M.add(G,$),i.add(M),{g:M,body:G,tip:$}}),w=Array.from({length:60},()=>{let S=new jn(new Gn({map:a,transparent:!0,depthWrite:!1,opacity:0}));return i.add(S),S});return p.push({k:I,t:0,sticks:v,puffs:w,top:new Y(P,U,N),s:L}),d(174,[[1,1,6],[2,.45,4],[2.76,.3,3]],.25),!0}let C=new Ln({visible:!1}),R=E0.map(I=>{let P=new ie(new Ye(I[6],I[7],I[8]),C);return P.position.set(I[3],I[4],I[5]),P.updateMatrixWorld(),P.userData.it=I,P}),T=document.getElementById("card"),E=document.getElementById("ct"),_=document.getElementById("cp"),A=document.getElementById("ca"),H=null;function z(I){if(H=I,!I){T.hidden=!0;return}E.textContent=I[1],_.textContent=I[2],A.hidden=!I[9],I[9]&&(A.textContent=_x[I[9]]),T.hidden=!1}let Q=[];function nt(I){let P=new ie(new ye(.45,.012,8,48),new Ln({color:16767370,transparent:!0}));P.position.set(I[3],I[4],I[5]+I[8]/2),i.add(P),Q.push({m:P,t:0})}function K(){if(!H||!H[9])return;let I=H[9];try{f[I]?(f[I](),nt(H)):b(I)||(_.textContent="H\u01B0\u01A1ng \u0111ang ch\xE1y, xin \u0111\u1EE3i t\xE0n r\u1ED3i th\u1EAFp ti\u1EBFp.")}catch{}}A.onclick=K,document.getElementById("cx").onclick=()=>z(null);let tt=new _o,ot=null;n.addEventListener("pointerdown",I=>ot=[I.clientX,I.clientY]),n.addEventListener("pointerup",I=>{if(!ot||Math.hypot(I.clientX-ot[0],I.clientY-ot[1])>8)return;let P=n.getBoundingClientRect();tt.setFromCamera(new xt((I.clientX-P.left)/P.width*2-1,-((I.clientY-P.top)/P.height)*2+1),t);let U=tt.intersectObjects(R,!1).find(L=>L.distance<45);if(!U){z(null);return}let N=U.object.userData.it;z(N),f[N[9]]&&K()});let st=new Kt;st.visible=!1,i.add(st);let rt=[],ht=(I,P=0)=>new Fe({color:I,roughness:.6,side:Se,emissive:I,emissiveIntensity:P}),X=ht(8001296),q=ht(14263872,.15),B=[12588046,2062906,15909402,1919644,15789280];function k(I,P,U){let N=new Kt;N.position.set(I,0,P),st.add(N);let L=new ie(new Ue(.035,.05,4.2,8),X);L.position.y=2.1,N.add(L);let v=new Ee(1.1,1.1,14,14);v.translate(.6,0,0);let w=new Kt;w.position.y=3.45,N.add(w);let S=[1.16,.86,.6,.38,.18].map((G,$)=>{let Z=v.clone(),at=new ie(Z,ht(B[(U+$)%5]));return Z.translate(-.6,0,0),Z.scale(G,G,1),Z.translate(.64,0,0),at.userData.base=Z.attributes.position.array.slice(),at.userData.off=$*.004,at.castShadow=$===0,w.add(at),at}),M=new ie(new Ze(.07,.3,8),q);M.position.y=4.35,N.add(M),rt.push({layers:S,ph:U*1.7,side:I<0?1:-1})}[-1,1].forEach(I=>[8.8,11.4,14.6,17.6].forEach((P,U)=>k(I*5.9,P,U+(I>0?2:0)))),[-1,1].forEach((I,P)=>k(I*7.2,22.3,P*3));let J=ht(13637644,.9);for(let I of[9.6,15.2])for(let P=0;P<=16;P++){let U=-12+P*1.5,N=5-.6*Math.sin(P/16*Math.PI),L=new ie(new he(.17,16,12),J);L.scale.y=.85,L.position.set(U,N-.18,I),st.add(L);for(let v of[-1,1]){let w=new ie(new Ue(.07,.07,.04,10),q);w.position.set(U,N-.18+v*.15,I),st.add(w)}if(P<16){let v=U+1.5,w=5-.6*Math.sin((P+1)/16*Math.PI),S=new ie(new Ue(.008,.008,Math.hypot(1.5,w-N),4),X);S.position.set((U+v)/2,(N+w)/2,I),S.rotation.z=Math.PI/2+Math.atan2(w-N,1.5),st.add(S)}}let O=new Kt;O.visible=!1,i.add(O);for(let[I,P,U,N,L]of Ot?[[0,4.2,23.2,14,9],[0,3,10,14,14]]:[[-5,1.5,9,6,8],[5,1.5,9,6,8],[-5,1.5,14.2,6,8],[5,1.5,14.2,6,8],[0,4.2,23.2,14,9],[0,2.3,11.2,8,9]]){let v=new Ii(16752704,N,L,1.7);v.position.set(I,P,U),O.add(v)}let V={sun:s.color.getHex(),si:s.intensity,hi:r.intensity,hc:r.color.getHex(),env:i.environmentIntensity,exp:e.toneMappingExposure,fog:i.fog.color.getHex()};function y(I){let P=I==="dem";o.uniforms.night.value=P?1:0,s.color.setHex(P?9349344:V.sun),s.intensity=P?.55:V.si,r.color.setHex(P?3820152:V.hc),r.intensity=P?.35:V.hi,i.environmentIntensity=P?.16:V.env,e.toneMappingExposure=P?1.1:V.exp,i.fog.color.setHex(P?725284:V.fog),O.visible=P,st.visible=I==="gio"}return{mode:y,thap:b,stop(I){let P=gx[I];z(P?E0.find(U=>U[0]===P):null)},tick(I,P){for(let U=Q.length-1;U>=0;U--){let N=Q[U];N.t+=I,N.m.scale.setScalar(1+N.t*2.2),N.m.material.opacity=Math.max(0,1-N.t),N.m.quaternion.copy(t.quaternion),N.t>1&&(i.remove(N.m),Q.splice(U,1))}for(let U=p.length-1;U>=0;U--){let N=p[U];N.t+=I;let L=Math.min(1,N.t/1.5),v=Math.min(1,Math.max(0,(N.t-1.5)/18)),w=.75*(1-.9*v);for(let S of N.sticks)S.g.position.y=N.top.y+(1-L)*.4,S.body.scale.y=w,S.body.position.y=w/2,S.tip.position.y=w,S.tip.visible=v<1;N.puffs.forEach((S,M)=>{let G=(P*.8+M*.067)%4,$=G/4;S.position.set(N.top.x+Math.sin(G*2+M)*.12*$+$*$*.3,N.top.y+w*N.s+G*.45,N.top.z+Math.cos(G*1.7+M)*.1*$);let Z=.07+$*.6;S.scale.set(Z,Z*1.6,1),S.material.opacity=L>=1&&v<1?Math.min(1,$*8)*(1-$)*.4:0}),N.t>23&&(N.sticks.forEach(S=>i.remove(S.g)),N.puffs.forEach(S=>i.remove(S)),p.splice(U,1))}if(st.visible)for(let U of rt)for(let N of U.layers){let L=N.geometry.attributes.position,v=N.userData.base;for(let w=0;w<L.count;w++){let S=v[w*3];L.setZ(w,Math.sin(S*5-P*4+U.ph)*.13*S+N.userData.off),L.setX(w,S*U.side)}L.needsUpdate=!0,N.geometry.computeVertexNormals()}}}}var Fh=(i,t,e)=>Math.max(t,Math.min(e,i));function tc(i,t){let e=Math.abs(i),n=(s,r,o)=>e<=s||Math.abs(e-r)<=o;return e<=9.9&&t>=-3.1&&t<=6.5?.67:e<=8.5&&t>=-11.6&&t<=-4.7?1.22:e<=7.1&&t>=-20.7&&t<=-13.3?1.77:t>6.5&&t<8.1?n(1.5,3.68,1.1)?.67*(8.1-t)/1.6:0:e<=6.2&&t>-4.7&&t<-3.1?n(1.3,3.5,1)?.67+.55*Fh((-3.3-t)/1.4,0,1):.67:e<=6.2&&t>-13.3&&t<-11.6?n(1.3,3.5,1)?1.22+.55*Fh((-11.7-t)/1.6,0,1):1.22:0}var R0=[],P0=[],Bo=(i,t,e,n)=>R0.push([i,t,e,n]),vn=(i,t,e,n)=>Bo(i-e/2,i+e/2,t-n/2,t+n/2),Te=(i,t,e)=>P0.push([i,t,e]);for(let i of[{z:1.6,hw:9.2,hd:4.2,bays:5,mo:[1,2,3]},{z:-8.2,hw:7.8,hd:2.8,bays:5,mo:[1,2,3]},{z:-17,hw:6.4,hd:3,bays:3,mo:[0,1,2],kin:!0}]){let t=i.hw*2/i.bays,e=i.z+i.hd-1.1;for(let n=0;n<=i.bays;n++)for(let s of[i.z+i.hd,e,i.z-i.hd,...i.hd>3?[i.z-.2]:[]])Te(-i.hw+n*t,s,.22);for(let n=0;n<i.bays;n++)i.mo.includes(n)||Bo(-i.hw+n*t,-i.hw+(n+1)*t,e-.08,e+.08);for(let n of[-1,1])vn(n*(i.hw+.48),i.z,.34,i.hd*2+.5);i.kin&&Bo(-i.hw-.6,i.hw+.6,i.z-i.hd-.65,i.z-i.hd-.3)}Bo(-13,-1.75,21.2,21.8);Bo(1.75,13,21.2,21.8);Te(-2.25,21.5,.6);Te(2.25,21.5,.6);Te(0,11.2,1.3);vn(0,16.6,4.4,.9);Te(-9.2,13.5,1);Te(9.6,9.5,1);Te(-10,10,.35);Te(8.6,15,.35);for(let i of[-1,1]){Te(i*5,9,.35),Te(i*5,14.2,.35);for(let t of[5.6,7.4,9.2])Te(i*t,7.6,.42);Te(i*11.3,7,.25),Te(i*10.6,12,.25),Te(i*11.6,17.5,.25)}Te(-8.2,17.2,1.35);Te(8.4,18.2,1.35);vn(-7.4,12,2.2,1.2);vn(7.2,12.4,2.2,1.2);vn(0,-.6,2.8,.9);vn(0,.62,2.35,.75);vn(0,-7.55,2.35,.75);for(let i of[-1,1])Te(i*1.85,-.5,.4),Te(i*2.15,-2.15,.2),Te(i*2.65,-2.15,.2),Te(i*6.7,-1.45,.75),Te(i*4.95,-1.8,.65),vn(i*8.72,1.7,.4,3.6),vn(i*7.2,3,2.3,1.7),vn(i*7.2,.15,2,1.1),vn(i*6.2,-9.25,2,1.1),Te(i*5.06,-9.03,.2),Te(i*7.34,-9.03,.2),Te(i*6.06,.42,.2),Te(i*8.34,.42,.2),Te(i*1.28,-18.55,.2),Te(i*5.7,-18.8,.2),vn(i*1.85,-18.8,.7,.55),vn(i*4.6,-19.05,1.8,.9),Te(i*1.85,-8.8,.45),vn(i*3.05,-19,.95,.65);vn(0,-9.05,3.6,1.35);vn(0,-19.05,2.3,1.5);function xx(i,t){if(i<-12.6||i>12.6||t<-23||t>24.2)return!0;for(let[e,n,s,r]of R0)if(i>e-.26&&i<n+.26&&t>s-.26&&t<r+.26)return!0;for(let[e,n,s]of P0)if((i-e)**2+(t-n)**2<(s+.26)**2)return!0;return!1}function vx(i,t,e){let n=Math.ceil(Math.hypot(t,e)/.08)||1;for(let s=0;s<n;s++)for(let[r,o]of[[t/n,0],[0,e/n]]){let a=i.x+r,l=i.z+o;!xx(a,l)&&Math.abs(tc(a,l)-tc(i.x,i.z))<=.2&&(i.x=a,i.z=l)}}var yx={thanlinh:[-5.4,2],thodia:[5.4,2],anhhung:[-4.4,-7.5],thanhtuong:[-4.4,-7.5],le_tien:[0,2.4],le_trung:[0,-6.2],le_hau:[0,-16.6],bacho:[4.4,-7.5],chieumuc:[3,-15.6],maigo:[0,2.8],luhuong:[0,14.2],san:[0,14.2],tienduong:[3.68,9.5],tdtrong:[0,2.6],chiengtrong:[3.4,.6],trongchuong:[-3.4,.6],phan:[4.4,3.6],banda:[-5.6,17],trungduong:[0,-6.2],haucung:[0,-15.4]};function I0({C:i,box:t}){let e=document.getElementById("joy"),n=e.firstElementChild,s={x:0,z:23.6},r=!1,o=0,a=0,l=1.65,c=0,h=0,d=null,u=null,f=0,p=0,x={};addEventListener("keydown",C=>{r&&/^(Arrow|Key[WASD])/.test(C.code)&&(x[C.code]=1,C.preventDefault())}),addEventListener("keyup",C=>x[C.code]=0),addEventListener("blur",()=>{for(let C in x)x[C]=0});function m(C){let R=e.getBoundingClientRect(),T=R.width/2,E=(C.clientX-R.left-T)/T,_=(C.clientY-R.top-T)/T,A=Math.hypot(E,_);A>1&&(E/=A,_/=A),c=E,h=_,n.style.transform="translate("+E*T*.6+"px,"+_*T*.6+"px)"}let g=()=>{d=null,c=h=0,n.style.transform=""};e.addEventListener("pointerdown",C=>{d=C.pointerId,e.setPointerCapture(d),m(C)}),e.addEventListener("pointermove",C=>{C.pointerId===d&&m(C)}),e.addEventListener("pointerup",g),e.addEventListener("pointercancel",g),t.addEventListener("pointerdown",C=>{r&&u===null&&(u=C.pointerId,f=C.clientX,p=C.clientY)}),t.addEventListener("pointermove",C=>{!r||C.pointerId!==u||(o+=(C.clientX-f)*.006,a=Fh(a+(C.clientY-p)*.004,-.7,.9),f=C.clientX,p=C.clientY)});let b=C=>{C.pointerId===u&&(u=null)};return t.addEventListener("pointerup",b),t.addEventListener("pointercancel",b),{get on(){return r},pos:s,set(C,R){r=C,e.hidden=!C,document.body.classList.toggle("walk",C),g(),u=null;for(let T in x)x[T]=0;if(C){let T=yx[R]||[0,23.6];s.x=T[0],s.z=T[1],o=a=0,l=tc(s.x,s.z)+1.65}i.fov=C?i.aspect<1?70:55:i.aspect<1?58:42,i.updateProjectionMatrix()},tick(C){let R=-h+(x.KeyW||x.ArrowUp?1:0)-(x.KeyS||x.ArrowDown?1:0),T=c+(x.KeyD?1:0)-(x.KeyA?1:0);o+=((x.ArrowLeft?1:0)-(x.ArrowRight?1:0))*C*1.8;let E=-Math.sin(o),_=-Math.cos(o),A=2.8*C;(R||T)&&vx(s,(E*R-_*T)*A,(_*R+E*T)*A),l+=(tc(s.x,s.z)+1.65-l)*Math.min(1,C*10),i.position.set(s.x,l,s.z),i.lookAt(s.x+E*Math.cos(a),l+Math.sin(a),s.z+_*Math.cos(a))}}}function L0({S:i,inst:t,V3:e,Z:n,Rr:s}){let o=new ie(new En(s,48,Math.PI,Math.PI),new Fe({color:1058335,roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,n),i.add(o);let a=new ie(new En(s,48,Math.PI,Math.PI),new Fe({color:4158054,roughness:.04,metalness:.55,transparent:!0,opacity:.34,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,.24,n),a.renderOrder=2,i.add(a);let l=(U,N,L)=>{let v=document.createElement("canvas");v.width=U,v.height=N,L(v.getContext("2d"),U,N);let w=new an(v);return w.colorSpace=Le,w},c=l(256,256,U=>{let N=U.createRadialGradient(128,128,4,128,128,128);N.addColorStop(0,"#a9c46a"),N.addColorStop(.2,"#5d8a35"),N.addColorStop(.85,"#35601f"),N.addColorStop(1,"#6e8a34"),U.fillStyle=N,U.fillRect(0,0,256,256),U.strokeStyle="rgba(205,225,140,.5)";for(let L=0;L<19;L++){let v=L*.331;U.lineWidth=2,U.beginPath(),U.moveTo(128,128),U.quadraticCurveTo(128+Math.cos(v+.08)*70,128+Math.sin(v+.08)*70,128+Math.cos(v)*122,128+Math.sin(v)*122),U.stroke()}}),h=l(64,128,U=>{let N=U.createLinearGradient(0,128,0,0);N.addColorStop(0,"#fff7e8"),N.addColorStop(.5,"#fbe3ea"),N.addColorStop(1,"#e4558a"),U.fillStyle=N,U.fillRect(0,0,64,128),U.strokeStyle="rgba(190,50,100,.28)";for(let L=8;L<64;L+=8)U.beginPath(),U.moveTo(32,128),U.quadraticCurveTo(L,70,32+(L-32)*.3,0),U.stroke()}),d=new or(.02,.5,40,6),u=d.attributes.position;for(let U=0;U<u.count;U++){let N=u.getX(U),L=u.getY(U),v=Math.hypot(N,L)/.5,w=Math.atan2(L,N);u.setXYZ(U,N,v*v*.13+Math.sin(w*7)*.025*v*v*v,L)}d.computeVertexNormals();let f=new En(.34,30,.22,Math.PI*2-.44).rotateX(-Math.PI/2),p=(U,N,L)=>{let v=new Ee(1,U,6,8).translate(0,U/2,0),w=v.attributes.position;for(let S=0;S<w.count;S++){let M=w.getY(S)/U,G=w.getX(S)*2,$=N*Math.pow(Math.sin(Math.PI*Math.min(.96,.12+M*.86)),.8)*(1-Math.pow(M,6));w.setXYZ(S,G*$*.5,w.getY(S),G*G*$*.38-L*M*M*U)}return v.computeVertexNormals(),v},x=U=>new Fe(Object.assign({side:Se,roughness:.55},U)),m=[],g=[],b=[],C=[],R=[],T=[],E=[],_=[],A=new ke,H=new Qn,z=[[-5.6,1.8],[-4.2,4.3],[-2.9,5.9],[5.5,2],[4.4,4.1],[2.8,6]],Q=(U,N)=>Math.hypot(U,N-n)<s-.6&&N>n+.5;for(let[U,N]of z){for(let L=0;L<11;L++){let v=U+(Mt()-.5)*2.1,w=n+N+(Mt()-.5)*1.7;if(!Q(v,w))continue;let S=.3+Mt()*.65,M=.6+Mt()*.55;g.push({p:e(v,.24+S/2-.05,w),s:[1,S+.1,1]}),m.push({p:e(v,.24+S,w),r:[(Mt()-.5)*.3,Mt()*6,(Mt()-.5)*.3],s:[M,M,M]})}for(let L=0;L<3;L++){let v=U+(Mt()-.5)*1.7,w=n+N+(Mt()-.5)*1.4;if(!Q(v,w))continue;let S=.75+Mt()*.45,M=e(v,.24+S,w);if(g.push({p:e(v,.24+S/2,w),s:[1,S,1]}),L===2){for(let G=0;G<6;G++)H.set(.16,G*1.047,0,"YXZ"),_.push({p:M,q:A.setFromEuler(H).clone(),s:[.8,.85,.8]});continue}for(let[G,$,Z]of[[9,1.15,1.05],[8,.72,.98],[7,.34,.8]])for(let at=0;at<G;at++)H.set($+(Mt()-.5)*.12,at/G*6.283+$,0,"YXZ"),C.push({p:M,q:A.setFromEuler(H).clone(),s:[Z,Z,Z]});T.push({p:e(v,.24+S+.05,w)});for(let G=0;G<14;G++){let $=G*.449;E.push({p:e(v+Math.cos($)*.075,.24+S+.08,w+Math.sin($)*.075),r:[Math.sin($)*.4,0,-Math.cos($)*.4]})}}}for(let U=0;U<56;U++){let N=.12+Mt()*2.9,L=2+Mt()*(s-2.8),v=Math.cos(N)*L,w=n+Math.sin(N)*L;if(!Q(v,w)||Math.abs(v)<2.2&&Mt()<.75)continue;let S=.5+Mt()*.6;if(b.push({p:e(v,.24+.006+Mt()*.006,w),r:[0,Mt()*6,0],s:[S,1,S],c:[5077548,6721335,3958824,8026672][Mt()*4|0]}),U%4===0){let M=[16777215,11897568,16110396,15759528][U/4%4|0];for(let[G,$,Z]of[[11,1.2,1],[9,.75,.85],[6,.35,.65]])for(let at=0;at<G;at++)H.set($,at/G*6.283+$,0,"YXZ"),R.push({p:e(v,.24+.05,w),q:A.setFromEuler(H).clone(),s:[Z,Z,Z],c:M});E.push({p:e(v,.24+.1,w),s:[2.2,1.6,2.2]})}}t(d,x({map:c}),m,!1),t(new Ue(.016,.022,1,6),x({color:6257973}),g,!1),t(p(.3,.17,.2),x({map:h,emissive:2757144}),C,!1),t(p(.27,.15,.3),x({map:h,emissive:2757144}),_,!1),t(new Ue(.07,.035,.09,14),x({color:13221182}),T,!1),t(new he(.014,6,5),x({color:16761894,emissive:6964736}),E,!1),t(f,x({roughness:.4}),b,!1),t(p(.19,.075,.12),x({emissive:2236962}),R,!1);let nt=U=>N=>{let L=1;for(;L<U.length-1&&N>U[L][0];)L++;let[v,w]=[U[L-1],U[L]];return v[1]+(w[1]-v[1])*Math.min(1,Math.max(0,(N-v[0])/(w[0]-v[0])))},K=nt([[0,.2],[.03,.3],[.08,.52],[.14,.76],[.2,.92],[.28,1],[.36,.99],[.5,.9],[.65,.72],[.8,.46],[.92,.25],[1,.17]]),tt=nt([[0,.2],[.03,.3],[.08,.52],[.15,.78],[.22,.93],[.3,1],[.4,.98],[.55,.86],[.72,.62],[.88,.43],[1,.37]]),ot=U=>{let N=1-Math.min(U/.03,1);return Math.sqrt(1-N*N)},st=U=>.228*K(U)*ot(U),rt=U=>.2*tt(U)*ot(U),ht=(U,N,L)=>{let v=[],w=[],S=[];for(let G=0;G<=U;G++)for(let $=0;$<=N;$++){let Z=L(G/U,$/N);v.push(Z[0],Z[1],Z[2]),w.push(Z[3]||0,Z[4]||0)}for(let G=0;G<U;G++)for(let $=0;$<N;$++){let Z=G*(N+1)+$,at=Z+N+1;S.push(Z,at,Z+1,at,at+1,Z+1)}let M=new ve;return M.setAttribute("position",new Xt(v,3)),M.setAttribute("uv",new Xt(w,2)),M.setIndex(S),M.computeVertexNormals(),M},X={kohaku:["#f1ece1",16249062],tancho:["#f3efe7",16249580],sanke:["#f0eae0",16117219],showa:["#161514",10065036],ogon:["#d2a045",15121775],platinum:["#d9dcdc",15462128],benigoi:["#c9481b",15109212]},q=U=>l(512,256,N=>{let L=(M,G)=>M+Mt()*(G-M),v="#c2331a",w="#151312",S=(M,G,$,Z,at,ft=9)=>{N.fillStyle=M;for(let yt=0;yt<ft;yt++)N.beginPath(),N.ellipse(G+L(-Z,Z)*.6,$+L(-at,at)*.6,L(Z*.35,Z*.7),L(at*.35,at*.7),L(0,3.14),0,7),N.fill()};if(N.fillStyle=X[U][0],N.fillRect(0,0,512,256),U==="kohaku")for(let M of[70,190,310,420])S(v,M+L(-25,25),128+L(-18,18),L(52,76),L(56,84),12);if(U==="tancho"&&(N.fillStyle=v,N.beginPath(),N.ellipse(58,128,24,30,0,0,7),N.fill()),U==="sanke"){for(let M of[80,230,380])S(v,M+L(-30,30),128+L(-15,15),L(36,55),L(40,62));for(let M=0;M<7;M++)S(w,L(130,480),128+L(-58,58),L(8,16),L(8,18),4)}if(U==="showa"){for(let M of[60,200,330,450])S("#efe9de",M+L(-25,25),128+L(-45,45),L(26,44),L(26,48),6);for(let M of[110,260,400])S(v,M+L(-25,25),128+L(-30,30),L(28,46),L(30,50),7)}N.strokeStyle="rgba(0,0,0,.14)",N.lineWidth=1.1;for(let M=0,G=4;G<256;G+=8,M++)for(let $=104+M%2*5.5;$<518;$+=11)N.beginPath(),N.arc($-3,G,6.2,-1.25,1.25),N.stroke();N.fillStyle="#0a0808";for(let M of[95,161])N.beginPath(),N.arc(52,M,6,0,7),N.fill()}),B=[],k=[],J=["kohaku","tancho","ogon","showa","sanke","kohaku","benigoi","platinum","sanke","ogon","showa","kohaku"].slice(0,Ot?9:12),O={};J.forEach((U,N)=>{O[U]=O[U]||q(U);let L=new Kt,v=.34+Mt()*.2,w=ht(Ot?22:34,14,(at,ft)=>{let yt=Math.pow(at,1.3),vt=(ft-.5)*6.2832,Vt=Math.cos(vt)*rt(yt);return Vt<0&&(Vt*=.82),[1-2*yt,Vt,Math.sin(vt)*st(yt),yt,ft]}),S=new Fe({color:X[U][1],roughness:.4,side:Se,transparent:!0,opacity:.7}),M=ht(8,6,(at,ft)=>{let yt=ft*2-1;return[-.98-.66*at*(.7+.3*Math.pow(Math.abs(yt),1.4)),yt*(.07+.3*Math.pow(at,.75))*.25,yt*(.04+.34*at)]}),G=[-1,1].map(at=>ht(8,3,(ft,yt)=>{let vt=-.3+ft*1.2,Vt=.5*(.6+.4*Math.cos(ft*Math.PI/2));return[.42-Math.sin(vt)*Vt*yt,-.05-.05*yt,at*(.18+Math.cos(vt)*Vt*yt)]})),$=ht(10,1,(at,ft)=>{let yt=.3-.74*at;return[yt,rt((1-yt)/2)+.13*Math.sin(Math.PI*Math.pow(at,.55))*ft,0]}),Z=[[w,new Fe({map:O[U],roughness:.32,metalness:U==="ogon"||U==="platinum"?.35:0,emissive:16777215,emissiveMap:O[U],emissiveIntensity:.22})],[M,S],[G[0],S],[G[1],S],[$,S]];for(let[at,ft]of Z){let yt=new ie(at,ft);yt.userData.goc=at.attributes.position.array.slice(),yt.frustumCulled=!1,L.add(yt),k.push(yt)}L.scale.setScalar(v),i.add(L),B.push({g:L,x:-3+Mt()*6,z:n+1.2+Mt()*3.6,a:Mt()*6.28,v:.25+Mt()*.35,f:.5+Mt(),p:Mt()*6,y:.11+Mt()*.05})});let V=Array.from({length:10},()=>{let U=new ie(new or(.93,1,40).rotateX(-Math.PI/2),new Ln({color:14677228,transparent:!0,opacity:0,depthWrite:!1}));return U.renderOrder=3,i.add(U),k.push(U),{o:U,t:9}});k.push(o,a);let y=1,I=0;function P(U,N){for(let L of B){let v=Math.sin(N*.23*L.f+L.p)*.6+Math.sin(N*.6*L.f+L.p*2)*.3,w=L.x+Math.cos(L.a)*.9,S=L.z-Math.sin(L.a)*.9;if(Math.hypot(w,S-n)>s-.7||S<n+.7){let M=Math.atan2(-(n+3-L.z),-L.x);v=Math.atan2(Math.sin(M-L.a),Math.cos(M-L.a))*2}L.a+=v*U,L.x+=Math.cos(L.a)*L.v*U,L.z-=Math.sin(L.a)*L.v*U,L.p+=U*(2.5+L.v*6),L.g.position.set(L.x,L.y,L.z),L.g.rotation.y=L.a;for(let M of L.g.children){let G=M.geometry.attributes.position,$=M.userData.goc;for(let Z=0;Z<G.count;Z++){let at=$[Z*3],ft=Math.max(0,(1-at)/2);G.array[Z*3+2]=$[Z*3+2]+Math.sin(L.p-ft*3.4)*(.02+.15*ft*ft)}G.needsUpdate=!0}}if(y-=U,y<0){y=.7+Mt()*1.6;let L=B[Mt()*B.length|0],v=V[I++%V.length];v.t=0,v.o.position.set(L.x+Math.cos(L.a)*.4,.24+.012,L.z-Math.sin(L.a)*.4)}for(let L of V){L.t+=U;let v=L.t/2.2;L.o.scale.setScalar(.08+v*.75),L.o.material.opacity=v<1?.5*(1-v):0}}return P(0,0),{tick:P,meshes:k}}function N0({S:i,mesh:t,bx:e,lathe:n,tube:s,inst:r,wood:o,stone:a,gold:l,lacq:c,relief:h,vine:d,lotus:u,gv:f}){let p=o.clone();p.color.setHex(13212288),p.emissive.setHex(1837828),p.clearcoat=.15,p.roughness=.6;let x=(E,_,A)=>new Y(E,_,A),m=E=>(E.castShadow=!1,E),g=n([[0,0],[.27,0],[.31,.05],[.3,.11],[.23,.17],[.215,.21],[0,.21]],32);function b(E,_,A,H){e(.66,.07,.66,a,E,_+.01,A),t(g,a,E,_+.03,A),t(n([[0,0],[.18,0],[.215,H*.14],[.232,H*.34],[.222,H*.55],[.19,H*.82],[.165,H-.04],[0,H-.04]],32),p,E,_+.23,A),e(.36,.09,.36,p,E,_+H+.21,A),e(.48,.11,.48,p,E,_+H+.3,A);for(let z of[-1,1])m(s([[E,_+H-.12,A+z*.14],[E,_+H-.02,A+z*.42],[E,_+H+.16,A+z*.6],[E,_+H+.06,A+z*.72],[E,_+H-.02,A+z*.62]],.085,.028,p,i,20,8))}let C;function R(){return C||(C=h(1.5,.42,(E,_,A)=>{E.strokeStyle=f(220),E.lineWidth=9,E.strokeRect(5,5,_-10,A-10),u(E,_/2,A/2,A*.34);for(let H of[-1,1])d(E,_/2+H*A*.5,A/2,_/2+H*_*.45,A/2,A*.22,4)},{depth:.04})),C.clone()}function T({z:E,fl:_,hw:A,hd:H,H:z,roofH:Q,bays:nt}){let K=_+z+.45,tt=H+1.35,ot=A-.3,st=A+1.35,rt=A*2/nt,ht=y=>K+Q*Math.pow(Math.max(0,1-y/tt),1.45),X=y=>tt*(1-Math.pow(Math.max(0,Math.min(1,(y-K)/Q)),1/1.45)),q=y=>ot+(st-ot)*(y/tt);for(let y of[0,.15,.3,.45,.6,.76,.92])for(let I of y?[-1,1]:[1]){let P=y*tt,U=q(P)*2-.5,N=y?.07:.12,L=m(t(new Ue(N,N,U,Ot?8:16),p,0,ht(P)-(y?.21:.3),E+I*P));L.rotation.z=Math.PI/2}e(A*1.2,.05,.05,c,0,ht(0)-.47,E+.1),e(A*1.2,.02,.07,l,0,ht(0)-.5,E+.1);let B=[],k=10,J=Ot?.56:.36,O=new ke,V=x(1,0,0);for(let y of[-1,1])for(let I=-st+.3;I<=st-.3;I+=J)for(let P=0;P<k;P++){let U=P/k*(tt-.15),N=(P+1)/k*(tt-.15);if(Math.abs(I)>q(U)-.12)continue;let L=x(I,ht(U)-.11,E+y*U),v=x(I,ht(N)-.11,E+y*N),w=v.clone().sub(L),S=w.length();w.normalize(),O.setFromAxisAngle(V,Math.atan2(-w.y,w.z)),B.push({p:L.add(v).multiplyScalar(.5),q:O.clone(),s:[1,1,S+.02]})}r(new Ye(.085,.05,1),p,B,!1);for(let y=0;y<=nt;y++){let I=Math.max(-A+.12,Math.min(A-.12,-A+y*rt)),P=[],U=ht(0)-.55;for(let N=_+z+.55;N<U-.2&&P.length<4;N+=.43){let L=Math.min(H-.05,X(N+.42)-.05);if(L<.35)break;P.push([N,L])}if(P.forEach(([N,L],v)=>{m(s([[I,N-.03,E-L-.12],[I,N+.04,E-L*.5],[I,N+.07,E],[I,N+.04,E+L*.5],[I,N-.03,E+L+.12]],v?.08:.11,v?.08:.11,p,i,24,Ot?10:14));let w=P[v+1],S=w?w[1]-.12:0;for(let M of w?[-1,1]:[0]){let G=(w?w[0]:U)-N;e(.16,G-.1,.18,p,I,N+G/2+.03,E+M*S),e(.23,.07,.27,p,I,N+G-.13,E+M*S)}}),P.length>1){let[N,L]=P[0],v=Math.min(1.5,(P[1][1]-.4)*2);if(v>.6)for(let w of[-1,1]){let S=R();S.position.set(I+w*.06,N+.25,E),S.rotation.y=w*Math.PI/2,S.scale.x=v/1.5,S.castShadow=!1,i.add(S)}}for(let N of[-1,1]){let L=[];for(let v=0;v<=6;v++){let w=.12+v/6*(tt-.4);L.push([I,ht(w)-.4+Math.sin(v/6*Math.PI)*.04,E+N*w])}m(s(L,.085,.06,p,i,28,Ot?8:12))}}for(let y of[-1,1]){let I=H-1.1;e(A*2,.2,.14,p,0,_+z+.05,E+y*I),e(A*2,.025,.15,l,0,_+z-.06,E+y*I)}}return{column:b,khung:T,lim:p}}function D0({mesh:i,rnd:t,mat:e,bodyMat:n}){let s=u=>new Y(...u);function r(u,f,p,x,m=32,g=12){Ot&&(m=Math.ceil(m*.6),g=Math.max(5,Math.ceil(g*.6)));let b=new Je(u.map(s)),C=new We(b,m,1,g),R=C.attributes.position,T=new Y,E=new Y;for(let _=0;_<=m;_++){b.getPointAt(_/m,E);let A=f(_/m);for(let H=0;H<=g;H++){let z=_*(g+1)+H;T.fromBufferAttribute(R,z).sub(E).multiplyScalar(A).add(E),R.setXYZ(z,T.x,T.y,T.z)}}return C.computeVertexNormals(),i(C,p,0,0,0,x),b}let o=(u,f,p,x)=>r(u,m=>f*Math.pow(1-m,.8)+.004,p,x,20,7),a=(u,f,p,x,m,g,b)=>{let C=i(new he(u,Ot?12:24,Ot?9:18),f,p,x,m,g);return b&&C.scale.set(...b),C},l=new Tn;l.moveTo(-.5,0),l.quadraticCurveTo(-.35,.55,-.85,1.25),l.quadraticCurveTo(-.05,.95,.08,.6),l.quadraticCurveTo(.3,.75,.22,.95),l.quadraticCurveTo(.65,.55,.5,0),l.closePath();let c=new ti(l,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:Ot?3:6});c.translate(0,0,-.08);function h(u){a(.21,e,0,.04,0,u,[1.15,.95,.95]),r([[.05,.07,0],[.28,.07,0],[.46,.04,0],[.56,.1,0]],f=>.155-f*.07,e,u),a(.085,e,.55,.12,0,u,[1,.9,1.25]);for(let f of[-1,1])a(.038,e,.6,.15,f*.065,u),o([[.58,.15,f*.07],[.62,.24,f*.1],[.54,.27,f*.1],[.53,.21,f*.09]],.03,e,u);r([[0,-.06,0],[.2,-.17,0],[.38,-.23,0],[.5,-.2,0]],f=>.11-f*.065,e,u),o([[.18,-.13,0],[.32,-.15,0],[.42,-.11,0],[.47,-.14,0]],.04,e,u);for(let f of[-1,1]){o([[.44,0,f*.08],[.47,-.07,f*.095],[.45,-.13,f*.09]],.026,e,u),o([[.4,-.2,f*.05],[.44,-.14,f*.065],[.43,-.09,f*.062]],.018,e,u),o([[.1,0,f*.15],[.3,-.015,f*.14],[.48,-.01,f*.09],[.55,.04,f*.06]],.028,e,u),a(.052,e,.15,.135,f*.15,u);let p=i(new ye(.058,.016,6,20),e,.165,.135,f*.178,u);p.rotation.y=f*.3,a(.02,e,.17,.135,f*.198,u),o([[.25,.17,f*.13],[.13,.26,f*.17],[0,.25,f*.2],[-.12,.33,f*.24]],.055,e,u),r([[.02,.2,f*.09],[-.14,.36,f*.13],[-.34,.45,f*.16],[-.52,.43,f*.18]],m=>.045*(1-m)+.008,e,u,24,8),o([[-.14,.36,f*.13],[-.16,.5,f*.17],[-.24,.57,f*.18]],.028,e,u),o([[-.33,.45,f*.16],[-.36,.56,f*.2],[-.46,.6,f*.22]],.022,e,u);let x=i(c,e,-.08,.1,f*.19,u);x.scale.set(.15,.17,.3),x.rotation.set(f*.7,0,.9);for(let m=0;m<6;m++){let g=.12-m*.065,b=.36+m%2*.12;o([[-.06,g,f*.17],[-.06-b*.45,g-.06,f*(.27+m*.008)],[-.06-b*.8,g+.02,f*.25],[-.06-b,g+.13-m*.012,f*.21]],.058,e,u)}o([[.52,.09,f*.1],[.62,-.02,f*.24],[.52,-.17,f*.34],[.34,-.2,f*.36],[.26,-.1,f*.34]],.022,e,u)}for(let f=-2;f<=2;f++)o([[.3-Math.abs(f)*.04,-.24,f*.045],[.24,-.38,f*.08],[.08,-.44,f*.11],[.04,-.36,f*.12]],.042,e,u);a(.052,e,.41,-.09,0,u)}function d(u,f,p,x){let[m,g,b]=f,C=(R,T,E)=>[m+R*x,g+T*x,b+E*x*p];r([C(0,0,.5),C(-.5,-.6,1.4),C(.1,-1.25,1.55),C(.45,-1.5,1.6)],R=>x*(.55-R*.27),e,u,16,10);for(let R=0;R<3;R++)o([C(-.45,-.55-R*.12,1.4),C(-1.1,-.5-R*.2,1.55),C(-1.55,-.2-R*.25,1.4)],.2*x,e,u);for(let R=-2;R<=2;R++)o([C(.42,-1.45,1.6+R*.12),C(.95,-1.45,1.6+R*.38),C(1.15,-1.9,1.6+R*.5)],.17*x,e,u)}return function({path:f,r:p,headDir:x,headScale:m,legs:g=[.3,.72],parent:b}){let C=new Kt;b.add(C);let R=K=>p*(K<.55?.18+1.5*K:1.005-(K-.55)*.35),T=r(f,R,n,C,140,18),E=T.getLength(),_=Math.floor(E/(p*.95)),A=new Y(0,1,0);for(let K=1;K<_;K++){let tt=K/_,ot=T.getPointAt(tt),st=T.getTangentAt(tt),rt=new Y().crossVectors(st,A).normalize(),ht=new Y().crossVectors(rt,st).normalize();ht.y<0&&(ht.negate(),rt.negate());let X=R(tt),q=new ke().setFromRotationMatrix(new ge().makeBasis(st,ht,new Y().crossVectors(st,ht))),B=i(c,e,0,0,0,C);B.position.copy(ot).addScaledVector(ht,X*.86),B.quaternion.copy(q),B.scale.setScalar(X*(K%2?.95:1.25))}let H=T.getPointAt(0),z=T.getTangentAt(0).negate();for(let K=0;K<6;K++){let tt=K*1.05,ot=new Y(Math.cos(tt)*.35,Math.sin(tt)*.9+.3,Math.sin(tt*2)*.45);o([H.toArray(),H.clone().addScaledVector(z,p*2).addScaledVector(ot,p*1.4).toArray(),H.clone().addScaledVector(z,p*3.4).addScaledVector(ot,p*3).toArray()],p*.45,e,C)}for(let K of g){let tt=T.getPointAt(K),ot=R(K);for(let st of[-1,1])d(C,[tt.x,tt.y,tt.z+st*ot*.2],st,ot*1.15)}let Q=new Kt;Q.position.copy(T.getPointAt(1)),Q.scale.setScalar(m),C.add(Q);let nt=s(x).normalize();return Q.rotation.order="YZX",Q.rotation.y=Math.atan2(-nt.z,nt.x),Q.rotation.z=Math.asin(nt.y),h(Q),C}}function Oh(i,t){i.updateMatrixWorld(!0);let e=new Map,n=[],s=new Y,r=o=>[o.type,o.color.getHex(),o.roughness,o.metalness,o.emissive&&o.emissive.getHex(),o.emissiveIntensity,o.map&&o.map.uuid,o.bumpMap&&o.bumpMap.uuid,o.alphaMap&&o.alphaMap.uuid,o.roughnessMap&&o.roughnessMap.uuid,o.metalnessMap&&o.metalnessMap.uuid,o.emissiveMap&&o.emissiveMap.uuid,o.transparent,o.clearcoat,o.side,o.envMapIntensity,o.vertexColors].join("|");i.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||t.has(o)||!o.material.isMeshStandardMaterial||!o.visible)return;s.setFromMatrixPosition(o.matrixWorld);let a=r(o.material)+"|"+o.castShadow+"|"+(s.z>7?2:s.z>-12?1:0);e.has(a)||e.set(a,{m:o.material,cast:o.castShadow,list:[]}),e.get(a).list.push(o)});for(let o of e.values()){let a=o.list.map(h=>{let d=h.geometry,u=new ve,f=d.attributes.position.count;for(let p of["position","normal","uv"])u.setAttribute(p,d.attributes[p]?d.attributes[p].clone():new gn(new Float32Array(f*2),2));if(o.m.vertexColors&&u.setAttribute("color",d.attributes.color.clone()),u.setIndex(d.index?d.index.clone():[...Array(f).keys()]),u.applyMatrix4(h.matrixWorld),h.matrixWorld.determinant()<0){let p=u.index.array;for(let x=0;x<p.length;x+=3){let m=p[x];p[x]=p[x+2],p[x+2]=m}}return u}),l=v0(a,!1);if(!l)continue;let c=new ie(l,o.m);c.castShadow=o.cast,c.receiveShadow=!0,c.matrixAutoUpdate=!1,i.add(c),n.push(...o.list),a.forEach(h=>h.dispose())}n.forEach(o=>o.parent.remove(o))}var oi=document.querySelector("#stage"),De=new Wl({antialias:!Ot,powerPreference:"high-performance"});De.setPixelRatio(Math.min(devicePixelRatio,Ot?1.35:2));De.shadowMap.enabled=!0;De.shadowMap.type=xs;De.toneMapping=ys;De.toneMappingExposure=.95;oi.appendChild(De.domElement);var ne=new Qs;ne.fog=new Zr(13621727,70,190);var Hn=new mn(50,1,.3,600),_e=(i,t,e)=>new Y(i,t,e),Hh=_e(.55,.62,.56).normalize(),Wh=new Ke({side:ln,depthWrite:!1,fog:!1,uniforms:{sun:{value:Hh},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun;uniform float night;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
  void main(){float y=max(d.y,0.);vec3 c=mix(vec3(.66,.74,.80),vec3(.13,.30,.58),pow(y,.55));
  float cl=smoothstep(.48,.82,fbm(d.xz/(y+.12)*1.4));c=mix(c,vec3(.92,.91,.89),cl*smoothstep(.02,.25,y)*.85);
  float s=max(dot(d,sun),0.);c+=vec3(1.,.75,.45)*(pow(s,600.)*3.+pow(s,8.)*.18);
  if(night>.5){vec3 k=mix(vec3(.035,.05,.11),vec3(.004,.008,.03),pow(y,.5));vec2 q=vec2(atan(d.z,d.x)*180.,d.y*220.);k+=step(.9965,h(floor(q)))*smoothstep(.05,.3,y)*.9;float mo=dot(d,normalize(vec3(-.35,.3,-.89)));k+=vec3(1.,.95,.8)*(smoothstep(.9993,.9996,mo)*1.6+pow(max(mo,0.),200.)*.18);c=mix(k,vec3(.02,.025,.05),cl*.5);}
  gl_FragColor=vec4(c,1.);}`});ne.add(new ie(new he(300,48,24),Wh));{let i=new Qs;i.add(new ie(new he(50,32,16),Wh));let t=new ie(new En(48,32),new Ln({color:9071184}));t.rotation.x=-Math.PI/2,t.position.y=-2,i.add(t),ne.environment=new pr(De).fromScene(i,.02).texture,ne.environmentIntensity=.55}ne.add(new uo(13623541,8018496,.7));var Mx=ne.children[ne.children.length-1],os=new mo(16769720,2.8);os.position.copy(Hh).multiplyScalar(60);os.castShadow=!0;os.shadow.mapSize.set(Ot?1024:2048,Ot?1024:2048);De.shadowMap.autoUpdate=!1;De.shadowMap.needsUpdate=!0;os.shadow.bias=-4e-4;os.shadow.normalBias=.03;Object.assign(os.shadow.camera,{left:-30,right:30,top:34,bottom:-30,near:10,far:140});ne.add(os);function yi(i,t,e,n=1,s=1,r=!0){let o=document.createElement("canvas");o.width=i,o.height=t,e(o.getContext("2d"),i,t);let a=new an(o);return r&&(a.colorSpace=Le),a.wrapS=a.wrapT=Wi,a.repeat.set(n,s),a.anisotropy=Ot?4:16,a}var oc=(i,t,e,n,s)=>{for(let r=0;r<n;r++){let o=Mt()<.5?0:255;i.fillStyle="rgba("+o+","+o+","+o+","+Mt()*s+")",i.beginPath(),i.arc(Mt()*t,Mt()*e,.5+Mt()*3,0,7),i.fill()}};function Xh(i,t,e,n,s,r,o){let a=l=>(c,h,d)=>{c.fillStyle=l?"#333":n,c.fillRect(0,0,h,d);let u=h/s,f=d/r;for(let p=0;p<r;p++)for(let x=-1;x<=s;x++){let m=x*u+(o&&p%2?u/2:0),g=Mt();c.fillStyle=l?"#bbb":e(g),c.fillRect(m+3,p*f+3,u-6,f-6)}oc(c,h,d,2600,l?.25:.16)};return{map:yi(1024,1024,a(!1),i,t),bumpMap:yi(1024,1024,a(!0),i,t,!1),bumpScale:2.5}}var pe=i=>new Fe(i),k0=i=>"rgb("+(150+i*40|0)+","+(68+i*24|0)+","+(44+i*14|0)+")",Sx=pe(Object.assign({roughness:.82},Xh(10,14,k0,"#6b4a38",6,6,!1))),ns=pe(Object.assign({roughness:.9},Xh(6,2,i=>"rgb("+(214+i*20|0)+","+(187+i*18|0)+","+(132+i*18|0)+")","#c9b68c",8,18,!0))),Tr=pe(Object.assign({roughness:.88},Xh(5,2,k0,"#cbbfa8",8,20,!0))),ss=yi(512,512,(i,t,e)=>{i.fillStyle="#8f897c",i.fillRect(0,0,t,e),oc(i,t,e,5e3,.3)}),ze=pe({map:ss,bumpMap:ss,bumpScale:1.5,roughness:.85}),Wn=pe({map:ss,color:12173988,roughness:.9}),bx=yi(512,512,(i,t,e)=>{i.fillStyle="#5a2a14",i.fillRect(0,0,t,e);for(let n=0;n<320;n++){let s=Mt()*t;i.strokeStyle=Mt()<.7?"rgba(20,6,0,.4)":"rgba(200,120,70,.16)",i.lineWidth=.5+Mt()*2.5,i.beginPath();for(let r=0;r<=e;r+=16)i.lineTo(s+Math.sin(r*.02+n)*4,r);i.stroke()}}),vi=new Qe({map:bx,roughness:.45,clearcoat:.4,clearcoatRoughness:.3}),ac=new Qe({color:7213578,roughness:.35,clearcoat:.7}),Ar=pe({color:14263872,metalness:1,roughness:.32}),nc=pe({color:7295536,metalness:.9,roughness:.45}),cn=pe({map:ss,color:14275261,roughness:.9}),is=pe({map:ss,color:9075304,roughness:.8});function oe(i,t,e=0,n=0,s=0,r=ne){let o=new ie(i,t);return o.position.set(e,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),o}var qh=(i,t,e,n=.04)=>Ot&&Math.min(i,t,e)<.16?new Ye(i,t,e):new vr(i,t,e,Ot?1:2,Math.min(n,i/2.1,t/2.1,e/2.1)),Ht=(i,t,e,n,s,r,o,a)=>oe(qh(i,t,e),n,s,r,o,a),Er=(i,t,e,n=24)=>new Ue(i,t,e,n),Oi=(i,t=48)=>new Pi(i.map(e=>new xt(e[0],e[1])),t),Bi=i=>new he(i,Ot?12:20,Ot?9:14);function hn(i,t,e,n,s=ne,r=48,o=12){Ot&&(r=Math.max(2,Math.ceil(r*.6)),o=Math.max(4,Math.ceil(o*.6)));let a=new Je(i.map(u=>_e(...u))),l=new We(a,r,1,o),c=l.attributes.position,h=_e(),d=_e();for(let u=0;u<=r;u++){a.getPointAt(u/r,d);let f=t+(e-t)*(u/r);for(let p=0;p<=o;p++){let x=u*(o+1)+p;h.fromBufferAttribute(c,x).sub(d).multiplyScalar(f).add(d),c.setXYZ(x,h.x,h.y,h.z)}}return oe(l,n,0,0,0,s)}var Mi=(i,t,e,n=!0)=>{let s=new Qr(i,t,e.length),r=new on,o=new Yt;return e.forEach((a,l)=>{r.position.copy(a.p),r.scale.set(...a.s||[1,1,1]),a.q?r.quaternion.copy(a.q):r.rotation.set(...a.r||[0,0,0]),r.updateMatrix(),s.setMatrixAt(l,r.matrix),a.c!==void 0&&s.setColorAt(l,o.setHex(a.c))}),s.castShadow=n,s.receiveShadow=!0,ne.add(s),s},Tx=yi(512,512,(i,t,e)=>{i.fillStyle="#56672f",i.fillRect(0,0,t,e);for(let n=0;n<9e3;n++){let s=Mt()*t,r=Mt()*e;i.strokeStyle="hsl("+(70+Mt()*30)+",40%,"+(20+Mt()*30)+"%)",i.beginPath(),i.moveTo(s,r),i.lineTo(s+Mt()*6-3,r-3-Mt()*8),i.stroke()}},40,40);oe(new Ee(260,260),pe({map:Tx,roughness:1}),0,-.02,0).rotation.x=-Math.PI/2;oe(new Ee(26,46),Sx,0,.01,-1).rotation.x=-Math.PI/2;Ht(3.2,.04,17,ze,0,.02,12.5);for(let i of[-1.75,1.75])Ht(.3,.1,17,ze,i,.05,12.5);var rs=new Tn;rs.moveTo(-.1,.11);rs.lineTo(.1,.11);rs.lineTo(.1,-.05);rs.quadraticCurveTo(.07,-.13,0,-.16);rs.quadraticCurveTo(-.07,-.13,-.1,-.05);rs.closePath();var wx=Ot?new gs(rs,2).scale(1.3,1.3,1):new ti(rs,{depth:.028,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:4}),Ax=pe({map:ss,color:16777215,roughness:.78,side:Ot?Se:Vn}),U0=yi(256,256,(i,t,e)=>{i.fillStyle="#4a2414",i.fillRect(0,0,t,e);for(let n=0;n<6;n++)for(let s=0;s<6;s++){let r=Mt();i.fillStyle="rgb("+(132+r*36|0)+","+(62+r*20|0)+","+(38+r*12|0)+")",i.fillRect(s*t/6+2,n*e/6+2,t/6-4,e/6-4)}}),Ex=pe({map:U0,emissiveMap:U0,emissive:3815994,roughness:.95,side:Se}),F0=[10242606,9059880,11032116,8206888,9652787,7289388,10510396];function lc(i,t,e,n,s,r,o,a){let l=p=>e+o*Math.pow(1-p,1.45),c=p=>(x,m)=>_e(i+x*(n+(s-n)*m),l(m)+a*m*m*m*Math.pow(Math.abs(x),5),t+p*m*r),h=p=>(x,m)=>_e(i+p*(n+(s-n)*m),l(m)+a*m*m*m*Math.pow(Math.abs(x),5),t-p*x*r*m),d=[],u=Ex;for(let[p,x,m]of[[c(1),1,n+s],[c(-1),-1,n+s],[h(1),1,r],[h(-1),-1,r]]){let C=[],R=[],T=[];for(let A=0;A<=20;A++)for(let H=0;H<=48;H++){let z=p(H/48*2-1,A/20);C.push(z.x,z.y-.06,z.z),T.push(H/48*m*2/1.2,A/20*Math.hypot(r,o)/1.2)}for(let A=0;A<20;A++)for(let H=0;H<48;H++){let z=A*49+H,Q=z+48+1;R.push(z,Q,z+1,Q,Q+1,z+1)}let E=new ve;E.setAttribute("position",new Xt(C,3)),E.setAttribute("uv",new Xt(T,2)),E.setIndex(R),E.computeVertexNormals(),oe(E,u).castShadow=!1;let _=Math.ceil(Math.hypot(r,o)/(Ot?.19:.14));for(let A=0;A<=_;A++){let H=.02+A/_*.98,z=p(-1,H).distanceTo(p(1,H)),Q=Math.max(1,Math.round(z/(Ot?.27:.2)));for(let nt=0;nt<Q;nt++){let K=-1+(nt+.5+A%2*.5)/Q*2;if(K>1)continue;let tt=p(K,H),ot=p(Math.min(1,K+.01),H).sub(p(Math.max(-1,K-.01),H)).normalize(),st=p(K,Math.min(1,H+.01)).sub(p(K,Math.max(0,H-.01))).normalize(),rt=_e().crossVectors(ot,st);rt.y<0&&rt.negate(),rt.normalize();let ht=st.clone().negate(),X=_e().crossVectors(ht,rt).normalize(),q=new ke().setFromRotationMatrix(new ge().makeBasis(X,_e().crossVectors(rt,X),rt));q.multiply(new ke().setFromAxisAngle(_e(1,0,0),.13)),d.push({p:tt.addScaledVector(rt,-.012),q,c:F0[Mt()*F0.length|0]})}}}Mi(wx,Ax,d,!Ot);let f=e+o;Ht(n*2+.2,.34,.26,is,i,f+.12,t),Ht(n*2+.4,.08,.34,cn,i,f+.32,t),Ht(n*2+.3,.06,.32,cn,i,f-.02,t);for(let p=-n+.3;p<n-.2;p+=.42)for(let x of[-1,1])oe(new ye(.09,.025,8,20),cn,i+p,f+.13,t+x*.135);for(let p of[-1,1])for(let x of[-1,1]){let m=[];for(let E=0;E<=8;E++){let _=c(x)(p,E/8);m.push([_.x,_.y+.1,_.z])}hn(m,.14,.11,is,ne,40),hn(m.map(E=>[E[0],E[1]+.12,E[2]]),.05,.05,cn,ne,40,8);let g=c(x)(p,1),b=_e(p*.75,0,x*.66),C=Math.min(1,r/3.9),R=(E,_)=>[g.x+b.x*E*C,g.y+_*C,g.z+b.z*E*C];if(hn([R(0,.1),R(.42,.24),R(.68,.6),R(.52,.95),R(.26,.9),R(.3,.72)],.13*C,.025*C,is,ne,40),hn([R(.3,.2),R(.62,.3),R(.92,.55)],.06*C,.008,cn,ne,16,8),C<.9)continue;let T=c(x)(p,.62);oe(Bi(.16),Wn,T.x,T.y+.33,T.z).scale.set(.8,1,1.1),oe(Bi(.1),Wn,T.x+p*.08,T.y+.52,T.z+x*.07)}return f}var zh=yi(512,512,(i,t,e)=>{i.fillStyle="#a3a29d",i.fillRect(0,0,t,e),oc(i,t,e,6e3,.16)}),H0=pe({map:zh,bumpMap:zh,bumpScale:1.2,roughness:.93}),Cx=yi(512,512,(i,t,e)=>{i.fillStyle="#777",i.fillRect(0,0,t,e);for(let n=-1;n<=8;n++)for(let s=-1;s<=8;s++){let r=s*64+n%2*32,o=n*64,a=i.createRadialGradient(r+14,o+32,4,r+14,o+32,46);a.addColorStop(0,"#ddd"),a.addColorStop(1,"#555"),i.fillStyle=a,i.beginPath(),i.arc(r,o+32,40,-Math.PI/2,Math.PI/2),i.fill(),i.strokeStyle="#222",i.lineWidth=5,i.stroke()}},44,3,!1),Rx=pe({map:zh,bumpMap:Cx,bumpScale:5,roughness:.93}),W0=D0({mesh:oe,rnd:Mt,mat:H0,bodyMat:Rx});function O0(i,t,e,n,s){let r=(o,a)=>[i+n*s*o,t+a,e];W0({path:[r(0,.62),r(.1,.28),r(.24,.62),r(.4,.2),r(.56,.66),r(.72,.22),r(.84,.45),r(.9,.78)],r:.14,headDir:[n,.1,0],headScale:.7,legs:[.4,.72],parent:ne})}function X0(i,t,e){oe(Er(.34,.34,.14,40),ac,i,t,e).rotation.x=Math.PI/2,oe(new ye(.35,.05,10,40),Ar,i,t,e);for(let n=-5;n<=5;n++){let s=Math.PI/2+n*.36,r=.44;hn([[i+Math.cos(s)*r,t+Math.sin(s)*r,e],[i+Math.cos(s+.12)*(r+.14),t+Math.sin(s+.12)*(r+.14),e],[i+Math.cos(s)*(r+.3),t+Math.sin(s)*(r+.3),e]],.05,.004,Ar,ne,12,6)}Ht(.6,.2,.3,is,i,t-.45,e)}var{column:ec,khung:Px,lim:CS}=N0({S:ne,mesh:oe,bx:Ht,lathe:Oi,tube:hn,inst:Mi,wood:vi,stone:ze,gold:Ar,lacq:ac,relief:sn,vine:xn,lotus:si,gv:nn});function Gh(i,t,e,n,s,r=0){let o=new Kt;o.position.set(i,t,e),o.rotation.y=r,ne.add(o),Ht(n,s,.07,vi,0,s/2,0,o);for(let[a,l]of[[s*.16,s*.22],[s*.38,s*.14]])Ht(n*.76,l,.03,ac,0,a,.045,o),oe(new ye(Math.min(n,l)*.22,.016,8,24),Ar,0,a,.066,o);Ht(n*.8,s*.44,.02,pe({color:1313285,roughness:1}),0,s*.71,.036,o);for(let a=0;a<6;a++)Ht(.028,s*.44,.035,vi,-n*.4+n*.8*a/5,s*.71,.056,o);for(let a=0;a<7;a++)Ht(n*.8,.028,.03,vi,0,s*.5+s*.42*a/6,.056,o)}function Ix({z:i,floor:t,hw:e,hd:n,H:s,roofH:r,bays:o,open:a,mo:l}){Ht(e*2+1.4,t,n*2+1.4,Tr,0,t/2,i),Ht(e*2+1.6,.14,n*2+1.6,ze,0,t,i);let c=t+.07,h=e*2/o;for(let x=0;x<=o;x++){let m=-e+x*h;ec(m,c,i+n,s),ec(m,c,i+n-1.1,s),ec(m,c,i-n,s),n>3&&ec(m,c,i-.2,s)}for(let x of[-1,1]){Ht(.3,s+.3,n*2+.5,Tr,x*(e+.48),c+s/2+.15,i);let m=new Kt;m.position.set(x*(e+.65),c+s*.55,i),m.rotation.y=x*Math.PI/2,ne.add(m),oe(new ye(.55,.08,10,40),cn,0,0,0,m),oe(new En(.55,40),pe({color:1839114}),0,0,-.01,m);for(let g of[0,1,2,3])Ht(1.05,.07,.05,cn,0,0,.02,m).rotation.z=g*Math.PI/4}a||Ht(e*2+1.2,s+.3,.3,Tr,0,c+s/2+.15,i-n-.5);let d=i+n-1.1,u=(o-1)/2;for(let x=0;x<o;x++){let m=-e+x*h,g=4,b=(h-.4)/g;for(let C=0;C<g;C++)l.includes(x)?(C===0||C===3)&&Gh(m+.2+(C===0?0:h-.4),c,d-b/2,b,s-.45,C===0?Math.PI/2:-Math.PI/2):Gh(m+.2+b*(C+.5),c,d,b-.015,s-.45);Ht(h-.2,.16,.16,vi,m+h/2,c+s-.28,d)}for(let x of[i+n,i+n-1.1,i-n])Ht(e*2+.5,.26,.2,vi,0,c+s+.33,x);for(let x=0;x<=o;x++){let m=-e+x*h;hn([[m,c+s-.1,i+n],[m,c+s+.3,i+n+.45],[m,c+s+.2,i+n+.9]],.11,.05,vi,ne,20,8)}let f=sn(e*2,.34,(x,m,g)=>{xn(x,8,g/2,m-8,g/2,g*.24,o*8),x.strokeStyle=nn(220),x.lineWidth=8,x.strokeRect(4,4,m-8,g-8)},{depth:.04});f.position.set(0,c+s+.02,i+n+.11),ne.add(f),Px({z:i,fl:c,hw:e,hd:n,H:s,roofH:r,bays:o});let p=lc(0,i,c+s+.45,e-.3,e+1.35,n+1.35,r,.75);return O0(-e+.6,p+.3,i,1,e-1.3),O0(e-.6,p+.3,i,-1,e-1.3),X0(0,p+.95,i),c}var Lx=[{z:1.6,floor:.6,hw:9.2,hd:4.2,H:2.8,roofH:2.7,bays:5,open:!0,mo:[1,2,3]},{z:-8.2,floor:1.15,hw:7.8,hd:2.8,H:2.95,roofH:2.4,bays:5,open:!0,mo:[1,2,3]},{z:-17,floor:1.7,hw:6.4,hd:3,H:3.15,roofH:2.6,bays:3,mo:[0,1,2]}];for(let i of Lx)Ix(i);function Cr(i,t,e,n,s=0,r=!0){let o=Math.ceil((e-t)/.14),a=(e-t)/o;for(let h=0;h<o;h++)Ht(n,a*(h+1),.34,ze,s,t+a*(h+1)/2,i+(o-1-h)*.32);if(!r)return;let l=o*.32,c=e-t;for(let h of[-1,1]){let d=s+h*(n/2+.28),u=new Tn;u.moveTo(-.45,0),u.lineTo(-.45,c+.16),u.lineTo(.05,c+.16),u.lineTo(l,.24),u.lineTo(l+.62,.24),u.lineTo(l+.62,0);let f=oe(new ti(u,{depth:.44,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),H0,d+.22,t,i-.17);f.rotation.y=-Math.PI/2;let p=(x,m)=>[d,t+c+.16-(c-.08)*x+m,i-.17+.05+(l-.05)*x];W0({path:[[d,t+c+.3,i-.55],p(.05,.2),p(.25,.12),p(.45,.28),p(.65,.14),p(.84,.3),[d,t+.55,i+l-.1],[d,t+.98,i+l+.08]],r:.135,headDir:[h*.14,.12,1],headScale:.84,legs:[.36,.7],parent:ne})}}Cr(6.68,0,.67,3);for(let i of[-3.68,3.68])Cr(6.68,0,.67,2.2,i,!1);Ht(12.4,.67,1.7,ze,0,.335,-3.95);Ht(12.4,1.22,1.9,ze,0,.61,-12.55);Cr(-4.53,.67,1.22,2.6);for(let i of[-3.5,3.5])Cr(-4.53,.67,1.22,2,i,!1);Cr(-13.13,1.22,1.77,2.6);for(let i of[-3.5,3.5])Cr(-13.13,1.22,1.77,2,i,!1);function B0(i,t,e,n){Ht(n+.3,.5,n+.3,ze,i,.25,t),Ht(n,e,n,ns,i,e/2+.4,t);for(let s of[.7,e-.2,e+.4])Ht(n+.16,.14,n+.16,cn,i,s,t);Ht(n+.06,.5,n+.06,is,i,e+.75,t),Ht(n+.24,.1,n+.24,cn,i,e+1.05,t),oe(Oi([[0,0],[n*.34,0],[n*.22,.12],[n*.44,.26],[n*.3,.3],[0,.3]]),Wn,i,e+1.1,t),oe(Oi([[0,0],[n*.2,.02],[n*.36,.2],[n*.3,.42],[n*.1,.62],[0,.72]]),cn,i,e+1.38,t);for(let s=0;s<8;s++){let r=new Kt;r.position.set(i,e+1.4,t),r.rotation.y=s*Math.PI/4,ne.add(r);let o=oe(new Ze(n*.13,.42,4),Wn,0,.14,n*.34,r);o.rotation.x=.35,o.scale.z=.4}}function z0(i,t,e,n,s,r){oe(qh(s+.08,r+.08,.06),ze,t,e,n-.02);let o=sn(s,r,(a,l,c)=>{An(a,0,0,l,c,l*.14),[...i].forEach((h,d)=>Fn(a,h,l/2,c*.09+d*c*.82/(i.length-1),Math.min(l*.58,c/i.length*.8)))},{depth:.04});o.position.set(t,e,n+.02),ne.add(o)}function q0(i,t,e,n,s){lc(i,t,e,n*.6,n,s,.75,.35)}function zo(i,t,e,n){let s=Math.hypot(e-i,n-t),r=-Math.atan2(n-t,e-i),o=(i+e)/2,a=(t+n)/2;Ht(s,1.5,.3,ns,o,.75,a).rotation.y=r,Ht(s,.3,.36,Tr,o,.15,a).rotation.y=r,Ht(s,.16,.5,is,o,1.58,a).rotation.y=r,Ht(s,.1,.3,cn,o,1.71,a).rotation.y=r;let l=Math.floor(s/3.2);for(let c=1;c<l;c++){let h=c/l;Ht(.46,1.9,.46,ns,i+(e-i)*h,.95,t+(n-t)*h),oe(Oi([[0,0],[.3,0],[.34,.1],[.1,.3],[0,.4]],16),is,i+(e-i)*h,1.9,t+(n-t)*h)}}var Ne=21.5;zo(-13,Ne,-5.6,Ne);zo(5.6,Ne,13,Ne);zo(-13,-23.5,-13,Ne);zo(13,-23.5,13,Ne);zo(-13,-23.5,13,-23.5);function Nx(){for(let e of[-1,1])B0(e*2.25,Ne,4.2,.95),B0(e*5.2,Ne,2.9,.75),Ht(2.1,2.4,.4,ns,e*3.72,1.2,Ne),Ht(1.1,1.75,.46,pe({color:1181956}),e*3.72,.88,Ne),oe(new ye(.55,.09,8,32,Math.PI),cn,e*3.72,1.76,Ne+.24),oe(new En(.55,32,0,Math.PI),pe({color:1181956}),e*3.72,1.76,Ne+.232),Ht(2.3,.3,.5,cn,e*3.72,2.5,Ne),q0(e*3.72,Ne,2.65,1.25,.65),Gh(e*1.72,.05,Ne-.85,1.65,2.95,-e*Math.PI/2);Ht(3.6,.42,.55,ns,0,3.45,Ne),Ht(3.7,.12,.65,cn,0,3.7,Ne),Ht(3,.95,.4,ns,0,4.2,Ne),Ht(3.7,.16,.65,cn,0,4.75,Ne);let i=lc(0,Ne,4.85,1.35,2.35,.95,1,.5);X0(0,i+.75,Ne);let t=sn(2.8,.78,(e,n,s)=>{An(e,0,0,n,s,s*.16),["\u5802","\u7960","\u65CF","\u5B8B"].forEach((r,o)=>Fn(e,r,n*.17+o*n*.22,s/2,s*.52))},{depth:.05});t.position.set(0,4.2,Ne+.23),ne.add(t),z0("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB",2.25,2.45,Ne+.6,.62,3.1),z0("\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE",-2.25,2.45,Ne+.6,.62,3.1)}function Dx(i){Ht(3.8,.3,.9,ze,0,.15,i),Ht(3.4,.35,.6,Tr,0,.47,i),Ht(3,1.55,.34,ns,0,1.42,i);for(let t of[-1,1]){Ht(.34,2,.46,ns,t*1.66,1.64,i),oe(Oi([[0,0],[.24,0],[.28,.1],[.08,.28],[0,.45]],20),Wn,t*1.66,2.64,i);let e=new ie(new ye(.34,.12,12,32),Wn);e.position.set(t*1.98,.95,i),e.castShadow=!0,ne.add(e)}Ht(3.3,.16,.5,cn,0,2.27,i),q0(0,i,2.38,1.7,.45);for(let t of[1,-1]){let e=sn(2.7,1.35,(n,s,r)=>{An(n,0,0,s,r,r*.13),n.strokeStyle=nn(230),n.lineWidth=r*.035,n.beginPath(),n.arc(s/2,r/2,r*.3,0,7),n.stroke(),Fn(n,t>0?"\u798F":"\u58FD",s/2,r/2,r*.36);for(let o of[-1,1])si(n,s/2+o*s*.31,r/2,r*.14),xn(n,s/2+o*r*.36,r*.3,s/2+o*s*.42,r*.3,r*.07,3),xn(n,s/2+o*r*.36,r*.7,s/2+o*s*.42,r*.7,r*.07,3)},{depth:.06});e.position.set(0,1.45,i+t*.2),t<0&&(e.rotation.y=Math.PI),ne.add(e)}}var Y0=[];function Ux(i,t){Ht(2.2,.22,2.2,ze,i,.11,t),Ht(1.6,.22,1.6,ze,i,.33,t);for(let n=0;n<3;n++){let s=n*2.094+Math.PI/2,r=Math.cos(s),o=Math.sin(s);hn([[i+r*.5,1.15,t+o*.5],[i+r*.76,.86,t+o*.76],[i+r*.55,.62,t+o*.55],[i+r*.68,.45,t+o*.68]],.17,.09,nc,ne,24)}oe(Oi([[0,.85],[.55,.9],[.85,1.15],[.92,1.45],[.76,1.66],[.7,1.76],[.88,1.84],[.9,1.93],[.74,1.93],[.66,1.78],[0,1.76]],80),nc,i,0,t);for(let[n,s]of[[.87,1.18],[.9,1.5],[.89,1.93]]){let r=oe(new ye(n,.03,8,72),Ar,i,s,t);r.rotation.x=Math.PI/2}for(let n of[-1,1])hn([[i+n*.82,1.6,t],[i+n*1.2,1.78,t],[i+n*1.24,2.16,t],[i+n*.98,2.3,t],[i+n*.82,1.98,t]],.1,.07,nc,ne,32);oe(Er(.7,.7,.04,48),pe({color:10129542,roughness:1}),i,1.8,t);let e=[];for(let n=0;n<46;n++){let s=Mt()*6.28,r=Math.sqrt(Mt())*.42;e.push({p:_e(i+Math.cos(s)*r,2.12,t+Math.sin(s)*r),r:[Math.sin(s)*r*.35,0,-Math.cos(s)*r*.35]})}Mi(Er(.012,.012,.66,6),pe({color:9196326,roughness:.9}),e),Mi(Bi(.022),pe({color:16734740,emissive:16730632,emissiveIntensity:5}),e.map(n=>({p:_e(n.p.x+Math.sin(n.r[2])*-.33,n.p.y+.33,n.p.z+Math.sin(n.r[0])*.33)})),!1),Y0.push(_e(i,2.5,t))}Ux(0,11.2);function Fx(i,t,e){let n=new Kt;n.position.set(i,0,t),n.rotation.y=e,ne.add(n),Ht(1.7,.2,.9,ze,0,.1,0,n),jl({mesh:oe,mat:Wn,y:.18,k:.66,ry:-Math.PI/2,parent:n}),Ht(1.1,1.6,.22,ze,0,1.45,0,n),oe(Er(.55,.55,.22,32,1),ze,0,2.25,0,n).rotation.x=Math.PI/2;let s=yi(512,768,(r,o,a)=>{r.fillStyle="#77736a",r.fillRect(0,0,o,a),oc(r,o,a,3e3,.25),r.strokeStyle="#3b372f",r.lineWidth=10,r.strokeRect(20,20,o-40,a-40),r.fillStyle="#2c2821",r.textAlign="center",r.font="90px Tho, serif",r.fillText("\u529F\u5FB7",o/2,120),r.font="30px Tho, serif";for(let l=0;l<9;l++)for(let c=0;c<14;c++)r.fillText("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE"[Mt()*14|0],70+l*47,210+c*37)});oe(new Ee(.95,1.45),pe({map:s,roughness:.8}),0,1.45,.115,n)}function Ox(i,t){Ht(1.5,.3,1.5,ze,i,.15,t),Ht(1.15,1.2,1.15,Tr,i,.9,t),Ht(.55,.6,1.18,pe({color:853508}),i,.72,t),oe(Bi(.16),pe({color:16742944,emissive:16734728,emissiveIntensity:3}),i,.5,t+.45).scale.y=.5,Ht(1.35,.12,1.35,cn,i,1.56,t),lc(i,t,1.65,.2,.85,.85,.7,.3),oe(Oi([[0,0],[.14,0],[.18,.12],[.06,.24],[.1,.32],[0,.44]],16),Wn,i,2.4,t)}function Bx(i,t){Ht(.55,.2,.55,ze,i,.1,t),oe(Er(.12,.17,.9,8),Wn,i,.65,t),Ht(.5,.1,.5,ze,i,1.15,t),Ht(.34,.36,.34,pe({color:16769704,emissive:16756816,emissiveIntensity:.9}),i,1.38,t);for(let e of[-1,1])for(let n of[-1,1])Ht(.07,.4,.07,ze,i+e*.18,1.38,t+n*.18);oe(new Ze(.48,.34,4),Wn,i,1.76,t).rotation.y=Math.PI/4,oe(Bi(.09),Wn,i,1.97,t)}for(let i of[-1,1])for(let t of[9,14.2])Bx(i*5,t);var Z0=[];for(let i of[-1,1])for(let t of[5.6,7.4,9.2]){oe(Oi([[0,0],[.26,0],[.42,.22],[.36,.46],[.4,.52],[0,.48]],24),pe({color:3099243,roughness:.2}),i*t,0,7.6),hn([[i*t,.45,7.6],[i*t+.14,.75,7.6],[i*t-.08,1,7.6],[i*t,1.2,7.6]],.07,.025,vi,ne,16,6);for(let[n,s,r]of[[.22,.8,.22],[-.24,1.02,.2],[0,1.28,.25]])for(let o=0;o<150;o++){let a=Mt()*6.28,l=Math.sqrt(Mt())*r;Z0.push({p:_e(i*t+n+Math.cos(a)*l,s+(Mt()-.5)*.1+(r-l)*.25,7.6+Math.sin(a)*l),r:[Mt()*.8-.4,Mt()*6,0],c:[4025128,5078318,3431458][Mt()*3|0]})}}function J0(i,t,e){let n=new Ee(t,i,2,8);n.translate(0,i/2,0);let s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)/i;s.setX(r,s.getX(r)*Math.sin(Math.PI*(.06+o*.92))),s.setZ(r,-e*o*o*i-Math.abs(s.getX(r))*.35)}return n.computeVertexNormals(),n}var Yh=pe({color:16777215,roughness:.65,side:Se}),Zh=[],K0=[];function Bh(i,t,e){hn([[i,0,t],[i+.06,e*.5,t],[i-.03,e,t]],.17,.12,pe({map:ss,color:10986893,roughness:.9}),ne,24,12);for(let n=.35;n<e-.4;n+=.32){let s=oe(new ye(.155-n/e*.035,.014,6,20),is,i+.05*Math.sin(n/e*3),n,t);s.rotation.x=Math.PI/2}hn([[i-.03,e,t],[i-.03,e+.9,t]],.13,.08,pe({color:7311162,roughness:.5}),ne,8,12);for(let n=0;n<11;n++){let s=n*2.4,r=2.1+Mt()*.6,o=.6+Mt()*.7,a=_e(Math.cos(s),0,Math.sin(s)),l=c=>_e(i-.03,e+.85,t).addScaledVector(a,r*c).add(_e(0,o*Math.sin(c*2.2)-c*c*.9,0));hn([0,.33,.66,1].map(c=>l(c).toArray()),.035,.008,pe({color:5599788}),ne,16,6);for(let c=2;c<30;c++)for(let h of[-1,1]){let d=c/30,u=_e(-a.z*h,-.45,a.x*h).addScaledVector(a,.7).normalize(),f=new ke().setFromUnitVectors(_e(0,1,0),u),p=Math.sin(Math.PI*d)*.75+.3;Zh.push({p:l(d),q:f,s:[p,p,p],c:[5208612,6130220,4483872][Mt()*3|0]})}}for(let n=0;n<26;n++)oe(Bi(.055),pe({color:9086266,roughness:.4}),i+Mt()*.4-.2,e-.05-Mt()*.4,t+Mt()*.4-.2)}for(let i of[-1,1])Bh(i*11.3,7,6.2),Bh(i*10.6,12,5.4),Bh(i*11.6,17.5,6.8);function $0(i,t){let e=pe({map:ss,color:11774096,roughness:.95}),n=(s,r,o,a,l)=>{let c=s.clone().addScaledVector(r,o),h=s.clone().lerp(c,.5).add(_e(Mt()*.3-.15,Mt()*.15,Mt()*.3-.15));if(hn([s.toArray(),h.toArray(),c.toArray()],a,a*.68,e,ne,10,8),l>0)for(let d=0;d<3;d++){let u=d*2.09+Mt();n(c,_e(Math.cos(u)*.75,.6+Mt()*.4,Math.sin(u)*.75).normalize(),o*.74,a*.66,l-1)}else{for(let d=0;d<16;d++){let u=d*2.4,f=new ke().setFromUnitVectors(_e(0,1,0),_e(Math.cos(u),.15+Mt()*.6,Math.sin(u)).normalize());Zh.push({p:c.clone(),q:f,s:[1.9,1.05,1],c:[4155942,5406509,3562016][Mt()*3|0]})}for(let d=0;d<6;d++){let u=c.clone().add(_e(Mt()*.3-.15,.2+Mt()*.12,Mt()*.3-.15));for(let f=0;f<5;f++)K0.push({p:u,r:[-1.25,f*1.2566,0],c:16643812});oe(Bi(.022),pe({color:15910202,emissive:3811328}),u.x,u.y+.012,u.z)}}};n(_e(i,0,t),_e(.05,1,0).normalize(),1.2,.26,2)}$0(-10,10);$0(8.6,15);Ox(9.6,9.5);var zx=()=>{Fx(-9.2,13.5,Math.PI/2.4),Dx(16.6),Nx()};Mi(new Ee(.09,.06),Yh,Z0);var Q0=[];for(let i=0;i<75;i++){let t=i%3,e=t===0?-15-Mt()*14:t===1?15+Mt()*14:Mt()*46-23,n=t===2?-27-Mt()*14:Mt()*52-24,s=3+Mt()*4.5;if(!(t===1&&n<14)){hn([[e,0,n],[e+Mt()-.5,s*.6,n+Mt()-.5]],.16,.06,vi,ne,4,5);for(let r=0;r<(Ot?90:300);r++){let o=Mt()*6.28,a=Math.acos(Mt()*2-1),l=Math.cbrt(Mt())*(1.3+s*.18);Q0.push({p:_e(e+Math.sin(a)*Math.cos(o)*l,s*.72+Math.cos(a)*l*.8,n+Math.sin(a)*Math.sin(o)*l),r:[Mt()*3,Mt()*3,Mt()*3],c:[3101216,4287016,5668911,2770972][Mt()*4|0]})}}}Mi(new Ee(.34,.16).scale(Ot?1.8:1,Ot?1.8:1,1),Yh,Q0,!Ot);Mi(J0(.55,.11,.25),Yh,Zh);Mi(J0(.1,.065,-.25),pe({color:16777215,roughness:.5,side:Se,emissive:2762780}),K0,!1);var Jh;{let i=Ne+3.2,t=7.5,e=[];for(let n=0;n<=64;n++){let s=n/64*Math.PI;e.push([Math.cos(s)*t,.2,i+Math.sin(s)*t])}hn(e,.22,.22,ze,ne,120),Ht(t*2+.4,.32,.4,ze,0,.14,i);for(let n=0;n<=14;n++){let s=-t+n*t*2/14;Ht(.16,.7,.16,ze,s,.55,i-.05),oe(Bi(.11),Wn,s,.98,i-.05)}Ht(t*2,.1,.1,ze,0,.72,i-.05),Jh=L0({S:ne,inst:Mi,V3:_e,Z:i,Rr:t})}var j0=yi(128,128,i=>{for(let t=0;t<26;t++){let e=34+Mt()*60,n=34+Mt()*60,s=14+Mt()*24,r=i.createRadialGradient(e,n,0,e,n,s);r.addColorStop(0,"rgba(255,255,255,.11)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}}),Gx=Array.from({length:140},(i,t)=>{let e=new jn(new Gn({map:j0,transparent:!0,depthWrite:!1,opacity:0,color:15131358}));return ne.add(e),{s:e,a:t/140*6}}),wr=Ot?{render:()=>De.render(ne,Hn),setSize(){},setPixelRatio(){},addPass(){}}:new Jl(De,new He(1,1,{type:je,samples:4}));wr.setPixelRatio(De.getPixelRatio());Ot||(wr.addPass(new Kl(ne,Hn)),wr.addPass(new xr(new xt(512,512),.18,.5,.96)),wr.addPass(new $l));var Vh={toancanh:[23,21,43,0,1.5,-1,16],cong:[0,4.2,37,0,3.4,21,6.4],san:[0,4.8,18.8,0,2.6,2,9.5],luhuong:[3.6,3.2,16,-.2,1.7,10.7,2.2],tienduong:[0,3.2,11.5,0,2.4,-6,5.5],tdtrong:[0,2.45,4.1,0,1.6,-1,2.8,1.05],chiengtrong:[2.7,2.8,1.8,5.9,1.7,-1.5,1.7,1],trongchuong:[-2.7,2.8,1.8,-5.9,1.7,-1.5,1.7,1],trungduong:[0,3.5,-4.9,0,2.15,-9.2,2.2,1.2],haucung:[0,3.55,-14.7,0,3.25,-19.3,1.45,1.1],phan:[4.3,3.1,4.1,8.2,1.85,1.1,1.8,1],banda:[-3.6,3.2,20.2,-8,.6,16,2,1.1],maigo:[0,1.9,4.5,0,4.1,-.4,1.2,1],ho:[2.5,4.6,34.5,0,.2,27.2,4.2,1],le_tien:[0,3,3.2,0,1.3,.55,1.25,1.75],le_trung:[0,3.55,-5,0,1.85,-7.6,1.25,1.75],le_hau:[0,3.7,-16.2,0,2.15,-18.6,.85,1.75],thanlinh:[-5.6,2.9,3.9,-7.2,1.8,.1,1.2,1],thodia:[5.6,2.9,3.9,7.2,1.8,.1,1.2,1],anhhung:[-5.3,3.5,-6.6,-6.25,3.05,-9.4,.9,1],thanhtuong:[-6.13,3.99,-8.55,-6.25,3.86,-9.4,.21,1.4],bacho:[4.9,3.1,-6.95,6.25,2.55,-9.4,.9,1],chieumuc:[2.5,3.6,-15.2,4.6,2.7,-19.1,1.2,1],bacap:[31,11,-5,0,2.6,-8,13]},ws="cong",sc=0,rc=0,br=!0,G0=_e(0,0,0),Mr=_e(0,0,0),Sr=_e(0,0,0),ic=_e(0,0,0);function Vx(){let i=Vh[ws];ic.set(i[3],i[4],i[5]),Sr.set(i[0],i[1],i[2]).sub(ic);let t=i[6]/(Math.tan(Hn.fov*Math.PI/360)*Hn.aspect),e=Sr.length();t>e&&Sr.multiplyScalar(Math.min(t,e*(i[7]||(ws==="san"||ws==="tienduong"||ws==="luhuong"?1.15:2.2)))/e),Sr.add(ic),i[1]<6&&(Sr.y=i[1])}var As=null,kh=0,Fi=I0({C:Hn,box:oi});oi.addEventListener("pointerdown",i=>{Fi.on||(As=i.clientX,kh=i.clientY,oi.setPointerCapture(i.pointerId))});oi.addEventListener("pointermove",i=>{As!==null&&(sc=Math.max(-1.2,Math.min(1.2,sc+(i.clientX-As)*.005)),rc=Math.max(-.35,Math.min(.5,rc+(i.clientY-kh)*.004)),As=i.clientX,kh=i.clientY)});oi.addEventListener("pointerup",()=>As=null);oi.addEventListener("pointercancel",()=>As=null);function td(){let i=oi.clientWidth,t=oi.clientHeight;De.setSize(i,t,!1),wr.setSize(i,t),De.domElement.style.width=i+"px",De.domElement.style.height=t+"px",Hn.aspect=i/t,Hn.fov=document.body.classList.contains("walk")?i<t?70:55:i<t?58:42,Hn.updateProjectionMatrix()}new ResizeObserver(td).observe(oi);td();var ri=null,es=null,V0=performance.now();function ed(i){let t=Math.min(.05,(i-V0)/1e3);V0=i;let e=i/1e3;Vx();let n=br?1:1-Math.pow(.12,t);if(br=!1,G0.lerp(Sr,n),Mr.lerp(ic,n),!Fi.on){let s=G0.clone().sub(Mr),r=s.length(),o=Math.atan2(s.x,s.z)-sc,a=Math.max(.02,Math.min(1.4,Math.asin(s.y/r)+rc));Hn.position.set(Mr.x+r*Math.cos(a)*Math.sin(o),Mr.y+r*Math.sin(a),Mr.z+r*Math.cos(a)*Math.cos(o)),Hn.lookAt(Mr)}Fi.on&&Fi.tick(t);for(let s of Gx){let r=(e*.7+s.a)%6,o=r/6,a=Y0[0];s.s.position.set(a.x+Math.sin(r*1.6+s.a)*.25*o+o*o*.9,a.y+r*.55,a.z+Math.cos(r*1.3+s.a*2)*.2*o);let l=.12+o*1.1;s.s.scale.set(l,l*1.4,1),s.s.material.opacity=Math.min(1,o*8)*(1-o)*.28}Jh.tick(t,e),es&&es.tick(e),ri&&ri.tick(t,e),wr.render(),requestAnimationFrame(ed)}new FontFace("Tho","url("+M0+")").load().then(i=>document.fonts.add(i)).catch(()=>{}).then(()=>{zx(),es=A0({S:ne,mesh:oe,bx:Ht,cyl:Er,lathe:Oi,ball:Bi,tube:hn,rb:qh,inst:Mi,wood:vi,lacq:ac,gold:Ar,bronze:nc,M:pe,V3:_e});let i=new Set(Jh.meshes);Object.values(es.dang).flatMap(e=>Object.values(e)).forEach(e=>{Oh(e,new Set),e.traverse(n=>n.isMesh&&i.add(n))}),Oh(ne,i),De.shadowMap.needsUpdate=!0,ri=C0({S:ne,C:Hn,R:De,box:oi,sun:os,hemi:Mx,skyMat:Wh,smokeT:j0,sunDir:Hh}),window.NhaTho.ready=!0,requestAnimationFrame(ed)});window.NhaTho={view(i,t){Vh[i]&&(Fi.on&&(Fi.set(!1),br=!0),ws=i,sc=rc=0,t&&(br=!0),ri&&ri.stop(i))},mode(i){ri&&ri.mode(i),De.shadowMap.needsUpdate=!0},muc:Nh,dang(i,t,e){let n=es&&es.dang[i];!n||!n[t]||(n[t].visible=e,De.shadowMap.needsUpdate=!0)},daDang(i){let t=es&&es.dang[i];return t?Object.keys(t).filter(e=>t[e].visible):[]},huong(i){return ri?ri.thap({tien:"huong1",trung:"huong2",hau:"huong3"}[i]):!1},cam(i,t){Fi.set(!1),ws="_",Vh._=[...i,...t,.1,1],br=!0},get info(){De.info.autoReset=!1,De.info.reset(),De.render(ne,Hn);let i={calls:De.info.render.calls,tris:De.info.render.triangles};return De.info.autoReset=!0,i},walk(i){Fi.set(i,ws),As=null,i||(br=!0),ri&&ri.stop(null)},get pos(){return Fi.pos},ready:!1};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
