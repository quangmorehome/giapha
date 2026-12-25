(()=>{var Xu=0,Kc=1,qu=2;var _s=1,Yu=2,cr=3,Vn=0,ln=1,Se=2,Ii=0,hr=1,Li=2,$c=3,Qc=4,Zu=5;var xs=100,Ju=101,Ku=102,$u=103,Qu=104,ju=200,tf=201,ef=202,nf=203,jc=204,th=205,sf=206,rf=207,of=208,af=209,lf=210,cf=211,hf=212,uf=213,ff=214,ya=0,Ma=1,Sa=2,Xs=3,ba=4,Ta=5,wa=6,Aa=7,eh=0,df=1,pf=2,pi=0,_o=1,xo=2,vo=3,vs=4,yo=5,Mo=6,So=7;var nh=300,Ni=301,$i=302,bo=303,To=304,Wi=1e3,ci=1001,Ea=1002,Be=1003,Qa=1004;var ih=1005;var Sn=1006,mf=1007;var ys=1008;var Cn=1009,sh=1010,rh=1011,ur=1012,ja=1013,ei=1014,wn=1015,je=1016,tl=1017,el=1018,Ms=1020,oh=35902,ah=35899,lh=1021,ch=1022,ni=1023,ui=1026,mi=1027,nl=1028,il=1029,Qi=1030,sl=1031;var rl=1033,wo=33776,Ao=33777,Eo=33778,Co=33779,ol=35840,al=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37488,pl=37489,Ro=37490,ml=37491,gl=37808,_l=37809,xl=37810,vl=37811,yl=37812,Ml=37813,Sl=37814,bl=37815,Tl=37816,wl=37817,Al=37818,El=37819,Cl=37820,Rl=37821,Pl=36492,Il=36494,Ll=36495,Nl=36283,Dl=36284,Po=36285,Ul=36286;var Vr=2300,Ca=2301,xa=2302,Bc=2303,zc=2400,Gc=2401,Vc=2402;var gf=3200;var Fl=0,_f=1,ii="",Ie="srgb",kr="srgb-linear",Hr="linear",Me="srgb";var va=7680;var xf=519,vf=512,yf=513,Mf=514,hh=515,Sf=516,bf=517,uh=518,fh=519,dh=35044;var ph="300 es",Bn=2e3,qs=2001;function ad(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ld={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ld.Float16Array=Float16Array);function cd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=Wr("canvas");return i.style.display="block",i}var ou={},Ys=null;function Xr(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=wf(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=wf(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zn(...i){let t=i.join(" ");t in ou||(ou[t]=!0,$t(...i))}function Af(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ef={[ya]:ya,[Sa]:wa,[ba]:ba,[Xs]:Ta,[Ma]:Ma,[wa]:Sa,[Aa]:Aa,[Ta]:Xs},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hc=Math.PI/180,Ra=180/Math.PI;function ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function hd(i,t){return(i%t+t)%t}function uc(i,t,e){return(1-e)*i+e*t}function Ol(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(d!==v||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let _=1-a;if(m<.9995){let T=Math.acos(m),C=Math.sin(T);_=Math.sin(_*T)/C,a=Math.sin(a*T)/C,l=l*_+u*a,c=c*_+f*a,h=h*_+p*a,d=d*_+v*a}else{l=l*_+u*a,c=c*_+f*a,h=h*_+p*a,d=d*_+v*a;let T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fc.copy(this).projectOnVector(t),this.sub(fc)}reflect(t){return this.sub(fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new Y,au=new ke,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],v=s[0],m=s[3],_=s[6],T=s[1],C=s[4],R=s[7],b=s[2],A=s[5],x=s[8];return r[0]=o*v+a*T+l*b,r[3]=o*m+a*C+l*A,r[6]=o*_+a*R+l*x,r[1]=c*v+h*T+d*b,r[4]=c*m+h*C+d*A,r[7]=c*_+h*R+d*x,r[2]=u*v+f*T+p*b,r[5]=u*m+f*C+p*A,r[8]=u*_+f*R+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dc=new ee,lu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var fe=ud();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{As===void 0&&(As=Wr("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=As}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fd=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pc(s[o].image)):r.push(pc(s[o]))}else r=pc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var dd=0,mc=new Y,bn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=Sn,o=ys,a=ni,l=Cn,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ji(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=nh;bn.DEFAULT_ANISOTROPY=1;var Ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,R=(f+1)/2,b=(_+1)/2,A=(h+u)/4,x=(d+v)/4,w=(p+m)/4;return C>R&&C>b?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=A/n,r=x/n):R>b?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=A/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=w/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(m-p)/T,this.y=(d-v)/T,this.z=(u-h)/T,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends Ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qr=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var La=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,v,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,v,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=p,_[11]=v,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,v=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,md)}lookAt(t,e,n){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Gi.crossVectors(n,Pn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Gi.crossVectors(n,Pn)),Gi.normalize(),Vo.crossVectors(Pn,Gi),s[0]=Gi.x,s[4]=Vo.x,s[8]=Pn.x,s[1]=Gi.y,s[5]=Vo.y,s[9]=Pn.y,s[2]=Gi.z,s[6]=Vo.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],v=n[6],m=n[10],_=n[14],T=n[3],C=n[7],R=n[11],b=n[15],A=s[0],x=s[4],w=s[8],k=s[12],z=s[1],$=s[5],j=s[9],J=s[13],tt=s[2],ot=s[6],st=s[10],rt=s[14],ht=s[3],H=s[7],q=s[11],U=s[15];return r[0]=o*A+a*z+l*tt+c*ht,r[4]=o*x+a*$+l*ot+c*H,r[8]=o*w+a*j+l*st+c*q,r[12]=o*k+a*J+l*rt+c*U,r[1]=h*A+d*z+u*tt+f*ht,r[5]=h*x+d*$+u*ot+f*H,r[9]=h*w+d*j+u*st+f*q,r[13]=h*k+d*J+u*rt+f*U,r[2]=p*A+v*z+m*tt+_*ht,r[6]=p*x+v*$+m*ot+_*H,r[10]=p*w+v*j+m*st+_*q,r[14]=p*k+v*J+m*rt+_*U,r[3]=T*A+C*z+R*tt+b*ht,r[7]=T*x+C*$+R*ot+b*H,r[11]=T*w+C*j+R*st+b*q,r[15]=T*k+C*J+R*rt+b*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],m=t[11],_=t[15],T=l*f-c*u,C=a*f-c*d,R=a*u-l*d,b=o*f-c*h,A=o*u-l*h,x=o*d-a*h;return e*(v*T-m*C+_*R)-n*(p*T-m*b+_*A)+s*(p*C-v*b+_*x)-r*(p*R-v*A+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],m=t[14],_=t[15],T=e*a-n*o,C=e*l-s*o,R=e*c-r*o,b=n*l-s*a,A=n*c-r*a,x=s*c-r*l,w=h*v-d*p,k=h*m-u*p,z=h*_-f*p,$=d*m-u*v,j=d*_-f*v,J=u*_-f*m,tt=T*J-C*j+R*$+b*z-A*k+x*w;if(tt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ot=1/tt;return t[0]=(a*J-l*j+c*$)*ot,t[1]=(s*j-n*J-r*$)*ot,t[2]=(v*x-m*A+_*b)*ot,t[3]=(u*A-d*x-f*b)*ot,t[4]=(l*z-o*J-c*k)*ot,t[5]=(e*J-s*z+r*k)*ot,t[6]=(m*R-p*x-_*C)*ot,t[7]=(h*x-u*R+f*C)*ot,t[8]=(o*j-a*z+c*w)*ot,t[9]=(n*z-e*j-r*w)*ot,t[10]=(p*A-v*R+_*T)*ot,t[11]=(d*R-h*A-f*T)*ot,t[12]=(a*k-o*$-l*w)*ot,t[13]=(e*$-n*k+s*w)*ot,t[14]=(v*C-p*b-m*T)*ot,t[15]=(h*b-d*C+u*T)*ot,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,v=o*h,m=o*d,_=a*d,T=l*c,C=l*h,R=l*d,b=n.x,A=n.y,x=n.z;return s[0]=(1-(v+_))*b,s[1]=(f+R)*b,s[2]=(p-C)*b,s[3]=0,s[4]=(f-R)*A,s[5]=(1-(u+_))*A,s[6]=(m+T)*A,s[7]=0,s[8]=(p+C)*x,s[9]=(m-T)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Es.set(s[0],s[1],s[2]).length(),a=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yn.copy(this);let c=1/o,h=1/a,d=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,e.setFromRotationMatrix(Yn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Bn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===qs)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Bn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Bn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===qs)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Es=new Y,Yn=new ge,pd=new Y(0,0,0),md=new Y(1,1,1),Gi=new Y,Vo=new Y,Pn=new Y,hu=new ge,uu=new ke,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uu.setFromEuler(this),this.setFromQuaternion(uu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gd=0,fu=new Y,Cs=new ke,Mi=new ge,ko=new Y,Rr=new Y,_d=new Y,xd=new ke,du=new Y(1,0,0),pu=new Y(0,1,0),mu=new Y(0,0,1),gu={type:"added"},vd={type:"removed"},Rs={type:"childadded",child:null},gc={type:"childremoved",child:null},_c=!0,xc=!0,on=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Qn,n=new ke,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ee}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=_c,this.matrixWorldAutoUpdate=xc,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(du,t)}rotateY(t){return this.rotateOnAxis(pu,t)}rotateZ(t){return this.rotateOnAxis(mu,t)}translateOnAxis(t,e){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(du,t)}translateY(t){return this.translateOnAxis(pu,t)}translateZ(t){return this.translateOnAxis(mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Rr,ko,this.up):Mi.lookAt(ko,Rr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vd),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_c=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc=t}};on.DEFAULT_UP=new Y(0,1,0);var te=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},yd={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),_=this._getHandJoint(c,v);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=hd(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vc(o,r,t+1/3),this.g=vc(o,r,t),this.b=vc(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return fe.workingToColorSpace(pn.copy(this),t),Math.round(le(pn.r*255,0,255))*65536+Math.round(le(pn.g*255,0,255))*256+Math.round(le(pn.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Ie){fe.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(cs),Zn.s===0&&(Zn.h=cs.h),cs.s===0&&(cs.h=Zn.h);let n=uc(Zn.h,cs.h,e),s=uc(Zn.s,cs.s,e),r=uc(Zn.l,cs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Yt;Yt.NAMES=Pf;var Yr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$s=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new Y,Si=new Y,yc=new Y,bi=new Y,Ps=new Y,Is=new Y,_u=new Y,Mc=new Y,Sc=new Y,bc=new Y,Tc=new Ae,wc=new Ae,Ac=new Ae,Qs=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),Si.subVectors(n,e),yc.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(Si),l=Jn.dot(yc),c=Si.dot(Si),h=Si.dot(yc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Tc.setScalar(0),wc.setScalar(0),Ac.setScalar(0),Tc.fromBufferAttribute(t,e),wc.fromBufferAttribute(t,n),Ac.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Tc,r.x),o.addScaledVector(wc,r.y),o.addScaledVector(Ac,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),Si.subVectors(t,e),Jn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Jn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ps.subVectors(s,n),Is.subVectors(r,n),Mc.subVectors(t,n);let l=Ps.dot(Mc),c=Is.dot(Mc);if(l<=0&&c<=0)return e.copy(n);Sc.subVectors(t,s);let h=Ps.dot(Sc),d=Is.dot(Sc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ps,o);bc.subVectors(t,r);let f=Ps.dot(bc),p=Is.dot(bc);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Is,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return _u.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(_u,a);let _=1/(m+v+u);return o=v*_,a=u*_,e.copy(n).addScaledVector(Ps,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},di=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pr),Wo.subVectors(this.max,Pr),Ls.subVectors(t.a,Pr),Ns.subVectors(t.b,Pr),Ds.subVectors(t.c,Pr),!Ec(Md,Ls,Ns,Ds,Wo)))return!1;Vi.subVectors(Ns,Ls),ki.subVectors(Ds,Ns),hs.subVectors(Ls,Ds);let e=[0,-Vi.z,Vi.y,0,-ki.z,ki.y,0,-hs.z,hs.y,Vi.z,0,-Vi.x,ki.z,0,-ki.x,hs.z,0,-hs.x,-Vi.y,Vi.x,0,-ki.y,ki.x,0,-hs.y,hs.x,0];return Ec(e,Ls,Ns,Ds,Wo)?(Xo.crossVectors(Vi,ki),e=[Xo.x,Xo.y,Xo.z],Ec(e,Ls,Ns,Ds,Wo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Kn=new Y,Ho=new di,Ls=new Y,Ns=new Y,Ds=new Y,Vi=new Y,ki=new Y,hs=new Y,Pr=new Y,Wo=new Y,Xo=new Y,us=new Y,Md=[1,0,0,0,1,0,0,0,1];function Ec(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qe=new Y,qo=new vt,Sd=0,gn=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?Bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.array)}};var js=class extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tr=class extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},bd=new di,Ir=new Y,Cc=new Y,Xi=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Cc)),this.expandByPoint(Ir.copy(t.center).sub(Cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Td=0,On=new ge,Rc=new on,Us=new Y,In=new di,Lr=new di,ai=new Y,Yo=new Y,Zo=new Y,ve=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?tr:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return Rc.lookAt(t),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Yo.addVectors(this.boundingBox.min,In.min),Zo.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Yo),this.boundingBox.expandByPoint(Zo)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yo.addVectors(In.min,Lr.min),Zo.addVectors(In.max,Lr.max),In.expandByPoint(Yo),In.expandByPoint(Zo)):(In.expandByPoint(Lr.min),In.expandByPoint(Lr.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ai));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ai.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(t,c),ai.add(Us)),s=Math.max(s,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)a[k]=new Y,l[k]=new Y;let h=new Y,d=new Y,u=new Y,f=new vt,p=new vt,v=new vt,m=new Y,_=new Y;function T(k,z,$){c[k]=c[z]=c[$]=1,h.fromBufferAttribute(n,k),d.fromBufferAttribute(n,z),u.fromBufferAttribute(n,$),f.fromBufferAttribute(r,k),p.fromBufferAttribute(r,z),v.fromBufferAttribute(r,$),d.sub(h),u.sub(h),p.sub(f),v.sub(f);let j=1/(p.x*v.y-v.x*p.y);isFinite(j)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(j),_.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(j),a[k].add(m),a[z].add(m),a[$].add(m),l[k].add(_),l[z].add(_),l[$].add(_))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let k=0,z=C.length;k<z;++k){let $=C[k],j=$.start,J=$.count;for(let tt=j,ot=Math.min(t.count,j+J);tt<ot;tt+=3)T(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}let R=new Y,b=new Y,A=new Y,x=new Y;function w(k){A.fromBufferAttribute(s,k),x.copy(A);let z=a[k];R.copy(z),R.sub(A.multiplyScalar(A.dot(z))).normalize(),R.lengthSq()===0&&(Math.abs(x.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(x,R).normalize()),b.crossVectors(x,z);let j=b.dot(l[k])<0?-1:1;o.setXYZW(k,R.x,R.y,R.z,j)}for(let k=0,z=n.count;k<z;++k)c[k]&&w(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,d=new Y;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let _=0;_<h;_++)u[p++]=c[f++]}return new gn(u,h,d)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new Y,er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Bl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Xr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.data.array)}},Pc=new Y,wd=new Y,Ad=new ee,$n=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pc.subVectors(n,e).cross(wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ad.getNormalMatrix(t),s=this.coplanarPoint(Pc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ed=0,Ei=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=hr,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=th,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Gn=class extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,Nr=new Y,Os=new Y,Bs=new Y,zs=new vt,Dr=new vt,If=new ge,Jo=new Y,Ur=new Y,Ko=new Y,vu=new vt,Ic=new vt,yu=new vt,jn=class extends on{constructor(t=new Gn){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zr(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new er(n,3,0,!1)),Fs.setAttribute("uv",new er(n,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),If.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;$o(Jo.set(-.5,-.5,0),Bs,o,Os,s,r),$o(Ur.set(.5,-.5,0),Bs,o,Os,s,r),$o(Ko.set(.5,.5,0),Bs,o,Os,s,r),vu.set(0,0),Ic.set(1,0),yu.set(1,1);let a=t.ray.intersectTriangle(Jo,Ur,Ko,!1,Nr);if(a===null&&($o(Ur.set(-.5,.5,0),Bs,o,Os,s,r),Ic.set(0,1),a=t.ray.intersectTriangle(Jo,Ko,Ur,!1,Nr),a===null))return;let l=t.ray.origin.distanceTo(Nr);l<t.near||l>t.far||e.push({distance:l,point:Nr.clone(),uv:Qs.getInterpolation(Nr,Jo,Ur,Ko,vu,Ic,yu,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function $o(i,t,e,n,s,r){zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Dr.x=r*zs.x-s*zs.y,Dr.y=s*zs.x+r*zs.y):Dr.copy(zs),i.copy(t),i.x+=Dr.x,i.y+=Dr.y,i.applyMatrix4(If)}var wi=new Y,Lc=new Y,Qo=new Y,jo=new Y,Jr=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lc.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),jo.copy(this.origin).sub(Lc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qo),a=jo.dot(this.direction),l=-jo.dot(Qo),c=jo.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lc).addScaledVector(Qo,u),f}intersectSphere(t,e){if(t.radius<0)return null;wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,_=n.x-o.x,T=n.y-o.y,C=n.z-o.z,R=Math.abs(l),b=Math.abs(c),A=Math.abs(h),x,w,k,z,$,j,J,tt,ot,st,rt,ht;if(R>=b&&R>=A?(k=l,j=d,ot=p,ht=_,l>=0?(x=c,w=h,z=u,$=f,J=v,tt=m,st=T,rt=C):(x=h,w=c,z=f,$=u,J=m,tt=v,st=C,rt=T)):b>=A?(k=c,j=u,ot=v,ht=T,c>=0?(x=h,w=l,z=f,$=d,J=m,tt=p,st=C,rt=_):(x=l,w=h,z=d,$=f,J=p,tt=m,st=_,rt=C)):(k=h,j=f,ot=m,ht=C,h>=0?(x=l,w=c,z=d,$=u,J=p,tt=v,st=_,rt=T):(x=c,w=l,z=u,$=d,J=v,tt=p,st=T,rt=_)),k===0)return null;let H=x/k,q=w/k,U=1/k,V=z-H*j,Z=$-q*j,E=J-H*ot,G=tt-q*ot,y=st-H*ht,I=rt-q*ht,N=y*G-I*E,L=V*I-Z*y,B=E*Z-G*V;if(s){if(N<0||L<0||B<0)return null}else if((N<0||L<0||B<0)&&(N>0||L>0||B>0))return null;let g=N+L+B;if(g===0)return null;let S=U*(N*j+L*ot+B*ht);return(g>0?S<0:S>0)?null:this.at(S/g,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mu=new ge,fs=new Jr,ta=new Xi,Su=new Y,ea=new Y,na=new Y,ia=new Y,bu=new Y,Tu=new Y,wu=new Y,sa=new vt,ra=new vt,oa=new vt,Nc=new Ae,aa=new Ae,Au=new Y,la=new Y,ie=class extends on{constructor(t=new ve,e=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){aa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Nc.fromBufferAttribute(o[c],e),a?aa.addScaledVector(Nc,d):aa.addScaledVector(Nc.sub(n),d))}n.add(aa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(ta.containsPoint(fs.origin)===!1&&(fs.intersectSphere(ta,Su)===null||fs.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(Mu.copy(r).invert(),fs.copy(t.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let m=u[p],_=o[m.materialIndex],T=Math.max(m.start,f.start),C=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let R=T,b=C;R<b;R+=3){let A=a.getX(R),x=a.getX(R+1),w=a.getX(R+2);s=ca(this,_,t,n,c,h,d,A,x,w),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,_=v;m<_;m+=3){let T=a.getX(m),C=a.getX(m+1),R=a.getX(m+2);s=ca(this,o,t,n,c,h,d,T,C,R),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let m=u[p],_=o[m.materialIndex],T=Math.max(m.start,f.start),C=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let R=T,b=C;R<b;R+=3){let A=R,x=R+1,w=R+2;s=ca(this,_,t,n,c,h,d,A,x,w),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,_=v;m<_;m+=3){let T=m,C=m+1,R=m+2;s=ca(this,o,t,n,c,h,d,T,C,R),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cd(i,t,e,n,s,r,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vn,a),l===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(la);return c<e.near||c>e.far?null:{distance:c,point:la.clone(),object:i}}function ca(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ea),i.getVertexAttribute("position",l,na),i.getVertexAttribute("position",c,ia);let h=Cd(i,t,e,n,ea,na,ia,Au);if(h){let d=new Y;Qs.getBarycoord(Au,ea,na,ia,d),s&&(i.getVertexAttribute("uv",a,sa),i.getVertexAttribute("uv",l,ra),i.getVertexAttribute("uv",c,oa),h.uv=new vt().addScaledVector(sa,d.x).addScaledVector(ra,d.y).addScaledVector(oa,d.z)),r&&(i.getVertexAttribute("uv1",a,sa),i.getVertexAttribute("uv1",l,ra),i.getVertexAttribute("uv1",c,oa),h.uv1=new vt().addScaledVector(sa,d.x).addScaledVector(ra,d.y).addScaledVector(oa,d.z)),o&&(i.getVertexAttribute("normal",a,bu),i.getVertexAttribute("normal",l,Tu),i.getVertexAttribute("normal",c,wu),h.normal=new Y().addScaledVector(bu,d.x).addScaledVector(Tu,d.y).addScaledVector(wu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Y,materialIndex:0};Qs.getNormal(ea,na,ia,u.normal),h.face=u,h.barycoord=d}return h}var Kr=class extends bn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Be,h=Be,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class extends gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new ge,Eu=new ge,ha=[],Cu=new di,Rd=new ge,Fr=new ie,Or=new Xi,$r=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Cu.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Or.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),Eu.multiplyMatrices(n,Gs),Fr.matrixWorld=Eu,Fr.raycast(t,ha);for(let o=0,a=ha.length;o<a;o++){let l=ha[o];l.instanceId=r,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,nl,wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ds=new Xi,Pd=new vt(.5,.5),ua=new Y,qi=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],m=r[10],_=r[11],T=r[12],C=r[13],R=r[14],b=r[15];if(s[0].setComponents(c-o,f-h,_-p,b-T).normalize(),s[1].setComponents(c+o,f+h,_+p,b+T).normalize(),s[2].setComponents(c+a,f+d,_+v,b+C).normalize(),s[3].setComponents(c-a,f-d,_-v,b-C).normalize(),n)s[4].setComponents(l,u,m,R).normalize(),s[5].setComponents(c-l,f-u,_-m,b-R).normalize();else if(s[4].setComponents(c-l,f-u,_-m,b-R).normalize(),e===Bn)s[5].setComponents(c+l,f+u,_+m,b+R).normalize();else if(e===qs)s[5].setComponents(l,u,m,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=Pd.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new ge,Na=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qr=class extends bn{constructor(t=[],e=Ni,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},an=class extends bn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends bn{constructor(t,e,n=ei,s,r,o,a=Be,l=Be,c,h=ui,d=1){if(h!==ui&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jr=class extends Ci{constructor(t,e=ei,n=Ni,s,r,o=Be,a=Be,l,c=ui){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},to=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ye=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2));function p(v,m,_,T,C,R,b,A,x,w,k){let z=R/x,$=b/w,j=R/2,J=b/2,tt=A/2,ot=x+1,st=w+1,rt=0,ht=0,H=new Y;for(let q=0;q<st;q++){let U=q*$-J;for(let V=0;V<ot;V++){let Z=V*z-j;H[v]=Z*T,H[m]=U*C,H[_]=tt,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[_]=A>0?1:-1,h.push(H.x,H.y,H.z),d.push(V/x),d.push(1-q/w),rt+=1}}for(let q=0;q<w;q++)for(let U=0;U<x;U++){let V=u+U+ot*q,Z=u+U+ot*(q+1),E=u+(U+1)+ot*(q+1),G=u+(U+1)+ot*q;l.push(V,Z,G),l.push(Z,E,G),ht+=6}a.addGroup(f,ht,k),f+=ht,u+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var En=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Y,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},De=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],m=n/2,_=0;T(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function T(){let R=new Y,b=new Y,A=0,x=(e-t)/n;for(let w=0;w<=r;w++){let k=[],z=w/r,$=z*(e-t)+t;for(let j=0;j<=s;j++){let J=j/s,tt=J*l+a,ot=Math.sin(tt),st=Math.cos(tt);b.x=$*ot,b.y=-z*n+m,b.z=$*st,d.push(b.x,b.y,b.z),R.set(ot,x,st).normalize(),u.push(R.x,R.y,R.z),f.push(J,1-z),k.push(p++)}v.push(k)}for(let w=0;w<s;w++)for(let k=0;k<r;k++){let z=v[k][w],$=v[k+1][w],j=v[k+1][w+1],J=v[k][w+1];(t>0||k!==0)&&(h.push(z,$,J),A+=3),(e>0||k!==r-1)&&(h.push($,j,J),A+=3)}c.addGroup(_,A,0),_+=A}function C(R){let b=p,A=new vt,x=new Y,w=0,k=R===!0?t:e,z=R===!0?1:-1;for(let j=1;j<=s;j++)d.push(0,m*z,0),u.push(0,z,0),f.push(.5,.5),p++;let $=p;for(let j=0;j<=s;j++){let tt=j/s*l+a,ot=Math.cos(tt),st=Math.sin(tt);x.x=k*st,x.y=m*z,x.z=k*ot,d.push(x.x,x.y,x.z),u.push(0,z,0),A.x=ot*.5+.5,A.y=st*.5*z+.5,f.push(A.x,A.y),p++}for(let j=0;j<s;j++){let J=b+j,tt=$+j;R===!0?h.push(tt,tt+1,J):h.push(tt+1,tt,J),w+=3}c.addGroup(_,w,R===!0?1:2),_+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ze=class i extends De{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],o=[],a=new Y,l=new ge;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Da=class extends ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Pu=new Y,Iu=new Y,Dc=new mh,Uc=new mh,Fc=new mh,Je=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Iu.subVectors(s[0],s[1]).add(s[0]),c=Iu);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Dc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,v,m),Uc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,v,m),Fc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Uc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Fc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Dc.calc(l),Uc.calc(l),Fc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Id(i,t){let e=1-i;return e*e*t}function Ld(i,t){return 2*(1-i)*i*t}function Nd(i,t){return i*i*t}function zr(i,t,e,n){return Id(i,t)+Ld(i,e)+Nd(i,n)}function Dd(i,t){let e=1-i;return e*e*e*t}function Ud(i,t){let e=1-i;return 3*e*e*i*t}function Fd(i,t){return 3*(1-i)*i*i*t}function Od(i,t){return i*i*i*t}function Gr(i,t,e,n,s){return Dd(i,t)+Ud(i,e)+Fd(i,n)+Od(i,s)}var eo=class extends Nn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends Nn{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y),Gr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},no=class extends Nn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Nn{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Nn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yi=class extends Nn{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y),zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Lu(a,l.x,c.x,h.x,d.x),Lu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Oa=Object.freeze({__proto__:null,ArcCurve:Da,CatmullRomCurve3:Je,CubicBezierCurve:eo,CubicBezierCurve3:Ua,EllipseCurve:ir,LineCurve:no,LineCurve3:Fa,QuadraticBezierCurve:io,QuadraticBezierCurve3:Yi,SplineCurve:so}),Ba=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Oa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ro=class extends Ba{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new no(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new io(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new eo(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new so(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ir(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Tn=class extends ro{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ro().fromJSON(s))}return this}};function Bd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Lf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Hd(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return oo(r,o,e,a,l,c,0),o}function Lf(i,t,e,n,s){let r;if(s===tp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Nu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Nu(o/n|0,i[o],i[o+1],r);return r&&sr(r,r.next)&&(lo(r),r=r.next),r}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Gd(i,n,s,r):zd(i)){t.push(l.i,i.i,c.i),lo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vd(ps(i),t),oo(i,t,e,n,s,r,2)):o===2&&kd(i,t,e,n,s,r):oo(ps(i),t,e,n,s,r,1);break}}}function zd(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Br(s,a,r,l,o,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Gd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),v=Math.max(a,l,c),m=Math.max(h,d,u),_=kc(f,p,t,e,n),T=kc(v,m,t,e,n),C=i.prevZ,R=i.nextZ;for(;C&&C.z>=_&&R&&R.z<=T;){if(C.x>=f&&C.x<=v&&C.y>=p&&C.y<=m&&C!==s&&C!==o&&Br(a,h,l,d,c,u,C.x,C.y)&&Oe(C.prev,C,C.next)>=0||(C=C.prevZ,R.x>=f&&R.x<=v&&R.y>=p&&R.y<=m&&R!==s&&R!==o&&Br(a,h,l,d,c,u,R.x,R.y)&&Oe(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;C&&C.z>=_;){if(C.x>=f&&C.x<=v&&C.y>=p&&C.y<=m&&C!==s&&C!==o&&Br(a,h,l,d,c,u,C.x,C.y)&&Oe(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;R&&R.z<=T;){if(R.x>=f&&R.x<=v&&R.y>=p&&R.y<=m&&R!==s&&R!==o&&Br(a,h,l,d,c,u,R.x,R.y)&&Oe(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function Vd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!sr(n,s)&&Df(n,e,e.next,s)&&ao(n,s)&&ao(s,n)&&(t.push(n.i,e.i,s.i),lo(e),lo(e.next),e=i=s),e=e.next}while(e!==i);return ps(e)}function kd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$d(o,a)){let l=Uf(o,a);o=ps(o,o.next),l=ps(l,l.next),oo(o,t,e,n,s,r,0),oo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Lf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Kd(c))}s.sort(Wd);for(let r=0;r<s.length;r++)e=Xd(s[r],e);return e}function Wd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Xd(i,t){let e=qd(i,t);if(!e)return t;let n=Uf(e,i);return ps(n,n.next),ps(e,e.next)}function qd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(sr(i,e))return e;do{if(sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Nf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ao(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Yd(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Yd(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function Zd(i,t,e,n){let s=i;do s.z===0&&(s.z=kc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jd(s)}function Jd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function kc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Kd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Nf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Br(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Nf(i,t,e,n,s,r,o,a)}function $d(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qd(i,t)&&(ao(i,t)&&ao(t,i)&&jd(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||sr(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function Df(i,t,e,n){let s=da(Oe(i,t,e)),r=da(Oe(i,t,n)),o=da(Oe(e,n,i)),a=da(Oe(e,n,t));return!!(s!==r&&o!==a||s===0&&fa(i,e,t)||r===0&&fa(i,n,t)||o===0&&fa(e,i,n)||a===0&&fa(e,t,n))}function fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function da(i){return i>0?1:i<0?-1:0}function Qd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Df(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ao(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function jd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uf(i,t){let e=Hc(i.i,i.x,i.y),n=Hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Nu(i,t,e,n){let s=Hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wc=class{static triangulate(t,e,n=2){return Bd(t,e,n)}},hi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Du(t),Uu(n,t);let o=t.length;e.forEach(Du);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Uu(n,e[l]);let a=Wc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Du(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ti=class i extends ve{constructor(t=new Tn([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:ep,C,R=!1,b,A,x,w;if(_){C=_.getSpacedPoints(h),R=!0,u=!1;let M=_.isCatmullRomCurve3?_.closed:!1;b=_.computeFrenetFrames(h,M),A=new Y,x=new Y,w=new Y}u||(m=0,f=0,p=0,v=0);let k=a.extractPoints(c),z=k.shape,$=k.holes;!hi.isClockWise(z)&&(z=z.reverse());for(let M=0,O=$.length;M<O;M++){let W=$[M];hi.isClockWise(W)&&($[M]=W.reverse())}function J(M){let W=10000000000000001e-36,K=M[0];for(let nt=1;nt<=M.length;nt++){let ut=nt%M.length,gt=M[ut],dt=gt.x-K.x,Ft=gt.y-K.y,Wt=dt*dt+Ft*Ft,et=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(K.x),Math.abs(K.y)),Ne=W*et*et;if(Wt<=Ne){M.splice(ut,1),nt--;continue}K=gt}}J(z),$.forEach(J);let tt=$.length,ot=z;for(let M=0;M<tt;M++){let O=$[M];z=z.concat(O)}function st(M,O,W){return O||Zt("ExtrudeGeometry: vec does not exist"),M.clone().addScaledVector(O,W)}let rt=z.length;function ht(M,O,W){let K,nt,ut,gt=M.x-O.x,dt=M.y-O.y,Ft=W.x-M.x,Wt=W.y-M.y,et=gt*gt+dt*dt,Ne=gt*Wt-dt*Ft;if(Math.abs(Ne)>Number.EPSILON){let se=Math.sqrt(et),me=Math.sqrt(Ft*Ft+Wt*Wt),wt=O.x-dt/se,Ge=O.y+gt/se,Jt=W.x-Wt/me,jt=W.y+Ft/me,X=((Jt-wt)*Wt-(jt-Ge)*Ft)/(gt*Wt-dt*Ft);K=wt+gt*X-M.x,nt=Ge+dt*X-M.y;let D=K*K+nt*nt;if(D<=2)return new vt(K,nt);ut=Math.sqrt(D/2)}else{let se=!1;gt>Number.EPSILON?Ft>Number.EPSILON&&(se=!0):gt<-Number.EPSILON?Ft<-Number.EPSILON&&(se=!0):Math.sign(dt)===Math.sign(Wt)&&(se=!0),se?(K=-dt,nt=gt,ut=Math.sqrt(et)):(K=gt,nt=dt,ut=Math.sqrt(et/2))}return new vt(K/ut,nt/ut)}let H=[];for(let M=0,O=ot.length,W=O-1,K=M+1;M<O;M++,W++,K++)W===O&&(W=0),K===O&&(K=0),H[M]=ht(ot[M],ot[W],ot[K]);let q=[],U,V=H.concat();for(let M=0,O=tt;M<O;M++){let W=$[M];U=[];for(let K=0,nt=W.length,ut=nt-1,gt=K+1;K<nt;K++,ut++,gt++)ut===nt&&(ut=0),gt===nt&&(gt=0),U[K]=ht(W[K],W[ut],W[gt]);q.push(U),V=V.concat(U)}let Z;if(m===0)Z=hi.triangulateShape(ot,$);else{let M=[],O=[];for(let W=0;W<m;W++){let K=W/m,nt=f*Math.cos(K*Math.PI/2),ut=p*Math.sin(K*Math.PI/2)+v;for(let gt=0,dt=ot.length;gt<dt;gt++){let Ft=st(ot[gt],H[gt],ut);L(Ft.x,Ft.y,-nt),K===0&&M.push(Ft)}for(let gt=0,dt=tt;gt<dt;gt++){let Ft=$[gt];U=q[gt];let Wt=[];for(let et=0,Ne=Ft.length;et<Ne;et++){let se=st(Ft[et],U[et],ut);L(se.x,se.y,-nt),K===0&&Wt.push(se)}K===0&&O.push(Wt)}}Z=hi.triangulateShape(M,O)}let E=Z.length,G=p+v;for(let M=0;M<rt;M++){let O=u?st(z[M],V[M],G):z[M];R?(x.copy(b.normals[0]).multiplyScalar(O.x),A.copy(b.binormals[0]).multiplyScalar(O.y),w.copy(C[0]).add(x).add(A),L(w.x,w.y,w.z)):L(O.x,O.y,0)}for(let M=1;M<=h;M++)for(let O=0;O<rt;O++){let W=u?st(z[O],V[O],G):z[O];R?(x.copy(b.normals[M]).multiplyScalar(W.x),A.copy(b.binormals[M]).multiplyScalar(W.y),w.copy(C[M]).add(x).add(A),L(w.x,w.y,w.z)):L(W.x,W.y,d/h*M)}for(let M=m-1;M>=0;M--){let O=M/m,W=f*Math.cos(O*Math.PI/2),K=p*Math.sin(O*Math.PI/2)+v;for(let nt=0,ut=ot.length;nt<ut;nt++){let gt=st(ot[nt],H[nt],K);L(gt.x,gt.y,d+W)}for(let nt=0,ut=$.length;nt<ut;nt++){let gt=$[nt];U=q[nt];for(let dt=0,Ft=gt.length;dt<Ft;dt++){let Wt=st(gt[dt],U[dt],K);R?L(Wt.x,Wt.y+C[h-1].y,C[h-1].x+W):L(Wt.x,Wt.y,d+W)}}}y(),I();function y(){let M=s.length/3;if(u){let O=0,W=rt*O;for(let K=0;K<E;K++){let nt=Z[K];B(nt[2]+W,nt[1]+W,nt[0]+W)}O=h+m*2,W=rt*O;for(let K=0;K<E;K++){let nt=Z[K];B(nt[0]+W,nt[1]+W,nt[2]+W)}}else{for(let O=0;O<E;O++){let W=Z[O];B(W[2],W[1],W[0])}for(let O=0;O<E;O++){let W=Z[O];B(W[0]+rt*h,W[1]+rt*h,W[2]+rt*h)}}n.addGroup(M,s.length/3-M,0)}function I(){let M=s.length/3,O=0;N(ot,O),O+=ot.length;for(let W=0,K=$.length;W<K;W++){let nt=$[W];N(nt,O),O+=nt.length}n.addGroup(M,s.length/3-M,1)}function N(M,O){let W=M.length;for(;--W>=0;){let K=W,nt=W-1;nt<0&&(nt=M.length-1);for(let ut=0,gt=h+m*2;ut<gt;ut++){let dt=rt*ut,Ft=rt*(ut+1),Wt=O+K+dt,et=O+nt+dt,Ne=O+nt+Ft,se=O+K+Ft;g(Wt,et,Ne,se)}}}function L(M,O,W){l.push(M),l.push(O),l.push(W)}function B(M,O,W){S(M),S(O),S(W);let K=s.length/3,nt=T.generateTopUV(n,s,K-3,K-2,K-1);P(nt[0]),P(nt[1]),P(nt[2])}function g(M,O,W,K){S(M),S(O),S(K),S(O),S(W),S(K);let nt=s.length/3,ut=T.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);P(ut[0]),P(ut[1]),P(ut[3]),P(ut[1]),P(ut[2]),P(ut[3])}function S(M){s.push(l[M*3+0]),s.push(l[M*3+1]),s.push(l[M*3+2])}function P(M){r.push(M.x),r.push(M.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return np(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oa[s.type]().fromJSON(s)),new i(n,t.options)}},ep={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-d),new vt(u,1-p),new vt(v,1-_)]:[new vt(a,1-l),new vt(h,1-d),new vt(f,1-p),new vt(m,1-_)]}};function np(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ri=class i extends ve{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new Y,u=new vt,f=new Y,p=new Y,v=new Y,m=0,_=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:m=t[T+1].x-t[T].x,_=t[T+1].y-t[T].y,f.x=_*1,f.y=-m,f.z=_*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[T+1].x-t[T].x,_=t[T+1].y-t[T].y,f.x=_*1,f.y=-m,f.z=_*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let T=0;T<=e;T++){let C=n+T*h*s,R=Math.sin(C),b=Math.cos(C);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*R,d.y=t[A].y,d.z=t[A].x*b,o.push(d.x,d.y,d.z),u.x=T/e,u.y=A/(t.length-1),a.push(u.x,u.y);let x=l[3*A+0]*R,w=l[3*A+1],k=l[3*A+0]*b;c.push(x,w,k)}}for(let T=0;T<e;T++)for(let C=0;C<t.length-1;C++){let R=C+T*t.length,b=R,A=R+t.length,x=R+t.length+1,w=R+1;r.push(b,A,w),r.push(x,w,A)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ee=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],v=[],m=[];for(let _=0;_<h;_++){let T=_*u-o;for(let C=0;C<c;C++){let R=C*d-r;p.push(R,-T,0),v.push(0,0,1),m.push(C/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let T=0;T<a;T++){let C=T+c*_,R=T+c*(_+1),b=T+1+c*(_+1),A=T+1+c*_;f.push(C,R,A),f.push(R,b,A)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rr=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new Y,p=new vt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let _=r+m/n*o;f.x=d*Math.cos(_),f.y=d*Math.sin(_),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let _=0;_<n;_++){let T=_+m,C=T,R=T+n+1,b=T+n+2,A=T+1;a.push(C,R,A),a.push(R,b,A)}}this.setIndex(a),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ms=class i extends ve{constructor(t=new Tn([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;hi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,_=p.length;m<_;m++){let T=p[m];hi.isClockWise(T)===!0&&(p[m]=T.reverse())}let v=hi.triangulateShape(f,p);for(let m=0,_=p.length;m<_;m++){let T=p[m];f=f.concat(T)}for(let m=0,_=f.length;m<_;m++){let T=f[m];s.push(T.x,T.y,0),r.push(0,0,1),o.push(T.x,T.y)}for(let m=0,_=v.length;m<_;m++){let T=v[m],C=T[0]+d,R=T[1]+d,b=T[2]+d;n.push(C,R,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ip(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function ip(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var he=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new Y,u=new Y,f=[],p=[],v=[],m=[];for(let _=0;_<=n;_++){let T=[],C=_/n,R=o+C*a,b=t*Math.cos(R),A=Math.sqrt(t*t-b*b),x=0;_===0&&o===0?x=.5/e:_===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let k=w/e,z=s+k*r;d.x=-A*Math.cos(z),d.y=b,d.z=A*Math.sin(z),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(k+x,1-C),T.push(c++)}h.push(T)}for(let _=0;_<n;_++)for(let T=0;T<e;T++){let C=h[_][T+1],R=h[_][T],b=h[_+1][T],A=h[_+1][T+1];(_!==0||o>0)&&f.push(C,R,A),(_!==n-1||l<Math.PI)&&f.push(R,b,A)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ye=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new Y,f=new Y,p=new Y;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let _=0;_<=s;_++){let T=_/s*r;f.x=(t+e*Math.cos(m))*Math.cos(T),f.y=(t+e*Math.cos(m))*Math.sin(T),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(T),u.y=t*Math.sin(T),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(_/s),d.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let _=(s+1)*v+m-1,T=(s+1)*(v-1)+m-1,C=(s+1)*(v-1)+m,R=(s+1)*v+m;l.push(_,T,R),l.push(T,C,R)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var We=class i extends ve{constructor(t=new Yi(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Y,l=new Y,c=new vt,h=new Y,d=[],u=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function v(){for(let C=0;C<e;C++)m(C);m(r===!1?e:0),T(),_()}function m(C){h=t.getPointAt(C/e,h);let R=o.normals[C],b=o.binormals[C];for(let A=0;A<=s;A++){let x=A/s*Math.PI*2,w=Math.sin(x),k=-Math.cos(x);l.x=k*R.x+w*b.x,l.y=k*R.y+w*b.y,l.z=k*R.z+w*b.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function _(){for(let C=1;C<=e;C++)for(let R=1;R<=s;R++){let b=(s+1)*(C-1)+(R-1),A=(s+1)*C+(R-1),x=(s+1)*C+R,w=(s+1)*(C-1)+R;p.push(b,A,w),p.push(A,x,w)}}function T(){for(let C=0;C<=e;C++)for(let R=0;R<=s;R++)c.x=C/e,c.y=R/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Oa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fu(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function Fu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Di={clone:Ss,merge:_n},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},or=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ue=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qe=class extends Ue{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var za=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ga=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Va=class extends Zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gc:r=t,a=2*e-n;break;case Vc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:o=t,l=2*n-e;break;case Vc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,_=-u*m+2*u*v-u*p,T=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,C=(-1-f)*m+(1.5+f)*v+.5*p,R=f*m-f*v;for(let b=0;b!==a;++b)r[b]=_*o[h+b]+T*o[c+b]+C*o[l+b]+R*o[d+b];return r}},ka=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ha=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wa=class extends Zi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],_=f*u+p*2,T=d[_],C=d[_+1],R=t*u+p*2,b=h[R],A=h[R+1],x=lp(n,e,T,b,s);r[p]=Ff(x,v,C,A,m)}return r}};function Ff(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ap(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function lp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ff(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ap(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vs(e,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vs(t.times,Array),values:Vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pa(t.settings)&&(n.settings={inTangents:Vs(t.settings.inTangents,Array),outTangents:Vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break;case Bc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pa(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pa(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Zt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ou(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Ca;var Ji=class extends Dn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Vr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},co=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Dn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Vr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="vector";var Ja=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new Ja,Ka=class{constructor(t){this.manager=t!==void 0?t:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ho=class extends ar{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Oc=new ge,zu=new Y,Gu=new Y,uo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(zu),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Oc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new Y,ga=new ke,li=new Y,fo=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ma,ga,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new Y,Vu=new vt,ku=new vt,mn=class extends fo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,ku),e.subVectors(ku,Vu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xc=class extends uo{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Pi=class extends ar{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},gs=class extends fo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qc=class extends uo{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ks=-90,Hs=1,lr=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(ks,Hs,t,e);s.layers=this.layers,this.add(s);let r=new mn(ks,Hs,t,e);r.layers=this.layers,this.add(r);let o=new mn(ks,Hs,t,e);o.layers=this.layers,this.add(o);let a=new mn(ks,Hs,t,e);a.layers=this.layers,this.add(a);let l=new mn(ks,Hs,t,e);l.layers=this.layers,this.add(l);let c=new mn(ks,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$a=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},mo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=cp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function cp(){this._document.hidden===!1&&this.reset()}var _h="\\[\\]\\.:\\/",hp=new RegExp("["+_h+"]","g"),xh="[^"+_h+"]",up="[^"+_h.replace("\\.","")+"]",fp=/((?:WC+[\/:])*)/.source.replace("WC",xh),dp=/(WCOD+)?/.source.replace("WCOD",up),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),gp=new RegExp("^"+fp+dp+pp+mp+"$"),_p=["material","materials","bones","map"],_a=["__proto__","constructor","prototype"],Yc=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(t){let e=gp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_p.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(_a.includes(n)||_a.includes(e.objectIndex)||_a.includes(s)||_a.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Yc;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kx=new Float32Array(1);var Hu=new ge,go=class{constructor(t,e,n=0,s=1/0){this.ray=new Jr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(t,e=!0,n=[]){return Zc(t,this,n,e),n.sort(Wu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Zc(t[s],this,n,e);return n.sort(Wu),n}};function Wu(i,t){return i.distance-t.distance}function Zc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Zc(r[o],t,e,!0)}}var Jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function vh(i,t,e,n){let s=xp(n);switch(e){case lh:return i*t;case nl:return i*t/s.components*s.byteLength;case il:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case sl:return i*t*2/s.components*s.byteLength;case ch:return i*t*3/s.components*s.byteLength;case ni:return i*t*4/s.components*s.byteLength;case rl:return i*t*4/s.components*s.byteLength;case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:case cl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case ll:return Math.max(i,8)*Math.max(t,8)/2;case hl:case ul:case dl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:case Ro:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Il:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nl:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Po:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xp(i){switch(i){case Cn:case sh:return{byteLength:1,components:1};case ur:case rh:case je:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case ei:case ja:case wn:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function r0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tp(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let v=u[f],m=u[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var wp=`#ifdef USE_ALPHAHASH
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
}`,ce={alphahash_fragment:wp,alphahash_pars_fragment:Ap,alphamap_fragment:Ep,alphamap_pars_fragment:Cp,alphatest_fragment:Rp,alphatest_pars_fragment:Pp,aomap_fragment:Ip,aomap_pars_fragment:Lp,batching_pars_vertex:Np,batching_vertex:Dp,begin_vertex:Up,beginnormal_vertex:Fp,bsdfs:Op,iridescence_fragment:Bp,bumpmap_pars_fragment:zp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Hp,color_fragment:Wp,color_pars_fragment:Xp,color_pars_vertex:qp,color_vertex:Yp,common:Zp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Kp,displacementmap_vertex:$p,emissivemap_fragment:Qp,emissivemap_pars_fragment:jp,colorspace_fragment:tm,colorspace_pars_fragment:em,envmap_fragment:nm,envmap_common_pars_fragment:im,envmap_pars_fragment:sm,envmap_pars_vertex:rm,envmap_physical_pars_fragment:gm,envmap_vertex:om,fog_vertex:am,fog_pars_vertex:lm,fog_fragment:cm,fog_pars_fragment:hm,gradientmap_pars_fragment:um,lightmap_pars_fragment:fm,lights_lambert_fragment:dm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:_m,lights_toon_pars_fragment:xm,lights_phong_fragment:vm,lights_phong_pars_fragment:ym,lights_physical_fragment:Mm,lights_physical_pars_fragment:Sm,lights_fragment_begin:bm,lights_fragment_maps:Tm,lights_fragment_end:wm,lightprobes_pars_fragment:Am,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Cm,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Pm,map_fragment:Im,map_pars_fragment:Lm,map_particle_fragment:Nm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Om,morphcolor_vertex:Bm,morphnormal_vertex:zm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Vm,normal_fragment_begin:km,normal_fragment_maps:Hm,normal_pars_fragment:Wm,normal_pars_vertex:Xm,normal_vertex:qm,normalmap_pars_fragment:Ym,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:Km,iridescence_pars_fragment:$m,opaque_fragment:Qm,packing:jm,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:_g,transmission_fragment:xg,transmission_pars_fragment:vg,uv_pars_fragment:yg,uv_pars_vertex:Mg,uv_vertex:Sg,worldpos_vertex:bg,background_vert:Tg,background_frag:wg,backgroundCube_vert:Ag,backgroundCube_frag:Eg,cube_vert:Cg,cube_frag:Rg,depth_vert:Pg,depth_frag:Ig,distance_vert:Lg,distance_frag:Ng,equirect_vert:Dg,equirect_frag:Ug,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:Gg,meshlambert_frag:Vg,meshmatcap_vert:kg,meshmatcap_frag:Hg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:Jg,meshtoon_vert:Kg,meshtoon_frag:$g,points_vert:Qg,points_frag:jg,shadow_vert:t1,shadow_frag:e1,sprite_vert:n1,sprite_frag:i1},No=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Ii});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===ys&&(e.minFilter=Sn),new lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Vl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new ie(new Ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ni||t.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kl(i,t,e){return new No(i,{minFilter:ys,generateMipmaps:t,type:je,colorSpace:kr,depthBuffer:e})}function pr(i,t,e){return new Ke({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:ln,blending:Ii,depthTest:!1,depthWrite:!1})}function Bf(i){return pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zf(i){return pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s1=256,Gf=256,r1=512,Sh=class{constructor(t){this._cubeMapGenerator=new Vl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ol(6/r),16),s1),a=Math.min(2*o,Gf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=kl(o,!1,!1),n.texture.minFilter=Sn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=o1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ni||t.mapping===$i?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ol(s),Gf),r1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function o1(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},_i={basic:{uniforms:_n([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:_n([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:_n([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:_n([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:_n([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:_n([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:_n([Dt.points,Dt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:_n([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:_n([Dt.common,Dt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:_n([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:_n([Dt.sprite,Dt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:_n([Dt.common,Dt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:_n([Dt.lights,Dt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};_i.physical={uniforms:_n([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var zl={r:0,b:0,g:0},a1=new ge,o0=new ee;o0.set(-1,0,0,0,1,0,0,0,1);function l1(i,t,e,n,s,r){let o=new Yt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function v(b){let A=b.isScene===!0?b.background:null;if(A&&A.isTexture){let x=A.mapping;(x===Ni||x===$i||x===bo||x===To)&&b.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=m(b):A=t.get(A)}return A}function m(b){let A=b.background,x=f.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(b,x));let w=b.backgroundBlurriness;if(x.texture!==A||x.version!==A.pmremVersion||x.blurriness!==w){let k=A.image;if(!(k&&(A.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;p===null&&(p=new Sh(i)),x.renderTarget=p.fromTexture(A,w,x.renderTarget),x.texture!==A&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),A.addEventListener("dispose",x.onTextureDispose),x.texture=A),x.version=A.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function _(b){let A=!1,x=v(b);x===null?C(o,a):x&&x.isColor&&(C(x,1),A=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(b,A){let x=v(A);x&&x.isCubeTexture?(c===void 0&&(c=new ie(new Ye(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Ss(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,k,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a1.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(o0),c.material.toneMapped=fe.getTransfer(x.colorSpace)!==Me,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ie(new Ee(2,2),new Ke({name:"BackgroundMaterial",uniforms:Ss(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=fe.getTransfer(x.colorSpace)!==Me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function C(b,A){b.getRGB(zl,gh(i)),e.buffers.color.setClear(zl.r,zl.g,zl.b,A,r)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,A=1){o.set(b),a=A,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,C(o,a)},render:_,addToRenderList:T,dispose:R}}function c1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a($,j,J,tt,ot){let st=!1,rt=d($,tt,J,j);r!==rt&&(r=rt,c(r.object)),st=f($,tt,J,ot),st&&p($,tt,J,ot),ot!==null&&t.update(ot,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,R($,j,J,tt),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ot).buffer))}function l(){return i.createVertexArray()}function c($){return i.bindVertexArray($)}function h($){return i.deleteVertexArray($)}function d($,j,J,tt){let ot=tt.wireframe===!0,st=n[j.id];st===void 0&&(st={},n[j.id]=st);let rt=$.isInstancedMesh===!0?$.id:0,ht=st[rt];ht===void 0&&(ht={},st[rt]=ht);let H=ht[J.id];H===void 0&&(H={},ht[J.id]=H);let q=H[ot];return q===void 0&&(q=u(l()),H[ot]=q),q}function u($){let j=[],J=[],tt=[];for(let ot=0;ot<e;ot++)j[ot]=0,J[ot]=0,tt[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:J,attributeDivisors:tt,object:$,attributes:{},index:null}}function f($,j,J,tt){let ot=r.attributes,st=j.attributes,rt=0,ht=J.getAttributes();for(let H in ht)if(ht[H].location>=0){let U=ot[H],V=st[H];if(V===void 0&&(H==="instanceMatrix"&&$.instanceMatrix&&(V=$.instanceMatrix),H==="instanceColor"&&$.instanceColor&&(V=$.instanceColor)),U===void 0||U.attribute!==V||V&&U.data!==V.data)return!0;rt++}return r.attributesNum!==rt||r.index!==tt}function p($,j,J,tt){let ot={},st=j.attributes,rt=0,ht=J.getAttributes();for(let H in ht)if(ht[H].location>=0){let U=st[H];U===void 0&&(H==="instanceMatrix"&&$.instanceMatrix&&(U=$.instanceMatrix),H==="instanceColor"&&$.instanceColor&&(U=$.instanceColor));let V={};V.attribute=U,U&&U.data&&(V.data=U.data),ot[H]=V,rt++}r.attributes=ot,r.attributesNum=rt,r.index=tt}function v(){let $=r.newAttributes;for(let j=0,J=$.length;j<J;j++)$[j]=0}function m($){_($,0)}function _($,j){let J=r.newAttributes,tt=r.enabledAttributes,ot=r.attributeDivisors;J[$]=1,tt[$]===0&&(i.enableVertexAttribArray($),tt[$]=1),ot[$]!==j&&(i.vertexAttribDivisor($,j),ot[$]=j)}function T(){let $=r.newAttributes,j=r.enabledAttributes;for(let J=0,tt=j.length;J<tt;J++)j[J]!==$[J]&&(i.disableVertexAttribArray(J),j[J]=0)}function C($,j,J,tt,ot,st,rt){rt===!0?i.vertexAttribIPointer($,j,J,ot,st):i.vertexAttribPointer($,j,J,tt,ot,st)}function R($,j,J,tt){v();let ot=tt.attributes,st=J.getAttributes(),rt=j.defaultAttributeValues;for(let ht in st){let H=st[ht];if(H.location>=0){let q=ot[ht];if(q===void 0&&(ht==="instanceMatrix"&&$.instanceMatrix&&(q=$.instanceMatrix),ht==="instanceColor"&&$.instanceColor&&(q=$.instanceColor)),q!==void 0){let U=q.normalized,V=q.itemSize,Z=t.get(q);if(Z===void 0)continue;let E=Z.buffer,G=Z.type,y=Z.bytesPerElement,I=G===i.INT||G===i.UNSIGNED_INT||q.gpuType===ja;if(q.isInterleavedBufferAttribute){let N=q.data,L=N.isInterleavedBuffer===!0?N.stride:N.itemSize,B=q.offset;if(N.isInstancedInterleavedBuffer||N.isInstancedBufferAttribute){for(let g=0;g<H.locationSize;g++)_(H.location+g,N.meshPerAttribute);$.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let g=0;g<H.locationSize;g++)m(H.location+g);i.bindBuffer(i.ARRAY_BUFFER,E);for(let g=0;g<H.locationSize;g++)C(H.location+g,V/H.locationSize,G,U,L*y,(B+V/H.locationSize*g)*y,I)}else{if(q.isInstancedBufferAttribute){for(let N=0;N<H.locationSize;N++)_(H.location+N,q.meshPerAttribute);$.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let N=0;N<H.locationSize;N++)m(H.location+N);i.bindBuffer(i.ARRAY_BUFFER,E);for(let N=0;N<H.locationSize;N++)C(H.location+N,V/H.locationSize,G,U,V*y,V/H.locationSize*N*y,I)}}else if(rt!==void 0){let U=rt[ht];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(H.location,U);break;case 3:i.vertexAttrib3fv(H.location,U);break;case 4:i.vertexAttrib4fv(H.location,U);break;default:i.vertexAttrib1fv(H.location,U)}}}}T()}function b(){k();for(let $ in n){let j=n[$];for(let J in j){let tt=j[J];for(let ot in tt){let st=tt[ot];for(let rt in st)h(st[rt].object),delete st[rt];delete tt[ot]}}delete n[$]}}function A($){if(n[$.id]===void 0)return;let j=n[$.id];for(let J in j){let tt=j[J];for(let ot in tt){let st=tt[ot];for(let rt in st)h(st[rt].object),delete st[rt];delete tt[ot]}}delete n[$.id]}function x($){for(let j in n){let J=n[j];for(let tt in J){let ot=J[tt];if(ot[$.id]===void 0)continue;let st=ot[$.id];for(let rt in st)h(st[rt].object),delete st[rt];delete ot[$.id]}}}function w($){for(let j in n){let J=n[j],tt=$.isInstancedMesh===!0?$.id:0,ot=J[tt];if(ot!==void 0){for(let st in ot){let rt=ot[st];for(let ht in rt)h(rt[ht].object),delete rt[ht];delete ot[st]}delete J[tt],Object.keys(J).length===0&&delete n[j]}}}function k(){z(),o=!0,r!==s&&(r=s,c(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:z,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function h1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function u1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ni&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Cn&&x!==wn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:R,maxSamples:b,samples:A}}function f1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $n,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,_=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,C=T*4,R=_.clippingState||null;l.value=R,R=h(p,u,C,f);for(let b=0;b!==C;++b)R[b]=e[b];_.clippingState=R,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let _=f+v*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<_)&&(m=new Float32Array(_));for(let C=0,R=f;C!==v;++C,R+=4)o.copy(d[C]).applyMatrix4(T,a),o.normal.toArray(m,R),m[R+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Vf=256,d1=3,p1=20,a0=256,l0=16,m1=3,g1=new Y,_1=new Yt,dr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=g1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(_1));let m=new lr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vf,Ol(t))}_fromTexture(t,e){t.mapping===Ni||t.mapping===$i?this._setSize(t.image.length===0?Vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=kl(t,!1,!1),n=Math.log2(t)-d1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=kl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x1(),this._integrationMaterial=v1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/l0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-m1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(a0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=y1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function x1(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${a0}u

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
	`)}function v1(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l0}},`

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
	`)}function y1(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function M1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===bo||f===To)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new No(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===bo||f===To,v=f===Ni||f===$i;if(p||v){let m=e.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new dr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let T=u.image;return p&&T&&T.height>0||v&&T&&l(T)?(n===null&&(n=new dr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===bo?u.mapping=Ni:f===To&&(u.mapping=$i),u}function l(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function S1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function b1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let T=v!==null?v.count:m.count-1,C=m.count>=65535?tr:js,R=new C(Math.ceil(T/3)*6,1),b=R.array;if(v!==null){let x=v.array;_=v.version;for(let w=0,k=0;w<T;w+=3){let z=x[w+0],$=x[w+1],j=x[w+2];b[k++]=z,b[k++]=$,b[k++]=$,b[k++]=j,b[k++]=j,b[k++]=z}}else{_=m.version;for(let x=0,w=0;x<T;x+=3){let k=x+0,z=x+1,$=x+2;b[w++]=k,b[w++]=z,b[w++]=z,b[w++]=$,b[w++]=$,b[w++]=k}}R.version=_;let A=r.get(p);A&&t.remove(A),r.set(p,R)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function T1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function w1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function A1(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let k=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],C=0;f===!0&&(C=1),p===!0&&(C=2),v===!0&&(C=3);let R=a.attributes.position.count*C,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let A=new Float32Array(R*b*4*d),x=new qr(A,R,b,d);x.type=wn,x.needsUpdate=!0;let w=C*4;for(let z=0;z<d;z++){let $=m[z],j=_[z],J=T[z],tt=R*b*4*z;for(let ot=0;ot<$.count;ot++){let st=ot*w;f===!0&&(s.fromBufferAttribute($,ot),A[tt+st+0]=s.x,A[tt+st+1]=s.y,A[tt+st+2]=s.z,A[tt+st+3]=0),p===!0&&(s.fromBufferAttribute(j,ot),A[tt+st+4]=s.x,A[tt+st+5]=s.y,A[tt+st+6]=s.z,A[tt+st+7]=0),v===!0&&(s.fromBufferAttribute(J,ot),A[tt+st+8]=s.x,A[tt+st+9]=s.y,A[tt+st+10]=s.z,A[tt+st+11]=J.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new vt(R,b)},n.set(a,u),a.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function E1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var C1={[_o]:"LINEAR_TONE_MAPPING",[xo]:"REINHARD_TONE_MAPPING",[vo]:"CINEON_TONE_MAPPING",[vs]:"ACES_FILMIC_TONE_MAPPING",[Mo]:"AGX_TONE_MAPPING",[So]:"NEUTRAL_TONE_MAPPING",[yo]:"CUSTOM_TONE_MAPPING"};function R1(i,t,e,n,s,r){let o=new He(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ve;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let d=new or({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ie(h,d),f=new gs(-1,1,1,-1,0,1),p=null,v=null,m=!1,_,T=null,C=[],R=!1,b=performance.now();this.setSize=function(A,x){o.setSize(A,x),a!==null&&a.setSize(A,x),l!==null&&l.setSize(A,x);for(let w=0;w<C.length;w++){let k=C[w];k.setSize&&k.setSize(A,x)}},this.setEffects=function(A){C=A,R=C.length>0&&C[0].isRenderPass===!0;let x=o.width,w=o.height;C.length>0&&a===null&&(a=new He(x,w,{type:je,depthBuffer:!1,stencilBuffer:!1}),l=new He(x,w,{type:je,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&C.some(z=>z.needsDepthTexture===!0);k!==(o.depthTexture!==null)&&(k===!0&&c===null&&(c=new Ci(x,w),r===!0&&(c.format=mi,c.type=Ms)),o.dispose(),o.depthTexture=k?c:null,o.resolveDepthBuffer=k,o.storeMultisampledDepthBuffer=k);for(let z=0;z<C.length;z++){let $=C[z];$.setSize&&$.setSize(x,w),k&&$.needsDepthTexture===!0&&$.setDepthTexture&&$.setDepthTexture(c)}},this.begin=function(A,x){if(m||A.toneMapping===pi&&C.length===0)return!1;if(T=x,x!==null){let w=x.width,k=x.height;(o.width!==w||o.height!==k)&&this.setSize(w,k)}return R===!1&&A.setRenderTarget(o),_=A.toneMapping,A.toneMapping=pi,!0},this.hasRenderPass=function(){return R},this.end=function(A){A.toneMapping=_,m=!0;let x=performance.now(),w=(x-b)/1e3;b=x;let k=o,z=a;for(let $=0;$<C.length;$++){let j=C[$];j.enabled!==!1&&(j.render(A,z,k,w),j.needsSwap!==!1&&(k=z,z=z===a?l:a))}if(p!==A.outputColorSpace||v!==A.toneMapping){p=A.outputColorSpace,v=A.toneMapping,d.defines={},fe.getTransfer(p)===Me&&(d.defines.SRGB_TRANSFER="");let $=C1[v];$&&(d.defines[$]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=k.texture,A.setRenderTarget(T),A.render(u,f),T=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var c0=new bn,h0=new Ci(1,1),u0=new jr(1),f0=new qr,d0=new La,p0=new Qr,kf=[],Hf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wl(i,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;qf.set(n),i.uniformMatrix2fv(this.addr,!1,qf),en(e,n)}}function U1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Xf.set(n),i.uniformMatrix3fv(this.addr,!1,Xf),en(e,n)}}function F1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Wf.set(n),i.uniformMatrix4fv(this.addr,!1,Wf),en(e,n)}}function O1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function V1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Xl(i){return i.version===0&&(i.compareFunction=fh,i.needsUpdate=!0),i}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xl(h0):r=c0,e.setTexture2D(t||r,s)}function q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||d0,s)}function Y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xl(u0):r=p0,e.setTextureCube(t||r,s)}function Z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||f0,s)}function J1(i){switch(i){case 5126:return P1;case 35664:return I1;case 35665:return L1;case 35666:return N1;case 35674:return D1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return O1;case 35667:case 35671:return B1;case 35668:case 35672:return z1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return k1;case 36295:return H1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return Z1}}function K1(i,t){i.uniform1fv(this.addr,t)}function $1(i,t){let e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function Q1(i,t){let e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function j1(i,t){let e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function t_(i,t){let e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function e_(i,t){let e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function n_(i,t){let e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function i_(i,t){i.uniform1iv(this.addr,t)}function s_(i,t){i.uniform2iv(this.addr,t)}function r_(i,t){i.uniform3iv(this.addr,t)}function o_(i,t){i.uniform4iv(this.addr,t)}function a_(i,t){i.uniform1uiv(this.addr,t)}function l_(i,t){i.uniform2uiv(this.addr,t)}function c_(i,t){i.uniform3uiv(this.addr,t)}function h_(i,t){i.uniform4uiv(this.addr,t)}function u_(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xl(h0):o=c0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function f_(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||d0,r[o])}function d_(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xl(u0):o=p0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function p_(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||f0,r[o])}function m_(i){switch(i){case 5126:return K1;case 35664:return $1;case 35665:return Q1;case 35666:return j1;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}var bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=J1(e.type)}},Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m_(e.type)}},wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Yf(i,t){i.seq.push(t),i.map[t.id]=t}function g_(i,t,e){let n=i.name,s=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),o=yh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yf(e,c===void 0?new bh(a,i,t):new Th(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new wh(a),Yf(e,d)),e=d}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);g_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var __=37297,x_=0;function v_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Jf=new ee;function y_(i){fe._getMatrix(Jf,fe.workingColorSpace,i);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Hr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+v_(i.getShaderSource(t),a)}else return r}function M_(i,t){let e=y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S_={[_o]:"Linear",[xo]:"Reinhard",[vo]:"Cineon",[vs]:"ACESFilmic",[Mo]:"AgX",[So]:"Neutral",[yo]:"Custom"};function b_(i,t){let e=S_[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gl=new Y;function T_(){fe.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function A_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Lo(i){return i!==""}function $f(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(C_,R_)}function R_(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var P_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(i){return i.replace(P_,I_)}function I_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function t0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var L_={[_s]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function N_(i){return L_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D_={[$i]:"ENVMAP_MODE_REFRACTION"};function U_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F_={[eh]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function O_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F_[i.combine]||"ENVMAP_BLENDING_NONE"}function B_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=N_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=U_(e),d=O_(e),u=w_(e),f=A_(r),p=s.createProgram(),v,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Lo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Lo).join(`
`),m.length>0&&(m+=`
`)):(v=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),m=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?ce.tonemapping_pars_fragment:"",e.toneMapping!==pi?b_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,M_("linearToOutputTexel",e.outputColorSpace),T_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lo).join(`
`)),o=Ah(o),o=$f(o,e),o=Qf(o,e),a=Ah(a),a=$f(a,e),a=Qf(a,e),o=jf(o),a=jf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=_+v+o,C=_+m+a,R=Zf(s,s.VERTEX_SHADER,T),b=Zf(s,s.FRAGMENT_SHADER,C);s.attachShader(p,R),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(z){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(p)||"",j=s.getShaderInfoLog(R)||"",J=s.getShaderInfoLog(b)||"",tt=$.trim(),ot=j.trim(),st=J.trim(),rt=!0,ht=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,R,b);else{let H=Kf(s,R,"vertex"),q=Kf(s,b,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+tt+`
`+H+`
`+q)}else tt!==""?$t("WebGLProgram: Program Info Log:",tt):(ot===""||st==="")&&(ht=!1);ht&&(z.diagnostics={runnable:rt,programLog:tt,vertexShader:{log:ot,prefix:v},fragmentShader:{log:st,prefix:m}})}s.deleteShader(R),s.deleteShader(b),x=new fr(s,p),w=E_(s,p)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(p,__)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=b,this}var z_=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ch(t),e.set(t,n)),n}},Ch=class{constructor(t){this.id=z_++,this.code=t,this.usedTimes=0}};function G_(i){return i===Qi||i===Ro||i===Po}function V_(i,t,e,n,s,r){let o=new Js,a=new Eh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,k,z,$,j){let J=z.fog,tt=$.geometry,ot=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?z.environment:null,st=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,rt=t.get(x.envMap||ot,st),ht=u[x.type],H=n.precision;x.precision!==null&&(H=n.getMaxPrecision(x.precision),H!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",H,"instead."));let q=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,U=q!==void 0?q.length:0,V=0;tt.morphAttributes.position!==void 0&&(V=1),tt.morphAttributes.normal!==void 0&&(V=2),tt.morphAttributes.color!==void 0&&(V=3);let Z,E,G,y;if(ht){let Nt=_i[ht];Z=Nt.vertexShader,E=Nt.fragmentShader}else{Z=x.vertexShader,E=x.fragmentShader;let Nt=a.getVertexShaderStage(x),ae=a.getFragmentShaderStage(x);a.update(x,Nt,ae),G=Nt.id,y=ae.id}let I=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),L=$.isInstancedMesh===!0,B=$.isBatchedMesh===!0,g=!!x.map,S=!!x.matcap,P=!!rt,M=P&&rt.isPMREMTexture===!0,O=!!x.aoMap,W=!!x.lightMap,K=!!x.bumpMap&&x.wireframe===!1,nt=!!x.normalMap,ut=!!x.displacementMap,gt=!!x.emissiveMap,dt=!!x.metalnessMap,Ft=!!x.roughnessMap,Wt=x.anisotropy>0,et=x.clearcoat>0,Ne=x.diffuseRoughness>0,se=x.dispersion>0,me=x.retroreflectivity>0,wt=x.iridescence>0,Ge=x.sheen>0,Jt=x.transmission>0,jt=Wt&&!!x.anisotropyMap,X=et&&!!x.clearcoatMap,D=et&&!!x.clearcoatNormalMap,at=et&&!!x.clearcoatRoughnessMap,Mt=Ne&&!!x.diffuseRoughnessMap,xt=wt&&!!x.iridescenceMap,At=wt&&!!x.iridescenceThicknessMap,Ct=Ge&&!!x.sheenColorMap,mt=Ge&&!!x.sheenRoughnessMap,_t=!!x.specularMap,Et=!!x.specularColorMap,Bt=!!x.specularIntensityMap,Q=Jt&&!!x.transmissionMap,pt=Jt&&!!x.thicknessMap,St=!!x.gradientMap,Tt=!!x.alphaMap,It=x.alphaTest>0,Lt=!!x.alphaHash,Kt=!!x.extensions,bt=pi;x.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=i.toneMapping);let re=M?rt.isCompressedCubeTexture?rt.image[0].mipmaps:rt.mipmaps:null,Ht={shaderID:ht,shaderType:x.type,shaderName:x.name,vertexShader:Z,fragmentShader:E,defines:x.defines,customVertexShaderID:G,customFragmentShaderID:y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:H,batching:B,batchingColor:B&&$._colorsTexture!==null,instancing:L,instancingColor:L&&$.instanceColor!==null,instancingMorph:L&&$.morphTexture!==null,outputColorSpace:I===null?i.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:g,matcap:S,envMap:P,envMapMode:P&&rt.mapping,envMapPMREM:M,envMapMaxLod:M?re.length-1:null,envMapSize:M?re[0].width:null,aoMap:O,lightMap:W,bumpMap:K,normalMap:nt,displacementMap:ut,emissiveMap:gt,normalMapObjectSpace:nt&&x.normalMapType===_f,normalMapTangentSpace:nt&&x.normalMapType===Fl,packedNormalMap:nt&&x.normalMapType===Fl&&G_(x.normalMap.format),metalnessMap:dt,roughnessMap:Ft,anisotropy:Wt,anisotropyMap:jt,clearcoat:et,clearcoatMap:X,clearcoatNormalMap:D,clearcoatRoughnessMap:at,diffuseRoughness:Ne,diffuseRoughnessMap:Mt,dispersion:se,retroreflection:me,iridescence:wt,iridescenceMap:xt,iridescenceThicknessMap:At,sheen:Ge,sheenColorMap:Ct,sheenRoughnessMap:mt,specularMap:_t,specularColorMap:Et,specularIntensityMap:Bt,transmission:Jt,transmissionMap:Q,thicknessMap:pt,gradientMap:St,opaque:x.transparent===!1&&x.blending===hr&&x.alphaToCoverage===!1,alphaMap:Tt,alphaTest:It,alphaHash:Lt,combine:x.combine,mapUv:g&&f(x.map.channel),aoMapUv:O&&f(x.aoMap.channel),lightMapUv:W&&f(x.lightMap.channel),bumpMapUv:K&&f(x.bumpMap.channel),normalMapUv:nt&&f(x.normalMap.channel),displacementMapUv:ut&&f(x.displacementMap.channel),emissiveMapUv:gt&&f(x.emissiveMap.channel),metalnessMapUv:dt&&f(x.metalnessMap.channel),roughnessMapUv:Ft&&f(x.roughnessMap.channel),anisotropyMapUv:jt&&f(x.anisotropyMap.channel),clearcoatMapUv:X&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:D&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:At&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:mt&&f(x.sheenRoughnessMap.channel),specularMapUv:_t&&f(x.specularMap.channel),specularColorMapUv:Et&&f(x.specularColorMap.channel),specularIntensityMapUv:Bt&&f(x.specularIntensityMap.channel),transmissionMapUv:Q&&f(x.transmissionMap.channel),thicknessMapUv:pt&&f(x.thicknessMap.channel),alphaMapUv:Tt&&f(x.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(nt||Wt),vertexNormals:!!tt.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!tt.attributes.uv&&(g||Tt),fog:!!J,useFog:x.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||tt.attributes.normal===void 0&&nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:tt.attributes.position!==void 0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:V,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:g&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===Me,decodeVideoTextureEmissive:gt&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===Me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Se,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||B)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)w.push(k),w.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(m(w,x),_(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function _(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function T(x){let w=u[x.type],k;if(w){let z=_i[w];k=Di.clone(z.uniforms)}else k=x.uniforms;return k}function C(x,w){let k=h.get(w);return k!==void 0?++k.usedTimes:(k=new B_(i,w,x,s),c.push(k),h.set(w,k)),k}function R(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function A(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:T,acquireProgram:C,releaseProgram:R,releaseShaderCache:b,programs:c,dispose:A}}function k_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function H_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function e0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function n0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,v,m,_){let T=i[t];return T===void 0?(T={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:_},i[t]=T):(T.id=u.id,T.object=u,T.geometry=f,T.material=p,T.materialVariant=o(u),T.groupOrder=v,T.renderOrder=u.renderOrder,T.z=m,T.group=_),t++,T}function l(u,f,p,v,m,_,T){T.reversedDepth===!0&&(m=-m);let C=a(u,f,p,v,m,_);p.transmission>0?n.push(C):p.transparent===!0?s.push(C):e.push(C)}function c(u,f,p,v,m,_){let T=a(u,f,p,v,m,_);p.transmission>0?n.unshift(T):p.transparent===!0?s.unshift(T):e.unshift(T)}function h(u,f){e.length>1&&e.sort(u||H_),n.length>1&&n.sort(f||e0),s.length>1&&s.sort(f||e0)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function W_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new n0,i.set(n,[o])):s>=r.length?(o=new n0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function X_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Yt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y_=0;function Z_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J_(i){let t=new X_,e=q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new ge,o=new ge;function a(c){let h=0,d=0,u=0,f=0,p=0,v=0,m=0,_=0,T=0,C=0,R=0,b=0,A=0,x=0,w=0,k=0;c.sort(Z_);for(let $=0,j=c.length;$<j;$++){let J=c[$],tt=J.color,ot=J.intensity,st=J.distance,rt=null;if(J.shadow&&J.shadow.map&&(J.shadow.map.texture.format===Qi?rt=J.shadow.map.texture:rt=J.shadow.map.depthTexture||J.shadow.map.texture),J.isAmbientLight)h+=tt.r*ot,d+=tt.g*ot,u+=tt.b*ot;else if(J.isSunLight){let ht=t.get(J);if(ht.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let H=J.shadow,q=e.get(J);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=rt;let U=H.getViewportCount();for(let V=0;V<U;V++)n.sunShadowMatrix[v+V]=H.getMatrix(V),n.sunShadowCascade[v+V]=H._cascadeData[V];v+=U,p++}n.sun[f]=ht,f++}else if(J.isDirectionalLight){let ht=t.get(J);if(ht.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let H=J.shadow,q=e.get(J);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=J.shadow.matrix,b++}n.directional[m]=ht,m++}else if(J.isSpotLight){let ht=t.get(J);ht.position.setFromMatrixPosition(J.matrixWorld),ht.color.copy(tt).multiplyScalar(ot),ht.distance=st,ht.coneCos=Math.cos(J.angle),ht.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),ht.decay=J.decay,n.spot[T]=ht;let H=J.shadow;if(J.map&&(n.spotLightMap[w]=J.map,w++,H.updateMatrices(J),J.castShadow&&k++),n.spotLightMatrix[T]=H.matrix,J.castShadow){let q=e.get(J);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.spotShadow[T]=q,n.spotShadowMap[T]=rt,x++}T++}else if(J.isRectAreaLight){let ht=t.get(J);ht.color.copy(tt).multiplyScalar(ot),ht.halfWidth.set(J.width*.5,0,0),ht.halfHeight.set(0,J.height*.5,0),n.rectArea[C]=ht,C++}else if(J.isPointLight){let ht=t.get(J);if(ht.color.copy(J.color).multiplyScalar(J.intensity),ht.distance=J.distance,ht.decay=J.decay,J.castShadow){let H=J.shadow,q=e.get(J);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,n.pointShadow[_]=q,n.pointShadowMap[_]=rt,n.pointShadowMatrix[_]=J.shadow.matrix,A++}n.point[_]=ht,_++}else if(J.isHemisphereLight){let ht=t.get(J);ht.skyColor.copy(J.color).multiplyScalar(ot),ht.groundColor.copy(J.groundColor).multiplyScalar(ot),n.hemi[R]=ht,R++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let z=n.hash;(z.sunLength!==f||z.directionalLength!==m||z.pointLength!==_||z.spotLength!==T||z.rectAreaLength!==C||z.hemiLength!==R||z.numSunShadows!==p||z.numDirectionalShadows!==b||z.numPointShadows!==A||z.numSpotShadows!==x||z.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=T,n.rectArea.length=C,n.point.length=_,n.hemi.length=R,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-k,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=k,z.sunLength=f,z.directionalLength=m,z.pointLength=_,z.spotLength=T,z.rectAreaLength=C,z.hemiLength=R,z.numSunShadows=p,z.numDirectionalShadows=b,z.numPointShadows=A,z.numSpotShadows=x,z.numSpotMaps=w,n.version=Y_++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,m=0,_=h.matrixWorldInverse;for(let T=0,C=c.length;T<C;T++){let R=c[T];if(R.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(_),d++}else if(R.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(_),u++}else if(R.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(_),p++}else if(R.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(_),o.identity(),r.copy(R.matrixWorld),r.premultiply(_),o.extractRotation(r),b.halfWidth.set(R.width*.5,0,0),b.halfHeight.set(0,R.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(R.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(R.matrixWorld),b.position.applyMatrix4(_),f++}else if(R.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(R.matrixWorld),b.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function i0(i){let t=new J_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function K_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new i0(i),t.set(s,[a])):r>=o.length?(a=new i0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var $_=`void main() {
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
}`,j_=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],tx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],s0=new ge,Io=new Y,Mh=new Y;function ex(i,t,e){let n=new qi,s=new vt,r=new vt,o=new Ae,a=new za,l=new Ga,c={},h=e.maxTextureSize,d={[Vn]:ln,[ln]:Vn,[Se]:Se},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:$_,fragmentShader:Q_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ve;p.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ie(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let _=this.type;this.render=function(A,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Yu&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);let k=i.getRenderTarget(),z=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Ii),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let J=_!==this.type;J&&x.traverse(function(tt){tt.material&&(Array.isArray(tt.material)?tt.material.forEach(ot=>ot.needsUpdate=!0):tt.material.needsUpdate=!0)});for(let tt=0,ot=A.length;tt<ot;tt++){let st=A[tt],rt=st.shadow;if(rt===void 0){$t("WebGLShadowMap:",st,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let ht=rt.getFrameExtents();s.multiply(ht),r.copy(rt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,rt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,rt.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(rt.camera._reversedDepth=H,rt.map===null||J===!0){if(rt.map!==null&&(rt.map.depthTexture!==null&&(rt.map.depthTexture.dispose(),rt.map.depthTexture=null),rt.map.dispose()),this.type===cr){if(st.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}rt.map=new He(s.x,s.y,{format:Qi,type:je,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),rt.map.texture.name=st.name+".shadowMap",rt.map.depthTexture=new Ci(s.x,s.y,wn),rt.map.depthTexture.name=st.name+".shadowMapDepth",rt.map.depthTexture.format=ui,rt.map.depthTexture.compareFunction=null,rt.map.depthTexture.minFilter=Be,rt.map.depthTexture.magFilter=Be}else st.isPointLight?(rt.map=new No(s.x),rt.map.depthTexture=new jr(s.x,ei)):(rt.map=new He(s.x,s.y),rt.map.depthTexture=new Ci(s.x,s.y,ei)),rt.map.depthTexture.name=st.name+".shadowMap",rt.map.depthTexture.format=ui,this.type===_s?(rt.map.depthTexture.compareFunction=H?uh:hh,rt.map.depthTexture.minFilter=Sn,rt.map.depthTexture.magFilter=Sn):(rt.map.depthTexture.compareFunction=null,rt.map.depthTexture.minFilter=Be,rt.map.depthTexture.magFilter=Be);rt.camera.updateProjectionMatrix()}rt.map.isWebGLCubeRenderTarget!==!0&&(rt.map.width!==s.x||rt.map.height!==s.y)&&rt.map.setSize(s.x,s.y);let q=rt.map.isWebGLCubeRenderTarget?6:rt.getViewportCount();st.isPointLight!==!0&&rt.updateMatrices(st,w);let U=(rt.camera.layers.mask&4294967294)!==0?rt.camera.layers:w.layers;for(let V=0;V<q;V++){let Z=rt.getCamera(V);if(st.isPointLight){let E=rt.camera,G=rt.matrix,y=st.distance||E.far;y!==E.far&&(E.far=y,E.updateProjectionMatrix()),Io.setFromMatrixPosition(st.matrixWorld),E.position.copy(Io),Mh.copy(E.position),Mh.add(j_[V]),E.up.copy(tx[V]),E.lookAt(Mh),E.updateMatrixWorld(),G.makeTranslation(-Io.x,-Io.y,-Io.z),s0.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),rt._frustum.setFromProjectionMatrix(s0,E.coordinateSystem,E.reversedDepth)}if(rt.map.isWebGLCubeRenderTarget)i.setRenderTarget(rt.map,V),i.clear();else{V===0&&(i.setRenderTarget(rt.map),i.clear());let E=rt.getViewport(V);o.set(r.x*E.x,r.y*E.y,r.x*E.z,r.y*E.w),j.viewport(o)}n=rt.getFrustum(V),R(x,w,Z,st,U,this.type)}rt.isPointLightShadow!==!0&&this.type===cr&&T(rt,w),rt.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(k,z,$)};function T(A,x){let w=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new He(s.x,s.y,{format:Qi,type:je}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,w,f,v,null)}function C(A,x,w,k){let z=null,$=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if($!==void 0)z=$;else if(z=w.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let j=z.uuid,J=x.uuid,tt=c[j];tt===void 0&&(tt={},c[j]=tt);let ot=tt[J];ot===void 0&&(ot=z.clone(),tt[J]=ot,x.addEventListener("dispose",b)),z=ot}if(z.visible=x.visible,z.wireframe=x.wireframe,k===cr?z.side=x.shadowSide!==null?x.shadowSide:x.side:z.side=x.shadowSide!==null?x.shadowSide:d[x.side],z.alphaMap=x.alphaMap,z.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,z.map=x.map,z.clipShadows=x.clipShadows,z.clippingPlanes=x.clippingPlanes,z.clipIntersection=x.clipIntersection,z.displacementMap=x.displacementMap,z.displacementScale=x.displacementScale,z.displacementBias=x.displacementBias,z.wireframeLinewidth=x.wireframeLinewidth,z.linewidth=x.linewidth,w.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let j=i.properties.get(z);j.light=w}return z}function R(A,x,w,k,z,$){if(A.visible===!1)return;if(A.layers.test(z)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&$===cr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let tt=t.update(A),ot=A.material;if(Array.isArray(ot)){let st=tt.groups;for(let rt=0,ht=st.length;rt<ht;rt++){let H=st[rt],q=ot[H.materialIndex];if(q&&q.visible){let U=C(A,q,k,$);A.onBeforeShadow(i,A,x,w,tt,U,H),i.renderBufferDirect(w,null,tt,U,A,H),A.onAfterShadow(i,A,x,w,tt,U,H)}}}else if(ot.visible){let st=C(A,ot,k,$);A.onBeforeShadow(i,A,x,w,tt,st,null),i.renderBufferDirect(w,null,tt,st,A,null),A.onAfterShadow(i,A,x,w,tt,st,null)}}let J=A.children;for(let tt=0,ot=J.length;tt<ot;tt++)R(J[tt],x,w,k,z,$)}function b(A){A.target.removeEventListener("dispose",b);for(let w in c){let k=c[w],z=A.target.uuid;z in k&&(k[z].dispose(),delete k[z])}}}function nx(i,t){function e(){let Q=!1,pt=new Ae,St=null,Tt=new Ae(0,0,0,0);return{setMask:function(It){St!==It&&!Q&&(i.colorMask(It,It,It,It),St=It)},setLocked:function(It){Q=It},setClear:function(It,Lt,Kt,bt,re){re===!0&&(It*=bt,Lt*=bt,Kt*=bt),pt.set(It,Lt,Kt,bt),Tt.equals(pt)===!1&&(i.clearColor(It,Lt,Kt,bt),Tt.copy(pt))},reset:function(){Q=!1,St=null,Tt.set(-1,0,0,0)}}}function n(){let Q=!1,pt=!1,St=null,Tt=null,It=null;return{setReversed:function(Lt){if(pt!==Lt){let Kt=t.get("EXT_clip_control");Lt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),pt=Lt;let bt=It;It=null,this.setClear(bt)}},getReversed:function(){return pt},setTest:function(Lt){Lt?N(i.DEPTH_TEST):L(i.DEPTH_TEST)},setMask:function(Lt){St!==Lt&&!Q&&(i.depthMask(Lt),St=Lt)},setFunc:function(Lt){if(pt&&(Lt=Ef[Lt]),Tt!==Lt){switch(Lt){case ya:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case Sa:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case Ta:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=Lt}},setLocked:function(Lt){Q=Lt},setClear:function(Lt){It!==Lt&&(It=Lt,pt&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){Q=!1,St=null,Tt=null,It=null,pt=!1}}}function s(){let Q=!1,pt=null,St=null,Tt=null,It=null,Lt=null,Kt=null,bt=null,re=null;return{setTest:function(Ht){Q||(Ht?N(i.STENCIL_TEST):L(i.STENCIL_TEST))},setMask:function(Ht){pt!==Ht&&!Q&&(i.stencilMask(Ht),pt=Ht)},setFunc:function(Ht,Nt,ae){(St!==Ht||Tt!==Nt||It!==ae)&&(i.stencilFunc(Ht,Nt,ae),St=Ht,Tt=Nt,It=ae)},setOp:function(Ht,Nt,ae){(Lt!==Ht||Kt!==Nt||bt!==ae)&&(i.stencilOp(Ht,Nt,ae),Lt=Ht,Kt=Nt,bt=ae)},setLocked:function(Ht){Q=Ht},setClear:function(Ht){re!==Ht&&(i.clearStencil(Ht),re=Ht)},reset:function(){Q=!1,pt=null,St=null,Tt=null,It=null,Lt=null,Kt=null,bt=null,re=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,_=null,T=null,C=null,R=null,b=null,A=null,x=null,w=new Yt(0,0,0),k=0,z=!1,$=null,j=null,J=null,tt=null,ot=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),rt=!1,ht=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(H)[1]),rt=ht>=1):H.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),rt=ht>=2);let q=null,U={},V=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),E=new Ae().fromArray(V),G=new Ae().fromArray(Z);function y(Q,pt,St,Tt){let It=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(Q,Lt),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<St;Kt++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(pt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Lt}let I={};I[i.TEXTURE_2D]=y(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(i.DEPTH_TEST),o.setFunc(Xs),nt(!1),ut(Kc),N(i.CULL_FACE),W(Ii);function N(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function L(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function B(Q,pt){return Q===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pt&&u[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),u[i.DRAW_FRAMEBUFFER]=pt,u[i.READ_FRAMEBUFFER]=pt,!0):u[Q]===pt?!1:(i.bindFramebuffer(Q,pt),u[Q]=pt,!0)}function g(Q){return Q===i.FRAMEBUFFER&&(Q=i.DRAW_FRAMEBUFFER),u[Q]||null}function S(Q,pt){let St=p,Tt=!1;if(Q){St=f.get(pt),St===void 0&&(St=[],f.set(pt,St));let It=Q.textures;if(St.length!==It.length||St[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Kt=It.length;Lt<Kt;Lt++)St[Lt]=i.COLOR_ATTACHMENT0+Lt;St.length=It.length,Tt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(St)}function P(Q){return v!==Q?(i.useProgram(Q),v=Q,!0):!1}let M={[xs]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};M[$u]=i.MIN,M[Qu]=i.MAX;let O={[ju]:i.ZERO,[tf]:i.ONE,[ef]:i.SRC_COLOR,[jc]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[of]:i.DST_COLOR,[sf]:i.DST_ALPHA,[nf]:i.ONE_MINUS_SRC_COLOR,[th]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[rf]:i.ONE_MINUS_DST_ALPHA,[cf]:i.CONSTANT_COLOR,[hf]:i.ONE_MINUS_CONSTANT_COLOR,[uf]:i.CONSTANT_ALPHA,[ff]:i.ONE_MINUS_CONSTANT_ALPHA};function W(Q,pt,St,Tt,It,Lt,Kt,bt,re,Ht){if(Q===Ii){m===!0&&(L(i.BLEND),m=!1);return}if(m===!1&&(N(i.BLEND),m=!0),Q!==Zu){if(Q!==_||Ht!==z){if((T!==xs||b!==xs)&&(i.blendEquation(i.FUNC_ADD),T=xs,b=xs),Ht)switch(Q){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Li:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",Q);break}else switch(Q){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",Q);break}C=null,R=null,A=null,x=null,w.set(0,0,0),k=0,_=Q,z=Ht}return}It=It||pt,Lt=Lt||St,Kt=Kt||Tt,(pt!==T||It!==b)&&(i.blendEquationSeparate(M[pt],M[It]),T=pt,b=It),(St!==C||Tt!==R||Lt!==A||Kt!==x)&&(i.blendFuncSeparate(O[St],O[Tt],O[Lt],O[Kt]),C=St,R=Tt,A=Lt,x=Kt),(bt.equals(w)===!1||re!==k)&&(i.blendColor(bt.r,bt.g,bt.b,re),w.copy(bt),k=re),_=Q,z=!1}function K(Q,pt){Q.side===Se?L(i.CULL_FACE):N(i.CULL_FACE);let St=Q.side===ln;pt&&(St=!St),nt(St),Q.blending===hr&&Q.transparent===!1?W(Ii):W(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let Tt=Q.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),dt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):L(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(Q){$!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),$=Q)}function ut(Q){Q!==Xu?(N(i.CULL_FACE),Q!==j&&(Q===Kc?i.cullFace(i.BACK):Q===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):L(i.CULL_FACE),j=Q}function gt(Q){Q!==J&&(rt&&i.lineWidth(Q),J=Q)}function dt(Q,pt,St){Q?(N(i.POLYGON_OFFSET_FILL),(tt!==pt||ot!==St)&&(tt=pt,ot=St,o.getReversed()&&(pt=-pt,St=-St),i.polygonOffset(pt,St))):L(i.POLYGON_OFFSET_FILL)}function Ft(Q){Q?N(i.SCISSOR_TEST):L(i.SCISSOR_TEST)}function Wt(Q){Q===void 0&&(Q=i.TEXTURE0+st-1),q!==Q&&(i.activeTexture(Q),q=Q)}function et(Q,pt,St){St===void 0&&(q===null?St=i.TEXTURE0+st-1:St=q);let Tt=U[St];Tt===void 0&&(Tt={type:void 0,texture:void 0},U[St]=Tt),(Tt.type!==Q||Tt.texture!==pt)&&(q!==St&&(i.activeTexture(St),q=St),i.bindTexture(Q,pt||I[Q]),Tt.type=Q,Tt.texture=pt)}function Ne(){let Q=U[q];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(Q){Zt("WebGLState:",Q)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(Q){Zt("WebGLState:",Q)}}function wt(){try{i.texSubImage2D(...arguments)}catch(Q){Zt("WebGLState:",Q)}}function Ge(){try{i.texSubImage3D(...arguments)}catch(Q){Zt("WebGLState:",Q)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){Zt("WebGLState:",Q)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){Zt("WebGLState:",Q)}}function X(){try{i.texStorage2D(...arguments)}catch(Q){Zt("WebGLState:",Q)}}function D(){try{i.texStorage3D(...arguments)}catch(Q){Zt("WebGLState:",Q)}}function at(){try{i.texImage2D(...arguments)}catch(Q){Zt("WebGLState:",Q)}}function Mt(){try{i.texImage3D(...arguments)}catch(Q){Zt("WebGLState:",Q)}}function xt(Q){return d[Q]!==void 0?d[Q]:i.getParameter(Q)}function At(Q,pt){d[Q]!==pt&&(i.pixelStorei(Q,pt),d[Q]=pt)}function Ct(Q){E.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),E.copy(Q))}function mt(Q){G.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),G.copy(Q))}function _t(Q,pt){let St=c.get(pt);St===void 0&&(St=new WeakMap,c.set(pt,St));let Tt=St.get(Q);Tt===void 0&&(Tt=i.getUniformBlockIndex(pt,Q.name),i.uniformBlockBinding(pt,Tt,Tt),St.set(Q,Tt))}function Et(Q,pt,St){let It=c.get(pt).get(Q);l[It]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,St),l[It]=St)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,U={},u={},l={},f=new WeakMap,p=[],v=null,m=!1,_=null,T=null,C=null,R=null,b=null,A=null,x=null,w=new Yt(0,0,0),k=0,z=!1,$=null,j=null,J=null,tt=null,ot=null,E.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:L,bindFramebuffer:B,getBoundFramebuffer:g,drawBuffers:S,useProgram:P,setBlending:W,setMaterial:K,setFlipSided:nt,setCullFace:ut,setLineWidth:gt,setPolygonOffset:dt,setScissorTest:Ft,activeTexture:Wt,bindTexture:et,unbindTexture:Ne,compressedTexImage2D:se,compressedTexImage3D:me,texImage2D:at,texImage3D:Mt,pixelStorei:At,getParameter:xt,updateUBOMapping:_t,uniformBlockBinding:Et,texStorage2D:X,texStorage3D:D,texSubImage2D:wt,texSubImage3D:Ge,compressedTexSubImage2D:Jt,compressedTexSubImage3D:jt,scissor:Ct,viewport:mt,reset:Bt}}function ix(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(X=>p.delete(X)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(X,D){return m?new OffscreenCanvas(X,D):Wr("canvas")}function T(X,D,at){let Mt=1,xt=jt(X);if((xt.width>at||xt.height>at)&&(Mt=at/Math.max(xt.width,xt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let At=Math.floor(Mt*xt.width),Ct=Math.floor(Mt*xt.height);u===void 0&&(u=_(At,Ct));let mt=D?_(At,Ct):u;return mt.width=At,mt.height=Ct,mt.getContext("2d").drawImage(X,0,0,At,Ct),$t("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+At+"x"+Ct+")."),mt}else return"data"in X&&$t("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),X;return X}function C(X){return X.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:X.generateMipmaps}function R(X){i.generateMipmap(X)}function b(X){return X.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?i.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(X,D,at,Mt,xt,At=!1){if(X!==null){if(i[X]!==void 0)return i[X];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let Ct;Mt&&(Ct=t.get("EXT_texture_norm16"),Ct||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=D;if(D===i.RED&&(at===i.FLOAT&&(mt=i.R32F),at===i.HALF_FLOAT&&(mt=i.R16F),at===i.UNSIGNED_BYTE&&(mt=i.R8),at===i.UNSIGNED_SHORT&&Ct&&(mt=Ct.R16_EXT),at===i.SHORT&&Ct&&(mt=Ct.R16_SNORM_EXT)),D===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(mt=i.R8UI),at===i.UNSIGNED_SHORT&&(mt=i.R16UI),at===i.UNSIGNED_INT&&(mt=i.R32UI),at===i.BYTE&&(mt=i.R8I),at===i.SHORT&&(mt=i.R16I),at===i.INT&&(mt=i.R32I)),D===i.RG&&(at===i.FLOAT&&(mt=i.RG32F),at===i.HALF_FLOAT&&(mt=i.RG16F),at===i.UNSIGNED_BYTE&&(mt=i.RG8),at===i.UNSIGNED_SHORT&&Ct&&(mt=Ct.RG16_EXT),at===i.SHORT&&Ct&&(mt=Ct.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(mt=i.RG8UI),at===i.UNSIGNED_SHORT&&(mt=i.RG16UI),at===i.UNSIGNED_INT&&(mt=i.RG32UI),at===i.BYTE&&(mt=i.RG8I),at===i.SHORT&&(mt=i.RG16I),at===i.INT&&(mt=i.RG32I)),D===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),at===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),at===i.UNSIGNED_INT&&(mt=i.RGB32UI),at===i.BYTE&&(mt=i.RGB8I),at===i.SHORT&&(mt=i.RGB16I),at===i.INT&&(mt=i.RGB32I)),D===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),at===i.UNSIGNED_INT&&(mt=i.RGBA32UI),at===i.BYTE&&(mt=i.RGBA8I),at===i.SHORT&&(mt=i.RGBA16I),at===i.INT&&(mt=i.RGBA32I)),D===i.RGB&&(at===i.UNSIGNED_SHORT&&Ct&&(mt=Ct.RGB16_EXT),at===i.SHORT&&Ct&&(mt=Ct.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(mt=i.R11F_G11F_B10F)),D===i.RGBA){let _t=At?Hr:fe.getTransfer(xt);at===i.FLOAT&&(mt=i.RGBA32F),at===i.HALF_FLOAT&&(mt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(mt=_t===Me?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&Ct&&(mt=Ct.RGBA16_EXT),at===i.SHORT&&Ct&&(mt=Ct.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function x(X,D){let at;return X?D===null||D===ei||D===Ms?at=i.DEPTH24_STENCIL8:D===wn?at=i.DEPTH32F_STENCIL8:D===ur&&(at=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===ei||D===Ms?at=i.DEPTH_COMPONENT24:D===wn?at=i.DEPTH_COMPONENT32F:D===ur&&(at=i.DEPTH_COMPONENT16),at}function w(X,D){return C(X)===!0||X.isFramebufferTexture&&X.minFilter!==Be&&X.minFilter!==Sn?Math.log2(Math.max(D.width,D.height))+1:X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?D.mipmaps.length:1}function k(X){let D=new WeakRef(X);n.get(X).__ref=D,p.add(D),v.register(X,D,D)}function z(X){let D=n.get(X).__ref;D!==void 0&&(p.delete(D),v.unregister(D))}function $(X){J(X.target)}function j(X){tt(X.target)}function J(X){X.removeEventListener("dispose",$),z(X),st(X),X.isVideoTexture&&h.delete(X),X.isHTMLTexture&&d.delete(X)}function tt(X){X.removeEventListener("dispose",j),z(X),ht(X)}function ot(){for(let X of p){let D=X.deref();D!==void 0&&(D.isRenderTarget===!0?tt(D):J(D))}p.clear(),d.clear()}function st(X){let D=n.get(X);if(D.__webglInit===void 0)return;let at=X.source,Mt=f.get(at);if(Mt){let xt=Mt[D.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&rt(X),Object.keys(Mt).length===0&&f.delete(at)}n.remove(X)}function rt(X){let D=n.get(X);i.deleteTexture(D.__webglTexture);let at=X.source,Mt=f.get(at);delete Mt[D.__cacheKey],o.memory.textures--}function ht(X){let D=n.get(X);D.__depthDisposeCallback&&D.__depthDisposeCallback();let at=X.depthTexture;if(at&&at.renderTarget===X&&J(at),X.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(D.__webglFramebuffer[xt]))for(let At=0;At<D.__webglFramebuffer[xt].length;At++)i.deleteFramebuffer(D.__webglFramebuffer[xt][At]);else i.deleteFramebuffer(D.__webglFramebuffer[xt]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[xt])}else{if(Array.isArray(D.__webglFramebuffer))for(let xt=0;xt<D.__webglFramebuffer.length;xt++)i.deleteFramebuffer(D.__webglFramebuffer[xt]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let xt=0;xt<D.__webglColorRenderbuffer.length;xt++)D.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[xt]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Mt=X.textures;for(let xt=0,At=Mt.length;xt<At;xt++){let Ct=n.get(Mt[xt]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(Mt[xt])}n.remove(X)}let H=0;function q(){H=0}function U(){return H}function V(X){H=X}function Z(){let X=H;return X>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,X}function E(X){let D=[];return D.push(X.wrapS),D.push(X.wrapT),D.push(X.wrapR||0),D.push(X.magFilter),D.push(X.minFilter),D.push(X.anisotropy),D.push(X.internalFormat),D.push(X.format),D.push(X.type),D.push(X.generateMipmaps),D.push(X.mipmapsAutoUpdate),D.push(X.premultiplyAlpha),D.push(X.flipY),D.push(X.unpackAlignment),D.push(X.colorSpace),D.join()}function G(X,D){let at=n.get(X);if(X.isVideoTexture&&Ge(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&at.__version!==X.version){let Mt=X.image;if(Mt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{W(at,X,D);return}}else X.isExternalTexture&&(at.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+D)}function y(X,D){let at=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&at.__version!==X.version){W(at,X,D);return}else X.isExternalTexture&&(at.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+D)}function I(X,D){let at=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&at.__version!==X.version){W(at,X,D);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+D)}function N(X,D){let at=n.get(X);if(X.version>0&&at.__version!==X.version){K(at,X,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+D)}let L={[Wi]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},B={[Be]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[ih]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[mf]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},g={[vf]:i.NEVER,[fh]:i.ALWAYS,[yf]:i.LESS,[hh]:i.LEQUAL,[Mf]:i.EQUAL,[uh]:i.GEQUAL,[Sf]:i.GREATER,[bf]:i.NOTEQUAL};function S(X,D){let at=D.magFilter,Mt=D.minFilter;if(D.type===wn&&D.format!==ui&&D.format!==mi&&t.has("OES_texture_float_linear")===!1&&((at!==Be||Mt!==Be&&Mt!==Qa)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),at=Be,Mt=Mt!==Be&&Mt!==Sn&&D.mipmaps.length>0?Qa:Be),i.texParameteri(X,i.TEXTURE_WRAP_S,L[D.wrapS]),i.texParameteri(X,i.TEXTURE_WRAP_T,L[D.wrapT]),(X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY)&&i.texParameteri(X,i.TEXTURE_WRAP_R,L[D.wrapR]),i.texParameteri(X,i.TEXTURE_MAG_FILTER,B[at]),i.texParameteri(X,i.TEXTURE_MIN_FILTER,B[Mt]),D.compareFunction&&(i.texParameteri(X,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(X,i.TEXTURE_COMPARE_FUNC,g[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Be||D.minFilter!==ih&&D.minFilter!==ys||D.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(X,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function P(X,D){let at=!1;X.__webglInit===void 0&&(X.__webglInit=!0,D.addEventListener("dispose",$),k(D));let Mt=D.source,xt=f.get(Mt);xt===void 0&&(xt={},f.set(Mt,xt));let At=E(D);if(At!==X.__cacheKey){xt[At]===void 0&&(xt[At]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,at=!0),xt[At].usedTimes++;let Ct=xt[X.__cacheKey];Ct!==void 0&&(xt[X.__cacheKey].usedTimes--,Ct.usedTimes===0&&rt(D)),X.__cacheKey=At,X.__webglTexture=xt[At].texture}return at}function M(X,D,at){return Math.floor(Math.floor(X/at)/D)}function O(X,D,at,Mt){let At=X.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,at,Mt,D.data);else{At.sort((Bt,Q)=>Bt.start-Q.start);let Ct=0;for(let Bt=1;Bt<At.length;Bt++){let Q=At[Ct],pt=At[Bt],St=Q.start+Q.count,Tt=M(pt.start,D.width,4),It=M(Q.start,D.width,4);pt.start<=St+1&&Tt===It&&M(pt.start+pt.count-1,D.width,4)===Tt?Q.count=Math.max(Q.count,pt.start+pt.count-Q.start):(++Ct,At[Ct]=pt)}At.length=Ct+1;let mt=e.getParameter(i.UNPACK_ROW_LENGTH),_t=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let Bt=0,Q=At.length;Bt<Q;Bt++){let pt=At[Bt],St=Math.floor(pt.start/4),Tt=Math.ceil(pt.count/4),It=St%D.width,Lt=Math.floor(St/D.width),Kt=Tt,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,It,Lt,Kt,bt,at,Mt,D.data)}X.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function W(X,D,at){let Mt=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(Mt=i.TEXTURE_3D);let xt=P(X,D),At=D.source;e.bindTexture(Mt,X.__webglTexture,i.TEXTURE0+at);let Ct=n.get(At);if(At.version!==Ct.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let bt=fe.getPrimaries(fe.workingColorSpace),re=D.colorSpace===ii?null:fe.getPrimaries(D.colorSpace),Ht=D.colorSpace===ii||bt===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let _t=T(D.image,!1,s.maxTextureSize);_t=Jt(D,_t);let Et=r.convert(D.format,D.colorSpace),Bt=r.convert(D.type),Q=A(D.internalFormat,Et,Bt,D.normalized,D.colorSpace,D.isVideoTexture);S(Mt,D);let pt,St=D.mipmaps,Tt=D.isVideoTexture!==!0,It=Ct.__version===void 0||xt===!0,Lt=At.dataReady,Kt=w(D,_t);if(D.isDepthTexture)Q=x(D.format===mi,D.type),It&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,Q,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Q,_t.width,_t.height,0,Et,Bt,null));else if(D.isDataTexture)if(St.length>0){Tt&&It&&e.texStorage2D(i.TEXTURE_2D,Kt,Q,St[0].width,St[0].height);for(let bt=0,re=St.length;bt<re;bt++)pt=St[bt],Tt?Lt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,pt.width,pt.height,Et,Bt,pt.data):e.texImage2D(i.TEXTURE_2D,bt,Q,pt.width,pt.height,0,Et,Bt,pt.data);D.generateMipmaps=!1}else Tt?(It&&e.texStorage2D(i.TEXTURE_2D,Kt,Q,_t.width,_t.height),Lt&&O(D,_t,Et,Bt)):e.texImage2D(i.TEXTURE_2D,0,Q,_t.width,_t.height,0,Et,Bt,_t.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Tt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Q,St[0].width,St[0].height,_t.depth);for(let bt=0,re=St.length;bt<re;bt++)if(pt=St[bt],D.format!==ni)if(Et!==null)if(Tt){if(Lt)if(D.layerUpdates.size>0){let Ht=vh(pt.width,pt.height,D.format,D.type);for(let Nt of D.layerUpdates){let ae=pt.data.subarray(Nt*Ht/pt.data.BYTES_PER_ELEMENT,(Nt+1)*Ht/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Nt,pt.width,pt.height,1,Et,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,pt.width,pt.height,_t.depth,Et,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,Q,pt.width,pt.height,_t.depth,0,pt.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,pt.width,pt.height,_t.depth,Et,Bt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,Q,pt.width,pt.height,_t.depth,0,Et,Bt,pt.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{Tt&&It&&e.texStorage2D(i.TEXTURE_2D,Kt,Q,St[0].width,St[0].height);for(let bt=0,re=St.length;bt<re;bt++)pt=St[bt],D.format!==ni?Et!==null?Tt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,pt.width,pt.height,Et,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,Q,pt.width,pt.height,0,pt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Lt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,pt.width,pt.height,Et,Bt,pt.data):e.texImage2D(i.TEXTURE_2D,bt,Q,pt.width,pt.height,0,Et,Bt,pt.data)}else if(D.isDataArrayTexture)if(Tt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Q,_t.width,_t.height,_t.depth),Lt)if(D.layerUpdates.size>0){let bt=vh(_t.width,_t.height,D.format,D.type);for(let re of D.layerUpdates){let Ht=_t.data.subarray(re*bt/_t.data.BYTES_PER_ELEMENT,(re+1)*bt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,_t.width,_t.height,1,Et,Bt,Ht)}D.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Et,Bt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,_t.width,_t.height,_t.depth,0,Et,Bt,_t.data);else if(D.isData3DTexture)Tt?(It&&e.texStorage3D(i.TEXTURE_3D,Kt,Q,_t.width,_t.height,_t.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Et,Bt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Q,_t.width,_t.height,_t.depth,0,Et,Bt,_t.data);else if(D.isFramebufferTexture){if(It)if(Tt)e.texStorage2D(i.TEXTURE_2D,Kt,Q,_t.width,_t.height);else{let bt=_t.width,re=_t.height;for(let Ht=0;Ht<Kt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,Q,bt,re,0,Et,Bt,null),bt>>=1,re>>=1}}else if(D.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let bt=i.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),_t.hasAttribute("drawable")||_t.setAttribute("drawable",""),_t.parentNode!==bt){bt.appendChild(_t),d.add(D),bt.onpaint=ae=>{let Xe=ae.changedElements;for(let Xn of d)Xe.includes(Xn.image)&&(Xn.needsUpdate=!0)},bt.requestPaint();return}let re;try{re=bt.getElementImageDefaultSize(_t)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;bt.requestPaint();return}let Ht=Math.ceil(re.width),Nt=Math.ceil(re.height);if(Ht===0||Nt===0)return;(It||X.__width!==Ht||X.__height!==Nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,Nt,0,i.RGBA,i.UNSIGNED_BYTE,null),X.__width=Ht,X.__height=Nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,_t,{width:Ht,height:Nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(Tt&&It){let bt=jt(St[0]);e.texStorage2D(i.TEXTURE_2D,Kt,Q,bt.width,bt.height)}for(let bt=0,re=St.length;bt<re;bt++)pt=St[bt],Tt?Lt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Et,Bt,pt):e.texImage2D(i.TEXTURE_2D,bt,Q,Et,Bt,pt);D.generateMipmaps=!1}else if(Tt){if(It){let bt=jt(_t);e.texStorage2D(i.TEXTURE_2D,Kt,Q,bt.width,bt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Bt,_t)}else e.texImage2D(i.TEXTURE_2D,0,Q,Et,Bt,_t);C(D)&&D.mipmapsAutoUpdate===!0&&R(Mt),Ct.__version=At.version,D.onUpdate&&D.onUpdate(D)}X.__version=D.version}function K(X,D,at){if(D.image.length!==6)return;let Mt=P(X,D),xt=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+at);let At=n.get(xt);if(xt.version!==At.__version||Mt===!0){e.activeTexture(i.TEXTURE0+at);let Ct=fe.getPrimaries(fe.workingColorSpace),mt=D.colorSpace===ii?null:fe.getPrimaries(D.colorSpace),_t=D.colorSpace===ii||Ct===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Et=D.isCompressedTexture||D.image[0].isCompressedTexture,Bt=D.image[0]&&D.image[0].isDataTexture,Q=[];for(let Nt=0;Nt<6;Nt++)!Et&&!Bt?Q[Nt]=T(D.image[Nt],!0,s.maxCubemapSize):Q[Nt]=Bt?D.image[Nt].image:D.image[Nt],Q[Nt]=Jt(D,Q[Nt]);let pt=Q[0],St=r.convert(D.format,D.colorSpace),Tt=r.convert(D.type),It=A(D.internalFormat,St,Tt,D.normalized,D.colorSpace),Lt=D.isVideoTexture!==!0,Kt=At.__version===void 0||Mt===!0,bt=xt.dataReady,re=w(D,pt);S(i.TEXTURE_CUBE_MAP,D);let Ht;if(D.isDepthTexture){if(It=x(D.format===mi,D.type),Kt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,pt.width,pt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,pt.width,pt.height,0,St,Tt,null)}else if(Et){Lt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,re,It,pt.width,pt.height);for(let Nt=0;Nt<6;Nt++){Ht=Q[Nt].mipmaps;for(let ae=0;ae<Ht.length;ae++){let Xe=Ht[ae];D.format!==ni?St!==null?Lt?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae,0,0,Xe.width,Xe.height,St,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae,It,Xe.width,Xe.height,0,Xe.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae,0,0,Xe.width,Xe.height,St,Tt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae,It,Xe.width,Xe.height,0,St,Tt,Xe.data)}}}else{if(Ht=D.mipmaps,Lt&&Kt){Ht.length>0&&re++;let Nt=jt(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,re,It,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(Bt){Lt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Q[Nt].width,Q[Nt].height,St,Tt,Q[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,Q[Nt].width,Q[Nt].height,0,St,Tt,Q[Nt].data);for(let ae=0;ae<Ht.length;ae++){let Xn=Ht[ae].image[Nt].image;Lt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae+1,0,0,Xn.width,Xn.height,St,Tt,Xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae+1,It,Xn.width,Xn.height,0,St,Tt,Xn.data)}}else{Lt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,St,Tt,Q[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,It,St,Tt,Q[Nt]);for(let ae=0;ae<Ht.length;ae++){let Xe=Ht[ae];Lt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae+1,0,0,St,Tt,Xe.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ae+1,It,St,Tt,Xe.image[Nt])}}}C(D)&&D.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),At.__version=xt.version,D.onUpdate&&D.onUpdate(D)}X.__version=D.version}function nt(X,D,at,Mt,xt,At){let Ct=r.convert(at.format,at.colorSpace),mt=r.convert(at.type),_t=A(at.internalFormat,Ct,mt,at.normalized,at.colorSpace),Et=n.get(D),Bt=n.get(at);if(Bt.__renderTarget=D,!Et.__hasExternalTextures){let Q=Math.max(1,D.width>>At),pt=Math.max(1,D.height>>At);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,At,_t,Q,pt,D.depth,0,Ct,mt,null):e.texImage2D(xt,At,_t,Q,pt,0,Ct,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,X),wt(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,xt,Bt.__webglTexture,0,me(D)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,xt,Bt.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(X,D,at){if(i.bindRenderbuffer(i.RENDERBUFFER,X),D.depthBuffer){let Mt=D.depthTexture,xt=Mt&&Mt.isDepthTexture?Mt.type:null,At=x(D.stencilBuffer,xt),Ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(D),At,D.width,D.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(D),At,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,At,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,X)}else{let Mt=D.textures;for(let xt=0;xt<Mt.length;xt++){let At=Mt[xt],Ct=r.convert(At.format,At.colorSpace),mt=r.convert(At.type),_t=A(At.internalFormat,Ct,mt,At.normalized,At.colorSpace);wt(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(D),_t,D.width,D.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(D),_t,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,_t,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(X,D,at){let Mt=D.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,X),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(D.depthTexture);xt.__renderTarget=D;let At=Mt?D.depthTexture.image[0]:D.depthTexture.image;(!xt.__webglTexture||At.width!==D.width||At.height!==D.height)&&(At.width=D.width,At.height=D.height,D.depthTexture.needsUpdate=!0),Mt?N(D.depthTexture,0):G(D.depthTexture,0);let Ct=xt.__webglTexture,mt=me(D),_t=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,Et=D.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===ui)wt(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,_t,Ct,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Et,_t,Ct,0);else if(D.depthTexture.format===mi)wt(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,_t,Ct,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Et,_t,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(X){let D=n.get(X),at=X.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==X.depthTexture){let Mt=X.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),Mt){let xt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,Mt.removeEventListener("dispose",xt)};Mt.addEventListener("dispose",xt),D.__depthDisposeCallback=xt}D.__boundDepthTexture=Mt}if(X.depthTexture&&!D.__autoAllocateDepthBuffer)if(at)for(let Mt=0;Mt<6;Mt++)gt(D.__webglFramebuffer[Mt],X,Mt);else X.texture.mipmaps.length>0?gt(D.__webglFramebuffer[0],X,0):gt(D.__webglFramebuffer,X,0);else if(at){D.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[Mt]),D.__webglDepthbuffer[Mt]===void 0)D.__webglDepthbuffer[Mt]=i.createRenderbuffer(),ut(D.__webglDepthbuffer[Mt],X,!1);else{let xt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=D.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,At)}}else if(X.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),ut(D.__webglDepthbuffer,X,!1);else{let xt=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(X,D,at){let Mt=n.get(X);D!==void 0&&nt(Mt.__webglFramebuffer,X,X.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&dt(X)}function Wt(X){let D=X.texture,at=n.get(X),Mt=n.get(D);X.addEventListener("dispose",j),k(X);let xt=X.textures,At=X.isWebGLCubeRenderTarget===!0,Ct=xt.length>1;if(Ct||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=D.version,o.memory.textures++),At){at.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(D.mipmaps.length>0){at.__webglFramebuffer[mt]=[];for(let _t=0;_t<D.mipmaps.length;_t++)at.__webglFramebuffer[mt][_t]=i.createFramebuffer()}else at.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(D.mipmaps.length>0){at.__webglFramebuffer=[];for(let mt=0;mt<D.mipmaps.length;mt++)at.__webglFramebuffer[mt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let mt=0,_t=xt.length;mt<_t;mt++){let Et=n.get(xt[mt]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(X.samples>0&&wt(X)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let mt=0;mt<xt.length;mt++){let _t=xt[mt];at.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[mt]);let Et=r.convert(_t.format,_t.colorSpace),Bt=r.convert(_t.type),Q=A(_t.internalFormat,Et,Bt,_t.normalized,_t.colorSpace,X.isXRRenderTarget===!0),pt=me(X);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Q,X.width,X.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,at.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),X.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(at.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),S(i.TEXTURE_CUBE_MAP,D);for(let mt=0;mt<6;mt++)if(D.mipmaps.length>0)for(let _t=0;_t<D.mipmaps.length;_t++)nt(at.__webglFramebuffer[mt][_t],X,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,_t);else nt(at.__webglFramebuffer[mt],X,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);C(D)?R(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let mt=0,_t=xt.length;mt<_t;mt++){let Et=xt[mt],Bt=n.get(Et),Q=i.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(Q=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,Bt.__webglTexture),S(Q,Et),nt(at.__webglFramebuffer,X,Et,i.COLOR_ATTACHMENT0+mt,Q,0),C(Et)&&R(Q)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(mt=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Mt.__webglTexture),S(mt,D),D.mipmaps.length>0)for(let _t=0;_t<D.mipmaps.length;_t++)nt(at.__webglFramebuffer[_t],X,D,i.COLOR_ATTACHMENT0,mt,_t);else nt(at.__webglFramebuffer,X,D,i.COLOR_ATTACHMENT0,mt,0);C(D)?R(mt):D.mipmaps.length>0&&i.texParameteri(mt,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}X.depthBuffer&&dt(X)}function et(X){let D=X.textures;for(let at=0,Mt=D.length;at<Mt;at++){let xt=D[at];if(C(xt)&&xt.mipmapsAutoUpdate===!0){let At=b(X),Ct=n.get(xt).__webglTexture;e.bindTexture(At,Ct),R(At),e.unbindTexture()}}}let Ne=[];function se(X){if(X.samples>0){if(wt(X)===!1){let D=X.textures,at=X.width,Mt=X.height,xt=i.COLOR_BUFFER_BIT,At=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(X),mt=D.length>1;if(mt)for(let Et=0;Et<D.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),X.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Et=0;Et<D.length;Et++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Et]);let Bt=n.get(D[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,at,Mt,0,0,at,Mt,xt,i.NEAREST),l===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+Et),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&Ne.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Et=0;Et<D.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Et]);let Bt=n.get(D[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&l){let D=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function me(X){return Math.min(s.maxSamples,X.samples)}function wt(X){let D=n.get(X);return X.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ge(X){let D=o.render.frame;h.get(X)!==D&&(h.set(X,D),X.update())}function Jt(X,D){let at=X.colorSpace,Mt=X.format,xt=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||at!==kr&&at!==ii&&(fe.getTransfer(at)===Me?(Mt!==ni||xt!==Cn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",at)),D}function jt(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(c.width=X.naturalWidth||X.width,c.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(c.width=X.displayWidth,c.height=X.displayHeight):(c.width=X.width,c.height=X.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=q,this.getTextureUnits=U,this.setTextureUnits=V,this.setTexture2D=G,this.setTexture2DArray=y,this.setTexture3D=I,this.setTextureCube=N,this.rebindTextures=Ft,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=wt,this.dispose=ot}function sx(i,t){function e(n,s=ii){let r,o=fe.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===je)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===ni)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===nl)return i.RED;if(n===il)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===wo||n===Ao||n===Eo||n===Co)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===al||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===Ro||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ro)return r.COMPRESSED_RG11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===_l||n===xl||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===Tl||n===wl||n===Al||n===El||n===Cl||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Il||n===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Dl||n===Po||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var rx=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new to(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:rx,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Rh,_={},T=e.getContextAttributes(),C=null,R=null,b=[],A=[],x=new vt,w=null,k=null,z=new mn;z.viewport=new Ae;let $=new mn;$.viewport=new Ae;let j=[z,$],J=new $a,tt=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let G=b[E];return G===void 0&&(G=new Ks,b[E]=G),G.getTargetRaySpace()},this.getControllerGrip=function(E){let G=b[E];return G===void 0&&(G=new Ks,b[E]=G),G.getGripSpace()},this.getHand=function(E){let G=b[E];return G===void 0&&(G=new Ks,b[E]=G),G.getHandSpace()};function st(E){let G=A.indexOf(E.inputSource);if(G===-1)return;let y=b[G];y!==void 0&&(y.update(E.inputSource,E.frame,c||o),y.dispatchEvent({type:E.type,data:E.inputSource}))}function rt(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",ht);for(let E=0;E<b.length;E++){let G=A[E];G!==null&&(A[E]=null,b[E].disconnect(G))}tt=null,ot=null,m.reset();for(let E in _)delete _[E];if(t.setRenderTarget(C),f=null,u=null,d=null,s=null,R=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),k!==null){let E=k.camera;E.fov=k.fov,E.zoom=k.zoom,E.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(E){c=E},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",ht),T.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let y=null,I=null,N=null;T.depth&&(N=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,y=T.stencil?mi:ui,I=T.stencil?Ms:ei);let L={colorFormat:e.RGBA8,depthFormat:N,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(L),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),R=new He(u.textureWidth,u.textureHeight,{format:ni,type:Cn,depthTexture:new Ci(u.textureWidth,u.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,y),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let y={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),R=new He(f.framebufferWidth,f.framebufferHeight,{format:ni,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ht(E){for(let G=0;G<E.removed.length;G++){let y=E.removed[G],I=A.indexOf(y);I>=0&&(A[I]=null,b[I].disconnect(y))}for(let G=0;G<E.added.length;G++){let y=E.added[G],I=A.indexOf(y);if(I===-1){for(let L=0;L<b.length;L++)if(L>=A.length){A.push(y),I=L;break}else if(A[L]===null){A[L]=y,I=L;break}if(I===-1)break}let N=b[I];N&&N.connect(y)}}function H(E,G){G===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(G.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let G=E.near,y=E.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(y=m.depthFar)),J.near=$.near=z.near=G,J.far=$.far=z.far=y,(tt!==J.near||ot!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),tt=J.near,ot=J.far),J.layers.mask=E.layers.mask|6,z.layers.mask=J.layers.mask&-5,$.layers.mask=J.layers.mask&-3;let I=E.parent,N=J.cameras;H(J,I);for(let L=0;L<N.length;L++)H(N[L],I);J.projectionMatrix.copy(z.projectionMatrix),J.projectionMatrixInverse.copy(z.projectionMatrixInverse),k===null&&E.isPerspectiveCamera&&(k={camera:E,fov:E.fov,zoom:E.zoom}),q(E,J,I)};function q(E,G,y){y===null?E.matrix.copy(G.matrixWorld):(E.matrix.copy(y.matrixWorld),E.matrix.invert(),E.matrix.multiply(G.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(G.projectionMatrix),E.projectionMatrixInverse.copy(G.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=Ra*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(E){l=E,u!==null&&(u.fixedFoveation=E),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=E)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(J)},this.getCameraTexture=function(E){return _[E]};let U=null;function V(E,G){if(h=G.getViewerPose(c||o),p=G,h!==null){let y=h.views;f!==null&&(t.setRenderTargetFramebuffer(R,f.framebuffer),t.setRenderTarget(R));let I=!1;y.length!==J.cameras.length&&(J.cameras.length=0,I=!0);for(let g=0;g<y.length;g++){let S=y[g],P=null;if(f!==null)P=f.getViewport(S);else{let O=d.getViewSubImage(u,S);P=O.viewport,g===0&&(t.setRenderTargetTextures(R,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(R))}let M=j[g];M===void 0&&(M=new mn,M.layers.enable(g),M.viewport=new Ae,j[g]=M),M.matrix.fromArray(S.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.projectionMatrix.fromArray(S.projectionMatrix),M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),M.viewport.set(P.x,P.y,P.width,P.height),g===0&&(J.matrix.copy(M.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),I===!0&&J.cameras.push(M)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let g=d.getDepthInformation(y[0]);g&&g.isValid&&g.texture&&m.init(g,s.renderState)}if(N&&N.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let g=0;g<y.length;g++){let S=y[g].camera;if(S){let P=_[S];P||(P=new to,_[S]=P);let M=d.getCameraImage(S);P.sourceTexture=M}}}}for(let y=0;y<b.length;y++){let I=A[y],N=b[y];I!==null&&N!==void 0&&N.update(I,G,c||o)}U&&U(E,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),p=null}let Z=new r0;Z.setAnimationLoop(V),this.setAnimationLoop=function(E){U=E},this.dispose=function(){}}},ax=new ge,m0=new ee;m0.set(-1,0,0,0,1,0,0,0,1);function lx(i,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,gh(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,T,C,R){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),u(m,_),_.isMeshPhysicalMaterial&&f(m,_,R)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),v(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,T,C):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===ln&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===ln&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let T=t.get(_),C=T.envMap,R=T.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(R)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(m0),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,T,C){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*T,m.scale.value=C*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,T){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ln&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function v(m,_){let T=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cx(i,t,e,n){let s={},r={};function o(T,C){let R=C.program;n.uniformBlockBinding(T,R,s[T.id])}function a(T,C){let R=s[T.id];R===void 0&&(p(T),R=l(T),s[T.id]=R,T.addEventListener("dispose",m));let b=C.program;n.updateUBOMapping(T,b);let A=t.render.frame;r[T.id]!==A&&(c(T),r[T.id]=A)}function l(T){let C=i.createBuffer(),R=T.__size,b=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,R,b),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(T){let C=s[T.id],R=T.uniforms,b=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let A=0,x=R.length;A<x;A++){let w=R[A];if(Array.isArray(w))for(let k=0,z=w.length;k<z;k++)h(w[k],A,k,b);else h(w,A,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,C,R,b){if(u(T,C,R,b)===!0){let A=T.__offset,x=T.value;if(Array.isArray(x)){let w=0;for(let k=0;k<x.length;k++){let z=x[k],$=v(z,!0);d(z,T.__data,w),w+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,T.__data)}}function d(T,C,R){typeof T=="number"||typeof T=="boolean"?C[R]=T:T.isMatrix3?(C[R]=T.elements[0],C[R+1]=T.elements[1],C[R+2]=T.elements[2],C[R+3]=0,C[R+4]=T.elements[3],C[R+5]=T.elements[4],C[R+6]=T.elements[5],C[R+7]=0,C[R+8]=T.elements[6],C[R+9]=T.elements[7],C[R+10]=T.elements[8],C[R+11]=0):ArrayBuffer.isView(T)?C.set(T.subarray(0,C.length-R),R):T.toArray(C,R)}function u(T,C,R,b){let A=T.value,x=C+"_"+R;if(Array.isArray(A)){b[x]===void 0&&(b[x]=[]);let w=b[x],k=!1;for(let z=0;z<A.length;z++)f(A[z],w,z)===!0&&(k=!0);return k}return f(A,b,x)}function f(T,C,R){if(C[R]===void 0)return typeof T=="number"||typeof T=="boolean"?C[R]=T:ArrayBuffer.isView(T)?C[R]=T.slice():C[R]=T.clone(),!0;{let b=C[R];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return C[R]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(b.equals(T)===!1)return b.copy(T),!0}}return!1}function p(T){let C=T.uniforms,R=0,b=16;for(let x=0,w=C.length;x<w;x++){let k=Array.isArray(C[x])?C[x]:[C[x]];for(let z=0,$=k.length;z<$;z++){let j=k[z],J=Array.isArray(j.value)?j.value:[j.value],tt=Array.isArray(C[x])||Array.isArray(j.value),ot=R;for(let rt=0,ht=J.length;rt<ht;rt++){let H=J[rt],q=v(H,tt),U=R%b,V=U%q.boundary,Z=U+V;R+=V,Z!==0&&b-Z<q.storage&&(R+=b-Z),rt===0&&(ot=R),R+=q.storage}let st=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new st((R-ot)/Float32Array.BYTES_PER_ELEMENT),j.__offset=ot}}let A=R%b;return A>0&&(R+=b-A),T.__size=R,T.__cache={},this}function v(T,C){let R={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(R.boundary=4,R.storage=4):T.isVector2?(R.boundary=8,R.storage=8):T.isVector3||T.isColor?(R.boundary=16,R.storage=12):T.isVector4?(R.boundary=16,R.storage=16):T.isMatrix3?(R.boundary=16,R.storage=48):T.isMatrix4?(R.boundary=16,R.storage=64):T.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(R.boundary=16,R.storage=T.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",T),C===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function m(T){let C=T.target;C.removeEventListener("dispose",m),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function _(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:o,update:a,dispose:_}}var hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function ux(){return gi===null&&(gi=new Kr(hx,16,16,Qi,je),gi.name="DFG_LUT",gi.minFilter=Sn,gi.magFilter=Sn,gi.wrapS=ci,gi.wrapT=ci,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Hl=class{constructor(t={}){let{canvas:e=Tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Cn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=f,m=new Set([rl,sl,il]),_=new Set([Cn,ei,ur,Ms,tl,el]),T=new Uint32Array(4),C=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,A=null,x=[],w=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,$=!1,j=null,J=null,tt=null,ot=null;this._outputColorSpace=Ie;let st=0,rt=0,ht=null,H=-1,q=null,U=new Ae,V=new Ae,Z=null,E=new Yt(0),G=0,y=e.width,I=e.height,N=1,L=null,B=null,g=new Ae(0,0,y,I),S=new Ae(0,0,y,I),P=!1,M=new qi,O=new Na,W=!1,K=!1,nt=new ge,ut=new Y,gt=new Ae,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function Wt(){return ht===null?N:1}let et=n;function Ne(F,it){return e.getContext(F,it)}let se,me,wt,Ge,Jt,jt,X,D,at,Mt,xt,At,Ct,mt,_t,Et,Bt,Q,pt,St,Tt,It,Lt;try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",re,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),et===null){let it="webgl2";if(et=Ne(it,F),et===null)throw Ne(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(F){throw e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),Zt("WebGLRenderer: "+F.message),F}function Kt(){se=new S1(et),se.init(),Tt=new sx(et,se),me=new u1(et,se,t,Tt),wt=new nx(et,se),me.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),J=et.createFramebuffer(),tt=et.createFramebuffer(),ot=et.createFramebuffer(),Ge=new w1(et),Jt=new k_,jt=new ix(et,se,wt,Jt,me,Tt,Ge),X=new M1(z),D=new Tp(et),It=new c1(et,D),at=new b1(et,D,Ge,It),Mt=new E1(et,at,D,It,Ge),Q=new A1(et,me,jt),_t=new f1(Jt),xt=new V_(z,X,se,me,It,_t),At=new lx(z,Jt),Ct=new W_,mt=new K_(se),Bt=new l1(z,X,wt,Mt,p,l),Et=new ex(z,Mt,me),Lt=new cx(et,Ge,me,wt),pt=new h1(et,se,Ge),St=new T1(et,se,Ge),Ge.programs=xt.programs,z.capabilities=me,z.extensions=se,z.properties=Jt,z.renderLists=Ct,z.shadowMap=Et,z.state=wt,z.info=Ge}v!==Cn&&(k=new R1(v,e.width,e.height,a,s,r));let bt=new Ph(z,et);this.xr=bt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let F=se.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=se.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(F){F===void 0||F===N||(N=F,this.setSize(y,I,!1))},this.getSize=function(F){return F.set(y,I)},this.setSize=function(F,it,ft=!0){if(bt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}y=F,I=it,e.width=Math.floor(F*N),e.height=Math.floor(it*N),ft===!0&&(e.style.width=F+"px",e.style.height=it+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,F,it)},this.getDrawingBufferSize=function(F){return F.set(y*N,I*N).floor()},this.setDrawingBufferSize=function(F,it,ft){y=F,I=it,N=ft,e.width=Math.floor(F*ft),e.height=Math.floor(it*ft),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,F,it)},this.setEffects=function(F){if(v===Cn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let it=0;it<F.length;it++)if(F[it].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(U)},this.getViewport=function(F){return F.copy(g)},this.setViewport=function(F,it,ft,lt){F.isVector4?g.set(F.x,F.y,F.z,F.w):g.set(F,it,ft,lt),wt.viewport(U.copy(g).multiplyScalar(Wt()).round())},this.getScissor=function(F){return F.copy(S)},this.setScissor=function(F,it,ft,lt){F.isVector4?S.set(F.x,F.y,F.z,F.w):S.set(F,it,ft,lt),wt.scissor(V.copy(S).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return P},this.setScissorTest=function(F){wt.setScissorTest(P=F)},this.setOpaqueSort=function(F){L=F},this.setTransparentSort=function(F){B=F},this.getClearColor=function(F){return F.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(F=!0,it=!0,ft=!0){let lt=0;if(F){let ct=!1;if(ht!==null){let Rt=ht.texture.format;ct=m.has(Rt)}if(ct){let Rt=ht.texture.type,zt=_.has(Rt),Pt=Bt.getClearColor(),Ut=Bt.getClearAlpha(),qt=Pt.r,Qt=Pt.g,de=Pt.b;zt?(T[0]=qt,T[1]=Qt,T[2]=de,T[3]=Ut,et.clearBufferuiv(et.COLOR,0,T)):(C[0]=qt,C[1]=Qt,C[2]=de,C[3]=Ut,et.clearBufferiv(et.COLOR,0,C))}else lt|=et.COLOR_BUFFER_BIT}it&&(lt|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(lt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&et.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),j=F},this.dispose=function(){e.removeEventListener("webglcontextlost",re,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),k!==null&&k.dispose(),Bt.dispose(),Ct.dispose(),mt.dispose(),jt.dispose(),Jt.dispose(),X.dispose(),Mt.dispose(),at.dispose(),It.dispose(),Lt.dispose(),xt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Kh),bt.removeEventListener("sessionend",$h),os.stop()};function re(F){F.preventDefault(),Xr("WebGLRenderer: Context Lost."),$=!0}function Ht(){Xr("WebGLRenderer: Context Restored."),$=!1;let F=Ge.autoReset,it=Et.enabled,ft=Et.autoUpdate,lt=Et.needsUpdate,ct=Et.type;Kt(),Ge.autoReset=F,Et.enabled=it,Et.autoUpdate=ft,Et.needsUpdate=lt,Et.type=ct}function Nt(F){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ae(F){let it=F.target;it.removeEventListener("dispose",ae),Xe(it)}function Xe(F){Xn(F),Jt.remove(F)}function Xn(F){let it=Jt.get(F).programs;it!==void 0&&(it.forEach(function(ft){xt.releaseProgram(ft)}),(F.isShaderMaterial||F.isNodeMaterial)&&xt.releaseShaderCache(F))}this.renderBufferDirect=function(F,it,ft,lt,ct,Rt){it===null&&(it=dt);let zt=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,Pt=sd(F,it,ft,lt,ct);wt.setMaterial(lt,zt);let Ut=ft.index,qt=1;if(lt.wireframe===!0){if(Ut=at.getWireframeAttribute(ft),Ut===void 0)return;qt=2}let Qt=ft.drawRange,de=ft.attributes.position,Vt=Qt.start*qt,ue=(Qt.start+Qt.count)*qt;Rt!==null&&(Vt=Math.max(Vt,Rt.start*qt),ue=Math.min(ue,(Rt.start+Rt.count)*qt)),Ut!==null?(Vt=Math.max(Vt,0),ue=Math.min(ue,Ut.count)):de!=null&&(Vt=Math.max(Vt,0),ue=Math.min(ue,de.count));let Ve=ue-Vt;if(Ve<0||Ve===1/0)return;It.setup(ct,lt,Pt,ft,Ut);let Ce,we=pt;if(Ut!==null&&(Ce=D.get(Ut),we=St,we.setIndex(Ce)),ct.isMesh)lt.wireframe===!0?(wt.setLineWidth(lt.wireframeLinewidth*Wt()),we.setMode(et.LINES)):we.setMode(et.TRIANGLES);else if(ct.isLine){let un=lt.linewidth;un===void 0&&(un=1),wt.setLineWidth(un*Wt()),ct.isLineSegments?we.setMode(et.LINES):ct.isLineLoop?we.setMode(et.LINE_LOOP):we.setMode(et.LINE_STRIP)}else ct.isPoints?we.setMode(et.POINTS):ct.isSprite&&we.setMode(et.TRIANGLES);if(ct.isBatchedMesh)if(se.get("WEBGL_multi_draw"))we.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let un=ct._multiDrawStarts,Gt=ct._multiDrawCounts,yn=ct._multiDrawCount,be=Ut?D.get(Ut).bytesPerElement:1,as=Jt.get(lt).currentProgram.getUniforms();for(let fn=0;fn<yn;fn++)as.setValue(et,"_gl_DrawID",fn),we.render(un[fn]/be,Gt[fn])}else if(ct.isInstancedMesh)we.renderInstances(Vt,Ve,ct.count);else if(ft.isInstancedBufferGeometry){let un=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Gt=Math.min(ft.instanceCount,un);we.renderInstances(Vt,Ve,Gt)}else we.render(Vt,Ve)};function Jh(F,it,ft,lt){j!==null&&F.isNodeMaterial&&j.setObject(lt,F),W===!0&&_t.setState(F,ft,!1),F.transparent===!0&&F.side===Se&&F.forceSinglePass===!1?(F.side=ln,F.needsUpdate=!0,Cr(F,it,lt),F.side=Vn,F.needsUpdate=!0,Cr(F,it,lt),F.side=Se):Cr(F,it,lt)}this.compile=function(F,it,ft=null){ft===null&&(ft=F),j!==null&&j.renderStart(F,it,ft),A=mt.get(ft),A.init(it),w.push(A),ft.traverseVisible(function(ct){ct.isLight&&ct.layers.test(it.layers)&&(A.pushLight(ct),ct.castShadow&&A.pushShadow(ct))}),F!==ft&&F.traverseVisible(function(ct){ct.isLight&&ct.layers.test(it.layers)&&(A.pushLight(ct),ct.castShadow&&A.pushShadow(ct))}),A.setupLights(),j!==null&&j.updateLights(A.state.lightsArray),K=this.localClippingEnabled,W=_t.init(this.clippingPlanes,K),W===!0&&_t.setGlobalState(this.clippingPlanes,it),j!==null&&Et.render(A.state.shadowsArray,ft,it);let lt=new Set;return F.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Rt=ct.material;if(Rt)if(Array.isArray(Rt))for(let zt=0;zt<Rt.length;zt++){let Pt=Rt[zt];Jh(Pt,ft,it,ct),lt.add(Pt)}else Jh(Rt,ft,it,ct),lt.add(Rt)}),A=w.pop(),j!==null&&j.renderEnd(),lt},this.compileAsync=function(F,it,ft=null){let lt=this.compile(F,it,ft);return new Promise(ct=>{function Rt(){if(lt.forEach(function(zt){let Ut=Jt.get(zt).currentProgram;(Ut===void 0||Ut.isReady())&&lt.delete(zt)}),lt.size===0){ct(F);return}setTimeout(Rt,10)}se.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let lc=null;function nd(F){lc&&lc(F)}function Kh(){os.stop()}function $h(){os.start()}let os=new r0;os.setAnimationLoop(nd),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(F){lc=F,bt.setAnimationLoop(F),F===null?os.stop():os.start()},bt.addEventListener("sessionstart",Kh),bt.addEventListener("sessionend",$h),this.render=function(F,it){if(it!==void 0&&it.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;j!==null&&j.renderStart(F,it);let ft=bt.enabled===!0&&bt.isPresenting===!0,lt=k!==null&&(ht===null||ft)&&k.begin(z,ht);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(it),it=bt.getCamera()),F.isScene===!0&&F.onBeforeRender(z,F,it,ht),A=mt.get(F,w.length),A.init(it),A.state.textureUnits=jt.getTextureUnits(),w.push(A),nt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?O.setFromArrayCamera(it):M.setFromProjectionMatrix(nt,Bn,it.reversedDepth),K=this.localClippingEnabled,W=_t.init(this.clippingPlanes,K),b=Ct.get(F,x.length),b.init(),x.push(b),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let zt=z.xr.getDepthSensingMesh();zt!==null&&cc(zt,it,-1/0,z.sortObjects)}cc(F,it,0,z.sortObjects),b.finish(),j!==null&&j.updateLights(A.state.lightsArray),z.sortObjects===!0&&b.sort(L,B),Ft=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Ft&&Bt.addToRenderList(b,F),this.info.autoReset===!0&&this.info.reset(),W===!0&&_t.beginShadows();let ct=A.state.shadowsArray;if(Et.render(ct,F,it),W===!0&&_t.endShadows(),(lt&&k.hasRenderPass())===!1){let zt=b.opaque,Pt=b.transmissive;if(A.setupLights(),it.isArrayCamera){let Ut=it.cameras;if(Pt.length>0)for(let qt=0,Qt=Ut.length;qt<Qt;qt++){let de=Ut[qt];jh(zt,Pt,F,de)}Ft&&Bt.render(F);for(let qt=0,Qt=Ut.length;qt<Qt;qt++){let de=Ut[qt];Qh(b,F,de,de.viewport)}}else Pt.length>0&&jh(zt,Pt,F,it),Ft&&Bt.render(F),Qh(b,F,it)}ht!==null&&rt===0&&(jt.updateMultisampleRenderTarget(ht),jt.updateRenderTargetMipmap(ht)),lt&&k.end(z),F.isScene===!0&&F.onAfterRender(z,F,it),It.resetDefaultState(),H=-1,q=null,w.pop(),w.length>0?(A=w[w.length-1],jt.setTextureUnits(A.state.textureUnits),W===!0&&_t.setGlobalState(z.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,j!==null&&j.renderEnd()};function cc(F,it,ft,lt){if(F.visible===!1)return;if(F.layers.test(it.layers)){if(F.isGroup)ft=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(it);else if(F.isLight)A.pushLight(F),F.castShadow&&A.pushShadow(F);else if(F.isSprite){let zt=it.isArrayCamera?O:M;if(!F.frustumCulled||F.intersectsFrustum(zt)){lt&&gt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(nt);let Pt=Mt.update(F),Ut=F.material;Ut.visible&&b.push(F,Pt,Ut,ft,gt.z,null,it)}}else if(F.isMesh||F.isLine||F.isPoints){let zt=it.isArrayCamera?O:M;if(!F.frustumCulled||F.intersectsFrustum(zt)){let Pt=Mt.update(F),Ut=F.material;if(lt&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),gt.copy(F.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),gt.copy(Pt.boundingSphere.center)),gt.applyMatrix4(F.matrixWorld).applyMatrix4(nt)),Array.isArray(Ut)){let qt=Pt.groups;for(let Qt=0,de=qt.length;Qt<de;Qt++){let Vt=qt[Qt],ue=Ut[Vt.materialIndex];ue&&ue.visible&&b.push(F,Pt,ue,ft,gt.z,Vt,it)}}else Ut.visible&&b.push(F,Pt,Ut,ft,gt.z,null,it)}}}let Rt=F.children;for(let zt=0,Pt=Rt.length;zt<Pt;zt++)cc(Rt[zt],it,ft,lt)}function Qh(F,it,ft,lt){let{opaque:ct,transmissive:Rt,transparent:zt}=F;A.setupLightsView(ft),W===!0&&_t.setGlobalState(z.clippingPlanes,ft),lt&&wt.viewport(U.copy(lt)),ct.length>0&&zo(ct,it,ft),Rt.length>0&&zo(Rt,it,ft),zt.length>0&&zo(zt,it,ft),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function jh(F,it,ft,lt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[lt.id]===void 0){let Vt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[lt.id]=new He(1,1,{generateMipmaps:!0,type:Vt?je:Cn,minFilter:ys,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Rt=A.state.transmissionRenderTarget[lt.id],zt=lt.viewport||U;Rt.setSize(zt.z*z.transmissionResolutionScale,zt.w*z.transmissionResolutionScale);let Pt=z.getRenderTarget(),Ut=z.getActiveCubeFace(),qt=z.getActiveMipmapLevel();z.setRenderTarget(Rt),z.getClearColor(E),G=z.getClearAlpha(),G<1&&z.setClearColor(16777215,.5),z.clear(),Ft&&Bt.render(ft);let Qt=z.toneMapping;z.toneMapping=pi;let de=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),A.setupLightsView(lt),W===!0&&_t.setGlobalState(z.clippingPlanes,lt),zo(F,ft,lt),jt.updateMultisampleRenderTarget(Rt),jt.updateRenderTargetMipmap(Rt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ue=0,Ve=it.length;ue<Ve;ue++){let Ce=it[ue],{object:we,geometry:un,material:Gt,group:yn}=Ce;if(Gt.side===Se&&we.layers.test(lt.layers)){let be=Gt.side;Gt.side=ln,Gt.needsUpdate=!0,tu(we,ft,lt,un,Gt,yn),Gt.side=be,Gt.needsUpdate=!0,Vt=!0}}Vt===!0&&(jt.updateMultisampleRenderTarget(Rt),jt.updateRenderTargetMipmap(Rt))}z.setRenderTarget(Pt,Ut,qt),z.setClearColor(E,G),de!==void 0&&(lt.viewport=de),z.toneMapping=Qt}function zo(F,it,ft){let lt=it.isScene===!0?it.overrideMaterial:null;for(let ct=0,Rt=F.length;ct<Rt;ct++){let zt=F[ct],{object:Pt,geometry:Ut,group:qt}=zt,Qt=zt.material;Qt.allowOverride===!0&&lt!==null&&(Qt=lt),Pt.layers.test(ft.layers)&&tu(Pt,it,ft,Ut,Qt,qt)}}function tu(F,it,ft,lt,ct,Rt){j!==null&&ct.isNodeMaterial&&j.setObject(F,ct),F.onBeforeRender(z,it,ft,lt,ct,Rt),F.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ct.onBeforeRender(z,it,ft,lt,F,Rt),ct.transparent===!0&&ct.side===Se&&ct.forceSinglePass===!1?(ct.side=ln,ct.needsUpdate=!0,z.renderBufferDirect(ft,it,lt,ct,F,Rt),ct.side=Vn,ct.needsUpdate=!0,z.renderBufferDirect(ft,it,lt,ct,F,Rt),ct.side=Se):z.renderBufferDirect(ft,it,lt,ct,F,Rt),F.onAfterRender(z,it,ft,lt,ct,Rt)}function eu(F){let it=0;for(let ft of F)ft.texture!==null&&it++;return it}function Cr(F,it,ft){it.isScene!==!0&&(it=dt);let lt=Jt.get(F),ct=A.state.lights,Rt=A.state.shadowsArray,zt=ct.state.version,Pt=xt.getParameters(F,ct.state,Rt,it,ft,A.state.lightProbeGridArray),Ut=xt.getProgramCacheKey(Pt),qt=lt.programs;lt.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?it.environment:null,lt.fog=it.fog;let Qt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;lt.envMap=X.get(F.envMap||lt.environment,Qt),lt.envMapRotation=lt.environment!==null&&F.envMap===null?it.environmentRotation:F.envMapRotation,qt===void 0&&(F.addEventListener("dispose",ae),qt=new Map,lt.programs=qt,lt.programVariants=new Map);let de=qt.get(Ut);if(de!==void 0){if(lt.currentProgram===de&&lt.lightsStateVersion===zt)return iu(F,Pt),de}else Pt.uniforms=xt.getUniforms(F),j!==null&&F.isNodeMaterial&&j.build(F,ft,Pt),F.onBeforeCompile(Pt,z),de=xt.acquireProgram(Pt,Ut),qt.set(Ut,de),lt.uniforms=Pt.uniforms;let Vt=lt.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Vt.clippingPlanes=_t.uniform),iu(F,Pt),lt.needsLights=od(F),lt.lightsStateVersion=zt,lt.needsLights&&(Vt.ambientLightColor.value=ct.state.ambient,Vt.sunLights.value=ct.state.sun,Vt.sunLightShadows.value=ct.state.sunShadow,Vt.directionalLights.value=ct.state.directional,Vt.directionalLightShadows.value=ct.state.directionalShadow,Vt.spotLights.value=ct.state.spot,Vt.spotLightShadows.value=ct.state.spotShadow,Vt.rectAreaLights.value=ct.state.rectArea,Vt.ltc_1.value=ct.state.rectAreaLTC1,Vt.ltc_2.value=ct.state.rectAreaLTC2,Vt.pointLights.value=ct.state.point,Vt.pointLightShadows.value=ct.state.pointShadow,Vt.hemisphereLights.value=ct.state.hemi,Vt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Vt.sunShadowCascade.value=ct.state.sunShadowCascade,Vt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Vt.spotLightMatrix.value=ct.state.spotLightMatrix,Vt.spotLightMap.value=ct.state.spotLightMap,Vt.pointShadowMatrix.value=ct.state.pointShadowMatrix),lt.numLightProbeGrids=eu(A.state.lightProbeGridArray),lt.currentProgram=de,lt.uniformsList=null,de}function id(F,it,ft,lt,ct){let Rt=Jt.get(F),zt=Rt.currentProgram.id+","+lt+","+ct,Pt=Rt.programVariants.get(zt);return Pt===void 0?(Pt=Cr(F,it,ft),Rt.programVariants.set(zt,Pt)):(Rt.currentProgram=Pt,Rt.uniformsList=null,Rt.outputColorSpace=lt,Rt.toneMapping=ct),Pt}function nu(F){if(F.uniformsList===null){let it=F.currentProgram.getUniforms();F.uniformsList=fr.seqWithValue(it.seq,F.uniforms)}return F.uniformsList}function iu(F,it){let ft=Jt.get(F);ft.outputColorSpace=it.outputColorSpace,ft.batching=it.batching,ft.batchingColor=it.batchingColor,ft.instancing=it.instancing,ft.instancingColor=it.instancingColor,ft.instancingMorph=it.instancingMorph,ft.skinning=it.skinning,ft.morphTargets=it.morphTargets,ft.morphNormals=it.morphNormals,ft.morphColors=it.morphColors,ft.morphTargetsCount=it.morphTargetsCount,ft.numClippingPlanes=it.numClippingPlanes,ft.numIntersection=it.numClipIntersection,ft.vertexAlphas=it.vertexAlphas,ft.vertexTangents=it.vertexTangents,ft.toneMapping=it.toneMapping}function sd(F,it,ft,lt,ct){it.isScene!==!0&&(it=dt),jt.resetTextureUnits();let Rt=it.fog,zt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?it.environment:null,Pt=ht===null?z.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:fe.workingColorSpace,Ut=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,qt=X.get(lt.envMap||zt,Ut),Qt=lt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,de=!!ft.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Vt=!!ft.morphAttributes.position,ue=!!ft.morphAttributes.normal,Ve=!!ft.morphAttributes.color,Ce=pi;lt.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Ce=z.toneMapping);let we=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,un=we!==void 0?we.length:0,Gt=Jt.get(lt),yn=A.state.lights;if(W===!0&&(K===!0||F!==q)){let Re=F===q&&lt.id===H;_t.setState(lt,F,Re)}let be=!1,as=!1;lt.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==yn.state.version||ct.isBatchedMesh&&Gt.batching===!1||!ct.isBatchedMesh&&Gt.batching===!0||ct.isBatchedMesh&&Gt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&Gt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&Gt.instancing===!1||!ct.isInstancedMesh&&Gt.instancing===!0||ct.isSkinnedMesh&&Gt.skinning===!1||!ct.isSkinnedMesh&&Gt.skinning===!0||ct.isInstancedMesh&&Gt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Gt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Gt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Gt.instancingMorph===!1&&ct.morphTexture!==null||Gt.envMap!==qt||lt.fog===!0&&Gt.fog!==Rt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==_t.numPlanes||Gt.numIntersection!==_t.numIntersection)||Gt.vertexAlphas!==Qt||Gt.vertexTangents!==de||Gt.morphTargets!==Vt||Gt.morphNormals!==ue||Gt.morphColors!==Ve||Gt.morphTargetsCount!==un||Gt.numLightProbeGrids!==eu(A.state.lightProbeGridArray)?be=!0:(Gt.outputColorSpace!==Pt||Gt.toneMapping!==Ce)&&(as=!0):(be=!0,Gt.__version=lt.version);let fn=Gt.currentProgram;(be===!0||as===!0)&&(fn=as===!0?id(lt,it,ct,Pt,Ce):Cr(lt,it,ct),j&&lt.isNodeMaterial&&j.onUpdateProgram(lt,fn,Gt));let Go=!1,zi=!1,ls=!1,xe=fn.getUniforms(),rn=Gt.uniforms;if(wt.useProgram(fn.program)&&(Go=!0,zi=!0,ls=!0),lt.id!==H&&(H=lt.id,zi=!0),Go||q!==F){wt.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),xe.setValue(et,"projectionMatrix",F.projectionMatrix),xe.setValue(et,"viewMatrix",F.matrixWorldInverse);let $e=xe.map.cameraPosition;$e!==void 0&&$e.setValue(et,ut.setFromMatrixPosition(F.matrixWorld)),me.logarithmicDepthBuffer&&xe.setValue(et,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&xe.setValue(et,"isOrthographic",F.isOrthographicCamera===!0),q!==F&&(q=F,zi=!0,ls=!0)}if(Gt.needsLights&&(yn.state.sunShadowMap.length>0&&xe.setValue(et,"sunShadowMap",yn.state.sunShadowMap,jt),yn.state.directionalShadowMap.length>0&&xe.setValue(et,"directionalShadowMap",yn.state.directionalShadowMap,jt),yn.state.spotShadowMap.length>0&&xe.setValue(et,"spotShadowMap",yn.state.spotShadowMap,jt),yn.state.pointShadowMap.length>0&&xe.setValue(et,"pointShadowMap",yn.state.pointShadowMap,jt)),ct.isSkinnedMesh){xe.setOptional(et,ct,"bindMatrix"),xe.setOptional(et,ct,"bindMatrixInverse");let Re=ct.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),xe.setValue(et,"boneTexture",Re.boneTexture,jt))}ct.isBatchedMesh&&(xe.setOptional(et,ct,"batchingTexture"),xe.setValue(et,"batchingTexture",ct._matricesTexture,jt),xe.setOptional(et,ct,"batchingIdTexture"),xe.setValue(et,"batchingIdTexture",ct._indirectTexture,jt),xe.setOptional(et,ct,"batchingColorTexture"),ct._colorsTexture!==null&&xe.setValue(et,"batchingColorTexture",ct._colorsTexture,jt));let qn=ft.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&Q.update(ct,ft,fn),(zi||Gt.receiveShadow!==ct.receiveShadow)&&(Gt.receiveShadow=ct.receiveShadow,xe.setValue(et,"receiveShadow",ct.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&it.environment!==null&&(rn.envMapIntensity.value=it.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=ux()),zi){if(xe.setValue(et,"toneMappingExposure",z.toneMappingExposure),Gt.needsLights&&rd(rn,ls),Rt&&lt.fog===!0&&At.refreshFogUniforms(rn,Rt),At.refreshMaterialUniforms(rn,lt,N,I,A.state.transmissionRenderTarget[F.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Re=R,$e=0;for(let oi of A.state.lightProbeGridArray)oi.texture!==null&&(Re.textures[$e]=oi.texture,Re.min[$e]=oi.boundingBox.min,Re.max[$e]=oi.boundingBox.max,Re.resolution[$e]=oi.resolution,Re.intensity[$e]=oi.intensity,$e++);for(let oi in Re)Re[oi].length=$e;rn.probesSH.value=Re.textures,rn.probesMin.value=Re.min,rn.probesMax.value=Re.max,rn.probesResolution.value=Re.resolution,rn.probesIntensity.value=Re.intensity}fr.upload(et,nu(Gt),rn,jt)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(fr.upload(et,nu(Gt),rn,jt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&xe.setValue(et,"center",ct.center),xe.setValue(et,"modelViewMatrix",ct.modelViewMatrix),xe.setValue(et,"normalMatrix",ct.normalMatrix),xe.setValue(et,"modelMatrix",ct.matrixWorld),lt.uniformsGroups!==void 0){let Re=lt.uniformsGroups;for(let $e=0,oi=Re.length;$e<oi;$e++){let ru=Re[$e];Lt.update(ru,fn),Lt.bind(ru,fn)}}return fn}function rd(F,it){F.ambientLightColor.needsUpdate=it,F.sunLights.needsUpdate=it,F.sunLightShadows.needsUpdate=it,F.directionalLights.needsUpdate=it,F.directionalLightShadows.needsUpdate=it,F.pointLights.needsUpdate=it,F.pointLightShadows.needsUpdate=it,F.spotLights.needsUpdate=it,F.spotLightShadows.needsUpdate=it,F.rectAreaLights.needsUpdate=it,F.hemisphereLights.needsUpdate=it}function od(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return rt},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(F,it,ft){let lt=Jt.get(F);lt.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Jt.get(F.texture).__webglTexture=it,Jt.get(F.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ft,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,it){let ft=Jt.get(F);ft.__webglFramebuffer=it,ft.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(F,it=0,ft=0){ht=F,st=it,rt=ft;let lt=null,ct=!1,Rt=!1;if(F){let Pt=Jt.get(F);if(Pt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(et.FRAMEBUFFER,Pt.__webglFramebuffer),U.copy(F.viewport),V.copy(F.scissor),Z=F.scissorTest,wt.viewport(U),wt.scissor(V),wt.setScissorTest(Z),H=-1;return}else if(Pt.__webglFramebuffer===void 0)jt.setupRenderTarget(F);else if(Pt.__hasExternalTextures)jt.rebindTextures(F,Jt.get(F.texture).__webglTexture,Jt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Qt=F.depthTexture;if(Pt.__boundDepthTexture!==Qt){if(Qt!==null&&Jt.has(Qt)&&(F.width!==Qt.image.width||F.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(F)}}let Ut=F.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Rt=!0);let qt=Jt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(qt[it])?lt=qt[it][ft]:lt=qt[it],ct=!0):F.samples>0&&jt.useMultisampledRTT(F)===!1?lt=Jt.get(F).__webglMultisampledFramebuffer:Array.isArray(qt)?lt=qt[ft]:lt=qt,U.copy(F.viewport),V.copy(F.scissor),Z=F.scissorTest}else U.copy(g).multiplyScalar(N).round(),V.copy(S).multiplyScalar(N).round(),Z=P;if(ft!==0&&(lt=J),wt.bindFramebuffer(et.FRAMEBUFFER,lt)&&wt.drawBuffers(F,lt),wt.viewport(U),wt.scissor(V),wt.setScissorTest(Z),ct){let Pt=Jt.get(F.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt.__webglTexture,ft)}else if(Rt){let Pt=it;for(let Ut=0;Ut<F.textures.length;Ut++){let qt=Jt.get(F.textures[Ut]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+Ut,qt.__webglTexture,ft,Pt)}}else if(F!==null&&ft!==0){let Pt=Jt.get(F.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Pt.__webglTexture,ft)}H=-1};function su(F){let it=Jt.get(F);return(it.__readFormat!==F.format||it.__readType!==F.type)&&(it.__readFormat=F.format,it.__readType=F.type,it.__formatReadable=me.textureFormatReadable(F.format),it.__typeReadable=me.textureTypeReadable(F.type)),it}this.readRenderTargetPixels=function(F,it,ft,lt,ct,Rt,zt,Pt=0){if(!(F&&F.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Jt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&zt!==void 0&&(Ut=Ut[zt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let qt=wt.getBoundFramebuffer(et.READ_FRAMEBUFFER);wt.bindFramebuffer(et.READ_FRAMEBUFFER,Ut);try{let Qt=F.textures[Pt],de=Qt.format,Vt=Qt.type;F.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Pt);let ue=su(Qt);if(ue.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=F.width-lt&&ft>=0&&ft<=F.height-ct&&et.readPixels(it,ft,lt,ct,Tt.convert(de),Tt.convert(Vt),Rt)}finally{wt.bindFramebuffer(et.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(F,it,ft,lt,ct,Rt,zt,Pt=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Jt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&zt!==void 0&&(Ut=Ut[zt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(it>=0&&it<=F.width-lt&&ft>=0&&ft<=F.height-ct){let qt=wt.getBoundFramebuffer(et.READ_FRAMEBUFFER);wt.bindFramebuffer(et.READ_FRAMEBUFFER,Ut);let Qt=F.textures[Pt],de=Qt.format,Vt=Qt.type;F.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+Pt);let ue=su(Qt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Ve),et.bufferData(et.PIXEL_PACK_BUFFER,Rt.byteLength,et.STREAM_READ),et.readPixels(it,ft,lt,ct,Tt.convert(de),Tt.convert(Vt),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(et.READ_FRAMEBUFFER,qt);let Ce=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Af(et,Ce,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Ve),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,Rt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(Ve),et.deleteSync(Ce),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,it=null,ft=0){let lt=Math.pow(2,-ft),ct=Math.floor(F.image.width*lt),Rt=Math.floor(F.image.height*lt),zt=it!==null?it.x:0,Pt=it!==null?it.y:0;jt.setTexture2D(F,0),wt.activeTexture(et.TEXTURE0),et.copyTexSubImage2D(et.TEXTURE_2D,ft,0,0,zt,Pt,ct,Rt),wt.unbindTexture()},this.copyTextureToTexture=function(F,it,ft=null,lt=null,ct=0,Rt=0){let zt,Pt,Ut,qt,Qt,de,Vt,ue,Ve,Ce=F.isCompressedTexture?F.mipmaps[Rt]:F.image;if(ft!==null)zt=ft.max.x-ft.min.x,Pt=ft.max.y-ft.min.y,Ut=ft.isBox3?ft.max.z-ft.min.z:1,qt=ft.min.x,Qt=ft.min.y,de=ft.isBox3?ft.min.z:0;else{let xe=Math.pow(2,-ct);zt=Math.floor(F.width*xe),Pt=Math.floor(F.height*xe),F.isDataArrayTexture?Ut=Ce.depth:F.isData3DTexture?Ut=Math.floor(Ce.depth*xe):Ut=1,qt=0,Qt=0,de=0}lt!==null?(Vt=lt.x,ue=lt.y,Ve=lt.z):(Vt=0,ue=0,Ve=0);let we=Tt.convert(it.format),un=Tt.convert(it.type),Gt;it.isData3DTexture?(jt.setTexture3D(it,0),Gt=et.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(jt.setTexture2DArray(it,0),Gt=et.TEXTURE_2D_ARRAY):(jt.setTexture2D(it,0),Gt=et.TEXTURE_2D),wt.activeTexture(et.TEXTURE0),wt.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,it.flipY),wt.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),wt.pixelStorei(et.UNPACK_ALIGNMENT,it.unpackAlignment);let yn=wt.getParameter(et.UNPACK_ROW_LENGTH),be=wt.getParameter(et.UNPACK_IMAGE_HEIGHT),as=wt.getParameter(et.UNPACK_SKIP_PIXELS),fn=wt.getParameter(et.UNPACK_SKIP_ROWS),Go=wt.getParameter(et.UNPACK_SKIP_IMAGES);wt.pixelStorei(et.UNPACK_ROW_LENGTH,Ce.width),wt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Ce.height),wt.pixelStorei(et.UNPACK_SKIP_PIXELS,qt),wt.pixelStorei(et.UNPACK_SKIP_ROWS,Qt),wt.pixelStorei(et.UNPACK_SKIP_IMAGES,de);let zi=F.isDataArrayTexture||F.isData3DTexture,ls=it.isDataArrayTexture||it.isData3DTexture;if(F.isDepthTexture){let xe=Jt.get(F),rn=Jt.get(it),qn=Jt.get(xe.__renderTarget),Re=Jt.get(rn.__renderTarget);wt.bindFramebuffer(et.READ_FRAMEBUFFER,qn.__webglFramebuffer),wt.bindFramebuffer(et.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let $e=0;$e<Ut;$e++)zi&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Jt.get(F).__webglTexture,ct,de+$e),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Jt.get(it).__webglTexture,Rt,Ve+$e)),et.blitFramebuffer(qt,Qt,qt+zt,Qt+Pt,Vt,ue,Vt+zt,ue+Pt,et.DEPTH_BUFFER_BIT,et.NEAREST);wt.bindFramebuffer(et.READ_FRAMEBUFFER,null),wt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ct!==0||F.isRenderTargetTexture||Jt.has(F)){let xe=Jt.get(F),rn=Jt.get(it);wt.bindFramebuffer(et.READ_FRAMEBUFFER,tt),wt.bindFramebuffer(et.DRAW_FRAMEBUFFER,ot);for(let qn=0;qn<Ut;qn++)zi?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,xe.__webglTexture,ct,de+qn):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,xe.__webglTexture,ct),ls?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,rn.__webglTexture,Rt,Ve+qn):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,rn.__webglTexture,Rt),ct!==0?et.blitFramebuffer(qt,Qt,qt+zt,Qt+Pt,Vt,ue,Vt+zt,ue+Pt,et.COLOR_BUFFER_BIT,et.NEAREST):ls?et.copyTexSubImage3D(Gt,Rt,Vt,ue,Ve+qn,qt,Qt,zt,Pt):et.copyTexSubImage2D(Gt,Rt,Vt,ue,qt,Qt,zt,Pt);wt.bindFramebuffer(et.READ_FRAMEBUFFER,null),wt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else ls?F.isDataTexture||F.isData3DTexture?et.texSubImage3D(Gt,Rt,Vt,ue,Ve,zt,Pt,Ut,we,un,Ce.data):it.isCompressedArrayTexture?et.compressedTexSubImage3D(Gt,Rt,Vt,ue,Ve,Ce.width,Ce.height,Ut,we,Ce.data):et.texSubImage3D(Gt,Rt,Vt,ue,Ve,zt,Pt,Ut,we,un,Ce):F.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,Rt,Vt,ue,zt,Pt,we,un,Ce.data):F.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,Rt,Vt,ue,Ce.width,Ce.height,we,Ce.data):et.texSubImage2D(et.TEXTURE_2D,Rt,Vt,ue,zt,Pt,we,un,Ce);wt.pixelStorei(et.UNPACK_ROW_LENGTH,yn),wt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,be),wt.pixelStorei(et.UNPACK_SKIP_PIXELS,as),wt.pixelStorei(et.UNPACK_SKIP_ROWS,fn),wt.pixelStorei(et.UNPACK_SKIP_IMAGES,Go),Rt===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&et.generateMipmap(Gt),wt.unbindTexture()},this.initRenderTarget=function(F){Jt.get(F).__webglFramebuffer===void 0&&jt.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?jt.setTextureCube(F,0):F.isData3DTexture?jt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?jt.setTexture2DArray(F,0):jt.setTexture2D(F,0),wt.unbindTexture()},this.resetState=function(){st=0,rt=0,ht=null,wt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var gr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},fx=new gs(-1,1,1,-1,0,1),Ih=class extends ve{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},dx=new Ih,ts=class{constructor(t){this._mesh=new ie(dx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,fx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ql=class extends Un{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Di.clone(t.uniforms),this.material=new Ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ts(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Do=class extends Un{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Yl=class extends Un{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Zl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new vt);this._width=n.width,this._height=n.height,e=new He(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:je}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ql(gr),this.copyPass.material.blending=Ii,this.timer=new mo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Do!==void 0&&(o instanceof Do?n=!0:o instanceof Yl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jl=class extends Un{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Yt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var g0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var _r=class i extends Un{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new vt(t.x,t.y):new vt(256,256),this.clearColor=new Yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new He(r,o,{type:je,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new He(r,o,{type:je,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new He(r,o,{type:je,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=g0;this.highPassUniforms=Di.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ke({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new vt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Di.clone(gr.uniforms),this.blendMaterial=new Ke({uniforms:this.copyUniforms,vertexShader:gr.vertexShader,fragmentShader:gr.fragmentShader,premultipliedAlpha:!0,blending:Li,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Yt,this._oldClearAlpha=1,this._basic=new Ln,this._fsQuad=new ts(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new vt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ke({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new vt(.5,.5)},direction:{value:new vt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};_r.BlurDirectionX=new vt(1,0);_r.BlurDirectionY=new vt(0,1);var Uo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Kl=class extends Un{constructor(){super(),this.isOutputPass=!0,this.uniforms=Di.clone(Uo.uniforms),this.material=new or({name:Uo.name,uniforms:this.uniforms,vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader}),this._fsQuad=new ts(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},fe.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===_o?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Mo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===So?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===yo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fo=new Y;function kn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Fo.copy(t),Fo[n]=0,Fo.normalize();let c=.5*o/(o+a),h=1-Fo.angleTo(i)/l;return Math.sign(Fo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var xr=class i extends Ye{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new Y,c=new Y,h=new Y(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,v=new Y,m=.5/o;for(let _=0,T=0;_<d.length;_+=3,T+=2)switch(l.fromArray(d,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[_+0]=h.x*Math.sign(l.x)+c.x*r,d[_+1]=h.y*Math.sign(l.y)+c.y*r,d[_+2]=h.z*Math.sign(l.z)+c.z*r,u[_+0]=c.x,u[_+1]=c.y,u[_+2]=c.z,Math.floor(_/p)){case 0:v.set(1,0,0),f[T+0]=kn(v,c,"z","y",r,n),f[T+1]=1-kn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),f[T+0]=1-kn(v,c,"z","y",r,n),f[T+1]=1-kn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),f[T+0]=1-kn(v,c,"x","z",r,t),f[T+1]=kn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[T+0]=1-kn(v,c,"x","z",r,t),f[T+1]=1-kn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[T+0]=1-kn(v,c,"x","y",r,t),f[T+1]=1-kn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),f[T+0]=kn(v,c,"x","y",r,t),f[T+1]=1-kn(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function x0(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=_0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);let p=_0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function _0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?wn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new gn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);a.setComponent(u+d,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var px=new Float64Array(1),_2=new Int32Array(px.buffer);var Lh=(()=>{try{let i=new URLSearchParams(location.search).get("q");if(i==="cao"||i==="nhe")return localStorage.setItem("nt.q",i),i;let t=localStorage.getItem("nt.q");if(t==="cao"||t==="nhe")return t}catch{}return matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"nhe":"cao"})(),Ot=Lh==="nhe";var v0=11,yt=()=>(v0=v0*16807%2147483647)/2147483647;function Nh(i,t,e,n){let s=new Float32Array(i.length),r=new Float32Array(i.length),o=2*n+1;for(let a=0;a<e;a++){let l=0;for(let c=-n;c<=n;c++)l+=i[a*t+Math.min(t-1,Math.max(0,c))];for(let c=0;c<t;c++)s[a*t+c]=l/o,l+=i[a*t+Math.min(t-1,c+n+1)]-i[a*t+Math.max(0,c-n)]}for(let a=0;a<t;a++){let l=0;for(let c=-n;c<=n;c++)l+=s[Math.min(e-1,Math.max(0,c))*t+a];for(let c=0;c<e;c++)r[c*t+a]=l/o,l+=s[Math.min(e-1,c+n+1)*t+a]-s[Math.max(0,c-n)*t+a]}return r}function sn(i,t,e,n={}){let s=Math.round(i*(Ot?230:380)),r=Math.round(t*(Ot?230:380)),o=s/i,a=document.createElement("canvas");a.width=s,a.height=r;let l=a.getContext("2d",{willReadFrequently:!0});l.fillStyle="#000",l.fillRect(0,0,s,r),l.lineCap=l.lineJoin="round",e(l,s,r,o);let c=l.getImageData(0,0,s,r).data,h=new Float32Array(s*r);for(let x=0;x<s*r;x++)h[x]=c[x*4]/255;let d=Nh(Nh(h,s,r,Ot?2:3),s,r,Ot?1:2),u=Nh(h,s,r,Ot?5:8),f=l.createImageData(s,r),p=l.createImageData(s,r),v=l.createImageData(s,r);for(let x=0;x<s*r;x++){let w=Math.min(1,Math.max(0,(h[x]-.06)*5)),k=Math.max(.35,Math.min(1.15,1+(d[x]-u[x])*1.6)),z=[255*k,196*k,84*k],$=w<1?1-Math.min(.5,u[x]*.9):1,j=[112*$,9*$,7*$];for(let J=0;J<3;J++){let tt=Math.min(255,j[J]*(1-w)+z[J]*w);f.data[x*4+J]=tt,v.data[x*4+J]=tt*(w>.5?.16:.05)}p.data[x*4+1]=255*(.24*(1-w)+.3*w),p.data[x*4+2]=255*.92*w,f.data[x*4+3]=p.data[x*4+3]=v.data[x*4+3]=255}let m=(x,w)=>{let k=document.createElement("canvas");k.width=s,k.height=r,k.getContext("2d").putImageData(x,0,0);let z=new an(k);return w&&(z.colorSpace=Ie),z.anisotropy=8,z},_=m(p),T=new Qe({map:m(f,1),roughnessMap:_,metalnessMap:_,roughness:1,metalness:1,emissive:16777215,emissiveMap:m(v,1),clearcoat:.35,clearcoatRoughness:.2,side:Se});if(n.cut){let x=document.createElement("canvas");x.width=s,x.height=r;let w=x.getContext("2d");w.fillStyle="#000",w.fillRect(0,0,s,r),w.fillStyle="#fff",w.beginPath(),n.cut(w,s,r,o),w.fill(),T.alphaMap=new an(x),T.alphaTest=.5}let C=new Ee(i,t,Math.round(i*(Ot?45:110)),Math.round(t*(Ot?45:110))),R=C.attributes.position,b=C.attributes.uv;for(let x=0;x<R.count;x++){let w=Math.min(s-1,Math.floor(b.getX(x)*s)),k=Math.min(r-1,Math.floor((1-b.getY(x))*r));R.setZ(x,d[k*s+w]*(n.depth||.07))}C.computeVertexNormals();let A=new ie(C,T);return A.castShadow=A.receiveShadow=!n.cut,A}var nn=i=>"rgb("+i+","+i+","+i+")";function bs(i,t,e,n,s,r,o,a=0){i.strokeStyle=nn(o);for(let l=0;l<46;l++){let c=h=>{let d=a+s*h*.19,u=n*(1-h/52);return[t+Math.cos(d)*u,e+Math.sin(d)*u]};i.lineWidth=r*(1-l/56),i.beginPath(),i.moveTo(...c(l)),i.lineTo(...c(l+1)),i.stroke()}}function vr(i,t,e,n,s,r,o){i.save(),i.translate(t,e),i.rotate(n),i.fillStyle=nn(o),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(s*.3,-r,s*.8,-r*.7,s,0),i.bezierCurveTo(s*.8,r*.7,s*.3,r,0,0),i.fill(),i.strokeStyle=nn(Math.round(o*.45)),i.lineWidth=Math.max(1.5,r*.12),i.beginPath(),i.moveTo(s*.15,0),i.lineTo(s*.78,0),i.stroke(),i.restore()}function si(i,t,e,n){for(let s=0;s<12;s++)vr(i,t,e,s*Math.PI/6,n,n*.34,170);for(let s=0;s<8;s++)vr(i,t,e,s*Math.PI/4+.4,n*.66,n*.27,235);i.fillStyle=nn(255),i.beginPath(),i.arc(t,e,n*.2,0,7),i.fill()}function xn(i,t,e,n,s,r,o){let a=n-t,l=s-e,c=Math.hypot(a,l),h=a/c,d=l/c,u=p=>{let v=Math.sin(p*o*Math.PI)*r;return[t+a*p-d*v,e+l*p+h*v]};i.strokeStyle=nn(190),i.lineWidth=r*.3,i.beginPath();for(let p=0;p<=120;p++)i.lineTo(...u(p/120));i.stroke();let f=Math.atan2(d,h);for(let p=0;p<o;p++){let v=(p+.5)/o,[m,_]=u(v),T=p%2?-1:1,C=t+a*v+d*r*T*.55,R=e+l*v-h*r*T*.55;bs(i,C,R,r*.85,T,r*.34,215,f+T*1.2),vr(i,m,_,f-T*.7,r*1.25,r*.34,165),vr(i,m,_,f+T*2.3,r*1.1,r*.3,140)}}function Dh(i,t,e,n,s,r){let o=Math.hypot(n-t,s-e),a=Math.floor(o/(r*2.6));i.fillStyle=nn(220);for(let l=0;l<=a;l++)i.beginPath(),i.arc(t+(n-t)*l/a,e+(s-e)*l/a,r,0,7),i.fill()}function An(i,t,e,n,s,r){i.strokeStyle=nn(230),i.lineWidth=r*.14,i.strokeRect(t+r*.08,e+r*.08,n-r*.16,s-r*.16),i.strokeRect(t+r*.94,e+r*.94,n-r*1.88,s-r*1.88);let o=Math.max(2,Math.round((n-2*r)/(r*1.5))),a=Math.max(2,Math.round((s-2*r)/(r*1.5)));for(let l of[e+r*.5,e+s-r*.5])xn(i,t+r,l,t+n-r,l,r*.22,o);for(let l of[t+r*.5,t+n-r*.5])xn(i,l,e+r,l,e+s-r,r*.22,a);for(let[l,c]of[[t,e],[t+n-r,e],[t,e+s-r],[t+n-r,e+s-r]])si(i,l+r/2,c+r/2,r*.44)}function Fn(i,t,e,n,s){i.font=s+"px Tho, serif",i.textAlign="center",i.textBaseline="middle",i.strokeStyle=nn(120),i.lineWidth=s*.07,i.strokeText(t,e,n),i.fillStyle=nn(255),i.fillText(t,e,n)}var y0="data:font/woff2;base64,d09GMgABAAAAADMQABIAAAAAWIgAADKvAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGYFkGyAcQgZgP1NUQVQqAINkEQgKgZ5o/VkBNgIkA3QLdAAEIAWEEAcgDAcXJBh0G1FGM6PBxgEAUmyKKColT7L/ywEHh4WV48JjUZqgEtvWfjsI1U5VVejgG7u6x+7Vl84+lpVRmQijx/MKGMLKM5sRehbsOIwuc09hyP+vOUJjn+TCE7/W3vzZEzGgVLpYKJswaTTiXkSblki80KhXkXQJ9xme32aPSgklv2I1BmCgEiWYgVGNzphRM2bOuWzX6fo2l3lRLougnff/ZR9ZBgrxp7/Zv35gq+a3hDuCPWriqZhtPi3oXBOJ3PV/17Rncza7lCD9Y3i+E35ywmxCtvbOFnhAuQLmbukAMyCXvf5vOuvLTnlPGj224ZnHXEu/bWkdfcugJNg44DRCSvcFX5OrMnhN0snCtlYcdIjqU0OMBLjnnA2+rzlToL03O9+rAklAoa82sQWSpGz9+LlhaZRKiFFMtqH2P+Zvd5h0dXN08P/TWbYz0oH3QnaAqkMsOqxS3buiTdNIfzSWZ0Yje6X12bL2Yn4PDu0jkoNaX8C5MG2K7sog4eupbtKWiBV1KZoyJsMlEiqa7mryQcZh3n9lPvSoOtBE5R7O+1jM5lW8FlXaKGD0IkWJSIHsCZ2DBD00EhwNbOdqRRHw3nPZhcD7eCX5wPZ5JenA9ntVJcAbmtXVOZCYseZo5RPW+0+EhmUAhK2kEUJ9asCsGyQMyNX5nAyEq/7HhIu/orS4hNXC3AiiZiwPgIVY7GrGjTZA2Iq6oxcHShAwRgybobNmBTGtOm0AqSCqm+qmuqlundw6Ym7a04tqhwK4rfQBTB4nkik8QpBwPBvh6PVujY4wDZD2F0elOmPdAC8QozDQAZ/6A9AWEtgCUdxv1ARfX86rgl0t17AqVW0HCCCBRhLR+IOMlC6skULhBhb6IiwkQhsRGfE1ckWUIupdTHucfTw8/kdCWyJMH65P1hfq+/QTyX+kVKUuT92fXZT9W45LLi7XNNc+1zl3Wf72wswiQXFAsaxkqGRHtXvNg/rY+pT6tPrBBnVDSEts2+525/7niwoHceOVE4GTpSlh9gUJjP5/aadvZu/2w9t3byduy9t6ditjc+fGFxvxGyjr+9eT155Yu2fthrXda5tW81etXlm/Mn1q21TQkvkl9CVg8uPku8mF45Wjx0deLf5j8cvh8eG63k89oZ03O690Xu5c3vFXx/Pm+00LGtGVERUXyp3zT+e9yr3AmbDS9ZhvM6X6oIoIfCzC0R1ZPLpYHYUxTLjJobewAawkz0HKqGCkNQ+QpGQsHGxiWJV4wtyKfvYb/qM9op3Ugecsvrdvyy7JkyKkDIpG3rQmRFmEowi/kqFIu2Y6cwaixlotQdfMbQr4p0crKiHLbrSzIXN3BPdNwIal5n7mLD16defJuUsYWdygVpt1awpeQXGL7GA4NSDC4lEUO1x0kBrhsTJOr89V0gXAkpFCtE71kyraVw+5OPPMklw0KWaFDh17oLSt1OkmtDNmA2h7O13OhElUeKj3BKm7vjbbFlURUTf4J1Vk/Uubdu4UzWatBHR9E58KjespHOx7MDfFCw4UrviofpAXoFEdIHruxS4s/UUDDMQnkReE4WRP4PXdiUsLXC7dTVGKBqvgkdhBazllXoK2lyCHR1IfOErAKICW/SvqQMy3wVFlAIO0vP3peOuXxiWYp26ADGxygohFpYYAeMrrtmq752cJmJlhz8XxnYSk8gKjvozs0Zcldkwp1Fn6v8F506ZFWoyz4p0T3JWPr9Zj7u2RvvVwX0NIlYbnZZ3D/2CNlmC56IYhhxaqFV3ol0HK63vvzJ0dElBpFRqhh540u+JI9v4YvXs9Ir4S2fd/Dq04x0snuid5v8rIt5wSAVdFg9r8o4walhgjekh9cgZZI+1xjZyeNizS9JBmZBhheGR72ndKpevfu9qC/S8aY+aLTJ1zKc6Oox3iPFCp9jcqrQh1bCE5V3X28RPZngEHVKI+x0aDS5UuoaZGg32qZ0rY3WiDJVqvne+aGGhbLjMZKeHIozE7J45jsutuv8OUhN1skitE6iyFks8EqpEC5p/FATrorQY33WYhKYLJPLKhxC/gvt32LtTdUyNZJZOjtwO9uiIdlnTmo3n17AaNMQ1tZ6q6ilSEIUxboIkaOV4Dq0WM4CCakVOxInuVDko0bjlymZK+h/8FsJVaCHLdIZpQlDJPFHpeTXIg/F4VdJFKW2NNxeh8+Xg0tdES79Cq+JW7iqqQsEOoFo2cqC+DCYrhcrjalBrUHAeIbysV6qbbEJ/rlRCCHAg0NTzYMaUWz9tH+6WgaTruNeCkoAGZdNg2Oe8I2D45Nhhpr4w7w8mOmKRS3VR78W5YrcTZ/s3qIIcDNkMBgUVdSIX+mYzEnVdCXpa6lNoJ3tLA7yMgkIO/bmGsm0iKSxCyFf5QOrGOXU5c13ko4DYSqYunSGec6y9CFYiRRJbP44FDDBRloAjjCyiaf0ImrjeFx0AexhRyTzUmdeNaZ4NEF46jVwWtn3LZqrxLaNKL4qi52f3gX1K4l/U5ntW/1c9ASADcPv3YMgwi06nCSKTeJD4gneyOZ8GoGT29hXOb5uM1khWMbNsrr89N/fha0ppMPj+tpKWY1ntrl+PI44fOC7I2nSZIId8vVkgdrpshGfuHNqrCnWkRummInLNuz9dTv6OI+kC1iylHV/weo3FlO6czr66KSeS8PYDCt5bYgH4MVkpfG7vTgsORDidDwkBiftQ1uQ0tFHb09T7EWWXMAZ+GlTECndHw8cA62QaTwSzc9rG7XFZq2feeiB1dk89M2mkV9RWSDMaFxt9VwNnIEUTReugvvHF1hDkjpHfy92sKOcaB13EmhrYFB/ocPuYdrd0Yl6e45+a00Q4+3htrcEChaufRackxBtogzFND6IEHpt/5Z/b27NS/I2zNbtdfAxPZc+O9U+m7BIXJrHZT7WA65nTzGa05lPVlYyJb1O/pr5TL1HT/lyycIWs4+hw+74D2PEE5l2/PHKf6Bdmmtdqz0RPvtLhnygBfI9OKtBuTJ9XJzrAbCA5/tjeZ6S7pvDKMHxxnB7Uyg8oOO5lkfVqpdMQ3Wm2C1KAlt6BzcLqJ112SRFYPTUNIQLnIKgJfkt4Qm6RH2dDgUDZHnG2qKeWIbqOhF28VManwEkAhvdOx1w6lt8EqCSX7b1BVNI7HG71DEu/4vdQMxkLDDgfnGi/Ga3EkDzV5Cg+1vl3XNLSsqXb9/h8sGRL2xXewbNaKD/xXtRNPktkr/Uc9agCVVLHBplYLQIRiEw8gReT5MQtmEJecOHSZvkWVctwdRxd0Fr621NHEzeJJu5n2P1QC5TJS9z5ylXOX/SGf84x55pImNYIVCLNBU2rTdBQKSNJmb5JF29rIo16XA7KZ9ZJmXLg++rgi9VUsIXfc+0ShDJtspEZD7HUEEYm6D5yup4o1XekOL406FuZMEkKCXKktWI9p42CaPJzcTF2E1Dwu/H/mIHOpN8cRxWwsBSnNOIxOqj8CGOoBBwTwGi84J8DfvjwauUaQ9ukHL72iochGLDaYA3+S7WHG53Q/hU//SgeR3Mp03wXZiihzgDAJM36Ek2joNAq4r6ODwvOQl7h5iMT05i31v72+SOTOyUOZWJGZ42xo0RD3plAJ4+GmLImZwnhQq4pzxowvmaEIvqz/pWU31RALV+3vaAAIVfA+D2XX/M24vCkMSzwMFiyh15SdJHhDTuDiQ4VBYBYLBiqEUoAeLZafn96Gc+9TiIFQ4bJ3Cum0kQX8W3OIt8T75RAkoa5VAJ4jP5NfnfyKpe1A2hKrzRUZbcmI9Zq409wZF4lv3Jdb6IXFndx5OUtjEFk9cqQlMCG7igh74Hy5qYtqi88klQfwL1SbCJLJLUztfFu4nbPFjsCgPNhnA7RMU22WJexKWYaOEPEnBMdBsI4sDo07QMZPu980adO/wEnQj5eCglh8TnjXLkezqZTB3K8TL9rEc9vHDNufNbXGUMdecUk2e2CZ1Y0CaQa6KZIQngcRGEd9L5X6wa2Dun7jP2QRfC0NJLKsPRBQ38OSKXaq3UhBc3ifosVWkztn0PdR1fppsMxwNWVBXaa8Kvaq26cNtU/eVcMEeyKG3wCHQK8fwlKtd/4a2BJBuEM6pqWWVvcUdIdlwZ390qCbutYQZlfOwgNpAorkEsSOTnULMsLzkFhkD8QiV3GCyjJ9zSqQkViq9RbYYzzV2CK81bxyMajGVB6LJgobHYsk0cwATo/wBQ0d3VA5AUaCGNgxkCFpfBQ6e3RK79OcG3hDO4RSSzkBbfNKugAHqpw1pStFIVAu1I3a6a6DxWUizD03CSiYN8Mkbx1cAJFAujTGmXtZeTgs934LkyRiyoq3jpKyK8LosSmdIAQz4D7YojBiVAiA6zITztXrg0v4wswzqIJdLQU5fHHqmeSNW3ukbCRODPQ7Ug20flHzxlJY3z4p/clGlXFIyg1jihBUSCNNgHl7W2Iw/XP7kQKQF7F4J1BE9q8hu9cCHaQDGFUBSCCrssaRWGUKvilPLQtX/iHb/9nQZcyMslJgEqMDmmsGQZ2UpMGTQ/Q0BZQfnIn56OgQHEUNco8gmYpM52o5edSmcMo3GgrADJJK7wDnHY8fa8hyfqKBtSchQpIwO7VBTSodFmVtgSAAsnBogZWcePDZBgQpDt/VQ0GycYd1zcF2OO5IJrup93kh+rhObLkACvJZTEKfEv+pnGAswPSpANdrEOy5KR8BL4SgzATLWrGK19ob0pYAxgld2y+IQba2UDDIJDlZkGuPvnzEF7lYNsg/TaaW2JGwAJMqKVpW+QiGMqY+sukVCVXbeLty6FR5BYngKSoroP1B4zkKIZ8qI7eozZ94xYZPR2KcLessnr8yhjjxxJ9Ly4YwKyWSbVsM5zqWxYBnNWBlDeucJN+kXZfJhzpbbwlMZI2F5HO8PBYYDYXJK0yKCW8hn7/YguVJ3MDiLSjqdaGVD6Q2cLEuIiapRcjk8nHwr8gcfZhVi1xN/KAywW/AdlFKj7xUyRCm4/DSP54sSrTi7c0/klPvVa7Q5xavUvMVZxJ+/nVybg7+Qz2V2aqT9e7dGkEKRxPV8KKF3W83b8kV08tvlXAuvZ86r3SNEUaLtMl9LasDOWErecLU2HTRDEJQy8zb7H8uDkw1pKB/l9yFNQ7Kz2em9R73/4J7hTuzSwKtnW/ok0N5tt48LlC603UJLfL7S02xwzpz0gk0O6xpL1C1WfDoE6j7n6Jvh0IzMjTH2TFIVftG3Crqx2iBKYFF1RqaLMclHtL/FIOTZboR4CHrQQPosxwyEFXMotsTb27/xeABWTVG2A4cKEs65gePrljZkyWDyoMRAiTCi+gc+5Iei1BDGyLZ6qy/QqY6Y5mSbaM0pnbPSY2h7/er1TvRRQu8vBNWnywTj+5ism3a1ljp0w7NyyhKVL8aXsz6YqXWMPdDLjZdCXeMMvjAmoZvUNOPl/HYH74reyU56LEotoTpm0DsM643oN7mHXJfDTV0I5qDH9GM2Uak7A2WXCeFccITndLrTactMhltBhDZjSMVQiw0lehzZ/1fnrMen9klEL84sJw02v6D987VA3vOxzhKJO75LsXdc6uFL6sj7vYC4sjahZNyE9W2fTbvRGv7mtUflF3rmYhPnl0n2fMS2OxkPu/g1RAKnHoEWftjCJWe5//ouvLd73wvLYjlhVERXs8S95lTmzSr3BUF4Om3lBKLCr16Q+1eE9wvS1gubtZ2d8SoUrDJyHDDKehNK3vm+dS8p3rQmR8XnHvc8zHlS9xeT2W9s+29Z4EoSwnERWTun/V3EFMc8wo3tLQEu09sD98sPQnYmVwfX6pDXt76Ba069/HB4E0Bp6jphR6Me881SKswU26hQCWAR5GSRZaypXsD8HRjjamMM53iQDI3kSk2xsy4hRAeMYfp40aDQVKqPlw/xmxkJjpviuXAColVnKrMKyvBuT0YCwl7keG28hTYO3zLnPmJkGs4BEx33NFlvG7v7+YSdkfz6cNk3Lxi0cTcP38HJoLVg8+Fr8DthNsHPWIsnUqal4a5b9jh2mDZF64fwTIwHMJGmo5q2rJyXVz+R/VOPHzoMIFhGpdEj07yOR3tDs/ZjExyXpncPp1eZeoT4pxRImwxHgCYhcYJzKxAuzCscstrF4iZaBNdERf4e1Aq2LPypbmEPdax9RAZNy8vHhelHI/0TqAamvNudb6zTrcpPuQ0ijPB+hIP0AMppkND6+IKsAk7cYjxS8Zik2k/D85kuX3tXo9Kddqo753Oqzb3CeVnVom6jMfAzTIzyOy/KbxE3ZYp9HvbiRwsZrNcSduEAXNrUXtkttLnUV0V0vlKOS4QS3eIpDxdn/QG+gu99jF0K4qb5R0C/D/T+Ky/ROsHsCaYD4QD9HCaxdDKdXHLOAoeHt61GW8CKVNosenepyNdz0hXoBO8xvKq1kVVM33LPJo6RRvAOar1N4ydojdk6/czlR/b3DHfaOFwho+vn994Kv0txk7eFTz97Qy+3+ywNmri4307L4bg5z2II75zJdjLNCHSJYjLNjzYdMXSkfw/AjaFCKG1UOFWSAIBt12hOm1dwZUPyH7SrHEHL7z6opYphA0dPYG1I0ZYniSSkDl8psHoAXLZr4q8Ybt9whTIQbe9oS002svWCskhU2HpyP2MjYLJtK7pqgq36WytYaVkJ/MU7Gb1zcnLi1y/zSpQmbrwl4S13IBllkHH+4Ao8sK47IKcvM5kL/kwKh4ORRJn7DbxBwVsHKIb+X7Y3sxzBff7b3Dng6Ncwhk2XAHc3CvhOeD2HFMq4fSpCafc7L+5s2J1e8q3rBopEXaHK6o2hx12P5a2xmeJt6sqpDFVjaOXoaQcX+7SgGbMXS9OcO156DxwO9ntwAG7ovhy4iA9JnVlYzTvVoJnJXEFPU4Ws04NdKaJuEML9wcQnqM2qODB5lsPF4XvsYRUnxgHQFNDpIT1ryGhbRYMGqJo8mHDd+s3YGDmIMM+bxVozI38wLoZVhwgDZCCDkM/oDW7A1QdmQLntyfN5X1MDi3tP3RUi5kxyxdM+myEZkDOYPLYLqR7qCl0xVv3tBx3mWYxomP/zfrmDoXFbKxdubIv16NOKytfE7XLeyc59M4nsGfVezcJJ8Gwgb0RjCzYxcN8IiAN6XlT4JxS3l/sKsM+MN52FjqLyp0xw+SYKy//f3dxhf/FIl2DLUGnba7NeQ+KH0s5F2IyZlbm/rmXhD1idWC812kDtEF+QwQWCVVQ0CzaIwyibyXgxdLGJAHh+lbEgiAGO9pqTpUMRkvXGklY5bH3mMqkHq/5t89e24NaTJTD+zZpxi0X3zMv76HP8qPNK2R8raslbpqmIWuevRgohIm9OWDtk61+MhCvCJewRFxi3Ty4W/5LwniQ/VQWoAYF2RES1rVNNwkqZU1Z7Ls3x6MciNn2mMCnd3cp48Dikl1mEnaE02GYLAZUJLeSJayJjAELdQQY7j/uivlEOEf9/SQJ91i+a/nbiJPQSdWMO2hya4HaL6Ge/eBQLxLwi+oSBE7PpxEhHGMmItEBMi/xHikegVVtINqcnnHMVfE0SHbNkSlaDBFcH47A4LKx+0ukBJnDd/UarzopXtoJPjVxnanoEvvf4vevGF3g2Z2mqtnhd452FZ7pnbxyGsyCfEDWGN8WTJon4IdKd2IxMh7zfzEY9F0FrUvjygNbstWOLwqRcZUQ67cgDfQfZLy7mbdGHa9+fH1p+lCsLCxMGyOdABe5tZwORqtRseU2Os7tzetIeh6n0bTNzPAW6FbEAVSwbX903XhajXlhmmNNmf9C+hBM1ykCVT+OSkx6DFKT8UJki82aqNtOy/58veXGJbDUJJqeRIp0GGSyA4B5PEVrEskI3VFWwMK7MaI0m4qmly0sdq6P8qkfi9jkvpMQM1PpvFJocjgAP2Y3HT2s9am2ieWdxpyJO/wmAixoiJKwPkPJ1IMHbzr+LnyexaPIb53HvfKA5aIvmR2ULs3tJRWdttJcW82aaev7V0q13vFUGRZxyv4x8WN73Wvgx3KXME0MI8Cy/3hELrg9ZyeTcJqbrhwywn+HX3TnqmIc4jGC5+YU+wQigFHlq3CkSbzRMmJESEfl0ucPSvyrvDKJ35Xh4nBT7hjUD0xexM2QcJdprsOv9y1XxIG2ktVkCcs3fuQfVSIYKd3Fk7B7/1QPlsYKUDLFzt57zd/y+iyS6j2e95ybXrZi3OKqcpcnbLURn11U3bSTZH1j1rU5yDoEzVv22xV1JxFQ3w5j8TnYx7GfoVcbuXb5M7E0BwG7GsaLZgfmUEt44C++Y6HGUouEurcuFWQTwfXWCCyhHmPbf/ma5o8pY05RwMKAHuF1nCDHN8e+B6BGXpdIC8Jjwxf0e5/rsTQudqm3TSSIEpJzHQbAnrbzUtuZXye/1DqOwA6jMhEkmfHTgGFzlgRUg1EQCki0XeIyM/7OcDN9qFUoRpHr+82ZpbeMt4Eea4xDxMfGwmUH4EYqtvyfMVPRZ8qZsLC0wII6R78C56JDnb/ybo9+aReOuQRRdMcaIvJj321JUCmrc2ORsAmlWOttRXhgFsoJySNPf2hkT1uF0VlnJgtKFJ1CUj2eBPuHbyLT2OjQ1KEdO2xjSf7xs4BQgyWc3AsF9gG3Uxs1GkNVLPL13aK4IlvdnYsoDDiGyjJVr3SibqsfE/7/ybULuTkA2gT9syUGmcKz2XdOBvfBWYSd37rMPryjY2VaGNep9uqzYH5VV9QMVHBIvOTr/EdB9eE+bdPJ29nRW4KO4C7TutGCUi73UU8ZGGlew5OwQg3bgJcEccCbe3yoGA3akofJEpaNoe+SVISh+GXrF4RpOQXi+HJFLa3CIp/Y6i8Jxuveb41ZYxvoodp659I5MAIpL3ukYZf+dRg82mw7+PkaL6fJFYNDKnV9xdSpi/GSrGxNXwGyUtyYzpOvcDqhqVnx9AhLOo3ZLIa2QcCm6Ex4DvBeQRv7WUFQCtiz4z09eo64nTlQeBY4O8eQSjj3MJ7dFzns/yNJUY575Psyt/UtSfWbiIgvuaf6z+rvHc1LepcA9v47oRmpPSdRf+YOzTFW/I2WmQeYPXTcq9WDNTtu8CXs/Biu/wY/sv2U4ujZQB8tJbj15EyJd9ea+MGQ9a6J50PTwZ4TKBkGQ5gAw8sOLHD1W3cBjXQz5QS93hwt+mIuySyoz1LZ1p0L6/XvxX5fkyD6ZG6eritTbqpLDCwUF1zFlUijwWBRlISFo4wfhDim5vhw9/UpY6E+tfZaxxnyzpAYs6CMyGGzXIqniE64DWnIBCtLQkQTpNf4NVHS2l/sorLnPfYsEuMQ3GM+zH8tcgMbMko+1bJcBriDWO8j3sx/qVXa8vTcs7UfnLugrtkKJVprM3Cx0G0d9prTShwqBJFoFy0wznlX8tAWBYSt7WDb5goJu9Xw0vJ7roeerDZSxvelkuLJ6dqZavMwWNXAsVtrxq62DW4awVstQWuNooXEWEv3sxZMtbnU4YyLjKzmxzwutOxyqhfc7Mf992wAN07T0l9jQXde8FU8IjbvA5XNjzLSJbqb4+2uCWofpj90fpj6UHcdWg3pYI18n+KCUPVn+GWkJ9/kP81LtLGzCfftRViYspjMZ9cbnuy3EmFpsISgXFVDnVheJCr6a7eD3Rc3eGJlebHCsfahV4FLmVXeVPlN23vXL6I/uptxcJngxg1oc99tBfi7/bWEudYgMSrG/fS4hHxwl2VM0p9bHkNePMA0/jXXkl6/AmOhHaijbGdAT/PZFDxgf85YxdtqchiW4E3H3HVvV+XFJbh1jjnkmVVkoWNksrK0I2dBPXI9oSCZkv3S2axw67aqc8TX5TKccc9hfDJiF+hGVmGr3G9nH9wy0uqelyxtWK7ZwzsLy11KJeX5btX3NRWG2zg4Tp2UuSf0+G62OI8tS7rwJEXt+feqE4jL+VQabK1ThRMJhTxnRzO/tAPqhrp6X1EYA4TrA08fRJllhjqFqThRf2WwNOYaK7mpolGND3XZszJFuI/4peNm/U2QR5x1PKBfF6E84hTutMVoN+xg8qtJaB2UJZWWpsb4vIHX4ldTc7e4td+wM9P1LTrVSZy5PoMz3vSQGk/YCu/0g4GqsMxfEtYWA3fVEgcx1TVtYXOo7USfbAc51UcHxsrWUSTsPuiFOI91op+PfTv0pyrJwZdqF1taobLcYOe5HBfz/yAsnDhgZ4jJH4mvsFwU4ZSVIsw3qUK0As3bzJye0MrLe29IB9/dIqAIxHvzRkCdxp2GDpke9xoXkfMxO4Rs6SDeX9GcpnJ6K0IsCGaynKMUomEh6TByxMiSNfsc769sSDu2LxEpD2AxDDt3Q7uRb4ym38+LeidcmHW+pSXpCXZLI3xz2fmoQpIAr5BUph7Zi8imtJgGtpZdnyEWb92WdY7wutUdZ9z1H7UZ/HIvgz1jzp2Y75Afl6KzifXitWC65HPz0HEoW6brylMnw9tcmfJg+1C01chvJ+I6SQD2bBhHrMevT7OCTkOnRtTH8+1Ru3/dubqo6YrxydY0126lf9FkxAbRerLuTCQ4ex0tlXDKDfuArScSQOA4gAD6GBJCHr2OD1A3Z6ocX4y4MqRam2A0deXR46oaEnhzchZLasB/2od3mhKYKLTkMeFgWXO6R40qSLqNdjQTh5HKEvVwv27h8En+ESAlyEPC/GPL3A4i/pHin/4Iji1kuwNv/xeb8b/V6wX4OSwqIoDFYicJQIfnXeihMxrhyqV3afv1iNV8aw4Q53EiYxYVVNbFfhNvUCiRIX4lGzWPTRZdtmrqenBmV5u8O1rbeS7pASN/W+B93Ct5FEZTaQrtHenIIP7qazIcB/7FUGBcY1FObcgFx40KBTLIu2g66CKrUSza9Yl9MrErUtl6IOGqScbe2DtEykg82rKEB+29qQYdUZ2vJaxHBtUbVzC754uFhB1umAJW6VRxDJASrSTMkYqYKmUqGE0fNcJ8IlB/mg5RzHqGHpdFTU35jdqvIstnKPh5eSqK5sqFIl3JocHNFYFMC3vD6PnXi3ZZ6mbDnnFd9x+Cdq6dmiHh5j30i3hYGU0lCnzVYN1t2o9d/wBm09i7/GBsAY2MEYVFTEr3kO1vA56VjYL6R87vxuPYXbzFAVvU1ahg1YHQZOPEI8nRMXn4EPssVIurXGokb80II/0q6hhDlSiN79X/YT2BZkX+75WmV2bcsflfRXgXH/lm1YwqUym7fTCdczdOcKtyVTUF+wimx7BCAwIrfPX0hCBLXQw7xbUNRsY9gslRzLAAbaV/Ej0v1Co4np3mkqdeJZdXFMe8fz2oc7xcBQgQxR16Df3ujr1suR4V3mTKfVfiAEYGz/AkbIwhY7RKAULNINMTf874jLjyVqHUsCheidHqv642MDMs5D2QApF05vnf121WLTu1EET8V4a4N+Cayl0Olq/EXonMA7dfcMn/QBh8vHNLSBY4u+ujm4STp584YYSbV8xPA6sbDk/dWcow+0i01amnTzfcIYH0KBieNIlD7KPiHtkCOoSf4xJVgYY8DRrGyEg4MrG80qteK8vcKT4n/9e4IXJ38YKmmO+68xLNsz36BuVy1+uk3n/hq/JEGAuxXpoboK37KivwzgX+FpNK2W0vOVPHtI8RO6ltFGMrlAzWdRmcKfT080uLeotpYNTH/nH8D/9Oigntsi2iKpKWwwpmgz3BASfmzIhrBwrO6uyilcPCiher2XEcPTOaKpPEtyGIpXozjNSebtu0DpGKk89OTAAaoDF9+9WEYOe1J4qk+4h/Re3J+CcYF+38aWF52R8BwRtuFfwgJLusV3UnZhdxnMSa2/CAZpvV9CvIlp+IcWrteAXGACqgH3kOyS5zCxmd7pMX11J3YyO5SbVWlfaZDhbybt+KX3L8sMPixI5Q0Sa3cMfdhCNJkSDlLmnt8obdcXbBig5h/ovtrHB2FCOUEBC3GI56yTgBx5Y70mOb1iHTcLLZiQ2vaYDGFPfp4DHWljJazA395Lt3yX+HIBPsbaIVle+Tl/7xodjF58gedrs2MiY8Xp5D8tcFqp37wWSnjK911lvpMzYr7QeRezFpSNKHhw/1WV1l2+ymYEUYIwQOiXyKlD53w0X4fKRZfVA6OmRssU3YYoR7RJWTqPn83IRErVmttWsLsd0nX0zAbHnTifz5jcm8MH09BKd36UG/F821WCgGvJbvB+2po0YSdo7hMvCgnXdwhh168+SYAw+3J11CPSdzafmeoNXjH+gVc9juEyUzICRU/U/PrHM2LzvPyljNipCay+PgYJ2QHWKhI4MpZ2OV3EmBgqUNLviAJoIy6lMMPg/zuQNnZaiM7eugIQK4JozkCAgKgLx7IB/ojcBpicD4vQq30mZt5BJtwJhtosVVzI2092w9WFi6xgjziWAHtR21IOwp1a93tUoKWO3W/LzDJM0km55M1ljoshCoW4xTCIy7A124YC0iDSffPzHxmgaoDGG3GhFq9VtTmPtpB6uBk8p5HSra7kVreMUtP83IDaC9Sxgr1XX8MEsULLNvhGdRU6iZRnqCytxHgSCkh/AwRrY0RvIoIg0r3z9R85oOLB07pUZKfvR/CfROFiP6p+cbJUnn1v5boXw98a7Nugg+9tIzh1w/agh/4F/Uy0K33nOnPf/rF3hzgL2H1Fu+lZhplEhOUFwjSOkqUe/w/JDQ3kjGlusevBeTa/nlmVkxtkuUPtIu+lgYI18RApK8PCTMTsMvr0joDRQCQ09d90BO59OMi7vnbDv4NIGGvNhjUcECvfukWqvYRD+YLlyRVBordLw+6WB/8gOxp3/Z8/dk0Gr+DEOoxx0UH4HWQSt+h1ZCa25DKyHAiQo5QMHPy6mj0jh/MOXnDIlqsN7pPGb3GaIytK84boFVErJikMuUVndBXVrcHjDjzA8Dj3uvSxiDrk5tvLb9Zu4NXmUmGhAu9gnsSVL7eH5chFiH6KR+LvKLBxGunhLmN5D7Efro7ryTgJuH4+SmBve8kPCJm5T8lT+PlBM6YKeHv//zCPVypG1JhXLQbuO06pCSNCO6cmcblb7oPKEUX5K/31rtSMlOaYmxweZxq22q8TWir3C8VFyaqGJfR6ezcz46J5ibRPU32uYQnr5ZiSEIegmR0+sntUmnitrqN2SkcBIDnZtbUweAd4sEHPfdKWFkGcicTE2v57hXYGeyxsfjSw9mI6bNKv8HRIdoMP0+HorW4kIdF76abpuFzpqP4Hf3I1cDS9aejuLFUorao3MZ9Kbd9FvePuhaoKqmIlZItVAVDfU3hTvVHgsu9K90Kl8TDdn2AQ94m1hWnywUv21HergyGQ9w+9BICWT83Av0iUKhmP+e4eblKRgUlc05hI2AKqDiM+rWqxcFYkMc2uan2/bj9/AW49dc+HP0YOvn5Mm/ZiJZzyTDnHsfSvBXp3ANgJb3ZYqVjWnH9q1w7A2xDEX5XSB+f2mRwK5TGXjyUuK5A5aI7CDPv1dhEPNb6MYhihDUyq0sSrkrKHdph7r770EnoUPnQQDbUsLUGGbffdHiw1zGnk4vPg/NWq3Fv+tC7qZYcVb1lo7ekAuyjzrOVZs+9FnPeKxV11Xl2FhYqSuHFjdHOtVeCS+WVfErTydBAX2A7YlG8CD6MSHoEnhB/q5VXOArhPbZE3R4PIFeDBnlVOb8+wMsLFlDlrDMDG1mtWLZghSh+O0UokjMYP3lvQ5iQl8X+skbU4VBb7MQqc4M5r6oWKgRMsxAjVDDci0u1Gn01XTrecJZ2hq8ZydyDbBkzXQUj8lZvxXeQXZBF+3GKXOBqpryHFsLS1VZ71BdpEPtg7A8aalr6a4wuf2UNr2rNPowdo4xhn0nWUUzQi3is/gtnmQ0t7F5Th++ie3RbzWB1zRvuCQ1miynGHCrOG9zhXrvc84fgdl9moTZbaAeuZUTgRgOtJWuQQeM8bD5ZUlaYo4los73u38XPrTe/H52csivWDo80eequBwflm66NkWuxTbjLluOI7/+dYpxa8AxGJ5sttNqP/dVU9CLsmxX0SdKaE2MhtVLFoTZRI38zNRY86clHmyEjoh/BGkgVTakgYyuNlbFCcXPjyJ5301MyC8/ot784FAhD9DsToFMwJr5Tt9wEIC3lDDRaG2pBGB38fjMpz7hh7y0wOlPKuZPvOCedj0RN68wbpuWC8BCTxOIK0O/JXNpyna8WNqQJHSc4yFSxAwmD10BVQR3fxEUQ8V3GamEclv/pMUncCavFJHyJpOe5FgEItB6k3skoVhhXp3y7g8uigBmD+ASZlstt59i1t79KCt6k1g0ZrOC/r7V0wW93I3VSj0tFaiOOMxlmx5mrYcvnWiZ8JiYqqAvIJ1if8j2jQ8AIpljp/WSv5cabcVtR0TCTYPxG3ir7PodEVfFNs3w1agYBFGwQlhl5fOldd+Er9SQpBK/+AEPdTJhhvwuGBSQtegmD1axOzer0agqbxwR687c1ewQDhY0uC8//vS/ihEFywq6B93NaicfOA89hh4ZNTaCNc2nm85Lsw0n0J+r39e1z2AB3DMD0T3XHyJDEjmcRpKniH35ix1BuL+nhDVowC6IpQ+QFZ91zOAllIXAo21vnFrl9xfhVtmziC1oHbPfc0Fy0URCGa9A71u80GvAeBwR8iobrC0/Q5GwJYYp3BRUAYkCFXXZap836DRGp3XE7tUKioi04vHUs0XthNY1FgTm5AW6klyODAbu725m1kFkUgOXe/kn0VuGSDbv6/sdcsimL9h7ypusw5wQcSraxYrWNKHf2wN2uYEWOhTUc+SIZw4RXF9djiPU4x6vcf6idmxZRHjajv+j9Y1Ga9sB24RKgJOyN4kNNlp862f9f53IN1VUtHWqKV3rBYZEw9CSPK6f1JAkwM89REWGsdie4j+h29CtqvmNH6kF4c5WfNZSA6MrBkidPSWsEwY/4ODfjdhMj7VO6Ih9s/trkyaRZZv3aZQ9bL+WHYZ0Uph0ysq05kvRyjJT42wfMO79G3Q3k+svb04V4Od+IAaLWOyQWC5EgPCpHZz8xt9j3i8n+QF/hV8qeMtHH+tSby18L3D/guZp6/XLPaKJeC1xexivIT66nZl+naKQVaQZbrjV3ly7xTq4WTS+n1O1/EJNbU3NbHlteUuKpiRC4DgXjCBepJmM2qRDfMi186X2NA1S9IU/AU4fqXxWC/TLrADgzlD4zCLoDfh8hBcQAUr0cglrq7A/XRIFmgujJKy3O/XrSdjLNMcuGaUS5BL2OixNbovyvKoTdhhPwDctTqm77kiV9awj+6ckV4+Qwet0KRoXj72b2MxlEwFDp6n5dHfTYjgueodEbSxfZ3o6B0kIpet2uMlYDN8QEGLvIWFOCfuTxPqrguXBZz3dqV9FxF2mObadKIclE7Y7LI/tDfa+4ip1H6Avga/uj668bc/L6yD5JRdXjpIAcMNR+DjsrdRmyJ4ITOSyqq4/BNzBkDAZz0eLlP1N7+HhZL+WwI5/GpQM9ux4KZFwhhxXqMThIMXRg8+6xPg33lcLgrxkEuZjVn6nnw4kdd4XRhZRVrtpuHlPeDX8Fmuvz2BAz8mCM9baa60mO4aW/b9JgXgXGagOP2z1HItal6OEh1hcaXL12M2y7L9mabPZ1f4fN0aQeknewEhNpn1DkLCkJ2jadbXR6h1E3GPFw/5I7wAoQIWnPXbVMjJmy5tQFOwHiz11jQ9qXREQ9grqxEMWRU3AWueF9Cq2II2OGJuAvGMzymS226yrvNsINVbqB/hxKUVYfXPbhKghQ9J7WGfYQsHNy8MxKCqHYz6S29rYX4IaAW8gxEj+NehaJ4cokzSVb7OcdVgw5cWXxfASHXWyhBgAoaVJ2oAXRLwpmpSFtxeYlFzVE4PxUdhg2hh+WU28gDNnhgjlmjCH8/P7ifwguTv67Q8mWmg0SxoXmy8wYxV6albdl2U4tpLigMepjHMkCxnQwWC+U69a/vZfJNOg43G3TFdEuDZW0szOy41iUQ/btEyfjR/3LZVqSEnEt50NLf7XFKazTsPQB+jweeRZL477wK5AIEa7S5gTBmZhiFxRXRKLeDYe4mWRbS20pm/xYRNSOdL+be3LS79OmU6V749y4FJN1Xr9kgMEp0aURpDxfu/0wruLEXc8t8R7ezsCm6DyGCVjyV2lgRSaiOf18CRK5PICE/JxB5BrHwHFcH9L03h+2VmEuJRPoW2zaYC6obu2yEUFxsHrsgfZdmFQVNARvcLqzqpSNTqBQt1mt8sTVzR7PVl2cVCi4Uiiot6zEnGYIjudPqDNUNHt8df51feG0lA/Eo4RLoBEkUzC+mQo65gDxLuAz8w0vAJu4QH6kek4n1xX50JHic4z/CRA35jn0JmeoMnjNDRbxDWUxvRnHkTyvzMYKI8fYdgUl4OMO3bPhm1VT+IS+2+HRztQ4UJvxvVgCEC/Jnp47Lv+7zqwsGSEzGevMWB7quwjyFXvU5Zt7dtkcLmSZkN5vyl+9mWNiBntnIP/5q0M/Yyo09NTaTEIlUNQCP2prhGWFgvf6bAZvqPMWkEO3VodoTlbcCNRIQ/xF+CdjfNvO2UC6yizqtBH2W3PTlScMPrYqWSLJ4O9l0y+hHOiDQRnus8tl1TwPvL+6kB39chQQRr5tvDL9yrsP91G/TI4jRy8tNEn5hrfTKnxiRClEx0tvc+6pADrjNAXlx3HVj8+3xX5zYR5b1ryzrLn1pbO83HbNQ0gIwmWByIjF7dkupH3YTY/ROOb+BtLCsJEn+G3kQo+4+Pel2hrZxNu3Z1SNAHiFeokQFYR4c46zgYqT//UTObbqHoJ9E58Ecdbvpx7avfnJlEcMQAIA++wnhf895DoBCJ/3/DUvrp9opcWLGgYWEwFYOIhxkG/PiYibFZMGKMxAeZ4dEalL2XdvM5AgppQpyDC7D0yWdusRhhBhcUEiPnmmB2ZShBmAiwdzCkStB1WtRgVEGKPF0M+vY6D4Sd+HBwyo+MQRFodRlaPQ5Hi/Vg0oohcQwSibMR3tApe9tjL5MCcBzfuvLggHUzw3VAmS6kM2bZuL0/VNKqML75am3eVXq0ZllmwYpk5GBzKquCZizL1CvlyjBdNsXgqdYZV5LFgSeQSrZuTK/o0ZyoUKVsQ1fdeBQ/L3KbL9+QikDsxjTCV1xAzMBGgw0azu4jYhl6l/KwzKmGeijySIrOK1ZTInW49sWLrF8pOWM7G6mB0FyISR4E4OI4WBZGLYHVw5uDhxjpiHcfYBcsCe/3H1WNrlrxwgPioftXZaCw2BgFc+MqZTFjicMNGcmPGslDoc3ECQDDDAXMZdMQ4TGPGrARjzYzRbIMIB9syqGxYwsACAA==";function $l({parent:i,mat:t,matNoi:e}){let n=new te;i.add(n);let s=(a,l,c=0,h=0,d=0)=>{let u=new ie(a,l);return u.position.set(c,h,d),u.castShadow=u.receiveShadow=!0,n.add(u),u},r=(a,l=56)=>new Ri(a.map(c=>new vt(c[0],c[1])),l),o=(a,l,c,h=20)=>s(new We(new Je(a.map(d=>new Y(...d))),h,l,8),c);s(r([[0,.055],[.13,.06],[.215,.1],[.248,.165],[.225,.235],[.195,.265],[.2,.285],[.25,.318],[.246,.334],[.212,.33],[.195,.29],[0,.29]]),t);for(let[a,l]of[[.218,.102],[.232,.222],[.197,.27],[.249,.326]])s(new ye(a,.009,8,56),e,0,l,0).rotation.x=Math.PI/2;for(let a=0;a<24;a++){let l=a/24*6.2832;s(new he(.02,8,6),e,Math.cos(l)*.2,.09,Math.sin(l)*.2).scale.set(.8,1.5,.8)}for(let a of[-1,1]){let l=s(new ye(.048,.007,8,28),e,0,.165,a*.249);for(let[c,h,d,u]of[[.062,.008,0,.024],[.046,.008,0,.004],[.064,.008,0,-.018],[.008,.066,0,0]])s(new Ye(c,h,.008),e,d,.165+u,a*.25);for(let c of[-1,1])o([[c*.065,.165,a*.238],[c*.11,.195,a*.222],[c*.15,.175,a*.198],[c*.13,.145,a*.208],[c*.105,.162,a*.222]],.007,e,24)}for(let a of[-1,1])o([[a*.2,.27,0],[a*.3,.3,0],[a*.325,.385,0],[a*.275,.415,0],[a*.25,.375,0],[a*.275,.355,0]],.019,t,32),o([[a*.23,.17,0],[a*.305,.215,0],[a*.3,.3,0]],.015,t),s(new he(.028,10,8),e,a*.296,.302,0);for(let a=0;a<3;a++){let l=a*6.2832/3+Math.PI/2,c=Math.cos(l),h=Math.sin(l);o([[c*.17,.12,h*.17],[c*.225,.07,h*.225],[c*.19,.012,h*.19]],.03,t),s(new he(.042,10,8),e,c*.21,.098,h*.21),s(new he(.036,10,8),t,c*.19,.022,h*.19).scale.y=.6}return n}function M0(i){let t=7,e=()=>(t=t*16807%2147483647)/2147483647;function n(U,V,Z){let E=document.createElement("canvas");E.width=U,E.height=V,Z(E.getContext("2d"),U,V);let G=new an(E);return G.colorSpace=Ie,G.anisotropy=8,G}function s(U,V){return n(512,512,(Z,E,G)=>{Z.fillStyle=U,Z.fillRect(0,0,E,G);for(let y=0;y<260;y++){let I=e()*G,N=2+e()*9,L=.004+e()*.012,B=e()*6;Z.strokeStyle=e()<.7?V:"rgba(190,110,60,.14)",Z.lineWidth=.5+e()*2.2,Z.beginPath();for(let g=0;g<=E;g+=8)Z.lineTo(g,I+Math.sin(g*L+B)*N);Z.stroke()}})}let r=s("#4a1c0e","rgba(20,4,0,.45)"),o=new Qe({map:r,roughness:.38,clearcoat:.6,clearcoatRoughness:.25}),a=new Qe({color:7211784,roughness:.32,clearcoat:.8,clearcoatRoughness:.2}),l=new Ue({color:14724424,metalness:1,roughness:.3}),c=new Ue({color:9067044,metalness:.95,roughness:.34}),h=(U,V=.6,Z={})=>new Ue(Object.assign({color:U,roughness:V},Z)),d=new Qe({color:15855592,roughness:.12,clearcoat:1});function u(U,V,Z=0,E=0,G=0,y=i){let I=new ie(U,V);return I.position.set(Z,E,G),I.castShadow=I.receiveShadow=!0,y.add(I),I}let f=(U,V,Z,E=.02)=>new xr(U,V,Z,3,Math.min(E,U/2.1,V/2.1,Z/2.1)),p=(U,V=48)=>new Ri(U.map(Z=>new vt(Z[0],Z[1])),V),v=U=>new he(U,24,18),m=(U,V,Z,E=24)=>new De(U,V,Z,E),_=(U,V,Z,E,G,y,I)=>{let N=u(new ye(U,V,10,48),Z,E,G,y,I);return N.rotation.x=Math.PI/2,N},T=(U=0,V=0,Z=0)=>{let E=new te;return E.position.set(U,V,Z),i.add(E),E};function C(U,V,Z,E=.1){let G=T();u(f(U,V,.09),l,0,0,0,G);let y=u(new Ee(U-.07,V-.07),new Ue({map:Z,roughness:.55,metalness:.15,emissive:16777215,emissiveMap:Z,emissiveIntensity:E,envMapIntensity:.4}),0,0,.047,G);return y.castShadow=!1,G}function R(){let U=T(0,3.6,-1.17);u(f(3.12,.96,.07,.03),l,0,0,-.04,U),U.add(sn(3.04,.88,(E,G,y,I)=>{An(E,0,0,G,y,y*.19),E.strokeStyle=nn(200),E.lineWidth=5,E.strokeRect(y*.23,y*.23,G-y*.46,y*.54),["\u5149","\u6D41","\u5FB7"].forEach((N,L)=>Fn(E,N,G/2+(L-1)*y*.66,y*.51,y*.49));for(let N of[-1,1]){let L=G/2+N*y*1.3;si(E,L,y/2,y*.12),bs(E,L,y*.34,y*.09,N,y*.035,200,1.5),bs(E,L,y*.66,y*.09,-N,y*.035,200,-1.5)}},{depth:.085}));let V=sn(2.2,.55,(E,G,y)=>{let I=G/2,N=y*.62,L=y*.25;for(let B=-6;B<=6;B++){let g=-Math.PI/2+B*.29;vr(E,I+Math.cos(g)*L*.9,N+Math.sin(g)*L*.9,g,y*(B%2?.24:.34),y*.05,200)}E.fillStyle=nn(230),E.beginPath(),E.arc(I,N,L,0,7),E.fill(),bs(E,I,N,L*.72,1,L*.16,110);for(let B of[-1,1])xn(E,I+B*L*1.3,y*.8,I+B*G*.47,y*.88,y*.11,5),bs(E,I+B*L*1.9,y*.6,y*.17,B,y*.07,220,2)},{cut:(E,G,y)=>{E.moveTo(0,y),E.quadraticCurveTo(G*.28,y*.55,G*.38,y*.2),E.quadraticCurveTo(G/2,-y*.2,G*.62,y*.2),E.quadraticCurveTo(G*.72,y*.55,G,y)},depth:.07});V.position.set(0,4.34,-1.17),i.add(V),[["\u7956\u529F\u5B97\u5FB7\u5343\u5E74\u76DB",1.93],["\u5B50\u5B5D\u5B6B\u8CE2\u842C\u4EE3\u69AE",-1.93]].forEach(([E,G])=>{let y=T(G,2.45,-1.02);u(f(.56,3.1,.07,.03),l,0,0,-.04,y),y.add(sn(.5,3.04,(I,N,L)=>{An(I,0,0,N,L,N*.17),[...E].forEach((B,g)=>{let S=L*.1+g*L*.8/6;Fn(I,B,N/2,S,N*.52)})},{depth:.07}))});let Z=sn(3.3,1,(E,G,y,I)=>{E.strokeStyle=nn(230),E.lineWidth=12,E.strokeRect(4,4,G-8,y*.1),Dh(E,8,y*.165,G-8,y*.165,y*.025),xn(E,20,y*.31,G-20,y*.31,y*.09,14),si(E,G/2,y*.37,y*.15);for(let N of[-1,1]){let L=G/2+N*G*.445;xn(E,L,y*.36,L,y*.96,y*.085,4),si(E,L,y*.37,y*.1),xn(E,L-N*G*.04,y*.45,G/2+N*G*.14,y*.36,y*.05,8)}},{depth:.06,cut:(E,G,y)=>{E.moveTo(0,0),E.lineTo(G,0),E.lineTo(G,y),E.lineTo(G*.9,y),E.bezierCurveTo(G*.91,y*.55,G*.8,y*.6,G*.72,y*.44),E.bezierCurveTo(G*.66,y*.58,G*.56,y*.38,G*.5,y*.56),E.bezierCurveTo(G*.44,y*.38,G*.34,y*.58,G*.28,y*.44),E.bezierCurveTo(G*.2,y*.6,G*.09,y*.55,G*.1,y),E.lineTo(0,y),E.closePath()}});Z.position.set(0,2.5,-1.07),i.add(Z)}function b(U,V,Z,E,G){u(f(U,.11,V,.03),o,0,Z-.055,G),u(f(U-.06,.03,.03),l,0,Z-.115,G+V/2-.02);let y=U-.3,I=sn(y,.4,(L,B,g)=>{An(L,0,0,B,g,g*.2);for(let S of[-1,1])xn(L,B/2+S*g*.45,g/2,B/2+S*(B/2-g*.4),g/2,g*.14,6);L.fillStyle="#000",L.beginPath(),L.arc(B/2,g/2,g*.34,0,7),L.fill(),L.strokeStyle=nn(230),L.lineWidth=g*.04,L.stroke(),L.fillStyle=nn(255),L.font=g*.46+"px Tho, serif",L.textAlign="center",L.textBaseline="middle",L.fillText("\u58FD",B/2,g/2)},{depth:.045});I.position.set(0,Z-.33,G+V/2-.09),i.add(I);let N=Z-.1-E;for(let L of[-1,1])for(let B of[-1,1]){let g=L*(U/2-.14),S=G+B*(V/2-.13);u(f(.17,N,.17,.05),o,g,E+N/2,S);for(let P of[Z-.56,E+.3])u(f(.2,.05,.2,.02),l,g,P,S);u(f(.26,.13,.26,.06),l,g,E+.065,S)}}b(3.9,1.5,0,-1.9,-.45),b(3,.95,-.82,-1.9,.9),R();function x(U,V,Z,E){let G=new Tn;return G.moveTo(0,0),G.quadraticCurveTo(V,U*.45,0,U),G.quadraticCurveTo(-V,U*.45,0,0),u(new ms(G,12),Z,0,0,0,E)}let w=n(512,512,(U,V,Z)=>{U.fillStyle="#c8913c",U.fillRect(0,0,V,Z);for(let E=0;E<1400;E++)U.fillStyle=e()<.5?"rgba(90,50,10,.07)":"rgba(255,225,150,.06)",U.beginPath(),U.arc(e()*V,e()*Z,1+e()*7,0,7),U.fill()}),k=n(1024,256,(U,V,Z)=>{U.fillStyle="#666",U.fillRect(0,0,V,Z),U.lineCap="round";for(let E of[Z*.18,Z*.82])Dh(U,0,E,V,E,7);for(let E=0;E<6;E++){let G=(E+.5)*(V/6);si(U,G,Z/2,Z*.2),bs(U,G+V/12,Z/2,Z*.16,E%2?1:-1,12,220)}});k.colorSpace=ii,k.wrapS=Wi;let z=new Qe({map:w,metalness:1,roughness:.24,clearcoat:.5,clearcoatRoughness:.15,envMapIntensity:1.7}),$=z.clone();$.bumpMap=k,$.bumpScale=6;let j=(U,V,Z,E,G,y=40)=>{let I=new Je(U.map(S=>new Y(...S))),N=new We(I,y,1,14),L=N.attributes.position,B=new Y,g=new Y;for(let S=0;S<=y;S++){I.getPointAt(S/y,g);let P=V+(Z-V)*(S/y);for(let M=0;M<=14;M++){let O=S*15+M;B.fromBufferAttribute(L,O).sub(g).multiplyScalar(P).add(g),L.setXYZ(O,B.x,B.y,B.z)}}return u(N,E,0,0,0,G)};{let U=T(0,0,-.45);u(f(.62,.06,.4),o,0,.03,0,U),u(f(.54,.05,.34),l,0,.085,0,U);for(let V=0;V<3;V++){let Z=V*Math.PI*2/3+Math.PI/2,E=Math.cos(Z),G=Math.sin(Z);j([[E*.15,.36,G*.15],[E*.22,.27,G*.22],[E*.17,.17,G*.17],[E*.21,.12,G*.21]],.055,.028,z,U,20),u(v(.045),z,E*.19,.3,G*.19,U)}u(p([[0,.26],[.15,.27],[.25,.34],[.29,.44],[.26,.53],[.2,.58],[.2,.62],[.255,.65],[.26,.68],[.22,.69]],96),$,0,0,0,U);for(let V of[.34,.58,.66])_(V===.34?.25:V===.58?.205:.262,.012,l,0,V,0,U);u(p([[.23,.68],[.2,.74],[.13,.81],[.06,.85],[.06,.88],[0,.88]],96),$,0,0,0,U);for(let V of[-1,1])j([[V*.24,.54,0],[V*.37,.6,0],[V*.39,.73,0],[V*.3,.79,0],[V*.26,.69,0]],.036,.022,z,U),u(v(.03),z,V*.39,.73,0,U);u(v(.065),z,0,.93,-.01,U).scale.set(1,.85,1.25),u(v(.048),z,0,1,.07,U),u(v(.026),z,0,.985,.115,U);for(let V of[-1,1])u(new Ze(.016,.05,10),z,V*.03,1.052,.06,U).rotation.z=-V*.5,j([[V*.04,.93,.05],[V*.05,.875,.09]],.022,.018,z,U,8);j([[0,.94,-.08],[0,1.02,-.13],[0,1.08,-.08]],.028,.008,z,U,16)}for(let U of[-1,1]){let V=T(U*.82,0,-.3);V.scale.set(U<0?1:-1,1,1),u(f(.42,.05,.28),o,0,.025,0,V),u(new he(.15,40,20,0,Math.PI*2,0,Math.PI/2),$,-.01,.07,0,V).scale.set(1.15,.6,.85),_(.15,.014,z,-.01,.07,0,V).scale.set(1.15,.85,1),j([[.13,.085,0],[.2,.1,0],[.235,.15,0]],.032,.026,z,V,12),u(v(.035),z,.245,.16,0,V).scale.set(1.3,.9,1);for(let[Z,E]of[[.1,.11],[-.1,.11],[.1,-.11],[-.1,-.11]])u(v(.035),z,Z,.07,E,V).scale.y=.6;for(let Z of[-.045,.045]){j([[.02,.15,Z],[-.035,.37,Z],[0,.6,Z]],.015,.022,z,V,16);for(let E of[-.04,0,.04])j([[.02,.165,Z],[.085,.15,Z+E]],.01,.004,z,V,6)}u(v(.13),$,-.03,.66,0,V).scale.set(1.25,.82,.8);for(let Z of[-1,1])for(let E=0;E<6;E++){let G=x(.3-E*.018,.05,z,V);G.position.set(.03-E*.012,.73-E*.028,Z*(.095+E*.004)),G.rotation.z=1.85+E*.1,G.rotation.y=Z*.12}for(let Z=-2;Z<=2;Z++)j([[-.14,.66,Z*.02],[-.27,.62,Z*.04],[-.34,.5+Math.abs(Z)*.02,Z*.055]],.022,.004,z,V,16);j([[.06,.69,0],[.18,.8,0],[.11,.93,0],[.07,1.05,0],[.12,1.13,0]],.052,.022,z,V,48),u(v(.037),z,.13,1.14,0,V).scale.x=1.3,j([[.16,1.138,0],[.3,1.1,0]],.017,.003,z,V,10);for(let Z of[-.028,.028])u(v(.008),h(1707269,.2),.145,1.15,Z,V);j([[.11,1.175,0],[.06,1.2,0],[.01,1.18,0]],.009,.003,z,V,10);for(let Z=0;Z<5;Z++){let E=new te;E.position.set(.3,1.09,0),E.rotation.y=Z*1.26,V.add(E),x(.085,.035,z,E).rotation.x=.5}u(v(.018),l,.3,1.11,0,V)}for(let U of[-1.5,1.5]){let V=T(U,0,-.66);u(p([[0,0],[.13,0],[.135,.04],[.085,.08],[.082,.5],[.115,.58],[.12,.6],[.095,.6],[.075,.52]],64),$,0,0,0,V);for(let Z of[.09,.3,.48])_(.087,.009,l,0,Z,0,V);for(let Z=0;Z<9;Z++){let E=Z*2.4,G=.015+Z%3*.018;u(m(.005,.005,.45,6),h(9198124,.9),Math.cos(E)*G,.68,Math.sin(E)*G,V).rotation.set(Math.sin(E)*G*1.4,0,-Math.cos(E)*G*1.4)}}let J=new Y(0,0,.02);{let U=T(J.x,0,J.z);$l({parent:U,mat:$,matNoi:z}),u(m(.2,.2,.02,48),h(9274745,1),0,.29,0,U)}let tt=[],ot=n(64,128,U=>{let V=U.createRadialGradient(32,86,2,32,76,52);V.addColorStop(0,"rgba(255,255,230,1)"),V.addColorStop(.3,"rgba(255,200,80,.95)"),V.addColorStop(.65,"rgba(255,110,20,.45)"),V.addColorStop(1,"rgba(255,80,0,0)"),U.fillStyle=V,U.beginPath(),U.moveTo(32,4),U.bezierCurveTo(44,46,62,70,56,96),U.bezierCurveTo(48,128,16,128,8,96),U.bezierCurveTo(2,70,20,46,32,4),U.fill()});for(let U of[-1.2,1.2]){let V=T(U,0,-.18);u(p([[0,0],[.18,0],[.185,.03],[.15,.06],[.16,.09],[.07,.14],[.035,.22],[.055,.27],[.095,.33],[.09,.38],[.04,.44],[.03,.52],[.05,.56],[.03,.6],[.035,.66],[.13,.71],[.135,.735],[.11,.735],[0,.72]],80),z,0,0,0,V);for(let[G,y]of[[.165,.05],[.095,.355],[.133,.728]])_(G,.01,l,0,y,0,V);u(m(.056,.06,.46,32),h(11735564,.35,{emissive:2753024}),0,.96,0,V),u(m(.004,.004,.04,6),h(2236962,1),0,1.21,0,V);let Z=new jn(new Gn({map:ot,blending:Li,depthWrite:!1,color:16763024}));Z.center.set(.5,.15),Z.position.set(0,1.21,0),Z.scale.set(.1,.22,1),V.add(Z);let E=new Pi(16752704,1.6,5,1.8);E.position.set(0,1.35,.2),V.add(E),tt.push({f:Z,l:E,p:U})}let st={},rt=(U,V)=>{let Z=new te;V(Z),Z.visible=!1,i.add(Z),st[U]={g:Z,t:0}},ht=h(3107626,.55,{side:Se});rt("hoa",U=>{u(p([[0,0],[.11,0],[.16,.12],[.17,.24],[.07,.4],[.065,.5],[.11,.55],[.085,.55],[0,.5]]),d,-1.66,0,-.1,U);let E=h(15899572,.5,{side:Se}),G=h(16773870,.5,{side:Se});[[0,1.3,0],[-.22,1.08,.06],[.2,1.12,.03],[-.06,.96,.17],[.14,.9,.16]].forEach(([y,I,N],L)=>{u(new We(new Yi(new Y(-1.66,.45,-.1),new Y(-1.66+y*.2,.8,-.1+N*.3),new Y(-1.66+y,I,-.1+N)),16,.011,6),ht,0,0,0,U);let B=new te;B.position.set(-1.66+y,I,-.1+N),B.rotation.x=.35,U.add(B);for(let g=0;g<2;g++)for(let S=0;S<8;S++){let P=new te;P.rotation.y=S/8*Math.PI*2+g*.4,B.add(P);let M=x(.15-g*.03,.07,L%3===2?G:E,P);M.rotation.x=1.05-g*.6}u(v(.028),h(15254842,.6),0,.02,0,B)});for(let y=0;y<6;y++){let I=new te;I.position.set(-1.66,.55,-.1),I.rotation.y=y*1.1,U.add(I),x(.36,.13,ht,I).rotation.x=.9+y%2*.35}});function H(U,V,Z,E,G){u(p([[0,0],[E*.5,0],[E*.3,.05],[E*.25,.13],[E,.17],[E*1.05,.2],[E*.95,.2],[0,.18]]),c,U,V,Z,G)}rt("qua",U=>{H(1.64,0,-.1,.3,U),u(v(.15),h(11122746,.55),1.64,.34,-.1-.04,U);for(let E=0;E<5;E++){let G=new Yi(new Y(-.2,.08,0),new Y(0,-.05,0),new Y(.2,.1,0)),y=u(new We(G,16,.036,10),h(14267946,.45),1.64+(E-2)*.012,.23,-.1+.08+E*.04,U);y.rotation.y=(E-2)*.09}[[-.17,.27,.07,15235343],[.18,.27,.06,15235343],[.1,.42,.03,12788250],[-.11,.42,.02,14239772]].forEach(([E,G,y,I])=>u(v(.08),h(I,.45),1.64+E,G,-.1+y,U))}),rt("tra",U=>{u(f(.62,.035,.24),a,-.62,.018,.14,U);for(let V of[-1,0,1]){let Z=-.62+V*.19;u(p([[0,0],[.04,0],[.07,.1],[.062,.1],[.038,.015],[0,.015]]),d,Z,.035,.14,U),u(m(.058,.058,.004),h(V?9071134:12572902,.05),Z,.115,.14,U)}}),rt("ruou",U=>{u(p([[0,0],[.09,0],[.13,.08],[.13,.18],[.04,.31],[.033,.42],[.05,.45],[0,.45]]),d,.95,0,.1,U),_(.128,.008,l,.95,.13,.1,U),u(v(.038),a,.95,.47,.1,U),u(f(.5,.035,.2),a,.52,.018,.17,U);for(let V of[-1,0,1])u(p([[0,0],[.028,0],[.05,.075],[.043,.075],[.025,.012],[0,.012]]),d,.52+V*.15,.035,.17,U)});let q=-.82;rt("banh",U=>{let V=h(3495711,.7),Z=h(14272906,.8);[[0,0],[0,.13]].forEach(([,E],G)=>{let y=new te;y.position.set(-1.1,q+.065+E,.82),y.rotation.y=G*.3,U.add(y),u(f(.38,.125,.38,.025),V,0,0,0,y);for(let I of[-.09,.09])u(f(.014,.135,.39),Z,I,0,0,y),u(f(.39,.135,.014),Z,0,0,I,y)}),H(-.62,q,1.14,.17,U),[[0,.24,0],[-.07,.23,.04],[.07,.23,.04],[0,.23,-.07],[0,.31,0]].forEach(([E,G,y],I)=>u(m(.055,.06,.055),h(I%2?13212245:14200938,.65),-.62+E,q+G,1.14+y,U))}),rt("co",U=>{u(m(.6,.57,.035,64),c,.05,q+.018,.88,U),_(.59,.016,l,.05,q+.04,.88,U);let V=(Z,E,G,y)=>{u(p([[0,0],[G*.6,0],[G,.05],[G*.93,.055],[G*.55,.018],[0,.018]]),d,Z,q+.035,E,U),y(Z,q+.06,E)};V(-.2,.74,.21,(Z,E,G)=>{let y=u(v(.14),h(12595228,.75),Z,E-.01,G,U);y.scale.y=.62;for(let I=0;I<90;I++){let N=e()*6.28,L=Math.sqrt(e())*.13;u(v(.011),h(13910826,.6),Z+Math.cos(N)*L,E-.01+.087*Math.sqrt(Math.max(0,1-(L/.14)**2)),G+Math.sin(N)*L,U).castShadow=!1}}),V(.26,.86,.27,(Z,E,G)=>{let y=new Qe({color:13208108,roughness:.42,clearcoat:.5}),I=(N,L,B,g,S,P,M)=>{let O=u(v(N),y,Z+S,E+P,G+M,U);return O.scale.set(L,B,g),O};I(.12,1.3,.8,.95,.02,.08,0),I(.06,1,.9,.9,.16,.1,0);for(let N of[-1,1])I(.075,1.35,.6,.3,.03,.13,N*.1).rotation.z=.45;u(new We(new Je([new Y(Z-.08,E+.1,G),new Y(Z-.155,E+.16,G),new Y(Z-.165,E+.215,G)]),14,.028,10),y,0,0,0,U),I(.034,1.15,1,.85,-.172,.222,0),u(new Ze(.01,.035,8),y,Z-.218,E+.216,G,U).rotation.z=Math.PI/2+.15,u(v(.022),h(10292504,.7),Z-.232,E+.206,G,U),u(v(.016),h(10295826,.7),Z-.17,E+.257,G,U).scale.set(1.5,.8,.4)}),V(-.28,1.08,.13,(Z,E,G)=>{for(let y=0;y<6;y++)u(m(.028,.028,.1),h(13209469,.6),Z+(y%3-1)*.06,E+(y>2?.045:0),G,U).rotation.x=Math.PI/2}),V(.18,1.14,.12,(Z,E,G)=>{u(v(.075),h(7311156,.7),Z,E-.01,G,U).scale.y=.5})}),rt("trau",U=>{H(.98,q,1.16,.2,U);for(let V=0;V<7;V++){let Z=new te;Z.position.set(.96,q+.205+V*.004,1.16),Z.rotation.y=V*.9,U.add(Z),x(.18,.11,h(4160812,.5,{side:Se}),Z).rotation.x=Math.PI/2-.08}for(let[V,Z]of[[0,0],[.07,.04],[-.04,.07]])u(v(.038),h(7114543,.4),.98+V,q+.27,1.14+Z,U).scale.y=1.35}),rt("ma",U=>{let V=h(15318335,.75);for(let Z=0;Z<9;Z++){let E=u(f(.3,.018,.22,.004),V,1.24+(e()-.5)*.02,q+.01+Z*.02,.74,U);E.rotation.y=(e()-.5)*.15}u(f(.11,.004,.11),h(11735564,.5),1.24,q+.19,.74,U)});for(let U in st)st[U].g.visible=!0;return u(f(2.3,.84,.5),o,0,.42,-.98),u(f(2.32,.03,.52),l,0,.83,-.98),{flames:tt}}function S0({parent:i,mesh:t,vang:e,x:n,y:s,z:r,s:o=.092}){let a=new te;a.position.set(n,s,r),a.scale.setScalar(o),i.add(a);let l=(H,q,U=0,V=0,Z=0)=>t(H,q,U,V,Z,a),c=e.clone();c.vertexColors=!0,c.metalness=.82,c.roughness=.38,c.emissiveIntensity=.7,c.side=Vn;let h=e.clone();h.color.setHex(14459958),h.roughness=.42;let d=e.clone();d.color.setHex(15380800),d.roughness=.5;let u=e.clone();u.color.setHex(16507808),u.roughness=.2;let f=e.clone();f.color.setHex(3810308),f.roughness=.12,f.emissive=new Yt(0);let p=e.clone();p.color.setHex(9067538),p.roughness=.2;let v=e.clone(),m=(H,q)=>Math.exp(-((H/q)**2)),_=(H,q,U,V,Z,E)=>m(H-U,Z)*m(q-V,E),T=(H,q,U)=>{let V=Math.min(1,Math.max(0,(U-H)/(q-H)));return V*V*(3-2*V)},C=(H,q)=>{if(q<=H[0][0])return H[0][1];for(let U=1;U<H.length;U++)if(q<=H[U][0]){let[V,Z]=H[U-1],[E,G]=H[U],y=H[Math.max(0,U-2)][1],I=H[Math.min(H.length-1,U+1)][1],N=(q-V)/(E-V);return .5*(2*Z+(G-y)*N+(2*y-5*Z+4*G-I)*N*N+(3*Z-y-3*G+I)*N*N*N)}return H[H.length-1][1]},R=[[-1.2,.03],[-1.13,.3],[-1,.47],[-.82,.63],[-.6,.79],[-.32,.9],[-.05,.96],[.2,.93],[.45,.95],[.72,.94],[.95,.8],[1.1,.52],[1.2,.02]],b=[[-1.2,.3],[-1.13,.6],[-1,.74],[-.82,.8],[-.6,.85],[-.3,.9],[0,.89],[.25,.95],[.5,.97],[.75,.9],[.95,.72],[1.1,.45],[1.2,.05]],A=[[-1.2,.02],[-.9,.2],[-.6,.45],[-.2,.82],[.2,1.05],[.6,1.08],[.95,.85],[1.2,.05]],x=H=>-.615-.3*H*H+.012*Math.cos(H*20)*m(H,.12);function w(H,q){let U=Math.abs(H),V=0;V+=.11*_(U,q,.38,.33,.27,.085),V+=.035*_(H,q,0,.36,.11,.1),V-=.018*_(U,q,.072,.38,.024,.09),V+=.045*_(U,q,.34,.66,.26,.19);for(let[N,L]of[[.6,.009],[.74,.007]])V-=L*m(q-N-.02*Math.cos(H*7),.022)*m(H,.45);V-=.2*_(U,q,.38,.13,.19,.125),V+=.016*_(U,q,.37,-.05,.18,.05),V-=.04*_(U,q,.88,.42,.15,.25),V+=.16*_(U,q,.63,-.1,.15,.11),V-=.11*_(U,q,.58,-.5,.15,.17);let Z=T(.36,-.29,q)*T(-.43,-.31,q);V+=Z*(.27+.02*m(q-0,.1))*m(H,.075+.055*T(.2,-.3,q)),V+=.1*_(H,q,0,-.27,.095,.075),V+=.14*_(U,q,.14,-.32,.065,.062),V-=.05*m(Math.hypot(U-.14,(q+.32)*1.1)-.095,.018)*T(.12,.17,U),V-=.05*_(U,q,.085,-.395,.045,.02);let E=Math.min(1,Math.max(0,(-.3-q)/.42));q<-.26&&q>-.8&&(V+=(-.1*m(U-(.23+.27*Math.pow(E,.8)),.032)+.055*m(U-(.32+.27*Math.pow(E,.8)),.055))*m(q+.52,.22)),V+=.02*_(U,q,.055,-.49,.022,.06)-.022*_(H,q,0,-.49,.028,.065),V+=.06*_(H,q,0,-.63,.34,.16);let G=x(H),y=T(.34,.2,U),I=G+.066-.018*m(H,.06)+.01*m(U-.09,.06)-.2*H*H;return V+=.11*y*T(I+.012,I-.008,q)*T(G-.004,G+.025,q),V+=.135*T(.31,.1,U)*m(q-(G-.068),.046),V-=.085*T(.34,.26,U)*m(q-G,.014),V-=.035*_(H,q,0,-.775,.2,.038),V-=.03*_(U,q,.33,G,.035,.035),V+=.085*_(H,q,0,-.93,.25,.11),V}let k=(H,q)=>{let U=Math.max(.03,C(R,q)),V=Math.min(.985,Math.abs(H)/U),Z=Math.pow(V,1/.86),E=Math.sqrt(1-Z*Z);return C(b,q)*Math.pow(E,.82)+w(H,q)*T(.2,.7,E)};{let H=Ot?150:240,q=Ot?170:260,U=[],V=[],Z=[];for(let G=0;G<=q;G++){let y=G/q*2-1,I=-.1+(y<0?1.1:1.3)*(.6*y+.4*y*y*y),N=Math.max(.001,C(R,I)),L=C(b,I),B=C(A,I);for(let g=0;g<=H;g++){let S=g/H*2-1,P=Math.PI*(.38*S+.62*S*S*S),M=Math.sin(P),O=Math.cos(P),W=N*Math.sign(M)*Math.pow(Math.abs(M),.86),K=T(.2,.7,O),nt=(O>=0?L:-B)*Math.pow(Math.abs(O),.82)+(K>0?w(W,I)*K:0);U.push(W,I,nt);let ut=Math.abs(W),gt=x(W),dt=1,Ft=0;K>.3&&(dt-=.16*_(ut,I,.63,-.33,.17,.1)+.3*_(ut,I,.38,.2,.17,.06)+.5*m(I-gt,.012)*T(.34,.26,ut)+.55*_(ut,I,.085,-.398,.04,.018),dt-=.16*m(Math.hypot(ut-.14,(I+.32)*1.1)-.095,.016)*T(.12,.17,ut)+.14*m(I+.775,.028)*m(W,.18),I<-.28&&I>-.8&&(dt-=.45*m(ut-(.23+.27*Math.pow(Math.min(1,Math.max(0,(-.3-I)/.42)),.8)),.032)*m(I+.52,.2)),Ft=T(.3,.2,ut)*T(gt-.11,gt-.085,I)*T(gt+.075,gt+.045,I)),V.push(dt*(1-.08*Ft),dt*(1-.27*Ft),dt*(1-.34*Ft))}}for(let G=0;G<q;G++)for(let y=0;y<H;y++){let I=G*(H+1)+y,N=I+H+1;Z.push(I,I+1,N,N,I+1,N+1)}let E=new ve;E.setAttribute("position",new Xt(U,3)),E.setAttribute("color",new Xt(V,3)),E.setIndex(Z),E.computeVertexNormals(),l(E,c)}let z=(H,q,U,V=20,Z=E=>Math.pow(1-E,.75)*T(-.15,.12,E)+.04)=>{let E=new Je(H.map(B=>new Y(...B))),G=Ot?4:6;Ot&&(V=Math.max(6,Math.round(V*.55)));let y=new We(E,V,1,G),I=y.attributes.position,N=new Y,L=new Y;for(let B=0;B<=V;B++){E.getPointAt(B/V,L);let g=q*Z(B/V);for(let S=0;S<=G;S++){let P=B*(G+1)+S;N.fromBufferAttribute(I,P).sub(L).multiplyScalar(g).add(L),I.setXYZ(P,N.x,N.y,N.z)}}return y.computeVertexNormals(),l(y,U)},$=7,j=()=>($=$*16807%2147483647)/2147483647-.5;for(let H of[-1,1]){let q=H*.375,U=.13,V=.215,Z=.19,E=k(q,U)-V+.082,G=(B,g,S=0)=>E+Math.sqrt(Math.max(0,(V+S)**2-B*B-g*g)),y=B=>.16*B*H,I=B=>.078*Math.pow(Math.max(0,1-(B/Z)**2),.8)+y(B),N=B=>-.044*Math.max(0,1-(B/Z)**2)+y(B);l(new he(V,40,30),u,q,U,E);let L=(B,g,S,P,M)=>{let O=l(new he(V+g,32,8,0,Math.PI*2,0,Math.asin(B/(V+g))),S,q,U,E);O.rotation.x=Math.PI/2-Math.asin(M/V),O.rotation.z=-Math.asin(P/V)};L(.08,.0025,p,-H*.006,.006),L(.042,.0045,f,-H*.006,.006),l(new he(.012,10,8),u,q+.016,U+.028,G(.022,.022,.005));for(let[B,g,S]of[[I,1,.1],[N,-1,.078]]){let O=[],W=[],K=[];for(let gt=0;gt<=7;gt++)for(let dt=0;dt<=36;dt++){let Ft=-Z*1.12+dt/36*Z*2.24,Wt=gt/7,et=B(Ft)+g*S*Wt,Ne=G(Ft,et,.018),se=Ne*(1-T(.35,1,Wt))+(k(q+Ft,U+et)+.006)*T(.35,1,Wt);O.push(q+Ft,U+et,se);let me=1-.14*m(Wt-.45,.12)*(g>0?1:.5);W.push(me,me,me)}for(let gt=0;gt<7;gt++)for(let dt=0;dt<36;dt++){let Ft=gt*37+dt,Wt=Ft+36+1;g>0?K.push(Ft,Ft+1,Wt,Wt,Ft+1,Wt+1):K.push(Ft,Wt,Ft+1,Wt,Wt+1,Ft+1)}let nt=new ve;nt.setAttribute("position",new Xt(O,3)),nt.setAttribute("color",new Xt(W,3)),nt.setIndex(K),nt.computeVertexNormals(),l(nt,c);let ut=[];for(let gt=0;gt<=12;gt++){let dt=-Z+gt/12*Z*2;ut.push([q+dt,U+B(dt),G(dt,B(dt),.022)])}z(ut,g>0?.017:.0085,g>0?d:p,32,gt=>.45+.55*Math.sin(Math.PI*gt))}{let B=[];for(let g=0;g<=10;g++){let S=-Z*.9+g/10*Z*1.9,P=I(S)+.033;B.push([q+S,U+P,Math.max(k(q+S,U+P)+.008,G(S,P,.022))])}z(B,.0065,p,24,g=>Math.sin(Math.PI*(.05+.9*g)))}z([[q+H*Z*.95,U+y(H*Z),G(Z*.95,.02,.02)],[q+H*.22,U+.05,k(q+H*.22,U+.05)+.004],[q+H*.29,U+.085,k(q+H*.29,U+.085)-.004]],.008,d,10)}let J=H=>.285+.17*Math.pow(H,.85)-.02*Math.pow(H,6);for(let H of[-1,1])for(let q=0;q<110;q++){let U=q%55/54,V=.11+.56*U+j()*.02,Z=J(U)+j()*.085*(1-.6*U),E=V+.15+U*.04,G=J(Math.min(1.25,U+.27))+.012+j()*.03,y=(I,N,L)=>[H*I,N,k(I,N)+L];z([y(V,Z,-.006),y((V+E)/2,(Z+G)/2+.012,.026),y(E,G,.012)],.016*(1-.45*U*U),d,8)}let tt=(H,q)=>k(H,q),ot=h.clone();ot.color.setHex(13670960);for(let H of[-1,1])for(let q=0;q<44;q++){let U=q%22/21,V=.02+U*.16+j()*.012,Z=-.462-U*.04+j()*.02;z([[H*V,Z,tt(V,Z)-.006],[H*(V+.12),Z-.035,tt(V+.12,Z-.035)+.04],[H*(.46+U*.05),-.58-U*.05,tt(.46,-.6)+.08-U*.03],[H*(.64+U*.06+j()*.03),-.9-U*.1,.94-U*.08],[H*(.54+U*.09+j()*.05),-1.38-(1-U)*.3+j()*.08,1.02-U*.08],[H*(.68+U*.08),-1.62-(1-U)*.34,1-U*.08]],.028-U*.007,q%3?ot:h,30)}for(let H=0;H<144;H++){let q=H%3,U=(H/3|0)/47-.5,V=U*.56+j()*.02,Z=-.84-q*.08-U*U*.3+j()*.07,E=Math.sin(H*1.7)*.045,G=1.85-Math.abs(U)*1.4+j()*.22;z([[V,Z,tt(V,Z)-.02],[V*1.08+E,Z-G*.26,1.04-q*.055-U*U*.6],[V*.72-E,Z-G*.55,1.14-q*.05-U*U*.4],[V*.4+E*.8,Z-G*.8,1.17-q*.045],[V*.14-E*.3,Z-G,1.2-q*.04+j()*.07]],.031,h,34)}for(let H=-5;H<=5;H++){let q=H*.012;z([[q*.9,-.76,tt(q,-.76)-.008],[q*.8,-.86,tt(q,-.86)+.035],[q*.15,-1.02+Math.abs(q),tt(0,-.93)+.075]],.0105,H%2?ot:h,10)}let st=e.clone();st.color.setHex(12159016),st.roughness=.46;for(let H of[-1,1]){for(let q=0;q<14;q++){let U=q/13;z([[H*.9,.72,.46-U*.5],[H*.985,.48-U*.04,.34-U*.46],[H*1,.34-U*.1,.1-U*.46],[H*.9,.2-U*.2,-.3-U*.45]],.024,st,16)}for(let q=0;q<6;q++){let U=q/5;z([[H*.93,.42-U*.08,.4-U*.09],[H*.985,.24-U*.07,.36-U*.07],[H*.96,.08-U*.06,.34-U*.04]],.022,h,12)}}for(let H of[-1,1]){let q=(Z,E)=>z(Z.map(([G,y,I])=>[H*G,y,I]),E,e,24,()=>1);q([[.94,.14,.14],[1.04,.3,.02],[1.06,.16,-.14],[1.02,-.14,-.08],[.97,-.3,.03],[.93,-.22,.12]],.045),q([[.97,.1,.06],[1,.16,-.03],[.99,-.06,-.05],[.96,-.12,.03]],.03),l(new he(.17,20,14),e,H*.945,0,-.01).scale.set(.35,1.45,.9),l(new he(.09,16,12),e,H*.93,-.27,.02).scale.set(.5,1.2,.8)}l(new he(1,48,32,Math.PI*.94,Math.PI*1.12),st,0,.12,-.1).scale.set(1,1.08,1.02);for(let H=0;H<46;H++){let q=Math.PI*(.6+.8*(H/45)),U=Math.sin(q),V=Math.cos(q);z([[U*.99,.72,V*1.03-.1],[U*1.02,.15,V*1.04-.1],[U*.86,-.42,V*.9-.1],[U*.62,-.72,V*.62-.1]],.035,st,18)}let rt=e.clone();rt.color.setHex(13868084),rt.roughness=.42;let ht=(H,q,U,V,Z)=>{let E=[];for(let G=0;G<48;G++){let y=G/48*Math.PI*2,I=Math.sin(y),N=Math.cos(y),L=H+.1*N-.1+V*I,B=C(R,Math.min(1.05,L))+q,g=(N>=0?C(b,Math.min(1.05,L)):C(A,L))+q;E.push(new Y(B*Math.sign(I)*Math.pow(Math.abs(I),.86),L,g*Math.sign(N)*Math.pow(Math.abs(N),.82)))}l(new We(new Je(E,!0),160,U,12,!0),Z)};ht(.85,.12,.115,0,v),[[1.01,.18,.08],[1.17,.17,.12],[1.31,.07,.15]].forEach(([H,q,U],V)=>{ht(H,q,.12,U,V%2?v:rt),ht(H+.015,q-.006,.12,-U,V%2?rt:v)}),l(new he(1.11,56,28,0,Math.PI*2,0,Math.PI/2),v,0,1.17,-.09).scale.set(1,.62,1.08);for(let H of[-1,1]){let q=z([[H*.14,.78,-1.1],[H*.3,.3,-1.2],[H*.34,-.3,-1.13],[H*.42,-.85,-1.08]],.17,rt,24,V=>.55+.45*V),U=q.geometry.attributes.position;for(let V=0;V<U.count;V++)U.setZ(V,-1.14+(U.getZ(V)+1.14)*.45);q.geometry.computeVertexNormals()}{let H=C(b,.97)+.31;for(let q=0;q<8;q++){let U=q/8*6.2832;l(new he(.05,10,8),v,Math.cos(U)*.095,1.02+Math.sin(U)*.095,H-.03).scale.set(1,1,.6)}l(new he(.07,18,14),u,0,1.02,H)}return a}function b0({parent:i,mesh:t,x:e,y:n,z:s,k:r=1}){let o=new te;o.position.set(e,n,s),o.scale.setScalar(r),i.add(o);let a=(y,I,N,L)=>{let B=document.createElement("canvas");B.width=y,B.height=I,N(B.getContext("2d"),y,I);let g=new an(B);return L&&(g.colorSpace=Ie),g.anisotropy=8,g},l=new Ue({color:15907912,metalness:.92,roughness:.34,emissive:3810820,side:Se}),c=l.clone();c.color.setHex(12881708),c.roughness=.44;let h=(y,I=5)=>{let N=l.clone();return N.bumpMap=y,N.bumpScale=I,N},d=Ot?56:96,u=(y,I,N=0,L=0,B=0)=>t(y,I,N,L,B,o),f=(y,I,N,L,B,g)=>{let S=u(new he(y,Ot?14:24,Ot?10:18),I,N,L,B);return g&&S.scale.set(...g),S},p=(y,I,N,L=l,B=24)=>{let g=new Je(y.map(W=>new Y(...W))),S=new We(g,B,1,12),P=S.attributes.position,M=new Y,O=new Y;for(let W=0;W<=B;W++){g.getPointAt(W/B,O);let K=I+(N-I)*(W/B);for(let nt=0;nt<=12;nt++){let ut=W*13+nt;M.fromBufferAttribute(P,ut).sub(O).multiplyScalar(K).add(O),P.setXYZ(ut,M.x,M.y,M.z)}}return S.computeVertexNormals(),u(S,L)},v=(y,I,N,L,B,g=Math.PI/2,S=1,P=l)=>{let M=u(new ye(y,I,8,d),P,N,L,B);return M.rotation.x=g,M.scale.y=S,M},m=(y,I,N=0)=>{let L=[],B=[],g=[],S=d,P=y[0][0],M=y[y.length-1][0];y.forEach(([W,K,nt,ut=0])=>{let gt=(W-P)/(M-P);for(let dt=0;dt<=S;dt++){let Ft=(dt/S-.5)*6.2832,Wt=1+N*Math.pow(1-gt,1.6)*(Math.sin(Ft*9+.6)*.7+Math.sin(Ft*17)*.3);L.push(Math.sin(Ft)*K*Wt,W,Math.cos(Ft)*nt*Wt+ut),B.push(dt/S,gt)}});for(let W=0;W<y.length-1;W++)for(let K=0;K<S;K++){let nt=W*(S+1)+K,ut=nt+S+1;g.push(nt,nt+1,ut,ut,nt+1,ut+1)}let O=new ve;return O.setAttribute("position",new Xt(L,3)),O.setAttribute("uv",new Xt(B,2)),O.setIndex(g),O.computeVertexNormals(),u(O,I)},_=.24,T=new De(.29*Math.SQRT2,.35*Math.SQRT2,_,4,1).rotateY(Math.PI/4);u(T,l,0,_/2+.035,0).scale.z=.62,u(new Ye(.73,.035,.47),c,0,.018,0),u(new Ye(.6,.025,.39),l,0,_+.047,0);let C=a(1024,384,(y,I,N)=>{y.fillStyle="#c89530",y.fillRect(0,0,I,N),y.strokeStyle="#5a3a06",y.lineWidth=9,y.strokeRect(14,14,I-28,N-28),y.lineWidth=4,y.strokeRect(34,34,I-68,N-68),y.fillStyle="#4a2e02",y.textAlign="center",y.font="bold 58px serif",y.fillText("QU\u1ED0C C\xD4NG TI\u1EBET CH\u1EBE",I/2,116),y.fillText("H\u01AFNG \u0110\u1EA0O \u0110\u1EA0I V\u01AF\u01A0NG",I/2,190),y.font="bold 100px serif",y.fillText("TR\u1EA6N QU\u1ED0C TU\u1EA4N",I/2,312)},!0),R=u(new Ee(.5,.19),new Ue({map:C,metalness:.45,roughness:.4,emissive:16777215,emissiveMap:C,emissiveIntensity:.16}),0,_/2+.035,.214);R.rotation.x=-Math.atan(.06*.62/_);let b=_+.06;for(let y of[-1,1])p([[y*.085,b+.42,0],[y*.11,b+.22,.01],[y*.125,b+.05,.015]],.078,.062,l,10),v(.068,.009,y*.118,b+.17,.012),f(.066,l,y*.132,b+.035,.06,[.95,.6,1.75]),p([[y*.135,b+.03,.14],[y*.14,b+.04,.19],[y*.142,b+.085,.185]],.034,.012,l,10),v(.06,.008,y*.132,b+.012,.06,Math.PI/2,1.75);let A=a(1024,512,(y,I,N)=>{y.fillStyle="#808080",y.fillRect(0,0,I,N),y.lineCap="round";let L=(B,g)=>{y.lineWidth=B,y.strokeStyle="#fff",y.beginPath(),g(),y.stroke(),y.lineWidth=B*.4,y.strokeStyle="#222",y.beginPath(),g(),y.stroke()};for(let B=0;B<3;B++)for(let g=-1;g<22;g++)for(let S of[30,19,9])L(5,()=>y.arc(g*50+B%2*25,N-16-B*24,S,Math.PI,0));for(let B=-1;B<7;B++){let g=B*170+60;L(9,()=>{y.moveTo(g,N-92),y.bezierCurveTo(g+20,N-210,g+110,N-230,g+130,N-150),y.bezierCurveTo(g+142,N-100,g+80,N-96,g+78,N-140)}),L(7,()=>{y.arc(g+42,N-150,26,0,4.6)}),L(7,()=>{y.moveTo(g+120,N-100),y.quadraticCurveTo(g+150,N-190,g+182,N-112)})}L(8,()=>{y.moveTo(0,N-6),y.lineTo(I,N-6)}),L(6,()=>{y.moveTo(I*.5,0),y.quadraticCurveTo(I*.54,N*.6,I*.62,N)})});m([[b+.2,.3,.2,.012],[b+.3,.27,.175,.008],[b+.45,.215,.14],[b+.6,.17,.12],[b+.71,.155,.11]],h(A,7),.085),m([[b+.2,.3,.2,.012],[b+.205,.285,.188,.012]],c,.085);let x=new Ee(1,1,16,20),w=x.attributes.position;for(let y=0;y<w.count;y++){let I=w.getX(y)*2,N=.5-w.getY(y),L=.07+.075*N;w.setXYZ(y,I*L+.012*N,b+.69-N*.47,.122+.105*Math.pow(N,1.3)-I*I*.028+Math.sin(I*5)*.006*N)}x.computeVertexNormals(),u(x,h(A,6));for(let y of[-1,1])p([[y*.072,b+.69,.098],[y*.105,b+.48,.14],[y*.155,b+.22,.205]],.006,.006,c,16);let k=a(512,256,(y,I,N)=>{y.fillStyle="#808080",y.fillRect(0,0,I,N),y.strokeStyle="#a8a8a8",y.lineWidth=4;for(let L=0;L<5;L++)for(let B=0;B<9;B++)y.beginPath(),y.arc(B*62+L%2*31,L*56+20,17,.5,5.4),y.stroke()});m([[b+.71,.155,.11],[b+.8,.165,.118],[b+.92,.215,.135],[b+1.01,.23,.13],[b+1.08,.195,.11],[b+1.125,.115,.085],[b+1.15,.065,.065]],h(k,2.5)),m([[b+1.135,.072,.07,.004],[b+1.178,.058,.058,.006]],h(k,3)),v(.059,.006,0,b+1.178,.006,Math.PI/2,1,c),v(.065,.0035,0,b+1.159,.005,Math.PI/2,1,c),v(.073,.007,0,b+1.138,.004),p([[.05,b+1.135,.06],[.105,b+1.05,.112],[.165,b+.92,.112],[.17,b+.78,.09]],.008,.008,c,24);let z=a(512,512,(y,I)=>{y.fillStyle="#666",y.fillRect(0,0,I,I),y.lineCap="round",y.lineJoin="round";let N=(B,g,S="#fff")=>{y.lineWidth=B,y.strokeStyle=S,y.beginPath(),g(),y.stroke()};N(22,()=>y.rect(14,14,I-28,I-28)),N(8,()=>y.rect(44,44,I-88,I-88));let L=()=>{y.moveTo(256,190),y.bezierCurveTo(390,185,420,330,320,385),y.bezierCurveTo(230,435,110,380,125,285),y.bezierCurveTo(135,225,215,235,210,295),y.bezierCurveTo(212,345,300,345,300,295)};N(46,L),N(30,L,"#aaa");for(let B=0;B<26;B++){let g=B/26*6.2832,S=262+Math.cos(g)*130,P=302+Math.sin(g)*88;N(5,()=>y.arc(S,P,14,g-.6,g+2.2))}y.fillStyle="#ddd",y.beginPath(),y.ellipse(256,155,58,52,0,0,7),y.fill();for(let B of[-1,1]){let g=S=>256+B*S;y.fillStyle="#fff",y.beginPath(),y.arc(g(24),142,15,0,7),y.fill(),y.fillStyle="#222",y.beginPath(),y.arc(g(24),143,7,0,7),y.fill(),N(10,()=>{y.moveTo(g(28),108),y.quadraticCurveTo(g(50),70,g(100),66)}),N(7,()=>{y.moveTo(g(58),82),y.lineTo(g(66),56)}),N(6,()=>{y.moveTo(g(20),182),y.bezierCurveTo(g(80),215,g(95),150,g(150),170)});for(let S=0;S<4;S++)N(8,()=>{y.moveTo(g(52),135+S*17),y.quadraticCurveTo(g(92),128+S*24,g(100-S*6),108+S*30)});N(12,()=>{y.moveTo(g(108),300),y.quadraticCurveTo(g(160),270,g(168),232)});for(let S of[-20,0,20])N(6,()=>{y.moveTo(g(166),238),y.lineTo(g(168+S),206)});for(let[S,P]of[[165,100],[172,368]])N(7,()=>y.arc(g(S),P,24,.3,5.4)),N(6,()=>y.arc(g(S-4),P+3,10,.3,5.4))}N(8,()=>y.arc(256,178,26,.2,2.94),"#333"),N(7,()=>y.arc(256,160,12,3.3,6.1),"#333");for(let B=0;B<7;B++)for(let g of[30,17])N(5,()=>y.arc(76+B*60,462,g,Math.PI,0))}),$=new Ee(.19,.175,12,12),j=$.attributes.position;for(let y=0;y<j.count;y++){let I=j.getX(y);j.setZ(y,-I*I*1.9+j.getY(y)*.02)}$.computeVertexNormals();let J=h(z,9);J.map=a(512,512,y=>{y.drawImage(z.image,0,0),y.globalCompositeOperation="screen",y.fillStyle="#777",y.fillRect(0,0,512,512)},!0),u($,J,0,b+.925,.145);for(let y of[-1,1])p([[y*.096,b+.838,.133],[y*.096,b+1.012,.135]],.006,.006,l,4),p([[-.096,b+.925+y*.088,.13],[0,b+.925+y*.088,.15],[.096,b+.925+y*.088,.13]],.006,.006,l,12);m([[b+.7,.166,.122],[b+.745,.168,.124],[b+.79,.17,.122]],c);for(let y of[.703,.787])v(.169,.008,0,b+y,0,Math.PI/2,.73);for(let y=-3;y<=3;y++){let I=y*.36;f(.018,l,Math.sin(I)*.17,b+.745,Math.cos(I)*.126,[1.3,1,.55])}f(.034,l,.085,b+.715,.118,[1,1,.7]),v(.026,.009,.085,b+.715,.143,0);for(let y of[0,1])p([[.085,b+.7,.14],[.09+y*.035,b+.58,.17+y*.004],[.085+y*.055,b+.45,.175]],.014,.008,l,16);let tt=new Ee(1,1,36,24),ot=tt.attributes.position;for(let y=0;y<ot.count;y++){let I=ot.getX(y)*2,N=.5-ot.getY(y),L=.2+.15*Math.pow(N,.8);ot.setXYZ(y,I*L,b+1.09-N*1,-.1-.135*N+Math.pow(Math.abs(I),2.2)*.085*(1-N*.6)+Math.sin(I*11+N*2)*.026*N)}tt.computeVertexNormals(),u(tt,c);let st=y=>new Y(...y),rt=(y,I,N,L,B)=>{let g=st(y),S=st(I).normalize(),P=new Y(0,0,1).addScaledVector(S,-S.z).normalize(),M=new Y().crossVectors(S,P).multiplyScalar(N),O=(nt,ut,gt=L)=>g.clone().addScaledVector(S,nt).addScaledVector(P,Math.cos(ut)*gt).addScaledVector(M,Math.sin(ut)*gt).toArray();[.03,.01,-.01,-.03].forEach((nt,ut)=>{let gt=ut===3?.0088:.0102,dt=L+gt*.8;p([O(nt,-1.1,dt),O(nt,-.15,dt+.006),O(nt,.9,dt),O(nt,2,dt),O(nt-.002,2.9,dt-.002)],gt*1.08,gt*.8,l,18),f(gt*1.12,l,...O(nt,-.1,dt+.005)),f(gt*.8,l,...O(nt-.002,2.9,dt-.002))});let W=st(O(0,-1.45,L+.016));f(.03,l,W.x,W.y,W.z,[.8,1.35,1]).quaternion.setFromUnitVectors(new Y(0,1,0),S),p([O(.028,-1.6,L+.022),O(.05,-2.4,L+.016),O(.04,-3.45,L+.008)],.015,.009,l,12),f(.009,l,...O(.04,-3.45,L+.008)),p([W.toArray(),W.clone().lerp(st(B),.55).toArray(),B],.026,.03,l,10)},ht=(y,I,N,L)=>{let B=(P,M,O,W=[0,0,0])=>P.map((K,nt)=>K+(M[nt]-K)*O+W[nt]);p([y,B(y,I,.5,[Math.sign(y[0])*.012,0,0]),I],.072,.062,l,18),f(.062,l,...I),f(.056,l,...y),p([I,B(I,N,.5),N],.062,.054,l,18);let g=st(N).sub(st(I)).normalize();for(let[P,M]of[[0,.054]]){let O=st(N).addScaledVector(g,-P);u(new ye(M,.006,8,d),c,O.x,O.y,O.z).quaternion.setFromUnitVectors(new Y(0,0,1),g)}f(.046,c,...st(N).addScaledVector(g,-.012).toArray()),p([B(I,N,.65,[0,-.025,0]),B(I,L,.6),L],.045,.01,l,16).geometry.computeBoundingBox(),p([I,B(I,L,.6),L],.052,.008,c,16)},H=-.095,q=.215;ht([-.17,b+1.045,0],[-.272,b+.855,.005],[-.178,b+.848,.168],[-.262,b+.64,.04]),p([[H-.008,b+.71,q],[H+.008,b+1.03,q]],.025,.025,l,4);for(let[y,I,N]of[[.71,-.008,.033],[.74,-.0065,.029],[1,.0065,.029],[1.03,.008,.033]])v(N-.006,.007,H+I,b+y,q);f(.02,l,H+.01,b+1.05,q),f(.019,l,H-.01,b+.69,q),rt([H-.001,b+.852,q],[.05,1,0],1,.025,[-.172,b+.848,.172]);let U=st([.228,b+.755,.152]),V=st([.352,b+.03,.07]),Z=U.clone().sub(V).normalize(),E=y=>U.clone().lerp(V,y),G=(y,I,N,L,B=l)=>p([E(y).toArray(),E(I).toArray()],N,L,B,8);ht([.17,b+1.045,0],[.292,b+.85,-.012],[.296,b+.718,.112],[.305,b+.55,-.005]),G(.02,.185,.016,.016,c);for(let y of[.04,.165])G(y-.006,y+.006,.02,.02);{let y=E(0);f(.027,l,y.x,y.y,y.z,[1.1,.85,.8]).quaternion.setFromUnitVectors(new Y(0,1,0),Z)}rt(E(.105).toArray(),Z.toArray(),-1,.016,[.292,b+.712,.118]);{let y=E(.2),I=new te;I.position.copy(y),I.quaternion.setFromUnitVectors(new Y(0,1,0),Z),o.add(I),t(new Ye(.11,.022,.04),l,0,0,0,I);for(let N of[-1,1])t(new he(.019,14,10),l,N*.06,.006,0,I);t(new he(.024,16,12),c,0,-.008,0,I).scale.set(1,1.2,.95)}{let y=E(.21),I=E(1),N=y.distanceTo(I),L=new De(.027,.019,N,20),B=u(L,c,...y.clone().lerp(I,.5).toArray());B.scale.z=.6,B.quaternion.setFromUnitVectors(new Y(0,1,0),Z);for(let g of[.24,.45,.72,.97]){let S=E(g),P=.028-.009*(g-.21),M=v(P,.006,S.x,S.y,S.z);M.quaternion.setFromUnitVectors(new Y(0,0,1),Z),M.scale.set(1,.65,1)}f(.022,l,I.x,I.y,I.z,[1,1.2,.7])}return p([[0,b+1.13,.004],[0,b+1.24,.014]],.05,.048,l,4),S0({parent:o,mesh:t,vang:l,x:0,y:b+1.29,z:.022,s:.094}),o}function T0({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:l,lacq:c,gold:h,bronze:d,brass:u,M:f,altar:p,batHuong:v,den:m,hoanh:_,grp:T}){let C=new Qe({color:15659244,roughness:.12,clearcoat:1}),R={},b=(g,S=.5)=>R[g+":"+S]=R[g+":"+S]||f({color:g,roughness:S}),A=(g,S,P,M,O=C)=>t(s([[0,0],[M*.55,0],[M*.6,.012],[M,.035],[M*.96,.045],[0,.022]],28),O,g,S,P);function x(g,S,P,M=1){t(s([[0,0],[.11,0],[.05,.05],[.06,.1],[.22,.13],[.21,.145],[0,.135]],32),u,g,S,P).scale.setScalar(M);let O=(W,K,nt,ut,gt)=>t(r(ut*M),gt,g+W*M,S+K*M,P+nt*M);O(0,.24,-.02,.095,b(13226058,.45)),o([[g,S+.32*M,P-.02*M],[g,S+.37*M,P-.02*M]],.008*M,.006*M,b(5925666),i,2,5);for(let W=0;W<9;W++){let K=-.5+W*.26;o([[g+Math.cos(K)*.07*M,S+.16*M,P+Math.sin(K)*.07*M],[g+Math.cos(K)*.19*M,S+.16*M,P+Math.sin(K)*.19*M],[g+Math.cos(K)*.22*M,S+.25*M,P+Math.sin(K)*.22*M]],.026*M,.012*M,b(15254060),i,8,7)}[[-.13,.19,.04,15235343],[-.11,.19,-.09,12788250],[.02,.19,-.14,15245328],[.13,.19,-.08,8824878],[-.07,.2,.12,12788250]].forEach(([W,K,nt,ut])=>O(W,K,nt,.052,b(ut,.4)))}function w(g,S,P,M=1,O=!1){t(s([[0,0],[.07,0],[.11,.12],[.05,.28],[.08,.36],[0,.34]],28),C,g,S,P).scale.setScalar(M);for(let W=0;W<11;W++){let K=(yt()-.5)*.36*M,nt=(.48+yt()*.32)*M,ut=(yt()-.5)*.1*M;o([[g,S+.3*M,P],[g+K,S+nt,P+ut]],.006,.006,b(4155942),i,2,5);let gt=O?W%3?15899572:16773870:[16041500,13115167,16774894][W%3],dt=t(r(.042*M),b(gt),g+K,S+nt,P+ut);dt.scale.y=O?1.4:.7,W%2&&t(r(.05*M),b(4880940),g+K*.6,S+nt*.72,P+ut).scale.set(1,.18,.55)}}function k(g,S,P,M=1){for(let[O,W,K]of[[-.085,0,0],[.085,0,0],[0,.085,0]]){e(.16*M,.078*M,.16*M,b(5204778,.7),g+O*M,S+(.04+W)*M,P+K*M);for(let nt of[-1,1])e(.009*M,.082*M,.163*M,b(12067610),g+(O+nt*.028)*M,S+(.04+W)*M,P+K*M)}}function z(g,S,P,M=1){A(g,S,P,.17*M);let O=t(r(.12*M),b(14178076,.85),g,S+.04*M,P);O.scale.y=.55;let W=b(14721594,.35);t(r(.075*M),W,g,S+.14*M,P).scale.set(1.35,.9,1),o([[g+.07*M,S+.16*M,P],[g+.12*M,S+.22*M,P],[g+.11*M,S+.27*M,P]],.028*M,.018*M,W,i,8,8),t(r(.028*M),W,g+.115*M,S+.28*M,P),t(r(.013*M),b(12788250),g+.11*M,S+.308*M,P);for(let K of[-1,1])t(r(.038*M),W,g-.02*M,S+.14*M,P+K*.065*M).scale.set(1.5,.8,.5)}function $(g,S,P,M=1){A(g,S,P,.13*M,u);for(let[O,W,K]of[[-.05,.02,15853256],[.05,.02,15853256],[0,-.05,14169386]])t(n(.022*M,.038*M,.11*M,16),b(K),g+O*M,S+.085*M,P+W*M),t(n(.024*M,.024*M,.012*M,16),b(14263580,.3),g+O*M,S+.144*M,P+W*M)}function j(g,S,P,M=1){A(g,S,P,.12*M);for(let O=0;O<6;O++){let W=O*.5-1.3,K=t(r(.05*M),b(4028970,.45),g+Math.sin(W)*.05*M,S+(.05+O*.003)*M,P+Math.cos(W)*.03*M);K.scale.set(.7,.14,1.2),K.rotation.y=W}for(let O=0;O<3;O++)t(r(.028*M),b(10135602,.4),g+(O-1)*.05*M,S+.085*M,P-.02*M).scale.y=1.25}function J(g,S,P,M=1){t(s([[0,0],[.055,0],[.085,.08],[.07,.15],[.022,.2],[.02,.27],[.033,.29],[0,.29]],24),C,g-.2*M,S,P).scale.setScalar(M),t(r(.028*M),b(12067610),g-.2*M,S+.31*M,P),e(.3*M,.018*M,.11*M,c,g+.03*M,S+.01*M,P);for(let O=-1;O<=1;O++)t(s([[0,0],[.022,0],[.038,.048],[.033,.048],[0,.014]],16),C,g+(.03+O*.095)*M,S+.019*M,P).scale.setScalar(M)}function tt(g,S,P,M=1){A(g,S,P,.13*M,u);for(let O=0;O<5;O++)e(.16*M,.014*M,.09*M,b(O%2?14263580:13119518,.6),g+(yt()-.5)*.01,S+(.03+O*.015)*M,P)}function ot(g,S,P,M=1){let O=b(7027238,.3);e(.4*M,.018*M,.17*M,c,g,S+.01*M,P),t(r(.065*M),O,g-.11*M,S+.075*M,P).scale.y=.8,t(n(.028*M,.034*M,.018*M,12),O,g-.11*M,S+.135*M,P),o([[g-.06*M,S+.07*M,P],[g-.01*M,S+.11*M,P]],.012*M,.007*M,O,i,4,6);for(let W=0;W<2;W++)t(s([[0,0],[.02,0],[.035,.045],[.03,.045],[0,.012]],14),C,g+(.06+W*.085)*M,S+.019*M,P).scale.setScalar(M)}function st(g,S,P){t(n(.5,.47,.035,48),u,g,S+.018,P).scale.z=.62;let M=S+.036,O=(K,nt,ut)=>{t(s([[0,0],[.035,0],[.085,.075],[.078,.075],[0,.04]],24),C,g+K,M,P+nt),t(n(.072,.072,.008,20),b(ut,.3),g+K,M+.062,P+nt)},W=(K,nt)=>A(g+K,M,P+nt,.1);O(0,-.02,13148746),O(-.3,-.1,9075258),W(.19,-.1);for(let K=0;K<6;K++)t(n(.028,.028,.022,14),b(15124660),g+.19+Math.cos(K*1.05)*.045,M+.05,P-.1+Math.sin(K*1.05)*.045);W(-.17,.1);for(let K=0;K<5;K++)e(.028,.02,.085,b(12614202),g-.23+K*.03,M+.05,P+.1);W(.14,.11);for(let K=0;K<6;K++)o([[g+.09+K%3*.035,M+.05+(K>2?.03:0),P+.075],[g+.11+K%3*.035,M+.05+(K>2?.03:0),P+.145]],.017,.017,b(11561502,.6),i,2,8);W(.36,.04),t(r(.075),b(16052452,.85),g+.36,M+.035,P+.04).scale.y=.55,W(-.37,.07);for(let K=0;K<9;K++)t(r(.022),b(4885034),g-.37+(yt()-.5)*.09,M+.05,P+.07+(yt()-.5)*.09).scale.y=.6;for(let K=-2;K<=2;K++)o([[g+K*.035,M+.012,P+.2],[g+K*.035+.02,M+.012,P+.3]],.005,.004,c,i,2,5)}let rt=f({color:16766106,emissive:16751156,emissiveIntensity:1.5,roughness:.9}),ht=document.createElement("canvas");ht.width=ht.height=128;{let g=ht.getContext("2d"),S=g.createRadialGradient(64,64,4,64,64,64);S.addColorStop(0,"rgba(255,190,90,.75)"),S.addColorStop(.35,"rgba(255,140,40,.25)"),S.addColorStop(1,"rgba(255,120,20,0)"),g.fillStyle=S,g.fillRect(0,0,128,128)}let H=new an(ht),q=[];function U(g,S,P,M){let O=T(g,S,P);O.scale.setScalar(M);let W=(nt,ut,gt)=>t(nt,ut,0,gt,0,O);W(s([[0,0],[.085,0],[.125,.028],[.11,.045],[0,.045]],6),u,0),W(n(.066,.066,.15,6),rt,.12);for(let nt=0;nt<6;nt++){let ut=nt/6*6.2832;t(n(.008,.008,.155,6),d,Math.sin(ut)*.078,.12,Math.cos(ut)*.078,O);let gt=ut+.5236;t(a(.008,.15,.004),d,Math.sin(gt)*.06,.12,Math.cos(gt)*.06,O).rotation.y=gt}for(let nt of[.048,.1,.145,.195])W(s([[.072,0],[.084,0],[.084,.009],[.072,.009]],6),d,nt);W(s([[0,.195],[.165,.195],[.172,.212],[.115,.222],[.07,.25],[.035,.285],[0,.29]],6),u,0);for(let nt=0;nt<6;nt++){let ut=nt/6*6.2832,gt=Math.sin(ut),dt=Math.cos(ut);o([[gt*.15,.208,dt*.15],[gt*.182,.214,dt*.182],[gt*.196,.242,dt*.196]],.012,.004,u,O,6,6)}W(s([[0,0],[.022,.004],[.032,.028],[.012,.052],[0,.068]],16),h,.287);let K=new jn(new Gn({map:H,transparent:!0,depthWrite:!1,blending:Li,opacity:.6}));K.position.set(g,S+.13*M,P+.05),K.scale.setScalar(.85*M),q.push({sp:K,p:yt()*6})}function V(g,S,P,M=1){t(s([[0,0],[.11,0],[.085,.03],[.03,.07],[.026,.13],[.05,.16],[0,.16]],6),u,g,S,P).scale.setScalar(M),U(g,S+.155*M,P,M)}function Z(g,S,P,M=1){t(s([[0,0],[.19,0],[.17,.05],[.08,.11],[.045,.2],[.035,.5],[.055,.55],[.035,.6],[.04,.88],[.085,.95],[0,.95]],24),d,g,S,P).scale.setScalar(M),U(g,S+.945*M,P,M*1.25)}let E=()=>{for(let g of q)i.add(g.sp)},G=g=>{for(let S of q)S.sp.material.opacity=.52+Math.sin(g*3.1+S.p)*.07+Math.sin(g*7.7+S.p*2)*.04};function y(g,S,P,M=1,O="quan"){let W=T(g,S,P);W.scale.setScalar(M);let K=d,nt=(dt,Ft,Wt,et,Ne,se)=>{let me=t(r(dt),Ft,Wt,et,Ne,W);return se&&me.scale.set(...se),me},ut=(dt,Ft,Wt,et=K)=>o(dt,Ft,Wt,et,W,16,10);e(.62,.08,.46,h,0,.04,0,W),e(.52,.1,.38,K,0,.13,0,W),e(.56,.5,.06,K,0,.43,-.2,W);for(let dt of[-1,1])ut([[dt*.29,.14,-.18],[dt*.3,.38,-.16],[dt*.3,.38,.14],[dt*.34,.4,.2]],.032,.032,h),ut([[dt*.28,.66,-.2],[dt*.37,.73,-.2]],.03,.022,h);t(s([[0,0],[.27,0],[.25,.07],[.16,.13],[0,.14]],32),K,0,.17,.02,W).scale.set(1,1.5,.8),t(s([[0,0],[.15,0],[.13,.12],[.17,.28],[.14,.34],[.05,.38],[0,.38]],32),K,0,.28,-.03,W).scale.z=.72;let gt=t(new ye(.15,.018,8,32),h,0,.39,-.02,W);gt.rotation.x=Math.PI/2,gt.scale.y=.76;for(let dt of[-1,1])ut([[dt*.13,.6,-.03],[dt*.24,.46,.02],[dt*.17,.39,.13],[dt*.05,.43,.17]],.065,.045),nt(.032,K,dt*.04,.44,.18),nt(.055,K,dt*.09,.19,.23,[1,.6,1.5]);nt(.092,K,0,.73,0,[.95,1.12,.95]),nt(.018,K,0,.72,.092,[.8,1.4,1]);for(let dt of[-1,1])ut([[dt*.012,.755,.09],[dt*.042,.766,.082],[dt*.066,.75,.062]],.007,.004),nt(.011,K,dt*.034,.737,.082,[1.4,.6,1]),nt(.022,K,dt*.093,.72,0,[.6,1.3,1]);for(let dt=-2;dt<=2;dt++)ut([[dt*.022,.675,.075],[dt*.033,.58-(2-Math.abs(dt))*.02,.13],[dt*.028,.5-(2-Math.abs(dt))*.03,.13]],.013,.003);if(O==="quan"){t(n(.085,.095,.07,24),K,0,.82,-.005,W),t(n(.06,.08,.08,24),K,0,.88,-.03,W);for(let dt of[-1,1])e(.15,.04,.012,h,dt*.15,.84,-.08,W).rotation.z=dt*.15;e(.035,.22,.012,h,0,.53,.19,W).rotation.x=-.25}else if(O==="tuong"){t(s([[.1,0],[.11,.03],[.075,.09],[.03,.13],[0,.14]],24),K,0,.79,0,W),nt(.022,h,0,.95,0),ut([[0,.93,0],[0,1,-.04],[.02,.99,-.11]],.018,.004,h);for(let dt of[-1,1])nt(.075,K,dt*.17,.6,-.02,[1.1,.75,1]),ut([[dt*.08,.8,0],[dt*.14,.85,-.02]],.02,.008,h);ut([[-.19,.2,.17],[-.05,.43,.2]],.015,.015,h),ut([[-.05,.43,.2],[.02,.55,.2]],.02,.012,K),nt(.04,h,0,.45,.16)}else nt(.097,K,0,.775,-.008,[1,.62,1]),nt(.025,h,0,.85,-.008),ut([[.2,.17,.2],[.14,.45,.19],[.12,.62,.17]],.014,.012,h),nt(.038,h,.12,.65,.17),nt(.075,K,0,.38,.07,[1.15,1,.9])}function I(g,S,P,M,O=1){e(.34*O,.08*O,.16*O,h,g,S+.04*O,P),e(.26*O,.05*O,.12*O,c,g,S+.105*O,P),e(.22*O,.56*O,.04*O,h,g,S+.41*O,P);let W=sn(.18,.5,(K,nt,ut)=>{An(K,0,0,nt,ut,nt*.13),[...M].forEach((gt,dt)=>Fn(K,gt,nt/2,ut*.17+dt*ut*(M.length>4?.135:.21),nt*.52))},{depth:.02});W.scale.setScalar(O),W.position.set(g,S+.41*O,P+.025*O),i.add(W);for(let K of[-1,1])o([[g+K*.11*O,S+.68*O,P],[g+K*.15*O,S+.73*O,P],[g+K*.1*O,S+.76*O,P]],.022*O,.008*O,h,i,8,7);t(r(.04*O),h,g,S+.74*O,P)}function N(g,S,P){let M=document.createElement("canvas");M.width=768,M.height=768;let O=M.getContext("2d");O.fillStyle="#b9120f",O.fillRect(0,0,768,768),O.strokeStyle="#e8bd45",O.lineWidth=18,O.strokeRect(14,14,740,740),O.fillStyle="#ffd632",O.beginPath();for(let K=0;K<10;K++){let nt=-Math.PI/2+K*Math.PI/5,ut=K%2?70:182;O.lineTo(384+Math.cos(nt)*ut,250+Math.sin(nt)*ut)}O.fill(),O.textAlign="center",O.font="bold 58px serif",O.fillText("CH\u1EE6 T\u1ECACH",384,510),O.font="bold 86px serif",O.fillText("H\u1ED2 CH\xCD MINH",384,610),O.font="34px serif",O.fillText("Kh\xF4ng c\xF3 g\xEC qu\xFD h\u01A1n \u0111\u1ED9c l\u1EADp, t\u1EF1 do",384,694);let W=new an(M);W.colorSpace=Ie,W.anisotropy=8,e(1.22,1.22,.05,h,g,S,P-.03),t(new Ee(1.14,1.14),f({map:W,emissive:16777215,emissiveMap:W,emissiveIntensity:.18,roughness:.6}),g,S,P+.002)}function L(g,S,P,M){let O=M.kieu==="tran"?3.22:2.75;e(1.95,O,.07,l,g,S+O/2,P-.55);for(let K of[-1,1])e(.09,O+.05,.12,c,g+K*.98,S+O/2+.025,P-.53);p(g,S,P,1.75,.8,.98);let W=S+1.03;M.bac?N(g,S+1.95,P-.47):M.kieu==="tran"?(e(.82,.28,.46,c,g,W+.14,P-.24),b0({parent:i,mesh:t,x:g,y:W+.28,z:P-.24,k:.84}),_(M.chu,g,S+3.03,P-.47,1.45,.3)):(e(.7,.28,.3,c,g,W+.14,P-.22),y(g,W+.28,P-.22,.82,M.kieu),_(M.chu,g,S+2.42,P-.47,1.45,.36)),v(g,W,P+(M.kieu==="tran"?.3:.14),M.kieu==="tran"?.34:.55);for(let K of[-1,1])Z(g+K*1.14,S,P+.12,.92);for(let K of[-1,1])m(g+K*.74,W,P-.22,.6);w(g-(M.bac?.6:.5),W,P-.2,M.bac?.6:.75,M.bac),x(g+.5,W,P-.12,.75),J(g+(M.kieu==="tran"?-.31:.04),W,P+.3,M.kieu==="tran"?.58:.72),$(g-.54,W,P+.18,.85),j(g+.56,W,P+.22,.85)}function B(g,S,P,M){p(g,S,P,2.3,.7,.72);let O=S+.77;if(M==="co"){st(g,O,P+.02);for(let W of[-1,1])J(g+W*.82+.06,O,P+.1,.65)}else{z(g,O,P,1.2);for(let W of[-1,1])k(g+W*.5,O,P,1.1),tt(g+W*.9,O,P+.06,1)}}return{denNhat:V,denDung:Z,dong:E,tick:G,tra:ot,mamQua:x,loHoa:w,banhChung:k,xoiGa:z,oan:$,trauCau:j,ruou:J,tienVang:tt,tuong:y,baiVi:I,banBen:L,banLe:B}}function Ql({mesh:i,mat:t,x:e=0,y:n=0,z:s=0,k:r=.2,ry:o=0,parent:a}){let l=new te;l.position.set(e,n,s),l.rotation.y=o,l.scale.setScalar(r),a.add(l);let c=new he(1,Ot?56:96,Ot?20:36,0,Math.PI*2,0,Math.PI/2),h=c.attributes.position,d=[[-.7,0],[-.36,0],[0,0],[.36,0],[.7,0]];for(let v of[-1,1])for(let m of[-.54,-.19,.18,.53])d.push([m,v*.5]);for(let v=0;v<h.count;v++){let m=h.getX(v),_=h.getY(v),T=h.getZ(v),C=Math.hypot(m,T),R=1;if(C<.82){let b=9,A=9;for(let[w,k]of d){let z=Math.hypot(m-w,T-k);z<b?(A=b,b=z):z<A&&(A=z)}R=A-b<.055?.93:1.02+Math.max(0,.16-b)*.22+(Math.abs(b-.1)<.018?-.022:0)}else C<.87?R=.925:R=(Math.atan2(T,m)/(Math.PI*2)*22+22)%1<.09?.95:1.035;h.setXYZ(v,m*R*1.18,_*R*.66,T*R*.96)}c.computeVertexNormals(),i(c,t,0,.34,0,l);let u=i(new ye(1,.085,8,Ot?44:88),t,0,.34,0,l);u.rotation.x=Math.PI/2,u.scale.set(1.18,.96,1);let f=(v,m,_,T,C)=>{let R=i(new he(v,20,14),t,m,_,T,l);return C&&R.scale.set(...C),R};f(1,0,.3,0,[1.04,.2,.82]);let p=(v,m,_)=>{let T=new Je(v.map(x=>new Y(...x))),C=new We(T,14,1,12),R=C.attributes.position,b=new Y,A=new Y;for(let x=0;x<=14;x++){T.getPointAt(x/14,A);let w=m+(_-m)*(x/14);for(let k=0;k<=12;k++){let z=x*13+k;b.fromBufferAttribute(R,z).sub(A).multiplyScalar(w).add(A),R.setXYZ(z,b.x,b.y,b.z)}}C.computeVertexNormals(),i(C,t,0,0,0,l)};p([[.95,.36,0],[1.28,.42,0],[1.46,.62,0],[1.56,.74,0]],.27,.19);for(let v of[0,1]){let m=i(new ye(.245-v*.03,.025,6,20),t,1.2+v*.12,.4+v*.09,0,l);m.rotation.set(0,Math.PI/2,0),m.rotateX(.5+v*.2)}f(.25,1.66,.77,0,[1.3,.88,.98]),f(.14,1.92,.72,0,[1.1,.75,1]),p([[2.04,.71,-.07],[1.86,.66,-.2],[1.62,.66,-.23]],.016,.012),p([[2.04,.71,.07],[1.86,.66,.2],[1.62,.66,.23]],.016,.012);for(let v of[-1,1])f(.062,1.74,.85,v*.19),p([[1.64,.9,v*.2],[1.76,.945,v*.2],[1.86,.87,v*.17]],.035,.015),f(.024,2.05,.76,v*.05);for(let v of[1,-1])for(let m of[-1,1]){let _=v*.72,T=_+v*.36;p([[_,.34,m*.6],[_+v*.22,.3,m*.95],[T,.1,m*1.02]],.24,.17),f(.19,T+.04,.09,m*1.03,[1.25,.52,1.05]);for(let C=-1;C<=1;C++){let R=i(new Ze(.04,.16,8),t,T+.29,.05,m*1.03+C*.11,l);R.rotation.z=-Math.PI/2-.2}}return p([[-1.05,.34,0],[-1.34,.22,0],[-1.55,.08,.1]],.12,.015),l}function w0({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,inst:l,wood:c,lacq:h,gold:d,bronze:u,M:f,V3:p}){let v=new Qe({color:13144380,metalness:1,roughness:.25,clearcoat:.5,envMapIntensity:1.6}),m=E=>f({color:E,roughness:.55,side:Se}),_=m(10687502),T=m(14263580),C=f({color:14205850,roughness:.7}),R=(E,G,y,I=0)=>{let N=new te;return N.position.set(E,G,y),N.rotation.y=I,i.add(N),N},b=(E,G,y,I,N,L,B,g=!0)=>{let S=t(new ye(E,G,Ot?6:10,Ot?20:40),y,I,N,L,B);return g&&(S.rotation.x=Math.PI/2),S},A=f({color:16756800,emissive:16747040,emissiveIntensity:7}),x=(E,G,y,I,N=9,L=!1)=>{if(Ot&&!L)return;let B=new Pi(16754768,I,N,1.7);B.position.set(E,G,y),i.add(B)};function w(E,G,y,I,N,L,B=i){e(I,.1,N,c,E,G+L,y,B),e(I-.05,.03,N-.02,d,E,G+L-.07,y,B);let g=sn(I-.2,.42,(S,P,M)=>{An(S,0,0,P,M,M*.2),xn(S,M*.3,M/2,P/2-M*.35,M/2,M*.14,4),xn(S,P/2+M*.35,M/2,P-M*.3,M/2,M*.14,4),si(S,P/2,M/2,M*.3)},{depth:.04});g.position.set(E,G+L-.31,y+N/2-.08),B.add(g);for(let S of[-1,1])for(let P of[-1,1])e(.13,L-.05,.13,c,E+S*(I/2-.1),G+(L-.05)/2,y+P*(N/2-.1),B),e(.18,.1,.18,d,E+S*(I/2-.1),G+.05,y+P*(N/2-.1),B)}function k(E,G,y,I=1){let N=$l({parent:i,mat:u,matNoi:v});N.position.set(E,G,y),N.scale.setScalar(I),t(n(.2*I,.2*I,.02,32),f({color:9274745,roughness:1}),E,G+.29*I,y);for(let L=-3;L<=3;L++)t(n(.006,.006,.4,6),h,E+L*.025*I,G+.46*I,y-Math.abs(L)*.008),t(r(.011),A,E+L*.025*I,G+.46*I+.2,y-Math.abs(L)*.008)}function z(E,G,y,I=1){t(s([[0,0],[.15,0],[.12,.05],[.04,.14],[.08,.24],[.03,.36],[.035,.52],[.11,.58],[0,.57]]),v,E,G,y).scale.setScalar(I),t(n(.045,.048,.32,16),h,E,G+.73*I,y).scale.setScalar(I),t(r(.028),A,E,G+.93*I,y).scale.set(I,I*2,I)}function $(E,G,y,I=1){let N=R(E,G,y);N.scale.setScalar(I);for(let L=0;L<3;L++){let B=L*Math.PI*2/3+Math.PI/2,g=Math.cos(B),S=Math.sin(B);o([[g*.15,.25,S*.15],[g*.21,.14,S*.21],[g*.16,.02,S*.16]],.055,.03,v,N,12,8)}t(s([[0,.16],[.16,.17],[.28,.3],[.26,.42],[.19,.48],[.25,.54],[.2,.58],[.12,.7],[.04,.76],[0,.76]],64),v,0,0,0,N),b(.27,.012,d,0,.36,0,N);for(let L of[-1,1])o([[L*.24,.42,0],[L*.37,.48,0],[L*.37,.64,0],[L*.25,.6,0]],.034,.022,v,N,20,8);t(r(.07),v,0,.83,0,N)}function j(E,G,y,I,N){let L=R(E,G,y);L.scale.set(N*I,I,I),Ql({mesh:t,mat:u,y:-.005,k:.21,parent:L});for(let B of[-1,1])o([[.02,.2,B*.05],[-.05,.42,B*.05],[0,.66,B*.05]],.018,.026,v,L,12,8);t(r(.14),v,-.03,.72,0,L).scale.set(1.25,.82,.8);for(let B of[-1,1])for(let g=0;g<5;g++)o([[.06-g*.02,.8-g*.04,B*.1],[-.15,.76-g*.05,B*.14],[-.33,.62-g*.04,B*.1]],.024,.004,v,L,10,6);o([[.06,.75,0],[.2,.86,0],[.12,1,0],[.08,1.14,0],[.13,1.22,0]],.055,.024,v,L,32,10),t(r(.04),v,.14,1.23,0,L).scale.x=1.3,o([[.17,1.23,0],[.33,1.19,0]],.018,.003,v,L,8,6),t(r(.035),d,.34,1.19,0,L)}function J(E,G,y,I,N,L){t(a(N+.1,L+.1,.08),d,G,y,I-.03);let B=sn(N,L,(g,S,P)=>{An(g,0,0,S,P,P*.17),[...E].reverse().forEach((M,O,W)=>Fn(g,M,S/2+(O-(W.length-1)/2)*P*.72,P*.52,P*.5))},{depth:.06});B.position.set(G,y,I+.02),i.add(B)}function tt(E,G,y,I,N,L){t(a(N+.07,L+.07,.07),d,G,y,I-.03);let B=sn(N,L,(g,S,P)=>{An(g,0,0,S,P,S*.15),[...E].forEach((M,O)=>Fn(g,M,S/2,P*.1+O*P*.8/(E.length-1),S*.54))},{depth:.045});B.position.set(G,y,I+.02),i.add(B)}function ot(E,G,y){o([[E,G+.75,y],[E,G+.3,y]],.008,.008,c,i,2,5);let I=R(E,G,y);t(r(.24),f({color:12851215,emissive:11016712,emissiveIntensity:.9,roughness:.5}),0,0,0,I).scale.y=.85;for(let N of[-1,1])t(n(.1,.1,.05,20),d,0,N*.21,0,I);for(let N=-3;N<=3;N++)t(n(.005,.005,.22,4),T,N*.018,-.34,0,I)}let st=T0({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:c,lacq:h,gold:d,bronze:u,brass:v,M:f,altar:w,batHuong:k,den:z,hoanh:J,grp:R});{w(0,.67,-.6,2.7,.85,1.05),k(0,.67+1.1,-.45,.9),$(0,.67+1.1,-.8,.55);for(let g of[-1,1])z(g*.82,.67+1.1,-.6,.8),j(g*1.85,.67,-.5,1.25,-g);st.ruou(.04,.67+1.1,-.24,.8),st.trauCau(-.3,.67+1.1,-.72,.9);for(let g of[-1,1])st.denNhat(g*1.18,.67+1.1,-.45,.85);st.banLe(0,.67,.62,"xoi"),st.banBen(-7.2,.67,.3,{chu:"\u5A01\u9748\u986F\u8D6B",kieu:"quan"}),st.banBen(7.2,.67,.3,{chu:"\u798F\u5FB7\u6B63\u795E",kieu:"ong"}),t(s([[0,0],[.12,0],[.07,.1],[.2,.14],[0,.13]]),v,.52,.67+1.1,-.5);for(let g=0;g<9;g++)t(r(.065),f({color:[15235343,14267946,8824878,12788250][g%4],roughness:.45}),.52+Math.cos(g*.8)*(g<6?.11:.04),.67+1.27+(g<6?0:.09),-.5+Math.sin(g*.8)*(g<6?.1:.04));t(s([[0,0],[.07,0],[.11,.12],[.05,.28],[.08,.36],[0,.34]]),new Qe({color:15659244,roughness:.12,clearcoat:1}),-.52,.67+1.1,-.5);for(let g=0;g<9;g++){let S=(yt()-.5)*.34,P=.5+yt()*.3;o([[-.52,.67+1.4,-.5],[-.52+S,.67+1.1+P,-.5]],.007,.007,f({color:4155942}),i,3,5),t(r(.05),f({color:g%3?15899572:16773870,roughness:.5}),-.52+S,.67+1.1+P,-.5).scale.y=1.3}let G=f({color:13215850,roughness:.9});for(let g of[-1,1])for(let S of[3]){let P=g*7.2;for(let M=-1;M<=1;M++)e(.72,.13,1.6,c,P+M*.735,.67+.55,S);e(2.26,.07,1.66,c,P,.67+.46,S);for(let M of[-1,1])for(let O of[-1,1])t(s([[0,0],[.13,0],[.07,.08],[.12,.3],[.09,.43],[0,.43]],20),c,P+M*.98,.67,S+O*.68);e(1.7,.012,1.2,G,P,.67+.622,S);for(let M of[-1,1])e(1.7,.006,.1,_,P,.67+.63,S+M*.52);e(.5,.035,.34,h,P,.67+.65,S),t(r(.085),f({color:7027238,roughness:.3}),P-.1,.67+.74,S).scale.y=.8,o([[P-.03,.67+.73,S],[P+.04,.67+.77,S]],.014,.008,f({color:7027238}),i,4,6);for(let M of[-1,1])t(n(.035,.025,.05,12),f({color:15659244,roughness:.15}),P+.15,.67+.695,S+M*.08)}{let g=R(-6.7,.67,-1.45,.5);for(let P of[-1,1])o([[P*.5,0,.35],[P*.42,1,0]],.07,.06,c,g,6,8),o([[P*.5,0,-.35],[P*.42,1,0]],.07,.06,c,g,6,8);let S=new te;S.position.y=1.35,S.rotation.x=Math.PI/2,g.add(S),t(s([[.52,-.42],[.63,-.2],[.66,0],[.63,.2],[.52,.42]],48),h,0,0,0,S);for(let P of[-1,1]){t(n(.52,.52,.02,48),C,0,P*.42,0,S),b(.53,.035,d,0,P*.41,0,S);for(let M=0;M<28;M++)t(r(.026),d,Math.cos(M/28*6.283)*.565,P*.35,Math.sin(M/28*6.283)*.565,S)}o([[.62,.05,.5],[.3,.9,.55]],.03,.02,c,g,4,8),t(r(.08),_,.3,.9,.55,g)}let y=(g,S,P,M,O)=>{let W=R(g,.67,S,P);for(let K of[-1,1])e(.11,O,.11,c,K*M/2,O/2,0,W),e(.18,.1,.62,c,K*M/2,.05,0,W),t(r(.09),d,K*M/2,O+.06,0,W);return o([[-M/2-.2,O-.04,0],[-M/4,O+.08,0],[0,O+.02,0],[M/4,O+.08,0],[M/2+.2,O-.04,0]],.075,.075,h,W,24,10),b(.1,.018,d,0,O+.18,0,W,!1),W};{let g=y(6.7,-1.45,-.45,1.35,1.95),S=t(s([[0,.13],[.11,.12],[.16,.06],[.44,.04],[.52,.01],[.52,-.07],[.49,-.07],[.48,-.02],[0,-.01]],56),v,0,1.05,0,g);S.rotation.x=Math.PI/2;for(let P of[.26,.38])b(P,.008,u,0,1.05,.05,g,!1);for(let P of[-1,1])o([[P*.3,1.45,0],[P*.45,1.94,0]],.01,.01,_,g,2,5)}{let g=y(4.95,-1.8,0,1.3,1.85),S=new Tn;S.moveTo(-.52,-.2),S.quadraticCurveTo(-.55,.08,-.34,.1),S.quadraticCurveTo(-.22,.36,0,.37),S.quadraticCurveTo(.22,.36,.34,.1),S.quadraticCurveTo(.55,.08,.52,-.2),S.quadraticCurveTo(.3,-.04,.16,-.2),S.quadraticCurveTo(0,-.02,-.16,-.2),S.quadraticCurveTo(-.3,-.04,-.52,-.2),t(new ti(S,{depth:.06,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3}),v,0,1.12,-.03,g),b(.1,.016,d,0,1.19,.07,g,!1),t(r(.04),d,0,1.19,.07,g),o([[0,1.5,0],[0,1.84,0]],.012,.012,_,g,2,6)}{let g=y(-4.95,-1.8,0,1.2,1.95);t(s([[.4,0],[.42,.06],[.34,.16],[.3,.55],[.24,.7],[.1,.78],[0,.79]],56),u,0,.75,0,g);for(let[S,P]of[[.41,.8],[.31,1.12],[.29,1.3]])b(S,.018,v,0,P,0,g);b(.09,.03,u,0,1.6,0,g,!1),o([[0,1.67,0],[0,1.94,0]],.014,.014,_,g,2,6)}let I=(g,S,P,M)=>{let O=new Tn;return g.forEach((W,K)=>K?O.lineTo(W[0],W[1]):O.moveTo(W[0],W[1])),t(new ti(O,{depth:.014,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),v,S,P,-.007,M)},N=(g,S,P,M=.3,O=.04)=>t(new Ze(O,M,4),v,g,S+M/2+.03,0,P),L=(g,S,P,M)=>I([[.02*M,.02],[.14*M,-.06],[.2*M,.1],[.14*M,.27],[.02*M,.17],[.09*M,.1]],g,S,P),B=[(g,S,P)=>{I([[-.028,.04],[-.028,.46],[0,.56],[.028,.46],[.028,.04]],g,S,P),e(.17,.03,.05,d,g,S+.04,0,P)},(g,S,P)=>I([[-.02,0],[-.03,.34],[.03,.56],[.17,.6],[.1,.46],[.12,.3],[.06,.12],[.03,0]],g,S,P),(g,S,P)=>{t(r(.11),v,g,S+.14,0,P);for(let M=0;M<8;M++){let O=M*.785;t(new Ze(.022,.08,6),v,g+Math.cos(O)*.13,S+.14+Math.sin(O)*.13,0,P).rotation.z=O-Math.PI/2}N(g,S+.22,P,.12,.03)},(g,S,P)=>{L(g,S+.04,P,1),L(g,S+.04,P,-1),N(g,S+.24,P,.2)},(g,S,P)=>{o([[g,S,0],[g-.07,S+.14,0],[g+.07,S+.28,0],[g-.05,S+.42,0],[g,S+.56,0]],.028,.004,v,P,24,6)},(g,S,P)=>{N(g,S,P,.42),L(g,S,P,1),L(g,S,P,-1)},(g,S,P)=>{o([[g-.14,S+.3,0],[g-.11,S+.1,0],[g,S+.04,0],[g+.11,S+.1,0],[g+.14,S+.3,0]],.018,.012,v,P,24,6),N(g,S,P,.4,.028)},(g,S,P)=>{N(g,S+.06,P,.36,.06),t(n(.012,.07,.14,8),_,g,S+.02,0,P)},(g,S,P)=>{e(.34,.05,.05,v,g,S+.06,0,P);for(let M=-3;M<=3;M++)t(new Ze(.018,.14,6),v,g+M*.052,S+.15,0,P)},(g,S,P)=>{N(g,S,P,.3),o([[g,S+.14,0],[g+.15,S+.2,0],[g+.18,S+.08,0],[g+.11,S+.02,0]],.022,.004,v,P,16,6)},(g,S,P)=>{I([[-.02,0],[-.04,.2],[-.02,.5],[.1,.64],[.09,.48],[.2,.44],[.1,.34],[.11,.14],[.03,0]],g,S,P),t(r(.04),d,g,S,0,P)},(g,S,P)=>{L(g,S+.06,P,1),N(g,S+.2,P,.16,.03),e(.11,.1,.03,v,g-.07,S+.14,0,P)},(g,S,P)=>{for(let M of[-1,1])t(r(.065),v,g+M*.075,S+.16,0,P),o([[g,S,0],[g+M*.075,S+.12,0]],.012,.012,v,P,4,6);N(g,S+.12,P,.22,.025)},(g,S,P)=>{for(let M of[-1,1])o([[g,S+.02,0],[g+M*.08,S+.22,0],[g+M*.17,S+.3,0],[g+M*.17,S+.19,0]],.02,.005,v,P,20,6);N(g,S,P,.34,.025)},(g,S,P)=>{t(s([[0,0],[.04,.02],[.07,.16],[.02,.36],[0,.42]],16),v,g,S+.04,0,P)},(g,S,P)=>{let M=t(new En(.17,24,Math.PI*.08,Math.PI*.84),T,g,S+.04,0,P);M.scale.y=1.7;for(let O=0;O<5;O++){let W=.3+O*.63;o([[g,S+.04,.012],[g+Math.cos(W)*.17,S+.04+Math.sin(W)*.29,.012]],.006,.006,d,P,2,5)}},(g,S,P)=>{for(let M=0;M<6;M++){let O=new te;O.position.set(g,S+.1,0),O.rotation.y=M*1.047,P.add(O),t(new Ze(.045,.24,4),d,0,.09,.06,O).rotation.x=.38}t(r(.055),_,g,S+.18,0,P)},(g,S,P)=>{t(new ye(.11,.018,Ot?5:8,Ot?16:32),v,g,S+.17,0,P);for(let M=0;M<6;M++){let O=M*1.047;t(new Ze(.022,.1,6),v,g+Math.cos(O)*.17,S+.17+Math.sin(O)*.17,0,P).rotation.z=O-Math.PI/2}}];for(let g of[-1,1]){let S=R(g*8.72,.67,1.7,-g*Math.PI/2);e(3.5,.12,.34,c,0,.2,0,S),e(3.5,.1,.18,c,0,1.2,0,S),e(3.5,.03,.2,d,0,1.27,0,S);for(let P of[-1,0,1])e(.1,1.35,.14,c,P*1.72,.68,-.04,S),t(r(.07),d,P*1.72,1.4,-.04,S);for(let P=0;P<9;P++){let M=-1.52+P*.38;t(n(.022,.022,2.05,8),h,M,1.12,.05,S);let O=new te;O.position.set(0,0,.05),S.add(O),b(.04,.014,d,M,2.16,0,O),t(n(.004,.065,.18,8),_,M,2.05,0,O),B[(g>0?9:0)+P](M,2.16,O)}}for(let g of[-1,1])for(let[S,P,M]of[[2.15,T,.34],[2.65,_,.28]]){let O=R(g*S,.67,-2.15);t(n(.2,.26,.16,16),c,0,.08,0,O),t(n(.022,.022,2.5,8),h,0,1.3,0,O),t(new De(M,M,.46,32,1,!0),P,0,2.2,0,O),t(new Ze(M,.2,32,1,!0),P,0,2.53,0,O),t(new De(M*1.02,M*1.02,.12,32,1,!0),P===_?T:_,0,1.91,0,O);for(let W of[1.97,2.43])b(M,.012,d,0,W,0,O);t(r(.06),d,0,2.67,0,O)}for(let g of[-3.7,3.7])ot(g,.67+2.3,3.6);x(0,.67+2.4,1.6,10,11,!0),x(-6.5,.67+2.3,1,5,8),x(6.5,.67+2.3,1,5,8)}{e(3.6,.16,1.3,c,0,1.22+.08,-8.9-.2),w(0,1.22+.16,-8.9,2.6,.85,1.05);let y=1.22+1.21;k(0,y+.05,-8.9+.15,.95),e(.5,.26,.36,c,0,y+.18,-8.9-.2),$(0,y+.31,-8.9-.2,.6);for(let I of[-1,1])z(I*.95,y+.05,-8.9,.85),j(I*1.85,1.22,-8.9+.1,1.35,-I),t(s([[0,0],[.1,0],[.065,.06],[.065,.36],[.09,.42],[0,.4]]),v,I*.62,y+.05,-8.9-.15);for(let I=-1;I<=1;I++)t(s([[0,0],[.04,0],[.065,.09],[0,.08]],20),v,I*.16,y+.05,-8.9+.34);e(3.3,3,.1,c,0,1.22+1.5,-8.9-.82),J("\u656C\u5982\u5728",0,1.22+2.6,-8.9-.72,2.2,.55),tt("\u6728\u51FA\u5343\u679D\u7531\u6709\u672C",1.48,1.22+1.35,-8.9-.72,.34,2.2),tt("\u6C34\u6D41\u842C\u6D3E\u6EAF\u5F9E\u6E90",-1.48,1.22+1.35,-8.9-.72,.34,2.2),st.loHoa(-.52,y+.05,-8.9-.05,.8,!0),st.oan(.5,y+.05,-8.9+.02,1.25),st.tra(.5,y+.05,-8.9+.28,.9);for(let I of[-1,1])st.denNhat(I*1.18,y+.05,-8.9+.1,.9);st.banLe(0,1.22,-7.55,"co"),st.banBen(-6.2,1.22,-8.9-.25,{chu:"\u9673\u671D\u986F\u8056",kieu:"tran"}),st.banBen(6.2,1.22,-8.9-.25,{bac:!0});for(let I of[-3.1,3.1])ot(I,1.22+2.35,-6);x(0,1.22+2.5,-7,10,10,!0),x(-6.2,1.22+2,-8.9+.8,3,6),x(6.2,1.22+2,-8.9+.8,3,6)}{let y=R(0,2.7199999999999998,-19);if(y.scale.setScalar(.5),M0(y),Ot){let L=[];y.traverse(B=>B.isPointLight&&L.push(B)),L.forEach(B=>B.parent.remove(B))}let I=new te;I.position.set(0,.85,-.98),y.add(I),e(1.15,.14,.5,d,0,.07,0,I),e(1,.16,.42,h,0,.22,0,I);for(let L of[-1,1])e(.09,.62,.09,d,L*.46,.6,-.13,I),e(.08,.3,.08,d,L*.46,.44,.16,I),o([[L*.46,.62,-.15],[L*.5,.6,.05],[L*.48,.64,.18],[L*.56,.76,.24]],.055,.035,d,I,20,8),t(r(.065),d,L*.58,.79,.26,I);o([[-.55,.95,-.14],[-.3,1.02,-.14],[0,1.22,-.14],[.3,1.02,-.14],[.55,.95,-.14]],.05,.05,d,I,32,10);let N=sn(.44,.92,(L,B,g)=>{An(L,0,0,B,g,B*.14),[..."\u5B8B\u65CF\u5148\u7956\u795E\u4F4D"].forEach((S,P)=>Fn(L,S,B/2,g*.13+P*g*.148,B*.4))},{depth:.04});N.position.set(0,.78,-.02),I.add(N);for(let L of[-3.05,3.05])e(.9,.12,.6,c,L,1.77+.9,-19),e(.8,.9,.5,h,L,1.77+.45,-19),e(.62,.34,.4,c,L,1.77+1.13,-19),b(.08,.012,d,L,1.77+1.13,-18.79,i,!1);e(7.4,3.1,.06,f({map:c.map,color:9071192,roughness:.6}),0,1.77+1.55,-19.63);for(let L of[-1,1]){let B=L*1.85;e(.66,.85,.52,h,B,1.77+.425,-18.8),e(.72,.06,.58,d,B,1.77+.88,-18.8),st.tuong(B,1.77+.91,-18.8,1,"quan");let g=L*4.6;w(g,1.77,-19,1.75,.8,1);let S=1.77+1.05;for(let P=-1;P<=1;P++)st.baiVi(g+P*.46,S,-19.22+Math.abs(P)*.04,"\u5148\u7956\u795E\u4F4D",P?.82:.98);J(L<0?"\u5DE6\u662D":"\u53F3\u7A46",g,1.77+2.35,-19.55,.95,.4),k(g,S,-18.9,.55);for(let P of[-1,1])z(g+P*.74,S,-19.1,.6);st.mamQua(g-.5,S,-18.85,.7),st.loHoa(g+.52,S,-18.9,.7,!0),st.ruou(g+.03,S,-18.68,.65)}for(let L of[-1,1])st.denDung(L*1.28,1.77,-18.55,1),st.denDung(L*4.6+L*1.1,1.77,-18.8,.95);x(0,1.77+2.6,-16.8,10,10,!0),x(0,1.77+1.2,-17.7,3,5)}st.dong();let rt=f({color:10262410,roughness:.75}),ht=f({color:14673628,roughness:.15}),H=f({color:7027238,roughness:.35}),q=(E,G,y)=>{t(r(.11),H,E,G+.085,y).scale.y=.8,t(n(.05,.06,.03,12),H,E,G+.18,y),o([[E+.08,G+.08,y],[E+.19,G+.15,y]],.02,.011,H,i,4,6),t(new ye(.06,.013,Ot?4:6,Ot?10:16),H,E-.13,G+.09,y);for(let[I,N]of[[.26,.13],[-.24,.17],[.05,-.27]])t(n(.042,.03,.06,14),ht,E+I,G+.03,y+N)};for(let[E,G]of[[-8.2,17.2],[8.4,18.2]]){t(s([[0,0],[.38,0],[.22,.14],[.19,.55],[.3,.66],[0,.66]],32),rt,E,0,G),t(n(.72,.68,.11,48),rt,E,.72,G),q(E,.78,G);for(let y=0;y<4;y++){let I=y*1.571+.6;t(s([[0,0],[.2,0],[.27,.12],[.28,.26],[.22,.42],[0,.44]],24),rt,E+Math.cos(I)*1.08,0,G+Math.sin(I)*1.08)}}let U=f({color:12032597,roughness:.55}),V=f({color:9204278,roughness:.6}),Z=(E,G,y=.042)=>{o([E,G],y,y,U,i,6,8);for(let I of[.04,.5,.96])t(r(y*1.18),V,E[0]+(G[0]-E[0])*I,E[1]+(G[1]-E[1])*I,E[2]+(G[2]-E[2])*I)};for(let[E,G]of[[-7.4,12],[7.2,12.4]]){for(let y of[-1,1])for(let I of[-1,1])Z([E+y*.95,0,G+I*.52],[E+y*.95,.5,G+I*.52],.05);for(let y of[-1,1])Z([E-1.05,.46,G+y*.55],[E+1.05,.46,G+y*.55],.05),Z([E-.95,.18,G+y*.52],[E+.95,.18,G+y*.52],.028);for(let y=0;y<17;y++)e(.095,.028,1.14,U,E-.98+y*.1225,.52,G);q(E-.35,.54,G);for(let y=0;y<2;y++){let I=t(new En(.24,24,.5,2.2),f({color:14206868,roughness:.8,side:Se}),E+.45,.545+y*.008,G+.15);I.rotation.x=-Math.PI/2}}return{tick:st.tick}}var A0=[["trong","Tr\u1ED1ng \u0111\u1EA1i","Tr\u1ED1ng \u0111\xE1nh m\u1EDF \u0111\u1EA7u v\xE0 gi\u1EEF nh\u1ECBp cho bu\u1ED5i t\u1EBF, b\xE1o cho con ch\xE1u t\u1EC1 t\u1EF1u.",-6.7,2,-1.45,1.5,2,1.5,"trong"],["chuong","Chu\xF4ng \u0111\u1ED3ng","Ti\u1EBFng chu\xF4ng tr\u1EA7m ng\xE2n, nh\u1EAFc m\u1ECDi ng\u01B0\u1EDDi l\u1EAFng l\xF2ng tr\u01B0\u1EDBc khi h\xE0nh l\u1EC5.",-4.95,1.75,-1.8,1.3,1.9,.8,"chuong"],["chieng","Chi\xEAng \u0111\u1ED3ng","Chi\xEAng \u0111i c\xF9ng tr\u1ED1ng trong nghi th\u1EE9c t\u1EBF, \u0111i\u1EC3m nh\u1ECBp m\u1ED7i tu\u1EA7n l\u1EC5.",6.7,1.75,-1.45,1.4,2,.9,"chieng"],["khanh","Kh\xE1nh \u0111\u1ED3ng","Kh\xE1nh \u0111\u1ED3ng \xE2m v\u1EDBi ch\u1EEF \u201Ckh\xE1nh\u201D ngh\u0129a l\xE0 m\u1EEBng, g\u1EEDi mong \u01B0\u1EDBc ph\xFAc l\xE0nh.",4.95,1.8,-1.8,1.4,1.8,.7,"khanh"],["huongan","H\u01B0\u01A1ng \xE1n ti\u1EC1n \u0111\u01B0\u1EDDng","B\xE0n d\xE2ng h\u01B0\u01A1ng, n\u01A1i con ch\xE1u \u0111\u1EE9ng l\u1EC5 tr\u01B0\u1EDBc khi v\xE0o trong.",0,1.5,-.6,2.2,1.6,.9,"huong1"],["phan","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",7.2,1.2,3,2.3,.9,1.7],["phan2","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",-7.2,1.2,3,2.3,.9,1.7],["chong","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",-7.4,.5,12,2.2,.9,1.3],["chong2","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",7.2,.5,12.4,2.2,.9,1.3],["banda","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",-8.2,.6,17.2,2.4,1.2,2.4],["banda2","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",8.4,.6,18.2,2.4,1.2,2.4],["hac","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",1.6,1.7,-.5,.9,2.1,.8],["hac2","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",-1.6,1.7,-.5,.9,2.1,.8],["batbuu","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",8.72,2,1.7,.8,2.8,3.6],["batbuu2","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",-8.72,2,1.7,.8,2.8,3.6],["tan","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",2.4,2.3,-2.15,1,2.6,.6],["tan2","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",-2.4,2.3,-2.15,1,2.6,.6],["congdong","Ban c\xF4ng \u0111\u1ED3ng","Th\u1EDD chung c\xE1c v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u656C\u5982\u5728 (K\xEDnh nh\u01B0 t\u1EA1i): k\xEDnh c\u1EA9n nh\u01B0 ng\u01B0\u1EDDi \u0111ang c\xF2n \u0111\xF3.",0,2.7,-9,3.2,3,1.2],["baivi","H\u1EADu cung: long ngai, b\xE0i v\u1ECB","N\u01A1i t\xF4n nghi\xEAm nh\u1EA5t, \u0111\u1EB7t b\xE0i v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u5FB7\u6D41\u5149 (\u0110\u1EE9c l\u01B0u quang): \u0111\u1EE9c c\u1EE7a t\u1ED5 ti\xEAn to\u1EA3 s\xE1ng m\xE3i.",0,3.3,-19.3,2.4,2.6,.8],["giapha","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",3.05,2.7,-19,.9,1.3,.7],["giapha2","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",-3.05,2.7,-19,.9,1.3,.7],["luhuong","L\u01B0 h\u01B0\u01A1ng ngo\xE0i s\xE2n","N\xE9n h\u01B0\u01A1ng \u0111\u1EA7u ti\xEAn k\xEDnh tr\u1EDDi \u0111\u1EA5t v\xE0 ti\xEAn t\u1ED5 tr\u01B0\u1EDBc khi v\xE0o nh\xE0 th\u1EDD.",0,1.4,11.2,2.4,2.2,2,"huong0"],["binhphong","B\xECnh phong","Ch\u1EAFn tr\u01B0\u1EDBc s\xE2n theo quan ni\u1EC7m phong thu\u1EF7, gi\u1EEF s\u1EF1 k\xEDn \u0111\xE1o, t\u1EE5 kh\xED l\xE0nh.",0,1.6,16.6,4,2.8,.8],["bia","Bia c\xF4ng \u0111\u1EE9c","Ghi c\xF4ng nh\u1EEFng ng\u01B0\u1EDDi \u0111\xF3ng g\xF3p d\u1EF1ng v\xE0 tu s\u1EEDa nh\xE0 th\u1EDD.",-9.2,1.5,13.5,1.6,2.6,1.6],["lau","L\u1EA7u ho\xE1 v\xE0ng","N\u01A1i ho\xE1 v\xE0ng m\xE3 sau khi l\u1EC5 xong.",9.6,1.5,9.5,1.7,2.8,1.7],["thanlinh","Ban Th\u1EA7n linh","Th\u1EDD th\u1EA7n linh cai qu\u1EA3n \u0111\u1EA5t \u0111ai n\u01A1i d\u1EF1ng nh\xE0 th\u1EDD. Ho\xE0nh phi \u5A01\u9748\u986F\u8D6B (Uy linh hi\u1EC3n h\xE1ch).",-7.2,1.9,.3,1.9,2.4,.9],["thodia","Ban Th\u1ED5 \u0111\u1ECBa","Th\u1EDD Th\u1ED5 c\xF4ng, Th\u1ED5 \u0111\u1ECBa tr\xF4ng coi, gi\u1EEF y\xEAn \u0111\u1EA5t h\u01B0\u01A1ng ho\u1EA3. Ho\xE0nh phi \u798F\u5FB7\u6B63\u795E (Ph\xFAc \u0111\u1EE9c ch\xEDnh th\u1EA7n).",7.2,1.9,.3,1.9,2.4,.9],["anhhung","Ban Anh h\xF9ng d\xE2n t\u1ED9c","T\u01B0\u1EDFng nh\u1EDB \u0110\u1EE9c Th\xE1nh Tr\u1EA7n H\u01B0ng \u0110\u1EA1o v\xE0 c\xE1c b\u1EADc anh h\xF9ng c\xF3 c\xF4ng gi\u1EEF n\u01B0\u1EDBc. Ho\xE0nh phi \u9673\u671D\u986F\u8056 (Tr\u1EA7n tri\u1EC1u hi\u1EC3n th\xE1nh).",-6.2,2.5,-9.15,1.9,2.6,.9],["bacho","Ban th\u1EDD B\xE1c H\u1ED3","Con ch\xE1u t\u01B0\u1EDFng nh\u1EDB c\xF4ng \u01A1n Ch\u1EE7 t\u1ECBch H\u1ED3 Ch\xED Minh.",6.2,2.5,-9.15,1.9,2.6,.9],["chieumuc","Ban t\u1EA3 chi\xEAu","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn tr\xE1i theo l\u1ED1i chi\xEAu m\u1EE5c.",-4.6,2.9,-19,1.8,1.8,.8],["chieumuc2","Ban h\u1EEFu m\u1EE5c","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn ph\u1EA3i theo l\u1ED1i chi\xEAu m\u1EE5c.",4.6,2.9,-19,1.8,1.8,.8],["cong","C\u1ED5ng nh\xE0 th\u1EDD","\u5B8B\u65CF\u7960\u5802 (T\u1ED1ng t\u1ED9c t\u1EEB \u0111\u01B0\u1EDDng): nh\xE0 th\u1EDD h\u1ECD T\u1ED1ng. Con ch\xE1u b\u01B0\u1EDBc qua c\u1ED5ng l\xE0 v\u1EC1 v\u1EDBi c\u1ED9i ngu\u1ED3n.",0,4.1,21.5,3.2,1.4,1],["ho","H\u1ED3 b\xE1n nguy\u1EC7t","M\u1EB7t n\u01B0\u1EDBc tr\u01B0\u1EDBc nh\xE0 th\u1EDD, theo quan ni\u1EC7m x\u01B0a l\xE0 n\u01A1i t\u1EE5 ph\xFAc. Trong h\u1ED3 c\xF3 sen, s\xFAng v\xE0 \u0111\xE0n c\xE1 koi.",0,.3,28.5,12,.6,6]],gx={ho:"ho",thanlinh:"thanlinh",thodia:"thodia",anhhung:"anhhung",bacho:"bacho",chieumuc:"chieumuc2",luhuong:"luhuong",chiengtrong:"chieng",trongchuong:"trong",trungduong:"congdong",haucung:"baivi",tdtrong:"huongan"},_x={trong:"\u0110\xE1nh tr\u1ED1ng",chuong:"Th\u1EC9nh chu\xF4ng",chieng:"\u0110\xE1nh chi\xEAng",khanh:"G\xF5 kh\xE1nh",huong0:"Th\u1EAFp h\u01B0\u01A1ng",huong1:"Th\u1EAFp h\u01B0\u01A1ng"};function E0({S:i,C:t,R:e,box:n,sun:s,hemi:r,skyMat:o,smokeT:a,sunDir:l}){let c,h=()=>(c=c||new(window.AudioContext||window.webkitAudioContext),c.resume(),c);function d(I,N,L){let B=h(),g=B.currentTime,S=B.createGain();S.gain.value=L,S.connect(B.destination);for(let[P,M,O,W]of N)for(let K of[0,W||1.3]){let nt=B.createOscillator(),ut=B.createGain();nt.frequency.value=I*P+K,ut.gain.setValueAtTime(1e-4,g),ut.gain.exponentialRampToValueAtTime(M/2,g+.012),ut.gain.exponentialRampToValueAtTime(1e-4,g+O),nt.connect(ut).connect(S),nt.start(g),nt.stop(g+O)}}function u(I=0){let N=h(),L=N.currentTime+I,B=N.createOscillator(),g=N.createGain();B.frequency.setValueAtTime(125,L),B.frequency.exponentialRampToValueAtTime(52,L+.35),g.gain.setValueAtTime(.9,L),g.gain.exponentialRampToValueAtTime(.001,L+1.1),B.connect(g).connect(N.destination),B.start(L),B.stop(L+1.15);let S=N.createBuffer(1,N.sampleRate*.25,N.sampleRate),P=S.getChannelData(0);for(let K=0;K<P.length;K++)P[K]=(Math.random()*2-1)*Math.pow(1-K/P.length,3);let M=N.createBufferSource(),O=N.createBiquadFilter(),W=N.createGain();O.type="lowpass",O.frequency.value=700,W.gain.value=.5,M.buffer=S,M.connect(O).connect(W).connect(N.destination),M.start(L)}let f={trong(){[0,.55,1,1.3].forEach(u)},chuong(){d(148,[[1,1,8],[2,.5,6],[2.76,.35,4],[5.4,.15,2.2]],.3)},chieng(){d(98,[[1,1,6,.8],[1.48,.55,5,2.1],[2.09,.45,4,3.2],[2.56,.3,3,4],[3.9,.14,1.8,6]],.32)},khanh(){d(392,[[1,1,4],[2.32,.5,2.6],[3.86,.28,1.6],[6.1,.1,.8]],.22)}},p=[],v=new Ue({color:16738848,emissive:16730632,emissiveIntensity:5}),m=new Ue({color:6964514,roughness:.9}),_={huong0:[0,1.82,11.65,1.35],huong1:[0,2,-.28,.85]};function T(I){if(p.some(M=>M.k===I))return!1;let[N,L,B,g]=_[I],S=[-.09,0,.09].map(M=>{let O=new te;O.position.set(N+M*g,L,B),O.scale.setScalar(g),O.rotation.z=-M*1.2;let W=new ie(new De(.018,.018,1,8),m),K=new ie(new he(.028,12,8),v);return O.add(W,K),i.add(O),{g:O,body:W,tip:K}}),P=Array.from({length:60},()=>{let M=new jn(new Gn({map:a,transparent:!0,depthWrite:!1,opacity:0}));return i.add(M),M});return p.push({k:I,t:0,sticks:S,puffs:P,top:new Y(N,L,B),s:g}),d(174,[[1,1,6],[2,.45,4],[2.76,.3,3]],.25),!0}let C=new Ln({visible:!1}),R=A0.map(I=>{let N=new ie(new Ye(I[6],I[7],I[8]),C);return N.position.set(I[3],I[4],I[5]),N.updateMatrixWorld(),N.userData.it=I,N}),b=document.getElementById("card"),A=document.getElementById("ct"),x=document.getElementById("cp"),w=document.getElementById("ca"),k=null;function z(I){if(k=I,!I){b.hidden=!0;return}A.textContent=I[1],x.textContent=I[2],w.hidden=!I[9],I[9]&&(w.textContent=_x[I[9]]),b.hidden=!1}let $=[];function j(I){let N=new ie(new ye(.45,.012,8,48),new Ln({color:16767370,transparent:!0}));N.position.set(I[3],I[4],I[5]+I[8]/2),i.add(N),$.push({m:N,t:0})}function J(){if(!k||!k[9])return;let I=k[9];try{f[I]?(f[I](),j(k)):T(I)||(x.textContent="H\u01B0\u01A1ng \u0111ang ch\xE1y, xin \u0111\u1EE3i t\xE0n r\u1ED3i th\u1EAFp ti\u1EBFp.")}catch{}}w.onclick=J,document.getElementById("cx").onclick=()=>z(null);let tt=new go,ot=null;n.addEventListener("pointerdown",I=>ot=[I.clientX,I.clientY]),n.addEventListener("pointerup",I=>{if(!ot||Math.hypot(I.clientX-ot[0],I.clientY-ot[1])>8)return;let N=n.getBoundingClientRect();tt.setFromCamera(new vt((I.clientX-N.left)/N.width*2-1,-((I.clientY-N.top)/N.height)*2+1),t);let L=tt.intersectObjects(R,!1).find(g=>g.distance<45);if(!L){z(null);return}let B=L.object.userData.it;z(B),f[B[9]]&&J()});let st=new te;st.visible=!1,i.add(st);let rt=[],ht=(I,N=0)=>new Ue({color:I,roughness:.6,side:Se,emissive:I,emissiveIntensity:N}),H=ht(8001296),q=ht(14263872,.15),U=[12588046,2062906,15909402,1919644,15789280];function V(I,N,L){let B=new te;B.position.set(I,0,N),st.add(B);let g=new ie(new De(.035,.05,4.2,8),H);g.position.y=2.1,B.add(g);let S=new Ee(1.1,1.1,14,14);S.translate(.6,0,0);let P=new te;P.position.y=3.45,B.add(P);let M=[1.16,.86,.6,.38,.18].map((W,K)=>{let nt=S.clone(),ut=new ie(nt,ht(U[(L+K)%5]));return nt.translate(-.6,0,0),nt.scale(W,W,1),nt.translate(.64,0,0),ut.userData.base=nt.attributes.position.array.slice(),ut.userData.off=K*.004,ut.castShadow=K===0,P.add(ut),ut}),O=new ie(new Ze(.07,.3,8),q);O.position.y=4.35,B.add(O),rt.push({layers:M,ph:L*1.7,side:I<0?1:-1})}[-1,1].forEach(I=>[8.8,11.4,14.6,17.6].forEach((N,L)=>V(I*5.9,N,L+(I>0?2:0)))),[-1,1].forEach((I,N)=>V(I*7.2,22.3,N*3));let Z=ht(13637644,.9);for(let I of[9.6,15.2])for(let N=0;N<=16;N++){let L=-12+N*1.5,B=5-.6*Math.sin(N/16*Math.PI),g=new ie(new he(.17,16,12),Z);g.scale.y=.85,g.position.set(L,B-.18,I),st.add(g);for(let S of[-1,1]){let P=new ie(new De(.07,.07,.04,10),q);P.position.set(L,B-.18+S*.15,I),st.add(P)}if(N<16){let S=L+1.5,P=5-.6*Math.sin((N+1)/16*Math.PI),M=new ie(new De(.008,.008,Math.hypot(1.5,P-B),4),H);M.position.set((L+S)/2,(B+P)/2,I),M.rotation.z=Math.PI/2+Math.atan2(P-B,1.5),st.add(M)}}let E=new te;E.visible=!1,i.add(E);for(let[I,N,L,B,g]of Ot?[[0,4.2,23.2,14,9],[0,3,10,14,14]]:[[-5,1.5,9,6,8],[5,1.5,9,6,8],[-5,1.5,14.2,6,8],[5,1.5,14.2,6,8],[0,4.2,23.2,14,9],[0,2.3,11.2,8,9]]){let S=new Pi(16752704,B,g,1.7);S.position.set(I,N,L),E.add(S)}let G={sun:s.color.getHex(),si:s.intensity,hi:r.intensity,hc:r.color.getHex(),env:i.environmentIntensity,exp:e.toneMappingExposure,fog:i.fog.color.getHex()};function y(I){let N=I==="dem";o.uniforms.night.value=N?1:0,s.color.setHex(N?9349344:G.sun),s.intensity=N?.55:G.si,r.color.setHex(N?3820152:G.hc),r.intensity=N?.35:G.hi,i.environmentIntensity=N?.16:G.env,e.toneMappingExposure=N?1.1:G.exp,i.fog.color.setHex(N?725284:G.fog),E.visible=N,st.visible=I==="gio"}return{mode:y,stop(I){let N=gx[I];z(N?A0.find(L=>L[0]===N):null)},tick(I,N){for(let L=$.length-1;L>=0;L--){let B=$[L];B.t+=I,B.m.scale.setScalar(1+B.t*2.2),B.m.material.opacity=Math.max(0,1-B.t),B.m.quaternion.copy(t.quaternion),B.t>1&&(i.remove(B.m),$.splice(L,1))}for(let L=p.length-1;L>=0;L--){let B=p[L];B.t+=I;let g=Math.min(1,B.t/1.5),S=Math.min(1,Math.max(0,(B.t-1.5)/18)),P=.75*(1-.9*S);for(let M of B.sticks)M.g.position.y=B.top.y+(1-g)*.4,M.body.scale.y=P,M.body.position.y=P/2,M.tip.position.y=P,M.tip.visible=S<1;B.puffs.forEach((M,O)=>{let W=(N*.8+O*.067)%4,K=W/4;M.position.set(B.top.x+Math.sin(W*2+O)*.12*K+K*K*.3,B.top.y+P*B.s+W*.45,B.top.z+Math.cos(W*1.7+O)*.1*K);let nt=.07+K*.6;M.scale.set(nt,nt*1.6,1),M.material.opacity=g>=1&&S<1?Math.min(1,K*8)*(1-K)*.4:0}),B.t>23&&(B.sticks.forEach(M=>i.remove(M.g)),B.puffs.forEach(M=>i.remove(M)),p.splice(L,1))}if(st.visible)for(let L of rt)for(let B of L.layers){let g=B.geometry.attributes.position,S=B.userData.base;for(let P=0;P<g.count;P++){let M=S[P*3];g.setZ(P,Math.sin(M*5-N*4+L.ph)*.13*M+B.userData.off),g.setX(P,M*L.side)}g.needsUpdate=!0,B.geometry.computeVertexNormals()}}}}var Uh=(i,t,e)=>Math.max(t,Math.min(e,i));function jl(i,t){let e=Math.abs(i),n=(s,r,o)=>e<=s||Math.abs(e-r)<=o;return e<=9.9&&t>=-3.1&&t<=6.5?.67:e<=8.5&&t>=-11.6&&t<=-4.7?1.22:e<=7.1&&t>=-20.7&&t<=-13.3?1.77:t>6.5&&t<8.1?n(1.5,3.68,1.1)?.67*(8.1-t)/1.6:0:e<=6.2&&t>-4.7&&t<-3.1?n(1.3,3.5,1)?.67+.55*Uh((-3.3-t)/1.4,0,1):.67:e<=6.2&&t>-13.3&&t<-11.6?n(1.3,3.5,1)?1.22+.55*Uh((-11.7-t)/1.6,0,1):1.22:0}var C0=[],R0=[],Oo=(i,t,e,n)=>C0.push([i,t,e,n]),vn=(i,t,e,n)=>Oo(i-e/2,i+e/2,t-n/2,t+n/2),Te=(i,t,e)=>R0.push([i,t,e]);for(let i of[{z:1.6,hw:9.2,hd:4.2,bays:5,mo:[1,2,3]},{z:-8.2,hw:7.8,hd:2.8,bays:5,mo:[1,2,3]},{z:-17,hw:6.4,hd:3,bays:3,mo:[0,1,2],kin:!0}]){let t=i.hw*2/i.bays,e=i.z+i.hd-1.1;for(let n=0;n<=i.bays;n++)for(let s of[i.z+i.hd,e,i.z-i.hd,...i.hd>3?[i.z-.2]:[]])Te(-i.hw+n*t,s,.22);for(let n=0;n<i.bays;n++)i.mo.includes(n)||Oo(-i.hw+n*t,-i.hw+(n+1)*t,e-.08,e+.08);for(let n of[-1,1])vn(n*(i.hw+.48),i.z,.34,i.hd*2+.5);i.kin&&Oo(-i.hw-.6,i.hw+.6,i.z-i.hd-.65,i.z-i.hd-.3)}Oo(-13,-1.75,21.2,21.8);Oo(1.75,13,21.2,21.8);Te(-2.25,21.5,.6);Te(2.25,21.5,.6);Te(0,11.2,1.3);vn(0,16.6,4.4,.9);Te(-9.2,13.5,1);Te(9.6,9.5,1);Te(-10,10,.35);Te(8.6,15,.35);for(let i of[-1,1]){Te(i*5,9,.35),Te(i*5,14.2,.35);for(let t of[5.6,7.4,9.2])Te(i*t,7.6,.42);Te(i*11.3,7,.25),Te(i*10.6,12,.25),Te(i*11.6,17.5,.25)}Te(-8.2,17.2,1.35);Te(8.4,18.2,1.35);vn(-7.4,12,2.2,1.2);vn(7.2,12.4,2.2,1.2);vn(0,-.6,2.8,.9);vn(0,.62,2.35,.75);vn(0,-7.55,2.35,.75);for(let i of[-1,1])Te(i*1.85,-.5,.4),Te(i*2.15,-2.15,.2),Te(i*2.65,-2.15,.2),Te(i*6.7,-1.45,.75),Te(i*4.95,-1.8,.65),vn(i*8.72,1.7,.4,3.6),vn(i*7.2,3,2.3,1.7),vn(i*7.2,.15,2,1.1),vn(i*6.2,-9.25,2,1.1),Te(i*5.06,-9.03,.2),Te(i*7.34,-9.03,.2),Te(i*6.06,.42,.2),Te(i*8.34,.42,.2),Te(i*1.28,-18.55,.2),Te(i*5.7,-18.8,.2),vn(i*1.85,-18.8,.7,.55),vn(i*4.6,-19.05,1.8,.9),Te(i*1.85,-8.8,.45),vn(i*3.05,-19,.95,.65);vn(0,-9.05,3.6,1.35);vn(0,-19.05,2.3,1.5);function xx(i,t){if(i<-12.6||i>12.6||t<-23||t>24.2)return!0;for(let[e,n,s,r]of C0)if(i>e-.26&&i<n+.26&&t>s-.26&&t<r+.26)return!0;for(let[e,n,s]of R0)if((i-e)**2+(t-n)**2<(s+.26)**2)return!0;return!1}function vx(i,t,e){let n=Math.ceil(Math.hypot(t,e)/.08)||1;for(let s=0;s<n;s++)for(let[r,o]of[[t/n,0],[0,e/n]]){let a=i.x+r,l=i.z+o;!xx(a,l)&&Math.abs(jl(a,l)-jl(i.x,i.z))<=.2&&(i.x=a,i.z=l)}}var yx={thanlinh:[-5.4,2],thodia:[5.4,2],anhhung:[-4.4,-7.5],thanhtuong:[-4.4,-7.5],bacho:[4.4,-7.5],chieumuc:[3,-15.6],maigo:[0,2.8],luhuong:[0,14.2],san:[0,14.2],tienduong:[3.68,9.5],tdtrong:[0,2.6],chiengtrong:[3.4,.6],trongchuong:[-3.4,.6],phan:[4.4,3.6],banda:[-5.6,17],trungduong:[0,-6.2],haucung:[0,-15.4]};function P0({C:i,box:t}){let e=document.getElementById("joy"),n=e.firstElementChild,s={x:0,z:23.6},r=!1,o=0,a=0,l=1.65,c=0,h=0,d=null,u=null,f=0,p=0,v={};addEventListener("keydown",C=>{r&&/^(Arrow|Key[WASD])/.test(C.code)&&(v[C.code]=1,C.preventDefault())}),addEventListener("keyup",C=>v[C.code]=0),addEventListener("blur",()=>{for(let C in v)v[C]=0});function m(C){let R=e.getBoundingClientRect(),b=R.width/2,A=(C.clientX-R.left-b)/b,x=(C.clientY-R.top-b)/b,w=Math.hypot(A,x);w>1&&(A/=w,x/=w),c=A,h=x,n.style.transform="translate("+A*b*.6+"px,"+x*b*.6+"px)"}let _=()=>{d=null,c=h=0,n.style.transform=""};e.addEventListener("pointerdown",C=>{d=C.pointerId,e.setPointerCapture(d),m(C)}),e.addEventListener("pointermove",C=>{C.pointerId===d&&m(C)}),e.addEventListener("pointerup",_),e.addEventListener("pointercancel",_),t.addEventListener("pointerdown",C=>{r&&u===null&&(u=C.pointerId,f=C.clientX,p=C.clientY)}),t.addEventListener("pointermove",C=>{!r||C.pointerId!==u||(o+=(C.clientX-f)*.006,a=Uh(a+(C.clientY-p)*.004,-.7,.9),f=C.clientX,p=C.clientY)});let T=C=>{C.pointerId===u&&(u=null)};return t.addEventListener("pointerup",T),t.addEventListener("pointercancel",T),{get on(){return r},pos:s,set(C,R){r=C,e.hidden=!C,document.body.classList.toggle("walk",C),_(),u=null;for(let b in v)v[b]=0;if(C){let b=yx[R]||[0,23.6];s.x=b[0],s.z=b[1],o=a=0,l=jl(s.x,s.z)+1.65}i.fov=C?i.aspect<1?70:55:i.aspect<1?58:42,i.updateProjectionMatrix()},tick(C){let R=-h+(v.KeyW||v.ArrowUp?1:0)-(v.KeyS||v.ArrowDown?1:0),b=c+(v.KeyD?1:0)-(v.KeyA?1:0);o+=((v.ArrowLeft?1:0)-(v.ArrowRight?1:0))*C*1.8;let A=-Math.sin(o),x=-Math.cos(o),w=2.8*C;(R||b)&&vx(s,(A*R-x*b)*w,(x*R+A*b)*w),l+=(jl(s.x,s.z)+1.65-l)*Math.min(1,C*10),i.position.set(s.x,l,s.z),i.lookAt(s.x+A*Math.cos(a),l+Math.sin(a),s.z+x*Math.cos(a))}}}function I0({S:i,inst:t,V3:e,Z:n,Rr:s}){let o=new ie(new En(s,48,Math.PI,Math.PI),new Ue({color:1058335,roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,n),i.add(o);let a=new ie(new En(s,48,Math.PI,Math.PI),new Ue({color:4158054,roughness:.04,metalness:.55,transparent:!0,opacity:.34,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,.24,n),a.renderOrder=2,i.add(a);let l=(L,B,g)=>{let S=document.createElement("canvas");S.width=L,S.height=B,g(S.getContext("2d"),L,B);let P=new an(S);return P.colorSpace=Ie,P},c=l(256,256,L=>{let B=L.createRadialGradient(128,128,4,128,128,128);B.addColorStop(0,"#a9c46a"),B.addColorStop(.2,"#5d8a35"),B.addColorStop(.85,"#35601f"),B.addColorStop(1,"#6e8a34"),L.fillStyle=B,L.fillRect(0,0,256,256),L.strokeStyle="rgba(205,225,140,.5)";for(let g=0;g<19;g++){let S=g*.331;L.lineWidth=2,L.beginPath(),L.moveTo(128,128),L.quadraticCurveTo(128+Math.cos(S+.08)*70,128+Math.sin(S+.08)*70,128+Math.cos(S)*122,128+Math.sin(S)*122),L.stroke()}}),h=l(64,128,L=>{let B=L.createLinearGradient(0,128,0,0);B.addColorStop(0,"#fff7e8"),B.addColorStop(.5,"#fbe3ea"),B.addColorStop(1,"#e4558a"),L.fillStyle=B,L.fillRect(0,0,64,128),L.strokeStyle="rgba(190,50,100,.28)";for(let g=8;g<64;g+=8)L.beginPath(),L.moveTo(32,128),L.quadraticCurveTo(g,70,32+(g-32)*.3,0),L.stroke()}),d=new rr(.02,.5,40,6),u=d.attributes.position;for(let L=0;L<u.count;L++){let B=u.getX(L),g=u.getY(L),S=Math.hypot(B,g)/.5,P=Math.atan2(g,B);u.setXYZ(L,B,S*S*.13+Math.sin(P*7)*.025*S*S*S,g)}d.computeVertexNormals();let f=new En(.34,30,.22,Math.PI*2-.44).rotateX(-Math.PI/2),p=(L,B,g)=>{let S=new Ee(1,L,6,8).translate(0,L/2,0),P=S.attributes.position;for(let M=0;M<P.count;M++){let O=P.getY(M)/L,W=P.getX(M)*2,K=B*Math.pow(Math.sin(Math.PI*Math.min(.96,.12+O*.86)),.8)*(1-Math.pow(O,6));P.setXYZ(M,W*K*.5,P.getY(M),W*W*K*.38-g*O*O*L)}return S.computeVertexNormals(),S},v=L=>new Ue(Object.assign({side:Se,roughness:.55},L)),m=[],_=[],T=[],C=[],R=[],b=[],A=[],x=[],w=new ke,k=new Qn,z=[[-5.6,1.8],[-4.2,4.3],[-2.9,5.9],[5.5,2],[4.4,4.1],[2.8,6]],$=(L,B)=>Math.hypot(L,B-n)<s-.6&&B>n+.5;for(let[L,B]of z){for(let g=0;g<11;g++){let S=L+(yt()-.5)*2.1,P=n+B+(yt()-.5)*1.7;if(!$(S,P))continue;let M=.3+yt()*.65,O=.6+yt()*.55;_.push({p:e(S,.24+M/2-.05,P),s:[1,M+.1,1]}),m.push({p:e(S,.24+M,P),r:[(yt()-.5)*.3,yt()*6,(yt()-.5)*.3],s:[O,O,O]})}for(let g=0;g<3;g++){let S=L+(yt()-.5)*1.7,P=n+B+(yt()-.5)*1.4;if(!$(S,P))continue;let M=.75+yt()*.45,O=e(S,.24+M,P);if(_.push({p:e(S,.24+M/2,P),s:[1,M,1]}),g===2){for(let W=0;W<6;W++)k.set(.16,W*1.047,0,"YXZ"),x.push({p:O,q:w.setFromEuler(k).clone(),s:[.8,.85,.8]});continue}for(let[W,K,nt]of[[9,1.15,1.05],[8,.72,.98],[7,.34,.8]])for(let ut=0;ut<W;ut++)k.set(K+(yt()-.5)*.12,ut/W*6.283+K,0,"YXZ"),C.push({p:O,q:w.setFromEuler(k).clone(),s:[nt,nt,nt]});b.push({p:e(S,.24+M+.05,P)});for(let W=0;W<14;W++){let K=W*.449;A.push({p:e(S+Math.cos(K)*.075,.24+M+.08,P+Math.sin(K)*.075),r:[Math.sin(K)*.4,0,-Math.cos(K)*.4]})}}}for(let L=0;L<56;L++){let B=.12+yt()*2.9,g=2+yt()*(s-2.8),S=Math.cos(B)*g,P=n+Math.sin(B)*g;if(!$(S,P)||Math.abs(S)<2.2&&yt()<.75)continue;let M=.5+yt()*.6;if(T.push({p:e(S,.24+.006+yt()*.006,P),r:[0,yt()*6,0],s:[M,1,M],c:[5077548,6721335,3958824,8026672][yt()*4|0]}),L%4===0){let O=[16777215,11897568,16110396,15759528][L/4%4|0];for(let[W,K,nt]of[[11,1.2,1],[9,.75,.85],[6,.35,.65]])for(let ut=0;ut<W;ut++)k.set(K,ut/W*6.283+K,0,"YXZ"),R.push({p:e(S,.24+.05,P),q:w.setFromEuler(k).clone(),s:[nt,nt,nt],c:O});A.push({p:e(S,.24+.1,P),s:[2.2,1.6,2.2]})}}t(d,v({map:c}),m,!1),t(new De(.016,.022,1,6),v({color:6257973}),_,!1),t(p(.3,.17,.2),v({map:h,emissive:2757144}),C,!1),t(p(.27,.15,.3),v({map:h,emissive:2757144}),x,!1),t(new De(.07,.035,.09,14),v({color:13221182}),b,!1),t(new he(.014,6,5),v({color:16761894,emissive:6964736}),A,!1),t(f,v({roughness:.4}),T,!1),t(p(.19,.075,.12),v({emissive:2236962}),R,!1);let j=L=>B=>{let g=1;for(;g<L.length-1&&B>L[g][0];)g++;let[S,P]=[L[g-1],L[g]];return S[1]+(P[1]-S[1])*Math.min(1,Math.max(0,(B-S[0])/(P[0]-S[0])))},J=j([[0,.2],[.03,.3],[.08,.52],[.14,.76],[.2,.92],[.28,1],[.36,.99],[.5,.9],[.65,.72],[.8,.46],[.92,.25],[1,.17]]),tt=j([[0,.2],[.03,.3],[.08,.52],[.15,.78],[.22,.93],[.3,1],[.4,.98],[.55,.86],[.72,.62],[.88,.43],[1,.37]]),ot=L=>{let B=1-Math.min(L/.03,1);return Math.sqrt(1-B*B)},st=L=>.228*J(L)*ot(L),rt=L=>.2*tt(L)*ot(L),ht=(L,B,g)=>{let S=[],P=[],M=[];for(let W=0;W<=L;W++)for(let K=0;K<=B;K++){let nt=g(W/L,K/B);S.push(nt[0],nt[1],nt[2]),P.push(nt[3]||0,nt[4]||0)}for(let W=0;W<L;W++)for(let K=0;K<B;K++){let nt=W*(B+1)+K,ut=nt+B+1;M.push(nt,ut,nt+1,ut,ut+1,nt+1)}let O=new ve;return O.setAttribute("position",new Xt(S,3)),O.setAttribute("uv",new Xt(P,2)),O.setIndex(M),O.computeVertexNormals(),O},H={kohaku:["#f1ece1",16249062],tancho:["#f3efe7",16249580],sanke:["#f0eae0",16117219],showa:["#161514",10065036],ogon:["#d2a045",15121775],platinum:["#d9dcdc",15462128],benigoi:["#c9481b",15109212]},q=L=>l(512,256,B=>{let g=(O,W)=>O+yt()*(W-O),S="#c2331a",P="#151312",M=(O,W,K,nt,ut,gt=9)=>{B.fillStyle=O;for(let dt=0;dt<gt;dt++)B.beginPath(),B.ellipse(W+g(-nt,nt)*.6,K+g(-ut,ut)*.6,g(nt*.35,nt*.7),g(ut*.35,ut*.7),g(0,3.14),0,7),B.fill()};if(B.fillStyle=H[L][0],B.fillRect(0,0,512,256),L==="kohaku")for(let O of[70,190,310,420])M(S,O+g(-25,25),128+g(-18,18),g(52,76),g(56,84),12);if(L==="tancho"&&(B.fillStyle=S,B.beginPath(),B.ellipse(58,128,24,30,0,0,7),B.fill()),L==="sanke"){for(let O of[80,230,380])M(S,O+g(-30,30),128+g(-15,15),g(36,55),g(40,62));for(let O=0;O<7;O++)M(P,g(130,480),128+g(-58,58),g(8,16),g(8,18),4)}if(L==="showa"){for(let O of[60,200,330,450])M("#efe9de",O+g(-25,25),128+g(-45,45),g(26,44),g(26,48),6);for(let O of[110,260,400])M(S,O+g(-25,25),128+g(-30,30),g(28,46),g(30,50),7)}B.strokeStyle="rgba(0,0,0,.14)",B.lineWidth=1.1;for(let O=0,W=4;W<256;W+=8,O++)for(let K=104+O%2*5.5;K<518;K+=11)B.beginPath(),B.arc(K-3,W,6.2,-1.25,1.25),B.stroke();B.fillStyle="#0a0808";for(let O of[95,161])B.beginPath(),B.arc(52,O,6,0,7),B.fill()}),U=[],V=[],Z=["kohaku","tancho","ogon","showa","sanke","kohaku","benigoi","platinum","sanke","ogon","showa","kohaku"].slice(0,Ot?9:12),E={};Z.forEach((L,B)=>{E[L]=E[L]||q(L);let g=new te,S=.34+yt()*.2,P=ht(Ot?22:34,14,(ut,gt)=>{let dt=Math.pow(ut,1.3),Ft=(gt-.5)*6.2832,Wt=Math.cos(Ft)*rt(dt);return Wt<0&&(Wt*=.82),[1-2*dt,Wt,Math.sin(Ft)*st(dt),dt,gt]}),M=new Ue({color:H[L][1],roughness:.4,side:Se,transparent:!0,opacity:.7}),O=ht(8,6,(ut,gt)=>{let dt=gt*2-1;return[-.98-.66*ut*(.7+.3*Math.pow(Math.abs(dt),1.4)),dt*(.07+.3*Math.pow(ut,.75))*.25,dt*(.04+.34*ut)]}),W=[-1,1].map(ut=>ht(8,3,(gt,dt)=>{let Ft=-.3+gt*1.2,Wt=.5*(.6+.4*Math.cos(gt*Math.PI/2));return[.42-Math.sin(Ft)*Wt*dt,-.05-.05*dt,ut*(.18+Math.cos(Ft)*Wt*dt)]})),K=ht(10,1,(ut,gt)=>{let dt=.3-.74*ut;return[dt,rt((1-dt)/2)+.13*Math.sin(Math.PI*Math.pow(ut,.55))*gt,0]}),nt=[[P,new Ue({map:E[L],roughness:.32,metalness:L==="ogon"||L==="platinum"?.35:0,emissive:16777215,emissiveMap:E[L],emissiveIntensity:.22})],[O,M],[W[0],M],[W[1],M],[K,M]];for(let[ut,gt]of nt){let dt=new ie(ut,gt);dt.userData.goc=ut.attributes.position.array.slice(),dt.frustumCulled=!1,g.add(dt),V.push(dt)}g.scale.setScalar(S),i.add(g),U.push({g,x:-3+yt()*6,z:n+1.2+yt()*3.6,a:yt()*6.28,v:.25+yt()*.35,f:.5+yt(),p:yt()*6,y:.11+yt()*.05})});let G=Array.from({length:10},()=>{let L=new ie(new rr(.93,1,40).rotateX(-Math.PI/2),new Ln({color:14677228,transparent:!0,opacity:0,depthWrite:!1}));return L.renderOrder=3,i.add(L),V.push(L),{o:L,t:9}});V.push(o,a);let y=1,I=0;function N(L,B){for(let g of U){let S=Math.sin(B*.23*g.f+g.p)*.6+Math.sin(B*.6*g.f+g.p*2)*.3,P=g.x+Math.cos(g.a)*.9,M=g.z-Math.sin(g.a)*.9;if(Math.hypot(P,M-n)>s-.7||M<n+.7){let O=Math.atan2(-(n+3-g.z),-g.x);S=Math.atan2(Math.sin(O-g.a),Math.cos(O-g.a))*2}g.a+=S*L,g.x+=Math.cos(g.a)*g.v*L,g.z-=Math.sin(g.a)*g.v*L,g.p+=L*(2.5+g.v*6),g.g.position.set(g.x,g.y,g.z),g.g.rotation.y=g.a;for(let O of g.g.children){let W=O.geometry.attributes.position,K=O.userData.goc;for(let nt=0;nt<W.count;nt++){let ut=K[nt*3],gt=Math.max(0,(1-ut)/2);W.array[nt*3+2]=K[nt*3+2]+Math.sin(g.p-gt*3.4)*(.02+.15*gt*gt)}W.needsUpdate=!0}}if(y-=L,y<0){y=.7+yt()*1.6;let g=U[yt()*U.length|0],S=G[I++%G.length];S.t=0,S.o.position.set(g.x+Math.cos(g.a)*.4,.24+.012,g.z-Math.sin(g.a)*.4)}for(let g of G){g.t+=L;let S=g.t/2.2;g.o.scale.setScalar(.08+S*.75),g.o.material.opacity=S<1?.5*(1-S):0}}return N(0,0),{tick:N,meshes:V}}function L0({S:i,mesh:t,bx:e,lathe:n,tube:s,inst:r,wood:o,stone:a,gold:l,lacq:c,relief:h,vine:d,lotus:u,gv:f}){let p=o.clone();p.color.setHex(13212288),p.emissive.setHex(1837828),p.clearcoat=.15,p.roughness=.6;let v=(A,x,w)=>new Y(A,x,w),m=A=>(A.castShadow=!1,A),_=n([[0,0],[.27,0],[.31,.05],[.3,.11],[.23,.17],[.215,.21],[0,.21]],32);function T(A,x,w,k){e(.66,.07,.66,a,A,x+.01,w),t(_,a,A,x+.03,w),t(n([[0,0],[.18,0],[.215,k*.14],[.232,k*.34],[.222,k*.55],[.19,k*.82],[.165,k-.04],[0,k-.04]],32),p,A,x+.23,w),e(.36,.09,.36,p,A,x+k+.21,w),e(.48,.11,.48,p,A,x+k+.3,w);for(let z of[-1,1])m(s([[A,x+k-.12,w+z*.14],[A,x+k-.02,w+z*.42],[A,x+k+.16,w+z*.6],[A,x+k+.06,w+z*.72],[A,x+k-.02,w+z*.62]],.085,.028,p,i,20,8))}let C;function R(){return C||(C=h(1.5,.42,(A,x,w)=>{A.strokeStyle=f(220),A.lineWidth=9,A.strokeRect(5,5,x-10,w-10),u(A,x/2,w/2,w*.34);for(let k of[-1,1])d(A,x/2+k*w*.5,w/2,x/2+k*x*.45,w/2,w*.22,4)},{depth:.04})),C.clone()}function b({z:A,fl:x,hw:w,hd:k,H:z,roofH:$,bays:j}){let J=x+z+.45,tt=k+1.35,ot=w-.3,st=w+1.35,rt=w*2/j,ht=y=>J+$*Math.pow(Math.max(0,1-y/tt),1.45),H=y=>tt*(1-Math.pow(Math.max(0,Math.min(1,(y-J)/$)),1/1.45)),q=y=>ot+(st-ot)*(y/tt);for(let y of[0,.15,.3,.45,.6,.76,.92])for(let I of y?[-1,1]:[1]){let N=y*tt,L=q(N)*2-.5,B=y?.07:.12,g=m(t(new De(B,B,L,Ot?8:16),p,0,ht(N)-(y?.21:.3),A+I*N));g.rotation.z=Math.PI/2}e(w*1.2,.05,.05,c,0,ht(0)-.47,A+.1),e(w*1.2,.02,.07,l,0,ht(0)-.5,A+.1);let U=[],V=10,Z=Ot?.56:.36,E=new ke,G=v(1,0,0);for(let y of[-1,1])for(let I=-st+.3;I<=st-.3;I+=Z)for(let N=0;N<V;N++){let L=N/V*(tt-.15),B=(N+1)/V*(tt-.15);if(Math.abs(I)>q(L)-.12)continue;let g=v(I,ht(L)-.11,A+y*L),S=v(I,ht(B)-.11,A+y*B),P=S.clone().sub(g),M=P.length();P.normalize(),E.setFromAxisAngle(G,Math.atan2(-P.y,P.z)),U.push({p:g.add(S).multiplyScalar(.5),q:E.clone(),s:[1,1,M+.02]})}r(new Ye(.085,.05,1),p,U,!1);for(let y=0;y<=j;y++){let I=Math.max(-w+.12,Math.min(w-.12,-w+y*rt)),N=[],L=ht(0)-.55;for(let B=x+z+.55;B<L-.2&&N.length<4;B+=.43){let g=Math.min(k-.05,H(B+.42)-.05);if(g<.35)break;N.push([B,g])}if(N.forEach(([B,g],S)=>{m(s([[I,B-.03,A-g-.12],[I,B+.04,A-g*.5],[I,B+.07,A],[I,B+.04,A+g*.5],[I,B-.03,A+g+.12]],S?.08:.11,S?.08:.11,p,i,24,Ot?10:14));let P=N[S+1],M=P?P[1]-.12:0;for(let O of P?[-1,1]:[0]){let W=(P?P[0]:L)-B;e(.16,W-.1,.18,p,I,B+W/2+.03,A+O*M),e(.23,.07,.27,p,I,B+W-.13,A+O*M)}}),N.length>1){let[B,g]=N[0],S=Math.min(1.5,(N[1][1]-.4)*2);if(S>.6)for(let P of[-1,1]){let M=R();M.position.set(I+P*.06,B+.25,A),M.rotation.y=P*Math.PI/2,M.scale.x=S/1.5,M.castShadow=!1,i.add(M)}}for(let B of[-1,1]){let g=[];for(let S=0;S<=6;S++){let P=.12+S/6*(tt-.4);g.push([I,ht(P)-.4+Math.sin(S/6*Math.PI)*.04,A+B*P])}m(s(g,.085,.06,p,i,28,Ot?8:12))}}for(let y of[-1,1]){let I=k-1.1;e(w*2,.2,.14,p,0,x+z+.05,A+y*I),e(w*2,.025,.15,l,0,x+z-.06,A+y*I)}}return{column:T,khung:b,lim:p}}function N0({mesh:i,rnd:t,mat:e,bodyMat:n}){let s=u=>new Y(...u);function r(u,f,p,v,m=32,_=12){Ot&&(m=Math.ceil(m*.6),_=Math.max(5,Math.ceil(_*.6)));let T=new Je(u.map(s)),C=new We(T,m,1,_),R=C.attributes.position,b=new Y,A=new Y;for(let x=0;x<=m;x++){T.getPointAt(x/m,A);let w=f(x/m);for(let k=0;k<=_;k++){let z=x*(_+1)+k;b.fromBufferAttribute(R,z).sub(A).multiplyScalar(w).add(A),R.setXYZ(z,b.x,b.y,b.z)}}return C.computeVertexNormals(),i(C,p,0,0,0,v),T}let o=(u,f,p,v)=>r(u,m=>f*Math.pow(1-m,.8)+.004,p,v,20,7),a=(u,f,p,v,m,_,T)=>{let C=i(new he(u,Ot?12:24,Ot?9:18),f,p,v,m,_);return T&&C.scale.set(...T),C},l=new Tn;l.moveTo(-.5,0),l.quadraticCurveTo(-.35,.55,-.85,1.25),l.quadraticCurveTo(-.05,.95,.08,.6),l.quadraticCurveTo(.3,.75,.22,.95),l.quadraticCurveTo(.65,.55,.5,0),l.closePath();let c=new ti(l,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:Ot?3:6});c.translate(0,0,-.08);function h(u){a(.21,e,0,.04,0,u,[1.15,.95,.95]),r([[.05,.07,0],[.28,.07,0],[.46,.04,0],[.56,.1,0]],f=>.155-f*.07,e,u),a(.085,e,.55,.12,0,u,[1,.9,1.25]);for(let f of[-1,1])a(.038,e,.6,.15,f*.065,u),o([[.58,.15,f*.07],[.62,.24,f*.1],[.54,.27,f*.1],[.53,.21,f*.09]],.03,e,u);r([[0,-.06,0],[.2,-.17,0],[.38,-.23,0],[.5,-.2,0]],f=>.11-f*.065,e,u),o([[.18,-.13,0],[.32,-.15,0],[.42,-.11,0],[.47,-.14,0]],.04,e,u);for(let f of[-1,1]){o([[.44,0,f*.08],[.47,-.07,f*.095],[.45,-.13,f*.09]],.026,e,u),o([[.4,-.2,f*.05],[.44,-.14,f*.065],[.43,-.09,f*.062]],.018,e,u),o([[.1,0,f*.15],[.3,-.015,f*.14],[.48,-.01,f*.09],[.55,.04,f*.06]],.028,e,u),a(.052,e,.15,.135,f*.15,u);let p=i(new ye(.058,.016,6,20),e,.165,.135,f*.178,u);p.rotation.y=f*.3,a(.02,e,.17,.135,f*.198,u),o([[.25,.17,f*.13],[.13,.26,f*.17],[0,.25,f*.2],[-.12,.33,f*.24]],.055,e,u),r([[.02,.2,f*.09],[-.14,.36,f*.13],[-.34,.45,f*.16],[-.52,.43,f*.18]],m=>.045*(1-m)+.008,e,u,24,8),o([[-.14,.36,f*.13],[-.16,.5,f*.17],[-.24,.57,f*.18]],.028,e,u),o([[-.33,.45,f*.16],[-.36,.56,f*.2],[-.46,.6,f*.22]],.022,e,u);let v=i(c,e,-.08,.1,f*.19,u);v.scale.set(.15,.17,.3),v.rotation.set(f*.7,0,.9);for(let m=0;m<6;m++){let _=.12-m*.065,T=.36+m%2*.12;o([[-.06,_,f*.17],[-.06-T*.45,_-.06,f*(.27+m*.008)],[-.06-T*.8,_+.02,f*.25],[-.06-T,_+.13-m*.012,f*.21]],.058,e,u)}o([[.52,.09,f*.1],[.62,-.02,f*.24],[.52,-.17,f*.34],[.34,-.2,f*.36],[.26,-.1,f*.34]],.022,e,u)}for(let f=-2;f<=2;f++)o([[.3-Math.abs(f)*.04,-.24,f*.045],[.24,-.38,f*.08],[.08,-.44,f*.11],[.04,-.36,f*.12]],.042,e,u);a(.052,e,.41,-.09,0,u)}function d(u,f,p,v){let[m,_,T]=f,C=(R,b,A)=>[m+R*v,_+b*v,T+A*v*p];r([C(0,0,.5),C(-.5,-.6,1.4),C(.1,-1.25,1.55),C(.45,-1.5,1.6)],R=>v*(.55-R*.27),e,u,16,10);for(let R=0;R<3;R++)o([C(-.45,-.55-R*.12,1.4),C(-1.1,-.5-R*.2,1.55),C(-1.55,-.2-R*.25,1.4)],.2*v,e,u);for(let R=-2;R<=2;R++)o([C(.42,-1.45,1.6+R*.12),C(.95,-1.45,1.6+R*.38),C(1.15,-1.9,1.6+R*.5)],.17*v,e,u)}return function({path:f,r:p,headDir:v,headScale:m,legs:_=[.3,.72],parent:T}){let C=new te;T.add(C);let R=J=>p*(J<.55?.18+1.5*J:1.005-(J-.55)*.35),b=r(f,R,n,C,140,18),A=b.getLength(),x=Math.floor(A/(p*.95)),w=new Y(0,1,0);for(let J=1;J<x;J++){let tt=J/x,ot=b.getPointAt(tt),st=b.getTangentAt(tt),rt=new Y().crossVectors(st,w).normalize(),ht=new Y().crossVectors(rt,st).normalize();ht.y<0&&(ht.negate(),rt.negate());let H=R(tt),q=new ke().setFromRotationMatrix(new ge().makeBasis(st,ht,new Y().crossVectors(st,ht))),U=i(c,e,0,0,0,C);U.position.copy(ot).addScaledVector(ht,H*.86),U.quaternion.copy(q),U.scale.setScalar(H*(J%2?.95:1.25))}let k=b.getPointAt(0),z=b.getTangentAt(0).negate();for(let J=0;J<6;J++){let tt=J*1.05,ot=new Y(Math.cos(tt)*.35,Math.sin(tt)*.9+.3,Math.sin(tt*2)*.45);o([k.toArray(),k.clone().addScaledVector(z,p*2).addScaledVector(ot,p*1.4).toArray(),k.clone().addScaledVector(z,p*3.4).addScaledVector(ot,p*3).toArray()],p*.45,e,C)}for(let J of _){let tt=b.getPointAt(J),ot=R(J);for(let st of[-1,1])d(C,[tt.x,tt.y,tt.z+st*ot*.2],st,ot*1.15)}let $=new te;$.position.copy(b.getPointAt(1)),$.scale.setScalar(m),C.add($);let j=s(v).normalize();return $.rotation.order="YZX",$.rotation.y=Math.atan2(-j.z,j.x),$.rotation.z=Math.asin(j.y),h($),C}}function D0(i,t){i.updateMatrixWorld(!0);let e=new Map,n=[],s=new Y,r=o=>[o.type,o.color.getHex(),o.roughness,o.metalness,o.emissive&&o.emissive.getHex(),o.emissiveIntensity,o.map&&o.map.uuid,o.bumpMap&&o.bumpMap.uuid,o.alphaMap&&o.alphaMap.uuid,o.roughnessMap&&o.roughnessMap.uuid,o.metalnessMap&&o.metalnessMap.uuid,o.emissiveMap&&o.emissiveMap.uuid,o.transparent,o.clearcoat,o.side,o.envMapIntensity,o.vertexColors].join("|");i.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||t.has(o)||!o.material.isMeshStandardMaterial||!o.visible)return;s.setFromMatrixPosition(o.matrixWorld);let a=r(o.material)+"|"+o.castShadow+"|"+(s.z>7?2:s.z>-12?1:0);e.has(a)||e.set(a,{m:o.material,cast:o.castShadow,list:[]}),e.get(a).list.push(o)});for(let o of e.values()){let a=o.list.map(h=>{let d=h.geometry,u=new ve,f=d.attributes.position.count;for(let p of["position","normal","uv"])u.setAttribute(p,d.attributes[p]?d.attributes[p].clone():new gn(new Float32Array(f*2),2));if(o.m.vertexColors&&u.setAttribute("color",d.attributes.color.clone()),u.setIndex(d.index?d.index.clone():[...Array(f).keys()]),u.applyMatrix4(h.matrixWorld),h.matrixWorld.determinant()<0){let p=u.index.array;for(let v=0;v<p.length;v+=3){let m=p[v];p[v]=p[v+2],p[v+2]=m}}return u}),l=x0(a,!1);if(!l)continue;let c=new ie(l,o.m);c.castShadow=o.cast,c.receiveShadow=!0,c.matrixAutoUpdate=!1,i.add(c),n.push(...o.list),a.forEach(h=>h.dispose())}n.forEach(o=>o.parent.remove(o))}var ri=document.querySelector("#stage"),Fe=new Hl({antialias:!Ot,powerPreference:"high-performance"});Fe.setPixelRatio(Math.min(devicePixelRatio,Ot?1.35:2));Fe.shadowMap.enabled=!0;Fe.shadowMap.type=_s;Fe.toneMapping=vs;Fe.toneMappingExposure=.95;ri.appendChild(Fe.domElement);var ne=new $s;ne.fog=new Yr(13621727,70,190);var Hn=new mn(50,1,.3,600),_e=(i,t,e)=>new Y(i,t,e),kh=_e(.55,.62,.56).normalize(),Hh=new Ke({side:ln,depthWrite:!1,fog:!1,uniforms:{sun:{value:kh},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun;uniform float night;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
  void main(){float y=max(d.y,0.);vec3 c=mix(vec3(.66,.74,.80),vec3(.13,.30,.58),pow(y,.55));
  float cl=smoothstep(.48,.82,fbm(d.xz/(y+.12)*1.4));c=mix(c,vec3(.92,.91,.89),cl*smoothstep(.02,.25,y)*.85);
  float s=max(dot(d,sun),0.);c+=vec3(1.,.75,.45)*(pow(s,600.)*3.+pow(s,8.)*.18);
  if(night>.5){vec3 k=mix(vec3(.035,.05,.11),vec3(.004,.008,.03),pow(y,.5));vec2 q=vec2(atan(d.z,d.x)*180.,d.y*220.);k+=step(.9965,h(floor(q)))*smoothstep(.05,.3,y)*.9;float mo=dot(d,normalize(vec3(-.35,.3,-.89)));k+=vec3(1.,.95,.8)*(smoothstep(.9993,.9996,mo)*1.6+pow(max(mo,0.),200.)*.18);c=mix(k,vec3(.02,.025,.05),cl*.5);}
  gl_FragColor=vec4(c,1.);}`});ne.add(new ie(new he(300,48,24),Hh));{let i=new $s;i.add(new ie(new he(50,32,16),Hh));let t=new ie(new En(48,32),new Ln({color:9071184}));t.rotation.x=-Math.PI/2,t.position.y=-2,i.add(t),ne.environment=new dr(Fe).fromScene(i,.02).texture,ne.environmentIntensity=.55}ne.add(new ho(13623541,8018496,.7));var Mx=ne.children[ne.children.length-1],rs=new po(16769720,2.8);rs.position.copy(kh).multiplyScalar(60);rs.castShadow=!0;rs.shadow.mapSize.set(Ot?1024:2048,Ot?1024:2048);Fe.shadowMap.autoUpdate=!1;Fe.shadowMap.needsUpdate=!0;rs.shadow.bias=-4e-4;rs.shadow.normalBias=.03;Object.assign(rs.shadow.camera,{left:-30,right:30,top:34,bottom:-30,near:10,far:140});ne.add(rs);function vi(i,t,e,n=1,s=1,r=!0){let o=document.createElement("canvas");o.width=i,o.height=t,e(o.getContext("2d"),i,t);let a=new an(o);return r&&(a.colorSpace=Ie),a.wrapS=a.wrapT=Wi,a.repeat.set(n,s),a.anisotropy=Ot?4:16,a}var rc=(i,t,e,n,s)=>{for(let r=0;r<n;r++){let o=yt()<.5?0:255;i.fillStyle="rgba("+o+","+o+","+o+","+yt()*s+")",i.beginPath(),i.arc(yt()*t,yt()*e,.5+yt()*3,0,7),i.fill()}};function Wh(i,t,e,n,s,r,o){let a=l=>(c,h,d)=>{c.fillStyle=l?"#333":n,c.fillRect(0,0,h,d);let u=h/s,f=d/r;for(let p=0;p<r;p++)for(let v=-1;v<=s;v++){let m=v*u+(o&&p%2?u/2:0),_=yt();c.fillStyle=l?"#bbb":e(_),c.fillRect(m+3,p*f+3,u-6,f-6)}rc(c,h,d,2600,l?.25:.16)};return{map:vi(1024,1024,a(!1),i,t),bumpMap:vi(1024,1024,a(!0),i,t,!1),bumpScale:2.5}}var pe=i=>new Ue(i),k0=i=>"rgb("+(150+i*40|0)+","+(68+i*24|0)+","+(44+i*14|0)+")",Sx=pe(Object.assign({roughness:.82},Wh(10,14,k0,"#6b4a38",6,6,!1))),es=pe(Object.assign({roughness:.9},Wh(6,2,i=>"rgb("+(214+i*20|0)+","+(187+i*18|0)+","+(132+i*18|0)+")","#c9b68c",8,18,!0))),br=pe(Object.assign({roughness:.88},Wh(5,2,k0,"#cbbfa8",8,20,!0))),is=vi(512,512,(i,t,e)=>{i.fillStyle="#8f897c",i.fillRect(0,0,t,e),rc(i,t,e,5e3,.3)}),ze=pe({map:is,bumpMap:is,bumpScale:1.5,roughness:.85}),Wn=pe({map:is,color:12173988,roughness:.9}),bx=vi(512,512,(i,t,e)=>{i.fillStyle="#5a2a14",i.fillRect(0,0,t,e);for(let n=0;n<320;n++){let s=yt()*t;i.strokeStyle=yt()<.7?"rgba(20,6,0,.4)":"rgba(200,120,70,.16)",i.lineWidth=.5+yt()*2.5,i.beginPath();for(let r=0;r<=e;r+=16)i.lineTo(s+Math.sin(r*.02+n)*4,r);i.stroke()}}),xi=new Qe({map:bx,roughness:.45,clearcoat:.4,clearcoatRoughness:.3}),oc=new Qe({color:7213578,roughness:.35,clearcoat:.7}),wr=pe({color:14263872,metalness:1,roughness:.32}),ec=pe({color:7295536,metalness:.9,roughness:.45}),cn=pe({map:is,color:14275261,roughness:.9}),ns=pe({map:is,color:9075304,roughness:.8});function oe(i,t,e=0,n=0,s=0,r=ne){let o=new ie(i,t);return o.position.set(e,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),o}var Xh=(i,t,e,n=.04)=>Ot&&Math.min(i,t,e)<.16?new Ye(i,t,e):new xr(i,t,e,Ot?1:2,Math.min(n,i/2.1,t/2.1,e/2.1)),kt=(i,t,e,n,s,r,o,a)=>oe(Xh(i,t,e),n,s,r,o,a),Ar=(i,t,e,n=24)=>new De(i,t,e,n),Oi=(i,t=48)=>new Ri(i.map(e=>new vt(e[0],e[1])),t),Bi=i=>new he(i,Ot?12:20,Ot?9:14);function hn(i,t,e,n,s=ne,r=48,o=12){Ot&&(r=Math.max(2,Math.ceil(r*.6)),o=Math.max(4,Math.ceil(o*.6)));let a=new Je(i.map(u=>_e(...u))),l=new We(a,r,1,o),c=l.attributes.position,h=_e(),d=_e();for(let u=0;u<=r;u++){a.getPointAt(u/r,d);let f=t+(e-t)*(u/r);for(let p=0;p<=o;p++){let v=u*(o+1)+p;h.fromBufferAttribute(c,v).sub(d).multiplyScalar(f).add(d),c.setXYZ(v,h.x,h.y,h.z)}}return oe(l,n,0,0,0,s)}var yi=(i,t,e,n=!0)=>{let s=new $r(i,t,e.length),r=new on,o=new Yt;return e.forEach((a,l)=>{r.position.copy(a.p),r.scale.set(...a.s||[1,1,1]),a.q?r.quaternion.copy(a.q):r.rotation.set(...a.r||[0,0,0]),r.updateMatrix(),s.setMatrixAt(l,r.matrix),a.c!==void 0&&s.setColorAt(l,o.setHex(a.c))}),s.castShadow=n,s.receiveShadow=!0,ne.add(s),s},Tx=vi(512,512,(i,t,e)=>{i.fillStyle="#56672f",i.fillRect(0,0,t,e);for(let n=0;n<9e3;n++){let s=yt()*t,r=yt()*e;i.strokeStyle="hsl("+(70+yt()*30)+",40%,"+(20+yt()*30)+"%)",i.beginPath(),i.moveTo(s,r),i.lineTo(s+yt()*6-3,r-3-yt()*8),i.stroke()}},40,40);oe(new Ee(260,260),pe({map:Tx,roughness:1}),0,-.02,0).rotation.x=-Math.PI/2;oe(new Ee(26,46),Sx,0,.01,-1).rotation.x=-Math.PI/2;kt(3.2,.04,17,ze,0,.02,12.5);for(let i of[-1.75,1.75])kt(.3,.1,17,ze,i,.05,12.5);var ss=new Tn;ss.moveTo(-.1,.11);ss.lineTo(.1,.11);ss.lineTo(.1,-.05);ss.quadraticCurveTo(.07,-.13,0,-.16);ss.quadraticCurveTo(-.07,-.13,-.1,-.05);ss.closePath();var wx=Ot?new ms(ss,2).scale(1.3,1.3,1):new ti(ss,{depth:.028,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:4}),Ax=pe({map:is,color:16777215,roughness:.78,side:Ot?Se:Vn}),U0=vi(256,256,(i,t,e)=>{i.fillStyle="#4a2414",i.fillRect(0,0,t,e);for(let n=0;n<6;n++)for(let s=0;s<6;s++){let r=yt();i.fillStyle="rgb("+(132+r*36|0)+","+(62+r*20|0)+","+(38+r*12|0)+")",i.fillRect(s*t/6+2,n*e/6+2,t/6-4,e/6-4)}}),Ex=pe({map:U0,emissiveMap:U0,emissive:3815994,roughness:.95,side:Se}),F0=[10242606,9059880,11032116,8206888,9652787,7289388,10510396];function ac(i,t,e,n,s,r,o,a){let l=p=>e+o*Math.pow(1-p,1.45),c=p=>(v,m)=>_e(i+v*(n+(s-n)*m),l(m)+a*m*m*m*Math.pow(Math.abs(v),5),t+p*m*r),h=p=>(v,m)=>_e(i+p*(n+(s-n)*m),l(m)+a*m*m*m*Math.pow(Math.abs(v),5),t-p*v*r*m),d=[],u=Ex;for(let[p,v,m]of[[c(1),1,n+s],[c(-1),-1,n+s],[h(1),1,r],[h(-1),-1,r]]){let C=[],R=[],b=[];for(let w=0;w<=20;w++)for(let k=0;k<=48;k++){let z=p(k/48*2-1,w/20);C.push(z.x,z.y-.06,z.z),b.push(k/48*m*2/1.2,w/20*Math.hypot(r,o)/1.2)}for(let w=0;w<20;w++)for(let k=0;k<48;k++){let z=w*49+k,$=z+48+1;R.push(z,$,z+1,$,$+1,z+1)}let A=new ve;A.setAttribute("position",new Xt(C,3)),A.setAttribute("uv",new Xt(b,2)),A.setIndex(R),A.computeVertexNormals(),oe(A,u).castShadow=!1;let x=Math.ceil(Math.hypot(r,o)/(Ot?.19:.14));for(let w=0;w<=x;w++){let k=.02+w/x*.98,z=p(-1,k).distanceTo(p(1,k)),$=Math.max(1,Math.round(z/(Ot?.27:.2)));for(let j=0;j<$;j++){let J=-1+(j+.5+w%2*.5)/$*2;if(J>1)continue;let tt=p(J,k),ot=p(Math.min(1,J+.01),k).sub(p(Math.max(-1,J-.01),k)).normalize(),st=p(J,Math.min(1,k+.01)).sub(p(J,Math.max(0,k-.01))).normalize(),rt=_e().crossVectors(ot,st);rt.y<0&&rt.negate(),rt.normalize();let ht=st.clone().negate(),H=_e().crossVectors(ht,rt).normalize(),q=new ke().setFromRotationMatrix(new ge().makeBasis(H,_e().crossVectors(rt,H),rt));q.multiply(new ke().setFromAxisAngle(_e(1,0,0),.13)),d.push({p:tt.addScaledVector(rt,-.012),q,c:F0[yt()*F0.length|0]})}}}yi(wx,Ax,d,!Ot);let f=e+o;kt(n*2+.2,.34,.26,ns,i,f+.12,t),kt(n*2+.4,.08,.34,cn,i,f+.32,t),kt(n*2+.3,.06,.32,cn,i,f-.02,t);for(let p=-n+.3;p<n-.2;p+=.42)for(let v of[-1,1])oe(new ye(.09,.025,8,20),cn,i+p,f+.13,t+v*.135);for(let p of[-1,1])for(let v of[-1,1]){let m=[];for(let A=0;A<=8;A++){let x=c(v)(p,A/8);m.push([x.x,x.y+.1,x.z])}hn(m,.14,.11,ns,ne,40),hn(m.map(A=>[A[0],A[1]+.12,A[2]]),.05,.05,cn,ne,40,8);let _=c(v)(p,1),T=_e(p*.75,0,v*.66),C=Math.min(1,r/3.9),R=(A,x)=>[_.x+T.x*A*C,_.y+x*C,_.z+T.z*A*C];if(hn([R(0,.1),R(.42,.24),R(.68,.6),R(.52,.95),R(.26,.9),R(.3,.72)],.13*C,.025*C,ns,ne,40),hn([R(.3,.2),R(.62,.3),R(.92,.55)],.06*C,.008,cn,ne,16,8),C<.9)continue;let b=c(v)(p,.62);oe(Bi(.16),Wn,b.x,b.y+.33,b.z).scale.set(.8,1,1.1),oe(Bi(.1),Wn,b.x+p*.08,b.y+.52,b.z+v*.07)}return f}var Oh=vi(512,512,(i,t,e)=>{i.fillStyle="#a3a29d",i.fillRect(0,0,t,e),rc(i,t,e,6e3,.16)}),H0=pe({map:Oh,bumpMap:Oh,bumpScale:1.2,roughness:.93}),Cx=vi(512,512,(i,t,e)=>{i.fillStyle="#777",i.fillRect(0,0,t,e);for(let n=-1;n<=8;n++)for(let s=-1;s<=8;s++){let r=s*64+n%2*32,o=n*64,a=i.createRadialGradient(r+14,o+32,4,r+14,o+32,46);a.addColorStop(0,"#ddd"),a.addColorStop(1,"#555"),i.fillStyle=a,i.beginPath(),i.arc(r,o+32,40,-Math.PI/2,Math.PI/2),i.fill(),i.strokeStyle="#222",i.lineWidth=5,i.stroke()}},44,3,!1),Rx=pe({map:Oh,bumpMap:Cx,bumpScale:5,roughness:.93}),W0=N0({mesh:oe,rnd:yt,mat:H0,bodyMat:Rx});function O0(i,t,e,n,s){let r=(o,a)=>[i+n*s*o,t+a,e];W0({path:[r(0,.62),r(.1,.28),r(.24,.62),r(.4,.2),r(.56,.66),r(.72,.22),r(.84,.45),r(.9,.78)],r:.14,headDir:[n,.1,0],headScale:.7,legs:[.4,.72],parent:ne})}function X0(i,t,e){oe(Ar(.34,.34,.14,40),oc,i,t,e).rotation.x=Math.PI/2,oe(new ye(.35,.05,10,40),wr,i,t,e);for(let n=-5;n<=5;n++){let s=Math.PI/2+n*.36,r=.44;hn([[i+Math.cos(s)*r,t+Math.sin(s)*r,e],[i+Math.cos(s+.12)*(r+.14),t+Math.sin(s+.12)*(r+.14),e],[i+Math.cos(s)*(r+.3),t+Math.sin(s)*(r+.3),e]],.05,.004,wr,ne,12,6)}kt(.6,.2,.3,ns,i,t-.45,e)}var{column:tc,khung:Px,lim:CS}=L0({S:ne,mesh:oe,bx:kt,lathe:Oi,tube:hn,inst:yi,wood:xi,stone:ze,gold:wr,lacq:oc,relief:sn,vine:xn,lotus:si,gv:nn});function Bh(i,t,e,n,s,r=0){let o=new te;o.position.set(i,t,e),o.rotation.y=r,ne.add(o),kt(n,s,.07,xi,0,s/2,0,o);for(let[a,l]of[[s*.16,s*.22],[s*.38,s*.14]])kt(n*.76,l,.03,oc,0,a,.045,o),oe(new ye(Math.min(n,l)*.22,.016,8,24),wr,0,a,.066,o);kt(n*.8,s*.44,.02,pe({color:1313285,roughness:1}),0,s*.71,.036,o);for(let a=0;a<6;a++)kt(.028,s*.44,.035,xi,-n*.4+n*.8*a/5,s*.71,.056,o);for(let a=0;a<7;a++)kt(n*.8,.028,.03,xi,0,s*.5+s*.42*a/6,.056,o)}function Ix({z:i,floor:t,hw:e,hd:n,H:s,roofH:r,bays:o,open:a,mo:l}){kt(e*2+1.4,t,n*2+1.4,br,0,t/2,i),kt(e*2+1.6,.14,n*2+1.6,ze,0,t,i);let c=t+.07,h=e*2/o;for(let v=0;v<=o;v++){let m=-e+v*h;tc(m,c,i+n,s),tc(m,c,i+n-1.1,s),tc(m,c,i-n,s),n>3&&tc(m,c,i-.2,s)}for(let v of[-1,1]){kt(.3,s+.3,n*2+.5,br,v*(e+.48),c+s/2+.15,i);let m=new te;m.position.set(v*(e+.65),c+s*.55,i),m.rotation.y=v*Math.PI/2,ne.add(m),oe(new ye(.55,.08,10,40),cn,0,0,0,m),oe(new En(.55,40),pe({color:1839114}),0,0,-.01,m);for(let _ of[0,1,2,3])kt(1.05,.07,.05,cn,0,0,.02,m).rotation.z=_*Math.PI/4}a||kt(e*2+1.2,s+.3,.3,br,0,c+s/2+.15,i-n-.5);let d=i+n-1.1,u=(o-1)/2;for(let v=0;v<o;v++){let m=-e+v*h,_=4,T=(h-.4)/_;for(let C=0;C<_;C++)l.includes(v)?(C===0||C===3)&&Bh(m+.2+(C===0?0:h-.4),c,d-T/2,T,s-.45,C===0?Math.PI/2:-Math.PI/2):Bh(m+.2+T*(C+.5),c,d,T-.015,s-.45);kt(h-.2,.16,.16,xi,m+h/2,c+s-.28,d)}for(let v of[i+n,i+n-1.1,i-n])kt(e*2+.5,.26,.2,xi,0,c+s+.33,v);for(let v=0;v<=o;v++){let m=-e+v*h;hn([[m,c+s-.1,i+n],[m,c+s+.3,i+n+.45],[m,c+s+.2,i+n+.9]],.11,.05,xi,ne,20,8)}let f=sn(e*2,.34,(v,m,_)=>{xn(v,8,_/2,m-8,_/2,_*.24,o*8),v.strokeStyle=nn(220),v.lineWidth=8,v.strokeRect(4,4,m-8,_-8)},{depth:.04});f.position.set(0,c+s+.02,i+n+.11),ne.add(f),Px({z:i,fl:c,hw:e,hd:n,H:s,roofH:r,bays:o});let p=ac(0,i,c+s+.45,e-.3,e+1.35,n+1.35,r,.75);return O0(-e+.6,p+.3,i,1,e-1.3),O0(e-.6,p+.3,i,-1,e-1.3),X0(0,p+.95,i),c}var Lx=[{z:1.6,floor:.6,hw:9.2,hd:4.2,H:2.8,roofH:2.7,bays:5,open:!0,mo:[1,2,3]},{z:-8.2,floor:1.15,hw:7.8,hd:2.8,H:2.95,roofH:2.4,bays:5,open:!0,mo:[1,2,3]},{z:-17,floor:1.7,hw:6.4,hd:3,H:3.15,roofH:2.6,bays:3,mo:[0,1,2]}];for(let i of Lx)Ix(i);function Er(i,t,e,n,s=0,r=!0){let o=Math.ceil((e-t)/.14),a=(e-t)/o;for(let h=0;h<o;h++)kt(n,a*(h+1),.34,ze,s,t+a*(h+1)/2,i+(o-1-h)*.32);if(!r)return;let l=o*.32,c=e-t;for(let h of[-1,1]){let d=s+h*(n/2+.28),u=new Tn;u.moveTo(-.45,0),u.lineTo(-.45,c+.16),u.lineTo(.05,c+.16),u.lineTo(l,.24),u.lineTo(l+.62,.24),u.lineTo(l+.62,0);let f=oe(new ti(u,{depth:.44,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),H0,d+.22,t,i-.17);f.rotation.y=-Math.PI/2;let p=(v,m)=>[d,t+c+.16-(c-.08)*v+m,i-.17+.05+(l-.05)*v];W0({path:[[d,t+c+.3,i-.55],p(.05,.2),p(.25,.12),p(.45,.28),p(.65,.14),p(.84,.3),[d,t+.55,i+l-.1],[d,t+.98,i+l+.08]],r:.135,headDir:[h*.14,.12,1],headScale:.84,legs:[.36,.7],parent:ne})}}Er(6.68,0,.67,3);for(let i of[-3.68,3.68])Er(6.68,0,.67,2.2,i,!1);kt(12.4,.67,1.7,ze,0,.335,-3.95);kt(12.4,1.22,1.9,ze,0,.61,-12.55);Er(-4.53,.67,1.22,2.6);for(let i of[-3.5,3.5])Er(-4.53,.67,1.22,2,i,!1);Er(-13.13,1.22,1.77,2.6);for(let i of[-3.5,3.5])Er(-13.13,1.22,1.77,2,i,!1);function B0(i,t,e,n){kt(n+.3,.5,n+.3,ze,i,.25,t),kt(n,e,n,es,i,e/2+.4,t);for(let s of[.7,e-.2,e+.4])kt(n+.16,.14,n+.16,cn,i,s,t);kt(n+.06,.5,n+.06,ns,i,e+.75,t),kt(n+.24,.1,n+.24,cn,i,e+1.05,t),oe(Oi([[0,0],[n*.34,0],[n*.22,.12],[n*.44,.26],[n*.3,.3],[0,.3]]),Wn,i,e+1.1,t),oe(Oi([[0,0],[n*.2,.02],[n*.36,.2],[n*.3,.42],[n*.1,.62],[0,.72]]),cn,i,e+1.38,t);for(let s=0;s<8;s++){let r=new te;r.position.set(i,e+1.4,t),r.rotation.y=s*Math.PI/4,ne.add(r);let o=oe(new Ze(n*.13,.42,4),Wn,0,.14,n*.34,r);o.rotation.x=.35,o.scale.z=.4}}function z0(i,t,e,n,s,r){oe(Xh(s+.08,r+.08,.06),ze,t,e,n-.02);let o=sn(s,r,(a,l,c)=>{An(a,0,0,l,c,l*.14),[...i].forEach((h,d)=>Fn(a,h,l/2,c*.09+d*c*.82/(i.length-1),Math.min(l*.58,c/i.length*.8)))},{depth:.04});o.position.set(t,e,n+.02),ne.add(o)}function q0(i,t,e,n,s){ac(i,t,e,n*.6,n,s,.75,.35)}function Bo(i,t,e,n){let s=Math.hypot(e-i,n-t),r=-Math.atan2(n-t,e-i),o=(i+e)/2,a=(t+n)/2;kt(s,1.5,.3,es,o,.75,a).rotation.y=r,kt(s,.3,.36,br,o,.15,a).rotation.y=r,kt(s,.16,.5,ns,o,1.58,a).rotation.y=r,kt(s,.1,.3,cn,o,1.71,a).rotation.y=r;let l=Math.floor(s/3.2);for(let c=1;c<l;c++){let h=c/l;kt(.46,1.9,.46,es,i+(e-i)*h,.95,t+(n-t)*h),oe(Oi([[0,0],[.3,0],[.34,.1],[.1,.3],[0,.4]],16),ns,i+(e-i)*h,1.9,t+(n-t)*h)}}var Le=21.5;Bo(-13,Le,-5.6,Le);Bo(5.6,Le,13,Le);Bo(-13,-23.5,-13,Le);Bo(13,-23.5,13,Le);Bo(-13,-23.5,13,-23.5);function Nx(){for(let e of[-1,1])B0(e*2.25,Le,4.2,.95),B0(e*5.2,Le,2.9,.75),kt(2.1,2.4,.4,es,e*3.72,1.2,Le),kt(1.1,1.75,.46,pe({color:1181956}),e*3.72,.88,Le),oe(new ye(.55,.09,8,32,Math.PI),cn,e*3.72,1.76,Le+.24),oe(new En(.55,32,0,Math.PI),pe({color:1181956}),e*3.72,1.76,Le+.232),kt(2.3,.3,.5,cn,e*3.72,2.5,Le),q0(e*3.72,Le,2.65,1.25,.65),Bh(e*1.72,.05,Le-.85,1.65,2.95,-e*Math.PI/2);kt(3.6,.42,.55,es,0,3.45,Le),kt(3.7,.12,.65,cn,0,3.7,Le),kt(3,.95,.4,es,0,4.2,Le),kt(3.7,.16,.65,cn,0,4.75,Le);let i=ac(0,Le,4.85,1.35,2.35,.95,1,.5);X0(0,i+.75,Le);let t=sn(2.8,.78,(e,n,s)=>{An(e,0,0,n,s,s*.16),["\u5802","\u7960","\u65CF","\u5B8B"].forEach((r,o)=>Fn(e,r,n*.17+o*n*.22,s/2,s*.52))},{depth:.05});t.position.set(0,4.2,Le+.23),ne.add(t),z0("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB",2.25,2.45,Le+.6,.62,3.1),z0("\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE",-2.25,2.45,Le+.6,.62,3.1)}function Dx(i){kt(3.8,.3,.9,ze,0,.15,i),kt(3.4,.35,.6,br,0,.47,i),kt(3,1.55,.34,es,0,1.42,i);for(let t of[-1,1]){kt(.34,2,.46,es,t*1.66,1.64,i),oe(Oi([[0,0],[.24,0],[.28,.1],[.08,.28],[0,.45]],20),Wn,t*1.66,2.64,i);let e=new ie(new ye(.34,.12,12,32),Wn);e.position.set(t*1.98,.95,i),e.castShadow=!0,ne.add(e)}kt(3.3,.16,.5,cn,0,2.27,i),q0(0,i,2.38,1.7,.45);for(let t of[1,-1]){let e=sn(2.7,1.35,(n,s,r)=>{An(n,0,0,s,r,r*.13),n.strokeStyle=nn(230),n.lineWidth=r*.035,n.beginPath(),n.arc(s/2,r/2,r*.3,0,7),n.stroke(),Fn(n,t>0?"\u798F":"\u58FD",s/2,r/2,r*.36);for(let o of[-1,1])si(n,s/2+o*s*.31,r/2,r*.14),xn(n,s/2+o*r*.36,r*.3,s/2+o*s*.42,r*.3,r*.07,3),xn(n,s/2+o*r*.36,r*.7,s/2+o*s*.42,r*.7,r*.07,3)},{depth:.06});e.position.set(0,1.45,i+t*.2),t<0&&(e.rotation.y=Math.PI),ne.add(e)}}var Y0=[];function Ux(i,t){kt(2.2,.22,2.2,ze,i,.11,t),kt(1.6,.22,1.6,ze,i,.33,t);for(let n=0;n<3;n++){let s=n*2.094+Math.PI/2,r=Math.cos(s),o=Math.sin(s);hn([[i+r*.5,1.15,t+o*.5],[i+r*.76,.86,t+o*.76],[i+r*.55,.62,t+o*.55],[i+r*.68,.45,t+o*.68]],.17,.09,ec,ne,24)}oe(Oi([[0,.85],[.55,.9],[.85,1.15],[.92,1.45],[.76,1.66],[.7,1.76],[.88,1.84],[.9,1.93],[.74,1.93],[.66,1.78],[0,1.76]],80),ec,i,0,t);for(let[n,s]of[[.87,1.18],[.9,1.5],[.89,1.93]]){let r=oe(new ye(n,.03,8,72),wr,i,s,t);r.rotation.x=Math.PI/2}for(let n of[-1,1])hn([[i+n*.82,1.6,t],[i+n*1.2,1.78,t],[i+n*1.24,2.16,t],[i+n*.98,2.3,t],[i+n*.82,1.98,t]],.1,.07,ec,ne,32);oe(Ar(.7,.7,.04,48),pe({color:10129542,roughness:1}),i,1.8,t);let e=[];for(let n=0;n<46;n++){let s=yt()*6.28,r=Math.sqrt(yt())*.42;e.push({p:_e(i+Math.cos(s)*r,2.12,t+Math.sin(s)*r),r:[Math.sin(s)*r*.35,0,-Math.cos(s)*r*.35]})}yi(Ar(.012,.012,.66,6),pe({color:9196326,roughness:.9}),e),yi(Bi(.022),pe({color:16734740,emissive:16730632,emissiveIntensity:5}),e.map(n=>({p:_e(n.p.x+Math.sin(n.r[2])*-.33,n.p.y+.33,n.p.z+Math.sin(n.r[0])*.33)})),!1),Y0.push(_e(i,2.5,t))}Ux(0,11.2);function Fx(i,t,e){let n=new te;n.position.set(i,0,t),n.rotation.y=e,ne.add(n),kt(1.7,.2,.9,ze,0,.1,0,n),Ql({mesh:oe,mat:Wn,y:.18,k:.66,ry:-Math.PI/2,parent:n}),kt(1.1,1.6,.22,ze,0,1.45,0,n),oe(Ar(.55,.55,.22,32,1),ze,0,2.25,0,n).rotation.x=Math.PI/2;let s=vi(512,768,(r,o,a)=>{r.fillStyle="#77736a",r.fillRect(0,0,o,a),rc(r,o,a,3e3,.25),r.strokeStyle="#3b372f",r.lineWidth=10,r.strokeRect(20,20,o-40,a-40),r.fillStyle="#2c2821",r.textAlign="center",r.font="90px Tho, serif",r.fillText("\u529F\u5FB7",o/2,120),r.font="30px Tho, serif";for(let l=0;l<9;l++)for(let c=0;c<14;c++)r.fillText("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE"[yt()*14|0],70+l*47,210+c*37)});oe(new Ee(.95,1.45),pe({map:s,roughness:.8}),0,1.45,.115,n)}function Ox(i,t){kt(1.5,.3,1.5,ze,i,.15,t),kt(1.15,1.2,1.15,br,i,.9,t),kt(.55,.6,1.18,pe({color:853508}),i,.72,t),oe(Bi(.16),pe({color:16742944,emissive:16734728,emissiveIntensity:3}),i,.5,t+.45).scale.y=.5,kt(1.35,.12,1.35,cn,i,1.56,t),ac(i,t,1.65,.2,.85,.85,.7,.3),oe(Oi([[0,0],[.14,0],[.18,.12],[.06,.24],[.1,.32],[0,.44]],16),Wn,i,2.4,t)}function Bx(i,t){kt(.55,.2,.55,ze,i,.1,t),oe(Ar(.12,.17,.9,8),Wn,i,.65,t),kt(.5,.1,.5,ze,i,1.15,t),kt(.34,.36,.34,pe({color:16769704,emissive:16756816,emissiveIntensity:.9}),i,1.38,t);for(let e of[-1,1])for(let n of[-1,1])kt(.07,.4,.07,ze,i+e*.18,1.38,t+n*.18);oe(new Ze(.48,.34,4),Wn,i,1.76,t).rotation.y=Math.PI/4,oe(Bi(.09),Wn,i,1.97,t)}for(let i of[-1,1])for(let t of[9,14.2])Bx(i*5,t);var Z0=[];for(let i of[-1,1])for(let t of[5.6,7.4,9.2]){oe(Oi([[0,0],[.26,0],[.42,.22],[.36,.46],[.4,.52],[0,.48]],24),pe({color:3099243,roughness:.2}),i*t,0,7.6),hn([[i*t,.45,7.6],[i*t+.14,.75,7.6],[i*t-.08,1,7.6],[i*t,1.2,7.6]],.07,.025,xi,ne,16,6);for(let[n,s,r]of[[.22,.8,.22],[-.24,1.02,.2],[0,1.28,.25]])for(let o=0;o<150;o++){let a=yt()*6.28,l=Math.sqrt(yt())*r;Z0.push({p:_e(i*t+n+Math.cos(a)*l,s+(yt()-.5)*.1+(r-l)*.25,7.6+Math.sin(a)*l),r:[yt()*.8-.4,yt()*6,0],c:[4025128,5078318,3431458][yt()*3|0]})}}function J0(i,t,e){let n=new Ee(t,i,2,8);n.translate(0,i/2,0);let s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)/i;s.setX(r,s.getX(r)*Math.sin(Math.PI*(.06+o*.92))),s.setZ(r,-e*o*o*i-Math.abs(s.getX(r))*.35)}return n.computeVertexNormals(),n}var qh=pe({color:16777215,roughness:.65,side:Se}),Yh=[],K0=[];function Fh(i,t,e){hn([[i,0,t],[i+.06,e*.5,t],[i-.03,e,t]],.17,.12,pe({map:is,color:10986893,roughness:.9}),ne,24,12);for(let n=.35;n<e-.4;n+=.32){let s=oe(new ye(.155-n/e*.035,.014,6,20),ns,i+.05*Math.sin(n/e*3),n,t);s.rotation.x=Math.PI/2}hn([[i-.03,e,t],[i-.03,e+.9,t]],.13,.08,pe({color:7311162,roughness:.5}),ne,8,12);for(let n=0;n<11;n++){let s=n*2.4,r=2.1+yt()*.6,o=.6+yt()*.7,a=_e(Math.cos(s),0,Math.sin(s)),l=c=>_e(i-.03,e+.85,t).addScaledVector(a,r*c).add(_e(0,o*Math.sin(c*2.2)-c*c*.9,0));hn([0,.33,.66,1].map(c=>l(c).toArray()),.035,.008,pe({color:5599788}),ne,16,6);for(let c=2;c<30;c++)for(let h of[-1,1]){let d=c/30,u=_e(-a.z*h,-.45,a.x*h).addScaledVector(a,.7).normalize(),f=new ke().setFromUnitVectors(_e(0,1,0),u),p=Math.sin(Math.PI*d)*.75+.3;Yh.push({p:l(d),q:f,s:[p,p,p],c:[5208612,6130220,4483872][yt()*3|0]})}}for(let n=0;n<26;n++)oe(Bi(.055),pe({color:9086266,roughness:.4}),i+yt()*.4-.2,e-.05-yt()*.4,t+yt()*.4-.2)}for(let i of[-1,1])Fh(i*11.3,7,6.2),Fh(i*10.6,12,5.4),Fh(i*11.6,17.5,6.8);function $0(i,t){let e=pe({map:is,color:11774096,roughness:.95}),n=(s,r,o,a,l)=>{let c=s.clone().addScaledVector(r,o),h=s.clone().lerp(c,.5).add(_e(yt()*.3-.15,yt()*.15,yt()*.3-.15));if(hn([s.toArray(),h.toArray(),c.toArray()],a,a*.68,e,ne,10,8),l>0)for(let d=0;d<3;d++){let u=d*2.09+yt();n(c,_e(Math.cos(u)*.75,.6+yt()*.4,Math.sin(u)*.75).normalize(),o*.74,a*.66,l-1)}else{for(let d=0;d<16;d++){let u=d*2.4,f=new ke().setFromUnitVectors(_e(0,1,0),_e(Math.cos(u),.15+yt()*.6,Math.sin(u)).normalize());Yh.push({p:c.clone(),q:f,s:[1.9,1.05,1],c:[4155942,5406509,3562016][yt()*3|0]})}for(let d=0;d<6;d++){let u=c.clone().add(_e(yt()*.3-.15,.2+yt()*.12,yt()*.3-.15));for(let f=0;f<5;f++)K0.push({p:u,r:[-1.25,f*1.2566,0],c:16643812});oe(Bi(.022),pe({color:15910202,emissive:3811328}),u.x,u.y+.012,u.z)}}};n(_e(i,0,t),_e(.05,1,0).normalize(),1.2,.26,2)}$0(-10,10);$0(8.6,15);Ox(9.6,9.5);var zx=()=>{Fx(-9.2,13.5,Math.PI/2.4),Dx(16.6),Nx()};yi(new Ee(.09,.06),qh,Z0);var Q0=[];for(let i=0;i<75;i++){let t=i%3,e=t===0?-15-yt()*14:t===1?15+yt()*14:yt()*46-23,n=t===2?-27-yt()*14:yt()*52-24,s=3+yt()*4.5;if(!(t===1&&n<14)){hn([[e,0,n],[e+yt()-.5,s*.6,n+yt()-.5]],.16,.06,xi,ne,4,5);for(let r=0;r<(Ot?90:300);r++){let o=yt()*6.28,a=Math.acos(yt()*2-1),l=Math.cbrt(yt())*(1.3+s*.18);Q0.push({p:_e(e+Math.sin(a)*Math.cos(o)*l,s*.72+Math.cos(a)*l*.8,n+Math.sin(a)*Math.sin(o)*l),r:[yt()*3,yt()*3,yt()*3],c:[3101216,4287016,5668911,2770972][yt()*4|0]})}}}yi(new Ee(.34,.16).scale(Ot?1.8:1,Ot?1.8:1,1),qh,Q0,!Ot);yi(J0(.55,.11,.25),qh,Yh);yi(J0(.1,.065,-.25),pe({color:16777215,roughness:.5,side:Se,emissive:2762780}),K0,!1);var Zh;{let i=Le+3.2,t=7.5,e=[];for(let n=0;n<=64;n++){let s=n/64*Math.PI;e.push([Math.cos(s)*t,.2,i+Math.sin(s)*t])}hn(e,.22,.22,ze,ne,120),kt(t*2+.4,.32,.4,ze,0,.14,i);for(let n=0;n<=14;n++){let s=-t+n*t*2/14;kt(.16,.7,.16,ze,s,.55,i-.05),oe(Bi(.11),Wn,s,.98,i-.05)}kt(t*2,.1,.1,ze,0,.72,i-.05),Zh=I0({S:ne,inst:yi,V3:_e,Z:i,Rr:t})}var j0=vi(128,128,i=>{for(let t=0;t<26;t++){let e=34+yt()*60,n=34+yt()*60,s=14+yt()*24,r=i.createRadialGradient(e,n,0,e,n,s);r.addColorStop(0,"rgba(255,255,255,.11)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}}),Gx=Array.from({length:140},(i,t)=>{let e=new jn(new Gn({map:j0,transparent:!0,depthWrite:!1,opacity:0,color:15131358}));return ne.add(e),{s:e,a:t/140*6}}),Tr=Ot?{render:()=>Fe.render(ne,Hn),setSize(){},setPixelRatio(){},addPass(){}}:new Zl(Fe,new He(1,1,{type:je,samples:4}));Tr.setPixelRatio(Fe.getPixelRatio());Ot||(Tr.addPass(new Jl(ne,Hn)),Tr.addPass(new _r(new vt(512,512),.18,.5,.96)),Tr.addPass(new Kl));var zh={toancanh:[23,21,43,0,1.5,-1,16],cong:[0,4.2,37,0,3.4,21,6.4],san:[0,4.8,18.8,0,2.6,2,9.5],luhuong:[3.6,3.2,16,-.2,1.7,10.7,2.2],tienduong:[0,3.2,11.5,0,2.4,-6,5.5],tdtrong:[0,2.45,4.1,0,1.6,-1,2.8,1.05],chiengtrong:[2.7,2.8,1.8,5.9,1.7,-1.5,1.7,1],trongchuong:[-2.7,2.8,1.8,-5.9,1.7,-1.5,1.7,1],trungduong:[0,3.5,-4.9,0,2.15,-9.2,2.2,1.2],haucung:[0,3.55,-14.7,0,3.25,-19.3,1.45,1.1],phan:[4.3,3.1,4.1,8.2,1.85,1.1,1.8,1],banda:[-3.6,3.2,20.2,-8,.6,16,2,1.1],maigo:[0,1.9,4.5,0,4.1,-.4,1.2,1],ho:[2.5,4.6,34.5,0,.2,27.2,4.2,1],thanlinh:[-5.6,2.9,3.9,-7.2,1.8,.1,1.2,1],thodia:[5.6,2.9,3.9,7.2,1.8,.1,1.2,1],anhhung:[-5.3,3.5,-6.6,-6.25,3.05,-9.4,.9,1],thanhtuong:[-6.13,3.99,-8.55,-6.25,3.86,-9.4,.21,1.4],bacho:[4.9,3.1,-6.95,6.25,2.55,-9.4,.9,1],chieumuc:[2.5,3.6,-15.2,4.6,2.7,-19.1,1.2,1],bacap:[31,11,-5,0,2.6,-8,13]},Ts="cong",ic=0,sc=0,Sr=!0,G0=_e(0,0,0),yr=_e(0,0,0),Mr=_e(0,0,0),nc=_e(0,0,0);function Vx(){let i=zh[Ts];nc.set(i[3],i[4],i[5]),Mr.set(i[0],i[1],i[2]).sub(nc);let t=i[6]/(Math.tan(Hn.fov*Math.PI/360)*Hn.aspect),e=Mr.length();t>e&&Mr.multiplyScalar(Math.min(t,e*(i[7]||(Ts==="san"||Ts==="tienduong"||Ts==="luhuong"?1.15:2.2)))/e),Mr.add(nc),i[1]<6&&(Mr.y=i[1])}var ws=null,Gh=0,Fi=P0({C:Hn,box:ri});ri.addEventListener("pointerdown",i=>{Fi.on||(ws=i.clientX,Gh=i.clientY,ri.setPointerCapture(i.pointerId))});ri.addEventListener("pointermove",i=>{ws!==null&&(ic=Math.max(-1.2,Math.min(1.2,ic+(i.clientX-ws)*.005)),sc=Math.max(-.35,Math.min(.5,sc+(i.clientY-Gh)*.004)),ws=i.clientX,Gh=i.clientY)});ri.addEventListener("pointerup",()=>ws=null);ri.addEventListener("pointercancel",()=>ws=null);function td(){let i=ri.clientWidth,t=ri.clientHeight;Fe.setSize(i,t,!1),Tr.setSize(i,t),Fe.domElement.style.width=i+"px",Fe.domElement.style.height=t+"px",Hn.aspect=i/t,Hn.fov=document.body.classList.contains("walk")?i<t?70:55:i<t?58:42,Hn.updateProjectionMatrix()}new ResizeObserver(td).observe(ri);td();var Ui=null,Vh=null,V0=performance.now();function ed(i){let t=Math.min(.05,(i-V0)/1e3);V0=i;let e=i/1e3;Vx();let n=Sr?1:1-Math.pow(.12,t);if(Sr=!1,G0.lerp(Mr,n),yr.lerp(nc,n),!Fi.on){let s=G0.clone().sub(yr),r=s.length(),o=Math.atan2(s.x,s.z)-ic,a=Math.max(.02,Math.min(1.4,Math.asin(s.y/r)+sc));Hn.position.set(yr.x+r*Math.cos(a)*Math.sin(o),yr.y+r*Math.sin(a),yr.z+r*Math.cos(a)*Math.cos(o)),Hn.lookAt(yr)}Fi.on&&Fi.tick(t);for(let s of Gx){let r=(e*.7+s.a)%6,o=r/6,a=Y0[0];s.s.position.set(a.x+Math.sin(r*1.6+s.a)*.25*o+o*o*.9,a.y+r*.55,a.z+Math.cos(r*1.3+s.a*2)*.2*o);let l=.12+o*1.1;s.s.scale.set(l,l*1.4,1),s.s.material.opacity=Math.min(1,o*8)*(1-o)*.28}Zh.tick(t,e),Vh&&Vh.tick(e),Ui&&Ui.tick(t,e),Tr.render(),requestAnimationFrame(ed)}new FontFace("Tho","url("+y0+")").load().then(i=>document.fonts.add(i)).catch(()=>{}).then(()=>{zx(),Vh=w0({S:ne,mesh:oe,bx:kt,cyl:Ar,lathe:Oi,ball:Bi,tube:hn,rb:Xh,inst:yi,wood:xi,lacq:oc,gold:wr,bronze:ec,M:pe,V3:_e}),D0(ne,new Set(Zh.meshes)),Fe.shadowMap.needsUpdate=!0,Ui=E0({S:ne,C:Hn,R:Fe,box:ri,sun:rs,hemi:Mx,skyMat:Hh,smokeT:j0,sunDir:kh}),window.NhaTho.ready=!0,requestAnimationFrame(ed)});window.NhaTho={view(i,t){zh[i]&&(Fi.on&&(Fi.set(!1),Sr=!0),Ts=i,ic=sc=0,t&&(Sr=!0),Ui&&Ui.stop(i))},mode(i){Ui&&Ui.mode(i),Fe.shadowMap.needsUpdate=!0},muc:Lh,cam(i,t){Fi.set(!1),Ts="_",zh._=[...i,...t,.1,1],Sr=!0},get info(){Fe.info.autoReset=!1,Fe.info.reset(),Fe.render(ne,Hn);let i={calls:Fe.info.render.calls,tris:Fe.info.render.triangles};return Fe.info.autoReset=!0,i},walk(i){Fi.set(i,Ts),ws=null,i||(Sr=!0),Ui&&Ui.stop(null)},get pos(){return Fi.pos},ready:!1};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
