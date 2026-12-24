(()=>{var ku=0,qc=1,Vu=2;var ps=1,Hu=2,lr=3,fi=0,en=1,ye=2,Li=0,cr=1,ms=2,Yc=3,Zc=4,Wu=5;var gs=100,Xu=101,qu=102,Yu=103,Zu=104,Ju=200,Ku=201,$u=202,Qu=203,Jc=204,Kc=205,ju=206,tf=207,ef=208,nf=209,sf=210,rf=211,of=212,af=213,lf=214,ya=0,Ma=1,Sa=2,Xs=3,ba=4,Ta=5,wa=6,Aa=7,$c=0,cf=1,hf=2,di=0,mo=1,go=2,_o=3,_s=4,xo=5,vo=6,yo=7;var Qc=300,Di=301,Zi=302,Mo=303,So=304,ki=1e3,ri=1001,Ea=1002,Ie=1003,Qa=1004;var jc=1005;var mn=1006,uf=1007;var xs=1008;var Mn=1009,th=1010,eh=1011,hr=1012,ja=1013,Zn=1014,vn=1015,ze=1016,tl=1017,el=1018,vs=1020,nh=35902,ih=35899,sh=1021,rh=1022,Jn=1023,ai=1026,pi=1027,nl=1028,il=1029,Ji=1030,sl=1031;var rl=1033,bo=33776,To=33777,wo=33778,Ao=33779,ol=35840,al=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37488,pl=37489,Eo=37490,ml=37491,gl=37808,_l=37809,xl=37810,vl=37811,yl=37812,Ml=37813,Sl=37814,bl=37815,Tl=37816,wl=37817,Al=37818,El=37819,Cl=37820,Rl=37821,Pl=36492,Il=36494,Ll=36495,Dl=36283,Nl=36284,Co=36285,Ul=36286;var zr=2300,Ca=2301,xa=2302,Nc=2303,Uc=2400,Fc=2401,Oc=2402;var ff=3200;var Fl=0,df=1,Kn="",We="srgb",Gr="srgb-linear",kr="linear",_e="srgb";var va=7680;var pf=519,mf=512,gf=513,_f=514,oh=515,xf=516,vf=517,ah=518,lh=519,ch=35044;var hh="300 es",In=2e3,qs=2001;function Kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var $d={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($d.Float16Array=Float16Array);function Qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=Vr("canvas");return i.style.display="block",i}var nu={},Ys=null;function Hr(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function Mf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=Mf(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=Mf(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ln(...i){let t=i.join(" ");t in nu||(nu[t]=!0,qt(...i))}function Sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bf={[ya]:ya,[Sa]:wa,[ba]:ba,[Xs]:Ta,[Ma]:Ma,[wa]:Sa,[Aa]:Aa,[Ta]:Xs},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oc=Math.PI/180,Ra=180/Math.PI;function Ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function jd(i,t){return(i%t+t)%t}function ac(i,t,e){return(1-e)*i+e*t}function Ol(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],d=r[o+2],x=r[o+3];if(f!==x||l!==u||c!==p||h!==d){let m=l*u+c*p+h*d+f*x;m<0&&(u=-u,p=-p,d=-d,x=-x,m=-m);let _=1-a;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);_=Math.sin(_*v)/b,a=Math.sin(a*v)/b,l=l*_+u*a,c=c*_+p*a,h=h*_+d*a,f=f*_+x*a}else{l=l*_+u*a,c=c*_+p*a,h=h*_+d*a,f=f*_+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+h*f+l*p-c*u,t[e+1]=l*d+h*u+c*f-a*p,t[e+2]=c*d+h*p+a*u-l*f,t[e+3]=h*d-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lc.copy(this).projectOnVector(t),this.sub(lc)}reflect(t){return this.sub(lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lc=new F,iu=new $e,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],d=n[8],x=s[0],m=s[3],_=s[6],v=s[1],b=s[4],y=s[7],E=s[2],T=s[5],g=s[8];return r[0]=o*x+a*v+l*E,r[3]=o*m+a*b+l*T,r[6]=o*_+a*y+l*g,r[1]=c*x+h*v+f*E,r[4]=c*m+h*b+f*T,r[7]=c*_+h*y+f*g,r[2]=u*x+p*v+d*E,r[5]=u*m+p*b+d*T,r[8]=u*_+p*y+d*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,d=e*f+n*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(t,e)),this}rotate(t){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-t)),this}translate(t,e){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Kt,su=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var ce=tp();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{As===void 0&&(As=Vr("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=As}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ep=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hc(s[o].image)):r.push(hc(s[o]))}else r=hc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var np=0,uc=new F,gn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=mn,o=xs,a=Jn,l=Mn,c=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Ki(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ki:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ki:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Qc;gn.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],d=l[9],x=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(p+1)/2,E=(_+1)/2,T=(h+u)/4,g=(f+x)/4,M=(d+m)/4;return b>y&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=g/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-d)*(m-d)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends Ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var La=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,p,d,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,p,d,x,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,p,d,x,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=u,_[3]=p,_[7]=d,_[11]=x,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,p=o*f,d=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+d*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,d=c*h,x=c*f;e[0]=u+x*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-d,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,d=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,d=a*h,x=a*f;e[0]=l*h,e[4]=d*c-p,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=d*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+d,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,p=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=p*f-d,e[2]=d*f-p,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ip,t,sp)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Oi.crossVectors(n,Sn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Oi.crossVectors(n,Sn)),Oi.normalize(),ko.crossVectors(Sn,Oi),s[0]=Oi.x,s[4]=ko.x,s[8]=Sn.x,s[1]=Oi.y,s[5]=ko.y,s[9]=Sn.y,s[2]=Oi.z,s[6]=ko.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],d=n[2],x=n[6],m=n[10],_=n[14],v=n[3],b=n[7],y=n[11],E=n[15],T=s[0],g=s[4],M=s[8],O=s[12],C=s[1],V=s[5],q=s[9],k=s[13],K=s[2],Q=s[6],tt=s[10],$=s[14],at=s[3],st=s[7],ot=s[11],G=s[15];return r[0]=o*T+a*C+l*K+c*at,r[4]=o*g+a*V+l*Q+c*st,r[8]=o*M+a*q+l*tt+c*ot,r[12]=o*O+a*k+l*$+c*G,r[1]=h*T+f*C+u*K+p*at,r[5]=h*g+f*V+u*Q+p*st,r[9]=h*M+f*q+u*tt+p*ot,r[13]=h*O+f*k+u*$+p*G,r[2]=d*T+x*C+m*K+_*at,r[6]=d*g+x*V+m*Q+_*st,r[10]=d*M+x*q+m*tt+_*ot,r[14]=d*O+x*k+m*$+_*G,r[3]=v*T+b*C+y*K+E*at,r[7]=v*g+b*V+y*Q+E*st,r[11]=v*M+b*q+y*tt+E*ot,r[15]=v*O+b*k+y*$+E*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],d=t[3],x=t[7],m=t[11],_=t[15],v=l*p-c*u,b=a*p-c*f,y=a*u-l*f,E=o*p-c*h,T=o*u-l*h,g=o*f-a*h;return e*(x*v-m*b+_*y)-n*(d*v-m*E+_*T)+s*(d*b-x*E+_*g)-r*(d*y-x*T+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],d=t[12],x=t[13],m=t[14],_=t[15],v=e*a-n*o,b=e*l-s*o,y=e*c-r*o,E=n*l-s*a,T=n*c-r*a,g=s*c-r*l,M=h*x-f*d,O=h*m-u*d,C=h*_-p*d,V=f*m-u*x,q=f*_-p*x,k=u*_-p*m,K=v*k-b*q+y*V+E*C-T*O+g*M;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/K;return t[0]=(a*k-l*q+c*V)*Q,t[1]=(s*q-n*k-r*V)*Q,t[2]=(x*g-m*T+_*E)*Q,t[3]=(u*T-f*g-p*E)*Q,t[4]=(l*C-o*k-c*O)*Q,t[5]=(e*k-s*C+r*O)*Q,t[6]=(m*y-d*g-_*b)*Q,t[7]=(h*g-u*y+p*b)*Q,t[8]=(o*q-a*C+c*M)*Q,t[9]=(n*C-e*q-r*M)*Q,t[10]=(d*T-x*y+_*v)*Q,t[11]=(f*y-h*T-p*v)*Q,t[12]=(a*O-o*V-l*M)*Q,t[13]=(e*V-n*O+s*M)*Q,t[14]=(x*b-d*E-m*v)*Q,t[15]=(h*E-f*b+u*v)*Q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,d=r*f,x=o*h,m=o*f,_=a*f,v=l*c,b=l*h,y=l*f,E=n.x,T=n.y,g=n.z;return s[0]=(1-(x+_))*E,s[1]=(p+y)*E,s[2]=(d-b)*E,s[3]=0,s[4]=(p-y)*T,s[5]=(1-(u+_))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(d+b)*g,s[9]=(m-v)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Es.set(s[0],s[1],s[2]).length(),a=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(o=-o),kn.copy(this);let c=1/o,h=1/a,f=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=f,kn.elements[9]*=f,kn.elements[10]*=f,e.setFromRotationMatrix(kn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=In,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),d,x;if(l)d=r/(o-r),x=o*r/(o-r);else if(a===In)d=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===qs)d=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),d,x;if(l)d=1/(o-r),x=o/(o-r);else if(a===In)d=-2/(o-r),x=-(o+r)/(o-r);else if(a===qs)d=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Es=new F,kn=new he,ip=new F(0,0,0),sp=new F(1,1,1),Oi=new F,ko=new F,Sn=new F,ou=new he,au=new $e,Ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rp=0,lu=new F,Cs=new $e,Mi=new he,Vo=new F,Er=new F,op=new F,ap=new $e,cu=new F(1,0,0),hu=new F(0,1,0),uu=new F(0,0,1),fu={type:"added"},lp={type:"removed"},Rs={type:"childadded",child:null},fc={type:"childremoved",child:null},dc=!0,pc=!0,Qe=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Ei,n=new $e,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Kt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=dc,this.matrixWorldAutoUpdate=pc,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Er,Vo,this.up):Mi.lookAt(Vo,Er,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,ap,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pc=t}};Qe.DEFAULT_UP=new F(0,1,0);var de=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},cp={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),_=this._getHandJoint(c,x);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},rs={h:0,s:0,l:0};function mc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=jd(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=mc(o,r,t+1/3),this.g=mc(o,r,t),this.b=mc(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ce.workingToColorSpace(an.copy(this),t),Math.round(ne(an.r*255,0,255))*65536+Math.round(ne(an.g*255,0,255))*256+Math.round(ne(an.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(an.copy(this),e);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=We){ce.workingToColorSpace(an.copy(this),t);let e=an.r,n=an.g,s=an.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL(rs),Vn.s===0&&(Vn.h=rs.h),rs.s===0&&(rs.h=Vn.h);let n=ac(Vn.h,rs.h,e),s=ac(Vn.s,rs.s,e),r=ac(Vn.l,rs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Vt;Vt.NAMES=Af;var Xr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$s=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new F,Si=new F,gc=new F,bi=new F,Ps=new F,Is=new F,du=new F,_c=new F,xc=new F,vc=new F,yc=new ve,Mc=new ve,Sc=new ve,Qs=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hn.subVectors(s,e),Si.subVectors(n,e),gc.subVectors(t,e);let o=Hn.dot(Hn),a=Hn.dot(Si),l=Hn.dot(gc),c=Si.dot(Si),h=Si.dot(gc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,d=(o*h-a*l)*u;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return yc.setScalar(0),Mc.setScalar(0),Sc.setScalar(0),yc.fromBufferAttribute(t,e),Mc.fromBufferAttribute(t,n),Sc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(Mc,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),Si.subVectors(t,e),Hn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Hn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ps.subVectors(s,n),Is.subVectors(r,n),_c.subVectors(t,n);let l=Ps.dot(_c),c=Is.dot(_c);if(l<=0&&c<=0)return e.copy(n);xc.subVectors(t,s);let h=Ps.dot(xc),f=Is.dot(xc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ps,o);vc.subVectors(t,r);let p=Ps.dot(vc),d=Is.dot(vc);if(d>=0&&p<=d)return e.copy(r);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Is,a);let m=h*d-p*f;if(m<=0&&f-h>=0&&p-d>=0)return du.subVectors(r,s),a=(f-h)/(f-h+(p-d)),e.copy(s).addScaledVector(du,a);let _=1/(m+x+u);return o=x*_,a=u*_,e.copy(n).addScaledVector(Ps,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Cr),Wo.subVectors(this.max,Cr),Ls.subVectors(t.a,Cr),Ds.subVectors(t.b,Cr),Ns.subVectors(t.c,Cr),!bc(hp,Ls,Ds,Ns,Wo)))return!1;Bi.subVectors(Ds,Ls),zi.subVectors(Ns,Ds),os.subVectors(Ls,Ns);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-os.z,os.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,os.z,0,-os.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-os.y,os.x,0];return bc(e,Ls,Ds,Ns,Wo)?(Xo.crossVectors(Bi,zi),e=[Xo.x,Xo.y,Xo.z],bc(e,Ls,Ds,Ns,Wo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new F,new F,new F,new F,new F,new F,new F,new F],Wn=new F,Ho=new ci,Ls=new F,Ds=new F,Ns=new F,Bi=new F,zi=new F,os=new F,Cr=new F,Wo=new F,Xo=new F,as=new F,hp=[1,0,0,0,1,0,0,0,1];function bc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){as.fromArray(i,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ve=new F,qo=new dt,up=0,cn=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=t!==void 0?Bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wf(t,this.array)}};var js=class extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tr=class extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},fp=new ci,Rr=new F,Tc=new F,Vi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(Tc)),this.expandByPoint(Rr.copy(t.center).sub(Tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dp=0,Pn=new he,wc=new Qe,Us=new F,bn=new ci,Pr=new ci,ii=new F,Yo=new F,Zo=new F,Ae=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kd(t)?tr:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return wc.lookAt(t),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yo.addVectors(this.boundingBox.min,bn.min),Zo.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Yo),this.boundingBox.expandByPoint(Zo)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Yo.addVectors(bn.min,Pr.min),Zo.addVectors(bn.max,Pr.max),bn.expandByPoint(Yo),bn.expandByPoint(Zo)):(bn.expandByPoint(Pr.min),bn.expandByPoint(Pr.max))}bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ii));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ii.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(t,c),ii.add(Us)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)a[O]=new F,l[O]=new F;let h=new F,f=new F,u=new F,p=new dt,d=new dt,x=new dt,m=new F,_=new F;function v(O,C,V){c[O]=c[C]=c[V]=1,h.fromBufferAttribute(n,O),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,V),p.fromBufferAttribute(r,O),d.fromBufferAttribute(r,C),x.fromBufferAttribute(r,V),f.sub(h),u.sub(h),d.sub(p),x.sub(p);let q=1/(d.x*x.y-x.x*d.y);isFinite(q)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(q),_.copy(u).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(q),a[O].add(m),a[C].add(m),a[V].add(m),l[O].add(_),l[C].add(_),l[V].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let O=0,C=b.length;O<C;++O){let V=b[O],q=V.start,k=V.count;for(let K=q,Q=Math.min(t.count,q+k);K<Q;K+=3)v(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let y=new F,E=new F,T=new F,g=new F;function M(O){T.fromBufferAttribute(s,O),g.copy(T);let C=a[O];y.copy(C),y.sub(T.multiplyScalar(T.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),E.crossVectors(g,C);let q=E.dot(l[O])<0?-1:1;o.setXYZW(O,y.x,y.y,y.z,q)}for(let O=0,C=n.count;O<C;++O)c[O]&&M(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){let d=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let _=0;_<h;_++)u[d++]=c[p++]}return new cn(u,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new F,er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Bl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wf(t,this.data.array)}},Ac=new F,pp=new F,mp=new Kt,Tn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ac.subVectors(n,e).cross(pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mp.getNormalMatrix(t),s=this.coplanarPoint(Ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gp=0,Ci=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=cr,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Kc,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},hi=class extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,Ir=new F,Os=new F,Bs=new F,zs=new dt,Lr=new dt,Ef=new he,Jo=new F,Dr=new F,Ko=new F,mu=new dt,Ec=new dt,gu=new dt,Ri=class extends Qe{constructor(t=new hi){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qr(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new er(n,3,0,!1)),Fs.setAttribute("uv",new er(n,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Ef.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;$o(Jo.set(-.5,-.5,0),Bs,o,Os,s,r),$o(Dr.set(.5,-.5,0),Bs,o,Os,s,r),$o(Ko.set(.5,.5,0),Bs,o,Os,s,r),mu.set(0,0),Ec.set(1,0),gu.set(1,1);let a=t.ray.intersectTriangle(Jo,Dr,Ko,!1,Ir);if(a===null&&($o(Dr.set(-.5,.5,0),Bs,o,Os,s,r),Ec.set(0,1),a=t.ray.intersectTriangle(Jo,Ko,Dr,!1,Ir),a===null))return;let l=t.ray.origin.distanceTo(Ir);l<t.near||l>t.far||e.push({distance:l,point:Ir.clone(),uv:Qs.getInterpolation(Ir,Jo,Dr,Ko,mu,Ec,gu,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function $o(i,t,e,n,s,r){zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Lr.x=r*zs.x-s*zs.y,Lr.y=s*zs.x+r*zs.y):Lr.copy(zs),i.copy(t),i.x+=Lr.x,i.y+=Lr.y,i.applyMatrix4(Ef)}var wi=new F,Cc=new F,Qo=new F,jo=new F,Yr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Cc.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),jo.copy(this.origin).sub(Cc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qo),a=jo.dot(this.direction),l=-jo.dot(Qo),c=jo.lengthSq(),h=Math.abs(1-o*o),f,u,p,d;if(h>0)if(f=o*l-a,u=o*a-l,d=r*h,f>=0)if(u>=-d)if(u<=d){let x=1/h;f*=x,u*=x,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Cc).addScaledVector(Qo,u),p}intersectSphere(t,e){if(t.radius<0)return null;wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,d=e.x-o.x,x=e.y-o.y,m=e.z-o.z,_=n.x-o.x,v=n.y-o.y,b=n.z-o.z,y=Math.abs(l),E=Math.abs(c),T=Math.abs(h),g,M,O,C,V,q,k,K,Q,tt,$,at;if(y>=E&&y>=T?(O=l,q=f,Q=d,at=_,l>=0?(g=c,M=h,C=u,V=p,k=x,K=m,tt=v,$=b):(g=h,M=c,C=p,V=u,k=m,K=x,tt=b,$=v)):E>=T?(O=c,q=u,Q=x,at=v,c>=0?(g=h,M=l,C=p,V=f,k=m,K=d,tt=b,$=_):(g=l,M=h,C=f,V=p,k=d,K=m,tt=_,$=b)):(O=h,q=p,Q=m,at=b,h>=0?(g=l,M=c,C=f,V=u,k=d,K=x,tt=_,$=v):(g=c,M=l,C=u,V=f,k=x,K=d,tt=v,$=_)),O===0)return null;let st=g/O,ot=M/O,G=1/O,X=C-st*q,N=V-ot*q,A=k-st*Q,P=K-ot*Q,R=tt-st*at,z=$-ot*at,U=R*P-z*A,J=X*z-N*R,L=A*N-P*X;if(s){if(U<0||J<0||L<0)return null}else if((U<0||J<0||L<0)&&(U>0||J>0||L>0))return null;let D=U+J+L;if(D===0)return null;let H=G*(U*q+J*Q+L*at);return(D>0?H<0:H>0)?null:this.at(H/D,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xn=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_u=new he,ls=new Yr,ta=new Vi,xu=new F,ea=new F,na=new F,ia=new F,vu=new F,yu=new F,Mu=new F,sa=new dt,ra=new dt,oa=new dt,Rc=new ve,aa=new ve,Su=new F,la=new F,ie=class extends Qe{constructor(t=new Ae,e=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){aa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Rc.fromBufferAttribute(o[c],e),a?aa.addScaledVector(Rc,f):aa.addScaledVector(Rc.sub(n),f))}n.add(aa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(ta.containsPoint(ls.origin)===!1&&(ls.intersectSphere(ta,xu)===null||ls.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),ls.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=u.length;d<x;d++){let m=u[d],_=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,E=b;y<E;y+=3){let T=a.getX(y),g=a.getX(y+1),M=a.getX(y+2);s=ca(this,_,t,n,c,h,f,T,g,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=d,_=x;m<_;m+=3){let v=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=ca(this,o,t,n,c,h,f,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=u.length;d<x;d++){let m=u[d],_=o[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,E=b;y<E;y+=3){let T=y,g=y+1,M=y+2;s=ca(this,_,t,n,c,h,f,T,g,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=d,_=x;m<_;m+=3){let v=m,b=m+1,y=m+2;s=ca(this,o,t,n,c,h,f,v,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _p(i,t,e,n,s,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===fi,a),l===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(la);return c<e.near||c>e.far?null:{distance:c,point:la.clone(),object:i}}function ca(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ea),i.getVertexAttribute("position",l,na),i.getVertexAttribute("position",c,ia);let h=_p(i,t,e,n,ea,na,ia,Su);if(h){let f=new F;Qs.getBarycoord(Su,ea,na,ia,f),s&&(i.getVertexAttribute("uv",a,sa),i.getVertexAttribute("uv",l,ra),i.getVertexAttribute("uv",c,oa),h.uv=new dt().addScaledVector(sa,f.x).addScaledVector(ra,f.y).addScaledVector(oa,f.z)),r&&(i.getVertexAttribute("uv1",a,sa),i.getVertexAttribute("uv1",l,ra),i.getVertexAttribute("uv1",c,oa),h.uv1=new dt().addScaledVector(sa,f.x).addScaledVector(ra,f.y).addScaledVector(oa,f.z)),o&&(i.getVertexAttribute("normal",a,vu),i.getVertexAttribute("normal",l,yu),i.getVertexAttribute("normal",c,Mu),h.normal=new F().addScaledVector(vu,f.x).addScaledVector(yu,f.y).addScaledVector(Mu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};Qs.getNormal(ea,na,ia,u.normal),h.face=u,h.barycoord=f}return h}var Zr=class extends gn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ie,h=Ie,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class extends cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new he,bu=new he,ha=[],Tu=new ci,xp=new he,Nr=new ie,Ur=new Vi,Jr=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Tu.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Ur.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(n),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),bu.multiplyMatrices(n,Gs),Nr.matrixWorld=bu,Nr.raycast(t,ha);for(let o=0,a=ha.length;o<a;o++){let l=ha[o];l.instanceId=r,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,nl,vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cs=new Vi,vp=new dt(.5,.5),ua=new F,Hi=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,o=new Tn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],d=r[8],x=r[9],m=r[10],_=r[11],v=r[12],b=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,p-h,_-d,E-v).normalize(),s[1].setComponents(c+o,p+h,_+d,E+v).normalize(),s[2].setComponents(c+a,p+f,_+x,E+b).normalize(),s[3].setComponents(c-a,p-f,_-x,E-b).normalize(),n)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,p-u,_-m,E-y).normalize();else if(s[4].setComponents(c-l,p-u,_-m,E-y).normalize(),e===In)s[5].setComponents(c+l,p+u,_+m,E+y).normalize();else if(e===qs)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=vp.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new he,Da=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(wu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Kr=class extends gn{constructor(t=[],e=Di,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ui=class extends gn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends gn{constructor(t,e,n=Zn,s,r,o,a=Ie,l=Ie,c,h=ai,f=1){if(h!==ai&&h!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$r=class extends Pi{constructor(t,e=Zn,n=Di,s,r,o=Ie,a=Ie,l,c=ai){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Dn=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2));function d(x,m,_,v,b,y,E,T,g,M,O){let C=y/g,V=E/M,q=y/2,k=E/2,K=T/2,Q=g+1,tt=M+1,$=0,at=0,st=new F;for(let ot=0;ot<tt;ot++){let G=ot*V-k;for(let X=0;X<Q;X++){let N=X*C-q;st[x]=N*v,st[m]=G*b,st[_]=K,c.push(st.x,st.y,st.z),st[x]=0,st[m]=0,st[_]=T>0?1:-1,h.push(st.x,st.y,st.z),f.push(X/g),f.push(1-ot/M),$+=1}}for(let ot=0;ot<M;ot++)for(let G=0;G<g;G++){let X=u+G+Q*ot,N=u+G+Q*(ot+1),A=u+(G+1)+Q*(ot+1),P=u+(G+1)+Q*ot;l.push(X,N,P),l.push(N,A,P),at+=6}a.addGroup(p,at,O),p+=at,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Nn=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},je=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,x=[],m=n/2,_=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(p,2));function v(){let y=new F,E=new F,T=0,g=(e-t)/n;for(let M=0;M<=r;M++){let O=[],C=M/r,V=C*(e-t)+t;for(let q=0;q<=s;q++){let k=q/s,K=k*l+a,Q=Math.sin(K),tt=Math.cos(K);E.x=V*Q,E.y=-C*n+m,E.z=V*tt,f.push(E.x,E.y,E.z),y.set(Q,g,tt).normalize(),u.push(y.x,y.y,y.z),p.push(k,1-C),O.push(d++)}x.push(O)}for(let M=0;M<s;M++)for(let O=0;O<r;O++){let C=x[O][M],V=x[O+1][M],q=x[O+1][M+1],k=x[O][M+1];(t>0||O!==0)&&(h.push(C,V,k),T+=3),(e>0||O!==r-1)&&(h.push(V,q,k),T+=3)}c.addGroup(_,T,0),_+=T}function b(y){let E=d,T=new dt,g=new F,M=0,O=y===!0?t:e,C=y===!0?1:-1;for(let q=1;q<=s;q++)f.push(0,m*C,0),u.push(0,C,0),p.push(.5,.5),d++;let V=d;for(let q=0;q<=s;q++){let K=q/s*l+a,Q=Math.cos(K),tt=Math.sin(K);g.x=O*tt,g.y=m*C,g.z=O*Q,f.push(g.x,g.y,g.z),u.push(0,C,0),T.x=Q*.5+.5,T.y=tt*.5*C+.5,p.push(T.x,T.y),d++}for(let q=0;q<s;q++){let k=E+q,K=V+q;y===!0?h.push(K,K+1,k):h.push(K+1,K,k),M+=3}c.addGroup(_,M,y===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Be=class i extends je{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(o-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new he;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(ne(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ne(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Na=class extends ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Au=new F,Eu=new F,Pc=new uh,Ic=new uh,Lc=new uh,qn=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Eu.subVectors(s[0],s[1]).add(s[0]),c=Eu);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Au.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Au),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),d<1e-4&&(d=x),m<1e-4&&(m=x),Pc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,x,m),Ic.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,x,m),Lc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,x,m)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ic.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Lc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Pc.calc(l),Ic.calc(l),Lc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function yp(i,t){let e=1-i;return e*e*t}function Mp(i,t){return 2*(1-i)*i*t}function Sp(i,t){return i*i*t}function Or(i,t,e,n){return yp(i,t)+Mp(i,e)+Sp(i,n)}function bp(i,t){let e=1-i;return e*e*e*t}function Tp(i,t){let e=1-i;return 3*e*e*i*t}function wp(i,t){return 3*(1-i)*i*i*t}function Ap(i,t){return i*i*i*t}function Br(i,t,e,n,s){return bp(i,t)+Tp(i,e)+wp(i,n)+Ap(i,s)}var jr=class extends wn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends wn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y),Br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends wn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends wn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends wn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wi=class extends wn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y),Or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Cu(a,l.x,c.x,h.x,f.x),Cu(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Oa=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:qn,CubicBezierCurve:jr,CubicBezierCurve3:Ua,EllipseCurve:ir,LineCurve:to,LineCurve3:Fa,QuadraticBezierCurve:eo,QuadraticBezierCurve3:Wi,SplineCurve:no}),Ba=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Oa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},io=class extends Ba{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new to(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new eo(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new jr(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new no(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ir(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_n=class extends io{constructor(t){super(t),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new io().fromJSON(s))}return this}};function Ep(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Cf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Lp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let p=i[u],d=i[u+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return so(r,o,e,a,l,c,0),o}function Cf(i,t,e,n,s){let r;if(s===Hp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ru(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ru(o/n|0,i[o],i[o+1],r);return r&&sr(r,r.next)&&(oo(r),r=r.next),r}function hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||Pe(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function so(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Op(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rp(i,n,s,r):Cp(i)){t.push(l.i,i.i,c.i),oo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Pp(hs(i),t),so(i,t,e,n,s,r,2)):o===2&&Ip(i,t,e,n,s,r):so(hs(i),t,e,n,s,r,1);break}}}function Cp(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=p&&Fr(s,a,r,l,o,c,d.x,d.y)&&Pe(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Rp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,p=Math.min(a,l,c),d=Math.min(h,f,u),x=Math.max(a,l,c),m=Math.max(h,f,u),_=Bc(p,d,t,e,n),v=Bc(x,m,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=_&&y&&y.z<=v;){if(b.x>=p&&b.x<=x&&b.y>=d&&b.y<=m&&b!==s&&b!==o&&Fr(a,h,l,f,c,u,b.x,b.y)&&Pe(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=p&&y.x<=x&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&Fr(a,h,l,f,c,u,y.x,y.y)&&Pe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=_;){if(b.x>=p&&b.x<=x&&b.y>=d&&b.y<=m&&b!==s&&b!==o&&Fr(a,h,l,f,c,u,b.x,b.y)&&Pe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&Fr(a,h,l,f,c,u,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Pp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!sr(n,s)&&Pf(n,e,e.next,s)&&ro(n,s)&&ro(s,n)&&(t.push(n.i,e.i,s.i),oo(e),oo(e.next),e=i=s),e=e.next}while(e!==i);return hs(e)}function Ip(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gp(o,a)){let l=If(o,a);o=hs(o,o.next),l=hs(l,l.next),so(o,t,e,n,s,r,0),so(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Lp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Cf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(zp(c))}s.sort(Dp);for(let r=0;r<s.length;r++)e=Np(s[r],e);return e}function Dp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Np(i,t){let e=Up(i,t);if(!e)return t;let n=If(e,i);return hs(n,n.next),hs(e,e.next)}function Up(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(sr(i,e))return e;do{if(sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Rf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ro(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Fp(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Fp(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function Op(i,t,e,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bp(s)}function Bp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Fr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Rf(i,t,e,n,s,r,o,a)}function Gp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!kp(i,t)&&(ro(i,t)&&ro(t,i)&&Vp(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||sr(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function Pf(i,t,e,n){let s=da(Pe(i,t,e)),r=da(Pe(i,t,n)),o=da(Pe(e,n,i)),a=da(Pe(e,n,t));return!!(s!==r&&o!==a||s===0&&fa(i,e,t)||r===0&&fa(i,n,t)||o===0&&fa(e,i,n)||a===0&&fa(e,t,n))}function fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function da(i){return i>0?1:i<0?-1:0}function kp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ro(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function Vp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function If(i,t){let e=zc(i.i,i.x,i.y),n=zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ru(i,t,e,n){let s=zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Gc=class{static triangulate(t,e,n=2){return Ep(t,e,n)}},oi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pu(t),Iu(n,t);let o=t.length;e.forEach(Pu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Iu(n,e[l]);let a=Gc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Pu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Iu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Yn=class i extends Ae{constructor(t=new _n([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Wp,b,y=!1,E,T,g,M;if(_){b=_.getSpacedPoints(h),y=!0,u=!1;let W=_.isCatmullRomCurve3?_.closed:!1;E=_.computeFrenetFrames(h,W),T=new F,g=new F,M=new F}u||(m=0,p=0,d=0,x=0);let O=a.extractPoints(c),C=O.shape,V=O.holes;!oi.isClockWise(C)&&(C=C.reverse());for(let W=0,ct=V.length;W<ct;W++){let pt=V[W];oi.isClockWise(pt)&&(V[W]=pt.reverse())}function k(W){let pt=10000000000000001e-36,yt=W[0];for(let xt=1;xt<=W.length;xt++){let Gt=xt%W.length,zt=W[Gt],oe=zt.x-yt.x,ue=zt.y-yt.y,ge=oe*oe+ue*ue,Z=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(yt.x),Math.abs(yt.y)),Ge=pt*Z*Z;if(ge<=Ge){W.splice(Gt,1),xt--;continue}yt=zt}}k(C),V.forEach(k);let K=V.length,Q=C;for(let W=0;W<K;W++){let ct=V[W];C=C.concat(ct)}function tt(W,ct,pt){return ct||Ht("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(ct,pt)}let $=C.length;function at(W,ct,pt){let yt,xt,Gt,zt=W.x-ct.x,oe=W.y-ct.y,ue=pt.x-W.x,ge=pt.y-W.y,Z=zt*zt+oe*oe,Ge=zt*ge-oe*ue;if(Math.abs(Ge)>Number.EPSILON){let ae=Math.sqrt(Z),Me=Math.sqrt(ue*ue+ge*ge),Mt=ct.x-oe/ae,De=ct.y+zt/ae,Wt=pt.x-ge/Me,Jt=pt.y+ue/Me,I=((Wt-Mt)*ge-(Jt-De)*ue)/(zt*ge-oe*ue);yt=Mt+zt*I-W.x,xt=De+oe*I-W.y;let S=yt*yt+xt*xt;if(S<=2)return new dt(yt,xt);Gt=Math.sqrt(S/2)}else{let ae=!1;zt>Number.EPSILON?ue>Number.EPSILON&&(ae=!0):zt<-Number.EPSILON?ue<-Number.EPSILON&&(ae=!0):Math.sign(oe)===Math.sign(ge)&&(ae=!0),ae?(yt=-oe,xt=zt,Gt=Math.sqrt(Z)):(yt=zt,xt=oe,Gt=Math.sqrt(Z/2))}return new dt(yt/Gt,xt/Gt)}let st=[];for(let W=0,ct=Q.length,pt=ct-1,yt=W+1;W<ct;W++,pt++,yt++)pt===ct&&(pt=0),yt===ct&&(yt=0),st[W]=at(Q[W],Q[pt],Q[yt]);let ot=[],G,X=st.concat();for(let W=0,ct=K;W<ct;W++){let pt=V[W];G=[];for(let yt=0,xt=pt.length,Gt=xt-1,zt=yt+1;yt<xt;yt++,Gt++,zt++)Gt===xt&&(Gt=0),zt===xt&&(zt=0),G[yt]=at(pt[yt],pt[Gt],pt[zt]);ot.push(G),X=X.concat(G)}let N;if(m===0)N=oi.triangulateShape(Q,V);else{let W=[],ct=[];for(let pt=0;pt<m;pt++){let yt=pt/m,xt=p*Math.cos(yt*Math.PI/2),Gt=d*Math.sin(yt*Math.PI/2)+x;for(let zt=0,oe=Q.length;zt<oe;zt++){let ue=tt(Q[zt],st[zt],Gt);J(ue.x,ue.y,-xt),yt===0&&W.push(ue)}for(let zt=0,oe=K;zt<oe;zt++){let ue=V[zt];G=ot[zt];let ge=[];for(let Z=0,Ge=ue.length;Z<Ge;Z++){let ae=tt(ue[Z],G[Z],Gt);J(ae.x,ae.y,-xt),yt===0&&ge.push(ae)}yt===0&&ct.push(ge)}}N=oi.triangulateShape(W,ct)}let A=N.length,P=d+x;for(let W=0;W<$;W++){let ct=u?tt(C[W],X[W],P):C[W];y?(g.copy(E.normals[0]).multiplyScalar(ct.x),T.copy(E.binormals[0]).multiplyScalar(ct.y),M.copy(b[0]).add(g).add(T),J(M.x,M.y,M.z)):J(ct.x,ct.y,0)}for(let W=1;W<=h;W++)for(let ct=0;ct<$;ct++){let pt=u?tt(C[ct],X[ct],P):C[ct];y?(g.copy(E.normals[W]).multiplyScalar(pt.x),T.copy(E.binormals[W]).multiplyScalar(pt.y),M.copy(b[W]).add(g).add(T),J(M.x,M.y,M.z)):J(pt.x,pt.y,f/h*W)}for(let W=m-1;W>=0;W--){let ct=W/m,pt=p*Math.cos(ct*Math.PI/2),yt=d*Math.sin(ct*Math.PI/2)+x;for(let xt=0,Gt=Q.length;xt<Gt;xt++){let zt=tt(Q[xt],st[xt],yt);J(zt.x,zt.y,f+pt)}for(let xt=0,Gt=V.length;xt<Gt;xt++){let zt=V[xt];G=ot[xt];for(let oe=0,ue=zt.length;oe<ue;oe++){let ge=tt(zt[oe],G[oe],yt);y?J(ge.x,ge.y+b[h-1].y,b[h-1].x+pt):J(ge.x,ge.y,f+pt)}}}R(),z();function R(){let W=s.length/3;if(u){let ct=0,pt=$*ct;for(let yt=0;yt<A;yt++){let xt=N[yt];L(xt[2]+pt,xt[1]+pt,xt[0]+pt)}ct=h+m*2,pt=$*ct;for(let yt=0;yt<A;yt++){let xt=N[yt];L(xt[0]+pt,xt[1]+pt,xt[2]+pt)}}else{for(let ct=0;ct<A;ct++){let pt=N[ct];L(pt[2],pt[1],pt[0])}for(let ct=0;ct<A;ct++){let pt=N[ct];L(pt[0]+$*h,pt[1]+$*h,pt[2]+$*h)}}n.addGroup(W,s.length/3-W,0)}function z(){let W=s.length/3,ct=0;U(Q,ct),ct+=Q.length;for(let pt=0,yt=V.length;pt<yt;pt++){let xt=V[pt];U(xt,ct),ct+=xt.length}n.addGroup(W,s.length/3-W,1)}function U(W,ct){let pt=W.length;for(;--pt>=0;){let yt=pt,xt=pt-1;xt<0&&(xt=W.length-1);for(let Gt=0,zt=h+m*2;Gt<zt;Gt++){let oe=$*Gt,ue=$*(Gt+1),ge=ct+yt+oe,Z=ct+xt+oe,Ge=ct+xt+ue,ae=ct+yt+ue;D(ge,Z,Ge,ae)}}}function J(W,ct,pt){l.push(W),l.push(ct),l.push(pt)}function L(W,ct,pt){H(W),H(ct),H(pt);let yt=s.length/3,xt=v.generateTopUV(n,s,yt-3,yt-2,yt-1);j(xt[0]),j(xt[1]),j(xt[2])}function D(W,ct,pt,yt){H(W),H(ct),H(yt),H(ct),H(pt),H(yt);let xt=s.length/3,Gt=v.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);j(Gt[0]),j(Gt[1]),j(Gt[3]),j(Gt[1]),j(Gt[2]),j(Gt[3])}function H(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function j(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oa[s.type]().fromJSON(s)),new i(n,t.options)}},Wp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],d=t[s*3+2],x=t[r*3],m=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-f),new dt(u,1-d),new dt(x,1-_)]:[new dt(a,1-l),new dt(h,1-f),new dt(p,1-d),new dt(m,1-_)]}};function Xp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var us=class i extends Ae{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new F,u=new dt,p=new F,d=new F,x=new F,m=0,_=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,p.x=_*1,p.y=-m,p.z=_*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,p.x=_*1,p.y=-m,p.z=_*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let v=0;v<=e;v++){let b=n+v*h*s,y=Math.sin(b),E=Math.cos(b);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*y,f.y=t[T].y,f.z=t[T].x*E,o.push(f.x,f.y,f.z),u.x=v/e,u.y=T/(t.length-1),a.push(u.x,u.y);let g=l[3*T+0]*y,M=l[3*T+1],O=l[3*T+0]*E;c.push(g,M,O)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let y=b+v*t.length,E=y,T=y+t.length,g=y+t.length+1,M=y+1;r.push(E,T,M),r.push(g,M,T)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Je=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,p=[],d=[],x=[],m=[];for(let _=0;_<h;_++){let v=_*u-o;for(let b=0;b<c;b++){let y=b*f-r;d.push(y,-v,0),x.push(0,0,1),m.push(b/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let b=v+c*_,y=v+c*(_+1),E=v+1+c*(_+1),T=v+1+c*_;p.push(b,y,T),p.push(y,E,T)}this.setIndex(p),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var fs=class i extends Ae{constructor(t=new _n([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),p=u.shape,d=u.holes;oi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,_=d.length;m<_;m++){let v=d[m];oi.isClockWise(v)===!0&&(d[m]=v.reverse())}let x=oi.triangulateShape(p,d);for(let m=0,_=d.length;m<_;m++){let v=d[m];p=p.concat(v)}for(let m=0,_=p.length;m<_;m++){let v=p[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,_=x.length;m<_;m++){let v=x[m],b=v[0]+f,y=v[1]+f,E=v[2]+f;n.push(b,y,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function qp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var tn=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new F,u=new F,p=[],d=[],x=[],m=[];for(let _=0;_<=n;_++){let v=[],b=_/n,y=o+b*a,E=t*Math.cos(y),T=Math.sqrt(t*t-E*E),g=0;_===0&&o===0?g=.5/e:_===n&&l===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let O=M/e,C=s+O*r;f.x=-T*Math.cos(C),f.y=E,f.z=T*Math.sin(C),d.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(O+g,1-b),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<e;v++){let b=h[_][v+1],y=h[_][v],E=h[_+1][v],T=h[_+1][v+1];(_!==0||o>0)&&p.push(b,y,T),(_!==n-1||l<Math.PI)&&p.push(y,E,T)}this.setIndex(p),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ue=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F,p=new F,d=new F;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let _=0;_<=s;_++){let v=_/s*r;p.x=(t+e*Math.cos(m))*Math.cos(v),p.y=(t+e*Math.cos(m))*Math.sin(v),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(p,u).normalize(),h.push(d.x,d.y,d.z),f.push(_/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let _=(s+1)*x+m-1,v=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(_,v,y),l.push(v,b,y)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Un=class i extends Ae{constructor(t=new Wi(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new dt,h=new F,f=[],u=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(p,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),v(),_()}function m(b){h=t.getPointAt(b/e,h);let y=o.normals[b],E=o.binormals[b];for(let T=0;T<=s;T++){let g=T/s*Math.PI*2,M=Math.sin(g),O=-Math.cos(g);l.x=O*y.x+M*E.x,l.y=O*y.y+M*E.y,l.z=O*y.z+M*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function _(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){let E=(s+1)*(b-1)+(y-1),T=(s+1)*b+(y-1),g=(s+1)*b+y,M=(s+1)*(b-1)+y;d.push(E,T,M),d.push(T,g,M)}}function v(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)c.x=b/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Oa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Lu(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var $n={clone:ys,merge:hn},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},rr=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xn=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xe=class extends xn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var za=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ga=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fc:r=t,a=2*e-n;break;case Oc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:o=t,l=2*n-e;break;case Oc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),x=d*d,m=x*d,_=-u*m+2*u*x-u*d,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*d+1,b=(-1-p)*m+(1.5+p)*x+.5*d,y=p*m-p*x;for(let E=0;E!==a;++E)r[E]=_*o[h+E]+v*o[c+E]+b*o[l+E]+y*o[f+E];return r}},Va=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Ha=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wa=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(s-e),x=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*d;return r}let u=a*2,p=t-1;for(let d=0;d!==a;++d){let x=o[c+d],m=o[l+d],_=p*u+d*2,v=f[_],b=f[_+1],y=t*u+d*2,E=h[y],T=h[y+1],g=$p(n,e,v,E,s);r[d]=Lf(g,x,b,T,m)}return r}};function Lf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Kp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $p(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Lf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Kp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pa(t.settings)&&(n.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break;case Nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pa(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pa(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ht("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Qd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let d=0;d!==n;++d){let x=e[f+d];if(x!==e[u+d]||x!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Du(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Ca;var qi=class extends An{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=zr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)$e.slerpFlat(r,0,o,c-a,o,c,l);return r}},ao=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends An{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=zr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="vector";var Ja=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Ja,Ka=class{constructor(t){this.manager=t!==void 0?t:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},lo=class extends or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Dc=new he,Uu=new F,Fu=new F,co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),Fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Dc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new F,ga=new $e,si=new F,ho=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ma,ga,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gi=new F,Ou=new dt,Bu=new dt,ln=class extends ho{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,Bu),e.subVectors(Bu,Ou)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kc=class extends co{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},Ii=class extends or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ds=class extends ho{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends co{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uo=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vs=-90,Hs=1,ar=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Vs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new ln(Vs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new ln(Vs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new ln(Vs,Hs,t,e);a.layers=this.layers,this.add(a);let l=new ln(Vs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new ln(Vs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},$a=class extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},fo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Qp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Qp(){this._document.hidden===!1&&this.reset()}var dh="\\[\\]\\.:\\/",jp=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",t0="[^"+dh.replace("\\.","")+"]",e0=/((?:WC+[\/:])*)/.source.replace("WC",ph),n0=/(WCOD+)?/.source.replace("WCOD",t0),i0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),s0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),r0=new RegExp("^"+e0+n0+i0+s0+"$"),o0=["material","materials","bones","map"],_a=["__proto__","constructor","prototype"],Hc=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jp,"")}static parseTrackName(t){let e=r0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);o0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(_a.includes(n)||_a.includes(e.objectIndex)||_a.includes(s)||_a.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Hc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cv=new Float32Array(1);var zu=new he,po=class{constructor(t,e,n=0,s=1/0){this.ray=new Yr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zu),this}intersectObject(t,e=!0,n=[]){return Wc(t,this,n,e),n.sort(Gu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wc(t[s],this,n,e);return n.sort(Gu),n}};function Gu(i,t){return i.distance-t.distance}function Wc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Wc(r[o],t,e,!0)}}var Xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function mh(i,t,e,n){let s=a0(n);switch(e){case sh:return i*t;case nl:return i*t/s.components*s.byteLength;case il:return i*t/s.components*s.byteLength;case Ji:return i*t*2/s.components*s.byteLength;case sl:return i*t*2/s.components*s.byteLength;case rh:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case rl:return i*t*4/s.components*s.byteLength;case bo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:case cl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case ll:return Math.max(i,8)*Math.max(t,8)/2;case hl:case ul:case dl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:case Eo:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Il:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Co:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a0(i){switch(i){case Mn:case th:return{byteLength:1,components:1};case hr:case eh:case ze:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Zn:case ja:case vn:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ed(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function d0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let x=u[p],m=u[d];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,u[p]=m)}u.length=p+1;for(let d=0,x=u.length;d<x;d++){let m=u[d];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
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
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rm=`#ifdef USE_ANISOTROPY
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`uniform sampler2D dfgLUT;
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
}`,fm=`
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform float backgroundBlurriness;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:_0,alphatest_fragment:x0,alphatest_pars_fragment:v0,aomap_fragment:y0,aomap_pars_fragment:M0,batching_pars_vertex:S0,batching_vertex:b0,begin_vertex:T0,beginnormal_vertex:w0,bsdfs:A0,iridescence_fragment:E0,bumpmap_pars_fragment:C0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:F0,common:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:G0,emissivemap_fragment:k0,emissivemap_pars_fragment:V0,colorspace_fragment:H0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:Z0,envmap_physical_pars_fragment:rm,envmap_vertex:J0,fog_vertex:K0,fog_pars_vertex:$0,fog_fragment:Q0,fog_pars_fragment:j0,gradientmap_pars_fragment:tm,lightmap_pars_fragment:em,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:om,lights_toon_pars_fragment:am,lights_phong_fragment:lm,lights_phong_pars_fragment:cm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:fm,lights_fragment_maps:dm,lights_fragment_end:pm,lightprobes_pars_fragment:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:vm,map_fragment:ym,map_pars_fragment:Mm,map_particle_fragment:Sm,map_particle_pars_fragment:bm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Am,morphcolor_vertex:Em,morphnormal_vertex:Cm,morphtarget_pars_vertex:Rm,morphtarget_vertex:Pm,normal_fragment_begin:Im,normal_fragment_maps:Lm,normal_pars_fragment:Dm,normal_pars_vertex:Nm,normal_vertex:Um,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Gm,opaque_fragment:km,packing:Vm,premultiplied_alpha_fragment:Hm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:Km,shadowmap_vertex:$m,shadowmask_pars_fragment:Qm,skinbase_vertex:jm,skinning_pars_vertex:tg,skinning_vertex:eg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:og,transmission_fragment:ag,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:fg,background_vert:dg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:_g,cube_frag:xg,depth_vert:vg,depth_frag:yg,distance_vert:Mg,distance_frag:Sg,equirect_vert:bg,equirect_frag:Tg,linedashed_vert:wg,linedashed_frag:Ag,meshbasic_vert:Eg,meshbasic_frag:Cg,meshlambert_vert:Rg,meshlambert_frag:Pg,meshmatcap_vert:Ig,meshmatcap_frag:Lg,meshnormal_vert:Dg,meshnormal_frag:Ng,meshphong_vert:Ug,meshphong_frag:Fg,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:zg,meshtoon_frag:Gg,points_vert:kg,points_frag:Vg,shadow_vert:Hg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:qg},Io=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Li});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===xs&&(e.minFilter=mn),new ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ar(1,10,null),this._boxMesh=new ie(new Dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Di||t.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vl(i,t,e){return new Io(i,{minFilter:xs,generateMipmaps:t,type:ze,colorSpace:Gr,depthBuffer:e})}function dr(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:en,blending:Li,depthTest:!1,depthWrite:!1})}function Nf(i){return dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(i){return dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yg=256,Ff=256,Zg=512,xh=class{constructor(t){this._cubeMapGenerator=new kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ol(6/r),16),Yg),a=Math.min(2*o,Ff),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Vl(o,!1,!1),n.texture.minFilter=mn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Jg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Di||t.mapping===Zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ol(s),Ff),Zg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Jg(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},gi={basic:{uniforms:hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:hn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:hn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:hn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:hn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:hn([Pt.points,Pt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:hn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:hn([Pt.common,Pt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:hn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:hn([Pt.sprite,Pt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:hn([Pt.common,Pt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:hn([Pt.lights,Pt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};gi.physical={uniforms:hn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var zl={r:0,b:0,g:0},Kg=new he,nd=new Kt;nd.set(-1,0,0,0,1,0,0,0,1);function $g(i,t,e,n,s,r){let o=new Vt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,d=null;function x(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let g=T.mapping;(g===Di||g===Zi||g===Mo||g===So)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(E):T=t.get(T)}return T}function m(E){let T=E.background,g=p.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(E,g));let M=E.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==M){let O=T.image;if(!(O&&(T.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;d===null&&(d=new xh(i)),g.renderTarget=d.fromTexture(T,M,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function _(E){let T=!1,g=x(E);g===null?b(o,a):g&&g.isColor&&(b(g,1),T=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,T){let g=x(T);g&&g.isCubeTexture?(c===void 0&&(c=new ie(new Dn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:ys(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,O,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nd),c.material.toneMapped=ce.getTransfer(g.colorSpace)!==_e,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ie(new Je(2,2),new Fe({name:"BackgroundMaterial",uniforms:ys(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ce.getTransfer(g.colorSpace)!==_e,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,T){E.getRGB(zl,fh(i)),e.buffers.color.setClear(zl.r,zl.g,zl.b,T,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(E,T=1){o.set(E),a=T,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,b(o,a)},render:_,addToRenderList:v,dispose:y}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(V,q,k,K,Q){let tt=!1,$=f(V,K,k,q);r!==$&&(r=$,c(r.object)),tt=p(V,K,k,Q),tt&&d(V,K,k,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,y(V,q,k,K),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return i.createVertexArray()}function c(V){return i.bindVertexArray(V)}function h(V){return i.deleteVertexArray(V)}function f(V,q,k,K){let Q=K.wireframe===!0,tt=n[q.id];tt===void 0&&(tt={},n[q.id]=tt);let $=V.isInstancedMesh===!0?V.id:0,at=tt[$];at===void 0&&(at={},tt[$]=at);let st=at[k.id];st===void 0&&(st={},at[k.id]=st);let ot=st[Q];return ot===void 0&&(ot=u(l()),st[Q]=ot),ot}function u(V){let q=[],k=[],K=[];for(let Q=0;Q<e;Q++)q[Q]=0,k[Q]=0,K[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:k,attributeDivisors:K,object:V,attributes:{},index:null}}function p(V,q,k,K){let Q=r.attributes,tt=q.attributes,$=0,at=k.getAttributes();for(let st in at)if(at[st].location>=0){let G=Q[st],X=tt[st];if(X===void 0&&(st==="instanceMatrix"&&V.instanceMatrix&&(X=V.instanceMatrix),st==="instanceColor"&&V.instanceColor&&(X=V.instanceColor)),G===void 0||G.attribute!==X||X&&G.data!==X.data)return!0;$++}return r.attributesNum!==$||r.index!==K}function d(V,q,k,K){let Q={},tt=q.attributes,$=0,at=k.getAttributes();for(let st in at)if(at[st].location>=0){let G=tt[st];G===void 0&&(st==="instanceMatrix"&&V.instanceMatrix&&(G=V.instanceMatrix),st==="instanceColor"&&V.instanceColor&&(G=V.instanceColor));let X={};X.attribute=G,G&&G.data&&(X.data=G.data),Q[st]=X,$++}r.attributes=Q,r.attributesNum=$,r.index=K}function x(){let V=r.newAttributes;for(let q=0,k=V.length;q<k;q++)V[q]=0}function m(V){_(V,0)}function _(V,q){let k=r.newAttributes,K=r.enabledAttributes,Q=r.attributeDivisors;k[V]=1,K[V]===0&&(i.enableVertexAttribArray(V),K[V]=1),Q[V]!==q&&(i.vertexAttribDivisor(V,q),Q[V]=q)}function v(){let V=r.newAttributes,q=r.enabledAttributes;for(let k=0,K=q.length;k<K;k++)q[k]!==V[k]&&(i.disableVertexAttribArray(k),q[k]=0)}function b(V,q,k,K,Q,tt,$){$===!0?i.vertexAttribIPointer(V,q,k,Q,tt):i.vertexAttribPointer(V,q,k,K,Q,tt)}function y(V,q,k,K){x();let Q=K.attributes,tt=k.getAttributes(),$=q.defaultAttributeValues;for(let at in tt){let st=tt[at];if(st.location>=0){let ot=Q[at];if(ot===void 0&&(at==="instanceMatrix"&&V.instanceMatrix&&(ot=V.instanceMatrix),at==="instanceColor"&&V.instanceColor&&(ot=V.instanceColor)),ot!==void 0){let G=ot.normalized,X=ot.itemSize,N=t.get(ot);if(N===void 0)continue;let A=N.buffer,P=N.type,R=N.bytesPerElement,z=P===i.INT||P===i.UNSIGNED_INT||ot.gpuType===ja;if(ot.isInterleavedBufferAttribute){let U=ot.data,J=U.isInterleavedBuffer===!0?U.stride:U.itemSize,L=ot.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let D=0;D<st.locationSize;D++)_(st.location+D,U.meshPerAttribute);V.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let D=0;D<st.locationSize;D++)m(st.location+D);i.bindBuffer(i.ARRAY_BUFFER,A);for(let D=0;D<st.locationSize;D++)b(st.location+D,X/st.locationSize,P,G,J*R,(L+X/st.locationSize*D)*R,z)}else{if(ot.isInstancedBufferAttribute){for(let U=0;U<st.locationSize;U++)_(st.location+U,ot.meshPerAttribute);V.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let U=0;U<st.locationSize;U++)m(st.location+U);i.bindBuffer(i.ARRAY_BUFFER,A);for(let U=0;U<st.locationSize;U++)b(st.location+U,X/st.locationSize,P,G,X*R,X/st.locationSize*U*R,z)}}else if($!==void 0){let G=$[at];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(st.location,G);break;case 3:i.vertexAttrib3fv(st.location,G);break;case 4:i.vertexAttrib4fv(st.location,G);break;default:i.vertexAttrib1fv(st.location,G)}}}}v()}function E(){O();for(let V in n){let q=n[V];for(let k in q){let K=q[k];for(let Q in K){let tt=K[Q];for(let $ in tt)h(tt[$].object),delete tt[$];delete K[Q]}}delete n[V]}}function T(V){if(n[V.id]===void 0)return;let q=n[V.id];for(let k in q){let K=q[k];for(let Q in K){let tt=K[Q];for(let $ in tt)h(tt[$].object),delete tt[$];delete K[Q]}}delete n[V.id]}function g(V){for(let q in n){let k=n[q];for(let K in k){let Q=k[K];if(Q[V.id]===void 0)continue;let tt=Q[V.id];for(let $ in tt)h(tt[$].object),delete tt[$];delete Q[V.id]}}}function M(V){for(let q in n){let k=n[q],K=V.isInstancedMesh===!0?V.id:0,Q=k[K];if(Q!==void 0){for(let tt in Q){let $=Q[tt];for(let at in $)h($[at].object),delete $[at];delete Q[tt]}delete k[K],Object.keys(k).length===0&&delete n[q]}}}function O(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function jg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function t_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Jn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Mn&&g!==vn&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:E,samples:T}}function e_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Tn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,_=i.get(f);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,b=v*4,y=_.clippingState||null;l.value=y,y=h(d,u,b,p);for(let E=0;E!==b;++E)y[E]=e[E];_.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,d){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,d!==!0||m===null){let _=p+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let b=0,y=p;b!==x;++b,y+=4)o.copy(f[b]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Of=256,n_=3,i_=20,id=256,sd=16,s_=3,r_=new F,o_=new Vt,fr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=r_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(o_));let m=new ar(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Of,Ol(t))}_fromTexture(t,e){t.mapping===Di||t.mapping===Zi?this._setSize(t.image.length===0?Of:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vl(t,!1,!1),n=Math.log2(t)-n_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=l_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-s_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(id*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function a_(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${id}u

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
	`)}function l_(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sd}},`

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
	`)}function c_(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function h_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Mo||p===So)if(t.has(u)){let d=t.get(u).texture;return a(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let x=new Io(d.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===Mo||p===So,x=p===Di||p===Zi;if(d||x){let m=e.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new fr(i)),m=d?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return d&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new fr(i)),m=d?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===Mo?u.mapping=Di:p===So&&(u.mapping=Zi),u}function l(u){let p=0,d=6;for(let x=0;x<d;x++)u[x]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function u_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ln("WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let x=r.get(d);x&&(t.remove(x),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function f(d){let x=d.index,m=d.attributes.position,_=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,b=m.count>=65535?tr:js,y=new b(Math.ceil(v/3)*6,1),E=y.array;if(x!==null){let g=x.array;_=x.version;for(let M=0,O=0;M<v;M+=3){let C=g[M+0],V=g[M+1],q=g[M+2];E[O++]=C,E[O++]=V,E[O++]=V,E[O++]=q,E[O++]=q,E[O++]=C}}else{_=m.version;for(let g=0,M=0;g<v;g+=3){let O=g+0,C=g+1,V=g+2;E[M++]=O,E[M++]=C,E[M++]=C,E[M++]=V,E[M++]=V,E[M++]=O}}y.version=_;let T=r.get(d);T&&t.remove(T),r.set(d,y)}function u(d){let x=r.get(d);if(x){let m=d.index;m!==null&&x.version<m.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in s){let x=s[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function d_(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let x=0;for(let m=0;m<p;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function p_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let O=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],b=0;p===!0&&(b=1),d===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*E*4*f),g=new Wr(T,y,E,f);g.type=vn,g.needsUpdate=!0;let M=b*4;for(let C=0;C<f;C++){let V=m[C],q=_[C],k=v[C],K=y*E*4*C;for(let Q=0;Q<V.count;Q++){let tt=Q*M;p===!0&&(s.fromBufferAttribute(V,Q),T[K+tt+0]=s.x,T[K+tt+1]=s.y,T[K+tt+2]=s.z,T[K+tt+3]=0),d===!0&&(s.fromBufferAttribute(q,Q),T[K+tt+4]=s.x,T[K+tt+5]=s.y,T[K+tt+6]=s.z,T[K+tt+7]=0),x===!0&&(s.fromBufferAttribute(k,Q),T[K+tt+8]=s.x,T[K+tt+9]=s.y,T[K+tt+10]=s.z,T[K+tt+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new dt(y,E)},n.set(a,u),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function g_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var __={[mo]:"LINEAR_TONE_MAPPING",[go]:"REINHARD_TONE_MAPPING",[_o]:"CINEON_TONE_MAPPING",[_s]:"ACES_FILMIC_TONE_MAPPING",[vo]:"AGX_TONE_MAPPING",[yo]:"NEUTRAL_TONE_MAPPING",[xo]:"CUSTOM_TONE_MAPPING"};function x_(i,t,e,n,s,r){let o=new Le(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ae;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let f=new rr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ie(h,f),p=new ds(-1,1,1,-1,0,1),d=null,x=null,m=!1,_,v=null,b=[],y=!1,E=performance.now();this.setSize=function(T,g){o.setSize(T,g),a!==null&&a.setSize(T,g),l!==null&&l.setSize(T,g);for(let M=0;M<b.length;M++){let O=b[M];O.setSize&&O.setSize(T,g)}},this.setEffects=function(T){b=T,y=b.length>0&&b[0].isRenderPass===!0;let g=o.width,M=o.height;b.length>0&&a===null&&(a=new Le(g,M,{type:ze,depthBuffer:!1,stencilBuffer:!1}),l=new Le(g,M,{type:ze,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&b.some(C=>C.needsDepthTexture===!0);O!==(o.depthTexture!==null)&&(O===!0&&c===null&&(c=new Pi(g,M),r===!0&&(c.format=pi,c.type=vs)),o.dispose(),o.depthTexture=O?c:null,o.resolveDepthBuffer=O,o.storeMultisampledDepthBuffer=O);for(let C=0;C<b.length;C++){let V=b[C];V.setSize&&V.setSize(g,M),O&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(T,g){if(m||T.toneMapping===di&&b.length===0)return!1;if(v=g,g!==null){let M=g.width,O=g.height;(o.width!==M||o.height!==O)&&this.setSize(M,O)}return y===!1&&T.setRenderTarget(o),_=T.toneMapping,T.toneMapping=di,!0},this.hasRenderPass=function(){return y},this.end=function(T){T.toneMapping=_,m=!0;let g=performance.now(),M=(g-E)/1e3;E=g;let O=o,C=a;for(let V=0;V<b.length;V++){let q=b[V];q.enabled!==!1&&(q.render(T,C,O,M),q.needsSwap!==!1&&(O=C,C=C===a?l:a))}if(d!==T.outputColorSpace||x!==T.toneMapping){d=T.outputColorSpace,x=T.toneMapping,f.defines={},ce.getTransfer(d)===_e&&(f.defines.SRGB_TRANSFER="");let V=__[x];V&&(f.defines[V]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=O.texture,T.setRenderTarget(v),T.render(u,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var rd=new gn,od=new Pi(1,1),ad=new $r(1),ld=new Wr,cd=new La,hd=new Kr,Bf=[],zf=[],Gf=new Float32Array(16),kf=new Float32Array(9),Vf=new Float32Array(4);function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wl(i,t){let e=zf[t];e===void 0&&(e=new Int32Array(t),zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function b_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),Ye(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),Ye(e,n)}}function w_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),Ye(e,n)}}function A_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Xl(i){return i.version===0&&(i.compareFunction=lh,i.needsUpdate=!0),i}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xl(od):r=rd,e.setTexture2D(t||r,s)}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cd,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xl(ad):r=hd,e.setTextureCube(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ld,s)}function B_(i){switch(i){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return T_;case 35676:return w_;case 5124:case 35670:return A_;case 35667:case 35671:return E_;case 35668:case 35672:return C_;case 35669:case 35673:return R_;case 5125:return P_;case 36294:return I_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,t){i.uniform1fv(this.addr,t)}function G_(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function k_(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function H_(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W_(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X_(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q_(i,t){i.uniform1iv(this.addr,t)}function Y_(i,t){i.uniform2iv(this.addr,t)}function Z_(i,t){i.uniform3iv(this.addr,t)}function J_(i,t){i.uniform4iv(this.addr,t)}function K_(i,t){i.uniform1uiv(this.addr,t)}function $_(i,t){i.uniform2uiv(this.addr,t)}function Q_(i,t){i.uniform3uiv(this.addr,t)}function j_(i,t){i.uniform4uiv(this.addr,t)}function tx(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xl(od):o=rd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ex(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cd,r[o])}function nx(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xl(ad):o=hd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ix(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ld,r[o])}function sx(i){switch(i){case 5126:return z_;case 35664:return G_;case 35665:return k_;case 35666:return V_;case 35674:return H_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return J_;case 5125:return K_;case 36294:return $_;case 36295:return Q_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Hf(i,t){i.seq.push(t),i.map[t.id]=t}function rx(i,t,e){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),o=gh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hf(e,c===void 0?new vh(a,i,t):new yh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Mh(a),Hf(e,f)),e=f}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);rx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ox=37297,ax=0;function lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Xf=new Kt;function cx(i){ce._getMatrix(Xf,ce.workingColorSpace,i);let t=`mat3( ${Xf.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+lx(i.getShaderSource(t),a)}else return r}function hx(i,t){let e=cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ux={[mo]:"Linear",[go]:"Reinhard",[_o]:"Cineon",[_s]:"ACESFilmic",[vo]:"AgX",[yo]:"Neutral",[xo]:"Custom"};function fx(i,t){let e=ux[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gl=new F;function dx(){ce.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Po(i){return i!==""}function Yf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(_x,xx)}function xx(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sh(e)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(i){return i.replace(vx,yx)}function yx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Mx={[ps]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function Sx(i){return Mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bx={[Zi]:"ENVMAP_MODE_REFRACTION"};function Tx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wx={[$c]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function Ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ex(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Sx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Tx(e),f=Ax(e),u=px(e),p=mx(r),d=s.createProgram(),x,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Po).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Po).join(`
`),m.length>0&&(m+=`
`)):(x=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),m=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?se.tonemapping_pars_fragment:"",e.toneMapping!==di?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,hx("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),o=Sh(o),o=Yf(o,e),o=Zf(o,e),a=Sh(a),a=Yf(a,e),a=Zf(a,e),o=Jf(o),a=Jf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+x+o,b=_+m+a,y=Wf(s,s.VERTEX_SHADER,v),E=Wf(s,s.FRAGMENT_SHADER,b);s.attachShader(d,y),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function T(C){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(d)||"",q=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(E)||"",K=V.trim(),Q=q.trim(),tt=k.trim(),$=!0,at=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,E);else{let st=qf(s,y,"vertex"),ot=qf(s,E,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+K+`
`+st+`
`+ot)}else K!==""?qt("WebGLProgram: Program Info Log:",K):(Q===""||tt==="")&&(at=!1);at&&(C.diagnostics={runnable:$,programLog:K,vertexShader:{log:Q,prefix:x},fragmentShader:{log:tt,prefix:m}})}s.deleteShader(y),s.deleteShader(E),g=new ur(s,d),M=gx(s,d)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(d,ox)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ax++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=E,this}var Cx=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Th(t),e.set(t,n)),n}},Th=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Rx(i){return i===Ji||i===Eo||i===Co}function Px(i,t,e,n,s,r){let o=new Js,a=new bh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function d(g,M,O,C,V,q){let k=C.fog,K=V.geometry,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,tt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,$=t.get(g.envMap||Q,tt),at=u[g.type],st=n.precision;g.precision!==null&&(st=n.getMaxPrecision(g.precision),st!==g.precision&&qt("WebGLProgram.getParameters:",g.precision,"not supported, using",st,"instead."));let ot=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,G=ot!==void 0?ot.length:0,X=0;K.morphAttributes.position!==void 0&&(X=1),K.morphAttributes.normal!==void 0&&(X=2),K.morphAttributes.color!==void 0&&(X=3);let N,A,P,R;if(at){let Rt=gi[at];N=Rt.vertexShader,A=Rt.fragmentShader}else{N=g.vertexShader,A=g.fragmentShader;let Rt=a.getVertexShaderStage(g),ee=a.getFragmentShaderStage(g);a.update(g,Rt,ee),P=Rt.id,R=ee.id}let z=i.getRenderTarget(),U=i.state.buffers.depth.getReversed(),J=V.isInstancedMesh===!0,L=V.isBatchedMesh===!0,D=!!g.map,H=!!g.matcap,j=!!$,W=j&&$.isPMREMTexture===!0,ct=!!g.aoMap,pt=!!g.lightMap,yt=!!g.bumpMap&&g.wireframe===!1,xt=!!g.normalMap,Gt=!!g.displacementMap,zt=!!g.emissiveMap,oe=!!g.metalnessMap,ue=!!g.roughnessMap,ge=g.anisotropy>0,Z=g.clearcoat>0,Ge=g.diffuseRoughness>0,ae=g.dispersion>0,Me=g.retroreflectivity>0,Mt=g.iridescence>0,De=g.sheen>0,Wt=g.transmission>0,Jt=ge&&!!g.anisotropyMap,I=Z&&!!g.clearcoatMap,S=Z&&!!g.clearcoatNormalMap,et=Z&&!!g.clearcoatRoughnessMap,mt=Ge&&!!g.diffuseRoughnessMap,ft=Mt&&!!g.iridescenceMap,St=Mt&&!!g.iridescenceThicknessMap,Tt=De&&!!g.sheenColorMap,ht=De&&!!g.sheenRoughnessMap,ut=!!g.specularMap,bt=!!g.specularColorMap,Dt=!!g.specularIntensityMap,B=Wt&&!!g.transmissionMap,lt=Wt&&!!g.thicknessMap,gt=!!g.gradientMap,vt=!!g.alphaMap,Et=g.alphaTest>0,Ct=!!g.alphaHash,Xt=!!g.extensions,_t=di;g.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(_t=i.toneMapping);let jt=W?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Bt={shaderID:at,shaderType:g.type,shaderName:g.name,vertexShader:N,fragmentShader:A,defines:g.defines,customVertexShaderID:P,customFragmentShaderID:R,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:st,batching:L,batchingColor:L&&V._colorsTexture!==null,instancing:J,instancingColor:J&&V.instanceColor!==null,instancingMorph:J&&V.morphTexture!==null,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:D,matcap:H,envMap:j,envMapMode:j&&$.mapping,envMapPMREM:W,envMapMaxLod:W?jt.length-1:null,envMapSize:W?jt[0].width:null,aoMap:ct,lightMap:pt,bumpMap:yt,normalMap:xt,displacementMap:Gt,emissiveMap:zt,normalMapObjectSpace:xt&&g.normalMapType===df,normalMapTangentSpace:xt&&g.normalMapType===Fl,packedNormalMap:xt&&g.normalMapType===Fl&&Rx(g.normalMap.format),metalnessMap:oe,roughnessMap:ue,anisotropy:ge,anisotropyMap:Jt,clearcoat:Z,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:et,diffuseRoughness:Ge,diffuseRoughnessMap:mt,dispersion:ae,retroreflection:Me,iridescence:Mt,iridescenceMap:ft,iridescenceThicknessMap:St,sheen:De,sheenColorMap:Tt,sheenRoughnessMap:ht,specularMap:ut,specularColorMap:bt,specularIntensityMap:Dt,transmission:Wt,transmissionMap:B,thicknessMap:lt,gradientMap:gt,opaque:g.transparent===!1&&g.blending===cr&&g.alphaToCoverage===!1,alphaMap:vt,alphaTest:Et,alphaHash:Ct,combine:g.combine,mapUv:D&&p(g.map.channel),aoMapUv:ct&&p(g.aoMap.channel),lightMapUv:pt&&p(g.lightMap.channel),bumpMapUv:yt&&p(g.bumpMap.channel),normalMapUv:xt&&p(g.normalMap.channel),displacementMapUv:Gt&&p(g.displacementMap.channel),emissiveMapUv:zt&&p(g.emissiveMap.channel),metalnessMapUv:oe&&p(g.metalnessMap.channel),roughnessMapUv:ue&&p(g.roughnessMap.channel),anisotropyMapUv:Jt&&p(g.anisotropyMap.channel),clearcoatMapUv:I&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:St&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:ht&&p(g.sheenRoughnessMap.channel),specularMapUv:ut&&p(g.specularMap.channel),specularColorMapUv:bt&&p(g.specularColorMap.channel),specularIntensityMapUv:Dt&&p(g.specularIntensityMap.channel),transmissionMapUv:B&&p(g.transmissionMap.channel),thicknessMapUv:lt&&p(g.thicknessMap.channel),alphaMapUv:vt&&p(g.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(xt||ge),vertexNormals:!!K.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(D||vt),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||K.attributes.normal===void 0&&xt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:U,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:X,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:D&&g.map.isVideoTexture===!0&&ce.getTransfer(g.map.colorSpace)===_e,decodeVideoTextureEmissive:zt&&g.emissiveMap.isVideoTexture===!0&&ce.getTransfer(g.emissiveMap.colorSpace)===_e,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ye,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&g.extensions.multiDraw===!0||L)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function x(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let O in g.defines)M.push(O),M.push(g.defines[O]);return g.isRawShaderMaterial===!1&&(m(M,g),_(M,g)),M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function _(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let M=u[g.type],O;if(M){let C=gi[M];O=$n.clone(C.uniforms)}else O=g.uniforms;return O}function b(g,M){let O=h.get(M);return O!==void 0?++O.usedTimes:(O=new Ex(i,M,g,s),c.push(O),h.set(M,O)),O}function y(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function T(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:T}}function Ix(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,d,x,m,_){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:d,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:_},i[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=d,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=_),t++,v}function l(u,p,d,x,m,_,v){v.reversedDepth===!0&&(m=-m);let b=a(u,p,d,x,m,_);d.transmission>0?n.push(b):d.transparent===!0?s.push(b):e.push(b)}function c(u,p,d,x,m,_){let v=a(u,p,d,x,m,_);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||Lx),n.length>1&&n.sort(p||$f),s.length>1&&s.sort(p||$f)}function f(){for(let u=t,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Dx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Qf,i.set(n,[o])):s>=r.length?(o=new Qf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Vt};break;case"SpotLight":e={position:new F,direction:new F,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fx=0;function Ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){let t=new Nx,e=Ux(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new he,o=new he;function a(c){let h=0,f=0,u=0,p=0,d=0,x=0,m=0,_=0,v=0,b=0,y=0,E=0,T=0,g=0,M=0,O=0;c.sort(Ox);for(let V=0,q=c.length;V<q;V++){let k=c[V],K=k.color,Q=k.intensity,tt=k.distance,$=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ji?$=k.shadow.map.texture:$=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=K.r*Q,f+=K.g*Q,u+=K.b*Q;else if(k.isSunLight){let at=t.get(k);if(at.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let st=k.shadow,ot=e.get(k);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[d]=ot,n.sunShadowMap[d]=$;let G=st.getViewportCount();for(let X=0;X<G;X++)n.sunShadowMatrix[x+X]=st.getMatrix(X),n.sunShadowCascade[x+X]=st._cascadeData[X];x+=G,d++}n.sun[p]=at,p++}else if(k.isDirectionalLight){let at=t.get(k);if(at.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let st=k.shadow,ot=e.get(k);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,n.directionalShadow[m]=ot,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=k.shadow.matrix,E++}n.directional[m]=at,m++}else if(k.isSpotLight){let at=t.get(k);at.position.setFromMatrixPosition(k.matrixWorld),at.color.copy(K).multiplyScalar(Q),at.distance=tt,at.coneCos=Math.cos(k.angle),at.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),at.decay=k.decay,n.spot[v]=at;let st=k.shadow;if(k.map&&(n.spotLightMap[M]=k.map,M++,st.updateMatrices(k),k.castShadow&&O++),n.spotLightMatrix[v]=st.matrix,k.castShadow){let ot=e.get(k);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,n.spotShadow[v]=ot,n.spotShadowMap[v]=$,g++}v++}else if(k.isRectAreaLight){let at=t.get(k);at.color.copy(K).multiplyScalar(Q),at.halfWidth.set(k.width*.5,0,0),at.halfHeight.set(0,k.height*.5,0),n.rectArea[b]=at,b++}else if(k.isPointLight){let at=t.get(k);if(at.color.copy(k.color).multiplyScalar(k.intensity),at.distance=k.distance,at.decay=k.decay,k.castShadow){let st=k.shadow,ot=e.get(k);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,ot.shadowCameraNear=st.camera.near,ot.shadowCameraFar=st.camera.far,n.pointShadow[_]=ot,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=k.shadow.matrix,T++}n.point[_]=at,_++}else if(k.isHemisphereLight){let at=t.get(k);at.skyColor.copy(k.color).multiplyScalar(Q),at.groundColor.copy(k.groundColor).multiplyScalar(Q),n.hemi[y]=at,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==_||C.spotLength!==v||C.rectAreaLength!==b||C.hemiLength!==y||C.numSunShadows!==d||C.numDirectionalShadows!==E||C.numPointShadows!==T||C.numSpotShadows!==g||C.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=_,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-O,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=O,C.sunLength=p,C.directionalLength=m,C.pointLength=_,C.spotLength=v,C.rectAreaLength=b,C.hemiLength=y,C.numSunShadows=d,C.numDirectionalShadows=E,C.numPointShadows=T,C.numSpotShadows=g,C.numSpotMaps=M,n.version=Fx++)}function l(c,h){let f=0,u=0,p=0,d=0,x=0,m=0,_=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(_),f++}else if(y.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),u++}else if(y.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),d++}else if(y.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(_),p++}else if(y.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function jf(i){let t=new Bx(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function zx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jf(i),t.set(s,[a])):r>=o.length?(a=new jf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kx=`uniform sampler2D shadow_pass;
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
}`,Vx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Hx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],td=new he,Ro=new F,_h=new F;function Wx(i,t,e){let n=new Hi,s=new dt,r=new dt,o=new ve,a=new za,l=new Ga,c={},h=e.maxTextureSize,f={[fi]:en,[en]:fi,[ye]:ye},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Gx,fragmentShader:kx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new Ae;d.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ie(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let _=this.type;this.render=function(T,g,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Hu&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let O=i.getRenderTarget(),C=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Li),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let k=_!==this.type;k&&g.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(Q=>Q.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,Q=T.length;K<Q;K++){let tt=T[K],$=tt.shadow;if($===void 0){qt("WebGLShadowMap:",tt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let at=$.getFrameExtents();s.multiply(at),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,$.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=st,$.map===null||k===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===lr){if(tt.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Le(s.x,s.y,{format:Ji,type:ze,minFilter:mn,magFilter:mn,generateMipmaps:!1}),$.map.texture.name=tt.name+".shadowMap",$.map.depthTexture=new Pi(s.x,s.y,vn),$.map.depthTexture.name=tt.name+".shadowMapDepth",$.map.depthTexture.format=ai,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ie,$.map.depthTexture.magFilter=Ie}else tt.isPointLight?($.map=new Io(s.x),$.map.depthTexture=new $r(s.x,Zn)):($.map=new Le(s.x,s.y),$.map.depthTexture=new Pi(s.x,s.y,Zn)),$.map.depthTexture.name=tt.name+".shadowMap",$.map.depthTexture.format=ai,this.type===ps?($.map.depthTexture.compareFunction=st?ah:oh,$.map.depthTexture.minFilter=mn,$.map.depthTexture.magFilter=mn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ie,$.map.depthTexture.magFilter=Ie);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ot=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();tt.isPointLight!==!0&&$.updateMatrices(tt,M);let G=($.camera.layers.mask&4294967294)!==0?$.camera.layers:M.layers;for(let X=0;X<ot;X++){let N=$.getCamera(X);if(tt.isPointLight){let A=$.camera,P=$.matrix,R=tt.distance||A.far;R!==A.far&&(A.far=R,A.updateProjectionMatrix()),Ro.setFromMatrixPosition(tt.matrixWorld),A.position.copy(Ro),_h.copy(A.position),_h.add(Vx[X]),A.up.copy(Hx[X]),A.lookAt(_h),A.updateMatrixWorld(),P.makeTranslation(-Ro.x,-Ro.y,-Ro.z),td.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),$._frustum.setFromProjectionMatrix(td,A.coordinateSystem,A.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,X),i.clear();else{X===0&&(i.setRenderTarget($.map),i.clear());let A=$.getViewport(X);o.set(r.x*A.x,r.y*A.y,r.x*A.z,r.y*A.w),q.viewport(o)}n=$.getFrustum(X),y(g,M,N,tt,G,this.type)}$.isPointLightShadow!==!0&&this.type===lr&&v($,M),$.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(O,C,V)};function v(T,g){let M=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Le(s.x,s.y,{format:Ji,type:ze}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,M,u,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,M,p,x,null)}function b(T,g,M,O){let C=null,V=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(V!==void 0)C=V;else if(C=M.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let q=C.uuid,k=g.uuid,K=c[q];K===void 0&&(K={},c[q]=K);let Q=K[k];Q===void 0&&(Q=C.clone(),K[k]=Q,g.addEventListener("dispose",E)),C=Q}if(C.visible=g.visible,C.wireframe=g.wireframe,O===lr?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:f[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let q=i.properties.get(C);q.light=M}return C}function y(T,g,M,O,C,V){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&V===lr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let K=t.update(T),Q=T.material;if(Array.isArray(Q)){let tt=K.groups;for(let $=0,at=tt.length;$<at;$++){let st=tt[$],ot=Q[st.materialIndex];if(ot&&ot.visible){let G=b(T,ot,O,V);T.onBeforeShadow(i,T,g,M,K,G,st),i.renderBufferDirect(M,null,K,G,T,st),T.onAfterShadow(i,T,g,M,K,G,st)}}}else if(Q.visible){let tt=b(T,Q,O,V);T.onBeforeShadow(i,T,g,M,K,tt,null),i.renderBufferDirect(M,null,K,tt,T,null),T.onAfterShadow(i,T,g,M,K,tt,null)}}let k=T.children;for(let K=0,Q=k.length;K<Q;K++)y(k[K],g,M,O,C,V)}function E(T){T.target.removeEventListener("dispose",E);for(let M in c){let O=c[M],C=T.target.uuid;C in O&&(O[C].dispose(),delete O[C])}}}function Xx(i,t){function e(){let B=!1,lt=new ve,gt=null,vt=new ve(0,0,0,0);return{setMask:function(Et){gt!==Et&&!B&&(i.colorMask(Et,Et,Et,Et),gt=Et)},setLocked:function(Et){B=Et},setClear:function(Et,Ct,Xt,_t,jt){jt===!0&&(Et*=_t,Ct*=_t,Xt*=_t),lt.set(Et,Ct,Xt,_t),vt.equals(lt)===!1&&(i.clearColor(Et,Ct,Xt,_t),vt.copy(lt))},reset:function(){B=!1,gt=null,vt.set(-1,0,0,0)}}}function n(){let B=!1,lt=!1,gt=null,vt=null,Et=null;return{setReversed:function(Ct){if(lt!==Ct){let Xt=t.get("EXT_clip_control");Ct?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),lt=Ct;let _t=Et;Et=null,this.setClear(_t)}},getReversed:function(){return lt},setTest:function(Ct){Ct?U(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(Ct){gt!==Ct&&!B&&(i.depthMask(Ct),gt=Ct)},setFunc:function(Ct){if(lt&&(Ct=bf[Ct]),vt!==Ct){switch(Ct){case ya:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case Sa:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case Ta:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Ct}},setLocked:function(Ct){B=Ct},setClear:function(Ct){Et!==Ct&&(Et=Ct,lt&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){B=!1,gt=null,vt=null,Et=null,lt=!1}}}function s(){let B=!1,lt=null,gt=null,vt=null,Et=null,Ct=null,Xt=null,_t=null,jt=null;return{setTest:function(Bt){B||(Bt?U(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(Bt){lt!==Bt&&!B&&(i.stencilMask(Bt),lt=Bt)},setFunc:function(Bt,Rt,ee){(gt!==Bt||vt!==Rt||Et!==ee)&&(i.stencilFunc(Bt,Rt,ee),gt=Bt,vt=Rt,Et=ee)},setOp:function(Bt,Rt,ee){(Ct!==Bt||Xt!==Rt||_t!==ee)&&(i.stencilOp(Bt,Rt,ee),Ct=Bt,Xt=Rt,_t=ee)},setLocked:function(Bt){B=Bt},setClear:function(Bt){jt!==Bt&&(i.clearStencil(Bt),jt=Bt)},reset:function(){B=!1,lt=null,gt=null,vt=null,Et=null,Ct=null,Xt=null,_t=null,jt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],x=null,m=!1,_=null,v=null,b=null,y=null,E=null,T=null,g=null,M=new Vt(0,0,0),O=0,C=!1,V=null,q=null,k=null,K=null,Q=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,at=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(st)[1]),$=at>=1):st.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),$=at>=2);let ot=null,G={},X=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),A=new ve().fromArray(X),P=new ve().fromArray(N);function R(B,lt,gt,vt){let Et=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(B,Ct),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<gt;Xt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(lt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Ct}let z={};z[i.TEXTURE_2D]=R(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=R(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=R(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=R(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),U(i.DEPTH_TEST),o.setFunc(Xs),xt(!1),Gt(qc),U(i.CULL_FACE),pt(Li);function U(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function J(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function L(B,lt){return B===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===lt&&u[i.READ_FRAMEBUFFER]===lt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,lt),u[i.DRAW_FRAMEBUFFER]=lt,u[i.READ_FRAMEBUFFER]=lt,!0):u[B]===lt?!1:(i.bindFramebuffer(B,lt),u[B]=lt,!0)}function D(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),u[B]||null}function H(B,lt){let gt=d,vt=!1;if(B){gt=p.get(lt),gt===void 0&&(gt=[],p.set(lt,gt));let Et=B.textures;if(gt.length!==Et.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Xt=Et.length;Ct<Xt;Ct++)gt[Ct]=i.COLOR_ATTACHMENT0+Ct;gt.length=Et.length,vt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(gt)}function j(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let W={[gs]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};W[Yu]=i.MIN,W[Zu]=i.MAX;let ct={[Ju]:i.ZERO,[Ku]:i.ONE,[$u]:i.SRC_COLOR,[Jc]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[ef]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[rf]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(B,lt,gt,vt,Et,Ct,Xt,_t,jt,Bt){if(B===Li){m===!0&&(J(i.BLEND),m=!1);return}if(m===!1&&(U(i.BLEND),m=!0),B!==Wu){if(B!==_||Bt!==C){if((v!==gs||E!==gs)&&(i.blendEquation(i.FUNC_ADD),v=gs,E=gs),Bt)switch(B){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",B);break}else switch(B){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",B);break}b=null,y=null,T=null,g=null,M.set(0,0,0),O=0,_=B,C=Bt}return}Et=Et||lt,Ct=Ct||gt,Xt=Xt||vt,(lt!==v||Et!==E)&&(i.blendEquationSeparate(W[lt],W[Et]),v=lt,E=Et),(gt!==b||vt!==y||Ct!==T||Xt!==g)&&(i.blendFuncSeparate(ct[gt],ct[vt],ct[Ct],ct[Xt]),b=gt,y=vt,T=Ct,g=Xt),(_t.equals(M)===!1||jt!==O)&&(i.blendColor(_t.r,_t.g,_t.b,jt),M.copy(_t),O=jt),_=B,C=!1}function yt(B,lt){B.side===ye?J(i.CULL_FACE):U(i.CULL_FACE);let gt=B.side===en;lt&&(gt=!gt),xt(gt),B.blending===cr&&B.transparent===!1?pt(Li):pt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let vt=B.stencilWrite;a.setTest(vt),vt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),oe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(B){V!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),V=B)}function Gt(B){B!==ku?(U(i.CULL_FACE),B!==q&&(B===qc?i.cullFace(i.BACK):B===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),q=B}function zt(B){B!==k&&($&&i.lineWidth(B),k=B)}function oe(B,lt,gt){B?(U(i.POLYGON_OFFSET_FILL),(K!==lt||Q!==gt)&&(K=lt,Q=gt,o.getReversed()&&(lt=-lt,gt=-gt),i.polygonOffset(lt,gt))):J(i.POLYGON_OFFSET_FILL)}function ue(B){B?U(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function ge(B){B===void 0&&(B=i.TEXTURE0+tt-1),ot!==B&&(i.activeTexture(B),ot=B)}function Z(B,lt,gt){gt===void 0&&(ot===null?gt=i.TEXTURE0+tt-1:gt=ot);let vt=G[gt];vt===void 0&&(vt={type:void 0,texture:void 0},G[gt]=vt),(vt.type!==B||vt.texture!==lt)&&(ot!==gt&&(i.activeTexture(gt),ot=gt),i.bindTexture(B,lt||z[B]),vt.type=B,vt.texture=lt)}function Ge(){let B=G[ot];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(B){Ht("WebGLState:",B)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(B){Ht("WebGLState:",B)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(B){Ht("WebGLState:",B)}}function De(){try{i.texSubImage3D(...arguments)}catch(B){Ht("WebGLState:",B)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Ht("WebGLState:",B)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Ht("WebGLState:",B)}}function I(){try{i.texStorage2D(...arguments)}catch(B){Ht("WebGLState:",B)}}function S(){try{i.texStorage3D(...arguments)}catch(B){Ht("WebGLState:",B)}}function et(){try{i.texImage2D(...arguments)}catch(B){Ht("WebGLState:",B)}}function mt(){try{i.texImage3D(...arguments)}catch(B){Ht("WebGLState:",B)}}function ft(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function St(B,lt){f[B]!==lt&&(i.pixelStorei(B,lt),f[B]=lt)}function Tt(B){A.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),A.copy(B))}function ht(B){P.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),P.copy(B))}function ut(B,lt){let gt=c.get(lt);gt===void 0&&(gt=new WeakMap,c.set(lt,gt));let vt=gt.get(B);vt===void 0&&(vt=i.getUniformBlockIndex(lt,B.name),i.uniformBlockBinding(lt,vt,vt),gt.set(B,vt))}function bt(B,lt,gt){let Et=c.get(lt).get(B);l[Et]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,gt),l[Et]=gt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ot=null,G={},u={},l={},p=new WeakMap,d=[],x=null,m=!1,_=null,v=null,b=null,y=null,E=null,T=null,g=null,M=new Vt(0,0,0),O=0,C=!1,V=null,q=null,k=null,K=null,Q=null,A.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:U,disable:J,bindFramebuffer:L,getBoundFramebuffer:D,drawBuffers:H,useProgram:j,setBlending:pt,setMaterial:yt,setFlipSided:xt,setCullFace:Gt,setLineWidth:zt,setPolygonOffset:oe,setScissorTest:ue,activeTexture:ge,bindTexture:Z,unbindTexture:Ge,compressedTexImage2D:ae,compressedTexImage3D:Me,texImage2D:et,texImage3D:mt,pixelStorei:St,getParameter:ft,updateUBOMapping:ut,uniformBlockBinding:bt,texStorage2D:I,texStorage3D:S,texSubImage2D:Mt,texSubImage3D:De,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Jt,scissor:Tt,viewport:ht,reset:Dt}}function qx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,x=new FinalizationRegistry(I=>d.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,S){return m?new OffscreenCanvas(I,S):Vr("canvas")}function v(I,S,et){let mt=1,ft=Jt(I);if((ft.width>et||ft.height>et)&&(mt=et/Math.max(ft.width,ft.height)),mt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let St=Math.floor(mt*ft.width),Tt=Math.floor(mt*ft.height);u===void 0&&(u=_(St,Tt));let ht=S?_(St,Tt):u;return ht.width=St,ht.height=Tt,ht.getContext("2d").drawImage(I,0,0,St,Tt),qt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+St+"x"+Tt+")."),ht}else return"data"in I&&qt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),I;return I}function b(I){return I.type===vn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,S,et,mt,ft,St=!1){if(I!==null){if(i[I]!==void 0)return i[I];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Tt;mt&&(Tt=t.get("EXT_texture_norm16"),Tt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=S;if(S===i.RED&&(et===i.FLOAT&&(ht=i.R32F),et===i.HALF_FLOAT&&(ht=i.R16F),et===i.UNSIGNED_BYTE&&(ht=i.R8),et===i.UNSIGNED_SHORT&&Tt&&(ht=Tt.R16_EXT),et===i.SHORT&&Tt&&(ht=Tt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(ht=i.R8UI),et===i.UNSIGNED_SHORT&&(ht=i.R16UI),et===i.UNSIGNED_INT&&(ht=i.R32UI),et===i.BYTE&&(ht=i.R8I),et===i.SHORT&&(ht=i.R16I),et===i.INT&&(ht=i.R32I)),S===i.RG&&(et===i.FLOAT&&(ht=i.RG32F),et===i.HALF_FLOAT&&(ht=i.RG16F),et===i.UNSIGNED_BYTE&&(ht=i.RG8),et===i.UNSIGNED_SHORT&&Tt&&(ht=Tt.RG16_EXT),et===i.SHORT&&Tt&&(ht=Tt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(ht=i.RG8UI),et===i.UNSIGNED_SHORT&&(ht=i.RG16UI),et===i.UNSIGNED_INT&&(ht=i.RG32UI),et===i.BYTE&&(ht=i.RG8I),et===i.SHORT&&(ht=i.RG16I),et===i.INT&&(ht=i.RG32I)),S===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),et===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),et===i.UNSIGNED_INT&&(ht=i.RGB32UI),et===i.BYTE&&(ht=i.RGB8I),et===i.SHORT&&(ht=i.RGB16I),et===i.INT&&(ht=i.RGB32I)),S===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),et===i.UNSIGNED_INT&&(ht=i.RGBA32UI),et===i.BYTE&&(ht=i.RGBA8I),et===i.SHORT&&(ht=i.RGBA16I),et===i.INT&&(ht=i.RGBA32I)),S===i.RGB&&(et===i.UNSIGNED_SHORT&&Tt&&(ht=Tt.RGB16_EXT),et===i.SHORT&&Tt&&(ht=Tt.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),S===i.RGBA){let ut=St?kr:ce.getTransfer(ft);et===i.FLOAT&&(ht=i.RGBA32F),et===i.HALF_FLOAT&&(ht=i.RGBA16F),et===i.UNSIGNED_BYTE&&(ht=ut===_e?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&Tt&&(ht=Tt.RGBA16_EXT),et===i.SHORT&&Tt&&(ht=Tt.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function g(I,S){let et;return I?S===null||S===Zn||S===vs?et=i.DEPTH24_STENCIL8:S===vn?et=i.DEPTH32F_STENCIL8:S===hr&&(et=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zn||S===vs?et=i.DEPTH_COMPONENT24:S===vn?et=i.DEPTH_COMPONENT32F:S===hr&&(et=i.DEPTH_COMPONENT16),et}function M(I,S){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ie&&I.minFilter!==mn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function O(I){let S=new WeakRef(I);n.get(I).__ref=S,d.add(S),x.register(I,S,S)}function C(I){let S=n.get(I).__ref;S!==void 0&&(d.delete(S),x.unregister(S))}function V(I){k(I.target)}function q(I){K(I.target)}function k(I){I.removeEventListener("dispose",V),C(I),tt(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function K(I){I.removeEventListener("dispose",q),C(I),at(I)}function Q(){for(let I of d){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?K(S):k(S))}d.clear(),f.clear()}function tt(I){let S=n.get(I);if(S.__webglInit===void 0)return;let et=I.source,mt=p.get(et);if(mt){let ft=mt[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&$(I),Object.keys(mt).length===0&&p.delete(et)}n.remove(I)}function $(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let et=I.source,mt=p.get(et);delete mt[S.__cacheKey],o.memory.textures--}function at(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let et=I.depthTexture;if(et&&et.renderTarget===I&&k(et),I.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(S.__webglFramebuffer[ft]))for(let St=0;St<S.__webglFramebuffer[ft].length;St++)i.deleteFramebuffer(S.__webglFramebuffer[ft][St]);else i.deleteFramebuffer(S.__webglFramebuffer[ft]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ft])}else{if(Array.isArray(S.__webglFramebuffer))for(let ft=0;ft<S.__webglFramebuffer.length;ft++)i.deleteFramebuffer(S.__webglFramebuffer[ft]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ft=0;ft<S.__webglColorRenderbuffer.length;ft++)S.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ft]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let mt=I.textures;for(let ft=0,St=mt.length;ft<St;ft++){let Tt=n.get(mt[ft]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(mt[ft])}n.remove(I)}let st=0;function ot(){st=0}function G(){return st}function X(I){st=I}function N(){let I=st;return I>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,I}function A(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function P(I,S){let et=n.get(I);if(I.isVideoTexture&&De(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&et.__version!==I.version){let mt=I.image;if(mt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(et,I,S);return}}else I.isExternalTexture&&(et.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+S)}function R(I,S){let et=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&et.__version!==I.version){pt(et,I,S);return}else I.isExternalTexture&&(et.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+S)}function z(I,S){let et=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&et.__version!==I.version){pt(et,I,S);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+S)}function U(I,S){let et=n.get(I);if(I.version>0&&et.__version!==I.version){yt(et,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+S)}let J={[ki]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},L={[Ie]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[jc]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[uf]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},D={[mf]:i.NEVER,[lh]:i.ALWAYS,[gf]:i.LESS,[oh]:i.LEQUAL,[_f]:i.EQUAL,[ah]:i.GEQUAL,[xf]:i.GREATER,[vf]:i.NOTEQUAL};function H(I,S){let et=S.magFilter,mt=S.minFilter;if(S.type===vn&&S.format!==ai&&S.format!==pi&&t.has("OES_texture_float_linear")===!1&&((et!==Ie||mt!==Ie&&mt!==Qa)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=Ie,mt=mt!==Ie&&mt!==mn&&S.mipmaps.length>0?Qa:Ie),i.texParameteri(I,i.TEXTURE_WRAP_S,J[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,J[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,J[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,L[et]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,L[mt]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,D[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ie||S.minFilter!==jc&&S.minFilter!==xs||S.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function j(I,S){let et=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",V),O(S));let mt=S.source,ft=p.get(mt);ft===void 0&&(ft={},p.set(mt,ft));let St=A(S);if(St!==I.__cacheKey){ft[St]===void 0&&(ft[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,et=!0),ft[St].usedTimes++;let Tt=ft[I.__cacheKey];Tt!==void 0&&(ft[I.__cacheKey].usedTimes--,Tt.usedTimes===0&&$(S)),I.__cacheKey=St,I.__webglTexture=ft[St].texture}return et}function W(I,S,et){return Math.floor(Math.floor(I/et)/S)}function ct(I,S,et,mt){let St=I.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,et,mt,S.data);else{St.sort((Dt,B)=>Dt.start-B.start);let Tt=0;for(let Dt=1;Dt<St.length;Dt++){let B=St[Tt],lt=St[Dt],gt=B.start+B.count,vt=W(lt.start,S.width,4),Et=W(B.start,S.width,4);lt.start<=gt+1&&vt===Et&&W(lt.start+lt.count-1,S.width,4)===vt?B.count=Math.max(B.count,lt.start+lt.count-B.start):(++Tt,St[Tt]=lt)}St.length=Tt+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Dt=0,B=St.length;Dt<B;Dt++){let lt=St[Dt],gt=Math.floor(lt.start/4),vt=Math.ceil(lt.count/4),Et=gt%S.width,Ct=Math.floor(gt/S.width),Xt=vt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,Et,Ct,Xt,_t,et,mt,S.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function pt(I,S,et){let mt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(mt=i.TEXTURE_3D);let ft=j(I,S),St=S.source;e.bindTexture(mt,I.__webglTexture,i.TEXTURE0+et);let Tt=n.get(St);if(St.version!==Tt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let _t=ce.getPrimaries(ce.workingColorSpace),jt=S.colorSpace===Kn?null:ce.getPrimaries(S.colorSpace),Bt=S.colorSpace===Kn||_t===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ut=v(S.image,!1,s.maxTextureSize);ut=Wt(S,ut);let bt=r.convert(S.format,S.colorSpace),Dt=r.convert(S.type),B=T(S.internalFormat,bt,Dt,S.normalized,S.colorSpace,S.isVideoTexture);H(mt,S);let lt,gt=S.mipmaps,vt=S.isVideoTexture!==!0,Et=Tt.__version===void 0||ft===!0,Ct=St.dataReady,Xt=M(S,ut);if(S.isDepthTexture)B=g(S.format===pi,S.type),Et&&(vt?e.texStorage2D(i.TEXTURE_2D,1,B,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,B,ut.width,ut.height,0,bt,Dt,null));else if(S.isDataTexture)if(gt.length>0){vt&&Et&&e.texStorage2D(i.TEXTURE_2D,Xt,B,gt[0].width,gt[0].height);for(let _t=0,jt=gt.length;_t<jt;_t++)lt=gt[_t],vt?Ct&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,lt.width,lt.height,bt,Dt,lt.data):e.texImage2D(i.TEXTURE_2D,_t,B,lt.width,lt.height,0,bt,Dt,lt.data);S.generateMipmaps=!1}else vt?(Et&&e.texStorage2D(i.TEXTURE_2D,Xt,B,ut.width,ut.height),Ct&&ct(S,ut,bt,Dt)):e.texImage2D(i.TEXTURE_2D,0,B,ut.width,ut.height,0,bt,Dt,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){vt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,B,gt[0].width,gt[0].height,ut.depth);for(let _t=0,jt=gt.length;_t<jt;_t++)if(lt=gt[_t],S.format!==Jn)if(bt!==null)if(vt){if(Ct)if(S.layerUpdates.size>0){let Bt=mh(lt.width,lt.height,S.format,S.type);for(let Rt of S.layerUpdates){let ee=lt.data.subarray(Rt*Bt/lt.data.BYTES_PER_ELEMENT,(Rt+1)*Bt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Rt,lt.width,lt.height,1,bt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,lt.width,lt.height,ut.depth,bt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,B,lt.width,lt.height,ut.depth,0,lt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,lt.width,lt.height,ut.depth,bt,Dt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,B,lt.width,lt.height,ut.depth,0,bt,Dt,lt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{vt&&Et&&e.texStorage2D(i.TEXTURE_2D,Xt,B,gt[0].width,gt[0].height);for(let _t=0,jt=gt.length;_t<jt;_t++)lt=gt[_t],S.format!==Jn?bt!==null?vt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,lt.width,lt.height,bt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,B,lt.width,lt.height,0,lt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Ct&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,lt.width,lt.height,bt,Dt,lt.data):e.texImage2D(i.TEXTURE_2D,_t,B,lt.width,lt.height,0,bt,Dt,lt.data)}else if(S.isDataArrayTexture)if(vt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,B,ut.width,ut.height,ut.depth),Ct)if(S.layerUpdates.size>0){let _t=mh(ut.width,ut.height,S.format,S.type);for(let jt of S.layerUpdates){let Bt=ut.data.subarray(jt*_t/ut.data.BYTES_PER_ELEMENT,(jt+1)*_t/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,ut.width,ut.height,1,bt,Dt,Bt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,bt,Dt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,ut.width,ut.height,ut.depth,0,bt,Dt,ut.data);else if(S.isData3DTexture)vt?(Et&&e.texStorage3D(i.TEXTURE_3D,Xt,B,ut.width,ut.height,ut.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,bt,Dt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,B,ut.width,ut.height,ut.depth,0,bt,Dt,ut.data);else if(S.isFramebufferTexture){if(Et)if(vt)e.texStorage2D(i.TEXTURE_2D,Xt,B,ut.width,ut.height);else{let _t=ut.width,jt=ut.height;for(let Bt=0;Bt<Xt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,B,_t,jt,0,bt,Dt,null),_t>>=1,jt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==_t){_t.appendChild(ut),f.add(S),_t.onpaint=ee=>{let ke=ee.changedElements;for(let zn of f)ke.includes(zn.image)&&(zn.needsUpdate=!0)},_t.requestPaint();return}let jt;try{jt=_t.getElementImageDefaultSize(ut)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;_t.requestPaint();return}let Bt=Math.ceil(jt.width),Rt=Math.ceil(jt.height);if(Bt===0||Rt===0)return;(Et||I.__width!==Bt||I.__height!==Rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Rt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Bt,I.__height=Rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ut,{width:Bt,height:Rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(vt&&Et){let _t=Jt(gt[0]);e.texStorage2D(i.TEXTURE_2D,Xt,B,_t.width,_t.height)}for(let _t=0,jt=gt.length;_t<jt;_t++)lt=gt[_t],vt?Ct&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,bt,Dt,lt):e.texImage2D(i.TEXTURE_2D,_t,B,bt,Dt,lt);S.generateMipmaps=!1}else if(vt){if(Et){let _t=Jt(ut);e.texStorage2D(i.TEXTURE_2D,Xt,B,_t.width,_t.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Dt,ut)}else e.texImage2D(i.TEXTURE_2D,0,B,bt,Dt,ut);b(S)&&S.mipmapsAutoUpdate===!0&&y(mt),Tt.__version=St.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function yt(I,S,et){if(S.image.length!==6)return;let mt=j(I,S),ft=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+et);let St=n.get(ft);if(ft.version!==St.__version||mt===!0){e.activeTexture(i.TEXTURE0+et);let Tt=ce.getPrimaries(ce.workingColorSpace),ht=S.colorSpace===Kn?null:ce.getPrimaries(S.colorSpace),ut=S.colorSpace===Kn||Tt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let bt=S.isCompressedTexture||S.image[0].isCompressedTexture,Dt=S.image[0]&&S.image[0].isDataTexture,B=[];for(let Rt=0;Rt<6;Rt++)!bt&&!Dt?B[Rt]=v(S.image[Rt],!0,s.maxCubemapSize):B[Rt]=Dt?S.image[Rt].image:S.image[Rt],B[Rt]=Wt(S,B[Rt]);let lt=B[0],gt=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),Et=T(S.internalFormat,gt,vt,S.normalized,S.colorSpace),Ct=S.isVideoTexture!==!0,Xt=St.__version===void 0||mt===!0,_t=ft.dataReady,jt=M(S,lt);H(i.TEXTURE_CUBE_MAP,S);let Bt;if(S.isDepthTexture){if(Et=g(S.format===pi,S.type),Xt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,lt.width,lt.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,lt.width,lt.height,0,gt,vt,null)}else if(bt){Ct&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Et,lt.width,lt.height);for(let Rt=0;Rt<6;Rt++){Bt=B[Rt].mipmaps;for(let ee=0;ee<Bt.length;ee++){let ke=Bt[ee];S.format!==Jn?gt!==null?Ct?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee,0,0,ke.width,ke.height,gt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee,Et,ke.width,ke.height,0,ke.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee,0,0,ke.width,ke.height,gt,vt,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee,Et,ke.width,ke.height,0,gt,vt,ke.data)}}}else{if(Bt=S.mipmaps,Ct&&Xt){Bt.length>0&&jt++;let Rt=Jt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,Et,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Dt){Ct?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,B[Rt].width,B[Rt].height,gt,vt,B[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,B[Rt].width,B[Rt].height,0,gt,vt,B[Rt].data);for(let ee=0;ee<Bt.length;ee++){let zn=Bt[ee].image[Rt].image;Ct?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee+1,0,0,zn.width,zn.height,gt,vt,zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee+1,Et,zn.width,zn.height,0,gt,vt,zn.data)}}else{Ct?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,gt,vt,B[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,gt,vt,B[Rt]);for(let ee=0;ee<Bt.length;ee++){let ke=Bt[ee];Ct?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee+1,0,0,gt,vt,ke.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee+1,Et,gt,vt,ke.image[Rt])}}}b(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),St.__version=ft.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function xt(I,S,et,mt,ft,St){let Tt=r.convert(et.format,et.colorSpace),ht=r.convert(et.type),ut=T(et.internalFormat,Tt,ht,et.normalized,et.colorSpace),bt=n.get(S),Dt=n.get(et);if(Dt.__renderTarget=S,!bt.__hasExternalTextures){let B=Math.max(1,S.width>>St),lt=Math.max(1,S.height>>St);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,St,ut,B,lt,S.depth,0,Tt,ht,null):e.texImage2D(ft,St,ut,B,lt,0,Tt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Mt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ft,Dt.__webglTexture,0,Me(S)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ft,Dt.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(I,S,et){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let mt=S.depthTexture,ft=mt&&mt.isDepthTexture?mt.type:null,St=g(S.stencilBuffer,ft),Tt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(S),St,S.width,S.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(S),St,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,St,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,I)}else{let mt=S.textures;for(let ft=0;ft<mt.length;ft++){let St=mt[ft],Tt=r.convert(St.format,St.colorSpace),ht=r.convert(St.type),ut=T(St.internalFormat,Tt,ht,St.normalized,St.colorSpace);Mt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(S),ut,S.width,S.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(S),ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ut,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(I,S,et){let mt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(S.depthTexture);ft.__renderTarget=S;let St=mt?S.depthTexture.image[0]:S.depthTexture.image;(!ft.__webglTexture||St.width!==S.width||St.height!==S.height)&&(St.width=S.width,St.height=S.height,S.depthTexture.needsUpdate=!0),mt?U(S.depthTexture,0):P(S.depthTexture,0);let Tt=ft.__webglTexture,ht=Me(S),ut=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,bt=S.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ai)Mt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,ut,Tt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,bt,ut,Tt,0);else if(S.depthTexture.format===pi)Mt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,ut,Tt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,bt,ut,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(I){let S=n.get(I),et=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let mt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),mt){let ft=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,mt.removeEventListener("dispose",ft)};mt.addEventListener("dispose",ft),S.__depthDisposeCallback=ft}S.__boundDepthTexture=mt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(et)for(let mt=0;mt<6;mt++)zt(S.__webglFramebuffer[mt],I,mt);else I.texture.mipmaps.length>0?zt(S.__webglFramebuffer[0],I,0):zt(S.__webglFramebuffer,I,0);else if(et){S.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[mt]),S.__webglDepthbuffer[mt]===void 0)S.__webglDepthbuffer[mt]=i.createRenderbuffer(),Gt(S.__webglDepthbuffer[mt],I,!1);else{let ft=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=S.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,St)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Gt(S.__webglDepthbuffer,I,!1);else{let ft=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(I,S,et){let mt=n.get(I);S!==void 0&&xt(mt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&oe(I)}function ge(I){let S=I.texture,et=n.get(I),mt=n.get(S);I.addEventListener("dispose",q),O(I);let ft=I.textures,St=I.isWebGLCubeRenderTarget===!0,Tt=ft.length>1;if(Tt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=S.version,o.memory.textures++),St){et.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps.length>0){et.__webglFramebuffer[ht]=[];for(let ut=0;ut<S.mipmaps.length;ut++)et.__webglFramebuffer[ht][ut]=i.createFramebuffer()}else et.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(S.mipmaps.length>0){et.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)et.__webglFramebuffer[ht]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ht=0,ut=ft.length;ht<ut;ht++){let bt=n.get(ft[ht]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Mt(I)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ht=0;ht<ft.length;ht++){let ut=ft[ht];et.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[ht]);let bt=r.convert(ut.format,ut.colorSpace),Dt=r.convert(ut.type),B=T(ut.internalFormat,bt,Dt,ut.normalized,ut.colorSpace,I.isXRRenderTarget===!0),lt=Me(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,B,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,et.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(et.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),H(i.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)xt(et.__webglFramebuffer[ht][ut],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ut);else xt(et.__webglFramebuffer[ht],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);b(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let ht=0,ut=ft.length;ht<ut;ht++){let bt=ft[ht],Dt=n.get(bt),B=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(B=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Dt.__webglTexture),H(B,bt),xt(et.__webglFramebuffer,I,bt,i.COLOR_ATTACHMENT0+ht,B,0),b(bt)&&y(B)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,mt.__webglTexture),H(ht,S),S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)xt(et.__webglFramebuffer[ut],I,S,i.COLOR_ATTACHMENT0,ht,ut);else xt(et.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,ht,0);b(S)?y(ht):S.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&oe(I)}function Z(I){let S=I.textures;for(let et=0,mt=S.length;et<mt;et++){let ft=S[et];if(b(ft)&&ft.mipmapsAutoUpdate===!0){let St=E(I),Tt=n.get(ft).__webglTexture;e.bindTexture(St,Tt),y(St),e.unbindTexture()}}}let Ge=[];function ae(I){if(I.samples>0){if(Mt(I)===!1){let S=I.textures,et=I.width,mt=I.height,ft=i.COLOR_BUFFER_BIT,St=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(I),ht=S.length>1;if(ht)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Dt=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,et,mt,0,0,et,mt,ft,i.NEAREST),l===!0&&(Ge.length=0,Ge.push(i.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ge.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Dt=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Me(I){return Math.min(s.maxSamples,I.samples)}function Mt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Wt(I,S){let et=I.colorSpace,mt=I.format,ft=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||et!==Gr&&et!==Kn&&(ce.getTransfer(et)===_e?(mt!==Jn||ft!==Mn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",et)),S}function Jt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=ot,this.getTextureUnits=G,this.setTextureUnits=X,this.setTexture2D=P,this.setTexture2DArray=R,this.setTexture3D=z,this.setTextureCube=U,this.rebindTextures=ue,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Mt,this.dispose=Q}function Yx(i,t){function e(n,s=Kn){let r,o=ce.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===ze)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===Jn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===nl)return i.RED;if(n===il)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===bo||n===To||n===wo||n===Ao)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===al||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===Eo||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===_l||n===xl||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===Tl||n===wl||n===Al||n===El||n===Cl||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Il||n===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Nl||n===Co||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:Zx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,d=null,x=typeof XRWebGLBinding<"u",m=new wh,_={},v=e.getContextAttributes(),b=null,y=null,E=[],T=[],g=new dt,M=null,O=null,C=new ln;C.viewport=new ve;let V=new ln;V.viewport=new ve;let q=[C,V],k=new $a,K=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let P=E[A];return P===void 0&&(P=new Ks,E[A]=P),P.getTargetRaySpace()},this.getControllerGrip=function(A){let P=E[A];return P===void 0&&(P=new Ks,E[A]=P),P.getGripSpace()},this.getHand=function(A){let P=E[A];return P===void 0&&(P=new Ks,E[A]=P),P.getHandSpace()};function tt(A){let P=T.indexOf(A.inputSource);if(P===-1)return;let R=E[P];R!==void 0&&(R.update(A.inputSource,A.frame,c||o),R.dispatchEvent({type:A.type,data:A.inputSource}))}function $(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",at);for(let A=0;A<E.length;A++){let P=T[A];P!==null&&(T[A]=null,E[A].disconnect(P))}K=null,Q=null,m.reset();for(let A in _)delete _[A];if(t.setRenderTarget(b),p=null,u=null,f=null,s=null,y=null,N.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),O!==null){let A=O.camera;A.fov=O.fov,A.zoom=O.zoom,A.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",$),s.addEventListener("inputsourceschange",at),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let R=null,z=null,U=null;v.depth&&(U=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,R=v.stencil?pi:ai,z=v.stencil?vs:Zn);let J={colorFormat:e.RGBA8,depthFormat:U,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(J),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Le(u.textureWidth,u.textureHeight,{format:Jn,type:Mn,depthTexture:new Pi(u.textureWidth,u.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,R),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let R={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,R),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Le(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),N.setContext(s),N.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(A){for(let P=0;P<A.removed.length;P++){let R=A.removed[P],z=T.indexOf(R);z>=0&&(T[z]=null,E[z].disconnect(R))}for(let P=0;P<A.added.length;P++){let R=A.added[P],z=T.indexOf(R);if(z===-1){for(let J=0;J<E.length;J++)if(J>=T.length){T.push(R),z=J;break}else if(T[J]===null){T[J]=R,z=J;break}if(z===-1)break}let U=E[z];U&&U.connect(R)}}function st(A,P){P===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(P.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let P=A.near,R=A.far;m.texture!==null&&(m.depthNear>0&&(P=m.depthNear),m.depthFar>0&&(R=m.depthFar)),k.near=V.near=C.near=P,k.far=V.far=C.far=R,(K!==k.near||Q!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),K=k.near,Q=k.far),k.layers.mask=A.layers.mask|6,C.layers.mask=k.layers.mask&-5,V.layers.mask=k.layers.mask&-3;let z=A.parent,U=k.cameras;st(k,z);for(let J=0;J<U.length;J++)st(U[J],z);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),O===null&&A.isPerspectiveCamera&&(O={camera:A,fov:A.fov,zoom:A.zoom}),ot(A,k,z)};function ot(A,P,R){R===null?A.matrix.copy(P.matrixWorld):(A.matrix.copy(R.matrixWorld),A.matrix.invert(),A.matrix.multiply(P.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(P.projectionMatrix),A.projectionMatrixInverse.copy(P.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Ra*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(A){l=A,u!==null&&(u.fixedFoveation=A),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=A)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(A){return _[A]};let G=null;function X(A,P){if(h=P.getViewerPose(c||o),d=P,h!==null){let R=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let z=!1;R.length!==k.cameras.length&&(k.cameras.length=0,z=!0);for(let D=0;D<R.length;D++){let H=R[D],j=null;if(p!==null)j=p.getViewport(H);else{let ct=f.getViewSubImage(u,H);j=ct.viewport,D===0&&(t.setRenderTargetTextures(y,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(y))}let W=q[D];W===void 0&&(W=new ln,W.layers.enable(D),W.viewport=new ve,q[D]=W),W.matrix.fromArray(H.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(H.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(j.x,j.y,j.width,j.height),D===0&&(k.matrix.copy(W.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),z===!0&&k.cameras.push(W)}let U=s.enabledFeatures;if(U&&U.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let D=f.getDepthInformation(R[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(U&&U.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let D=0;D<R.length;D++){let H=R[D].camera;if(H){let j=_[H];j||(j=new Qr,_[H]=j);let W=f.getCameraImage(H);j.sourceTexture=W}}}}for(let R=0;R<E.length;R++){let z=T[R],U=E[R];z!==null&&U!==void 0&&U.update(z,P,c||o)}G&&G(A,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),d=null}let N=new ed;N.setAnimationLoop(X),this.setAnimationLoop=function(A){G=A},this.dispose=function(){}}},Kx=new he,ud=new Kt;ud.set(-1,0,0,0,1,0,0,0,1);function $x(i,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,fh(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,v,b,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),f(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),u(m,_),_.isMeshPhysicalMaterial&&p(m,_,y)):_.isMeshMatcapMaterial?(r(m,_),d(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),x(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,v,b):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===en&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===en&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=t.get(_),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ud),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,b){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=b*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function f(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function p(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===en&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,_){_.matcap&&(m.matcap.value=_.matcap)}function x(m,_){let v=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},r={};function o(v,b){let y=b.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,b){let y=s[v.id];y===void 0&&(d(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(v,E);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let b=i.createBuffer(),y=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],y=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,g=y.length;T<g;T++){let M=y[T];if(Array.isArray(M))for(let O=0,C=M.length;O<C;O++)h(M[O],T,O,E);else h(M,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,y,E){if(u(v,b,y,E)===!0){let T=v.__offset,g=v.value;if(Array.isArray(g)){let M=0;for(let O=0;O<g.length;O++){let C=g[O],V=x(C,!0);f(C,v.__data,M),M+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function f(v,b,y){typeof v=="number"||typeof v=="boolean"?b[y]=v:v.isMatrix3?(b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-y),y):v.toArray(b,y)}function u(v,b,y,E){let T=v.value,g=b+"_"+y;if(Array.isArray(T)){E[g]===void 0&&(E[g]=[]);let M=E[g],O=!1;for(let C=0;C<T.length;C++)p(T[C],M,C)===!0&&(O=!0);return O}return p(T,E,g)}function p(v,b,y){if(b[y]===void 0)return typeof v=="number"||typeof v=="boolean"?b[y]=v:ArrayBuffer.isView(v)?b[y]=v.slice():b[y]=v.clone(),!0;{let E=b[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function d(v){let b=v.uniforms,y=0,E=16;for(let g=0,M=b.length;g<M;g++){let O=Array.isArray(b[g])?b[g]:[b[g]];for(let C=0,V=O.length;C<V;C++){let q=O[C],k=Array.isArray(q.value)?q.value:[q.value],K=Array.isArray(b[g])||Array.isArray(q.value),Q=y;for(let $=0,at=k.length;$<at;$++){let st=k[$],ot=x(st,K),G=y%E,X=G%ot.boundary,N=G+X;y+=X,N!==0&&E-N<ot.storage&&(y+=E-N),$===0&&(Q=y),y+=ot.storage}let tt=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new tt((y-Q)/Float32Array.BYTES_PER_ELEMENT),q.__offset=Q}}let T=y%E;return T>0&&(y+=E-T),v.__size=y,v.__cache={},this}function x(v,b){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let b=v.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function _(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:_}}var jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function tv(){return mi===null&&(mi=new Zr(jx,16,16,Ji,ze),mi.name="DFG_LUT",mi.minFilter=mn,mi.magFilter=mn,mi.wrapS=ri,mi.wrapT=ri,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Hl=class{constructor(t={}){let{canvas:e=yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Mn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=p,m=new Set([rl,sl,il]),_=new Set([Mn,Zn,hr,vs,tl,el]),v=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,g=[],M=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,V=!1,q=null,k=null,K=null,Q=null;this._outputColorSpace=We;let tt=0,$=0,at=null,st=-1,ot=null,G=new ve,X=new ve,N=null,A=new Vt(0),P=0,R=e.width,z=e.height,U=1,J=null,L=null,D=new ve(0,0,R,z),H=new ve(0,0,R,z),j=!1,W=new Hi,ct=new Da,pt=!1,yt=!1,xt=new he,Gt=new F,zt=new ve,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ge(){return at===null?U:1}let Z=n;function Ge(w,Y){return e.getContext(w,Y)}let ae,Me,Mt,De,Wt,Jt,I,S,et,mt,ft,St,Tt,ht,ut,bt,Dt,B,lt,gt,vt,Et,Ct;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),Z===null){let Y="webgl2";if(Z=Ge(Y,w),Z===null)throw Ge(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(w){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Ht("WebGLRenderer: "+w.message),w}function Xt(){ae=new u_(Z),ae.init(),vt=new Yx(Z,ae),Me=new t_(Z,ae,t,vt),Mt=new Xx(Z,ae),Me.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),k=Z.createFramebuffer(),K=Z.createFramebuffer(),Q=Z.createFramebuffer(),De=new p_(Z),Wt=new Ix,Jt=new qx(Z,ae,Mt,Wt,Me,vt,De),I=new h_(C),S=new d0(Z),Et=new Qg(Z,S),et=new f_(Z,S,De,Et),mt=new g_(Z,et,S,Et,De),B=new m_(Z,Me,Jt),ut=new e_(Wt),ft=new Px(C,I,ae,Me,Et,ut),St=new $x(C,Wt),Tt=new Dx,ht=new zx(ae),Dt=new $g(C,I,Mt,mt,d,l),bt=new Wx(C,mt,Me),Ct=new Qx(Z,De,Me,Mt),lt=new jg(Z,ae,De),gt=new d_(Z,ae,De),De.programs=ft.programs,C.capabilities=Me,C.extensions=ae,C.properties=Wt,C.renderLists=Tt,C.shadowMap=bt,C.state=Mt,C.info=De}x!==Mn&&(O=new x_(x,e.width,e.height,a,s,r));let _t=new Ah(C,Z);this.xr=_t,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(w){w===void 0||w===U||(U=w,this.setSize(R,z,!1))},this.getSize=function(w){return w.set(R,z)},this.setSize=function(w,Y,rt=!0){if(_t.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}R=w,z=Y,e.width=Math.floor(w*U),e.height=Math.floor(Y*U),rt===!0&&(e.style.width=w+"px",e.style.height=Y+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,w,Y)},this.getDrawingBufferSize=function(w){return w.set(R*U,z*U).floor()},this.setDrawingBufferSize=function(w,Y,rt){R=w,z=Y,U=rt,e.width=Math.floor(w*rt),e.height=Math.floor(Y*rt),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,w,Y)},this.setEffects=function(w){if(x===Mn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let Y=0;Y<w.length;Y++)if(w[Y].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(G)},this.getViewport=function(w){return w.copy(D)},this.setViewport=function(w,Y,rt,nt){w.isVector4?D.set(w.x,w.y,w.z,w.w):D.set(w,Y,rt,nt),Mt.viewport(G.copy(D).multiplyScalar(ge()).round())},this.getScissor=function(w){return w.copy(H)},this.setScissor=function(w,Y,rt,nt){w.isVector4?H.set(w.x,w.y,w.z,w.w):H.set(w,Y,rt,nt),Mt.scissor(X.copy(H).multiplyScalar(ge()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(w){Mt.setScissorTest(j=w)},this.setOpaqueSort=function(w){J=w},this.setTransparentSort=function(w){L=w},this.getClearColor=function(w){return w.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(w=!0,Y=!0,rt=!0){let nt=0;if(w){let it=!1;if(at!==null){let wt=at.texture.format;it=m.has(wt)}if(it){let wt=at.texture.type,Nt=_.has(wt),At=Dt.getClearColor(),It=Dt.getClearAlpha(),kt=At.r,Zt=At.g,fe=At.b;Nt?(v[0]=kt,v[1]=Zt,v[2]=fe,v[3]=It,Z.clearBufferuiv(Z.COLOR,0,v)):(b[0]=kt,b[1]=Zt,b[2]=fe,b[3]=It,Z.clearBufferiv(Z.COLOR,0,b))}else nt|=Z.COLOR_BUFFER_BIT}Y&&(nt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(nt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&Z.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),q=w},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),O!==null&&O.dispose(),Dt.dispose(),Tt.dispose(),ht.dispose(),Jt.dispose(),Wt.dispose(),I.dispose(),mt.dispose(),et.dispose(),Et.dispose(),Ct.dispose(),ft.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",qh),_t.removeEventListener("sessionend",Yh),ns.stop()};function jt(w){w.preventDefault(),Hr("WebGLRenderer: Context Lost."),V=!0}function Bt(){Hr("WebGLRenderer: Context Restored."),V=!1;let w=De.autoReset,Y=bt.enabled,rt=bt.autoUpdate,nt=bt.needsUpdate,it=bt.type;Xt(),De.autoReset=w,bt.enabled=Y,bt.autoUpdate=rt,bt.needsUpdate=nt,bt.type=it}function Rt(w){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){let Y=w.target;Y.removeEventListener("dispose",ee),ke(Y)}function ke(w){zn(w),Wt.remove(w)}function zn(w){let Y=Wt.get(w).programs;Y!==void 0&&(Y.forEach(function(rt){ft.releaseProgram(rt)}),(w.isShaderMaterial||w.isNodeMaterial)&&ft.releaseShaderCache(w))}this.renderBufferDirect=function(w,Y,rt,nt,it,wt){Y===null&&(Y=oe);let Nt=it.isMesh&&it.matrixWorld.determinantAffine()<0,At=Yd(w,Y,rt,nt,it);Mt.setMaterial(nt,Nt);let It=rt.index,kt=1;if(nt.wireframe===!0){if(It=et.getWireframeAttribute(rt),It===void 0)return;kt=2}let Zt=rt.drawRange,fe=rt.attributes.position,Ot=Zt.start*kt,le=(Zt.start+Zt.count)*kt;wt!==null&&(Ot=Math.max(Ot,wt.start*kt),le=Math.min(le,(wt.start+wt.count)*kt)),It!==null?(Ot=Math.max(Ot,0),le=Math.min(le,It.count)):fe!=null&&(Ot=Math.max(Ot,0),le=Math.min(le,fe.count));let Ne=le-Ot;if(Ne<0||Ne===1/0)return;Et.setup(it,nt,At,rt,It);let be,Se=lt;if(It!==null&&(be=S.get(It),Se=gt,Se.setIndex(be)),it.isMesh)nt.wireframe===!0?(Mt.setLineWidth(nt.wireframeLinewidth*ge()),Se.setMode(Z.LINES)):Se.setMode(Z.TRIANGLES);else if(it.isLine){let sn=nt.linewidth;sn===void 0&&(sn=1),Mt.setLineWidth(sn*ge()),it.isLineSegments?Se.setMode(Z.LINES):it.isLineLoop?Se.setMode(Z.LINE_LOOP):Se.setMode(Z.LINE_STRIP)}else it.isPoints?Se.setMode(Z.POINTS):it.isSprite&&Se.setMode(Z.TRIANGLES);if(it.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Se.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let sn=it._multiDrawStarts,Ut=it._multiDrawCounts,dn=it._multiDrawCount,xe=It?S.get(It).bytesPerElement:1,is=Wt.get(nt).currentProgram.getUniforms();for(let rn=0;rn<dn;rn++)is.setValue(Z,"_gl_DrawID",rn),Se.render(sn[rn]/xe,Ut[rn])}else if(it.isInstancedMesh)Se.renderInstances(Ot,Ne,it.count);else if(rt.isInstancedBufferGeometry){let sn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ut=Math.min(rt.instanceCount,sn);Se.renderInstances(Ot,Ne,Ut)}else Se.render(Ot,Ne)};function Xh(w,Y,rt,nt){q!==null&&w.isNodeMaterial&&q.setObject(nt,w),pt===!0&&ut.setState(w,rt,!1),w.transparent===!0&&w.side===ye&&w.forceSinglePass===!1?(w.side=en,w.needsUpdate=!0,Ar(w,Y,nt),w.side=fi,w.needsUpdate=!0,Ar(w,Y,nt),w.side=ye):Ar(w,Y,nt)}this.compile=function(w,Y,rt=null){rt===null&&(rt=w),q!==null&&q.renderStart(w,Y,rt),T=ht.get(rt),T.init(Y),M.push(T),rt.traverseVisible(function(it){it.isLight&&it.layers.test(Y.layers)&&(T.pushLight(it),it.castShadow&&T.pushShadow(it))}),w!==rt&&w.traverseVisible(function(it){it.isLight&&it.layers.test(Y.layers)&&(T.pushLight(it),it.castShadow&&T.pushShadow(it))}),T.setupLights(),q!==null&&q.updateLights(T.state.lightsArray),yt=this.localClippingEnabled,pt=ut.init(this.clippingPlanes,yt),pt===!0&&ut.setGlobalState(this.clippingPlanes,Y),q!==null&&bt.render(T.state.shadowsArray,rt,Y);let nt=new Set;return w.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let wt=it.material;if(wt)if(Array.isArray(wt))for(let Nt=0;Nt<wt.length;Nt++){let At=wt[Nt];Xh(At,rt,Y,it),nt.add(At)}else Xh(wt,rt,Y,it),nt.add(wt)}),T=M.pop(),q!==null&&q.renderEnd(),nt},this.compileAsync=function(w,Y,rt=null){let nt=this.compile(w,Y,rt);return new Promise(it=>{function wt(){if(nt.forEach(function(Nt){let It=Wt.get(Nt).currentProgram;(It===void 0||It.isReady())&&nt.delete(Nt)}),nt.size===0){it(w);return}setTimeout(wt,10)}ae.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let sc=null;function Xd(w){sc&&sc(w)}function qh(){ns.stop()}function Yh(){ns.start()}let ns=new ed;ns.setAnimationLoop(Xd),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(w){sc=w,_t.setAnimationLoop(w),w===null?ns.stop():ns.start()},_t.addEventListener("sessionstart",qh),_t.addEventListener("sessionend",Yh),this.render=function(w,Y){if(Y!==void 0&&Y.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;q!==null&&q.renderStart(w,Y);let rt=_t.enabled===!0&&_t.isPresenting===!0,nt=O!==null&&(at===null||rt)&&O.begin(C,at);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(Y),Y=_t.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,Y,at),T=ht.get(w,M.length),T.init(Y),T.state.textureUnits=Jt.getTextureUnits(),M.push(T),xt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ct.setFromArrayCamera(Y):W.setFromProjectionMatrix(xt,In,Y.reversedDepth),yt=this.localClippingEnabled,pt=ut.init(this.clippingPlanes,yt),E=Tt.get(w,g.length),E.init(),g.push(E),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Nt=C.xr.getDepthSensingMesh();Nt!==null&&rc(Nt,Y,-1/0,C.sortObjects)}rc(w,Y,0,C.sortObjects),E.finish(),q!==null&&q.updateLights(T.state.lightsArray),C.sortObjects===!0&&E.sort(J,L),ue=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,ue&&Dt.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),pt===!0&&ut.beginShadows();let it=T.state.shadowsArray;if(bt.render(it,w,Y),pt===!0&&ut.endShadows(),(nt&&O.hasRenderPass())===!1){let Nt=E.opaque,At=E.transmissive;if(T.setupLights(),Y.isArrayCamera){let It=Y.cameras;if(At.length>0)for(let kt=0,Zt=It.length;kt<Zt;kt++){let fe=It[kt];Jh(Nt,At,w,fe)}ue&&Dt.render(w);for(let kt=0,Zt=It.length;kt<Zt;kt++){let fe=It[kt];Zh(E,w,fe,fe.viewport)}}else At.length>0&&Jh(Nt,At,w,Y),ue&&Dt.render(w),Zh(E,w,Y)}at!==null&&$===0&&(Jt.updateMultisampleRenderTarget(at),Jt.updateRenderTargetMipmap(at)),nt&&O.end(C),w.isScene===!0&&w.onAfterRender(C,w,Y),Et.resetDefaultState(),st=-1,ot=null,M.pop(),M.length>0?(T=M[M.length-1],Jt.setTextureUnits(T.state.textureUnits),pt===!0&&ut.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,q!==null&&q.renderEnd()};function rc(w,Y,rt,nt){if(w.visible===!1)return;if(w.layers.test(Y.layers)){if(w.isGroup)rt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Y);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Nt=Y.isArrayCamera?ct:W;if(!w.frustumCulled||w.intersectsFrustum(Nt)){nt&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);let At=mt.update(w),It=w.material;It.visible&&E.push(w,At,It,rt,zt.z,null,Y)}}else if(w.isMesh||w.isLine||w.isPoints){let Nt=Y.isArrayCamera?ct:W;if(!w.frustumCulled||w.intersectsFrustum(Nt)){let At=mt.update(w),It=w.material;if(nt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),zt.copy(At.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(It)){let kt=At.groups;for(let Zt=0,fe=kt.length;Zt<fe;Zt++){let Ot=kt[Zt],le=It[Ot.materialIndex];le&&le.visible&&E.push(w,At,le,rt,zt.z,Ot,Y)}}else It.visible&&E.push(w,At,It,rt,zt.z,null,Y)}}}let wt=w.children;for(let Nt=0,At=wt.length;Nt<At;Nt++)rc(wt[Nt],Y,rt,nt)}function Zh(w,Y,rt,nt){let{opaque:it,transmissive:wt,transparent:Nt}=w;T.setupLightsView(rt),pt===!0&&ut.setGlobalState(C.clippingPlanes,rt),nt&&Mt.viewport(G.copy(nt)),it.length>0&&zo(it,Y,rt),wt.length>0&&zo(wt,Y,rt),Nt.length>0&&zo(Nt,Y,rt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Jh(w,Y,rt,nt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[nt.id]===void 0){let Ot=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[nt.id]=new Le(1,1,{generateMipmaps:!0,type:Ot?ze:Mn,minFilter:xs,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let wt=T.state.transmissionRenderTarget[nt.id],Nt=nt.viewport||G;wt.setSize(Nt.z*C.transmissionResolutionScale,Nt.w*C.transmissionResolutionScale);let At=C.getRenderTarget(),It=C.getActiveCubeFace(),kt=C.getActiveMipmapLevel();C.setRenderTarget(wt),C.getClearColor(A),P=C.getClearAlpha(),P<1&&C.setClearColor(16777215,.5),C.clear(),ue&&Dt.render(rt);let Zt=C.toneMapping;C.toneMapping=di;let fe=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),T.setupLightsView(nt),pt===!0&&ut.setGlobalState(C.clippingPlanes,nt),zo(w,rt,nt),Jt.updateMultisampleRenderTarget(wt),Jt.updateRenderTargetMipmap(wt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let le=0,Ne=Y.length;le<Ne;le++){let be=Y[le],{object:Se,geometry:sn,material:Ut,group:dn}=be;if(Ut.side===ye&&Se.layers.test(nt.layers)){let xe=Ut.side;Ut.side=en,Ut.needsUpdate=!0,Kh(Se,rt,nt,sn,Ut,dn),Ut.side=xe,Ut.needsUpdate=!0,Ot=!0}}Ot===!0&&(Jt.updateMultisampleRenderTarget(wt),Jt.updateRenderTargetMipmap(wt))}C.setRenderTarget(At,It,kt),C.setClearColor(A,P),fe!==void 0&&(nt.viewport=fe),C.toneMapping=Zt}function zo(w,Y,rt){let nt=Y.isScene===!0?Y.overrideMaterial:null;for(let it=0,wt=w.length;it<wt;it++){let Nt=w[it],{object:At,geometry:It,group:kt}=Nt,Zt=Nt.material;Zt.allowOverride===!0&&nt!==null&&(Zt=nt),At.layers.test(rt.layers)&&Kh(At,Y,rt,It,Zt,kt)}}function Kh(w,Y,rt,nt,it,wt){q!==null&&it.isNodeMaterial&&q.setObject(w,it),w.onBeforeRender(C,Y,rt,nt,it,wt),w.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),it.onBeforeRender(C,Y,rt,nt,w,wt),it.transparent===!0&&it.side===ye&&it.forceSinglePass===!1?(it.side=en,it.needsUpdate=!0,C.renderBufferDirect(rt,Y,nt,it,w,wt),it.side=fi,it.needsUpdate=!0,C.renderBufferDirect(rt,Y,nt,it,w,wt),it.side=ye):C.renderBufferDirect(rt,Y,nt,it,w,wt),w.onAfterRender(C,Y,rt,nt,it,wt)}function $h(w){let Y=0;for(let rt of w)rt.texture!==null&&Y++;return Y}function Ar(w,Y,rt){Y.isScene!==!0&&(Y=oe);let nt=Wt.get(w),it=T.state.lights,wt=T.state.shadowsArray,Nt=it.state.version,At=ft.getParameters(w,it.state,wt,Y,rt,T.state.lightProbeGridArray),It=ft.getProgramCacheKey(At),kt=nt.programs;nt.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?Y.environment:null,nt.fog=Y.fog;let Zt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;nt.envMap=I.get(w.envMap||nt.environment,Zt),nt.envMapRotation=nt.environment!==null&&w.envMap===null?Y.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",ee),kt=new Map,nt.programs=kt,nt.programVariants=new Map);let fe=kt.get(It);if(fe!==void 0){if(nt.currentProgram===fe&&nt.lightsStateVersion===Nt)return jh(w,At),fe}else At.uniforms=ft.getUniforms(w),q!==null&&w.isNodeMaterial&&q.build(w,rt,At),w.onBeforeCompile(At,C),fe=ft.acquireProgram(At,It),kt.set(It,fe),nt.uniforms=At.uniforms;let Ot=nt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=ut.uniform),jh(w,At),nt.needsLights=Jd(w),nt.lightsStateVersion=Nt,nt.needsLights&&(Ot.ambientLightColor.value=it.state.ambient,Ot.sunLights.value=it.state.sun,Ot.sunLightShadows.value=it.state.sunShadow,Ot.directionalLights.value=it.state.directional,Ot.directionalLightShadows.value=it.state.directionalShadow,Ot.spotLights.value=it.state.spot,Ot.spotLightShadows.value=it.state.spotShadow,Ot.rectAreaLights.value=it.state.rectArea,Ot.ltc_1.value=it.state.rectAreaLTC1,Ot.ltc_2.value=it.state.rectAreaLTC2,Ot.pointLights.value=it.state.point,Ot.pointLightShadows.value=it.state.pointShadow,Ot.hemisphereLights.value=it.state.hemi,Ot.sunShadowMatrix.value=it.state.sunShadowMatrix,Ot.sunShadowCascade.value=it.state.sunShadowCascade,Ot.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ot.spotLightMatrix.value=it.state.spotLightMatrix,Ot.spotLightMap.value=it.state.spotLightMap,Ot.pointShadowMatrix.value=it.state.pointShadowMatrix),nt.numLightProbeGrids=$h(T.state.lightProbeGridArray),nt.currentProgram=fe,nt.uniformsList=null,fe}function qd(w,Y,rt,nt,it){let wt=Wt.get(w),Nt=wt.currentProgram.id+","+nt+","+it,At=wt.programVariants.get(Nt);return At===void 0?(At=Ar(w,Y,rt),wt.programVariants.set(Nt,At)):(wt.currentProgram=At,wt.uniformsList=null,wt.outputColorSpace=nt,wt.toneMapping=it),At}function Qh(w){if(w.uniformsList===null){let Y=w.currentProgram.getUniforms();w.uniformsList=ur.seqWithValue(Y.seq,w.uniforms)}return w.uniformsList}function jh(w,Y){let rt=Wt.get(w);rt.outputColorSpace=Y.outputColorSpace,rt.batching=Y.batching,rt.batchingColor=Y.batchingColor,rt.instancing=Y.instancing,rt.instancingColor=Y.instancingColor,rt.instancingMorph=Y.instancingMorph,rt.skinning=Y.skinning,rt.morphTargets=Y.morphTargets,rt.morphNormals=Y.morphNormals,rt.morphColors=Y.morphColors,rt.morphTargetsCount=Y.morphTargetsCount,rt.numClippingPlanes=Y.numClippingPlanes,rt.numIntersection=Y.numClipIntersection,rt.vertexAlphas=Y.vertexAlphas,rt.vertexTangents=Y.vertexTangents,rt.toneMapping=Y.toneMapping}function Yd(w,Y,rt,nt,it){Y.isScene!==!0&&(Y=oe),Jt.resetTextureUnits();let wt=Y.fog,Nt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?Y.environment:null,At=at===null?C.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ce.workingColorSpace,It=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,kt=I.get(nt.envMap||Nt,It),Zt=nt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,fe=!!rt.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Ot=!!rt.morphAttributes.position,le=!!rt.morphAttributes.normal,Ne=!!rt.morphAttributes.color,be=di;nt.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(be=C.toneMapping);let Se=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,sn=Se!==void 0?Se.length:0,Ut=Wt.get(nt),dn=T.state.lights;if(pt===!0&&(yt===!0||w!==ot)){let Te=w===ot&&nt.id===st;ut.setState(nt,w,Te)}let xe=!1,is=!1;nt.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==dn.state.version||it.isBatchedMesh&&Ut.batching===!1||!it.isBatchedMesh&&Ut.batching===!0||it.isBatchedMesh&&Ut.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Ut.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Ut.instancing===!1||!it.isInstancedMesh&&Ut.instancing===!0||it.isSkinnedMesh&&Ut.skinning===!1||!it.isSkinnedMesh&&Ut.skinning===!0||it.isInstancedMesh&&Ut.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Ut.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Ut.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Ut.instancingMorph===!1&&it.morphTexture!==null||Ut.envMap!==kt||nt.fog===!0&&Ut.fog!==wt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ut.numPlanes||Ut.numIntersection!==ut.numIntersection)||Ut.vertexAlphas!==Zt||Ut.vertexTangents!==fe||Ut.morphTargets!==Ot||Ut.morphNormals!==le||Ut.morphColors!==Ne||Ut.morphTargetsCount!==sn||Ut.numLightProbeGrids!==$h(T.state.lightProbeGridArray)?xe=!0:(Ut.outputColorSpace!==At||Ut.toneMapping!==be)&&(is=!0):(xe=!0,Ut.__version=nt.version);let rn=Ut.currentProgram;(xe===!0||is===!0)&&(rn=is===!0?qd(nt,Y,it,At,be):Ar(nt,Y,it),q&&nt.isNodeMaterial&&q.onUpdateProgram(nt,rn,Ut));let Go=!1,Fi=!1,ss=!1,me=rn.getUniforms(),Ze=Ut.uniforms;if(Mt.useProgram(rn.program)&&(Go=!0,Fi=!0,ss=!0),nt.id!==st&&(st=nt.id,Fi=!0),Go||ot!==w){Mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),me.setValue(Z,"projectionMatrix",w.projectionMatrix),me.setValue(Z,"viewMatrix",w.matrixWorldInverse);let He=me.map.cameraPosition;He!==void 0&&He.setValue(Z,Gt.setFromMatrixPosition(w.matrixWorld)),Me.logarithmicDepthBuffer&&me.setValue(Z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&me.setValue(Z,"isOrthographic",w.isOrthographicCamera===!0),ot!==w&&(ot=w,Fi=!0,ss=!0)}if(Ut.needsLights&&(dn.state.sunShadowMap.length>0&&me.setValue(Z,"sunShadowMap",dn.state.sunShadowMap,Jt),dn.state.directionalShadowMap.length>0&&me.setValue(Z,"directionalShadowMap",dn.state.directionalShadowMap,Jt),dn.state.spotShadowMap.length>0&&me.setValue(Z,"spotShadowMap",dn.state.spotShadowMap,Jt),dn.state.pointShadowMap.length>0&&me.setValue(Z,"pointShadowMap",dn.state.pointShadowMap,Jt)),it.isSkinnedMesh){me.setOptional(Z,it,"bindMatrix"),me.setOptional(Z,it,"bindMatrixInverse");let Te=it.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),me.setValue(Z,"boneTexture",Te.boneTexture,Jt))}it.isBatchedMesh&&(me.setOptional(Z,it,"batchingTexture"),me.setValue(Z,"batchingTexture",it._matricesTexture,Jt),me.setOptional(Z,it,"batchingIdTexture"),me.setValue(Z,"batchingIdTexture",it._indirectTexture,Jt),me.setOptional(Z,it,"batchingColorTexture"),it._colorsTexture!==null&&me.setValue(Z,"batchingColorTexture",it._colorsTexture,Jt));let Gn=rt.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&B.update(it,rt,rn),(Fi||Ut.receiveShadow!==it.receiveShadow)&&(Ut.receiveShadow=it.receiveShadow,me.setValue(Z,"receiveShadow",it.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&Y.environment!==null&&(Ze.envMapIntensity.value=Y.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=tv()),Fi){if(me.setValue(Z,"toneMappingExposure",C.toneMappingExposure),Ut.needsLights&&Zd(Ze,ss),wt&&nt.fog===!0&&St.refreshFogUniforms(Ze,wt),St.refreshMaterialUniforms(Ze,nt,U,z,T.state.transmissionRenderTarget[w.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Te=y,He=0;for(let ni of T.state.lightProbeGridArray)ni.texture!==null&&(Te.textures[He]=ni.texture,Te.min[He]=ni.boundingBox.min,Te.max[He]=ni.boundingBox.max,Te.resolution[He]=ni.resolution,Te.intensity[He]=ni.intensity,He++);for(let ni in Te)Te[ni].length=He;Ze.probesSH.value=Te.textures,Ze.probesMin.value=Te.min,Ze.probesMax.value=Te.max,Ze.probesResolution.value=Te.resolution,Ze.probesIntensity.value=Te.intensity}ur.upload(Z,Qh(Ut),Ze,Jt)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(ur.upload(Z,Qh(Ut),Ze,Jt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&me.setValue(Z,"center",it.center),me.setValue(Z,"modelViewMatrix",it.modelViewMatrix),me.setValue(Z,"normalMatrix",it.normalMatrix),me.setValue(Z,"modelMatrix",it.matrixWorld),nt.uniformsGroups!==void 0){let Te=nt.uniformsGroups;for(let He=0,ni=Te.length;He<ni;He++){let eu=Te[He];Ct.update(eu,rn),Ct.bind(eu,rn)}}return rn}function Zd(w,Y){w.ambientLightColor.needsUpdate=Y,w.sunLights.needsUpdate=Y,w.sunLightShadows.needsUpdate=Y,w.directionalLights.needsUpdate=Y,w.directionalLightShadows.needsUpdate=Y,w.pointLights.needsUpdate=Y,w.pointLightShadows.needsUpdate=Y,w.spotLights.needsUpdate=Y,w.spotLightShadows.needsUpdate=Y,w.rectAreaLights.needsUpdate=Y,w.hemisphereLights.needsUpdate=Y}function Jd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(w,Y,rt){let nt=Wt.get(w);nt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Wt.get(w.texture).__webglTexture=Y,Wt.get(w.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:rt,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Y){let rt=Wt.get(w);rt.__webglFramebuffer=Y,rt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(w,Y=0,rt=0){at=w,tt=Y,$=rt;let nt=null,it=!1,wt=!1;if(w){let At=Wt.get(w);if(At.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(Z.FRAMEBUFFER,At.__webglFramebuffer),G.copy(w.viewport),X.copy(w.scissor),N=w.scissorTest,Mt.viewport(G),Mt.scissor(X),Mt.setScissorTest(N),st=-1;return}else if(At.__webglFramebuffer===void 0)Jt.setupRenderTarget(w);else if(At.__hasExternalTextures)Jt.rebindTextures(w,Wt.get(w.texture).__webglTexture,Wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Zt=w.depthTexture;if(At.__boundDepthTexture!==Zt){if(Zt!==null&&Wt.has(Zt)&&(w.width!==Zt.image.width||w.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(w)}}let It=w.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(wt=!0);let kt=Wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[Y])?nt=kt[Y][rt]:nt=kt[Y],it=!0):w.samples>0&&Jt.useMultisampledRTT(w)===!1?nt=Wt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?nt=kt[rt]:nt=kt,G.copy(w.viewport),X.copy(w.scissor),N=w.scissorTest}else G.copy(D).multiplyScalar(U).round(),X.copy(H).multiplyScalar(U).round(),N=j;if(rt!==0&&(nt=k),Mt.bindFramebuffer(Z.FRAMEBUFFER,nt)&&Mt.drawBuffers(w,nt),Mt.viewport(G),Mt.scissor(X),Mt.setScissorTest(N),it){let At=Wt.get(w.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,At.__webglTexture,rt)}else if(wt){let At=Y;for(let It=0;It<w.textures.length;It++){let kt=Wt.get(w.textures[It]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+It,kt.__webglTexture,rt,At)}}else if(w!==null&&rt!==0){let At=Wt.get(w.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,At.__webglTexture,rt)}st=-1};function tu(w){let Y=Wt.get(w);return(Y.__readFormat!==w.format||Y.__readType!==w.type)&&(Y.__readFormat=w.format,Y.__readType=w.type,Y.__formatReadable=Me.textureFormatReadable(w.format),Y.__typeReadable=Me.textureTypeReadable(w.type)),Y}this.readRenderTargetPixels=function(w,Y,rt,nt,it,wt,Nt,At=0){if(!(w&&w.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt]),Array.isArray(It)&&(It=It[0]),It){let kt=Mt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Mt.bindFramebuffer(Z.READ_FRAMEBUFFER,It);try{let Zt=w.textures[At],fe=Zt.format,Ot=Zt.type;w.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+At);let le=tu(Zt);if(le.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=w.width-nt&&rt>=0&&rt<=w.height-it&&Z.readPixels(Y,rt,nt,it,vt.convert(fe),vt.convert(Ot),wt)}finally{Mt.bindFramebuffer(Z.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,Y,rt,nt,it,wt,Nt,At=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt]),Array.isArray(It)&&(It=It[0]),It)if(Y>=0&&Y<=w.width-nt&&rt>=0&&rt<=w.height-it){let kt=Mt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Mt.bindFramebuffer(Z.READ_FRAMEBUFFER,It);let Zt=w.textures[At],fe=Zt.format,Ot=Zt.type;w.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+At);let le=tu(Zt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ne),Z.bufferData(Z.PIXEL_PACK_BUFFER,wt.byteLength,Z.STREAM_READ),Z.readPixels(Y,rt,nt,it,vt.convert(fe),vt.convert(Ot),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(Z.READ_FRAMEBUFFER,kt);let be=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Sf(Z,be,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ne),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,wt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Ne),Z.deleteSync(be),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Y=null,rt=0){let nt=Math.pow(2,-rt),it=Math.floor(w.image.width*nt),wt=Math.floor(w.image.height*nt),Nt=Y!==null?Y.x:0,At=Y!==null?Y.y:0;Jt.setTexture2D(w,0),Mt.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,rt,0,0,Nt,At,it,wt),Mt.unbindTexture()},this.copyTextureToTexture=function(w,Y,rt=null,nt=null,it=0,wt=0){let Nt,At,It,kt,Zt,fe,Ot,le,Ne,be=w.isCompressedTexture?w.mipmaps[wt]:w.image;if(rt!==null)Nt=rt.max.x-rt.min.x,At=rt.max.y-rt.min.y,It=rt.isBox3?rt.max.z-rt.min.z:1,kt=rt.min.x,Zt=rt.min.y,fe=rt.isBox3?rt.min.z:0;else{let me=Math.pow(2,-it);Nt=Math.floor(w.width*me),At=Math.floor(w.height*me),w.isDataArrayTexture?It=be.depth:w.isData3DTexture?It=Math.floor(be.depth*me):It=1,kt=0,Zt=0,fe=0}nt!==null?(Ot=nt.x,le=nt.y,Ne=nt.z):(Ot=0,le=0,Ne=0);let Se=vt.convert(Y.format),sn=vt.convert(Y.type),Ut;Y.isData3DTexture?(Jt.setTexture3D(Y,0),Ut=Z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Jt.setTexture2DArray(Y,0),Ut=Z.TEXTURE_2D_ARRAY):(Jt.setTexture2D(Y,0),Ut=Z.TEXTURE_2D),Mt.activeTexture(Z.TEXTURE0),Mt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,Y.flipY),Mt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Mt.pixelStorei(Z.UNPACK_ALIGNMENT,Y.unpackAlignment);let dn=Mt.getParameter(Z.UNPACK_ROW_LENGTH),xe=Mt.getParameter(Z.UNPACK_IMAGE_HEIGHT),is=Mt.getParameter(Z.UNPACK_SKIP_PIXELS),rn=Mt.getParameter(Z.UNPACK_SKIP_ROWS),Go=Mt.getParameter(Z.UNPACK_SKIP_IMAGES);Mt.pixelStorei(Z.UNPACK_ROW_LENGTH,be.width),Mt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,be.height),Mt.pixelStorei(Z.UNPACK_SKIP_PIXELS,kt),Mt.pixelStorei(Z.UNPACK_SKIP_ROWS,Zt),Mt.pixelStorei(Z.UNPACK_SKIP_IMAGES,fe);let Fi=w.isDataArrayTexture||w.isData3DTexture,ss=Y.isDataArrayTexture||Y.isData3DTexture;if(w.isDepthTexture){let me=Wt.get(w),Ze=Wt.get(Y),Gn=Wt.get(me.__renderTarget),Te=Wt.get(Ze.__renderTarget);Mt.bindFramebuffer(Z.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Mt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let He=0;He<It;He++)Fi&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Wt.get(w).__webglTexture,it,fe+He),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Wt.get(Y).__webglTexture,wt,Ne+He)),Z.blitFramebuffer(kt,Zt,kt+Nt,Zt+At,Ot,le,Ot+Nt,le+At,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Mt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(it!==0||w.isRenderTargetTexture||Wt.has(w)){let me=Wt.get(w),Ze=Wt.get(Y);Mt.bindFramebuffer(Z.READ_FRAMEBUFFER,K),Mt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Q);for(let Gn=0;Gn<It;Gn++)Fi?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,me.__webglTexture,it,fe+Gn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,me.__webglTexture,it),ss?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ze.__webglTexture,wt,Ne+Gn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ze.__webglTexture,wt),it!==0?Z.blitFramebuffer(kt,Zt,kt+Nt,Zt+At,Ot,le,Ot+Nt,le+At,Z.COLOR_BUFFER_BIT,Z.NEAREST):ss?Z.copyTexSubImage3D(Ut,wt,Ot,le,Ne+Gn,kt,Zt,Nt,At):Z.copyTexSubImage2D(Ut,wt,Ot,le,kt,Zt,Nt,At);Mt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else ss?w.isDataTexture||w.isData3DTexture?Z.texSubImage3D(Ut,wt,Ot,le,Ne,Nt,At,It,Se,sn,be.data):Y.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ut,wt,Ot,le,Ne,be.width,be.height,It,Se,be.data):Z.texSubImage3D(Ut,wt,Ot,le,Ne,Nt,At,It,Se,sn,be):w.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,wt,Ot,le,Nt,At,Se,sn,be.data):w.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,wt,Ot,le,be.width,be.height,Se,be.data):Z.texSubImage2D(Z.TEXTURE_2D,wt,Ot,le,Nt,At,Se,sn,be);Mt.pixelStorei(Z.UNPACK_ROW_LENGTH,dn),Mt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,xe),Mt.pixelStorei(Z.UNPACK_SKIP_PIXELS,is),Mt.pixelStorei(Z.UNPACK_SKIP_ROWS,rn),Mt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Go),wt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&Z.generateMipmap(Ut),Mt.unbindTexture()},this.initRenderTarget=function(w){Wt.get(w).__webglFramebuffer===void 0&&Jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Jt.setTextureCube(w,0):w.isData3DTexture?Jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Jt.setTexture2DArray(w,0):Jt.setTexture2D(w,0),Mt.unbindTexture()},this.resetState=function(){tt=0,$=0,at=null,Mt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var En=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ev=new ds(-1,1,1,-1,0,1),Eh=class extends Ae{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}},nv=new Eh,$i=class{constructor(t){this._mesh=new ie(nv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ev)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ql=class extends En{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$n.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new $i(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Lo=class extends En{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Yl=class extends En{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Zl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new Le(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ze}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ql(mr),this.copyPass.material.blending=Li,this.timer=new fo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Lo!==void 0&&(o instanceof Lo?n=!0:o instanceof Yl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jl=class extends En{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Vt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var fd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gr=class i extends En{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new Vt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Le(r,o,{type:ze,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Le(r,o,{type:ze,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Le(r,o,{type:ze,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=fd;this.highPassUniforms=$n.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new dt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$n.clone(mr.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,premultipliedAlpha:!0,blending:ms,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Vt,this._oldClearAlpha=1,this._basic=new Xn,this._fsQuad=new $i(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Fe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};gr.BlurDirectionX=new dt(1,0);gr.BlurDirectionY=new dt(0,1);var Do={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Kl=class extends En{constructor(){super(),this.isOutputPass=!0,this.uniforms=$n.clone(Do.uniforms),this.material=new rr({name:Do.name,uniforms:this.uniforms,vertexShader:Do.vertexShader,fragmentShader:Do.fragmentShader}),this._fsQuad=new $i(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===go?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_s?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===yo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===xo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var No=class i extends ie{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new Vt(e.color):new Vt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Tn,f=new F,u=new F,p=new F,d=new he,x=new F(0,0,-1),m=new ve,_=new F,v=new F,b=new ve,y=new he,E=new Le(r,o,{samples:c,type:ze}),T=new Fe({name:l.name!==void 0?l.name:"unspecified",uniforms:$n.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=E.texture,T.uniforms.color.value=s,T.uniforms.textureMatrix.value=y,this.material=T,this.onBeforeRender=function(g,M,O){let C=this.getReflectionCamera(O);if(u.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(O.matrixWorld),d.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(d),_.subVectors(u,p),_.dot(f)>0===!0&&this.forceUpdate===!1)return;_.reflect(f).negate(),_.add(u),d.extractRotation(O.matrixWorld),x.set(0,0,-1),x.applyMatrix4(d),x.add(p),v.subVectors(u,x),v.reflect(f).negate(),v.add(u),C.position.copy(_),C.up.set(0,1,0),C.up.applyMatrix4(d),C.up.reflect(f),C.lookAt(v),C.far=O.far,C.updateMatrixWorld(),C.projectionMatrix.copy(O.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(C.projectionMatrix),y.multiply(C.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,u),h.applyMatrix4(C.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let q=C.projectionMatrix;C.isOrthographicCamera?(b.x=(Math.sign(m.x)+q.elements[8])/q.elements[0],b.y=(Math.sign(m.y)+q.elements[9])/q.elements[5],b.z=-O.far,b.w=1):(b.x=(Math.sign(m.x)+q.elements[8])/q.elements[0],b.y=(Math.sign(m.y)+q.elements[9])/q.elements[5],b.z=-1,b.w=(1+q.elements[10])/q.elements[14]),m.multiplyScalar(2/m.dot(b)),q.elements[2]=m.x,q.elements[6]=m.y,C.isOrthographicCamera?(q.elements[10]=m.z-a,q.elements[14]=m.w-1):(q.elements[10]=m.z+1-a,q.elements[14]=m.w),n.visible=!1;let k=g.getRenderTarget(),K=g.xr.enabled,Q=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(E),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(M,C),g.xr.enabled=K,g.shadowMap.autoUpdate=Q,g.setRenderTarget(k);let tt=O.viewport;tt!==void 0&&g.state.viewport(tt),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=()=>{super.dispose(),E.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let M=this._reflectionCameras.get(g);return M===void 0&&(M=g.clone(),this._reflectionCameras.set(g,M)),M}}};No.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Uo=new F;function Fn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Uo.copy(t),Uo[n]=0,Uo.normalize();let c=.5*o/(o+a),h=1-Uo.angleTo(i)/l;return Math.sign(Uo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var _r=class i extends Dn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,d=f.length/6,x=new F,m=.5/o;for(let _=0,v=0;_<f.length;_+=3,v+=2)switch(l.fromArray(f,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[_+0]=h.x*Math.sign(l.x)+c.x*r,f[_+1]=h.y*Math.sign(l.y)+c.y*r,f[_+2]=h.z*Math.sign(l.z)+c.z*r,u[_+0]=c.x,u[_+1]=c.y,u[_+2]=c.z,Math.floor(_/d)){case 0:x.set(1,0,0),p[v+0]=Fn(x,c,"z","y",r,n),p[v+1]=1-Fn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),p[v+0]=1-Fn(x,c,"z","y",r,n),p[v+1]=1-Fn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),p[v+0]=1-Fn(x,c,"x","z",r,t),p[v+1]=Fn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[v+0]=1-Fn(x,c,"x","z",r,t),p[v+1]=1-Fn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[v+0]=1-Fn(x,c,"x","y",r,t),p[v+1]=1-Fn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),p[v+0]=Fn(x,c,"x","y",r,t),p[v+1]=1-Fn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function pd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ae;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=dd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][u]);let d=dd(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function dd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?vn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new cn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<e;d++){let x=h.getComponent(u,d);a.setComponent(u+f,d,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var iv=new Float64Array(1),oS=new Int32Array(iv.buffer);var Ch=(()=>{try{let i=new URLSearchParams(location.search).get("q");if(i==="cao"||i==="nhe")return localStorage.setItem("nt.q",i),i;let t=localStorage.getItem("nt.q");if(t==="cao"||t==="nhe")return t}catch{}return matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"nhe":"cao"})(),Yt=Ch==="nhe";var gd='"Times New Roman", "Noto Serif", serif',md=11,Lt=()=>(md=md*16807%2147483647)/2147483647;function Rh(i,t,e,n){let s=new Float32Array(i.length),r=new Float32Array(i.length),o=2*n+1;for(let a=0;a<e;a++){let l=0;for(let c=-n;c<=n;c++)l+=i[a*t+Math.min(t-1,Math.max(0,c))];for(let c=0;c<t;c++)s[a*t+c]=l/o,l+=i[a*t+Math.min(t-1,c+n+1)]-i[a*t+Math.max(0,c-n)]}for(let a=0;a<t;a++){let l=0;for(let c=-n;c<=n;c++)l+=s[Math.min(e-1,Math.max(0,c))*t+a];for(let c=0;c<e;c++)r[c*t+a]=l/o,l+=s[Math.min(e-1,c+n+1)*t+a]-s[Math.max(0,c-n)*t+a]}return r}function un(i,t,e,n={}){let s=Math.round(i*(Yt?230:380)),r=Math.round(t*(Yt?230:380)),o=s/i,a=document.createElement("canvas");a.width=s,a.height=r;let l=a.getContext("2d",{willReadFrequently:!0});l.fillStyle="#000",l.fillRect(0,0,s,r),l.lineCap=l.lineJoin="round",e(l,s,r,o);let c=l.getImageData(0,0,s,r).data,h=new Float32Array(s*r);for(let g=0;g<s*r;g++)h[g]=c[g*4]/255;let f=Rh(Rh(h,s,r,Yt?2:3),s,r,Yt?1:2),u=Rh(h,s,r,Yt?5:8),p=l.createImageData(s,r),d=l.createImageData(s,r),x=l.createImageData(s,r);for(let g=0;g<s*r;g++){let M=Math.min(1,Math.max(0,(h[g]-.06)*5)),O=Math.max(.35,Math.min(1.15,1+(f[g]-u[g])*1.6)),C=[255*O,196*O,84*O],V=M<1?1-Math.min(.5,u[g]*.9):1,q=[112*V,9*V,7*V];for(let k=0;k<3;k++){let K=Math.min(255,q[k]*(1-M)+C[k]*M);p.data[g*4+k]=K,x.data[g*4+k]=K*(M>.5?.16:.05)}d.data[g*4+1]=255*(.24*(1-M)+.3*M),d.data[g*4+2]=255*.92*M,p.data[g*4+3]=d.data[g*4+3]=x.data[g*4+3]=255}let m=(g,M)=>{let O=document.createElement("canvas");O.width=s,O.height=r,O.getContext("2d").putImageData(g,0,0);let C=new ui(O);return M&&(C.colorSpace=We),C.anisotropy=8,C},_=m(d),v=new Xe({map:m(p,1),roughnessMap:_,metalnessMap:_,roughness:1,metalness:1,emissive:16777215,emissiveMap:m(x,1),clearcoat:.35,clearcoatRoughness:.2,side:ye});if(n.cut){let g=document.createElement("canvas");g.width=s,g.height=r;let M=g.getContext("2d");M.fillStyle="#000",M.fillRect(0,0,s,r),M.fillStyle="#fff",M.beginPath(),n.cut(M,s,r,o),M.fill(),v.alphaMap=new ui(g),v.alphaTest=.5}let b=new Je(i,t,Math.round(i*(Yt?45:110)),Math.round(t*(Yt?45:110))),y=b.attributes.position,E=b.attributes.uv;for(let g=0;g<y.count;g++){let M=Math.min(s-1,Math.floor(E.getX(g)*s)),O=Math.min(r-1,Math.floor((1-E.getY(g))*r));y.setZ(g,f[O*s+M]*(n.depth||.07))}b.computeVertexNormals();let T=new ie(b,v);return T.castShadow=T.receiveShadow=!n.cut,T}var Ke=i=>"rgb("+i+","+i+","+i+")";function Ss(i,t,e,n,s,r,o,a=0){i.strokeStyle=Ke(o);for(let l=0;l<46;l++){let c=h=>{let f=a+s*h*.19,u=n*(1-h/52);return[t+Math.cos(f)*u,e+Math.sin(f)*u]};i.lineWidth=r*(1-l/56),i.beginPath(),i.moveTo(...c(l)),i.lineTo(...c(l+1)),i.stroke()}}function xr(i,t,e,n,s,r,o){i.save(),i.translate(t,e),i.rotate(n),i.fillStyle=Ke(o),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(s*.3,-r,s*.8,-r*.7,s,0),i.bezierCurveTo(s*.8,r*.7,s*.3,r,0,0),i.fill(),i.strokeStyle=Ke(Math.round(o*.45)),i.lineWidth=Math.max(1.5,r*.12),i.beginPath(),i.moveTo(s*.15,0),i.lineTo(s*.78,0),i.stroke(),i.restore()}function _i(i,t,e,n){for(let s=0;s<12;s++)xr(i,t,e,s*Math.PI/6,n,n*.34,170);for(let s=0;s<8;s++)xr(i,t,e,s*Math.PI/4+.4,n*.66,n*.27,235);i.fillStyle=Ke(255),i.beginPath(),i.arc(t,e,n*.2,0,7),i.fill()}function yn(i,t,e,n,s,r,o){let a=n-t,l=s-e,c=Math.hypot(a,l),h=a/c,f=l/c,u=d=>{let x=Math.sin(d*o*Math.PI)*r;return[t+a*d-f*x,e+l*d+h*x]};i.strokeStyle=Ke(190),i.lineWidth=r*.3,i.beginPath();for(let d=0;d<=120;d++)i.lineTo(...u(d/120));i.stroke();let p=Math.atan2(f,h);for(let d=0;d<o;d++){let x=(d+.5)/o,[m,_]=u(x),v=d%2?-1:1,b=t+a*x+f*r*v*.55,y=e+l*x-h*r*v*.55;Ss(i,b,y,r*.85,v,r*.34,215,p+v*1.2),xr(i,m,_,p-v*.7,r*1.25,r*.34,165),xr(i,m,_,p+v*2.3,r*1.1,r*.3,140)}}function Ph(i,t,e,n,s,r){let o=Math.hypot(n-t,s-e),a=Math.floor(o/(r*2.6));i.fillStyle=Ke(220);for(let l=0;l<=a;l++)i.beginPath(),i.arc(t+(n-t)*l/a,e+(s-e)*l/a,r,0,7),i.fill()}function Cn(i,t,e,n,s,r){i.strokeStyle=Ke(230),i.lineWidth=r*.14,i.strokeRect(t+r*.08,e+r*.08,n-r*.16,s-r*.16),i.strokeRect(t+r*.94,e+r*.94,n-r*1.88,s-r*1.88);let o=Math.max(2,Math.round((n-2*r)/(r*1.5))),a=Math.max(2,Math.round((s-2*r)/(r*1.5)));for(let l of[e+r*.5,e+s-r*.5])yn(i,t+r,l,t+n-r,l,r*.22,o);for(let l of[t+r*.5,t+n-r*.5])yn(i,l,e+r,l,e+s-r,r*.22,a);for(let[l,c]of[[t,e],[t+n-r,e],[t,e+s-r],[t+n-r,e+s-r]])_i(i,l+r/2,c+r/2,r*.44)}function Qn(i,t,e,n,s){i.font=s+"px Tho, serif",i.textAlign="center",i.textBaseline="middle",i.strokeStyle=Ke(120),i.lineWidth=s*.07,i.strokeText(t,e,n),i.fillStyle=Ke(255),i.fillText(t,e,n)}var _d="data:font/woff2;base64,d09GMgABAAAAACf8ABIAAAAAREQAACeaAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGYFkGyAcQgZgP1NUQVQqAIMEEQgK90zebwE2AiQDXAtcAAQgBYQQByAMBxckGFwbVzYD7jBsHECQjR0jinIxGSb+KsE2YNoPdaCMGInPGBg0Qqgths053fkxeADT5mqbgsk4S1kw/rxzhMY+yR2en9v/WSVsA1aXnHQOWBQbGaNiRA0EYRZI10NUqlTsxCiwvz4/8qIx63id+r68k599dw8CpBRx7QQ0bBU8xwrJMhQAlNVZ3YlwGtoPBNV0e3mKRSIFgwzC1eKRQeMwuku0wKX9r077Ull6alk9WN073pDnoqyE7QNiz1l/SGlZBwwjKvm/NjO0PrRODLZl31t2Np2aWBIqZjc/Z69ikniJOGHNfphKRVf/39SSjqQr2kU23EO1A1Yfv3eAHiHSHxXPfI2LZO3e2L4t3fZdkm1dTp2UUlBjgYGtFXaLsgtYCgaheNEVFhYYAFhsrGECWstHCBzwnA501gUN9b0zk5kNR0nypZoD2VbZlSgA2NogbgDfaiqk5mgcEAHMVhXqPOCxU2fkAo99SkE2MDulFKQAs3NKaQHwgFa8EBzaYx0rw0wN8cnFDIY2iHbYRogUowysbYC0AHlYZaayWvpXEx59dWF+AeTxHLikDJi0WELsuqPXcu0KwGT4bHck3i4GYIAM22irVYZSV+Xe5/EDMhwMB8PBcLguBwcEWOB26WmqgWqB37KYwH93O9iUU7hk4HoQULHkB5JNgmWAn//SjkMUtQ0Asog9QYGh9rhsBH2hsCVAnZ1pEPhlpyqFkQHcoA82TDUnCk4NKAuE0XJARhEAYvChLOW/BGsODJWHhoV+DtsVLoqsibaIgcd8i61WhigTlLnKZmV/YmnSzqQjGXkZt7NwWRZZNlk7svfkueT75gsKOgr2rncse1IRVZFYkVzRXhlYfaDGpmW1HXdCqPO/mV/y/41eg4VDe07sObCHuFs1f2m2dnp1GjelNdk8fnp8//jEeN24ZmTXcNlw4uDsoN9PWgOvBtYGNvcVdP/VtdL1rLOjU930qtGv7lbdYt3luoHaJ5vKNN9L5MUcEDCLPTZB+4MzbEmcCXuZtPttMR93QhVFax6kbTspRey1v6OhFkNFG5jloJKRdsgimFEJeoK1GdSkh3P2m/XFZ4T3iHkmsYaFNfMBmRkZU9GQINJ+VhBZ4X57eQYZXYvRaXMesVeydtKN1mm6i0V0DvaBNQRxiZ2878jOcGxRMzteQrewZF7cltSzOF5G65ENoYALZoANmpsi3WQWdHCvROJE9iHiPBsrWG5LdY8404bzRpa2d3tmyx5XmPPtGBTfDQmxRS3CYsiI98swyLwsv9IZI696XMQZ606ILLX3elZ8D5UFQfQCZ449pGV3S2TPIepjejeE6Ah3i9+1hByitMQfu0sUMC4TxK8hGzQd4TIRe5iGwkRazDm0HYi+ju0VkfMFXKoHyAzbIYeT3blbnCYb/wVe1sabYioxvgzZtVNHt8PDxSXpUFIhSv/z+bwjnzNXqNhjfzzF3VK1EVzVwgNdMYmrrxUV0cvo6Sz+D2CXWUq/zjUolONq+qQzCnudTm6KufaN6zrZvXXJZDOSFgXJ9TCmbZp4BX3b7uh2fHwdIhubzYjEaVkp2nRdQn4UWxelXIB6uGaDKjFU4v5unvJrvwy0Lmd5p9RcrDQXG/0iz67fNlyLAaLxiI8Z8v8hMqr8K3gYU8O67U0xED46tMHfcEE2ynXecH1Y98Hdb/N2G9gR0wotR+uAiuiJQo/WXUPo0Ka6tcIC7JC9s1kHB9r09LiODiakEulguGN0c/Hyt1cbOPWLd81LmIAowVgfAAIQsCrqaiRdek5Mt1SrWRdYeGhqL7VCD+Ed224B+txiMiO7yM9ckN3pNN+kVD728t49umcM7CXvogn9KY+gTEpH6kxCjIMSm9vAVl3zM4zOIzx/TgN9pIOy8ev7ePlLtPgW7GHvqZAsscYzi7vc/j5FIxUfn5zPU6eoZFznD0evHaPoshfxa8PaYiZNkboOApX+DaiqrWuvhrznAMgEyAg96pWhCoppqacoJKYTy/s9ARwPJiWKnTAx9He12QY2703nQbIja8eTJTezb1lIWMi0IZBkbWvro2M0UEeA5B1jI1hctzCgcq9N99CBfGidtpuuNyC7ffxOpRjYwQfn0LELUSG0MuoDsTW6rfFsb4ns3ZF0chZ2yC3ouy7aOh0tLN7A8LyCaqTr1jhQigOZXYFjCjb8rdzoMPiSA5Wq5EHtAbsZNxUiu8h2ezDI7lQyuVtvsp4JnT/oGd4x1Bk8d1QGpActd9wKQdQRBkVE9ZOzw9aB4I6bOFHyD3Rt2Uc+0wNEhbekuXUQFAKAPm5Ur1UD2MenyZ2RUyQK5nJj4TfnP8V7BXCG3aXz3mBfgoVWrKRqwYfA5Q9Y+fLmdVaTXRWsdwVIZcRACuL7Sybf62Sy4oAWr1RAn+mMZL+kJD96aX474vXyreIJskFo1WaTQiy3E8CEzsj/GEJTs4ug9gmuNfN8jEJ8T3ImycPEvWjxqxmQ0WhzMDLPX0rCrptSeSxcyV5PZY0jDaMQpnAn4fgex/30wpHHDmxWi/Dj2ZJi1M0fBguhNt0Ug30TOonzwWB3YKqwqrHT010o8whyuKA1KrXYHS+/jVEnOIhgq3XQ4nc3kkm+fZJR3gO+95gh+s7hw9p+j6L1yEOLJka3/hpINrSr8ZfcTLqFhGM8xU1ePwFEG8YenRPFKG3amRJS7BB31NuQLbZiMlHgKsShwXcht6mS45c8tELp6dfzlrzDqcnu1NjGD1iDsHysEtTuFuYX/tf9COCCwNzjNvGjHc8uqxHTMsCHYTbNutmL4DZouqVlpXpusWFeTO2yDQMzPlN0u/mdv4E/M37IvbJmVVp8/NKyMo4xTnayv6XJLZCyoUwZYGAEBGRmlCDQVWI45kfUQ4hA/ncLVZlI73n+tTGOiD8F7miMkGOwKRRdyQLF1Ve3IqLY/gugbgsgUodaMdwW3CvAufL0K7G8SyXwiotCxiEe6+PbYVTC5N1WMBer1aOgHI0459NU2MNg45DcjofkitFa8asZEARTrUBW7rbgL43ZUzuzoUlxEaMowZy5BzkEGsaxRw/uLW9vV5KkhlVqA1tRDjkCJojZNd5cvQU68nYbSMgZt7nWwaDOkAYZMA0xMAo/SFUDOaZahRndBhQcpYRkxJ8q58zZ7gBsCcuGnTQC6V65OzqWwZ9Nv6Wp2jqYFwYMLZf0ykJHciKpAsnhxVMph9lAvugKucdTpgNm1P9HAqRAYrXnuqhtag7BjH/Oi05znxoaIhWwJBocB4n1Q7vuZGbwzGWQC2TOv89msipIsjebFYJ2BDs24PNW+KCE+2Jg65S4z45EGt3YyHDDQkKkK2oJQs/oxuv6AsT4EnhnSOq3wyaTIYeez6OEBlo338yKF+sttopvzuW20xniB6MEHcD37GO1x4V/oYIiNz8TBvh1CrBbYSj4rOtkbJ82Wzgv7R+b7OL8t3cZtXazRk/3dE3BgT25orlY64Z3yo2fgSs1Wcv93oLRKTSO8DNUNxU6MNkuLb3l9oam6qTiug6PpxOf4WeSOiV/8/Vt8i2FFv4r0f1BPPsKvIUKnWtVhufe9f3Nu2Hy4Y0ua9PAf6SvHfbInd+FF7pQ3otLXo5t/Zoq2ZDPwxkbk8dFGhiVmlSfxRKWKAzQnqiH3CNDNKbxl6R4ckqS0s10rt2ytJOBBKtEmt4j3eBpHrhmR5jS6NHbLwUuhlW27AVlW5fEsk5zd3PF+wLzyE431KItYAVYrj1gKEffWqPSJyTv9cqhY7ARL82+hG6BzflugARH6u0z8KlqANIFcitlY59DcaQ3syv0SF0ncTP7jPfkMa8CwUjHwKcNF2OSw9Vrz9gJA5u+xnh0swj/4EtgmEk3CMnawCIiuQjhFIaQpzFlKqenZVIZ4kecUjEqQ6KwsRNICRJvtkEQtzakJRp1ZqhOTb8w4v2YpaTq2++Vf+6v6wpgM9BjOkQI5sYZg/wOm1VZx/1RfKxID174dUBQcFReKD7kTtLUNBsGIDASQ41rEZ7nxrIKs05jyAqKjwIk2UGLeLrlYg72/+dWJUm8puVLsg8ARn/ZmBvvr+s6igHbgN6KXn1iSnDuFECFUYf/PZtiJ9V3QwK4MFdYH5D6Optmt2r4aKJr354QXQSE2z0pU2mgmpZAnZCBGHru8gIsd2P+B/koCVy5QeRulkbWLg5H+QdPTzvPEFwWCtJB4hQgeDW6PmHDjGj805O541VNt9Ev+YjtfBPPJHYgCdSXl/UDaWRSRcWkwlV+gsg6viLWoYmWuE2nHbHpfcMMAtBFkH4KAZuyk4izacYguDqdv4+/QghvkUtaEn3eAtJW9TH4WP4XA55Gygm5wmquBOn3qWBgHNkAmu36J2TpSF3MzF6FrSsis9z1PZxZeLdW0ZOhOXd055KyNvzre3h4mctfrkT/iYS4+88H2lAMtl0IsoVz+KJffGteMrcsRPQCrj3ekRrLAfBks/qVBLIwvDN3QeLUgh3ARUPdrMM9L2qT9LWm02pfPhE75mK+KPUJIrf8J2P5reMqYVM+PQ1gDSOKJ2ckEHSn71Td+ijwxn3ederP7n/uchBlGExBuD+PO2xE2SQbcRTlgJUviQXGaqV0qvyQLu6HCSwLt2h2ILRH7DKjpblr7f+qirmwOrjmLG23sY8OyDrj/Ez7U/QhZ3GFjdnj534oEx7ERqQdWfSx5GpbqXKntm4NcOzfEzLLPweYaWxPL4qlSjW5uUrh2NceMON7npKS66T3eFWG5ATrs3NdJC7wcFKCm4lg+yFfPE1Hpi9gDSVakox0BaLpyAWHQMLP9E5an1a7P5+iDFH20jfS42xmoliwXGIpqzTt5jC4fBBjzGO2ah6Iz4NDnfeN6B8IWZrjQH/vQ0Uq9k5/M+Ixa7dcOEHGrYla+5f//ssvDoy2ryZWwD2EB8ecIk2sC7ZsD3ac2mtXadIcouzG6mFYhGmqgqK/dXgiOvu9dB8e3nGCoKcfHU+LiPe8EOEIz5xFxtsMJ9QMpZTqewbapBa4btVpA5htOrH0dD/zYKx47qUtRI8zjVBH+/3mnwQODv9qxGP21s4fJ+PWhPl9bolnwjxiKZotqvt1b9almOYft+7B6WK9iEdpftr6HR0T0TnY2H04RF/P6agE6sXBxXSHzw2TqCTraWXTkGq9kWeQfVqpW71OL7hXZAAZ/DuI50mr01y9X9ch2/OZDDvSblff5XHUQYEZfzW8Xs1fKxHi/LA0yzDtlcn4V9Cf6PFn0P1wdrpHIPD5SLVn/Ok22YbVxbwjHKWFUI07hieid7BEhnh4/SxeFxInUqNSPC6E2V3k70LHuveqSifC19O9ipw21blNgcuUdV8w5qKmwPmvF3d/2+2I+UINget5enl79yXRXmPMhfUBQ18uqrezlm+mdD093uG1QPyaE7Hba7kAe4PqirT1ZzM1T2bCdArS/pxuJtAVGody5yEeBBz2BynkG3JuvkO2kBZ1ag1D1l+T011hHafOYs2JoSbniCRkpj1do/UEueOHWtVpftg1EbJU7KmsDopwN+MgWWQKLAV5RG/aZSC5fqhU7TCUIdcM8/bRz8Purb83cKPV7stiEpQkbfvBY+zUYOlF0Jlm4BZ2tU9wVUie0D1EPoGKgUNhxAXzGft2FyYO0YB822lh4LyL/fU2PHxnJeSxOjU3gcO5BksW2B9uLyS20yKThjdGGN6PdS4h7qJFCyInpEChH4c7vu2IL2EVNSWBBxjNn8gLOWgCST7oHQWbKsN4jH80sdWLoF0TLjt3ar6uewXa9vfXHPaQgI1ZYedPDppdR0ltJP8T0Ddo7ICvpDbNxeb1ubqdzXQWNflfdPhWAx2GFxjwnIYWQGZ7Qu9+pGOQPnTTQ7FSjLtBNe5WMP9ifHGEgiOny4eHm7OcNsgFxWPh+z32kYMefgAHR9468FixminmNOjevN8Q84GA1KSoBsHlZTqfxyzVHAZ91ZegS6isBQNMppH4xn+PutQ+1/IUlWYEhXxLeeZbkP+Mz7oambownPXHIRL2JOdoX5P1FDQlvOsGWl0lkP8i2ikYos0T8Fz+xngXwtI8YrO/HjOCsyxJAD2F41o8RnHUY7o4/tbG/pk9ZHZMjgm3fFvNT71v63Xx18foS/YRRmqBvdzOBDdElZFlz39py4VxPVhg/P/z3gIQIwrhMdzYxA1r4FHxD57ek4wVga8U5GSE8hh3Zu4RJOKyoqg3r86EWxIzLDB+K4/2i6NBV8F+Ax4z1PoETBAJ1AlVZB6jP7XNWBoKOlvO2GE+EC5TfjtHwj0T7t/5OvQcdE6y4Ag2OWyFaq6jnn9jUa4R8K0bYl2sV4cQgSwdOiLOEjIq8OjO74aVThFNLyxYZUkMZUhm2clBaiQRLHWGYnAZ2CMFfILA8qt0zH0DH8+vAx82sW0o6AKL2zFHdvVsdm5IlpTt9b5MvQVP80gYHgKLIBuQZToPXAaMYvEdhfuwGIEh/T8uaPcagSaS2UK/rRlSq19ykdElEOO2vwz6F9I5sMVwTBojfba0PaUjShAcLI/k94Nr7HJWrV6VVr7JbhrO4dXLMJqKtVG/2kDzGpi0nAnNAg+WzQU81pZNN49r4b/CrzmyJZGWMRiXVSNti1gigFGEIzjSAF5rBzE0sLZk++qTAp9S9zTiV3EIN0Sf3Qu1AN1fohdIuBtUu86Xh3eKokF1wSiZx/CK6f5bEge6C/cb8phNf0jbC6NcUALRvqbHW76omo3jK5xWGy8P7djVZ3xLfOW3Nqplz8xbv2kfad3dRbst/usC0YY7bt+U1hEB5XUnFp+JfRb1EXoxzbbpRWJhJgJ2K9gwgumXSSkwBH/aW+XKTORIqGF+u0sGESxVhWIJFRizlht3ZL8P6rDyfLf5Nrou4VwyvTItGgGq+2UBPyckKmRzi8flRhOdfNsKsziCW2xClmUbOFh9hW+28OPcp3KrbtgJVBqCJNBZ8e00YvDAetADggCJup9bZGC/L8RAGcQJwoiyvL7YMJQmMabQM5lOIPd0b4jgKFxLwhT+3avv9lH7YnBwsl/OBivvHJu843U/VA96PtW49tr6aytOV4ZmR72Zi5WI12dFIWH9Yq7cg0N4YhDEClSRh95tZA5xgmmMiwM5BaI6V1IFngT7215XIDNVoCkde/eaRZF866KAUIYlnDsE+TUDh/PTMpmmNAr58lGCq86QNmQhcn1Po9L1pcPWlN0Vva7/fbCrR876QjPQ33ORyERD08OXBXBPnHHwlfkdFiG1tcPJwWzr8lvPA+xL68MXoJzj3J8+r730rwjxrB5K2MOMmPM/ibtBbUC7FLLZPzcWge4tY4Y8RpBmN3DnIY56sM905KNBdUInmccw1TRf57thtL0zlJuD5awcbkyxqJyqNs4mVvnwAvCKt/ORY2Z+TpL5h9cvg+54/BdAmGa/8mUwPMJgD/j+Ei+kCkXtHRJphXrw/LUYXnqGrDkHWcLdmGIo3GV9Vla2a+Ukgz+EmeVCuyHAPPIwKBVcOofi81gdy3q7/kILjHwNnlodkivB2N679jxmdiTbZ8qbbDEoOnXJz1OuHVB1bqHAo34spj1w0i7uSlAKOHgWJcBgCP2gc8fRzXbeE1fRSAd9lv/L2Qi3T0a8tJyKdInZhsvBTT5N2K9jsW4fjIxSFEXimQ1xfrncnFu4An4EaM8L5zFw2n3HIJa+ET7EcTKxN8iz3EJutUDeFxhp4J8a1mmQpe3sRiM8gGRkAseEELoJUsq8N2kn1/yyn8JcczrYysUh2Kc96f8YZ/lVphZ8KGfYtrHbsR4nPej/UErlxSlZl8rf2dRD9YtqMVpu2nYt12ECe8d6GIcKRMSZR7joZL4peGqGAq5VNWD3rJrHrNL8avI1y0lJlmqJY5qTSDHkFPnCeqNgWGnb6ftjvbeq22e68Zyf0HKtCFdilInjJWO61IhvedFWQJbaRz7LNam3rnC514L793kbro8qp73EggZVwC08Ikr1jsK0D9dSxDka4c3vuJQ/TXlq8zTpqWIJGoUUsI32nvk5QdKP8BtIZ3vdf2W/onVsdNmvr8G2xC6yPbNC8/8jHDcsFRbrnyWp3MAV5rnl/XnA0vyTAzyupDhfZFX+1D3HtoijGiy+Z/Z46Rr6vaMBC5cG7t6FZpsfiMBfNS959HENTysf993pOvLJI4YOSRnNPY28dpSu82N5K6GsgFHQXtQppg2gJXvOBLRZXNaRGM7rnoDFetAwjxxrJKroWIe6XkuVgTodHSkQFCWfvAQqkJOEnATtjF9tDHLnd5deJr4sFuB0Gk/gExD7QQOyFFvq+CDj2Fx3laMqgV+5U3bQ8BIsazuFpPKaVzZvyg0xtbQaPCdwjG30mjW+gi2Kv/r/RKnzXyNnETeyKVTYuLXamoRCXjanGl3fCzVA9f+uUBgNhGsGK0/CDdKCrIMlrPA/UxkyIxlHqC/aKMUH2R4cTnQ9TPxUe6/iHlARF62OKidCxSetQ6zntA7AjiW8GIAmoHQ+vzAp0vMVvBw/Ssmac6i5a26gaG49X0dcWFrA6cw8pcQQ5uF13jBQGpz2g8eY07BHfrLkUuySt20JMutvFuwlJ3kqQG/RhDaP2Qz9wlUlSOT7118D/SGJt/SimEcVqiUmU+bOO3GR/7XDQoht5prI7O4YtUlrqHV6omu2bimiCshep2GtTUElZ8tbTQr4QZ9pLPSWHYnZltnRiQrTKHfDrZh64fIadAbKECjqVdIEeLUdXRhgEYTmdN8+G11HArDnnThiBX4ymQNdgM530zJ4fcr8H0e2InxI3TdQlWzXIPbJGwidcpskKy6GgUtLaD6PVaw5DLgqVlhka07Jhqgv3CmRGBnoXTAte6bbeoOzqf7Jxf3VwoYIed3l+Cd62bv9/od7IQzHyEr0oUPdteDB753/imNt0pwBPvmQX/TGvMzywKtW0yIR0t8jb8j/GmMj123/B+a5uPowcdXR2Fu6qYeiHhK1u2PQJgWG0KF7UlAbXveSx/hZI3llBxYPfjLmMUM0g4CTQuFGAj6Rw6N3qyNLxUmgJ6VHC/OBQPmu36Ft0NjxrCh8cNC7x2KELFzQxq8Jk1BUOzYUZkcOCtii9qMbW2h6rrxs3W+iWAx+zrY7chzaNz64QMKtOSlbDbECqsTN70Xlugb9FuzkE5jpxqadx6JyqGSMW3DoAP8g2eIBMOSYiii/Z/6m04fdb9jlOyddjwqQHA1K0Ik7mRARqcIHWqSjttoJ+VrCqtRg0o+82l5UgVjnccXv6/rRjLD/3JOV4tSHpv9JCG9iwl6NLEjSxIIHx1JYj6Jd7peMrNfG/gxTYhhBvn5qLyUt1t9EEclMtKuGkXE/w4QoerCvvMQnnqYK4gTEMJNtVdIRoVCdH/n2ZbvC6kYpIEDajtBL6DdH7A2TSVTIJn32mwJL0N1+0ZDHxGhSe0pFIMgA0j/7x4Jnt53hCEoKCzcs0Br981YlPdVY2AiJEPEXV/9aMh3ZcX4b4Ny1XHFkiIMtwtCc8ysrUw9JICUchicN4BCHKbifzQANwi+ziRI/jUqGhumlxp7s31niXiEXpO3jXhb+o1MZdiB/86bIr4orPNnzg8pK8U67JVLTP/ARlRvGmKvkZ/nKN3wW5HhkAR/jAbHggbuQrqBbRHKtpaai3l1iPcaSAE53dfb2Tg5/janUq4j6/czvPnXautQbZojSMGomI4AJDgb4nl02II635VxSmEeIO13Vv4wyo1lKegRFwIupRhALlQYYvgXNbNMEIgknXOzvB1RApXu1SAkBNuNn8/iHiX+GH0z9OwAXYfNhW3HR774BU/dzvhESbCclDXEZeSxrruwB3HeL6SjtJnLrd0QfpbxPjdEANfRNZZlgu7xNr85x4No45QA2jB1fzimxSLM0FjZ4qX8I8Z2WXXG1QW4zDiFWBwgn48NA4iPS+M7KA9HmAaJa1+xf9jBCmOF6QQTf6C446le9s3BssRUtatMEMhknWOyfekkFVDq3WQGPXGcioEbeVQ68eZPwVyAy1sI0QlTyNmH77+/ybT1PHmTWyMMiQ2KEmSQfhZ/UpgUM1Ans5TZKjjJ1VmzRjjyESUaS3j3d2sy5xTQ9oI11w2ghcEjkCpK/6oAL9XxP5bwTW1mmzpnFzmnhfqYISZRs+6zYOLlB+Tq7rcQaz2wuATP3qg75/QudfnVoKRCntG1Ev3Vb3mosanPfeQTUJPVo8ZiZmhvAiXrF0gZ2/NX/qyx4iAXpOmqVzKZmO4Mqp7+hF/RO8w/aab6BQdK/GxdtMgwzVBwdKSOUbySMhoMJV2agsYIMBm10JEJrEQqW3L75HZoIiigrGLwK87EWx9GURDXXUhG+bF29hFAI8oU8GiFP6JWL9U8uOm8luGHT8bCf5L69ZnHGtzB3k98ylWBb4ZgW5gPBHKo+ZUw4WKictOPE+446bFmt1U3WzaAlkGXGinQE6r7eeQTG0ZLmunkckYwTHunvf0kFFD3XBikiiHN7U7DjBUtO2znxmgIVYf5LVYj6vres+y6QPyL0FipqvxnEueyw2AhPpyRS0rSUBImRpwhBSAk0xGiZUfUSehDJWOGR/rKXNGBiVcfXEttH/BtLq2PoRXx3fiUmKRxqbucKJ4mPTCdC7bHXn1tmeVMC7dv+Qf2a69B0+YLzvy0uHixg4cT3EM4T07TiyLGiOwQ+TeLW1LnW4WqhJWAKFU/ecsnl9sVp6ZFmP4k9+fW03mC9bFEgiHd34tHrND/cw6BXUCAMPbjkhBzKpurkNyyb1dpTXWTkLqfWnM1KxwGpXDRDO5biuiu+MMrVamnA0uLcO2Jjy47Vt2RQZfQcQ6jAHeOehCagXb9Bw9DYA2gYAqzwwKPa+DUhpYcf7QMGvW0gtzKsR4ohveEiURzUnB+9mROPVLez6fz19VC93LwTsGBjHwyeNS3x9NrtrKsNq48Y0PlHqYFbm2uXp19jvNTT+X0rYgJRR/mY5x0DQu2cefQvIOs99N7RZh8BtwbHCfU1jqrAkP572tnD308WE2phFzq//r2dciPMrEAtbjefHpIcF5MW3G4+3E2htV4hFOJthl11q8xJCdbJcVEBRtGjpuvxZW6f4Xg+tzBOwlxCpzAz39vEGumGt2w0yySsvBrGEFyaCGFDkwPy+PN51RVTqYmsOD+bLVVJbcBjKw+c8drH00vXkFlpsibnPne/ugSZp9OnRsw0ppqT/Q2iQVTYtYQ7IuS4IKttL4aqF6FLRt34Ay3IUWDCOFib38XXljrV7YBe1eh/UR2G7vhJytRRrhRjSV5Hy6YQ6/LTAbk+JdbFYxGQWTNwgldzBRUJrtzXNUgnO7reE9xhNJIH6ay6g2a3ICjy3+e4NWEiBkVhso5jQyE1lH/xeuv1rX7YQMvqtaHqI/iDhl34Mfy/0JP5jwkDfy6EMZ7zOlmPKz1g5XQdA9DO5jSueGPy6cO7rJoCTYJQ3leJX3+VJLD/fCqevJ14+agJIsPf+a8RDGJtjqYTKApEDc8ztIvtQLFtDdTQ8hg6Bx2/AnyZJjy6TLP45pMcH2zbuzLUdQVa5Izj39QjD2hzWCNNhT13hS4Zp6yW1+s/9ZzUeyaXbijNNDXmSEs6uraEWZffDMkXlNqXXIiHfJsB0xmNMIRop11BvYs75GNX+nE/S6gfnUGt0/+hXzq0Mksy//kGthWMkXkMA021QTlXsDnRlft6EJHH1WP86TEB0aHP27yFG5Nc/V+nI5Js9OiHw6OgjZBmgX/9yp1yXJB1z4uhqiuES9QxvHMdcgyYMBZq83uFjNu5D5H10DXzPu1lP0lZcaaZsYmkqKljQ5hl+ZNgFb/QrnB/8NlbhGNrdV4hwBdvwqOj0fJCHsDuN7Snr3iGHHeXA+s/KJg/8C6P5ZNE3JpIp3pI6AK2OetCbAH6NZlNFdfgufzKeFerZUNEIlePbohWQ+qAzW81H8p/pJdEKDbzie86i9N9IQoTbtJtTIhCIPzWzTiGEfJFRusT3/wu3EKBwRM4j15dzm7RNqhp+Dk9Yobr1mu6i/a2ytkWvdOBUUW5wHeRnLRcztA/wZiEb+/f2u/UP6imbSadZ77L8IrxBY5pfujGpafIwDiWxkgySZjP3GUFQnyceYx2DXZzlCwjjj3jtMbdVRAIjzC7e37E+0/C/aLnoXNoBb3FeXNCXn9skWGO0it/m3ubTh8i8EUGGC++qM1j8jSDuEFIDbn5iTZkSD1foZP16taFHhgVabuRdj0bfN5aQ6gaMybQB67SxORiZABwfBPTge3I+Eo2+8Z3otyBSKAl/b9aIWTaHOAx6EFWYM66sdQ1XFFVsqv366PmWX7GChTUePKkcyYRLI0W4wgVuGdjNp+kVltbCSs1+N+rXsnkZrWwGVQsnJQxw9WYyvFVH5X/1iFflVLQ65L0aXJ30OHWCf2kYnvzNfEu+OWnqLBgBtOZ+wf0ALpfahd/mByE2HDsGds1evWRgG/jzGOc1XgDS58GxCwtal1sbdSrA583yeIYZqoPPcxOi3FmMNJapFsnKJIbbUeLi/R1MjxBn8dt6FEa20e4JckFv/wN0Z7HYAZGsSEChE9KtITFf9CoRUjyBj4i7yTw2h59ul46n/vWxfET2lBeodzpFEHEy4l7gg0rYyJq6ClL2iKBOllz16H83vjcuoAtbn1HWKU7r5aVl5UtFpcXb02UFYS6WC0HIIjXqLo9pimQPWSXLJqVZEjUHPJ/YP2eYs/YCv0wyAG4i9r29DzoFWDGrPgngIN7f+XxWB1WuyTcEJBo5WTPuK73T4yXHPi7C3j0Z4zsOm8FiE+XhJZxOOcAFbfmDF8Pv8845Nnu23gu5+I6+Z0q3b0dO/6bESHehPlJQ05wVrGoiUwxPND45iY7pwMMk5Y7JqazdhZ/O+j5S39StXWXpVlU+rsWNPoP2Y1qje4l4p6JnraEefhCvhLzU0aN7CBj5l4FoWDfGMzBO/ag3A4BYW+izj5laEsJ2HWqwCbRHFLrpI4uWEwC3isFl457VnUmaXm/qyE2If4EgNXFkdDdN/9TvfIju/yH5/cNaAC0KcNJyKJZBYRfgVl/Bmbj8s5h6U9rWE0LGPT5ojPEQjPPREd0kC4d1FtjpWm05DqMhqkk07QRLS5J1h9Si4MZ1pF7GUHIAjxjmw3iBXQFy1ScBxCggxunYgByCzgrZssUa7JFuWpURbUtkQ1vNzedibAxMBiQaEjfLQM+elhIY8mIEweO3NlWtmEu8FSBdIVSZXDVgkrpsaGIF3ujvMNOippFLG2x/DSzJC2IlRppJJyqatkySUYQOVJiAzF1OwtI8SznNkuhPHBomlxhMhK4njVUzYkdh+OZndny44hLJvjqkOEC+RVUV1wdbItRBrJEdvP9FTDKUeUa01RY2U0c3Y3kyudyroyMZbpsAztu0M3VNRAWifZEySpCWE70I8jJax2NH7VfbAUbgP2/y52drmwTjg8ArAww+ioTlbGL0J07lE6XCYcEku5eJKVlNtZdzuhBmonF9JfUwRlcb2WHxNSGSxRMAAAA";function xd(i){let t=7,e=()=>(t=t*16807%2147483647)/2147483647;function n(G,X,N){let A=document.createElement("canvas");A.width=G,A.height=X,N(A.getContext("2d"),G,X);let P=new ui(A);return P.colorSpace=We,P.anisotropy=8,P}function s(G,X){return n(512,512,(N,A,P)=>{N.fillStyle=G,N.fillRect(0,0,A,P);for(let R=0;R<260;R++){let z=e()*P,U=2+e()*9,J=.004+e()*.012,L=e()*6;N.strokeStyle=e()<.7?X:"rgba(190,110,60,.14)",N.lineWidth=.5+e()*2.2,N.beginPath();for(let D=0;D<=A;D+=8)N.lineTo(D,z+Math.sin(D*J+L)*U);N.stroke()}})}let r=s("#4a1c0e","rgba(20,4,0,.45)"),o=new Xe({map:r,roughness:.38,clearcoat:.6,clearcoatRoughness:.25}),a=new Xe({color:7211784,roughness:.32,clearcoat:.8,clearcoatRoughness:.2}),l=new xn({color:14724424,metalness:1,roughness:.3}),c=new xn({color:9067044,metalness:.95,roughness:.34}),h=(G,X=.6,N={})=>new xn(Object.assign({color:G,roughness:X},N)),f=new Xe({color:15855592,roughness:.12,clearcoat:1});function u(G,X,N=0,A=0,P=0,R=i){let z=new ie(G,X);return z.position.set(N,A,P),z.castShadow=z.receiveShadow=!0,R.add(z),z}let p=(G,X,N,A=.02)=>new _r(G,X,N,3,Math.min(A,G/2.1,X/2.1,N/2.1)),d=(G,X=48)=>new us(G.map(N=>new dt(N[0],N[1])),X),x=G=>new tn(G,24,18),m=(G,X,N,A=24)=>new je(G,X,N,A),_=(G,X,N,A,P,R,z)=>{let U=u(new Ue(G,X,10,48),N,A,P,R,z);return U.rotation.x=Math.PI/2,U},v=(G=0,X=0,N=0)=>{let A=new de;return A.position.set(G,X,N),i.add(A),A};function b(G,X,N,A=.1){let P=v();u(p(G,X,.09),l,0,0,0,P);let R=u(new Je(G-.07,X-.07),new xn({map:N,roughness:.55,metalness:.15,emissive:16777215,emissiveMap:N,emissiveIntensity:A,envMapIntensity:.4}),0,0,.047,P);return R.castShadow=!1,P}function y(){let G=v(0,3.6,-1.17);u(p(3.12,.96,.07,.03),l,0,0,-.04,G),G.add(un(3.04,.88,(A,P,R,z)=>{Cn(A,0,0,P,R,R*.19),A.strokeStyle=Ke(200),A.lineWidth=5,A.strokeRect(R*.23,R*.23,P-R*.46,R*.54),["\u5149","\u6D41","\u5FB7"].forEach((U,J)=>Qn(A,U,P/2+(J-1)*R*.66,R*.51,R*.49));for(let U of[-1,1]){let J=P/2+U*R*1.3;_i(A,J,R/2,R*.12),Ss(A,J,R*.34,R*.09,U,R*.035,200,1.5),Ss(A,J,R*.66,R*.09,-U,R*.035,200,-1.5)}},{depth:.085}));let X=un(2.2,.55,(A,P,R)=>{let z=P/2,U=R*.62,J=R*.25;for(let L=-6;L<=6;L++){let D=-Math.PI/2+L*.29;xr(A,z+Math.cos(D)*J*.9,U+Math.sin(D)*J*.9,D,R*(L%2?.24:.34),R*.05,200)}A.fillStyle=Ke(230),A.beginPath(),A.arc(z,U,J,0,7),A.fill(),Ss(A,z,U,J*.72,1,J*.16,110);for(let L of[-1,1])yn(A,z+L*J*1.3,R*.8,z+L*P*.47,R*.88,R*.11,5),Ss(A,z+L*J*1.9,R*.6,R*.17,L,R*.07,220,2)},{cut:(A,P,R)=>{A.moveTo(0,R),A.quadraticCurveTo(P*.28,R*.55,P*.38,R*.2),A.quadraticCurveTo(P/2,-R*.2,P*.62,R*.2),A.quadraticCurveTo(P*.72,R*.55,P,R)},depth:.07});X.position.set(0,4.34,-1.17),i.add(X),[["\u7956\u529F\u5B97\u5FB7\u5343\u5E74\u76DB",1.93],["\u5B50\u5B5D\u5B6B\u8CE2\u842C\u4EE3\u69AE",-1.93]].forEach(([A,P])=>{let R=v(P,2.45,-1.02);u(p(.56,3.1,.07,.03),l,0,0,-.04,R),R.add(un(.5,3.04,(z,U,J)=>{Cn(z,0,0,U,J,U*.17),[...A].forEach((L,D)=>{let H=J*.1+D*J*.8/6;Qn(z,L,U/2,H,U*.52)})},{depth:.07}))});let N=un(3.3,1,(A,P,R,z)=>{A.strokeStyle=Ke(230),A.lineWidth=12,A.strokeRect(4,4,P-8,R*.1),Ph(A,8,R*.165,P-8,R*.165,R*.025),yn(A,20,R*.31,P-20,R*.31,R*.09,14),_i(A,P/2,R*.37,R*.15);for(let U of[-1,1]){let J=P/2+U*P*.445;yn(A,J,R*.36,J,R*.96,R*.085,4),_i(A,J,R*.37,R*.1),yn(A,J-U*P*.04,R*.45,P/2+U*P*.14,R*.36,R*.05,8)}},{depth:.06,cut:(A,P,R)=>{A.moveTo(0,0),A.lineTo(P,0),A.lineTo(P,R),A.lineTo(P*.9,R),A.bezierCurveTo(P*.91,R*.55,P*.8,R*.6,P*.72,R*.44),A.bezierCurveTo(P*.66,R*.58,P*.56,R*.38,P*.5,R*.56),A.bezierCurveTo(P*.44,R*.38,P*.34,R*.58,P*.28,R*.44),A.bezierCurveTo(P*.2,R*.6,P*.09,R*.55,P*.1,R),A.lineTo(0,R),A.closePath()}});N.position.set(0,2.5,-1.07),i.add(N)}function E(G,X,N,A,P){u(p(G,.11,X,.03),o,0,N-.055,P),u(p(G-.06,.03,.03),l,0,N-.115,P+X/2-.02);let R=G-.3,z=un(R,.4,(J,L,D)=>{Cn(J,0,0,L,D,D*.2);for(let H of[-1,1])yn(J,L/2+H*D*.45,D/2,L/2+H*(L/2-D*.4),D/2,D*.14,6);J.fillStyle="#000",J.beginPath(),J.arc(L/2,D/2,D*.34,0,7),J.fill(),J.strokeStyle=Ke(230),J.lineWidth=D*.04,J.stroke(),J.fillStyle=Ke(255),J.font=D*.46+"px Tho, serif",J.textAlign="center",J.textBaseline="middle",J.fillText("\u58FD",L/2,D/2)},{depth:.045});z.position.set(0,N-.33,P+X/2-.09),i.add(z);let U=N-.1-A;for(let J of[-1,1])for(let L of[-1,1]){let D=J*(G/2-.14),H=P+L*(X/2-.13);u(p(.17,U,.17,.05),o,D,A+U/2,H);for(let j of[N-.56,A+.3])u(p(.2,.05,.2,.02),l,D,j,H);u(p(.26,.13,.26,.06),l,D,A+.065,H)}}E(3.9,1.5,0,-1.9,-.45),E(3,.95,-.82,-1.9,.9),y();function g(G,X,N,A){let P=new _n;return P.moveTo(0,0),P.quadraticCurveTo(X,G*.45,0,G),P.quadraticCurveTo(-X,G*.45,0,0),u(new fs(P,12),N,0,0,0,A)}let M=n(512,512,(G,X,N)=>{G.fillStyle="#c8913c",G.fillRect(0,0,X,N);for(let A=0;A<1400;A++)G.fillStyle=e()<.5?"rgba(90,50,10,.07)":"rgba(255,225,150,.06)",G.beginPath(),G.arc(e()*X,e()*N,1+e()*7,0,7),G.fill()}),O=n(1024,256,(G,X,N)=>{G.fillStyle="#666",G.fillRect(0,0,X,N),G.lineCap="round";for(let A of[N*.18,N*.82])Ph(G,0,A,X,A,7);for(let A=0;A<6;A++){let P=(A+.5)*(X/6);_i(G,P,N/2,N*.2),Ss(G,P+X/12,N/2,N*.16,A%2?1:-1,12,220)}});O.colorSpace=Kn,O.wrapS=ki;let C=new Xe({map:M,metalness:1,roughness:.24,clearcoat:.5,clearcoatRoughness:.15,envMapIntensity:1.7}),V=C.clone();V.bumpMap=O,V.bumpScale=6;let q=(G,X,N,A,P,R=40)=>{let z=new qn(G.map(H=>new F(...H))),U=new Un(z,R,1,14),J=U.attributes.position,L=new F,D=new F;for(let H=0;H<=R;H++){z.getPointAt(H/R,D);let j=X+(N-X)*(H/R);for(let W=0;W<=14;W++){let ct=H*15+W;L.fromBufferAttribute(J,ct).sub(D).multiplyScalar(j).add(D),J.setXYZ(ct,L.x,L.y,L.z)}}return u(U,A,0,0,0,P)};{let G=v(0,0,-.45);u(p(.62,.06,.4),o,0,.03,0,G),u(p(.54,.05,.34),l,0,.085,0,G);for(let X=0;X<3;X++){let N=X*Math.PI*2/3+Math.PI/2,A=Math.cos(N),P=Math.sin(N);q([[A*.15,.36,P*.15],[A*.22,.27,P*.22],[A*.17,.17,P*.17],[A*.21,.12,P*.21]],.055,.028,C,G,20),u(x(.045),C,A*.19,.3,P*.19,G)}u(d([[0,.26],[.15,.27],[.25,.34],[.29,.44],[.26,.53],[.2,.58],[.2,.62],[.255,.65],[.26,.68],[.22,.69]],96),V,0,0,0,G);for(let X of[.34,.58,.66])_(X===.34?.25:X===.58?.205:.262,.012,l,0,X,0,G);u(d([[.23,.68],[.2,.74],[.13,.81],[.06,.85],[.06,.88],[0,.88]],96),V,0,0,0,G);for(let X of[-1,1])q([[X*.24,.54,0],[X*.37,.6,0],[X*.39,.73,0],[X*.3,.79,0],[X*.26,.69,0]],.036,.022,C,G),u(x(.03),C,X*.39,.73,0,G);u(x(.065),C,0,.93,-.01,G).scale.set(1,.85,1.25),u(x(.048),C,0,1,.07,G),u(x(.026),C,0,.985,.115,G);for(let X of[-1,1])u(new Be(.016,.05,10),C,X*.03,1.052,.06,G).rotation.z=-X*.5,q([[X*.04,.93,.05],[X*.05,.875,.09]],.022,.018,C,G,8);q([[0,.94,-.08],[0,1.02,-.13],[0,1.08,-.08]],.028,.008,C,G,16)}for(let G of[-1,1]){let X=v(G*.82,0,-.3);X.scale.set(G<0?1:-1,1,1),u(p(.42,.05,.28),o,0,.025,0,X),u(new tn(.15,40,20,0,Math.PI*2,0,Math.PI/2),V,-.01,.07,0,X).scale.set(1.15,.6,.85),_(.15,.014,C,-.01,.07,0,X).scale.set(1.15,.85,1),q([[.13,.085,0],[.2,.1,0],[.235,.15,0]],.032,.026,C,X,12),u(x(.035),C,.245,.16,0,X).scale.set(1.3,.9,1);for(let[N,A]of[[.1,.11],[-.1,.11],[.1,-.11],[-.1,-.11]])u(x(.035),C,N,.07,A,X).scale.y=.6;for(let N of[-.045,.045]){q([[.02,.15,N],[-.035,.37,N],[0,.6,N]],.015,.022,C,X,16);for(let A of[-.04,0,.04])q([[.02,.165,N],[.085,.15,N+A]],.01,.004,C,X,6)}u(x(.13),V,-.03,.66,0,X).scale.set(1.25,.82,.8);for(let N of[-1,1])for(let A=0;A<6;A++){let P=g(.3-A*.018,.05,C,X);P.position.set(.03-A*.012,.73-A*.028,N*(.095+A*.004)),P.rotation.z=1.85+A*.1,P.rotation.y=N*.12}for(let N=-2;N<=2;N++)q([[-.14,.66,N*.02],[-.27,.62,N*.04],[-.34,.5+Math.abs(N)*.02,N*.055]],.022,.004,C,X,16);q([[.06,.69,0],[.18,.8,0],[.11,.93,0],[.07,1.05,0],[.12,1.13,0]],.052,.022,C,X,48),u(x(.037),C,.13,1.14,0,X).scale.x=1.3,q([[.16,1.138,0],[.3,1.1,0]],.017,.003,C,X,10);for(let N of[-.028,.028])u(x(.008),h(1707269,.2),.145,1.15,N,X);q([[.11,1.175,0],[.06,1.2,0],[.01,1.18,0]],.009,.003,C,X,10);for(let N=0;N<5;N++){let A=new de;A.position.set(.3,1.09,0),A.rotation.y=N*1.26,X.add(A),g(.085,.035,C,A).rotation.x=.5}u(x(.018),l,.3,1.11,0,X)}for(let G of[-1.5,1.5]){let X=v(G,0,-.66);u(d([[0,0],[.13,0],[.135,.04],[.085,.08],[.082,.5],[.115,.58],[.12,.6],[.095,.6],[.075,.52]],64),V,0,0,0,X);for(let N of[.09,.3,.48])_(.087,.009,l,0,N,0,X);for(let N=0;N<9;N++){let A=N*2.4,P=.015+N%3*.018;u(m(.005,.005,.45,6),h(9198124,.9),Math.cos(A)*P,.68,Math.sin(A)*P,X).rotation.set(Math.sin(A)*P*1.4,0,-Math.cos(A)*P*1.4)}}let k=new F(0,0,.02);{let G=v(k.x,0,k.z),X=n(1024,256,(N,A,P)=>{N.fillStyle="#eef0ec",N.fillRect(0,0,A,P),N.strokeStyle=N.fillStyle="#1d3f8c",N.lineWidth=9;for(let R of[30,226])N.beginPath(),N.moveTo(0,R),N.lineTo(A,R),N.stroke();N.font="bold 120px "+gd,N.textAlign="center",N.textBaseline="middle";for(let R=0;R<4;R++)N.fillText(R%2?"\u798F":"\u58FD",R*256+128,132),N.lineWidth=6});u(d([[0,0],[.15,0],[.17,.04],[.25,.13],[.26,.22],[.23,.3],[.25,.33],[.215,.33],[.2,.29],[0,.29]],64),new Xe({map:X,roughness:.14,clearcoat:1}),0,0,0,G),G.children[0].rotation.y=-Math.PI/4,u(m(.2,.2,.02,48),h(9274745,1),0,.29,0,G)}let K=[],Q=n(64,128,G=>{let X=G.createRadialGradient(32,86,2,32,76,52);X.addColorStop(0,"rgba(255,255,230,1)"),X.addColorStop(.3,"rgba(255,200,80,.95)"),X.addColorStop(.65,"rgba(255,110,20,.45)"),X.addColorStop(1,"rgba(255,80,0,0)"),G.fillStyle=X,G.beginPath(),G.moveTo(32,4),G.bezierCurveTo(44,46,62,70,56,96),G.bezierCurveTo(48,128,16,128,8,96),G.bezierCurveTo(2,70,20,46,32,4),G.fill()});for(let G of[-1.2,1.2]){let X=v(G,0,-.18);u(d([[0,0],[.18,0],[.185,.03],[.15,.06],[.16,.09],[.07,.14],[.035,.22],[.055,.27],[.095,.33],[.09,.38],[.04,.44],[.03,.52],[.05,.56],[.03,.6],[.035,.66],[.13,.71],[.135,.735],[.11,.735],[0,.72]],80),C,0,0,0,X);for(let[P,R]of[[.165,.05],[.095,.355],[.133,.728]])_(P,.01,l,0,R,0,X);u(m(.056,.06,.46,32),h(11735564,.35,{emissive:2753024}),0,.96,0,X),u(m(.004,.004,.04,6),h(2236962,1),0,1.21,0,X);let N=new Ri(new hi({map:Q,blending:ms,depthWrite:!1,color:16763024}));N.center.set(.5,.15),N.position.set(0,1.21,0),N.scale.set(.1,.22,1),X.add(N);let A=new Ii(16752704,1.6,5,1.8);A.position.set(0,1.35,.2),X.add(A),K.push({f:N,l:A,p:G})}let tt={},$=(G,X)=>{let N=new de;X(N),N.visible=!1,i.add(N),tt[G]={g:N,t:0}},at=h(3107626,.55,{side:ye});$("hoa",G=>{u(d([[0,0],[.11,0],[.16,.12],[.17,.24],[.07,.4],[.065,.5],[.11,.55],[.085,.55],[0,.5]]),f,-1.66,0,-.1,G);let A=h(15899572,.5,{side:ye}),P=h(16773870,.5,{side:ye});[[0,1.3,0],[-.22,1.08,.06],[.2,1.12,.03],[-.06,.96,.17],[.14,.9,.16]].forEach(([R,z,U],J)=>{u(new Un(new Wi(new F(-1.66,.45,-.1),new F(-1.66+R*.2,.8,-.1+U*.3),new F(-1.66+R,z,-.1+U)),16,.011,6),at,0,0,0,G);let L=new de;L.position.set(-1.66+R,z,-.1+U),L.rotation.x=.35,G.add(L);for(let D=0;D<2;D++)for(let H=0;H<8;H++){let j=new de;j.rotation.y=H/8*Math.PI*2+D*.4,L.add(j);let W=g(.15-D*.03,.07,J%3===2?P:A,j);W.rotation.x=1.05-D*.6}u(x(.028),h(15254842,.6),0,.02,0,L)});for(let R=0;R<6;R++){let z=new de;z.position.set(-1.66,.55,-.1),z.rotation.y=R*1.1,G.add(z),g(.36,.13,at,z).rotation.x=.9+R%2*.35}});function st(G,X,N,A,P){u(d([[0,0],[A*.5,0],[A*.3,.05],[A*.25,.13],[A,.17],[A*1.05,.2],[A*.95,.2],[0,.18]]),c,G,X,N,P)}$("qua",G=>{st(1.64,0,-.1,.3,G),u(x(.15),h(11122746,.55),1.64,.34,-.1-.04,G);for(let A=0;A<5;A++){let P=new Wi(new F(-.2,.08,0),new F(0,-.05,0),new F(.2,.1,0)),R=u(new Un(P,16,.036,10),h(14267946,.45),1.64+(A-2)*.012,.23,-.1+.08+A*.04,G);R.rotation.y=(A-2)*.09}[[-.17,.27,.07,15235343],[.18,.27,.06,15235343],[.1,.42,.03,12788250],[-.11,.42,.02,14239772]].forEach(([A,P,R,z])=>u(x(.08),h(z,.45),1.64+A,P,-.1+R,G))}),$("tra",G=>{u(p(.62,.035,.24),a,-.62,.018,.14,G);for(let X of[-1,0,1]){let N=-.62+X*.19;u(d([[0,0],[.04,0],[.07,.1],[.062,.1],[.038,.015],[0,.015]]),f,N,.035,.14,G),u(m(.058,.058,.004),h(X?9071134:12572902,.05),N,.115,.14,G)}}),$("ruou",G=>{u(d([[0,0],[.09,0],[.13,.08],[.13,.18],[.04,.31],[.033,.42],[.05,.45],[0,.45]]),f,.95,0,.1,G),_(.128,.008,l,.95,.13,.1,G),u(x(.038),a,.95,.47,.1,G),u(p(.5,.035,.2),a,.52,.018,.17,G);for(let X of[-1,0,1])u(d([[0,0],[.028,0],[.05,.075],[.043,.075],[.025,.012],[0,.012]]),f,.52+X*.15,.035,.17,G)});let ot=-.82;$("banh",G=>{let X=h(3495711,.7),N=h(14272906,.8);[[0,0],[0,.13]].forEach(([,A],P)=>{let R=new de;R.position.set(-1.1,ot+.065+A,.82),R.rotation.y=P*.3,G.add(R),u(p(.38,.125,.38,.025),X,0,0,0,R);for(let z of[-.09,.09])u(p(.014,.135,.39),N,z,0,0,R),u(p(.39,.135,.014),N,0,0,z,R)}),st(-.62,ot,1.14,.17,G),[[0,.24,0],[-.07,.23,.04],[.07,.23,.04],[0,.23,-.07],[0,.31,0]].forEach(([A,P,R],z)=>u(m(.055,.06,.055),h(z%2?13212245:14200938,.65),-.62+A,ot+P,1.14+R,G))}),$("co",G=>{u(m(.6,.57,.035,64),c,.05,ot+.018,.88,G),_(.59,.016,l,.05,ot+.04,.88,G);let X=(N,A,P,R)=>{u(d([[0,0],[P*.6,0],[P,.05],[P*.93,.055],[P*.55,.018],[0,.018]]),f,N,ot+.035,A,G),R(N,ot+.06,A)};X(-.2,.74,.21,(N,A,P)=>{let R=u(x(.14),h(12595228,.75),N,A-.01,P,G);R.scale.y=.62;for(let z=0;z<90;z++){let U=e()*6.28,J=Math.sqrt(e())*.13;u(x(.011),h(13910826,.6),N+Math.cos(U)*J,A-.01+.087*Math.sqrt(Math.max(0,1-(J/.14)**2)),P+Math.sin(U)*J,G).castShadow=!1}}),X(.26,.86,.27,(N,A,P)=>{let R=new Xe({color:13208108,roughness:.42,clearcoat:.5}),z=(U,J,L,D,H,j,W)=>{let ct=u(x(U),R,N+H,A+j,P+W,G);return ct.scale.set(J,L,D),ct};z(.12,1.3,.8,.95,.02,.08,0),z(.06,1,.9,.9,.16,.1,0);for(let U of[-1,1])z(.075,1.35,.6,.3,.03,.13,U*.1).rotation.z=.45;u(new Un(new qn([new F(N-.08,A+.1,P),new F(N-.155,A+.16,P),new F(N-.165,A+.215,P)]),14,.028,10),R,0,0,0,G),z(.034,1.15,1,.85,-.172,.222,0),u(new Be(.01,.035,8),R,N-.218,A+.216,P,G).rotation.z=Math.PI/2+.15,u(x(.022),h(10292504,.7),N-.232,A+.206,P,G),u(x(.016),h(10295826,.7),N-.17,A+.257,P,G).scale.set(1.5,.8,.4)}),X(-.28,1.08,.13,(N,A,P)=>{for(let R=0;R<6;R++)u(m(.028,.028,.1),h(13209469,.6),N+(R%3-1)*.06,A+(R>2?.045:0),P,G).rotation.x=Math.PI/2}),X(.18,1.14,.12,(N,A,P)=>{u(x(.075),h(7311156,.7),N,A-.01,P,G).scale.y=.5})}),$("trau",G=>{st(.98,ot,1.16,.2,G);for(let X=0;X<7;X++){let N=new de;N.position.set(.96,ot+.205+X*.004,1.16),N.rotation.y=X*.9,G.add(N),g(.18,.11,h(4160812,.5,{side:ye}),N).rotation.x=Math.PI/2-.08}for(let[X,N]of[[0,0],[.07,.04],[-.04,.07]])u(x(.038),h(7114543,.4),.98+X,ot+.27,1.14+N,G).scale.y=1.35}),$("ma",G=>{let X=h(15318335,.75);for(let N=0;N<9;N++){let A=u(p(.3,.018,.22,.004),X,1.24+(e()-.5)*.02,ot+.01+N*.02,.74,G);A.rotation.y=(e()-.5)*.15}u(p(.11,.004,.11),h(11735564,.5),1.24,ot+.19,.74,G)});for(let G in tt)tt[G].g.visible=!0;return u(p(2.3,.84,.5),o,0,.42,-.98),u(p(2.32,.03,.52),l,0,.83,-.98),{flames:K}}function vd({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,inst:l,wood:c,lacq:h,gold:f,bronze:u,M:p,V3:d}){let x=new Xe({color:13144380,metalness:1,roughness:.25,clearcoat:.5,envMapIntensity:1.6}),m=N=>p({color:N,roughness:.55,side:ye}),_=m(10687502),v=m(14263580),b=p({color:14205850,roughness:.7}),y=(N,A,P,R=0)=>{let z=new de;return z.position.set(N,A,P),z.rotation.y=R,i.add(z),z},E=(N,A,P,R,z,U,J,L=!0)=>{let D=t(new Ue(N,A,Yt?6:10,Yt?20:40),P,R,z,U,J);return L&&(D.rotation.x=Math.PI/2),D},T=p({color:16756800,emissive:16747040,emissiveIntensity:7}),g=(N,A,P,R,z=9,U=!1)=>{if(Yt&&!U)return;let J=new Ii(16754768,R,z,1.7);J.position.set(N,A,P),i.add(J)};function M(N,A,P,R,z,U,J=i){e(R,.1,z,c,N,A+U,P,J),e(R-.05,.03,z-.02,f,N,A+U-.07,P,J);let L=un(R-.2,.42,(D,H,j)=>{Cn(D,0,0,H,j,j*.2),yn(D,j*.3,j/2,H/2-j*.35,j/2,j*.14,4),yn(D,H/2+j*.35,j/2,H-j*.3,j/2,j*.14,4),_i(D,H/2,j/2,j*.3)},{depth:.04});L.position.set(N,A+U-.31,P+z/2-.08),J.add(L);for(let D of[-1,1])for(let H of[-1,1])e(.13,U-.05,.13,c,N+D*(R/2-.1),A+(U-.05)/2,P+H*(z/2-.1),J),e(.18,.1,.18,f,N+D*(R/2-.1),A+.05,P+H*(z/2-.1),J)}function O(N,A,P,R=1){let z=new Xe({color:15659244,roughness:.12,clearcoat:1}),U=p({color:1916812,roughness:.2});t(s([[0,0],[.15,0],[.25,.13],[.23,.3],[.25,.33],[.21,.33],[.2,.29],[0,.29]]),z,N,A,P).scale.setScalar(R);for(let[J,L]of[[.2,.07],[.248,.24]])E(J*R,.008*R,U,N,A+L*R,P);for(let J=-3;J<=3;J++)t(n(.006,.006,.4,6),h,N+J*.025*R,A+.46*R,P-Math.abs(J)*.008),t(r(.011),T,N+J*.025*R,A+.46*R+.2,P-Math.abs(J)*.008)}function C(N,A,P,R=1){t(s([[0,0],[.15,0],[.12,.05],[.04,.14],[.08,.24],[.03,.36],[.035,.52],[.11,.58],[0,.57]]),x,N,A,P).scale.setScalar(R),t(n(.045,.048,.32,16),h,N,A+.73*R,P).scale.setScalar(R),t(r(.028),T,N,A+.93*R,P).scale.set(R,R*2,R)}function V(N,A,P,R=1){let z=y(N,A,P);z.scale.setScalar(R);for(let U=0;U<3;U++){let J=U*Math.PI*2/3+Math.PI/2,L=Math.cos(J),D=Math.sin(J);o([[L*.15,.25,D*.15],[L*.21,.14,D*.21],[L*.16,.02,D*.16]],.055,.03,x,z,12,8)}t(s([[0,.16],[.16,.17],[.28,.3],[.26,.42],[.19,.48],[.25,.54],[.2,.58],[.12,.7],[.04,.76],[0,.76]],64),x,0,0,0,z),E(.27,.012,f,0,.36,0,z);for(let U of[-1,1])o([[U*.24,.42,0],[U*.37,.48,0],[U*.37,.64,0],[U*.25,.6,0]],.034,.022,x,z,20,8);t(r(.07),x,0,.83,0,z)}function q(N,A,P,R,z){let U=y(N,A,P);U.scale.set(z*R,R,R),t(new tn(.24,32,16,0,Math.PI*2,0,Math.PI/2),u,0,.05,0,U).scale.set(1.2,.7,.9),E(.24,.022,x,0,.05,0,U).scale.set(1.2,.9,1),o([[.22,.08,0],[.34,.1,0],[.4,.18,0]],.05,.04,x,U,10,8),t(r(.055),x,.42,.2,0,U).scale.x=1.3;for(let J of[-1,1])o([[.02,.2,J*.05],[-.05,.42,J*.05],[0,.66,J*.05]],.018,.026,x,U,12,8);t(r(.14),x,-.03,.72,0,U).scale.set(1.25,.82,.8);for(let J of[-1,1])for(let L=0;L<5;L++)o([[.06-L*.02,.8-L*.04,J*.1],[-.15,.76-L*.05,J*.14],[-.33,.62-L*.04,J*.1]],.024,.004,x,U,10,6);o([[.06,.75,0],[.2,.86,0],[.12,1,0],[.08,1.14,0],[.13,1.22,0]],.055,.024,x,U,32,10),t(r(.04),x,.14,1.23,0,U).scale.x=1.3,o([[.17,1.23,0],[.33,1.19,0]],.018,.003,x,U,8,6),t(r(.035),f,.34,1.19,0,U)}function k(N,A,P,R,z,U){t(a(z+.1,U+.1,.08),f,A,P,R-.03);let J=un(z,U,(L,D,H)=>{Cn(L,0,0,D,H,H*.17),[...N].reverse().forEach((j,W,ct)=>Qn(L,j,D/2+(W-(ct.length-1)/2)*H*.72,H*.52,H*.5))},{depth:.06});J.position.set(A,P,R+.02),i.add(J)}function K(N,A,P,R,z,U){t(a(z+.07,U+.07,.07),f,A,P,R-.03);let J=un(z,U,(L,D,H)=>{Cn(L,0,0,D,H,D*.15),[...N].forEach((j,W)=>Qn(L,j,D/2,H*.1+W*H*.8/(N.length-1),D*.54))},{depth:.045});J.position.set(A,P,R+.02),i.add(J)}function Q(N,A,P){o([[N,A+.75,P],[N,A+.3,P]],.008,.008,c,i,2,5);let R=y(N,A,P);t(r(.24),p({color:12851215,emissive:11016712,emissiveIntensity:.9,roughness:.5}),0,0,0,R).scale.y=.85;for(let z of[-1,1])t(n(.1,.1,.05,20),f,0,z*.21,0,R);for(let z=-3;z<=3;z++)t(n(.005,.005,.22,4),v,z*.018,-.34,0,R)}{M(0,.67,-.6,2.2,.8,1.05),O(0,.67+1.1,-.45,.9),V(0,.67+1.1,-.8,.55);for(let L of[-1,1])C(L*.82,.67+1.1,-.6,.8),q(L*1.6,.67,-.5,1.25,-L);t(s([[0,0],[.12,0],[.07,.1],[.2,.14],[0,.13]]),x,.52,.67+1.1,-.5);for(let L=0;L<9;L++)t(r(.065),p({color:[15235343,14267946,8824878,12788250][L%4],roughness:.45}),.52+Math.cos(L*.8)*(L<6?.11:.04),.67+1.27+(L<6?0:.09),-.5+Math.sin(L*.8)*(L<6?.1:.04));t(s([[0,0],[.07,0],[.11,.12],[.05,.28],[.08,.36],[0,.34]]),new Xe({color:15659244,roughness:.12,clearcoat:1}),-.52,.67+1.1,-.5);for(let L=0;L<9;L++){let D=(Lt()-.5)*.34,H=.5+Lt()*.3;o([[-.52,.67+1.4,-.5],[-.52+D,.67+1.1+H,-.5]],.007,.007,p({color:4155942}),i,3,5),t(r(.05),p({color:L%3?15899572:16773870,roughness:.5}),-.52+D,.67+1.1+H,-.5).scale.y=1.3}let A=p({color:13215850,roughness:.9});for(let L of[-1,1])for(let D of[.7,3]){let H=L*7.2;for(let j=-1;j<=1;j++)e(.72,.13,1.6,c,H+j*.735,.67+.55,D);e(2.26,.07,1.66,c,H,.67+.46,D);for(let j of[-1,1])for(let W of[-1,1])t(s([[0,0],[.13,0],[.07,.08],[.12,.3],[.09,.43],[0,.43]],20),c,H+j*.98,.67,D+W*.68);e(1.7,.012,1.2,A,H,.67+.622,D);for(let j of[-1,1])e(1.7,.006,.1,_,H,.67+.63,D+j*.52);e(.5,.035,.34,h,H,.67+.65,D),t(r(.085),p({color:7027238,roughness:.3}),H-.1,.67+.74,D).scale.y=.8,o([[H-.03,.67+.73,D],[H+.04,.67+.77,D]],.014,.008,p({color:7027238}),i,4,6);for(let j of[-1,1])t(n(.035,.025,.05,12),p({color:15659244,roughness:.15}),H+.15,.67+.695,D+j*.08)}{let L=y(-6.7,.67,-1.45,.5);for(let H of[-1,1])o([[H*.5,0,.35],[H*.42,1,0]],.07,.06,c,L,6,8),o([[H*.5,0,-.35],[H*.42,1,0]],.07,.06,c,L,6,8);let D=new de;D.position.y=1.35,D.rotation.x=Math.PI/2,L.add(D),t(s([[.52,-.42],[.63,-.2],[.66,0],[.63,.2],[.52,.42]],48),h,0,0,0,D);for(let H of[-1,1]){t(n(.52,.52,.02,48),b,0,H*.42,0,D),E(.53,.035,f,0,H*.41,0,D);for(let j=0;j<28;j++)t(r(.026),f,Math.cos(j/28*6.283)*.565,H*.35,Math.sin(j/28*6.283)*.565,D)}o([[.62,.05,.5],[.3,.9,.55]],.03,.02,c,L,4,8),t(r(.08),_,.3,.9,.55,L)}let P=(L,D,H,j,W)=>{let ct=y(L,.67,D,H);for(let pt of[-1,1])e(.11,W,.11,c,pt*j/2,W/2,0,ct),e(.18,.1,.62,c,pt*j/2,.05,0,ct),t(r(.09),f,pt*j/2,W+.06,0,ct);return o([[-j/2-.2,W-.04,0],[-j/4,W+.08,0],[0,W+.02,0],[j/4,W+.08,0],[j/2+.2,W-.04,0]],.075,.075,h,ct,24,10),E(.1,.018,f,0,W+.18,0,ct,!1),ct};{let L=P(6.7,-1.45,-.45,1.35,1.95),D=t(s([[0,.13],[.11,.12],[.16,.06],[.44,.04],[.52,.01],[.52,-.07],[.49,-.07],[.48,-.02],[0,-.01]],56),x,0,1.05,0,L);D.rotation.x=Math.PI/2;for(let H of[.26,.38])E(H,.008,u,0,1.05,.05,L,!1);for(let H of[-1,1])o([[H*.3,1.45,0],[H*.45,1.94,0]],.01,.01,_,L,2,5)}{let L=P(4.95,-1.8,0,1.3,1.85),D=new _n;D.moveTo(-.52,-.2),D.quadraticCurveTo(-.55,.08,-.34,.1),D.quadraticCurveTo(-.22,.36,0,.37),D.quadraticCurveTo(.22,.36,.34,.1),D.quadraticCurveTo(.55,.08,.52,-.2),D.quadraticCurveTo(.3,-.04,.16,-.2),D.quadraticCurveTo(0,-.02,-.16,-.2),D.quadraticCurveTo(-.3,-.04,-.52,-.2),t(new Yn(D,{depth:.06,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3}),x,0,1.12,-.03,L),E(.1,.016,f,0,1.19,.07,L,!1),t(r(.04),f,0,1.19,.07,L),o([[0,1.5,0],[0,1.84,0]],.012,.012,_,L,2,6)}{let L=P(-4.95,-1.8,0,1.2,1.95);t(s([[.4,0],[.42,.06],[.34,.16],[.3,.55],[.24,.7],[.1,.78],[0,.79]],56),u,0,.75,0,L);for(let[D,H]of[[.41,.8],[.31,1.12],[.29,1.3]])E(D,.018,x,0,H,0,L);E(.09,.03,u,0,1.6,0,L,!1),o([[0,1.67,0],[0,1.94,0]],.014,.014,_,L,2,6)}let R=(L,D,H,j)=>{let W=new _n;return L.forEach((ct,pt)=>pt?W.lineTo(ct[0],ct[1]):W.moveTo(ct[0],ct[1])),t(new Yn(W,{depth:.014,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),x,D,H,-.007,j)},z=(L,D,H,j=.3,W=.04)=>t(new Be(W,j,4),x,L,D+j/2+.03,0,H),U=(L,D,H,j)=>R([[.02*j,.02],[.14*j,-.06],[.2*j,.1],[.14*j,.27],[.02*j,.17],[.09*j,.1]],L,D,H),J=[(L,D,H)=>{R([[-.028,.04],[-.028,.46],[0,.56],[.028,.46],[.028,.04]],L,D,H),e(.17,.03,.05,f,L,D+.04,0,H)},(L,D,H)=>R([[-.02,0],[-.03,.34],[.03,.56],[.17,.6],[.1,.46],[.12,.3],[.06,.12],[.03,0]],L,D,H),(L,D,H)=>{t(r(.11),x,L,D+.14,0,H);for(let j=0;j<8;j++){let W=j*.785;t(new Be(.022,.08,6),x,L+Math.cos(W)*.13,D+.14+Math.sin(W)*.13,0,H).rotation.z=W-Math.PI/2}z(L,D+.22,H,.12,.03)},(L,D,H)=>{U(L,D+.04,H,1),U(L,D+.04,H,-1),z(L,D+.24,H,.2)},(L,D,H)=>{o([[L,D,0],[L-.07,D+.14,0],[L+.07,D+.28,0],[L-.05,D+.42,0],[L,D+.56,0]],.028,.004,x,H,24,6)},(L,D,H)=>{z(L,D,H,.42),U(L,D,H,1),U(L,D,H,-1)},(L,D,H)=>{o([[L-.14,D+.3,0],[L-.11,D+.1,0],[L,D+.04,0],[L+.11,D+.1,0],[L+.14,D+.3,0]],.018,.012,x,H,24,6),z(L,D,H,.4,.028)},(L,D,H)=>{z(L,D+.06,H,.36,.06),t(n(.012,.07,.14,8),_,L,D+.02,0,H)},(L,D,H)=>{e(.34,.05,.05,x,L,D+.06,0,H);for(let j=-3;j<=3;j++)t(new Be(.018,.14,6),x,L+j*.052,D+.15,0,H)},(L,D,H)=>{z(L,D,H,.3),o([[L,D+.14,0],[L+.15,D+.2,0],[L+.18,D+.08,0],[L+.11,D+.02,0]],.022,.004,x,H,16,6)},(L,D,H)=>{R([[-.02,0],[-.04,.2],[-.02,.5],[.1,.64],[.09,.48],[.2,.44],[.1,.34],[.11,.14],[.03,0]],L,D,H),t(r(.04),f,L,D,0,H)},(L,D,H)=>{U(L,D+.06,H,1),z(L,D+.2,H,.16,.03),e(.11,.1,.03,x,L-.07,D+.14,0,H)},(L,D,H)=>{for(let j of[-1,1])t(r(.065),x,L+j*.075,D+.16,0,H),o([[L,D,0],[L+j*.075,D+.12,0]],.012,.012,x,H,4,6);z(L,D+.12,H,.22,.025)},(L,D,H)=>{for(let j of[-1,1])o([[L,D+.02,0],[L+j*.08,D+.22,0],[L+j*.17,D+.3,0],[L+j*.17,D+.19,0]],.02,.005,x,H,20,6);z(L,D,H,.34,.025)},(L,D,H)=>{t(s([[0,0],[.04,.02],[.07,.16],[.02,.36],[0,.42]],16),x,L,D+.04,0,H)},(L,D,H)=>{let j=t(new Nn(.17,24,Math.PI*.08,Math.PI*.84),v,L,D+.04,0,H);j.scale.y=1.7;for(let W=0;W<5;W++){let ct=.3+W*.63;o([[L,D+.04,.012],[L+Math.cos(ct)*.17,D+.04+Math.sin(ct)*.29,.012]],.006,.006,f,H,2,5)}},(L,D,H)=>{for(let j=0;j<6;j++){let W=new de;W.position.set(L,D+.1,0),W.rotation.y=j*1.047,H.add(W),t(new Be(.045,.24,4),f,0,.09,.06,W).rotation.x=.38}t(r(.055),_,L,D+.18,0,H)},(L,D,H)=>{t(new Ue(.11,.018,Yt?5:8,Yt?16:32),x,L,D+.17,0,H);for(let j=0;j<6;j++){let W=j*1.047;t(new Be(.022,.1,6),x,L+Math.cos(W)*.17,D+.17+Math.sin(W)*.17,0,H).rotation.z=W-Math.PI/2}}];for(let L of[-1,1]){let D=y(L*8.72,.67,1.7,-L*Math.PI/2);e(3.5,.12,.34,c,0,.2,0,D),e(3.5,.1,.18,c,0,1.2,0,D),e(3.5,.03,.2,f,0,1.27,0,D);for(let H of[-1,0,1])e(.1,1.35,.14,c,H*1.72,.68,-.04,D),t(r(.07),f,H*1.72,1.4,-.04,D);for(let H=0;H<9;H++){let j=-1.52+H*.38;t(n(.022,.022,2.05,8),h,j,1.12,.05,D);let W=new de;W.position.set(0,0,.05),D.add(W),E(.04,.014,f,j,2.16,0,W),t(n(.004,.065,.18,8),_,j,2.05,0,W),J[(L>0?9:0)+H](j,2.16,W)}}for(let L of[-1,1])for(let[D,H,j]of[[2.15,v,.34],[2.65,_,.28]]){let W=y(L*D,.67,-2.15);t(n(.2,.26,.16,16),c,0,.08,0,W),t(n(.022,.022,2.5,8),h,0,1.3,0,W),t(new je(j,j,.46,32,1,!0),H,0,2.2,0,W),t(new Be(j,.2,32,1,!0),H,0,2.53,0,W),t(new je(j*1.02,j*1.02,.12,32,1,!0),H===_?v:_,0,1.91,0,W);for(let ct of[1.97,2.43])E(j,.012,f,0,ct,0,W);t(r(.06),f,0,2.67,0,W)}for(let L of[-3.7,3.7])Q(L,.67+2.3,3.6);g(0,.67+2.4,1.6,10,11,!0),g(-6.5,.67+2.3,1,5,8),g(6.5,.67+2.3,1,5,8)}{e(3.6,.16,1.3,c,0,1.22+.08,-8.9-.2),M(0,1.22+.16,-8.9,2.6,.85,1.05);let P=1.22+1.21;O(0,P+.05,-8.9+.15,.95),e(.5,.26,.36,c,0,P+.18,-8.9-.2),V(0,P+.31,-8.9-.2,.6);for(let R of[-1,1])C(R*.95,P+.05,-8.9,.85),q(R*1.75,1.22,-8.9+.1,1.35,-R),t(s([[0,0],[.1,0],[.065,.06],[.065,.36],[.09,.42],[0,.4]]),x,R*.62,P+.05,-8.9-.15);for(let R=-1;R<=1;R++)t(s([[0,0],[.04,0],[.065,.09],[0,.08]],20),x,R*.16,P+.05,-8.9+.34);e(3.3,3,.1,c,0,1.22+1.5,-8.9-.82),k("\u656C\u5982\u5728",0,1.22+2.6,-8.9-.72,2.2,.55),K("\u6728\u51FA\u5343\u679D\u7531\u6709\u672C",1.48,1.22+1.35,-8.9-.72,.34,2.2),K("\u6C34\u6D41\u842C\u6D3E\u6EAF\u5F9E\u6E90",-1.48,1.22+1.35,-8.9-.72,.34,2.2);for(let R of[-1,1]){let z=R*6.2;M(z,1.22,-8.9-.3,1.6,.75,1),O(z,1.22+1.05,-8.9-.2,.75);for(let U of[-1,1])C(z+U*.55,1.22+1.05,-8.9-.35,.65);k(R<0?"\u798F":"\u58FD",z,1.22+2.2,-8.9-.75,.9,.55)}for(let R of[-3.1,3.1])Q(R,1.22+2.35,-6);g(0,1.22+2.5,-7,10,10,!0),g(-6.2,1.22+2,-8.9+.8,3,6),g(6.2,1.22+2,-8.9+.8,3,6)}{let P=y(0,2.7199999999999998,-19);if(P.scale.setScalar(.5),xd(P),Yt){let U=[];P.traverse(J=>J.isPointLight&&U.push(J)),U.forEach(J=>J.parent.remove(J))}let R=new de;R.position.set(0,.85,-.98),P.add(R),e(1.15,.14,.5,f,0,.07,0,R),e(1,.16,.42,h,0,.22,0,R);for(let U of[-1,1])e(.09,.62,.09,f,U*.46,.6,-.13,R),e(.08,.3,.08,f,U*.46,.44,.16,R),o([[U*.46,.62,-.15],[U*.5,.6,.05],[U*.48,.64,.18],[U*.56,.76,.24]],.055,.035,f,R,20,8),t(r(.065),f,U*.58,.79,.26,R);o([[-.55,.95,-.14],[-.3,1.02,-.14],[0,1.22,-.14],[.3,1.02,-.14],[.55,.95,-.14]],.05,.05,f,R,32,10);let z=un(.44,.92,(U,J,L)=>{Cn(U,0,0,J,L,J*.14),[..."\u5B8B\u65CF\u5148\u7956\u795E\u4F4D"].forEach((D,H)=>Qn(U,D,J/2,L*.13+H*L*.148,J*.4))},{depth:.04});z.position.set(0,.78,-.02),R.add(z);for(let U of[-3,3])e(.9,.12,.6,c,U,1.77+.9,-19),e(.8,.9,.5,h,U,1.77+.45,-19),e(.62,.34,.4,c,U,1.77+1.13,-19),E(.08,.012,f,U,1.77+1.13,-18.79,i,!1);e(7.4,3.1,.06,p({map:c.map,color:9071192,roughness:.6}),0,1.77+1.55,-19.63),g(0,1.77+2.6,-16.8,10,10,!0),g(0,1.77+1.2,-17.7,3,5)}let tt=p({color:10262410,roughness:.75}),$=p({color:14673628,roughness:.15}),at=p({color:7027238,roughness:.35}),st=(N,A,P)=>{t(r(.11),at,N,A+.085,P).scale.y=.8,t(n(.05,.06,.03,12),at,N,A+.18,P),o([[N+.08,A+.08,P],[N+.19,A+.15,P]],.02,.011,at,i,4,6),t(new Ue(.06,.013,Yt?4:6,Yt?10:16),at,N-.13,A+.09,P);for(let[R,z]of[[.26,.13],[-.24,.17],[.05,-.27]])t(n(.042,.03,.06,14),$,N+R,A+.03,P+z)};for(let[N,A]of[[-8.2,17.2],[8.4,18.2]]){t(s([[0,0],[.38,0],[.22,.14],[.19,.55],[.3,.66],[0,.66]],32),tt,N,0,A),t(n(.72,.68,.11,48),tt,N,.72,A),st(N,.78,A);for(let P=0;P<4;P++){let R=P*1.571+.6;t(s([[0,0],[.2,0],[.27,.12],[.28,.26],[.22,.42],[0,.44]],24),tt,N+Math.cos(R)*1.08,0,A+Math.sin(R)*1.08)}}let ot=p({color:12032597,roughness:.55}),G=p({color:9204278,roughness:.6}),X=(N,A,P=.042)=>{o([N,A],P,P,ot,i,6,8);for(let R of[.04,.5,.96])t(r(P*1.18),G,N[0]+(A[0]-N[0])*R,N[1]+(A[1]-N[1])*R,N[2]+(A[2]-N[2])*R)};for(let[N,A]of[[-7.4,12],[7.2,12.4]]){for(let P of[-1,1])for(let R of[-1,1])X([N+P*.95,0,A+R*.52],[N+P*.95,.5,A+R*.52],.05);for(let P of[-1,1])X([N-1.05,.46,A+P*.55],[N+1.05,.46,A+P*.55],.05),X([N-.95,.18,A+P*.52],[N+.95,.18,A+P*.52],.028);for(let P=0;P<17;P++)e(.095,.028,1.14,ot,N-.98+P*.1225,.52,A);st(N-.35,.54,A);for(let P=0;P<2;P++){let R=t(new Nn(.24,24,.5,2.2),p({color:14206868,roughness:.8,side:ye}),N+.45,.545+P*.008,A+.15);R.rotation.x=-Math.PI/2}}}var yd=[["trong","Tr\u1ED1ng \u0111\u1EA1i","Tr\u1ED1ng \u0111\xE1nh m\u1EDF \u0111\u1EA7u v\xE0 gi\u1EEF nh\u1ECBp cho bu\u1ED5i t\u1EBF, b\xE1o cho con ch\xE1u t\u1EC1 t\u1EF1u.",-6.7,2,-1.45,1.5,2,1.5,"trong"],["chuong","Chu\xF4ng \u0111\u1ED3ng","Ti\u1EBFng chu\xF4ng tr\u1EA7m ng\xE2n, nh\u1EAFc m\u1ECDi ng\u01B0\u1EDDi l\u1EAFng l\xF2ng tr\u01B0\u1EDBc khi h\xE0nh l\u1EC5.",-4.95,1.75,-1.8,1.3,1.9,.8,"chuong"],["chieng","Chi\xEAng \u0111\u1ED3ng","Chi\xEAng \u0111i c\xF9ng tr\u1ED1ng trong nghi th\u1EE9c t\u1EBF, \u0111i\u1EC3m nh\u1ECBp m\u1ED7i tu\u1EA7n l\u1EC5.",6.7,1.75,-1.45,1.4,2,.9,"chieng"],["khanh","Kh\xE1nh \u0111\u1ED3ng","Kh\xE1nh \u0111\u1ED3ng \xE2m v\u1EDBi ch\u1EEF \u201Ckh\xE1nh\u201D ngh\u0129a l\xE0 m\u1EEBng, g\u1EEDi mong \u01B0\u1EDBc ph\xFAc l\xE0nh.",4.95,1.8,-1.8,1.4,1.8,.7,"khanh"],["huongan","H\u01B0\u01A1ng \xE1n ti\u1EC1n \u0111\u01B0\u1EDDng","B\xE0n d\xE2ng h\u01B0\u01A1ng, n\u01A1i con ch\xE1u \u0111\u1EE9ng l\u1EC5 tr\u01B0\u1EDBc khi v\xE0o trong.",0,1.5,-.6,2.2,1.6,.9,"huong1"],["phan","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",7.2,1.2,1.85,2.3,.9,4],["phan2","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",-7.2,1.2,1.85,2.3,.9,4],["chong","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",-7.4,.5,12,2.2,.9,1.3],["chong2","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",7.2,.5,12.4,2.2,.9,1.3],["banda","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",-8.2,.6,17.2,2.4,1.2,2.4],["banda2","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",8.4,.6,18.2,2.4,1.2,2.4],["hac","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",1.6,1.7,-.5,.9,2.1,.8],["hac2","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",-1.6,1.7,-.5,.9,2.1,.8],["batbuu","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",8.72,2,1.7,.8,2.8,3.6],["batbuu2","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",-8.72,2,1.7,.8,2.8,3.6],["tan","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",2.4,2.3,-2.15,1,2.6,.6],["tan2","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",-2.4,2.3,-2.15,1,2.6,.6],["congdong","Ban c\xF4ng \u0111\u1ED3ng","Th\u1EDD chung c\xE1c v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u656C\u5982\u5728 (K\xEDnh nh\u01B0 t\u1EA1i): k\xEDnh c\u1EA9n nh\u01B0 ng\u01B0\u1EDDi \u0111ang c\xF2n \u0111\xF3.",0,2.7,-9,3.2,3,1.2],["baivi","H\u1EADu cung: long ngai, b\xE0i v\u1ECB","N\u01A1i t\xF4n nghi\xEAm nh\u1EA5t, \u0111\u1EB7t b\xE0i v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u5FB7\u6D41\u5149 (\u0110\u1EE9c l\u01B0u quang): \u0111\u1EE9c c\u1EE7a t\u1ED5 ti\xEAn to\u1EA3 s\xE1ng m\xE3i.",0,3.3,-19.3,2.4,2.6,.8],["giapha","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",3,2.7,-19,.9,1.3,.7],["giapha2","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",-3,2.7,-19,.9,1.3,.7],["luhuong","L\u01B0 h\u01B0\u01A1ng ngo\xE0i s\xE2n","N\xE9n h\u01B0\u01A1ng \u0111\u1EA7u ti\xEAn k\xEDnh tr\u1EDDi \u0111\u1EA5t v\xE0 ti\xEAn t\u1ED5 tr\u01B0\u1EDBc khi v\xE0o nh\xE0 th\u1EDD.",0,1.4,11.2,2.4,2.2,2,"huong0"],["binhphong","B\xECnh phong","Ch\u1EAFn tr\u01B0\u1EDBc s\xE2n theo quan ni\u1EC7m phong thu\u1EF7, gi\u1EEF s\u1EF1 k\xEDn \u0111\xE1o, t\u1EE5 kh\xED l\xE0nh.",0,1.6,16.6,4,2.8,.8],["bia","Bia c\xF4ng \u0111\u1EE9c","Ghi c\xF4ng nh\u1EEFng ng\u01B0\u1EDDi \u0111\xF3ng g\xF3p d\u1EF1ng v\xE0 tu s\u1EEDa nh\xE0 th\u1EDD.",-9.2,1.5,13.5,1.6,2.6,1.6],["lau","L\u1EA7u ho\xE1 v\xE0ng","N\u01A1i ho\xE1 v\xE0ng m\xE3 sau khi l\u1EC5 xong.",9.6,1.5,9.5,1.7,2.8,1.7],["cong","C\u1ED5ng nh\xE0 th\u1EDD","\u5B8B\u65CF\u7960\u5802 (T\u1ED1ng t\u1ED9c t\u1EEB \u0111\u01B0\u1EDDng): nh\xE0 th\u1EDD h\u1ECD T\u1ED1ng. Con ch\xE1u b\u01B0\u1EDBc qua c\u1ED5ng l\xE0 v\u1EC1 v\u1EDBi c\u1ED9i ngu\u1ED3n.",0,4.1,21.5,3.2,1.4,1],["ho","H\u1ED3 b\xE1n nguy\u1EC7t","M\u1EB7t n\u01B0\u1EDBc tr\u01B0\u1EDBc nh\xE0 th\u1EDD, theo quan ni\u1EC7m x\u01B0a l\xE0 n\u01A1i t\u1EE5 ph\xFAc.",0,.3,28.5,12,.6,6]],rv={luhuong:"luhuong",chiengtrong:"chieng",trongchuong:"trong",trungduong:"congdong",haucung:"baivi",tdtrong:"huongan"},ov={trong:"\u0110\xE1nh tr\u1ED1ng",chuong:"Th\u1EC9nh chu\xF4ng",chieng:"\u0110\xE1nh chi\xEAng",khanh:"G\xF5 kh\xE1nh",huong0:"Th\u1EAFp h\u01B0\u01A1ng",huong1:"Th\u1EAFp h\u01B0\u01A1ng"};function Md({S:i,C:t,R:e,box:n,sun:s,hemi:r,skyMat:o,smokeT:a,sunDir:l}){let c,h=()=>(c=c||new(window.AudioContext||window.webkitAudioContext),c.resume(),c);function f(z,U,J){let L=h(),D=L.currentTime,H=L.createGain();H.gain.value=J,H.connect(L.destination);for(let[j,W,ct,pt]of U)for(let yt of[0,pt||1.3]){let xt=L.createOscillator(),Gt=L.createGain();xt.frequency.value=z*j+yt,Gt.gain.setValueAtTime(1e-4,D),Gt.gain.exponentialRampToValueAtTime(W/2,D+.012),Gt.gain.exponentialRampToValueAtTime(1e-4,D+ct),xt.connect(Gt).connect(H),xt.start(D),xt.stop(D+ct)}}function u(z=0){let U=h(),J=U.currentTime+z,L=U.createOscillator(),D=U.createGain();L.frequency.setValueAtTime(125,J),L.frequency.exponentialRampToValueAtTime(52,J+.35),D.gain.setValueAtTime(.9,J),D.gain.exponentialRampToValueAtTime(.001,J+1.1),L.connect(D).connect(U.destination),L.start(J),L.stop(J+1.15);let H=U.createBuffer(1,U.sampleRate*.25,U.sampleRate),j=H.getChannelData(0);for(let yt=0;yt<j.length;yt++)j[yt]=(Math.random()*2-1)*Math.pow(1-yt/j.length,3);let W=U.createBufferSource(),ct=U.createBiquadFilter(),pt=U.createGain();ct.type="lowpass",ct.frequency.value=700,pt.gain.value=.5,W.buffer=H,W.connect(ct).connect(pt).connect(U.destination),W.start(J)}let p={trong(){[0,.55,1,1.3].forEach(u)},chuong(){f(148,[[1,1,8],[2,.5,6],[2.76,.35,4],[5.4,.15,2.2]],.3)},chieng(){f(98,[[1,1,6,.8],[1.48,.55,5,2.1],[2.09,.45,4,3.2],[2.56,.3,3,4],[3.9,.14,1.8,6]],.32)},khanh(){f(392,[[1,1,4],[2.32,.5,2.6],[3.86,.28,1.6],[6.1,.1,.8]],.22)}},d=[],x=new xn({color:16738848,emissive:16730632,emissiveIntensity:5}),m=new xn({color:6964514,roughness:.9}),_={huong0:[0,1.82,11.65,1.35],huong1:[0,2,-.28,.85]};function v(z){if(d.some(W=>W.k===z))return!1;let[U,J,L,D]=_[z],H=[-.09,0,.09].map(W=>{let ct=new de;ct.position.set(U+W*D,J,L),ct.scale.setScalar(D),ct.rotation.z=-W*1.2;let pt=new ie(new je(.018,.018,1,8),m),yt=new ie(new tn(.028,12,8),x);return ct.add(pt,yt),i.add(ct),{g:ct,body:pt,tip:yt}}),j=Array.from({length:60},()=>{let W=new Ri(new hi({map:a,transparent:!0,depthWrite:!1,opacity:0}));return i.add(W),W});return d.push({k:z,t:0,sticks:H,puffs:j,top:new F(U,J,L),s:D}),f(174,[[1,1,6],[2,.45,4],[2.76,.3,3]],.25),!0}let b=new Xn({visible:!1}),y=yd.map(z=>{let U=new ie(new Dn(z[6],z[7],z[8]),b);return U.position.set(z[3],z[4],z[5]),U.updateMatrixWorld(),U.userData.it=z,U}),E=document.getElementById("card"),T=document.getElementById("ct"),g=document.getElementById("cp"),M=document.getElementById("ca"),O=null;function C(z){if(O=z,!z){E.hidden=!0;return}T.textContent=z[1],g.textContent=z[2],M.hidden=!z[9],z[9]&&(M.textContent=ov[z[9]]),E.hidden=!1}let V=[];function q(z){let U=new ie(new Ue(.45,.012,8,48),new Xn({color:16767370,transparent:!0}));U.position.set(z[3],z[4],z[5]+z[8]/2),i.add(U),V.push({m:U,t:0})}function k(){if(!O||!O[9])return;let z=O[9];try{p[z]?(p[z](),q(O)):v(z)||(g.textContent="H\u01B0\u01A1ng \u0111ang ch\xE1y, xin \u0111\u1EE3i t\xE0n r\u1ED3i th\u1EAFp ti\u1EBFp.")}catch{}}M.onclick=k,document.getElementById("cx").onclick=()=>C(null);let K=new po,Q=null;n.addEventListener("pointerdown",z=>Q=[z.clientX,z.clientY]),n.addEventListener("pointerup",z=>{if(!Q||Math.hypot(z.clientX-Q[0],z.clientY-Q[1])>8)return;let U=n.getBoundingClientRect();K.setFromCamera(new dt((z.clientX-U.left)/U.width*2-1,-((z.clientY-U.top)/U.height)*2+1),t);let J=K.intersectObjects(y,!1).find(D=>D.distance<45);if(!J){C(null);return}let L=J.object.userData.it;C(L),p[L[9]]&&k()});let tt=new de;tt.visible=!1,i.add(tt);let $=[],at=(z,U=0)=>new xn({color:z,roughness:.6,side:ye,emissive:z,emissiveIntensity:U}),st=at(8001296),ot=at(14263872,.15),G=[12588046,2062906,15909402,1919644,15789280];function X(z,U,J){let L=new de;L.position.set(z,0,U),tt.add(L);let D=new ie(new je(.035,.05,4.2,8),st);D.position.y=2.1,L.add(D);let H=new Je(1.1,1.1,14,14);H.translate(.6,0,0);let j=new de;j.position.y=3.45,L.add(j);let W=[1.16,.86,.6,.38,.18].map((pt,yt)=>{let xt=H.clone(),Gt=new ie(xt,at(G[(J+yt)%5]));return xt.translate(-.6,0,0),xt.scale(pt,pt,1),xt.translate(.64,0,0),Gt.userData.base=xt.attributes.position.array.slice(),Gt.userData.off=yt*.004,Gt.castShadow=yt===0,j.add(Gt),Gt}),ct=new ie(new Be(.07,.3,8),ot);ct.position.y=4.35,L.add(ct),$.push({layers:W,ph:J*1.7,side:z<0?1:-1})}[-1,1].forEach(z=>[8.8,11.4,14.6,17.6].forEach((U,J)=>X(z*5.9,U,J+(z>0?2:0)))),[-1,1].forEach((z,U)=>X(z*7.2,22.3,U*3));let N=at(13637644,.9);for(let z of[9.6,15.2])for(let U=0;U<=16;U++){let J=-12+U*1.5,L=5-.6*Math.sin(U/16*Math.PI),D=new ie(new tn(.17,16,12),N);D.scale.y=.85,D.position.set(J,L-.18,z),tt.add(D);for(let H of[-1,1]){let j=new ie(new je(.07,.07,.04,10),ot);j.position.set(J,L-.18+H*.15,z),tt.add(j)}if(U<16){let H=J+1.5,j=5-.6*Math.sin((U+1)/16*Math.PI),W=new ie(new je(.008,.008,Math.hypot(1.5,j-L),4),st);W.position.set((J+H)/2,(L+j)/2,z),W.rotation.z=Math.PI/2+Math.atan2(j-L,1.5),tt.add(W)}}let A=new de;A.visible=!1,i.add(A);for(let[z,U,J,L,D]of Yt?[[0,4.2,23.2,14,9],[0,3,10,14,14]]:[[-5,1.5,9,6,8],[5,1.5,9,6,8],[-5,1.5,14.2,6,8],[5,1.5,14.2,6,8],[0,4.2,23.2,14,9],[0,2.3,11.2,8,9]]){let H=new Ii(16752704,L,D,1.7);H.position.set(z,U,J),A.add(H)}let P={sun:s.color.getHex(),si:s.intensity,hi:r.intensity,hc:r.color.getHex(),env:i.environmentIntensity,exp:e.toneMappingExposure,fog:i.fog.color.getHex()};function R(z){let U=z==="dem";o.uniforms.night.value=U?1:0,s.color.setHex(U?9349344:P.sun),s.intensity=U?.55:P.si,r.color.setHex(U?3820152:P.hc),r.intensity=U?.35:P.hi,i.environmentIntensity=U?.16:P.env,e.toneMappingExposure=U?1.1:P.exp,i.fog.color.setHex(U?725284:P.fog),A.visible=U,tt.visible=z==="gio"}return{mode:R,stop(z){let U=rv[z];C(U?yd.find(J=>J[0]===U):null)},tick(z,U){for(let J=V.length-1;J>=0;J--){let L=V[J];L.t+=z,L.m.scale.setScalar(1+L.t*2.2),L.m.material.opacity=Math.max(0,1-L.t),L.m.quaternion.copy(t.quaternion),L.t>1&&(i.remove(L.m),V.splice(J,1))}for(let J=d.length-1;J>=0;J--){let L=d[J];L.t+=z;let D=Math.min(1,L.t/1.5),H=Math.min(1,Math.max(0,(L.t-1.5)/18)),j=.75*(1-.9*H);for(let W of L.sticks)W.g.position.y=L.top.y+(1-D)*.4,W.body.scale.y=j,W.body.position.y=j/2,W.tip.position.y=j,W.tip.visible=H<1;L.puffs.forEach((W,ct)=>{let pt=(U*.8+ct*.067)%4,yt=pt/4;W.position.set(L.top.x+Math.sin(pt*2+ct)*.12*yt+yt*yt*.3,L.top.y+j*L.s+pt*.45,L.top.z+Math.cos(pt*1.7+ct)*.1*yt);let xt=.07+yt*.6;W.scale.set(xt,xt*1.6,1),W.material.opacity=D>=1&&H<1?Math.min(1,yt*8)*(1-yt)*.4:0}),L.t>23&&(L.sticks.forEach(W=>i.remove(W.g)),L.puffs.forEach(W=>i.remove(W)),d.splice(J,1))}if(tt.visible)for(let J of $)for(let L of J.layers){let D=L.geometry.attributes.position,H=L.userData.base;for(let j=0;j<D.count;j++){let W=H[j*3];D.setZ(j,Math.sin(W*5-U*4+J.ph)*.13*W+L.userData.off),D.setX(j,W*J.side)}D.needsUpdate=!0,L.geometry.computeVertexNormals()}}}}var Ih=(i,t,e)=>Math.max(t,Math.min(e,i));function $l(i,t){let e=Math.abs(i),n=(s,r,o)=>e<=s||Math.abs(e-r)<=o;return e<=9.9&&t>=-3.1&&t<=6.5?.67:e<=8.5&&t>=-11.6&&t<=-4.7?1.22:e<=7.1&&t>=-20.7&&t<=-13.3?1.77:t>6.5&&t<8.1?n(1.5,3.68,1.1)?.67*(8.1-t)/1.6:0:e<=6.2&&t>-4.7&&t<-3.1?n(1.3,3.5,1)?.67+.55*Ih((-3.3-t)/1.4,0,1):.67:e<=6.2&&t>-13.3&&t<-11.6?n(1.3,3.5,1)?1.22+.55*Ih((-11.7-t)/1.6,0,1):1.22:0}var Sd=[],bd=[],Fo=(i,t,e,n)=>Sd.push([i,t,e,n]),jn=(i,t,e,n)=>Fo(i-e/2,i+e/2,t-n/2,t+n/2),Oe=(i,t,e)=>bd.push([i,t,e]);for(let i of[{z:1.6,hw:9.2,hd:4.2,bays:5,mo:[1,2,3]},{z:-8.2,hw:7.8,hd:2.8,bays:5,mo:[1,2,3]},{z:-17,hw:6.4,hd:3,bays:3,mo:[0,1,2],kin:!0}]){let t=i.hw*2/i.bays,e=i.z+i.hd-1.1;for(let n=0;n<=i.bays;n++)for(let s of[i.z+i.hd,e,i.z-i.hd,...i.hd>3?[i.z-.2]:[]])Oe(-i.hw+n*t,s,.22);for(let n=0;n<i.bays;n++)i.mo.includes(n)||Fo(-i.hw+n*t,-i.hw+(n+1)*t,e-.08,e+.08);for(let n of[-1,1])jn(n*(i.hw+.48),i.z,.34,i.hd*2+.5);i.kin&&Fo(-i.hw-.6,i.hw+.6,i.z-i.hd-.65,i.z-i.hd-.3)}Fo(-13,-1.75,21.2,21.8);Fo(1.75,13,21.2,21.8);Oe(-2.25,21.5,.6);Oe(2.25,21.5,.6);Oe(0,11.2,1.3);jn(0,16.6,4.4,.9);Oe(-9.2,13.5,1);Oe(9.6,9.5,1);Oe(-10,10,.35);Oe(8.6,15,.35);for(let i of[-1,1]){Oe(i*5,9,.35),Oe(i*5,14.2,.35);for(let t of[5.6,7.4,9.2])Oe(i*t,7.6,.42);Oe(i*11.3,7,.25),Oe(i*10.6,12,.25),Oe(i*11.6,17.5,.25)}Oe(-8.2,17.2,1.35);Oe(8.4,18.2,1.35);jn(-7.4,12,2.2,1.2);jn(7.2,12.4,2.2,1.2);jn(0,-.6,2.3,.85);for(let i of[-1,1])Oe(i*1.6,-.5,.4),Oe(i*2.15,-2.15,.2),Oe(i*2.65,-2.15,.2),Oe(i*6.7,-1.45,.75),Oe(i*4.95,-1.8,.65),jn(i*8.72,1.7,.4,3.6),jn(i*7.2,1.85,2.3,3.95),jn(i*6.2,-9.2,1.7,.8),Oe(i*1.75,-8.8,.45),jn(i*3,-19,.95,.65);jn(0,-9.05,3.6,1.35);jn(0,-19.05,2.3,1.5);function av(i,t){if(i<-12.6||i>12.6||t<-23||t>24.2)return!0;for(let[e,n,s,r]of Sd)if(i>e-.26&&i<n+.26&&t>s-.26&&t<r+.26)return!0;for(let[e,n,s]of bd)if((i-e)**2+(t-n)**2<(s+.26)**2)return!0;return!1}function lv(i,t,e){let n=Math.ceil(Math.hypot(t,e)/.08)||1;for(let s=0;s<n;s++)for(let[r,o]of[[t/n,0],[0,e/n]]){let a=i.x+r,l=i.z+o;!av(a,l)&&Math.abs($l(a,l)-$l(i.x,i.z))<=.2&&(i.x=a,i.z=l)}}var cv={luhuong:[0,14.2],san:[0,14.2],tienduong:[3.68,9.5],tdtrong:[0,2.6],chiengtrong:[3.4,.6],trongchuong:[-3.4,.6],phan:[4.4,3.6],banda:[-5.6,17],trungduong:[0,-6.2],haucung:[0,-15.4]};function Td({C:i,box:t}){let e=document.getElementById("joy"),n=e.firstElementChild,s={x:0,z:23.6},r=!1,o=0,a=0,l=1.65,c=0,h=0,f=null,u=null,p=0,d=0,x={};addEventListener("keydown",b=>{r&&/^(Arrow|Key[WASD])/.test(b.code)&&(x[b.code]=1,b.preventDefault())}),addEventListener("keyup",b=>x[b.code]=0),addEventListener("blur",()=>{for(let b in x)x[b]=0});function m(b){let y=e.getBoundingClientRect(),E=y.width/2,T=(b.clientX-y.left-E)/E,g=(b.clientY-y.top-E)/E,M=Math.hypot(T,g);M>1&&(T/=M,g/=M),c=T,h=g,n.style.transform="translate("+T*E*.6+"px,"+g*E*.6+"px)"}let _=()=>{f=null,c=h=0,n.style.transform=""};e.addEventListener("pointerdown",b=>{f=b.pointerId,e.setPointerCapture(f),m(b)}),e.addEventListener("pointermove",b=>{b.pointerId===f&&m(b)}),e.addEventListener("pointerup",_),e.addEventListener("pointercancel",_),t.addEventListener("pointerdown",b=>{r&&u===null&&(u=b.pointerId,p=b.clientX,d=b.clientY)}),t.addEventListener("pointermove",b=>{!r||b.pointerId!==u||(o+=(b.clientX-p)*.006,a=Ih(a+(b.clientY-d)*.004,-.7,.9),p=b.clientX,d=b.clientY)});let v=b=>{b.pointerId===u&&(u=null)};return t.addEventListener("pointerup",v),t.addEventListener("pointercancel",v),{get on(){return r},pos:s,set(b,y){r=b,e.hidden=!b,document.body.classList.toggle("walk",b),_(),u=null;for(let E in x)x[E]=0;if(b){let E=cv[y]||[0,23.6];s.x=E[0],s.z=E[1],o=a=0,l=$l(s.x,s.z)+1.65}i.fov=b?i.aspect<1?70:55:i.aspect<1?58:42,i.updateProjectionMatrix()},tick(b){let y=-h+(x.KeyW||x.ArrowUp?1:0)-(x.KeyS||x.ArrowDown?1:0),E=c+(x.KeyD?1:0)-(x.KeyA?1:0);o+=((x.ArrowLeft?1:0)-(x.ArrowRight?1:0))*b*1.8;let T=-Math.sin(o),g=-Math.cos(o),M=2.8*b;(y||E)&&lv(s,(T*y-g*E)*M,(g*y+T*E)*M),l+=($l(s.x,s.z)+1.65-l)*Math.min(1,b*10),i.position.set(s.x,l,s.z),i.lookAt(s.x+T*Math.cos(a),l+Math.sin(a),s.z+g*Math.cos(a))}}}function wd({mesh:i,rnd:t,mat:e,eyeMat:n,pearlMat:s}){let r=p=>new F(...p);function o(p,d,x,m,_=32,v=12){Yt&&(_=Math.ceil(_*.6),v=Math.max(5,Math.ceil(v*.6)));let b=new qn(p.map(r)),y=new Un(b,_,1,v),E=y.attributes.position,T=new F,g=new F;for(let M=0;M<=_;M++){b.getPointAt(M/_,g);let O=d(M/_);for(let C=0;C<=v;C++){let V=M*(v+1)+C;T.fromBufferAttribute(E,V).sub(g).multiplyScalar(O).add(g),E.setXYZ(V,T.x,T.y,T.z)}}return y.computeVertexNormals(),i(y,x,0,0,0,m),b}let a=(p,d,x,m)=>o(p,_=>d*Math.pow(1-_,.8)+.004,x,m,20,7),l=(p,d,x,m,_,v,b)=>{let y=i(new tn(p,Yt?12:24,Yt?9:18),d,x,m,_,v);return b&&y.scale.set(...b),y},c=new _n;c.moveTo(-.5,0),c.quadraticCurveTo(-.35,.55,-.85,1.25),c.quadraticCurveTo(-.05,.95,.08,.6),c.quadraticCurveTo(.3,.75,.22,.95),c.quadraticCurveTo(.65,.55,.5,0),c.closePath();let h=new Yn(c,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:Yt?3:6});h.translate(0,0,-.08);function f(p){l(.21,e,0,.04,0,p,[1.15,.95,.95]),o([[.05,.07,0],[.28,.07,0],[.46,.04,0],[.56,.1,0]],d=>.155-d*.07,e,p),l(.085,e,.55,.12,0,p,[1,.9,1.25]);for(let d of[-1,1])l(.038,e,.6,.15,d*.065,p),a([[.58,.15,d*.07],[.62,.24,d*.1],[.54,.27,d*.1],[.53,.21,d*.09]],.03,e,p);o([[0,-.06,0],[.2,-.17,0],[.38,-.23,0],[.5,-.2,0]],d=>.11-d*.065,e,p),a([[.18,-.13,0],[.32,-.15,0],[.42,-.11,0],[.47,-.14,0]],.04,e,p);for(let d of[-1,1]){for(let m=0;m<5;m++){let _=.17+m*.07,v=i(new Be(.018,m===3?.11:.055,7),n,_,m===3?-.075:-.045,d*(.105-m*.008),p);v.rotation.z=Math.PI,m<4&&i(new Be(.014,m===2?.085:.045,7),n,_+.02,-.14-m*.018,d*(.075-m*.006),p)}a([[.1,0,d*.15],[.3,-.015,d*.14],[.48,-.01,d*.09],[.55,.04,d*.06]],.028,e,p),l(.068,n,.14,.15,d*.145,p),l(.034,e,.185,.157,d*.188,p),a([[.25,.17,d*.13],[.13,.26,d*.17],[0,.25,d*.2],[-.12,.33,d*.24]],.055,e,p),o([[.02,.2,d*.09],[-.14,.36,d*.13],[-.34,.45,d*.16],[-.52,.43,d*.18]],m=>.045*(1-m)+.008,e,p,24,8),a([[-.14,.36,d*.13],[-.16,.5,d*.17],[-.24,.57,d*.18]],.028,e,p),a([[-.33,.45,d*.16],[-.36,.56,d*.2],[-.46,.6,d*.22]],.022,e,p);let x=i(h,e,-.08,.1,d*.19,p);x.scale.set(.15,.17,.3),x.rotation.set(d*.7,0,.9);for(let m=0;m<6;m++){let _=.12-m*.065,v=.36+m%2*.12;a([[-.06,_,d*.17],[-.06-v*.45,_-.06,d*(.27+m*.008)],[-.06-v*.8,_+.02,d*.25],[-.06-v,_+.13-m*.012,d*.21]],.058,e,p)}a([[.52,.09,d*.1],[.62,-.02,d*.24],[.52,-.17,d*.34],[.34,-.2,d*.36],[.26,-.1,d*.34]],.022,e,p)}for(let d=-2;d<=2;d++)a([[.3-Math.abs(d)*.04,-.24,d*.045],[.24,-.38,d*.08],[.08,-.44,d*.11],[.04,-.36,d*.12]],.042,e,p);l(.07,s,.41,-.085,0,p)}function u(p,d,x,m){let[_,v,b]=d,y=(E,T,g)=>[_+E*m,v+T*m,b+g*m*x];o([y(0,0,.5),y(-.5,-.6,1.4),y(.1,-1.25,1.55),y(.45,-1.5,1.6)],E=>m*(.55-E*.27),e,p,16,10);for(let E=0;E<3;E++)a([y(-.45,-.55-E*.12,1.4),y(-1.1,-.5-E*.2,1.55),y(-1.55,-.2-E*.25,1.4)],.2*m,e,p);for(let E=-2;E<=2;E++)a([y(.42,-1.45,1.6+E*.12),y(.95,-1.45,1.6+E*.38),y(1.15,-1.9,1.6+E*.5)],.17*m,e,p)}return function({path:d,r:x,headDir:m,headScale:_,legs:v=[.3,.72],parent:b}){let y=new de;b.add(y);let E=K=>x*(K<.55?.18+1.5*K:1.005-(K-.55)*.35),T=o(d,E,e,y,140,18),g=T.getLength(),M=Math.floor(g/(x*.95)),O=new F(0,1,0);for(let K=1;K<M;K++){let Q=K/M,tt=T.getPointAt(Q),$=T.getTangentAt(Q),at=new F().crossVectors($,O).normalize(),st=new F().crossVectors(at,$).normalize();st.y<0&&(st.negate(),at.negate());let ot=E(Q),G=new $e().setFromRotationMatrix(new he().makeBasis($,st,new F().crossVectors($,st))),X=i(h,e,0,0,0,y);X.position.copy(tt).addScaledVector(st,ot*.86),X.quaternion.copy(G),X.scale.setScalar(ot*(K%2?.95:1.25));let N=i(new Ue(ot*.99,ot*.075,Yt?4:6,Yt?12:24),e,0,0,0,y);N.position.copy(tt),N.quaternion.setFromUnitVectors(new F(0,0,1),$)}let C=T.getPointAt(0),V=T.getTangentAt(0).negate();for(let K=0;K<6;K++){let Q=K*1.05,tt=new F(Math.cos(Q)*.35,Math.sin(Q)*.9+.3,Math.sin(Q*2)*.45);a([C.toArray(),C.clone().addScaledVector(V,x*2).addScaledVector(tt,x*1.4).toArray(),C.clone().addScaledVector(V,x*3.4).addScaledVector(tt,x*3).toArray()],x*.45,e,y)}for(let K of v){let Q=T.getPointAt(K),tt=E(K);for(let $ of[-1,1])u(y,[Q.x,Q.y,Q.z+$*tt*.2],$,tt*1.15)}let q=new de;q.position.copy(T.getPointAt(1)),q.scale.setScalar(_),y.add(q);let k=r(m).normalize();return q.rotation.order="YZX",q.rotation.y=Math.atan2(-k.z,k.x),q.rotation.z=Math.asin(k.y),f(q),y}}function Ad(i,t){i.updateMatrixWorld(!0);let e=new Map,n=[],s=new F,r=o=>[o.type,o.color.getHex(),o.roughness,o.metalness,o.emissive&&o.emissive.getHex(),o.emissiveIntensity,o.map&&o.map.uuid,o.bumpMap&&o.bumpMap.uuid,o.alphaMap&&o.alphaMap.uuid,o.roughnessMap&&o.roughnessMap.uuid,o.metalnessMap&&o.metalnessMap.uuid,o.emissiveMap&&o.emissiveMap.uuid,o.transparent,o.clearcoat,o.side,o.envMapIntensity].join("|");i.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||t.has(o)||!o.material.isMeshStandardMaterial||!o.visible)return;s.setFromMatrixPosition(o.matrixWorld);let a=r(o.material)+"|"+o.castShadow+"|"+(s.z>7?2:s.z>-12?1:0);e.has(a)||e.set(a,{m:o.material,cast:o.castShadow,list:[]}),e.get(a).list.push(o)});for(let o of e.values()){let a=o.list.map(h=>{let f=h.geometry,u=new Ae,p=f.attributes.position.count;for(let d of["position","normal","uv"])u.setAttribute(d,f.attributes[d]?f.attributes[d].clone():new cn(new Float32Array(p*2),2));if(u.setIndex(f.index?f.index.clone():[...Array(p).keys()]),u.applyMatrix4(h.matrixWorld),h.matrixWorld.determinant()<0){let d=u.index.array;for(let x=0;x<d.length;x+=3){let m=d[x];d[x]=d[x+2],d[x+2]=m}}return u}),l=pd(a,!1);if(!l)continue;let c=new ie(l,o.m);c.castShadow=o.cast,c.receiveShadow=!0,c.matrixAutoUpdate=!1,i.add(c),n.push(...o.list),a.forEach(h=>h.dispose())}n.forEach(o=>o.parent.remove(o))}var ti=document.querySelector("#stage"),Ce=new Hl({antialias:!Yt,powerPreference:"high-performance"});Ce.setPixelRatio(Math.min(devicePixelRatio,Yt?1.35:2));Ce.shadowMap.enabled=!0;Ce.shadowMap.type=ps;Ce.toneMapping=_s;Ce.toneMappingExposure=.95;ti.appendChild(Ce.domElement);var $t=new $s;$t.fog=new Xr(13621727,70,190);var Bn=new ln(50,1,.3,600),pe=(i,t,e)=>new F(i,t,e),Fh=pe(.55,.62,.56).normalize(),Oh=new Fe({side:en,depthWrite:!1,fog:!1,uniforms:{sun:{value:Fh},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun;uniform float night;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
  void main(){float y=max(d.y,0.);vec3 c=mix(vec3(.66,.74,.80),vec3(.13,.30,.58),pow(y,.55));
  float cl=smoothstep(.48,.82,fbm(d.xz/(y+.12)*1.4));c=mix(c,vec3(.92,.91,.89),cl*smoothstep(.02,.25,y)*.85);
  float s=max(dot(d,sun),0.);c+=vec3(1.,.75,.45)*(pow(s,600.)*3.+pow(s,8.)*.18);
  if(night>.5){vec3 k=mix(vec3(.035,.05,.11),vec3(.004,.008,.03),pow(y,.5));vec2 q=vec2(atan(d.z,d.x)*180.,d.y*220.);k+=step(.9965,h(floor(q)))*smoothstep(.05,.3,y)*.9;float mo=dot(d,normalize(vec3(-.35,.3,-.89)));k+=vec3(1.,.95,.8)*(smoothstep(.9993,.9996,mo)*1.6+pow(max(mo,0.),200.)*.18);c=mix(k,vec3(.02,.025,.05),cl*.5);}
  gl_FragColor=vec4(c,1.);}`});$t.add(new ie(new tn(300,48,24),Oh));{let i=new $s;i.add(new ie(new tn(50,32,16),Oh));let t=new ie(new Nn(48,32),new Xn({color:9071184}));t.rotation.x=-Math.PI/2,t.position.y=-2,i.add(t),$t.environment=new fr(Ce).fromScene(i,.02).texture,$t.environmentIntensity=.55}$t.add(new lo(13623541,8018496,.7));var hv=$t.children[$t.children.length-1],es=new uo(16769720,2.8);es.position.copy(Fh).multiplyScalar(60);es.castShadow=!0;es.shadow.mapSize.set(Yt?1024:2048,Yt?1024:2048);Ce.shadowMap.autoUpdate=!1;Ce.shadowMap.needsUpdate=!0;es.shadow.bias=-4e-4;es.shadow.normalBias=.03;Object.assign(es.shadow.camera,{left:-30,right:30,top:34,bottom:-30,near:10,far:140});$t.add(es);function ws(i,t,e,n=1,s=1,r=!0){let o=document.createElement("canvas");o.width=i,o.height=t,e(o.getContext("2d"),i,t);let a=new ui(o);return r&&(a.colorSpace=We),a.wrapS=a.wrapT=ki,a.repeat.set(n,s),a.anisotropy=Yt?4:16,a}var Bh=(i,t,e,n,s)=>{for(let r=0;r<n;r++){let o=Lt()<.5?0:255;i.fillStyle="rgba("+o+","+o+","+o+","+Lt()*s+")",i.beginPath(),i.arc(Lt()*t,Lt()*e,.5+Lt()*3,0,7),i.fill()}};function zh(i,t,e,n,s,r,o){let a=l=>(c,h,f)=>{c.fillStyle=l?"#333":n,c.fillRect(0,0,h,f);let u=h/s,p=f/r;for(let d=0;d<r;d++)for(let x=-1;x<=s;x++){let m=x*u+(o&&d%2?u/2:0),_=Lt();c.fillStyle=l?"#bbb":e(_),c.fillRect(m+3,d*p+3,u-6,p-6)}Bh(c,h,f,2600,l?.25:.16)};return{map:ws(1024,1024,a(!1),i,t),bumpMap:ws(1024,1024,a(!0),i,t,!1),bumpScale:2.5}}var re=i=>new xn(i),Dd=i=>"rgb("+(150+i*40|0)+","+(68+i*24|0)+","+(44+i*14|0)+")",uv=re(Object.assign({roughness:.82},zh(10,14,Dd,"#6b4a38",6,6,!1))),Qi=re(Object.assign({roughness:.9},zh(6,2,i=>"rgb("+(214+i*20|0)+","+(187+i*18|0)+","+(132+i*18|0)+")","#c9b68c",8,18,!0))),Sr=re(Object.assign({roughness:.88},zh(5,2,Dd,"#cbbfa8",8,20,!0))),xi=ws(512,512,(i,t,e)=>{i.fillStyle="#8f897c",i.fillRect(0,0,t,e),Bh(i,t,e,5e3,.3)}),Re=re({map:xi,bumpMap:xi,bumpScale:1.5,roughness:.85}),Rn=re({map:xi,color:12173988,roughness:.9}),fv=ws(512,512,(i,t,e)=>{i.fillStyle="#5a2a14",i.fillRect(0,0,t,e);for(let n=0;n<320;n++){let s=Lt()*t;i.strokeStyle=Lt()<.7?"rgba(20,6,0,.4)":"rgba(200,120,70,.16)",i.lineWidth=.5+Lt()*2.5,i.beginPath();for(let r=0;r<=e;r+=16)i.lineTo(s+Math.sin(r*.02+n)*4,r);i.stroke()}}),On=new Xe({map:fv,roughness:.45,clearcoat:.4,clearcoatRoughness:.3}),Gh=new Xe({color:7213578,roughness:.35,clearcoat:.7}),Oo=re({color:14263872,metalness:1,roughness:.32}),jl=re({color:7295536,metalness:.9,roughness:.45}),nn=re({map:xi,color:14275261,roughness:.9}),ji=re({map:xi,color:9075304,roughness:.8});function Qt(i,t,e=0,n=0,s=0,r=$t){let o=new ie(i,t);return o.position.set(e,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),o}var kh=(i,t,e,n=.04)=>Yt&&Math.min(i,t,e)<.16?new Dn(i,t,e):new _r(i,t,e,Yt?1:2,Math.min(n,i/2.1,t/2.1,e/2.1)),Ft=(i,t,e,n,s,r,o,a)=>Qt(kh(i,t,e),n,s,r,o,a),Tr=(i,t,e,n=24)=>new je(i,t,e,n),vi=(i,t=48)=>new us(i.map(e=>new dt(e[0],e[1])),t),ei=i=>new tn(i,Yt?12:20,Yt?9:14);function fn(i,t,e,n,s=$t,r=48,o=12){Yt&&(r=Math.max(2,Math.ceil(r*.6)),o=Math.max(4,Math.ceil(o*.6)));let a=new qn(i.map(u=>pe(...u))),l=new Un(a,r,1,o),c=l.attributes.position,h=pe(),f=pe();for(let u=0;u<=r;u++){a.getPointAt(u/r,f);let p=t+(e-t)*(u/r);for(let d=0;d<=o;d++){let x=u*(o+1)+d;h.fromBufferAttribute(c,x).sub(f).multiplyScalar(p).add(f),c.setXYZ(x,h.x,h.y,h.z)}}return Qt(l,n,0,0,0,s)}var yi=(i,t,e,n=!0)=>{let s=new Jr(i,t,e.length),r=new Qe,o=new Vt;return e.forEach((a,l)=>{r.position.copy(a.p),r.scale.set(...a.s||[1,1,1]),a.q?r.quaternion.copy(a.q):r.rotation.set(...a.r||[0,0,0]),r.updateMatrix(),s.setMatrixAt(l,r.matrix),a.c!==void 0&&s.setColorAt(l,o.setHex(a.c))}),s.castShadow=n,s.receiveShadow=!0,$t.add(s),s},dv=ws(512,512,(i,t,e)=>{i.fillStyle="#56672f",i.fillRect(0,0,t,e);for(let n=0;n<9e3;n++){let s=Lt()*t,r=Lt()*e;i.strokeStyle="hsl("+(70+Lt()*30)+",40%,"+(20+Lt()*30)+"%)",i.beginPath(),i.moveTo(s,r),i.lineTo(s+Lt()*6-3,r-3-Lt()*8),i.stroke()}},40,40);Qt(new Je(260,260),re({map:dv,roughness:1}),0,-.02,0).rotation.x=-Math.PI/2;Qt(new Je(26,46),uv,0,.01,-1).rotation.x=-Math.PI/2;Ft(3.2,.04,17,Re,0,.02,12.5);for(let i of[-1.75,1.75])Ft(.3,.1,17,Re,i,.05,12.5);var ts=new _n;ts.moveTo(-.1,.11);ts.lineTo(.1,.11);ts.lineTo(.1,-.05);ts.quadraticCurveTo(.07,-.13,0,-.16);ts.quadraticCurveTo(-.07,-.13,-.1,-.05);ts.closePath();var pv=Yt?new fs(ts,2).scale(1.3,1.3,1):new Yn(ts,{depth:.028,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:4}),mv=re({map:xi,color:16777215,roughness:.78,side:Yt?ye:fi}),Ed=[10242606,9059880,11032116,8206888,9652787,7289388,10510396];function ic(i,t,e,n,s,r,o,a){let l=d=>e+o*Math.pow(1-d,1.45),c=d=>(x,m)=>pe(i+x*(n+(s-n)*m),l(m)+a*m*m*m*Math.pow(Math.abs(x),5),t+d*m*r),h=d=>(x,m)=>pe(i+d*(n+(s-n)*m),l(m)+a*m*m*m*Math.pow(Math.abs(x),5),t-d*x*r*m),f=[],u=re({color:3809300,roughness:.9,side:ye});for(let[d,x,m]of[[c(1),1,n+s],[c(-1),-1,n+s],[h(1),1,r],[h(-1),-1,r]]){let b=[],y=[];for(let g=0;g<=20;g++)for(let M=0;M<=48;M++){let O=d(M/48*2-1,g/20);b.push(O.x,O.y-.06,O.z)}for(let g=0;g<20;g++)for(let M=0;M<48;M++){let O=g*49+M,C=O+48+1;y.push(O,C,O+1,C,C+1,O+1)}let E=new Ae;E.setAttribute("position",new te(b,3)),E.setIndex(y),E.computeVertexNormals(),Qt(E,u);let T=Math.ceil(Math.hypot(r,o)/(Yt?.19:.14));for(let g=0;g<=T;g++){let M=.02+g/T*.98,O=d(-1,M).distanceTo(d(1,M)),C=Math.max(1,Math.round(O/(Yt?.27:.2)));for(let V=0;V<C;V++){let q=-1+(V+.5+g%2*.5)/C*2;if(q>1)continue;let k=d(q,M),K=d(Math.min(1,q+.01),M).sub(d(Math.max(-1,q-.01),M)).normalize(),Q=d(q,Math.min(1,M+.01)).sub(d(q,Math.max(0,M-.01))).normalize(),tt=pe().crossVectors(K,Q);tt.y<0&&tt.negate(),tt.normalize();let $=Q.clone().negate(),at=pe().crossVectors($,tt).normalize(),st=new $e().setFromRotationMatrix(new he().makeBasis(at,pe().crossVectors(tt,at),tt));st.multiply(new $e().setFromAxisAngle(pe(1,0,0),.13)),f.push({p:k.addScaledVector(tt,-.012),q:st,c:Ed[Lt()*Ed.length|0]})}}}yi(pv,mv,f,!Yt);let p=e+o;Ft(n*2+.2,.34,.26,ji,i,p+.12,t),Ft(n*2+.4,.08,.34,nn,i,p+.32,t),Ft(n*2+.3,.06,.32,nn,i,p-.02,t);for(let d=-n+.3;d<n-.2;d+=.42)for(let x of[-1,1])Qt(new Ue(.09,.025,8,20),nn,i+d,p+.13,t+x*.135);for(let d of[-1,1])for(let x of[-1,1]){let m=[];for(let T=0;T<=8;T++){let g=c(x)(d,T/8);m.push([g.x,g.y+.1,g.z])}fn(m,.14,.11,ji,$t,40),fn(m.map(T=>[T[0],T[1]+.12,T[2]]),.05,.05,nn,$t,40,8);let _=c(x)(d,1),v=pe(d*.75,0,x*.66),b=Math.min(1,r/3.9),y=(T,g)=>[_.x+v.x*T*b,_.y+g*b,_.z+v.z*T*b];if(fn([y(0,.1),y(.42,.24),y(.68,.6),y(.52,.95),y(.26,.9),y(.3,.72)],.13*b,.025*b,ji,$t,40),fn([y(.3,.2),y(.62,.3),y(.92,.55)],.06*b,.008,nn,$t,16,8),b<.9)continue;let E=c(x)(d,.62);Qt(ei(.16),Rn,E.x,E.y+.33,E.z).scale.set(.8,1,1.1),Qt(ei(.1),Rn,E.x+d*.08,E.y+.52,E.z+x*.07)}return p}var gv=re({map:xi,color:13221798,bumpMap:xi,bumpScale:2,roughness:.82}),Nd=wd({mesh:Qt,rnd:Lt,mat:gv,eyeMat:re({color:15854296,roughness:.4}),pearlMat:re({color:13115434,roughness:.25,metalness:.2})});function Cd(i,t,e,n,s){let r=(o,a)=>[i+n*s*o,t+a,e];Nd({path:[r(0,.62),r(.1,.28),r(.24,.62),r(.4,.2),r(.56,.66),r(.72,.22),r(.84,.45),r(.9,.78)],r:.14,headDir:[n,.1,0],headScale:.7,legs:[.4,.72],parent:$t})}function Ud(i,t,e){Qt(Tr(.34,.34,.14,40),Gh,i,t,e).rotation.x=Math.PI/2,Qt(new Ue(.35,.05,10,40),Oo,i,t,e);for(let n=-5;n<=5;n++){let s=Math.PI/2+n*.36,r=.44;fn([[i+Math.cos(s)*r,t+Math.sin(s)*r,e],[i+Math.cos(s+.12)*(r+.14),t+Math.sin(s+.12)*(r+.14),e],[i+Math.cos(s)*(r+.3),t+Math.sin(s)*(r+.3),e]],.05,.004,Oo,$t,12,6)}Ft(.6,.2,.3,ji,i,t-.45,e)}var Ql=(i,t,e,n)=>{Qt(vi([[0,0],[.33,0],[.34,.07],[.27,.16],[.22,.2],[0,.2]]),Re,i,t,e),Qt(vi([[0,0],[.19,0],[.21,n*.35],[.19,n*.75],[.165,n],[0,n]],32),On,i,t+.2,e),Ft(.46,.12,.46,On,i,t+n+.24,e)};function Dh(i,t,e,n,s,r=0){let o=new de;o.position.set(i,t,e),o.rotation.y=r,$t.add(o),Ft(n,s,.07,On,0,s/2,0,o);for(let[a,l]of[[s*.16,s*.22],[s*.38,s*.14]])Ft(n*.76,l,.03,Gh,0,a,.045,o),Qt(new Ue(Math.min(n,l)*.22,.016,8,24),Oo,0,a,.066,o);Ft(n*.8,s*.44,.02,re({color:1313285,roughness:1}),0,s*.71,.036,o);for(let a=0;a<6;a++)Ft(.028,s*.44,.035,On,-n*.4+n*.8*a/5,s*.71,.056,o);for(let a=0;a<7;a++)Ft(n*.8,.028,.03,On,0,s*.5+s*.42*a/6,.056,o)}function _v({z:i,floor:t,hw:e,hd:n,H:s,roofH:r,bays:o,open:a,mo:l}){Ft(e*2+1.4,t,n*2+1.4,Sr,0,t/2,i),Ft(e*2+1.6,.14,n*2+1.6,Re,0,t,i);let c=t+.07,h=e*2/o;for(let x=0;x<=o;x++){let m=-e+x*h;Ql(m,c,i+n,s),Ql(m,c,i+n-1.1,s),Ql(m,c,i-n,s),n>3&&Ql(m,c,i-.2,s)}for(let x of[-1,1]){Ft(.3,s+.3,n*2+.5,Sr,x*(e+.48),c+s/2+.15,i);let m=new de;m.position.set(x*(e+.65),c+s*.55,i),m.rotation.y=x*Math.PI/2,$t.add(m),Qt(new Ue(.55,.08,10,40),nn,0,0,0,m),Qt(new Nn(.55,40),re({color:1839114}),0,0,-.01,m);for(let _ of[0,1,2,3])Ft(1.05,.07,.05,nn,0,0,.02,m).rotation.z=_*Math.PI/4}a||Ft(e*2+1.2,s+.3,.3,Sr,0,c+s/2+.15,i-n-.5);let f=i+n-1.1,u=(o-1)/2;for(let x=0;x<o;x++){let m=-e+x*h,_=4,v=(h-.4)/_;for(let b=0;b<_;b++)l.includes(x)?(b===0||b===3)&&Dh(m+.2+(b===0?0:h-.4),c,f-v/2,v,s-.45,b===0?Math.PI/2:-Math.PI/2):Dh(m+.2+v*(b+.5),c,f,v-.015,s-.45);Ft(h-.2,.16,.16,On,m+h/2,c+s-.28,f)}for(let x of[i+n,i+n-1.1,i-n])Ft(e*2+.5,.26,.2,On,0,c+s+.33,x);for(let x=0;x<=o;x++){let m=-e+x*h;Ft(.16,.26,n*2,On,m,c+s+.1,i),fn([[m,c+s-.1,i+n],[m,c+s+.3,i+n+.45],[m,c+s+.2,i+n+.9]],.11,.05,On,$t,20,8)}let p=un(e*2,.34,(x,m,_)=>{yn(x,8,_/2,m-8,_/2,_*.24,o*8),x.strokeStyle=Ke(220),x.lineWidth=8,x.strokeRect(4,4,m-8,_-8)},{depth:.04});p.position.set(0,c+s+.02,i+n+.11),$t.add(p);let d=ic(0,i,c+s+.45,e-.3,e+1.35,n+1.35,r,.75);return Cd(-e+.6,d+.3,i,1,e-1.3),Cd(e-.6,d+.3,i,-1,e-1.3),Ud(0,d+.95,i),c}var xv=[{z:1.6,floor:.6,hw:9.2,hd:4.2,H:2.8,roofH:2.7,bays:5,open:!0,mo:[1,2,3]},{z:-8.2,floor:1.15,hw:7.8,hd:2.8,H:2.95,roofH:2.4,bays:5,open:!0,mo:[1,2,3]},{z:-17,floor:1.7,hw:6.4,hd:3,H:3.15,roofH:2.6,bays:3,mo:[0,1,2]}];for(let i of xv)_v(i);function wr(i,t,e,n,s=0,r=!0){let o=Math.ceil((e-t)/.14),a=(e-t)/o;for(let h=0;h<o;h++)Ft(n,a*(h+1),.34,Re,s,t+a*(h+1)/2,i+(o-1-h)*.32);if(!r)return;let l=o*.32,c=e-t;for(let h of[-1,1]){let f=s+h*(n/2+.28),u=new _n;u.moveTo(-.45,0),u.lineTo(-.45,c+.16),u.lineTo(.05,c+.16),u.lineTo(l,.24),u.lineTo(l+.62,.24),u.lineTo(l+.62,0);let p=Qt(new Yn(u,{depth:.44,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),Re,f+.22,t,i-.17);p.rotation.y=-Math.PI/2;let d=(x,m)=>[f,t+c+.16-(c-.08)*x+m,i-.17+.05+(l-.05)*x];Nd({path:[[f,t+c+.3,i-.55],d(.05,.2),d(.25,.12),d(.45,.28),d(.65,.14),d(.84,.3),[f,t+.55,i+l-.1],[f,t+.98,i+l+.08]],r:.135,headDir:[h*.14,.12,1],headScale:.84,legs:[.36,.7],parent:$t})}}wr(6.68,0,.67,3);for(let i of[-3.68,3.68])wr(6.68,0,.67,2.2,i,!1);Ft(12.4,.67,1.7,Re,0,.335,-3.95);Ft(12.4,1.22,1.9,Re,0,.61,-12.55);wr(-4.53,.67,1.22,2.6);for(let i of[-3.5,3.5])wr(-4.53,.67,1.22,2,i,!1);wr(-13.13,1.22,1.77,2.6);for(let i of[-3.5,3.5])wr(-13.13,1.22,1.77,2,i,!1);function Rd(i,t,e,n){Ft(n+.3,.5,n+.3,Re,i,.25,t),Ft(n,e,n,Qi,i,e/2+.4,t);for(let s of[.7,e-.2,e+.4])Ft(n+.16,.14,n+.16,nn,i,s,t);Ft(n+.06,.5,n+.06,ji,i,e+.75,t),Ft(n+.24,.1,n+.24,nn,i,e+1.05,t),Qt(vi([[0,0],[n*.34,0],[n*.22,.12],[n*.44,.26],[n*.3,.3],[0,.3]]),Rn,i,e+1.1,t),Qt(vi([[0,0],[n*.2,.02],[n*.36,.2],[n*.3,.42],[n*.1,.62],[0,.72]]),nn,i,e+1.38,t);for(let s=0;s<8;s++){let r=new de;r.position.set(i,e+1.4,t),r.rotation.y=s*Math.PI/4,$t.add(r);let o=Qt(new Be(n*.13,.42,4),Rn,0,.14,n*.34,r);o.rotation.x=.35,o.scale.z=.4}}function Pd(i,t,e,n,s,r){Qt(kh(s+.08,r+.08,.06),Re,t,e,n-.02);let o=un(s,r,(a,l,c)=>{Cn(a,0,0,l,c,l*.14),[...i].forEach((h,f)=>Qn(a,h,l/2,c*.09+f*c*.82/(i.length-1),Math.min(l*.58,c/i.length*.8)))},{depth:.04});o.position.set(t,e,n+.02),$t.add(o)}function Fd(i,t,e,n,s){ic(i,t,e,n*.6,n,s,.75,.35)}function Bo(i,t,e,n){let s=Math.hypot(e-i,n-t),r=-Math.atan2(n-t,e-i),o=(i+e)/2,a=(t+n)/2;Ft(s,1.5,.3,Qi,o,.75,a).rotation.y=r,Ft(s,.3,.36,Sr,o,.15,a).rotation.y=r,Ft(s,.16,.5,ji,o,1.58,a).rotation.y=r,Ft(s,.1,.3,nn,o,1.71,a).rotation.y=r;let l=Math.floor(s/3.2);for(let c=1;c<l;c++){let h=c/l;Ft(.46,1.9,.46,Qi,i+(e-i)*h,.95,t+(n-t)*h),Qt(vi([[0,0],[.3,0],[.34,.1],[.1,.3],[0,.4]],16),ji,i+(e-i)*h,1.9,t+(n-t)*h)}}var Ee=21.5;Bo(-13,Ee,-5.6,Ee);Bo(5.6,Ee,13,Ee);Bo(-13,-23.5,-13,Ee);Bo(13,-23.5,13,Ee);Bo(-13,-23.5,13,-23.5);function vv(){for(let e of[-1,1])Rd(e*2.25,Ee,4.2,.95),Rd(e*5.2,Ee,2.9,.75),Ft(2.1,2.4,.4,Qi,e*3.72,1.2,Ee),Ft(1.1,1.75,.46,re({color:1181956}),e*3.72,.88,Ee),Qt(new Ue(.55,.09,8,32,Math.PI),nn,e*3.72,1.76,Ee+.24),Qt(new Nn(.55,32,0,Math.PI),re({color:1181956}),e*3.72,1.76,Ee+.232),Ft(2.3,.3,.5,nn,e*3.72,2.5,Ee),Fd(e*3.72,Ee,2.65,1.25,.65),Dh(e*1.72,.05,Ee-.85,1.65,2.95,-e*Math.PI/2);Ft(3.6,.42,.55,Qi,0,3.45,Ee),Ft(3.7,.12,.65,nn,0,3.7,Ee),Ft(3,.95,.4,Qi,0,4.2,Ee),Ft(3.7,.16,.65,nn,0,4.75,Ee);let i=ic(0,Ee,4.85,1.35,2.35,.95,1,.5);Ud(0,i+.75,Ee);let t=un(2.8,.78,(e,n,s)=>{Cn(e,0,0,n,s,s*.16),["\u5802","\u7960","\u65CF","\u5B8B"].forEach((r,o)=>Qn(e,r,n*.17+o*n*.22,s/2,s*.52))},{depth:.05});t.position.set(0,4.2,Ee+.23),$t.add(t),Pd("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB",2.25,2.45,Ee+.6,.62,3.1),Pd("\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE",-2.25,2.45,Ee+.6,.62,3.1)}function yv(i){Ft(3.8,.3,.9,Re,0,.15,i),Ft(3.4,.35,.6,Sr,0,.47,i),Ft(3,1.55,.34,Qi,0,1.42,i);for(let t of[-1,1]){Ft(.34,2,.46,Qi,t*1.66,1.64,i),Qt(vi([[0,0],[.24,0],[.28,.1],[.08,.28],[0,.45]],20),Rn,t*1.66,2.64,i);let e=new ie(new Ue(.34,.12,12,32),Rn);e.position.set(t*1.98,.95,i),e.castShadow=!0,$t.add(e)}Ft(3.3,.16,.5,nn,0,2.27,i),Fd(0,i,2.38,1.7,.45);for(let t of[1,-1]){let e=un(2.7,1.35,(n,s,r)=>{Cn(n,0,0,s,r,r*.13),n.strokeStyle=Ke(230),n.lineWidth=r*.035,n.beginPath(),n.arc(s/2,r/2,r*.3,0,7),n.stroke(),Qn(n,t>0?"\u798F":"\u58FD",s/2,r/2,r*.36);for(let o of[-1,1])_i(n,s/2+o*s*.31,r/2,r*.14),yn(n,s/2+o*r*.36,r*.3,s/2+o*s*.42,r*.3,r*.07,3),yn(n,s/2+o*r*.36,r*.7,s/2+o*s*.42,r*.7,r*.07,3)},{depth:.06});e.position.set(0,1.45,i+t*.2),t<0&&(e.rotation.y=Math.PI),$t.add(e)}}var Od=[];function Mv(i,t){Ft(2.2,.22,2.2,Re,i,.11,t),Ft(1.6,.22,1.6,Re,i,.33,t);for(let n=0;n<3;n++){let s=n*2.094+Math.PI/2,r=Math.cos(s),o=Math.sin(s);fn([[i+r*.5,1.15,t+o*.5],[i+r*.76,.86,t+o*.76],[i+r*.55,.62,t+o*.55],[i+r*.68,.45,t+o*.68]],.17,.09,jl,$t,24)}Qt(vi([[0,.85],[.55,.9],[.85,1.15],[.92,1.45],[.76,1.66],[.7,1.76],[.88,1.84],[.9,1.93],[.74,1.93],[.66,1.78],[0,1.76]],80),jl,i,0,t);for(let[n,s]of[[.87,1.18],[.9,1.5],[.89,1.93]]){let r=Qt(new Ue(n,.03,8,72),Oo,i,s,t);r.rotation.x=Math.PI/2}for(let n of[-1,1])fn([[i+n*.82,1.6,t],[i+n*1.2,1.78,t],[i+n*1.24,2.16,t],[i+n*.98,2.3,t],[i+n*.82,1.98,t]],.1,.07,jl,$t,32);Qt(Tr(.7,.7,.04,48),re({color:10129542,roughness:1}),i,1.8,t);let e=[];for(let n=0;n<46;n++){let s=Lt()*6.28,r=Math.sqrt(Lt())*.42;e.push({p:pe(i+Math.cos(s)*r,2.12,t+Math.sin(s)*r),r:[Math.sin(s)*r*.35,0,-Math.cos(s)*r*.35]})}yi(Tr(.012,.012,.66,6),re({color:9196326,roughness:.9}),e),yi(ei(.022),re({color:16734740,emissive:16730632,emissiveIntensity:5}),e.map(n=>({p:pe(n.p.x+Math.sin(n.r[2])*-.33,n.p.y+.33,n.p.z+Math.sin(n.r[0])*.33)})),!1),Od.push(pe(i,2.5,t))}Mv(0,11.2);function Sv(i,t,e){let n=new de;n.position.set(i,0,t),n.rotation.y=e,$t.add(n),Ft(1.7,.2,.9,Re,0,.1,0,n),Qt(ei(.6),Rn,0,.42,0,n).scale.set(1.15,.5,.75),Qt(ei(.2),Rn,0,.5,.56,n).scale.set(.9,.8,1.4),Ft(1.1,1.6,.22,Re,0,1.45,0,n),Qt(Tr(.55,.55,.22,32,1),Re,0,2.25,0,n).rotation.x=Math.PI/2;let s=ws(512,768,(r,o,a)=>{r.fillStyle="#77736a",r.fillRect(0,0,o,a),Bh(r,o,a,3e3,.25),r.strokeStyle="#3b372f",r.lineWidth=10,r.strokeRect(20,20,o-40,a-40),r.fillStyle="#2c2821",r.textAlign="center",r.font="90px Tho, serif",r.fillText("\u529F\u5FB7",o/2,120),r.font="30px Tho, serif";for(let l=0;l<9;l++)for(let c=0;c<14;c++)r.fillText("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE"[Lt()*14|0],70+l*47,210+c*37)});Qt(new Je(.95,1.45),re({map:s,roughness:.8}),0,1.45,.115,n)}function bv(i,t){Ft(1.5,.3,1.5,Re,i,.15,t),Ft(1.15,1.2,1.15,Sr,i,.9,t),Ft(.55,.6,1.18,re({color:853508}),i,.72,t),Qt(ei(.16),re({color:16742944,emissive:16734728,emissiveIntensity:3}),i,.5,t+.45).scale.y=.5,Ft(1.35,.12,1.35,nn,i,1.56,t),ic(i,t,1.65,.2,.85,.85,.7,.3),Qt(vi([[0,0],[.14,0],[.18,.12],[.06,.24],[.1,.32],[0,.44]],16),Rn,i,2.4,t)}function Tv(i,t){Ft(.55,.2,.55,Re,i,.1,t),Qt(Tr(.12,.17,.9,8),Rn,i,.65,t),Ft(.5,.1,.5,Re,i,1.15,t),Ft(.34,.36,.34,re({color:16769704,emissive:16756816,emissiveIntensity:.9}),i,1.38,t);for(let e of[-1,1])for(let n of[-1,1])Ft(.07,.4,.07,Re,i+e*.18,1.38,t+n*.18);Qt(new Be(.48,.34,4),Rn,i,1.76,t).rotation.y=Math.PI/4,Qt(ei(.09),Rn,i,1.97,t)}for(let i of[-1,1])for(let t of[9,14.2])Tv(i*5,t);var Bd=[];for(let i of[-1,1])for(let t of[5.6,7.4,9.2]){Qt(vi([[0,0],[.26,0],[.42,.22],[.36,.46],[.4,.52],[0,.48]],24),re({color:3099243,roughness:.2}),i*t,0,7.6),fn([[i*t,.45,7.6],[i*t+.14,.75,7.6],[i*t-.08,1,7.6],[i*t,1.2,7.6]],.07,.025,On,$t,16,6);for(let[n,s,r]of[[.22,.8,.22],[-.24,1.02,.2],[0,1.28,.25]])for(let o=0;o<150;o++){let a=Lt()*6.28,l=Math.sqrt(Lt())*r;Bd.push({p:pe(i*t+n+Math.cos(a)*l,s+(Lt()-.5)*.1+(r-l)*.25,7.6+Math.sin(a)*l),r:[Lt()*.8-.4,Lt()*6,0],c:[4025128,5078318,3431458][Lt()*3|0]})}}function Vh(i,t,e){let n=new Je(t,i,2,8);n.translate(0,i/2,0);let s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)/i;s.setX(r,s.getX(r)*Math.sin(Math.PI*(.06+o*.92))),s.setZ(r,-e*o*o*i-Math.abs(s.getX(r))*.35)}return n.computeVertexNormals(),n}var Hh=re({color:16777215,roughness:.65,side:ye}),Wh=[],zd=[];function Lh(i,t,e){fn([[i,0,t],[i+.06,e*.5,t],[i-.03,e,t]],.17,.12,re({map:xi,color:10986893,roughness:.9}),$t,24,12);for(let n=.35;n<e-.4;n+=.32){let s=Qt(new Ue(.155-n/e*.035,.014,6,20),ji,i+.05*Math.sin(n/e*3),n,t);s.rotation.x=Math.PI/2}fn([[i-.03,e,t],[i-.03,e+.9,t]],.13,.08,re({color:7311162,roughness:.5}),$t,8,12);for(let n=0;n<11;n++){let s=n*2.4,r=2.1+Lt()*.6,o=.6+Lt()*.7,a=pe(Math.cos(s),0,Math.sin(s)),l=c=>pe(i-.03,e+.85,t).addScaledVector(a,r*c).add(pe(0,o*Math.sin(c*2.2)-c*c*.9,0));fn([0,.33,.66,1].map(c=>l(c).toArray()),.035,.008,re({color:5599788}),$t,16,6);for(let c=2;c<30;c++)for(let h of[-1,1]){let f=c/30,u=pe(-a.z*h,-.45,a.x*h).addScaledVector(a,.7).normalize(),p=new $e().setFromUnitVectors(pe(0,1,0),u),d=Math.sin(Math.PI*f)*.75+.3;Wh.push({p:l(f),q:p,s:[d,d,d],c:[5208612,6130220,4483872][Lt()*3|0]})}}for(let n=0;n<26;n++)Qt(ei(.055),re({color:9086266,roughness:.4}),i+Lt()*.4-.2,e-.05-Lt()*.4,t+Lt()*.4-.2)}for(let i of[-1,1])Lh(i*11.3,7,6.2),Lh(i*10.6,12,5.4),Lh(i*11.6,17.5,6.8);function Gd(i,t){let e=re({map:xi,color:11774096,roughness:.95}),n=(s,r,o,a,l)=>{let c=s.clone().addScaledVector(r,o),h=s.clone().lerp(c,.5).add(pe(Lt()*.3-.15,Lt()*.15,Lt()*.3-.15));if(fn([s.toArray(),h.toArray(),c.toArray()],a,a*.68,e,$t,10,8),l>0)for(let f=0;f<3;f++){let u=f*2.09+Lt();n(c,pe(Math.cos(u)*.75,.6+Lt()*.4,Math.sin(u)*.75).normalize(),o*.74,a*.66,l-1)}else{for(let f=0;f<16;f++){let u=f*2.4,p=new $e().setFromUnitVectors(pe(0,1,0),pe(Math.cos(u),.15+Lt()*.6,Math.sin(u)).normalize());Wh.push({p:c.clone(),q:p,s:[1.9,1.05,1],c:[4155942,5406509,3562016][Lt()*3|0]})}for(let f=0;f<6;f++){let u=c.clone().add(pe(Lt()*.3-.15,.2+Lt()*.12,Lt()*.3-.15));for(let p=0;p<5;p++)zd.push({p:u,r:[-1.25,p*1.2566,0],c:16643812});Qt(ei(.022),re({color:15910202,emissive:3811328}),u.x,u.y+.012,u.z)}}};n(pe(i,0,t),pe(.05,1,0).normalize(),1.2,.26,2)}Gd(-10,10);Gd(8.6,15);bv(9.6,9.5);var wv=()=>{Sv(-9.2,13.5,Math.PI/2.4),yv(16.6),vv()};yi(new Je(.09,.06),Hh,Bd);var kd=[];for(let i=0;i<75;i++){let t=i%3,e=t===0?-15-Lt()*14:t===1?15+Lt()*14:Lt()*46-23,n=t===2?-27-Lt()*14:Lt()*52-24,s=3+Lt()*4.5;if(!(t===1&&n<14)){fn([[e,0,n],[e+Lt()-.5,s*.6,n+Lt()-.5]],.16,.06,On,$t,4,5);for(let r=0;r<(Yt?90:300);r++){let o=Lt()*6.28,a=Math.acos(Lt()*2-1),l=Math.cbrt(Lt())*(1.3+s*.18);kd.push({p:pe(e+Math.sin(a)*Math.cos(o)*l,s*.72+Math.cos(a)*l*.8,n+Math.sin(a)*Math.sin(o)*l),r:[Lt()*3,Lt()*3,Lt()*3],c:[3101216,4287016,5668911,2770972][Lt()*4|0]})}}}yi(new Je(.34,.16).scale(Yt?1.8:1,Yt?1.8:1,1),Hh,kd,!Yt);yi(Vh(.55,.11,.25),Hh,Wh);yi(Vh(.1,.065,-.25),re({color:16777215,roughness:.5,side:ye,emissive:2762780}),zd,!1);{let i=Ee+3.2,t=7.5,e=Yt?new ie(new Nn(t,48,Math.PI,Math.PI),re({color:2046771,roughness:.05,metalness:.6})):new No(new Nn(t,64,Math.PI,Math.PI),{textureWidth:512,textureHeight:512,color:5269596});e.rotation.x=-Math.PI/2,e.position.set(0,.04,i),$t.add(e);let n=[];for(let o=0;o<=64;o++){let a=o/64*Math.PI;n.push([Math.cos(a)*t,.14,i+Math.sin(a)*t])}fn(n,.22,.22,Re,$t,120),Ft(t*2+.4,.32,.4,Re,0,.14,i);for(let o=0;o<=14;o++){let a=-t+o*t*2/14;Ft(.16,.7,.16,Re,a,.55,i-.05),Qt(ei(.11),Rn,a,.98,i-.05)}Ft(t*2,.1,.1,Re,0,.72,i-.05);let s=[],r=[];for(let o=0;o<90;o++){let a=.15+Lt()*2.84,l=1.5+Lt()*(t-2.2);if(Math.abs(Math.cos(a)*l)<2.4&&Lt()<.8)continue;let c=pe(Math.cos(a)*l,.07+Lt()*.04,i+Math.sin(a)*l),h=.5+Lt()*.8;if(s.push({p:c,r:[0,Lt()*6,0],s:[h,1,h],c:[4156972,5603894,3498026][Lt()*3|0]}),o%6===0)for(let f=0;f<14;f++)r.push({p:c.clone().add(pe(0,.12,0)),r:[f<8?-1:-.45,f*.83,0],s:[1,1,1],c:f<8?15699888:16368597})}yi(new je(.34,.34,.012,20,1,!1,.35,5.7),re({roughness:.6}),s),yi(Vh(.24,.13,-.3),re({roughness:.5,side:ye,emissive:2755092}),r)}var Vd=ws(128,128,i=>{for(let t=0;t<26;t++){let e=34+Lt()*60,n=34+Lt()*60,s=14+Lt()*24,r=i.createRadialGradient(e,n,0,e,n,s);r.addColorStop(0,"rgba(255,255,255,.11)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}}),Av=Array.from({length:140},(i,t)=>{let e=new Ri(new hi({map:Vd,transparent:!0,depthWrite:!1,opacity:0,color:15131358}));return $t.add(e),{s:e,a:t/140*6}}),br=Yt?{render:()=>Ce.render($t,Bn),setSize(){},setPixelRatio(){},addPass(){}}:new Zl(Ce,new Le(1,1,{type:ze,samples:4}));br.setPixelRatio(Ce.getPixelRatio());Yt||(br.addPass(new Jl($t,Bn)),br.addPass(new gr(new dt(512,512),.18,.5,.96)),br.addPass(new Kl));var Nh={toancanh:[23,21,43,0,1.5,-1,16],cong:[0,4.2,37,0,3.4,21,6.4],san:[0,4.8,18.8,0,2.6,2,9.5],luhuong:[3.6,3.2,16,-.2,1.7,10.7,2.2],tienduong:[0,3.2,11.5,0,2.4,-6,5.5],tdtrong:[0,2.45,4.1,0,1.6,-1,2.8,1.05],chiengtrong:[2.7,2.8,1.8,5.9,1.7,-1.5,1.7,1],trongchuong:[-2.7,2.8,1.8,-5.9,1.7,-1.5,1.7,1],trungduong:[0,3.2,-5.6,0,2.55,-9.2,2.2,1.2],haucung:[0,3.55,-14.7,0,3.25,-19.3,1.45,1.1],phan:[4.3,3.1,4.1,8.2,1.85,1.1,1.8,1],banda:[-3.6,3.2,20.2,-8,.6,16,2,1.1],bacap:[31,11,-5,0,2.6,-8,13]},bs="cong",ec=0,nc=0,Mr=!0,Id=pe(0,0,0),vr=pe(0,0,0),yr=pe(0,0,0),tc=pe(0,0,0);function Ev(){let i=Nh[bs];tc.set(i[3],i[4],i[5]),yr.set(i[0],i[1],i[2]).sub(tc);let t=i[6]/(Math.tan(Bn.fov*Math.PI/360)*Bn.aspect),e=yr.length();t>e&&yr.multiplyScalar(Math.min(t,e*(i[7]||(bs==="san"||bs==="tienduong"||bs==="luhuong"?1.15:2.2)))/e),yr.add(tc),i[1]<6&&(yr.y=i[1])}var Ts=null,Uh=0,Ui=Td({C:Bn,box:ti});ti.addEventListener("pointerdown",i=>{Ui.on||(Ts=i.clientX,Uh=i.clientY,ti.setPointerCapture(i.pointerId))});ti.addEventListener("pointermove",i=>{Ts!==null&&(ec=Math.max(-1.2,Math.min(1.2,ec+(i.clientX-Ts)*.005)),nc=Math.max(-.35,Math.min(.5,nc+(i.clientY-Uh)*.004)),Ts=i.clientX,Uh=i.clientY)});ti.addEventListener("pointerup",()=>Ts=null);ti.addEventListener("pointercancel",()=>Ts=null);function Hd(){let i=ti.clientWidth,t=ti.clientHeight;Ce.setSize(i,t,!1),br.setSize(i,t),Ce.domElement.style.width=i+"px",Ce.domElement.style.height=t+"px",Bn.aspect=i/t,Bn.fov=document.body.classList.contains("walk")?i<t?70:55:i<t?58:42,Bn.updateProjectionMatrix()}new ResizeObserver(Hd).observe(ti);Hd();var Ni=null,Ld=performance.now();function Wd(i){let t=Math.min(.05,(i-Ld)/1e3);Ld=i;let e=i/1e3;Ev();let n=Mr?1:1-Math.pow(.12,t);if(Mr=!1,Id.lerp(yr,n),vr.lerp(tc,n),!Ui.on){let s=Id.clone().sub(vr),r=s.length(),o=Math.atan2(s.x,s.z)-ec,a=Math.max(.02,Math.min(1.4,Math.asin(s.y/r)+nc));Bn.position.set(vr.x+r*Math.cos(a)*Math.sin(o),vr.y+r*Math.sin(a),vr.z+r*Math.cos(a)*Math.cos(o)),Bn.lookAt(vr)}Ui.on&&Ui.tick(t);for(let s of Av){let r=(e*.7+s.a)%6,o=r/6,a=Od[0];s.s.position.set(a.x+Math.sin(r*1.6+s.a)*.25*o+o*o*.9,a.y+r*.55,a.z+Math.cos(r*1.3+s.a*2)*.2*o);let l=.12+o*1.1;s.s.scale.set(l,l*1.4,1),s.s.material.opacity=Math.min(1,o*8)*(1-o)*.28}Ni&&Ni.tick(t,e),br.render(),requestAnimationFrame(Wd)}new FontFace("Tho","url("+_d+")").load().then(i=>document.fonts.add(i)).catch(()=>{}).then(()=>{wv(),vd({S:$t,mesh:Qt,bx:Ft,cyl:Tr,lathe:vi,ball:ei,tube:fn,rb:kh,inst:yi,wood:On,lacq:Gh,gold:Oo,bronze:jl,M:re,V3:pe}),Ad($t,new Set),Ce.shadowMap.needsUpdate=!0,Ni=Md({S:$t,C:Bn,R:Ce,box:ti,sun:es,hemi:hv,skyMat:Oh,smokeT:Vd,sunDir:Fh}),window.NhaTho.ready=!0,requestAnimationFrame(Wd)});window.NhaTho={view(i,t){Nh[i]&&(Ui.on&&(Ui.set(!1),Mr=!0),bs=i,ec=nc=0,t&&(Mr=!0),Ni&&Ni.stop(i))},mode(i){Ni&&Ni.mode(i),Ce.shadowMap.needsUpdate=!0},muc:Ch,cam(i,t){Ui.set(!1),bs="_",Nh._=[...i,...t,.1,1],Mr=!0},get info(){Ce.info.autoReset=!1,Ce.info.reset(),Ce.render($t,Bn);let i={calls:Ce.info.render.calls,tris:Ce.info.render.triangles};return Ce.info.autoReset=!0,i},walk(i){Ui.set(i,bs),Ts=null,i||(Mr=!0),Ni&&Ni.stop(null)},get pos(){return Ui.pos},ready:!1};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
