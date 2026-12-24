(()=>{var Vu=0,Zc=1,Hu=2;var gs=1,Wu=2,lr=3,di=0,en=1,ye=2,Ii=0,cr=1,_s=2,Jc=3,Kc=4,Xu=5;var xs=100,qu=101,Yu=102,Zu=103,Ju=104,Ku=200,$u=201,Qu=202,ju=203,$c=204,Qc=205,tf=206,ef=207,nf=208,sf=209,rf=210,of=211,af=212,lf=213,cf=214,ya=0,Ma=1,Sa=2,Xs=3,ba=4,Ta=5,wa=6,Aa=7,jc=0,hf=1,uf=2,pi=0,go=1,_o=2,xo=3,vs=4,vo=5,yo=6,Mo=7;var th=300,Li=301,Zi=302,So=303,bo=304,ki=1e3,oi=1001,Ea=1002,Pe=1003,Qa=1004;var eh=1005;var gn=1006,ff=1007;var ys=1008;var Sn=1009,nh=1010,ih=1011,hr=1012,ja=1013,Yn=1014,yn=1015,Be=1016,tl=1017,el=1018,Ms=1020,sh=35902,rh=35899,oh=1021,ah=1022,Zn=1023,li=1026,mi=1027,nl=1028,il=1029,Ji=1030,sl=1031;var rl=1033,To=33776,wo=33777,Ao=33778,Eo=33779,ol=35840,al=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37488,pl=37489,Co=37490,ml=37491,gl=37808,_l=37809,xl=37810,vl=37811,yl=37812,Ml=37813,Sl=37814,bl=37815,Tl=37816,wl=37817,Al=37818,El=37819,Cl=37820,Rl=37821,Pl=36492,Il=36494,Ll=36495,Dl=36283,Nl=36284,Ro=36285,Ul=36286;var Gr=2300,Ca=2301,xa=2302,Fc=2303,Oc=2400,Bc=2401,zc=2402;var df=3200;var Fl=0,pf=1,Jn="",He="srgb",kr="srgb-linear",Vr="linear",_e="srgb";var va=7680;var mf=519,gf=512,_f=513,xf=514,lh=515,vf=516,yf=517,ch=518,hh=519,uh=35044;var fh="300 es",Ln=2e3,qs=2001;function tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ep={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ep.Float16Array=Float16Array);function np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=Hr("canvas");return i.style.display="block",i}var iu={},Ys=null;function Wr(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function Sf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=Sf(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=Sf(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){let t=i.join(" ");t in iu||(iu[t]=!0,Yt(...i))}function bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tf={[ya]:ya,[Sa]:wa,[ba]:ba,[Xs]:Ta,[Ma]:Ma,[wa]:Sa,[Aa]:Aa,[Ta]:Xs},ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,Ra=180/Math.PI;function Ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function ip(i,t){return(i%t+t)%t}function cc(i,t,e){return(1-e)*i+e*t}function Ol(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Af(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let _=1-a;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);_=Math.sin(_*M)/b,a=Math.sin(a*M)/b,l=l*_+u*a,c=c*_+f*a,h=h*_+p*a,d=d*_+x*a}else{l=l*_+u*a,c=c*_+f*a,h=h*_+p*a,d=d*_+x*a;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new B,su=new We,Kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],m=s[3],_=s[6],M=s[1],b=s[4],S=s[7],C=s[2],y=s[5],g=s[8];return r[0]=o*x+a*M+l*C,r[3]=o*m+a*b+l*y,r[6]=o*_+a*S+l*g,r[1]=c*x+h*M+d*C,r[4]=c*m+h*b+d*y,r[7]=c*_+h*S+d*g,r[2]=u*x+f*M+p*C,r[5]=u*m+f*b+p*y,r[8]=u*_+f*S+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uc=new Kt,ru=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var le=sp();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{As===void 0&&(As=Hr("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=As}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rp=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fc(s[o].image)):r.push(fc(s[o]))}else r=fc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var op=0,dc=new B,_n=class i extends ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=oi,s=oi,r=gn,o=ys,a=Zn,l=Sn,c=i.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Ki(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ki:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ki:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=th;_n.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(f+1)/2,C=(_+1)/2,y=(h+u)/4,g=(d+x)/4,v=(p+m)/4;return b>S&&b>C?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=y/n,r=g/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=y/s,r=v/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=v/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends Ia{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var La=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=p,_[11]=x,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ap,t,lp)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Oi.crossVectors(n,bn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Oi.crossVectors(n,bn)),Oi.normalize(),ko.crossVectors(bn,Oi),s[0]=Oi.x,s[4]=ko.x,s[8]=bn.x,s[1]=Oi.y,s[5]=ko.y,s[9]=bn.y,s[2]=Oi.z,s[6]=ko.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],_=n[14],M=n[3],b=n[7],S=n[11],C=n[15],y=s[0],g=s[4],v=s[8],N=s[12],E=s[1],W=s[5],Y=s[9],z=s[13],K=s[2],j=s[6],nt=s[10],Q=s[14],ot=s[3],st=s[7],at=s[11],k=s[15];return r[0]=o*y+a*E+l*K+c*ot,r[4]=o*g+a*W+l*j+c*st,r[8]=o*v+a*Y+l*nt+c*at,r[12]=o*N+a*z+l*Q+c*k,r[1]=h*y+d*E+u*K+f*ot,r[5]=h*g+d*W+u*j+f*st,r[9]=h*v+d*Y+u*nt+f*at,r[13]=h*N+d*z+u*Q+f*k,r[2]=p*y+x*E+m*K+_*ot,r[6]=p*g+x*W+m*j+_*st,r[10]=p*v+x*Y+m*nt+_*at,r[14]=p*N+x*z+m*Q+_*k,r[3]=M*y+b*E+S*K+C*ot,r[7]=M*g+b*W+S*j+C*st,r[11]=M*v+b*Y+S*nt+C*at,r[15]=M*N+b*z+S*Q+C*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],_=t[15],M=l*f-c*u,b=a*f-c*d,S=a*u-l*d,C=o*f-c*h,y=o*u-l*h,g=o*d-a*h;return e*(x*M-m*b+_*S)-n*(p*M-m*C+_*y)+s*(p*b-x*C+_*g)-r*(p*S-x*y+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],_=t[15],M=e*a-n*o,b=e*l-s*o,S=e*c-r*o,C=n*l-s*a,y=n*c-r*a,g=s*c-r*l,v=h*x-d*p,N=h*m-u*p,E=h*_-f*p,W=d*m-u*x,Y=d*_-f*x,z=u*_-f*m,K=M*z-b*Y+S*W+C*E-y*N+g*v;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/K;return t[0]=(a*z-l*Y+c*W)*j,t[1]=(s*Y-n*z-r*W)*j,t[2]=(x*g-m*y+_*C)*j,t[3]=(u*y-d*g-f*C)*j,t[4]=(l*E-o*z-c*N)*j,t[5]=(e*z-s*E+r*N)*j,t[6]=(m*S-p*g-_*b)*j,t[7]=(h*g-u*S+f*b)*j,t[8]=(o*Y-a*E+c*v)*j,t[9]=(n*E-e*Y-r*v)*j,t[10]=(p*y-x*S+_*M)*j,t[11]=(d*S-h*y-f*M)*j,t[12]=(a*N-o*W-l*v)*j,t[13]=(e*W-n*N+s*v)*j,t[14]=(x*b-p*C-m*M)*j,t[15]=(h*C-d*b+u*M)*j,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,m=o*d,_=a*d,M=l*c,b=l*h,S=l*d,C=n.x,y=n.y,g=n.z;return s[0]=(1-(x+_))*C,s[1]=(f+S)*C,s[2]=(p-b)*C,s[3]=0,s[4]=(f-S)*y,s[5]=(1-(u+_))*y,s[6]=(m+M)*y,s[7]=0,s[8]=(p+b)*g,s[9]=(m-M)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Es.set(s[0],s[1],s[2]).length(),a=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gn.copy(this);let c=1/o,h=1/a,d=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,e.setFromRotationMatrix(Gn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ln,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Ln)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===qs)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ln,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Ln)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===qs)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Es=new B,Gn=new he,ap=new B(0,0,0),lp=new B(1,1,1),Oi=new B,ko=new B,bn=new B,au=new he,lu=new We,Ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cp=0,cu=new B,Cs=new We,yi=new he,Vo=new B,Cr=new B,hp=new B,up=new We,hu=new B(1,0,0),uu=new B(0,1,0),fu=new B(0,0,1),du={type:"added"},fp={type:"removed"},Rs={type:"childadded",child:null},pc={type:"childremoved",child:null},mc=!0,gc=!0,je=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Ai,n=new We,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Kt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=mc,this.matrixWorldAutoUpdate=gc,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Cr,Vo,this.up):yi.lookAt(Vo,Cr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(yi),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fp),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,up,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc=t}};je.DEFAULT_UP=new B(0,1,0);var de=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),_=this._getHandJoint(c,x);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},as={h:0,s:0,l:0};function _c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=ip(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_c(o,r,t+1/3),this.g=_c(o,r,t),this.b=_c(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=Ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return le.workingToColorSpace(cn.copy(this),t),Math.round(ne(cn.r*255,0,255))*65536+Math.round(ne(cn.g*255,0,255))*256+Math.round(ne(cn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=He){le.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(as),kn.s===0&&(kn.h=as.h),as.s===0&&(as.h=kn.h);let n=cc(kn.h,as.h,e),s=cc(kn.s,as.s,e),r=cc(kn.l,as.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Vt;Vt.NAMES=Ef;var qr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$s=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new B,Mi=new B,xc=new B,Si=new B,Ps=new B,Is=new B,pu=new B,vc=new B,yc=new B,Mc=new B,Sc=new ve,bc=new ve,Tc=new ve,Qs=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),Mi.subVectors(n,e),xc.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(Mi),l=Vn.dot(xc),c=Mi.dot(Mi),h=Mi.dot(xc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Sc.setScalar(0),bc.setScalar(0),Tc.setScalar(0),Sc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,n),Tc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Sc,r.x),o.addScaledVector(bc,r.y),o.addScaledVector(Tc,r.z),o}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),Mi.subVectors(t,e),Vn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Vn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ps.subVectors(s,n),Is.subVectors(r,n),vc.subVectors(t,n);let l=Ps.dot(vc),c=Is.dot(vc);if(l<=0&&c<=0)return e.copy(n);yc.subVectors(t,s);let h=Ps.dot(yc),d=Is.dot(yc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ps,o);Mc.subVectors(t,r);let f=Ps.dot(Mc),p=Is.dot(Mc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Is,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return pu.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(pu,a);let _=1/(m+x+u);return o=x*_,a=u*_,e.copy(n).addScaledVector(Ps,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(t.matrixWorld),this.union(Ho)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rr),Wo.subVectors(this.max,Rr),Ls.subVectors(t.a,Rr),Ds.subVectors(t.b,Rr),Ns.subVectors(t.c,Rr),!wc(pp,Ls,Ds,Ns,Wo)))return!1;Bi.subVectors(Ds,Ls),zi.subVectors(Ns,Ds),ls.subVectors(Ls,Ns);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ls.z,ls.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ls.z,0,-ls.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ls.y,ls.x,0];return wc(e,Ls,Ds,Ns,Wo)?(Xo.crossVectors(Bi,zi),e=[Xo.x,Xo.y,Xo.z],wc(e,Ls,Ds,Ns,Wo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bi=[new B,new B,new B,new B,new B,new B,new B,new B],Hn=new B,Ho=new hi,Ls=new B,Ds=new B,Ns=new B,Bi=new B,zi=new B,ls=new B,Rr=new B,Wo=new B,Xo=new B,cs=new B,pp=[1,0,0,0,1,0,0,0,1];function wc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ke=new B,qo=new dt,mp=0,un=class extends ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?Bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Af(t,this.array)}};var js=class extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tr=class extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}},gp=new hi,Pr=new B,Ac=new B,Vi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(Ac)),this.expandByPoint(Pr.copy(t.center).sub(Ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_p=0,In=new he,Ec=new je,Us=new B,Tn=new hi,Ir=new hi,si=new B,Yo=new B,Zo=new B,Ae=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tp(t)?tr:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Ec.lookAt(t),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yo.addVectors(this.boundingBox.min,Tn.min),Zo.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Yo),this.boundingBox.expandByPoint(Zo)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Yo.addVectors(Tn.min,Ir.min),Zo.addVectors(Tn.max,Ir.max),Tn.expandByPoint(Yo),Tn.expandByPoint(Zo)):(Tn.expandByPoint(Ir.min),Tn.expandByPoint(Ir.max))}Tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)si.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(si));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)si.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(t,c),si.add(Us)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new B,l[N]=new B;let h=new B,d=new B,u=new B,f=new dt,p=new dt,x=new dt,m=new B,_=new B;function M(N,E,W){c[N]=c[E]=c[W]=1,h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,W),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,W),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let Y=1/(p.x*x.y-x.x*p.y);isFinite(Y)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(Y),_.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(Y),a[N].add(m),a[E].add(m),a[W].add(m),l[N].add(_),l[E].add(_),l[W].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,E=b.length;N<E;++N){let W=b[N],Y=W.start,z=W.count;for(let K=Y,j=Math.min(t.count,Y+z);K<j;K+=3)M(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let S=new B,C=new B,y=new B,g=new B;function v(N){y.fromBufferAttribute(s,N),g.copy(y);let E=a[N];S.copy(E),S.sub(y.multiplyScalar(y.dot(E))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),C.crossVectors(g,E);let Y=C.dot(l[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,Y)}for(let N=0,E=n.count;N<E;++N)c[N]&&v(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let _=0;_<h;_++)u[p++]=c[f++]}return new un(u,h,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uh,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ki()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new B,er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Bl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Af(t,this.data.array)}},Cc=new B,xp=new B,vp=new Kt,wn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cc.subVectors(n,e).cross(xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vp.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yp=0,Ei=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=cr,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Qc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ui=class extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,Lr=new B,Os=new B,Bs=new B,zs=new dt,Dr=new dt,Cf=new he,Jo=new B,Nr=new B,Ko=new B,gu=new dt,Rc=new dt,_u=new dt,Ci=class extends je{constructor(t=new ui){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new er(n,3,0,!1)),Fs.setAttribute("uv",new er(n,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;$o(Jo.set(-.5,-.5,0),Bs,o,Os,s,r),$o(Nr.set(.5,-.5,0),Bs,o,Os,s,r),$o(Ko.set(.5,.5,0),Bs,o,Os,s,r),gu.set(0,0),Rc.set(1,0),_u.set(1,1);let a=t.ray.intersectTriangle(Jo,Nr,Ko,!1,Lr);if(a===null&&($o(Nr.set(-.5,.5,0),Bs,o,Os,s,r),Rc.set(0,1),a=t.ray.intersectTriangle(Jo,Ko,Nr,!1,Lr),a===null))return;let l=t.ray.origin.distanceTo(Lr);l<t.near||l>t.far||e.push({distance:l,point:Lr.clone(),uv:Qs.getInterpolation(Lr,Jo,Nr,Ko,gu,Rc,_u,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function $o(i,t,e,n,s,r){zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Dr.x=r*zs.x-s*zs.y,Dr.y=s*zs.x+r*zs.y):Dr.copy(zs),i.copy(t),i.x+=Dr.x,i.y+=Dr.y,i.applyMatrix4(Cf)}var Ti=new B,Pc=new B,Qo=new B,jo=new B,Zr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pc.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),jo.copy(this.origin).sub(Pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qo),a=jo.dot(this.direction),l=-jo.dot(Qo),c=jo.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Pc).addScaledVector(Qo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,_=n.x-o.x,M=n.y-o.y,b=n.z-o.z,S=Math.abs(l),C=Math.abs(c),y=Math.abs(h),g,v,N,E,W,Y,z,K,j,nt,Q,ot;if(S>=C&&S>=y?(N=l,Y=d,j=p,ot=_,l>=0?(g=c,v=h,E=u,W=f,z=x,K=m,nt=M,Q=b):(g=h,v=c,E=f,W=u,z=m,K=x,nt=b,Q=M)):C>=y?(N=c,Y=u,j=x,ot=M,c>=0?(g=h,v=l,E=f,W=d,z=m,K=p,nt=b,Q=_):(g=l,v=h,E=d,W=f,z=p,K=m,nt=_,Q=b)):(N=h,Y=f,j=m,ot=b,h>=0?(g=l,v=c,E=d,W=u,z=p,K=x,nt=_,Q=M):(g=c,v=l,E=u,W=d,z=x,K=p,nt=M,Q=_)),N===0)return null;let st=g/N,at=v/N,k=1/N,X=E-st*Y,U=W-at*Y,w=z-st*j,I=K-at*j,R=nt-st*ot,O=Q-at*ot,F=R*I-O*w,q=X*O-U*R,P=w*U-I*X;if(s){if(F<0||q<0||P<0)return null}else if((F<0||q<0||P<0)&&(F>0||q>0||P>0))return null;let L=F+q+P;if(L===0)return null;let V=k*(F*Y+q*j+P*ot);return(L>0?V<0:V>0)?null:this.at(V/L,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xu=new he,hs=new Zr,ta=new Vi,vu=new B,ea=new B,na=new B,ia=new B,yu=new B,Mu=new B,Su=new B,sa=new dt,ra=new dt,oa=new dt,Ic=new ve,aa=new ve,bu=new B,la=new B,ie=class extends je{constructor(t=new Ae,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){aa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Ic.fromBufferAttribute(o[c],e),a?aa.addScaledVector(Ic,d):aa.addScaledVector(Ic.sub(n),d))}n.add(aa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(ta.containsPoint(hs.origin)===!1&&(hs.intersectSphere(ta,vu)===null||hs.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(xu.copy(r).invert(),hs.copy(t.ray).applyMatrix4(xu),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],_=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,C=b;S<C;S+=3){let y=a.getX(S),g=a.getX(S+1),v=a.getX(S+2);s=ca(this,_,t,n,c,h,d,y,g,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,_=x;m<_;m+=3){let M=a.getX(m),b=a.getX(m+1),S=a.getX(m+2);s=ca(this,o,t,n,c,h,d,M,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],_=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,C=b;S<C;S+=3){let y=S,g=S+1,v=S+2;s=ca(this,_,t,n,c,h,d,y,g,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,_=x;m<_;m+=3){let M=m,b=m+1,S=m+2;s=ca(this,o,t,n,c,h,d,M,b,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Mp(i,t,e,n,s,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===di,a),l===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(la);return c<e.near||c>e.far?null:{distance:c,point:la.clone(),object:i}}function ca(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ea),i.getVertexAttribute("position",l,na),i.getVertexAttribute("position",c,ia);let h=Mp(i,t,e,n,ea,na,ia,bu);if(h){let d=new B;Qs.getBarycoord(bu,ea,na,ia,d),s&&(i.getVertexAttribute("uv",a,sa),i.getVertexAttribute("uv",l,ra),i.getVertexAttribute("uv",c,oa),h.uv=new dt().addScaledVector(sa,d.x).addScaledVector(ra,d.y).addScaledVector(oa,d.z)),r&&(i.getVertexAttribute("uv1",a,sa),i.getVertexAttribute("uv1",l,ra),i.getVertexAttribute("uv1",c,oa),h.uv1=new dt().addScaledVector(sa,d.x).addScaledVector(ra,d.y).addScaledVector(oa,d.z)),o&&(i.getVertexAttribute("normal",a,yu),i.getVertexAttribute("normal",l,Mu),i.getVertexAttribute("normal",c,Su),h.normal=new B().addScaledVector(yu,d.x).addScaledVector(Mu,d.y).addScaledVector(Su,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new B,materialIndex:0};Qs.getNormal(ea,na,ia,u.normal),h.face=u,h.barycoord=d}return h}var Jr=class extends _n{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Pe,h=Pe,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nr=class extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gs=new he,Tu=new he,ha=[],wu=new hi,Sp=new he,Ur=new ie,Fr=new Vi,Kr=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),wu.copy(t.boundingBox).applyMatrix4(Gs),this.boundingBox.union(wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gs),Fr.copy(t.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),Tu.multiplyMatrices(n,Gs),Ur.matrixWorld=Tu,Ur.raycast(t,ha);for(let o=0,a=ha.length;o<a;o++){let l=ha[o];l.instanceId=r,l.object=this,e.push(l)}ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,nl,yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new Vi,bp=new dt(.5,.5),ua=new B,Hi=class{constructor(t=new wn,e=new wn,n=new wn,s=new wn,r=new wn,o=new wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],_=r[11],M=r[12],b=r[13],S=r[14],C=r[15];if(s[0].setComponents(c-o,f-h,_-p,C-M).normalize(),s[1].setComponents(c+o,f+h,_+p,C+M).normalize(),s[2].setComponents(c+a,f+d,_+x,C+b).normalize(),s[3].setComponents(c-a,f-d,_-x,C-b).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,f-u,_-m,C-S).normalize();else if(s[4].setComponents(c-l,f-u,_-m,C-S).normalize(),e===Ln)s[5].setComponents(c+l,f+u,_+m,C+S).normalize();else if(e===qs)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=bp.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ua.x=s.normal.x>0?t.max.x:t.min.x,ua.y=s.normal.y>0?t.max.y:t.min.y,ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Au=new he,Da=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Au.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(Au,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Hi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $r=class extends _n{constructor(t=[],e=Li,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fi=class extends _n{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends _n{constructor(t,e,n=Yn,s,r,o,a=Pe,l=Pe,c,h=li,d=1){if(h!==li&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends Ri{constructor(t,e=Yn,n=Li,s,r,o=Pe,a=Pe,l,c=li){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function p(x,m,_,M,b,S,C,y,g,v,N){let E=S/g,W=C/v,Y=S/2,z=C/2,K=y/2,j=g+1,nt=v+1,Q=0,ot=0,st=new B;for(let at=0;at<nt;at++){let k=at*W-z;for(let X=0;X<j;X++){let U=X*E-Y;st[x]=U*M,st[m]=k*b,st[_]=K,c.push(st.x,st.y,st.z),st[x]=0,st[m]=0,st[_]=y>0?1:-1,h.push(st.x,st.y,st.z),d.push(X/g),d.push(1-at/v),Q+=1}}for(let at=0;at<v;at++)for(let k=0;k<g;k++){let X=u+k+j*at,U=u+k+j*(at+1),w=u+(k+1)+j*(at+1),I=u+(k+1)+j*at;l.push(X,U,I),l.push(U,w,I),ot+=6}a.addGroup(f,ot,N),f+=ot,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Nn=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new dt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(a,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xe=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,_=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function M(){let S=new B,C=new B,y=0,g=(e-t)/n;for(let v=0;v<=r;v++){let N=[],E=v/r,W=E*(e-t)+t;for(let Y=0;Y<=s;Y++){let z=Y/s,K=z*l+a,j=Math.sin(K),nt=Math.cos(K);C.x=W*j,C.y=-E*n+m,C.z=W*nt,d.push(C.x,C.y,C.z),S.set(j,g,nt).normalize(),u.push(S.x,S.y,S.z),f.push(z,1-E),N.push(p++)}x.push(N)}for(let v=0;v<s;v++)for(let N=0;N<r;N++){let E=x[N][v],W=x[N+1][v],Y=x[N+1][v+1],z=x[N][v+1];(t>0||N!==0)&&(h.push(E,W,z),y+=3),(e>0||N!==r-1)&&(h.push(W,Y,z),y+=3)}c.addGroup(_,y,0),_+=y}function b(S){let C=p,y=new dt,g=new B,v=0,N=S===!0?t:e,E=S===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,m*E,0),u.push(0,E,0),f.push(.5,.5),p++;let W=p;for(let Y=0;Y<=s;Y++){let K=Y/s*l+a,j=Math.cos(K),nt=Math.sin(K);g.x=N*nt,g.y=m*E,g.z=N*j,d.push(g.x,g.y,g.z),u.push(0,E,0),y.x=j*.5+.5,y.y=nt*.5*E+.5,f.push(y.x,y.y),p++}for(let Y=0;Y<s;Y++){let z=C+Y,K=W+Y;S===!0?h.push(K,K+1,z):h.push(K+1,K,z),v+=3}c.addGroup(_,v,S===!0?1:2),_+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$e=class i extends Xe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],a=new B,l=new he;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends An{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Na=class extends ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Eu=new B,Cu=new B,Lc=new dh,Dc=new dh,Nc=new dh,Xn=class extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Cu.subVectors(s[0],s[1]).add(s[0]),c=Cu);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Eu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Eu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Lc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),Dc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),Nc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Dc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Nc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Lc.calc(l),Dc.calc(l),Nc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ru(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Tp(i,t){let e=1-i;return e*e*t}function wp(i,t){return 2*(1-i)*i*t}function Ap(i,t){return i*i*t}function Br(i,t,e,n){return Tp(i,t)+wp(i,e)+Ap(i,n)}function Ep(i,t){let e=1-i;return e*e*e*t}function Cp(i,t){let e=1-i;return 3*e*e*i*t}function Rp(i,t){return 3*(1-i)*i*i*t}function Pp(i,t){return i*i*i*t}function zr(i,t,e,n,s){return Ep(i,t)+Cp(i,e)+Rp(i,n)+Pp(i,s)}var to=class extends An{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ua=class extends An{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y),zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends An{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends An{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends An{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(t,s.x,r.x,o.x),Br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wi=class extends An{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(t,s.x,r.x,o.x),Br(t,s.y,r.y,o.y),Br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ru(a,l.x,c.x,h.x,d.x),Ru(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Oa=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:Xn,CubicBezierCurve:to,CubicBezierCurve3:Ua,EllipseCurve:ir,LineCurve:eo,LineCurve3:Fa,QuadraticBezierCurve:no,QuadraticBezierCurve3:Wi,SplineCurve:io}),Ba=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Oa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},so=class extends Ba{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new eo(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new no(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new to(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new io(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ir(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xn=class extends so{constructor(t){super(t),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new so().fromJSON(s))}return this}};function Ip(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Fp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ro(r,o,e,a,l,c,0),o}function Rf(i,t,e,n,s){let r;if(s===Yp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Pu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Pu(o/n|0,i[o],i[o+1],r);return r&&sr(r,r.next)&&(ao(r),r=r.next),r}function fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||Re(e.prev,e,e.next)===0)){if(ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ro(i,t,e,n,s,r,o){if(!i)return;!o&&r&&kp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Dp(i,n,s,r):Lp(i)){t.push(l.i,i.i,c.i),ao(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Np(fs(i),t),ro(i,t,e,n,s,r,2)):o===2&&Up(i,t,e,n,s,r):ro(fs(i),t,e,n,s,r,1);break}}}function Lp(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Or(s,a,r,l,o,c,p.x,p.y)&&Re(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Dp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),x=Math.max(a,l,c),m=Math.max(h,d,u),_=Gc(f,p,t,e,n),M=Gc(x,m,t,e,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=_&&S&&S.z<=M;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Or(a,h,l,d,c,u,b.x,b.y)&&Re(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Or(a,h,l,d,c,u,S.x,S.y)&&Re(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=_;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Or(a,h,l,d,c,u,b.x,b.y)&&Re(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=M;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Or(a,h,l,d,c,u,S.x,S.y)&&Re(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Np(i,t){let e=i;do{let n=e.prev,s=e.next.next;!sr(n,s)&&If(n,e,e.next,s)&&oo(n,s)&&oo(s,n)&&(t.push(n.i,e.i,s.i),ao(e),ao(e.next),e=i=s),e=e.next}while(e!==i);return fs(e)}function Up(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wp(o,a)){let l=Lf(o,a);o=fs(o,o.next),l=fs(l,l.next),ro(o,t,e,n,s,r,0),ro(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Fp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Rf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hp(c))}s.sort(Op);for(let r=0;r<s.length;r++)e=Bp(s[r],e);return e}function Op(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Bp(i,t){let e=zp(i,t);if(!e)return t;let n=Lf(e,i);return fs(n,n.next),fs(e,e.next)}function zp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(sr(i,e))return e;do{if(sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Pf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);oo(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Gp(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Gp(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function kp(i,t,e,n){let s=i;do s.z===0&&(s.z=Gc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vp(s)}function Vp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Gc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Pf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Or(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Pf(i,t,e,n,s,r,o,a)}function Wp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xp(i,t)&&(oo(i,t)&&oo(t,i)&&qp(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||sr(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function sr(i,t){return i.x===t.x&&i.y===t.y}function If(i,t,e,n){let s=da(Re(i,t,e)),r=da(Re(i,t,n)),o=da(Re(e,n,i)),a=da(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&fa(i,e,t)||r===0&&fa(i,n,t)||o===0&&fa(e,i,n)||a===0&&fa(e,t,n))}function fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function da(i){return i>0?1:i<0?-1:0}function Xp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&If(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oo(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function qp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Lf(i,t){let e=kc(i.i,i.x,i.y),n=kc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pu(i,t,e,n){let s=kc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Vc=class{static triangulate(t,e,n=2){return Ip(t,e,n)}},ai=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Iu(t),Lu(n,t);let o=t.length;e.forEach(Iu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Lu(n,e[l]);let a=Vc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Iu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var qn=class i extends Ae{constructor(t=new xn([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Zp,b,S=!1,C,y,g,v;if(_){b=_.getSpacedPoints(h),S=!0,u=!1;let H=_.isCatmullRomCurve3?_.closed:!1;C=_.computeFrenetFrames(h,H),y=new B,g=new B,v=new B}u||(m=0,f=0,p=0,x=0);let N=a.extractPoints(c),E=N.shape,W=N.holes;!ai.isClockWise(E)&&(E=E.reverse());for(let H=0,lt=W.length;H<lt;H++){let pt=W[H];ai.isClockWise(pt)&&(W[H]=pt.reverse())}function z(H){let pt=10000000000000001e-36,yt=H[0];for(let xt=1;xt<=H.length;xt++){let Gt=xt%H.length,zt=H[Gt],re=zt.x-yt.x,ue=zt.y-yt.y,ge=re*re+ue*ue,J=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(yt.x),Math.abs(yt.y)),ze=pt*J*J;if(ge<=ze){H.splice(Gt,1),xt--;continue}yt=zt}}z(E),W.forEach(z);let K=W.length,j=E;for(let H=0;H<K;H++){let lt=W[H];E=E.concat(lt)}function nt(H,lt,pt){return lt||Ht("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(lt,pt)}let Q=E.length;function ot(H,lt,pt){let yt,xt,Gt,zt=H.x-lt.x,re=H.y-lt.y,ue=pt.x-H.x,ge=pt.y-H.y,J=zt*zt+re*re,ze=zt*ge-re*ue;if(Math.abs(ze)>Number.EPSILON){let oe=Math.sqrt(J),Me=Math.sqrt(ue*ue+ge*ge),Mt=lt.x-re/oe,De=lt.y+zt/oe,Xt=pt.x-ge/Me,Jt=pt.y+ue/Me,D=((Xt-Mt)*ge-(Jt-De)*ue)/(zt*ge-re*ue);yt=Mt+zt*D-H.x,xt=De+re*D-H.y;let T=yt*yt+xt*xt;if(T<=2)return new dt(yt,xt);Gt=Math.sqrt(T/2)}else{let oe=!1;zt>Number.EPSILON?ue>Number.EPSILON&&(oe=!0):zt<-Number.EPSILON?ue<-Number.EPSILON&&(oe=!0):Math.sign(re)===Math.sign(ge)&&(oe=!0),oe?(yt=-re,xt=zt,Gt=Math.sqrt(J)):(yt=zt,xt=re,Gt=Math.sqrt(J/2))}return new dt(yt/Gt,xt/Gt)}let st=[];for(let H=0,lt=j.length,pt=lt-1,yt=H+1;H<lt;H++,pt++,yt++)pt===lt&&(pt=0),yt===lt&&(yt=0),st[H]=ot(j[H],j[pt],j[yt]);let at=[],k,X=st.concat();for(let H=0,lt=K;H<lt;H++){let pt=W[H];k=[];for(let yt=0,xt=pt.length,Gt=xt-1,zt=yt+1;yt<xt;yt++,Gt++,zt++)Gt===xt&&(Gt=0),zt===xt&&(zt=0),k[yt]=ot(pt[yt],pt[Gt],pt[zt]);at.push(k),X=X.concat(k)}let U;if(m===0)U=ai.triangulateShape(j,W);else{let H=[],lt=[];for(let pt=0;pt<m;pt++){let yt=pt/m,xt=f*Math.cos(yt*Math.PI/2),Gt=p*Math.sin(yt*Math.PI/2)+x;for(let zt=0,re=j.length;zt<re;zt++){let ue=nt(j[zt],st[zt],Gt);q(ue.x,ue.y,-xt),yt===0&&H.push(ue)}for(let zt=0,re=K;zt<re;zt++){let ue=W[zt];k=at[zt];let ge=[];for(let J=0,ze=ue.length;J<ze;J++){let oe=nt(ue[J],k[J],Gt);q(oe.x,oe.y,-xt),yt===0&&ge.push(oe)}yt===0&&lt.push(ge)}}U=ai.triangulateShape(H,lt)}let w=U.length,I=p+x;for(let H=0;H<Q;H++){let lt=u?nt(E[H],X[H],I):E[H];S?(g.copy(C.normals[0]).multiplyScalar(lt.x),y.copy(C.binormals[0]).multiplyScalar(lt.y),v.copy(b[0]).add(g).add(y),q(v.x,v.y,v.z)):q(lt.x,lt.y,0)}for(let H=1;H<=h;H++)for(let lt=0;lt<Q;lt++){let pt=u?nt(E[lt],X[lt],I):E[lt];S?(g.copy(C.normals[H]).multiplyScalar(pt.x),y.copy(C.binormals[H]).multiplyScalar(pt.y),v.copy(b[H]).add(g).add(y),q(v.x,v.y,v.z)):q(pt.x,pt.y,d/h*H)}for(let H=m-1;H>=0;H--){let lt=H/m,pt=f*Math.cos(lt*Math.PI/2),yt=p*Math.sin(lt*Math.PI/2)+x;for(let xt=0,Gt=j.length;xt<Gt;xt++){let zt=nt(j[xt],st[xt],yt);q(zt.x,zt.y,d+pt)}for(let xt=0,Gt=W.length;xt<Gt;xt++){let zt=W[xt];k=at[xt];for(let re=0,ue=zt.length;re<ue;re++){let ge=nt(zt[re],k[re],yt);S?q(ge.x,ge.y+b[h-1].y,b[h-1].x+pt):q(ge.x,ge.y,d+pt)}}}R(),O();function R(){let H=s.length/3;if(u){let lt=0,pt=Q*lt;for(let yt=0;yt<w;yt++){let xt=U[yt];P(xt[2]+pt,xt[1]+pt,xt[0]+pt)}lt=h+m*2,pt=Q*lt;for(let yt=0;yt<w;yt++){let xt=U[yt];P(xt[0]+pt,xt[1]+pt,xt[2]+pt)}}else{for(let lt=0;lt<w;lt++){let pt=U[lt];P(pt[2],pt[1],pt[0])}for(let lt=0;lt<w;lt++){let pt=U[lt];P(pt[0]+Q*h,pt[1]+Q*h,pt[2]+Q*h)}}n.addGroup(H,s.length/3-H,0)}function O(){let H=s.length/3,lt=0;F(j,lt),lt+=j.length;for(let pt=0,yt=W.length;pt<yt;pt++){let xt=W[pt];F(xt,lt),lt+=xt.length}n.addGroup(H,s.length/3-H,1)}function F(H,lt){let pt=H.length;for(;--pt>=0;){let yt=pt,xt=pt-1;xt<0&&(xt=H.length-1);for(let Gt=0,zt=h+m*2;Gt<zt;Gt++){let re=Q*Gt,ue=Q*(Gt+1),ge=lt+yt+re,J=lt+xt+re,ze=lt+xt+ue,oe=lt+yt+ue;L(ge,J,ze,oe)}}}function q(H,lt,pt){l.push(H),l.push(lt),l.push(pt)}function P(H,lt,pt){V(H),V(lt),V(pt);let yt=s.length/3,xt=M.generateTopUV(n,s,yt-3,yt-2,yt-1);$(xt[0]),$(xt[1]),$(xt[2])}function L(H,lt,pt,yt){V(H),V(lt),V(yt),V(lt),V(pt),V(yt);let xt=s.length/3,Gt=M.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);$(Gt[0]),$(Gt[1]),$(Gt[3]),$(Gt[1]),$(Gt[2]),$(Gt[3])}function V(H){s.push(l[H*3+0]),s.push(l[H*3+1]),s.push(l[H*3+2])}function $(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oa[s.type]().fromJSON(s)),new i(n,t.options)}},Zp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-d),new dt(u,1-p),new dt(x,1-_)]:[new dt(a,1-l),new dt(h,1-d),new dt(f,1-p),new dt(m,1-_)]}};function Jp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ds=class i extends Ae{constructor(t=[new dt(0,-.5),new dt(.5,0),new dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new B,u=new dt,f=new B,p=new B,x=new B,m=0,_=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,f.x=_*1,f.y=-m,f.z=_*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,_=t[M+1].y-t[M].y,f.x=_*1,f.y=-m,f.z=_*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let M=0;M<=e;M++){let b=n+M*h*s,S=Math.sin(b),C=Math.cos(b);for(let y=0;y<=t.length-1;y++){d.x=t[y].x*S,d.y=t[y].y,d.z=t[y].x*C,o.push(d.x,d.y,d.z),u.x=M/e,u.y=y/(t.length-1),a.push(u.x,u.y);let g=l[3*y+0]*S,v=l[3*y+1],N=l[3*y+0]*C;c.push(g,v,N)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let S=b+M*t.length,C=S,y=S+t.length,g=S+t.length+1,v=S+1;r.push(C,y,v),r.push(g,v,y)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Qe=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],m=[];for(let _=0;_<h;_++){let M=_*u-o;for(let b=0;b<c;b++){let S=b*d-r;p.push(S,-M,0),x.push(0,0,1),m.push(b/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let M=0;M<a;M++){let b=M+c*_,S=M+c*(_+1),C=M+1+c*(_+1),y=M+1+c*_;f.push(b,S,y),f.push(S,C,y)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ps=class i extends Ae{constructor(t=new xn([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(r,3)),this.setAttribute("uv",new Qt(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;ai.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,_=p.length;m<_;m++){let M=p[m];ai.isClockWise(M)===!0&&(p[m]=M.reverse())}let x=ai.triangulateShape(f,p);for(let m=0,_=p.length;m<_;m++){let M=p[m];f=f.concat(M)}for(let m=0,_=f.length;m<_;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,_=x.length;m<_;m++){let M=x[m],b=M[0]+d,S=M[1]+d,C=M[2]+d;n.push(b,S,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Kp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Kp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var tn=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new B,u=new B,f=[],p=[],x=[],m=[];for(let _=0;_<=n;_++){let M=[],b=_/n,S=o+b*a,C=t*Math.cos(S),y=Math.sqrt(t*t-C*C),g=0;_===0&&o===0?g=.5/e:_===n&&l===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let N=v/e,E=s+N*r;d.x=-y*Math.cos(E),d.y=C,d.z=y*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(N+g,1-b),M.push(c++)}h.push(M)}for(let _=0;_<n;_++)for(let M=0;M<e;M++){let b=h[_][M+1],S=h[_][M],C=h[_+1][M],y=h[_+1][M+1];(_!==0||o>0)&&f.push(b,S,y),(_!==n-1||l<Math.PI)&&f.push(S,C,y)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(x,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ue=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new B,f=new B,p=new B;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let _=0;_<=s;_++){let M=_/s*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(_/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let _=(s+1)*x+m-1,M=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,S=(s+1)*x+m;l.push(_,M,S),l.push(M,b,S)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Un=class i extends Ae{constructor(t=new Wi(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new dt,h=new B,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(f,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),M(),_()}function m(b){h=t.getPointAt(b/e,h);let S=o.normals[b],C=o.binormals[b];for(let y=0;y<=s;y++){let g=y/s*Math.PI*2,v=Math.sin(g),N=-Math.cos(g);l.x=N*S.x+v*C.x,l.y=N*S.y+v*C.y,l.z=N*S.z+v*C.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function _(){for(let b=1;b<=e;b++)for(let S=1;S<=s;S++){let C=(s+1)*(b-1)+(S-1),y=(s+1)*b+(S-1),g=(s+1)*b+S,v=(s+1)*(b-1)+S;p.push(C,y,v),p.push(y,g,v)}}function M(){for(let b=0;b<=e;b++)for(let S=0;S<=s;S++)c.x=b/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Oa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Du(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Du(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function Du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Kn={clone:Ss,merge:fn},Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},rr=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vn=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qe=class extends vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var za=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ga=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bc:r=t,a=2*e-n;break;case zc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:o=t,l=2*n-e;break;case zc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,_=-u*m+2*u*x-u*p,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,b=(-1-f)*m+(1.5+f)*x+.5*p,S=f*m-f*x;for(let C=0;C!==a;++C)r[C]=_*o[h+C]+M*o[c+C]+b*o[l+C]+S*o[d+C];return r}},Va=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ha=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wa=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],_=f*u+p*2,M=d[_],b=d[_+1],S=t*u+p*2,C=h[S],y=h[S+1],g=e0(n,e,M,C,s);r[p]=Df(g,x,b,y,m)}return r}};function Df(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function t0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function e0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Df(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=t0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pa(t.settings)&&(n.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break;case Fc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pa(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pa(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ht("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&np(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ca;var qi=class extends En{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Gr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)We.slerpFlat(r,0,o,c-a,o,c,l);return r}},lo=class extends En{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends En{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Gr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends En{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="vector";var Ja=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new Ja,Ka=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},co=class extends or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uc=new he,Fu=new B,Ou=new B,ho=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Uc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new B,ga=new We,ri=new B,uo=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ma,ga,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gi=new B,Bu=new dt,zu=new dt,hn=class extends uo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,zu),e.subVectors(zu,Bu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hc=class extends ho{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},Pi=class extends or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ms=class extends uo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wc=class extends ho{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fo=class extends or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vs=-90,Hs=1,ar=class extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Vs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new hn(Vs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new hn(Vs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new hn(Vs,Hs,t,e);a.layers=this.layers,this.add(a);let l=new hn(Vs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new hn(Vs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$a=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},po=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=n0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function n0(){this._document.hidden===!1&&this.reset()}var mh="\\[\\]\\.:\\/",i0=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",s0="[^"+mh.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",gh),o0=/(WCOD+)?/.source.replace("WCOD",s0),a0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),c0=new RegExp("^"+r0+o0+a0+l0+"$"),h0=["material","materials","bones","map"],_a=["__proto__","constructor","prototype"],Xc=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(_a.includes(n)||_a.includes(e.objectIndex)||_a.includes(s)||_a.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Xc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uv=new Float32Array(1);var Gu=new he,mo=class{constructor(t,e,n=0,s=1/0){this.ray=new Zr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gu),this}intersectObject(t,e=!0,n=[]){return qc(t,this,n,e),n.sort(ku),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)qc(t[s],this,n,e);return n.sort(ku),n}};function ku(i,t){return i.distance-t.distance}function qc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)qc(r[o],t,e,!0)}}var Yc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function _h(i,t,e,n){let s=u0(n);switch(e){case oh:return i*t;case nl:return i*t/s.components*s.byteLength;case il:return i*t/s.components*s.byteLength;case Ji:return i*t*2/s.components*s.byteLength;case sl:return i*t*2/s.components*s.byteLength;case ah:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case rl:return i*t*4/s.components*s.byteLength;case To:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:case cl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case ll:return Math.max(i,8)*Math.max(t,8)/2;case hl:case ul:case dl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:case Co:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Il:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ro:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u0(i){switch(i){case Sn:case nh:return{byteLength:1,components:1};case hr:case ih:case Be:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Yn:case ja:case yn:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _0(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var x0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I0=`#ifdef USE_IRIDESCENCE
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
#endif`,L0=`#ifdef USE_BUMPMAP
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cm=`#ifdef USE_ANISOTROPY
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
}`,gm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform float backgroundBlurriness;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Tg=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 color;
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
}`,Jg=`uniform float rotation;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:x0,alphahash_pars_fragment:v0,alphamap_fragment:y0,alphamap_pars_fragment:M0,alphatest_fragment:S0,alphatest_pars_fragment:b0,aomap_fragment:T0,aomap_pars_fragment:w0,batching_pars_vertex:A0,batching_vertex:E0,begin_vertex:C0,beginnormal_vertex:R0,bsdfs:P0,iridescence_fragment:I0,bumpmap_pars_fragment:L0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:F0,color_fragment:O0,color_pars_fragment:B0,color_pars_vertex:z0,color_vertex:G0,common:k0,defaultnormal_vertex:V0,displacementmap_pars_vertex:H0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:Y0,colorspace_pars_fragment:Z0,envmap_fragment:J0,envmap_common_pars_fragment:K0,envmap_pars_fragment:$0,envmap_pars_vertex:Q0,envmap_physical_pars_fragment:cm,envmap_vertex:j0,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:om,lights_lambert_pars_fragment:am,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:fm,lights_phong_pars_fragment:dm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:_m,lights_fragment_end:xm,lightprobes_pars_fragment:vm,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:bm,map_fragment:Tm,map_pars_fragment:wm,map_particle_fragment:Am,map_particle_pars_fragment:Em,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Pm,morphcolor_vertex:Im,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Nm,normal_fragment_begin:Um,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:zm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:Zm,dithering_fragment:Jm,dithering_pars_fragment:Km,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:og,specularmap_fragment:ag,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:hg,transmission_fragment:ug,transmission_pars_fragment:fg,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:_g,background_frag:xg,backgroundCube_vert:vg,backgroundCube_frag:yg,cube_vert:Mg,cube_frag:Sg,depth_vert:bg,depth_frag:Tg,distance_vert:wg,distance_frag:Ag,equirect_vert:Eg,equirect_frag:Cg,linedashed_vert:Rg,linedashed_frag:Pg,meshbasic_vert:Ig,meshbasic_frag:Lg,meshlambert_vert:Dg,meshlambert_frag:Ng,meshmatcap_vert:Ug,meshmatcap_frag:Fg,meshnormal_vert:Og,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:Gg,meshphysical_vert:kg,meshphysical_frag:Vg,meshtoon_vert:Hg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:Yg,shadow_frag:Zg,sprite_vert:Jg,sprite_frag:Kg},Lo=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ii});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===ys&&(e.minFilter=gn),new ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ar(1,10,null),this._boxMesh=new ie(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Li||t.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vl(i,t,e){return new Lo(i,{minFilter:ys,generateMipmaps:t,type:Be,colorSpace:kr,depthBuffer:e})}function dr(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:en,blending:Ii,depthTest:!1,depthWrite:!1})}function Uf(i){return dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ff(i){return dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $g=256,Of=256,Qg=512,yh=class{constructor(t){this._cubeMapGenerator=new kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ol(6/r),16),$g),a=Math.min(2*o,Of),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Vl(o,!1,!1),n.texture.minFilter=gn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jg());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Li||t.mapping===Zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ol(s),Of),Qg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function jg(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},_i={basic:{uniforms:fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:fn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:fn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:fn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:fn([Pt.points,Pt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:fn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:fn([Pt.common,Pt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:fn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:fn([Pt.sprite,Pt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:fn([Pt.common,Pt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:fn([Pt.lights,Pt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};_i.physical={uniforms:fn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var zl={r:0,b:0,g:0},t_=new he,id=new Kt;id.set(-1,0,0,0,1,0,0,0,1);function e_(i,t,e,n,s,r){let o=new Vt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(C){let y=C.isScene===!0?C.background:null;if(y&&y.isTexture){let g=y.mapping;(g===Li||g===Zi||g===So||g===bo)&&C.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(C):y=t.get(y)}return y}function m(C){let y=C.background,g=f.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(C,g));let v=C.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==v){let N=y.image;if(!(N&&(y.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new yh(i)),g.renderTarget=p.fromTexture(y,v,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function _(C){let y=!1,g=x(C);g===null?b(o,a):g&&g.isColor&&(b(g,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,y){let g=x(y);g&&g.isCubeTexture?(c===void 0&&(c=new ie(new Mn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Ss(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,N,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(id),c.material.toneMapped=le.getTransfer(g.colorSpace)!==_e,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ie(new Qe(2,2),new Fe({name:"BackgroundMaterial",uniforms:Ss(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=le.getTransfer(g.colorSpace)!==_e,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function b(C,y){C.getRGB(zl,ph(i)),e.buffers.color.setClear(zl.r,zl.g,zl.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(C,y=1){o.set(C),a=y,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,b(o,a)},render:_,addToRenderList:M,dispose:S}}function n_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(W,Y,z,K,j){let nt=!1,Q=d(W,K,z,Y);r!==Q&&(r=Q,c(r.object)),nt=f(W,K,z,j),nt&&p(W,K,z,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,S(W,Y,z,K),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function d(W,Y,z,K){let j=K.wireframe===!0,nt=n[Y.id];nt===void 0&&(nt={},n[Y.id]=nt);let Q=W.isInstancedMesh===!0?W.id:0,ot=nt[Q];ot===void 0&&(ot={},nt[Q]=ot);let st=ot[z.id];st===void 0&&(st={},ot[z.id]=st);let at=st[j];return at===void 0&&(at=u(l()),st[j]=at),at}function u(W){let Y=[],z=[],K=[];for(let j=0;j<e;j++)Y[j]=0,z[j]=0,K[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:z,attributeDivisors:K,object:W,attributes:{},index:null}}function f(W,Y,z,K){let j=r.attributes,nt=Y.attributes,Q=0,ot=z.getAttributes();for(let st in ot)if(ot[st].location>=0){let k=j[st],X=nt[st];if(X===void 0&&(st==="instanceMatrix"&&W.instanceMatrix&&(X=W.instanceMatrix),st==="instanceColor"&&W.instanceColor&&(X=W.instanceColor)),k===void 0||k.attribute!==X||X&&k.data!==X.data)return!0;Q++}return r.attributesNum!==Q||r.index!==K}function p(W,Y,z,K){let j={},nt=Y.attributes,Q=0,ot=z.getAttributes();for(let st in ot)if(ot[st].location>=0){let k=nt[st];k===void 0&&(st==="instanceMatrix"&&W.instanceMatrix&&(k=W.instanceMatrix),st==="instanceColor"&&W.instanceColor&&(k=W.instanceColor));let X={};X.attribute=k,k&&k.data&&(X.data=k.data),j[st]=X,Q++}r.attributes=j,r.attributesNum=Q,r.index=K}function x(){let W=r.newAttributes;for(let Y=0,z=W.length;Y<z;Y++)W[Y]=0}function m(W){_(W,0)}function _(W,Y){let z=r.newAttributes,K=r.enabledAttributes,j=r.attributeDivisors;z[W]=1,K[W]===0&&(i.enableVertexAttribArray(W),K[W]=1),j[W]!==Y&&(i.vertexAttribDivisor(W,Y),j[W]=Y)}function M(){let W=r.newAttributes,Y=r.enabledAttributes;for(let z=0,K=Y.length;z<K;z++)Y[z]!==W[z]&&(i.disableVertexAttribArray(z),Y[z]=0)}function b(W,Y,z,K,j,nt,Q){Q===!0?i.vertexAttribIPointer(W,Y,z,j,nt):i.vertexAttribPointer(W,Y,z,K,j,nt)}function S(W,Y,z,K){x();let j=K.attributes,nt=z.getAttributes(),Q=Y.defaultAttributeValues;for(let ot in nt){let st=nt[ot];if(st.location>=0){let at=j[ot];if(at===void 0&&(ot==="instanceMatrix"&&W.instanceMatrix&&(at=W.instanceMatrix),ot==="instanceColor"&&W.instanceColor&&(at=W.instanceColor)),at!==void 0){let k=at.normalized,X=at.itemSize,U=t.get(at);if(U===void 0)continue;let w=U.buffer,I=U.type,R=U.bytesPerElement,O=I===i.INT||I===i.UNSIGNED_INT||at.gpuType===ja;if(at.isInterleavedBufferAttribute){let F=at.data,q=F.isInterleavedBuffer===!0?F.stride:F.itemSize,P=at.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let L=0;L<st.locationSize;L++)_(st.location+L,F.meshPerAttribute);W.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let L=0;L<st.locationSize;L++)m(st.location+L);i.bindBuffer(i.ARRAY_BUFFER,w);for(let L=0;L<st.locationSize;L++)b(st.location+L,X/st.locationSize,I,k,q*R,(P+X/st.locationSize*L)*R,O)}else{if(at.isInstancedBufferAttribute){for(let F=0;F<st.locationSize;F++)_(st.location+F,at.meshPerAttribute);W.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let F=0;F<st.locationSize;F++)m(st.location+F);i.bindBuffer(i.ARRAY_BUFFER,w);for(let F=0;F<st.locationSize;F++)b(st.location+F,X/st.locationSize,I,k,X*R,X/st.locationSize*F*R,O)}}else if(Q!==void 0){let k=Q[ot];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(st.location,k);break;case 3:i.vertexAttrib3fv(st.location,k);break;case 4:i.vertexAttrib4fv(st.location,k);break;default:i.vertexAttrib1fv(st.location,k)}}}}M()}function C(){N();for(let W in n){let Y=n[W];for(let z in Y){let K=Y[z];for(let j in K){let nt=K[j];for(let Q in nt)h(nt[Q].object),delete nt[Q];delete K[j]}}delete n[W]}}function y(W){if(n[W.id]===void 0)return;let Y=n[W.id];for(let z in Y){let K=Y[z];for(let j in K){let nt=K[j];for(let Q in nt)h(nt[Q].object),delete nt[Q];delete K[j]}}delete n[W.id]}function g(W){for(let Y in n){let z=n[Y];for(let K in z){let j=z[K];if(j[W.id]===void 0)continue;let nt=j[W.id];for(let Q in nt)h(nt[Q].object),delete nt[Q];delete j[W.id]}}}function v(W){for(let Y in n){let z=n[Y],K=W.isInstancedMesh===!0?W.id:0,j=z[K];if(j!==void 0){for(let nt in j){let Q=j[nt];for(let ot in Q)h(Q[ot].object),delete Q[ot];delete j[nt]}delete z[K],Object.keys(z).length===0&&delete n[Y]}}}function N(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function i_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function s_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Zn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let v=g===Be&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Sn&&g!==yn&&!v&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:S,maxSamples:C,samples:y}}function r_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,_=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,S=_.clippingState||null;l.value=S,S=h(p,u,b,f);for(let C=0;C!==b;++C)S[C]=e[C];_.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let _=f+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<_)&&(m=new Float32Array(_));for(let b=0,S=f;b!==x;++b,S+=4)o.copy(d[b]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Bf=256,o_=3,a_=20,sd=256,rd=16,l_=3,c_=new B,h_=new Vt,fr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=c_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(h_));let m=new ar(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bf,Ol(t))}_fromTexture(t,e){t.mapping===Li||t.mapping===Zi?this._setSize(t.image.length===0?Bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vl(t,!1,!1),n=Math.log2(t)-o_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u_(),this._integrationMaterial=f_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-l_)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(sd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=d_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function u_(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sd}u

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
	`)}function f_(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function d_(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a_}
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
	`)}function p_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===So||f===bo)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Lo(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===So||f===bo,x=f===Li||f===Zi;if(p||x){let m=e.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new fr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new fr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===So?u.mapping=Li:f===bo&&(u.mapping=Zi),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function m_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function g_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,b=m.count>=65535?tr:js,S=new b(Math.ceil(M/3)*6,1),C=S.array;if(x!==null){let g=x.array;_=x.version;for(let v=0,N=0;v<M;v+=3){let E=g[v+0],W=g[v+1],Y=g[v+2];C[N++]=E,C[N++]=W,C[N++]=W,C[N++]=Y,C[N++]=Y,C[N++]=E}}else{_=m.version;for(let g=0,v=0;g<M;g+=3){let N=g+0,E=g+1,W=g+2;C[v++]=N,C[v++]=E,C[v++]=E,C[v++]=W,C[v++]=W,C[v++]=N}}S.version=_;let y=r.get(p);y&&t.remove(y),r.set(p,S)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function __(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function x_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v_(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let N=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let S=a.attributes.position.count*b,C=1;S>t.maxTextureSize&&(C=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let y=new Float32Array(S*C*4*d),g=new Xr(y,S,C,d);g.type=yn,g.needsUpdate=!0;let v=b*4;for(let E=0;E<d;E++){let W=m[E],Y=_[E],z=M[E],K=S*C*4*E;for(let j=0;j<W.count;j++){let nt=j*v;f===!0&&(s.fromBufferAttribute(W,j),y[K+nt+0]=s.x,y[K+nt+1]=s.y,y[K+nt+2]=s.z,y[K+nt+3]=0),p===!0&&(s.fromBufferAttribute(Y,j),y[K+nt+4]=s.x,y[K+nt+5]=s.y,y[K+nt+6]=s.z,y[K+nt+7]=0),x===!0&&(s.fromBufferAttribute(z,j),y[K+nt+8]=s.x,y[K+nt+9]=s.y,y[K+nt+10]=s.z,y[K+nt+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new dt(S,C)},n.set(a,u),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function y_(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var M_={[go]:"LINEAR_TONE_MAPPING",[_o]:"REINHARD_TONE_MAPPING",[xo]:"CINEON_TONE_MAPPING",[vs]:"ACES_FILMIC_TONE_MAPPING",[yo]:"AGX_TONE_MAPPING",[Mo]:"NEUTRAL_TONE_MAPPING",[vo]:"CUSTOM_TONE_MAPPING"};function S_(i,t,e,n,s,r){let o=new Ie(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ae;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let d=new rr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ie(h,d),f=new ms(-1,1,1,-1,0,1),p=null,x=null,m=!1,_,M=null,b=[],S=!1,C=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let v=0;v<b.length;v++){let N=b[v];N.setSize&&N.setSize(y,g)}},this.setEffects=function(y){b=y,S=b.length>0&&b[0].isRenderPass===!0;let g=o.width,v=o.height;b.length>0&&a===null&&(a=new Ie(g,v,{type:Be,depthBuffer:!1,stencilBuffer:!1}),l=new Ie(g,v,{type:Be,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&b.some(E=>E.needsDepthTexture===!0);N!==(o.depthTexture!==null)&&(N===!0&&c===null&&(c=new Ri(g,v),r===!0&&(c.format=mi,c.type=Ms)),o.dispose(),o.depthTexture=N?c:null,o.resolveDepthBuffer=N,o.storeMultisampledDepthBuffer=N);for(let E=0;E<b.length;E++){let W=b[E];W.setSize&&W.setSize(g,v),N&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===pi&&b.length===0)return!1;if(M=g,g!==null){let v=g.width,N=g.height;(o.width!==v||o.height!==N)&&this.setSize(v,N)}return S===!1&&y.setRenderTarget(o),_=y.toneMapping,y.toneMapping=pi,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=_,m=!0;let g=performance.now(),v=(g-C)/1e3;C=g;let N=o,E=a;for(let W=0;W<b.length;W++){let Y=b[W];Y.enabled!==!1&&(Y.render(y,E,N,v),Y.needsSwap!==!1&&(N=E,E=E===a?l:a))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,d.defines={},le.getTransfer(p)===_e&&(d.defines.SRGB_TRANSFER="");let W=M_[x];W&&(d.defines[W]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,y.setRenderTarget(M),y.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var od=new _n,ad=new Ri(1,1),ld=new Qr(1),cd=new Xr,hd=new La,ud=new $r,zf=[],Gf=[],kf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wl(i,t){let e=Gf[t];e===void 0&&(e=new Int32Array(t),Gf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function b_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function E_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),Ze(e,n)}}function C_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),Ze(e,n)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),Ze(e,n)}}function P_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function N_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Xl(i){return i.version===0&&(i.compareFunction=hh,i.needsUpdate=!0),i}function B_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xl(ad):r=od,e.setTexture2D(t||r,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hd,s)}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xl(ld):r=ud,e.setTextureCube(t||r,s)}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cd,s)}function V_(i){switch(i){case 5126:return b_;case 35664:return T_;case 35665:return w_;case 35666:return A_;case 35674:return E_;case 35675:return C_;case 35676:return R_;case 5124:case 35670:return P_;case 35667:case 35671:return I_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return U_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return k_}}function H_(i,t){i.uniform1fv(this.addr,t)}function W_(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function X_(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function q_(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function Y_(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z_(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J_(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K_(i,t){i.uniform1iv(this.addr,t)}function $_(i,t){i.uniform2iv(this.addr,t)}function Q_(i,t){i.uniform3iv(this.addr,t)}function j_(i,t){i.uniform4iv(this.addr,t)}function tx(i,t){i.uniform1uiv(this.addr,t)}function ex(i,t){i.uniform2uiv(this.addr,t)}function nx(i,t){i.uniform3uiv(this.addr,t)}function ix(i,t){i.uniform4uiv(this.addr,t)}function sx(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xl(ad):o=od;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function rx(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hd,r[o])}function ox(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xl(ld):o=ud;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ax(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cd,r[o])}function lx(i){switch(i){case 5126:return H_;case 35664:return W_;case 35665:return X_;case 35666:return q_;case 35674:return Y_;case 35675:return Z_;case 35676:return J_;case 5124:case 35670:return K_;case 35667:case 35671:return $_;case 35668:case 35672:return Q_;case 35669:case 35673:return j_;case 5125:return tx;case 36294:return ex;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return ax}}var Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V_(e.type)}},Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lx(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function Wf(i,t){i.seq.push(t),i.map[t.id]=t}function cx(i,t,e){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),o=xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Wf(e,c===void 0?new Mh(a,i,t):new Sh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new bh(a),Wf(e,d)),e=d}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);cx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Xf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hx=37297,ux=0;function fx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var qf=new Kt;function dx(i){le._getMatrix(qf,le.workingColorSpace,i);let t=`mat3( ${qf.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+fx(i.getShaderSource(t),a)}else return r}function px(i,t){let e=dx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mx={[go]:"Linear",[_o]:"Reinhard",[xo]:"Cineon",[vs]:"ACESFilmic",[yo]:"AgX",[Mo]:"Neutral",[vo]:"Custom"};function gx(i,t){let e=mx[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gl=new B;function _x(){le.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),t=Gl.y.toFixed(4),e=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function vx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Io(i){return i!==""}function Zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(i){return i.replace(Mx,Sx)}function Sx(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Th(e)}var bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(i){return i.replace(bx,Tx)}function Tx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var wx={[gs]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function Ax(i){return wx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ex={[Zi]:"ENVMAP_MODE_REFRACTION"};function Cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ex[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rx={[jc]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function Px(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ix(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ax(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cx(e),d=Px(e),u=xx(e),f=vx(r),p=s.createProgram(),x,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Io).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Io).join(`
`),m.length>0&&(m+=`
`)):(x=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),m=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?se.tonemapping_pars_fragment:"",e.toneMapping!==pi?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),o=Th(o),o=Zf(o,e),o=Jf(o,e),a=Th(a),a=Zf(a,e),a=Jf(a,e),o=Kf(o),a=Kf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=_+x+o,b=_+m+a,S=Xf(s,s.VERTEX_SHADER,M),C=Xf(s,s.FRAGMENT_SHADER,b);s.attachShader(p,S),s.attachShader(p,C),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(E){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(p)||"",Y=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(C)||"",K=W.trim(),j=Y.trim(),nt=z.trim(),Q=!0,ot=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,C);else{let st=Yf(s,S,"vertex"),at=Yf(s,C,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+K+`
`+st+`
`+at)}else K!==""?Yt("WebGLProgram: Program Info Log:",K):(j===""||nt==="")&&(ot=!1);ot&&(E.diagnostics={runnable:Q,programLog:K,vertexShader:{log:j,prefix:x},fragmentShader:{log:nt,prefix:m}})}s.deleteShader(S),s.deleteShader(C),g=new ur(s,p),v=yx(s,p)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let v;this.getAttributes=function(){return v===void 0&&y(this),v};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,hx)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=C,this}var Lx=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ah(t),e.set(t,n)),n}},Ah=class{constructor(t){this.id=Lx++,this.code=t,this.usedTimes=0}};function Dx(i){return i===Ji||i===Co||i===Ro}function Nx(i,t,e,n,s,r){let o=new Js,a=new wh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,v,N,E,W,Y){let z=E.fog,K=W.geometry,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?E.environment:null,nt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Q=t.get(g.envMap||j,nt),ot=u[g.type],st=n.precision;g.precision!==null&&(st=n.getMaxPrecision(g.precision),st!==g.precision&&Yt("WebGLProgram.getParameters:",g.precision,"not supported, using",st,"instead."));let at=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,k=at!==void 0?at.length:0,X=0;K.morphAttributes.position!==void 0&&(X=1),K.morphAttributes.normal!==void 0&&(X=2),K.morphAttributes.color!==void 0&&(X=3);let U,w,I,R;if(ot){let Rt=_i[ot];U=Rt.vertexShader,w=Rt.fragmentShader}else{U=g.vertexShader,w=g.fragmentShader;let Rt=a.getVertexShaderStage(g),ee=a.getFragmentShaderStage(g);a.update(g,Rt,ee),I=Rt.id,R=ee.id}let O=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),q=W.isInstancedMesh===!0,P=W.isBatchedMesh===!0,L=!!g.map,V=!!g.matcap,$=!!Q,H=$&&Q.isPMREMTexture===!0,lt=!!g.aoMap,pt=!!g.lightMap,yt=!!g.bumpMap&&g.wireframe===!1,xt=!!g.normalMap,Gt=!!g.displacementMap,zt=!!g.emissiveMap,re=!!g.metalnessMap,ue=!!g.roughnessMap,ge=g.anisotropy>0,J=g.clearcoat>0,ze=g.diffuseRoughness>0,oe=g.dispersion>0,Me=g.retroreflectivity>0,Mt=g.iridescence>0,De=g.sheen>0,Xt=g.transmission>0,Jt=ge&&!!g.anisotropyMap,D=J&&!!g.clearcoatMap,T=J&&!!g.clearcoatNormalMap,tt=J&&!!g.clearcoatRoughnessMap,mt=ze&&!!g.diffuseRoughnessMap,ft=Mt&&!!g.iridescenceMap,St=Mt&&!!g.iridescenceThicknessMap,Tt=De&&!!g.sheenColorMap,ht=De&&!!g.sheenRoughnessMap,ut=!!g.specularMap,bt=!!g.specularColorMap,Dt=!!g.specularIntensityMap,G=Xt&&!!g.transmissionMap,ct=Xt&&!!g.thicknessMap,gt=!!g.gradientMap,vt=!!g.alphaMap,Et=g.alphaTest>0,Ct=!!g.alphaHash,qt=!!g.extensions,_t=pi;g.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(_t=i.toneMapping);let te=H?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Bt={shaderID:ot,shaderType:g.type,shaderName:g.name,vertexShader:U,fragmentShader:w,defines:g.defines,customVertexShaderID:I,customFragmentShaderID:R,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:st,batching:P,batchingColor:P&&W._colorsTexture!==null,instancing:q,instancingColor:q&&W.instanceColor!==null,instancingMorph:q&&W.morphTexture!==null,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:L,matcap:V,envMap:$,envMapMode:$&&Q.mapping,envMapPMREM:H,envMapMaxLod:H?te.length-1:null,envMapSize:H?te[0].width:null,aoMap:lt,lightMap:pt,bumpMap:yt,normalMap:xt,displacementMap:Gt,emissiveMap:zt,normalMapObjectSpace:xt&&g.normalMapType===pf,normalMapTangentSpace:xt&&g.normalMapType===Fl,packedNormalMap:xt&&g.normalMapType===Fl&&Dx(g.normalMap.format),metalnessMap:re,roughnessMap:ue,anisotropy:ge,anisotropyMap:Jt,clearcoat:J,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:tt,diffuseRoughness:ze,diffuseRoughnessMap:mt,dispersion:oe,retroreflection:Me,iridescence:Mt,iridescenceMap:ft,iridescenceThicknessMap:St,sheen:De,sheenColorMap:Tt,sheenRoughnessMap:ht,specularMap:ut,specularColorMap:bt,specularIntensityMap:Dt,transmission:Xt,transmissionMap:G,thicknessMap:ct,gradientMap:gt,opaque:g.transparent===!1&&g.blending===cr&&g.alphaToCoverage===!1,alphaMap:vt,alphaTest:Et,alphaHash:Ct,combine:g.combine,mapUv:L&&f(g.map.channel),aoMapUv:lt&&f(g.aoMap.channel),lightMapUv:pt&&f(g.lightMap.channel),bumpMapUv:yt&&f(g.bumpMap.channel),normalMapUv:xt&&f(g.normalMap.channel),displacementMapUv:Gt&&f(g.displacementMap.channel),emissiveMapUv:zt&&f(g.emissiveMap.channel),metalnessMapUv:re&&f(g.metalnessMap.channel),roughnessMapUv:ue&&f(g.roughnessMap.channel),anisotropyMapUv:Jt&&f(g.anisotropyMap.channel),clearcoatMapUv:D&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:ht&&f(g.sheenRoughnessMap.channel),specularMapUv:ut&&f(g.specularMap.channel),specularColorMapUv:bt&&f(g.specularColorMap.channel),specularIntensityMapUv:Dt&&f(g.specularIntensityMap.channel),transmissionMapUv:G&&f(g.transmissionMap.channel),thicknessMapUv:ct&&f(g.thicknessMap.channel),alphaMapUv:vt&&f(g.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(xt||ge),vertexNormals:!!K.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!K.attributes.uv&&(L||vt),fog:!!z,useFog:g.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||K.attributes.normal===void 0&&xt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:F,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:X,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:L&&g.map.isVideoTexture===!0&&le.getTransfer(g.map.colorSpace)===_e,decodeVideoTextureEmissive:zt&&g.emissiveMap.isVideoTexture===!0&&le.getTransfer(g.emissiveMap.colorSpace)===_e,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ye,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&g.extensions.multiDraw===!0||P)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function x(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)v.push(N),v.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(m(v,g),_(v,g)),v.push(g.customProgramCacheKey),v.join()}function m(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function _(g,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let v=u[g.type],N;if(v){let E=_i[v];N=Kn.clone(E.uniforms)}else N=g.uniforms;return N}function b(g,v){let N=h.get(v);return N!==void 0?++N.usedTimes:(N=new Ix(i,v,g,s),c.push(N),h.set(v,N)),N}function S(g){if(--g.usedTimes===0){let v=c.indexOf(g);c[v]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){a.remove(g)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:b,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:y}}function Ux(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,m,_){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:_},i[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=p,M.materialVariant=o(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=_),t++,M}function l(u,f,p,x,m,_,M){M.reversedDepth===!0&&(m=-m);let b=a(u,f,p,x,m,_);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(u,f,p,x,m,_){let M=a(u,f,p,x,m,_);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||Fx),n.length>1&&n.sort(f||Qf),s.length>1&&s.sort(f||Qf)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Ox(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new jf,i.set(n,[o])):s>=r.length?(o=new jf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Vt};break;case"SpotLight":e={position:new B,direction:new B,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function zx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gx=0;function kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vx(i){let t=new Bx,e=zx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new he,o=new he;function a(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,_=0,M=0,b=0,S=0,C=0,y=0,g=0,v=0,N=0;c.sort(kx);for(let W=0,Y=c.length;W<Y;W++){let z=c[W],K=z.color,j=z.intensity,nt=z.distance,Q=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ji?Q=z.shadow.map.texture:Q=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=K.r*j,d+=K.g*j,u+=K.b*j;else if(z.isSunLight){let ot=t.get(z);if(ot.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let st=z.shadow,at=e.get(z);at.shadowIntensity=st.intensity,at.shadowBias=st.bias,at.shadowNormalBias=st.normalBias,at.shadowRadius=st.radius,at.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[p]=at,n.sunShadowMap[p]=Q;let k=st.getViewportCount();for(let X=0;X<k;X++)n.sunShadowMatrix[x+X]=st.getMatrix(X),n.sunShadowCascade[x+X]=st._cascadeData[X];x+=k,p++}n.sun[f]=ot,f++}else if(z.isDirectionalLight){let ot=t.get(z);if(ot.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let st=z.shadow,at=e.get(z);at.shadowIntensity=st.intensity,at.shadowBias=st.bias,at.shadowNormalBias=st.normalBias,at.shadowRadius=st.radius,at.shadowMapSize=st.mapSize,n.directionalShadow[m]=at,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=z.shadow.matrix,C++}n.directional[m]=ot,m++}else if(z.isSpotLight){let ot=t.get(z);ot.position.setFromMatrixPosition(z.matrixWorld),ot.color.copy(K).multiplyScalar(j),ot.distance=nt,ot.coneCos=Math.cos(z.angle),ot.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ot.decay=z.decay,n.spot[M]=ot;let st=z.shadow;if(z.map&&(n.spotLightMap[v]=z.map,v++,st.updateMatrices(z),z.castShadow&&N++),n.spotLightMatrix[M]=st.matrix,z.castShadow){let at=e.get(z);at.shadowIntensity=st.intensity,at.shadowBias=st.bias,at.shadowNormalBias=st.normalBias,at.shadowRadius=st.radius,at.shadowMapSize=st.mapSize,n.spotShadow[M]=at,n.spotShadowMap[M]=Q,g++}M++}else if(z.isRectAreaLight){let ot=t.get(z);ot.color.copy(K).multiplyScalar(j),ot.halfWidth.set(z.width*.5,0,0),ot.halfHeight.set(0,z.height*.5,0),n.rectArea[b]=ot,b++}else if(z.isPointLight){let ot=t.get(z);if(ot.color.copy(z.color).multiplyScalar(z.intensity),ot.distance=z.distance,ot.decay=z.decay,z.castShadow){let st=z.shadow,at=e.get(z);at.shadowIntensity=st.intensity,at.shadowBias=st.bias,at.shadowNormalBias=st.normalBias,at.shadowRadius=st.radius,at.shadowMapSize=st.mapSize,at.shadowCameraNear=st.camera.near,at.shadowCameraFar=st.camera.far,n.pointShadow[_]=at,n.pointShadowMap[_]=Q,n.pointShadowMatrix[_]=z.shadow.matrix,y++}n.point[_]=ot,_++}else if(z.isHemisphereLight){let ot=t.get(z);ot.skyColor.copy(z.color).multiplyScalar(j),ot.groundColor.copy(z.groundColor).multiplyScalar(j),n.hemi[S]=ot,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==_||E.spotLength!==M||E.rectAreaLength!==b||E.hemiLength!==S||E.numSunShadows!==p||E.numDirectionalShadows!==C||E.numPointShadows!==y||E.numSpotShadows!==g||E.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=b,n.point.length=_,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-N,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=N,E.sunLength=f,E.directionalLength=m,E.pointLength=_,E.spotLength=M,E.rectAreaLength=b,E.hemiLength=S,E.numSunShadows=p,E.numDirectionalShadows=C,E.numPointShadows=y,E.numSpotShadows=g,E.numSpotMaps=v,n.version=Gx++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,_=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let S=c[M];if(S.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(_),d++}else if(S.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),u++}else if(S.isSpotLight){let C=n.spot[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),p++}else if(S.isRectAreaLight){let C=n.rectArea[x];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(_),o.identity(),r.copy(S.matrixWorld),r.premultiply(_),o.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(_),f++}else if(S.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function td(i){let t=new Vx(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Hx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new td(i),t.set(s,[a])):r>=o.length?(a=new td(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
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
}`,qx=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Yx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ed=new he,Po=new B,vh=new B;function Zx(i,t,e){let n=new Hi,s=new dt,r=new dt,o=new ve,a=new za,l=new Ga,c={},h=e.maxTextureSize,d={[di]:en,[en]:di,[ye]:ye},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Wx,fragmentShader:Xx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ae;p.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ie(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let _=this.type;this.render=function(y,g,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Wu&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gs);let N=i.getRenderTarget(),E=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Ii),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let z=_!==this.type;z&&g.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(j=>j.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,j=y.length;K<j;K++){let nt=y[K],Q=nt.shadow;if(Q===void 0){Yt("WebGLShadowMap:",nt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ot=Q.getFrameExtents();s.multiply(ot),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,Q.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=st,Q.map===null||z===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===lr){if(nt.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Ie(s.x,s.y,{format:Ji,type:Be,minFilter:gn,magFilter:gn,generateMipmaps:!1}),Q.map.texture.name=nt.name+".shadowMap",Q.map.depthTexture=new Ri(s.x,s.y,yn),Q.map.depthTexture.name=nt.name+".shadowMapDepth",Q.map.depthTexture.format=li,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Pe,Q.map.depthTexture.magFilter=Pe}else nt.isPointLight?(Q.map=new Lo(s.x),Q.map.depthTexture=new Qr(s.x,Yn)):(Q.map=new Ie(s.x,s.y),Q.map.depthTexture=new Ri(s.x,s.y,Yn)),Q.map.depthTexture.name=nt.name+".shadowMap",Q.map.depthTexture.format=li,this.type===gs?(Q.map.depthTexture.compareFunction=st?ch:lh,Q.map.depthTexture.minFilter=gn,Q.map.depthTexture.magFilter=gn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Pe,Q.map.depthTexture.magFilter=Pe);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let at=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();nt.isPointLight!==!0&&Q.updateMatrices(nt,v);let k=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:v.layers;for(let X=0;X<at;X++){let U=Q.getCamera(X);if(nt.isPointLight){let w=Q.camera,I=Q.matrix,R=nt.distance||w.far;R!==w.far&&(w.far=R,w.updateProjectionMatrix()),Po.setFromMatrixPosition(nt.matrixWorld),w.position.copy(Po),vh.copy(w.position),vh.add(qx[X]),w.up.copy(Yx[X]),w.lookAt(vh),w.updateMatrixWorld(),I.makeTranslation(-Po.x,-Po.y,-Po.z),ed.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(ed,w.coordinateSystem,w.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,X),i.clear();else{X===0&&(i.setRenderTarget(Q.map),i.clear());let w=Q.getViewport(X);o.set(r.x*w.x,r.y*w.y,r.x*w.z,r.y*w.w),Y.viewport(o)}n=Q.getFrustum(X),S(g,v,U,nt,k,this.type)}Q.isPointLightShadow!==!0&&this.type===lr&&M(Q,v),Q.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(N,E,W)};function M(y,g){let v=t.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ie(s.x,s.y,{format:Ji,type:Be}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,v,u,x,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,v,f,x,null)}function b(y,g,v,N){let E=null,W=v.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(W!==void 0)E=W;else if(E=v.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let Y=E.uuid,z=g.uuid,K=c[Y];K===void 0&&(K={},c[Y]=K);let j=K[z];j===void 0&&(j=E.clone(),K[z]=j,g.addEventListener("dispose",C)),E=j}if(E.visible=g.visible,E.wireframe=g.wireframe,N===lr?E.side=g.shadowSide!==null?g.shadowSide:g.side:E.side=g.shadowSide!==null?g.shadowSide:d[g.side],E.alphaMap=g.alphaMap,E.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,E.map=g.map,E.clipShadows=g.clipShadows,E.clippingPlanes=g.clippingPlanes,E.clipIntersection=g.clipIntersection,E.displacementMap=g.displacementMap,E.displacementScale=g.displacementScale,E.displacementBias=g.displacementBias,E.wireframeLinewidth=g.wireframeLinewidth,E.linewidth=g.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let Y=i.properties.get(E);Y.light=v}return E}function S(y,g,v,N,E,W){if(y.visible===!1)return;if(y.layers.test(E)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&W===lr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,y.matrixWorld);let K=t.update(y),j=y.material;if(Array.isArray(j)){let nt=K.groups;for(let Q=0,ot=nt.length;Q<ot;Q++){let st=nt[Q],at=j[st.materialIndex];if(at&&at.visible){let k=b(y,at,N,W);y.onBeforeShadow(i,y,g,v,K,k,st),i.renderBufferDirect(v,null,K,k,y,st),y.onAfterShadow(i,y,g,v,K,k,st)}}}else if(j.visible){let nt=b(y,j,N,W);y.onBeforeShadow(i,y,g,v,K,nt,null),i.renderBufferDirect(v,null,K,nt,y,null),y.onAfterShadow(i,y,g,v,K,nt,null)}}let z=y.children;for(let K=0,j=z.length;K<j;K++)S(z[K],g,v,N,E,W)}function C(y){y.target.removeEventListener("dispose",C);for(let v in c){let N=c[v],E=y.target.uuid;E in N&&(N[E].dispose(),delete N[E])}}}function Jx(i,t){function e(){let G=!1,ct=new ve,gt=null,vt=new ve(0,0,0,0);return{setMask:function(Et){gt!==Et&&!G&&(i.colorMask(Et,Et,Et,Et),gt=Et)},setLocked:function(Et){G=Et},setClear:function(Et,Ct,qt,_t,te){te===!0&&(Et*=_t,Ct*=_t,qt*=_t),ct.set(Et,Ct,qt,_t),vt.equals(ct)===!1&&(i.clearColor(Et,Ct,qt,_t),vt.copy(ct))},reset:function(){G=!1,gt=null,vt.set(-1,0,0,0)}}}function n(){let G=!1,ct=!1,gt=null,vt=null,Et=null;return{setReversed:function(Ct){if(ct!==Ct){let qt=t.get("EXT_clip_control");Ct?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),ct=Ct;let _t=Et;Et=null,this.setClear(_t)}},getReversed:function(){return ct},setTest:function(Ct){Ct?F(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(Ct){gt!==Ct&&!G&&(i.depthMask(Ct),gt=Ct)},setFunc:function(Ct){if(ct&&(Ct=Tf[Ct]),vt!==Ct){switch(Ct){case ya:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case Sa:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case ba:i.depthFunc(i.EQUAL);break;case Ta:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Ct}},setLocked:function(Ct){G=Ct},setClear:function(Ct){Et!==Ct&&(Et=Ct,ct&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){G=!1,gt=null,vt=null,Et=null,ct=!1}}}function s(){let G=!1,ct=null,gt=null,vt=null,Et=null,Ct=null,qt=null,_t=null,te=null;return{setTest:function(Bt){G||(Bt?F(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(Bt){ct!==Bt&&!G&&(i.stencilMask(Bt),ct=Bt)},setFunc:function(Bt,Rt,ee){(gt!==Bt||vt!==Rt||Et!==ee)&&(i.stencilFunc(Bt,Rt,ee),gt=Bt,vt=Rt,Et=ee)},setOp:function(Bt,Rt,ee){(Ct!==Bt||qt!==Rt||_t!==ee)&&(i.stencilOp(Bt,Rt,ee),Ct=Bt,qt=Rt,_t=ee)},setLocked:function(Bt){G=Bt},setClear:function(Bt){te!==Bt&&(i.clearStencil(Bt),te=Bt)},reset:function(){G=!1,ct=null,gt=null,vt=null,Et=null,Ct=null,qt=null,_t=null,te=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,_=null,M=null,b=null,S=null,C=null,y=null,g=null,v=new Vt(0,0,0),N=0,E=!1,W=null,Y=null,z=null,K=null,j=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ot=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(st)[1]),Q=ot>=1):st.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),Q=ot>=2);let at=null,k={},X=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),w=new ve().fromArray(X),I=new ve().fromArray(U);function R(G,ct,gt,vt){let Et=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(G,Ct),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<gt;qt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(ct+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Ct}let O={};O[i.TEXTURE_2D]=R(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=R(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=R(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=R(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(i.DEPTH_TEST),o.setFunc(Xs),xt(!1),Gt(Zc),F(i.CULL_FACE),pt(Ii);function F(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function q(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function P(G,ct){return G===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ct&&u[i.READ_FRAMEBUFFER]===ct?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ct),u[i.DRAW_FRAMEBUFFER]=ct,u[i.READ_FRAMEBUFFER]=ct,!0):u[G]===ct?!1:(i.bindFramebuffer(G,ct),u[G]=ct,!0)}function L(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),u[G]||null}function V(G,ct){let gt=p,vt=!1;if(G){gt=f.get(ct),gt===void 0&&(gt=[],f.set(ct,gt));let Et=G.textures;if(gt.length!==Et.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,qt=Et.length;Ct<qt;Ct++)gt[Ct]=i.COLOR_ATTACHMENT0+Ct;gt.length=Et.length,vt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(gt)}function $(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let H={[xs]:i.FUNC_ADD,[qu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};H[Zu]=i.MIN,H[Ju]=i.MAX;let lt={[Ku]:i.ZERO,[$u]:i.ONE,[Qu]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[Qc]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(G,ct,gt,vt,Et,Ct,qt,_t,te,Bt){if(G===Ii){m===!0&&(q(i.BLEND),m=!1);return}if(m===!1&&(F(i.BLEND),m=!0),G!==Xu){if(G!==_||Bt!==E){if((M!==xs||C!==xs)&&(i.blendEquation(i.FUNC_ADD),M=xs,C=xs),Bt)switch(G){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",G);break}else switch(G){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",G);break}b=null,S=null,y=null,g=null,v.set(0,0,0),N=0,_=G,E=Bt}return}Et=Et||ct,Ct=Ct||gt,qt=qt||vt,(ct!==M||Et!==C)&&(i.blendEquationSeparate(H[ct],H[Et]),M=ct,C=Et),(gt!==b||vt!==S||Ct!==y||qt!==g)&&(i.blendFuncSeparate(lt[gt],lt[vt],lt[Ct],lt[qt]),b=gt,S=vt,y=Ct,g=qt),(_t.equals(v)===!1||te!==N)&&(i.blendColor(_t.r,_t.g,_t.b,te),v.copy(_t),N=te),_=G,E=!1}function yt(G,ct){G.side===ye?q(i.CULL_FACE):F(i.CULL_FACE);let gt=G.side===en;ct&&(gt=!gt),xt(gt),G.blending===cr&&G.transparent===!1?pt(Ii):pt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let vt=G.stencilWrite;a.setTest(vt),vt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),re(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(G){W!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),W=G)}function Gt(G){G!==Vu?(F(i.CULL_FACE),G!==Y&&(G===Zc?i.cullFace(i.BACK):G===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),Y=G}function zt(G){G!==z&&(Q&&i.lineWidth(G),z=G)}function re(G,ct,gt){G?(F(i.POLYGON_OFFSET_FILL),(K!==ct||j!==gt)&&(K=ct,j=gt,o.getReversed()&&(ct=-ct,gt=-gt),i.polygonOffset(ct,gt))):q(i.POLYGON_OFFSET_FILL)}function ue(G){G?F(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function ge(G){G===void 0&&(G=i.TEXTURE0+nt-1),at!==G&&(i.activeTexture(G),at=G)}function J(G,ct,gt){gt===void 0&&(at===null?gt=i.TEXTURE0+nt-1:gt=at);let vt=k[gt];vt===void 0&&(vt={type:void 0,texture:void 0},k[gt]=vt),(vt.type!==G||vt.texture!==ct)&&(at!==gt&&(i.activeTexture(gt),at=gt),i.bindTexture(G,ct||O[G]),vt.type=G,vt.texture=ct)}function ze(){let G=k[at];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(G){Ht("WebGLState:",G)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(G){Ht("WebGLState:",G)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(G){Ht("WebGLState:",G)}}function De(){try{i.texSubImage3D(...arguments)}catch(G){Ht("WebGLState:",G)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Ht("WebGLState:",G)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Ht("WebGLState:",G)}}function D(){try{i.texStorage2D(...arguments)}catch(G){Ht("WebGLState:",G)}}function T(){try{i.texStorage3D(...arguments)}catch(G){Ht("WebGLState:",G)}}function tt(){try{i.texImage2D(...arguments)}catch(G){Ht("WebGLState:",G)}}function mt(){try{i.texImage3D(...arguments)}catch(G){Ht("WebGLState:",G)}}function ft(G){return d[G]!==void 0?d[G]:i.getParameter(G)}function St(G,ct){d[G]!==ct&&(i.pixelStorei(G,ct),d[G]=ct)}function Tt(G){w.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),w.copy(G))}function ht(G){I.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),I.copy(G))}function ut(G,ct){let gt=c.get(ct);gt===void 0&&(gt=new WeakMap,c.set(ct,gt));let vt=gt.get(G);vt===void 0&&(vt=i.getUniformBlockIndex(ct,G.name),i.uniformBlockBinding(ct,vt,vt),gt.set(G,vt))}function bt(G,ct,gt){let Et=c.get(ct).get(G);l[Et]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,gt),l[Et]=gt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},at=null,k={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,_=null,M=null,b=null,S=null,C=null,y=null,g=null,v=new Vt(0,0,0),N=0,E=!1,W=null,Y=null,z=null,K=null,j=null,w.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:F,disable:q,bindFramebuffer:P,getBoundFramebuffer:L,drawBuffers:V,useProgram:$,setBlending:pt,setMaterial:yt,setFlipSided:xt,setCullFace:Gt,setLineWidth:zt,setPolygonOffset:re,setScissorTest:ue,activeTexture:ge,bindTexture:J,unbindTexture:ze,compressedTexImage2D:oe,compressedTexImage3D:Me,texImage2D:tt,texImage3D:mt,pixelStorei:St,getParameter:ft,updateUBOMapping:ut,uniformBlockBinding:bt,texStorage2D:D,texStorage3D:T,texSubImage2D:Mt,texSubImage3D:De,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Jt,scissor:Tt,viewport:ht,reset:Dt}}function Kx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,T){return m?new OffscreenCanvas(D,T):Hr("canvas")}function M(D,T,tt){let mt=1,ft=Jt(D);if((ft.width>tt||ft.height>tt)&&(mt=tt/Math.max(ft.width,ft.height)),mt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let St=Math.floor(mt*ft.width),Tt=Math.floor(mt*ft.height);u===void 0&&(u=_(St,Tt));let ht=T?_(St,Tt):u;return ht.width=St,ht.height=Tt,ht.getContext("2d").drawImage(D,0,0,St,Tt),Yt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+St+"x"+Tt+")."),ht}else return"data"in D&&Yt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),D;return D}function b(D){return D.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function S(D){i.generateMipmap(D)}function C(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,T,tt,mt,ft,St=!1){if(D!==null){if(i[D]!==void 0)return i[D];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Tt;mt&&(Tt=t.get("EXT_texture_norm16"),Tt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=T;if(T===i.RED&&(tt===i.FLOAT&&(ht=i.R32F),tt===i.HALF_FLOAT&&(ht=i.R16F),tt===i.UNSIGNED_BYTE&&(ht=i.R8),tt===i.UNSIGNED_SHORT&&Tt&&(ht=Tt.R16_EXT),tt===i.SHORT&&Tt&&(ht=Tt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ht=i.R8UI),tt===i.UNSIGNED_SHORT&&(ht=i.R16UI),tt===i.UNSIGNED_INT&&(ht=i.R32UI),tt===i.BYTE&&(ht=i.R8I),tt===i.SHORT&&(ht=i.R16I),tt===i.INT&&(ht=i.R32I)),T===i.RG&&(tt===i.FLOAT&&(ht=i.RG32F),tt===i.HALF_FLOAT&&(ht=i.RG16F),tt===i.UNSIGNED_BYTE&&(ht=i.RG8),tt===i.UNSIGNED_SHORT&&Tt&&(ht=Tt.RG16_EXT),tt===i.SHORT&&Tt&&(ht=Tt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ht=i.RG8UI),tt===i.UNSIGNED_SHORT&&(ht=i.RG16UI),tt===i.UNSIGNED_INT&&(ht=i.RG32UI),tt===i.BYTE&&(ht=i.RG8I),tt===i.SHORT&&(ht=i.RG16I),tt===i.INT&&(ht=i.RG32I)),T===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),tt===i.UNSIGNED_INT&&(ht=i.RGB32UI),tt===i.BYTE&&(ht=i.RGB8I),tt===i.SHORT&&(ht=i.RGB16I),tt===i.INT&&(ht=i.RGB32I)),T===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),tt===i.UNSIGNED_INT&&(ht=i.RGBA32UI),tt===i.BYTE&&(ht=i.RGBA8I),tt===i.SHORT&&(ht=i.RGBA16I),tt===i.INT&&(ht=i.RGBA32I)),T===i.RGB&&(tt===i.UNSIGNED_SHORT&&Tt&&(ht=Tt.RGB16_EXT),tt===i.SHORT&&Tt&&(ht=Tt.RGB16_SNORM_EXT),tt===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),T===i.RGBA){let ut=St?Vr:le.getTransfer(ft);tt===i.FLOAT&&(ht=i.RGBA32F),tt===i.HALF_FLOAT&&(ht=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(ht=ut===_e?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT&&Tt&&(ht=Tt.RGBA16_EXT),tt===i.SHORT&&Tt&&(ht=Tt.RGBA16_SNORM_EXT),tt===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function g(D,T){let tt;return D?T===null||T===Yn||T===Ms?tt=i.DEPTH24_STENCIL8:T===yn?tt=i.DEPTH32F_STENCIL8:T===hr&&(tt=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yn||T===Ms?tt=i.DEPTH_COMPONENT24:T===yn?tt=i.DEPTH_COMPONENT32F:T===hr&&(tt=i.DEPTH_COMPONENT16),tt}function v(D,T){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==Pe&&D.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function N(D){let T=new WeakRef(D);n.get(D).__ref=T,p.add(T),x.register(D,T,T)}function E(D){let T=n.get(D).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function W(D){z(D.target)}function Y(D){K(D.target)}function z(D){D.removeEventListener("dispose",W),E(D),nt(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function K(D){D.removeEventListener("dispose",Y),E(D),ot(D)}function j(){for(let D of p){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?K(T):z(T))}p.clear(),d.clear()}function nt(D){let T=n.get(D);if(T.__webglInit===void 0)return;let tt=D.source,mt=f.get(tt);if(mt){let ft=mt[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&Q(D),Object.keys(mt).length===0&&f.delete(tt)}n.remove(D)}function Q(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let tt=D.source,mt=f.get(tt);delete mt[T.__cacheKey],o.memory.textures--}function ot(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let tt=D.depthTexture;if(tt&&tt.renderTarget===D&&z(tt),D.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(T.__webglFramebuffer[ft]))for(let St=0;St<T.__webglFramebuffer[ft].length;St++)i.deleteFramebuffer(T.__webglFramebuffer[ft][St]);else i.deleteFramebuffer(T.__webglFramebuffer[ft]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ft])}else{if(Array.isArray(T.__webglFramebuffer))for(let ft=0;ft<T.__webglFramebuffer.length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[ft]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ft=0;ft<T.__webglColorRenderbuffer.length;ft++)T.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ft]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let mt=D.textures;for(let ft=0,St=mt.length;ft<St;ft++){let Tt=n.get(mt[ft]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(mt[ft])}n.remove(D)}let st=0;function at(){st=0}function k(){return st}function X(D){st=D}function U(){let D=st;return D>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,D}function w(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function I(D,T){let tt=n.get(D);if(D.isVideoTexture&&De(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&tt.__version!==D.version){let mt=D.image;if(mt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(tt,D,T);return}}else D.isExternalTexture&&(tt.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+T)}function R(D,T){let tt=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&tt.__version!==D.version){pt(tt,D,T);return}else D.isExternalTexture&&(tt.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+T)}function O(D,T){let tt=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&tt.__version!==D.version){pt(tt,D,T);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+T)}function F(D,T){let tt=n.get(D);if(D.version>0&&tt.__version!==D.version){yt(tt,D,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+T)}let q={[ki]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},P={[Pe]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[eh]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[ff]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},L={[gf]:i.NEVER,[hh]:i.ALWAYS,[_f]:i.LESS,[lh]:i.LEQUAL,[xf]:i.EQUAL,[ch]:i.GEQUAL,[vf]:i.GREATER,[yf]:i.NOTEQUAL};function V(D,T){let tt=T.magFilter,mt=T.minFilter;if(T.type===yn&&T.format!==li&&T.format!==mi&&t.has("OES_texture_float_linear")===!1&&((tt!==Pe||mt!==Pe&&mt!==Qa)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=Pe,mt=mt!==Pe&&mt!==gn&&T.mipmaps.length>0?Qa:Pe),i.texParameteri(D,i.TEXTURE_WRAP_S,q[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,q[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,q[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,P[tt]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,P[mt]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,L[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pe||T.minFilter!==eh&&T.minFilter!==ys||T.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function $(D,T){let tt=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",W),N(T));let mt=T.source,ft=f.get(mt);ft===void 0&&(ft={},f.set(mt,ft));let St=w(T);if(St!==D.__cacheKey){ft[St]===void 0&&(ft[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),ft[St].usedTimes++;let Tt=ft[D.__cacheKey];Tt!==void 0&&(ft[D.__cacheKey].usedTimes--,Tt.usedTimes===0&&Q(T)),D.__cacheKey=St,D.__webglTexture=ft[St].texture}return tt}function H(D,T,tt){return Math.floor(Math.floor(D/tt)/T)}function lt(D,T,tt,mt){let St=D.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,tt,mt,T.data);else{St.sort((Dt,G)=>Dt.start-G.start);let Tt=0;for(let Dt=1;Dt<St.length;Dt++){let G=St[Tt],ct=St[Dt],gt=G.start+G.count,vt=H(ct.start,T.width,4),Et=H(G.start,T.width,4);ct.start<=gt+1&&vt===Et&&H(ct.start+ct.count-1,T.width,4)===vt?G.count=Math.max(G.count,ct.start+ct.count-G.start):(++Tt,St[Tt]=ct)}St.length=Tt+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Dt=0,G=St.length;Dt<G;Dt++){let ct=St[Dt],gt=Math.floor(ct.start/4),vt=Math.ceil(ct.count/4),Et=gt%T.width,Ct=Math.floor(gt/T.width),qt=vt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,Et,Ct,qt,_t,tt,mt,T.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function pt(D,T,tt){let mt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=i.TEXTURE_3D);let ft=$(D,T),St=T.source;e.bindTexture(mt,D.__webglTexture,i.TEXTURE0+tt);let Tt=n.get(St);if(St.version!==Tt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+tt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let _t=le.getPrimaries(le.workingColorSpace),te=T.colorSpace===Jn?null:le.getPrimaries(T.colorSpace),Bt=T.colorSpace===Jn||_t===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ut=M(T.image,!1,s.maxTextureSize);ut=Xt(T,ut);let bt=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),G=y(T.internalFormat,bt,Dt,T.normalized,T.colorSpace,T.isVideoTexture);V(mt,T);let ct,gt=T.mipmaps,vt=T.isVideoTexture!==!0,Et=Tt.__version===void 0||ft===!0,Ct=St.dataReady,qt=v(T,ut);if(T.isDepthTexture)G=g(T.format===mi,T.type),Et&&(vt?e.texStorage2D(i.TEXTURE_2D,1,G,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,G,ut.width,ut.height,0,bt,Dt,null));else if(T.isDataTexture)if(gt.length>0){vt&&Et&&e.texStorage2D(i.TEXTURE_2D,qt,G,gt[0].width,gt[0].height);for(let _t=0,te=gt.length;_t<te;_t++)ct=gt[_t],vt?Ct&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ct.width,ct.height,bt,Dt,ct.data):e.texImage2D(i.TEXTURE_2D,_t,G,ct.width,ct.height,0,bt,Dt,ct.data);T.generateMipmaps=!1}else vt?(Et&&e.texStorage2D(i.TEXTURE_2D,qt,G,ut.width,ut.height),Ct&&lt(T,ut,bt,Dt)):e.texImage2D(i.TEXTURE_2D,0,G,ut.width,ut.height,0,bt,Dt,ut.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){vt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,G,gt[0].width,gt[0].height,ut.depth);for(let _t=0,te=gt.length;_t<te;_t++)if(ct=gt[_t],T.format!==Zn)if(bt!==null)if(vt){if(Ct)if(T.layerUpdates.size>0){let Bt=_h(ct.width,ct.height,T.format,T.type);for(let Rt of T.layerUpdates){let ee=ct.data.subarray(Rt*Bt/ct.data.BYTES_PER_ELEMENT,(Rt+1)*Bt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Rt,ct.width,ct.height,1,bt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ct.width,ct.height,ut.depth,bt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,G,ct.width,ct.height,ut.depth,0,ct.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ct.width,ct.height,ut.depth,bt,Dt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,G,ct.width,ct.height,ut.depth,0,bt,Dt,ct.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{vt&&Et&&e.texStorage2D(i.TEXTURE_2D,qt,G,gt[0].width,gt[0].height);for(let _t=0,te=gt.length;_t<te;_t++)ct=gt[_t],T.format!==Zn?bt!==null?vt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,ct.width,ct.height,bt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,G,ct.width,ct.height,0,ct.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Ct&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ct.width,ct.height,bt,Dt,ct.data):e.texImage2D(i.TEXTURE_2D,_t,G,ct.width,ct.height,0,bt,Dt,ct.data)}else if(T.isDataArrayTexture)if(vt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,G,ut.width,ut.height,ut.depth),Ct)if(T.layerUpdates.size>0){let _t=_h(ut.width,ut.height,T.format,T.type);for(let te of T.layerUpdates){let Bt=ut.data.subarray(te*_t/ut.data.BYTES_PER_ELEMENT,(te+1)*_t/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ut.width,ut.height,1,bt,Dt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,bt,Dt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,ut.width,ut.height,ut.depth,0,bt,Dt,ut.data);else if(T.isData3DTexture)vt?(Et&&e.texStorage3D(i.TEXTURE_3D,qt,G,ut.width,ut.height,ut.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,bt,Dt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,G,ut.width,ut.height,ut.depth,0,bt,Dt,ut.data);else if(T.isFramebufferTexture){if(Et)if(vt)e.texStorage2D(i.TEXTURE_2D,qt,G,ut.width,ut.height);else{let _t=ut.width,te=ut.height;for(let Bt=0;Bt<qt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,G,_t,te,0,bt,Dt,null),_t>>=1,te>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==_t){_t.appendChild(ut),d.add(T),_t.onpaint=ee=>{let Ge=ee.changedElements;for(let Bn of d)Ge.includes(Bn.image)&&(Bn.needsUpdate=!0)},_t.requestPaint();return}let te;try{te=_t.getElementImageDefaultSize(ut)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;_t.requestPaint();return}let Bt=Math.ceil(te.width),Rt=Math.ceil(te.height);if(Bt===0||Rt===0)return;(Et||D.__width!==Bt||D.__height!==Rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Rt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Bt,D.__height=Rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ut,{width:Bt,height:Rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(vt&&Et){let _t=Jt(gt[0]);e.texStorage2D(i.TEXTURE_2D,qt,G,_t.width,_t.height)}for(let _t=0,te=gt.length;_t<te;_t++)ct=gt[_t],vt?Ct&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,bt,Dt,ct):e.texImage2D(i.TEXTURE_2D,_t,G,bt,Dt,ct);T.generateMipmaps=!1}else if(vt){if(Et){let _t=Jt(ut);e.texStorage2D(i.TEXTURE_2D,qt,G,_t.width,_t.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Dt,ut)}else e.texImage2D(i.TEXTURE_2D,0,G,bt,Dt,ut);b(T)&&T.mipmapsAutoUpdate===!0&&S(mt),Tt.__version=St.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function yt(D,T,tt){if(T.image.length!==6)return;let mt=$(D,T),ft=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+tt);let St=n.get(ft);if(ft.version!==St.__version||mt===!0){e.activeTexture(i.TEXTURE0+tt);let Tt=le.getPrimaries(le.workingColorSpace),ht=T.colorSpace===Jn?null:le.getPrimaries(T.colorSpace),ut=T.colorSpace===Jn||Tt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let bt=T.isCompressedTexture||T.image[0].isCompressedTexture,Dt=T.image[0]&&T.image[0].isDataTexture,G=[];for(let Rt=0;Rt<6;Rt++)!bt&&!Dt?G[Rt]=M(T.image[Rt],!0,s.maxCubemapSize):G[Rt]=Dt?T.image[Rt].image:T.image[Rt],G[Rt]=Xt(T,G[Rt]);let ct=G[0],gt=r.convert(T.format,T.colorSpace),vt=r.convert(T.type),Et=y(T.internalFormat,gt,vt,T.normalized,T.colorSpace),Ct=T.isVideoTexture!==!0,qt=St.__version===void 0||mt===!0,_t=ft.dataReady,te=v(T,ct);V(i.TEXTURE_CUBE_MAP,T);let Bt;if(T.isDepthTexture){if(Et=g(T.format===mi,T.type),qt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,ct.width,ct.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,ct.width,ct.height,0,gt,vt,null)}else if(bt){Ct&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Et,ct.width,ct.height);for(let Rt=0;Rt<6;Rt++){Bt=G[Rt].mipmaps;for(let ee=0;ee<Bt.length;ee++){let Ge=Bt[ee];T.format!==Zn?gt!==null?Ct?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee,0,0,Ge.width,Ge.height,gt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee,Et,Ge.width,Ge.height,0,Ge.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee,0,0,Ge.width,Ge.height,gt,vt,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee,Et,Ge.width,Ge.height,0,gt,vt,Ge.data)}}}else{if(Bt=T.mipmaps,Ct&&qt){Bt.length>0&&te++;let Rt=Jt(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Et,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Dt){Ct?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,G[Rt].width,G[Rt].height,gt,vt,G[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,G[Rt].width,G[Rt].height,0,gt,vt,G[Rt].data);for(let ee=0;ee<Bt.length;ee++){let Bn=Bt[ee].image[Rt].image;Ct?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee+1,0,0,Bn.width,Bn.height,gt,vt,Bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee+1,Et,Bn.width,Bn.height,0,gt,vt,Bn.data)}}else{Ct?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,gt,vt,G[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,gt,vt,G[Rt]);for(let ee=0;ee<Bt.length;ee++){let Ge=Bt[ee];Ct?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee+1,0,0,gt,vt,Ge.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ee+1,Et,gt,vt,Ge.image[Rt])}}}b(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),St.__version=ft.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function xt(D,T,tt,mt,ft,St){let Tt=r.convert(tt.format,tt.colorSpace),ht=r.convert(tt.type),ut=y(tt.internalFormat,Tt,ht,tt.normalized,tt.colorSpace),bt=n.get(T),Dt=n.get(tt);if(Dt.__renderTarget=T,!bt.__hasExternalTextures){let G=Math.max(1,T.width>>St),ct=Math.max(1,T.height>>St);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,St,ut,G,ct,T.depth,0,Tt,ht,null):e.texImage2D(ft,St,ut,G,ct,0,Tt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Mt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ft,Dt.__webglTexture,0,Me(T)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ft,Dt.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(D,T,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let mt=T.depthTexture,ft=mt&&mt.isDepthTexture?mt.type:null,St=g(T.stencilBuffer,ft),Tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(T),St,T.width,T.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(T),St,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,St,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,D)}else{let mt=T.textures;for(let ft=0;ft<mt.length;ft++){let St=mt[ft],Tt=r.convert(St.format,St.colorSpace),ht=r.convert(St.type),ut=y(St.internalFormat,Tt,ht,St.normalized,St.colorSpace);Mt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(T),ut,T.width,T.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(T),ut,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ut,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(D,T,tt){let mt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(T.depthTexture);ft.__renderTarget=T;let St=mt?T.depthTexture.image[0]:T.depthTexture.image;(!ft.__webglTexture||St.width!==T.width||St.height!==T.height)&&(St.width=T.width,St.height=T.height,T.depthTexture.needsUpdate=!0),mt?F(T.depthTexture,0):I(T.depthTexture,0);let Tt=ft.__webglTexture,ht=Me(T),ut=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+tt:i.TEXTURE_2D,bt=T.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===li)Mt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,ut,Tt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,bt,ut,Tt,0);else if(T.depthTexture.format===mi)Mt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,ut,Tt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,bt,ut,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(D){let T=n.get(D),tt=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let mt=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",ft)};mt.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=mt}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let mt=0;mt<6;mt++)zt(T.__webglFramebuffer[mt],D,mt);else D.texture.mipmaps.length>0?zt(T.__webglFramebuffer[0],D,0):zt(T.__webglFramebuffer,D,0);else if(tt){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=i.createRenderbuffer(),Gt(T.__webglDepthbuffer[mt],D,!1);else{let ft=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,St)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Gt(T.__webglDepthbuffer,D,!1);else{let ft=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(D,T,tt){let mt=n.get(D);T!==void 0&&xt(mt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&re(D)}function ge(D){let T=D.texture,tt=n.get(D),mt=n.get(T);D.addEventListener("dispose",Y),N(D);let ft=D.textures,St=D.isWebGLCubeRenderTarget===!0,Tt=ft.length>1;if(Tt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=T.version,o.memory.textures++),St){tt.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0){tt.__webglFramebuffer[ht]=[];for(let ut=0;ut<T.mipmaps.length;ut++)tt.__webglFramebuffer[ht][ut]=i.createFramebuffer()}else tt.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)tt.__webglFramebuffer[ht]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ht=0,ut=ft.length;ht<ut;ht++){let bt=n.get(ft[ht]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Mt(D)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ht=0;ht<ft.length;ht++){let ut=ft[ht];tt.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[ht]);let bt=r.convert(ut.format,ut.colorSpace),Dt=r.convert(ut.type),G=y(ut.internalFormat,bt,Dt,ut.normalized,ut.colorSpace,D.isXRRenderTarget===!0),ct=Me(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,G,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,tt.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(tt.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),V(i.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)xt(tt.__webglFramebuffer[ht][ut],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ut);else xt(tt.__webglFramebuffer[ht],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);b(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let ht=0,ut=ft.length;ht<ut;ht++){let bt=ft[ht],Dt=n.get(bt),G=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(G=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Dt.__webglTexture),V(G,bt),xt(tt.__webglFramebuffer,D,bt,i.COLOR_ATTACHMENT0+ht,G,0),b(bt)&&S(G)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ht=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,mt.__webglTexture),V(ht,T),T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)xt(tt.__webglFramebuffer[ut],D,T,i.COLOR_ATTACHMENT0,ht,ut);else xt(tt.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,ht,0);b(T)?S(ht):T.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&re(D)}function J(D){let T=D.textures;for(let tt=0,mt=T.length;tt<mt;tt++){let ft=T[tt];if(b(ft)&&ft.mipmapsAutoUpdate===!0){let St=C(D),Tt=n.get(ft).__webglTexture;e.bindTexture(St,Tt),S(St),e.unbindTexture()}}}let ze=[];function oe(D){if(D.samples>0){if(Mt(D)===!1){let T=D.textures,tt=D.width,mt=D.height,ft=i.COLOR_BUFFER_BIT,St=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(D),ht=T.length>1;if(ht)for(let bt=0;bt<T.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<T.length;bt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Dt=n.get(T[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,tt,mt,0,0,tt,mt,ft,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+bt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ze.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let bt=0;bt<T.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Dt=n.get(T[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Me(D){return Math.min(s.maxSamples,D.samples)}function Mt(D){let T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function De(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function Xt(D,T){let tt=D.colorSpace,mt=D.format,ft=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||tt!==kr&&tt!==Jn&&(le.getTransfer(tt)===_e?(mt!==Zn||ft!==Sn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",tt)),T}function Jt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=at,this.getTextureUnits=k,this.setTextureUnits=X,this.setTexture2D=I,this.setTexture2DArray=R,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=ue,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Mt,this.dispose=j}function $x(i,t){function e(n,s=Jn){let r,o=le.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Be)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===ah)return i.RGB;if(n===Zn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===nl)return i.RED;if(n===il)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===To||n===wo||n===Ao||n===Eo)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===al||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===Co||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Co)return r.COMPRESSED_RG11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===_l||n===xl||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===Tl||n===wl||n===Al||n===El||n===Cl||n===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Il||n===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Nl||n===Ro||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:Qx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends ci{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Eh,_={},M=e.getContextAttributes(),b=null,S=null,C=[],y=[],g=new dt,v=null,N=null,E=new hn;E.viewport=new ve;let W=new hn;W.viewport=new ve;let Y=[E,W],z=new $a,K=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let I=C[w];return I===void 0&&(I=new Ks,C[w]=I),I.getTargetRaySpace()},this.getControllerGrip=function(w){let I=C[w];return I===void 0&&(I=new Ks,C[w]=I),I.getGripSpace()},this.getHand=function(w){let I=C[w];return I===void 0&&(I=new Ks,C[w]=I),I.getHandSpace()};function nt(w){let I=y.indexOf(w.inputSource);if(I===-1)return;let R=C[I];R!==void 0&&(R.update(w.inputSource,w.frame,c||o),R.dispatchEvent({type:w.type,data:w.inputSource}))}function Q(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ot);for(let w=0;w<C.length;w++){let I=y[w];I!==null&&(y[w]=null,C[w].disconnect(I))}K=null,j=null,m.reset();for(let w in _)delete _[w];if(t.setRenderTarget(b),f=null,u=null,d=null,s=null,S=null,U.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),N!==null){let w=N.camera;w.fov=N.fov,w.zoom=N.zoom,w.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){r=w,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){a=w,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(w){c=w},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(w){if(s=w,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ot),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let R=null,O=null,F=null;M.depth&&(F=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,R=M.stencil?mi:li,O=M.stencil?Ms:Yn);let q={colorFormat:e.RGBA8,depthFormat:F,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(q),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Ie(u.textureWidth,u.textureHeight,{format:Zn,type:Sn,depthTexture:new Ri(u.textureWidth,u.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,R),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let R={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,R),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Ie(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),U.setContext(s),U.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(w){for(let I=0;I<w.removed.length;I++){let R=w.removed[I],O=y.indexOf(R);O>=0&&(y[O]=null,C[O].disconnect(R))}for(let I=0;I<w.added.length;I++){let R=w.added[I],O=y.indexOf(R);if(O===-1){for(let q=0;q<C.length;q++)if(q>=y.length){y.push(R),O=q;break}else if(y[q]===null){y[q]=R,O=q;break}if(O===-1)break}let F=C[O];F&&F.connect(R)}}function st(w,I){I===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(I.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(s===null)return;let I=w.near,R=w.far;m.texture!==null&&(m.depthNear>0&&(I=m.depthNear),m.depthFar>0&&(R=m.depthFar)),z.near=W.near=E.near=I,z.far=W.far=E.far=R,(K!==z.near||j!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),K=z.near,j=z.far),z.layers.mask=w.layers.mask|6,E.layers.mask=z.layers.mask&-5,W.layers.mask=z.layers.mask&-3;let O=w.parent,F=z.cameras;st(z,O);for(let q=0;q<F.length;q++)st(F[q],O);z.projectionMatrix.copy(E.projectionMatrix),z.projectionMatrixInverse.copy(E.projectionMatrixInverse),N===null&&w.isPerspectiveCamera&&(N={camera:w,fov:w.fov,zoom:w.zoom}),at(w,z,O)};function at(w,I,R){R===null?w.matrix.copy(I.matrixWorld):(w.matrix.copy(R.matrixWorld),w.matrix.invert(),w.matrix.multiply(I.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(I.projectionMatrix),w.projectionMatrixInverse.copy(I.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Ra*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(w){l=w,u!==null&&(u.fixedFoveation=w),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=w)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(w){return _[w]};let k=null;function X(w,I){if(h=I.getViewerPose(c||o),p=I,h!==null){let R=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let O=!1;R.length!==z.cameras.length&&(z.cameras.length=0,O=!0);for(let L=0;L<R.length;L++){let V=R[L],$=null;if(f!==null)$=f.getViewport(V);else{let lt=d.getViewSubImage(u,V);$=lt.viewport,L===0&&(t.setRenderTargetTextures(S,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(S))}let H=Y[L];H===void 0&&(H=new hn,H.layers.enable(L),H.viewport=new ve,Y[L]=H),H.matrix.fromArray(V.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(V.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set($.x,$.y,$.width,$.height),L===0&&(z.matrix.copy(H.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),O===!0&&z.cameras.push(H)}let F=s.enabledFeatures;if(F&&F.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let L=d.getDepthInformation(R[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(F&&F.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let L=0;L<R.length;L++){let V=R[L].camera;if(V){let $=_[V];$||($=new jr,_[V]=$);let H=d.getCameraImage(V);$.sourceTexture=H}}}}for(let R=0;R<C.length;R++){let O=y[R],F=C[R];O!==null&&F!==void 0&&F.update(O,I,c||o)}k&&k(w,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),p=null}let U=new nd;U.setAnimationLoop(X),this.setAnimationLoop=function(w){k=w},this.dispose=function(){}}},tv=new he,fd=new Kt;fd.set(-1,0,0,0,1,0,0,0,1);function ev(i,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,ph(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,M,b,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),u(m,_),_.isMeshPhysicalMaterial&&f(m,_,S)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),x(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,M,b):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===en&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===en&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let M=t.get(_),b=M.envMap,S=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fd),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,M,b){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*M,m.scale.value=b*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,M){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===en&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function x(m,_){let M=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nv(i,t,e,n){let s={},r={};function o(M,b){let S=b.program;n.uniformBlockBinding(M,S,s[M.id])}function a(M,b){let S=s[M.id];S===void 0&&(p(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",m));let C=b.program;n.updateUBOMapping(M,C);let y=t.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){let b=i.createBuffer(),S=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],S=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let y=0,g=S.length;y<g;y++){let v=S[y];if(Array.isArray(v))for(let N=0,E=v.length;N<E;N++)h(v[N],y,N,C);else h(v,y,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,S,C){if(u(M,b,S,C)===!0){let y=M.__offset,g=M.value;if(Array.isArray(g)){let v=0;for(let N=0;N<g.length;N++){let E=g[N],W=x(E,!0);d(E,M.__data,v),v+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,M.__data)}}function d(M,b,S){typeof M=="number"||typeof M=="boolean"?b[S]=M:M.isMatrix3?(b[S]=M.elements[0],b[S+1]=M.elements[1],b[S+2]=M.elements[2],b[S+3]=0,b[S+4]=M.elements[3],b[S+5]=M.elements[4],b[S+6]=M.elements[5],b[S+7]=0,b[S+8]=M.elements[6],b[S+9]=M.elements[7],b[S+10]=M.elements[8],b[S+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-S),S):M.toArray(b,S)}function u(M,b,S,C){let y=M.value,g=b+"_"+S;if(Array.isArray(y)){C[g]===void 0&&(C[g]=[]);let v=C[g],N=!1;for(let E=0;E<y.length;E++)f(y[E],v,E)===!0&&(N=!0);return N}return f(y,C,g)}function f(M,b,S){if(b[S]===void 0)return typeof M=="number"||typeof M=="boolean"?b[S]=M:ArrayBuffer.isView(M)?b[S]=M.slice():b[S]=M.clone(),!0;{let C=b[S];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return b[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function p(M){let b=M.uniforms,S=0,C=16;for(let g=0,v=b.length;g<v;g++){let N=Array.isArray(b[g])?b[g]:[b[g]];for(let E=0,W=N.length;E<W;E++){let Y=N[E],z=Array.isArray(Y.value)?Y.value:[Y.value],K=Array.isArray(b[g])||Array.isArray(Y.value),j=S;for(let Q=0,ot=z.length;Q<ot;Q++){let st=z[Q],at=x(st,K),k=S%C,X=k%at.boundary,U=k+X;S+=X,U!==0&&C-U<at.storage&&(S+=C-U),Q===0&&(j=S),S+=at.storage}let nt=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new nt((S-j)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=j}}let y=S%C;return y>0&&(S+=C-y),M.__size=S,M.__cache={},this}function x(M,b){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let b=M.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function _(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:_}}var iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function sv(){return gi===null&&(gi=new Jr(iv,16,16,Ji,Be),gi.name="DFG_LUT",gi.minFilter=gn,gi.magFilter=gn,gi.wrapS=oi,gi.wrapT=oi,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Hl=class{constructor(t={}){let{canvas:e=Mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Sn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([rl,sl,il]),_=new Set([Sn,Yn,hr,Ms,tl,el]),M=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,y=null,g=[],v=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,W=!1,Y=null,z=null,K=null,j=null;this._outputColorSpace=He;let nt=0,Q=0,ot=null,st=-1,at=null,k=new ve,X=new ve,U=null,w=new Vt(0),I=0,R=e.width,O=e.height,F=1,q=null,P=null,L=new ve(0,0,R,O),V=new ve(0,0,R,O),$=!1,H=new Hi,lt=new Da,pt=!1,yt=!1,xt=new he,Gt=new B,zt=new ve,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ge(){return ot===null?F:1}let J=n;function ze(A,Z){return e.getContext(A,Z)}let oe,Me,Mt,De,Xt,Jt,D,T,tt,mt,ft,St,Tt,ht,ut,bt,Dt,G,ct,gt,vt,Et,Ct;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),J===null){let Z="webgl2";if(J=ze(Z,A),J===null)throw ze(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(A){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Ht("WebGLRenderer: "+A.message),A}function qt(){oe=new m_(J),oe.init(),vt=new $x(J,oe),Me=new s_(J,oe,t,vt),Mt=new Jx(J,oe),Me.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),z=J.createFramebuffer(),K=J.createFramebuffer(),j=J.createFramebuffer(),De=new x_(J),Xt=new Ux,Jt=new Kx(J,oe,Mt,Xt,Me,vt,De),D=new p_(E),T=new _0(J),Et=new n_(J,T),tt=new g_(J,T,De,Et),mt=new y_(J,tt,T,Et,De),G=new v_(J,Me,Jt),ut=new r_(Xt),ft=new Nx(E,D,oe,Me,Et,ut),St=new ev(E,Xt),Tt=new Ox,ht=new Hx(oe),Dt=new e_(E,D,Mt,mt,p,l),bt=new Zx(E,mt,Me),Ct=new nv(J,De,Me,Mt),ct=new i_(J,oe,De),gt=new __(J,oe,De),De.programs=ft.programs,E.capabilities=Me,E.extensions=oe,E.properties=Xt,E.renderLists=Tt,E.shadowMap=bt,E.state=Mt,E.info=De}x!==Sn&&(N=new S_(x,e.width,e.height,a,s,r));let _t=new Ch(E,J);this.xr=_t,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let A=oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(A){A===void 0||A===F||(F=A,this.setSize(R,O,!1))},this.getSize=function(A){return A.set(R,O)},this.setSize=function(A,Z,rt=!0){if(_t.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}R=A,O=Z,e.width=Math.floor(A*F),e.height=Math.floor(Z*F),rt===!0&&(e.style.width=A+"px",e.style.height=Z+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,A,Z)},this.getDrawingBufferSize=function(A){return A.set(R*F,O*F).floor()},this.setDrawingBufferSize=function(A,Z,rt){R=A,O=Z,F=rt,e.width=Math.floor(A*rt),e.height=Math.floor(Z*rt),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,A,Z)},this.setEffects=function(A){if(x===Sn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Z=0;Z<A.length;Z++)if(A[Z].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(k)},this.getViewport=function(A){return A.copy(L)},this.setViewport=function(A,Z,rt,et){A.isVector4?L.set(A.x,A.y,A.z,A.w):L.set(A,Z,rt,et),Mt.viewport(k.copy(L).multiplyScalar(ge()).round())},this.getScissor=function(A){return A.copy(V)},this.setScissor=function(A,Z,rt,et){A.isVector4?V.set(A.x,A.y,A.z,A.w):V.set(A,Z,rt,et),Mt.scissor(X.copy(V).multiplyScalar(ge()).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(A){Mt.setScissorTest($=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){P=A},this.getClearColor=function(A){return A.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(A=!0,Z=!0,rt=!0){let et=0;if(A){let it=!1;if(ot!==null){let wt=ot.texture.format;it=m.has(wt)}if(it){let wt=ot.texture.type,Nt=_.has(wt),At=Dt.getClearColor(),It=Dt.getClearAlpha(),kt=At.r,Zt=At.g,fe=At.b;Nt?(M[0]=kt,M[1]=Zt,M[2]=fe,M[3]=It,J.clearBufferuiv(J.COLOR,0,M)):(b[0]=kt,b[1]=Zt,b[2]=fe,b[3]=It,J.clearBufferiv(J.COLOR,0,b))}else et|=J.COLOR_BUFFER_BIT}Z&&(et|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(et|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&J.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),Y=A},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),N!==null&&N.dispose(),Dt.dispose(),Tt.dispose(),ht.dispose(),Jt.dispose(),Xt.dispose(),D.dispose(),mt.dispose(),tt.dispose(),Et.dispose(),Ct.dispose(),ft.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Yh),_t.removeEventListener("sessionend",Zh),ss.stop()};function te(A){A.preventDefault(),Wr("WebGLRenderer: Context Lost."),W=!0}function Bt(){Wr("WebGLRenderer: Context Restored."),W=!1;let A=De.autoReset,Z=bt.enabled,rt=bt.autoUpdate,et=bt.needsUpdate,it=bt.type;qt(),De.autoReset=A,bt.enabled=Z,bt.autoUpdate=rt,bt.needsUpdate=et,bt.type=it}function Rt(A){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){let Z=A.target;Z.removeEventListener("dispose",ee),Ge(Z)}function Ge(A){Bn(A),Xt.remove(A)}function Bn(A){let Z=Xt.get(A).programs;Z!==void 0&&(Z.forEach(function(rt){ft.releaseProgram(rt)}),(A.isShaderMaterial||A.isNodeMaterial)&&ft.releaseShaderCache(A))}this.renderBufferDirect=function(A,Z,rt,et,it,wt){Z===null&&(Z=re);let Nt=it.isMesh&&it.matrixWorld.determinantAffine()<0,At=$d(A,Z,rt,et,it);Mt.setMaterial(et,Nt);let It=rt.index,kt=1;if(et.wireframe===!0){if(It=tt.getWireframeAttribute(rt),It===void 0)return;kt=2}let Zt=rt.drawRange,fe=rt.attributes.position,Ft=Zt.start*kt,ae=(Zt.start+Zt.count)*kt;wt!==null&&(Ft=Math.max(Ft,wt.start*kt),ae=Math.min(ae,(wt.start+wt.count)*kt)),It!==null?(Ft=Math.max(Ft,0),ae=Math.min(ae,It.count)):fe!=null&&(Ft=Math.max(Ft,0),ae=Math.min(ae,fe.count));let Ne=ae-Ft;if(Ne<0||Ne===1/0)return;Et.setup(it,et,At,rt,It);let be,Se=ct;if(It!==null&&(be=T.get(It),Se=gt,Se.setIndex(be)),it.isMesh)et.wireframe===!0?(Mt.setLineWidth(et.wireframeLinewidth*ge()),Se.setMode(J.LINES)):Se.setMode(J.TRIANGLES);else if(it.isLine){let on=et.linewidth;on===void 0&&(on=1),Mt.setLineWidth(on*ge()),it.isLineSegments?Se.setMode(J.LINES):it.isLineLoop?Se.setMode(J.LINE_LOOP):Se.setMode(J.LINE_STRIP)}else it.isPoints?Se.setMode(J.POINTS):it.isSprite&&Se.setMode(J.TRIANGLES);if(it.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Se.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let on=it._multiDrawStarts,Ut=it._multiDrawCounts,pn=it._multiDrawCount,xe=It?T.get(It).bytesPerElement:1,rs=Xt.get(et).currentProgram.getUniforms();for(let an=0;an<pn;an++)rs.setValue(J,"_gl_DrawID",an),Se.render(on[an]/xe,Ut[an])}else if(it.isInstancedMesh)Se.renderInstances(Ft,Ne,it.count);else if(rt.isInstancedBufferGeometry){let on=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ut=Math.min(rt.instanceCount,on);Se.renderInstances(Ft,Ne,Ut)}else Se.render(Ft,Ne)};function qh(A,Z,rt,et){Y!==null&&A.isNodeMaterial&&Y.setObject(et,A),pt===!0&&ut.setState(A,rt,!1),A.transparent===!0&&A.side===ye&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,Er(A,Z,et),A.side=di,A.needsUpdate=!0,Er(A,Z,et),A.side=ye):Er(A,Z,et)}this.compile=function(A,Z,rt=null){rt===null&&(rt=A),Y!==null&&Y.renderStart(A,Z,rt),y=ht.get(rt),y.init(Z),v.push(y),rt.traverseVisible(function(it){it.isLight&&it.layers.test(Z.layers)&&(y.pushLight(it),it.castShadow&&y.pushShadow(it))}),A!==rt&&A.traverseVisible(function(it){it.isLight&&it.layers.test(Z.layers)&&(y.pushLight(it),it.castShadow&&y.pushShadow(it))}),y.setupLights(),Y!==null&&Y.updateLights(y.state.lightsArray),yt=this.localClippingEnabled,pt=ut.init(this.clippingPlanes,yt),pt===!0&&ut.setGlobalState(this.clippingPlanes,Z),Y!==null&&bt.render(y.state.shadowsArray,rt,Z);let et=new Set;return A.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let wt=it.material;if(wt)if(Array.isArray(wt))for(let Nt=0;Nt<wt.length;Nt++){let At=wt[Nt];qh(At,rt,Z,it),et.add(At)}else qh(wt,rt,Z,it),et.add(wt)}),y=v.pop(),Y!==null&&Y.renderEnd(),et},this.compileAsync=function(A,Z,rt=null){let et=this.compile(A,Z,rt);return new Promise(it=>{function wt(){if(et.forEach(function(Nt){let It=Xt.get(Nt).currentProgram;(It===void 0||It.isReady())&&et.delete(Nt)}),et.size===0){it(A);return}setTimeout(wt,10)}oe.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let oc=null;function Jd(A){oc&&oc(A)}function Yh(){ss.stop()}function Zh(){ss.start()}let ss=new nd;ss.setAnimationLoop(Jd),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(A){oc=A,_t.setAnimationLoop(A),A===null?ss.stop():ss.start()},_t.addEventListener("sessionstart",Yh),_t.addEventListener("sessionend",Zh),this.render=function(A,Z){if(Z!==void 0&&Z.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;Y!==null&&Y.renderStart(A,Z);let rt=_t.enabled===!0&&_t.isPresenting===!0,et=N!==null&&(ot===null||rt)&&N.begin(E,ot);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(Z),Z=_t.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,Z,ot),y=ht.get(A,v.length),y.init(Z),y.state.textureUnits=Jt.getTextureUnits(),v.push(y),xt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?lt.setFromArrayCamera(Z):H.setFromProjectionMatrix(xt,Ln,Z.reversedDepth),yt=this.localClippingEnabled,pt=ut.init(this.clippingPlanes,yt),C=Tt.get(A,g.length),C.init(),g.push(C),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Nt=E.xr.getDepthSensingMesh();Nt!==null&&ac(Nt,Z,-1/0,E.sortObjects)}ac(A,Z,0,E.sortObjects),C.finish(),Y!==null&&Y.updateLights(y.state.lightsArray),E.sortObjects===!0&&C.sort(q,P),ue=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,ue&&Dt.addToRenderList(C,A),this.info.autoReset===!0&&this.info.reset(),pt===!0&&ut.beginShadows();let it=y.state.shadowsArray;if(bt.render(it,A,Z),pt===!0&&ut.endShadows(),(et&&N.hasRenderPass())===!1){let Nt=C.opaque,At=C.transmissive;if(y.setupLights(),Z.isArrayCamera){let It=Z.cameras;if(At.length>0)for(let kt=0,Zt=It.length;kt<Zt;kt++){let fe=It[kt];Kh(Nt,At,A,fe)}ue&&Dt.render(A);for(let kt=0,Zt=It.length;kt<Zt;kt++){let fe=It[kt];Jh(C,A,fe,fe.viewport)}}else At.length>0&&Kh(Nt,At,A,Z),ue&&Dt.render(A),Jh(C,A,Z)}ot!==null&&Q===0&&(Jt.updateMultisampleRenderTarget(ot),Jt.updateRenderTargetMipmap(ot)),et&&N.end(E),A.isScene===!0&&A.onAfterRender(E,A,Z),Et.resetDefaultState(),st=-1,at=null,v.pop(),v.length>0?(y=v[v.length-1],Jt.setTextureUnits(y.state.textureUnits),pt===!0&&ut.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,Y!==null&&Y.renderEnd()};function ac(A,Z,rt,et){if(A.visible===!1)return;if(A.layers.test(Z.layers)){if(A.isGroup)rt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Z);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Nt=Z.isArrayCamera?lt:H;if(!A.frustumCulled||A.intersectsFrustum(Nt)){et&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(xt);let At=mt.update(A),It=A.material;It.visible&&C.push(A,At,It,rt,zt.z,null,Z)}}else if(A.isMesh||A.isLine||A.isPoints){let Nt=Z.isArrayCamera?lt:H;if(!A.frustumCulled||A.intersectsFrustum(Nt)){let At=mt.update(A),It=A.material;if(et&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),zt.copy(At.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(xt)),Array.isArray(It)){let kt=At.groups;for(let Zt=0,fe=kt.length;Zt<fe;Zt++){let Ft=kt[Zt],ae=It[Ft.materialIndex];ae&&ae.visible&&C.push(A,At,ae,rt,zt.z,Ft,Z)}}else It.visible&&C.push(A,At,It,rt,zt.z,null,Z)}}}let wt=A.children;for(let Nt=0,At=wt.length;Nt<At;Nt++)ac(wt[Nt],Z,rt,et)}function Jh(A,Z,rt,et){let{opaque:it,transmissive:wt,transparent:Nt}=A;y.setupLightsView(rt),pt===!0&&ut.setGlobalState(E.clippingPlanes,rt),et&&Mt.viewport(k.copy(et)),it.length>0&&zo(it,Z,rt),wt.length>0&&zo(wt,Z,rt),Nt.length>0&&zo(Nt,Z,rt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Kh(A,Z,rt,et){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[et.id]===void 0){let Ft=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[et.id]=new Ie(1,1,{generateMipmaps:!0,type:Ft?Be:Sn,minFilter:ys,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let wt=y.state.transmissionRenderTarget[et.id],Nt=et.viewport||k;wt.setSize(Nt.z*E.transmissionResolutionScale,Nt.w*E.transmissionResolutionScale);let At=E.getRenderTarget(),It=E.getActiveCubeFace(),kt=E.getActiveMipmapLevel();E.setRenderTarget(wt),E.getClearColor(w),I=E.getClearAlpha(),I<1&&E.setClearColor(16777215,.5),E.clear(),ue&&Dt.render(rt);let Zt=E.toneMapping;E.toneMapping=pi;let fe=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),y.setupLightsView(et),pt===!0&&ut.setGlobalState(E.clippingPlanes,et),zo(A,rt,et),Jt.updateMultisampleRenderTarget(wt),Jt.updateRenderTargetMipmap(wt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ae=0,Ne=Z.length;ae<Ne;ae++){let be=Z[ae],{object:Se,geometry:on,material:Ut,group:pn}=be;if(Ut.side===ye&&Se.layers.test(et.layers)){let xe=Ut.side;Ut.side=en,Ut.needsUpdate=!0,$h(Se,rt,et,on,Ut,pn),Ut.side=xe,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(Jt.updateMultisampleRenderTarget(wt),Jt.updateRenderTargetMipmap(wt))}E.setRenderTarget(At,It,kt),E.setClearColor(w,I),fe!==void 0&&(et.viewport=fe),E.toneMapping=Zt}function zo(A,Z,rt){let et=Z.isScene===!0?Z.overrideMaterial:null;for(let it=0,wt=A.length;it<wt;it++){let Nt=A[it],{object:At,geometry:It,group:kt}=Nt,Zt=Nt.material;Zt.allowOverride===!0&&et!==null&&(Zt=et),At.layers.test(rt.layers)&&$h(At,Z,rt,It,Zt,kt)}}function $h(A,Z,rt,et,it,wt){Y!==null&&it.isNodeMaterial&&Y.setObject(A,it),A.onBeforeRender(E,Z,rt,et,it,wt),A.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),it.onBeforeRender(E,Z,rt,et,A,wt),it.transparent===!0&&it.side===ye&&it.forceSinglePass===!1?(it.side=en,it.needsUpdate=!0,E.renderBufferDirect(rt,Z,et,it,A,wt),it.side=di,it.needsUpdate=!0,E.renderBufferDirect(rt,Z,et,it,A,wt),it.side=ye):E.renderBufferDirect(rt,Z,et,it,A,wt),A.onAfterRender(E,Z,rt,et,it,wt)}function Qh(A){let Z=0;for(let rt of A)rt.texture!==null&&Z++;return Z}function Er(A,Z,rt){Z.isScene!==!0&&(Z=re);let et=Xt.get(A),it=y.state.lights,wt=y.state.shadowsArray,Nt=it.state.version,At=ft.getParameters(A,it.state,wt,Z,rt,y.state.lightProbeGridArray),It=ft.getProgramCacheKey(At),kt=et.programs;et.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Z.environment:null,et.fog=Z.fog;let Zt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;et.envMap=D.get(A.envMap||et.environment,Zt),et.envMapRotation=et.environment!==null&&A.envMap===null?Z.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",ee),kt=new Map,et.programs=kt,et.programVariants=new Map);let fe=kt.get(It);if(fe!==void 0){if(et.currentProgram===fe&&et.lightsStateVersion===Nt)return tu(A,At),fe}else At.uniforms=ft.getUniforms(A),Y!==null&&A.isNodeMaterial&&Y.build(A,rt,At),A.onBeforeCompile(At,E),fe=ft.acquireProgram(At,It),kt.set(It,fe),et.uniforms=At.uniforms;let Ft=et.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=ut.uniform),tu(A,At),et.needsLights=jd(A),et.lightsStateVersion=Nt,et.needsLights&&(Ft.ambientLightColor.value=it.state.ambient,Ft.sunLights.value=it.state.sun,Ft.sunLightShadows.value=it.state.sunShadow,Ft.directionalLights.value=it.state.directional,Ft.directionalLightShadows.value=it.state.directionalShadow,Ft.spotLights.value=it.state.spot,Ft.spotLightShadows.value=it.state.spotShadow,Ft.rectAreaLights.value=it.state.rectArea,Ft.ltc_1.value=it.state.rectAreaLTC1,Ft.ltc_2.value=it.state.rectAreaLTC2,Ft.pointLights.value=it.state.point,Ft.pointLightShadows.value=it.state.pointShadow,Ft.hemisphereLights.value=it.state.hemi,Ft.sunShadowMatrix.value=it.state.sunShadowMatrix,Ft.sunShadowCascade.value=it.state.sunShadowCascade,Ft.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ft.spotLightMatrix.value=it.state.spotLightMatrix,Ft.spotLightMap.value=it.state.spotLightMap,Ft.pointShadowMatrix.value=it.state.pointShadowMatrix),et.numLightProbeGrids=Qh(y.state.lightProbeGridArray),et.currentProgram=fe,et.uniformsList=null,fe}function Kd(A,Z,rt,et,it){let wt=Xt.get(A),Nt=wt.currentProgram.id+","+et+","+it,At=wt.programVariants.get(Nt);return At===void 0?(At=Er(A,Z,rt),wt.programVariants.set(Nt,At)):(wt.currentProgram=At,wt.uniformsList=null,wt.outputColorSpace=et,wt.toneMapping=it),At}function jh(A){if(A.uniformsList===null){let Z=A.currentProgram.getUniforms();A.uniformsList=ur.seqWithValue(Z.seq,A.uniforms)}return A.uniformsList}function tu(A,Z){let rt=Xt.get(A);rt.outputColorSpace=Z.outputColorSpace,rt.batching=Z.batching,rt.batchingColor=Z.batchingColor,rt.instancing=Z.instancing,rt.instancingColor=Z.instancingColor,rt.instancingMorph=Z.instancingMorph,rt.skinning=Z.skinning,rt.morphTargets=Z.morphTargets,rt.morphNormals=Z.morphNormals,rt.morphColors=Z.morphColors,rt.morphTargetsCount=Z.morphTargetsCount,rt.numClippingPlanes=Z.numClippingPlanes,rt.numIntersection=Z.numClipIntersection,rt.vertexAlphas=Z.vertexAlphas,rt.vertexTangents=Z.vertexTangents,rt.toneMapping=Z.toneMapping}function $d(A,Z,rt,et,it){Z.isScene!==!0&&(Z=re),Jt.resetTextureUnits();let wt=Z.fog,Nt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?Z.environment:null,At=ot===null?E.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:le.workingColorSpace,It=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,kt=D.get(et.envMap||Nt,It),Zt=et.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,fe=!!rt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ft=!!rt.morphAttributes.position,ae=!!rt.morphAttributes.normal,Ne=!!rt.morphAttributes.color,be=pi;et.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(be=E.toneMapping);let Se=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,on=Se!==void 0?Se.length:0,Ut=Xt.get(et),pn=y.state.lights;if(pt===!0&&(yt===!0||A!==at)){let Te=A===at&&et.id===st;ut.setState(et,A,Te)}let xe=!1,rs=!1;et.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==pn.state.version||it.isBatchedMesh&&Ut.batching===!1||!it.isBatchedMesh&&Ut.batching===!0||it.isBatchedMesh&&Ut.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Ut.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Ut.instancing===!1||!it.isInstancedMesh&&Ut.instancing===!0||it.isSkinnedMesh&&Ut.skinning===!1||!it.isSkinnedMesh&&Ut.skinning===!0||it.isInstancedMesh&&Ut.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Ut.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Ut.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Ut.instancingMorph===!1&&it.morphTexture!==null||Ut.envMap!==kt||et.fog===!0&&Ut.fog!==wt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ut.numPlanes||Ut.numIntersection!==ut.numIntersection)||Ut.vertexAlphas!==Zt||Ut.vertexTangents!==fe||Ut.morphTargets!==Ft||Ut.morphNormals!==ae||Ut.morphColors!==Ne||Ut.morphTargetsCount!==on||Ut.numLightProbeGrids!==Qh(y.state.lightProbeGridArray)?xe=!0:(Ut.outputColorSpace!==At||Ut.toneMapping!==be)&&(rs=!0):(xe=!0,Ut.__version=et.version);let an=Ut.currentProgram;(xe===!0||rs===!0)&&(an=rs===!0?Kd(et,Z,it,At,be):Er(et,Z,it),Y&&et.isNodeMaterial&&Y.onUpdateProgram(et,an,Ut));let Go=!1,Fi=!1,os=!1,me=an.getUniforms(),Ke=Ut.uniforms;if(Mt.useProgram(an.program)&&(Go=!0,Fi=!0,os=!0),et.id!==st&&(st=et.id,Fi=!0),Go||at!==A){Mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),me.setValue(J,"projectionMatrix",A.projectionMatrix),me.setValue(J,"viewMatrix",A.matrixWorldInverse);let Ve=me.map.cameraPosition;Ve!==void 0&&Ve.setValue(J,Gt.setFromMatrixPosition(A.matrixWorld)),Me.logarithmicDepthBuffer&&me.setValue(J,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&me.setValue(J,"isOrthographic",A.isOrthographicCamera===!0),at!==A&&(at=A,Fi=!0,os=!0)}if(Ut.needsLights&&(pn.state.sunShadowMap.length>0&&me.setValue(J,"sunShadowMap",pn.state.sunShadowMap,Jt),pn.state.directionalShadowMap.length>0&&me.setValue(J,"directionalShadowMap",pn.state.directionalShadowMap,Jt),pn.state.spotShadowMap.length>0&&me.setValue(J,"spotShadowMap",pn.state.spotShadowMap,Jt),pn.state.pointShadowMap.length>0&&me.setValue(J,"pointShadowMap",pn.state.pointShadowMap,Jt)),it.isSkinnedMesh){me.setOptional(J,it,"bindMatrix"),me.setOptional(J,it,"bindMatrixInverse");let Te=it.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),me.setValue(J,"boneTexture",Te.boneTexture,Jt))}it.isBatchedMesh&&(me.setOptional(J,it,"batchingTexture"),me.setValue(J,"batchingTexture",it._matricesTexture,Jt),me.setOptional(J,it,"batchingIdTexture"),me.setValue(J,"batchingIdTexture",it._indirectTexture,Jt),me.setOptional(J,it,"batchingColorTexture"),it._colorsTexture!==null&&me.setValue(J,"batchingColorTexture",it._colorsTexture,Jt));let zn=rt.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&G.update(it,rt,an),(Fi||Ut.receiveShadow!==it.receiveShadow)&&(Ut.receiveShadow=it.receiveShadow,me.setValue(J,"receiveShadow",it.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&Z.environment!==null&&(Ke.envMapIntensity.value=Z.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=sv()),Fi){if(me.setValue(J,"toneMappingExposure",E.toneMappingExposure),Ut.needsLights&&Qd(Ke,os),wt&&et.fog===!0&&St.refreshFogUniforms(Ke,wt),St.refreshMaterialUniforms(Ke,et,F,O,y.state.transmissionRenderTarget[A.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Te=S,Ve=0;for(let ii of y.state.lightProbeGridArray)ii.texture!==null&&(Te.textures[Ve]=ii.texture,Te.min[Ve]=ii.boundingBox.min,Te.max[Ve]=ii.boundingBox.max,Te.resolution[Ve]=ii.resolution,Te.intensity[Ve]=ii.intensity,Ve++);for(let ii in Te)Te[ii].length=Ve;Ke.probesSH.value=Te.textures,Ke.probesMin.value=Te.min,Ke.probesMax.value=Te.max,Ke.probesResolution.value=Te.resolution,Ke.probesIntensity.value=Te.intensity}ur.upload(J,jh(Ut),Ke,Jt)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ur.upload(J,jh(Ut),Ke,Jt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&me.setValue(J,"center",it.center),me.setValue(J,"modelViewMatrix",it.modelViewMatrix),me.setValue(J,"normalMatrix",it.normalMatrix),me.setValue(J,"modelMatrix",it.matrixWorld),et.uniformsGroups!==void 0){let Te=et.uniformsGroups;for(let Ve=0,ii=Te.length;Ve<ii;Ve++){let nu=Te[Ve];Ct.update(nu,an),Ct.bind(nu,an)}}return an}function Qd(A,Z){A.ambientLightColor.needsUpdate=Z,A.sunLights.needsUpdate=Z,A.sunLightShadows.needsUpdate=Z,A.directionalLights.needsUpdate=Z,A.directionalLightShadows.needsUpdate=Z,A.pointLights.needsUpdate=Z,A.pointLightShadows.needsUpdate=Z,A.spotLights.needsUpdate=Z,A.spotLightShadows.needsUpdate=Z,A.rectAreaLights.needsUpdate=Z,A.hemisphereLights.needsUpdate=Z}function jd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(A,Z,rt){let et=Xt.get(A);et.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=Z,Xt.get(A.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:rt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Z){let rt=Xt.get(A);rt.__webglFramebuffer=Z,rt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(A,Z=0,rt=0){ot=A,nt=Z,Q=rt;let et=null,it=!1,wt=!1;if(A){let At=Xt.get(A);if(At.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(J.FRAMEBUFFER,At.__webglFramebuffer),k.copy(A.viewport),X.copy(A.scissor),U=A.scissorTest,Mt.viewport(k),Mt.scissor(X),Mt.setScissorTest(U),st=-1;return}else if(At.__webglFramebuffer===void 0)Jt.setupRenderTarget(A);else if(At.__hasExternalTextures)Jt.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Zt=A.depthTexture;if(At.__boundDepthTexture!==Zt){if(Zt!==null&&Xt.has(Zt)&&(A.width!==Zt.image.width||A.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(A)}}let It=A.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(wt=!0);let kt=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(kt[Z])?et=kt[Z][rt]:et=kt[Z],it=!0):A.samples>0&&Jt.useMultisampledRTT(A)===!1?et=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(kt)?et=kt[rt]:et=kt,k.copy(A.viewport),X.copy(A.scissor),U=A.scissorTest}else k.copy(L).multiplyScalar(F).round(),X.copy(V).multiplyScalar(F).round(),U=$;if(rt!==0&&(et=z),Mt.bindFramebuffer(J.FRAMEBUFFER,et)&&Mt.drawBuffers(A,et),Mt.viewport(k),Mt.scissor(X),Mt.setScissorTest(U),it){let At=Xt.get(A.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Z,At.__webglTexture,rt)}else if(wt){let At=Z;for(let It=0;It<A.textures.length;It++){let kt=Xt.get(A.textures[It]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+It,kt.__webglTexture,rt,At)}}else if(A!==null&&rt!==0){let At=Xt.get(A.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,At.__webglTexture,rt)}st=-1};function eu(A){let Z=Xt.get(A);return(Z.__readFormat!==A.format||Z.__readType!==A.type)&&(Z.__readFormat=A.format,Z.__readType=A.type,Z.__formatReadable=Me.textureFormatReadable(A.format),Z.__typeReadable=Me.textureTypeReadable(A.type)),Z}this.readRenderTargetPixels=function(A,Z,rt,et,it,wt,Nt,At=0){if(!(A&&A.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt]),Array.isArray(It)&&(It=It[0]),It){let kt=Mt.getBoundFramebuffer(J.READ_FRAMEBUFFER);Mt.bindFramebuffer(J.READ_FRAMEBUFFER,It);try{let Zt=A.textures[At],fe=Zt.format,Ft=Zt.type;A.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+At);let ae=eu(Zt);if(ae.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=A.width-et&&rt>=0&&rt<=A.height-it&&J.readPixels(Z,rt,et,it,vt.convert(fe),vt.convert(Ft),wt)}finally{Mt.bindFramebuffer(J.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,Z,rt,et,it,wt,Nt,At=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt]),Array.isArray(It)&&(It=It[0]),It)if(Z>=0&&Z<=A.width-et&&rt>=0&&rt<=A.height-it){let kt=Mt.getBoundFramebuffer(J.READ_FRAMEBUFFER);Mt.bindFramebuffer(J.READ_FRAMEBUFFER,It);let Zt=A.textures[At],fe=Zt.format,Ft=Zt.type;A.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+At);let ae=eu(Zt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Ne),J.bufferData(J.PIXEL_PACK_BUFFER,wt.byteLength,J.STREAM_READ),J.readPixels(Z,rt,et,it,vt.convert(fe),vt.convert(Ft),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(J.READ_FRAMEBUFFER,kt);let be=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await bf(J,be,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Ne),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,wt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Ne),J.deleteSync(be),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Z=null,rt=0){let et=Math.pow(2,-rt),it=Math.floor(A.image.width*et),wt=Math.floor(A.image.height*et),Nt=Z!==null?Z.x:0,At=Z!==null?Z.y:0;Jt.setTexture2D(A,0),Mt.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,rt,0,0,Nt,At,it,wt),Mt.unbindTexture()},this.copyTextureToTexture=function(A,Z,rt=null,et=null,it=0,wt=0){let Nt,At,It,kt,Zt,fe,Ft,ae,Ne,be=A.isCompressedTexture?A.mipmaps[wt]:A.image;if(rt!==null)Nt=rt.max.x-rt.min.x,At=rt.max.y-rt.min.y,It=rt.isBox3?rt.max.z-rt.min.z:1,kt=rt.min.x,Zt=rt.min.y,fe=rt.isBox3?rt.min.z:0;else{let me=Math.pow(2,-it);Nt=Math.floor(A.width*me),At=Math.floor(A.height*me),A.isDataArrayTexture?It=be.depth:A.isData3DTexture?It=Math.floor(be.depth*me):It=1,kt=0,Zt=0,fe=0}et!==null?(Ft=et.x,ae=et.y,Ne=et.z):(Ft=0,ae=0,Ne=0);let Se=vt.convert(Z.format),on=vt.convert(Z.type),Ut;Z.isData3DTexture?(Jt.setTexture3D(Z,0),Ut=J.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Jt.setTexture2DArray(Z,0),Ut=J.TEXTURE_2D_ARRAY):(Jt.setTexture2D(Z,0),Ut=J.TEXTURE_2D),Mt.activeTexture(J.TEXTURE0),Mt.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,Z.flipY),Mt.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Mt.pixelStorei(J.UNPACK_ALIGNMENT,Z.unpackAlignment);let pn=Mt.getParameter(J.UNPACK_ROW_LENGTH),xe=Mt.getParameter(J.UNPACK_IMAGE_HEIGHT),rs=Mt.getParameter(J.UNPACK_SKIP_PIXELS),an=Mt.getParameter(J.UNPACK_SKIP_ROWS),Go=Mt.getParameter(J.UNPACK_SKIP_IMAGES);Mt.pixelStorei(J.UNPACK_ROW_LENGTH,be.width),Mt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,be.height),Mt.pixelStorei(J.UNPACK_SKIP_PIXELS,kt),Mt.pixelStorei(J.UNPACK_SKIP_ROWS,Zt),Mt.pixelStorei(J.UNPACK_SKIP_IMAGES,fe);let Fi=A.isDataArrayTexture||A.isData3DTexture,os=Z.isDataArrayTexture||Z.isData3DTexture;if(A.isDepthTexture){let me=Xt.get(A),Ke=Xt.get(Z),zn=Xt.get(me.__renderTarget),Te=Xt.get(Ke.__renderTarget);Mt.bindFramebuffer(J.READ_FRAMEBUFFER,zn.__webglFramebuffer),Mt.bindFramebuffer(J.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ve=0;Ve<It;Ve++)Fi&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,it,fe+Ve),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Xt.get(Z).__webglTexture,wt,Ne+Ve)),J.blitFramebuffer(kt,Zt,kt+Nt,Zt+At,Ft,ae,Ft+Nt,ae+At,J.DEPTH_BUFFER_BIT,J.NEAREST);Mt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(it!==0||A.isRenderTargetTexture||Xt.has(A)){let me=Xt.get(A),Ke=Xt.get(Z);Mt.bindFramebuffer(J.READ_FRAMEBUFFER,K),Mt.bindFramebuffer(J.DRAW_FRAMEBUFFER,j);for(let zn=0;zn<It;zn++)Fi?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,me.__webglTexture,it,fe+zn):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,me.__webglTexture,it),os?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ke.__webglTexture,wt,Ne+zn):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ke.__webglTexture,wt),it!==0?J.blitFramebuffer(kt,Zt,kt+Nt,Zt+At,Ft,ae,Ft+Nt,ae+At,J.COLOR_BUFFER_BIT,J.NEAREST):os?J.copyTexSubImage3D(Ut,wt,Ft,ae,Ne+zn,kt,Zt,Nt,At):J.copyTexSubImage2D(Ut,wt,Ft,ae,kt,Zt,Nt,At);Mt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else os?A.isDataTexture||A.isData3DTexture?J.texSubImage3D(Ut,wt,Ft,ae,Ne,Nt,At,It,Se,on,be.data):Z.isCompressedArrayTexture?J.compressedTexSubImage3D(Ut,wt,Ft,ae,Ne,be.width,be.height,It,Se,be.data):J.texSubImage3D(Ut,wt,Ft,ae,Ne,Nt,At,It,Se,on,be):A.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,wt,Ft,ae,Nt,At,Se,on,be.data):A.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,wt,Ft,ae,be.width,be.height,Se,be.data):J.texSubImage2D(J.TEXTURE_2D,wt,Ft,ae,Nt,At,Se,on,be);Mt.pixelStorei(J.UNPACK_ROW_LENGTH,pn),Mt.pixelStorei(J.UNPACK_IMAGE_HEIGHT,xe),Mt.pixelStorei(J.UNPACK_SKIP_PIXELS,rs),Mt.pixelStorei(J.UNPACK_SKIP_ROWS,an),Mt.pixelStorei(J.UNPACK_SKIP_IMAGES,Go),wt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&J.generateMipmap(Ut),Mt.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&Jt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Jt.setTextureCube(A,0):A.isData3DTexture?Jt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Jt.setTexture2DArray(A,0):Jt.setTexture2D(A,0),Mt.unbindTexture()},this.resetState=function(){nt=0,Q=0,ot=null,Mt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rv=new ms(-1,1,1,-1,0,1),Rh=class extends Ae{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},ov=new Rh,Qi=class{constructor(t){this._mesh=new ie(ov,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,rv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ql=class extends Cn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Kn.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Qi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Do=class extends Cn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Yl=class extends Cn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Zl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new dt);this._width=n.width,this._height=n.height,e=new Ie(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Be}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ql(mr),this.copyPass.material.blending=Ii,this.timer=new po}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Do!==void 0&&(o instanceof Do?n=!0:o instanceof Yl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Jl=class extends Cn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Vt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var dd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Vt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gr=class i extends Cn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new Vt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ie(r,o,{type:Be,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Ie(r,o,{type:Be,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Ie(r,o,{type:Be,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=dd;this.highPassUniforms=Kn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new dt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Kn.clone(mr.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,premultipliedAlpha:!0,blending:_s,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Vt,this._oldClearAlpha=1,this._basic=new Wn,this._fsQuad=new Qi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new dt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Fe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};gr.BlurDirectionX=new dt(1,0);gr.BlurDirectionY=new dt(0,1);var No={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Kl=class extends Cn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Kn.clone(No.uniforms),this.material=new rr({name:No.name,uniforms:this.uniforms,vertexShader:No.vertexShader,fragmentShader:No.fragmentShader}),this._fsQuad=new Qi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},le.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===go?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Uo=class i extends ie{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new Vt(e.color):new Vt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new wn,d=new B,u=new B,f=new B,p=new he,x=new B(0,0,-1),m=new ve,_=new B,M=new B,b=new ve,S=new he,C=new Ie(r,o,{samples:c,type:Be}),y=new Fe({name:l.name!==void 0?l.name:"unspecified",uniforms:Kn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});y.uniforms.tDiffuse.value=C.texture,y.uniforms.color.value=s,y.uniforms.textureMatrix.value=S,this.material=y,this.onBeforeRender=function(g,v,N){let E=this.getReflectionCamera(N);if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(N.matrixWorld),p.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(p),_.subVectors(u,f),_.dot(d)>0===!0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(u),p.extractRotation(N.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(f),M.subVectors(u,x),M.reflect(d).negate(),M.add(u),E.position.copy(_),E.up.set(0,1,0),E.up.applyMatrix4(p),E.up.reflect(d),E.lookAt(M),E.far=N.far,E.updateMatrixWorld(),E.projectionMatrix.copy(N.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(E.projectionMatrix),S.multiply(E.matrixWorldInverse),S.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(E.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let Y=E.projectionMatrix;E.isOrthographicCamera?(b.x=(Math.sign(m.x)+Y.elements[8])/Y.elements[0],b.y=(Math.sign(m.y)+Y.elements[9])/Y.elements[5],b.z=-N.far,b.w=1):(b.x=(Math.sign(m.x)+Y.elements[8])/Y.elements[0],b.y=(Math.sign(m.y)+Y.elements[9])/Y.elements[5],b.z=-1,b.w=(1+Y.elements[10])/Y.elements[14]),m.multiplyScalar(2/m.dot(b)),Y.elements[2]=m.x,Y.elements[6]=m.y,E.isOrthographicCamera?(Y.elements[10]=m.z-a,Y.elements[14]=m.w-1):(Y.elements[10]=m.z+1-a,Y.elements[14]=m.w),n.visible=!1;let z=g.getRenderTarget(),K=g.xr.enabled,j=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(C),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(v,E),g.xr.enabled=K,g.shadowMap.autoUpdate=j,g.setRenderTarget(z);let nt=N.viewport;nt!==void 0&&g.state.viewport(nt),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=()=>{super.dispose(),C.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let v=this._reflectionCameras.get(g);return v===void 0&&(v=g.clone(),this._reflectionCameras.set(g,v)),v}}};Uo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Fo=new B;function Fn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Fo.copy(t),Fo[n]=0,Fo.normalize();let c=.5*o/(o+a),h=1-Fo.angleTo(i)/l;return Math.sign(Fo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var _r=class i extends Mn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new B,m=.5/o;for(let _=0,M=0;_<d.length;_+=3,M+=2)switch(l.fromArray(d,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[_+0]=h.x*Math.sign(l.x)+c.x*r,d[_+1]=h.y*Math.sign(l.y)+c.y*r,d[_+2]=h.z*Math.sign(l.z)+c.z*r,u[_+0]=c.x,u[_+1]=c.y,u[_+2]=c.z,Math.floor(_/p)){case 0:x.set(1,0,0),f[M+0]=Fn(x,c,"z","y",r,n),f[M+1]=1-Fn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[M+0]=1-Fn(x,c,"z","y",r,n),f[M+1]=1-Fn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[M+0]=1-Fn(x,c,"x","z",r,t),f[M+1]=Fn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[M+0]=1-Fn(x,c,"x","z",r,t),f[M+1]=1-Fn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[M+0]=1-Fn(x,c,"x","y",r,t),f[M+1]=1-Fn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[M+0]=Fn(x,c,"x","y",r,t),f[M+1]=1-Fn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function md(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ae;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=pd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let p=pd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function pd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?yn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new un(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var av=new Float64Array(1),dS=new Int32Array(av.buffer);var Ph=(()=>{try{let i=new URLSearchParams(location.search).get("q");if(i==="cao"||i==="nhe")return localStorage.setItem("nt.q",i),i;let t=localStorage.getItem("nt.q");if(t==="cao"||t==="nhe")return t}catch{}return matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"nhe":"cao"})(),Wt=Ph==="nhe";var _d='"Times New Roman", "Noto Serif", serif',gd=11,Lt=()=>(gd=gd*16807%2147483647)/2147483647;function Ih(i,t,e,n){let s=new Float32Array(i.length),r=new Float32Array(i.length),o=2*n+1;for(let a=0;a<e;a++){let l=0;for(let c=-n;c<=n;c++)l+=i[a*t+Math.min(t-1,Math.max(0,c))];for(let c=0;c<t;c++)s[a*t+c]=l/o,l+=i[a*t+Math.min(t-1,c+n+1)]-i[a*t+Math.max(0,c-n)]}for(let a=0;a<t;a++){let l=0;for(let c=-n;c<=n;c++)l+=s[Math.min(e-1,Math.max(0,c))*t+a];for(let c=0;c<e;c++)r[c*t+a]=l/o,l+=s[Math.min(e-1,c+n+1)*t+a]-s[Math.max(0,c-n)*t+a]}return r}function nn(i,t,e,n={}){let s=Math.round(i*(Wt?230:380)),r=Math.round(t*(Wt?230:380)),o=s/i,a=document.createElement("canvas");a.width=s,a.height=r;let l=a.getContext("2d",{willReadFrequently:!0});l.fillStyle="#000",l.fillRect(0,0,s,r),l.lineCap=l.lineJoin="round",e(l,s,r,o);let c=l.getImageData(0,0,s,r).data,h=new Float32Array(s*r);for(let g=0;g<s*r;g++)h[g]=c[g*4]/255;let d=Ih(Ih(h,s,r,Wt?2:3),s,r,Wt?1:2),u=Ih(h,s,r,Wt?5:8),f=l.createImageData(s,r),p=l.createImageData(s,r),x=l.createImageData(s,r);for(let g=0;g<s*r;g++){let v=Math.min(1,Math.max(0,(h[g]-.06)*5)),N=Math.max(.35,Math.min(1.15,1+(d[g]-u[g])*1.6)),E=[255*N,196*N,84*N],W=v<1?1-Math.min(.5,u[g]*.9):1,Y=[112*W,9*W,7*W];for(let z=0;z<3;z++){let K=Math.min(255,Y[z]*(1-v)+E[z]*v);f.data[g*4+z]=K,x.data[g*4+z]=K*(v>.5?.16:.05)}p.data[g*4+1]=255*(.24*(1-v)+.3*v),p.data[g*4+2]=255*.92*v,f.data[g*4+3]=p.data[g*4+3]=x.data[g*4+3]=255}let m=(g,v)=>{let N=document.createElement("canvas");N.width=s,N.height=r,N.getContext("2d").putImageData(g,0,0);let E=new fi(N);return v&&(E.colorSpace=He),E.anisotropy=8,E},_=m(p),M=new qe({map:m(f,1),roughnessMap:_,metalnessMap:_,roughness:1,metalness:1,emissive:16777215,emissiveMap:m(x,1),clearcoat:.35,clearcoatRoughness:.2,side:ye});if(n.cut){let g=document.createElement("canvas");g.width=s,g.height=r;let v=g.getContext("2d");v.fillStyle="#000",v.fillRect(0,0,s,r),v.fillStyle="#fff",v.beginPath(),n.cut(v,s,r,o),v.fill(),M.alphaMap=new fi(g),M.alphaTest=.5}let b=new Qe(i,t,Math.round(i*(Wt?45:110)),Math.round(t*(Wt?45:110))),S=b.attributes.position,C=b.attributes.uv;for(let g=0;g<S.count;g++){let v=Math.min(s-1,Math.floor(C.getX(g)*s)),N=Math.min(r-1,Math.floor((1-C.getY(g))*r));S.setZ(g,d[N*s+v]*(n.depth||.07))}b.computeVertexNormals();let y=new ie(b,M);return y.castShadow=y.receiveShadow=!n.cut,y}var Je=i=>"rgb("+i+","+i+","+i+")";function bs(i,t,e,n,s,r,o,a=0){i.strokeStyle=Je(o);for(let l=0;l<46;l++){let c=h=>{let d=a+s*h*.19,u=n*(1-h/52);return[t+Math.cos(d)*u,e+Math.sin(d)*u]};i.lineWidth=r*(1-l/56),i.beginPath(),i.moveTo(...c(l)),i.lineTo(...c(l+1)),i.stroke()}}function xr(i,t,e,n,s,r,o){i.save(),i.translate(t,e),i.rotate(n),i.fillStyle=Je(o),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(s*.3,-r,s*.8,-r*.7,s,0),i.bezierCurveTo(s*.8,r*.7,s*.3,r,0,0),i.fill(),i.strokeStyle=Je(Math.round(o*.45)),i.lineWidth=Math.max(1.5,r*.12),i.beginPath(),i.moveTo(s*.15,0),i.lineTo(s*.78,0),i.stroke(),i.restore()}function $n(i,t,e,n){for(let s=0;s<12;s++)xr(i,t,e,s*Math.PI/6,n,n*.34,170);for(let s=0;s<8;s++)xr(i,t,e,s*Math.PI/4+.4,n*.66,n*.27,235);i.fillStyle=Je(255),i.beginPath(),i.arc(t,e,n*.2,0,7),i.fill()}function dn(i,t,e,n,s,r,o){let a=n-t,l=s-e,c=Math.hypot(a,l),h=a/c,d=l/c,u=p=>{let x=Math.sin(p*o*Math.PI)*r;return[t+a*p-d*x,e+l*p+h*x]};i.strokeStyle=Je(190),i.lineWidth=r*.3,i.beginPath();for(let p=0;p<=120;p++)i.lineTo(...u(p/120));i.stroke();let f=Math.atan2(d,h);for(let p=0;p<o;p++){let x=(p+.5)/o,[m,_]=u(x),M=p%2?-1:1,b=t+a*x+d*r*M*.55,S=e+l*x-h*r*M*.55;bs(i,b,S,r*.85,M,r*.34,215,f+M*1.2),xr(i,m,_,f-M*.7,r*1.25,r*.34,165),xr(i,m,_,f+M*2.3,r*1.1,r*.3,140)}}function Lh(i,t,e,n,s,r){let o=Math.hypot(n-t,s-e),a=Math.floor(o/(r*2.6));i.fillStyle=Je(220);for(let l=0;l<=a;l++)i.beginPath(),i.arc(t+(n-t)*l/a,e+(s-e)*l/a,r,0,7),i.fill()}function Rn(i,t,e,n,s,r){i.strokeStyle=Je(230),i.lineWidth=r*.14,i.strokeRect(t+r*.08,e+r*.08,n-r*.16,s-r*.16),i.strokeRect(t+r*.94,e+r*.94,n-r*1.88,s-r*1.88);let o=Math.max(2,Math.round((n-2*r)/(r*1.5))),a=Math.max(2,Math.round((s-2*r)/(r*1.5)));for(let l of[e+r*.5,e+s-r*.5])dn(i,t+r,l,t+n-r,l,r*.22,o);for(let l of[t+r*.5,t+n-r*.5])dn(i,l,e+r,l,e+s-r,r*.22,a);for(let[l,c]of[[t,e],[t+n-r,e],[t,e+s-r],[t+n-r,e+s-r]])$n(i,l+r/2,c+r/2,r*.44)}function Qn(i,t,e,n,s){i.font=s+"px Tho, serif",i.textAlign="center",i.textBaseline="middle",i.strokeStyle=Je(120),i.lineWidth=s*.07,i.strokeText(t,e,n),i.fillStyle=Je(255),i.fillText(t,e,n)}var xd="data:font/woff2;base64,d09GMgABAAAAACf8ABIAAAAAREQAACeaAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGYFkGyAcQgZgP1NUQVQqAIMEEQgK90zebwE2AiQDXAtcAAQgBYQQByAMBxckGFwbVzYD7jBsHECQjR0jinIxGSb+KsE2YNoPdaCMGInPGBg0Qqgths053fkxeADT5mqbgsk4S1kw/rxzhMY+yR2en9v/WSVsA1aXnHQOWBQbGaNiRA0EYRZI10NUqlTsxCiwvz4/8qIx63id+r68k599dw8CpBRx7QQ0bBU8xwrJMhQAlNVZ3YlwGtoPBNV0e3mKRSIFgwzC1eKRQeMwuku0wKX9r077Ull6alk9WN073pDnoqyE7QNiz1l/SGlZBwwjKvm/NjO0PrRODLZl31t2Np2aWBIqZjc/Z69ikniJOGHNfphKRVf/39SSjqQr2kU23EO1A1Yfv3eAHiHSHxXPfI2LZO3e2L4t3fZdkm1dTp2UUlBjgYGtFXaLsgtYCgaheNEVFhYYAFhsrGECWstHCBzwnA501gUN9b0zk5kNR0nypZoD2VbZlSgA2NogbgDfaiqk5mgcEAHMVhXqPOCxU2fkAo99SkE2MDulFKQAs3NKaQHwgFa8EBzaYx0rw0wN8cnFDIY2iHbYRogUowysbYC0AHlYZaayWvpXEx59dWF+AeTxHLikDJi0WELsuqPXcu0KwGT4bHck3i4GYIAM22irVYZSV+Xe5/EDMhwMB8PBcLguBwcEWOB26WmqgWqB37KYwH93O9iUU7hk4HoQULHkB5JNgmWAn//SjkMUtQ0Asog9QYGh9rhsBH2hsCVAnZ1pEPhlpyqFkQHcoA82TDUnCk4NKAuE0XJARhEAYvChLOW/BGsODJWHhoV+DtsVLoqsibaIgcd8i61WhigTlLnKZmV/YmnSzqQjGXkZt7NwWRZZNlk7svfkueT75gsKOgr2rncse1IRVZFYkVzRXhlYfaDGpmW1HXdCqPO/mV/y/41eg4VDe07sObCHuFs1f2m2dnp1GjelNdk8fnp8//jEeN24ZmTXcNlw4uDsoN9PWgOvBtYGNvcVdP/VtdL1rLOjU930qtGv7lbdYt3luoHaJ5vKNN9L5MUcEDCLPTZB+4MzbEmcCXuZtPttMR93QhVFax6kbTspRey1v6OhFkNFG5jloJKRdsgimFEJeoK1GdSkh3P2m/XFZ4T3iHkmsYaFNfMBmRkZU9GQINJ+VhBZ4X57eQYZXYvRaXMesVeydtKN1mm6i0V0DvaBNQRxiZ2878jOcGxRMzteQrewZF7cltSzOF5G65ENoYALZoANmpsi3WQWdHCvROJE9iHiPBsrWG5LdY8404bzRpa2d3tmyx5XmPPtGBTfDQmxRS3CYsiI98swyLwsv9IZI696XMQZ606ILLX3elZ8D5UFQfQCZ449pGV3S2TPIepjejeE6Ah3i9+1hByitMQfu0sUMC4TxK8hGzQd4TIRe5iGwkRazDm0HYi+ju0VkfMFXKoHyAzbIYeT3blbnCYb/wVe1sabYioxvgzZtVNHt8PDxSXpUFIhSv/z+bwjnzNXqNhjfzzF3VK1EVzVwgNdMYmrrxUV0cvo6Sz+D2CXWUq/zjUolONq+qQzCnudTm6KufaN6zrZvXXJZDOSFgXJ9TCmbZp4BX3b7uh2fHwdIhubzYjEaVkp2nRdQn4UWxelXIB6uGaDKjFU4v5unvJrvwy0Lmd5p9RcrDQXG/0iz67fNlyLAaLxiI8Z8v8hMqr8K3gYU8O67U0xED46tMHfcEE2ynXecH1Y98Hdb/N2G9gR0wotR+uAiuiJQo/WXUPo0Ka6tcIC7JC9s1kHB9r09LiODiakEulguGN0c/Hyt1cbOPWLd81LmIAowVgfAAIQsCrqaiRdek5Mt1SrWRdYeGhqL7VCD+Ed224B+txiMiO7yM9ckN3pNN+kVD728t49umcM7CXvogn9KY+gTEpH6kxCjIMSm9vAVl3zM4zOIzx/TgN9pIOy8ev7ePlLtPgW7GHvqZAsscYzi7vc/j5FIxUfn5zPU6eoZFznD0evHaPoshfxa8PaYiZNkboOApX+DaiqrWuvhrznAMgEyAg96pWhCoppqacoJKYTy/s9ARwPJiWKnTAx9He12QY2703nQbIja8eTJTezb1lIWMi0IZBkbWvro2M0UEeA5B1jI1hctzCgcq9N99CBfGidtpuuNyC7ffxOpRjYwQfn0LELUSG0MuoDsTW6rfFsb4ns3ZF0chZ2yC3ouy7aOh0tLN7A8LyCaqTr1jhQigOZXYFjCjb8rdzoMPiSA5Wq5EHtAbsZNxUiu8h2ezDI7lQyuVtvsp4JnT/oGd4x1Bk8d1QGpActd9wKQdQRBkVE9ZOzw9aB4I6bOFHyD3Rt2Uc+0wNEhbekuXUQFAKAPm5Ur1UD2MenyZ2RUyQK5nJj4TfnP8V7BXCG3aXz3mBfgoVWrKRqwYfA5Q9Y+fLmdVaTXRWsdwVIZcRACuL7Sybf62Sy4oAWr1RAn+mMZL+kJD96aX474vXyreIJskFo1WaTQiy3E8CEzsj/GEJTs4ug9gmuNfN8jEJ8T3ImycPEvWjxqxmQ0WhzMDLPX0rCrptSeSxcyV5PZY0jDaMQpnAn4fgex/30wpHHDmxWi/Dj2ZJi1M0fBguhNt0Ug30TOonzwWB3YKqwqrHT010o8whyuKA1KrXYHS+/jVEnOIhgq3XQ4nc3kkm+fZJR3gO+95gh+s7hw9p+j6L1yEOLJka3/hpINrSr8ZfcTLqFhGM8xU1ePwFEG8YenRPFKG3amRJS7BB31NuQLbZiMlHgKsShwXcht6mS45c8tELp6dfzlrzDqcnu1NjGD1iDsHysEtTuFuYX/tf9COCCwNzjNvGjHc8uqxHTMsCHYTbNutmL4DZouqVlpXpusWFeTO2yDQMzPlN0u/mdv4E/M37IvbJmVVp8/NKyMo4xTnayv6XJLZCyoUwZYGAEBGRmlCDQVWI45kfUQ4hA/ncLVZlI73n+tTGOiD8F7miMkGOwKRRdyQLF1Ve3IqLY/gugbgsgUodaMdwW3CvAufL0K7G8SyXwiotCxiEe6+PbYVTC5N1WMBer1aOgHI0459NU2MNg45DcjofkitFa8asZEARTrUBW7rbgL43ZUzuzoUlxEaMowZy5BzkEGsaxRw/uLW9vV5KkhlVqA1tRDjkCJojZNd5cvQU68nYbSMgZt7nWwaDOkAYZMA0xMAo/SFUDOaZahRndBhQcpYRkxJ8q58zZ7gBsCcuGnTQC6V65OzqWwZ9Nv6Wp2jqYFwYMLZf0ykJHciKpAsnhxVMph9lAvugKucdTpgNm1P9HAqRAYrXnuqhtag7BjH/Oi05znxoaIhWwJBocB4n1Q7vuZGbwzGWQC2TOv89msipIsjebFYJ2BDs24PNW+KCE+2Jg65S4z45EGt3YyHDDQkKkK2oJQs/oxuv6AsT4EnhnSOq3wyaTIYeez6OEBlo338yKF+sttopvzuW20xniB6MEHcD37GO1x4V/oYIiNz8TBvh1CrBbYSj4rOtkbJ82Wzgv7R+b7OL8t3cZtXazRk/3dE3BgT25orlY64Z3yo2fgSs1Wcv93oLRKTSO8DNUNxU6MNkuLb3l9oam6qTiug6PpxOf4WeSOiV/8/Vt8i2FFv4r0f1BPPsKvIUKnWtVhufe9f3Nu2Hy4Y0ua9PAf6SvHfbInd+FF7pQ3otLXo5t/Zoq2ZDPwxkbk8dFGhiVmlSfxRKWKAzQnqiH3CNDNKbxl6R4ckqS0s10rt2ytJOBBKtEmt4j3eBpHrhmR5jS6NHbLwUuhlW27AVlW5fEsk5zd3PF+wLzyE431KItYAVYrj1gKEffWqPSJyTv9cqhY7ARL82+hG6BzflugARH6u0z8KlqANIFcitlY59DcaQ3syv0SF0ncTP7jPfkMa8CwUjHwKcNF2OSw9Vrz9gJA5u+xnh0swj/4EtgmEk3CMnawCIiuQjhFIaQpzFlKqenZVIZ4kecUjEqQ6KwsRNICRJvtkEQtzakJRp1ZqhOTb8w4v2YpaTq2++Vf+6v6wpgM9BjOkQI5sYZg/wOm1VZx/1RfKxID174dUBQcFReKD7kTtLUNBsGIDASQ41rEZ7nxrIKs05jyAqKjwIk2UGLeLrlYg72/+dWJUm8puVLsg8ARn/ZmBvvr+s6igHbgN6KXn1iSnDuFECFUYf/PZtiJ9V3QwK4MFdYH5D6Optmt2r4aKJr354QXQSE2z0pU2mgmpZAnZCBGHru8gIsd2P+B/koCVy5QeRulkbWLg5H+QdPTzvPEFwWCtJB4hQgeDW6PmHDjGj805O541VNt9Ev+YjtfBPPJHYgCdSXl/UDaWRSRcWkwlV+gsg6viLWoYmWuE2nHbHpfcMMAtBFkH4KAZuyk4izacYguDqdv4+/QghvkUtaEn3eAtJW9TH4WP4XA55Gygm5wmquBOn3qWBgHNkAmu36J2TpSF3MzF6FrSsis9z1PZxZeLdW0ZOhOXd055KyNvzre3h4mctfrkT/iYS4+88H2lAMtl0IsoVz+KJffGteMrcsRPQCrj3ekRrLAfBks/qVBLIwvDN3QeLUgh3ARUPdrMM9L2qT9LWm02pfPhE75mK+KPUJIrf8J2P5reMqYVM+PQ1gDSOKJ2ckEHSn71Td+ijwxn3ederP7n/uchBlGExBuD+PO2xE2SQbcRTlgJUviQXGaqV0qvyQLu6HCSwLt2h2ILRH7DKjpblr7f+qirmwOrjmLG23sY8OyDrj/Ez7U/QhZ3GFjdnj534oEx7ERqQdWfSx5GpbqXKntm4NcOzfEzLLPweYaWxPL4qlSjW5uUrh2NceMON7npKS66T3eFWG5ATrs3NdJC7wcFKCm4lg+yFfPE1Hpi9gDSVakox0BaLpyAWHQMLP9E5an1a7P5+iDFH20jfS42xmoliwXGIpqzTt5jC4fBBjzGO2ah6Iz4NDnfeN6B8IWZrjQH/vQ0Uq9k5/M+Ixa7dcOEHGrYla+5f//ssvDoy2ryZWwD2EB8ecIk2sC7ZsD3ac2mtXadIcouzG6mFYhGmqgqK/dXgiOvu9dB8e3nGCoKcfHU+LiPe8EOEIz5xFxtsMJ9QMpZTqewbapBa4btVpA5htOrH0dD/zYKx47qUtRI8zjVBH+/3mnwQODv9qxGP21s4fJ+PWhPl9bolnwjxiKZotqvt1b9almOYft+7B6WK9iEdpftr6HR0T0TnY2H04RF/P6agE6sXBxXSHzw2TqCTraWXTkGq9kWeQfVqpW71OL7hXZAAZ/DuI50mr01y9X9ch2/OZDDvSblff5XHUQYEZfzW8Xs1fKxHi/LA0yzDtlcn4V9Cf6PFn0P1wdrpHIPD5SLVn/Ok22YbVxbwjHKWFUI07hieid7BEhnh4/SxeFxInUqNSPC6E2V3k70LHuveqSifC19O9ipw21blNgcuUdV8w5qKmwPmvF3d/2+2I+UINget5enl79yXRXmPMhfUBQ18uqrezlm+mdD093uG1QPyaE7Hba7kAe4PqirT1ZzM1T2bCdArS/pxuJtAVGody5yEeBBz2BynkG3JuvkO2kBZ1ag1D1l+T011hHafOYs2JoSbniCRkpj1do/UEueOHWtVpftg1EbJU7KmsDopwN+MgWWQKLAV5RG/aZSC5fqhU7TCUIdcM8/bRz8Purb83cKPV7stiEpQkbfvBY+zUYOlF0Jlm4BZ2tU9wVUie0D1EPoGKgUNhxAXzGft2FyYO0YB822lh4LyL/fU2PHxnJeSxOjU3gcO5BksW2B9uLyS20yKThjdGGN6PdS4h7qJFCyInpEChH4c7vu2IL2EVNSWBBxjNn8gLOWgCST7oHQWbKsN4jH80sdWLoF0TLjt3ar6uewXa9vfXHPaQgI1ZYedPDppdR0ltJP8T0Ddo7ICvpDbNxeb1ubqdzXQWNflfdPhWAx2GFxjwnIYWQGZ7Qu9+pGOQPnTTQ7FSjLtBNe5WMP9ifHGEgiOny4eHm7OcNsgFxWPh+z32kYMefgAHR9468FixminmNOjevN8Q84GA1KSoBsHlZTqfxyzVHAZ91ZegS6isBQNMppH4xn+PutQ+1/IUlWYEhXxLeeZbkP+Mz7oambownPXHIRL2JOdoX5P1FDQlvOsGWl0lkP8i2ikYos0T8Fz+xngXwtI8YrO/HjOCsyxJAD2F41o8RnHUY7o4/tbG/pk9ZHZMjgm3fFvNT71v63Xx18foS/YRRmqBvdzOBDdElZFlz39py4VxPVhg/P/z3gIQIwrhMdzYxA1r4FHxD57ek4wVga8U5GSE8hh3Zu4RJOKyoqg3r86EWxIzLDB+K4/2i6NBV8F+Ax4z1PoETBAJ1AlVZB6jP7XNWBoKOlvO2GE+EC5TfjtHwj0T7t/5OvQcdE6y4Ag2OWyFaq6jnn9jUa4R8K0bYl2sV4cQgSwdOiLOEjIq8OjO74aVThFNLyxYZUkMZUhm2clBaiQRLHWGYnAZ2CMFfILA8qt0zH0DH8+vAx82sW0o6AKL2zFHdvVsdm5IlpTt9b5MvQVP80gYHgKLIBuQZToPXAaMYvEdhfuwGIEh/T8uaPcagSaS2UK/rRlSq19ykdElEOO2vwz6F9I5sMVwTBojfba0PaUjShAcLI/k94Nr7HJWrV6VVr7JbhrO4dXLMJqKtVG/2kDzGpi0nAnNAg+WzQU81pZNN49r4b/CrzmyJZGWMRiXVSNti1gigFGEIzjSAF5rBzE0sLZk++qTAp9S9zTiV3EIN0Sf3Qu1AN1fohdIuBtUu86Xh3eKokF1wSiZx/CK6f5bEge6C/cb8phNf0jbC6NcUALRvqbHW76omo3jK5xWGy8P7djVZ3xLfOW3Nqplz8xbv2kfad3dRbst/usC0YY7bt+U1hEB5XUnFp+JfRb1EXoxzbbpRWJhJgJ2K9gwgumXSSkwBH/aW+XKTORIqGF+u0sGESxVhWIJFRizlht3ZL8P6rDyfLf5Nrou4VwyvTItGgGq+2UBPyckKmRzi8flRhOdfNsKsziCW2xClmUbOFh9hW+28OPcp3KrbtgJVBqCJNBZ8e00YvDAetADggCJup9bZGC/L8RAGcQJwoiyvL7YMJQmMabQM5lOIPd0b4jgKFxLwhT+3avv9lH7YnBwsl/OBivvHJu843U/VA96PtW49tr6aytOV4ZmR72Zi5WI12dFIWH9Yq7cg0N4YhDEClSRh95tZA5xgmmMiwM5BaI6V1IFngT7215XIDNVoCkde/eaRZF866KAUIYlnDsE+TUDh/PTMpmmNAr58lGCq86QNmQhcn1Po9L1pcPWlN0Vva7/fbCrR876QjPQ33ORyERD08OXBXBPnHHwlfkdFiG1tcPJwWzr8lvPA+xL68MXoJzj3J8+r730rwjxrB5K2MOMmPM/ibtBbUC7FLLZPzcWge4tY4Y8RpBmN3DnIY56sM905KNBdUInmccw1TRf57thtL0zlJuD5awcbkyxqJyqNs4mVvnwAvCKt/ORY2Z+TpL5h9cvg+54/BdAmGa/8mUwPMJgD/j+Ei+kCkXtHRJphXrw/LUYXnqGrDkHWcLdmGIo3GV9Vla2a+Ukgz+EmeVCuyHAPPIwKBVcOofi81gdy3q7/kILjHwNnlodkivB2N679jxmdiTbZ8qbbDEoOnXJz1OuHVB1bqHAo34spj1w0i7uSlAKOHgWJcBgCP2gc8fRzXbeE1fRSAd9lv/L2Qi3T0a8tJyKdInZhsvBTT5N2K9jsW4fjIxSFEXimQ1xfrncnFu4An4EaM8L5zFw2n3HIJa+ET7EcTKxN8iz3EJutUDeFxhp4J8a1mmQpe3sRiM8gGRkAseEELoJUsq8N2kn1/yyn8JcczrYysUh2Kc96f8YZ/lVphZ8KGfYtrHbsR4nPej/UErlxSlZl8rf2dRD9YtqMVpu2nYt12ECe8d6GIcKRMSZR7joZL4peGqGAq5VNWD3rJrHrNL8avI1y0lJlmqJY5qTSDHkFPnCeqNgWGnb6ftjvbeq22e68Zyf0HKtCFdilInjJWO61IhvedFWQJbaRz7LNam3rnC514L793kbro8qp73EggZVwC08Ikr1jsK0D9dSxDka4c3vuJQ/TXlq8zTpqWIJGoUUsI32nvk5QdKP8BtIZ3vdf2W/onVsdNmvr8G2xC6yPbNC8/8jHDcsFRbrnyWp3MAV5rnl/XnA0vyTAzyupDhfZFX+1D3HtoijGiy+Z/Z46Rr6vaMBC5cG7t6FZpsfiMBfNS959HENTysf993pOvLJI4YOSRnNPY28dpSu82N5K6GsgFHQXtQppg2gJXvOBLRZXNaRGM7rnoDFetAwjxxrJKroWIe6XkuVgTodHSkQFCWfvAQqkJOEnATtjF9tDHLnd5deJr4sFuB0Gk/gExD7QQOyFFvq+CDj2Fx3laMqgV+5U3bQ8BIsazuFpPKaVzZvyg0xtbQaPCdwjG30mjW+gi2Kv/r/RKnzXyNnETeyKVTYuLXamoRCXjanGl3fCzVA9f+uUBgNhGsGK0/CDdKCrIMlrPA/UxkyIxlHqC/aKMUH2R4cTnQ9TPxUe6/iHlARF62OKidCxSetQ6zntA7AjiW8GIAmoHQ+vzAp0vMVvBw/Ssmac6i5a26gaG49X0dcWFrA6cw8pcQQ5uF13jBQGpz2g8eY07BHfrLkUuySt20JMutvFuwlJ3kqQG/RhDaP2Qz9wlUlSOT7118D/SGJt/SimEcVqiUmU+bOO3GR/7XDQoht5prI7O4YtUlrqHV6omu2bimiCshep2GtTUElZ8tbTQr4QZ9pLPSWHYnZltnRiQrTKHfDrZh64fIadAbKECjqVdIEeLUdXRhgEYTmdN8+G11HArDnnThiBX4ymQNdgM530zJ4fcr8H0e2InxI3TdQlWzXIPbJGwidcpskKy6GgUtLaD6PVaw5DLgqVlhka07Jhqgv3CmRGBnoXTAte6bbeoOzqf7Jxf3VwoYIed3l+Cd62bv9/od7IQzHyEr0oUPdteDB753/imNt0pwBPvmQX/TGvMzywKtW0yIR0t8jb8j/GmMj123/B+a5uPowcdXR2Fu6qYeiHhK1u2PQJgWG0KF7UlAbXveSx/hZI3llBxYPfjLmMUM0g4CTQuFGAj6Rw6N3qyNLxUmgJ6VHC/OBQPmu36Ft0NjxrCh8cNC7x2KELFzQxq8Jk1BUOzYUZkcOCtii9qMbW2h6rrxs3W+iWAx+zrY7chzaNz64QMKtOSlbDbECqsTN70Xlugb9FuzkE5jpxqadx6JyqGSMW3DoAP8g2eIBMOSYiii/Z/6m04fdb9jlOyddjwqQHA1K0Ik7mRARqcIHWqSjttoJ+VrCqtRg0o+82l5UgVjnccXv6/rRjLD/3JOV4tSHpv9JCG9iwl6NLEjSxIIHx1JYj6Jd7peMrNfG/gxTYhhBvn5qLyUt1t9EEclMtKuGkXE/w4QoerCvvMQnnqYK4gTEMJNtVdIRoVCdH/n2ZbvC6kYpIEDajtBL6DdH7A2TSVTIJn32mwJL0N1+0ZDHxGhSe0pFIMgA0j/7x4Jnt53hCEoKCzcs0Br981YlPdVY2AiJEPEXV/9aMh3ZcX4b4Ny1XHFkiIMtwtCc8ysrUw9JICUchicN4BCHKbifzQANwi+ziRI/jUqGhumlxp7s31niXiEXpO3jXhb+o1MZdiB/86bIr4orPNnzg8pK8U67JVLTP/ARlRvGmKvkZ/nKN3wW5HhkAR/jAbHggbuQrqBbRHKtpaai3l1iPcaSAE53dfb2Tg5/janUq4j6/czvPnXautQbZojSMGomI4AJDgb4nl02II635VxSmEeIO13Vv4wyo1lKegRFwIupRhALlQYYvgXNbNMEIgknXOzvB1RApXu1SAkBNuNn8/iHiX+GH0z9OwAXYfNhW3HR774BU/dzvhESbCclDXEZeSxrruwB3HeL6SjtJnLrd0QfpbxPjdEANfRNZZlgu7xNr85x4No45QA2jB1fzimxSLM0FjZ4qX8I8Z2WXXG1QW4zDiFWBwgn48NA4iPS+M7KA9HmAaJa1+xf9jBCmOF6QQTf6C446le9s3BssRUtatMEMhknWOyfekkFVDq3WQGPXGcioEbeVQ68eZPwVyAy1sI0QlTyNmH77+/ybT1PHmTWyMMiQ2KEmSQfhZ/UpgUM1Ans5TZKjjJ1VmzRjjyESUaS3j3d2sy5xTQ9oI11w2ghcEjkCpK/6oAL9XxP5bwTW1mmzpnFzmnhfqYISZRs+6zYOLlB+Tq7rcQaz2wuATP3qg75/QudfnVoKRCntG1Ev3Vb3mosanPfeQTUJPVo8ZiZmhvAiXrF0gZ2/NX/qyx4iAXpOmqVzKZmO4Mqp7+hF/RO8w/aab6BQdK/GxdtMgwzVBwdKSOUbySMhoMJV2agsYIMBm10JEJrEQqW3L75HZoIiigrGLwK87EWx9GURDXXUhG+bF29hFAI8oU8GiFP6JWL9U8uOm8luGHT8bCf5L69ZnHGtzB3k98ylWBb4ZgW5gPBHKo+ZUw4WKictOPE+446bFmt1U3WzaAlkGXGinQE6r7eeQTG0ZLmunkckYwTHunvf0kFFD3XBikiiHN7U7DjBUtO2znxmgIVYf5LVYj6vres+y6QPyL0FipqvxnEueyw2AhPpyRS0rSUBImRpwhBSAk0xGiZUfUSehDJWOGR/rKXNGBiVcfXEttH/BtLq2PoRXx3fiUmKRxqbucKJ4mPTCdC7bHXn1tmeVMC7dv+Qf2a69B0+YLzvy0uHixg4cT3EM4T07TiyLGiOwQ+TeLW1LnW4WqhJWAKFU/ecsnl9sVp6ZFmP4k9+fW03mC9bFEgiHd34tHrND/cw6BXUCAMPbjkhBzKpurkNyyb1dpTXWTkLqfWnM1KxwGpXDRDO5biuiu+MMrVamnA0uLcO2Jjy47Vt2RQZfQcQ6jAHeOehCagXb9Bw9DYA2gYAqzwwKPa+DUhpYcf7QMGvW0gtzKsR4ohveEiURzUnB+9mROPVLez6fz19VC93LwTsGBjHwyeNS3x9NrtrKsNq48Y0PlHqYFbm2uXp19jvNTT+X0rYgJRR/mY5x0DQu2cefQvIOs99N7RZh8BtwbHCfU1jqrAkP572tnD308WE2phFzq//r2dciPMrEAtbjefHpIcF5MW3G4+3E2htV4hFOJthl11q8xJCdbJcVEBRtGjpuvxZW6f4Xg+tzBOwlxCpzAz39vEGumGt2w0yySsvBrGEFyaCGFDkwPy+PN51RVTqYmsOD+bLVVJbcBjKw+c8drH00vXkFlpsibnPne/ugSZp9OnRsw0ppqT/Q2iQVTYtYQ7IuS4IKttL4aqF6FLRt34Ay3IUWDCOFib38XXljrV7YBe1eh/UR2G7vhJytRRrhRjSV5Hy6YQ6/LTAbk+JdbFYxGQWTNwgldzBRUJrtzXNUgnO7reE9xhNJIH6ay6g2a3ICjy3+e4NWEiBkVhso5jQyE1lH/xeuv1rX7YQMvqtaHqI/iDhl34Mfy/0JP5jwkDfy6EMZ7zOlmPKz1g5XQdA9DO5jSueGPy6cO7rJoCTYJQ3leJX3+VJLD/fCqevJ14+agJIsPf+a8RDGJtjqYTKApEDc8ztIvtQLFtDdTQ8hg6Bx2/AnyZJjy6TLP45pMcH2zbuzLUdQVa5Izj39QjD2hzWCNNhT13hS4Zp6yW1+s/9ZzUeyaXbijNNDXmSEs6uraEWZffDMkXlNqXXIiHfJsB0xmNMIRop11BvYs75GNX+nE/S6gfnUGt0/+hXzq0Mksy//kGthWMkXkMA021QTlXsDnRlft6EJHH1WP86TEB0aHP27yFG5Nc/V+nI5Js9OiHw6OgjZBmgX/9yp1yXJB1z4uhqiuES9QxvHMdcgyYMBZq83uFjNu5D5H10DXzPu1lP0lZcaaZsYmkqKljQ5hl+ZNgFb/QrnB/8NlbhGNrdV4hwBdvwqOj0fJCHsDuN7Snr3iGHHeXA+s/KJg/8C6P5ZNE3JpIp3pI6AK2OetCbAH6NZlNFdfgufzKeFerZUNEIlePbohWQ+qAzW81H8p/pJdEKDbzie86i9N9IQoTbtJtTIhCIPzWzTiGEfJFRusT3/wu3EKBwRM4j15dzm7RNqhp+Dk9Yobr1mu6i/a2ytkWvdOBUUW5wHeRnLRcztA/wZiEb+/f2u/UP6imbSadZ77L8IrxBY5pfujGpafIwDiWxkgySZjP3GUFQnyceYx2DXZzlCwjjj3jtMbdVRAIjzC7e37E+0/C/aLnoXNoBb3FeXNCXn9skWGO0it/m3ubTh8i8EUGGC++qM1j8jSDuEFIDbn5iTZkSD1foZP16taFHhgVabuRdj0bfN5aQ6gaMybQB67SxORiZABwfBPTge3I+Eo2+8Z3otyBSKAl/b9aIWTaHOAx6EFWYM66sdQ1XFFVsqv366PmWX7GChTUePKkcyYRLI0W4wgVuGdjNp+kVltbCSs1+N+rXsnkZrWwGVQsnJQxw9WYyvFVH5X/1iFflVLQ65L0aXJ30OHWCf2kYnvzNfEu+OWnqLBgBtOZ+wf0ALpfahd/mByE2HDsGds1evWRgG/jzGOc1XgDS58GxCwtal1sbdSrA583yeIYZqoPPcxOi3FmMNJapFsnKJIbbUeLi/R1MjxBn8dt6FEa20e4JckFv/wN0Z7HYAZGsSEChE9KtITFf9CoRUjyBj4i7yTw2h59ul46n/vWxfET2lBeodzpFEHEy4l7gg0rYyJq6ClL2iKBOllz16H83vjcuoAtbn1HWKU7r5aVl5UtFpcXb02UFYS6WC0HIIjXqLo9pimQPWSXLJqVZEjUHPJ/YP2eYs/YCv0wyAG4i9r29DzoFWDGrPgngIN7f+XxWB1WuyTcEJBo5WTPuK73T4yXHPi7C3j0Z4zsOm8FiE+XhJZxOOcAFbfmDF8Pv8845Nnu23gu5+I6+Z0q3b0dO/6bESHehPlJQ05wVrGoiUwxPND45iY7pwMMk5Y7JqazdhZ/O+j5S39StXWXpVlU+rsWNPoP2Y1qje4l4p6JnraEefhCvhLzU0aN7CBj5l4FoWDfGMzBO/ag3A4BYW+izj5laEsJ2HWqwCbRHFLrpI4uWEwC3isFl457VnUmaXm/qyE2If4EgNXFkdDdN/9TvfIju/yH5/cNaAC0KcNJyKJZBYRfgVl/Bmbj8s5h6U9rWE0LGPT5ojPEQjPPREd0kC4d1FtjpWm05DqMhqkk07QRLS5J1h9Si4MZ1pF7GUHIAjxjmw3iBXQFy1ScBxCggxunYgByCzgrZssUa7JFuWpURbUtkQ1vNzedibAxMBiQaEjfLQM+elhIY8mIEweO3NlWtmEu8FSBdIVSZXDVgkrpsaGIF3ujvMNOippFLG2x/DSzJC2IlRppJJyqatkySUYQOVJiAzF1OwtI8SznNkuhPHBomlxhMhK4njVUzYkdh+OZndny44hLJvjqkOEC+RVUV1wdbItRBrJEdvP9FTDKUeUa01RY2U0c3Y3kyudyroyMZbpsAztu0M3VNRAWifZEySpCWE70I8jJax2NH7VfbAUbgP2/y52drmwTjg8ArAww+ioTlbGL0J07lE6XCYcEku5eJKVlNtZdzuhBmonF9JfUwRlcb2WHxNSGSxRMAAAA";function vd(i){let t=7,e=()=>(t=t*16807%2147483647)/2147483647;function n(k,X,U){let w=document.createElement("canvas");w.width=k,w.height=X,U(w.getContext("2d"),k,X);let I=new fi(w);return I.colorSpace=He,I.anisotropy=8,I}function s(k,X){return n(512,512,(U,w,I)=>{U.fillStyle=k,U.fillRect(0,0,w,I);for(let R=0;R<260;R++){let O=e()*I,F=2+e()*9,q=.004+e()*.012,P=e()*6;U.strokeStyle=e()<.7?X:"rgba(190,110,60,.14)",U.lineWidth=.5+e()*2.2,U.beginPath();for(let L=0;L<=w;L+=8)U.lineTo(L,O+Math.sin(L*q+P)*F);U.stroke()}})}let r=s("#4a1c0e","rgba(20,4,0,.45)"),o=new qe({map:r,roughness:.38,clearcoat:.6,clearcoatRoughness:.25}),a=new qe({color:7211784,roughness:.32,clearcoat:.8,clearcoatRoughness:.2}),l=new vn({color:14724424,metalness:1,roughness:.3}),c=new vn({color:9067044,metalness:.95,roughness:.34}),h=(k,X=.6,U={})=>new vn(Object.assign({color:k,roughness:X},U)),d=new qe({color:15855592,roughness:.12,clearcoat:1});function u(k,X,U=0,w=0,I=0,R=i){let O=new ie(k,X);return O.position.set(U,w,I),O.castShadow=O.receiveShadow=!0,R.add(O),O}let f=(k,X,U,w=.02)=>new _r(k,X,U,3,Math.min(w,k/2.1,X/2.1,U/2.1)),p=(k,X=48)=>new ds(k.map(U=>new dt(U[0],U[1])),X),x=k=>new tn(k,24,18),m=(k,X,U,w=24)=>new Xe(k,X,U,w),_=(k,X,U,w,I,R,O)=>{let F=u(new Ue(k,X,10,48),U,w,I,R,O);return F.rotation.x=Math.PI/2,F},M=(k=0,X=0,U=0)=>{let w=new de;return w.position.set(k,X,U),i.add(w),w};function b(k,X,U,w=.1){let I=M();u(f(k,X,.09),l,0,0,0,I);let R=u(new Qe(k-.07,X-.07),new vn({map:U,roughness:.55,metalness:.15,emissive:16777215,emissiveMap:U,emissiveIntensity:w,envMapIntensity:.4}),0,0,.047,I);return R.castShadow=!1,I}function S(){let k=M(0,3.6,-1.17);u(f(3.12,.96,.07,.03),l,0,0,-.04,k),k.add(nn(3.04,.88,(w,I,R,O)=>{Rn(w,0,0,I,R,R*.19),w.strokeStyle=Je(200),w.lineWidth=5,w.strokeRect(R*.23,R*.23,I-R*.46,R*.54),["\u5149","\u6D41","\u5FB7"].forEach((F,q)=>Qn(w,F,I/2+(q-1)*R*.66,R*.51,R*.49));for(let F of[-1,1]){let q=I/2+F*R*1.3;$n(w,q,R/2,R*.12),bs(w,q,R*.34,R*.09,F,R*.035,200,1.5),bs(w,q,R*.66,R*.09,-F,R*.035,200,-1.5)}},{depth:.085}));let X=nn(2.2,.55,(w,I,R)=>{let O=I/2,F=R*.62,q=R*.25;for(let P=-6;P<=6;P++){let L=-Math.PI/2+P*.29;xr(w,O+Math.cos(L)*q*.9,F+Math.sin(L)*q*.9,L,R*(P%2?.24:.34),R*.05,200)}w.fillStyle=Je(230),w.beginPath(),w.arc(O,F,q,0,7),w.fill(),bs(w,O,F,q*.72,1,q*.16,110);for(let P of[-1,1])dn(w,O+P*q*1.3,R*.8,O+P*I*.47,R*.88,R*.11,5),bs(w,O+P*q*1.9,R*.6,R*.17,P,R*.07,220,2)},{cut:(w,I,R)=>{w.moveTo(0,R),w.quadraticCurveTo(I*.28,R*.55,I*.38,R*.2),w.quadraticCurveTo(I/2,-R*.2,I*.62,R*.2),w.quadraticCurveTo(I*.72,R*.55,I,R)},depth:.07});X.position.set(0,4.34,-1.17),i.add(X),[["\u7956\u529F\u5B97\u5FB7\u5343\u5E74\u76DB",1.93],["\u5B50\u5B5D\u5B6B\u8CE2\u842C\u4EE3\u69AE",-1.93]].forEach(([w,I])=>{let R=M(I,2.45,-1.02);u(f(.56,3.1,.07,.03),l,0,0,-.04,R),R.add(nn(.5,3.04,(O,F,q)=>{Rn(O,0,0,F,q,F*.17),[...w].forEach((P,L)=>{let V=q*.1+L*q*.8/6;Qn(O,P,F/2,V,F*.52)})},{depth:.07}))});let U=nn(3.3,1,(w,I,R,O)=>{w.strokeStyle=Je(230),w.lineWidth=12,w.strokeRect(4,4,I-8,R*.1),Lh(w,8,R*.165,I-8,R*.165,R*.025),dn(w,20,R*.31,I-20,R*.31,R*.09,14),$n(w,I/2,R*.37,R*.15);for(let F of[-1,1]){let q=I/2+F*I*.445;dn(w,q,R*.36,q,R*.96,R*.085,4),$n(w,q,R*.37,R*.1),dn(w,q-F*I*.04,R*.45,I/2+F*I*.14,R*.36,R*.05,8)}},{depth:.06,cut:(w,I,R)=>{w.moveTo(0,0),w.lineTo(I,0),w.lineTo(I,R),w.lineTo(I*.9,R),w.bezierCurveTo(I*.91,R*.55,I*.8,R*.6,I*.72,R*.44),w.bezierCurveTo(I*.66,R*.58,I*.56,R*.38,I*.5,R*.56),w.bezierCurveTo(I*.44,R*.38,I*.34,R*.58,I*.28,R*.44),w.bezierCurveTo(I*.2,R*.6,I*.09,R*.55,I*.1,R),w.lineTo(0,R),w.closePath()}});U.position.set(0,2.5,-1.07),i.add(U)}function C(k,X,U,w,I){u(f(k,.11,X,.03),o,0,U-.055,I),u(f(k-.06,.03,.03),l,0,U-.115,I+X/2-.02);let R=k-.3,O=nn(R,.4,(q,P,L)=>{Rn(q,0,0,P,L,L*.2);for(let V of[-1,1])dn(q,P/2+V*L*.45,L/2,P/2+V*(P/2-L*.4),L/2,L*.14,6);q.fillStyle="#000",q.beginPath(),q.arc(P/2,L/2,L*.34,0,7),q.fill(),q.strokeStyle=Je(230),q.lineWidth=L*.04,q.stroke(),q.fillStyle=Je(255),q.font=L*.46+"px Tho, serif",q.textAlign="center",q.textBaseline="middle",q.fillText("\u58FD",P/2,L/2)},{depth:.045});O.position.set(0,U-.33,I+X/2-.09),i.add(O);let F=U-.1-w;for(let q of[-1,1])for(let P of[-1,1]){let L=q*(k/2-.14),V=I+P*(X/2-.13);u(f(.17,F,.17,.05),o,L,w+F/2,V);for(let $ of[U-.56,w+.3])u(f(.2,.05,.2,.02),l,L,$,V);u(f(.26,.13,.26,.06),l,L,w+.065,V)}}C(3.9,1.5,0,-1.9,-.45),C(3,.95,-.82,-1.9,.9),S();function g(k,X,U,w){let I=new xn;return I.moveTo(0,0),I.quadraticCurveTo(X,k*.45,0,k),I.quadraticCurveTo(-X,k*.45,0,0),u(new ps(I,12),U,0,0,0,w)}let v=n(512,512,(k,X,U)=>{k.fillStyle="#c8913c",k.fillRect(0,0,X,U);for(let w=0;w<1400;w++)k.fillStyle=e()<.5?"rgba(90,50,10,.07)":"rgba(255,225,150,.06)",k.beginPath(),k.arc(e()*X,e()*U,1+e()*7,0,7),k.fill()}),N=n(1024,256,(k,X,U)=>{k.fillStyle="#666",k.fillRect(0,0,X,U),k.lineCap="round";for(let w of[U*.18,U*.82])Lh(k,0,w,X,w,7);for(let w=0;w<6;w++){let I=(w+.5)*(X/6);$n(k,I,U/2,U*.2),bs(k,I+X/12,U/2,U*.16,w%2?1:-1,12,220)}});N.colorSpace=Jn,N.wrapS=ki;let E=new qe({map:v,metalness:1,roughness:.24,clearcoat:.5,clearcoatRoughness:.15,envMapIntensity:1.7}),W=E.clone();W.bumpMap=N,W.bumpScale=6;let Y=(k,X,U,w,I,R=40)=>{let O=new Xn(k.map(V=>new B(...V))),F=new Un(O,R,1,14),q=F.attributes.position,P=new B,L=new B;for(let V=0;V<=R;V++){O.getPointAt(V/R,L);let $=X+(U-X)*(V/R);for(let H=0;H<=14;H++){let lt=V*15+H;P.fromBufferAttribute(q,lt).sub(L).multiplyScalar($).add(L),q.setXYZ(lt,P.x,P.y,P.z)}}return u(F,w,0,0,0,I)};{let k=M(0,0,-.45);u(f(.62,.06,.4),o,0,.03,0,k),u(f(.54,.05,.34),l,0,.085,0,k);for(let X=0;X<3;X++){let U=X*Math.PI*2/3+Math.PI/2,w=Math.cos(U),I=Math.sin(U);Y([[w*.15,.36,I*.15],[w*.22,.27,I*.22],[w*.17,.17,I*.17],[w*.21,.12,I*.21]],.055,.028,E,k,20),u(x(.045),E,w*.19,.3,I*.19,k)}u(p([[0,.26],[.15,.27],[.25,.34],[.29,.44],[.26,.53],[.2,.58],[.2,.62],[.255,.65],[.26,.68],[.22,.69]],96),W,0,0,0,k);for(let X of[.34,.58,.66])_(X===.34?.25:X===.58?.205:.262,.012,l,0,X,0,k);u(p([[.23,.68],[.2,.74],[.13,.81],[.06,.85],[.06,.88],[0,.88]],96),W,0,0,0,k);for(let X of[-1,1])Y([[X*.24,.54,0],[X*.37,.6,0],[X*.39,.73,0],[X*.3,.79,0],[X*.26,.69,0]],.036,.022,E,k),u(x(.03),E,X*.39,.73,0,k);u(x(.065),E,0,.93,-.01,k).scale.set(1,.85,1.25),u(x(.048),E,0,1,.07,k),u(x(.026),E,0,.985,.115,k);for(let X of[-1,1])u(new $e(.016,.05,10),E,X*.03,1.052,.06,k).rotation.z=-X*.5,Y([[X*.04,.93,.05],[X*.05,.875,.09]],.022,.018,E,k,8);Y([[0,.94,-.08],[0,1.02,-.13],[0,1.08,-.08]],.028,.008,E,k,16)}for(let k of[-1,1]){let X=M(k*.82,0,-.3);X.scale.set(k<0?1:-1,1,1),u(f(.42,.05,.28),o,0,.025,0,X),u(new tn(.15,40,20,0,Math.PI*2,0,Math.PI/2),W,-.01,.07,0,X).scale.set(1.15,.6,.85),_(.15,.014,E,-.01,.07,0,X).scale.set(1.15,.85,1),Y([[.13,.085,0],[.2,.1,0],[.235,.15,0]],.032,.026,E,X,12),u(x(.035),E,.245,.16,0,X).scale.set(1.3,.9,1);for(let[U,w]of[[.1,.11],[-.1,.11],[.1,-.11],[-.1,-.11]])u(x(.035),E,U,.07,w,X).scale.y=.6;for(let U of[-.045,.045]){Y([[.02,.15,U],[-.035,.37,U],[0,.6,U]],.015,.022,E,X,16);for(let w of[-.04,0,.04])Y([[.02,.165,U],[.085,.15,U+w]],.01,.004,E,X,6)}u(x(.13),W,-.03,.66,0,X).scale.set(1.25,.82,.8);for(let U of[-1,1])for(let w=0;w<6;w++){let I=g(.3-w*.018,.05,E,X);I.position.set(.03-w*.012,.73-w*.028,U*(.095+w*.004)),I.rotation.z=1.85+w*.1,I.rotation.y=U*.12}for(let U=-2;U<=2;U++)Y([[-.14,.66,U*.02],[-.27,.62,U*.04],[-.34,.5+Math.abs(U)*.02,U*.055]],.022,.004,E,X,16);Y([[.06,.69,0],[.18,.8,0],[.11,.93,0],[.07,1.05,0],[.12,1.13,0]],.052,.022,E,X,48),u(x(.037),E,.13,1.14,0,X).scale.x=1.3,Y([[.16,1.138,0],[.3,1.1,0]],.017,.003,E,X,10);for(let U of[-.028,.028])u(x(.008),h(1707269,.2),.145,1.15,U,X);Y([[.11,1.175,0],[.06,1.2,0],[.01,1.18,0]],.009,.003,E,X,10);for(let U=0;U<5;U++){let w=new de;w.position.set(.3,1.09,0),w.rotation.y=U*1.26,X.add(w),g(.085,.035,E,w).rotation.x=.5}u(x(.018),l,.3,1.11,0,X)}for(let k of[-1.5,1.5]){let X=M(k,0,-.66);u(p([[0,0],[.13,0],[.135,.04],[.085,.08],[.082,.5],[.115,.58],[.12,.6],[.095,.6],[.075,.52]],64),W,0,0,0,X);for(let U of[.09,.3,.48])_(.087,.009,l,0,U,0,X);for(let U=0;U<9;U++){let w=U*2.4,I=.015+U%3*.018;u(m(.005,.005,.45,6),h(9198124,.9),Math.cos(w)*I,.68,Math.sin(w)*I,X).rotation.set(Math.sin(w)*I*1.4,0,-Math.cos(w)*I*1.4)}}let z=new B(0,0,.02);{let k=M(z.x,0,z.z),X=n(1024,256,(U,w,I)=>{U.fillStyle="#eef0ec",U.fillRect(0,0,w,I),U.strokeStyle=U.fillStyle="#1d3f8c",U.lineWidth=9;for(let R of[30,226])U.beginPath(),U.moveTo(0,R),U.lineTo(w,R),U.stroke();U.font="bold 120px "+_d,U.textAlign="center",U.textBaseline="middle";for(let R=0;R<4;R++)U.fillText(R%2?"\u798F":"\u58FD",R*256+128,132),U.lineWidth=6});u(p([[0,0],[.15,0],[.17,.04],[.25,.13],[.26,.22],[.23,.3],[.25,.33],[.215,.33],[.2,.29],[0,.29]],64),new qe({map:X,roughness:.14,clearcoat:1}),0,0,0,k),k.children[0].rotation.y=-Math.PI/4,u(m(.2,.2,.02,48),h(9274745,1),0,.29,0,k)}let K=[],j=n(64,128,k=>{let X=k.createRadialGradient(32,86,2,32,76,52);X.addColorStop(0,"rgba(255,255,230,1)"),X.addColorStop(.3,"rgba(255,200,80,.95)"),X.addColorStop(.65,"rgba(255,110,20,.45)"),X.addColorStop(1,"rgba(255,80,0,0)"),k.fillStyle=X,k.beginPath(),k.moveTo(32,4),k.bezierCurveTo(44,46,62,70,56,96),k.bezierCurveTo(48,128,16,128,8,96),k.bezierCurveTo(2,70,20,46,32,4),k.fill()});for(let k of[-1.2,1.2]){let X=M(k,0,-.18);u(p([[0,0],[.18,0],[.185,.03],[.15,.06],[.16,.09],[.07,.14],[.035,.22],[.055,.27],[.095,.33],[.09,.38],[.04,.44],[.03,.52],[.05,.56],[.03,.6],[.035,.66],[.13,.71],[.135,.735],[.11,.735],[0,.72]],80),E,0,0,0,X);for(let[I,R]of[[.165,.05],[.095,.355],[.133,.728]])_(I,.01,l,0,R,0,X);u(m(.056,.06,.46,32),h(11735564,.35,{emissive:2753024}),0,.96,0,X),u(m(.004,.004,.04,6),h(2236962,1),0,1.21,0,X);let U=new Ci(new ui({map:j,blending:_s,depthWrite:!1,color:16763024}));U.center.set(.5,.15),U.position.set(0,1.21,0),U.scale.set(.1,.22,1),X.add(U);let w=new Pi(16752704,1.6,5,1.8);w.position.set(0,1.35,.2),X.add(w),K.push({f:U,l:w,p:k})}let nt={},Q=(k,X)=>{let U=new de;X(U),U.visible=!1,i.add(U),nt[k]={g:U,t:0}},ot=h(3107626,.55,{side:ye});Q("hoa",k=>{u(p([[0,0],[.11,0],[.16,.12],[.17,.24],[.07,.4],[.065,.5],[.11,.55],[.085,.55],[0,.5]]),d,-1.66,0,-.1,k);let w=h(15899572,.5,{side:ye}),I=h(16773870,.5,{side:ye});[[0,1.3,0],[-.22,1.08,.06],[.2,1.12,.03],[-.06,.96,.17],[.14,.9,.16]].forEach(([R,O,F],q)=>{u(new Un(new Wi(new B(-1.66,.45,-.1),new B(-1.66+R*.2,.8,-.1+F*.3),new B(-1.66+R,O,-.1+F)),16,.011,6),ot,0,0,0,k);let P=new de;P.position.set(-1.66+R,O,-.1+F),P.rotation.x=.35,k.add(P);for(let L=0;L<2;L++)for(let V=0;V<8;V++){let $=new de;$.rotation.y=V/8*Math.PI*2+L*.4,P.add($);let H=g(.15-L*.03,.07,q%3===2?I:w,$);H.rotation.x=1.05-L*.6}u(x(.028),h(15254842,.6),0,.02,0,P)});for(let R=0;R<6;R++){let O=new de;O.position.set(-1.66,.55,-.1),O.rotation.y=R*1.1,k.add(O),g(.36,.13,ot,O).rotation.x=.9+R%2*.35}});function st(k,X,U,w,I){u(p([[0,0],[w*.5,0],[w*.3,.05],[w*.25,.13],[w,.17],[w*1.05,.2],[w*.95,.2],[0,.18]]),c,k,X,U,I)}Q("qua",k=>{st(1.64,0,-.1,.3,k),u(x(.15),h(11122746,.55),1.64,.34,-.1-.04,k);for(let w=0;w<5;w++){let I=new Wi(new B(-.2,.08,0),new B(0,-.05,0),new B(.2,.1,0)),R=u(new Un(I,16,.036,10),h(14267946,.45),1.64+(w-2)*.012,.23,-.1+.08+w*.04,k);R.rotation.y=(w-2)*.09}[[-.17,.27,.07,15235343],[.18,.27,.06,15235343],[.1,.42,.03,12788250],[-.11,.42,.02,14239772]].forEach(([w,I,R,O])=>u(x(.08),h(O,.45),1.64+w,I,-.1+R,k))}),Q("tra",k=>{u(f(.62,.035,.24),a,-.62,.018,.14,k);for(let X of[-1,0,1]){let U=-.62+X*.19;u(p([[0,0],[.04,0],[.07,.1],[.062,.1],[.038,.015],[0,.015]]),d,U,.035,.14,k),u(m(.058,.058,.004),h(X?9071134:12572902,.05),U,.115,.14,k)}}),Q("ruou",k=>{u(p([[0,0],[.09,0],[.13,.08],[.13,.18],[.04,.31],[.033,.42],[.05,.45],[0,.45]]),d,.95,0,.1,k),_(.128,.008,l,.95,.13,.1,k),u(x(.038),a,.95,.47,.1,k),u(f(.5,.035,.2),a,.52,.018,.17,k);for(let X of[-1,0,1])u(p([[0,0],[.028,0],[.05,.075],[.043,.075],[.025,.012],[0,.012]]),d,.52+X*.15,.035,.17,k)});let at=-.82;Q("banh",k=>{let X=h(3495711,.7),U=h(14272906,.8);[[0,0],[0,.13]].forEach(([,w],I)=>{let R=new de;R.position.set(-1.1,at+.065+w,.82),R.rotation.y=I*.3,k.add(R),u(f(.38,.125,.38,.025),X,0,0,0,R);for(let O of[-.09,.09])u(f(.014,.135,.39),U,O,0,0,R),u(f(.39,.135,.014),U,0,0,O,R)}),st(-.62,at,1.14,.17,k),[[0,.24,0],[-.07,.23,.04],[.07,.23,.04],[0,.23,-.07],[0,.31,0]].forEach(([w,I,R],O)=>u(m(.055,.06,.055),h(O%2?13212245:14200938,.65),-.62+w,at+I,1.14+R,k))}),Q("co",k=>{u(m(.6,.57,.035,64),c,.05,at+.018,.88,k),_(.59,.016,l,.05,at+.04,.88,k);let X=(U,w,I,R)=>{u(p([[0,0],[I*.6,0],[I,.05],[I*.93,.055],[I*.55,.018],[0,.018]]),d,U,at+.035,w,k),R(U,at+.06,w)};X(-.2,.74,.21,(U,w,I)=>{let R=u(x(.14),h(12595228,.75),U,w-.01,I,k);R.scale.y=.62;for(let O=0;O<90;O++){let F=e()*6.28,q=Math.sqrt(e())*.13;u(x(.011),h(13910826,.6),U+Math.cos(F)*q,w-.01+.087*Math.sqrt(Math.max(0,1-(q/.14)**2)),I+Math.sin(F)*q,k).castShadow=!1}}),X(.26,.86,.27,(U,w,I)=>{let R=new qe({color:13208108,roughness:.42,clearcoat:.5}),O=(F,q,P,L,V,$,H)=>{let lt=u(x(F),R,U+V,w+$,I+H,k);return lt.scale.set(q,P,L),lt};O(.12,1.3,.8,.95,.02,.08,0),O(.06,1,.9,.9,.16,.1,0);for(let F of[-1,1])O(.075,1.35,.6,.3,.03,.13,F*.1).rotation.z=.45;u(new Un(new Xn([new B(U-.08,w+.1,I),new B(U-.155,w+.16,I),new B(U-.165,w+.215,I)]),14,.028,10),R,0,0,0,k),O(.034,1.15,1,.85,-.172,.222,0),u(new $e(.01,.035,8),R,U-.218,w+.216,I,k).rotation.z=Math.PI/2+.15,u(x(.022),h(10292504,.7),U-.232,w+.206,I,k),u(x(.016),h(10295826,.7),U-.17,w+.257,I,k).scale.set(1.5,.8,.4)}),X(-.28,1.08,.13,(U,w,I)=>{for(let R=0;R<6;R++)u(m(.028,.028,.1),h(13209469,.6),U+(R%3-1)*.06,w+(R>2?.045:0),I,k).rotation.x=Math.PI/2}),X(.18,1.14,.12,(U,w,I)=>{u(x(.075),h(7311156,.7),U,w-.01,I,k).scale.y=.5})}),Q("trau",k=>{st(.98,at,1.16,.2,k);for(let X=0;X<7;X++){let U=new de;U.position.set(.96,at+.205+X*.004,1.16),U.rotation.y=X*.9,k.add(U),g(.18,.11,h(4160812,.5,{side:ye}),U).rotation.x=Math.PI/2-.08}for(let[X,U]of[[0,0],[.07,.04],[-.04,.07]])u(x(.038),h(7114543,.4),.98+X,at+.27,1.14+U,k).scale.y=1.35}),Q("ma",k=>{let X=h(15318335,.75);for(let U=0;U<9;U++){let w=u(f(.3,.018,.22,.004),X,1.24+(e()-.5)*.02,at+.01+U*.02,.74,k);w.rotation.y=(e()-.5)*.15}u(f(.11,.004,.11),h(11735564,.5),1.24,at+.19,.74,k)});for(let k in nt)nt[k].g.visible=!0;return u(f(2.3,.84,.5),o,0,.42,-.98),u(f(2.32,.03,.52),l,0,.83,-.98),{flames:K}}function yd({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,inst:l,wood:c,lacq:h,gold:d,bronze:u,M:f,V3:p}){let x=new qe({color:13144380,metalness:1,roughness:.25,clearcoat:.5,envMapIntensity:1.6}),m=U=>f({color:U,roughness:.55,side:ye}),_=m(10687502),M=m(14263580),b=f({color:14205850,roughness:.7}),S=(U,w,I,R=0)=>{let O=new de;return O.position.set(U,w,I),O.rotation.y=R,i.add(O),O},C=(U,w,I,R,O,F,q,P=!0)=>{let L=t(new Ue(U,w,Wt?6:10,Wt?20:40),I,R,O,F,q);return P&&(L.rotation.x=Math.PI/2),L},y=f({color:16756800,emissive:16747040,emissiveIntensity:7}),g=(U,w,I,R,O=9,F=!1)=>{if(Wt&&!F)return;let q=new Pi(16754768,R,O,1.7);q.position.set(U,w,I),i.add(q)};function v(U,w,I,R,O,F,q=i){e(R,.1,O,c,U,w+F,I,q),e(R-.05,.03,O-.02,d,U,w+F-.07,I,q);let P=nn(R-.2,.42,(L,V,$)=>{Rn(L,0,0,V,$,$*.2),dn(L,$*.3,$/2,V/2-$*.35,$/2,$*.14,4),dn(L,V/2+$*.35,$/2,V-$*.3,$/2,$*.14,4),$n(L,V/2,$/2,$*.3)},{depth:.04});P.position.set(U,w+F-.31,I+O/2-.08),q.add(P);for(let L of[-1,1])for(let V of[-1,1])e(.13,F-.05,.13,c,U+L*(R/2-.1),w+(F-.05)/2,I+V*(O/2-.1),q),e(.18,.1,.18,d,U+L*(R/2-.1),w+.05,I+V*(O/2-.1),q)}function N(U,w,I,R=1){let O=new qe({color:15659244,roughness:.12,clearcoat:1}),F=f({color:1916812,roughness:.2});t(s([[0,0],[.15,0],[.25,.13],[.23,.3],[.25,.33],[.21,.33],[.2,.29],[0,.29]]),O,U,w,I).scale.setScalar(R);for(let[q,P]of[[.2,.07],[.248,.24]])C(q*R,.008*R,F,U,w+P*R,I);for(let q=-3;q<=3;q++)t(n(.006,.006,.4,6),h,U+q*.025*R,w+.46*R,I-Math.abs(q)*.008),t(r(.011),y,U+q*.025*R,w+.46*R+.2,I-Math.abs(q)*.008)}function E(U,w,I,R=1){t(s([[0,0],[.15,0],[.12,.05],[.04,.14],[.08,.24],[.03,.36],[.035,.52],[.11,.58],[0,.57]]),x,U,w,I).scale.setScalar(R),t(n(.045,.048,.32,16),h,U,w+.73*R,I).scale.setScalar(R),t(r(.028),y,U,w+.93*R,I).scale.set(R,R*2,R)}function W(U,w,I,R=1){let O=S(U,w,I);O.scale.setScalar(R);for(let F=0;F<3;F++){let q=F*Math.PI*2/3+Math.PI/2,P=Math.cos(q),L=Math.sin(q);o([[P*.15,.25,L*.15],[P*.21,.14,L*.21],[P*.16,.02,L*.16]],.055,.03,x,O,12,8)}t(s([[0,.16],[.16,.17],[.28,.3],[.26,.42],[.19,.48],[.25,.54],[.2,.58],[.12,.7],[.04,.76],[0,.76]],64),x,0,0,0,O),C(.27,.012,d,0,.36,0,O);for(let F of[-1,1])o([[F*.24,.42,0],[F*.37,.48,0],[F*.37,.64,0],[F*.25,.6,0]],.034,.022,x,O,20,8);t(r(.07),x,0,.83,0,O)}function Y(U,w,I,R,O){let F=S(U,w,I);F.scale.set(O*R,R,R),t(new tn(.24,32,16,0,Math.PI*2,0,Math.PI/2),u,0,.05,0,F).scale.set(1.2,.7,.9),C(.24,.022,x,0,.05,0,F).scale.set(1.2,.9,1),o([[.22,.08,0],[.34,.1,0],[.4,.18,0]],.05,.04,x,F,10,8),t(r(.055),x,.42,.2,0,F).scale.x=1.3;for(let q of[-1,1])o([[.02,.2,q*.05],[-.05,.42,q*.05],[0,.66,q*.05]],.018,.026,x,F,12,8);t(r(.14),x,-.03,.72,0,F).scale.set(1.25,.82,.8);for(let q of[-1,1])for(let P=0;P<5;P++)o([[.06-P*.02,.8-P*.04,q*.1],[-.15,.76-P*.05,q*.14],[-.33,.62-P*.04,q*.1]],.024,.004,x,F,10,6);o([[.06,.75,0],[.2,.86,0],[.12,1,0],[.08,1.14,0],[.13,1.22,0]],.055,.024,x,F,32,10),t(r(.04),x,.14,1.23,0,F).scale.x=1.3,o([[.17,1.23,0],[.33,1.19,0]],.018,.003,x,F,8,6),t(r(.035),d,.34,1.19,0,F)}function z(U,w,I,R,O,F){t(a(O+.1,F+.1,.08),d,w,I,R-.03);let q=nn(O,F,(P,L,V)=>{Rn(P,0,0,L,V,V*.17),[...U].reverse().forEach(($,H,lt)=>Qn(P,$,L/2+(H-(lt.length-1)/2)*V*.72,V*.52,V*.5))},{depth:.06});q.position.set(w,I,R+.02),i.add(q)}function K(U,w,I,R,O,F){t(a(O+.07,F+.07,.07),d,w,I,R-.03);let q=nn(O,F,(P,L,V)=>{Rn(P,0,0,L,V,L*.15),[...U].forEach(($,H)=>Qn(P,$,L/2,V*.1+H*V*.8/(U.length-1),L*.54))},{depth:.045});q.position.set(w,I,R+.02),i.add(q)}function j(U,w,I){o([[U,w+.75,I],[U,w+.3,I]],.008,.008,c,i,2,5);let R=S(U,w,I);t(r(.24),f({color:12851215,emissive:11016712,emissiveIntensity:.9,roughness:.5}),0,0,0,R).scale.y=.85;for(let O of[-1,1])t(n(.1,.1,.05,20),d,0,O*.21,0,R);for(let O=-3;O<=3;O++)t(n(.005,.005,.22,4),M,O*.018,-.34,0,R)}{v(0,.67,-.6,2.2,.8,1.05),N(0,.67+1.1,-.45,.9),W(0,.67+1.1,-.8,.55);for(let P of[-1,1])E(P*.82,.67+1.1,-.6,.8),Y(P*1.6,.67,-.5,1.25,-P);t(s([[0,0],[.12,0],[.07,.1],[.2,.14],[0,.13]]),x,.52,.67+1.1,-.5);for(let P=0;P<9;P++)t(r(.065),f({color:[15235343,14267946,8824878,12788250][P%4],roughness:.45}),.52+Math.cos(P*.8)*(P<6?.11:.04),.67+1.27+(P<6?0:.09),-.5+Math.sin(P*.8)*(P<6?.1:.04));t(s([[0,0],[.07,0],[.11,.12],[.05,.28],[.08,.36],[0,.34]]),new qe({color:15659244,roughness:.12,clearcoat:1}),-.52,.67+1.1,-.5);for(let P=0;P<9;P++){let L=(Lt()-.5)*.34,V=.5+Lt()*.3;o([[-.52,.67+1.4,-.5],[-.52+L,.67+1.1+V,-.5]],.007,.007,f({color:4155942}),i,3,5),t(r(.05),f({color:P%3?15899572:16773870,roughness:.5}),-.52+L,.67+1.1+V,-.5).scale.y=1.3}let w=f({color:13215850,roughness:.9});for(let P of[-1,1])for(let L of[.7,3]){let V=P*7.2;for(let $=-1;$<=1;$++)e(.72,.13,1.6,c,V+$*.735,.67+.55,L);e(2.26,.07,1.66,c,V,.67+.46,L);for(let $ of[-1,1])for(let H of[-1,1])t(s([[0,0],[.13,0],[.07,.08],[.12,.3],[.09,.43],[0,.43]],20),c,V+$*.98,.67,L+H*.68);e(1.7,.012,1.2,w,V,.67+.622,L);for(let $ of[-1,1])e(1.7,.006,.1,_,V,.67+.63,L+$*.52);e(.5,.035,.34,h,V,.67+.65,L),t(r(.085),f({color:7027238,roughness:.3}),V-.1,.67+.74,L).scale.y=.8,o([[V-.03,.67+.73,L],[V+.04,.67+.77,L]],.014,.008,f({color:7027238}),i,4,6);for(let $ of[-1,1])t(n(.035,.025,.05,12),f({color:15659244,roughness:.15}),V+.15,.67+.695,L+$*.08)}{let P=S(-6.7,.67,-1.45,.5);for(let V of[-1,1])o([[V*.5,0,.35],[V*.42,1,0]],.07,.06,c,P,6,8),o([[V*.5,0,-.35],[V*.42,1,0]],.07,.06,c,P,6,8);let L=new de;L.position.y=1.35,L.rotation.x=Math.PI/2,P.add(L),t(s([[.52,-.42],[.63,-.2],[.66,0],[.63,.2],[.52,.42]],48),h,0,0,0,L);for(let V of[-1,1]){t(n(.52,.52,.02,48),b,0,V*.42,0,L),C(.53,.035,d,0,V*.41,0,L);for(let $=0;$<28;$++)t(r(.026),d,Math.cos($/28*6.283)*.565,V*.35,Math.sin($/28*6.283)*.565,L)}o([[.62,.05,.5],[.3,.9,.55]],.03,.02,c,P,4,8),t(r(.08),_,.3,.9,.55,P)}let I=(P,L,V,$,H)=>{let lt=S(P,.67,L,V);for(let pt of[-1,1])e(.11,H,.11,c,pt*$/2,H/2,0,lt),e(.18,.1,.62,c,pt*$/2,.05,0,lt),t(r(.09),d,pt*$/2,H+.06,0,lt);return o([[-$/2-.2,H-.04,0],[-$/4,H+.08,0],[0,H+.02,0],[$/4,H+.08,0],[$/2+.2,H-.04,0]],.075,.075,h,lt,24,10),C(.1,.018,d,0,H+.18,0,lt,!1),lt};{let P=I(6.7,-1.45,-.45,1.35,1.95),L=t(s([[0,.13],[.11,.12],[.16,.06],[.44,.04],[.52,.01],[.52,-.07],[.49,-.07],[.48,-.02],[0,-.01]],56),x,0,1.05,0,P);L.rotation.x=Math.PI/2;for(let V of[.26,.38])C(V,.008,u,0,1.05,.05,P,!1);for(let V of[-1,1])o([[V*.3,1.45,0],[V*.45,1.94,0]],.01,.01,_,P,2,5)}{let P=I(4.95,-1.8,0,1.3,1.85),L=new xn;L.moveTo(-.52,-.2),L.quadraticCurveTo(-.55,.08,-.34,.1),L.quadraticCurveTo(-.22,.36,0,.37),L.quadraticCurveTo(.22,.36,.34,.1),L.quadraticCurveTo(.55,.08,.52,-.2),L.quadraticCurveTo(.3,-.04,.16,-.2),L.quadraticCurveTo(0,-.02,-.16,-.2),L.quadraticCurveTo(-.3,-.04,-.52,-.2),t(new qn(L,{depth:.06,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3}),x,0,1.12,-.03,P),C(.1,.016,d,0,1.19,.07,P,!1),t(r(.04),d,0,1.19,.07,P),o([[0,1.5,0],[0,1.84,0]],.012,.012,_,P,2,6)}{let P=I(-4.95,-1.8,0,1.2,1.95);t(s([[.4,0],[.42,.06],[.34,.16],[.3,.55],[.24,.7],[.1,.78],[0,.79]],56),u,0,.75,0,P);for(let[L,V]of[[.41,.8],[.31,1.12],[.29,1.3]])C(L,.018,x,0,V,0,P);C(.09,.03,u,0,1.6,0,P,!1),o([[0,1.67,0],[0,1.94,0]],.014,.014,_,P,2,6)}let R=(P,L,V,$)=>{let H=new xn;return P.forEach((lt,pt)=>pt?H.lineTo(lt[0],lt[1]):H.moveTo(lt[0],lt[1])),t(new qn(H,{depth:.014,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),x,L,V,-.007,$)},O=(P,L,V,$=.3,H=.04)=>t(new $e(H,$,4),x,P,L+$/2+.03,0,V),F=(P,L,V,$)=>R([[.02*$,.02],[.14*$,-.06],[.2*$,.1],[.14*$,.27],[.02*$,.17],[.09*$,.1]],P,L,V),q=[(P,L,V)=>{R([[-.028,.04],[-.028,.46],[0,.56],[.028,.46],[.028,.04]],P,L,V),e(.17,.03,.05,d,P,L+.04,0,V)},(P,L,V)=>R([[-.02,0],[-.03,.34],[.03,.56],[.17,.6],[.1,.46],[.12,.3],[.06,.12],[.03,0]],P,L,V),(P,L,V)=>{t(r(.11),x,P,L+.14,0,V);for(let $=0;$<8;$++){let H=$*.785;t(new $e(.022,.08,6),x,P+Math.cos(H)*.13,L+.14+Math.sin(H)*.13,0,V).rotation.z=H-Math.PI/2}O(P,L+.22,V,.12,.03)},(P,L,V)=>{F(P,L+.04,V,1),F(P,L+.04,V,-1),O(P,L+.24,V,.2)},(P,L,V)=>{o([[P,L,0],[P-.07,L+.14,0],[P+.07,L+.28,0],[P-.05,L+.42,0],[P,L+.56,0]],.028,.004,x,V,24,6)},(P,L,V)=>{O(P,L,V,.42),F(P,L,V,1),F(P,L,V,-1)},(P,L,V)=>{o([[P-.14,L+.3,0],[P-.11,L+.1,0],[P,L+.04,0],[P+.11,L+.1,0],[P+.14,L+.3,0]],.018,.012,x,V,24,6),O(P,L,V,.4,.028)},(P,L,V)=>{O(P,L+.06,V,.36,.06),t(n(.012,.07,.14,8),_,P,L+.02,0,V)},(P,L,V)=>{e(.34,.05,.05,x,P,L+.06,0,V);for(let $=-3;$<=3;$++)t(new $e(.018,.14,6),x,P+$*.052,L+.15,0,V)},(P,L,V)=>{O(P,L,V,.3),o([[P,L+.14,0],[P+.15,L+.2,0],[P+.18,L+.08,0],[P+.11,L+.02,0]],.022,.004,x,V,16,6)},(P,L,V)=>{R([[-.02,0],[-.04,.2],[-.02,.5],[.1,.64],[.09,.48],[.2,.44],[.1,.34],[.11,.14],[.03,0]],P,L,V),t(r(.04),d,P,L,0,V)},(P,L,V)=>{F(P,L+.06,V,1),O(P,L+.2,V,.16,.03),e(.11,.1,.03,x,P-.07,L+.14,0,V)},(P,L,V)=>{for(let $ of[-1,1])t(r(.065),x,P+$*.075,L+.16,0,V),o([[P,L,0],[P+$*.075,L+.12,0]],.012,.012,x,V,4,6);O(P,L+.12,V,.22,.025)},(P,L,V)=>{for(let $ of[-1,1])o([[P,L+.02,0],[P+$*.08,L+.22,0],[P+$*.17,L+.3,0],[P+$*.17,L+.19,0]],.02,.005,x,V,20,6);O(P,L,V,.34,.025)},(P,L,V)=>{t(s([[0,0],[.04,.02],[.07,.16],[.02,.36],[0,.42]],16),x,P,L+.04,0,V)},(P,L,V)=>{let $=t(new Nn(.17,24,Math.PI*.08,Math.PI*.84),M,P,L+.04,0,V);$.scale.y=1.7;for(let H=0;H<5;H++){let lt=.3+H*.63;o([[P,L+.04,.012],[P+Math.cos(lt)*.17,L+.04+Math.sin(lt)*.29,.012]],.006,.006,d,V,2,5)}},(P,L,V)=>{for(let $=0;$<6;$++){let H=new de;H.position.set(P,L+.1,0),H.rotation.y=$*1.047,V.add(H),t(new $e(.045,.24,4),d,0,.09,.06,H).rotation.x=.38}t(r(.055),_,P,L+.18,0,V)},(P,L,V)=>{t(new Ue(.11,.018,Wt?5:8,Wt?16:32),x,P,L+.17,0,V);for(let $=0;$<6;$++){let H=$*1.047;t(new $e(.022,.1,6),x,P+Math.cos(H)*.17,L+.17+Math.sin(H)*.17,0,V).rotation.z=H-Math.PI/2}}];for(let P of[-1,1]){let L=S(P*8.72,.67,1.7,-P*Math.PI/2);e(3.5,.12,.34,c,0,.2,0,L),e(3.5,.1,.18,c,0,1.2,0,L),e(3.5,.03,.2,d,0,1.27,0,L);for(let V of[-1,0,1])e(.1,1.35,.14,c,V*1.72,.68,-.04,L),t(r(.07),d,V*1.72,1.4,-.04,L);for(let V=0;V<9;V++){let $=-1.52+V*.38;t(n(.022,.022,2.05,8),h,$,1.12,.05,L);let H=new de;H.position.set(0,0,.05),L.add(H),C(.04,.014,d,$,2.16,0,H),t(n(.004,.065,.18,8),_,$,2.05,0,H),q[(P>0?9:0)+V]($,2.16,H)}}for(let P of[-1,1])for(let[L,V,$]of[[2.15,M,.34],[2.65,_,.28]]){let H=S(P*L,.67,-2.15);t(n(.2,.26,.16,16),c,0,.08,0,H),t(n(.022,.022,2.5,8),h,0,1.3,0,H),t(new Xe($,$,.46,32,1,!0),V,0,2.2,0,H),t(new $e($,.2,32,1,!0),V,0,2.53,0,H),t(new Xe($*1.02,$*1.02,.12,32,1,!0),V===_?M:_,0,1.91,0,H);for(let lt of[1.97,2.43])C($,.012,d,0,lt,0,H);t(r(.06),d,0,2.67,0,H)}for(let P of[-3.7,3.7])j(P,.67+2.3,3.6);g(0,.67+2.4,1.6,10,11,!0),g(-6.5,.67+2.3,1,5,8),g(6.5,.67+2.3,1,5,8)}{e(3.6,.16,1.3,c,0,1.22+.08,-8.9-.2),v(0,1.22+.16,-8.9,2.6,.85,1.05);let I=1.22+1.21;N(0,I+.05,-8.9+.15,.95),e(.5,.26,.36,c,0,I+.18,-8.9-.2),W(0,I+.31,-8.9-.2,.6);for(let R of[-1,1])E(R*.95,I+.05,-8.9,.85),Y(R*1.75,1.22,-8.9+.1,1.35,-R),t(s([[0,0],[.1,0],[.065,.06],[.065,.36],[.09,.42],[0,.4]]),x,R*.62,I+.05,-8.9-.15);for(let R=-1;R<=1;R++)t(s([[0,0],[.04,0],[.065,.09],[0,.08]],20),x,R*.16,I+.05,-8.9+.34);e(3.3,3,.1,c,0,1.22+1.5,-8.9-.82),z("\u656C\u5982\u5728",0,1.22+2.6,-8.9-.72,2.2,.55),K("\u6728\u51FA\u5343\u679D\u7531\u6709\u672C",1.48,1.22+1.35,-8.9-.72,.34,2.2),K("\u6C34\u6D41\u842C\u6D3E\u6EAF\u5F9E\u6E90",-1.48,1.22+1.35,-8.9-.72,.34,2.2);for(let R of[-1,1]){let O=R*6.2;v(O,1.22,-8.9-.3,1.6,.75,1),N(O,1.22+1.05,-8.9-.2,.75);for(let F of[-1,1])E(O+F*.55,1.22+1.05,-8.9-.35,.65);z(R<0?"\u798F":"\u58FD",O,1.22+2.2,-8.9-.75,.9,.55)}for(let R of[-3.1,3.1])j(R,1.22+2.35,-6);g(0,1.22+2.5,-7,10,10,!0),g(-6.2,1.22+2,-8.9+.8,3,6),g(6.2,1.22+2,-8.9+.8,3,6)}{let I=S(0,2.7199999999999998,-19);if(I.scale.setScalar(.5),vd(I),Wt){let F=[];I.traverse(q=>q.isPointLight&&F.push(q)),F.forEach(q=>q.parent.remove(q))}let R=new de;R.position.set(0,.85,-.98),I.add(R),e(1.15,.14,.5,d,0,.07,0,R),e(1,.16,.42,h,0,.22,0,R);for(let F of[-1,1])e(.09,.62,.09,d,F*.46,.6,-.13,R),e(.08,.3,.08,d,F*.46,.44,.16,R),o([[F*.46,.62,-.15],[F*.5,.6,.05],[F*.48,.64,.18],[F*.56,.76,.24]],.055,.035,d,R,20,8),t(r(.065),d,F*.58,.79,.26,R);o([[-.55,.95,-.14],[-.3,1.02,-.14],[0,1.22,-.14],[.3,1.02,-.14],[.55,.95,-.14]],.05,.05,d,R,32,10);let O=nn(.44,.92,(F,q,P)=>{Rn(F,0,0,q,P,q*.14),[..."\u5B8B\u65CF\u5148\u7956\u795E\u4F4D"].forEach((L,V)=>Qn(F,L,q/2,P*.13+V*P*.148,q*.4))},{depth:.04});O.position.set(0,.78,-.02),R.add(O);for(let F of[-3,3])e(.9,.12,.6,c,F,1.77+.9,-19),e(.8,.9,.5,h,F,1.77+.45,-19),e(.62,.34,.4,c,F,1.77+1.13,-19),C(.08,.012,d,F,1.77+1.13,-18.79,i,!1);e(7.4,3.1,.06,f({map:c.map,color:9071192,roughness:.6}),0,1.77+1.55,-19.63),g(0,1.77+2.6,-16.8,10,10,!0),g(0,1.77+1.2,-17.7,3,5)}let nt=f({color:10262410,roughness:.75}),Q=f({color:14673628,roughness:.15}),ot=f({color:7027238,roughness:.35}),st=(U,w,I)=>{t(r(.11),ot,U,w+.085,I).scale.y=.8,t(n(.05,.06,.03,12),ot,U,w+.18,I),o([[U+.08,w+.08,I],[U+.19,w+.15,I]],.02,.011,ot,i,4,6),t(new Ue(.06,.013,Wt?4:6,Wt?10:16),ot,U-.13,w+.09,I);for(let[R,O]of[[.26,.13],[-.24,.17],[.05,-.27]])t(n(.042,.03,.06,14),Q,U+R,w+.03,I+O)};for(let[U,w]of[[-8.2,17.2],[8.4,18.2]]){t(s([[0,0],[.38,0],[.22,.14],[.19,.55],[.3,.66],[0,.66]],32),nt,U,0,w),t(n(.72,.68,.11,48),nt,U,.72,w),st(U,.78,w);for(let I=0;I<4;I++){let R=I*1.571+.6;t(s([[0,0],[.2,0],[.27,.12],[.28,.26],[.22,.42],[0,.44]],24),nt,U+Math.cos(R)*1.08,0,w+Math.sin(R)*1.08)}}let at=f({color:12032597,roughness:.55}),k=f({color:9204278,roughness:.6}),X=(U,w,I=.042)=>{o([U,w],I,I,at,i,6,8);for(let R of[.04,.5,.96])t(r(I*1.18),k,U[0]+(w[0]-U[0])*R,U[1]+(w[1]-U[1])*R,U[2]+(w[2]-U[2])*R)};for(let[U,w]of[[-7.4,12],[7.2,12.4]]){for(let I of[-1,1])for(let R of[-1,1])X([U+I*.95,0,w+R*.52],[U+I*.95,.5,w+R*.52],.05);for(let I of[-1,1])X([U-1.05,.46,w+I*.55],[U+1.05,.46,w+I*.55],.05),X([U-.95,.18,w+I*.52],[U+.95,.18,w+I*.52],.028);for(let I=0;I<17;I++)e(.095,.028,1.14,at,U-.98+I*.1225,.52,w);st(U-.35,.54,w);for(let I=0;I<2;I++){let R=t(new Nn(.24,24,.5,2.2),f({color:14206868,roughness:.8,side:ye}),U+.45,.545+I*.008,w+.15);R.rotation.x=-Math.PI/2}}}var Md=[["trong","Tr\u1ED1ng \u0111\u1EA1i","Tr\u1ED1ng \u0111\xE1nh m\u1EDF \u0111\u1EA7u v\xE0 gi\u1EEF nh\u1ECBp cho bu\u1ED5i t\u1EBF, b\xE1o cho con ch\xE1u t\u1EC1 t\u1EF1u.",-6.7,2,-1.45,1.5,2,1.5,"trong"],["chuong","Chu\xF4ng \u0111\u1ED3ng","Ti\u1EBFng chu\xF4ng tr\u1EA7m ng\xE2n, nh\u1EAFc m\u1ECDi ng\u01B0\u1EDDi l\u1EAFng l\xF2ng tr\u01B0\u1EDBc khi h\xE0nh l\u1EC5.",-4.95,1.75,-1.8,1.3,1.9,.8,"chuong"],["chieng","Chi\xEAng \u0111\u1ED3ng","Chi\xEAng \u0111i c\xF9ng tr\u1ED1ng trong nghi th\u1EE9c t\u1EBF, \u0111i\u1EC3m nh\u1ECBp m\u1ED7i tu\u1EA7n l\u1EC5.",6.7,1.75,-1.45,1.4,2,.9,"chieng"],["khanh","Kh\xE1nh \u0111\u1ED3ng","Kh\xE1nh \u0111\u1ED3ng \xE2m v\u1EDBi ch\u1EEF \u201Ckh\xE1nh\u201D ngh\u0129a l\xE0 m\u1EEBng, g\u1EEDi mong \u01B0\u1EDBc ph\xFAc l\xE0nh.",4.95,1.8,-1.8,1.4,1.8,.7,"khanh"],["huongan","H\u01B0\u01A1ng \xE1n ti\u1EC1n \u0111\u01B0\u1EDDng","B\xE0n d\xE2ng h\u01B0\u01A1ng, n\u01A1i con ch\xE1u \u0111\u1EE9ng l\u1EC5 tr\u01B0\u1EDBc khi v\xE0o trong.",0,1.5,-.6,2.2,1.6,.9,"huong1"],["phan","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",7.2,1.2,1.85,2.3,.9,4],["phan2","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",-7.2,1.2,1.85,2.3,.9,4],["chong","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",-7.4,.5,12,2.2,.9,1.3],["chong2","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",7.2,.5,12.4,2.2,.9,1.3],["banda","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",-8.2,.6,17.2,2.4,1.2,2.4],["banda2","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",8.4,.6,18.2,2.4,1.2,2.4],["hac","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",1.6,1.7,-.5,.9,2.1,.8],["hac2","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",-1.6,1.7,-.5,.9,2.1,.8],["batbuu","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",8.72,2,1.7,.8,2.8,3.6],["batbuu2","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",-8.72,2,1.7,.8,2.8,3.6],["tan","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",2.4,2.3,-2.15,1,2.6,.6],["tan2","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",-2.4,2.3,-2.15,1,2.6,.6],["congdong","Ban c\xF4ng \u0111\u1ED3ng","Th\u1EDD chung c\xE1c v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u656C\u5982\u5728 (K\xEDnh nh\u01B0 t\u1EA1i): k\xEDnh c\u1EA9n nh\u01B0 ng\u01B0\u1EDDi \u0111ang c\xF2n \u0111\xF3.",0,2.7,-9,3.2,3,1.2],["baivi","H\u1EADu cung: long ngai, b\xE0i v\u1ECB","N\u01A1i t\xF4n nghi\xEAm nh\u1EA5t, \u0111\u1EB7t b\xE0i v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u5FB7\u6D41\u5149 (\u0110\u1EE9c l\u01B0u quang): \u0111\u1EE9c c\u1EE7a t\u1ED5 ti\xEAn to\u1EA3 s\xE1ng m\xE3i.",0,3.3,-19.3,2.4,2.6,.8],["giapha","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",3,2.7,-19,.9,1.3,.7],["giapha2","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",-3,2.7,-19,.9,1.3,.7],["luhuong","L\u01B0 h\u01B0\u01A1ng ngo\xE0i s\xE2n","N\xE9n h\u01B0\u01A1ng \u0111\u1EA7u ti\xEAn k\xEDnh tr\u1EDDi \u0111\u1EA5t v\xE0 ti\xEAn t\u1ED5 tr\u01B0\u1EDBc khi v\xE0o nh\xE0 th\u1EDD.",0,1.4,11.2,2.4,2.2,2,"huong0"],["binhphong","B\xECnh phong","Ch\u1EAFn tr\u01B0\u1EDBc s\xE2n theo quan ni\u1EC7m phong thu\u1EF7, gi\u1EEF s\u1EF1 k\xEDn \u0111\xE1o, t\u1EE5 kh\xED l\xE0nh.",0,1.6,16.6,4,2.8,.8],["bia","Bia c\xF4ng \u0111\u1EE9c","Ghi c\xF4ng nh\u1EEFng ng\u01B0\u1EDDi \u0111\xF3ng g\xF3p d\u1EF1ng v\xE0 tu s\u1EEDa nh\xE0 th\u1EDD.",-9.2,1.5,13.5,1.6,2.6,1.6],["lau","L\u1EA7u ho\xE1 v\xE0ng","N\u01A1i ho\xE1 v\xE0ng m\xE3 sau khi l\u1EC5 xong.",9.6,1.5,9.5,1.7,2.8,1.7],["cong","C\u1ED5ng nh\xE0 th\u1EDD","\u5B8B\u65CF\u7960\u5802 (T\u1ED1ng t\u1ED9c t\u1EEB \u0111\u01B0\u1EDDng): nh\xE0 th\u1EDD h\u1ECD T\u1ED1ng. Con ch\xE1u b\u01B0\u1EDBc qua c\u1ED5ng l\xE0 v\u1EC1 v\u1EDBi c\u1ED9i ngu\u1ED3n.",0,4.1,21.5,3.2,1.4,1],["ho","H\u1ED3 b\xE1n nguy\u1EC7t","M\u1EB7t n\u01B0\u1EDBc tr\u01B0\u1EDBc nh\xE0 th\u1EDD, theo quan ni\u1EC7m x\u01B0a l\xE0 n\u01A1i t\u1EE5 ph\xFAc.",0,.3,28.5,12,.6,6]],cv={luhuong:"luhuong",chiengtrong:"chieng",trongchuong:"trong",trungduong:"congdong",haucung:"baivi",tdtrong:"huongan"},hv={trong:"\u0110\xE1nh tr\u1ED1ng",chuong:"Th\u1EC9nh chu\xF4ng",chieng:"\u0110\xE1nh chi\xEAng",khanh:"G\xF5 kh\xE1nh",huong0:"Th\u1EAFp h\u01B0\u01A1ng",huong1:"Th\u1EAFp h\u01B0\u01A1ng"};function Sd({S:i,C:t,R:e,box:n,sun:s,hemi:r,skyMat:o,smokeT:a,sunDir:l}){let c,h=()=>(c=c||new(window.AudioContext||window.webkitAudioContext),c.resume(),c);function d(O,F,q){let P=h(),L=P.currentTime,V=P.createGain();V.gain.value=q,V.connect(P.destination);for(let[$,H,lt,pt]of F)for(let yt of[0,pt||1.3]){let xt=P.createOscillator(),Gt=P.createGain();xt.frequency.value=O*$+yt,Gt.gain.setValueAtTime(1e-4,L),Gt.gain.exponentialRampToValueAtTime(H/2,L+.012),Gt.gain.exponentialRampToValueAtTime(1e-4,L+lt),xt.connect(Gt).connect(V),xt.start(L),xt.stop(L+lt)}}function u(O=0){let F=h(),q=F.currentTime+O,P=F.createOscillator(),L=F.createGain();P.frequency.setValueAtTime(125,q),P.frequency.exponentialRampToValueAtTime(52,q+.35),L.gain.setValueAtTime(.9,q),L.gain.exponentialRampToValueAtTime(.001,q+1.1),P.connect(L).connect(F.destination),P.start(q),P.stop(q+1.15);let V=F.createBuffer(1,F.sampleRate*.25,F.sampleRate),$=V.getChannelData(0);for(let yt=0;yt<$.length;yt++)$[yt]=(Math.random()*2-1)*Math.pow(1-yt/$.length,3);let H=F.createBufferSource(),lt=F.createBiquadFilter(),pt=F.createGain();lt.type="lowpass",lt.frequency.value=700,pt.gain.value=.5,H.buffer=V,H.connect(lt).connect(pt).connect(F.destination),H.start(q)}let f={trong(){[0,.55,1,1.3].forEach(u)},chuong(){d(148,[[1,1,8],[2,.5,6],[2.76,.35,4],[5.4,.15,2.2]],.3)},chieng(){d(98,[[1,1,6,.8],[1.48,.55,5,2.1],[2.09,.45,4,3.2],[2.56,.3,3,4],[3.9,.14,1.8,6]],.32)},khanh(){d(392,[[1,1,4],[2.32,.5,2.6],[3.86,.28,1.6],[6.1,.1,.8]],.22)}},p=[],x=new vn({color:16738848,emissive:16730632,emissiveIntensity:5}),m=new vn({color:6964514,roughness:.9}),_={huong0:[0,1.82,11.65,1.35],huong1:[0,2,-.28,.85]};function M(O){if(p.some(H=>H.k===O))return!1;let[F,q,P,L]=_[O],V=[-.09,0,.09].map(H=>{let lt=new de;lt.position.set(F+H*L,q,P),lt.scale.setScalar(L),lt.rotation.z=-H*1.2;let pt=new ie(new Xe(.018,.018,1,8),m),yt=new ie(new tn(.028,12,8),x);return lt.add(pt,yt),i.add(lt),{g:lt,body:pt,tip:yt}}),$=Array.from({length:60},()=>{let H=new Ci(new ui({map:a,transparent:!0,depthWrite:!1,opacity:0}));return i.add(H),H});return p.push({k:O,t:0,sticks:V,puffs:$,top:new B(F,q,P),s:L}),d(174,[[1,1,6],[2,.45,4],[2.76,.3,3]],.25),!0}let b=new Wn({visible:!1}),S=Md.map(O=>{let F=new ie(new Mn(O[6],O[7],O[8]),b);return F.position.set(O[3],O[4],O[5]),F.updateMatrixWorld(),F.userData.it=O,F}),C=document.getElementById("card"),y=document.getElementById("ct"),g=document.getElementById("cp"),v=document.getElementById("ca"),N=null;function E(O){if(N=O,!O){C.hidden=!0;return}y.textContent=O[1],g.textContent=O[2],v.hidden=!O[9],O[9]&&(v.textContent=hv[O[9]]),C.hidden=!1}let W=[];function Y(O){let F=new ie(new Ue(.45,.012,8,48),new Wn({color:16767370,transparent:!0}));F.position.set(O[3],O[4],O[5]+O[8]/2),i.add(F),W.push({m:F,t:0})}function z(){if(!N||!N[9])return;let O=N[9];try{f[O]?(f[O](),Y(N)):M(O)||(g.textContent="H\u01B0\u01A1ng \u0111ang ch\xE1y, xin \u0111\u1EE3i t\xE0n r\u1ED3i th\u1EAFp ti\u1EBFp.")}catch{}}v.onclick=z,document.getElementById("cx").onclick=()=>E(null);let K=new mo,j=null;n.addEventListener("pointerdown",O=>j=[O.clientX,O.clientY]),n.addEventListener("pointerup",O=>{if(!j||Math.hypot(O.clientX-j[0],O.clientY-j[1])>8)return;let F=n.getBoundingClientRect();K.setFromCamera(new dt((O.clientX-F.left)/F.width*2-1,-((O.clientY-F.top)/F.height)*2+1),t);let q=K.intersectObjects(S,!1).find(L=>L.distance<45);if(!q){E(null);return}let P=q.object.userData.it;E(P),f[P[9]]&&z()});let nt=new de;nt.visible=!1,i.add(nt);let Q=[],ot=(O,F=0)=>new vn({color:O,roughness:.6,side:ye,emissive:O,emissiveIntensity:F}),st=ot(8001296),at=ot(14263872,.15),k=[12588046,2062906,15909402,1919644,15789280];function X(O,F,q){let P=new de;P.position.set(O,0,F),nt.add(P);let L=new ie(new Xe(.035,.05,4.2,8),st);L.position.y=2.1,P.add(L);let V=new Qe(1.1,1.1,14,14);V.translate(.6,0,0);let $=new de;$.position.y=3.45,P.add($);let H=[1.16,.86,.6,.38,.18].map((pt,yt)=>{let xt=V.clone(),Gt=new ie(xt,ot(k[(q+yt)%5]));return xt.translate(-.6,0,0),xt.scale(pt,pt,1),xt.translate(.64,0,0),Gt.userData.base=xt.attributes.position.array.slice(),Gt.userData.off=yt*.004,Gt.castShadow=yt===0,$.add(Gt),Gt}),lt=new ie(new $e(.07,.3,8),at);lt.position.y=4.35,P.add(lt),Q.push({layers:H,ph:q*1.7,side:O<0?1:-1})}[-1,1].forEach(O=>[8.8,11.4,14.6,17.6].forEach((F,q)=>X(O*5.9,F,q+(O>0?2:0)))),[-1,1].forEach((O,F)=>X(O*7.2,22.3,F*3));let U=ot(13637644,.9);for(let O of[9.6,15.2])for(let F=0;F<=16;F++){let q=-12+F*1.5,P=5-.6*Math.sin(F/16*Math.PI),L=new ie(new tn(.17,16,12),U);L.scale.y=.85,L.position.set(q,P-.18,O),nt.add(L);for(let V of[-1,1]){let $=new ie(new Xe(.07,.07,.04,10),at);$.position.set(q,P-.18+V*.15,O),nt.add($)}if(F<16){let V=q+1.5,$=5-.6*Math.sin((F+1)/16*Math.PI),H=new ie(new Xe(.008,.008,Math.hypot(1.5,$-P),4),st);H.position.set((q+V)/2,(P+$)/2,O),H.rotation.z=Math.PI/2+Math.atan2($-P,1.5),nt.add(H)}}let w=new de;w.visible=!1,i.add(w);for(let[O,F,q,P,L]of Wt?[[0,4.2,23.2,14,9],[0,3,10,14,14]]:[[-5,1.5,9,6,8],[5,1.5,9,6,8],[-5,1.5,14.2,6,8],[5,1.5,14.2,6,8],[0,4.2,23.2,14,9],[0,2.3,11.2,8,9]]){let V=new Pi(16752704,P,L,1.7);V.position.set(O,F,q),w.add(V)}let I={sun:s.color.getHex(),si:s.intensity,hi:r.intensity,hc:r.color.getHex(),env:i.environmentIntensity,exp:e.toneMappingExposure,fog:i.fog.color.getHex()};function R(O){let F=O==="dem";o.uniforms.night.value=F?1:0,s.color.setHex(F?9349344:I.sun),s.intensity=F?.55:I.si,r.color.setHex(F?3820152:I.hc),r.intensity=F?.35:I.hi,i.environmentIntensity=F?.16:I.env,e.toneMappingExposure=F?1.1:I.exp,i.fog.color.setHex(F?725284:I.fog),w.visible=F,nt.visible=O==="gio"}return{mode:R,stop(O){let F=cv[O];E(F?Md.find(q=>q[0]===F):null)},tick(O,F){for(let q=W.length-1;q>=0;q--){let P=W[q];P.t+=O,P.m.scale.setScalar(1+P.t*2.2),P.m.material.opacity=Math.max(0,1-P.t),P.m.quaternion.copy(t.quaternion),P.t>1&&(i.remove(P.m),W.splice(q,1))}for(let q=p.length-1;q>=0;q--){let P=p[q];P.t+=O;let L=Math.min(1,P.t/1.5),V=Math.min(1,Math.max(0,(P.t-1.5)/18)),$=.75*(1-.9*V);for(let H of P.sticks)H.g.position.y=P.top.y+(1-L)*.4,H.body.scale.y=$,H.body.position.y=$/2,H.tip.position.y=$,H.tip.visible=V<1;P.puffs.forEach((H,lt)=>{let pt=(F*.8+lt*.067)%4,yt=pt/4;H.position.set(P.top.x+Math.sin(pt*2+lt)*.12*yt+yt*yt*.3,P.top.y+$*P.s+pt*.45,P.top.z+Math.cos(pt*1.7+lt)*.1*yt);let xt=.07+yt*.6;H.scale.set(xt,xt*1.6,1),H.material.opacity=L>=1&&V<1?Math.min(1,yt*8)*(1-yt)*.4:0}),P.t>23&&(P.sticks.forEach(H=>i.remove(H.g)),P.puffs.forEach(H=>i.remove(H)),p.splice(q,1))}if(nt.visible)for(let q of Q)for(let P of q.layers){let L=P.geometry.attributes.position,V=P.userData.base;for(let $=0;$<L.count;$++){let H=V[$*3];L.setZ($,Math.sin(H*5-F*4+q.ph)*.13*H+P.userData.off),L.setX($,H*q.side)}L.needsUpdate=!0,P.geometry.computeVertexNormals()}}}}var Dh=(i,t,e)=>Math.max(t,Math.min(e,i));function $l(i,t){let e=Math.abs(i),n=(s,r,o)=>e<=s||Math.abs(e-r)<=o;return e<=9.9&&t>=-3.1&&t<=6.5?.67:e<=8.5&&t>=-11.6&&t<=-4.7?1.22:e<=7.1&&t>=-20.7&&t<=-13.3?1.77:t>6.5&&t<8.1?n(1.5,3.68,1.1)?.67*(8.1-t)/1.6:0:e<=6.2&&t>-4.7&&t<-3.1?n(1.3,3.5,1)?.67+.55*Dh((-3.3-t)/1.4,0,1):.67:e<=6.2&&t>-13.3&&t<-11.6?n(1.3,3.5,1)?1.22+.55*Dh((-11.7-t)/1.6,0,1):1.22:0}var bd=[],Td=[],Oo=(i,t,e,n)=>bd.push([i,t,e,n]),jn=(i,t,e,n)=>Oo(i-e/2,i+e/2,t-n/2,t+n/2),Oe=(i,t,e)=>Td.push([i,t,e]);for(let i of[{z:1.6,hw:9.2,hd:4.2,bays:5,mo:[1,2,3]},{z:-8.2,hw:7.8,hd:2.8,bays:5,mo:[1,2,3]},{z:-17,hw:6.4,hd:3,bays:3,mo:[0,1,2],kin:!0}]){let t=i.hw*2/i.bays,e=i.z+i.hd-1.1;for(let n=0;n<=i.bays;n++)for(let s of[i.z+i.hd,e,i.z-i.hd,...i.hd>3?[i.z-.2]:[]])Oe(-i.hw+n*t,s,.22);for(let n=0;n<i.bays;n++)i.mo.includes(n)||Oo(-i.hw+n*t,-i.hw+(n+1)*t,e-.08,e+.08);for(let n of[-1,1])jn(n*(i.hw+.48),i.z,.34,i.hd*2+.5);i.kin&&Oo(-i.hw-.6,i.hw+.6,i.z-i.hd-.65,i.z-i.hd-.3)}Oo(-13,-1.75,21.2,21.8);Oo(1.75,13,21.2,21.8);Oe(-2.25,21.5,.6);Oe(2.25,21.5,.6);Oe(0,11.2,1.3);jn(0,16.6,4.4,.9);Oe(-9.2,13.5,1);Oe(9.6,9.5,1);Oe(-10,10,.35);Oe(8.6,15,.35);for(let i of[-1,1]){Oe(i*5,9,.35),Oe(i*5,14.2,.35);for(let t of[5.6,7.4,9.2])Oe(i*t,7.6,.42);Oe(i*11.3,7,.25),Oe(i*10.6,12,.25),Oe(i*11.6,17.5,.25)}Oe(-8.2,17.2,1.35);Oe(8.4,18.2,1.35);jn(-7.4,12,2.2,1.2);jn(7.2,12.4,2.2,1.2);jn(0,-.6,2.3,.85);for(let i of[-1,1])Oe(i*1.6,-.5,.4),Oe(i*2.15,-2.15,.2),Oe(i*2.65,-2.15,.2),Oe(i*6.7,-1.45,.75),Oe(i*4.95,-1.8,.65),jn(i*8.72,1.7,.4,3.6),jn(i*7.2,1.85,2.3,3.95),jn(i*6.2,-9.2,1.7,.8),Oe(i*1.75,-8.8,.45),jn(i*3,-19,.95,.65);jn(0,-9.05,3.6,1.35);jn(0,-19.05,2.3,1.5);function uv(i,t){if(i<-12.6||i>12.6||t<-23||t>24.2)return!0;for(let[e,n,s,r]of bd)if(i>e-.26&&i<n+.26&&t>s-.26&&t<r+.26)return!0;for(let[e,n,s]of Td)if((i-e)**2+(t-n)**2<(s+.26)**2)return!0;return!1}function fv(i,t,e){let n=Math.ceil(Math.hypot(t,e)/.08)||1;for(let s=0;s<n;s++)for(let[r,o]of[[t/n,0],[0,e/n]]){let a=i.x+r,l=i.z+o;!uv(a,l)&&Math.abs($l(a,l)-$l(i.x,i.z))<=.2&&(i.x=a,i.z=l)}}var dv={maigo:[0,2.8],luhuong:[0,14.2],san:[0,14.2],tienduong:[3.68,9.5],tdtrong:[0,2.6],chiengtrong:[3.4,.6],trongchuong:[-3.4,.6],phan:[4.4,3.6],banda:[-5.6,17],trungduong:[0,-6.2],haucung:[0,-15.4]};function wd({C:i,box:t}){let e=document.getElementById("joy"),n=e.firstElementChild,s={x:0,z:23.6},r=!1,o=0,a=0,l=1.65,c=0,h=0,d=null,u=null,f=0,p=0,x={};addEventListener("keydown",b=>{r&&/^(Arrow|Key[WASD])/.test(b.code)&&(x[b.code]=1,b.preventDefault())}),addEventListener("keyup",b=>x[b.code]=0),addEventListener("blur",()=>{for(let b in x)x[b]=0});function m(b){let S=e.getBoundingClientRect(),C=S.width/2,y=(b.clientX-S.left-C)/C,g=(b.clientY-S.top-C)/C,v=Math.hypot(y,g);v>1&&(y/=v,g/=v),c=y,h=g,n.style.transform="translate("+y*C*.6+"px,"+g*C*.6+"px)"}let _=()=>{d=null,c=h=0,n.style.transform=""};e.addEventListener("pointerdown",b=>{d=b.pointerId,e.setPointerCapture(d),m(b)}),e.addEventListener("pointermove",b=>{b.pointerId===d&&m(b)}),e.addEventListener("pointerup",_),e.addEventListener("pointercancel",_),t.addEventListener("pointerdown",b=>{r&&u===null&&(u=b.pointerId,f=b.clientX,p=b.clientY)}),t.addEventListener("pointermove",b=>{!r||b.pointerId!==u||(o+=(b.clientX-f)*.006,a=Dh(a+(b.clientY-p)*.004,-.7,.9),f=b.clientX,p=b.clientY)});let M=b=>{b.pointerId===u&&(u=null)};return t.addEventListener("pointerup",M),t.addEventListener("pointercancel",M),{get on(){return r},pos:s,set(b,S){r=b,e.hidden=!b,document.body.classList.toggle("walk",b),_(),u=null;for(let C in x)x[C]=0;if(b){let C=dv[S]||[0,23.6];s.x=C[0],s.z=C[1],o=a=0,l=$l(s.x,s.z)+1.65}i.fov=b?i.aspect<1?70:55:i.aspect<1?58:42,i.updateProjectionMatrix()},tick(b){let S=-h+(x.KeyW||x.ArrowUp?1:0)-(x.KeyS||x.ArrowDown?1:0),C=c+(x.KeyD?1:0)-(x.KeyA?1:0);o+=((x.ArrowLeft?1:0)-(x.ArrowRight?1:0))*b*1.8;let y=-Math.sin(o),g=-Math.cos(o),v=2.8*b;(S||C)&&fv(s,(y*S-g*C)*v,(g*S+y*C)*v),l+=($l(s.x,s.z)+1.65-l)*Math.min(1,b*10),i.position.set(s.x,l,s.z),i.lookAt(s.x+y*Math.cos(a),l+Math.sin(a),s.z+g*Math.cos(a))}}}function Ad({S:i,mesh:t,bx:e,lathe:n,tube:s,inst:r,wood:o,stone:a,gold:l,lacq:c,relief:h,vine:d,lotus:u,gv:f}){let p=o.clone();p.color.setHex(13212288),p.emissive.setHex(1837828),p.clearcoat=.15,p.roughness=.6;let x=(y,g,v)=>new B(y,g,v),m=y=>(y.castShadow=!1,y),_=n([[0,0],[.27,0],[.31,.05],[.3,.11],[.23,.17],[.215,.21],[0,.21]],32);function M(y,g,v,N){e(.66,.07,.66,a,y,g+.01,v),t(_,a,y,g+.03,v),t(n([[0,0],[.18,0],[.215,N*.14],[.232,N*.34],[.222,N*.55],[.19,N*.82],[.165,N-.04],[0,N-.04]],32),p,y,g+.23,v),e(.36,.09,.36,p,y,g+N+.21,v),e(.48,.11,.48,p,y,g+N+.3,v);for(let E of[-1,1])m(s([[y,g+N-.12,v+E*.14],[y,g+N-.02,v+E*.42],[y,g+N+.16,v+E*.6],[y,g+N+.06,v+E*.72],[y,g+N-.02,v+E*.62]],.085,.028,p,i,20,8))}let b;function S(){return b||(b=h(1.5,.42,(y,g,v)=>{y.strokeStyle=f(220),y.lineWidth=9,y.strokeRect(5,5,g-10,v-10),u(y,g/2,v/2,v*.34);for(let N of[-1,1])d(y,g/2+N*v*.5,v/2,g/2+N*g*.45,v/2,v*.22,4)},{depth:.04})),b.clone()}function C({z:y,fl:g,hw:v,hd:N,H:E,roofH:W,bays:Y}){let z=g+E+.45,K=N+1.35,j=v-.3,nt=v+1.35,Q=v*2/Y,ot=R=>z+W*Math.pow(Math.max(0,1-R/K),1.45),st=R=>K*(1-Math.pow(Math.max(0,Math.min(1,(R-z)/W)),1/1.45)),at=R=>j+(nt-j)*(R/K);for(let R of[0,.15,.3,.45,.6,.76,.92])for(let O of R?[-1,1]:[1]){let F=R*K,q=at(F)*2-.5,P=R?.07:.12,L=m(t(new Xe(P,P,q,Wt?8:16),p,0,ot(F)-(R?.21:.3),y+O*F));L.rotation.z=Math.PI/2}e(v*1.2,.05,.05,c,0,ot(0)-.47,y+.1),e(v*1.2,.02,.07,l,0,ot(0)-.5,y+.1);let k=[],X=10,U=Wt?.56:.36,w=new We,I=x(1,0,0);for(let R of[-1,1])for(let O=-nt+.3;O<=nt-.3;O+=U)for(let F=0;F<X;F++){let q=F/X*(K-.15),P=(F+1)/X*(K-.15);if(Math.abs(O)>at(q)-.12)continue;let L=x(O,ot(q)-.11,y+R*q),V=x(O,ot(P)-.11,y+R*P),$=V.clone().sub(L),H=$.length();$.normalize(),w.setFromAxisAngle(I,Math.atan2(-$.y,$.z)),k.push({p:L.add(V).multiplyScalar(.5),q:w.clone(),s:[1,1,H+.02]})}r(new Mn(.085,.05,1),p,k,!1);for(let R=0;R<=Y;R++){let O=Math.max(-v+.12,Math.min(v-.12,-v+R*Q)),F=[],q=ot(0)-.55;for(let P=g+E+.55;P<q-.2&&F.length<4;P+=.43){let L=Math.min(N-.05,st(P+.42)-.05);if(L<.35)break;F.push([P,L])}if(F.forEach(([P,L],V)=>{m(s([[O,P-.03,y-L-.12],[O,P+.04,y-L*.5],[O,P+.07,y],[O,P+.04,y+L*.5],[O,P-.03,y+L+.12]],V?.08:.11,V?.08:.11,p,i,24,Wt?10:14));let $=F[V+1],H=$?$[1]-.12:0;for(let lt of $?[-1,1]:[0]){let pt=($?$[0]:q)-P;e(.16,pt-.1,.18,p,O,P+pt/2+.03,y+lt*H),e(.23,.07,.27,p,O,P+pt-.13,y+lt*H)}}),F.length>1){let[P,L]=F[0],V=Math.min(1.5,(F[1][1]-.4)*2);if(V>.6)for(let $ of[-1,1]){let H=S();H.position.set(O+$*.06,P+.25,y),H.rotation.y=$*Math.PI/2,H.scale.x=V/1.5,H.castShadow=!1,i.add(H)}}for(let P of[-1,1]){let L=[];for(let V=0;V<=6;V++){let $=.12+V/6*(K-.4);L.push([O,ot($)-.4+Math.sin(V/6*Math.PI)*.04,y+P*$])}m(s(L,.085,.06,p,i,28,Wt?8:12))}}for(let R of[-1,1]){let O=N-1.1;e(v*2,.2,.14,p,0,g+E+.05,y+R*O),e(v*2,.025,.15,l,0,g+E-.06,y+R*O)}}return{column:M,khung:C,lim:p}}function Ed({mesh:i,rnd:t,mat:e,bodyMat:n}){let s=u=>new B(...u);function r(u,f,p,x,m=32,_=12){Wt&&(m=Math.ceil(m*.6),_=Math.max(5,Math.ceil(_*.6)));let M=new Xn(u.map(s)),b=new Un(M,m,1,_),S=b.attributes.position,C=new B,y=new B;for(let g=0;g<=m;g++){M.getPointAt(g/m,y);let v=f(g/m);for(let N=0;N<=_;N++){let E=g*(_+1)+N;C.fromBufferAttribute(S,E).sub(y).multiplyScalar(v).add(y),S.setXYZ(E,C.x,C.y,C.z)}}return b.computeVertexNormals(),i(b,p,0,0,0,x),M}let o=(u,f,p,x)=>r(u,m=>f*Math.pow(1-m,.8)+.004,p,x,20,7),a=(u,f,p,x,m,_,M)=>{let b=i(new tn(u,Wt?12:24,Wt?9:18),f,p,x,m,_);return M&&b.scale.set(...M),b},l=new xn;l.moveTo(-.5,0),l.quadraticCurveTo(-.35,.55,-.85,1.25),l.quadraticCurveTo(-.05,.95,.08,.6),l.quadraticCurveTo(.3,.75,.22,.95),l.quadraticCurveTo(.65,.55,.5,0),l.closePath();let c=new qn(l,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:Wt?3:6});c.translate(0,0,-.08);function h(u){a(.21,e,0,.04,0,u,[1.15,.95,.95]),r([[.05,.07,0],[.28,.07,0],[.46,.04,0],[.56,.1,0]],f=>.155-f*.07,e,u),a(.085,e,.55,.12,0,u,[1,.9,1.25]);for(let f of[-1,1])a(.038,e,.6,.15,f*.065,u),o([[.58,.15,f*.07],[.62,.24,f*.1],[.54,.27,f*.1],[.53,.21,f*.09]],.03,e,u);r([[0,-.06,0],[.2,-.17,0],[.38,-.23,0],[.5,-.2,0]],f=>.11-f*.065,e,u),o([[.18,-.13,0],[.32,-.15,0],[.42,-.11,0],[.47,-.14,0]],.04,e,u);for(let f of[-1,1]){o([[.44,0,f*.08],[.47,-.07,f*.095],[.45,-.13,f*.09]],.026,e,u),o([[.4,-.2,f*.05],[.44,-.14,f*.065],[.43,-.09,f*.062]],.018,e,u),o([[.1,0,f*.15],[.3,-.015,f*.14],[.48,-.01,f*.09],[.55,.04,f*.06]],.028,e,u),a(.052,e,.15,.135,f*.15,u);let p=i(new Ue(.058,.016,6,20),e,.165,.135,f*.178,u);p.rotation.y=f*.3,a(.02,e,.17,.135,f*.198,u),o([[.25,.17,f*.13],[.13,.26,f*.17],[0,.25,f*.2],[-.12,.33,f*.24]],.055,e,u),r([[.02,.2,f*.09],[-.14,.36,f*.13],[-.34,.45,f*.16],[-.52,.43,f*.18]],m=>.045*(1-m)+.008,e,u,24,8),o([[-.14,.36,f*.13],[-.16,.5,f*.17],[-.24,.57,f*.18]],.028,e,u),o([[-.33,.45,f*.16],[-.36,.56,f*.2],[-.46,.6,f*.22]],.022,e,u);let x=i(c,e,-.08,.1,f*.19,u);x.scale.set(.15,.17,.3),x.rotation.set(f*.7,0,.9);for(let m=0;m<6;m++){let _=.12-m*.065,M=.36+m%2*.12;o([[-.06,_,f*.17],[-.06-M*.45,_-.06,f*(.27+m*.008)],[-.06-M*.8,_+.02,f*.25],[-.06-M,_+.13-m*.012,f*.21]],.058,e,u)}o([[.52,.09,f*.1],[.62,-.02,f*.24],[.52,-.17,f*.34],[.34,-.2,f*.36],[.26,-.1,f*.34]],.022,e,u)}for(let f=-2;f<=2;f++)o([[.3-Math.abs(f)*.04,-.24,f*.045],[.24,-.38,f*.08],[.08,-.44,f*.11],[.04,-.36,f*.12]],.042,e,u);a(.052,e,.41,-.09,0,u)}function d(u,f,p,x){let[m,_,M]=f,b=(S,C,y)=>[m+S*x,_+C*x,M+y*x*p];r([b(0,0,.5),b(-.5,-.6,1.4),b(.1,-1.25,1.55),b(.45,-1.5,1.6)],S=>x*(.55-S*.27),e,u,16,10);for(let S=0;S<3;S++)o([b(-.45,-.55-S*.12,1.4),b(-1.1,-.5-S*.2,1.55),b(-1.55,-.2-S*.25,1.4)],.2*x,e,u);for(let S=-2;S<=2;S++)o([b(.42,-1.45,1.6+S*.12),b(.95,-1.45,1.6+S*.38),b(1.15,-1.9,1.6+S*.5)],.17*x,e,u)}return function({path:f,r:p,headDir:x,headScale:m,legs:_=[.3,.72],parent:M}){let b=new de;M.add(b);let S=z=>p*(z<.55?.18+1.5*z:1.005-(z-.55)*.35),C=r(f,S,n,b,140,18),y=C.getLength(),g=Math.floor(y/(p*.95)),v=new B(0,1,0);for(let z=1;z<g;z++){let K=z/g,j=C.getPointAt(K),nt=C.getTangentAt(K),Q=new B().crossVectors(nt,v).normalize(),ot=new B().crossVectors(Q,nt).normalize();ot.y<0&&(ot.negate(),Q.negate());let st=S(K),at=new We().setFromRotationMatrix(new he().makeBasis(nt,ot,new B().crossVectors(nt,ot))),k=i(c,e,0,0,0,b);k.position.copy(j).addScaledVector(ot,st*.86),k.quaternion.copy(at),k.scale.setScalar(st*(z%2?.95:1.25))}let N=C.getPointAt(0),E=C.getTangentAt(0).negate();for(let z=0;z<6;z++){let K=z*1.05,j=new B(Math.cos(K)*.35,Math.sin(K)*.9+.3,Math.sin(K*2)*.45);o([N.toArray(),N.clone().addScaledVector(E,p*2).addScaledVector(j,p*1.4).toArray(),N.clone().addScaledVector(E,p*3.4).addScaledVector(j,p*3).toArray()],p*.45,e,b)}for(let z of _){let K=C.getPointAt(z),j=S(z);for(let nt of[-1,1])d(b,[K.x,K.y,K.z+nt*j*.2],nt,j*1.15)}let W=new de;W.position.copy(C.getPointAt(1)),W.scale.setScalar(m),b.add(W);let Y=s(x).normalize();return W.rotation.order="YZX",W.rotation.y=Math.atan2(-Y.z,Y.x),W.rotation.z=Math.asin(Y.y),h(W),b}}function Cd(i,t){i.updateMatrixWorld(!0);let e=new Map,n=[],s=new B,r=o=>[o.type,o.color.getHex(),o.roughness,o.metalness,o.emissive&&o.emissive.getHex(),o.emissiveIntensity,o.map&&o.map.uuid,o.bumpMap&&o.bumpMap.uuid,o.alphaMap&&o.alphaMap.uuid,o.roughnessMap&&o.roughnessMap.uuid,o.metalnessMap&&o.metalnessMap.uuid,o.emissiveMap&&o.emissiveMap.uuid,o.transparent,o.clearcoat,o.side,o.envMapIntensity].join("|");i.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||t.has(o)||!o.material.isMeshStandardMaterial||!o.visible)return;s.setFromMatrixPosition(o.matrixWorld);let a=r(o.material)+"|"+o.castShadow+"|"+(s.z>7?2:s.z>-12?1:0);e.has(a)||e.set(a,{m:o.material,cast:o.castShadow,list:[]}),e.get(a).list.push(o)});for(let o of e.values()){let a=o.list.map(h=>{let d=h.geometry,u=new Ae,f=d.attributes.position.count;for(let p of["position","normal","uv"])u.setAttribute(p,d.attributes[p]?d.attributes[p].clone():new un(new Float32Array(f*2),2));if(u.setIndex(d.index?d.index.clone():[...Array(f).keys()]),u.applyMatrix4(h.matrixWorld),h.matrixWorld.determinant()<0){let p=u.index.array;for(let x=0;x<p.length;x+=3){let m=p[x];p[x]=p[x+2],p[x+2]=m}}return u}),l=md(a,!1);if(!l)continue;let c=new ie(l,o.m);c.castShadow=o.cast,c.receiveShadow=!0,c.matrixAutoUpdate=!1,i.add(c),n.push(...o.list),a.forEach(h=>h.dispose())}n.forEach(o=>o.parent.remove(o))}var ti=document.querySelector("#stage"),Ce=new Hl({antialias:!Wt,powerPreference:"high-performance"});Ce.setPixelRatio(Math.min(devicePixelRatio,Wt?1.35:2));Ce.shadowMap.enabled=!0;Ce.shadowMap.type=gs;Ce.toneMapping=vs;Ce.toneMappingExposure=.95;ti.appendChild(Ce.domElement);var $t=new $s;$t.fog=new qr(13621727,70,190);var On=new hn(50,1,.3,600),pe=(i,t,e)=>new B(i,t,e),zh=pe(.55,.62,.56).normalize(),Gh=new Fe({side:en,depthWrite:!1,fog:!1,uniforms:{sun:{value:zh},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun;uniform float night;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
  void main(){float y=max(d.y,0.);vec3 c=mix(vec3(.66,.74,.80),vec3(.13,.30,.58),pow(y,.55));
  float cl=smoothstep(.48,.82,fbm(d.xz/(y+.12)*1.4));c=mix(c,vec3(.92,.91,.89),cl*smoothstep(.02,.25,y)*.85);
  float s=max(dot(d,sun),0.);c+=vec3(1.,.75,.45)*(pow(s,600.)*3.+pow(s,8.)*.18);
  if(night>.5){vec3 k=mix(vec3(.035,.05,.11),vec3(.004,.008,.03),pow(y,.5));vec2 q=vec2(atan(d.z,d.x)*180.,d.y*220.);k+=step(.9965,h(floor(q)))*smoothstep(.05,.3,y)*.9;float mo=dot(d,normalize(vec3(-.35,.3,-.89)));k+=vec3(1.,.95,.8)*(smoothstep(.9993,.9996,mo)*1.6+pow(max(mo,0.),200.)*.18);c=mix(k,vec3(.02,.025,.05),cl*.5);}
  gl_FragColor=vec4(c,1.);}`});$t.add(new ie(new tn(300,48,24),Gh));{let i=new $s;i.add(new ie(new tn(50,32,16),Gh));let t=new ie(new Nn(48,32),new Wn({color:9071184}));t.rotation.x=-Math.PI/2,t.position.y=-2,i.add(t),$t.environment=new fr(Ce).fromScene(i,.02).texture,$t.environmentIntensity=.55}$t.add(new co(13623541,8018496,.7));var pv=$t.children[$t.children.length-1],is=new fo(16769720,2.8);is.position.copy(zh).multiplyScalar(60);is.castShadow=!0;is.shadow.mapSize.set(Wt?1024:2048,Wt?1024:2048);Ce.shadowMap.autoUpdate=!1;Ce.shadowMap.needsUpdate=!0;is.shadow.bias=-4e-4;is.shadow.normalBias=.03;Object.assign(is.shadow.camera,{left:-30,right:30,top:34,bottom:-30,near:10,far:140});$t.add(is);function vi(i,t,e,n=1,s=1,r=!0){let o=document.createElement("canvas");o.width=i,o.height=t,e(o.getContext("2d"),i,t);let a=new fi(o);return r&&(a.colorSpace=He),a.wrapS=a.wrapT=ki,a.repeat.set(n,s),a.anisotropy=Wt?4:16,a}var ic=(i,t,e,n,s)=>{for(let r=0;r<n;r++){let o=Lt()<.5?0:255;i.fillStyle="rgba("+o+","+o+","+o+","+Lt()*s+")",i.beginPath(),i.arc(Lt()*t,Lt()*e,.5+Lt()*3,0,7),i.fill()}};function kh(i,t,e,n,s,r,o){let a=l=>(c,h,d)=>{c.fillStyle=l?"#333":n,c.fillRect(0,0,h,d);let u=h/s,f=d/r;for(let p=0;p<r;p++)for(let x=-1;x<=s;x++){let m=x*u+(o&&p%2?u/2:0),_=Lt();c.fillStyle=l?"#bbb":e(_),c.fillRect(m+3,p*f+3,u-6,f-6)}ic(c,h,d,2600,l?.25:.16)};return{map:vi(1024,1024,a(!1),i,t),bumpMap:vi(1024,1024,a(!0),i,t,!1),bumpScale:2.5}}var ce=i=>new vn(i),Fd=i=>"rgb("+(150+i*40|0)+","+(68+i*24|0)+","+(44+i*14|0)+")",mv=ce(Object.assign({roughness:.82},kh(10,14,Fd,"#6b4a38",6,6,!1))),ji=ce(Object.assign({roughness:.9},kh(6,2,i=>"rgb("+(214+i*20|0)+","+(187+i*18|0)+","+(132+i*18|0)+")","#c9b68c",8,18,!0))),Sr=ce(Object.assign({roughness:.88},kh(5,2,Fd,"#cbbfa8",8,20,!0))),es=vi(512,512,(i,t,e)=>{i.fillStyle="#8f897c",i.fillRect(0,0,t,e),ic(i,t,e,5e3,.3)}),Le=ce({map:es,bumpMap:es,bumpScale:1.5,roughness:.85}),Pn=ce({map:es,color:12173988,roughness:.9}),gv=vi(512,512,(i,t,e)=>{i.fillStyle="#5a2a14",i.fillRect(0,0,t,e);for(let n=0;n<320;n++){let s=Lt()*t;i.strokeStyle=Lt()<.7?"rgba(20,6,0,.4)":"rgba(200,120,70,.16)",i.lineWidth=.5+Lt()*2.5,i.beginPath();for(let r=0;r<=e;r+=16)i.lineTo(s+Math.sin(r*.02+n)*4,r);i.stroke()}}),xi=new qe({map:gv,roughness:.45,clearcoat:.4,clearcoatRoughness:.3}),sc=new qe({color:7213578,roughness:.35,clearcoat:.7}),Tr=ce({color:14263872,metalness:1,roughness:.32}),jl=ce({color:7295536,metalness:.9,roughness:.45}),sn=ce({map:es,color:14275261,roughness:.9}),ts=ce({map:es,color:9075304,roughness:.8});function jt(i,t,e=0,n=0,s=0,r=$t){let o=new ie(i,t);return o.position.set(e,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),o}var Vh=(i,t,e,n=.04)=>Wt&&Math.min(i,t,e)<.16?new Mn(i,t,e):new _r(i,t,e,Wt?1:2,Math.min(n,i/2.1,t/2.1,e/2.1)),Ot=(i,t,e,n,s,r,o,a)=>jt(Vh(i,t,e),n,s,r,o,a),wr=(i,t,e,n=24)=>new Xe(i,t,e,n),Ui=(i,t=48)=>new ds(i.map(e=>new dt(e[0],e[1])),t),ei=i=>new tn(i,Wt?12:20,Wt?9:14);function rn(i,t,e,n,s=$t,r=48,o=12){Wt&&(r=Math.max(2,Math.ceil(r*.6)),o=Math.max(4,Math.ceil(o*.6)));let a=new Xn(i.map(u=>pe(...u))),l=new Un(a,r,1,o),c=l.attributes.position,h=pe(),d=pe();for(let u=0;u<=r;u++){a.getPointAt(u/r,d);let f=t+(e-t)*(u/r);for(let p=0;p<=o;p++){let x=u*(o+1)+p;h.fromBufferAttribute(c,x).sub(d).multiplyScalar(f).add(d),c.setXYZ(x,h.x,h.y,h.z)}}return jt(l,n,0,0,0,s)}var ni=(i,t,e,n=!0)=>{let s=new Kr(i,t,e.length),r=new je,o=new Vt;return e.forEach((a,l)=>{r.position.copy(a.p),r.scale.set(...a.s||[1,1,1]),a.q?r.quaternion.copy(a.q):r.rotation.set(...a.r||[0,0,0]),r.updateMatrix(),s.setMatrixAt(l,r.matrix),a.c!==void 0&&s.setColorAt(l,o.setHex(a.c))}),s.castShadow=n,s.receiveShadow=!0,$t.add(s),s},_v=vi(512,512,(i,t,e)=>{i.fillStyle="#56672f",i.fillRect(0,0,t,e);for(let n=0;n<9e3;n++){let s=Lt()*t,r=Lt()*e;i.strokeStyle="hsl("+(70+Lt()*30)+",40%,"+(20+Lt()*30)+"%)",i.beginPath(),i.moveTo(s,r),i.lineTo(s+Lt()*6-3,r-3-Lt()*8),i.stroke()}},40,40);jt(new Qe(260,260),ce({map:_v,roughness:1}),0,-.02,0).rotation.x=-Math.PI/2;jt(new Qe(26,46),mv,0,.01,-1).rotation.x=-Math.PI/2;Ot(3.2,.04,17,Le,0,.02,12.5);for(let i of[-1.75,1.75])Ot(.3,.1,17,Le,i,.05,12.5);var ns=new xn;ns.moveTo(-.1,.11);ns.lineTo(.1,.11);ns.lineTo(.1,-.05);ns.quadraticCurveTo(.07,-.13,0,-.16);ns.quadraticCurveTo(-.07,-.13,-.1,-.05);ns.closePath();var xv=Wt?new ps(ns,2).scale(1.3,1.3,1):new qn(ns,{depth:.028,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:4}),vv=ce({map:es,color:16777215,roughness:.78,side:Wt?ye:di}),Rd=vi(256,256,(i,t,e)=>{i.fillStyle="#4a2414",i.fillRect(0,0,t,e);for(let n=0;n<6;n++)for(let s=0;s<6;s++){let r=Lt();i.fillStyle="rgb("+(132+r*36|0)+","+(62+r*20|0)+","+(38+r*12|0)+")",i.fillRect(s*t/6+2,n*e/6+2,t/6-4,e/6-4)}}),yv=ce({map:Rd,emissiveMap:Rd,emissive:3815994,roughness:.95,side:ye}),Pd=[10242606,9059880,11032116,8206888,9652787,7289388,10510396];function rc(i,t,e,n,s,r,o,a){let l=p=>e+o*Math.pow(1-p,1.45),c=p=>(x,m)=>pe(i+x*(n+(s-n)*m),l(m)+a*m*m*m*Math.pow(Math.abs(x),5),t+p*m*r),h=p=>(x,m)=>pe(i+p*(n+(s-n)*m),l(m)+a*m*m*m*Math.pow(Math.abs(x),5),t-p*x*r*m),d=[],u=yv;for(let[p,x,m]of[[c(1),1,n+s],[c(-1),-1,n+s],[h(1),1,r],[h(-1),-1,r]]){let b=[],S=[],C=[];for(let v=0;v<=20;v++)for(let N=0;N<=48;N++){let E=p(N/48*2-1,v/20);b.push(E.x,E.y-.06,E.z),C.push(N/48*m*2/1.2,v/20*Math.hypot(r,o)/1.2)}for(let v=0;v<20;v++)for(let N=0;N<48;N++){let E=v*49+N,W=E+48+1;S.push(E,W,E+1,W,W+1,E+1)}let y=new Ae;y.setAttribute("position",new Qt(b,3)),y.setAttribute("uv",new Qt(C,2)),y.setIndex(S),y.computeVertexNormals(),jt(y,u).castShadow=!1;let g=Math.ceil(Math.hypot(r,o)/(Wt?.19:.14));for(let v=0;v<=g;v++){let N=.02+v/g*.98,E=p(-1,N).distanceTo(p(1,N)),W=Math.max(1,Math.round(E/(Wt?.27:.2)));for(let Y=0;Y<W;Y++){let z=-1+(Y+.5+v%2*.5)/W*2;if(z>1)continue;let K=p(z,N),j=p(Math.min(1,z+.01),N).sub(p(Math.max(-1,z-.01),N)).normalize(),nt=p(z,Math.min(1,N+.01)).sub(p(z,Math.max(0,N-.01))).normalize(),Q=pe().crossVectors(j,nt);Q.y<0&&Q.negate(),Q.normalize();let ot=nt.clone().negate(),st=pe().crossVectors(ot,Q).normalize(),at=new We().setFromRotationMatrix(new he().makeBasis(st,pe().crossVectors(Q,st),Q));at.multiply(new We().setFromAxisAngle(pe(1,0,0),.13)),d.push({p:K.addScaledVector(Q,-.012),q:at,c:Pd[Lt()*Pd.length|0]})}}}ni(xv,vv,d,!Wt);let f=e+o;Ot(n*2+.2,.34,.26,ts,i,f+.12,t),Ot(n*2+.4,.08,.34,sn,i,f+.32,t),Ot(n*2+.3,.06,.32,sn,i,f-.02,t);for(let p=-n+.3;p<n-.2;p+=.42)for(let x of[-1,1])jt(new Ue(.09,.025,8,20),sn,i+p,f+.13,t+x*.135);for(let p of[-1,1])for(let x of[-1,1]){let m=[];for(let y=0;y<=8;y++){let g=c(x)(p,y/8);m.push([g.x,g.y+.1,g.z])}rn(m,.14,.11,ts,$t,40),rn(m.map(y=>[y[0],y[1]+.12,y[2]]),.05,.05,sn,$t,40,8);let _=c(x)(p,1),M=pe(p*.75,0,x*.66),b=Math.min(1,r/3.9),S=(y,g)=>[_.x+M.x*y*b,_.y+g*b,_.z+M.z*y*b];if(rn([S(0,.1),S(.42,.24),S(.68,.6),S(.52,.95),S(.26,.9),S(.3,.72)],.13*b,.025*b,ts,$t,40),rn([S(.3,.2),S(.62,.3),S(.92,.55)],.06*b,.008,sn,$t,16,8),b<.9)continue;let C=c(x)(p,.62);jt(ei(.16),Pn,C.x,C.y+.33,C.z).scale.set(.8,1,1.1),jt(ei(.1),Pn,C.x+p*.08,C.y+.52,C.z+x*.07)}return f}var Uh=vi(512,512,(i,t,e)=>{i.fillStyle="#a3a29d",i.fillRect(0,0,t,e),ic(i,t,e,6e3,.16)}),Od=ce({map:Uh,bumpMap:Uh,bumpScale:1.2,roughness:.93}),Mv=vi(512,512,(i,t,e)=>{i.fillStyle="#777",i.fillRect(0,0,t,e);for(let n=-1;n<=8;n++)for(let s=-1;s<=8;s++){let r=s*64+n%2*32,o=n*64,a=i.createRadialGradient(r+14,o+32,4,r+14,o+32,46);a.addColorStop(0,"#ddd"),a.addColorStop(1,"#555"),i.fillStyle=a,i.beginPath(),i.arc(r,o+32,40,-Math.PI/2,Math.PI/2),i.fill(),i.strokeStyle="#222",i.lineWidth=5,i.stroke()}},44,3,!1),Sv=ce({map:Uh,bumpMap:Mv,bumpScale:5,roughness:.93}),Bd=Ed({mesh:jt,rnd:Lt,mat:Od,bodyMat:Sv});function Id(i,t,e,n,s){let r=(o,a)=>[i+n*s*o,t+a,e];Bd({path:[r(0,.62),r(.1,.28),r(.24,.62),r(.4,.2),r(.56,.66),r(.72,.22),r(.84,.45),r(.9,.78)],r:.14,headDir:[n,.1,0],headScale:.7,legs:[.4,.72],parent:$t})}function zd(i,t,e){jt(wr(.34,.34,.14,40),sc,i,t,e).rotation.x=Math.PI/2,jt(new Ue(.35,.05,10,40),Tr,i,t,e);for(let n=-5;n<=5;n++){let s=Math.PI/2+n*.36,r=.44;rn([[i+Math.cos(s)*r,t+Math.sin(s)*r,e],[i+Math.cos(s+.12)*(r+.14),t+Math.sin(s+.12)*(r+.14),e],[i+Math.cos(s)*(r+.3),t+Math.sin(s)*(r+.3),e]],.05,.004,Tr,$t,12,6)}Ot(.6,.2,.3,ts,i,t-.45,e)}var{column:Ql,khung:bv,lim:tb}=Ad({S:$t,mesh:jt,bx:Ot,lathe:Ui,tube:rn,inst:ni,wood:xi,stone:Le,gold:Tr,lacq:sc,relief:nn,vine:dn,lotus:$n,gv:Je});function Fh(i,t,e,n,s,r=0){let o=new de;o.position.set(i,t,e),o.rotation.y=r,$t.add(o),Ot(n,s,.07,xi,0,s/2,0,o);for(let[a,l]of[[s*.16,s*.22],[s*.38,s*.14]])Ot(n*.76,l,.03,sc,0,a,.045,o),jt(new Ue(Math.min(n,l)*.22,.016,8,24),Tr,0,a,.066,o);Ot(n*.8,s*.44,.02,ce({color:1313285,roughness:1}),0,s*.71,.036,o);for(let a=0;a<6;a++)Ot(.028,s*.44,.035,xi,-n*.4+n*.8*a/5,s*.71,.056,o);for(let a=0;a<7;a++)Ot(n*.8,.028,.03,xi,0,s*.5+s*.42*a/6,.056,o)}function Tv({z:i,floor:t,hw:e,hd:n,H:s,roofH:r,bays:o,open:a,mo:l}){Ot(e*2+1.4,t,n*2+1.4,Sr,0,t/2,i),Ot(e*2+1.6,.14,n*2+1.6,Le,0,t,i);let c=t+.07,h=e*2/o;for(let x=0;x<=o;x++){let m=-e+x*h;Ql(m,c,i+n,s),Ql(m,c,i+n-1.1,s),Ql(m,c,i-n,s),n>3&&Ql(m,c,i-.2,s)}for(let x of[-1,1]){Ot(.3,s+.3,n*2+.5,Sr,x*(e+.48),c+s/2+.15,i);let m=new de;m.position.set(x*(e+.65),c+s*.55,i),m.rotation.y=x*Math.PI/2,$t.add(m),jt(new Ue(.55,.08,10,40),sn,0,0,0,m),jt(new Nn(.55,40),ce({color:1839114}),0,0,-.01,m);for(let _ of[0,1,2,3])Ot(1.05,.07,.05,sn,0,0,.02,m).rotation.z=_*Math.PI/4}a||Ot(e*2+1.2,s+.3,.3,Sr,0,c+s/2+.15,i-n-.5);let d=i+n-1.1,u=(o-1)/2;for(let x=0;x<o;x++){let m=-e+x*h,_=4,M=(h-.4)/_;for(let b=0;b<_;b++)l.includes(x)?(b===0||b===3)&&Fh(m+.2+(b===0?0:h-.4),c,d-M/2,M,s-.45,b===0?Math.PI/2:-Math.PI/2):Fh(m+.2+M*(b+.5),c,d,M-.015,s-.45);Ot(h-.2,.16,.16,xi,m+h/2,c+s-.28,d)}for(let x of[i+n,i+n-1.1,i-n])Ot(e*2+.5,.26,.2,xi,0,c+s+.33,x);for(let x=0;x<=o;x++){let m=-e+x*h;rn([[m,c+s-.1,i+n],[m,c+s+.3,i+n+.45],[m,c+s+.2,i+n+.9]],.11,.05,xi,$t,20,8)}let f=nn(e*2,.34,(x,m,_)=>{dn(x,8,_/2,m-8,_/2,_*.24,o*8),x.strokeStyle=Je(220),x.lineWidth=8,x.strokeRect(4,4,m-8,_-8)},{depth:.04});f.position.set(0,c+s+.02,i+n+.11),$t.add(f),bv({z:i,fl:c,hw:e,hd:n,H:s,roofH:r,bays:o});let p=rc(0,i,c+s+.45,e-.3,e+1.35,n+1.35,r,.75);return Id(-e+.6,p+.3,i,1,e-1.3),Id(e-.6,p+.3,i,-1,e-1.3),zd(0,p+.95,i),c}var wv=[{z:1.6,floor:.6,hw:9.2,hd:4.2,H:2.8,roofH:2.7,bays:5,open:!0,mo:[1,2,3]},{z:-8.2,floor:1.15,hw:7.8,hd:2.8,H:2.95,roofH:2.4,bays:5,open:!0,mo:[1,2,3]},{z:-17,floor:1.7,hw:6.4,hd:3,H:3.15,roofH:2.6,bays:3,mo:[0,1,2]}];for(let i of wv)Tv(i);function Ar(i,t,e,n,s=0,r=!0){let o=Math.ceil((e-t)/.14),a=(e-t)/o;for(let h=0;h<o;h++)Ot(n,a*(h+1),.34,Le,s,t+a*(h+1)/2,i+(o-1-h)*.32);if(!r)return;let l=o*.32,c=e-t;for(let h of[-1,1]){let d=s+h*(n/2+.28),u=new xn;u.moveTo(-.45,0),u.lineTo(-.45,c+.16),u.lineTo(.05,c+.16),u.lineTo(l,.24),u.lineTo(l+.62,.24),u.lineTo(l+.62,0);let f=jt(new qn(u,{depth:.44,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),Od,d+.22,t,i-.17);f.rotation.y=-Math.PI/2;let p=(x,m)=>[d,t+c+.16-(c-.08)*x+m,i-.17+.05+(l-.05)*x];Bd({path:[[d,t+c+.3,i-.55],p(.05,.2),p(.25,.12),p(.45,.28),p(.65,.14),p(.84,.3),[d,t+.55,i+l-.1],[d,t+.98,i+l+.08]],r:.135,headDir:[h*.14,.12,1],headScale:.84,legs:[.36,.7],parent:$t})}}Ar(6.68,0,.67,3);for(let i of[-3.68,3.68])Ar(6.68,0,.67,2.2,i,!1);Ot(12.4,.67,1.7,Le,0,.335,-3.95);Ot(12.4,1.22,1.9,Le,0,.61,-12.55);Ar(-4.53,.67,1.22,2.6);for(let i of[-3.5,3.5])Ar(-4.53,.67,1.22,2,i,!1);Ar(-13.13,1.22,1.77,2.6);for(let i of[-3.5,3.5])Ar(-13.13,1.22,1.77,2,i,!1);function Ld(i,t,e,n){Ot(n+.3,.5,n+.3,Le,i,.25,t),Ot(n,e,n,ji,i,e/2+.4,t);for(let s of[.7,e-.2,e+.4])Ot(n+.16,.14,n+.16,sn,i,s,t);Ot(n+.06,.5,n+.06,ts,i,e+.75,t),Ot(n+.24,.1,n+.24,sn,i,e+1.05,t),jt(Ui([[0,0],[n*.34,0],[n*.22,.12],[n*.44,.26],[n*.3,.3],[0,.3]]),Pn,i,e+1.1,t),jt(Ui([[0,0],[n*.2,.02],[n*.36,.2],[n*.3,.42],[n*.1,.62],[0,.72]]),sn,i,e+1.38,t);for(let s=0;s<8;s++){let r=new de;r.position.set(i,e+1.4,t),r.rotation.y=s*Math.PI/4,$t.add(r);let o=jt(new $e(n*.13,.42,4),Pn,0,.14,n*.34,r);o.rotation.x=.35,o.scale.z=.4}}function Dd(i,t,e,n,s,r){jt(Vh(s+.08,r+.08,.06),Le,t,e,n-.02);let o=nn(s,r,(a,l,c)=>{Rn(a,0,0,l,c,l*.14),[...i].forEach((h,d)=>Qn(a,h,l/2,c*.09+d*c*.82/(i.length-1),Math.min(l*.58,c/i.length*.8)))},{depth:.04});o.position.set(t,e,n+.02),$t.add(o)}function Gd(i,t,e,n,s){rc(i,t,e,n*.6,n,s,.75,.35)}function Bo(i,t,e,n){let s=Math.hypot(e-i,n-t),r=-Math.atan2(n-t,e-i),o=(i+e)/2,a=(t+n)/2;Ot(s,1.5,.3,ji,o,.75,a).rotation.y=r,Ot(s,.3,.36,Sr,o,.15,a).rotation.y=r,Ot(s,.16,.5,ts,o,1.58,a).rotation.y=r,Ot(s,.1,.3,sn,o,1.71,a).rotation.y=r;let l=Math.floor(s/3.2);for(let c=1;c<l;c++){let h=c/l;Ot(.46,1.9,.46,ji,i+(e-i)*h,.95,t+(n-t)*h),jt(Ui([[0,0],[.3,0],[.34,.1],[.1,.3],[0,.4]],16),ts,i+(e-i)*h,1.9,t+(n-t)*h)}}var Ee=21.5;Bo(-13,Ee,-5.6,Ee);Bo(5.6,Ee,13,Ee);Bo(-13,-23.5,-13,Ee);Bo(13,-23.5,13,Ee);Bo(-13,-23.5,13,-23.5);function Av(){for(let e of[-1,1])Ld(e*2.25,Ee,4.2,.95),Ld(e*5.2,Ee,2.9,.75),Ot(2.1,2.4,.4,ji,e*3.72,1.2,Ee),Ot(1.1,1.75,.46,ce({color:1181956}),e*3.72,.88,Ee),jt(new Ue(.55,.09,8,32,Math.PI),sn,e*3.72,1.76,Ee+.24),jt(new Nn(.55,32,0,Math.PI),ce({color:1181956}),e*3.72,1.76,Ee+.232),Ot(2.3,.3,.5,sn,e*3.72,2.5,Ee),Gd(e*3.72,Ee,2.65,1.25,.65),Fh(e*1.72,.05,Ee-.85,1.65,2.95,-e*Math.PI/2);Ot(3.6,.42,.55,ji,0,3.45,Ee),Ot(3.7,.12,.65,sn,0,3.7,Ee),Ot(3,.95,.4,ji,0,4.2,Ee),Ot(3.7,.16,.65,sn,0,4.75,Ee);let i=rc(0,Ee,4.85,1.35,2.35,.95,1,.5);zd(0,i+.75,Ee);let t=nn(2.8,.78,(e,n,s)=>{Rn(e,0,0,n,s,s*.16),["\u5802","\u7960","\u65CF","\u5B8B"].forEach((r,o)=>Qn(e,r,n*.17+o*n*.22,s/2,s*.52))},{depth:.05});t.position.set(0,4.2,Ee+.23),$t.add(t),Dd("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB",2.25,2.45,Ee+.6,.62,3.1),Dd("\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE",-2.25,2.45,Ee+.6,.62,3.1)}function Ev(i){Ot(3.8,.3,.9,Le,0,.15,i),Ot(3.4,.35,.6,Sr,0,.47,i),Ot(3,1.55,.34,ji,0,1.42,i);for(let t of[-1,1]){Ot(.34,2,.46,ji,t*1.66,1.64,i),jt(Ui([[0,0],[.24,0],[.28,.1],[.08,.28],[0,.45]],20),Pn,t*1.66,2.64,i);let e=new ie(new Ue(.34,.12,12,32),Pn);e.position.set(t*1.98,.95,i),e.castShadow=!0,$t.add(e)}Ot(3.3,.16,.5,sn,0,2.27,i),Gd(0,i,2.38,1.7,.45);for(let t of[1,-1]){let e=nn(2.7,1.35,(n,s,r)=>{Rn(n,0,0,s,r,r*.13),n.strokeStyle=Je(230),n.lineWidth=r*.035,n.beginPath(),n.arc(s/2,r/2,r*.3,0,7),n.stroke(),Qn(n,t>0?"\u798F":"\u58FD",s/2,r/2,r*.36);for(let o of[-1,1])$n(n,s/2+o*s*.31,r/2,r*.14),dn(n,s/2+o*r*.36,r*.3,s/2+o*s*.42,r*.3,r*.07,3),dn(n,s/2+o*r*.36,r*.7,s/2+o*s*.42,r*.7,r*.07,3)},{depth:.06});e.position.set(0,1.45,i+t*.2),t<0&&(e.rotation.y=Math.PI),$t.add(e)}}var kd=[];function Cv(i,t){Ot(2.2,.22,2.2,Le,i,.11,t),Ot(1.6,.22,1.6,Le,i,.33,t);for(let n=0;n<3;n++){let s=n*2.094+Math.PI/2,r=Math.cos(s),o=Math.sin(s);rn([[i+r*.5,1.15,t+o*.5],[i+r*.76,.86,t+o*.76],[i+r*.55,.62,t+o*.55],[i+r*.68,.45,t+o*.68]],.17,.09,jl,$t,24)}jt(Ui([[0,.85],[.55,.9],[.85,1.15],[.92,1.45],[.76,1.66],[.7,1.76],[.88,1.84],[.9,1.93],[.74,1.93],[.66,1.78],[0,1.76]],80),jl,i,0,t);for(let[n,s]of[[.87,1.18],[.9,1.5],[.89,1.93]]){let r=jt(new Ue(n,.03,8,72),Tr,i,s,t);r.rotation.x=Math.PI/2}for(let n of[-1,1])rn([[i+n*.82,1.6,t],[i+n*1.2,1.78,t],[i+n*1.24,2.16,t],[i+n*.98,2.3,t],[i+n*.82,1.98,t]],.1,.07,jl,$t,32);jt(wr(.7,.7,.04,48),ce({color:10129542,roughness:1}),i,1.8,t);let e=[];for(let n=0;n<46;n++){let s=Lt()*6.28,r=Math.sqrt(Lt())*.42;e.push({p:pe(i+Math.cos(s)*r,2.12,t+Math.sin(s)*r),r:[Math.sin(s)*r*.35,0,-Math.cos(s)*r*.35]})}ni(wr(.012,.012,.66,6),ce({color:9196326,roughness:.9}),e),ni(ei(.022),ce({color:16734740,emissive:16730632,emissiveIntensity:5}),e.map(n=>({p:pe(n.p.x+Math.sin(n.r[2])*-.33,n.p.y+.33,n.p.z+Math.sin(n.r[0])*.33)})),!1),kd.push(pe(i,2.5,t))}Cv(0,11.2);function Rv(i,t,e){let n=new de;n.position.set(i,0,t),n.rotation.y=e,$t.add(n),Ot(1.7,.2,.9,Le,0,.1,0,n),jt(ei(.6),Pn,0,.42,0,n).scale.set(1.15,.5,.75),jt(ei(.2),Pn,0,.5,.56,n).scale.set(.9,.8,1.4),Ot(1.1,1.6,.22,Le,0,1.45,0,n),jt(wr(.55,.55,.22,32,1),Le,0,2.25,0,n).rotation.x=Math.PI/2;let s=vi(512,768,(r,o,a)=>{r.fillStyle="#77736a",r.fillRect(0,0,o,a),ic(r,o,a,3e3,.25),r.strokeStyle="#3b372f",r.lineWidth=10,r.strokeRect(20,20,o-40,a-40),r.fillStyle="#2c2821",r.textAlign="center",r.font="90px Tho, serif",r.fillText("\u529F\u5FB7",o/2,120),r.font="30px Tho, serif";for(let l=0;l<9;l++)for(let c=0;c<14;c++)r.fillText("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE"[Lt()*14|0],70+l*47,210+c*37)});jt(new Qe(.95,1.45),ce({map:s,roughness:.8}),0,1.45,.115,n)}function Pv(i,t){Ot(1.5,.3,1.5,Le,i,.15,t),Ot(1.15,1.2,1.15,Sr,i,.9,t),Ot(.55,.6,1.18,ce({color:853508}),i,.72,t),jt(ei(.16),ce({color:16742944,emissive:16734728,emissiveIntensity:3}),i,.5,t+.45).scale.y=.5,Ot(1.35,.12,1.35,sn,i,1.56,t),rc(i,t,1.65,.2,.85,.85,.7,.3),jt(Ui([[0,0],[.14,0],[.18,.12],[.06,.24],[.1,.32],[0,.44]],16),Pn,i,2.4,t)}function Iv(i,t){Ot(.55,.2,.55,Le,i,.1,t),jt(wr(.12,.17,.9,8),Pn,i,.65,t),Ot(.5,.1,.5,Le,i,1.15,t),Ot(.34,.36,.34,ce({color:16769704,emissive:16756816,emissiveIntensity:.9}),i,1.38,t);for(let e of[-1,1])for(let n of[-1,1])Ot(.07,.4,.07,Le,i+e*.18,1.38,t+n*.18);jt(new $e(.48,.34,4),Pn,i,1.76,t).rotation.y=Math.PI/4,jt(ei(.09),Pn,i,1.97,t)}for(let i of[-1,1])for(let t of[9,14.2])Iv(i*5,t);var Vd=[];for(let i of[-1,1])for(let t of[5.6,7.4,9.2]){jt(Ui([[0,0],[.26,0],[.42,.22],[.36,.46],[.4,.52],[0,.48]],24),ce({color:3099243,roughness:.2}),i*t,0,7.6),rn([[i*t,.45,7.6],[i*t+.14,.75,7.6],[i*t-.08,1,7.6],[i*t,1.2,7.6]],.07,.025,xi,$t,16,6);for(let[n,s,r]of[[.22,.8,.22],[-.24,1.02,.2],[0,1.28,.25]])for(let o=0;o<150;o++){let a=Lt()*6.28,l=Math.sqrt(Lt())*r;Vd.push({p:pe(i*t+n+Math.cos(a)*l,s+(Lt()-.5)*.1+(r-l)*.25,7.6+Math.sin(a)*l),r:[Lt()*.8-.4,Lt()*6,0],c:[4025128,5078318,3431458][Lt()*3|0]})}}function Hh(i,t,e){let n=new Qe(t,i,2,8);n.translate(0,i/2,0);let s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)/i;s.setX(r,s.getX(r)*Math.sin(Math.PI*(.06+o*.92))),s.setZ(r,-e*o*o*i-Math.abs(s.getX(r))*.35)}return n.computeVertexNormals(),n}var Wh=ce({color:16777215,roughness:.65,side:ye}),Xh=[],Hd=[];function Nh(i,t,e){rn([[i,0,t],[i+.06,e*.5,t],[i-.03,e,t]],.17,.12,ce({map:es,color:10986893,roughness:.9}),$t,24,12);for(let n=.35;n<e-.4;n+=.32){let s=jt(new Ue(.155-n/e*.035,.014,6,20),ts,i+.05*Math.sin(n/e*3),n,t);s.rotation.x=Math.PI/2}rn([[i-.03,e,t],[i-.03,e+.9,t]],.13,.08,ce({color:7311162,roughness:.5}),$t,8,12);for(let n=0;n<11;n++){let s=n*2.4,r=2.1+Lt()*.6,o=.6+Lt()*.7,a=pe(Math.cos(s),0,Math.sin(s)),l=c=>pe(i-.03,e+.85,t).addScaledVector(a,r*c).add(pe(0,o*Math.sin(c*2.2)-c*c*.9,0));rn([0,.33,.66,1].map(c=>l(c).toArray()),.035,.008,ce({color:5599788}),$t,16,6);for(let c=2;c<30;c++)for(let h of[-1,1]){let d=c/30,u=pe(-a.z*h,-.45,a.x*h).addScaledVector(a,.7).normalize(),f=new We().setFromUnitVectors(pe(0,1,0),u),p=Math.sin(Math.PI*d)*.75+.3;Xh.push({p:l(d),q:f,s:[p,p,p],c:[5208612,6130220,4483872][Lt()*3|0]})}}for(let n=0;n<26;n++)jt(ei(.055),ce({color:9086266,roughness:.4}),i+Lt()*.4-.2,e-.05-Lt()*.4,t+Lt()*.4-.2)}for(let i of[-1,1])Nh(i*11.3,7,6.2),Nh(i*10.6,12,5.4),Nh(i*11.6,17.5,6.8);function Wd(i,t){let e=ce({map:es,color:11774096,roughness:.95}),n=(s,r,o,a,l)=>{let c=s.clone().addScaledVector(r,o),h=s.clone().lerp(c,.5).add(pe(Lt()*.3-.15,Lt()*.15,Lt()*.3-.15));if(rn([s.toArray(),h.toArray(),c.toArray()],a,a*.68,e,$t,10,8),l>0)for(let d=0;d<3;d++){let u=d*2.09+Lt();n(c,pe(Math.cos(u)*.75,.6+Lt()*.4,Math.sin(u)*.75).normalize(),o*.74,a*.66,l-1)}else{for(let d=0;d<16;d++){let u=d*2.4,f=new We().setFromUnitVectors(pe(0,1,0),pe(Math.cos(u),.15+Lt()*.6,Math.sin(u)).normalize());Xh.push({p:c.clone(),q:f,s:[1.9,1.05,1],c:[4155942,5406509,3562016][Lt()*3|0]})}for(let d=0;d<6;d++){let u=c.clone().add(pe(Lt()*.3-.15,.2+Lt()*.12,Lt()*.3-.15));for(let f=0;f<5;f++)Hd.push({p:u,r:[-1.25,f*1.2566,0],c:16643812});jt(ei(.022),ce({color:15910202,emissive:3811328}),u.x,u.y+.012,u.z)}}};n(pe(i,0,t),pe(.05,1,0).normalize(),1.2,.26,2)}Wd(-10,10);Wd(8.6,15);Pv(9.6,9.5);var Lv=()=>{Rv(-9.2,13.5,Math.PI/2.4),Ev(16.6),Av()};ni(new Qe(.09,.06),Wh,Vd);var Xd=[];for(let i=0;i<75;i++){let t=i%3,e=t===0?-15-Lt()*14:t===1?15+Lt()*14:Lt()*46-23,n=t===2?-27-Lt()*14:Lt()*52-24,s=3+Lt()*4.5;if(!(t===1&&n<14)){rn([[e,0,n],[e+Lt()-.5,s*.6,n+Lt()-.5]],.16,.06,xi,$t,4,5);for(let r=0;r<(Wt?90:300);r++){let o=Lt()*6.28,a=Math.acos(Lt()*2-1),l=Math.cbrt(Lt())*(1.3+s*.18);Xd.push({p:pe(e+Math.sin(a)*Math.cos(o)*l,s*.72+Math.cos(a)*l*.8,n+Math.sin(a)*Math.sin(o)*l),r:[Lt()*3,Lt()*3,Lt()*3],c:[3101216,4287016,5668911,2770972][Lt()*4|0]})}}}ni(new Qe(.34,.16).scale(Wt?1.8:1,Wt?1.8:1,1),Wh,Xd,!Wt);ni(Hh(.55,.11,.25),Wh,Xh);ni(Hh(.1,.065,-.25),ce({color:16777215,roughness:.5,side:ye,emissive:2762780}),Hd,!1);{let i=Ee+3.2,t=7.5,e=Wt?new ie(new Nn(t,48,Math.PI,Math.PI),ce({color:2046771,roughness:.05,metalness:.6})):new Uo(new Nn(t,64,Math.PI,Math.PI),{textureWidth:512,textureHeight:512,color:5269596});e.rotation.x=-Math.PI/2,e.position.set(0,.04,i),$t.add(e);let n=[];for(let o=0;o<=64;o++){let a=o/64*Math.PI;n.push([Math.cos(a)*t,.14,i+Math.sin(a)*t])}rn(n,.22,.22,Le,$t,120),Ot(t*2+.4,.32,.4,Le,0,.14,i);for(let o=0;o<=14;o++){let a=-t+o*t*2/14;Ot(.16,.7,.16,Le,a,.55,i-.05),jt(ei(.11),Pn,a,.98,i-.05)}Ot(t*2,.1,.1,Le,0,.72,i-.05);let s=[],r=[];for(let o=0;o<90;o++){let a=.15+Lt()*2.84,l=1.5+Lt()*(t-2.2);if(Math.abs(Math.cos(a)*l)<2.4&&Lt()<.8)continue;let c=pe(Math.cos(a)*l,.07+Lt()*.04,i+Math.sin(a)*l),h=.5+Lt()*.8;if(s.push({p:c,r:[0,Lt()*6,0],s:[h,1,h],c:[4156972,5603894,3498026][Lt()*3|0]}),o%6===0)for(let d=0;d<14;d++)r.push({p:c.clone().add(pe(0,.12,0)),r:[d<8?-1:-.45,d*.83,0],s:[1,1,1],c:d<8?15699888:16368597})}ni(new Xe(.34,.34,.012,20,1,!1,.35,5.7),ce({roughness:.6}),s),ni(Hh(.24,.13,-.3),ce({roughness:.5,side:ye,emissive:2755092}),r)}var qd=vi(128,128,i=>{for(let t=0;t<26;t++){let e=34+Lt()*60,n=34+Lt()*60,s=14+Lt()*24,r=i.createRadialGradient(e,n,0,e,n,s);r.addColorStop(0,"rgba(255,255,255,.11)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}}),Dv=Array.from({length:140},(i,t)=>{let e=new Ci(new ui({map:qd,transparent:!0,depthWrite:!1,opacity:0,color:15131358}));return $t.add(e),{s:e,a:t/140*6}}),br=Wt?{render:()=>Ce.render($t,On),setSize(){},setPixelRatio(){},addPass(){}}:new Zl(Ce,new Ie(1,1,{type:Be,samples:4}));br.setPixelRatio(Ce.getPixelRatio());Wt||(br.addPass(new Jl($t,On)),br.addPass(new gr(new dt(512,512),.18,.5,.96)),br.addPass(new Kl));var Oh={toancanh:[23,21,43,0,1.5,-1,16],cong:[0,4.2,37,0,3.4,21,6.4],san:[0,4.8,18.8,0,2.6,2,9.5],luhuong:[3.6,3.2,16,-.2,1.7,10.7,2.2],tienduong:[0,3.2,11.5,0,2.4,-6,5.5],tdtrong:[0,2.45,4.1,0,1.6,-1,2.8,1.05],chiengtrong:[2.7,2.8,1.8,5.9,1.7,-1.5,1.7,1],trongchuong:[-2.7,2.8,1.8,-5.9,1.7,-1.5,1.7,1],trungduong:[0,3.2,-5.6,0,2.55,-9.2,2.2,1.2],haucung:[0,3.55,-14.7,0,3.25,-19.3,1.45,1.1],phan:[4.3,3.1,4.1,8.2,1.85,1.1,1.8,1],banda:[-3.6,3.2,20.2,-8,.6,16,2,1.1],maigo:[0,1.9,4.5,0,4.1,-.4,1.2,1],bacap:[31,11,-5,0,2.6,-8,13]},Ts="cong",ec=0,nc=0,Mr=!0,Nd=pe(0,0,0),vr=pe(0,0,0),yr=pe(0,0,0),tc=pe(0,0,0);function Nv(){let i=Oh[Ts];tc.set(i[3],i[4],i[5]),yr.set(i[0],i[1],i[2]).sub(tc);let t=i[6]/(Math.tan(On.fov*Math.PI/360)*On.aspect),e=yr.length();t>e&&yr.multiplyScalar(Math.min(t,e*(i[7]||(Ts==="san"||Ts==="tienduong"||Ts==="luhuong"?1.15:2.2)))/e),yr.add(tc),i[1]<6&&(yr.y=i[1])}var ws=null,Bh=0,Ni=wd({C:On,box:ti});ti.addEventListener("pointerdown",i=>{Ni.on||(ws=i.clientX,Bh=i.clientY,ti.setPointerCapture(i.pointerId))});ti.addEventListener("pointermove",i=>{ws!==null&&(ec=Math.max(-1.2,Math.min(1.2,ec+(i.clientX-ws)*.005)),nc=Math.max(-.35,Math.min(.5,nc+(i.clientY-Bh)*.004)),ws=i.clientX,Bh=i.clientY)});ti.addEventListener("pointerup",()=>ws=null);ti.addEventListener("pointercancel",()=>ws=null);function Yd(){let i=ti.clientWidth,t=ti.clientHeight;Ce.setSize(i,t,!1),br.setSize(i,t),Ce.domElement.style.width=i+"px",Ce.domElement.style.height=t+"px",On.aspect=i/t,On.fov=document.body.classList.contains("walk")?i<t?70:55:i<t?58:42,On.updateProjectionMatrix()}new ResizeObserver(Yd).observe(ti);Yd();var Di=null,Ud=performance.now();function Zd(i){let t=Math.min(.05,(i-Ud)/1e3);Ud=i;let e=i/1e3;Nv();let n=Mr?1:1-Math.pow(.12,t);if(Mr=!1,Nd.lerp(yr,n),vr.lerp(tc,n),!Ni.on){let s=Nd.clone().sub(vr),r=s.length(),o=Math.atan2(s.x,s.z)-ec,a=Math.max(.02,Math.min(1.4,Math.asin(s.y/r)+nc));On.position.set(vr.x+r*Math.cos(a)*Math.sin(o),vr.y+r*Math.sin(a),vr.z+r*Math.cos(a)*Math.cos(o)),On.lookAt(vr)}Ni.on&&Ni.tick(t);for(let s of Dv){let r=(e*.7+s.a)%6,o=r/6,a=kd[0];s.s.position.set(a.x+Math.sin(r*1.6+s.a)*.25*o+o*o*.9,a.y+r*.55,a.z+Math.cos(r*1.3+s.a*2)*.2*o);let l=.12+o*1.1;s.s.scale.set(l,l*1.4,1),s.s.material.opacity=Math.min(1,o*8)*(1-o)*.28}Di&&Di.tick(t,e),br.render(),requestAnimationFrame(Zd)}new FontFace("Tho","url("+xd+")").load().then(i=>document.fonts.add(i)).catch(()=>{}).then(()=>{Lv(),yd({S:$t,mesh:jt,bx:Ot,cyl:wr,lathe:Ui,ball:ei,tube:rn,rb:Vh,inst:ni,wood:xi,lacq:sc,gold:Tr,bronze:jl,M:ce,V3:pe}),Cd($t,new Set),Ce.shadowMap.needsUpdate=!0,Di=Sd({S:$t,C:On,R:Ce,box:ti,sun:is,hemi:pv,skyMat:Gh,smokeT:qd,sunDir:zh}),window.NhaTho.ready=!0,requestAnimationFrame(Zd)});window.NhaTho={view(i,t){Oh[i]&&(Ni.on&&(Ni.set(!1),Mr=!0),Ts=i,ec=nc=0,t&&(Mr=!0),Di&&Di.stop(i))},mode(i){Di&&Di.mode(i),Ce.shadowMap.needsUpdate=!0},muc:Ph,cam(i,t){Ni.set(!1),Ts="_",Oh._=[...i,...t,.1,1],Mr=!0},get info(){Ce.info.autoReset=!1,Ce.info.reset(),Ce.render($t,On);let i={calls:Ce.info.render.calls,tris:Ce.info.render.triangles};return Ce.info.autoReset=!0,i},walk(i){Ni.set(i,Ts),ws=null,i||(Mr=!0),Di&&Di.stop(null)},get pos(){return Ni.pos},ready:!1};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
