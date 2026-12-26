(()=>{var vd=0,Lu=1,Md=2;var sr=1,Sd=2,no=3,Hn=0,Sn=1,ft=2,cs=0,io=1,ls=2,Nu=3,Du=4,Td=5;var rr=100,bd=101,wd=102,Ad=103,Ed=104,Rd=200,Cd=201,Pd=202,Id=203,Uu=204,Fu=205,Ld=206,Nd=207,Dd=208,Ud=209,Fd=210,Od=211,Bd=212,zd=213,Gd=214,Hc=0,Wc=1,Xc=2,Ur=3,qc=4,Yc=5,Zc=6,Kc=7,Ou=0,kd=1,Vd=2,Fi=0,Aa=1,Ea=2,Ra=3,or=4,Ca=5,Pa=6,Ia=7,yu="attached",Hd="detached",Bu=300,hs=301,ws=302,La=303,Na=304,Fn=1e3,ti=1001,Fr=1002,Xt=1003,so=1004;var Da=1005;var dn=1006,_l=1007;var Oi=1008;var Wn=1009,zu=1010,Gu=1011,ro=1012,yl=1013,Si=1014,Rn=1015,mn=1016,vl=1017,Ml=1018,ar=1020,ku=35902,Vu=35899,Hu=1021,Wu=1022,ri=1023,Ni=1026,Bi=1027,Sl=1028,Tl=1029,As=1030,bl=1031;var wl=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,Al=35840,El=35841,Rl=35842,Cl=35843,Pl=36196,Il=37492,Ll=37496,Nl=37488,Dl=37489,za=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,zl=37811,Gl=37812,kl=37813,Vl=37814,Hl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,Kl=37821,Jl=36492,$l=36494,jl=36495,Ql=36283,eh=36284,Ga=36285,th=36286,Wd=2200,Xd=2201,nh=2202,Xs=2300,qs=2301,kc=2302,vu=2303,Hs=2400,Ws=2401,Ko=2402,ih=2500,qd=2501,Xu=0,ka=1,oo=2,Yd=3200;var sh=0,Zd=1,Ti="",Ct="srgb",On="srgb-linear",Jo="linear",Ut="srgb";var Vc=7680;var Kd=519,Jd=512,$d=513,jd=514,qu=515,Qd=516,ep=517,Yu=518,Zu=519,Ku=35044;var Ju="300 es",ni=2e3,Or=2001;function eg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var tg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tg.Float16Array=Float16Array);function ng(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tp(){let i=Br("canvas");return i.style.display="block",i}var Mf={},zr=null;function $o(...i){let e="THREE."+i.shift();zr?zr("log",e,...i):console.log(e,...i)}function np(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=np(i);let e="THREE."+i.shift();if(zr)zr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=np(i);let e="THREE."+i.shift();if(zr)zr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ii(...i){let e=i.join(" ");e in Mf||(Mf[e]=!0,tt(...i))}function ip(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sp={[Hc]:Hc,[Xc]:Zc,[qc]:qc,[Ur]:Yc,[Wc]:Wc,[Zc]:Xc,[Kc]:Kc,[Yc]:Ur},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sf=1234567,Xo=Math.PI/180,Ys=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function $u(i,e){return(i%e+e)%e}function ig(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function sg(i,e,t){return i!==e?(t-i)/(e-i):0}function qo(i,e,t){return(1-t)*i+t*e}function rg(i,e,t,n){return qo(i,e,1-Math.exp(-t*n))}function og(i,e=1){return e-Math.abs($u(i,e*2)-e)}function ag(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function lg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hg(i,e){return i+Math.random()*(e-i)}function ug(i){return i*(.5-Math.random())}function fg(i){i!==void 0&&(Sf=i);let e=Sf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dg(i){return i*Xo}function pg(i){return i*Ys}function mg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function gg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Va(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ju(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var oh={DEG2RAD:Xo,RAD2DEG:Ys,generateUUID:bi,clamp:gt,euclideanModulo:$u,mapLinear:ig,inverseLerp:sg,lerp:qo,damp:rg,pingpong:og,smoothstep:ag,smootherstep:cg,randInt:lg,randFloat:hg,randFloatSpread:ug,seededRandom:fg,degToRad:dg,radToDeg:pg,isPowerOfTwo:mg,ceilPowerOfTwo:gg,floorPowerOfTwo:Va,setQuaternionFromProperEuler:xg,normalize:Qu,denormalize:ju},Me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let C=Math.acos(m),U=Math.sin(C);g=Math.sin(g*C)/U,a=Math.sin(a*C)/U,c=c*g+f*a,l=l*g+d*a,h=h*g+p*a,u=u*g+_*a}else{c=c*g+f*a,l=l*g+d*a,h=h*g+p*a,u=u*g+_*a;let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hh.copy(this).projectOnVector(e),this.sub(Hh)}reflect(e){return this.sub(Hh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hh=new $,Tf=new Tt,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],C=s[1],U=s[4],L=s[7],E=s[2],b=s[5],x=s[8];return r[0]=o*_+a*C+c*E,r[3]=o*m+a*U+c*b,r[6]=o*g+a*L+c*x,r[1]=l*_+h*C+u*E,r[4]=l*m+h*U+u*b,r[7]=l*g+h*L+u*x,r[2]=f*_+d*C+p*E,r[5]=f*m+d*U+p*b,r[8]=f*g+d*L+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wh.makeScale(e,t)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wh.makeRotation(-e)),this}translate(e,t){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wh=new lt,bf=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wf=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _g(){let i={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ut&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[On]:{primaries:e,whitePoint:n,transfer:Jo,toXYZ:bf,fromXYZ:wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:bf,fromXYZ:wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var mt=_g();function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,Jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Br("canvas")),gr.width=e.width,gr.height=e.height;let s=gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yg=0,Gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xh(s[o].image)):r.push(Xh(s[o]))}else r=Xh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var vg=0,qh=new $,pn=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=dn,o=Oi,a=ri,c=Wn,l=i.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=bi(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qh).x}get height(){return this.source.getSize(qh).y}get depth(){return this.source.getSize(qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Bu;pn.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=gt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let U=(l+1)/2,L=(d+1)/2,E=(g+1)/2,b=(h+f)/4,x=(u+_)/4,I=(p+m)/4;return U>L&&U>E?U<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(U),s=b/n,r=x/n):L>E?L<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(L),n=b/s,r=I/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=I/r),this.set(n,s,r,t),this}let C=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(C)<.001&&(C=1),this.x=(m-p)/C,this.y=(u-_)/C,this.z=(f-h)/C,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$c=class extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends $c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jo=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jc=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mg,e,Sg)}lookAt(e,t,n){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),ms.crossVectors(n,Yn),ms.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),ms.crossVectors(n,Yn)),ms.normalize(),oc.crossVectors(Yn,ms),s[0]=ms.x,s[4]=oc.x,s[8]=Yn.x,s[1]=ms.y,s[5]=oc.y,s[9]=Yn.y,s[2]=ms.z,s[6]=oc.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],C=n[3],U=n[7],L=n[11],E=n[15],b=s[0],x=s[4],I=s[8],X=s[12],F=s[1],Q=s[5],ee=s[9],j=s[13],te=s[2],ae=s[6],oe=s[10],re=s[14],he=s[3],Y=s[7],K=s[11],D=s[15];return r[0]=o*b+a*F+c*te+l*he,r[4]=o*x+a*Q+c*ae+l*Y,r[8]=o*I+a*ee+c*oe+l*K,r[12]=o*X+a*j+c*re+l*D,r[1]=h*b+u*F+f*te+d*he,r[5]=h*x+u*Q+f*ae+d*Y,r[9]=h*I+u*ee+f*oe+d*K,r[13]=h*X+u*j+f*re+d*D,r[2]=p*b+_*F+m*te+g*he,r[6]=p*x+_*Q+m*ae+g*Y,r[10]=p*I+_*ee+m*oe+g*K,r[14]=p*X+_*j+m*re+g*D,r[3]=C*b+U*F+L*te+E*he,r[7]=C*x+U*Q+L*ae+E*Y,r[11]=C*I+U*ee+L*oe+E*K,r[15]=C*X+U*j+L*re+E*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],C=c*d-l*f,U=a*d-l*u,L=a*f-c*u,E=o*d-l*h,b=o*f-c*h,x=o*u-a*h;return t*(_*C-m*U+g*L)-n*(p*C-m*E+g*b)+s*(p*U-_*E+g*x)-r*(p*L-_*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],C=t*a-n*o,U=t*c-s*o,L=t*l-r*o,E=n*c-s*a,b=n*l-r*a,x=s*l-r*c,I=h*_-u*p,X=h*m-f*p,F=h*g-d*p,Q=u*m-f*_,ee=u*g-d*_,j=f*g-d*m,te=C*j-U*ee+L*Q+E*F-b*X+x*I;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ae=1/te;return e[0]=(a*j-c*ee+l*Q)*ae,e[1]=(s*ee-n*j-r*Q)*ae,e[2]=(_*x-m*b+g*E)*ae,e[3]=(f*b-u*x-d*E)*ae,e[4]=(c*F-o*j-l*X)*ae,e[5]=(t*j-s*F+r*X)*ae,e[6]=(m*L-p*x-g*U)*ae,e[7]=(h*x-f*L+d*U)*ae,e[8]=(o*ee-a*F+l*I)*ae,e[9]=(n*F-t*ee-r*I)*ae,e[10]=(p*b-_*L+g*C)*ae,e[11]=(u*L-h*b-d*C)*ae,e[12]=(a*X-o*Q-c*I)*ae,e[13]=(t*Q-n*X+s*I)*ae,e[14]=(_*U-p*E-m*C)*ae,e[15]=(h*E-u*U+f*C)*ae,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,_=o*h,m=o*u,g=a*u,C=c*l,U=c*h,L=c*u,E=n.x,b=n.y,x=n.z;return s[0]=(1-(_+g))*E,s[1]=(d+L)*E,s[2]=(p-U)*E,s[3]=0,s[4]=(d-L)*b,s[5]=(1-(f+g))*b,s[6]=(m+C)*b,s[7]=0,s[8]=(p+U)*x,s[9]=(m-C)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),c=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pi.copy(this);let l=1/o,h=1/a,u=1/c;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,t.setFromRotationMatrix(pi),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=ni,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===ni)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Or)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ni,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===ni)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Or)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new $,pi=new st,Mg=new $(0,0,0),Sg=new $(1,1,1),ms=new $,oc=new $,Yn=new $,Af=new st,Ef=new Tt,Kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Af,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tg=0,Rf=new $,_r=new Tt,Yi=new st,ac=new $,Io=new $,bg=new $,wg=new Tt,Cf=new $(1,0,0),Pf=new $(0,1,0),If=new $(0,0,1),Lf={type:"added"},Ag={type:"removed"},yr={type:"childadded",child:null},Yh={type:"childremoved",child:null},Zh=!0,Kh=!0,Zt=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new Kn,n=new Tt,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new lt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Zh,this.matrixWorldAutoUpdate=Kh,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Cf,e)}rotateY(e){return this.rotateOnAxis(Pf,e)}rotateZ(e){return this.rotateOnAxis(If,e)}translateOnAxis(e,t){return Rf.copy(e).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cf,e)}translateY(e){return this.translateOnAxis(Pf,e)}translateZ(e){return this.translateOnAxis(If,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ac.copy(e):ac.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Io,ac,this.up):Yi.lookAt(ac,Io,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(Yi),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lf),yr.child=e,this.dispatchEvent(yr),yr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ag),Yh.child=e,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lf),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,wg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh=e}};Zt.DEFAULT_UP=new $(0,1,0);var Ye=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eg={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Eg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Jh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=$u(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jh(o,r,e+1/3),this.g=Jh(o,r,e),this.b=Jh(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return mt.workingToColorSpace(En.copy(this),e),Math.round(gt(En.r*255,0,255))*65536+Math.round(gt(En.g*255,0,255))*256+Math.round(gt(En.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Ct){mt.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(Bs),mi.s===0&&(mi.h=Bs.h),Bs.s===0&&(Bs.h=mi.h);let n=qo(mi.h,Bs.h,t),s=qo(mi.s,Bs.s,t),r=qo(mi.l,Bs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Xe;Xe.NAMES=rp;var Qo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hr=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new $,Zi=new $,$h=new $,Ki=new $,vr=new $,Mr=new $,Nf=new $,jh=new $,Qh=new $,eu=new $,tu=new Nt,nu=new Nt,iu=new Nt,Wr=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gi.subVectors(s,t),Zi.subVectors(n,t),$h.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(Zi),c=gi.dot($h),l=Zi.dot(Zi),h=Zi.dot($h),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(o,Ki.y),c.addScaledVector(a,Ki.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return tu.setScalar(0),nu.setScalar(0),iu.setScalar(0),tu.fromBufferAttribute(e,t),nu.fromBufferAttribute(e,n),iu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(tu,r.x),o.addScaledVector(nu,r.y),o.addScaledVector(iu,r.z),o}static isFrontFacing(e,t,n,s){return gi.subVectors(n,t),Zi.subVectors(e,t),gi.cross(Zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),gi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;vr.subVectors(s,n),Mr.subVectors(r,n),jh.subVectors(e,n);let c=vr.dot(jh),l=Mr.dot(jh);if(c<=0&&l<=0)return t.copy(n);Qh.subVectors(e,s);let h=vr.dot(Qh),u=Mr.dot(Qh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(vr,o);eu.subVectors(e,r);let d=vr.dot(eu),p=Mr.dot(eu);if(p>=0&&d<=p)return t.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Mr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Nf.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Nf,a);let g=1/(m+_+f);return o=_*g,a=f*g,t.copy(n).addScaledVector(vr,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cc.copy(n.boundingBox)),cc.applyMatrix4(e.matrixWorld),this.union(cc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Lo),lc.subVectors(this.max,Lo),Sr.subVectors(e.a,Lo),Tr.subVectors(e.b,Lo),br.subVectors(e.c,Lo),!su(Rg,Sr,Tr,br,lc)))return!1;gs.subVectors(Tr,Sr),xs.subVectors(br,Tr),zs.subVectors(Sr,br);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-zs.z,zs.y,gs.z,0,-gs.x,xs.z,0,-xs.x,zs.z,0,-zs.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-zs.y,zs.x,0];return su(t,Sr,Tr,br,lc)?(hc.crossVectors(gs,xs),t=[hc.x,hc.y,hc.z],su(t,Sr,Tr,br,lc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new $,new $,new $,new $,new $,new $,new $,new $],xi=new $,cc=new Bn,Sr=new $,Tr=new $,br=new $,gs=new $,xs=new $,zs=new $,Lo=new $,lc=new $,hc=new $,Gs=new $,Rg=[1,0,0,0,1,0,0,0,1];function su(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),c=e.dot(Gs),l=t.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var cn=new $,uc=new Me,Cg=0,jt=class extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?rh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uc.fromBufferAttribute(this,t),uc.applyMatrix3(e),this.setXY(t,uc.x,uc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qu(e,this.array)}};var Zs=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pg=new Bn,No=new $,ru=new $,Gn=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(No,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(ru)),this.expandByPoint(No.copy(e.center).sub(ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ig=0,ei=new st,ou=new Zt,wr=new $,Zn=new Bn,Do=new Bn,Ci=new $,fc=new $,dc=new $,ut=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eg(e)?Ks:Zs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return ou.lookAt(e),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(fc.addVectors(this.boundingBox.min,Zn.min),dc.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(fc),this.boundingBox.expandByPoint(dc)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(fc.addVectors(Zn.min,Do.min),dc.addVectors(Zn.max,Do.max),Zn.expandByPoint(fc),Zn.expandByPoint(dc)):(Zn.expandByPoint(Do.min),Zn.expandByPoint(Do.max))}Zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ci.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ci));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ci.fromBufferAttribute(a,l),c&&(wr.fromBufferAttribute(e,l),Ci.add(wr)),s=Math.max(s,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let X=0;X<n.count;X++)a[X]=new $,c[X]=new $;let h=new $,u=new $,f=new $,d=new Me,p=new Me,_=new Me,m=new $,g=new $;function C(X,F,Q){l[X]=l[F]=l[Q]=1,h.fromBufferAttribute(n,X),u.fromBufferAttribute(n,F),f.fromBufferAttribute(n,Q),d.fromBufferAttribute(r,X),p.fromBufferAttribute(r,F),_.fromBufferAttribute(r,Q),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let ee=1/(p.x*_.y-_.x*p.y);isFinite(ee)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(ee),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(ee),a[X].add(m),a[F].add(m),a[Q].add(m),c[X].add(g),c[F].add(g),c[Q].add(g))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let X=0,F=U.length;X<F;++X){let Q=U[X],ee=Q.start,j=Q.count;for(let te=ee,ae=Math.min(e.count,ee+j);te<ae;te+=3)C(e.getX(te+0),e.getX(te+1),e.getX(te+2))}let L=new $,E=new $,b=new $,x=new $;function I(X){b.fromBufferAttribute(s,X),x.copy(b);let F=a[X];L.copy(F),L.sub(b.multiplyScalar(b.dot(F))).normalize(),L.lengthSq()===0&&(Math.abs(x.x)<.9?L.set(1,0,0):L.set(0,1,0),L.crossVectors(x,L).normalize()),E.crossVectors(x,F);let ee=E.dot(c[X])<0?-1:1;o.setXYZW(X,L.x,L.y,L.z,ee)}for(let X=0,F=n.count;X<F;++X)l[X]&&I(X);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new $,r=new $,o=new $,a=new $,c=new $,l=new $,h=new $,u=new $;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ci.fromBufferAttribute(e,t),Ci.normalize(),e.setXYZ(t,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new jt(f,h,u)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Df(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Df(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Df(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=bi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new $,vs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?rh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ju(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qu(e,this.data.array)}},au=new $,Lg=new $,Ng=new lt,_i=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=au.subVectors(n,t).cross(Lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ng.getNormalMatrix(e),s=this.coplanarPoint(au).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dg=0,zn=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=io,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uu,this.blendDst=Fu,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vc,this.stencilZFail=Vc,this.stencilZPass=Vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},si=class extends zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ar,Uo=new $,Er=new $,Rr=new $,Cr=new Me,Fo=new Me,op=new st,pc=new $,Oo=new $,mc=new $,Uf=new Me,cu=new Me,Ff=new Me,vi=class extends Zt{constructor(e=new si){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Js(t,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new vs(n,3,0,!1)),Ar.setAttribute("uv",new vs(n,2,3,!1))}this.geometry=Ar,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),op.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Rr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;gc(pc.set(-.5,-.5,0),Rr,o,Er,s,r),gc(Oo.set(.5,-.5,0),Rr,o,Er,s,r),gc(mc.set(.5,.5,0),Rr,o,Er,s,r),Uf.set(0,0),cu.set(1,0),Ff.set(1,1);let a=e.ray.intersectTriangle(pc,Oo,mc,!1,Uo);if(a===null&&(gc(Oo.set(-.5,.5,0),Rr,o,Er,s,r),cu.set(0,1),a=e.ray.intersectTriangle(pc,mc,Oo,!1,Uo),a===null))return;let c=e.ray.origin.distanceTo(Uo);c<e.near||c>e.far||t.push({distance:c,point:Uo.clone(),uv:Wr.getInterpolation(Uo,pc,Oo,mc,Uf,cu,Ff,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function gc(i,e,t,n,s,r){Cr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Fo.x=r*Cr.x-s*Cr.y,Fo.y=s*Cr.x+r*Cr.y):Fo.copy(Cr),i.copy(e),i.x+=Fo.x,i.y+=Fo.y,i.applyMatrix4(op)}var $i=new $,lu=new $,xc=new $,_c=new $,Ms=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lu.copy(e).add(t).multiplyScalar(.5),xc.copy(t).sub(e).normalize(),_c.copy(this.origin).sub(lu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xc),a=_c.dot(this.direction),c=-_c.dot(xc),l=_c.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lu).addScaledVector(xc,f),d}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,C=n.y-o.y,U=n.z-o.z,L=Math.abs(c),E=Math.abs(l),b=Math.abs(h),x,I,X,F,Q,ee,j,te,ae,oe,re,he;if(L>=E&&L>=b?(X=c,ee=u,ae=p,he=g,c>=0?(x=l,I=h,F=f,Q=d,j=_,te=m,oe=C,re=U):(x=h,I=l,F=d,Q=f,j=m,te=_,oe=U,re=C)):E>=b?(X=l,ee=f,ae=_,he=C,l>=0?(x=h,I=c,F=d,Q=u,j=m,te=p,oe=U,re=g):(x=c,I=h,F=u,Q=d,j=p,te=m,oe=g,re=U)):(X=h,ee=d,ae=m,he=U,h>=0?(x=c,I=l,F=u,Q=f,j=p,te=_,oe=g,re=C):(x=l,I=c,F=f,Q=u,j=_,te=p,oe=C,re=g)),X===0)return null;let Y=x/X,K=I/X,D=1/X,H=F-Y*ee,J=Q-K*ee,R=j-Y*ae,S=te-K*ae,y=oe-Y*he,w=re-K*he,P=y*S-w*R,k=H*w-J*y,z=R*J-S*H;if(s){if(P<0||k<0||z<0)return null}else if((P<0||k<0||z<0)&&(P>0||k>0||z>0))return null;let G=P+k+z;if(G===0)return null;let T=D*(P*ee+k*ae+z*he);return(G>0?T<0:T>0)?null:this.at(T/G,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Of=new st,ks=new Ms,yc=new Gn,Bf=new $,vc=new $,Mc=new $,Sc=new $,zf=new $,Gf=new $,kf=new $,Tc=new Me,bc=new Me,wc=new Me,hu=new Nt,Ac=new Nt,Vf=new $,Ec=new $,ot=class extends Zt{constructor(e=new ut,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Ac.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(hu.fromBufferAttribute(o[l],t),a?Ac.addScaledVector(hu,u):Ac.addScaledVector(hu.sub(n),u))}n.add(Ac)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(yc.containsPoint(ks.origin)===!1&&(ks.intersectSphere(yc,Bf)===null||ks.origin.distanceToSquared(Bf)>(e.far-e.near)**2))&&(Of.copy(r).invert(),ks.copy(e.ray).applyMatrix4(Of),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],C=Math.max(m.start,d.start),U=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let L=C,E=U;L<E;L+=3){let b=a.getX(L),x=a.getX(L+1),I=a.getX(L+2);s=Rc(this,g,e,n,l,h,u,b,x,I),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let C=a.getX(m),U=a.getX(m+1),L=a.getX(m+2);s=Rc(this,o,e,n,l,h,u,C,U,L),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],C=Math.max(m.start,d.start),U=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let L=C,E=U;L<E;L+=3){let b=L,x=L+1,I=L+2;s=Rc(this,g,e,n,l,h,u,b,x,I),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let C=m,U=m+1,L=m+2;s=Rc(this,o,e,n,l,h,u,C,U,L),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ug(i,e,t,n,s,r,o,a){let c;if(e.side===Sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Hn,a),c===null)return null;Ec.copy(a),Ec.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ec);return l<t.near||l>t.far?null:{distance:l,point:Ec.clone(),object:i}}function Rc(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,vc),i.getVertexAttribute("position",c,Mc),i.getVertexAttribute("position",l,Sc);let h=Ug(i,e,t,n,vc,Mc,Sc,Vf);if(h){let u=new $;Wr.getBarycoord(Vf,vc,Mc,Sc,u),s&&(i.getVertexAttribute("uv",a,Tc),i.getVertexAttribute("uv",c,bc),i.getVertexAttribute("uv",l,wc),h.uv=new Me().addScaledVector(Tc,u.x).addScaledVector(bc,u.y).addScaledVector(wc,u.z)),r&&(i.getVertexAttribute("uv1",a,Tc),i.getVertexAttribute("uv1",c,bc),i.getVertexAttribute("uv1",l,wc),h.uv1=new Me().addScaledVector(Tc,u.x).addScaledVector(bc,u.y).addScaledVector(wc,u.z)),o&&(i.getVertexAttribute("normal",a,zf),i.getVertexAttribute("normal",c,Gf),i.getVertexAttribute("normal",l,kf),h.normal=new $().addScaledVector(zf,u.x).addScaledVector(Gf,u.y).addScaledVector(kf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new $,materialIndex:0};Wr.getNormal(vc,Mc,Sc,f.normal),h.face=f,h.barycoord=u}return h}var Bo=new Nt,Hf=new Nt,Wf=new Nt,Xf=new Nt,zo=new Nt,Cc=new $,uu=new Gn,qf=new st,fu=new Ms,ea=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yu,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cc),this.boundingBox.expandByPoint(Cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cc),this.boundingSphere.expandByPoint(Cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uu.copy(this.boundingSphere),uu.applyMatrix4(s),e.ray.intersectsSphere(uu)!==!1&&(qf.copy(s).invert(),fu.copy(e.ray).applyMatrix4(qf),!(this.boundingBox!==null&&fu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,fu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(zo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,zo),n.x=zo.x,n.y=zo.y,n.z=zo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Hf.fromBufferAttribute(s.attributes.skinIndex,e),Wf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Bo.copy(t),t.set(0,0,0,0)):(Bo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Bo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Wf.getComponent(r);if(o!==0){let a=Hf.getComponent(r);Xf.copy(Bo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Xf,o)}}return t.isVector4&&(t.w=Bo.w),t.applyMatrix4(this.bindMatrixInverse)}},Xr=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},qr=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Xt,h=Xt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yf=new st,Fg=new st,ta=class i{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Fg;Yf.multiplyMatrices(a,t[r]),Yf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qr(t,e,e,ri,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(tt("Skeleton: No bone found with UUID:",r),o=new Xr),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},es=class extends jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pr=new st,Zf=new st,Pc=[],Kf=new Bn,Og=new st,Go=new ot,ko=new Gn,$s=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Og)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),Kf.copy(e.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pr),ko.copy(e.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),e.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),Zf.multiplyMatrices(n,Pr),Go.matrixWorld=Zf,Go.raycast(e,Pc);for(let o=0,a=Pc.length;o<a;o++){let c=Pc[o];c.instanceId=r,c.object=this,t.push(c)}Pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(s*this.count),s,this.count,Sl,Rn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vs=new Gn,Bg=new Me(.5,.5),Ic=new $,Ss=class{constructor(e=new _i,t=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],C=r[12],U=r[13],L=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,g-p,E-C).normalize(),s[1].setComponents(l+o,d+h,g+p,E+C).normalize(),s[2].setComponents(l+a,d+u,g+_,E+U).normalize(),s[3].setComponents(l-a,d-u,g-_,E-U).normalize(),n)s[4].setComponents(c,f,m,L).normalize(),s[5].setComponents(l-c,d-f,g-m,E-L).normalize();else if(s[4].setComponents(l-c,d-f,g-m,E-L).normalize(),t===ni)s[5].setComponents(l+c,d+f,g+m,E+L).normalize();else if(t===Or)s[5].setComponents(c,f,m,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=Bg.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ic.x=s.normal.x>0?e.max.x:e.min.x,Ic.y=s.normal.y>0?e.max.y:e.min.y,Ic.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jf=new st,Qc=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ss),n[s].setFromProjectionMatrix(Jf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ss),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Yr=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},el=new $,tl=new $,$f=new st,Vo=new Ms,Lc=new Gn,du=new $,jf=new $,js=class extends Zt{constructor(e=new ut,t=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)el.fromBufferAttribute(t,s-1),tl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=el.distanceTo(tl);e.setAttribute("lineDistance",new We(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(s),Lc.radius+=r,e.ray.intersectsSphere(Lc)===!1)return;$f.copy(s).invert(),Vo.copy(e.ray).applyMatrix4($f);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){let g=h.getX(_),C=h.getX(_+1),U=Nc(this,e,Vo,c,g,C,_);U&&t.push(U)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(d),g=Nc(this,e,Vo,c,_,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){let g=Nc(this,e,Vo,c,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Nc(this,e,Vo,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(el.fromBufferAttribute(a,s),tl.fromBufferAttribute(a,r),t.distanceSqToSegment(el,tl,du,jf)>n)return;du.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(du);if(!(l<e.near||l>e.far))return{distance:l,point:jf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Qf=new $,ed=new $,na=class extends js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qf.fromBufferAttribute(t,s),ed.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qf.distanceTo(ed);e.setAttribute("lineDistance",new We(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ia=class extends js{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zr=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},td=new st,Mu=new Ms,Dc=new Gn,Uc=new $,sa=class extends Zt{constructor(e=new ut,t=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(s),Dc.radius+=r,e.ray.intersectsSphere(Dc)===!1)return;td.copy(s).invert(),Mu.copy(e.ray).applyMatrix4(td);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++){let m=l.getX(p);Uc.fromBufferAttribute(u,m),nd(Uc,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++)Uc.fromBufferAttribute(u,p),nd(Uc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nd(i,e,t,n,s,r,o){let a=Mu.distanceSqToPoint(i);if(a<t){let c=new $;Mu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ra=class extends pn{constructor(e=[],t=hs,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},on=class extends pn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends pn{constructor(e,t,n=Si,s,r,o,a=Xt,c=Xt,l,h=Ni,u=1){if(h!==Ni&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oa=class extends ts{constructor(e,t=Si,n=hs,s,r,o=Xt,a=Xt,c,l=Ni){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nn=class i extends ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function p(_,m,g,C,U,L,E,b,x,I,X){let F=L/x,Q=E/I,ee=L/2,j=E/2,te=b/2,ae=x+1,oe=I+1,re=0,he=0,Y=new $;for(let K=0;K<oe;K++){let D=K*Q-j;for(let H=0;H<ae;H++){let J=H*F-ee;Y[_]=J*C,Y[m]=D*U,Y[g]=te,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[g]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(H/x),u.push(1-K/I),re+=1}}for(let K=0;K<I;K++)for(let D=0;D<x;D++){let H=f+D+ae*K,J=f+D+ae*(K+1),R=f+(D+1)+ae*(K+1),S=f+(D+1)+ae*K;c.push(H,J,S),c.push(J,R,S),he+=6}a.addGroup(d,he,X),d+=he,f+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var vn=class i extends ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new $,h=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ft=class i extends ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],m=n/2,g=0;C(),o===!1&&(e>0&&U(!0),t>0&&U(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function C(){let L=new $,E=new $,b=0,x=(t-e)/n;for(let I=0;I<=r;I++){let X=[],F=I/r,Q=F*(t-e)+e;for(let ee=0;ee<=s;ee++){let j=ee/s,te=j*c+a,ae=Math.sin(te),oe=Math.cos(te);E.x=Q*ae,E.y=-F*n+m,E.z=Q*oe,u.push(E.x,E.y,E.z),L.set(ae,x,oe).normalize(),f.push(L.x,L.y,L.z),d.push(j,1-F),X.push(p++)}_.push(X)}for(let I=0;I<s;I++)for(let X=0;X<r;X++){let F=_[X][I],Q=_[X+1][I],ee=_[X+1][I+1],j=_[X][I+1];(e>0||X!==0)&&(h.push(F,Q,j),b+=3),(t>0||X!==r-1)&&(h.push(Q,ee,j),b+=3)}l.addGroup(g,b,0),g+=b}function U(L){let E=p,b=new Me,x=new $,I=0,X=L===!0?e:t,F=L===!0?1:-1;for(let ee=1;ee<=s;ee++)u.push(0,m*F,0),f.push(0,F,0),d.push(.5,.5),p++;let Q=p;for(let ee=0;ee<=s;ee++){let te=ee/s*c+a,ae=Math.cos(te),oe=Math.sin(te);x.x=X*oe,x.y=m*F,x.z=X*ae,u.push(x.x,x.y,x.z),f.push(0,F,0),b.x=ae*.5+.5,b.y=oe*.5*F+.5,d.push(b.x,b.y),p++}for(let ee=0;ee<s;ee++){let j=E+ee,te=Q+ee;L===!0?h.push(te,te+1,j):h.push(te+1,te,j),I+=3}l.addGroup(g,I,L===!0?1:2),g+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sn=class i extends Ft{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Me:new $);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new $,s=[],r=[],o=[],a=new $,c=new st;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new $)}r[0]=new $,o[0]=new $;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(gt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(gt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nl=class extends Kr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function e0(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var id=new $,sd=new $,pu=new e0,mu=new e0,gu=new e0,zt=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(sd.subVectors(s[0],s[1]).add(s[0]),l=sd);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(id.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=id),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),pu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,_,m),mu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,_,m),gu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),mu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),gu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(pu.calc(c),mu.calc(c),gu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function zg(i,e){let t=1-i;return t*t*e}function Gg(i,e){return 2*(1-i)*i*e}function kg(i,e){return i*i*e}function Yo(i,e,t,n){return zg(i,e)+Gg(i,t)+kg(i,n)}function Vg(i,e){let t=1-i;return t*t*t*e}function Hg(i,e){let t=1-i;return 3*t*t*i*e}function Wg(i,e){return 3*(1-i)*i*i*e}function Xg(i,e){return i*i*i*e}function Zo(i,e,t,n,s){return Vg(i,e)+Hg(i,t)+Wg(i,n)+Xg(i,s)}var ca=class extends Jn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zo(e,s.x,r.x,o.x,a.x),Zo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},il=class extends Jn{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zo(e,s.x,r.x,o.x,a.x),Zo(e,s.y,r.y,o.y,a.y),Zo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Jn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends Jn{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Jn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(e,s.x,r.x,o.x),Yo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends Jn{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(e,s.x,r.x,o.x),Yo(e,s.y,r.y,o.y),Yo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(rd(a,c.x,l.x,h.x,u.x),rd(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:zt,CubicBezierCurve:ca,CubicBezierCurve3:il,EllipseCurve:Kr,LineCurve:la,LineCurve3:sl,QuadraticBezierCurve:ha,QuadraticBezierCurve3:Ts,SplineCurve:ua}),ol=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fa=class extends ol{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new la(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ha(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ca(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ua(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Kr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mn=class extends fa{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fa().fromJSON(s))}return this}};function qg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ap(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=$g(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,u=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return da(r,o,t,a,c,l,0),o}function ap(i,e,t,n,s){let r;if(s===c1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=od(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=od(o/n|0,i[o],i[o+1],r);return r&&Jr(r,r.next)&&(ma(r),r=r.next),r}function Qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Jr(t,t.next)||$t(t.prev,t,t.next)===0)){if(ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function da(i,e,t,n,s,r,o){if(!i)return;!o&&r&&n1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Zg(i,n,s,r):Yg(i)){e.push(c.i,i.i,l.i),ma(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Kg(Qs(i),e),da(i,e,t,n,s,r,2)):o===2&&Jg(i,e,t,n,s,r):da(Qs(i),e,t,n,s,r,1);break}}}function Yg(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ho(s,a,r,c,o,l,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Zg(i,e,t,n){let s=i.prev,r=i,o=i.next;if($t(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),g=Su(d,p,e,t,n),C=Su(_,m,e,t,n),U=i.prevZ,L=i.nextZ;for(;U&&U.z>=g&&L&&L.z<=C;){if(U.x>=d&&U.x<=_&&U.y>=p&&U.y<=m&&U!==s&&U!==o&&Ho(a,h,c,u,l,f,U.x,U.y)&&$t(U.prev,U,U.next)>=0||(U=U.prevZ,L.x>=d&&L.x<=_&&L.y>=p&&L.y<=m&&L!==s&&L!==o&&Ho(a,h,c,u,l,f,L.x,L.y)&&$t(L.prev,L,L.next)>=0))return!1;L=L.nextZ}for(;U&&U.z>=g;){if(U.x>=d&&U.x<=_&&U.y>=p&&U.y<=m&&U!==s&&U!==o&&Ho(a,h,c,u,l,f,U.x,U.y)&&$t(U.prev,U,U.next)>=0)return!1;U=U.prevZ}for(;L&&L.z<=C;){if(L.x>=d&&L.x<=_&&L.y>=p&&L.y<=m&&L!==s&&L!==o&&Ho(a,h,c,u,l,f,L.x,L.y)&&$t(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function Kg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Jr(n,s)&&lp(n,t,t.next,s)&&pa(n,s)&&pa(s,n)&&(e.push(n.i,t.i,s.i),ma(t),ma(t.next),t=i=s),t=t.next}while(t!==i);return Qs(t)}function Jg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&r1(o,a)){let c=hp(o,a);o=Qs(o,o.next),c=Qs(c,c.next),da(o,e,t,n,s,r,0),da(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $g(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=ap(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(s1(l))}s.sort(jg);for(let r=0;r<s.length;r++)t=Qg(s[r],t);return t}function jg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qg(i,e){let t=e1(i,e);if(!t)return e;let n=hp(t,i);return Qs(n,n.next),Qs(t,t.next)}function e1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Jr(i,t))return t;do{if(Jr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&cp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);pa(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&t1(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function t1(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function n1(i,e,t,n){let s=i;do s.z===0&&(s.z=Su(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,i1(s)}function i1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Su(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function s1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ho(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&cp(i,e,t,n,s,r,o,a)}function r1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!o1(i,e)&&(pa(i,e)&&pa(e,i)&&a1(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Jr(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Jr(i,e){return i.x===e.x&&i.y===e.y}function lp(i,e,t,n){let s=Oc($t(i,e,t)),r=Oc($t(i,e,n)),o=Oc($t(t,n,i)),a=Oc($t(t,n,e));return!!(s!==r&&o!==a||s===0&&Fc(i,t,e)||r===0&&Fc(i,n,e)||o===0&&Fc(t,i,n)||a===0&&Fc(t,e,n))}function Fc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oc(i){return i>0?1:i<0?-1:0}function o1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pa(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function a1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hp(i,e){let t=Tu(i.i,i.x,i.y),n=Tu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function od(i,e,t,n){let s=Tu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function c1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bu=class{static triangulate(e,t,n=2){return qg(e,t,n)}},Ii=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ad(e),cd(n,e);let o=e.length;t.forEach(ad);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,cd(n,t[c]);let a=bu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ad(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function cd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var $n=class i extends ut{constructor(e=new Mn([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:l1,U,L=!1,E,b,x,I;if(g){U=g.getSpacedPoints(h),L=!0,f=!1;let v=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,v),b=new $,x=new $,I=new $}f||(m=0,d=0,p=0,_=0);let X=a.extractPoints(l),F=X.shape,Q=X.holes;!Ii.isClockWise(F)&&(F=F.reverse());for(let v=0,M=Q.length;v<M;v++){let A=Q[v];Ii.isClockWise(A)&&(Q[v]=A.reverse())}function j(v){let A=10000000000000001e-36,B=v[0];for(let W=1;W<=v.length;W++){let ne=W%v.length,ie=v[ne],fe=ie.x-B.x,ue=ie.y-B.y,ge=fe*fe+ue*ue,Z=Math.max(Math.abs(ie.x),Math.abs(ie.y),Math.abs(B.x),Math.abs(B.y)),we=A*Z*Z;if(ge<=we){v.splice(ne,1),W--;continue}B=ie}}j(F),Q.forEach(j);let te=Q.length,ae=F;for(let v=0;v<te;v++){let M=Q[v];F=F.concat(M)}function oe(v,M,A){return M||rt("ExtrudeGeometry: vec does not exist"),v.clone().addScaledVector(M,A)}let re=F.length;function he(v,M,A){let B,W,ne,ie=v.x-M.x,fe=v.y-M.y,ue=A.x-v.x,ge=A.y-v.y,Z=ie*ie+fe*fe,we=ie*ge-fe*ue;if(Math.abs(we)>Number.EPSILON){let Te=Math.sqrt(Z),Ve=Math.sqrt(ue*ue+ge*ge),Se=M.x-fe/Te,_t=M.y+ie/Te,Fe=A.x-ge/Ve,ze=A.y+ue/Ve,q=((Fe-Se)*ge-(ze-_t)*ue)/(ie*ge-fe*ue);B=Se+ie*q-v.x,W=_t+fe*q-v.y;let O=B*B+W*W;if(O<=2)return new Me(B,W);ne=Math.sqrt(O/2)}else{let Te=!1;ie>Number.EPSILON?ue>Number.EPSILON&&(Te=!0):ie<-Number.EPSILON?ue<-Number.EPSILON&&(Te=!0):Math.sign(fe)===Math.sign(ge)&&(Te=!0),Te?(B=-fe,W=ie,ne=Math.sqrt(Z)):(B=ie,W=fe,ne=Math.sqrt(Z/2))}return new Me(B/ne,W/ne)}let Y=[];for(let v=0,M=ae.length,A=M-1,B=v+1;v<M;v++,A++,B++)A===M&&(A=0),B===M&&(B=0),Y[v]=he(ae[v],ae[A],ae[B]);let K=[],D,H=Y.concat();for(let v=0,M=te;v<M;v++){let A=Q[v];D=[];for(let B=0,W=A.length,ne=W-1,ie=B+1;B<W;B++,ne++,ie++)ne===W&&(ne=0),ie===W&&(ie=0),D[B]=he(A[B],A[ne],A[ie]);K.push(D),H=H.concat(D)}let J;if(m===0)J=Ii.triangulateShape(ae,Q);else{let v=[],M=[];for(let A=0;A<m;A++){let B=A/m,W=d*Math.cos(B*Math.PI/2),ne=p*Math.sin(B*Math.PI/2)+_;for(let ie=0,fe=ae.length;ie<fe;ie++){let ue=oe(ae[ie],Y[ie],ne);k(ue.x,ue.y,-W),B===0&&v.push(ue)}for(let ie=0,fe=te;ie<fe;ie++){let ue=Q[ie];D=K[ie];let ge=[];for(let Z=0,we=ue.length;Z<we;Z++){let Te=oe(ue[Z],D[Z],ne);k(Te.x,Te.y,-W),B===0&&ge.push(Te)}B===0&&M.push(ge)}}J=Ii.triangulateShape(v,M)}let R=J.length,S=p+_;for(let v=0;v<re;v++){let M=f?oe(F[v],H[v],S):F[v];L?(x.copy(E.normals[0]).multiplyScalar(M.x),b.copy(E.binormals[0]).multiplyScalar(M.y),I.copy(U[0]).add(x).add(b),k(I.x,I.y,I.z)):k(M.x,M.y,0)}for(let v=1;v<=h;v++)for(let M=0;M<re;M++){let A=f?oe(F[M],H[M],S):F[M];L?(x.copy(E.normals[v]).multiplyScalar(A.x),b.copy(E.binormals[v]).multiplyScalar(A.y),I.copy(U[v]).add(x).add(b),k(I.x,I.y,I.z)):k(A.x,A.y,u/h*v)}for(let v=m-1;v>=0;v--){let M=v/m,A=d*Math.cos(M*Math.PI/2),B=p*Math.sin(M*Math.PI/2)+_;for(let W=0,ne=ae.length;W<ne;W++){let ie=oe(ae[W],Y[W],B);k(ie.x,ie.y,u+A)}for(let W=0,ne=Q.length;W<ne;W++){let ie=Q[W];D=K[W];for(let fe=0,ue=ie.length;fe<ue;fe++){let ge=oe(ie[fe],D[fe],B);L?k(ge.x,ge.y+U[h-1].y,U[h-1].x+A):k(ge.x,ge.y,u+A)}}}y(),w();function y(){let v=s.length/3;if(f){let M=0,A=re*M;for(let B=0;B<R;B++){let W=J[B];z(W[2]+A,W[1]+A,W[0]+A)}M=h+m*2,A=re*M;for(let B=0;B<R;B++){let W=J[B];z(W[0]+A,W[1]+A,W[2]+A)}}else{for(let M=0;M<R;M++){let A=J[M];z(A[2],A[1],A[0])}for(let M=0;M<R;M++){let A=J[M];z(A[0]+re*h,A[1]+re*h,A[2]+re*h)}}n.addGroup(v,s.length/3-v,0)}function w(){let v=s.length/3,M=0;P(ae,M),M+=ae.length;for(let A=0,B=Q.length;A<B;A++){let W=Q[A];P(W,M),M+=W.length}n.addGroup(v,s.length/3-v,1)}function P(v,M){let A=v.length;for(;--A>=0;){let B=A,W=A-1;W<0&&(W=v.length-1);for(let ne=0,ie=h+m*2;ne<ie;ne++){let fe=re*ne,ue=re*(ne+1),ge=M+B+fe,Z=M+W+fe,we=M+W+ue,Te=M+B+ue;G(ge,Z,we,Te)}}}function k(v,M,A){c.push(v),c.push(M),c.push(A)}function z(v,M,A){T(v),T(M),T(A);let B=s.length/3,W=C.generateTopUV(n,s,B-3,B-2,B-1);N(W[0]),N(W[1]),N(W[2])}function G(v,M,A,B){T(v),T(M),T(B),T(M),T(A),T(B);let W=s.length/3,ne=C.generateSideWallUV(n,s,W-6,W-3,W-2,W-1);N(ne[0]),N(ne[1]),N(ne[3]),N(ne[1]),N(ne[2]),N(ne[3])}function T(v){s.push(c[v*3+0]),s.push(c[v*3+1]),s.push(c[v*3+2])}function N(v){r.push(v.x),r.push(v.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return h1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rl[s.type]().fromJSON(s)),new i(n,e.options)}},l1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Me(r,o),new Me(a,c),new Me(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-u),new Me(f,1-p),new Me(_,1-g)]:[new Me(a,1-c),new Me(h,1-u),new Me(d,1-p),new Me(m,1-g)]}};function h1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var kn=class i extends ut{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=gt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,u=new $,f=new Me,d=new $,p=new $,_=new $,m=0,g=0;for(let C=0;C<=e.length-1;C++)switch(C){case 0:m=e[C+1].x-e[C].x,g=e[C+1].y-e[C].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=e[C+1].x-e[C].x,g=e[C+1].y-e[C].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let C=0;C<=t;C++){let U=n+C*h*s,L=Math.sin(U),E=Math.cos(U);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*L,u.y=e[b].y,u.z=e[b].x*E,o.push(u.x,u.y,u.z),f.x=C/t,f.y=b/(e.length-1),a.push(f.x,f.y);let x=c[3*b+0]*L,I=c[3*b+1],X=c[3*b+0]*E;l.push(x,I,X)}}for(let C=0;C<t;C++)for(let U=0;U<e.length-1;U++){let L=U+C*e.length,E=L,b=L+e.length,x=L+e.length+1,I=L+1;r.push(E,b,I),r.push(x,I,b)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Bt=class i extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let C=g*f-o;for(let U=0;U<l;U++){let L=U*u-r;p.push(L,-C,0),_.push(0,0,1),m.push(U/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let C=0;C<a;C++){let U=C+l*g,L=C+l*(g+1),E=C+1+l*(g+1),b=C+1+l*g;d.push(U,L,b),d.push(L,E,b)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$r=class i extends ut{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/s,d=new $,p=new Me;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let C=g+m,U=C,L=C+n+1,E=C+n+2,b=C+1;a.push(U,L,b),a.push(L,E,b)}}this.setIndex(a),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},er=class i extends ut{constructor(e=new Mn([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2));function l(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;Ii.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let C=p[m];Ii.isClockWise(C)===!0&&(p[m]=C.reverse())}let _=Ii.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let C=p[m];d=d.concat(C)}for(let m=0,g=d.length;m<g;m++){let C=d[m];s.push(C.x,C.y,0),r.push(0,0,1),o.push(C.x,C.y)}for(let m=0,g=_.length;m<g;m++){let C=_[m],U=C[0]+u,L=C[1]+u,E=C[2]+u;n.push(U,L,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return u1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function u1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var nt=class i extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new $,f=new $,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let C=[],U=g/n,L=o+U*a,E=e*Math.cos(L),b=Math.sqrt(e*e-E*E),x=0;g===0&&o===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let I=0;I<=t;I++){let X=I/t,F=s+X*r;u.x=-b*Math.cos(F),u.y=E,u.z=b*Math.sin(F),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(X+x,1-U),C.push(l++)}h.push(C)}for(let g=0;g<n;g++)for(let C=0;C<t;C++){let U=h[g][C+1],L=h[g][C],E=h[g+1][C],b=h[g+1][C+1];(g!==0||o>0)&&d.push(U,L,b),(g!==n-1||c<Math.PI)&&d.push(L,E,b)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xt=class i extends ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new $,d=new $,p=new $;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let C=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(C),d.y=(e+t*Math.cos(m))*Math.sin(C),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(C),f.y=e*Math.sin(C),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,C=(s+1)*(_-1)+m-1,U=(s+1)*(_-1)+m,L=(s+1)*_+m;c.push(g,C,L),c.push(C,U,L)}this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var qt=class i extends ut{constructor(e=new Ts(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new $,c=new $,l=new Me,h=new $,u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function _(){for(let U=0;U<t;U++)m(U);m(r===!1?t:0),C(),g()}function m(U){h=e.getPointAt(U/t,h);let L=o.normals[U],E=o.binormals[U];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,I=Math.sin(x),X=-Math.cos(x);c.x=X*L.x+I*E.x,c.y=X*L.y+I*E.y,c.z=X*L.z+I*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let U=1;U<=t;U++)for(let L=1;L<=s;L++){let E=(s+1)*(U-1)+(L-1),b=(s+1)*U+(L-1),x=(s+1)*U+L,I=(s+1)*(U-1)+L;p.push(E,b,I),p.push(b,x,I)}}function C(){for(let U=0;U<=t;U++)for(let L=0;L<=s;L++)l.x=U/t,l.y=L/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new rl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ld(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ld(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let s in n)e[s]=n[s]}return e}function ld(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function f1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function t0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var us={clone:cr,merge:Cn},d1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d1,this.fragmentShader=p1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=f1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jr=class extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pt=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var al=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function m1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function hd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function g1(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ll=class extends Di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hs,endingEnd:Hs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ws:r=e,a=2*t-n;break;case Ko:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ws:o=e,c=2*n-t;break;case Ko:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,C=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,U=(-1-d)*m+(1.5+d)*_+.5*p,L=d*m-d*_;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+C*o[l+E]+U*o[c+E]+L*o[u+E];return r}},ga=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},hl=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends Di{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[l+p],m=o[c+p],g=d*f+p*2,C=u[g],U=u[g+1],L=e*f+p*2,E=h[L],b=h[L+1],x=_1(n,t,C,E,s);r[p]=up(x,_,U,b,m)}return r}};function up(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function x1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function _1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=up(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=x1(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Wo(e.settings)&&(n.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case kc:t=this.InterpolantFactoryMethodSmooth;break;case vu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return kc;case this.InterpolantFactoryMethodBezier:return vu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Wo(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Wo(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){rt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ng(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[f+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ud(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=qs;var ns=class extends Vn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Xs;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="color";var is=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};is.prototype.ValueTypeName="number";var fl=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Tt.slerpFlat(r,0,o,l-a,o,l,c);return r}},ss=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};ss.prototype.ValueTypeName="quaternion";ss.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Vn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Xs;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};bs.prototype.ValueTypeName="vector";var tr=class{constructor(e="",t=-1,n=[],s=ih){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(v1(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Vn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=m1(c);c=hd(c,1,h),l=hd(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new is(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function y1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return is;case"vector":case"vector2":case"vector3":case"vector4":return bs;case"color":return xa;case"quaternion":return ss;case"bool":case"boolean":return ns;case"string":return rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function v1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=y1(i.type);if(i.times===void 0){let n=[],s=[];g1(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Wo(i.settings)&&(t.settings={inTangents:ys(i.settings.inTangents,Float32Array),outTangents:ys(i.settings.outTangents,Float32Array)}),t}var Li={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(dd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!dd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var dl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fp=new dl,Ui=class{constructor(e){this.manager=e!==void 0?e:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ui.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji={},wu=class extends Error{constructor(e,t){super(e),this.response=t}},Qr=class extends Ui{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Li.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ji[e]!==void 0){ji[e].push({onLoad:t,onProgress:n,onError:s});return}ji[e]=[],ji[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ji[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,_=0,m=new ReadableStream({start(g){C();function C(){u.read().then(({done:U,value:L})=>{if(U)g.close();else{_+=L.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let b=0,x=h.length;b<x;b++){let I=h[b];I.onProgress&&I.onProgress(E)}g.enqueue(L),C()}},U=>{g.error(U)})}}});return new Response(m)}else throw new wu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Li.add(`file:${e}`,l);let h=ji[e];delete ji[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=ji[e];if(h===void 0)throw this.manager.itemError(e),l;delete ji[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ir=new WeakMap,pl=class extends Ui{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Li.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ir.get(o);u===void 0&&(u=[],Ir.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Br("img");function c(){h(),t&&t(this);let u=Ir.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ir.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Li.remove(`image:${e}`);let f=Ir.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Li.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var _a=class extends Ui{constructor(e){super(e)}load(e,t,n,s){let r=new pn,o=new pl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},nr=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ya=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xu=new st,pd=new $,md=new $,eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(pd),md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(md),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Or||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bc=new $,zc=new Tt,Pi=new $,va=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bc,zc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,zc,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Bc,zc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,zc,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_s=new $,gd=new Me,xd=new Me,fn=class extends va{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,gd,xd),t.subVectors(xd,gd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Au=class extends eo{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ma=class extends nr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Au}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Eu=class extends eo{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},Mi=class extends nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},os=class extends va{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ru=class extends eo{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Ru}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var as=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var _u=new WeakMap,Sa=class extends Ui{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&tt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&tt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Li.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{_u.has(o)===!0?(s&&s(_u.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Li.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),_u.set(c,l),Li.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Li.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=-90,Nr=1,to=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Lr,Nr,e,t);s.layers=this.layers,this.add(s);let r=new fn(Lr,Nr,e,t);r.layers=this.layers,this.add(r);let o=new fn(Lr,Nr,e,t);o.layers=this.layers,this.add(o);let a=new fn(Lr,Nr,e,t);a.layers=this.layers,this.add(a);let c=new fn(Lr,Nr,e,t);c.layers=this.layers,this.add(c);let l=new fn(Lr,Nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ml=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ta=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=M1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function M1(){this._document.hidden===!1&&this.reset()}var gl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Tt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Tt.multiplyQuaternionsFlat(e,o,e,t,e,n),Tt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},n0="\\[\\]\\.:\\/",S1=new RegExp("["+n0+"]","g"),i0="[^"+n0+"]",T1="[^"+n0.replace("\\.","")+"]",b1=/((?:WC+[\/:])*)/.source.replace("WC",i0),w1=/(WCOD+)?/.source.replace("WCOD",T1),A1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",i0),E1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",i0),R1=new RegExp("^"+b1+w1+A1+E1+"$"),C1=["material","materials","bones","map"],Gc=["__proto__","constructor","prototype"],Cu=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(S1,"")}static parseTrackName(e){let t=R1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);C1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gc.includes(n)||Gc.includes(t.objectIndex)||Gc.includes(s)||Gc.includes(r)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Cu;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Hs,endingEnd:Hs};for(let l=0;l!==o;++l){let h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Xd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case qd:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case ih:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===nh;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Wd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=Ws,s.endingEnd=Ws):(e?s.endingStart=this.zeroSlopeAtStart?Ws:Hs:s.endingStart=Ko,t?s.endingEnd=this.zeroSlopeAtEnd?Ws:Hs:s.endingEnd=Ko),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let c=0,l=a.length;c!==l;++c)a[c]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},P1=new Float32Array(1),ba=class extends yi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l.get(c);h===void 0&&(h=new Map,l.set(c,h));for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;p=new gl(Gt.create(n,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;u.delete(f),c.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ga(new Float32Array(2),new Float32Array(2),1,P1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?tr.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip.get(a),l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ih),c!==void 0){let u=c.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new xl(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?tr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var _d=new st,wa=class{constructor(e,t,n=0,s=1/0){this.ray=new Ms(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _d.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_d),this}intersectObject(e,t=!0,n=[]){return Pu(e,this,n,t),n.sort(yd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Pu(e[s],this,n,t);return n.sort(yd),n}};function yd(i,e){return i.distance-e.distance}function Pu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Pu(r[o],e,t,!0)}}var Iu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function s0(i,e,t,n){let s=I1(n);switch(t){case Hu:return i*e;case Sl:return i*e/s.components*s.byteLength;case Tl:return i*e/s.components*s.byteLength;case As:return i*e*2/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case Wu:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case wl:return i*e*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:case Cl:return Math.max(i,16)*Math.max(e,8)/4;case Al:case Rl:return Math.max(i,8)*Math.max(e,8)/2;case Pl:case Il:case Nl:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ll:case za:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jl:case $l:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ql:case eh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ga:case th:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I1(i){switch(i){case Wn:case zu:return{byteLength:1,components:1};case ro:case Gu:case mn:return{byteLength:2,components:1};case vl:case Ml:return{byteLength:2,components:4};case Si:case yl:case Rn:return{byteLength:4,components:1};case ku:case Vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function N1(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],m=f[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var D1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U1=`#ifdef USE_ALPHAHASH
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
#endif`,F1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G1=`#ifdef USE_AOMAP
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
#endif`,k1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V1=`#ifdef USE_BATCHING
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
#endif`,H1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y1=`#ifdef USE_IRIDESCENCE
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
#endif`,Z1=`#ifdef USE_BUMPMAP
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
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ix=`#define PI 3.141592653589793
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
} // validated`,sx=`vec3 transformedNormal = objectNormal;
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
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",hx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vx=`#ifdef USE_GRADIENTMAP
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
}`,Mx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wx=`#ifdef USE_ANISOTROPY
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
#endif`,Ax=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Px=`PhysicalMaterial material;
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
#endif`,Ix=`uniform sampler2D dfgLUT;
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
}`,Lx=`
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
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ux=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,Wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n_=`#ifdef USE_NORMALMAP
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
#endif`,i_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,__=`float getShadowMask() {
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
}`,y_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,M_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,T_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,R_=`#ifdef USE_TRANSMISSION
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D_=`uniform sampler2D t2D;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform float backgroundBlurriness;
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z_=`#include <common>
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
}`,G_=`#if DEPTH_PACKING == 3200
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
}`,k_=`#define DISTANCE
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
}`,V_=`#define DISTANCE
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X_=`uniform float scale;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,Z_=`uniform vec3 diffuse;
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
}`,K_=`#define LAMBERT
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
}`,J_=`#define LAMBERT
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
}`,$_=`#define MATCAP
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
}`,j_=`#define MATCAP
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
}`,Q_=`#define NORMAL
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
}`,ey=`#define NORMAL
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
}`,ty=`#define PHONG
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
}`,ny=`#define PHONG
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
}`,iy=`#define STANDARD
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
}`,sy=`#define STANDARD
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
}`,ry=`#define TOON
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
}`,oy=`#define TOON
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
}`,ay=`uniform float size;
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
}`,cy=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,hy=`uniform vec3 color;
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
}`,uy=`uniform float rotation;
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
}`,fy=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:D1,alphahash_pars_fragment:U1,alphamap_fragment:F1,alphamap_pars_fragment:O1,alphatest_fragment:B1,alphatest_pars_fragment:z1,aomap_fragment:G1,aomap_pars_fragment:k1,batching_pars_vertex:V1,batching_vertex:H1,begin_vertex:W1,beginnormal_vertex:X1,bsdfs:q1,iridescence_fragment:Y1,bumpmap_pars_fragment:Z1,clipping_planes_fragment:K1,clipping_planes_pars_fragment:J1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:j1,color_fragment:Q1,color_pars_fragment:ex,color_pars_vertex:tx,color_vertex:nx,common:ix,defaultnormal_vertex:sx,displacementmap_pars_vertex:rx,displacementmap_vertex:ox,emissivemap_fragment:ax,emissivemap_pars_fragment:cx,colorspace_fragment:lx,colorspace_pars_fragment:hx,envmap_fragment:ux,envmap_common_pars_fragment:fx,envmap_pars_fragment:dx,envmap_pars_vertex:px,envmap_physical_pars_fragment:wx,envmap_vertex:mx,fog_vertex:gx,fog_pars_vertex:xx,fog_fragment:_x,fog_pars_fragment:yx,gradientmap_pars_fragment:vx,lightmap_pars_fragment:Mx,lights_lambert_fragment:Sx,lights_lambert_pars_fragment:Tx,lights_pars_begin:bx,lights_toon_fragment:Ax,lights_toon_pars_fragment:Ex,lights_phong_fragment:Rx,lights_phong_pars_fragment:Cx,lights_physical_fragment:Px,lights_physical_pars_fragment:Ix,lights_fragment_begin:Lx,lights_fragment_maps:Nx,lights_fragment_end:Dx,lightprobes_pars_fragment:Ux,logdepthbuf_fragment:Fx,logdepthbuf_pars_fragment:Ox,logdepthbuf_pars_vertex:Bx,logdepthbuf_vertex:zx,map_fragment:Gx,map_pars_fragment:kx,map_particle_fragment:Vx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Wx,metalnessmap_pars_fragment:Xx,morphinstance_vertex:qx,morphcolor_vertex:Yx,morphnormal_vertex:Zx,morphtarget_pars_vertex:Kx,morphtarget_vertex:Jx,normal_fragment_begin:$x,normal_fragment_maps:jx,normal_pars_fragment:Qx,normal_pars_vertex:e_,normal_vertex:t_,normalmap_pars_fragment:n_,clearcoat_normal_fragment_begin:i_,clearcoat_normal_fragment_maps:s_,clearcoat_pars_fragment:r_,iridescence_pars_fragment:o_,opaque_fragment:a_,packing:c_,premultiplied_alpha_fragment:l_,project_vertex:h_,dithering_fragment:u_,dithering_pars_fragment:f_,roughnessmap_fragment:d_,roughnessmap_pars_fragment:p_,shadowmap_pars_fragment:m_,shadowmap_pars_vertex:g_,shadowmap_vertex:x_,shadowmask_pars_fragment:__,skinbase_vertex:y_,skinning_pars_vertex:v_,skinning_vertex:M_,skinnormal_vertex:S_,specularmap_fragment:T_,specularmap_pars_fragment:b_,tonemapping_fragment:w_,tonemapping_pars_fragment:A_,transmission_fragment:E_,transmission_pars_fragment:R_,uv_pars_fragment:C_,uv_pars_vertex:P_,uv_vertex:I_,worldpos_vertex:L_,background_vert:N_,background_frag:D_,backgroundCube_vert:U_,backgroundCube_frag:F_,cube_vert:O_,cube_frag:B_,depth_vert:z_,depth_frag:G_,distance_vert:k_,distance_frag:V_,equirect_vert:H_,equirect_frag:W_,linedashed_vert:X_,linedashed_frag:q_,meshbasic_vert:Y_,meshbasic_frag:Z_,meshlambert_vert:K_,meshlambert_frag:J_,meshmatcap_vert:$_,meshmatcap_frag:j_,meshnormal_vert:Q_,meshnormal_frag:ey,meshphong_vert:ty,meshphong_frag:ny,meshphysical_vert:iy,meshphysical_frag:sy,meshtoon_vert:ry,meshtoon_frag:oy,points_vert:ay,points_frag:cy,shadow_vert:ly,shadow_frag:hy,sprite_vert:uy,sprite_frag:fy},Xa=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:cs});r.uniforms.tEquirect.value=t;let o=new ot(s,r),a=t.minFilter;return t.minFilter===Oi&&(t.minFilter=dn),new to(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},lh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new to(1,10,null),this._boxMesh=new ot(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===hs||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hh(i,e,t){return new Xa(i,{minFilter:Oi,generateMipmaps:e,type:mn,colorSpace:On,depthBuffer:t})}function lo(i,e,t){return new ln({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:Sn,blending:cs,depthTest:!1,depthWrite:!1})}function dp(i){return lo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pp(i){return lo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dy=256,mp=256,py=512,a0=class{constructor(e){this._cubeMapGenerator=new lh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Va(6/r),16),dy),a=Math.min(2*o,mp),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=hh(o,!1,!1),n.texture.minFilter=dn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=my());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===hs||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Va(s),mp),py);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function my(){return lo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Gi={basic:{uniforms:Cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Cn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Cn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Cn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Xe(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Cn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Cn([Ge.points,Ge.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Cn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Cn([Ge.common,Ge.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Cn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Cn([Ge.sprite,Ge.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Cn([Ge.common,Ge.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Cn([Ge.lights,Ge.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Gi.physical={uniforms:Cn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var ah={r:0,b:0,g:0},gy=new st,Up=new lt;Up.set(-1,0,0,0,1,0,0,0,1);function xy(i,e,t,n,s,r){let o=new Xe(0),a=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function _(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let x=b.mapping;(x===hs||x===ws||x===La||x===Na)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=e.get(b)}return b}function m(E){let b=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let I=E.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==I){let X=b.image;if(!(X&&(b.isCubeTexture===!0?X.length===6&&X.includes(void 0)===!1:X.height>0)))return null;p===null&&(p=new a0(i)),x.renderTarget=p.fromTexture(b,I,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=I}return x.renderTarget.texture}function g(E){let b=!1,x=_(E);x===null?U(o,a):x&&x.isColor&&(U(x,1),b=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(E,b){let x=_(b);x&&x.isCubeTexture?(l===void 0&&(l=new ot(new nn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:cr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,X,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gy.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Up),l.material.toneMapped=mt.getTransfer(x.colorSpace)!==Ut,(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ot(new Bt(2,2),new ln({name:"BackgroundMaterial",uniforms:cr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=mt.getTransfer(x.colorSpace)!==Ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function U(E,b){E.getRGB(ah,t0(i)),t.buffers.color.setClear(ah.r,ah.g,ah.b,b,r)}function L(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),a=b,U(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,U(o,a)},render:g,addToRenderList:C,dispose:L}}function _y(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(Q,ee,j,te,ae){let oe=!1,re=u(Q,te,j,ee);r!==re&&(r=re,l(r.object)),oe=d(Q,te,j,ae),oe&&p(Q,te,j,ae),ae!==null&&e.update(ae,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,L(Q,ee,j,te),ae!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function c(){return i.createVertexArray()}function l(Q){return i.bindVertexArray(Q)}function h(Q){return i.deleteVertexArray(Q)}function u(Q,ee,j,te){let ae=te.wireframe===!0,oe=n[ee.id];oe===void 0&&(oe={},n[ee.id]=oe);let re=Q.isInstancedMesh===!0?Q.id:0,he=oe[re];he===void 0&&(he={},oe[re]=he);let Y=he[j.id];Y===void 0&&(Y={},he[j.id]=Y);let K=Y[ae];return K===void 0&&(K=f(c()),Y[ae]=K),K}function f(Q){let ee=[],j=[],te=[];for(let ae=0;ae<t;ae++)ee[ae]=0,j[ae]=0,te[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ee,enabledAttributes:j,attributeDivisors:te,object:Q,attributes:{},index:null}}function d(Q,ee,j,te){let ae=r.attributes,oe=ee.attributes,re=0,he=j.getAttributes();for(let Y in he)if(he[Y].location>=0){let D=ae[Y],H=oe[Y];if(H===void 0&&(Y==="instanceMatrix"&&Q.instanceMatrix&&(H=Q.instanceMatrix),Y==="instanceColor"&&Q.instanceColor&&(H=Q.instanceColor)),D===void 0||D.attribute!==H||H&&D.data!==H.data)return!0;re++}return r.attributesNum!==re||r.index!==te}function p(Q,ee,j,te){let ae={},oe=ee.attributes,re=0,he=j.getAttributes();for(let Y in he)if(he[Y].location>=0){let D=oe[Y];D===void 0&&(Y==="instanceMatrix"&&Q.instanceMatrix&&(D=Q.instanceMatrix),Y==="instanceColor"&&Q.instanceColor&&(D=Q.instanceColor));let H={};H.attribute=D,D&&D.data&&(H.data=D.data),ae[Y]=H,re++}r.attributes=ae,r.attributesNum=re,r.index=te}function _(){let Q=r.newAttributes;for(let ee=0,j=Q.length;ee<j;ee++)Q[ee]=0}function m(Q){g(Q,0)}function g(Q,ee){let j=r.newAttributes,te=r.enabledAttributes,ae=r.attributeDivisors;j[Q]=1,te[Q]===0&&(i.enableVertexAttribArray(Q),te[Q]=1),ae[Q]!==ee&&(i.vertexAttribDivisor(Q,ee),ae[Q]=ee)}function C(){let Q=r.newAttributes,ee=r.enabledAttributes;for(let j=0,te=ee.length;j<te;j++)ee[j]!==Q[j]&&(i.disableVertexAttribArray(j),ee[j]=0)}function U(Q,ee,j,te,ae,oe,re){re===!0?i.vertexAttribIPointer(Q,ee,j,ae,oe):i.vertexAttribPointer(Q,ee,j,te,ae,oe)}function L(Q,ee,j,te){_();let ae=te.attributes,oe=j.getAttributes(),re=ee.defaultAttributeValues;for(let he in oe){let Y=oe[he];if(Y.location>=0){let K=ae[he];if(K===void 0&&(he==="instanceMatrix"&&Q.instanceMatrix&&(K=Q.instanceMatrix),he==="instanceColor"&&Q.instanceColor&&(K=Q.instanceColor)),K!==void 0){let D=K.normalized,H=K.itemSize,J=e.get(K);if(J===void 0)continue;let R=J.buffer,S=J.type,y=J.bytesPerElement,w=S===i.INT||S===i.UNSIGNED_INT||K.gpuType===yl;if(K.isInterleavedBufferAttribute){let P=K.data,k=P.isInterleavedBuffer===!0?P.stride:P.itemSize,z=K.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let G=0;G<Y.locationSize;G++)g(Y.location+G,P.meshPerAttribute);Q.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let G=0;G<Y.locationSize;G++)m(Y.location+G);i.bindBuffer(i.ARRAY_BUFFER,R);for(let G=0;G<Y.locationSize;G++)U(Y.location+G,H/Y.locationSize,S,D,k*y,(z+H/Y.locationSize*G)*y,w)}else{if(K.isInstancedBufferAttribute){for(let P=0;P<Y.locationSize;P++)g(Y.location+P,K.meshPerAttribute);Q.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let P=0;P<Y.locationSize;P++)m(Y.location+P);i.bindBuffer(i.ARRAY_BUFFER,R);for(let P=0;P<Y.locationSize;P++)U(Y.location+P,H/Y.locationSize,S,D,H*y,H/Y.locationSize*P*y,w)}}else if(re!==void 0){let D=re[he];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(Y.location,D);break;case 3:i.vertexAttrib3fv(Y.location,D);break;case 4:i.vertexAttrib4fv(Y.location,D);break;default:i.vertexAttrib1fv(Y.location,D)}}}}C()}function E(){X();for(let Q in n){let ee=n[Q];for(let j in ee){let te=ee[j];for(let ae in te){let oe=te[ae];for(let re in oe)h(oe[re].object),delete oe[re];delete te[ae]}}delete n[Q]}}function b(Q){if(n[Q.id]===void 0)return;let ee=n[Q.id];for(let j in ee){let te=ee[j];for(let ae in te){let oe=te[ae];for(let re in oe)h(oe[re].object),delete oe[re];delete te[ae]}}delete n[Q.id]}function x(Q){for(let ee in n){let j=n[ee];for(let te in j){let ae=j[te];if(ae[Q.id]===void 0)continue;let oe=ae[Q.id];for(let re in oe)h(oe[re].object),delete oe[re];delete ae[Q.id]}}}function I(Q){for(let ee in n){let j=n[ee],te=Q.isInstancedMesh===!0?Q.id:0,ae=j[te];if(ae!==void 0){for(let oe in ae){let re=ae[oe];for(let he in re)h(re[he].object),delete re[he];delete ae[oe]}delete j[te],Object.keys(j).length===0&&delete n[ee]}}}function X(){F(),o=!0,r!==s&&(r=s,l(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:X,resetDefaultState:F,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:I,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:C}}function yy(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function vy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ri&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let I=x===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Wn&&x!==Rn&&!I&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(tt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:C,maxVaryings:U,maxFragmentUniforms:L,maxSamples:E,samples:b}}function My(i){let e=this,t=null,n=0,s=!1,r=!1,o=new _i,a=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let C=r?0:n,U=C*4,L=g.clippingState||null;c.value=L,L=h(p,f,U,d);for(let E=0;E!==U;++E)L[E]=t[E];g.clippingState=L,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=d+_*4,C=f.matrixWorldInverse;a.getNormalMatrix(C),(m===null||m.length<g)&&(m=new Float32Array(g));for(let U=0,L=d;U!==_;++U,L+=4)o.copy(u[U]).applyMatrix4(C,a),o.normal.toArray(m,L),m[L+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var gp=256,Sy=3,Ty=20,Fp=256,Op=16,by=3,wy=new $,Ay=new Xe,co=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=wy}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Ay));let m=new to(n,s,h);return m.position.copy(a),m.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gp,Va(e))}_fromTexture(e,t){e.mapping===hs||e.mapping===ws?this._setSize(e.image.length===0?gp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hh(e,!1,!1),n=Math.log2(e)-Sy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ey(),this._integrationMaterial=Ry());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Op);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-by)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Fp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ey(){return lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fp}u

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
	`)}function Ry(){return lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Op}},`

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
	`)}function Cy(){return lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ty}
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
	`)}function Py(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===La||d===Na)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Xa(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===La||d===Na,_=d===hs||d===ws;if(p||_){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new co(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let C=f.image;return p&&C&&C.height>0||_&&C&&c(C)?(n===null&&(n=new co(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===La?f.mapping=hs:d===Na&&(f.mapping=ws),f}function c(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Iy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function Ly(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let C=_!==null?_.count:m.count-1,U=m.count>=65535?Ks:Zs,L=new U(Math.ceil(C/3)*6,1),E=L.array;if(_!==null){let x=_.array;g=_.version;for(let I=0,X=0;I<C;I+=3){let F=x[I+0],Q=x[I+1],ee=x[I+2];E[X++]=F,E[X++]=Q,E[X++]=Q,E[X++]=ee,E[X++]=ee,E[X++]=F}}else{g=m.version;for(let x=0,I=0;x<C;x+=3){let X=x+0,F=x+1,Q=x+2;E[I++]=X,E[I++]=F,E[I++]=F,E[I++]=Q,E[I++]=Q,E[I++]=X}}L.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,L)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function Ny(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Dy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Uy(i,e,t){let n=new WeakMap,s=new Nt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let X=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",X)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],U=0;d===!0&&(U=1),p===!0&&(U=2),_===!0&&(U=3);let L=a.attributes.position.count*U,E=1;L>e.maxTextureSize&&(E=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let b=new Float32Array(L*E*4*u),x=new jo(b,L,E,u);x.type=Rn,x.needsUpdate=!0;let I=U*4;for(let F=0;F<u;F++){let Q=m[F],ee=g[F],j=C[F],te=L*E*4*F;for(let ae=0;ae<Q.count;ae++){let oe=ae*I;d===!0&&(s.fromBufferAttribute(Q,ae),b[te+oe+0]=s.x,b[te+oe+1]=s.y,b[te+oe+2]=s.z,b[te+oe+3]=0),p===!0&&(s.fromBufferAttribute(ee,ae),b[te+oe+4]=s.x,b[te+oe+5]=s.y,b[te+oe+6]=s.z,b[te+oe+7]=0),_===!0&&(s.fromBufferAttribute(j,ae),b[te+oe+8]=s.x,b[te+oe+9]=s.y,b[te+oe+10]=s.z,b[te+oe+11]=j.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Me(L,E)},n.set(a,f),a.addEventListener("dispose",X)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fy(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Oy={[Aa]:"LINEAR_TONE_MAPPING",[Ea]:"REINHARD_TONE_MAPPING",[Ra]:"CINEON_TONE_MAPPING",[or]:"ACES_FILMIC_TONE_MAPPING",[Pa]:"AGX_TONE_MAPPING",[Ia]:"NEUTRAL_TONE_MAPPING",[Ca]:"CUSTOM_TONE_MAPPING"};function By(i,e,t,n,s,r){let o=new rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ut;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let u=new jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ot(h,u),d=new os(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,C=null,U=[],L=!1,E=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),c!==null&&c.setSize(b,x);for(let I=0;I<U.length;I++){let X=U[I];X.setSize&&X.setSize(b,x)}},this.setEffects=function(b){U=b,L=U.length>0&&U[0].isRenderPass===!0;let x=o.width,I=o.height;U.length>0&&a===null&&(a=new rn(x,I,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new rn(x,I,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let X=s===!0&&U.some(F=>F.needsDepthTexture===!0);X!==(o.depthTexture!==null)&&(X===!0&&l===null&&(l=new ts(x,I),r===!0&&(l.format=Bi,l.type=ar)),o.dispose(),o.depthTexture=X?l:null,o.resolveDepthBuffer=X,o.storeMultisampledDepthBuffer=X);for(let F=0;F<U.length;F++){let Q=U[F];Q.setSize&&Q.setSize(x,I),X&&Q.needsDepthTexture===!0&&Q.setDepthTexture&&Q.setDepthTexture(l)}},this.begin=function(b,x){if(m||b.toneMapping===Fi&&U.length===0)return!1;if(C=x,x!==null){let I=x.width,X=x.height;(o.width!==I||o.height!==X)&&this.setSize(I,X)}return L===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Fi,!0},this.hasRenderPass=function(){return L},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),I=(x-E)/1e3;E=x;let X=o,F=a;for(let Q=0;Q<U.length;Q++){let ee=U[Q];ee.enabled!==!1&&(ee.render(b,F,X,I),ee.needsSwap!==!1&&(X=F,F=F===a?c:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,u.defines={},mt.getTransfer(p)===Ut&&(u.defines.SRGB_TRANSFER="");let Q=Oy[_];Q&&(u.defines[Q]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=X.texture,b.setRenderTarget(C),b.render(f,d),C=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Bp=new pn,zp=new ts(1,1),Gp=new oa(1),kp=new jo,Vp=new jc,Hp=new ra,xp=[],_p=[],yp=new Float32Array(16),vp=new Float32Array(9),Mp=new Float32Array(4);function ho(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xp[s];if(r===void 0&&(r=new Float32Array(s),xp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fh(i,e){let t=_p[e];t===void 0&&(t=new Int32Array(e),_p[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function Hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Mp.set(n),i.uniformMatrix2fv(this.addr,!1,Mp),xn(t,n)}}function Wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;vp.set(n),i.uniformMatrix3fv(this.addr,!1,vp),xn(t,n)}}function Xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;yp.set(n),i.uniformMatrix4fv(this.addr,!1,yp),xn(t,n)}}function qy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function Jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function dh(i){return i.version===0&&(i.compareFunction=Zu,i.needsUpdate=!0),i}function ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dh(zp):r=Bp,t.setTexture2D(e||r,s)}function tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vp,s)}function nv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dh(Gp):r=Hp,t.setTextureCube(e||r,s)}function iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||kp,s)}function sv(i){switch(i){case 5126:return zy;case 35664:return Gy;case 35665:return ky;case 35666:return Vy;case 35674:return Hy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return Yy;case 35668:case 35672:return Zy;case 35669:case 35673:return Ky;case 5125:return Jy;case 36294:return $y;case 36295:return jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(i,e){i.uniform1fv(this.addr,e)}function ov(i,e){let t=ho(e,this.size,2);i.uniform2fv(this.addr,t)}function av(i,e){let t=ho(e,this.size,3);i.uniform3fv(this.addr,t)}function cv(i,e){let t=ho(e,this.size,4);i.uniform4fv(this.addr,t)}function lv(i,e){let t=ho(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hv(i,e){let t=ho(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function uv(i,e){let t=ho(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fv(i,e){i.uniform1iv(this.addr,e)}function dv(i,e){i.uniform2iv(this.addr,e)}function pv(i,e){i.uniform3iv(this.addr,e)}function mv(i,e){i.uniform4iv(this.addr,e)}function gv(i,e){i.uniform1uiv(this.addr,e)}function xv(i,e){i.uniform2uiv(this.addr,e)}function _v(i,e){i.uniform3uiv(this.addr,e)}function yv(i,e){i.uniform4uiv(this.addr,e)}function vv(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=dh(zp):o=Bp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Mv(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Vp,r[o])}function Sv(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=dh(Gp):o=Hp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Tv(i,e,t){let n=this.cache,s=e.length,r=fh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||kp,r[o])}function bv(i){switch(i){case 5126:return rv;case 35664:return ov;case 35665:return av;case 35666:return cv;case 35674:return lv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return fv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return _v;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return Tv}}var c0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sv(t.type)}},l0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bv(t.type)}},h0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},r0=/(\w+)(\])?(\[|\.)?/g;function Sp(i,e){i.seq.push(e),i.map[e.id]=e}function wv(i,e,t){let n=i.name,s=n.length;for(r0.lastIndex=0;;){let r=r0.exec(n),o=r0.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sp(t,l===void 0?new c0(a,i,e):new l0(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new h0(a),Sp(t,u)),t=u}}}var ao=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);wv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Tp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Av=37297,Ev=0;function Rv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bp=new lt;function Cv(i){mt._getMatrix(bp,mt.workingColorSpace,i);let e=`mat3( ${bp.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Jo:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Rv(i.getShaderSource(e),a)}else return r}function Pv(i,e){let t=Cv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iv={[Aa]:"Linear",[Ea]:"Reinhard",[Ra]:"Cineon",[or]:"ACESFilmic",[Pa]:"AgX",[Ia]:"Neutral",[Ca]:"Custom"};function Lv(i,e){let t=Iv[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ch=new $;function Nv(){mt.getLuminanceCoefficients(ch);let i=ch.x.toFixed(4),e=ch.y.toFixed(4),t=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function Uv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wa(i){return i!==""}function Ap(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ep(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function u0(i){return i.replace(Ov,Bv)}function Bv(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return u0(t)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rp(i){return i.replace(zv,Gv)}function Gv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var kv={[sr]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function Vv(i){return kv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Hv={[ws]:"ENVMAP_MODE_REFRACTION"};function Wv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Hv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xv={[Ou]:"ENVMAP_BLENDING_MULTIPLY",[kd]:"ENVMAP_BLENDING_MIX",[Vd]:"ENVMAP_BLENDING_ADD"};function qv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xv[i.combine]||"ENVMAP_BLENDING_NONE"}function Yv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Vv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wv(t),u=qv(t),f=Dv(t),d=Uv(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(_=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?vt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?Lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,Pv("linearToOutputTexel",t.outputColorSpace),Nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),o=u0(o),o=Ap(o,t),o=Ep(o,t),a=u0(a),a=Ap(a,t),a=Ep(a,t),o=Rp(o),a=Rp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let C=g+_+o,U=g+m+a,L=Tp(s,s.VERTEX_SHADER,C),E=Tp(s,s.FRAGMENT_SHADER,U);s.attachShader(p,L),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(F){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(p)||"",ee=s.getShaderInfoLog(L)||"",j=s.getShaderInfoLog(E)||"",te=Q.trim(),ae=ee.trim(),oe=j.trim(),re=!0,he=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,L,E);else{let Y=wp(s,L,"vertex"),K=wp(s,E,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+te+`
`+Y+`
`+K)}else te!==""?tt("WebGLProgram: Program Info Log:",te):(ae===""||oe==="")&&(he=!1);he&&(F.diagnostics={runnable:re,programLog:te,vertexShader:{log:ae,prefix:_},fragmentShader:{log:oe,prefix:m}})}s.deleteShader(L),s.deleteShader(E),x=new ao(s,p),I=Fv(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let I;this.getAttributes=function(){return I===void 0&&b(this),I};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(p,Av)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ev++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=L,this.fragmentShader=E,this}var Zv=0,f0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new d0(e),t.set(e,n)),n}},d0=class{constructor(e){this.id=Zv++,this.code=e,this.usedTimes=0}};function Kv(i){return i===As||i===za||i===Ga}function Jv(i,e,t,n,s,r){let o=new kr,a=new f0,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,I,X,F,Q,ee){let j=F.fog,te=Q.geometry,ae=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?F.environment:null,oe=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,re=e.get(x.envMap||ae,oe),he=f[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&tt("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let K=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,D=K!==void 0?K.length:0,H=0;te.morphAttributes.position!==void 0&&(H=1),te.morphAttributes.normal!==void 0&&(H=2),te.morphAttributes.color!==void 0&&(H=3);let J,R,S,y;if(he){let Be=Gi[he];J=Be.vertexShader,R=Be.fragmentShader}else{J=x.vertexShader,R=x.fragmentShader;let Be=a.getVertexShaderStage(x),yt=a.getFragmentShaderStage(x);a.update(x,Be,yt),S=Be.id,y=yt.id}let w=i.getRenderTarget(),P=i.state.buffers.depth.getReversed(),k=Q.isInstancedMesh===!0,z=Q.isBatchedMesh===!0,G=!!x.map,T=!!x.matcap,N=!!re,v=N&&re.isPMREMTexture===!0,M=!!x.aoMap,A=!!x.lightMap,B=!!x.bumpMap&&x.wireframe===!1,W=!!x.normalMap,ne=!!x.displacementMap,ie=!!x.emissiveMap,fe=!!x.metalnessMap,ue=!!x.roughnessMap,ge=x.anisotropy>0,Z=x.clearcoat>0,we=x.diffuseRoughness>0,Te=x.dispersion>0,Ve=x.retroreflectivity>0,Se=x.iridescence>0,_t=x.sheen>0,Fe=x.transmission>0,ze=ge&&!!x.anisotropyMap,q=Z&&!!x.clearcoatMap,O=Z&&!!x.clearcoatNormalMap,le=Z&&!!x.clearcoatRoughnessMap,be=we&&!!x.diffuseRoughnessMap,xe=Se&&!!x.iridescenceMap,Ce=Se&&!!x.iridescenceThicknessMap,Ie=_t&&!!x.sheenColorMap,_e=_t&&!!x.sheenRoughnessMap,ye=!!x.specularMap,Le=!!x.specularColorMap,qe=!!x.specularIntensityMap,se=Fe&&!!x.transmissionMap,ve=Fe&&!!x.thicknessMap,Ee=!!x.gradientMap,Pe=!!x.alphaMap,Ue=x.alphaTest>0,Oe=!!x.alphaHash,at=!!x.extensions,Re=Fi;x.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Re=i.toneMapping);let pt=v?re.isCompressedCubeTexture?re.image[0].mipmaps:re.mipmaps:null,Qe={shaderID:he,shaderType:x.type,shaderName:x.name,vertexShader:J,fragmentShader:R,defines:x.defines,customVertexShaderID:S,customFragmentShaderID:y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:z,batchingColor:z&&Q._colorsTexture!==null,instancing:k,instancingColor:k&&Q.instanceColor!==null,instancingMorph:k&&Q.morphTexture!==null,outputColorSpace:w===null?i.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:G,matcap:T,envMap:N,envMapMode:N&&re.mapping,envMapPMREM:v,envMapMaxLod:v?pt.length-1:null,envMapSize:v?pt[0].width:null,aoMap:M,lightMap:A,bumpMap:B,normalMap:W,displacementMap:ne,emissiveMap:ie,normalMapObjectSpace:W&&x.normalMapType===Zd,normalMapTangentSpace:W&&x.normalMapType===sh,packedNormalMap:W&&x.normalMapType===sh&&Kv(x.normalMap.format),metalnessMap:fe,roughnessMap:ue,anisotropy:ge,anisotropyMap:ze,clearcoat:Z,clearcoatMap:q,clearcoatNormalMap:O,clearcoatRoughnessMap:le,diffuseRoughness:we,diffuseRoughnessMap:be,dispersion:Te,retroreflection:Ve,iridescence:Se,iridescenceMap:xe,iridescenceThicknessMap:Ce,sheen:_t,sheenColorMap:Ie,sheenRoughnessMap:_e,specularMap:ye,specularColorMap:Le,specularIntensityMap:qe,transmission:Fe,transmissionMap:se,thicknessMap:ve,gradientMap:Ee,opaque:x.transparent===!1&&x.blending===io&&x.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Ue,alphaHash:Oe,combine:x.combine,mapUv:G&&d(x.map.channel),aoMapUv:M&&d(x.aoMap.channel),lightMapUv:A&&d(x.lightMap.channel),bumpMapUv:B&&d(x.bumpMap.channel),normalMapUv:W&&d(x.normalMap.channel),displacementMapUv:ne&&d(x.displacementMap.channel),emissiveMapUv:ie&&d(x.emissiveMap.channel),metalnessMapUv:fe&&d(x.metalnessMap.channel),roughnessMapUv:ue&&d(x.roughnessMap.channel),anisotropyMapUv:ze&&d(x.anisotropyMap.channel),clearcoatMapUv:q&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:O&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:_e&&d(x.sheenRoughnessMap.channel),specularMapUv:ye&&d(x.specularMap.channel),specularColorMapUv:Le&&d(x.specularColorMap.channel),specularIntensityMapUv:qe&&d(x.specularIntensityMap.channel),transmissionMapUv:se&&d(x.transmissionMap.channel),thicknessMapUv:ve&&d(x.thicknessMap.channel),alphaMapUv:Pe&&d(x.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(W||ge),vertexNormals:!!te.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!te.attributes.uv&&(G||Pe),fog:!!j,useFog:x.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||te.attributes.normal===void 0&&W===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:P,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:te.attributes.position!==void 0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:H,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbeGrids:ee.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:G&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===Ut,decodeVideoTextureEmissive:ie&&x.emissiveMap.isVideoTexture===!0&&mt.getTransfer(x.emissiveMap.colorSpace)===Ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ft,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:at&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&x.extensions.multiDraw===!0||z)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function _(x){let I=[];if(x.shaderID?I.push(x.shaderID):(I.push(x.customVertexShaderID),I.push(x.customFragmentShaderID)),x.defines!==void 0)for(let X in x.defines)I.push(X),I.push(x.defines[X]);return x.isRawShaderMaterial===!1&&(m(I,x),g(I,x)),I.push(x.customProgramCacheKey),I.join()}function m(x,I){x.push(I.precision),x.push(I.outputColorSpace),x.push(I.envMapMode),x.push(I.envMapPMREM),x.push(I.envMapMaxLod),x.push(I.envMapSize),x.push(I.mapUv),x.push(I.alphaMapUv),x.push(I.lightMapUv),x.push(I.aoMapUv),x.push(I.bumpMapUv),x.push(I.normalMapUv),x.push(I.displacementMapUv),x.push(I.emissiveMapUv),x.push(I.metalnessMapUv),x.push(I.roughnessMapUv),x.push(I.anisotropyMapUv),x.push(I.clearcoatMapUv),x.push(I.clearcoatNormalMapUv),x.push(I.clearcoatRoughnessMapUv),x.push(I.diffuseRoughnessMapUv),x.push(I.iridescenceMapUv),x.push(I.iridescenceThicknessMapUv),x.push(I.sheenColorMapUv),x.push(I.sheenRoughnessMapUv),x.push(I.specularMapUv),x.push(I.specularColorMapUv),x.push(I.specularIntensityMapUv),x.push(I.transmissionMapUv),x.push(I.thicknessMapUv),x.push(I.combine),x.push(I.fogExp2),x.push(I.sizeAttenuation),x.push(I.morphTargetsCount),x.push(I.numSunLights),x.push(I.numDirLights),x.push(I.numPointLights),x.push(I.numSpotLights),x.push(I.numSpotLightMaps),x.push(I.numHemiLights),x.push(I.numRectAreaLights),x.push(I.numSunLightShadows),x.push(I.numDirLightShadows),x.push(I.numPointLightShadows),x.push(I.numSpotLightShadows),x.push(I.numSpotLightShadowsWithMaps),x.push(I.numLightProbeGrids),x.push(I.shadowMapType),x.push(I.toneMapping),x.push(I.numClippingPlanes),x.push(I.numClipIntersection),x.push(I.depthPacking)}function g(x,I){o.disableAll(),I.instancing&&o.enable(0),I.instancingColor&&o.enable(1),I.instancingMorph&&o.enable(2),I.matcap&&o.enable(3),I.envMap&&o.enable(4),I.normalMapObjectSpace&&o.enable(5),I.normalMapTangentSpace&&o.enable(6),I.clearcoat&&o.enable(7),I.iridescence&&o.enable(8),I.alphaTest&&o.enable(9),I.vertexColors&&o.enable(10),I.vertexAlphas&&o.enable(11),I.vertexUv1s&&o.enable(12),I.vertexUv2s&&o.enable(13),I.vertexUv3s&&o.enable(14),I.vertexTangents&&o.enable(15),I.anisotropy&&o.enable(16),I.alphaHash&&o.enable(17),I.batching&&o.enable(18),I.dispersion&&o.enable(19),I.retroreflection&&o.enable(24),I.diffuseRoughness&&o.enable(25),I.batchingColor&&o.enable(20),I.gradientMap&&o.enable(21),I.packedNormalMap&&o.enable(22),I.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.reversedDepthBuffer&&o.enable(4),I.skinning&&o.enable(5),I.morphTargets&&o.enable(6),I.morphNormals&&o.enable(7),I.morphColors&&o.enable(8),I.premultipliedAlpha&&o.enable(9),I.shadowMapEnabled&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.decodeVideoTextureEmissive&&o.enable(20),I.alphaToCoverage&&o.enable(21),I.numLightProbeGrids>0&&o.enable(22),I.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function C(x){let I=f[x.type],X;if(I){let F=Gi[I];X=us.clone(F.uniforms)}else X=x.uniforms;return X}function U(x,I){let X=h.get(I);return X!==void 0?++X.usedTimes:(X=new Yv(i,I,x,s),l.push(X),h.set(I,X)),X}function L(x){if(--x.usedTimes===0){let I=l.indexOf(x);l[I]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:C,acquireProgram:U,releaseProgram:L,releaseShaderCache:E,programs:l,dispose:b}}function $v(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ip(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,g){let C=i[e];return C===void 0?(C={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[e]=C):(C.id=f.id,C.object=f,C.geometry=d,C.material=p,C.materialVariant=o(f),C.groupOrder=_,C.renderOrder=f.renderOrder,C.z=m,C.group=g),e++,C}function c(f,d,p,_,m,g,C){C.reversedDepth===!0&&(m=-m);let U=a(f,d,p,_,m,g);p.transmission>0?n.push(U):p.transparent===!0?s.push(U):t.push(U)}function l(f,d,p,_,m,g){let C=a(f,d,p,_,m,g);p.transmission>0?n.unshift(C):p.transparent===!0?s.unshift(C):t.unshift(C)}function h(f,d){t.length>1&&t.sort(f||jv),n.length>1&&n.sort(d||Pp),s.length>1&&s.sort(d||Pp)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Qv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ip,i.set(n,[o])):s>=r.length?(o=new Ip,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function eM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new Xe};break;case"SpotLight":t={position:new $,direction:new $,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function tM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var nM=0;function iM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sM(i){let e=new eM,t=tM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new st,o=new st;function a(l){let h=0,u=0,f=0,d=0,p=0,_=0,m=0,g=0,C=0,U=0,L=0,E=0,b=0,x=0,I=0,X=0;l.sort(iM);for(let Q=0,ee=l.length;Q<ee;Q++){let j=l[Q],te=j.color,ae=j.intensity,oe=j.distance,re=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===As?re=j.shadow.map.texture:re=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)h+=te.r*ae,u+=te.g*ae,f+=te.b*ae;else if(j.isSunLight){let he=e.get(j);if(he.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let Y=j.shadow,K=t.get(j);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=re;let D=Y.getViewportCount();for(let H=0;H<D;H++)n.sunShadowMatrix[_+H]=Y.getMatrix(H),n.sunShadowCascade[_+H]=Y._cascadeData[H];_+=D,p++}n.sun[d]=he,d++}else if(j.isDirectionalLight){let he=e.get(j);if(he.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let Y=j.shadow,K=t.get(j);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=j.shadow.matrix,E++}n.directional[m]=he,m++}else if(j.isSpotLight){let he=e.get(j);he.position.setFromMatrixPosition(j.matrixWorld),he.color.copy(te).multiplyScalar(ae),he.distance=oe,he.coneCos=Math.cos(j.angle),he.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),he.decay=j.decay,n.spot[C]=he;let Y=j.shadow;if(j.map&&(n.spotLightMap[I]=j.map,I++,Y.updateMatrices(j),j.castShadow&&X++),n.spotLightMatrix[C]=Y.matrix,j.castShadow){let K=t.get(j);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,n.spotShadow[C]=K,n.spotShadowMap[C]=re,x++}C++}else if(j.isRectAreaLight){let he=e.get(j);he.color.copy(te).multiplyScalar(ae),he.halfWidth.set(j.width*.5,0,0),he.halfHeight.set(0,j.height*.5,0),n.rectArea[U]=he,U++}else if(j.isPointLight){let he=e.get(j);if(he.color.copy(j.color).multiplyScalar(j.intensity),he.distance=j.distance,he.decay=j.decay,j.castShadow){let Y=j.shadow,K=t.get(j);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=re,n.pointShadowMatrix[g]=j.shadow.matrix,b++}n.point[g]=he,g++}else if(j.isHemisphereLight){let he=e.get(j);he.skyColor.copy(j.color).multiplyScalar(ae),he.groundColor.copy(j.groundColor).multiplyScalar(ae),n.hemi[L]=he,L++}}U>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let F=n.hash;(F.sunLength!==d||F.directionalLength!==m||F.pointLength!==g||F.spotLength!==C||F.rectAreaLength!==U||F.hemiLength!==L||F.numSunShadows!==p||F.numDirectionalShadows!==E||F.numPointShadows!==b||F.numSpotShadows!==x||F.numSpotMaps!==I)&&(n.sun.length=d,n.directional.length=m,n.spot.length=C,n.rectArea.length=U,n.point.length=g,n.hemi.length=L,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+I-X,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=X,F.sunLength=d,F.directionalLength=m,F.pointLength=g,F.spotLength=C,F.rectAreaLength=U,F.hemiLength=L,F.numSunShadows=p,F.numDirectionalShadows=E,F.numPointShadows=b,F.numSpotShadows=x,F.numSpotMaps=I,n.version=nM++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let C=0,U=l.length;C<U;C++){let L=l[C];if(L.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(L.matrixWorld),E.direction.transformDirection(g),u++}else if(L.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(L.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(L.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(L.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(L.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(L.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(L.width*.5,0,0),E.halfHeight.set(0,L.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(L.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(L.matrixWorld),E.position.applyMatrix4(g),d++}else if(L.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(L.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Lp(i){let e=new sM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function rM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Lp(i),e.set(s,[a])):r>=o.length?(a=new Lp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var oM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aM=`uniform sampler2D shadow_pass;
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
}`,cM=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],lM=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Np=new st,Ha=new $,o0=new $;function hM(i,e,t){let n=new Ss,s=new Me,r=new Me,o=new Nt,a=new al,c=new cl,l={},h=t.maxTextureSize,u={[Hn]:Sn,[Sn]:Hn,[ft]:ft},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:oM,fragmentShader:aM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ut;p.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ot(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let g=this.type;this.render=function(b,x,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Sd&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let X=i.getRenderTarget(),F=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),ee=i.state;ee.setBlending(cs),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);let j=g!==this.type;j&&x.traverse(function(te){te.material&&(Array.isArray(te.material)?te.material.forEach(ae=>ae.needsUpdate=!0):te.material.needsUpdate=!0)});for(let te=0,ae=b.length;te<ae;te++){let oe=b[te],re=oe.shadow;if(re===void 0){tt("WebGLShadowMap:",oe,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;s.copy(re.mapSize);let he=re.getFrameExtents();s.multiply(he),r.copy(re.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,re.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,re.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(re.camera._reversedDepth=Y,re.map===null||j===!0){if(re.map!==null&&(re.map.depthTexture!==null&&(re.map.depthTexture.dispose(),re.map.depthTexture=null),re.map.dispose()),this.type===no){if(oe.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}re.map=new rn(s.x,s.y,{format:As,type:mn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),re.map.texture.name=oe.name+".shadowMap",re.map.depthTexture=new ts(s.x,s.y,Rn),re.map.depthTexture.name=oe.name+".shadowMapDepth",re.map.depthTexture.format=Ni,re.map.depthTexture.compareFunction=null,re.map.depthTexture.minFilter=Xt,re.map.depthTexture.magFilter=Xt}else oe.isPointLight?(re.map=new Xa(s.x),re.map.depthTexture=new oa(s.x,Si)):(re.map=new rn(s.x,s.y),re.map.depthTexture=new ts(s.x,s.y,Si)),re.map.depthTexture.name=oe.name+".shadowMap",re.map.depthTexture.format=Ni,this.type===sr?(re.map.depthTexture.compareFunction=Y?Yu:qu,re.map.depthTexture.minFilter=dn,re.map.depthTexture.magFilter=dn):(re.map.depthTexture.compareFunction=null,re.map.depthTexture.minFilter=Xt,re.map.depthTexture.magFilter=Xt);re.camera.updateProjectionMatrix()}re.map.isWebGLCubeRenderTarget!==!0&&(re.map.width!==s.x||re.map.height!==s.y)&&re.map.setSize(s.x,s.y);let K=re.map.isWebGLCubeRenderTarget?6:re.getViewportCount();oe.isPointLight!==!0&&re.updateMatrices(oe,I);let D=(re.camera.layers.mask&4294967294)!==0?re.camera.layers:I.layers;for(let H=0;H<K;H++){let J=re.getCamera(H);if(oe.isPointLight){let R=re.camera,S=re.matrix,y=oe.distance||R.far;y!==R.far&&(R.far=y,R.updateProjectionMatrix()),Ha.setFromMatrixPosition(oe.matrixWorld),R.position.copy(Ha),o0.copy(R.position),o0.add(cM[H]),R.up.copy(lM[H]),R.lookAt(o0),R.updateMatrixWorld(),S.makeTranslation(-Ha.x,-Ha.y,-Ha.z),Np.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),re._frustum.setFromProjectionMatrix(Np,R.coordinateSystem,R.reversedDepth)}if(re.map.isWebGLCubeRenderTarget)i.setRenderTarget(re.map,H),i.clear();else{H===0&&(i.setRenderTarget(re.map),i.clear());let R=re.getViewport(H);o.set(r.x*R.x,r.y*R.y,r.x*R.z,r.y*R.w),ee.viewport(o)}n=re.getFrustum(H),L(x,I,J,oe,D,this.type)}re.isPointLightShadow!==!0&&this.type===no&&C(re,I),re.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(X,F,Q)};function C(b,x){let I=e.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new rn(s.x,s.y,{format:As,type:mn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,I,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,I,d,_,null)}function U(b,x,I,X){let F=null,Q=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(Q!==void 0)F=Q;else if(F=I.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let ee=F.uuid,j=x.uuid,te=l[ee];te===void 0&&(te={},l[ee]=te);let ae=te[j];ae===void 0&&(ae=F.clone(),te[j]=ae,x.addEventListener("dispose",E)),F=ae}if(F.visible=x.visible,F.wireframe=x.wireframe,X===no?F.side=x.shadowSide!==null?x.shadowSide:x.side:F.side=x.shadowSide!==null?x.shadowSide:u[x.side],F.alphaMap=x.alphaMap,F.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,F.map=x.map,F.clipShadows=x.clipShadows,F.clippingPlanes=x.clippingPlanes,F.clipIntersection=x.clipIntersection,F.displacementMap=x.displacementMap,F.displacementScale=x.displacementScale,F.displacementBias=x.displacementBias,F.wireframeLinewidth=x.wireframeLinewidth,F.linewidth=x.linewidth,I.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let ee=i.properties.get(F);ee.light=I}return F}function L(b,x,I,X,F,Q){if(b.visible===!1)return;if(b.layers.test(F)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&Q===no)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let te=e.update(b),ae=b.material;if(Array.isArray(ae)){let oe=te.groups;for(let re=0,he=oe.length;re<he;re++){let Y=oe[re],K=ae[Y.materialIndex];if(K&&K.visible){let D=U(b,K,X,Q);b.onBeforeShadow(i,b,x,I,te,D,Y),i.renderBufferDirect(I,null,te,D,b,Y),b.onAfterShadow(i,b,x,I,te,D,Y)}}}else if(ae.visible){let oe=U(b,ae,X,Q);b.onBeforeShadow(i,b,x,I,te,oe,null),i.renderBufferDirect(I,null,te,oe,b,null),b.onAfterShadow(i,b,x,I,te,oe,null)}}let j=b.children;for(let te=0,ae=j.length;te<ae;te++)L(j[te],x,I,X,F,Q)}function E(b){b.target.removeEventListener("dispose",E);for(let I in l){let X=l[I],F=b.target.uuid;F in X&&(X[F].dispose(),delete X[F])}}}function uM(i,e){function t(){let se=!1,ve=new Nt,Ee=null,Pe=new Nt(0,0,0,0);return{setMask:function(Ue){Ee!==Ue&&!se&&(i.colorMask(Ue,Ue,Ue,Ue),Ee=Ue)},setLocked:function(Ue){se=Ue},setClear:function(Ue,Oe,at,Re,pt){pt===!0&&(Ue*=Re,Oe*=Re,at*=Re),ve.set(Ue,Oe,at,Re),Pe.equals(ve)===!1&&(i.clearColor(Ue,Oe,at,Re),Pe.copy(ve))},reset:function(){se=!1,Ee=null,Pe.set(-1,0,0,0)}}}function n(){let se=!1,ve=!1,Ee=null,Pe=null,Ue=null;return{setReversed:function(Oe){if(ve!==Oe){let at=e.get("EXT_clip_control");Oe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),ve=Oe;let Re=Ue;Ue=null,this.setClear(Re)}},getReversed:function(){return ve},setTest:function(Oe){Oe?P(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(Oe){Ee!==Oe&&!se&&(i.depthMask(Oe),Ee=Oe)},setFunc:function(Oe){if(ve&&(Oe=sp[Oe]),Pe!==Oe){switch(Oe){case Hc:i.depthFunc(i.NEVER);break;case Wc:i.depthFunc(i.ALWAYS);break;case Xc:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case qc:i.depthFunc(i.EQUAL);break;case Yc:i.depthFunc(i.GEQUAL);break;case Zc:i.depthFunc(i.GREATER);break;case Kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=Oe}},setLocked:function(Oe){se=Oe},setClear:function(Oe){Ue!==Oe&&(Ue=Oe,ve&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){se=!1,Ee=null,Pe=null,Ue=null,ve=!1}}}function s(){let se=!1,ve=null,Ee=null,Pe=null,Ue=null,Oe=null,at=null,Re=null,pt=null;return{setTest:function(Qe){se||(Qe?P(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(Qe){ve!==Qe&&!se&&(i.stencilMask(Qe),ve=Qe)},setFunc:function(Qe,Be,yt){(Ee!==Qe||Pe!==Be||Ue!==yt)&&(i.stencilFunc(Qe,Be,yt),Ee=Qe,Pe=Be,Ue=yt)},setOp:function(Qe,Be,yt){(Oe!==Qe||at!==Be||Re!==yt)&&(i.stencilOp(Qe,Be,yt),Oe=Qe,at=Be,Re=yt)},setLocked:function(Qe){se=Qe},setClear:function(Qe){pt!==Qe&&(i.clearStencil(Qe),pt=Qe)},reset:function(){se=!1,ve=null,Ee=null,Pe=null,Ue=null,Oe=null,at=null,Re=null,pt=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,C=null,U=null,L=null,E=null,b=null,x=null,I=new Xe(0,0,0),X=0,F=!1,Q=null,ee=null,j=null,te=null,ae=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,he=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(Y)[1]),re=he>=1):Y.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),re=he>=2);let K=null,D={},H=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),R=new Nt().fromArray(H),S=new Nt().fromArray(J);function y(se,ve,Ee,Pe){let Ue=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(se,Oe),i.texParameteri(se,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(se,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<Ee;at++)se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(ve+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return Oe}let w={};w[i.TEXTURE_2D]=y(i.TEXTURE_2D,i.TEXTURE_2D,1),w[i.TEXTURE_CUBE_MAP]=y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[i.TEXTURE_2D_ARRAY]=y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),w[i.TEXTURE_3D]=y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(i.DEPTH_TEST),o.setFunc(Ur),W(!1),ne(Lu),P(i.CULL_FACE),A(cs);function P(se){h[se]!==!0&&(i.enable(se),h[se]=!0)}function k(se){h[se]!==!1&&(i.disable(se),h[se]=!1)}function z(se,ve){return se===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ve&&f[i.READ_FRAMEBUFFER]===ve?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ve),f[i.DRAW_FRAMEBUFFER]=ve,f[i.READ_FRAMEBUFFER]=ve,!0):f[se]===ve?!1:(i.bindFramebuffer(se,ve),f[se]=ve,!0)}function G(se){return se===i.FRAMEBUFFER&&(se=i.DRAW_FRAMEBUFFER),f[se]||null}function T(se,ve){let Ee=p,Pe=!1;if(se){Ee=d.get(ve),Ee===void 0&&(Ee=[],d.set(ve,Ee));let Ue=se.textures;if(Ee.length!==Ue.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,at=Ue.length;Oe<at;Oe++)Ee[Oe]=i.COLOR_ATTACHMENT0+Oe;Ee.length=Ue.length,Pe=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(Ee)}function N(se){return _!==se?(i.useProgram(se),_=se,!0):!1}let v={[rr]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[wd]:i.FUNC_REVERSE_SUBTRACT};v[Ad]=i.MIN,v[Ed]=i.MAX;let M={[Rd]:i.ZERO,[Cd]:i.ONE,[Pd]:i.SRC_COLOR,[Uu]:i.SRC_ALPHA,[Fd]:i.SRC_ALPHA_SATURATE,[Dd]:i.DST_COLOR,[Ld]:i.DST_ALPHA,[Id]:i.ONE_MINUS_SRC_COLOR,[Fu]:i.ONE_MINUS_SRC_ALPHA,[Ud]:i.ONE_MINUS_DST_COLOR,[Nd]:i.ONE_MINUS_DST_ALPHA,[Od]:i.CONSTANT_COLOR,[Bd]:i.ONE_MINUS_CONSTANT_COLOR,[zd]:i.CONSTANT_ALPHA,[Gd]:i.ONE_MINUS_CONSTANT_ALPHA};function A(se,ve,Ee,Pe,Ue,Oe,at,Re,pt,Qe){if(se===cs){m===!0&&(k(i.BLEND),m=!1);return}if(m===!1&&(P(i.BLEND),m=!0),se!==Td){if(se!==g||Qe!==F){if((C!==rr||E!==rr)&&(i.blendEquation(i.FUNC_ADD),C=rr,E=rr),Qe)switch(se){case io:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ls:i.blendFunc(i.ONE,i.ONE);break;case Nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",se);break}else switch(se){case io:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nu:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Du:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",se);break}U=null,L=null,b=null,x=null,I.set(0,0,0),X=0,g=se,F=Qe}return}Ue=Ue||ve,Oe=Oe||Ee,at=at||Pe,(ve!==C||Ue!==E)&&(i.blendEquationSeparate(v[ve],v[Ue]),C=ve,E=Ue),(Ee!==U||Pe!==L||Oe!==b||at!==x)&&(i.blendFuncSeparate(M[Ee],M[Pe],M[Oe],M[at]),U=Ee,L=Pe,b=Oe,x=at),(Re.equals(I)===!1||pt!==X)&&(i.blendColor(Re.r,Re.g,Re.b,pt),I.copy(Re),X=pt),g=se,F=!1}function B(se,ve){se.side===ft?k(i.CULL_FACE):P(i.CULL_FACE);let Ee=se.side===Sn;ve&&(Ee=!Ee),W(Ee),se.blending===io&&se.transparent===!1?A(cs):A(se.blending,se.blendEquation,se.blendSrc,se.blendDst,se.blendEquationAlpha,se.blendSrcAlpha,se.blendDstAlpha,se.blendColor,se.blendAlpha,se.premultipliedAlpha),o.setFunc(se.depthFunc),o.setTest(se.depthTest),o.setMask(se.depthWrite),r.setMask(se.colorWrite);let Pe=se.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(se.stencilWriteMask),a.setFunc(se.stencilFunc,se.stencilRef,se.stencilFuncMask),a.setOp(se.stencilFail,se.stencilZFail,se.stencilZPass)),fe(se.polygonOffset,se.polygonOffsetFactor,se.polygonOffsetUnits),se.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function W(se){Q!==se&&(se?i.frontFace(i.CW):i.frontFace(i.CCW),Q=se)}function ne(se){se!==vd?(P(i.CULL_FACE),se!==ee&&(se===Lu?i.cullFace(i.BACK):se===Md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),ee=se}function ie(se){se!==j&&(re&&i.lineWidth(se),j=se)}function fe(se,ve,Ee){se?(P(i.POLYGON_OFFSET_FILL),(te!==ve||ae!==Ee)&&(te=ve,ae=Ee,o.getReversed()&&(ve=-ve,Ee=-Ee),i.polygonOffset(ve,Ee))):k(i.POLYGON_OFFSET_FILL)}function ue(se){se?P(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function ge(se){se===void 0&&(se=i.TEXTURE0+oe-1),K!==se&&(i.activeTexture(se),K=se)}function Z(se,ve,Ee){Ee===void 0&&(K===null?Ee=i.TEXTURE0+oe-1:Ee=K);let Pe=D[Ee];Pe===void 0&&(Pe={type:void 0,texture:void 0},D[Ee]=Pe),(Pe.type!==se||Pe.texture!==ve)&&(K!==Ee&&(i.activeTexture(Ee),K=Ee),i.bindTexture(se,ve||w[se]),Pe.type=se,Pe.texture=ve)}function we(){let se=D[K];se!==void 0&&se.type!==void 0&&(i.bindTexture(se.type,null),se.type=void 0,se.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(se){rt("WebGLState:",se)}}function Ve(){try{i.compressedTexImage3D(...arguments)}catch(se){rt("WebGLState:",se)}}function Se(){try{i.texSubImage2D(...arguments)}catch(se){rt("WebGLState:",se)}}function _t(){try{i.texSubImage3D(...arguments)}catch(se){rt("WebGLState:",se)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(se){rt("WebGLState:",se)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(se){rt("WebGLState:",se)}}function q(){try{i.texStorage2D(...arguments)}catch(se){rt("WebGLState:",se)}}function O(){try{i.texStorage3D(...arguments)}catch(se){rt("WebGLState:",se)}}function le(){try{i.texImage2D(...arguments)}catch(se){rt("WebGLState:",se)}}function be(){try{i.texImage3D(...arguments)}catch(se){rt("WebGLState:",se)}}function xe(se){return u[se]!==void 0?u[se]:i.getParameter(se)}function Ce(se,ve){u[se]!==ve&&(i.pixelStorei(se,ve),u[se]=ve)}function Ie(se){R.equals(se)===!1&&(i.scissor(se.x,se.y,se.z,se.w),R.copy(se))}function _e(se){S.equals(se)===!1&&(i.viewport(se.x,se.y,se.z,se.w),S.copy(se))}function ye(se,ve){let Ee=l.get(ve);Ee===void 0&&(Ee=new WeakMap,l.set(ve,Ee));let Pe=Ee.get(se);Pe===void 0&&(Pe=i.getUniformBlockIndex(ve,se.name),i.uniformBlockBinding(ve,Pe,Pe),Ee.set(se,Pe))}function Le(se,ve,Ee){let Ue=l.get(ve).get(se);c[Ue]!==Ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ue,Ee),c[Ue]=Ee)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,D={},f={},c={},d=new WeakMap,p=[],_=null,m=!1,g=null,C=null,U=null,L=null,E=null,b=null,x=null,I=new Xe(0,0,0),X=0,F=!1,Q=null,ee=null,j=null,te=null,ae=null,R.set(0,0,i.canvas.width,i.canvas.height),S.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:k,bindFramebuffer:z,getBoundFramebuffer:G,drawBuffers:T,useProgram:N,setBlending:A,setMaterial:B,setFlipSided:W,setCullFace:ne,setLineWidth:ie,setPolygonOffset:fe,setScissorTest:ue,activeTexture:ge,bindTexture:Z,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ve,texImage2D:le,texImage3D:be,pixelStorei:Ce,getParameter:xe,updateUBOMapping:ye,uniformBlockBinding:Le,texStorage2D:q,texStorage3D:O,texSubImage2D:Se,texSubImage3D:_t,compressedTexSubImage2D:Fe,compressedTexSubImage3D:ze,scissor:Ie,viewport:_e,reset:qe}}function fM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(q=>p.delete(q)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(q,O){return m?new OffscreenCanvas(q,O):Br("canvas")}function C(q,O,le){let be=1,xe=ze(q);if((xe.width>le||xe.height>le)&&(be=le/Math.max(xe.width,xe.height)),be<1)if(typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&q instanceof ImageBitmap||typeof VideoFrame<"u"&&q instanceof VideoFrame){let Ce=Math.floor(be*xe.width),Ie=Math.floor(be*xe.height);f===void 0&&(f=g(Ce,Ie));let _e=O?g(Ce,Ie):f;return _e.width=Ce,_e.height=Ie,_e.getContext("2d").drawImage(q,0,0,Ce,Ie),tt("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+Ce+"x"+Ie+")."),_e}else return"data"in q&&tt("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),q;return q}function U(q){return q.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:q.generateMipmaps}function L(q){i.generateMipmap(q)}function E(q){return q.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:q.isWebGL3DRenderTarget?i.TEXTURE_3D:q.isWebGLArrayRenderTarget||q.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(q,O,le,be,xe,Ce=!1){if(q!==null){if(i[q]!==void 0)return i[q];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+q+"'")}let Ie;be&&(Ie=e.get("EXT_texture_norm16"),Ie||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _e=O;if(O===i.RED&&(le===i.FLOAT&&(_e=i.R32F),le===i.HALF_FLOAT&&(_e=i.R16F),le===i.UNSIGNED_BYTE&&(_e=i.R8),le===i.UNSIGNED_SHORT&&Ie&&(_e=Ie.R16_EXT),le===i.SHORT&&Ie&&(_e=Ie.R16_SNORM_EXT)),O===i.RED_INTEGER&&(le===i.UNSIGNED_BYTE&&(_e=i.R8UI),le===i.UNSIGNED_SHORT&&(_e=i.R16UI),le===i.UNSIGNED_INT&&(_e=i.R32UI),le===i.BYTE&&(_e=i.R8I),le===i.SHORT&&(_e=i.R16I),le===i.INT&&(_e=i.R32I)),O===i.RG&&(le===i.FLOAT&&(_e=i.RG32F),le===i.HALF_FLOAT&&(_e=i.RG16F),le===i.UNSIGNED_BYTE&&(_e=i.RG8),le===i.UNSIGNED_SHORT&&Ie&&(_e=Ie.RG16_EXT),le===i.SHORT&&Ie&&(_e=Ie.RG16_SNORM_EXT)),O===i.RG_INTEGER&&(le===i.UNSIGNED_BYTE&&(_e=i.RG8UI),le===i.UNSIGNED_SHORT&&(_e=i.RG16UI),le===i.UNSIGNED_INT&&(_e=i.RG32UI),le===i.BYTE&&(_e=i.RG8I),le===i.SHORT&&(_e=i.RG16I),le===i.INT&&(_e=i.RG32I)),O===i.RGB_INTEGER&&(le===i.UNSIGNED_BYTE&&(_e=i.RGB8UI),le===i.UNSIGNED_SHORT&&(_e=i.RGB16UI),le===i.UNSIGNED_INT&&(_e=i.RGB32UI),le===i.BYTE&&(_e=i.RGB8I),le===i.SHORT&&(_e=i.RGB16I),le===i.INT&&(_e=i.RGB32I)),O===i.RGBA_INTEGER&&(le===i.UNSIGNED_BYTE&&(_e=i.RGBA8UI),le===i.UNSIGNED_SHORT&&(_e=i.RGBA16UI),le===i.UNSIGNED_INT&&(_e=i.RGBA32UI),le===i.BYTE&&(_e=i.RGBA8I),le===i.SHORT&&(_e=i.RGBA16I),le===i.INT&&(_e=i.RGBA32I)),O===i.RGB&&(le===i.UNSIGNED_SHORT&&Ie&&(_e=Ie.RGB16_EXT),le===i.SHORT&&Ie&&(_e=Ie.RGB16_SNORM_EXT),le===i.UNSIGNED_INT_5_9_9_9_REV&&(_e=i.RGB9_E5),le===i.UNSIGNED_INT_10F_11F_11F_REV&&(_e=i.R11F_G11F_B10F)),O===i.RGBA){let ye=Ce?Jo:mt.getTransfer(xe);le===i.FLOAT&&(_e=i.RGBA32F),le===i.HALF_FLOAT&&(_e=i.RGBA16F),le===i.UNSIGNED_BYTE&&(_e=ye===Ut?i.SRGB8_ALPHA8:i.RGBA8),le===i.UNSIGNED_SHORT&&Ie&&(_e=Ie.RGBA16_EXT),le===i.SHORT&&Ie&&(_e=Ie.RGBA16_SNORM_EXT),le===i.UNSIGNED_SHORT_4_4_4_4&&(_e=i.RGBA4),le===i.UNSIGNED_SHORT_5_5_5_1&&(_e=i.RGB5_A1)}return(_e===i.R16F||_e===i.R32F||_e===i.RG16F||_e===i.RG32F||_e===i.RGBA16F||_e===i.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function x(q,O){let le;return q?O===null||O===Si||O===ar?le=i.DEPTH24_STENCIL8:O===Rn?le=i.DEPTH32F_STENCIL8:O===ro&&(le=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):O===null||O===Si||O===ar?le=i.DEPTH_COMPONENT24:O===Rn?le=i.DEPTH_COMPONENT32F:O===ro&&(le=i.DEPTH_COMPONENT16),le}function I(q,O){return U(q)===!0||q.isFramebufferTexture&&q.minFilter!==Xt&&q.minFilter!==dn?Math.log2(Math.max(O.width,O.height))+1:q.mipmaps.length>0?q.mipmaps.length:q.isCompressedTexture&&Array.isArray(q.image)?O.mipmaps.length:1}function X(q){let O=new WeakRef(q);n.get(q).__ref=O,p.add(O),_.register(q,O,O)}function F(q){let O=n.get(q).__ref;O!==void 0&&(p.delete(O),_.unregister(O))}function Q(q){j(q.target)}function ee(q){te(q.target)}function j(q){q.removeEventListener("dispose",Q),F(q),oe(q),q.isVideoTexture&&h.delete(q),q.isHTMLTexture&&u.delete(q)}function te(q){q.removeEventListener("dispose",ee),F(q),he(q)}function ae(){for(let q of p){let O=q.deref();O!==void 0&&(O.isRenderTarget===!0?te(O):j(O))}p.clear(),u.clear()}function oe(q){let O=n.get(q);if(O.__webglInit===void 0)return;let le=q.source,be=d.get(le);if(be){let xe=be[O.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&re(q),Object.keys(be).length===0&&d.delete(le)}n.remove(q)}function re(q){let O=n.get(q);i.deleteTexture(O.__webglTexture);let le=q.source,be=d.get(le);delete be[O.__cacheKey],o.memory.textures--}function he(q){let O=n.get(q);O.__depthDisposeCallback&&O.__depthDisposeCallback();let le=q.depthTexture;if(le&&le.renderTarget===q&&j(le),q.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(O.__webglFramebuffer[xe]))for(let Ce=0;Ce<O.__webglFramebuffer[xe].length;Ce++)i.deleteFramebuffer(O.__webglFramebuffer[xe][Ce]);else i.deleteFramebuffer(O.__webglFramebuffer[xe]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[xe])}else{if(Array.isArray(O.__webglFramebuffer))for(let xe=0;xe<O.__webglFramebuffer.length;xe++)i.deleteFramebuffer(O.__webglFramebuffer[xe]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let xe=0;xe<O.__webglColorRenderbuffer.length;xe++)O.__webglColorRenderbuffer[xe]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[xe]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}let be=q.textures;for(let xe=0,Ce=be.length;xe<Ce;xe++){let Ie=n.get(be[xe]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),o.memory.textures--),n.remove(be[xe])}n.remove(q)}let Y=0;function K(){Y=0}function D(){return Y}function H(q){Y=q}function J(){let q=Y;return q>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(q+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,q}function R(q){let O=[];return O.push(q.wrapS),O.push(q.wrapT),O.push(q.wrapR||0),O.push(q.magFilter),O.push(q.minFilter),O.push(q.anisotropy),O.push(q.internalFormat),O.push(q.format),O.push(q.type),O.push(q.generateMipmaps),O.push(q.mipmapsAutoUpdate),O.push(q.premultiplyAlpha),O.push(q.flipY),O.push(q.unpackAlignment),O.push(q.colorSpace),O.join()}function S(q,O){let le=n.get(q);if(q.isVideoTexture&&_t(q),q.isRenderTargetTexture===!1&&q.isExternalTexture!==!0&&q.version>0&&le.__version!==q.version){let be=q.image;if(be===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{A(le,q,O);return}}else q.isExternalTexture&&(le.__webglTexture=q.sourceTexture?q.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,le.__webglTexture,i.TEXTURE0+O)}function y(q,O){let le=n.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&le.__version!==q.version){A(le,q,O);return}else q.isExternalTexture&&(le.__webglTexture=q.sourceTexture?q.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,le.__webglTexture,i.TEXTURE0+O)}function w(q,O){let le=n.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&le.__version!==q.version){A(le,q,O);return}t.bindTexture(i.TEXTURE_3D,le.__webglTexture,i.TEXTURE0+O)}function P(q,O){let le=n.get(q);if(q.version>0&&le.__version!==q.version){B(le,q,O);return}t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture,i.TEXTURE0+O)}let k={[Fn]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},z={[Xt]:i.NEAREST,[so]:i.NEAREST_MIPMAP_NEAREST,[Da]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},G={[Jd]:i.NEVER,[Zu]:i.ALWAYS,[$d]:i.LESS,[qu]:i.LEQUAL,[jd]:i.EQUAL,[Yu]:i.GEQUAL,[Qd]:i.GREATER,[ep]:i.NOTEQUAL};function T(q,O){let le=O.magFilter,be=O.minFilter;if(O.type===Rn&&O.format!==Ni&&O.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((le!==Xt||be!==Xt&&be!==so)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),le=Xt,be=be!==Xt&&be!==dn&&O.mipmaps.length>0?so:Xt),i.texParameteri(q,i.TEXTURE_WRAP_S,k[O.wrapS]),i.texParameteri(q,i.TEXTURE_WRAP_T,k[O.wrapT]),(q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY)&&i.texParameteri(q,i.TEXTURE_WRAP_R,k[O.wrapR]),i.texParameteri(q,i.TEXTURE_MAG_FILTER,z[le]),i.texParameteri(q,i.TEXTURE_MIN_FILTER,z[be]),O.compareFunction&&(i.texParameteri(q,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(q,i.TEXTURE_COMPARE_FUNC,G[O.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(O.magFilter===Xt||O.minFilter!==Da&&O.minFilter!==Oi||O.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(O.anisotropy>1||n.get(O).__currentAnisotropy){let xe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(q,xe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(O.anisotropy,s.getMaxAnisotropy())),n.get(O).__currentAnisotropy=O.anisotropy}}}function N(q,O){let le=!1;q.__webglInit===void 0&&(q.__webglInit=!0,O.addEventListener("dispose",Q),X(O));let be=O.source,xe=d.get(be);xe===void 0&&(xe={},d.set(be,xe));let Ce=R(O);if(Ce!==q.__cacheKey){xe[Ce]===void 0&&(xe[Ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,le=!0),xe[Ce].usedTimes++;let Ie=xe[q.__cacheKey];Ie!==void 0&&(xe[q.__cacheKey].usedTimes--,Ie.usedTimes===0&&re(O)),q.__cacheKey=Ce,q.__webglTexture=xe[Ce].texture}return le}function v(q,O,le){return Math.floor(Math.floor(q/le)/O)}function M(q,O,le,be){let Ce=q.updateRanges;if(Ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,O.width,O.height,le,be,O.data);else{Ce.sort((qe,se)=>qe.start-se.start);let Ie=0;for(let qe=1;qe<Ce.length;qe++){let se=Ce[Ie],ve=Ce[qe],Ee=se.start+se.count,Pe=v(ve.start,O.width,4),Ue=v(se.start,O.width,4);ve.start<=Ee+1&&Pe===Ue&&v(ve.start+ve.count-1,O.width,4)===Pe?se.count=Math.max(se.count,ve.start+ve.count-se.start):(++Ie,Ce[Ie]=ve)}Ce.length=Ie+1;let _e=t.getParameter(i.UNPACK_ROW_LENGTH),ye=t.getParameter(i.UNPACK_SKIP_PIXELS),Le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,O.width);for(let qe=0,se=Ce.length;qe<se;qe++){let ve=Ce[qe],Ee=Math.floor(ve.start/4),Pe=Math.ceil(ve.count/4),Ue=Ee%O.width,Oe=Math.floor(Ee/O.width),at=Pe,Re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,Ue,Oe,at,Re,le,be,O.data)}q.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,_e),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function A(q,O,le){let be=i.TEXTURE_2D;(O.isDataArrayTexture||O.isCompressedArrayTexture)&&(be=i.TEXTURE_2D_ARRAY),O.isData3DTexture&&(be=i.TEXTURE_3D);let xe=N(q,O),Ce=O.source;t.bindTexture(be,q.__webglTexture,i.TEXTURE0+le);let Ie=n.get(Ce);if(Ce.version!==Ie.__version||xe===!0){if(t.activeTexture(i.TEXTURE0+le),(typeof ImageBitmap<"u"&&O.image instanceof ImageBitmap)===!1){let Re=mt.getPrimaries(mt.workingColorSpace),pt=O.colorSpace===Ti?null:mt.getPrimaries(O.colorSpace),Qe=O.colorSpace===Ti||Re===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,O.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,O.unpackAlignment);let ye=C(O.image,!1,s.maxTextureSize);ye=Fe(O,ye);let Le=r.convert(O.format,O.colorSpace),qe=r.convert(O.type),se=b(O.internalFormat,Le,qe,O.normalized,O.colorSpace,O.isVideoTexture);T(be,O);let ve,Ee=O.mipmaps,Pe=O.isVideoTexture!==!0,Ue=Ie.__version===void 0||xe===!0,Oe=Ce.dataReady,at=I(O,ye);if(O.isDepthTexture)se=x(O.format===Bi,O.type),Ue&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,se,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,se,ye.width,ye.height,0,Le,qe,null));else if(O.isDataTexture)if(Ee.length>0){Pe&&Ue&&t.texStorage2D(i.TEXTURE_2D,at,se,Ee[0].width,Ee[0].height);for(let Re=0,pt=Ee.length;Re<pt;Re++)ve=Ee[Re],Pe?Oe&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,ve.width,ve.height,Le,qe,ve.data):t.texImage2D(i.TEXTURE_2D,Re,se,ve.width,ve.height,0,Le,qe,ve.data);O.generateMipmaps=!1}else Pe?(Ue&&t.texStorage2D(i.TEXTURE_2D,at,se,ye.width,ye.height),Oe&&M(O,ye,Le,qe)):t.texImage2D(i.TEXTURE_2D,0,se,ye.width,ye.height,0,Le,qe,ye.data);else if(O.isCompressedTexture)if(O.isCompressedArrayTexture){Pe&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,se,Ee[0].width,Ee[0].height,ye.depth);for(let Re=0,pt=Ee.length;Re<pt;Re++)if(ve=Ee[Re],O.format!==ri)if(Le!==null)if(Pe){if(Oe)if(O.layerUpdates.size>0){let Qe=s0(ve.width,ve.height,O.format,O.type);for(let Be of O.layerUpdates){let yt=ve.data.subarray(Be*Qe/ve.data.BYTES_PER_ELEMENT,(Be+1)*Qe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,Be,ve.width,ve.height,1,Le,yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,ve.width,ve.height,ye.depth,Le,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Re,se,ve.width,ve.height,ye.depth,0,ve.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Re,0,0,0,ve.width,ve.height,ye.depth,Le,qe,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Re,se,ve.width,ve.height,ye.depth,0,Le,qe,ve.data);O.layerUpdates.size>0&&O.clearLayerUpdates()}else{Pe&&Ue&&t.texStorage2D(i.TEXTURE_2D,at,se,Ee[0].width,Ee[0].height);for(let Re=0,pt=Ee.length;Re<pt;Re++)ve=Ee[Re],O.format!==ri?Le!==null?Pe?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Re,0,0,ve.width,ve.height,Le,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,Re,se,ve.width,ve.height,0,ve.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?Oe&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,ve.width,ve.height,Le,qe,ve.data):t.texImage2D(i.TEXTURE_2D,Re,se,ve.width,ve.height,0,Le,qe,ve.data)}else if(O.isDataArrayTexture)if(Pe){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,se,ye.width,ye.height,ye.depth),Oe)if(O.layerUpdates.size>0){let Re=s0(ye.width,ye.height,O.format,O.type);for(let pt of O.layerUpdates){let Qe=ye.data.subarray(pt*Re/ye.data.BYTES_PER_ELEMENT,(pt+1)*Re/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pt,ye.width,ye.height,1,Le,qe,Qe)}O.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Le,qe,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,ye.width,ye.height,ye.depth,0,Le,qe,ye.data);else if(O.isData3DTexture)Pe?(Ue&&t.texStorage3D(i.TEXTURE_3D,at,se,ye.width,ye.height,ye.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Le,qe,ye.data)):t.texImage3D(i.TEXTURE_3D,0,se,ye.width,ye.height,ye.depth,0,Le,qe,ye.data);else if(O.isFramebufferTexture){if(Ue)if(Pe)t.texStorage2D(i.TEXTURE_2D,at,se,ye.width,ye.height);else{let Re=ye.width,pt=ye.height;for(let Qe=0;Qe<at;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,se,Re,pt,0,Le,qe,null),Re>>=1,pt>>=1}}else if(O.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Re=i.canvas;if(Re.getAttribute("content")!=="drawable"&&Re.setAttribute("content","drawable"),ye.hasAttribute("drawable")||ye.setAttribute("drawable",""),ye.parentNode!==Re){Re.appendChild(ye),u.add(O),Re.onpaint=yt=>{let an=yt.changedElements;for(let fi of u)an.includes(fi.image)&&(fi.needsUpdate=!0)},Re.requestPaint();return}let pt;try{pt=Re.getElementImageDefaultSize(ye)}catch(yt){if(yt.name!=="InvalidStateError")throw yt;Re.requestPaint();return}let Qe=Math.ceil(pt.width),Be=Math.ceil(pt.height);if(Qe===0||Be===0)return;(Ue||q.__width!==Qe||q.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qe,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),q.__width=Qe,q.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ye,{width:Qe,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Pe&&Ue){let Re=ze(Ee[0]);t.texStorage2D(i.TEXTURE_2D,at,se,Re.width,Re.height)}for(let Re=0,pt=Ee.length;Re<pt;Re++)ve=Ee[Re],Pe?Oe&&t.texSubImage2D(i.TEXTURE_2D,Re,0,0,Le,qe,ve):t.texImage2D(i.TEXTURE_2D,Re,se,Le,qe,ve);O.generateMipmaps=!1}else if(Pe){if(Ue){let Re=ze(ye);t.texStorage2D(i.TEXTURE_2D,at,se,Re.width,Re.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,qe,ye)}else t.texImage2D(i.TEXTURE_2D,0,se,Le,qe,ye);U(O)&&O.mipmapsAutoUpdate===!0&&L(be),Ie.__version=Ce.version,O.onUpdate&&O.onUpdate(O)}q.__version=O.version}function B(q,O,le){if(O.image.length!==6)return;let be=N(q,O),xe=O.source;t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+le);let Ce=n.get(xe);if(xe.version!==Ce.__version||be===!0){t.activeTexture(i.TEXTURE0+le);let Ie=mt.getPrimaries(mt.workingColorSpace),_e=O.colorSpace===Ti?null:mt.getPrimaries(O.colorSpace),ye=O.colorSpace===Ti||Ie===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,O.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,O.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Le=O.isCompressedTexture||O.image[0].isCompressedTexture,qe=O.image[0]&&O.image[0].isDataTexture,se=[];for(let Be=0;Be<6;Be++)!Le&&!qe?se[Be]=C(O.image[Be],!0,s.maxCubemapSize):se[Be]=qe?O.image[Be].image:O.image[Be],se[Be]=Fe(O,se[Be]);let ve=se[0],Ee=r.convert(O.format,O.colorSpace),Pe=r.convert(O.type),Ue=b(O.internalFormat,Ee,Pe,O.normalized,O.colorSpace),Oe=O.isVideoTexture!==!0,at=Ce.__version===void 0||be===!0,Re=xe.dataReady,pt=I(O,ve);T(i.TEXTURE_CUBE_MAP,O);let Qe;if(O.isDepthTexture){if(Ue=x(O.format===Bi,O.type),at)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,ve.width,ve.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,ve.width,ve.height,0,Ee,Pe,null)}else if(Le){Oe&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Ue,ve.width,ve.height);for(let Be=0;Be<6;Be++){Qe=se[Be].mipmaps;for(let yt=0;yt<Qe.length;yt++){let an=Qe[yt];O.format!==ri?Ee!==null?Oe?Re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,0,0,an.width,an.height,Ee,an.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,Ue,an.width,an.height,0,an.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,0,0,an.width,an.height,Ee,Pe,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,Ue,an.width,an.height,0,Ee,Pe,an.data)}}}else{if(Qe=O.mipmaps,Oe&&at){Qe.length>0&&pt++;let Be=ze(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Ue,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(qe){Oe?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,se[Be].width,se[Be].height,Ee,Pe,se[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,se[Be].width,se[Be].height,0,Ee,Pe,se[Be].data);for(let yt=0;yt<Qe.length;yt++){let fi=Qe[yt].image[Be].image;Oe?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,0,0,fi.width,fi.height,Ee,Pe,fi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,Ue,fi.width,fi.height,0,Ee,Pe,fi.data)}}else{Oe?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ee,Pe,se[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,Ee,Pe,se[Be]);for(let yt=0;yt<Qe.length;yt++){let an=Qe[yt];Oe?Re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,0,0,Ee,Pe,an.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,Ue,Ee,Pe,an.image[Be])}}}U(O)&&O.mipmapsAutoUpdate===!0&&L(i.TEXTURE_CUBE_MAP),Ce.__version=xe.version,O.onUpdate&&O.onUpdate(O)}q.__version=O.version}function W(q,O,le,be,xe,Ce){let Ie=r.convert(le.format,le.colorSpace),_e=r.convert(le.type),ye=b(le.internalFormat,Ie,_e,le.normalized,le.colorSpace),Le=n.get(O),qe=n.get(le);if(qe.__renderTarget=O,!Le.__hasExternalTextures){let se=Math.max(1,O.width>>Ce),ve=Math.max(1,O.height>>Ce);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,Ce,ye,se,ve,O.depth,0,Ie,_e,null):t.texImage2D(xe,Ce,ye,se,ve,0,Ie,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,q),Se(O)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,xe,qe.__webglTexture,0,Ve(O)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,be,xe,qe.__webglTexture,Ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(q,O,le){if(i.bindRenderbuffer(i.RENDERBUFFER,q),O.depthBuffer){let be=O.depthTexture,xe=be&&be.isDepthTexture?be.type:null,Ce=x(O.stencilBuffer,xe),Ie=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(O)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(O),Ce,O.width,O.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(O),Ce,O.width,O.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,q)}else{let be=O.textures;for(let xe=0;xe<be.length;xe++){let Ce=be[xe],Ie=r.convert(Ce.format,Ce.colorSpace),_e=r.convert(Ce.type),ye=b(Ce.internalFormat,Ie,_e,Ce.normalized,Ce.colorSpace);Se(O)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(O),ye,O.width,O.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(O),ye,O.width,O.height):i.renderbufferStorage(i.RENDERBUFFER,ye,O.width,O.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(q,O,le){let be=O.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,q),!(O.depthTexture&&O.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xe=n.get(O.depthTexture);xe.__renderTarget=O;let Ce=be?O.depthTexture.image[0]:O.depthTexture.image;(!xe.__webglTexture||Ce.width!==O.width||Ce.height!==O.height)&&(Ce.width=O.width,Ce.height=O.height,O.depthTexture.needsUpdate=!0),be?P(O.depthTexture,0):S(O.depthTexture,0);let Ie=xe.__webglTexture,_e=Ve(O),ye=be?i.TEXTURE_CUBE_MAP_POSITIVE_X+le:i.TEXTURE_2D,Le=O.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(O.depthTexture.format===Ni)Se(O)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,ye,Ie,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,Le,ye,Ie,0);else if(O.depthTexture.format===Bi)Se(O)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,ye,Ie,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,Le,ye,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(q){let O=n.get(q),le=q.isWebGLCubeRenderTarget===!0;if(O.__boundDepthTexture!==q.depthTexture){let be=q.depthTexture;if(O.__depthDisposeCallback&&O.__depthDisposeCallback(),be){let xe=()=>{delete O.__boundDepthTexture,delete O.__depthDisposeCallback,be.removeEventListener("dispose",xe)};be.addEventListener("dispose",xe),O.__depthDisposeCallback=xe}O.__boundDepthTexture=be}if(q.depthTexture&&!O.__autoAllocateDepthBuffer)if(le)for(let be=0;be<6;be++)ie(O.__webglFramebuffer[be],q,be);else q.texture.mipmaps.length>0?ie(O.__webglFramebuffer[0],q,0):ie(O.__webglFramebuffer,q,0);else if(le){O.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer[be]),O.__webglDepthbuffer[be]===void 0)O.__webglDepthbuffer[be]=i.createRenderbuffer(),ne(O.__webglDepthbuffer[be],q,!1);else{let xe=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=O.__webglDepthbuffer[be];i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,Ce)}}else if(q.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),O.__webglDepthbuffer===void 0)O.__webglDepthbuffer=i.createRenderbuffer(),ne(O.__webglDepthbuffer,q,!1);else{let xe=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=O.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,Ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(q,O,le){let be=n.get(q);O!==void 0&&W(be.__webglFramebuffer,q,q.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),le!==void 0&&fe(q)}function ge(q){let O=q.texture,le=n.get(q),be=n.get(O);q.addEventListener("dispose",ee),X(q);let xe=q.textures,Ce=q.isWebGLCubeRenderTarget===!0,Ie=xe.length>1;if(Ie||(be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture()),be.__version=O.version,o.memory.textures++),Ce){le.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(O.mipmaps.length>0){le.__webglFramebuffer[_e]=[];for(let ye=0;ye<O.mipmaps.length;ye++)le.__webglFramebuffer[_e][ye]=i.createFramebuffer()}else le.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(O.mipmaps.length>0){le.__webglFramebuffer=[];for(let _e=0;_e<O.mipmaps.length;_e++)le.__webglFramebuffer[_e]=i.createFramebuffer()}else le.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let _e=0,ye=xe.length;_e<ye;_e++){let Le=n.get(xe[_e]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(q.samples>0&&Se(q)===!1){le.__webglMultisampledFramebuffer=i.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let _e=0;_e<xe.length;_e++){let ye=xe[_e];le.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,le.__webglColorRenderbuffer[_e]);let Le=r.convert(ye.format,ye.colorSpace),qe=r.convert(ye.type),se=b(ye.internalFormat,Le,qe,ye.normalized,ye.colorSpace,q.isXRRenderTarget===!0),ve=Ve(q);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,se,q.width,q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,le.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),q.depthBuffer&&(le.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(le.__webglDepthRenderbuffer,q,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(i.TEXTURE_CUBE_MAP,be.__webglTexture),T(i.TEXTURE_CUBE_MAP,O);for(let _e=0;_e<6;_e++)if(O.mipmaps.length>0)for(let ye=0;ye<O.mipmaps.length;ye++)W(le.__webglFramebuffer[_e][ye],q,O,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ye);else W(le.__webglFramebuffer[_e],q,O,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);U(O)?L(i.TEXTURE_CUBE_MAP):O.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,O.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let _e=0,ye=xe.length;_e<ye;_e++){let Le=xe[_e],qe=n.get(Le),se=i.TEXTURE_2D;(q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(se=q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,qe.__webglTexture),T(se,Le),W(le.__webglFramebuffer,q,Le,i.COLOR_ATTACHMENT0+_e,se,0),U(Le)&&L(se)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(_e=q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,be.__webglTexture),T(_e,O),O.mipmaps.length>0)for(let ye=0;ye<O.mipmaps.length;ye++)W(le.__webglFramebuffer[ye],q,O,i.COLOR_ATTACHMENT0,_e,ye);else W(le.__webglFramebuffer,q,O,i.COLOR_ATTACHMENT0,_e,0);U(O)?L(_e):O.mipmaps.length>0&&i.texParameteri(_e,i.TEXTURE_MAX_LEVEL,O.mipmaps.length-1),t.unbindTexture()}q.depthBuffer&&fe(q)}function Z(q){let O=q.textures;for(let le=0,be=O.length;le<be;le++){let xe=O[le];if(U(xe)&&xe.mipmapsAutoUpdate===!0){let Ce=E(q),Ie=n.get(xe).__webglTexture;t.bindTexture(Ce,Ie),L(Ce),t.unbindTexture()}}}let we=[];function Te(q){if(q.samples>0){if(Se(q)===!1){let O=q.textures,le=q.width,be=q.height,xe=i.COLOR_BUFFER_BIT,Ce=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(q),_e=O.length>1;if(_e)for(let Le=0;Le<O.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),q.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Le=0;Le<O.length;Le++){if(q.resolveDepthBuffer&&(q.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),q.stencilBuffer&&q.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Le]);let qe=n.get(O[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,le,be,0,0,le,be,xe,i.NEAREST),c===!0&&(we.length=0,we.push(i.COLOR_ATTACHMENT0+Le),q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&we.push(Ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Le=0;Le<O.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Le]);let qe=n.get(O[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&c){let O=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[O])}}}function Ve(q){return Math.min(s.maxSamples,q.samples)}function Se(q){let O=n.get(q);return q.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&O.__useRenderToTexture!==!1}function _t(q){let O=o.render.frame;h.get(q)!==O&&(h.set(q,O),q.update())}function Fe(q,O){let le=q.colorSpace,be=q.format,xe=q.type;return q.isCompressedTexture===!0||q.isVideoTexture===!0||le!==On&&le!==Ti&&(mt.getTransfer(le)===Ut?(be!==ri||xe!==Wn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",le)),O}function ze(q){return typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement?(l.width=q.naturalWidth||q.width,l.height=q.naturalHeight||q.height):typeof VideoFrame<"u"&&q instanceof VideoFrame?(l.width=q.displayWidth,l.height=q.displayHeight):(l.width=q.width,l.height=q.height),l}this.allocateTextureUnit=J,this.resetTextureUnits=K,this.getTextureUnits=D,this.setTextureUnits=H,this.setTexture2D=S,this.setTexture2DArray=y,this.setTexture3D=w,this.setTextureCube=P,this.rebindTextures=ue,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=W,this.useMultisampledRTT=Se,this.dispose=ae}function dM(i,e){function t(n,s=Ti){let r,o=mt.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===ro)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Hu)return i.ALPHA;if(n===Wu)return i.RGB;if(n===ri)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===As)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Ua||n===Fa||n===Oa||n===Ba)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===El||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===za||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Il)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===Gl||n===kl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jl||n===$l||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jl)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===eh||n===Ga||n===th)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var pM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mM=`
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

}`,p0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:pM,fragmentShader:mM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m0=class extends yi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new p0,g={},C=t.getContextAttributes(),U=null,L=null,E=[],b=[],x=new Me,I=null,X=null,F=new fn;F.viewport=new Nt;let Q=new fn;Q.viewport=new Nt;let ee=[F,Q],j=new ml,te=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let S=E[R];return S===void 0&&(S=new Vr,E[R]=S),S.getTargetRaySpace()},this.getControllerGrip=function(R){let S=E[R];return S===void 0&&(S=new Vr,E[R]=S),S.getGripSpace()},this.getHand=function(R){let S=E[R];return S===void 0&&(S=new Vr,E[R]=S),S.getHandSpace()};function oe(R){let S=b.indexOf(R.inputSource);if(S===-1)return;let y=E[S];y!==void 0&&(y.update(R.inputSource,R.frame,l||o),y.dispatchEvent({type:R.type,data:R.inputSource}))}function re(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",he);for(let R=0;R<E.length;R++){let S=b[R];S!==null&&(b[R]=null,E[R].disconnect(S))}te=null,ae=null,m.reset();for(let R in g)delete g[R];if(e.setRenderTarget(U),d=null,f=null,u=null,s=null,L=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(x.width,x.height,!1),X!==null){let R=X.camera;R.fov=X.fov,R.zoom=X.zoom,R.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){r=R,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){a=R,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(R){l=R},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(R){if(s=R,s!==null){if(U=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",re),s.addEventListener("inputsourceschange",he),C.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let y=null,w=null,P=null;C.depth&&(P=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,y=C.stencil?Bi:Ni,w=C.stencil?ar:Si);let k={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(k),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),L=new rn(f.textureWidth,f.textureHeight,{format:ri,type:Wn,depthTexture:new ts(f.textureWidth,f.textureHeight,w,void 0,void 0,void 0,void 0,void 0,void 0,y),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let y={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,y),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),L=new rn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he(R){for(let S=0;S<R.removed.length;S++){let y=R.removed[S],w=b.indexOf(y);w>=0&&(b[w]=null,E[w].disconnect(y))}for(let S=0;S<R.added.length;S++){let y=R.added[S],w=b.indexOf(y);if(w===-1){for(let k=0;k<E.length;k++)if(k>=b.length){b.push(y),w=k;break}else if(b[k]===null){b[k]=y,w=k;break}if(w===-1)break}let P=E[w];P&&P.connect(y)}}function Y(R,S){S===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(S.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(s===null)return;let S=R.near,y=R.far;m.texture!==null&&(m.depthNear>0&&(S=m.depthNear),m.depthFar>0&&(y=m.depthFar)),j.near=Q.near=F.near=S,j.far=Q.far=F.far=y,(te!==j.near||ae!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),te=j.near,ae=j.far),j.layers.mask=R.layers.mask|6,F.layers.mask=j.layers.mask&-5,Q.layers.mask=j.layers.mask&-3;let w=R.parent,P=j.cameras;Y(j,w);for(let k=0;k<P.length;k++)Y(P[k],w);j.projectionMatrix.copy(F.projectionMatrix),j.projectionMatrixInverse.copy(F.projectionMatrixInverse),X===null&&R.isPerspectiveCamera&&(X={camera:R,fov:R.fov,zoom:R.zoom}),K(R,j,w)};function K(R,S,y){y===null?R.matrix.copy(S.matrixWorld):(R.matrix.copy(y.matrixWorld),R.matrix.invert(),R.matrix.multiply(S.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(S.projectionMatrix),R.projectionMatrixInverse.copy(S.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=Ys*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(R){c=R,f!==null&&(f.fixedFoveation=R),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=R)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(R){return g[R]};let D=null;function H(R,S){if(h=S.getViewerPose(l||o),p=S,h!==null){let y=h.views;d!==null&&(e.setRenderTargetFramebuffer(L,d.framebuffer),e.setRenderTarget(L));let w=!1;y.length!==j.cameras.length&&(j.cameras.length=0,w=!0);for(let G=0;G<y.length;G++){let T=y[G],N=null;if(d!==null)N=d.getViewport(T);else{let M=u.getViewSubImage(f,T);N=M.viewport,G===0&&(e.setRenderTargetTextures(L,M.colorTexture,M.depthStencilTexture),e.setRenderTarget(L))}let v=ee[G];v===void 0&&(v=new fn,v.layers.enable(G),v.viewport=new Nt,ee[G]=v),v.matrix.fromArray(T.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.projectionMatrix.fromArray(T.projectionMatrix),v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),v.viewport.set(N.x,N.y,N.width,N.height),G===0&&(j.matrix.copy(v.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),w===!0&&j.cameras.push(v)}let P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let G=u.getDepthInformation(y[0]);G&&G.isValid&&G.texture&&m.init(G,s.renderState)}if(P&&P.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let G=0;G<y.length;G++){let T=y[G].camera;if(T){let N=g[T];N||(N=new aa,g[T]=N);let v=u.getCameraImage(T);N.sourceTexture=v}}}}for(let y=0;y<E.length;y++){let w=b[y],P=E[y];w!==null&&P!==void 0&&P.update(w,S,l||o)}D&&D(R,S),S.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:S}),p=null}let J=new Dp;J.setAnimationLoop(H),this.setAnimationLoop=function(R){D=R},this.dispose=function(){}}},gM=new st,Wp=new lt;Wp.set(-1,0,0,0,1,0,0,0,1);function xM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,t0(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,C,U,L){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,L)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,C,U):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let C=e.get(g),U=C.envMap,L=C.envMapRotation;U&&(m.envMap.value=U,m.envMapRotation.value.setFromMatrix4(gM.makeRotationFromEuler(L)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,C,U){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*C,m.scale.value=U*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,C){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let C=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function _M(i,e,t,n){let s={},r={};function o(C,U){let L=U.program;n.uniformBlockBinding(C,L,s[C.id])}function a(C,U){let L=s[C.id];L===void 0&&(p(C),L=c(C),s[C.id]=L,C.addEventListener("dispose",m));let E=U.program;n.updateUBOMapping(C,E);let b=e.render.frame;r[C.id]!==b&&(l(C),r[C.id]=b)}function c(C){let U=i.createBuffer(),L=C.__size,E=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,U),i.bufferData(i.UNIFORM_BUFFER,L,E),i.bindBuffer(i.UNIFORM_BUFFER,null),U}function l(C){let U=s[C.id],L=C.uniforms,E=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let b=0,x=L.length;b<x;b++){let I=L[b];if(Array.isArray(I))for(let X=0,F=I.length;X<F;X++)h(I[X],b,X,E);else h(I,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(C,U,L,E){if(f(C,U,L,E)===!0){let b=C.__offset,x=C.value;if(Array.isArray(x)){let I=0;for(let X=0;X<x.length;X++){let F=x[X],Q=_(F,!0);u(F,C.__data,I),I+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,C.__data)}}function u(C,U,L){typeof C=="number"||typeof C=="boolean"?U[L]=C:C.isMatrix3?(U[L]=C.elements[0],U[L+1]=C.elements[1],U[L+2]=C.elements[2],U[L+3]=0,U[L+4]=C.elements[3],U[L+5]=C.elements[4],U[L+6]=C.elements[5],U[L+7]=0,U[L+8]=C.elements[6],U[L+9]=C.elements[7],U[L+10]=C.elements[8],U[L+11]=0):ArrayBuffer.isView(C)?U.set(C.subarray(0,U.length-L),L):C.toArray(U,L)}function f(C,U,L,E){let b=C.value,x=U+"_"+L;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);let I=E[x],X=!1;for(let F=0;F<b.length;F++)d(b[F],I,F)===!0&&(X=!0);return X}return d(b,E,x)}function d(C,U,L){if(U[L]===void 0)return typeof C=="number"||typeof C=="boolean"?U[L]=C:ArrayBuffer.isView(C)?U[L]=C.slice():U[L]=C.clone(),!0;{let E=U[L];if(typeof C=="number"||typeof C=="boolean"){if(E!==C)return U[L]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(E.equals(C)===!1)return E.copy(C),!0}}return!1}function p(C){let U=C.uniforms,L=0,E=16;for(let x=0,I=U.length;x<I;x++){let X=Array.isArray(U[x])?U[x]:[U[x]];for(let F=0,Q=X.length;F<Q;F++){let ee=X[F],j=Array.isArray(ee.value)?ee.value:[ee.value],te=Array.isArray(U[x])||Array.isArray(ee.value),ae=L;for(let re=0,he=j.length;re<he;re++){let Y=j[re],K=_(Y,te),D=L%E,H=D%K.boundary,J=D+H;L+=H,J!==0&&E-J<K.storage&&(L+=E-J),re===0&&(ae=L),L+=K.storage}let oe=ee.type==="int"?Int32Array:ee.type==="uint"?Uint32Array:Float32Array;ee.__data=new oe((L-ae)/Float32Array.BYTES_PER_ELEMENT),ee.__offset=ae}}let b=L%E;return b>0&&(L+=E-b),C.__size=L,C.__cache={},this}function _(C,U){let L={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(L.boundary=4,L.storage=4):C.isVector2?(L.boundary=8,L.storage=8):C.isVector3||C.isColor?(L.boundary=16,L.storage=12):C.isVector4?(L.boundary=16,L.storage=16):C.isMatrix3?(L.boundary=16,L.storage=48):C.isMatrix4?(L.boundary=16,L.storage=64):C.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(L.boundary=16,L.storage=C.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",C),U===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function m(C){let U=C.target;U.removeEventListener("dispose",m),i.deleteBuffer(s[U.id]),delete s[U.id],delete r[U.id]}function g(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:o,update:a,dispose:g}}var yM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function vM(){return zi===null&&(zi=new qr(yM,16,16,As,mn),zi.name="DFG_LUT",zi.minFilter=dn,zi.magFilter=dn,zi.wrapS=ti,zi.wrapT=ti,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var uh=class{constructor(e={}){let{canvas:t=tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Wn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([wl,bl,Tl]),g=new Set([Wn,Si,ro,ar,vl,Ml]),C=new Uint32Array(4),U=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,x=[],I=[],X=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,Q=!1,ee=null,j=null,te=null,ae=null;this._outputColorSpace=Ct;let oe=0,re=0,he=null,Y=-1,K=null,D=new Nt,H=new Nt,J=null,R=new Xe(0),S=0,y=t.width,w=t.height,P=1,k=null,z=null,G=new Nt(0,0,y,w),T=new Nt(0,0,y,w),N=!1,v=new Ss,M=new Qc,A=!1,B=!1,W=new st,ne=new $,ie=new Nt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ge(){return he===null?P:1}let Z=n;function we(V,ce){return t.getContext(V,ce)}let Te,Ve,Se,_t,Fe,ze,q,O,le,be,xe,Ce,Ie,_e,ye,Le,qe,se,ve,Ee,Pe,Ue,Oe;try{let V={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",pt,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Be,!1),Z===null){let ce="webgl2";if(Z=we(ce,V),Z===null)throw we(ce)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(V){throw t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),rt("WebGLRenderer: "+V.message),V}function at(){Te=new Iy(Z),Te.init(),Pe=new dM(Z,Te),Ve=new vy(Z,Te,e,Pe),Se=new uM(Z,Te),Ve.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),j=Z.createFramebuffer(),te=Z.createFramebuffer(),ae=Z.createFramebuffer(),_t=new Dy(Z),Fe=new $v,ze=new fM(Z,Te,Se,Fe,Ve,Pe,_t),q=new Py(F),O=new N1(Z),Ue=new _y(Z,O),le=new Ly(Z,O,_t,Ue),be=new Fy(Z,le,O,Ue,_t),se=new Uy(Z,Ve,ze),ye=new My(Fe),xe=new Jv(F,q,Te,Ve,Ue,ye),Ce=new xM(F,Fe),Ie=new Qv,_e=new rM(Te),qe=new xy(F,q,Se,be,p,c),Le=new hM(F,be,Ve),Oe=new _M(Z,_t,Ve,Se),ve=new yy(Z,Te,_t),Ee=new Ny(Z,Te,_t),_t.programs=xe.programs,F.capabilities=Ve,F.extensions=Te,F.properties=Fe,F.renderLists=Ie,F.shadowMap=Le,F.state=Se,F.info=_t}_!==Wn&&(X=new By(_,t.width,t.height,a,s,r));let Re=new m0(F,Z);this.xr=Re,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let V=Te.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=Te.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(V){V===void 0||V===P||(P=V,this.setSize(y,w,!1))},this.getSize=function(V){return V.set(y,w)},this.setSize=function(V,ce,me=!0){if(Re.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}y=V,w=ce,t.width=Math.floor(V*P),t.height=Math.floor(ce*P),me===!0&&(t.style.width=V+"px",t.style.height=ce+"px"),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,V,ce)},this.getDrawingBufferSize=function(V){return V.set(y*P,w*P).floor()},this.setDrawingBufferSize=function(V,ce,me){y=V,w=ce,P=me,t.width=Math.floor(V*me),t.height=Math.floor(ce*me),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,V,ce)},this.setEffects=function(V){if(_===Wn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(V){for(let ce=0;ce<V.length;ce++)if(V[ce].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(V||[])},this.getCurrentViewport=function(V){return V.copy(D)},this.getViewport=function(V){return V.copy(G)},this.setViewport=function(V,ce,me,de){V.isVector4?G.set(V.x,V.y,V.z,V.w):G.set(V,ce,me,de),Se.viewport(D.copy(G).multiplyScalar(ge()).round())},this.getScissor=function(V){return V.copy(T)},this.setScissor=function(V,ce,me,de){V.isVector4?T.set(V.x,V.y,V.z,V.w):T.set(V,ce,me,de),Se.scissor(H.copy(T).multiplyScalar(ge()).round())},this.getScissorTest=function(){return N},this.setScissorTest=function(V){Se.setScissorTest(N=V)},this.setOpaqueSort=function(V){k=V},this.setTransparentSort=function(V){z=V},this.getClearColor=function(V){return V.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(V=!0,ce=!0,me=!0){let de=0;if(V){let pe=!1;if(he!==null){let Ne=he.texture.format;pe=m.has(Ne)}if(pe){let Ne=he.texture.type,Ze=g.has(Ne),De=qe.getClearColor(),ke=qe.getClearAlpha(),it=De.r,ct=De.g,wt=De.b;Ze?(C[0]=it,C[1]=ct,C[2]=wt,C[3]=ke,Z.clearBufferuiv(Z.COLOR,0,C)):(U[0]=it,U[1]=ct,U[2]=wt,U[3]=ke,Z.clearBufferiv(Z.COLOR,0,U))}else de|=Z.COLOR_BUFFER_BIT}ce&&(de|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(de|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),de!==0&&Z.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(V){V.setRenderer(this),ee=V},this.dispose=function(){t.removeEventListener("webglcontextlost",pt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),X!==null&&X.dispose(),qe.dispose(),Ie.dispose(),_e.dispose(),ze.dispose(),Fe.dispose(),q.dispose(),be.dispose(),le.dispose(),Ue.dispose(),Oe.dispose(),xe.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",uf),Re.removeEventListener("sessionend",ff),Us.stop()};function pt(V){V.preventDefault(),$o("WebGLRenderer: Context Lost."),Q=!0}function Qe(){$o("WebGLRenderer: Context Restored."),Q=!1;let V=_t.autoReset,ce=Le.enabled,me=Le.autoUpdate,de=Le.needsUpdate,pe=Le.type;at(),_t.autoReset=V,Le.enabled=ce,Le.autoUpdate=me,Le.needsUpdate=de,Le.type=pe}function Be(V){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function yt(V){let ce=V.target;ce.removeEventListener("dispose",yt),an(ce)}function an(V){fi(V),Fe.remove(V)}function fi(V){let ce=Fe.get(V).programs;ce!==void 0&&(ce.forEach(function(me){xe.releaseProgram(me)}),(V.isShaderMaterial||V.isNodeMaterial)&&xe.releaseShaderCache(V))}this.renderBufferDirect=function(V,ce,me,de,pe,Ne){ce===null&&(ce=fe);let Ze=pe.isMesh&&pe.matrixWorld.determinantAffine()<0,De=$m(V,ce,me,de,pe);Se.setMaterial(de,Ze);let ke=me.index,it=1;if(de.wireframe===!0){if(ke=le.getWireframeAttribute(me),ke===void 0)return;it=2}let ct=me.drawRange,wt=me.attributes.position,je=ct.start*it,St=(ct.start+ct.count)*it;Ne!==null&&(je=Math.max(je,Ne.start*it),St=Math.min(St,(Ne.start+Ne.count)*it)),ke!==null?(je=Math.max(je,0),St=Math.min(St,ke.count)):wt!=null&&(je=Math.max(je,0),St=Math.min(St,wt.count));let tn=St-je;if(tn<0||tn===1/0)return;Ue.setup(pe,de,De,me,ke);let Wt,kt=ve;if(ke!==null&&(Wt=O.get(ke),kt=Ee,kt.setIndex(Wt)),pe.isMesh)de.wireframe===!0?(Se.setLineWidth(de.wireframeLinewidth*ge()),kt.setMode(Z.LINES)):kt.setMode(Z.TRIANGLES);else if(pe.isLine){let bn=de.linewidth;bn===void 0&&(bn=1),Se.setLineWidth(bn*ge()),pe.isLineSegments?kt.setMode(Z.LINES):pe.isLineLoop?kt.setMode(Z.LINE_LOOP):kt.setMode(Z.LINE_STRIP)}else pe.isPoints?kt.setMode(Z.POINTS):pe.isSprite&&kt.setMode(Z.TRIANGLES);if(pe.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))kt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let bn=pe._multiDrawStarts,Ke=pe._multiDrawCounts,Dn=pe._multiDrawCount,Ot=ke?O.get(ke).bytesPerElement:1,Fs=Fe.get(de).currentProgram.getUniforms();for(let wn=0;wn<Dn;wn++)Fs.setValue(Z,"_gl_DrawID",wn),kt.render(bn[wn]/Ot,Ke[wn])}else if(pe.isInstancedMesh)kt.renderInstances(je,tn,pe.count);else if(me.isInstancedBufferGeometry){let bn=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Ke=Math.min(me.instanceCount,bn);kt.renderInstances(je,tn,Ke)}else kt.render(je,tn)};function hf(V,ce,me,de){ee!==null&&V.isNodeMaterial&&ee.setObject(de,V),A===!0&&ye.setState(V,me,!1),V.transparent===!0&&V.side===ft&&V.forceSinglePass===!1?(V.side=Sn,V.needsUpdate=!0,Po(V,ce,de),V.side=Hn,V.needsUpdate=!0,Po(V,ce,de),V.side=ft):Po(V,ce,de)}this.compile=function(V,ce,me=null){me===null&&(me=V),ee!==null&&ee.renderStart(V,ce,me),b=_e.get(me),b.init(ce),I.push(b),me.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ce.layers)&&(b.pushLight(pe),pe.castShadow&&b.pushShadow(pe))}),V!==me&&V.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ce.layers)&&(b.pushLight(pe),pe.castShadow&&b.pushShadow(pe))}),b.setupLights(),ee!==null&&ee.updateLights(b.state.lightsArray),B=this.localClippingEnabled,A=ye.init(this.clippingPlanes,B),A===!0&&ye.setGlobalState(this.clippingPlanes,ce),ee!==null&&Le.render(b.state.shadowsArray,me,ce);let de=new Set;return V.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Ne=pe.material;if(Ne)if(Array.isArray(Ne))for(let Ze=0;Ze<Ne.length;Ze++){let De=Ne[Ze];hf(De,me,ce,pe),de.add(De)}else hf(Ne,me,ce,pe),de.add(Ne)}),b=I.pop(),ee!==null&&ee.renderEnd(),de},this.compileAsync=function(V,ce,me=null){let de=this.compile(V,ce,me);return new Promise(pe=>{function Ne(){if(de.forEach(function(Ze){let ke=Fe.get(Ze).currentProgram;(ke===void 0||ke.isReady())&&de.delete(Ze)}),de.size===0){pe(V);return}setTimeout(Ne,10)}Te.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let kh=null;function Km(V){kh&&kh(V)}function uf(){Us.stop()}function ff(){Us.start()}let Us=new Dp;Us.setAnimationLoop(Km),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(V){kh=V,Re.setAnimationLoop(V),V===null?Us.stop():Us.start()},Re.addEventListener("sessionstart",uf),Re.addEventListener("sessionend",ff),this.render=function(V,ce){if(ce!==void 0&&ce.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;ee!==null&&ee.renderStart(V,ce);let me=Re.enabled===!0&&Re.isPresenting===!0,de=X!==null&&(he===null||me)&&X.begin(F,he);if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(ce),ce=Re.getCamera()),V.isScene===!0&&V.onBeforeRender(F,V,ce,he),b=_e.get(V,I.length),b.init(ce),b.state.textureUnits=ze.getTextureUnits(),I.push(b),W.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),ce.isArrayCamera?M.setFromArrayCamera(ce):v.setFromProjectionMatrix(W,ni,ce.reversedDepth),B=this.localClippingEnabled,A=ye.init(this.clippingPlanes,B),E=Ie.get(V,x.length),E.init(),x.push(E),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){let Ze=F.xr.getDepthSensingMesh();Ze!==null&&Vh(Ze,ce,-1/0,F.sortObjects)}Vh(V,ce,0,F.sortObjects),E.finish(),ee!==null&&ee.updateLights(b.state.lightsArray),F.sortObjects===!0&&E.sort(k,z),ue=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,ue&&qe.addToRenderList(E,V),this.info.autoReset===!0&&this.info.reset(),A===!0&&ye.beginShadows();let pe=b.state.shadowsArray;if(Le.render(pe,V,ce),A===!0&&ye.endShadows(),(de&&X.hasRenderPass())===!1){let Ze=E.opaque,De=E.transmissive;if(b.setupLights(),ce.isArrayCamera){let ke=ce.cameras;if(De.length>0)for(let it=0,ct=ke.length;it<ct;it++){let wt=ke[it];pf(Ze,De,V,wt)}ue&&qe.render(V);for(let it=0,ct=ke.length;it<ct;it++){let wt=ke[it];df(E,V,wt,wt.viewport)}}else De.length>0&&pf(Ze,De,V,ce),ue&&qe.render(V),df(E,V,ce)}he!==null&&re===0&&(ze.updateMultisampleRenderTarget(he),ze.updateRenderTargetMipmap(he)),de&&X.end(F),V.isScene===!0&&V.onAfterRender(F,V,ce),Ue.resetDefaultState(),Y=-1,K=null,I.pop(),I.length>0?(b=I[I.length-1],ze.setTextureUnits(b.state.textureUnits),A===!0&&ye.setGlobalState(F.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,ee!==null&&ee.renderEnd()};function Vh(V,ce,me,de){if(V.visible===!1)return;if(V.layers.test(ce.layers)){if(V.isGroup)me=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(ce);else if(V.isLight)b.pushLight(V),V.castShadow&&b.pushShadow(V);else if(V.isSprite){let Ze=ce.isArrayCamera?M:v;if(!V.frustumCulled||V.intersectsFrustum(Ze)){de&&ie.setFromMatrixPosition(V.matrixWorld).applyMatrix4(W);let De=be.update(V),ke=V.material;ke.visible&&E.push(V,De,ke,me,ie.z,null,ce)}}else if(V.isMesh||V.isLine||V.isPoints){let Ze=ce.isArrayCamera?M:v;if(!V.frustumCulled||V.intersectsFrustum(Ze)){let De=be.update(V),ke=V.material;if(de&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),ie.copy(V.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ie.copy(De.boundingSphere.center)),ie.applyMatrix4(V.matrixWorld).applyMatrix4(W)),Array.isArray(ke)){let it=De.groups;for(let ct=0,wt=it.length;ct<wt;ct++){let je=it[ct],St=ke[je.materialIndex];St&&St.visible&&E.push(V,De,St,me,ie.z,je,ce)}}else ke.visible&&E.push(V,De,ke,me,ie.z,null,ce)}}}let Ne=V.children;for(let Ze=0,De=Ne.length;Ze<De;Ze++)Vh(Ne[Ze],ce,me,de)}function df(V,ce,me,de){let{opaque:pe,transmissive:Ne,transparent:Ze}=V;b.setupLightsView(me),A===!0&&ye.setGlobalState(F.clippingPlanes,me),de&&Se.viewport(D.copy(de)),pe.length>0&&sc(pe,ce,me),Ne.length>0&&sc(Ne,ce,me),Ze.length>0&&sc(Ze,ce,me),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function pf(V,ce,me,de){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[de.id]===void 0){let je=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[de.id]=new rn(1,1,{generateMipmaps:!0,type:je?mn:Wn,minFilter:Oi,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Ne=b.state.transmissionRenderTarget[de.id],Ze=de.viewport||D;Ne.setSize(Ze.z*F.transmissionResolutionScale,Ze.w*F.transmissionResolutionScale);let De=F.getRenderTarget(),ke=F.getActiveCubeFace(),it=F.getActiveMipmapLevel();F.setRenderTarget(Ne),F.getClearColor(R),S=F.getClearAlpha(),S<1&&F.setClearColor(16777215,.5),F.clear(),ue&&qe.render(me);let ct=F.toneMapping;F.toneMapping=Fi;let wt=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),b.setupLightsView(de),A===!0&&ye.setGlobalState(F.clippingPlanes,de),sc(V,me,de),ze.updateMultisampleRenderTarget(Ne),ze.updateRenderTargetMipmap(Ne),Te.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let St=0,tn=ce.length;St<tn;St++){let Wt=ce[St],{object:kt,geometry:bn,material:Ke,group:Dn}=Wt;if(Ke.side===ft&&kt.layers.test(de.layers)){let Ot=Ke.side;Ke.side=Sn,Ke.needsUpdate=!0,mf(kt,me,de,bn,Ke,Dn),Ke.side=Ot,Ke.needsUpdate=!0,je=!0}}je===!0&&(ze.updateMultisampleRenderTarget(Ne),ze.updateRenderTargetMipmap(Ne))}F.setRenderTarget(De,ke,it),F.setClearColor(R,S),wt!==void 0&&(de.viewport=wt),F.toneMapping=ct}function sc(V,ce,me){let de=ce.isScene===!0?ce.overrideMaterial:null;for(let pe=0,Ne=V.length;pe<Ne;pe++){let Ze=V[pe],{object:De,geometry:ke,group:it}=Ze,ct=Ze.material;ct.allowOverride===!0&&de!==null&&(ct=de),De.layers.test(me.layers)&&mf(De,ce,me,ke,ct,it)}}function mf(V,ce,me,de,pe,Ne){ee!==null&&pe.isNodeMaterial&&ee.setObject(V,pe),V.onBeforeRender(F,ce,me,de,pe,Ne),V.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),pe.onBeforeRender(F,ce,me,de,V,Ne),pe.transparent===!0&&pe.side===ft&&pe.forceSinglePass===!1?(pe.side=Sn,pe.needsUpdate=!0,F.renderBufferDirect(me,ce,de,pe,V,Ne),pe.side=Hn,pe.needsUpdate=!0,F.renderBufferDirect(me,ce,de,pe,V,Ne),pe.side=ft):F.renderBufferDirect(me,ce,de,pe,V,Ne),V.onAfterRender(F,ce,me,de,pe,Ne)}function gf(V){let ce=0;for(let me of V)me.texture!==null&&ce++;return ce}function Po(V,ce,me){ce.isScene!==!0&&(ce=fe);let de=Fe.get(V),pe=b.state.lights,Ne=b.state.shadowsArray,Ze=pe.state.version,De=xe.getParameters(V,pe.state,Ne,ce,me,b.state.lightProbeGridArray),ke=xe.getProgramCacheKey(De),it=de.programs;de.environment=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?ce.environment:null,de.fog=ce.fog;let ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap;de.envMap=q.get(V.envMap||de.environment,ct),de.envMapRotation=de.environment!==null&&V.envMap===null?ce.environmentRotation:V.envMapRotation,it===void 0&&(V.addEventListener("dispose",yt),it=new Map,de.programs=it,de.programVariants=new Map);let wt=it.get(ke);if(wt!==void 0){if(de.currentProgram===wt&&de.lightsStateVersion===Ze)return _f(V,De),wt}else De.uniforms=xe.getUniforms(V),ee!==null&&V.isNodeMaterial&&ee.build(V,me,De),V.onBeforeCompile(De,F),wt=xe.acquireProgram(De,ke),it.set(ke,wt),de.uniforms=De.uniforms;let je=de.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(je.clippingPlanes=ye.uniform),_f(V,De),de.needsLights=Qm(V),de.lightsStateVersion=Ze,de.needsLights&&(je.ambientLightColor.value=pe.state.ambient,je.sunLights.value=pe.state.sun,je.sunLightShadows.value=pe.state.sunShadow,je.directionalLights.value=pe.state.directional,je.directionalLightShadows.value=pe.state.directionalShadow,je.spotLights.value=pe.state.spot,je.spotLightShadows.value=pe.state.spotShadow,je.rectAreaLights.value=pe.state.rectArea,je.ltc_1.value=pe.state.rectAreaLTC1,je.ltc_2.value=pe.state.rectAreaLTC2,je.pointLights.value=pe.state.point,je.pointLightShadows.value=pe.state.pointShadow,je.hemisphereLights.value=pe.state.hemi,je.sunShadowMatrix.value=pe.state.sunShadowMatrix,je.sunShadowCascade.value=pe.state.sunShadowCascade,je.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,je.spotLightMatrix.value=pe.state.spotLightMatrix,je.spotLightMap.value=pe.state.spotLightMap,je.pointShadowMatrix.value=pe.state.pointShadowMatrix),de.numLightProbeGrids=gf(b.state.lightProbeGridArray),de.currentProgram=wt,de.uniformsList=null,wt}function Jm(V,ce,me,de,pe){let Ne=Fe.get(V),Ze=Ne.currentProgram.id+","+de+","+pe,De=Ne.programVariants.get(Ze);return De===void 0?(De=Po(V,ce,me),Ne.programVariants.set(Ze,De)):(Ne.currentProgram=De,Ne.uniformsList=null,Ne.outputColorSpace=de,Ne.toneMapping=pe),De}function xf(V){if(V.uniformsList===null){let ce=V.currentProgram.getUniforms();V.uniformsList=ao.seqWithValue(ce.seq,V.uniforms)}return V.uniformsList}function _f(V,ce){let me=Fe.get(V);me.outputColorSpace=ce.outputColorSpace,me.batching=ce.batching,me.batchingColor=ce.batchingColor,me.instancing=ce.instancing,me.instancingColor=ce.instancingColor,me.instancingMorph=ce.instancingMorph,me.skinning=ce.skinning,me.morphTargets=ce.morphTargets,me.morphNormals=ce.morphNormals,me.morphColors=ce.morphColors,me.morphTargetsCount=ce.morphTargetsCount,me.numClippingPlanes=ce.numClippingPlanes,me.numIntersection=ce.numClipIntersection,me.vertexAlphas=ce.vertexAlphas,me.vertexTangents=ce.vertexTangents,me.toneMapping=ce.toneMapping}function $m(V,ce,me,de,pe){ce.isScene!==!0&&(ce=fe),ze.resetTextureUnits();let Ne=ce.fog,Ze=de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial?ce.environment:null,De=he===null?F.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:mt.workingColorSpace,ke=de.isMeshStandardMaterial||de.isMeshLambertMaterial&&!de.envMap||de.isMeshPhongMaterial&&!de.envMap,it=q.get(de.envMap||Ze,ke),ct=de.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,wt=!!me.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),je=!!me.morphAttributes.position,St=!!me.morphAttributes.normal,tn=!!me.morphAttributes.color,Wt=Fi;de.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Wt=F.toneMapping);let kt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,bn=kt!==void 0?kt.length:0,Ke=Fe.get(de),Dn=b.state.lights;if(A===!0&&(B===!0||V!==K)){let Yt=V===K&&de.id===Y;ye.setState(de,V,Yt)}let Ot=!1,Fs=!1;de.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Dn.state.version||pe.isBatchedMesh&&Ke.batching===!1||!pe.isBatchedMesh&&Ke.batching===!0||pe.isBatchedMesh&&Ke.batchingColor===!0&&pe._colorsTexture===null||pe.isBatchedMesh&&Ke.batchingColor===!1&&pe._colorsTexture!==null||pe.isInstancedMesh&&Ke.instancing===!1||!pe.isInstancedMesh&&Ke.instancing===!0||pe.isSkinnedMesh&&Ke.skinning===!1||!pe.isSkinnedMesh&&Ke.skinning===!0||pe.isInstancedMesh&&Ke.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&Ke.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&Ke.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&Ke.instancingMorph===!1&&pe.morphTexture!==null||Ke.envMap!==it||de.fog===!0&&Ke.fog!==Ne||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ye.numPlanes||Ke.numIntersection!==ye.numIntersection)||Ke.vertexAlphas!==ct||Ke.vertexTangents!==wt||Ke.morphTargets!==je||Ke.morphNormals!==St||Ke.morphColors!==tn||Ke.morphTargetsCount!==bn||Ke.numLightProbeGrids!==gf(b.state.lightProbeGridArray)?Ot=!0:(Ke.outputColorSpace!==De||Ke.toneMapping!==Wt)&&(Fs=!0):(Ot=!0,Ke.__version=de.version);let wn=Ke.currentProgram;(Ot===!0||Fs===!0)&&(wn=Fs===!0?Jm(de,ce,pe,De,Wt):Po(de,ce,pe),ee&&de.isNodeMaterial&&ee.onUpdateProgram(de,wn,Ke));let rc=!1,ps=!1,Os=!1,Lt=wn.getUniforms(),yn=Ke.uniforms;if(Se.useProgram(wn.program)&&(rc=!0,ps=!0,Os=!0),de.id!==Y&&(Y=de.id,ps=!0),rc||K!==V){Se.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),Lt.setValue(Z,"projectionMatrix",V.projectionMatrix),Lt.setValue(Z,"viewMatrix",V.matrixWorldInverse);let un=Lt.map.cameraPosition;un!==void 0&&un.setValue(Z,ne.setFromMatrixPosition(V.matrixWorld)),Ve.logarithmicDepthBuffer&&Lt.setValue(Z,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Lt.setValue(Z,"isOrthographic",V.isOrthographicCamera===!0),K!==V&&(K=V,ps=!0,Os=!0)}if(Ke.needsLights&&(Dn.state.sunShadowMap.length>0&&Lt.setValue(Z,"sunShadowMap",Dn.state.sunShadowMap,ze),Dn.state.directionalShadowMap.length>0&&Lt.setValue(Z,"directionalShadowMap",Dn.state.directionalShadowMap,ze),Dn.state.spotShadowMap.length>0&&Lt.setValue(Z,"spotShadowMap",Dn.state.spotShadowMap,ze),Dn.state.pointShadowMap.length>0&&Lt.setValue(Z,"pointShadowMap",Dn.state.pointShadowMap,ze)),pe.isSkinnedMesh){Lt.setOptional(Z,pe,"bindMatrix"),Lt.setOptional(Z,pe,"bindMatrixInverse");let Yt=pe.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Lt.setValue(Z,"boneTexture",Yt.boneTexture,ze))}pe.isBatchedMesh&&(Lt.setOptional(Z,pe,"batchingTexture"),Lt.setValue(Z,"batchingTexture",pe._matricesTexture,ze),Lt.setOptional(Z,pe,"batchingIdTexture"),Lt.setValue(Z,"batchingIdTexture",pe._indirectTexture,ze),Lt.setOptional(Z,pe,"batchingColorTexture"),pe._colorsTexture!==null&&Lt.setValue(Z,"batchingColorTexture",pe._colorsTexture,ze));let di=me.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&se.update(pe,me,wn),(ps||Ke.receiveShadow!==pe.receiveShadow)&&(Ke.receiveShadow=pe.receiveShadow,Lt.setValue(Z,"receiveShadow",pe.receiveShadow)),(de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial)&&de.envMap===null&&ce.environment!==null&&(yn.envMapIntensity.value=ce.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=vM()),ps){if(Lt.setValue(Z,"toneMappingExposure",F.toneMappingExposure),Ke.needsLights&&jm(yn,Os),Ne&&de.fog===!0&&Ce.refreshFogUniforms(yn,Ne),Ce.refreshMaterialUniforms(yn,de,P,w,b.state.transmissionRenderTarget[V.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Yt=L,un=0;for(let Ri of b.state.lightProbeGridArray)Ri.texture!==null&&(Yt.textures[un]=Ri.texture,Yt.min[un]=Ri.boundingBox.min,Yt.max[un]=Ri.boundingBox.max,Yt.resolution[un]=Ri.resolution,Yt.intensity[un]=Ri.intensity,un++);for(let Ri in Yt)Yt[Ri].length=un;yn.probesSH.value=Yt.textures,yn.probesMin.value=Yt.min,yn.probesMax.value=Yt.max,yn.probesResolution.value=Yt.resolution,yn.probesIntensity.value=Yt.intensity}ao.upload(Z,xf(Ke),yn,ze)}if(de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(ao.upload(Z,xf(Ke),yn,ze),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Lt.setValue(Z,"center",pe.center),Lt.setValue(Z,"modelViewMatrix",pe.modelViewMatrix),Lt.setValue(Z,"normalMatrix",pe.normalMatrix),Lt.setValue(Z,"modelMatrix",pe.matrixWorld),de.uniformsGroups!==void 0){let Yt=de.uniformsGroups;for(let un=0,Ri=Yt.length;un<Ri;un++){let vf=Yt[un];Oe.update(vf,wn),Oe.bind(vf,wn)}}return wn}function jm(V,ce){V.ambientLightColor.needsUpdate=ce,V.sunLights.needsUpdate=ce,V.sunLightShadows.needsUpdate=ce,V.directionalLights.needsUpdate=ce,V.directionalLightShadows.needsUpdate=ce,V.pointLights.needsUpdate=ce,V.pointLightShadows.needsUpdate=ce,V.spotLights.needsUpdate=ce,V.spotLightShadows.needsUpdate=ce,V.rectAreaLights.needsUpdate=ce,V.hemisphereLights.needsUpdate=ce}function Qm(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(V,ce,me){let de=Fe.get(V);de.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),Fe.get(V.texture).__webglTexture=ce,Fe.get(V.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:me,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,ce){let me=Fe.get(V);me.__webglFramebuffer=ce,me.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(V,ce=0,me=0){he=V,oe=ce,re=me;let de=null,pe=!1,Ne=!1;if(V){let De=Fe.get(V);if(De.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(Z.FRAMEBUFFER,De.__webglFramebuffer),D.copy(V.viewport),H.copy(V.scissor),J=V.scissorTest,Se.viewport(D),Se.scissor(H),Se.setScissorTest(J),Y=-1;return}else if(De.__webglFramebuffer===void 0)ze.setupRenderTarget(V);else if(De.__hasExternalTextures)ze.rebindTextures(V,Fe.get(V.texture).__webglTexture,Fe.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let ct=V.depthTexture;if(De.__boundDepthTexture!==ct){if(ct!==null&&Fe.has(ct)&&(V.width!==ct.image.width||V.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(V)}}let ke=V.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ne=!0);let it=Fe.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(it[ce])?de=it[ce][me]:de=it[ce],pe=!0):V.samples>0&&ze.useMultisampledRTT(V)===!1?de=Fe.get(V).__webglMultisampledFramebuffer:Array.isArray(it)?de=it[me]:de=it,D.copy(V.viewport),H.copy(V.scissor),J=V.scissorTest}else D.copy(G).multiplyScalar(P).round(),H.copy(T).multiplyScalar(P).round(),J=N;if(me!==0&&(de=j),Se.bindFramebuffer(Z.FRAMEBUFFER,de)&&Se.drawBuffers(V,de),Se.viewport(D),Se.scissor(H),Se.setScissorTest(J),pe){let De=Fe.get(V.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+ce,De.__webglTexture,me)}else if(Ne){let De=ce;for(let ke=0;ke<V.textures.length;ke++){let it=Fe.get(V.textures[ke]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+ke,it.__webglTexture,me,De)}}else if(V!==null&&me!==0){let De=Fe.get(V.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,De.__webglTexture,me)}Y=-1};function yf(V){let ce=Fe.get(V);return(ce.__readFormat!==V.format||ce.__readType!==V.type)&&(ce.__readFormat=V.format,ce.__readType=V.type,ce.__formatReadable=Ve.textureFormatReadable(V.format),ce.__typeReadable=Ve.textureTypeReadable(V.type)),ce}this.readRenderTargetPixels=function(V,ce,me,de,pe,Ne,Ze,De=0){if(!(V&&V.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Fe.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Ze!==void 0&&(ke=ke[Ze]),Array.isArray(ke)&&(ke=ke[0]),ke){let it=Se.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,ke);try{let ct=V.textures[De],wt=ct.format,je=ct.type;V.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+De);let St=yf(ct);if(St.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=V.width-de&&me>=0&&me<=V.height-pe&&Z.readPixels(ce,me,de,pe,Pe.convert(wt),Pe.convert(je),Ne)}finally{Se.bindFramebuffer(Z.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(V,ce,me,de,pe,Ne,Ze,De=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Fe.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&Ze!==void 0&&(ke=ke[Ze]),Array.isArray(ke)&&(ke=ke[0]),ke)if(ce>=0&&ce<=V.width-de&&me>=0&&me<=V.height-pe){let it=Se.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,ke);let ct=V.textures[De],wt=ct.format,je=ct.type;V.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+De);let St=yf(ct);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,tn),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ne.byteLength,Z.STREAM_READ),Z.readPixels(ce,me,de,pe,Pe.convert(wt),Pe.convert(je),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Se.bindFramebuffer(Z.READ_FRAMEBUFFER,it);let Wt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await ip(Z,Wt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,tn),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ne),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(tn),Z.deleteSync(Wt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,ce=null,me=0){let de=Math.pow(2,-me),pe=Math.floor(V.image.width*de),Ne=Math.floor(V.image.height*de),Ze=ce!==null?ce.x:0,De=ce!==null?ce.y:0;ze.setTexture2D(V,0),Se.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,me,0,0,Ze,De,pe,Ne),Se.unbindTexture()},this.copyTextureToTexture=function(V,ce,me=null,de=null,pe=0,Ne=0){let Ze,De,ke,it,ct,wt,je,St,tn,Wt=V.isCompressedTexture?V.mipmaps[Ne]:V.image;if(me!==null)Ze=me.max.x-me.min.x,De=me.max.y-me.min.y,ke=me.isBox3?me.max.z-me.min.z:1,it=me.min.x,ct=me.min.y,wt=me.isBox3?me.min.z:0;else{let Lt=Math.pow(2,-pe);Ze=Math.floor(V.width*Lt),De=Math.floor(V.height*Lt),V.isDataArrayTexture?ke=Wt.depth:V.isData3DTexture?ke=Math.floor(Wt.depth*Lt):ke=1,it=0,ct=0,wt=0}de!==null?(je=de.x,St=de.y,tn=de.z):(je=0,St=0,tn=0);let kt=Pe.convert(ce.format),bn=Pe.convert(ce.type),Ke;ce.isData3DTexture?(ze.setTexture3D(ce,0),Ke=Z.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(ze.setTexture2DArray(ce,0),Ke=Z.TEXTURE_2D_ARRAY):(ze.setTexture2D(ce,0),Ke=Z.TEXTURE_2D),Se.activeTexture(Z.TEXTURE0),Se.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,ce.flipY),Se.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),Se.pixelStorei(Z.UNPACK_ALIGNMENT,ce.unpackAlignment);let Dn=Se.getParameter(Z.UNPACK_ROW_LENGTH),Ot=Se.getParameter(Z.UNPACK_IMAGE_HEIGHT),Fs=Se.getParameter(Z.UNPACK_SKIP_PIXELS),wn=Se.getParameter(Z.UNPACK_SKIP_ROWS),rc=Se.getParameter(Z.UNPACK_SKIP_IMAGES);Se.pixelStorei(Z.UNPACK_ROW_LENGTH,Wt.width),Se.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Wt.height),Se.pixelStorei(Z.UNPACK_SKIP_PIXELS,it),Se.pixelStorei(Z.UNPACK_SKIP_ROWS,ct),Se.pixelStorei(Z.UNPACK_SKIP_IMAGES,wt);let ps=V.isDataArrayTexture||V.isData3DTexture,Os=ce.isDataArrayTexture||ce.isData3DTexture;if(V.isDepthTexture){let Lt=Fe.get(V),yn=Fe.get(ce),di=Fe.get(Lt.__renderTarget),Yt=Fe.get(yn.__renderTarget);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,di.__webglFramebuffer),Se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let un=0;un<ke;un++)ps&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Fe.get(V).__webglTexture,pe,wt+un),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Fe.get(ce).__webglTexture,Ne,tn+un)),Z.blitFramebuffer(it,ct,it+Ze,ct+De,je,St,je+Ze,St+De,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(pe!==0||V.isRenderTargetTexture||Fe.has(V)){let Lt=Fe.get(V),yn=Fe.get(ce);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,te),Se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,ae);for(let di=0;di<ke;di++)ps?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Lt.__webglTexture,pe,wt+di):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Lt.__webglTexture,pe),Os?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,yn.__webglTexture,Ne,tn+di):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,yn.__webglTexture,Ne),pe!==0?Z.blitFramebuffer(it,ct,it+Ze,ct+De,je,St,je+Ze,St+De,Z.COLOR_BUFFER_BIT,Z.NEAREST):Os?Z.copyTexSubImage3D(Ke,Ne,je,St,tn+di,it,ct,Ze,De):Z.copyTexSubImage2D(Ke,Ne,je,St,it,ct,Ze,De);Se.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Os?V.isDataTexture||V.isData3DTexture?Z.texSubImage3D(Ke,Ne,je,St,tn,Ze,De,ke,kt,bn,Wt.data):ce.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ke,Ne,je,St,tn,Wt.width,Wt.height,ke,kt,Wt.data):Z.texSubImage3D(Ke,Ne,je,St,tn,Ze,De,ke,kt,bn,Wt):V.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ne,je,St,Ze,De,kt,bn,Wt.data):V.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ne,je,St,Wt.width,Wt.height,kt,Wt.data):Z.texSubImage2D(Z.TEXTURE_2D,Ne,je,St,Ze,De,kt,bn,Wt);Se.pixelStorei(Z.UNPACK_ROW_LENGTH,Dn),Se.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ot),Se.pixelStorei(Z.UNPACK_SKIP_PIXELS,Fs),Se.pixelStorei(Z.UNPACK_SKIP_ROWS,wn),Se.pixelStorei(Z.UNPACK_SKIP_IMAGES,rc),Ne===0&&ce.generateMipmaps===!0&&ce.mipmapsAutoUpdate===!0&&Z.generateMipmap(Ke),Se.unbindTexture()},this.initRenderTarget=function(V){Fe.get(V).__webglFramebuffer===void 0&&ze.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?ze.setTextureCube(V,0):V.isData3DTexture?ze.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?ze.setTexture2DArray(V,0):ze.setTexture2D(V,0),Se.unbindTexture()},this.resetState=function(){oe=0,re=0,he=null,Se.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var uo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var jn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},MM=new os(-1,1,1,-1,0,1),g0=class extends ut{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},SM=new g0,Es=class{constructor(e){this._mesh=new ot(SM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,MM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ph=class extends jn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ln?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=us.clone(e.uniforms),this.material=new ln({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Es(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qa=class extends jn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},mh=class extends jn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var gh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Me);this._width=n.width,this._height=n.height,t=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ph(uo),this.copyPass.material.blending=cs,this.timer=new Ta}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}qa!==void 0&&(o instanceof qa?n=!0:o instanceof mh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xh=class extends jn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Xp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var fo=class i extends jn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(r,o,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new rn(r,o,{type:mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new rn(r,o,{type:mn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Xp;this.highPassUniforms=us.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ln({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Me(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=us.clone(uo.uniforms),this.blendMaterial=new ln({uniforms:this.copyUniforms,vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader,premultipliedAlpha:!0,blending:ls,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new Qt,this._fsQuad=new Es(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],c=o+1<e?t[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new ln({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ln({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};fo.BlurDirectionX=new Me(1,0);fo.BlurDirectionY=new Me(0,1);var Ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var _h=class extends jn{constructor(){super(),this.isOutputPass=!0,this.uniforms=us.clone(Ya.uniforms),this.material=new jr({name:Ya.name,uniforms:this.uniforms,vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader}),this._fsQuad=new Es(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===Ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Aa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===or?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Pa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ia?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ca&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Za=new $;function oi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Za.copy(e),Za[n]=0,Za.normalize();let l=.5*o/(o+a),h=1-Za.angleTo(i)/c;return Math.sign(Za[t])===1?h*l:a/(o+a)+l+l*(1-h)}var po=class i extends nn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new $,l=new $,h=new $(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,_=new $,m=.5/o;for(let g=0,C=0;g<u.length;g+=3,C+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:_.set(1,0,0),d[C+0]=oi(_,l,"z","y",r,n),d[C+1]=1-oi(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[C+0]=1-oi(_,l,"z","y",r,n),d[C+1]=1-oi(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[C+0]=1-oi(_,l,"x","z",r,e),d[C+1]=oi(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[C+0]=1-oi(_,l,"x","z",r,e),d[C+1]=1-oi(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[C+0]=1-oi(_,l,"x","y",r,e),d[C+1]=1-oi(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[C+0]=oi(_,l,"x","y",r,e),d[C+1]=1-oi(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function mo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ut;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=qp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let p=qp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function qp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Rn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new jt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let _=h.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Kp=new Float64Array(1),Yp=new Int32Array(Kp.buffer);function Jp(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let b of n)s+=b.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,c=Math.pow(10,Math.log10(1/e)),l=a*c,h=new Float64Array(r*s),u=0;for(let b of n){let x=b.itemSize;for(let I=0;I<r;I++)for(let X=0;X<x;X++){let F=Math.trunc(b.getComponent(I,X)*c+l)+0;h[I*s+u+X]=F===F?F:.5}u+=x}let f=1;for(;f<r*2;)f<<=1;let d=f-1,p=new Uint32Array(f).fill(4294967295),_=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(o),C=0;for(let b=0;b<o;b++){let x=t?t.getX(b):b,I=_[x];if(I===4294967295){let X=x*s,F=-2128831035;for(let ee=0;ee<s;ee++)Kp[0]=h[X+ee],F^=Yp[0]^Yp[1],F=Math.imul(F,2654435761),F^=F>>>16;F=Math.imul(F,2246822507),F^=F>>>13,F=Math.imul(F,3266489909),F^=F>>>16;let Q=F&d;for(;;){let ee=p[Q];if(ee===4294967295){m[C]=x,I=C++,p[Q]=x;break}let j=ee*s,te=!0;for(let ae=0;ae<s;ae++)if(h[j+ae]!==h[X+ae]){te=!1;break}if(te){I=_[ee];break}Q=Q+1&d}_[x]=I}g[b]=I}let U=m.subarray(0,C),L=new Map,E=i.clone();for(let b in i.attributes)E.setAttribute(b,Zp(i.attributes[b],U,L));for(let b in i.morphAttributes)E.morphAttributes[b]=i.morphAttributes[b].map(x=>Zp(x,U,L));return E.setIndex(C>65535?new Ks(g.buffer,1):new Zs(g,1)),E}function x0(i,e){if(e===Xu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===oo||e===ka){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===oo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Zp(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let h=0;h<r;h++)c[l*r+h]=s.array[e[l]*r+h];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var _0=(()=>{try{let i=new URLSearchParams(location.search).get("q");if(i==="cao"||i==="nhe")return localStorage.setItem("nt.q",i),i;let e=localStorage.getItem("nt.q");if(e==="cao"||e==="nhe")return e}catch{}return matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"nhe":"cao"})(),He=_0==="nhe";var $p=11,Ae=()=>($p=$p*16807%2147483647)/2147483647;function y0(i,e,t,n){let s=new Float32Array(i.length),r=new Float32Array(i.length),o=2*n+1;for(let a=0;a<t;a++){let c=0;for(let l=-n;l<=n;l++)c+=i[a*e+Math.min(e-1,Math.max(0,l))];for(let l=0;l<e;l++)s[a*e+l]=c/o,c+=i[a*e+Math.min(e-1,l+n+1)]-i[a*e+Math.max(0,l-n)]}for(let a=0;a<e;a++){let c=0;for(let l=-n;l<=n;l++)c+=s[Math.min(t-1,Math.max(0,l))*e+a];for(let l=0;l<t;l++)r[l*e+a]=c/o,c+=s[Math.min(t-1,l+n+1)*e+a]-s[Math.max(0,l-n)*e+a]}return r}function hn(i,e,t,n={}){let s=Math.round(i*(He?230:380)),r=Math.round(e*(He?230:380)),o=s/i,a=document.createElement("canvas");a.width=s,a.height=r;let c=a.getContext("2d",{willReadFrequently:!0});c.fillStyle="#000",c.fillRect(0,0,s,r),c.lineCap=c.lineJoin="round",t(c,s,r,o);let l=c.getImageData(0,0,s,r).data,h=new Float32Array(s*r);for(let x=0;x<s*r;x++)h[x]=l[x*4]/255;let u=y0(y0(h,s,r,He?2:3),s,r,He?1:2),f=y0(h,s,r,He?5:8),d=c.createImageData(s,r),p=c.createImageData(s,r),_=c.createImageData(s,r);for(let x=0;x<s*r;x++){let I=Math.min(1,Math.max(0,(h[x]-.06)*5)),X=Math.max(.35,Math.min(1.15,1+(u[x]-f[x])*1.6)),F=[255*X,196*X,84*X],Q=I<1?1-Math.min(.5,f[x]*.9):1,ee=[112*Q,9*Q,7*Q];for(let j=0;j<3;j++){let te=Math.min(255,ee[j]*(1-I)+F[j]*I);d.data[x*4+j]=te,_.data[x*4+j]=te*(I>.5?.16:.05)}p.data[x*4+1]=255*(.24*(1-I)+.3*I),p.data[x*4+2]=255*.92*I,d.data[x*4+3]=p.data[x*4+3]=_.data[x*4+3]=255}let m=(x,I)=>{let X=document.createElement("canvas");X.width=s,X.height=r,X.getContext("2d").putImageData(x,0,0);let F=new on(X);return I&&(F.colorSpace=Ct),F.anisotropy=8,F},g=m(p),C=new Pt({map:m(d,1),roughnessMap:g,metalnessMap:g,roughness:1,metalness:1,emissive:16777215,emissiveMap:m(_,1),clearcoat:.35,clearcoatRoughness:.2,side:ft});if(n.cut){let x=document.createElement("canvas");x.width=s,x.height=r;let I=x.getContext("2d");I.fillStyle="#000",I.fillRect(0,0,s,r),I.fillStyle="#fff",I.beginPath(),n.cut(I,s,r,o),I.fill(),C.alphaMap=new on(x),C.alphaTest=.5}let U=new Bt(i,e,Math.round(i*(He?45:110)),Math.round(e*(He?45:110))),L=U.attributes.position,E=U.attributes.uv;for(let x=0;x<L.count;x++){let I=Math.min(s-1,Math.floor(E.getX(x)*s)),X=Math.min(r-1,Math.floor((1-E.getY(x))*r));L.setZ(x,u[X*s+I]*(n.depth||.07))}U.computeVertexNormals();let b=new ot(U,C);return b.castShadow=b.receiveShadow=!n.cut,b}var _n=i=>"rgb("+i+","+i+","+i+")";function lr(i,e,t,n,s,r,o,a=0){i.strokeStyle=_n(o);for(let c=0;c<46;c++){let l=h=>{let u=a+s*h*.19,f=n*(1-h/52);return[e+Math.cos(u)*f,t+Math.sin(u)*f]};i.lineWidth=r*(1-c/56),i.beginPath(),i.moveTo(...l(c)),i.lineTo(...l(c+1)),i.stroke()}}function go(i,e,t,n,s,r,o){i.save(),i.translate(e,t),i.rotate(n),i.fillStyle=_n(o),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(s*.3,-r,s*.8,-r*.7,s,0),i.bezierCurveTo(s*.8,r*.7,s*.3,r,0,0),i.fill(),i.strokeStyle=_n(Math.round(o*.45)),i.lineWidth=Math.max(1.5,r*.12),i.beginPath(),i.moveTo(s*.15,0),i.lineTo(s*.78,0),i.stroke(),i.restore()}function wi(i,e,t,n){for(let s=0;s<12;s++)go(i,e,t,s*Math.PI/6,n,n*.34,170);for(let s=0;s<8;s++)go(i,e,t,s*Math.PI/4+.4,n*.66,n*.27,235);i.fillStyle=_n(255),i.beginPath(),i.arc(e,t,n*.2,0,7),i.fill()}function In(i,e,t,n,s,r,o){let a=n-e,c=s-t,l=Math.hypot(a,c),h=a/l,u=c/l,f=p=>{let _=Math.sin(p*o*Math.PI)*r;return[e+a*p-u*_,t+c*p+h*_]};i.strokeStyle=_n(190),i.lineWidth=r*.3,i.beginPath();for(let p=0;p<=120;p++)i.lineTo(...f(p/120));i.stroke();let d=Math.atan2(u,h);for(let p=0;p<o;p++){let _=(p+.5)/o,[m,g]=f(_),C=p%2?-1:1,U=e+a*_+u*r*C*.55,L=t+c*_-h*r*C*.55;lr(i,U,L,r*.85,C,r*.34,215,d+C*1.2),go(i,m,g,d-C*.7,r*1.25,r*.34,165),go(i,m,g,d+C*2.3,r*1.1,r*.3,140)}}function v0(i,e,t,n,s,r){let o=Math.hypot(n-e,s-t),a=Math.floor(o/(r*2.6));i.fillStyle=_n(220);for(let c=0;c<=a;c++)i.beginPath(),i.arc(e+(n-e)*c/a,t+(s-t)*c/a,r,0,7),i.fill()}function Ln(i,e,t,n,s,r){i.strokeStyle=_n(230),i.lineWidth=r*.14,i.strokeRect(e+r*.08,t+r*.08,n-r*.16,s-r*.16),i.strokeRect(e+r*.94,t+r*.94,n-r*1.88,s-r*1.88);let o=Math.max(2,Math.round((n-2*r)/(r*1.5))),a=Math.max(2,Math.round((s-2*r)/(r*1.5)));for(let c of[t+r*.5,t+s-r*.5])In(i,e+r,c,e+n-r,c,r*.22,o);for(let c of[e+r*.5,e+n-r*.5])In(i,c,t+r,c,t+s-r,r*.22,a);for(let[c,l]of[[e,t],[e+n-r,t],[e,t+s-r],[e+n-r,t+s-r]])wi(i,c+r/2,l+r/2,r*.44)}function Xn(i,e,t,n,s){i.font=s+"px Tho, serif",i.textAlign="center",i.textBaseline="middle",i.strokeStyle=_n(120),i.lineWidth=s*.07,i.strokeText(e,t,n),i.fillStyle=_n(255),i.fillText(e,t,n)}var jp="data:font/woff2;base64,d09GMk9UVE8AAE/cAA8AAAAAYwAAAE+IAAIAgwAAAAAAAAAAAAAAAAAAAAAAAAAAGYFeDYG1axsgHEgGYA4IAIQMATYCJAN+BAYFgzQHIBckGH4b+GEF020eSndCUK0+Wp09wP+35IbIwJcgcy/uhmDRNGLRaVLjNAwLbtjY5PAcEoJjmBu31Oz6cr43ScLv5/N4bzcUu/z1ox1VElRIEE3R9Kvu+09TpOrukMkQ3ZHRZMOYURuaVLN0ORohyewAbfP/Cg6O6CPq6CNF0UbFxKjGVTlr0S6iddH9Khb13t9cxfOz9fS/WZWVF96yp6lO1aOnuMm69ahEnIgScYgRI4EYrSO0rav8ncqbOe6GbQM8+2ckQXXb+0+ygDKKi9IkqKbA8wAgkEDzm++bWi0prifdlyd5r7t9nTokDAwAGEhgS24saBBRSWzLIBOHcHMZ4gxhZa8XBueVMPEwfp5f2/8feJy9D3vpC4e5b7z/bcUujBojAgOD61XvtQLMYSipmSFzwKFMwOBeESvAiMaKhS746hwbP0gYUphlAEFBCQz4379La6jfU93dr4luSh6EALGTIWDHwQ5gh41tIgUAHGaHcYaPVEez6/8/v5z/oH0wa9b/FzkVCyqBmibBfDGIeAzx0YgbohE8CeJpqLjuO90vP019pe++Mk5JN1LStdSiD3ARLSGnu79Ol2HLHT6pQ/5ZkjqtLEudA6AGoBbAQq9OpcNyppMuudPu8jfL4ryUfncm27SwgKDqJlLU1nU83FbVJIO3HLPua7PAdkABJ/mvCAABAE2znKOhQ7LDrztzbWtWdFu34fmybuteWyvqztzAwQnp+FXbrum2ovrmkHJ7FS2jZVsRXI2JS2gqMNdFXEt02QWBrzrqC5lXt//ThDevWa/WuN6xBSQqCf85B0CnNQCkkCNRlDWkXfflm1xhl83OC2fNgKI7hyDsg/yDYibz8Acl+EEFfVDDHwTIfOOPzu9fbTYTKgHg+0+mq6B+50i0nWlQpLb9TK9Ap/AUNEAqu75dvfPS5L6Z2VvPsiqteUz7QQhLdLeJbPZolLP6gEWNbXYQ0r3a9E9BMi/TCRxTE2k2pA7Onv3BFOAm32BKyzE9Pf+uF9Rz7VkIYy+8f3NqQ74OeH8+qqV7uQAgFBOfhJKWiZVTKLc4Zg6MEFZWUUWDaGDGNDPNs9Qq62223V6HnXDWZT/63W0PPPLcW5s7ACGAlByc5ouVepuPlVtQVFIeR9AmU4QpEEdaUU1b17o9LJHJl2osTlp9QBhINEyyfKnKYHPbw8bFLyIhq6hMIBqYNmGKgYpLK6ho6uhatQVHE6ksvkRpxIaHkM5kJ0VnONudH7+Wzr7h7MzSWvHw3KmoM7O8cfbyrWS+1hkvNmfeijLqrTucKqxsaOvJ3s3dhJ9YJgV0Loo7lMAmmZp51BanQnCg07EgqGqihwSd0V1h8KR42GAjQwkhghCuuIs84uFqYmwV4iAHrFFEcahqJi3z4xJQTGJwYKgD4mPkhhBnszT4gm8gEC3V3+WAvDX23DGV9Ax0Ck8kdMrYprJCaQ1GAeUqEIQQJ8c1zY20e738atoCfXplPDCHFVE1QJ4kBA5McxybEO3o0FWoHCI1MSYVtcbj8TQLQcEgoCCPEf9vtVbzlzdkEoJKpXpRophZ6vGkOMPKxHYeLs+w2XqOF6qroDBeIcEaDeZcoIJbeTd3k5Z4xCqfLxPBYUPw+wYuyAh4apgwBgAzBU8MM7GTu0+rWPTyblcTYwwrYAtXdQhsa/DcYMASi9V4QKd4/q0weOxqGSKDzElzEgB9y1WiaBaTcl57aIZzEqTPlZjKINqCdKjWnBWFm5BssZAR4EkWahpm4Db7nAKYXcJPOpMCYQ02c9glvYMRBIUWVmL/FEhrR8uInaA2MsHIAltMTuv2LClfBt4CaUIZUQoE/QMv0JEBdpmUIGtgK2EJJREkN7PSWizRrCSUtEB2dMvM+TKnyWHFNQ0LgIhNAMDQdO6aohpdsLOzeSIpAYE3ZUEUW0zMl21CA80ggFTo7ssyrC4xcQOcRWwIOjwxLpwRZjtQxQc0grnZilwUcyhsTeekmECnJCrAU602NlDATUG6lslJFWHMD2bNTaErODHegJmQ4OJSUIKBqGbcej1EUQ0s3YKwageio1Rdh4AykiBJs/ZvqgiTwGFFluoGWCkrkMZVJe+dtjX44XoYjrirC+shwsvigSwLJWk4JBEbDoCHfADwg/EDALAgdQI1WWS64yGvSGD3JMzet/lsmAQJfE9xFkGw84oihiGk8IJDKW9UZlgoUgPsgZQrreGDHS+GSb2a2jd+SR7STgVut0Q/YdEdXpKHPCYzv5ucfPAcbg7u06DVka40X9R8PD5aGi1NlhGWjVYfW6d9rsPivNXNc/0dXB26OiwivGJ7sX11C90F7kHu7XGKuNc7wxPtieUuIuugO8fzqOcvzyvP+9yoAFJiL50bY5bzK7WVRZyzsm1oguATwsJDjc/DXceqJ0UFZS790Vm2smjt1lxtnr+hwCDtMPG5mNMwo/lvkwvRAqXDavg9so9ylPKRWkr9x2+Elf7bvJNxLCf76pPGjefz+IcEhcKbKFfUi69TVLpS3kuxTGlWear7q29ZnyZSR9Hl6N4bIo39TY+TExajdZzNYKfYfy7/c64PrOhg1+eQaWGtwvdFto8a6e6OiYgbaWLb/lsXZgeXEP3ZTgNCoUUVjLVuhjXhdfUFtu7qeJyACE6Xl9jOE2MAm/KNpE4gKKdpLyr66YoGzyq93WvYQSmwUZpyaN57s48cyWQi07deyOFJnifiiSO8tydQro1BddDVGBc9UdcXI7BjppAXYSHVBjP2ntkcJk10f9ZPlQP+L8ZeV98o6sRWHWANnG/ECmnesTLTXQTW1qqeyyerVIH6zltish2dOtk6X7vG2aK2Og797fdCCQOCYPkODW55re+DaeFT9QW1/rW23dglQkoQaizl/9YD+fD5H7ylrsCTHjGF0kZqaMoTOtGCzRGEvx2diWQNbjlX6s9j5IxHW0KyltGpU9MfOdG6ULvOd0lj7lx9ui1aS3r6bXpDlKuvNFIJmu/RfgyFi7CwIpxS3fVKVqCD5PyWWj7TIhw+T5N+TUtxrvObCUlNQy1utgnA0P/Tm5Se1ZEl67j1w6IsN2HqcPmBh7fI0zivCW/qXtK9RfpX2mb7C/cWn9hdvQZgZF6kSJMYb2Kp4m0tjtXEJvoJUhXnl2tu8IwCPNn5hl6aoTmrOfW+FwZRK/L2K8HknYm1sWiIuVnEMCky6s4q4cmhGIzf+qTa6ZNH8T88EBm0Goe4iKU58gLdF7vglqZ8Gc8M5OFiS3tTz+sJaUxHkwKEjhTMyUOso9CW7kxNJ+d5hqhJSKDPgU8b7+2JFTD1vHCdW94vSXMS07IPttwil+OcGW5Rb9Dyn0yfmdLpUVSTCTX28tNrR3+M1c1NlhPrq8GXzQmfrnr96rXnC5NxbNhA3sS/PROE1hgiLcZLDNW/pXlZQ+4rnN3tpVNv8fwiPN35ogY1w7avul3lXpG7d10MWmOeG4b2AkMRDcMWECddiv/xgYjA1cTlD7Dxsv0X3cFBbeDTn2UhPvmITY1HKbY1C8AIf7NrgAkExkO7EA17hssPrFUExwf7g/MJGQ6GRmEIRSCmSAST93Eebq9G7pMOqo/lFNfyFEC9dStzuWJJEy80WDttabjvvZImVWDdnh4n5fTQtBxQJ8Uk4Pw2zoS5ElucejpmAnNWc8p9bww8y+7cYcHEXfG1saiIuVnkKCk+6nnyCVseU1t9L7Pw1/iShX9dIC5ctmQZeywbKyj+1Zs6GIRKxDDCKP8S/6u5P3y369GhT5l/ZDKVkMp0QgRTYvx53FEkwPjLPyelYpvrhIP480t/NQd2/3PO1bCLjE6nqEFEGYmUk2hnaHsAloTbxLC82v2GMOIR5KAeDDxoKgVV6Tozk6sOteIiKlbioNWILU3/3zhLWB5JITjoq5kHmRNTPUMHYJnUUfNRCobmseTTa6dOF1RbYOJKDQf6OmqXWTrETXrIIYNKcvANg+RFsgbnDZJ7VkHdGBUgYAIJoiESbr7p4H2GVMX/Pwo3oRReY0lgsIIAks9l61vO5DDE1eb2SZJHSOLZazKf0guQJSGB+bbCSrBqebEFBm63TvNoeHaaKzoYiip9kEYGI1VxLwsbTVIUv+wkVrcPLvj0mmaMcJ5ciOyrFDUKbcEM/xXWi0Ro4YOGGpA0wggKCLe8VuT3qvC2Mr0ABIZ3juveizR9paxFsXHS/Jc9H2cxJWskyHc/Yds9aCnA2x0wcUFkNQEs5fLUVfU6Hyl8/K5+UocXJXKiYDPZNzDkZ7/zbF68jVq6w+P/8rMTl/cmqUD3a6pmwIw0UZr0sTvzqzoMwbf7fw8O6POExBiNWebDmKv2KaczVFh2qGeE2iNZD1rXgcM/XxoJf3YBnPB1gcOxkSRdam40bdqBDw81iQJ1RUB/UloaOg6d9U5CUnEOftznk/yvYgF0+BUWt9r/M2zV1X9vz4ieKBGsNnMppBmFUEk00yx8tejq1skTwFJU8rf35wm8gV+bVvP3DxYR1IitsBGEiMe75o3va/KceTGv7Nzs5foVUU/cJ3OPqTie2klsl1VMdBsw5N/1iuP4lcet2uXANv9+v/jZ8f5VP9Jh+BVawCDdWk+tjjPBXZxW1pubWenXPW2xhtPGu2AkMJ0D+6vtSglG6Mymuv75Z8+MuYggGrOW3JeP6PEH6I8Fj+rwQprEiTr8uure+NDMo04ykhGzzVbImgA8lCb/Z+gi6DFNWSuVejbuzyXtPAN2oE2Yfx2vQi0MuI5HiBeGmks5J1rT5Wk/4+fPHRtyjlMU4H9zlH3YFn2MfbRAa7FvRCVx9jqSUQhAUParN20I4L+vCT6GVpTL0eAkhD5iRSZ2gb3w7p86rma97ZAuedF5V+f0LrLfF/9cKNzCj8JJZw52Gagr/Ohfgsl6m0qY5OuTJ5dm6jEqkNKP0AEz9sFaXKdsPSCL9j6YII4czGEIg5U3f84fZ6q6in8nf0DR/E/rxg7fsihGEb6Z/uzCuf3EQ6lGtlkrXV6w7/FEMlJ5aDOFE56fZeiuXmrUobybIwfHnMHkKKPkgBR/PbShfaHyQjJqayYGVkPUG44IerncUr0p/i8D4W6Mch2LnIyeBl+KlbuB7Hi1UIo+75knmMNC0fosR/j7M2ghk52LX+DlEdRSbc9aYVgWnlJTh7ksTZbCr/5Ik9Y75Oi8uSCUDd+rfkeFCr6Vwo/7yDe8EsRo7fdSe/VIIwmPVve2K+WXztSpCv1r3vGTc8PISdavhvoNMRXmwJd9XnL6UHnH3gkpMKE5Drt7N7wUjtOXmqpcb8pLMyuJxZJKiGZ7VavRwRG9ncJ2HCCYZmaRowkFUkBKhlm44q/Xl9rAQn1+9RSjKtTJtthKTJ3e7qLW7d2L7YtAjxpIzzm8PcXfSH/ouE5mGJY8Zqc3D3ECvVUkL0/165c4KGPxMsq+JheXbLqRkNT8rgGoflS+9Y3v8Zp0PdGwOJcrHkHBMrTQCG0NCPc7t9aXn5Ef/q3eoOrxmtP0iGA0RQZG8eR0oJvGG4Vyhvqe2bB7IlyL8abSZhLF9tKSiP05zgo6R9jHSoPlcQxlzLgvVZVzg1rlCtaJr0pzNwAh54LU8sboVaAfmOiVwWqo+VfPopkjAbca+e6kdm2Mfxb1XD5TsWH+NU/N3ekyNjM0YqfJ/yjHJKsQiiJZWrL5cyEEdc0nOErgscUWixjovgJqTt9nM3nbTyGYnnHA5oDKud/cWJz+Y781I6pUOHGUTqui8kKuvNdx04niqfQ39jbHFbbLzrCrbL/V+yvYxxFPwyDaYEpF+SJUuI43f+A2RzHAwjfl8zevJmTda+ZNdNGy8JURp3f1rqdJf4PJCP+PvwAdi9Pk/6xIkWU7rIuqNG0wIGM/8mSTPVHtxCGExt0uPbCbPF2fyYlLBVFAXnQE0hV8RyXQaSYhAnFAZOEPD72bjvlZlESDqM/3XrzsQrvSZH+ZSWZTRgHZ9WbTOxYFq3+wfT9hw0nx8B+d/cy1wziEQol+raGVAPRZGXMvS6BhkGzOD3RVaclosLNAX/KHTHeuYRwNsclmn0x7U+7BJyaOAZMm0PzlH2zt3X9Bl4jjzSZ3IkySAgX4SEe5bAjn3Wlx+smTpKzUZFqVEWcEN3XaQNDvquHb2gEKlqU59n/BYxn1mYO/AL3P2a3uAT9VmXQ19XAT6h0g/vG3cK269pybv+oR0uWG2xg7Yk3k4J/0LcM4dfWLU17lnl4XTeszemTMjAB46d0TJy6WHsxVE9UbY9EAAduAO5J+/ItusHJQtDFfyOOOUCC7LDM8WeidtnjfVDlWFqew4qfJl8hW3TAt1fbii5GcG/WP/cftJMiRAix8yhjVbl/7LV3CY+u0Qm88m34h/TzQ25Cs1pkH9Bnb4brjy29EOb9cMWOpUH+3GZuNEfFEv0t6DQSBjPpNsY4TZT23jjaSUI3CdAzwcYL/V9b7p98dRcnh9ww06ZokxBRAeAQ0d5Mim42H6oOP+uf6PymwFVUyn9I1J5xohqbcHeMmObCUNS4/FDVzJN5NRi5FuXudZXsRyEYjzj+u3+a9+mResbGeEGVTOekrbLpqKIZIffm2e8f8Iwy1jKUeVlYXJLjw0qY2zmpZ3N4GPJiiUuuhu0CdGm5XXYf5VzM7p1jGj9aGdtLi7ssI5Mp/jsORj0RKCXNOHgbH3IOD+dZM/X8dFt8py6PGAugz7i/ub6WeiUuW9Pyc10gnuXvaemqH7oMPOtuzZ7mJZPpfTw3pNGho9LQAaOnD0+ev5G4vFqpcJ/HKtGMHM4lw594L2TzJc1mePioEZIFybwipI/Fapd3qzrx+Y/rjTdfLCsGaDRQcYdGL/f5yaK9opnY98n9v8kMAiURk8OVm+qHm+FXPWG6OCEVL3dhkis7QsDUBZLORz4DX2LmwFWXlsGwq365jW3GAGoHBuNBfINJ30tGwux/8DcKpCVlvMZtmRmzxqMbNNjA5kqVLzedeczBwvv9BzZVpld8atL1faBfbiDejAEl5t29/KOE4vhzPmKWdBnVebKIyGHJTZu3pukDWr6DvF76/dW0pp1oapp4MNK9nX1WNRB04Pnr9nxgn/XDKgcJ6eIfN3kCDWw3ofBWMCKwJedk8N7Xzkg5rIkcCyDmorAZnm4Zas2tZvdQSoHwZT3aWOrSGny41RuA3uZPgdNHqlxlM9pKiUdVSAAG5WSs3JCD4uERCxISOJvM3TZK2WHYz9UKpm8+pVCXEYwDxhgwFdJmL25cq3QrAT7BKX/bpySun9k7kg7aOqacH4uk2KuELK4VSDi7fHZxVpYldzFBkQCx0YaCQ5J9pUgeZtcuytbQAEYHligCzdFYozrBQjUAbrRDmR3G44jBnNn72SvnSPMzbObrGI/wNrgFxIHAExFFIyYLUNYZP9HHXTV96eB4WqTto5vdOtE7v9CgKiICLxfwLXEcmpv7p5gql43LvQZryEWI8Uz/V9M3E9dylorjEyxzyydAZ3JxQpQbSZVkowlS8U7CXWk/+6b9tWTyyAw8E1gir6kmVvXgQS0wKf/hXHUTv0/fRaDOH1r58fe+amBFqKoYCiFl3cGjwyTO2i2b/9KDbj8t6XcsDmDIzV1+WsMrKhGXfZOlPaB1FFGV6GgafQD4Gctvp5eJcsZrLh11kEk99ztu9qlYtVbTsseiT8teaW9XshI0M4kEbDadT2olqUrUhuD+UNqkNZPJSbVE0TV/kBI6a4rP0PgzqvWlvdK51Eg+6JVr8wdjmsX3iNKZhhI6KPj13dm9xTgwSxP50a6ez+8qYZvbPbtvEeGQFscJO2uwfVxZe90IzRVvxxrGrK2hi6KnT0wJlSVi6Np0ejItx0eC1BIA5N339HQnnbGNes1zKRokwaJUKvhWfpQ1aabOPYbMy+TjBQhjcDF19tSZ8Ap9IIZ2FSMqwv0jxvKdrhasjfKroh1goLdkXFmeb/LjYdBRv6/gOJr1Gvvi725clJeUj1vIrrhMHhZHKeNoJZfgJcO+B9OZlznL4oKqn9VzVgTraXqPsy6QC0TS9Yr67ZWm2QNsaCgXcDM0OikWKZ/0VqfDQ51p/Uxyb/eU8+U6E5eBs6KlBoHux1rthZPBV37PbSKGPDpY/EXZHVqWgE580fZbUD3etH2XiprVg3rzyllgRQk2DAvRbYfQGvPDXt5vUtXkULY2f4XIUudZBCQp0fGc4BF9r+lWxd0rypgK1Bi/r2Ov73EhIHUL8qk4WN+NIoiRD2ff7M03+qlSc3d28+9aZQmkz+H9Av2Ej54b8wTyaF5od51Y67axKNUw8NlBvyGDAtUYqThZLXMoJwyIRQa75D7vREOuO43PuBOBWI9dHpcOZYBaoESgLGFmfDn/LMA0rBRehdBMUuRP/VlVICgucg4w1E/r160Loi5GKANRHZMGr9d8bTBIi5Dxte1OpZyG55c9r40JCIHEZRRajnq2PTjYDK9G5AYxdIfeE6sE+8ASNRof6IkevrByHbt6wtTpw+okurilZ8OEJu81g8wWTR7dE3c5coZ6yapqA3SqtcnZh21YsgZJFJNvTC2Xnil4unM7nw1Q3iacFw5vuefqrXSaufqDaKLIny51qrQ4w/2v/NvvjmbVatSgiUDjZyLX4uZkpzuXQ7+YXBHkdbzzMonrMmhe4zkSnhbPjWeBkiTNujfMyXionsgqb41eBfmbkTvyhKS4qHFaLHfizAy3+EXoC7O5D/B2+0OgBwc0Hetq4FJGymoa1ZQcddGf5C3Dc+M1ffw90DjT8XC7+QcUH3/D6kfpSc3UEfkbftaKp2+2EFNRW5U1z9FrxeuYa0F3YJjxuCs5YJ+leRUdUc4CC08fZPq/yDSiaMscdsMPlvqn1M1aEfv0rFFuH4pr3j/EXrkzdbKzNAd6jO11qH+dMO/DJwRpRIJqwr/3R5hw4v63FV1qqgTgbE1Ahs7EK3RP8jtILb2OLRCvVYpninBRLVQtn5fqa/+tpx2zYTY0L1Ua+fO62adXs0kp3W0SwUYFo/WMLZvrc3F/2k47lvOBOgDCsQvmvwCtR7eaV37K5vHpeoFRzcO6fMjuje8V/NFChmZuvg0LsrzRuiOkfj/qZZqRF+abuMGdxxFgXHaFtjDtyTTf1agcEtmCz/IUOaLKKwl4hKMssFCTEXTcOrKAK3nysSFSohz9Lz85AdQeLi5kOkD/Lswm2NCh/GXnfbF3ezwQOvTAhD7GAoyAUfmODgxYGHtdoUwLlK0Nygykx1THLtdnlAcmMkaBRULBd1HhUxuN4uW+AEQSuQOv66HZj//CFbuj1Kkk6eWSYBdDXIP3U5fPFKEEGAXh47pBv+MCFYT0O2Mt5r3NDI9F0akUVE83y8jcaonrvbrSpDWNOeRsJ6EXRTQjKMAsNWbNspgqstEri2tG6rUBdef72FWvkn7Lo+J76TKmVi1FTx0PHpVy3dOms8M6y/bNLF8mjqK4KlVZ9f4EGB86vYjC2KFh0uya9XGnOXrdl7eAtninMmopSiUyjhjY0fWC4r86Lyt032u8C3QFKPobhGZid8exUrk/nE/p2emuWgjj+2xC10jd/4eLKPRCLMBfnicWoZTlWbGmOZ0wynCne2JnfLd1eilksZ/V/i420eHe+lW7HmwV1LxSBfw5FBIPy904/xD78S/nI0YsEErcQbVuayZmzqvZzbr83e+wwZ45Bhlta7FcWSJ1mNB2SYyvV0IMszfvuaKfLid3idZlM4lxgsdqYU54/+o0WaKboPUHT/97eljZMBLUxImjhiR3ASg96lIGXvuoxjqTduj4abebI2s/3d10UK4IpMiiQhn7KWvpXl6Xc1sjX01UxO0ZRDch+KJUivP19BpHM1s9jab9ooHzmfKzARkxVQk09e5/b3pwxgDxT/MiH5fv8o1jumbwaJ0ZCZObCnofHOAnBcqCbuTiSHMYZUvMtUXtQShsyUqL9Z0sz1VZNtEwYKjZ5WMfwb6RdzUFkGA9MWaQ5R2WDfTV13YcNvjEgl9pXc0H3fnttzGOfm+2dN6jMjENzoehIDLrWxJp9Y1hk8IoNobVFFoI1y7nbzE4UPrZCiiqu2gSkTpbyPoQ6B9OW6H+mNM3JNXCWO2ovwbTlejULFX9OlJ8cb7BL7MUP/N99LAQ98akKzA9RgKkwumtyJ4wc3YFcfDT8S0UNJnuuSu4DQfKXR0rYmbIEhsiznJp3/I8sQ23YO9bIwN3q+uKe84eTGH7fyr650LesSouHgZ33GLM3TOZipSPfRx384GrCXzNSmQGFeD6ZzYjsLCSaC7ImvGrlA7ntlVT9kbI0UiAKRmwBnQz8zJve0plgJVuWcmMxXU6URSSbOFo42qP/tBb6AoOTg327py8v3Qed/KS5PBTvgfwNWvW2yesLnGoNXjhgfjYHt0p0ByHsUa4bJo8AtJjKv30y1Ha7ikzVAnoCJilT5i54qV9plR9o6pSEgHK10Mi1xdwuhb2qBv3XKSGd+xijZgRQlzzeP3ep9RdLzL5XyvvTnQtxjQpBu0YvhnY00e5/G5kzUZdEh3MRGfIMKzzsbtv7wFCDUSeyKPtcDtZ2E0PQwEabWm45suqUT2XmXHoxuQKs9Eiqo5HcZtQYlKHusYDV2+l0Ry+4TSUqU5EXRx6y6nGjggqQ7hTtgW2KTLdhE/aJvyby6eRO5iomU4Zf+ry6pe4BRAb9VJCZJWY6Bbs05Cf53jjLsi1HxFeICHKyjNxMPdme9FPWEaB7NXzrdnFnwwbnllh3VGlU+8HyBQulrhhvKlGpKX4klO2fXamtN8ZTI3YPxG9Ua7dNHi52WAOWH0y+T/gfGZqDMPaQ14aRI8E8FnFAWVKWAJaxuPCBu9w2Jb5Xp7L8m8l6uloQ97bd1HnNmCtmBfEc/k7+9uLSSZDN4idOBSJhwJhKsZcULxGF6XUyNwviORd37nv9wTznL+t3vlVhF/Ce+OiP5EPwJyVpCS0JMFxkus3hl6peNf9d0Fbjo7mDfiB8NfT5j08O9e1bvLT4OGwDrRQlGahxVIrjg4R8D4oODlzm66z3DqS7IK+G8kU0XwRBBHK36OLBaYq83nPzIbYqMjidGYZK9Kilr+BvFlcJvIGMxqAJrmX4GXxdLEkg1drR5UR7cY3Aj3b9SSZx/lyFKBDzrLyeylt+PcDNORjggGHk65URniE+4On+FeSeacGLXKj063ElvRzL74d27Hp+rZ18kfCa4hXbxATI66ke7dqwUcDiIEZiSTSMxOSQ7cjbPfwO+slyDzukrfWVXNbrQKhLCpt7qYaja3gUZ38nQPNR59fDIpBYC5O7VeesJoNhirWkca3RrsClvVuoXGWKdiemnVapwzul5RWtQc6JsrNjx6RgrnGQpSkd3h1BUKZZ+HjBpbUTOyCIUzKK9F0Jvi8ygBsPrvxy5R9SbHq0y8HguYHHNSAyUG4dkh1IdoAcTnnC4PQYQFAyc+uGpHFbbnUpop7iL0mqEXCsWZF493ypm1sQ9aBiWrZOfvq8YdIjKSy6rMkOhZWkk7iWTKsC0Tw86tm4nOF4iT3PEHuf1djCgNyzAvhkJCajajNkoELrlqQfjDfeEngj3BV2KvNJRb61PlFH1fW7EVH2i6zIHtl5zgNmCLZU6t8qrtU8fcqBx+7otdboNF86J6D894uwFKDVAZNt5mDwbP8TJ6aFHZZlN7ZwKTu3OZ4ZTIiJnnkK9CR7bsbaDclv6uv5wbAn/NWbNhi8MEBaTDssuN3uTr3m74rMqtL0nmYoApFM2t/4yk6cq2BUgVj1sl/avcYVQWKUrVH9A4kKXhWzyXuVmRnpPSt939oPOFppAwM2U+NSIHRe6Yf+iAtYnOthQ5dx5zEmNtSH/CYBlF2IOCHipktcNguohjS2MIyazrFK92kIQbuA6gflFM9Puyu7L3wZLTvuJcNMtOzyysqupdsCw/YzAOYOWO/g0817FfR+dYfIhcMImN3y8EQ4RF8hMEYX0sxRG7HVpFdUhDiOn87c22URFRBhIwMpzvQXEHsMIkAXUO6wnimfkBzvH7h5itkQJXCOlisObL2XkKa2MXWAvUTjT3puGAmWXV5e3rM1S2DATgZB3BpTMEsW/HX+2wlJYeUgPzA/j3Hl7HrwgKhEAeTQuFN0nwQvwn+VXmbaVN//eJr5TROF40ip/RwMmYCJBrEkPm85ySyop1h5UHDU9k+GgdS+fgwqVHBVDQD6ppB775UARDOR8e+SFYTNbnWuV1C7Jv1J9opNERAwDZlrXl7c/ssLnvcXRX/Q3j5XV+LCK4kD8pbW+9eWX69/UNSojmxPCNTr0091YiJ8X5PLMFSWonKb7KvRqE+fbQMzFs/LMy//8UpTfy/dhjbYQzzgi+ueh+oMZxe8ibTE6437humeqUi8+2UJ2Psv/Sla3vm8qG4A8taVP/a+Wz82y90uT8qMm//hOPUFXPrHxx3O9noUyT6ncXtkLtPkSZXx7fXBF/2QoMxtGbcSEr9sCxhutu3BD/rL6S/TZY1nPxVuL1ZXG/fUIpjlwIgHWM0FWaatn4vBtr2XqNvxoD2FTONpratI4Iu+gBHB1i1+ESFrndXAws//7O1fXc3XSos3C22r/HQkDf356FWNGditQbq5ZBbMLBKds3iekzSUGmx86nY8yPGbTNzgB27Z9XOmvCozPMMVI8/KjLZfrpQZXno+kCdljifnT6G8oMg2tABOJeyRpl0m1k8zcZ6PwpWfnqSU+SdMhAGbq4irFSUKcQa/5sg70mqFVvqh1GK5kv5x+7CXnjwpK3ZnBj7+PDCpGqhVyRmnQdOjCR0hwOh5HvkBgOmruBzPUWn8W15mwVS1vcA8A3EbuLIFrT0apPlx56wbe+0z4qGF9ZibsuatCRq7+27UoTMGHdqF60OZ8RxQax2H2P7tad7oH4FwOMFGkHsX4cEqtTZRbbFEqA3Y6C6W5x284PWE9Gpz9QW8iQvYJh1ImsR/tcvJDtpGkjYViEFBXTdkr8jb/YfCFN020mOa3WPdxaUPNnykgW6rrIiorpdeiPiT7fe0+8C/Y6g3oZTXRSujhvzekUYdgP/0T1mGyzMXO6oiVox1Bs73P8KoGyjfjOcHMp1MG/FV9XURyazND7t00p6mu6c9FyyUFld2N07YhiUQWkWUwz2huLrqxtkza8XJDo+BUCgvxN+iIc+odwvC9u+egK45SlYivgRFG5IHe5h0P1S//KG/LCQZcceK/fopOwnQ5Fn1bbF3DBfXtMxvbamQdpKu3ThSeGAvVkLTuOFsneTNczBtgBUxJRIClF1N7PLxTJ9qDdaLPKl+i7erN4gdqdqxSwS7AfLRxkvzgf8ZFytxMN9bvrO0s06R7avWARsZoBx54je3KE9GxW2aFj/acnavXotSYcRqVY/ZwPPo0QyvECLKi64urC0nVEsYetj4eRnUWwvPF1puaiyuIeSJgXsbF5ccXEh+bctp/zNn1VPGEq6P5lWHgiTUKSnA7eBNqtdI8El9qrfH+Ngyc7hWUoch98X5+eCDMQdHIekuTLcgJ2BY8sva2SOFJZsCNReZkBai9JBcELVR3PgQegnsQMrs5Xyw/L14CBfOQv7SdgFY4rqGfUWOv6ngvCziXc1OqqL8vgKL+CdG9X9gfGmDYla92KCBfVtcWi6MOw8nyaiQ0WgoBqK2xhbC4amJvv3ME6JbEN0YK6JNURhXm46kalWWEWeP5wjUss0CR2DUoe1MWk11boGlyxmFEp16xZsNHq/HXHUvZOBJCZtWZZsidJrbIVVqJNmQcF8/TuoQsj/WuEG0v08aubiw5GQh94zHHKct1k9lriHDihCiXDwLKbMelJP3x3lSBuISbMKs9lXo5I0FwbCQt8HtuqIHBDWPGRB9ob21tLIK8GSglHkUrxTqXDTXF9515V0Y+Z3jhe8hTcpBWVPvQ7CbvnsCesIQLUbZAuRVobQIRamIuCV1jQeUeEW+Zt7iFyFVadg9oOcq4rzQ+9EYvxubV19duipWhBBTt4AYjQo2Lde7g5p/OzOVaRQBdPrqX8K9v9H+zY/jxTJEzo+9c6S4pnXe9KYKZaBRl1z1vwUH9mMlYwa16Yl1PnYaFgywIIZHsYmwp24nOyfeo25qsE80l4IskRb/U66iXvyLsg9N6GDyp8V+nrQsHK11tGfafVmBPpQiKgOXI+MuDITXLg+JR/nD0f3slrOQtxxhFszkkuFsVNNo4w4ODz+zZYdoMqcGra4t6rySAFBkp595Q0K7lWZORvHCnL7hHJKxaYSftIcEMXM4o1FmLKc6RHd/sNyAxV9LNp6tLNlyKyFJV9WYSd1KBr1gWC6+AxC8hKyqjuGhRbtYlHG04gx74iNRVcqG3AcG5NmiZxlyuj7rBCklEMz6tOlPwyrPz7f8sRO0amS4MYZiL1k0m1Fe/Z9+aHD2eMod9Yu/NoAUeVy2HYiyvmkjTlRvcPZozqUy4r92SFDFLRsBRo43egLm/jW1Md1T/LAp2KjgkmNAs5rrSWdX7WTmVWlmf3Mbu3Rs53JrKR+zsGF7oSsMnmHPnHJgEGSpyb3YbwFFkqooOBHWfyfc4bdvaqjPtWRKhbt5aUhiwhnLD+gn7Gpsq5Oro28fLqy5tLO1qcLTMrnq6K4Du7Gy3jZaaInxwDLkOeJu+nfKZh9knGfix/uksTJ+OR9bLSnJNXBpod8mjZQUBGbkP+QrY17ifUl0IvVj/QRknfmLi3JQ7BwentEfL01jiEulfgpzDNxgxd3ktpUlnvRhHqz2hKTNsqiflkUtTffFmn0S8+8uSLh2iiuLUe3cppGf03t6p26SGwJSw45ky0ZNzQMIclK6L0p+my2yONjEvEAiGGUrVEDRBE09qCwtSnervSo7D9sV2dWUbWdDDViPzxf6X/0NDUgEiRSQbs2HnsE95UImYqGlwdd3lJYRN083k/Bs9azG5bzlUpWqUL/hFbaEhS2PAOQN7WPSjcyeDpljS3Yw0jJgS0z3a/IgpnAhUwxJnlUmogeJBiR7FD1IYY9VMxy4y2dcQw6YIP3PmzO4YI2kGsRDKFsH/CGUVCG+5LMVGvfuF7q7X2DvF3hO/JSArRvnRa8Vr7DCE9L6cBvivg2yd9Hek6qkO79k7PkqWZiucknAveFmpEVVpBl68eliwSh9mXsbl9FY76VlRVN0Lzke6c7no//CcZoANLKroHROQIgkHs0aRPr7dPd+xaw793OF7RMNIRbkEeA1OgLB2yKxUN/mBUtLD0ITzzcX+i0ZxG/Qmg9N7ttlJkuwJM89Tbg4dY5MyHPDyHFA9yb/xyzsg9/K7a13dD02aEaAiboLFyvCjYzLzTNzzftnheXOrvC0U/C6U4ikjy5eyWUG/4iB21uxQYcybxlffBo1rLYrJp6bn11ii5mopekE/HO2A8928HbHb9lcpcnoTC8ckFEEVQVSxyMON5Tu8/d0v7yH3PAVTgt+/ETfcfvhPVJ/YMkYIvdetSu8GyZtmQj8jT5J+RXPMRDQYjy1mxWz4eZsSze2KtrhZvs6LEEjf9yRVn411RREP6nOsoXeblxLvd8dFKRywoGZ1dp6YZWvFYtZzl/fV8dQYVyrADT7a9ijxV44xXw8EEh3QhaiEvdS9S12A4KR7SmR1HIe9j+9VrttzjLKq9UOP391ogoo2iqHK7wHQAV7d/55JnH27Ml3P7UEieLAGNQIBzxHkFgXe44PrYpJUyV+COYLfGYDyZqRi+AlcS57sT7XAha7nEtquXiHpVeFTtVdqvYcqeiwbfRen4rROw0rkKbbyeIuqyNGW5Yf1x/ILVZ2p2EiP13W2CyuUwUppjq4UkOEaB8H+//YPC7q70QI1JQMbCFSpiC0GynbUe6u+yD4eygk4Sv1BWePZz2KTwTtMTRgEE8uBX5jY7wo7XhCHIzUZarlyufnSgsWbMcl5eCeeLCVdSu0hdFU1UFlR7uvvp2mlOyNrqAjmeOOa4m8qby9Vd5MKHSyyBE+KeA2YGGZkWW7T/yt82AcIhhs1pCsAYWTQjTDX5B1K569bbG20AIWpZLf29/AUO0+QEPlf153737HrY0W64UZMjKhmvBhDvBWiE9DdAYq66DM/XrQNTD5vjjsDd/oe3YaLfQ+tIo8frm2ebSa192aYVR/lugTqMcAHl8IdGe0VanqgCqLgtpvUdWVsYAT9Qiu6pUnmiqKJ+cH+SH3XvJeEpyZ6remfeS/6QJzDc1W3ARMwcdP5JnktZl6Rz4mfXwr0XgxZyp1jtaCYQ9WO33ZL+UjuCFK1I3299Ja+fwhHWZF9IlfhHNK8cV+f/k7sPJMyVpro7Re1CyNUI8BqjdwCI4WNJi1JG5EAaQSMtIkk2k5363M1y/sccq5lI84v1AnUJ2N+Yjww1N0vkgui92Oz9l19gQxIBKiqR82gLMAedvBdf9R72ZYdE9m3/wpmKg52PYZ7hTk2hKrQ0zs0bsLWnuI5aQ3S5lUXnOwnvJS7Ch0cTQ2yXm8vw26Z8uohy/czayr0qReajBms3wrMwtGY7SgOJanQp5h/GyNMbTtgghFKA5f0BY0oHu10/NwIsJV3bOdfLVYQ6p5ZBlNgOUnlB1YXJ/ZAdRr7zlbzLACq8dy3ZMy9z4np3JA92zna3/00e9Bg4/DHBQvkZ4pRFy8olpwzVD2gnGTLlOE14Uvnlo7DazNMll6hqYnoXHMhfNaLrX1BbQlomo3sm9lTlgqplFFsAQA+u4A9nH/0FBIOLt41ZVmfuymF7kKyKXZXGArOwYckvJk9m93fa5ErYpJ26akmbyn5Fwg3sNE9qbQd+unbuIhOWidiYZtKTSSwphnKe+DlYGAIZk4fx4uvpEVdhVCPdZFQ2V8LmyrhIo0BQOVbTXYZvq5hFDbQa6A+TfOM9trbJU9wb5j28sPsecGZORKIfKnIz4PFe63Y66h133bFZZc1UdtvTTroCuTFj9/GB3wRXnrNCsiHK+OaRqtU9sVEdPC2YhVfdkE8uMUNZgk33UFEymcdgy8iQIr306tlTXXLJgMmG7k2ytK1qhWZiFxYq9rp+HUQdtdF66MGgqA85E+8+1aLkJVTD3FZS/J6svC8u9uIZoq81iF2G+LrTY2sQedNAA1uQnyup2O9bv9z95FGvbLjGsYJGv3WJfICX/jZTKa8meSIUjIS5RihByf7UzMqZKjZzyGVNmKRtYUj5kKmmONEgHvqVSDqfwQH+CC8o4sN6HL36tauYMGFUNYnPHStry2dcDPDJSv1FxhV9kCm2K94IIHEILn0dQX8V8hdctPjB4McTeEGf/+weCc4FJv4X1rDsbp5B6mjHc2yAbHfBp1nZymraHCok09Pvie7uFtBiUv07I+Xu23S0Ph69HvK+/ogFRugUGo+kb6P2KesBgqbB8lE86cy4W/hSwd2WuI+IQVSvbYQSFqlbxK6TG5IP/efrx8OgfE5UHFmMXv7skOtWfMWYETRJz6mmqwg7L2/b1ZRENFHqkQ822JzSEIe9xnRdAiQX11bDPnlOrIjGVNlcQlUWFRxNFLAHtzIgNfHTtcPxi7fj0gyh3D2uEfAtiNQDPI5W0Eu3AViHrM/dGPJv9PTwmUQPsDRsAAXRPUu5/G19ppOvw8PKUzupqhb1mooLiBr/ycnE7iB4yFXayc2nDLTiYbTH/qCRfEGfidJLeu+BEDxslnoeV+2a51bNWxrU0WmXfyXC5ha9Z8RKhbmPfG/HTWCtMJ8IOQrx6MMS6q+FzL4QTappgE7D7+LtfNR4+D4cZNqn7dIn07zXsZHejbYVxZ+S/o4hf8ZvozYrpr8LEseKvYKrbhlfnFj5ejaJMg63dJl2GA9Saj2JjXu0AnDZSqL7HuhrsJSY1E0TdoqPuTz6Q7Kb1yjqx5xN5gr7GPN+99SgCEpiMqCYM8Bvmmhn8kksQBd0biOSQax7jNDDU9oHDHl9CidCvaFd7Umd1M3+VB0Z9CVgvHJDI8FliIleH1jDQ7mN0vWrbzWeWBt/ZVKcQ5JNfrGjf4H9RiXzMZ+gj5t3MwCudXNS6XQMoGVeqflJbOwW97AEEpFy0aDwv5vk6btv5qP/rWyjalO1awCDpplBGt08Ogkzeb00MJOSHN4GGJsjFnZy49KyFjLGmTOp1txK8/Owww78wBPxhvZevF6eq2lXMXFfUOQxfSQ6552VZTV6UzGLeGnNnN3HxpkxjQqq8Ys11fkKyqCbj1T8A+9kYaqI+cdgzpGrpE+YFbvde8HybJv+x9mtRM16qSkN6NwrlnKjgUuVy0JKTjEn1Xoj/mOO8XZHQlBiM50fVEf4p0hvLO+qfI6Mz/GYIiY+xD7AI7d44vTrIlK8kusfPsEWa4i0If1A5FRjrS0YsGt36vlePiRsZNuoO3TTdPbT0U68dZXzycvK8oQtQQV6PrX2G6Nl2SHh7UecMAQw01u2J8aff6SYPKGIi7iwFFt7Q7fBa/mF87V3NhHQsZqSk7kPB9y1g4L+HKwtTZfzszO5RFxAbSfIBJI87EcOkXPCp8bShdFWX58Ptuf8VvdTF5i5nGig7e8/PbRKlTCJ+YOgm4KznPuOR0ub7QvaxK0sfFhcujkTq5BtrJueiO9mqoJ7ega/q2AErlojwzrDHBIj185C+mEENd3uCiXDVQ2F3Pwm+N4hyvtIZM0evm3fpF01ypbZttI+G74uvVM53unZvLT6/W5B/dTYmnGvNrrmIJc6IDdiTx1GJrs7D/up/odcPEEYDT+srVjFp7ZR5HRnbDoLny0Fg5u4BdqO5rKNqb6YGZ3YSQgXz9jF6c3UrJ2gPFspRVRNz6ryCSqVOxYcqZFXhptgxkRkfvySrqgbxWFub464jCC/SNv6Nc/vKRKciciaDr2cnlZiQqsmGwclgahihpyLWrdwYWVGlmX3MzakDmipRNPiuLi9TXZlez8MHXzAmNxe19di7oET+QuBVRczcLsiFE4aUwFaBvEp7oSGkrV+63041rW2R4KCiSxwKcISLhnlpVsgDU7OQTz0u4afNmWb5oGOxLvjaU6POuHG+Pie6McKGos1u9EPSM3xGnQeOETQIGQZaNFZPwSucwkw0jlP8lW9e28MhgeGUgHwt0BnEPd9WKkgHAspNPvizhli0en9gVtb/dDhQUcDxEY0KFj8AYLWXTSCXJp4l60RA0iRMRMw1pc7CiRSVVWknYZD/f6t3WdYyJl6OHEXQI+qnzBTXMSqNlo6sL6Sa+qamhfH3c6jPNZBvIhk6u9WWeRQvwQ/Q+2vWSxcoP7vySXWTn2PnxXxJ8ufy1+QCaGpB7PgU6BwkqgC9CbA3qSYBwN8fpMExkc7zua40prSvx5xX9PphCbQU7d6JM4d/++TVi7cxEKpi/VBF+nn99+9Qp0CjLfysXG+WF3EuzjpZn0qHZe85l8kTPE/H00bpPrlPuTaGDI45Q7FSl5ksvtt8ovVJSMNZtcEoydrn/f46GBkOU+1zkSvQ6wKBi+smLMXG6pdyuMzmN1ZlzEaF6MQsYEbwgLBgFNrL488pF9XLZwJbieClF6Okwj+TevajxT38PNMoOJq6HTM9/gZH9pux/XPQZk06uAtIuJ6zfUqku1st3sq1uHOZH2aYuIRZGkS2/GNpbr00FGytv+FfuMp+XmyvT/AzKM/TPFpMWBWns5TN9b9GjWSIvRTPicPF4wHzE6QTvjzhiapcMPa4nfl1XVxQdAJ6qb1v0lz0qy8FZOS8fFcB95Pi+zAAF1MSAUwjxASjIg24/iI1IoBJKt3TJwfGGBxRMfmzB98BQ4o/ynH24ay4AnINXidl5J34fBT7DZuFpIz9KMuu+UN6x0LlTySj7Hqn7sQzFLGTuRCqUBC0vCp/GC92HNYvfKuhIUlLYblanAR3L6blcUiWw4t3v23np5QJSIG7xlEncQXiw4fbrWk7Laok6siE0Nku/v7KAVIg5z/4fXiGwH88McMfQEIj1MexdzlsnpaY/8HEHrnwqO/cyUsne3uDmnnOf79tVUFwdWZ4aHG/wELCc0bE3xhYO0zFMfjRPekrtql1wh0mtrGnNUP2VLU900WvCFI3uvodEAwfB86OT68b9GhowGLaQjurzRrWjqV/Kpw8KwP4ttsR670G6EG0NZSAKD0C+E2K3bw+3QbaJTrN0zh5aGjxVXrf7Ls++0evS/s3V6+2TAAPaT2pq5+8Qau1Xu20vrlOIeVYGmK4K06AxBsRkwv1G6M5JyTByeNzek+o7IIfJ4R6t65kNy+09i4jfiDjkto02CeAt/XSl5lnAUStI/G1rybW841dt8iraGxsJlQgjtxOyfgqizrVpOEKwr4cfSeK4he1QycS3mCDUsdymxvgqEnSKIfmg9h4NNnjY9erIoIR2QdSioXYb0VRGOXQ6EOEDDHLg0kawtR7isMog42ssqvceYg0cDk+OdrZM+DU0sD86d69/E1PTHXiJf4q9y6qf5czkuY6AfU1+YF/P98jvL1tcuvfh/e89M5UP/hu11ED5znvHR7+CjPo/vPTRkeGmGam2iXFaP3ed0qXY9P3gH+wWeP4UrWCi6E1azFBfRxQCdEvoFUceT7V6lDgbLgU7RDSbTzmRmtt65pqGtSyHRhAHPdyydm1IKPRXFOHuyDenZnQgTnafhp1Cs0++1GBmJAPFpfu/lQuENHDT1ubrS4u64lizJcRHH/3hR/6U2REUG843O9v1VjbqChuCQZYf7XTaPV9+9nod+qlRh74iaJrv/9Nbui0fT+WYffNFi325Pb1hP04Ftfn8hAeoYOT0aBe5Zpxh19fHE0eHVsFQI7WrfH5okceMKVSWn2+EvFJ2urN6OvmgW1T5V0dUYQCL515fFzLmNoQ4vcy2Px8A59TqmZTqFCNgF5agXcYfyTXqtmKKAHCGbGX9i1V2Jon6A1kCswp75o8Bw1/eT1wSUfPvz+9ncblhp2tDlcZUE9p2XhWXjgrdYA9lGnfgiWsS8DNi1AVvuRfYxAYWqexAvpxBGX3C63t3ClZwSYK3S/nrM1xb6Huja8n6t7vVpDXvb7/PzO1j+95ie6zNEuwsG2aG4yhthrQJb3/7wyG09Gk52C++J7WfZ3D24HiMQeA6DRw+csKASgcftHVXAOhsMwzQqPmZ3t/HgIFqEXeF617Tl6oHQi87+ijb7FGbN3ZqVxbc3PJMNbPAki/9K4IOduQfcgcVb087IyHxow5/+3uy/15tgiSlv94VVPifxN6gR/yoBaiI5YArGC7DQvXObZf+u7Z31C3eawIWTEwG3xFlnmaQG6Yq75f0VIc/c4eQaMqUN3hwQpXOtU63mKZBxOash+6ocoJEeYL7J1TpbNuUCE3VdVH+bXI2GpIXEk1XGVKGsREQzdbJuDr9MVJoOl+ZKWRSSRAbjaJmX8UMvGyaJhVr433iEuzUfe2idlWUoTeI7KhvapFuQcgk4unETrzuKMOxcUwB2+Xt7m9QxKhzjjh1ChZV9kIhlU1MWLqJAI8U9eQkqKoFN43x7WISeIMQ2mDIjDRNXcpD7JNMovE0lXXmYJLIGYNjHHiKHc/tzNU7APpRor4vBMK5RhTAGpt88NJoQLfBXh7XuXZwypa3dQn9bXYE1kwNiALcLimbfFCY+GamKIgxicAlKg9aAhezLB+hny79gIV1AsTpYc3OltHGoB2YJzkYZ72/P7AtbC30Bg9NqFJi6D+e9O8faQ9a1Hh2Kmu+UillPuZ1DzAlNjGwreW+Q5wGKBi4wMi1xL4UwMi24my3Gfxvqab5mh29BYax6jSWK+VBPAZqgO9Ya6QFHaw2rVYo5sHUO/q4cF8SE61zrdFL5nxN3WhIWheMYNXJLFXOgFjcqR8htW1XpgJY+xTK6Nypk12qif8Oyvnf5EiD1izIa6HAwDmJ7zcnhOlPi9Nw+s73/S/u+P/EOj1+9Orex9cI4P+pSff7fs3PPr1Tp1un61ThPOevgKggRaNIRY8UwCVKrAR2bkFxKTmcug7J2Kzplllnkx32OOSksy76yV/u+Z/n/vOJgElIQwQrVOhMNo89HBhhcWklgq6xOTEaWwbTNGfRqm00kcqCJiqvDFbXficIHIaJwkZeLk8U5YeXmWM0DmOl5VW19G7DE6bCXBXT5qzaQWLJTK5Ua8ZNxIvFv+rPd5fXv71ncGJhdbMERTQejzXTyfm17d3r97LlxmC+u/KsVlBDl3Y0m19cUd/SkzlnTJES5eJrJqU0mZ5VskK1Zuu23m5UYkZOUXldc9fQ3JZ90+3x5cPr59+2mWNnLi3ef+bYxvapC9eeefH1d6aX1vdOr9/upkNVmMrqMj2rzxqxlqwt68p6scFsBJvMZjJvtpitZD4smFlYLEtiWayAFbH9rIydZBfYdXafPWdv2RfqD1TjbrwJb8U78R7cyKfymXwF9+FbeQCP4HE8hWfzQl7MS/kRfppX8uv8Pn/GP6M1NCftF62x1kbroHXThmsTNU/tT22VtkkL1sK0SC1Zy9YKtEPaUe2UVqld1+5pzzSk/WzF9T+uv7hK15aunVx7ug5wHeE6znWW63zXFa5bXANcw1yjXDNcd7rucy11ven6yPW162fMWdQV9URT4SEGiXFiipgvloo1YqOIFClirzgtrovH4q34jNUy/g+aQCfoCQNgHKyFbZACefAXHIELcBuew1v4xOR1DHUa1mlTp2+dSXUW19laJ7BOaJ1jdbW6I+pOq7u+rl/drLqFda/UvemmAF3ASFamwuNKLQRbg9WBvq1weG5LjfoHsbeEjHCiYRxQ9wrgGRYTK1YgXs6EnD1+4JlWYiISUIsE6E2LplQIbw1jhgJQCwSoVQIYDhBQNGRflYBRyBEV+BB5IWN4s5wGeFjA/qzJ6GreXlBlGDcCwDxbg4p0UZ1JUTzgK5/1MF4mMq8qaTOQ8wGD2fkkREtLQ6+9O+ZJ0LLiQKUyqZ8eQVUceGKYNBYAT7Na2AycFtW3Oa4S4N8gODASG1cUK8o/dUnvM2ESxEfYGDkizE0noVRaGnoCH2KjLw3jRwLQm/7416goOhcFQqSjnWwJrw1jhwMolhrMKdqxq0owV0DEyX5Chd+ukTCZLACUt5cq1k63YKSTQEYEUTFpaTYHo4iPvMGgyLj3hbzXLZVIBhNKFQM8x2abiAbS+NFjFQdCiVFOlqC2B+YsIIH1lbBn4BYwo1BDtOmRDdwioVSChAHqo1MEiFJhTviDiCQg8COtMlgXtgTWyFlVMsAwmQhRTduB4mQgDzGbAM2aEQyhtTIKeKoxjZx19nIEAulSZKIhgSgCQQpGRgWbJ4FZpNcHIMJpaBf+BWoHEmL8U+RInTgrzDwhq501Un50yZOIhHWI95cKrw1jhoNHCuNV9IRvWjAsE0OC1bINJ3BXJoAWGBCKDvZBZjjRCAkwnC0gQv4Jg+p7pweIwAgBiSF+4Fv9lbHgeIAF7acoHnBSlSCZ/1VWpBB4qsWYJkEhA6N+YITPzIDSOE4U8HkfupjNG8YCz7HaJrICVAO/RG48aYBV0ofgxhp8vUy6p+mANsGAUeQxFbKtJlFtAFpmSEbZoYoshkAvFIUaNaUaWVl+OB4mjeiu6rCjfO5cQx3a1m0k4eiFx/eyYq14WI/L4WUnGm7edIvsJIFnWTBVHLbCDuQVeAqgI2RZ6IamAVKEA2sNzI1ugPozDIXbRHMD86E9RAKthAXb+fGTVTC5NtL5seNVB8JcqcF46QBKzPW4HH55X4NCuJuImeVK8JEPmWxoXA2GxwSk8SPHmTbmWM7j6sHeoSW8zhZZJgHjs2iLp2G63NfvLJTIEnGLgPgIC5mOCDSBiT27aFvkM3MvlefzQdJwaHsViBLnJwCGU9sq00I0RAt67TlYK6BQOsB7l3XjC42JFu0vQCoOEVBjJ10g06KlnaxlsPWoi4dEPY8Oai98OdhkE0iU+cNRqQFszdWTM8GLewbvmA3Fff3akGOhgBRedqRkwVB8MjVRICzssTugpIcwBhheFcAeSoiURglnJSWlIMjhh3w1b+cHLp2Yh+BkmDS0S8jg8X2pBtbsEqQvc4iOhfIHEYBGNbaHOkR3AKg1NetpI0A7idfF46rU36cNp/GwTow/DEoTlB7KjgUI1iMMDMcIwA4G1EF4Qu8YKXwleO3doZNxWUM6qok9SeauinLTvq3IrTPlYnKUpN55gW7IYVf3ZY140E5W1OzwYtkAuN0KZDbFuoN1sE5qEG+hxHBF0GjDehlwrli2y8dqw0jsESyum1myGRUsm6RBQbfcu4sAtTZZ4mi03DvxVIuOVBLICK/F2VW7MMwBrHV3UhYvqojJgF7BQKXhTiru63P+rzC0TbOgWubd2gQ2ayQRBDPuS+H5YGllXKcQCk2v+OjCniLMIDGCIt0IpG6jqk4CBMeaBEM8ZfeudVUa1V8FJwQXUmaao5XsV82jiOEtwR5hEy0hsl0zmsIhzSVBHxBUO9p22G4R+d2QiuPpRiYAjmd36+q3tV22bwGwen/2+9CpRABaVgJ2dQjZ4RbV4oHxOFlAVKzieokJCIr7nQqThnVW4bTMRwRUm0XVVAkSedH+sNUR8tgwZWzMYePZAnCLHCRVek0NSeFJkMFP7EpjqDtwtmKm4MmRw/55t+kl686ESQM6qFBQmPaf4RkBev/A7n9tbMsYLiJnwCM8jn7dDSyCYs3i5qfmiI4qnBAa4Fhcs5NXkW0mufpinDixb3VlfhPAEGbkvWfvJRJwvhjdUwV9UFDn3oI35hMT/NywMwGAp1v5RgFII+LNMcKeayYWPvdIptKHYFskA01BSAAKeQIQ4JMd9ZDzWYcWmA7dHHL4qfKmo8DqKp7WoB7cQVkiASuDachiJeeRDHYLpVocQDbbf6nF7oJNDHBxhDU7JScMBDXb18u4qkgWvmDLTVAuRvRQAS9H113QHcvgJaeoDPaqPHC8pETUhucIrZ8MwFEvG5PmXUEfZlo8FurCgrCprXjAOaK6kafMcUP/NQnVSlwnrNPx77ttm6o0sa8KyVPPSXtumy3md0duQ9g7kLMEoMkt24PNpig6hIVMNH/qisFrJgCeaKGmbvxCX0IAGj7clTyrhFI/kHKHWE2GORQ87BF5eP/yWmcb0J/2nnMlFQzBV/7QLbxR8hunipEe1ZA99zMWzUIvfhpqGDikPRbsHQoFi2hegC1yooTxwpdnTIftYmFAP2FdYw0y5Q8dS/aQk0rPvhQm9WiswqINzfJV6Xhya7zr5gBz2AIGRyWksMlR0gELqMyDqj2IH+svNBIJUeaYXgyOh3QrRhoxl4WyMnKb8q1VD2ZSdUEWttAZOwA8Ig5md2tzTZBIV7qL+c3QZGpPRLEf7UqJ6P2DCscLblU6GWqPYmyi3aUJUVuFjz1IPVO+zz0CBky34782jBsOoEvb90ITDFBN4CYBmC4eYxumCtgp6GfACK2sNznaDPBhI2rjcBjG/Iqd4CG99m3ZLw6pnjSzZMOZMGlwh6o0Nvk2DYmiZBQ85ImyaFOjdnnaSS8O2jcACIxCk0bftj/Q/FJhb75V+xN/DGEIG4YPA9R2CI8WnrSZQf1iQZWni1Tak6p7kaB+bEBAH7h5V76XLaqLD4IGuIWmzAYQl8cstvbXcj/pqFdpHiYX6YZBgwCNYfD9CZ4UkCUjGi4s8HRVadooUBNDMdAfly6n7r/oPIT7tXb9ZHcZS4B4e3/bBYLqfGisnmv0EGSz0iszWjKdb/KTMEqARXphjgDcK55tz/NgWrkpMD6d2H0Uybiyl2h2wzBjGnDHana85IjDHZCH/WnPAdfpgzO3pwNq4MmU1mhAHx3ZvWf+tqxPmWQDrQw+Prb3K0jMl58LaCEXCtBPxq6jBxCnLj12HfG6OOK/YNfhIm3NaezWUzex0SzmDQE4zJsk1UtDiQ6MvQVUtfA0bs3UFO4rBrSTpXfcXbd2rLi9Xa2ltLz4n/wD+7EiXpG6vbbPi3f+a2XokOSl/8LCHr0LAvOj0xu84IVLoNlvbLK/b/Xo5ZVjcCsvNdX7U52raSB2BFw+GG934NkTGW5IqGZkWV2Eicf6JjEOAKAnv4/ED7X9GF4WQKN/aTuziiCtS9pfj/AogSjOFL+z5kUqTcJ88U+8Juh4bZr+FBD7xcRx4CW6sFKEfCxP1xEl7iWGST9ftA5hZurHb7utXCpgY9Ds0w9p2phAucKvOJSTcxKqG3mAQfH2pZel7y4vQbw3BsD4aBpgr7fGNnQUVEBg7QBCACDWAvg1nWbXRHuBt5UpZUqZUqaUqdebooOA2nC9y8kABQA90H/01qQv68AFOD+C3wgVeoZX09Y17+Q27ybru2oIPPT7JAC5QZVsNKcK3bQJ1G2Ew+4RxOHIhVuAL5cj8eFIb7cdEDn+6870Wr2Mt+L9b166L8H3z8KAEKOYLIFKvpaao2B5ToyNlWNqbGnsEPs4MTJxXXJN8nB+YP7Dgt1H9yl9pM/mW83tKtdXLhwUMyiutlrb3QlsuS0VSQkpJa3IybJTCU58dLIt/B91wNxjjIfWiKWWZXWLMP6/Ocvt/0z39rsP7jq+a/+uFbtYzX473miI86dtBSuPKkzG3z5nEzf7XPFQ99buGd3jutMbzs/sWT923XBdfsXDK7KX/8P9byLifHLQCV4yetGr+D2qQk/MFfM7Z2jRiVO/ivwS+TmyYcqL8OORe8OJA2xEYfP9hnNIKfdW6T9fpQ70S4ARUX/SO9jSTP7S3UeD4Sf3qx/GsYkVvXPCDzpqrkQw+zH8WfZE4wx/+8dQCOrS64K0jb5sABkCxz4vZ4khpo6mbHCbrYWZpHREEPNGJvX4ONmIzznGPV2aH+Gcx+ZcDRfjkq1hcs4peWg/waHNiU1pOFxJ9HJAToCYeQBVFudmU3xQwdT6zSCHgpshbBNvhqVZfTWS7maKEt9UoSIjCNiKkIWdAoWxrxmRu/rRODl1GfnaJzVrn9cLNgpQRj94ttp0xHj9xas4NxvK4u0oTfLNb+IUzE9gY895wSaZH68irZRlDM8p6mzbuul8Dk5J/Che7pObqxmqs8/Tz29tyzrrmbBlnN060nX2CKYXrS7fXWtM1EUzTZHdy8UNgewvdw5vkLSynqXihZz34hQFM/Th5ZGncJRfd/q9RJCtwQ4A/28ZeQGKX//c/vzxxwGjv8ul+Ng0laMg6eSuhRMT0ZJxMiSLvMNlKGcZknD5oJFJo5WLpyOliE2urC4X0gn8NxduacDsSSkej2RhOy2UBAA=";function yh({parent:i,mat:e,matNoi:t}){let n=new Ye;i.add(n);let s=(a,c,l=0,h=0,u=0)=>{let f=new ot(a,c);return f.position.set(l,h,u),f.castShadow=f.receiveShadow=!0,n.add(f),f},r=(a,c=56)=>new kn(a.map(l=>new Me(l[0],l[1])),c),o=(a,c,l,h=20)=>s(new qt(new zt(a.map(u=>new $(...u))),h,c,8),l);s(r([[0,.055],[.13,.06],[.215,.1],[.248,.165],[.225,.235],[.195,.265],[.2,.285],[.25,.318],[.246,.334],[.212,.33],[.195,.29],[0,.29]]),e);for(let[a,c]of[[.218,.102],[.232,.222],[.197,.27],[.249,.326]])s(new xt(a,.009,8,56),t,0,c,0).rotation.x=Math.PI/2;for(let a=0;a<24;a++){let c=a/24*6.2832;s(new nt(.02,8,6),t,Math.cos(c)*.2,.09,Math.sin(c)*.2).scale.set(.8,1.5,.8)}for(let a of[-1,1]){let c=s(new xt(.048,.007,8,28),t,0,.165,a*.249);for(let[l,h,u,f]of[[.062,.008,0,.024],[.046,.008,0,.004],[.064,.008,0,-.018],[.008,.066,0,0]])s(new nn(l,h,.008),t,u,.165+f,a*.25);for(let l of[-1,1])o([[l*.065,.165,a*.238],[l*.11,.195,a*.222],[l*.15,.175,a*.198],[l*.13,.145,a*.208],[l*.105,.162,a*.222]],.007,t,24)}for(let a of[-1,1])o([[a*.2,.27,0],[a*.3,.3,0],[a*.325,.385,0],[a*.275,.415,0],[a*.25,.375,0],[a*.275,.355,0]],.019,e,32),o([[a*.23,.17,0],[a*.305,.215,0],[a*.3,.3,0]],.015,e),s(new nt(.028,10,8),t,a*.296,.302,0);for(let a=0;a<3;a++){let c=a*6.2832/3+Math.PI/2,l=Math.cos(c),h=Math.sin(c);o([[l*.17,.12,h*.17],[l*.225,.07,h*.225],[l*.19,.012,h*.19]],.03,e),s(new nt(.042,10,8),t,l*.21,.098,h*.21),s(new nt(.036,10,8),e,l*.19,.022,h*.19).scale.y=.6}return n}function Qp(i){let e=7,t=()=>(e=e*16807%2147483647)/2147483647;function n(D,H,J){let R=document.createElement("canvas");R.width=D,R.height=H,J(R.getContext("2d"),D,H);let S=new on(R);return S.colorSpace=Ct,S.anisotropy=8,S}function s(D,H){return n(512,512,(J,R,S)=>{J.fillStyle=D,J.fillRect(0,0,R,S);for(let y=0;y<260;y++){let w=t()*S,P=2+t()*9,k=.004+t()*.012,z=t()*6;J.strokeStyle=t()<.7?H:"rgba(190,110,60,.14)",J.lineWidth=.5+t()*2.2,J.beginPath();for(let G=0;G<=R;G+=8)J.lineTo(G,w+Math.sin(G*k+z)*P);J.stroke()}})}let r=s("#4a1c0e","rgba(20,4,0,.45)"),o=new Pt({map:r,roughness:.38,clearcoat:.6,clearcoatRoughness:.25}),a=new Pt({color:7211784,roughness:.32,clearcoat:.8,clearcoatRoughness:.2}),c=new Rt({color:14724424,metalness:1,roughness:.3}),l=new Rt({color:9067044,metalness:.95,roughness:.34}),h=(D,H=.6,J={})=>new Rt(Object.assign({color:D,roughness:H},J)),u=new Pt({color:15855592,roughness:.12,clearcoat:1});function f(D,H,J=0,R=0,S=0,y=i){let w=new ot(D,H);return w.position.set(J,R,S),w.castShadow=w.receiveShadow=!0,y.add(w),w}let d=(D,H,J,R=.02)=>new po(D,H,J,3,Math.min(R,D/2.1,H/2.1,J/2.1)),p=(D,H=48)=>new kn(D.map(J=>new Me(J[0],J[1])),H),_=D=>new nt(D,24,18),m=(D,H,J,R=24)=>new Ft(D,H,J,R),g=(D,H,J,R,S,y,w)=>{let P=f(new xt(D,H,10,48),J,R,S,y,w);return P.rotation.x=Math.PI/2,P},C=(D=0,H=0,J=0)=>{let R=new Ye;return R.position.set(D,H,J),i.add(R),R};function U(D,H,J,R=.1){let S=C();f(d(D,H,.09),c,0,0,0,S);let y=f(new Bt(D-.07,H-.07),new Rt({map:J,roughness:.55,metalness:.15,emissive:16777215,emissiveMap:J,emissiveIntensity:R,envMapIntensity:.4}),0,0,.047,S);return y.castShadow=!1,S}function L(){let D=C(0,3.6,-1.17);f(d(3.12,.96,.07,.03),c,0,0,-.04,D),D.add(hn(3.04,.88,(R,S,y,w)=>{Ln(R,0,0,S,y,y*.19),R.strokeStyle=_n(200),R.lineWidth=5,R.strokeRect(y*.23,y*.23,S-y*.46,y*.54),["\u5149","\u6D41","\u5FB7"].forEach((P,k)=>Xn(R,P,S/2+(k-1)*y*.66,y*.51,y*.49));for(let P of[-1,1]){let k=S/2+P*y*1.3;wi(R,k,y/2,y*.12),lr(R,k,y*.34,y*.09,P,y*.035,200,1.5),lr(R,k,y*.66,y*.09,-P,y*.035,200,-1.5)}},{depth:.085}));let H=hn(2.2,.55,(R,S,y)=>{let w=S/2,P=y*.62,k=y*.25;for(let z=-6;z<=6;z++){let G=-Math.PI/2+z*.29;go(R,w+Math.cos(G)*k*.9,P+Math.sin(G)*k*.9,G,y*(z%2?.24:.34),y*.05,200)}R.fillStyle=_n(230),R.beginPath(),R.arc(w,P,k,0,7),R.fill(),lr(R,w,P,k*.72,1,k*.16,110);for(let z of[-1,1])In(R,w+z*k*1.3,y*.8,w+z*S*.47,y*.88,y*.11,5),lr(R,w+z*k*1.9,y*.6,y*.17,z,y*.07,220,2)},{cut:(R,S,y)=>{R.moveTo(0,y),R.quadraticCurveTo(S*.28,y*.55,S*.38,y*.2),R.quadraticCurveTo(S/2,-y*.2,S*.62,y*.2),R.quadraticCurveTo(S*.72,y*.55,S,y)},depth:.07});H.position.set(0,4.34,-1.17),i.add(H),[["\u7956\u529F\u5B97\u5FB7\u5343\u5E74\u76DB",1.93],["\u5B50\u5B5D\u5B6B\u8CE2\u842C\u4EE3\u69AE",-1.93]].forEach(([R,S])=>{let y=C(S,2.45,-1.02);f(d(.56,3.1,.07,.03),c,0,0,-.04,y),y.add(hn(.5,3.04,(w,P,k)=>{Ln(w,0,0,P,k,P*.17),[...R].forEach((z,G)=>{let T=k*.1+G*k*.8/6;Xn(w,z,P/2,T,P*.52)})},{depth:.07}))});let J=hn(3.3,1,(R,S,y,w)=>{R.strokeStyle=_n(230),R.lineWidth=12,R.strokeRect(4,4,S-8,y*.1),v0(R,8,y*.165,S-8,y*.165,y*.025),In(R,20,y*.31,S-20,y*.31,y*.09,14),wi(R,S/2,y*.37,y*.15);for(let P of[-1,1]){let k=S/2+P*S*.445;In(R,k,y*.36,k,y*.96,y*.085,4),wi(R,k,y*.37,y*.1),In(R,k-P*S*.04,y*.45,S/2+P*S*.14,y*.36,y*.05,8)}},{depth:.06,cut:(R,S,y)=>{R.moveTo(0,0),R.lineTo(S,0),R.lineTo(S,y),R.lineTo(S*.9,y),R.bezierCurveTo(S*.91,y*.55,S*.8,y*.6,S*.72,y*.44),R.bezierCurveTo(S*.66,y*.58,S*.56,y*.38,S*.5,y*.56),R.bezierCurveTo(S*.44,y*.38,S*.34,y*.58,S*.28,y*.44),R.bezierCurveTo(S*.2,y*.6,S*.09,y*.55,S*.1,y),R.lineTo(0,y),R.closePath()}});J.position.set(0,2.5,-1.07),i.add(J)}function E(D,H,J,R,S){f(d(D,.11,H,.03),o,0,J-.055,S),f(d(D-.06,.03,.03),c,0,J-.115,S+H/2-.02);let y=D-.3,w=hn(y,.4,(k,z,G)=>{Ln(k,0,0,z,G,G*.2);for(let T of[-1,1])In(k,z/2+T*G*.45,G/2,z/2+T*(z/2-G*.4),G/2,G*.14,6);k.fillStyle="#000",k.beginPath(),k.arc(z/2,G/2,G*.34,0,7),k.fill(),k.strokeStyle=_n(230),k.lineWidth=G*.04,k.stroke(),k.fillStyle=_n(255),k.font=G*.46+"px Tho, serif",k.textAlign="center",k.textBaseline="middle",k.fillText("\u58FD",z/2,G/2)},{depth:.045});w.position.set(0,J-.33,S+H/2-.09),i.add(w);let P=J-.1-R;for(let k of[-1,1])for(let z of[-1,1]){let G=k*(D/2-.14),T=S+z*(H/2-.13);f(d(.17,P,.17,.05),o,G,R+P/2,T);for(let N of[J-.56,R+.3])f(d(.2,.05,.2,.02),c,G,N,T);f(d(.26,.13,.26,.06),c,G,R+.065,T)}}E(3.9,1.5,0,-1.9,-.45),E(3,.95,-.82,-1.9,.9),L();function x(D,H,J,R){let S=new Mn;return S.moveTo(0,0),S.quadraticCurveTo(H,D*.45,0,D),S.quadraticCurveTo(-H,D*.45,0,0),f(new er(S,12),J,0,0,0,R)}let I=n(512,512,(D,H,J)=>{D.fillStyle="#c8913c",D.fillRect(0,0,H,J);for(let R=0;R<1400;R++)D.fillStyle=t()<.5?"rgba(90,50,10,.07)":"rgba(255,225,150,.06)",D.beginPath(),D.arc(t()*H,t()*J,1+t()*7,0,7),D.fill()}),X=n(1024,256,(D,H,J)=>{D.fillStyle="#666",D.fillRect(0,0,H,J),D.lineCap="round";for(let R of[J*.18,J*.82])v0(D,0,R,H,R,7);for(let R=0;R<6;R++){let S=(R+.5)*(H/6);wi(D,S,J/2,J*.2),lr(D,S+H/12,J/2,J*.16,R%2?1:-1,12,220)}});X.colorSpace=Ti,X.wrapS=Fn;let F=new Pt({map:I,metalness:1,roughness:.24,clearcoat:.5,clearcoatRoughness:.15,envMapIntensity:1.7}),Q=F.clone();Q.bumpMap=X,Q.bumpScale=6;let ee=(D,H,J,R,S,y=40)=>{let w=new zt(D.map(T=>new $(...T))),P=new qt(w,y,1,14),k=P.attributes.position,z=new $,G=new $;for(let T=0;T<=y;T++){w.getPointAt(T/y,G);let N=H+(J-H)*(T/y);for(let v=0;v<=14;v++){let M=T*15+v;z.fromBufferAttribute(k,M).sub(G).multiplyScalar(N).add(G),k.setXYZ(M,z.x,z.y,z.z)}}return f(P,R,0,0,0,S)};{let D=C(0,0,-.45);f(d(.62,.06,.4),o,0,.03,0,D),f(d(.54,.05,.34),c,0,.085,0,D);for(let H=0;H<3;H++){let J=H*Math.PI*2/3+Math.PI/2,R=Math.cos(J),S=Math.sin(J);ee([[R*.15,.36,S*.15],[R*.22,.27,S*.22],[R*.17,.17,S*.17],[R*.21,.12,S*.21]],.055,.028,F,D,20),f(_(.045),F,R*.19,.3,S*.19,D)}f(p([[0,.26],[.15,.27],[.25,.34],[.29,.44],[.26,.53],[.2,.58],[.2,.62],[.255,.65],[.26,.68],[.22,.69]],96),Q,0,0,0,D);for(let H of[.34,.58,.66])g(H===.34?.25:H===.58?.205:.262,.012,c,0,H,0,D);f(p([[.23,.68],[.2,.74],[.13,.81],[.06,.85],[.06,.88],[0,.88]],96),Q,0,0,0,D);for(let H of[-1,1])ee([[H*.24,.54,0],[H*.37,.6,0],[H*.39,.73,0],[H*.3,.79,0],[H*.26,.69,0]],.036,.022,F,D),f(_(.03),F,H*.39,.73,0,D);f(_(.065),F,0,.93,-.01,D).scale.set(1,.85,1.25),f(_(.048),F,0,1,.07,D),f(_(.026),F,0,.985,.115,D);for(let H of[-1,1])f(new sn(.016,.05,10),F,H*.03,1.052,.06,D).rotation.z=-H*.5,ee([[H*.04,.93,.05],[H*.05,.875,.09]],.022,.018,F,D,8);ee([[0,.94,-.08],[0,1.02,-.13],[0,1.08,-.08]],.028,.008,F,D,16)}for(let D of[-1,1]){let H=C(D*.82,0,-.3);H.scale.set(D<0?1:-1,1,1),f(d(.42,.05,.28),o,0,.025,0,H),f(new nt(.15,40,20,0,Math.PI*2,0,Math.PI/2),Q,-.01,.07,0,H).scale.set(1.15,.6,.85),g(.15,.014,F,-.01,.07,0,H).scale.set(1.15,.85,1),ee([[.13,.085,0],[.2,.1,0],[.235,.15,0]],.032,.026,F,H,12),f(_(.035),F,.245,.16,0,H).scale.set(1.3,.9,1);for(let[J,R]of[[.1,.11],[-.1,.11],[.1,-.11],[-.1,-.11]])f(_(.035),F,J,.07,R,H).scale.y=.6;for(let J of[-.045,.045]){ee([[.02,.15,J],[-.035,.37,J],[0,.6,J]],.015,.022,F,H,16);for(let R of[-.04,0,.04])ee([[.02,.165,J],[.085,.15,J+R]],.01,.004,F,H,6)}f(_(.13),Q,-.03,.66,0,H).scale.set(1.25,.82,.8);for(let J of[-1,1])for(let R=0;R<6;R++){let S=x(.3-R*.018,.05,F,H);S.position.set(.03-R*.012,.73-R*.028,J*(.095+R*.004)),S.rotation.z=1.85+R*.1,S.rotation.y=J*.12}for(let J=-2;J<=2;J++)ee([[-.14,.66,J*.02],[-.27,.62,J*.04],[-.34,.5+Math.abs(J)*.02,J*.055]],.022,.004,F,H,16);ee([[.06,.69,0],[.18,.8,0],[.11,.93,0],[.07,1.05,0],[.12,1.13,0]],.052,.022,F,H,48),f(_(.037),F,.13,1.14,0,H).scale.x=1.3,ee([[.16,1.138,0],[.3,1.1,0]],.017,.003,F,H,10);for(let J of[-.028,.028])f(_(.008),h(1707269,.2),.145,1.15,J,H);ee([[.11,1.175,0],[.06,1.2,0],[.01,1.18,0]],.009,.003,F,H,10);for(let J=0;J<5;J++){let R=new Ye;R.position.set(.3,1.09,0),R.rotation.y=J*1.26,H.add(R),x(.085,.035,F,R).rotation.x=.5}f(_(.018),c,.3,1.11,0,H)}for(let D of[-1.5,1.5]){let H=C(D,0,-.66);f(p([[0,0],[.13,0],[.135,.04],[.085,.08],[.082,.5],[.115,.58],[.12,.6],[.095,.6],[.075,.52]],64),Q,0,0,0,H);for(let J of[.09,.3,.48])g(.087,.009,c,0,J,0,H);for(let J=0;J<9;J++){let R=J*2.4,S=.015+J%3*.018;f(m(.005,.005,.45,6),h(9198124,.9),Math.cos(R)*S,.68,Math.sin(R)*S,H).rotation.set(Math.sin(R)*S*1.4,0,-Math.cos(R)*S*1.4)}}let j=new $(0,0,.02);{let D=C(j.x,0,j.z);yh({parent:D,mat:Q,matNoi:F}),f(m(.2,.2,.02,48),h(9274745,1),0,.29,0,D)}let te=[],ae=n(64,128,D=>{let H=D.createRadialGradient(32,86,2,32,76,52);H.addColorStop(0,"rgba(255,255,230,1)"),H.addColorStop(.3,"rgba(255,200,80,.95)"),H.addColorStop(.65,"rgba(255,110,20,.45)"),H.addColorStop(1,"rgba(255,80,0,0)"),D.fillStyle=H,D.beginPath(),D.moveTo(32,4),D.bezierCurveTo(44,46,62,70,56,96),D.bezierCurveTo(48,128,16,128,8,96),D.bezierCurveTo(2,70,20,46,32,4),D.fill()});for(let D of[-1.2,1.2]){let H=C(D,0,-.18);f(p([[0,0],[.18,0],[.185,.03],[.15,.06],[.16,.09],[.07,.14],[.035,.22],[.055,.27],[.095,.33],[.09,.38],[.04,.44],[.03,.52],[.05,.56],[.03,.6],[.035,.66],[.13,.71],[.135,.735],[.11,.735],[0,.72]],80),F,0,0,0,H);for(let[S,y]of[[.165,.05],[.095,.355],[.133,.728]])g(S,.01,c,0,y,0,H);f(m(.056,.06,.46,32),h(11735564,.35,{emissive:2753024}),0,.96,0,H),f(m(.004,.004,.04,6),h(2236962,1),0,1.21,0,H);let J=new vi(new si({map:ae,blending:ls,depthWrite:!1,color:16763024}));J.center.set(.5,.15),J.position.set(0,1.21,0),J.scale.set(.1,.22,1),H.add(J);let R=new Mi(16752704,1.6,5,1.8);R.position.set(0,1.35,.2),H.add(R),te.push({f:J,l:R,p:D})}let oe={},re=(D,H)=>{let J=new Ye;H(J),J.visible=!1,i.add(J),oe[D]={g:J,t:0}},he=h(3107626,.55,{side:ft});re("hoa",D=>{f(p([[0,0],[.11,0],[.16,.12],[.17,.24],[.07,.4],[.065,.5],[.11,.55],[.085,.55],[0,.5]]),u,-1.66,0,-.1,D);let R=h(15899572,.5,{side:ft}),S=h(16773870,.5,{side:ft});[[0,1.3,0],[-.22,1.08,.06],[.2,1.12,.03],[-.06,.96,.17],[.14,.9,.16]].forEach(([y,w,P],k)=>{f(new qt(new Ts(new $(-1.66,.45,-.1),new $(-1.66+y*.2,.8,-.1+P*.3),new $(-1.66+y,w,-.1+P)),16,.011,6),he,0,0,0,D);let z=new Ye;z.position.set(-1.66+y,w,-.1+P),z.rotation.x=.35,D.add(z);for(let G=0;G<2;G++)for(let T=0;T<8;T++){let N=new Ye;N.rotation.y=T/8*Math.PI*2+G*.4,z.add(N);let v=x(.15-G*.03,.07,k%3===2?S:R,N);v.rotation.x=1.05-G*.6}f(_(.028),h(15254842,.6),0,.02,0,z)});for(let y=0;y<6;y++){let w=new Ye;w.position.set(-1.66,.55,-.1),w.rotation.y=y*1.1,D.add(w),x(.36,.13,he,w).rotation.x=.9+y%2*.35}});function Y(D,H,J,R,S){f(p([[0,0],[R*.5,0],[R*.3,.05],[R*.25,.13],[R,.17],[R*1.05,.2],[R*.95,.2],[0,.18]]),l,D,H,J,S)}re("qua",D=>{Y(1.64,0,-.1,.3,D),f(_(.15),h(11122746,.55),1.64,.34,-.1-.04,D);for(let R=0;R<5;R++){let S=new Ts(new $(-.2,.08,0),new $(0,-.05,0),new $(.2,.1,0)),y=f(new qt(S,16,.036,10),h(14267946,.45),1.64+(R-2)*.012,.23,-.1+.08+R*.04,D);y.rotation.y=(R-2)*.09}[[-.17,.27,.07,15235343],[.18,.27,.06,15235343],[.1,.42,.03,12788250],[-.11,.42,.02,14239772]].forEach(([R,S,y,w])=>f(_(.08),h(w,.45),1.64+R,S,-.1+y,D))}),re("tra",D=>{f(d(.62,.035,.24),a,-.62,.018,.14,D);for(let H of[-1,0,1]){let J=-.62+H*.19;f(p([[0,0],[.04,0],[.07,.1],[.062,.1],[.038,.015],[0,.015]]),u,J,.035,.14,D),f(m(.058,.058,.004),h(H?9071134:12572902,.05),J,.115,.14,D)}}),re("ruou",D=>{f(p([[0,0],[.09,0],[.13,.08],[.13,.18],[.04,.31],[.033,.42],[.05,.45],[0,.45]]),u,.95,0,.1,D),g(.128,.008,c,.95,.13,.1,D),f(_(.038),a,.95,.47,.1,D),f(d(.5,.035,.2),a,.52,.018,.17,D);for(let H of[-1,0,1])f(p([[0,0],[.028,0],[.05,.075],[.043,.075],[.025,.012],[0,.012]]),u,.52+H*.15,.035,.17,D)});let K=-.82;re("banh",D=>{let H=h(3495711,.7),J=h(14272906,.8);[[0,0],[0,.13]].forEach(([,R],S)=>{let y=new Ye;y.position.set(-1.1,K+.065+R,.82),y.rotation.y=S*.3,D.add(y),f(d(.38,.125,.38,.025),H,0,0,0,y);for(let w of[-.09,.09])f(d(.014,.135,.39),J,w,0,0,y),f(d(.39,.135,.014),J,0,0,w,y)}),Y(-.62,K,1.14,.17,D),[[0,.24,0],[-.07,.23,.04],[.07,.23,.04],[0,.23,-.07],[0,.31,0]].forEach(([R,S,y],w)=>f(m(.055,.06,.055),h(w%2?13212245:14200938,.65),-.62+R,K+S,1.14+y,D))}),re("co",D=>{f(m(.6,.57,.035,64),l,.05,K+.018,.88,D),g(.59,.016,c,.05,K+.04,.88,D);let H=(J,R,S,y)=>{f(p([[0,0],[S*.6,0],[S,.05],[S*.93,.055],[S*.55,.018],[0,.018]]),u,J,K+.035,R,D),y(J,K+.06,R)};H(-.2,.74,.21,(J,R,S)=>{let y=f(_(.14),h(12595228,.75),J,R-.01,S,D);y.scale.y=.62;for(let w=0;w<90;w++){let P=t()*6.28,k=Math.sqrt(t())*.13;f(_(.011),h(13910826,.6),J+Math.cos(P)*k,R-.01+.087*Math.sqrt(Math.max(0,1-(k/.14)**2)),S+Math.sin(P)*k,D).castShadow=!1}}),H(.26,.86,.27,(J,R,S)=>{let y=new Pt({color:13208108,roughness:.42,clearcoat:.5}),w=(P,k,z,G,T,N,v)=>{let M=f(_(P),y,J+T,R+N,S+v,D);return M.scale.set(k,z,G),M};w(.12,1.3,.8,.95,.02,.08,0),w(.06,1,.9,.9,.16,.1,0);for(let P of[-1,1])w(.075,1.35,.6,.3,.03,.13,P*.1).rotation.z=.45;f(new qt(new zt([new $(J-.08,R+.1,S),new $(J-.155,R+.16,S),new $(J-.165,R+.215,S)]),14,.028,10),y,0,0,0,D),w(.034,1.15,1,.85,-.172,.222,0),f(new sn(.01,.035,8),y,J-.218,R+.216,S,D).rotation.z=Math.PI/2+.15,f(_(.022),h(10292504,.7),J-.232,R+.206,S,D),f(_(.016),h(10295826,.7),J-.17,R+.257,S,D).scale.set(1.5,.8,.4)}),H(-.28,1.08,.13,(J,R,S)=>{for(let y=0;y<6;y++)f(m(.028,.028,.1),h(13209469,.6),J+(y%3-1)*.06,R+(y>2?.045:0),S,D).rotation.x=Math.PI/2}),H(.18,1.14,.12,(J,R,S)=>{f(_(.075),h(7311156,.7),J,R-.01,S,D).scale.y=.5})}),re("trau",D=>{Y(.98,K,1.16,.2,D);for(let H=0;H<7;H++){let J=new Ye;J.position.set(.96,K+.205+H*.004,1.16),J.rotation.y=H*.9,D.add(J),x(.18,.11,h(4160812,.5,{side:ft}),J).rotation.x=Math.PI/2-.08}for(let[H,J]of[[0,0],[.07,.04],[-.04,.07]])f(_(.038),h(7114543,.4),.98+H,K+.27,1.14+J,D).scale.y=1.35}),re("ma",D=>{let H=h(15318335,.75);for(let J=0;J<9;J++){let R=f(d(.3,.018,.22,.004),H,1.24+(t()-.5)*.02,K+.01+J*.02,.74,D);R.rotation.y=(t()-.5)*.15}f(d(.11,.004,.11),h(11735564,.5),1.24,K+.19,.74,D)});for(let D in oe)oe[D].g.visible=!0;return f(d(2.3,.84,.5),o,0,.42,-.98),f(d(2.32,.03,.52),c,0,.83,-.98),{flames:te}}function em({parent:i,mesh:e,vang:t,x:n,y:s,z:r,s:o=.092}){let a=new Ye;a.position.set(n,s,r),a.scale.setScalar(o),i.add(a);let c=(Y,K,D=0,H=0,J=0)=>e(Y,K,D,H,J,a),l=t.clone();l.vertexColors=!0,l.metalness=.82,l.roughness=.38,l.emissiveIntensity=.7,l.side=Hn;let h=t.clone();h.color.setHex(14459958),h.roughness=.42;let u=t.clone();u.color.setHex(15380800),u.roughness=.5;let f=t.clone();f.color.setHex(16507808),f.roughness=.2;let d=t.clone();d.color.setHex(3810308),d.roughness=.12,d.emissive=new Xe(0);let p=t.clone();p.color.setHex(9067538),p.roughness=.2;let _=t.clone(),m=(Y,K)=>Math.exp(-((Y/K)**2)),g=(Y,K,D,H,J,R)=>m(Y-D,J)*m(K-H,R),C=(Y,K,D)=>{let H=Math.min(1,Math.max(0,(D-Y)/(K-Y)));return H*H*(3-2*H)},U=(Y,K)=>{if(K<=Y[0][0])return Y[0][1];for(let D=1;D<Y.length;D++)if(K<=Y[D][0]){let[H,J]=Y[D-1],[R,S]=Y[D],y=Y[Math.max(0,D-2)][1],w=Y[Math.min(Y.length-1,D+1)][1],P=(K-H)/(R-H);return .5*(2*J+(S-y)*P+(2*y-5*J+4*S-w)*P*P+(3*J-y-3*S+w)*P*P*P)}return Y[Y.length-1][1]},L=[[-1.2,.03],[-1.13,.3],[-1,.47],[-.82,.63],[-.6,.79],[-.32,.9],[-.05,.96],[.2,.93],[.45,.95],[.72,.94],[.95,.8],[1.1,.52],[1.2,.02]],E=[[-1.2,.3],[-1.13,.6],[-1,.74],[-.82,.8],[-.6,.85],[-.3,.9],[0,.89],[.25,.95],[.5,.97],[.75,.9],[.95,.72],[1.1,.45],[1.2,.05]],b=[[-1.2,.02],[-.9,.2],[-.6,.45],[-.2,.82],[.2,1.05],[.6,1.08],[.95,.85],[1.2,.05]],x=Y=>-.615-.3*Y*Y+.012*Math.cos(Y*20)*m(Y,.12);function I(Y,K){let D=Math.abs(Y),H=0;H+=.11*g(D,K,.38,.33,.27,.085),H+=.035*g(Y,K,0,.36,.11,.1),H-=.018*g(D,K,.072,.38,.024,.09),H+=.045*g(D,K,.34,.66,.26,.19);for(let[P,k]of[[.6,.009],[.74,.007]])H-=k*m(K-P-.02*Math.cos(Y*7),.022)*m(Y,.45);H-=.2*g(D,K,.38,.13,.19,.125),H+=.016*g(D,K,.37,-.05,.18,.05),H-=.04*g(D,K,.88,.42,.15,.25),H+=.16*g(D,K,.63,-.1,.15,.11),H-=.11*g(D,K,.58,-.5,.15,.17);let J=C(.36,-.29,K)*C(-.43,-.31,K);H+=J*(.27+.02*m(K-0,.1))*m(Y,.075+.055*C(.2,-.3,K)),H+=.1*g(Y,K,0,-.27,.095,.075),H+=.14*g(D,K,.14,-.32,.065,.062),H-=.05*m(Math.hypot(D-.14,(K+.32)*1.1)-.095,.018)*C(.12,.17,D),H-=.05*g(D,K,.085,-.395,.045,.02);let R=Math.min(1,Math.max(0,(-.3-K)/.42));K<-.26&&K>-.8&&(H+=(-.1*m(D-(.23+.27*Math.pow(R,.8)),.032)+.055*m(D-(.32+.27*Math.pow(R,.8)),.055))*m(K+.52,.22)),H+=.02*g(D,K,.055,-.49,.022,.06)-.022*g(Y,K,0,-.49,.028,.065),H+=.06*g(Y,K,0,-.63,.34,.16);let S=x(Y),y=C(.34,.2,D),w=S+.066-.018*m(Y,.06)+.01*m(D-.09,.06)-.2*Y*Y;return H+=.11*y*C(w+.012,w-.008,K)*C(S-.004,S+.025,K),H+=.135*C(.31,.1,D)*m(K-(S-.068),.046),H-=.085*C(.34,.26,D)*m(K-S,.014),H-=.035*g(Y,K,0,-.775,.2,.038),H-=.03*g(D,K,.33,S,.035,.035),H+=.085*g(Y,K,0,-.93,.25,.11),H}let X=(Y,K)=>{let D=Math.max(.03,U(L,K)),H=Math.min(.985,Math.abs(Y)/D),J=Math.pow(H,1/.86),R=Math.sqrt(1-J*J);return U(E,K)*Math.pow(R,.82)+I(Y,K)*C(.2,.7,R)};{let Y=He?150:240,K=He?170:260,D=[],H=[],J=[];for(let S=0;S<=K;S++){let y=S/K*2-1,w=-.1+(y<0?1.1:1.3)*(.6*y+.4*y*y*y),P=Math.max(.001,U(L,w)),k=U(E,w),z=U(b,w);for(let G=0;G<=Y;G++){let T=G/Y*2-1,N=Math.PI*(.38*T+.62*T*T*T),v=Math.sin(N),M=Math.cos(N),A=P*Math.sign(v)*Math.pow(Math.abs(v),.86),B=C(.2,.7,M),W=(M>=0?k:-z)*Math.pow(Math.abs(M),.82)+(B>0?I(A,w)*B:0);D.push(A,w,W);let ne=Math.abs(A),ie=x(A),fe=1,ue=0;B>.3&&(fe-=.16*g(ne,w,.63,-.33,.17,.1)+.3*g(ne,w,.38,.2,.17,.06)+.5*m(w-ie,.012)*C(.34,.26,ne)+.55*g(ne,w,.085,-.398,.04,.018),fe-=.16*m(Math.hypot(ne-.14,(w+.32)*1.1)-.095,.016)*C(.12,.17,ne)+.14*m(w+.775,.028)*m(A,.18),w<-.28&&w>-.8&&(fe-=.45*m(ne-(.23+.27*Math.pow(Math.min(1,Math.max(0,(-.3-w)/.42)),.8)),.032)*m(w+.52,.2)),ue=C(.3,.2,ne)*C(ie-.11,ie-.085,w)*C(ie+.075,ie+.045,w)),H.push(fe*(1-.08*ue),fe*(1-.27*ue),fe*(1-.34*ue))}}for(let S=0;S<K;S++)for(let y=0;y<Y;y++){let w=S*(Y+1)+y,P=w+Y+1;J.push(w,w+1,P,P,w+1,P+1)}let R=new ut;R.setAttribute("position",new We(D,3)),R.setAttribute("color",new We(H,3)),R.setIndex(J),R.computeVertexNormals(),c(R,l)}let F=(Y,K,D,H=20,J=R=>Math.pow(1-R,.75)*C(-.15,.12,R)+.04)=>{let R=new zt(Y.map(z=>new $(...z))),S=He?4:6;He&&(H=Math.max(6,Math.round(H*.55)));let y=new qt(R,H,1,S),w=y.attributes.position,P=new $,k=new $;for(let z=0;z<=H;z++){R.getPointAt(z/H,k);let G=K*J(z/H);for(let T=0;T<=S;T++){let N=z*(S+1)+T;P.fromBufferAttribute(w,N).sub(k).multiplyScalar(G).add(k),w.setXYZ(N,P.x,P.y,P.z)}}return y.computeVertexNormals(),c(y,D)},Q=7,ee=()=>(Q=Q*16807%2147483647)/2147483647-.5;for(let Y of[-1,1]){let K=Y*.375,D=.13,H=.215,J=.19,R=X(K,D)-H+.082,S=(z,G,T=0)=>R+Math.sqrt(Math.max(0,(H+T)**2-z*z-G*G)),y=z=>.16*z*Y,w=z=>.078*Math.pow(Math.max(0,1-(z/J)**2),.8)+y(z),P=z=>-.044*Math.max(0,1-(z/J)**2)+y(z);c(new nt(H,40,30),f,K,D,R);let k=(z,G,T,N,v)=>{let M=c(new nt(H+G,32,8,0,Math.PI*2,0,Math.asin(z/(H+G))),T,K,D,R);M.rotation.x=Math.PI/2-Math.asin(v/H),M.rotation.z=-Math.asin(N/H)};k(.08,.0025,p,-Y*.006,.006),k(.042,.0045,d,-Y*.006,.006),c(new nt(.012,10,8),f,K+.016,D+.028,S(.022,.022,.005));for(let[z,G,T]of[[w,1,.1],[P,-1,.078]]){let M=[],A=[],B=[];for(let ie=0;ie<=7;ie++)for(let fe=0;fe<=36;fe++){let ue=-J*1.12+fe/36*J*2.24,ge=ie/7,Z=z(ue)+G*T*ge,we=S(ue,Z,.018),Te=we*(1-C(.35,1,ge))+(X(K+ue,D+Z)+.006)*C(.35,1,ge);M.push(K+ue,D+Z,Te);let Ve=1-.14*m(ge-.45,.12)*(G>0?1:.5);A.push(Ve,Ve,Ve)}for(let ie=0;ie<7;ie++)for(let fe=0;fe<36;fe++){let ue=ie*37+fe,ge=ue+36+1;G>0?B.push(ue,ue+1,ge,ge,ue+1,ge+1):B.push(ue,ge,ue+1,ge,ge+1,ue+1)}let W=new ut;W.setAttribute("position",new We(M,3)),W.setAttribute("color",new We(A,3)),W.setIndex(B),W.computeVertexNormals(),c(W,l);let ne=[];for(let ie=0;ie<=12;ie++){let fe=-J+ie/12*J*2;ne.push([K+fe,D+z(fe),S(fe,z(fe),.022)])}F(ne,G>0?.017:.0085,G>0?u:p,32,ie=>.45+.55*Math.sin(Math.PI*ie))}{let z=[];for(let G=0;G<=10;G++){let T=-J*.9+G/10*J*1.9,N=w(T)+.033;z.push([K+T,D+N,Math.max(X(K+T,D+N)+.008,S(T,N,.022))])}F(z,.0065,p,24,G=>Math.sin(Math.PI*(.05+.9*G)))}F([[K+Y*J*.95,D+y(Y*J),S(J*.95,.02,.02)],[K+Y*.22,D+.05,X(K+Y*.22,D+.05)+.004],[K+Y*.29,D+.085,X(K+Y*.29,D+.085)-.004]],.008,u,10)}let j=Y=>.285+.17*Math.pow(Y,.85)-.02*Math.pow(Y,6);for(let Y of[-1,1])for(let K=0;K<110;K++){let D=K%55/54,H=.11+.56*D+ee()*.02,J=j(D)+ee()*.085*(1-.6*D),R=H+.15+D*.04,S=j(Math.min(1.25,D+.27))+.012+ee()*.03,y=(w,P,k)=>[Y*w,P,X(w,P)+k];F([y(H,J,-.006),y((H+R)/2,(J+S)/2+.012,.026),y(R,S,.012)],.016*(1-.45*D*D),u,8)}let te=(Y,K)=>X(Y,K),ae=h.clone();ae.color.setHex(13670960);for(let Y of[-1,1])for(let K=0;K<26;K++){let D=K%13/12,H=.02+D*.17+ee()*.012,J=-.462-D*.035+ee()*.02;F([[Y*H,J,te(H,J)-.006],[Y*(H+.06),J-.04,te(H+.06,J-.04)+.025],[Y*(H+.13),J-.13-D*.03,te(H+.13,J-.13)+.012]],.015,K%3?ae:h,14)}for(let Y=0;Y<144;Y++){let K=Y%3,D=(Y/3|0)/47-.5,H=D*.56+ee()*.02,J=-.84-K*.08-D*D*.3+ee()*.07,R=Math.sin(Y*1.7)*.045,S=1.85-Math.abs(D)*1.4+ee()*.22;F([[H,J,te(H,J)-.02],[H*1.08+R,J-S*.26,1.04-K*.055-D*D*.6],[H*.72-R,J-S*.55,1.14-K*.05-D*D*.4],[H*.4+R*.8,J-S*.8,1.17-K*.045],[H*.14-R*.3,J-S,1.2-K*.04+ee()*.07]],.031,h,34)}for(let Y=-5;Y<=5;Y++){let K=Y*.012;F([[K*.9,-.76,te(K,-.76)-.008],[K*.8,-.86,te(K,-.86)+.035],[K*.15,-1.02+Math.abs(K),te(0,-.93)+.075]],.0105,Y%2?ae:h,10)}let oe=t.clone();oe.color.setHex(12159016),oe.roughness=.46;for(let Y of[-1,1]){for(let K=0;K<14;K++){let D=K/13;F([[Y*.9,.72,.46-D*.5],[Y*.985,.48-D*.04,.34-D*.46],[Y*1,.34-D*.1,.1-D*.46],[Y*.9,.2-D*.2,-.3-D*.45]],.024,oe,16)}for(let K=0;K<6;K++){let D=K/5;F([[Y*.93,.42-D*.08,.4-D*.09],[Y*.985,.24-D*.07,.36-D*.07],[Y*.96,.08-D*.06,.34-D*.04]],.022,h,12)}}for(let Y of[-1,1]){let K=(J,R)=>F(J.map(([S,y,w])=>[Y*S,y,w]),R,t,24,()=>1);K([[.94,.14,.14],[1.04,.3,.02],[1.06,.16,-.14],[1.02,-.14,-.08],[.97,-.3,.03],[.93,-.22,.12]],.045),K([[.97,.1,.06],[1,.16,-.03],[.99,-.06,-.05],[.96,-.12,.03]],.03),c(new nt(.17,20,14),t,Y*.945,0,-.01).scale.set(.35,1.45,.9),c(new nt(.09,16,12),t,Y*.93,-.27,.02).scale.set(.5,1.2,.8)}c(new nt(1,48,32,Math.PI*.94,Math.PI*1.12),oe,0,.12,-.1).scale.set(1,1.08,1.02);for(let Y=0;Y<46;Y++){let K=Math.PI*(.6+.8*(Y/45)),D=Math.sin(K),H=Math.cos(K);F([[D*.99,.72,H*1.03-.1],[D*1.02,.15,H*1.04-.1],[D*.86,-.42,H*.9-.1],[D*.62,-.72,H*.62-.1]],.035,oe,18)}let re=t.clone();re.color.setHex(13868084),re.roughness=.42;let he=(Y,K,D,H,J)=>{let R=[];for(let S=0;S<48;S++){let y=S/48*Math.PI*2,w=Math.sin(y),P=Math.cos(y),k=Y+.1*P-.1+H*w,z=U(L,Math.min(1.05,k))+K,G=(P>=0?U(E,Math.min(1.05,k)):U(b,k))+K;R.push(new $(z*Math.sign(w)*Math.pow(Math.abs(w),.86),k,G*Math.sign(P)*Math.pow(Math.abs(P),.82)))}c(new qt(new zt(R,!0),160,D,12,!0),J)};he(.85,.12,.115,0,_),[[1.01,.18,.08],[1.17,.17,.12],[1.31,.07,.15]].forEach(([Y,K,D],H)=>{he(Y,K,.12,D,H%2?_:re),he(Y+.015,K-.006,.12,-D,H%2?re:_)}),c(new nt(1.11,56,28,0,Math.PI*2,0,Math.PI/2),_,0,1.17,-.09).scale.set(1,.62,1.08);for(let Y of[-1,1]){let K=F([[Y*.14,.78,-1.1],[Y*.3,.3,-1.2],[Y*.34,-.3,-1.13],[Y*.42,-.85,-1.08]],.17,re,24,H=>.55+.45*H),D=K.geometry.attributes.position;for(let H=0;H<D.count;H++)D.setZ(H,-1.14+(D.getZ(H)+1.14)*.45);K.geometry.computeVertexNormals()}{let Y=U(E,.97)+.31;for(let K=0;K<8;K++){let D=K/8*6.2832;c(new nt(.05,10,8),_,Math.cos(D)*.095,1.02+Math.sin(D)*.095,Y-.03).scale.set(1,1,.6)}c(new nt(.07,18,14),f,0,1.02,Y)}return a}function tm({parent:i,mesh:e,x:t,y:n,z:s,k:r=1}){let o=new Ye;o.position.set(t,n,s),o.scale.setScalar(r),i.add(o);let a=(y,w,P,k)=>{let z=document.createElement("canvas");z.width=y,z.height=w,P(z.getContext("2d"),y,w);let G=new on(z);return k&&(G.colorSpace=Ct),G.anisotropy=8,G},c=new Rt({color:15907912,metalness:.92,roughness:.34,emissive:3810820,side:ft}),l=c.clone();l.color.setHex(12881708),l.roughness=.44;let h=(y,w=5)=>{let P=c.clone();return P.bumpMap=y,P.bumpScale=w,P},u=He?56:96,f=(y,w,P=0,k=0,z=0)=>e(y,w,P,k,z,o),d=(y,w,P,k,z,G)=>{let T=f(new nt(y,He?14:24,He?10:18),w,P,k,z);return G&&T.scale.set(...G),T},p=(y,w,P,k=c,z=24)=>{let G=new zt(y.map(A=>new $(...A))),T=new qt(G,z,1,12),N=T.attributes.position,v=new $,M=new $;for(let A=0;A<=z;A++){G.getPointAt(A/z,M);let B=w+(P-w)*(A/z);for(let W=0;W<=12;W++){let ne=A*13+W;v.fromBufferAttribute(N,ne).sub(M).multiplyScalar(B).add(M),N.setXYZ(ne,v.x,v.y,v.z)}}return T.computeVertexNormals(),f(T,k)},_=(y,w,P,k,z,G=Math.PI/2,T=1,N=c)=>{let v=f(new xt(y,w,8,u),N,P,k,z);return v.rotation.x=G,v.scale.y=T,v},m=(y,w,P=0)=>{let k=[],z=[],G=[],T=u,N=y[0][0],v=y[y.length-1][0];y.forEach(([A,B,W,ne=0])=>{let ie=(A-N)/(v-N);for(let fe=0;fe<=T;fe++){let ue=(fe/T-.5)*6.2832,ge=1+P*Math.pow(1-ie,1.6)*(Math.sin(ue*9+.6)*.7+Math.sin(ue*17)*.3);k.push(Math.sin(ue)*B*ge,A,Math.cos(ue)*W*ge+ne),z.push(fe/T,ie)}});for(let A=0;A<y.length-1;A++)for(let B=0;B<T;B++){let W=A*(T+1)+B,ne=W+T+1;G.push(W,W+1,ne,ne,W+1,ne+1)}let M=new ut;return M.setAttribute("position",new We(k,3)),M.setAttribute("uv",new We(z,2)),M.setIndex(G),M.computeVertexNormals(),f(M,w)},g=.24,C=new Ft(.29*Math.SQRT2,.35*Math.SQRT2,g,4,1).rotateY(Math.PI/4);f(C,c,0,g/2+.035,0).scale.z=.62,f(new nn(.73,.035,.47),l,0,.018,0),f(new nn(.6,.025,.39),c,0,g+.047,0);let U=a(1024,384,(y,w,P)=>{y.fillStyle="#c89530",y.fillRect(0,0,w,P),y.strokeStyle="#5a3a06",y.lineWidth=9,y.strokeRect(14,14,w-28,P-28),y.lineWidth=4,y.strokeRect(34,34,w-68,P-68),y.fillStyle="#4a2e02",y.textAlign="center",y.font="bold 58px serif",y.fillText("QU\u1ED0C C\xD4NG TI\u1EBET CH\u1EBE",w/2,116),y.fillText("H\u01AFNG \u0110\u1EA0O \u0110\u1EA0I V\u01AF\u01A0NG",w/2,190),y.font="bold 100px serif",y.fillText("TR\u1EA6N QU\u1ED0C TU\u1EA4N",w/2,312)},!0),L=f(new Bt(.5,.19),new Rt({map:U,metalness:.45,roughness:.4,emissive:16777215,emissiveMap:U,emissiveIntensity:.16}),0,g/2+.035,.214);L.rotation.x=-Math.atan(.06*.62/g);let E=g+.06;for(let y of[-1,1])p([[y*.085,E+.42,0],[y*.11,E+.22,.01],[y*.125,E+.05,.015]],.078,.062,c,10),_(.068,.009,y*.118,E+.17,.012),d(.066,c,y*.132,E+.035,.06,[.95,.6,1.75]),p([[y*.135,E+.03,.14],[y*.14,E+.04,.19],[y*.142,E+.085,.185]],.034,.012,c,10),_(.06,.008,y*.132,E+.012,.06,Math.PI/2,1.75);let b=a(1024,512,(y,w,P)=>{y.fillStyle="#808080",y.fillRect(0,0,w,P),y.lineCap="round";let k=(z,G)=>{y.lineWidth=z,y.strokeStyle="#fff",y.beginPath(),G(),y.stroke(),y.lineWidth=z*.4,y.strokeStyle="#222",y.beginPath(),G(),y.stroke()};for(let z=0;z<3;z++)for(let G=-1;G<22;G++)for(let T of[30,19,9])k(5,()=>y.arc(G*50+z%2*25,P-16-z*24,T,Math.PI,0));for(let z=-1;z<7;z++){let G=z*170+60;k(9,()=>{y.moveTo(G,P-92),y.bezierCurveTo(G+20,P-210,G+110,P-230,G+130,P-150),y.bezierCurveTo(G+142,P-100,G+80,P-96,G+78,P-140)}),k(7,()=>{y.arc(G+42,P-150,26,0,4.6)}),k(7,()=>{y.moveTo(G+120,P-100),y.quadraticCurveTo(G+150,P-190,G+182,P-112)})}k(8,()=>{y.moveTo(0,P-6),y.lineTo(w,P-6)}),k(6,()=>{y.moveTo(w*.5,0),y.quadraticCurveTo(w*.54,P*.6,w*.62,P)})});m([[E+.2,.3,.2,.012],[E+.3,.27,.175,.008],[E+.45,.215,.14],[E+.6,.17,.12],[E+.71,.155,.11]],h(b,7),.085),m([[E+.2,.3,.2,.012],[E+.205,.285,.188,.012]],l,.085);let x=new Bt(1,1,16,20),I=x.attributes.position;for(let y=0;y<I.count;y++){let w=I.getX(y)*2,P=.5-I.getY(y),k=.07+.075*P;I.setXYZ(y,w*k+.012*P,E+.69-P*.47,.122+.105*Math.pow(P,1.3)-w*w*.028+Math.sin(w*5)*.006*P)}x.computeVertexNormals(),f(x,h(b,6));for(let y of[-1,1])p([[y*.072,E+.69,.098],[y*.105,E+.48,.14],[y*.155,E+.22,.205]],.006,.006,l,16);let X=a(512,256,(y,w,P)=>{y.fillStyle="#808080",y.fillRect(0,0,w,P),y.strokeStyle="#a8a8a8",y.lineWidth=4;for(let k=0;k<5;k++)for(let z=0;z<9;z++)y.beginPath(),y.arc(z*62+k%2*31,k*56+20,17,.5,5.4),y.stroke()});m([[E+.71,.155,.11],[E+.8,.165,.118],[E+.92,.215,.135],[E+1.01,.23,.13],[E+1.08,.195,.11],[E+1.125,.115,.085],[E+1.15,.065,.065]],h(X,2.5)),m([[E+1.135,.072,.07,.004],[E+1.178,.058,.058,.006]],h(X,3)),_(.059,.006,0,E+1.178,.006,Math.PI/2,1,l),_(.065,.0035,0,E+1.159,.005,Math.PI/2,1,l),_(.073,.007,0,E+1.138,.004),p([[.05,E+1.135,.06],[.105,E+1.05,.112],[.165,E+.92,.112],[.17,E+.78,.09]],.008,.008,l,24);let F=a(512,512,(y,w)=>{y.fillStyle="#666",y.fillRect(0,0,w,w),y.lineCap="round",y.lineJoin="round";let P=(z,G,T="#fff")=>{y.lineWidth=z,y.strokeStyle=T,y.beginPath(),G(),y.stroke()};P(22,()=>y.rect(14,14,w-28,w-28)),P(8,()=>y.rect(44,44,w-88,w-88));let k=()=>{y.moveTo(256,190),y.bezierCurveTo(390,185,420,330,320,385),y.bezierCurveTo(230,435,110,380,125,285),y.bezierCurveTo(135,225,215,235,210,295),y.bezierCurveTo(212,345,300,345,300,295)};P(46,k),P(30,k,"#aaa");for(let z=0;z<26;z++){let G=z/26*6.2832,T=262+Math.cos(G)*130,N=302+Math.sin(G)*88;P(5,()=>y.arc(T,N,14,G-.6,G+2.2))}y.fillStyle="#ddd",y.beginPath(),y.ellipse(256,155,58,52,0,0,7),y.fill();for(let z of[-1,1]){let G=T=>256+z*T;y.fillStyle="#fff",y.beginPath(),y.arc(G(24),142,15,0,7),y.fill(),y.fillStyle="#222",y.beginPath(),y.arc(G(24),143,7,0,7),y.fill(),P(10,()=>{y.moveTo(G(28),108),y.quadraticCurveTo(G(50),70,G(100),66)}),P(7,()=>{y.moveTo(G(58),82),y.lineTo(G(66),56)}),P(6,()=>{y.moveTo(G(20),182),y.bezierCurveTo(G(80),215,G(95),150,G(150),170)});for(let T=0;T<4;T++)P(8,()=>{y.moveTo(G(52),135+T*17),y.quadraticCurveTo(G(92),128+T*24,G(100-T*6),108+T*30)});P(12,()=>{y.moveTo(G(108),300),y.quadraticCurveTo(G(160),270,G(168),232)});for(let T of[-20,0,20])P(6,()=>{y.moveTo(G(166),238),y.lineTo(G(168+T),206)});for(let[T,N]of[[165,100],[172,368]])P(7,()=>y.arc(G(T),N,24,.3,5.4)),P(6,()=>y.arc(G(T-4),N+3,10,.3,5.4))}P(8,()=>y.arc(256,178,26,.2,2.94),"#333"),P(7,()=>y.arc(256,160,12,3.3,6.1),"#333");for(let z=0;z<7;z++)for(let G of[30,17])P(5,()=>y.arc(76+z*60,462,G,Math.PI,0))}),Q=new Bt(.19,.175,12,12),ee=Q.attributes.position;for(let y=0;y<ee.count;y++){let w=ee.getX(y);ee.setZ(y,-w*w*1.9+ee.getY(y)*.02)}Q.computeVertexNormals();let j=h(F,9);j.map=a(512,512,y=>{y.drawImage(F.image,0,0),y.globalCompositeOperation="screen",y.fillStyle="#777",y.fillRect(0,0,512,512)},!0),f(Q,j,0,E+.925,.145);for(let y of[-1,1])p([[y*.096,E+.838,.133],[y*.096,E+1.012,.135]],.006,.006,c,4),p([[-.096,E+.925+y*.088,.13],[0,E+.925+y*.088,.15],[.096,E+.925+y*.088,.13]],.006,.006,c,12);m([[E+.7,.166,.122],[E+.745,.168,.124],[E+.79,.17,.122]],l);for(let y of[.703,.787])_(.169,.008,0,E+y,0,Math.PI/2,.73);for(let y=-3;y<=3;y++){let w=y*.36;d(.018,c,Math.sin(w)*.17,E+.745,Math.cos(w)*.126,[1.3,1,.55])}d(.034,c,.085,E+.715,.118,[1,1,.7]),_(.026,.009,.085,E+.715,.143,0);for(let y of[0,1])p([[.085,E+.7,.14],[.09+y*.035,E+.58,.17+y*.004],[.085+y*.055,E+.45,.175]],.014,.008,c,16);let te=new Bt(1,1,36,24),ae=te.attributes.position;for(let y=0;y<ae.count;y++){let w=ae.getX(y)*2,P=.5-ae.getY(y),k=.2+.15*Math.pow(P,.8);ae.setXYZ(y,w*k,E+1.09-P*1,-.1-.135*P+Math.pow(Math.abs(w),2.2)*.085*(1-P*.6)+Math.sin(w*11+P*2)*.026*P)}te.computeVertexNormals(),f(te,l);let oe=y=>new $(...y),re=(y,w,P,k,z)=>{let G=oe(y),T=oe(w).normalize(),N=new $(0,0,1).addScaledVector(T,-T.z).normalize(),v=new $().crossVectors(T,N).multiplyScalar(P),M=(W,ne,ie=k)=>G.clone().addScaledVector(T,W).addScaledVector(N,Math.cos(ne)*ie).addScaledVector(v,Math.sin(ne)*ie).toArray();[.03,.01,-.01,-.03].forEach((W,ne)=>{let ie=ne===3?.0088:.0102,fe=k+ie*.8;p([M(W,-1.1,fe),M(W,-.15,fe+.006),M(W,.9,fe),M(W,2,fe),M(W-.002,2.9,fe-.002)],ie*1.08,ie*.8,c,18),d(ie*1.12,c,...M(W,-.1,fe+.005)),d(ie*.8,c,...M(W-.002,2.9,fe-.002))});let A=oe(M(0,-1.45,k+.016));d(.03,c,A.x,A.y,A.z,[.8,1.35,1]).quaternion.setFromUnitVectors(new $(0,1,0),T),p([M(.028,-1.6,k+.022),M(.05,-2.4,k+.016),M(.04,-3.45,k+.008)],.015,.009,c,12),d(.009,c,...M(.04,-3.45,k+.008)),p([A.toArray(),A.clone().lerp(oe(z),.55).toArray(),z],.026,.03,c,10)},he=(y,w,P,k)=>{let z=(N,v,M,A=[0,0,0])=>N.map((B,W)=>B+(v[W]-B)*M+A[W]);p([y,z(y,w,.5,[Math.sign(y[0])*.012,0,0]),w],.072,.062,c,18),d(.062,c,...w),d(.056,c,...y),p([w,z(w,P,.5),P],.062,.054,c,18);let G=oe(P).sub(oe(w)).normalize();for(let[N,v]of[[0,.054]]){let M=oe(P).addScaledVector(G,-N);f(new xt(v,.006,8,u),l,M.x,M.y,M.z).quaternion.setFromUnitVectors(new $(0,0,1),G)}d(.046,l,...oe(P).addScaledVector(G,-.012).toArray()),p([z(w,P,.65,[0,-.025,0]),z(w,k,.6),k],.045,.01,c,16).geometry.computeBoundingBox(),p([w,z(w,k,.6),k],.052,.008,l,16)},Y=-.095,K=.215;he([-.17,E+1.045,0],[-.272,E+.855,.005],[-.178,E+.848,.168],[-.262,E+.64,.04]),p([[Y-.008,E+.71,K],[Y+.008,E+1.03,K]],.025,.025,c,4);for(let[y,w,P]of[[.71,-.008,.033],[.74,-.0065,.029],[1,.0065,.029],[1.03,.008,.033]])_(P-.006,.007,Y+w,E+y,K);d(.02,c,Y+.01,E+1.05,K),d(.019,c,Y-.01,E+.69,K),re([Y-.001,E+.852,K],[.05,1,0],1,.025,[-.172,E+.848,.172]);let D=oe([.228,E+.755,.152]),H=oe([.352,E+.03,.07]),J=D.clone().sub(H).normalize(),R=y=>D.clone().lerp(H,y),S=(y,w,P,k,z=c)=>p([R(y).toArray(),R(w).toArray()],P,k,z,8);he([.17,E+1.045,0],[.292,E+.85,-.012],[.296,E+.718,.112],[.305,E+.55,-.005]),S(.02,.185,.016,.016,l);for(let y of[.04,.165])S(y-.006,y+.006,.02,.02);{let y=R(0);d(.027,c,y.x,y.y,y.z,[1.1,.85,.8]).quaternion.setFromUnitVectors(new $(0,1,0),J)}re(R(.105).toArray(),J.toArray(),-1,.016,[.292,E+.712,.118]);{let y=R(.2),w=new Ye;w.position.copy(y),w.quaternion.setFromUnitVectors(new $(0,1,0),J),o.add(w),e(new nn(.11,.022,.04),c,0,0,0,w);for(let P of[-1,1])e(new nt(.019,14,10),c,P*.06,.006,0,w);e(new nt(.024,16,12),l,0,-.008,0,w).scale.set(1,1.2,.95)}{let y=R(.21),w=R(1),P=y.distanceTo(w),k=new Ft(.027,.019,P,20),z=f(k,l,...y.clone().lerp(w,.5).toArray());z.scale.z=.6,z.quaternion.setFromUnitVectors(new $(0,1,0),J);for(let G of[.24,.45,.72,.97]){let T=R(G),N=.028-.009*(G-.21),v=_(N,.006,T.x,T.y,T.z);v.quaternion.setFromUnitVectors(new $(0,0,1),J),v.scale.set(1,.65,1)}d(.022,c,w.x,w.y,w.z,[1,1.2,.7])}return p([[0,E+1.13,.004],[0,E+1.24,.014]],.05,.048,c,4),em({parent:o,mesh:e,vang:c,x:0,y:E+1.29,z:.022,s:.094}),o}var bM=["2026-02-17","2027-02-06","2028-01-26","2029-02-13","2030-02-02","2031-01-23","2032-02-11","2033-01-31","2034-02-19","2035-02-08","2036-01-28","2037-02-15","2038-02-04","2039-01-24","2040-02-12"],Ka=(()=>{let i=new URLSearchParams(location.search).get("tet");if(i==="1")return!0;if(i==="0")return!1;let e=Date.now();return bM.some(t=>{let n=(e-new Date(t+"T00:00:00+07:00"))/864e5;return n>=-30&&n<15})})();var et=(i,e,t)=>new $(i,e,t),Th={},At=(i,e=.55,t={})=>Th[i+":"+e]||(Th[i+":"+e]=new Rt(Object.assign({color:i,roughness:e,side:ft},t))),nm=11,Dt=()=>(nm=nm*16807%2147483647)/2147483647;function Ja(){let i=new Map;return{them:(n,s,r,o,a)=>{let c=n.clone();c.applyMatrix4(new st().compose(r||et(0,0,0),o||new Tt,a||et(1,1,1))),i.has(s)||i.set(s,[]),i.get(s).push(c)},xuat:(n,s,r,o,a=1)=>{let c=new Ye;c.position.set(s,r,o),c.scale.setScalar(a);for(let[l,h]of i){let u=new ot(mo(h,!1),l);u.castShadow=u.receiveShadow=!0,c.add(u),h.forEach(f=>f.dispose())}return n.add(c),c}}}function _o(i,e,t,n=14,s=7){let r=new zt(i),o=new qt(r,n,1,s),a=o.attributes.position,c=et(0,0,0),l=et(0,0,0);for(let h=0;h<=n;h++){r.getPointAt(h/n,c);let u=e+(t-e)*(h/n);for(let f=0;f<=s;f++){let d=h*(s+1)+f;l.fromBufferAttribute(a,d).sub(c).multiplyScalar(u).add(c),a.setXYZ(d,l.x,l.y,l.z)}}return o.computeVertexNormals(),o}function M0(i,e=28){let t=new zt(i.map(l=>et(l[0],l[1],0))),n=new zt(i.map((l,h)=>et(h,l[2],l[3]))),s=34,r=[],o=[],a=[];for(let l=0;l<=s;l++){let h=t.getPoint(l/s),u=n.getPoint(l/s);for(let f=0;f<=e;f++){let d=f/e*Math.PI*2;r.push(h.x,h.y+Math.sin(d)*Math.max(.001,u.y),Math.cos(d)*Math.max(.001,u.z)),o.push(l/s,f/e)}}for(let l=0;l<s;l++)for(let h=0;h<e;h++){let u=l*(e+1)+h,f=u+e+1;a.push(u,f,u+1,f,f+1,u+1)}let c=new ut;return c.setAttribute("position",new We(r,3)),c.setAttribute("uv",new We(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function yo(i,e,t,n=.5){let s=new Bt(1,1,4,7),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)*2,c=r.getY(o)+.5,l=e*Math.pow(Math.sin(Math.PI*Math.min(.97,.06+c*.94)),n);r.setXYZ(o,a*l*.5,t*i*c*c+a*a*l*.28,c*i)}return s.computeVertexNormals(),s}var qn=(i,e,t)=>new Tt().setFromEuler(new Kn(i,e,t,"YXZ")),vh;function wM(){if(vh)return vh;let i=[];return(He?[[14,.062,.05],[12,.05,-.35],[9,.038,-.75],[6,.026,-1.15]]:[[22,.064,.08],[20,.056,-.18],[16,.048,-.45],[13,.039,-.75],[9,.03,-1.05],[6,.022,-1.35]]).forEach(([t,n,s],r)=>{for(let o=0;o<t;o++){let a=yo(n*(.9+Dt()*.2),.0125,.34,.6);a.applyMatrix4(new st().compose(et(0,r*.0045,0),qn(s+(Dt()-.5)*.14,o/t*6.2832+r*.31,0),et(1,1,1))),i.push(a)}}),vh=mo(i,!1),vh}function sm(i){let e=yo(i,i*.62,.12,.7),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getZ(n)/i;t.setX(n,t.getX(n)*(1+Math.sin(s*19)*.22))}return e}function bh(i,e,t,n,s,r){let o=Ja(),a=At(15659244,.14),c=At(4155942),l=At(3496223,.6),h=At(r,.5,{emissive:r,emissiveIntensity:.1}),u=At(13214236,.6);return o.them(new kn([[0,0],[.075,0],[.085,.015],[.115,.11],[.085,.21],[.052,.28],[.05,.31],[.085,.36],[.07,.36],[0,.33]].map(d=>new Me(...d)),32),a),o.them(new xt(.11,.008,6,32),At(2772879,.3),et(0,.115,0),qn(1.5708,0,0)),bh.L.forEach(([d,p,_],m)=>{let g=et(d*.1,.3,_*.1),C=et(d,p,_),U=g.clone().lerp(C,.55).add(et(d*.12,0,.02));o.them(_o([g,U,C],.008,.0055,8,5),c);let L=qn(.55+_*1.6,0,-d*1.5),E=1.05+m*7%5*.07;o.them(wM(),h,C,L,et(E,E,E)),o.them(new nt(.012,10,8),u,C.clone().add(et(0,.028,0).applyQuaternion(L)),L,et(1,.6,1));for(let b=0;b<3;b++){let x=g.clone().lerp(C,.3+b*.2);o.them(sm(.11-b*.015),l,x,qn(-.15-Dt()*.3,m*1.9+b*2.3,0))}}),o.xuat(i,e,t,n,s)}bh.L=[[0,.83,0],[-.13,.74,.04],[.14,.73,.02],[-.07,.66,.1],[.08,.62,.1],[-.18,.6,-.02],[.19,.57,-.01],[-.01,.54,.13],[-.09,.79,-.06],[.09,.8,-.05]];function AM(){let i=[[-.075,.098,0,-.01,.092,0,.082,.088,.03],[-.01,.094,0,.085,.102,0,.088,.058,.035],[.085,.104,0,.158,.15,0,.042,.012,.03],[-.075,.115,0,-.14,.178,0,.056,.027,.04],[-.14,.178,0,-.15,.228,0,.027,.021,.02],[-.15,.232,0,-.174,.229,0,.028,.018,.014]];for(let e of[-1,1])i.push([.045,.085,e*.062,-.022,.05,e*.082,.048,.022,.018],[-.022,.05,e*.082,.062,.024,e*.09,.019,.012,.014],[.062,.024,e*.09,.135,.02,e*.06,.011,.008,.008],[.135,.02,e*.06,.168,.014,e*.072,.007,.003,.004],[.135,.02,e*.06,.17,.016,e*.048,.007,.003,.004],[-.068,.128,e*.07,-.018,.096,e*.092,.029,.019,.012],[-.018,.096,e*.092,.035,.138,e*.09,.02,.016,.007],[.035,.138,e*.09,.052,.192,e*.064,.015,.005,.007],[.02,.133,e*.086,.08,.166,e*.058,.012,.004,.007]);return i}var xo;function EM(){if(xo)return xo;let i=AM(),e=He?.0068:.0048,t=[-.24,-.012,-.15],n=[Math.ceil(.44/e),Math.ceil(.35/e),Math.ceil(.3/e)],s=(E,b,x)=>{let I=1;for(let[X,F,Q,ee,j,te,ae,oe,re]of i){let he=ee-X,Y=j-F,K=te-Q,D=Math.max(0,Math.min(1,((E-X)*he+(b-F)*Y+(x-Q)*K)/(he*he+Y*Y+K*K))),H=Math.hypot(E-X-he*D,b-F-Y*D,x-Q-K*D)-(ae+(oe-ae)*D),J=Math.max(re-Math.abs(I-H),0)/re;I=Math.min(I,H)-J*J*re*.25}return I},r=[n[0]+1,n[1]+1,n[2]+1],o=new Float32Array(r[0]*r[1]*r[2]),a=(E,b,x)=>E+r[0]*(b+r[1]*x),c=4,l=c*e*1.6;for(let E=0;E<r[2];E+=c)for(let b=0;b<r[1];b+=c)for(let x=0;x<r[0];x+=c){let I=s(t[0]+(x+1.5)*e,t[1]+(b+1.5)*e,t[2]+(E+1.5)*e),X=Math.abs(I)<l;for(let F=E;F<Math.min(E+c,r[2]);F++)for(let Q=b;Q<Math.min(b+c,r[1]);Q++)for(let ee=x;ee<Math.min(x+c,r[0]);ee++)o[a(ee,Q,F)]=X?s(t[0]+ee*e,t[1]+Q*e,t[2]+F*e):I}let h=new Int32Array(o.length).fill(-1),u=[],f=[],d=[],p=[],_=[],m=new Xe(16174942),g=new Xe(15376926),C=new Xe(11821068),U=new Xe,L=(E,b,x)=>Math.sin(E*131+Math.sin(x*97)*2)*Math.sin(b*117+Math.sin(E*83)*2)*Math.sin(x*143+Math.sin(b*71)*2);for(let E=0;E<n[2];E++)for(let b=0;b<n[1];b++)for(let x=0;x<n[0];x++){let I=0,X=0,F=0,Q=0;for(let he=0;he<3;he++)for(let Y=0;Y<2;Y++)for(let K=0;K<2;K++){let D=[x,b,E],H=[x,b,E];D[(he+1)%3]+=Y,D[(he+2)%3]+=K,H[(he+1)%3]+=Y,H[(he+2)%3]+=K,H[he]++;let J=o[a(...D)],R=o[a(...H)];if(J<0!=R<0){let S=J/(J-R);I+=D[0]+(H[0]-D[0])*S,X+=D[1]+(H[1]-D[1])*S,F+=D[2]+(H[2]-D[2])*S,Q++}}if(!Q)continue;let ee=t[0]+I/Q*e,j=t[1]+X/Q*e,te=t[2]+F/Q*e,ae=.002,oe=et(s(ee+ae,j,te)-s(ee-ae,j,te),s(ee,j+ae,te)-s(ee,j-ae,te),s(ee,j,te+ae)-s(ee,j,te-ae)).normalize();h[a(x,b,E)]=u.length/3,u.push(ee,j,te),f.push(oe.x,oe.y,oe.z),p.push(ee*4,te*4);let re=Math.max(0,Math.min(1,1-s(ee+oe.x*.016,j+oe.y*.016,te+oe.z*.016)/.016));U.copy(m).lerp(g,Math.max(0,Math.min(1,.55+oe.y*.6+L(ee*.35,j*.35,te*.35)*.9))),U.lerp(C,Math.min(1,re*1.25+Math.max(0,L(ee*.55+3,j*.55,te*.55))*.75+(j>.213?.12:0))),U.multiplyScalar(1+L(ee*2.6,j*2.6,te*2.6)*.09),d.push(U.r,U.g,U.b)}for(let E=0;E<n[2];E++)for(let b=0;b<n[1];b++)for(let x=0;x<n[0];x++)for(let I=0;I<3;I++){let X=[x,b,E],F=(I+1)%3,Q=(I+2)%3;if(!X[F]||!X[Q])continue;let ee=[x,b,E];ee[I]++;let j=o[a(...X)]<0;if(j===o[a(...ee)]<0)continue;let te=[[1,1],[0,1],[0,0],[1,0]].map(([ae,oe])=>{let re=[x,b,E];return re[F]-=ae,re[Q]-=oe,h[a(...re)]});j||te.reverse(),_.push(te[0],te[1],te[2],te[0],te[2],te[3])}xo=new ut;for(let[E,b,x]of[["position",u,3],["normal",f,3],["color",d,3],["uv",p,2]])xo.setAttribute(E,new We(b,x));return xo.setIndex(_),xo}function rm(i,e,t,n,s=1){let r=Ja(),o=Th.ga||(Th.ga=new Pt({vertexColors:!0,roughness:.36,clearcoat:.55,clearcoatRoughness:.22,emissive:2757632})),a=At(14260778,.3),c=At(12068890,.38),l=At(2757126,.25),h=At(3104546,.55),u=new Ye;u.position.set(e,t,n),u.scale.setScalar(s),i.add(u);let f=new ot(EM(),o);f.castShadow=f.receiveShadow=!0,u.add(f),r.them(M0([[-.232,.291,.002,.002],[-.21,.296,.008,.008],[-.188,.298,.011,.013]],12),a),r.them(M0([[-.224,.276,.001,.001],[-.205,.279,.005,.006],[-.186,.281,.007,.01]],10),a);let d=new Mn;d.moveTo(-.2,.308);for(let[m,g]of[[-.203,.327],[-.191,.321],[-.185,.337],[-.174,.324],[-.164,.339],[-.155,.322],[-.143,.329],[-.141,.312],[-.146,.296],[-.17,.314]])d.lineTo(m,g);let p=new $n(d,{depth:.006,bevelThickness:.003,bevelSize:.0025,bevelSegments:2});p.translate(0,0,-.003),r.them(p.index?p:Jp(p),c);for(let m of[-1,1])r.them(new xt(.0065,.0017,6,12,3.14159),l,et(-.184,.301,m*.0232),qn(0,0,3.14159)),r.them(M0([[-.194,.272,.002,.002],[-.186,.261,.013,.0045],[-.176,.268,.003,.002]],10),c,et(0,0,m*.01));let _=et(-.233,.284,.004);for(let m=0;m<16;m++){let g=m<6?0:m<11?1:2;r.them(yo(.027-g*.006,.026-g*.005,.6,.5),At(12850204,.5),_,qn(-.2-g*.55,m*2.4,0))}for(let m of[-1,1])r.them(sm(.045),h,_.clone().add(et(.008,-.006,0)),qn(.3,m*1.3,0));return r.xuat(u,.016,-.062,0),u}function om(i,e,t,n,s=1){let r=Ja(),o=At(15659244,.14),a=At(13617596,.9),c=At(2300950,.8),l=At(12851215,.35),h=At(4160030,.45),u=At(14995274,.3);r.them(new kn([[0,0],[.04,0],[.066,.012],[.062,.015],[.04,.006],[0,.006]].map(f=>new Me(...f)),28),o),r.them(new nt(.024,14,8),a,et(-.012,.006,.006),null,et(1,.45,1));for(let f=0;f<40;f++){let d=Dt()*6.28,p=Dt()*.022;r.them(new nt(.0016,4,3),c,et(-.012+Math.cos(d)*p,.018-p*p*9,.006+Math.sin(d)*p))}for(let f=0;f<3;f++)r.them(_o([et(.004,.01,-.028+f*.009),et(.022,.014,-.02+f*.012),et(.04,.012,-.022+f*.016)],.0045,.001,8,6),l);r.them(new nt(.022,18,8,0,6.2832,1.5708,1.5708),h,et(.022,.028,.022)),r.them(new vn(.021,18),u,et(.022,.0282,.022),qn(-1.5708,0,0));for(let f=0;f<4;f++)r.them(new nn(.04,8e-4,.0016),o,et(.022,.029,.022),qn(0,f*.7854,0));return r.xuat(i,e,t,n,s)}var Mh;function RM(){if(Mh)return Mh;let i=[];for(let e=0;e<5;e++){let t=yo(.03,.028,.32,.45);t.applyMatrix4(new st().compose(et(0,0,0),qn(-.12,e*1.2566,0),et(1,1,1))),i.push(t)}return Mh=mo(i,!1),Mh}var am=()=>{let i=Dt()*6.2832,e=Dt()*1.9;return qn(e,i,Dt()*6)};function im(i,e,t,n,s){let r=new zt(e),o=t?At(16765470,.45,{emissive:6965760}):At(15889306,.5,{emissive:4852764}),a=At(t?14184986:10230848),c=At(t?13222444:14173548),l=At(6986284,.5);for(let h=0;h<n;h++){let u=r.getPointAt(.12+.88*Dt()).add(et((Dt()-.5)*.045,(Dt()-.5)*.045,(Dt()-.5)*.045)),f=qn(.5+Dt()*.9,(Dt()-.5)*2.4,Dt()*6),d=s*(.85+Dt()*.35);i.them(RM(),o,u,f,et(d,d,d)),i.them(new nt(.0065,6,5),a,u.clone().add(et(0,.005,0).applyQuaternion(f)),null,et(d,d,d)),h%3===0&&i.them(new nt(.009,8,6),c,r.getPointAt(Dt()).add(et((Dt()-.5)*.05,Dt()*.03,(Dt()-.5)*.05)),null,et(s,s*1.2,s)),h%5===0&&i.them(yo(.05*s,.02*s,.2,.6),l,u,am())}}function S0(i,e,t,n,s,r,o,a,c){let l=At(e?6965802:4860448,.85);for(let h=0;h<r;h++){let u=h*2.4+Dt(),f=s*(h===0?.12:.55+Dt()*.45),d=n*(h===0?1:.55+Dt()*.4),p=[t.clone(),t.clone().add(et(Math.cos(u)*f*.3+(Dt()-.5)*.06,d*.42,Math.sin(u)*f*.2)),t.clone().add(et(Math.cos(u)*f*.55+(Dt()-.5)*.09,d*.68,Math.sin(u)*f*.35)),t.clone().add(et(Math.cos(u)*f,d,Math.sin(u)*f*.55))];i.them(_o(p,c*(h?.7:1),c*.18,14,6),l),im(i,p,e,o,a);let _=new zt(p);for(let m=0;m<3;m++){let g=_.getPointAt(.35+m*.2),C=g.clone().add(et((Dt()-.5)*s*.75,n*(.08+Dt()*.14),(Dt()-.5)*s*.4)),U=g.clone().lerp(C,.5).add(et((Dt()-.5)*.05,-.02,0));i.them(_o([g,U,C],c*.32,c*.12,8,5),l),im(i,[g,U,C],e,Math.ceil(o*.45),a)}}}var Sh=i=>He?Math.ceil(i*.6):i;function T0(i,e,t,n,s,r){let o=Ja(),a=r==="mai";o.them(new kn([[0,0],[.07,0],[.1,.08],[.095,.17],[.045,.26],[.042,.33],[.07,.37],[.055,.37],[0,.34]].map(c=>new Me(...c)),28),At(a?2051983:9378324,.18));for(let c of[.05,.19,.33])o.them(new xt(c===.19?.093:c===.05?.088:.046,.006,6,28),At(14263872,.3,{metalness:.8}),et(0,c,0),qn(1.5708,0,0));return S0(o,a,et(0,.3,0),.82,.42,4,Sh(30),.95,.017),o.xuat(i,e,t,n,s)}function vo(i,e,t,n,s,r){let o=Ja(),a=At(r==="quat"?2050670:r==="mai"?8002066:2315583,.2),c=At(14263872,.3,{metalness:.8});o.them(new kn([[0,0],[.24,0],[.27,.04],[.24,.07],[.36,.3],[.33,.44],[.39,.5],[.34,.5],[0,.45]].map(l=>new Me(...l)),36),a);for(let[l,h]of[[.362,.3],[.385,.495]])o.them(new xt(l,.012,6,40),c,et(0,h,0),qn(1.5708,0,0));if(o.them(new Ft(.32,.32,.03,28),At(3810324,1),et(0,.45,0)),r==="quat"){o.them(_o([et(0,.45,0),et(.02,.8,0),et(0,1.55,0)],.035,.008),At(5913890,.9));let l=[At(2906654,.5),At(4158758,.5)],h=[At(16091668,.32,{emissive:4857856}),At(16364060,.32,{emissive:4861952})],u=p=>{let _=Math.pow(Dt(),.9),m=.5*Math.pow(1-_,.75)+.05,g=Dt()*6.2832,C=p?m*(.9+Dt()*.12):m*Math.sqrt(Dt());return et(Math.cos(g)*C,.62+_*1.05,Math.sin(g)*C)},f=yo(.085,.045,.15,.7);for(let p=0;p<Sh(900);p++)o.them(f,l[p%2],u(p%3>0),am(),He?et(1.35,1.35,1.2):null);let d=new nt(.036,12,9);for(let p=0;p<90;p++)o.them(d,h[p%4?0:1],u(!0),null,et(1,.94,1));o.them(new nt(.04,10,8),At(12851215,.4),et(0,1.72,0))}else{let l=r==="mai";o.them(_o([et(0,.45,0),et(.09,.68,.02),et(-.07,.86,0),et(.01,1.04,0)],.07,.035,20,9),At(l?6965802:4860448,.85)),S0(o,l,et(.01,.95,0),.95,.72,6,Sh(38),1.45,.032),S0(o,l,et(-.04,.74,0),.5,.62,4,Sh(24),1.4,.022)}return o.xuat(i,e,t,n,s)}function cm({S:i,mesh:e,bx:t,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:c,lacq:l,gold:h,bronze:u,brass:f,M:d,altar:p,batHuong:_,den:m,hoanh:g,grp:C}){let U=new Pt({color:15659244,roughness:.12,clearcoat:1}),L={},E=(T,N=.5)=>L[T+":"+N]=L[T+":"+N]||d({color:T,roughness:N}),b=(T,N,v,M,A=U)=>e(s([[0,0],[M*.55,0],[M*.6,.012],[M,.035],[M*.96,.045],[0,.022]],28),A,T,N,v);function x(T,N,v,M=1){e(s([[0,0],[.11,0],[.05,.05],[.06,.1],[.22,.13],[.21,.145],[0,.135]],32),f,T,N,v).scale.setScalar(M);let A=(B,W,ne,ie,fe)=>e(r(ie*M),fe,T+B*M,N+W*M,v+ne*M);A(0,.24,-.02,.095,E(13226058,.45)),o([[T,N+.32*M,v-.02*M],[T,N+.37*M,v-.02*M]],.008*M,.006*M,E(5925666),i,2,5);for(let B=0;B<9;B++){let W=-.5+B*.26;o([[T+Math.cos(W)*.07*M,N+.16*M,v+Math.sin(W)*.07*M],[T+Math.cos(W)*.19*M,N+.16*M,v+Math.sin(W)*.19*M],[T+Math.cos(W)*.22*M,N+.25*M,v+Math.sin(W)*.22*M]],.026*M,.012*M,E(15254060),i,8,7)}[[-.13,.19,.04,15235343],[-.11,.19,-.09,12788250],[.02,.19,-.14,15245328],[.13,.19,-.08,8824878],[-.07,.2,.12,12788250]].forEach(([B,W,ne,ie])=>A(B,W,ne,.052,E(ie,.4)))}function I(T,N,v,M=1,A=!1){if(A==="cucvang"||A==="cuctrang")return void bh(i,T,N,v,M*1.05,A==="cucvang"?16761876:16184552);e(s([[0,0],[.07,0],[.11,.12],[.05,.28],[.08,.36],[0,.34]],28),U,T,N,v).scale.setScalar(M);for(let B=0;B<11;B++){let W=(Ae()-.5)*.36*M,ne=(.48+Ae()*.32)*M,ie=(Ae()-.5)*.1*M;o([[T,N+.3*M,v],[T+W,N+ne,v+ie]],.006,.006,E(4155942),i,2,5);let fe=A?B%3?15899572:16773870:[16041500,13115167,16774894][B%3],ue=e(r(.042*M),E(fe),T+W,N+ne,v+ie);ue.scale.y=A?1.4:.7,B%2&&e(r(.05*M),E(4880940),T+W*.6,N+ne*.72,v+ie).scale.set(1,.18,.55)}}function X(T,N,v,M=1){for(let[A,B,W]of[[-.085,0,0],[.085,0,0],[0,.085,0]]){t(.16*M,.078*M,.16*M,E(5204778,.7),T+A*M,N+(.04+B)*M,v+W*M);for(let ne of[-1,1])t(.009*M,.082*M,.163*M,E(12067610),T+(A+ne*.028)*M,N+(.04+B)*M,v+W*M)}}function F(T,N,v,M=1){b(T,N,v,.17*M);let A=e(r(.12*M),E(14178076,.85),T,N+.04*M,v);A.scale.y=.55,rm(i,T+.012*M,N+.085*M,v,.84*M),om(i,T+.2*M,N,v+.14*M,.9*M)}function Q(T,N,v,M=1){b(T,N,v,.13*M,f);for(let[A,B,W]of[[-.05,.02,15853256],[.05,.02,15853256],[0,-.05,14169386]])e(n(.022*M,.038*M,.11*M,16),E(W),T+A*M,N+.085*M,v+B*M),e(n(.024*M,.024*M,.012*M,16),E(14263580,.3),T+A*M,N+.144*M,v+B*M)}function ee(T,N,v,M=1){b(T,N,v,.12*M);for(let A=0;A<6;A++){let B=A*.5-1.3,W=e(r(.05*M),E(4028970,.45),T+Math.sin(B)*.05*M,N+(.05+A*.003)*M,v+Math.cos(B)*.03*M);W.scale.set(.7,.14,1.2),W.rotation.y=B}for(let A=0;A<3;A++)e(r(.028*M),E(10135602,.4),T+(A-1)*.05*M,N+.085*M,v-.02*M).scale.y=1.25}function j(T,N,v,M=1){e(s([[0,0],[.055,0],[.085,.08],[.07,.15],[.022,.2],[.02,.27],[.033,.29],[0,.29]],24),U,T-.2*M,N,v).scale.setScalar(M),e(r(.028*M),E(12067610),T-.2*M,N+.31*M,v),t(.3*M,.018*M,.11*M,l,T+.03*M,N+.01*M,v);for(let A=-1;A<=1;A++)e(s([[0,0],[.022,0],[.038,.048],[.033,.048],[0,.014]],16),U,T+(.03+A*.095)*M,N+.019*M,v).scale.setScalar(M)}function te(T,N,v,M=1){b(T,N,v,.13*M,f);for(let A=0;A<5;A++)t(.16*M,.014*M,.09*M,E(A%2?14263580:13119518,.6),T+(Ae()-.5)*.01,N+(.03+A*.015)*M,v)}function ae(T,N,v,M=1){let A=E(7027238,.3);t(.4*M,.018*M,.17*M,l,T,N+.01*M,v),e(r(.065*M),A,T-.11*M,N+.075*M,v).scale.y=.8,e(n(.028*M,.034*M,.018*M,12),A,T-.11*M,N+.135*M,v),o([[T-.06*M,N+.07*M,v],[T-.01*M,N+.11*M,v]],.012*M,.007*M,A,i,4,6);for(let B=0;B<2;B++)e(s([[0,0],[.02,0],[.035,.045],[.03,.045],[0,.012]],14),U,T+(.06+B*.085)*M,N+.019*M,v).scale.setScalar(M)}function oe(T,N,v){e(n(.5,.47,.035,48),f,T,N+.018,v).scale.z=.62;let M=N+.036,A=(W,ne,ie)=>{e(s([[0,0],[.035,0],[.085,.075],[.078,.075],[0,.04]],24),U,T+W,M,v+ne),e(n(.072,.072,.008,20),E(ie,.3),T+W,M+.062,v+ne)},B=(W,ne)=>b(T+W,M,v+ne,.1);A(0,-.02,13148746),A(-.3,-.1,9075258),B(.19,-.1);for(let W=0;W<6;W++)e(n(.028,.028,.022,14),E(15124660),T+.19+Math.cos(W*1.05)*.045,M+.05,v-.1+Math.sin(W*1.05)*.045);B(-.17,.1);for(let W=0;W<5;W++)t(.028,.02,.085,E(12614202),T-.23+W*.03,M+.05,v+.1);B(.14,.11);for(let W=0;W<6;W++)o([[T+.09+W%3*.035,M+.05+(W>2?.03:0),v+.075],[T+.11+W%3*.035,M+.05+(W>2?.03:0),v+.145]],.017,.017,E(11561502,.6),i,2,8);B(.36,.04),e(r(.075),E(16052452,.85),T+.36,M+.035,v+.04).scale.y=.55,B(-.37,.07);for(let W=0;W<9;W++)e(r(.022),E(4885034),T-.37+(Ae()-.5)*.09,M+.05,v+.07+(Ae()-.5)*.09).scale.y=.6;for(let W=-2;W<=2;W++)o([[T+W*.035,M+.012,v+.2],[T+W*.035+.02,M+.012,v+.3]],.005,.004,l,i,2,5)}let re=d({color:16766106,emissive:16751156,emissiveIntensity:1.5,roughness:.9}),he=document.createElement("canvas");he.width=he.height=128;{let T=he.getContext("2d"),N=T.createRadialGradient(64,64,4,64,64,64);N.addColorStop(0,"rgba(255,190,90,.75)"),N.addColorStop(.35,"rgba(255,140,40,.25)"),N.addColorStop(1,"rgba(255,120,20,0)"),T.fillStyle=N,T.fillRect(0,0,128,128)}let Y=new on(he),K=[];function D(T,N,v,M){let A=C(T,N,v);A.scale.setScalar(M);let B=(ne,ie,fe)=>e(ne,ie,0,fe,0,A);B(s([[0,0],[.085,0],[.125,.028],[.11,.045],[0,.045]],6),f,0),B(n(.066,.066,.15,6),re,.12);for(let ne=0;ne<6;ne++){let ie=ne/6*6.2832;e(n(.008,.008,.155,6),u,Math.sin(ie)*.078,.12,Math.cos(ie)*.078,A);let fe=ie+.5236;e(a(.008,.15,.004),u,Math.sin(fe)*.06,.12,Math.cos(fe)*.06,A).rotation.y=fe}for(let ne of[.048,.1,.145,.195])B(s([[.072,0],[.084,0],[.084,.009],[.072,.009]],6),u,ne);B(s([[0,.195],[.165,.195],[.172,.212],[.115,.222],[.07,.25],[.035,.285],[0,.29]],6),f,0);for(let ne=0;ne<6;ne++){let ie=ne/6*6.2832,fe=Math.sin(ie),ue=Math.cos(ie);o([[fe*.15,.208,ue*.15],[fe*.182,.214,ue*.182],[fe*.196,.242,ue*.196]],.012,.004,f,A,6,6)}B(s([[0,0],[.022,.004],[.032,.028],[.012,.052],[0,.068]],16),h,.287);let W=new vi(new si({map:Y,transparent:!0,depthWrite:!1,blending:ls,opacity:.6}));W.position.set(T,N+.13*M,v+.05),W.scale.setScalar(.85*M),K.push({sp:W,p:Ae()*6})}function H(T,N,v,M=1){e(s([[0,0],[.11,0],[.085,.03],[.03,.07],[.026,.13],[.05,.16],[0,.16]],6),f,T,N,v).scale.setScalar(M),D(T,N+.155*M,v,M)}function J(T,N,v,M=1){e(s([[0,0],[.19,0],[.17,.05],[.08,.11],[.045,.2],[.035,.5],[.055,.55],[.035,.6],[.04,.88],[.085,.95],[0,.95]],24),u,T,N,v).scale.setScalar(M),D(T,N+.945*M,v,M*1.25)}let R=()=>{for(let T of K)i.add(T.sp)},S=T=>{for(let N of K)N.sp.material.opacity=.52+Math.sin(T*3.1+N.p)*.07+Math.sin(T*7.7+N.p*2)*.04};function y(T,N,v,M=1,A="quan"){let B=C(T,N,v);B.scale.setScalar(M);let W=u,ne=(ue,ge,Z,we,Te,Ve)=>{let Se=e(r(ue),ge,Z,we,Te,B);return Ve&&Se.scale.set(...Ve),Se},ie=(ue,ge,Z,we=W)=>o(ue,ge,Z,we,B,16,10);t(.62,.08,.46,h,0,.04,0,B),t(.52,.1,.38,W,0,.13,0,B),t(.56,.5,.06,W,0,.43,-.2,B);for(let ue of[-1,1])ie([[ue*.29,.14,-.18],[ue*.3,.38,-.16],[ue*.3,.38,.14],[ue*.34,.4,.2]],.032,.032,h),ie([[ue*.28,.66,-.2],[ue*.37,.73,-.2]],.03,.022,h);e(s([[0,0],[.27,0],[.25,.07],[.16,.13],[0,.14]],32),W,0,.17,.02,B).scale.set(1,1.5,.8),e(s([[0,0],[.15,0],[.13,.12],[.17,.28],[.14,.34],[.05,.38],[0,.38]],32),W,0,.28,-.03,B).scale.z=.72;let fe=e(new xt(.15,.018,8,32),h,0,.39,-.02,B);fe.rotation.x=Math.PI/2,fe.scale.y=.76;for(let ue of[-1,1])ie([[ue*.13,.6,-.03],[ue*.24,.46,.02],[ue*.17,.39,.13],[ue*.05,.43,.17]],.065,.045),ne(.032,W,ue*.04,.44,.18),ne(.055,W,ue*.09,.19,.23,[1,.6,1.5]);ne(.092,W,0,.73,0,[.95,1.12,.95]),ne(.018,W,0,.72,.092,[.8,1.4,1]);for(let ue of[-1,1])ie([[ue*.012,.755,.09],[ue*.042,.766,.082],[ue*.066,.75,.062]],.007,.004),ne(.011,W,ue*.034,.737,.082,[1.4,.6,1]),ne(.022,W,ue*.093,.72,0,[.6,1.3,1]);for(let ue=-2;ue<=2;ue++)ie([[ue*.022,.675,.075],[ue*.033,.58-(2-Math.abs(ue))*.02,.13],[ue*.028,.5-(2-Math.abs(ue))*.03,.13]],.013,.003);if(A==="quan"){e(n(.085,.095,.07,24),W,0,.82,-.005,B),e(n(.06,.08,.08,24),W,0,.88,-.03,B);for(let ue of[-1,1])t(.15,.04,.012,h,ue*.15,.84,-.08,B).rotation.z=ue*.15;t(.035,.22,.012,h,0,.53,.19,B).rotation.x=-.25}else if(A==="tuong"){e(s([[.1,0],[.11,.03],[.075,.09],[.03,.13],[0,.14]],24),W,0,.79,0,B),ne(.022,h,0,.95,0),ie([[0,.93,0],[0,1,-.04],[.02,.99,-.11]],.018,.004,h);for(let ue of[-1,1])ne(.075,W,ue*.17,.6,-.02,[1.1,.75,1]),ie([[ue*.08,.8,0],[ue*.14,.85,-.02]],.02,.008,h);ie([[-.19,.2,.17],[-.05,.43,.2]],.015,.015,h),ie([[-.05,.43,.2],[.02,.55,.2]],.02,.012,W),ne(.04,h,0,.45,.16)}else ne(.097,W,0,.775,-.008,[1,.62,1]),ne(.025,h,0,.85,-.008),ie([[.2,.17,.2],[.14,.45,.19],[.12,.62,.17]],.014,.012,h),ne(.038,h,.12,.65,.17),ne(.075,W,0,.38,.07,[1.15,1,.9])}function w(T,N,v,M,A=1){t(.34*A,.08*A,.16*A,h,T,N+.04*A,v),t(.26*A,.05*A,.12*A,l,T,N+.105*A,v),t(.22*A,.56*A,.04*A,h,T,N+.41*A,v);let B=hn(.18,.5,(W,ne,ie)=>{Ln(W,0,0,ne,ie,ne*.13),[...M].forEach((fe,ue)=>Xn(W,fe,ne/2,ie*.17+ue*ie*(M.length>4?.135:.21),ne*.52))},{depth:.02});B.scale.setScalar(A),B.position.set(T,N+.41*A,v+.025*A),i.add(B);for(let W of[-1,1])o([[T+W*.11*A,N+.68*A,v],[T+W*.15*A,N+.73*A,v],[T+W*.1*A,N+.76*A,v]],.022*A,.008*A,h,i,8,7);e(r(.04*A),h,T,N+.74*A,v)}function P(T,N,v){let M=document.createElement("canvas");M.width=768,M.height=768;let A=M.getContext("2d");A.fillStyle="#b9120f",A.fillRect(0,0,768,768),A.strokeStyle="#e8bd45",A.lineWidth=18,A.strokeRect(14,14,740,740),A.fillStyle="#ffd632",A.beginPath();for(let W=0;W<10;W++){let ne=-Math.PI/2+W*Math.PI/5,ie=W%2?70:182;A.lineTo(384+Math.cos(ne)*ie,250+Math.sin(ne)*ie)}A.fill(),A.textAlign="center",A.font="bold 58px serif",A.fillText("CH\u1EE6 T\u1ECACH",384,510),A.font="bold 86px serif",A.fillText("H\u1ED2 CH\xCD MINH",384,610),A.font="34px serif",A.fillText("Kh\xF4ng c\xF3 g\xEC qu\xFD h\u01A1n \u0111\u1ED9c l\u1EADp, t\u1EF1 do",384,694);let B=new on(M);B.colorSpace=Ct,B.anisotropy=8,t(1.22,1.22,.05,h,T,N,v-.03),e(new Bt(1.14,1.14),d({map:B,emissive:16777215,emissiveMap:B,emissiveIntensity:.18,roughness:.6}),T,N,v+.002)}function k(T,N,v,M){let A=M.kieu==="tran"?3.22:2.75;t(1.95,A,.07,c,T,N+A/2,v-.55);for(let W of[-1,1])t(.09,A+.05,.12,l,T+W*.98,N+A/2+.025,v-.53);p(T,N,v,1.75,.8,.98);let B=N+1.03;M.bac?P(T,N+1.95,v-.47):M.kieu==="tran"?(t(.82,.28,.46,l,T,B+.14,v-.24),tm({parent:i,mesh:e,x:T,y:B+.28,z:v-.24,k:.84}),g(M.chu,T,N+3.03,v-.47,1.45,.3)):(t(.7,.28,.3,l,T,B+.14,v-.22),y(T,B+.28,v-.22,.82,M.kieu),g(M.chu,T,N+2.42,v-.47,1.45,.36)),_(T,B,v+(M.kieu==="tran"?.3:.14),M.kieu==="tran"?.34:.55);for(let W of[-1,1])J(T+W*1.14,N,v+.12,.92);for(let W of[-1,1])m(T+W*.74,B,v-.22,.6);I(T-(M.bac?.6:.5),B,v-.2,M.bac?.6:.75,M.bac),x(T+.5,B,v-.12,.75),j(T+(M.kieu==="tran"?-.31:.04),B,v+.3,M.kieu==="tran"?.58:.72),Q(T-.54,B,v+.18,.85),ee(T+.56,B,v+.22,.85)}function z(T,N,v){p(T,N,v,2.3,.7,.72)}function G(T,N,v,M,A){let B=new Ye;B.position.set(T,N,v),B.scale.setScalar(M);let W={},ne={hoa:()=>I(-.98,0,-.17,.62,A==="co"?M<1?!0:"cuctrang":"cucvang"),qua:()=>x(-.55,0,-.14,.72),banh:()=>X(.56,0,-.17,1.05),tra:()=>ae(.97,0,-.17,.72),ruou:()=>j(-.66,0,.19,.66),co:()=>A==="co"?oe(0,0,.02):F(0,0,.04,1.25),trau:()=>ee(.62,0,.18,.9),ma:()=>te(.98,0,.18,.95)};for(let ie in ne){let fe=i.children.length;ne[ie]();let ue=new Ye;for(let ge of i.children.slice(fe))ue.add(ge);i.add(B),B.add(ue),ue.visible=!1,W[ie]=ue}return W}return{mamDang:G,denNhat:H,denDung:J,dong:R,tick:S,tra:ae,mamQua:x,loHoa:I,banhChung:X,xoiGa:F,oan:Q,trauCau:ee,ruou:j,tienVang:te,tuong:y,baiVi:w,banBen:k,banLe:z}}function wh({mesh:i,mat:e,x:t=0,y:n=0,z:s=0,k:r=.2,ry:o=0,parent:a}){let c=new Ye;c.position.set(t,n,s),c.rotation.y=o,c.scale.setScalar(r),a.add(c);let l=new nt(1,He?56:96,He?20:36,0,Math.PI*2,0,Math.PI/2),h=l.attributes.position,u=[[-.7,0],[-.36,0],[0,0],[.36,0],[.7,0]];for(let _ of[-1,1])for(let m of[-.54,-.19,.18,.53])u.push([m,_*.5]);for(let _=0;_<h.count;_++){let m=h.getX(_),g=h.getY(_),C=h.getZ(_),U=Math.hypot(m,C),L=1;if(U<.82){let E=9,b=9;for(let[I,X]of u){let F=Math.hypot(m-I,C-X);F<E?(b=E,E=F):F<b&&(b=F)}L=b-E<.055?.93:1.02+Math.max(0,.16-E)*.22+(Math.abs(E-.1)<.018?-.022:0)}else U<.87?L=.925:L=(Math.atan2(C,m)/(Math.PI*2)*22+22)%1<.09?.95:1.035;h.setXYZ(_,m*L*1.18,g*L*.66,C*L*.96)}l.computeVertexNormals(),i(l,e,0,.34,0,c);let f=i(new xt(1,.085,8,He?44:88),e,0,.34,0,c);f.rotation.x=Math.PI/2,f.scale.set(1.18,.96,1);let d=(_,m,g,C,U)=>{let L=i(new nt(_,20,14),e,m,g,C,c);return U&&L.scale.set(...U),L};d(1,0,.3,0,[1.04,.2,.82]);let p=(_,m,g)=>{let C=new zt(_.map(x=>new $(...x))),U=new qt(C,14,1,12),L=U.attributes.position,E=new $,b=new $;for(let x=0;x<=14;x++){C.getPointAt(x/14,b);let I=m+(g-m)*(x/14);for(let X=0;X<=12;X++){let F=x*13+X;E.fromBufferAttribute(L,F).sub(b).multiplyScalar(I).add(b),L.setXYZ(F,E.x,E.y,E.z)}}U.computeVertexNormals(),i(U,e,0,0,0,c)};p([[.95,.36,0],[1.28,.42,0],[1.46,.62,0],[1.56,.74,0]],.27,.19);for(let _ of[0,1]){let m=i(new xt(.245-_*.03,.025,6,20),e,1.2+_*.12,.4+_*.09,0,c);m.rotation.set(0,Math.PI/2,0),m.rotateX(.5+_*.2)}d(.25,1.66,.77,0,[1.3,.88,.98]),d(.14,1.92,.72,0,[1.1,.75,1]),p([[2.04,.71,-.07],[1.86,.66,-.2],[1.62,.66,-.23]],.016,.012),p([[2.04,.71,.07],[1.86,.66,.2],[1.62,.66,.23]],.016,.012);for(let _ of[-1,1])d(.062,1.74,.85,_*.19),p([[1.64,.9,_*.2],[1.76,.945,_*.2],[1.86,.87,_*.17]],.035,.015),d(.024,2.05,.76,_*.05);for(let _ of[1,-1])for(let m of[-1,1]){let g=_*.72,C=g+_*.36;p([[g,.34,m*.6],[g+_*.22,.3,m*.95],[C,.1,m*1.02]],.24,.17),d(.19,C+.04,.09,m*1.03,[1.25,.52,1.05]);for(let U=-1;U<=1;U++){let L=i(new sn(.04,.16,8),e,C+.29,.05,m*1.03+U*.11,c);L.rotation.z=-Math.PI/2-.2}}return p([[-1.05,.34,0],[-1.34,.22,0],[-1.55,.08,.1]],.12,.015),c}function lm({S:i,mesh:e,bx:t,cyl:n,lathe:s,ball:r,tube:o,rb:a,inst:c,wood:l,lacq:h,gold:u,bronze:f,M:d,V3:p}){let _=new Pt({color:13144380,metalness:1,roughness:.25,clearcoat:.5,envMapIntensity:1.6}),m=S=>d({color:S,roughness:.55,side:ft}),g=m(10687502),C=m(14263580),U=d({color:14205850,roughness:.7}),L=(S,y,w,P=0)=>{let k=new Ye;return k.position.set(S,y,w),k.rotation.y=P,i.add(k),k},E=(S,y,w,P,k,z,G,T=!0)=>{let N=e(new xt(S,y,He?6:10,He?20:40),w,P,k,z,G);return T&&(N.rotation.x=Math.PI/2),N},b=d({color:16756800,emissive:16747040,emissiveIntensity:7}),x=(S,y,w,P,k=9,z=!1)=>{if(He&&!z)return;let G=new Mi(16754768,P,k,1.7);G.position.set(S,y,w),i.add(G)};function I(S,y,w,P,k,z,G=i){t(P,.1,k,l,S,y+z,w,G),t(P-.05,.03,k-.02,u,S,y+z-.07,w,G);let T=hn(P-.2,.42,(N,v,M)=>{Ln(N,0,0,v,M,M*.2),In(N,M*.3,M/2,v/2-M*.35,M/2,M*.14,4),In(N,v/2+M*.35,M/2,v-M*.3,M/2,M*.14,4),wi(N,v/2,M/2,M*.3)},{depth:.04});T.position.set(S,y+z-.31,w+k/2-.08),G.add(T);for(let N of[-1,1])for(let v of[-1,1])t(.13,z-.05,.13,l,S+N*(P/2-.1),y+(z-.05)/2,w+v*(k/2-.1),G),t(.18,.1,.18,u,S+N*(P/2-.1),y+.05,w+v*(k/2-.1),G)}function X(S,y,w,P=1){let k=yh({parent:i,mat:f,matNoi:_});k.position.set(S,y,w),k.scale.setScalar(P),e(n(.2*P,.2*P,.02,32),d({color:9274745,roughness:1}),S,y+.29*P,w);for(let z=-3;z<=3;z++)e(n(.0028,.0028,.4,5),h,S+z*.025*P,y+.46*P,w-Math.abs(z)*.008),e(r(.0048),b,S+z*.025*P,y+.46*P+.2,w-Math.abs(z)*.008)}function F(S,y,w,P=1){e(s([[0,0],[.15,0],[.12,.05],[.04,.14],[.08,.24],[.03,.36],[.035,.52],[.11,.58],[0,.57]]),_,S,y,w).scale.setScalar(P),e(n(.045,.048,.32,16),h,S,y+.73*P,w).scale.setScalar(P),e(r(.028),b,S,y+.93*P,w).scale.set(P,P*2,P)}function Q(S,y,w,P=1){let k=L(S,y,w);k.scale.setScalar(P);for(let z=0;z<3;z++){let G=z*Math.PI*2/3+Math.PI/2,T=Math.cos(G),N=Math.sin(G);o([[T*.15,.25,N*.15],[T*.21,.14,N*.21],[T*.16,.02,N*.16]],.055,.03,_,k,12,8)}e(s([[0,.16],[.16,.17],[.28,.3],[.26,.42],[.19,.48],[.25,.54],[.2,.58],[.12,.7],[.04,.76],[0,.76]],64),_,0,0,0,k),E(.27,.012,u,0,.36,0,k);for(let z of[-1,1])o([[z*.24,.42,0],[z*.37,.48,0],[z*.37,.64,0],[z*.25,.6,0]],.034,.022,_,k,20,8);e(r(.07),_,0,.83,0,k)}function ee(S,y,w,P,k){let z=L(S,y,w);z.scale.set(k*P,P,P),wh({mesh:e,mat:f,y:-.005,k:.21,parent:z});for(let G of[-1,1])o([[.02,.2,G*.05],[-.05,.42,G*.05],[0,.66,G*.05]],.018,.026,_,z,12,8);e(r(.14),_,-.03,.72,0,z).scale.set(1.25,.82,.8);for(let G of[-1,1])for(let T=0;T<5;T++)o([[.06-T*.02,.8-T*.04,G*.1],[-.15,.76-T*.05,G*.14],[-.33,.62-T*.04,G*.1]],.024,.004,_,z,10,6);o([[.06,.75,0],[.2,.86,0],[.12,1,0],[.08,1.14,0],[.13,1.22,0]],.055,.024,_,z,32,10),e(r(.04),_,.14,1.23,0,z).scale.x=1.3,o([[.17,1.23,0],[.33,1.19,0]],.018,.003,_,z,8,6),e(r(.035),u,.34,1.19,0,z)}function j(S,y,w,P,k,z){e(a(k+.1,z+.1,.08),u,y,w,P-.03);let G=hn(k,z,(T,N,v)=>{Ln(T,0,0,N,v,v*.17),[...S].reverse().forEach((M,A,B)=>Xn(T,M,N/2+(A-(B.length-1)/2)*v*.72,v*.52,v*.5))},{depth:.06});G.position.set(y,w,P+.02),i.add(G)}function te(S,y,w,P,k,z){e(a(k+.07,z+.07,.07),u,y,w,P-.03);let G=hn(k,z,(T,N,v)=>{Ln(T,0,0,N,v,N*.15),[...S].forEach((M,A)=>Xn(T,M,N/2,v*.1+A*v*.8/(S.length-1),N*.54))},{depth:.045});G.position.set(y,w,P+.02),i.add(G)}function ae(S,y,w){o([[S,y+.75,w],[S,y+.3,w]],.008,.008,l,i,2,5);let P=L(S,y,w);e(r(.24),d({color:12851215,emissive:11016712,emissiveIntensity:.9,roughness:.5}),0,0,0,P).scale.y=.85;for(let k of[-1,1])e(n(.1,.1,.05,20),u,0,k*.21,0,P);for(let k=-3;k<=3;k++)e(n(.005,.005,.22,4),C,k*.018,-.34,0,P)}let oe=cm({S:i,mesh:e,bx:t,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:l,lacq:h,gold:u,bronze:f,brass:_,M:d,altar:I,batHuong:X,den:F,hoanh:j,grp:L}),re={};{I(0,.67,-.6,2.7,.85,1.05),X(0,.67+1.1,-.45,.9),Q(0,.67+1.1,-.8,.55);for(let T of[-1,1])F(T*.82,.67+1.1,-.6,.8),ee(T*1.85,.67,-.5,1.25,-T);oe.ruou(.04,.67+1.1,-.24,.8),oe.trauCau(-.3,.67+1.1,-.72,.9);for(let T of[-1,1])oe.denNhat(T*1.18,.67+1.1,-.45,.85);oe.banLe(0,.67,.62),re.tien=oe.mamDang(0,.67+.77,.62,1,"xoi"),oe.banBen(-7.2,.67,.3,{chu:"\u5A01\u9748\u986F\u8D6B",kieu:"quan"}),oe.banBen(7.2,.67,.3,{chu:"\u798F\u5FB7\u6B63\u795E",kieu:"ong"}),e(s([[0,0],[.12,0],[.07,.1],[.2,.14],[0,.13]]),_,.52,.67+1.1,-.5);for(let T=0;T<9;T++)e(r(.065),d({color:[15235343,14267946,8824878,12788250][T%4],roughness:.45}),.52+Math.cos(T*.8)*(T<6?.11:.04),.67+1.27+(T<6?0:.09),-.5+Math.sin(T*.8)*(T<6?.1:.04));oe.loHoa(-.52,.67+1.1,-.5,1,"cucvang");let y=d({color:13215850,roughness:.9});for(let T of[-1,1])for(let N of[3]){let v=T*7.2;for(let M=-1;M<=1;M++)t(.72,.13,1.6,l,v+M*.735,.67+.55,N);t(2.26,.07,1.66,l,v,.67+.46,N);for(let M of[-1,1])for(let A of[-1,1])e(s([[0,0],[.13,0],[.07,.08],[.12,.3],[.09,.43],[0,.43]],20),l,v+M*.98,.67,N+A*.68);t(1.7,.012,1.2,y,v,.67+.622,N);for(let M of[-1,1])t(1.7,.006,.1,g,v,.67+.63,N+M*.52);t(.5,.035,.34,h,v,.67+.65,N),e(r(.085),d({color:7027238,roughness:.3}),v-.1,.67+.74,N).scale.y=.8,o([[v-.03,.67+.73,N],[v+.04,.67+.77,N]],.014,.008,d({color:7027238}),i,4,6);for(let M of[-1,1])e(n(.035,.025,.05,12),d({color:15659244,roughness:.15}),v+.15,.67+.695,N+M*.08)}{let T=L(-6.7,.67,-1.45,.5);for(let v of[-1,1])o([[v*.5,0,.35],[v*.42,1,0]],.07,.06,l,T,6,8),o([[v*.5,0,-.35],[v*.42,1,0]],.07,.06,l,T,6,8);let N=new Ye;N.position.y=1.35,N.rotation.x=Math.PI/2,T.add(N),e(s([[.52,-.42],[.63,-.2],[.66,0],[.63,.2],[.52,.42]],48),h,0,0,0,N);for(let v of[-1,1]){e(n(.52,.52,.02,48),U,0,v*.42,0,N),E(.53,.035,u,0,v*.41,0,N);for(let M=0;M<28;M++)e(r(.026),u,Math.cos(M/28*6.283)*.565,v*.35,Math.sin(M/28*6.283)*.565,N)}o([[.62,.05,.5],[.3,.9,.55]],.03,.02,l,T,4,8),e(r(.08),g,.3,.9,.55,T)}let w=(T,N,v,M,A)=>{let B=L(T,.67,N,v);for(let W of[-1,1])t(.11,A,.11,l,W*M/2,A/2,0,B),t(.18,.1,.62,l,W*M/2,.05,0,B),e(r(.09),u,W*M/2,A+.06,0,B);return o([[-M/2-.2,A-.04,0],[-M/4,A+.08,0],[0,A+.02,0],[M/4,A+.08,0],[M/2+.2,A-.04,0]],.075,.075,h,B,24,10),E(.1,.018,u,0,A+.18,0,B,!1),B};{let T=w(6.7,-1.45,-.45,1.35,1.95),N=e(s([[0,.13],[.11,.12],[.16,.06],[.44,.04],[.52,.01],[.52,-.07],[.49,-.07],[.48,-.02],[0,-.01]],56),_,0,1.05,0,T);N.rotation.x=Math.PI/2;for(let v of[.26,.38])E(v,.008,f,0,1.05,.05,T,!1);for(let v of[-1,1])o([[v*.3,1.45,0],[v*.45,1.94,0]],.01,.01,g,T,2,5)}{let T=w(4.95,-1.8,0,1.3,1.85),N=new Mn;N.moveTo(-.52,-.2),N.quadraticCurveTo(-.55,.08,-.34,.1),N.quadraticCurveTo(-.22,.36,0,.37),N.quadraticCurveTo(.22,.36,.34,.1),N.quadraticCurveTo(.55,.08,.52,-.2),N.quadraticCurveTo(.3,-.04,.16,-.2),N.quadraticCurveTo(0,-.02,-.16,-.2),N.quadraticCurveTo(-.3,-.04,-.52,-.2),e(new $n(N,{depth:.06,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3}),_,0,1.12,-.03,T),E(.1,.016,u,0,1.19,.07,T,!1),e(r(.04),u,0,1.19,.07,T),o([[0,1.5,0],[0,1.84,0]],.012,.012,g,T,2,6)}{let T=w(-4.95,-1.8,0,1.2,1.95);e(s([[.4,0],[.42,.06],[.34,.16],[.3,.55],[.24,.7],[.1,.78],[0,.79]],56),f,0,.75,0,T);for(let[N,v]of[[.41,.8],[.31,1.12],[.29,1.3]])E(N,.018,_,0,v,0,T);E(.09,.03,f,0,1.6,0,T,!1),o([[0,1.67,0],[0,1.94,0]],.014,.014,g,T,2,6)}let P=(T,N,v,M)=>{let A=new Mn;return T.forEach((B,W)=>W?A.lineTo(B[0],B[1]):A.moveTo(B[0],B[1])),e(new $n(A,{depth:.014,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),_,N,v,-.007,M)},k=(T,N,v,M=.3,A=.04)=>e(new sn(A,M,4),_,T,N+M/2+.03,0,v),z=(T,N,v,M)=>P([[.02*M,.02],[.14*M,-.06],[.2*M,.1],[.14*M,.27],[.02*M,.17],[.09*M,.1]],T,N,v),G=[(T,N,v)=>{P([[-.028,.04],[-.028,.46],[0,.56],[.028,.46],[.028,.04]],T,N,v),t(.17,.03,.05,u,T,N+.04,0,v)},(T,N,v)=>P([[-.02,0],[-.03,.34],[.03,.56],[.17,.6],[.1,.46],[.12,.3],[.06,.12],[.03,0]],T,N,v),(T,N,v)=>{e(r(.11),_,T,N+.14,0,v);for(let M=0;M<8;M++){let A=M*.785;e(new sn(.022,.08,6),_,T+Math.cos(A)*.13,N+.14+Math.sin(A)*.13,0,v).rotation.z=A-Math.PI/2}k(T,N+.22,v,.12,.03)},(T,N,v)=>{z(T,N+.04,v,1),z(T,N+.04,v,-1),k(T,N+.24,v,.2)},(T,N,v)=>{o([[T,N,0],[T-.07,N+.14,0],[T+.07,N+.28,0],[T-.05,N+.42,0],[T,N+.56,0]],.028,.004,_,v,24,6)},(T,N,v)=>{k(T,N,v,.42),z(T,N,v,1),z(T,N,v,-1)},(T,N,v)=>{o([[T-.14,N+.3,0],[T-.11,N+.1,0],[T,N+.04,0],[T+.11,N+.1,0],[T+.14,N+.3,0]],.018,.012,_,v,24,6),k(T,N,v,.4,.028)},(T,N,v)=>{k(T,N+.06,v,.36,.06),e(n(.012,.07,.14,8),g,T,N+.02,0,v)},(T,N,v)=>{t(.34,.05,.05,_,T,N+.06,0,v);for(let M=-3;M<=3;M++)e(new sn(.018,.14,6),_,T+M*.052,N+.15,0,v)},(T,N,v)=>{k(T,N,v,.3),o([[T,N+.14,0],[T+.15,N+.2,0],[T+.18,N+.08,0],[T+.11,N+.02,0]],.022,.004,_,v,16,6)},(T,N,v)=>{P([[-.02,0],[-.04,.2],[-.02,.5],[.1,.64],[.09,.48],[.2,.44],[.1,.34],[.11,.14],[.03,0]],T,N,v),e(r(.04),u,T,N,0,v)},(T,N,v)=>{z(T,N+.06,v,1),k(T,N+.2,v,.16,.03),t(.11,.1,.03,_,T-.07,N+.14,0,v)},(T,N,v)=>{for(let M of[-1,1])e(r(.065),_,T+M*.075,N+.16,0,v),o([[T,N,0],[T+M*.075,N+.12,0]],.012,.012,_,v,4,6);k(T,N+.12,v,.22,.025)},(T,N,v)=>{for(let M of[-1,1])o([[T,N+.02,0],[T+M*.08,N+.22,0],[T+M*.17,N+.3,0],[T+M*.17,N+.19,0]],.02,.005,_,v,20,6);k(T,N,v,.34,.025)},(T,N,v)=>{e(s([[0,0],[.04,.02],[.07,.16],[.02,.36],[0,.42]],16),_,T,N+.04,0,v)},(T,N,v)=>{let M=e(new vn(.17,24,Math.PI*.08,Math.PI*.84),C,T,N+.04,0,v);M.scale.y=1.7;for(let A=0;A<5;A++){let B=.3+A*.63;o([[T,N+.04,.012],[T+Math.cos(B)*.17,N+.04+Math.sin(B)*.29,.012]],.006,.006,u,v,2,5)}},(T,N,v)=>{for(let M=0;M<6;M++){let A=new Ye;A.position.set(T,N+.1,0),A.rotation.y=M*1.047,v.add(A),e(new sn(.045,.24,4),u,0,.09,.06,A).rotation.x=.38}e(r(.055),g,T,N+.18,0,v)},(T,N,v)=>{e(new xt(.11,.018,He?5:8,He?16:32),_,T,N+.17,0,v);for(let M=0;M<6;M++){let A=M*1.047;e(new sn(.022,.1,6),_,T+Math.cos(A)*.17,N+.17+Math.sin(A)*.17,0,v).rotation.z=A-Math.PI/2}}];for(let T of[-1,1]){let N=L(T*8.72,.67,1.7,-T*Math.PI/2);t(3.5,.12,.34,l,0,.2,0,N),t(3.5,.1,.18,l,0,1.2,0,N),t(3.5,.03,.2,u,0,1.27,0,N);for(let v of[-1,0,1])t(.1,1.35,.14,l,v*1.72,.68,-.04,N),e(r(.07),u,v*1.72,1.4,-.04,N);for(let v=0;v<9;v++){let M=-1.52+v*.38;e(n(.022,.022,2.05,8),h,M,1.12,.05,N);let A=new Ye;A.position.set(0,0,.05),N.add(A),E(.04,.014,u,M,2.16,0,A),e(n(.004,.065,.18,8),g,M,2.05,0,A),G[(T>0?9:0)+v](M,2.16,A)}}for(let T of[-1,1])for(let[N,v,M]of[[2.15,C,.34],[2.65,g,.28]]){let A=L(T*N,.67,-2.15);e(n(.2,.26,.16,16),l,0,.08,0,A),e(n(.022,.022,2.5,8),h,0,1.3,0,A),e(new Ft(M,M,.46,32,1,!0),v,0,2.2,0,A),e(new sn(M,.2,32,1,!0),v,0,2.53,0,A),e(new Ft(M*1.02,M*1.02,.12,32,1,!0),v===g?C:g,0,1.91,0,A);for(let B of[1.97,2.43])E(M,.012,u,0,B,0,A);e(r(.06),u,0,2.67,0,A)}for(let T of[-3.7,3.7])ae(T,.67+2.3,3.6);x(0,.67+2.4,1.6,10,11,!0),x(-6.5,.67+2.3,1,5,8),x(6.5,.67+2.3,1,5,8)}{t(3.6,.16,1.3,l,0,1.22+.08,-8.9-.2),I(0,1.22+.16,-8.9,2.6,.85,1.05);let w=1.22+1.21;X(0,w+.05,-8.9+.15,.95),t(.5,.26,.36,l,0,w+.18,-8.9-.2),Q(0,w+.31,-8.9-.2,.6);for(let P of[-1,1])F(P*.95,w+.05,-8.9,.85),ee(P*1.85,1.22,-8.9+.1,1.35,-P),e(s([[0,0],[.1,0],[.065,.06],[.065,.36],[.09,.42],[0,.4]]),_,P*.62,w+.05,-8.9-.15);for(let P=-1;P<=1;P++)e(s([[0,0],[.04,0],[.065,.09],[0,.08]],20),_,P*.16,w+.05,-8.9+.34);t(3.3,3,.1,l,0,1.22+1.5,-8.9-.82),j("\u656C\u5982\u5728",0,1.22+2.6,-8.9-.72,2.2,.55),te("\u6728\u51FA\u5343\u679D\u7531\u6709\u672C",1.48,1.22+1.35,-8.9-.72,.34,2.2),te("\u6C34\u6D41\u842C\u6D3E\u6EAF\u5F9E\u6E90",-1.48,1.22+1.35,-8.9-.72,.34,2.2),oe.loHoa(-.52,w+.05,-8.9-.05,.9,"cuctrang"),oe.oan(.5,w+.05,-8.9+.02,1.25),oe.tra(.5,w+.05,-8.9+.28,.9);for(let P of[-1,1])oe.denNhat(P*1.18,w+.05,-8.9+.1,.9);oe.banLe(0,1.22,-7.55),re.trung=oe.mamDang(0,1.22+.77,-7.55,1,"co"),oe.banBen(-6.2,1.22,-8.9-.25,{chu:"\u9673\u671D\u986F\u8056",kieu:"tran"}),oe.banBen(6.2,1.22,-8.9-.25,{bac:!0});for(let P of[-3.1,3.1])ae(P,1.22+2.35,-6);x(0,1.22+2.5,-7,10,10,!0),x(-6.2,1.22+2,-8.9+.8,3,6),x(6.2,1.22+2,-8.9+.8,3,6)}{let w=L(0,2.7199999999999998,-19);if(w.scale.setScalar(.5),Qp(w),He){let z=[];w.traverse(G=>G.isPointLight&&z.push(G)),z.forEach(G=>G.parent.remove(G))}re.hau=oe.mamDang(0,1.77+.54,-18.55,.66,"co");let P=new Ye;P.position.set(0,.85,-.98),w.add(P),t(1.15,.14,.5,u,0,.07,0,P),t(1,.16,.42,h,0,.22,0,P);for(let z of[-1,1])t(.09,.62,.09,u,z*.46,.6,-.13,P),t(.08,.3,.08,u,z*.46,.44,.16,P),o([[z*.46,.62,-.15],[z*.5,.6,.05],[z*.48,.64,.18],[z*.56,.76,.24]],.055,.035,u,P,20,8),e(r(.065),u,z*.58,.79,.26,P);o([[-.55,.95,-.14],[-.3,1.02,-.14],[0,1.22,-.14],[.3,1.02,-.14],[.55,.95,-.14]],.05,.05,u,P,32,10);let k=hn(.44,.92,(z,G,T)=>{Ln(z,0,0,G,T,G*.14),[..."\u5B8B\u65CF\u5148\u7956\u795E\u4F4D"].forEach((N,v)=>Xn(z,N,G/2,T*.13+v*T*.148,G*.4))},{depth:.04});k.position.set(0,.78,-.02),P.add(k);for(let z of[-3.05,3.05])t(.9,.12,.6,l,z,1.77+.9,-19),t(.8,.9,.5,h,z,1.77+.45,-19),t(.62,.34,.4,l,z,1.77+1.13,-19),E(.08,.012,u,z,1.77+1.13,-18.79,i,!1);t(7.4,3.1,.06,d({map:l.map,color:9071192,roughness:.6}),0,1.77+1.55,-19.63);for(let z of[-1,1]){let G=z*1.85;t(.66,.85,.52,h,G,1.77+.425,-18.8),t(.72,.06,.58,u,G,1.77+.88,-18.8),oe.tuong(G,1.77+.91,-18.8,1,"quan");let T=z*4.6;I(T,1.77,-19,1.75,.8,1);let N=1.77+1.05;for(let v=-1;v<=1;v++)oe.baiVi(T+v*.46,N,-19.22+Math.abs(v)*.04,"\u5148\u7956\u795E\u4F4D",v?.82:.98);j(z<0?"\u5DE6\u662D":"\u53F3\u7A46",T,1.77+2.35,-19.55,.95,.4),X(T,N,-18.9,.55);for(let v of[-1,1])F(T+v*.74,N,-19.1,.6);oe.mamQua(T-.5,N,-18.85,.7),oe.loHoa(T+.52,N,-18.9,.7,!0),oe.ruou(T+.03,N,-18.68,.65)}for(let z of[-1,1])oe.denDung(z*1.28,1.77,-18.55,1),oe.denDung(z*4.6+z*1.1,1.77,-18.8,.95);x(0,1.77+2.6,-16.8,10,10,!0),x(0,1.77+1.2,-17.7,3,5)}if(oe.dong(),Ka)for(let[S,y]of[[-1,"dao"],[1,"mai"]])T0(i,S*1.2,1.77,-.86,1.15,y),T0(i,S*1.24,2.48,-9.28,1.15,y),vo(i,S*2.7,0,9.1,1.25,y),vo(i,S*5.6,0,9.3,1.05,"quat"),vo(i,S*2.7,.67,4.6,.95,y),vo(i,S*3.4,0,27.6,1.35,y),vo(i,S*5,0,27.8,1.1,"quat");let he=d({color:10262410,roughness:.75}),Y=d({color:14673628,roughness:.15}),K=d({color:7027238,roughness:.35}),D=(S,y,w)=>{e(r(.11),K,S,y+.085,w).scale.y=.8,e(n(.05,.06,.03,12),K,S,y+.18,w),o([[S+.08,y+.08,w],[S+.19,y+.15,w]],.02,.011,K,i,4,6),e(new xt(.06,.013,He?4:6,He?10:16),K,S-.13,y+.09,w);for(let[P,k]of[[.26,.13],[-.24,.17],[.05,-.27]])e(n(.042,.03,.06,14),Y,S+P,y+.03,w+k)};for(let[S,y]of[[-8.2,17.2],[8.4,18.2]]){e(s([[0,0],[.38,0],[.22,.14],[.19,.55],[.3,.66],[0,.66]],32),he,S,0,y),e(n(.72,.68,.11,48),he,S,.72,y),D(S,.78,y);for(let w=0;w<4;w++){let P=w*1.571+.6;e(s([[0,0],[.2,0],[.27,.12],[.28,.26],[.22,.42],[0,.44]],24),he,S+Math.cos(P)*1.08,0,y+Math.sin(P)*1.08)}}let H=d({color:12032597,roughness:.55}),J=d({color:9204278,roughness:.6}),R=(S,y,w=.042)=>{o([S,y],w,w,H,i,6,8);for(let P of[.04,.5,.96])e(r(w*1.18),J,S[0]+(y[0]-S[0])*P,S[1]+(y[1]-S[1])*P,S[2]+(y[2]-S[2])*P)};for(let[S,y]of[[-7.4,12],[7.2,12.4]]){for(let w of[-1,1])for(let P of[-1,1])R([S+w*.95,0,y+P*.52],[S+w*.95,.5,y+P*.52],.05);for(let w of[-1,1])R([S-1.05,.46,y+w*.55],[S+1.05,.46,y+w*.55],.05),R([S-.95,.18,y+w*.52],[S+.95,.18,y+w*.52],.028);for(let w=0;w<17;w++)t(.095,.028,1.14,H,S-.98+w*.1225,.52,y);D(S-.35,.54,y);for(let w=0;w<2;w++){let P=e(new vn(.24,24,.5,2.2),d({color:14206868,roughness:.8,side:ft}),S+.45,.545+w*.008,y+.15);P.rotation.x=-Math.PI/2}}return{tick:oe.tick,dang:re}}var hm=[["trong","Tr\u1ED1ng \u0111\u1EA1i","Tr\u1ED1ng \u0111\xE1nh m\u1EDF \u0111\u1EA7u v\xE0 gi\u1EEF nh\u1ECBp cho bu\u1ED5i t\u1EBF, b\xE1o cho con ch\xE1u t\u1EC1 t\u1EF1u.",-6.7,2,-1.45,1.5,2,1.5,"trong"],["chuong","Chu\xF4ng \u0111\u1ED3ng","Ti\u1EBFng chu\xF4ng tr\u1EA7m ng\xE2n, nh\u1EAFc m\u1ECDi ng\u01B0\u1EDDi l\u1EAFng l\xF2ng tr\u01B0\u1EDBc khi h\xE0nh l\u1EC5.",-4.95,1.75,-1.8,1.3,1.9,.8,"chuong"],["chieng","Chi\xEAng \u0111\u1ED3ng","Chi\xEAng \u0111i c\xF9ng tr\u1ED1ng trong nghi th\u1EE9c t\u1EBF, \u0111i\u1EC3m nh\u1ECBp m\u1ED7i tu\u1EA7n l\u1EC5.",6.7,1.75,-1.45,1.4,2,.9,"chieng"],["khanh","Kh\xE1nh \u0111\u1ED3ng","Kh\xE1nh \u0111\u1ED3ng \xE2m v\u1EDBi ch\u1EEF \u201Ckh\xE1nh\u201D ngh\u0129a l\xE0 m\u1EEBng, g\u1EEDi mong \u01B0\u1EDBc ph\xFAc l\xE0nh.",4.95,1.8,-1.8,1.4,1.8,.7,"khanh"],["huongan","H\u01B0\u01A1ng \xE1n ti\u1EC1n \u0111\u01B0\u1EDDng","B\xE0n d\xE2ng h\u01B0\u01A1ng, n\u01A1i con ch\xE1u \u0111\u1EE9ng l\u1EC5 tr\u01B0\u1EDBc khi v\xE0o trong.",0,1.5,-.6,2.2,1.6,.9,"huong1"],["phan","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",7.2,1.2,3,2.3,.9,1.7],["phan2","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",-7.2,1.2,3,2.3,.9,1.7],["chong","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",-7.4,.5,12,2.2,.9,1.3],["chong2","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",7.2,.5,12.4,2.2,.9,1.3],["banda","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",-8.2,.6,17.2,2.4,1.2,2.4],["banda2","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",8.4,.6,18.2,2.4,1.2,2.4],["hac","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",1.6,1.7,-.5,.9,2.1,.8],["hac2","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",-1.6,1.7,-.5,.9,2.1,.8],["batbuu","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",8.72,2,1.7,.8,2.8,3.6],["batbuu2","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",-8.72,2,1.7,.8,2.8,3.6],["tan","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",2.4,2.3,-2.15,1,2.6,.6],["tan2","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",-2.4,2.3,-2.15,1,2.6,.6],["congdong","Ban c\xF4ng \u0111\u1ED3ng","Th\u1EDD chung c\xE1c v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u656C\u5982\u5728 (K\xEDnh nh\u01B0 t\u1EA1i): k\xEDnh c\u1EA9n nh\u01B0 ng\u01B0\u1EDDi \u0111ang c\xF2n \u0111\xF3.",0,2.7,-9,3.2,3,1.2],["baivi","H\u1EADu cung: long ngai, b\xE0i v\u1ECB","N\u01A1i t\xF4n nghi\xEAm nh\u1EA5t, \u0111\u1EB7t b\xE0i v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u5FB7\u6D41\u5149 (\u0110\u1EE9c l\u01B0u quang): \u0111\u1EE9c c\u1EE7a t\u1ED5 ti\xEAn to\u1EA3 s\xE1ng m\xE3i.",0,3.3,-19.3,2.4,2.6,.8],["giapha","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",3.05,2.7,-19,.9,1.3,.7],["giapha2","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",-3.05,2.7,-19,.9,1.3,.7],["luhuong","L\u01B0 h\u01B0\u01A1ng ngo\xE0i s\xE2n","N\xE9n h\u01B0\u01A1ng \u0111\u1EA7u ti\xEAn k\xEDnh tr\u1EDDi \u0111\u1EA5t v\xE0 ti\xEAn t\u1ED5 tr\u01B0\u1EDBc khi v\xE0o nh\xE0 th\u1EDD.",0,1.4,11.2,2.4,2.2,2,"huong0"],["binhphong","B\xECnh phong","Ch\u1EAFn tr\u01B0\u1EDBc s\xE2n theo quan ni\u1EC7m phong thu\u1EF7, gi\u1EEF s\u1EF1 k\xEDn \u0111\xE1o, t\u1EE5 kh\xED l\xE0nh.",0,1.6,16.6,4,2.8,.8],["bia","Bia c\xF4ng \u0111\u1EE9c","Ghi c\xF4ng nh\u1EEFng ng\u01B0\u1EDDi \u0111\xF3ng g\xF3p d\u1EF1ng v\xE0 tu s\u1EEDa nh\xE0 th\u1EDD.",-9.2,1.5,13.5,1.6,2.6,1.6],["lau","L\u1EA7u ho\xE1 v\xE0ng","N\u01A1i ho\xE1 v\xE0ng m\xE3 sau khi l\u1EC5 xong.",9.6,1.5,9.5,1.7,2.8,1.7],["thanlinh","Ban Th\u1EA7n linh","Th\u1EDD th\u1EA7n linh cai qu\u1EA3n \u0111\u1EA5t \u0111ai n\u01A1i d\u1EF1ng nh\xE0 th\u1EDD. Ho\xE0nh phi \u5A01\u9748\u986F\u8D6B (Uy linh hi\u1EC3n h\xE1ch).",-7.2,1.9,.3,1.9,2.4,.9],["thodia","Ban Th\u1ED5 \u0111\u1ECBa","Th\u1EDD Th\u1ED5 c\xF4ng, Th\u1ED5 \u0111\u1ECBa tr\xF4ng coi, gi\u1EEF y\xEAn \u0111\u1EA5t h\u01B0\u01A1ng ho\u1EA3. Ho\xE0nh phi \u798F\u5FB7\u6B63\u795E (Ph\xFAc \u0111\u1EE9c ch\xEDnh th\u1EA7n).",7.2,1.9,.3,1.9,2.4,.9],["anhhung","Ban Anh h\xF9ng d\xE2n t\u1ED9c","T\u01B0\u1EDFng nh\u1EDB \u0110\u1EE9c Th\xE1nh Tr\u1EA7n H\u01B0ng \u0110\u1EA1o v\xE0 c\xE1c b\u1EADc anh h\xF9ng c\xF3 c\xF4ng gi\u1EEF n\u01B0\u1EDBc. Ho\xE0nh phi \u9673\u671D\u986F\u8056 (Tr\u1EA7n tri\u1EC1u hi\u1EC3n th\xE1nh).",-6.2,2.5,-9.15,1.9,2.6,.9],["bacho","Ban th\u1EDD B\xE1c H\u1ED3","Con ch\xE1u t\u01B0\u1EDFng nh\u1EDB c\xF4ng \u01A1n Ch\u1EE7 t\u1ECBch H\u1ED3 Ch\xED Minh.",6.2,2.5,-9.15,1.9,2.6,.9],["chieumuc","Ban t\u1EA3 chi\xEAu","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn tr\xE1i theo l\u1ED1i chi\xEAu m\u1EE5c.",-4.6,2.9,-19,1.8,1.8,.8],["chieumuc2","Ban h\u1EEFu m\u1EE5c","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn ph\u1EA3i theo l\u1ED1i chi\xEAu m\u1EE5c.",4.6,2.9,-19,1.8,1.8,.8],["cong","C\u1ED5ng nh\xE0 th\u1EDD","\u5B8B\u65CF\u7960\u5802 (T\u1ED1ng t\u1ED9c t\u1EEB \u0111\u01B0\u1EDDng): nh\xE0 th\u1EDD h\u1ECD T\u1ED1ng. Con ch\xE1u b\u01B0\u1EDBc qua c\u1ED5ng l\xE0 v\u1EC1 v\u1EDBi c\u1ED9i ngu\u1ED3n.",0,4.1,29.5,3.2,1.4,1],["ho","H\u1ED3 b\xE1n nguy\u1EC7t","M\u1EB7t n\u01B0\u1EDBc tr\u01B0\u1EDBc nh\xE0 th\u1EDD, theo quan ni\u1EC7m x\u01B0a l\xE0 n\u01A1i t\u1EE5 ph\xFAc. Trong h\u1ED3 c\xF3 sen, s\xFAng v\xE0 \u0111\xE0n c\xE1 koi.",0,.3,36.5,12,.6,6]],CM={ho:"ho",thanlinh:"thanlinh",thodia:"thodia",anhhung:"anhhung",bacho:"bacho",chieumuc:"chieumuc2",luhuong:"luhuong",chiengtrong:"chieng",trongchuong:"trong",trungduong:"congdong",haucung:"baivi",tdtrong:"huongan"},PM={trong:"\u0110\xE1nh tr\u1ED1ng",chuong:"Th\u1EC9nh chu\xF4ng",chieng:"\u0110\xE1nh chi\xEAng",khanh:"G\xF5 kh\xE1nh",huong0:"Th\u1EAFp h\u01B0\u01A1ng",huong1:"Th\u1EAFp h\u01B0\u01A1ng"};function um({S:i,C:e,R:t,box:n,sun:s,hemi:r,skyMat:o,smokeT:a,sunDir:c}){let l,h=()=>(l=l||new(window.AudioContext||window.webkitAudioContext),l.resume(),l);function u(w,P,k){let z=h(),G=z.currentTime,T=z.createGain();T.gain.value=k,T.connect(z.destination);for(let[N,v,M,A]of P)for(let B of[0,A||1.3]){let W=z.createOscillator(),ne=z.createGain();W.frequency.value=w*N+B,ne.gain.setValueAtTime(1e-4,G),ne.gain.exponentialRampToValueAtTime(v/2,G+.012),ne.gain.exponentialRampToValueAtTime(1e-4,G+M),W.connect(ne).connect(T),W.start(G),W.stop(G+M)}}function f(w=0){let P=h(),k=P.currentTime+w,z=P.createOscillator(),G=P.createGain();z.frequency.setValueAtTime(125,k),z.frequency.exponentialRampToValueAtTime(52,k+.35),G.gain.setValueAtTime(.9,k),G.gain.exponentialRampToValueAtTime(.001,k+1.1),z.connect(G).connect(P.destination),z.start(k),z.stop(k+1.15);let T=P.createBuffer(1,P.sampleRate*.25,P.sampleRate),N=T.getChannelData(0);for(let B=0;B<N.length;B++)N[B]=(Math.random()*2-1)*Math.pow(1-B/N.length,3);let v=P.createBufferSource(),M=P.createBiquadFilter(),A=P.createGain();M.type="lowpass",M.frequency.value=700,A.gain.value=.5,v.buffer=T,v.connect(M).connect(A).connect(P.destination),v.start(k)}let d={trong(){[0,.55,1,1.3].forEach(f)},chuong(){u(148,[[1,1,8],[2,.5,6],[2.76,.35,4],[5.4,.15,2.2]],.3)},chieng(){u(98,[[1,1,6,.8],[1.48,.55,5,2.1],[2.09,.45,4,3.2],[2.56,.3,3,4],[3.9,.14,1.8,6]],.32)},khanh(){u(392,[[1,1,4],[2.32,.5,2.6],[3.86,.28,1.6],[6.1,.1,.8]],.22)}},p=[],_=new Rt({color:16738848,emissive:16730632,emissiveIntensity:1.6}),m=new Rt({color:6964514,roughness:.9}),g={huong0:[0,1.82,11.65,1.05],huong1:[0,2,-.28,.85],huong2:[0,2.74,-8.75,.85],huong3:[0,2.86,-18.99,.45]};function C(w){if(p.some(v=>v.k===w))return!1;let[P,k,z,G]=g[w],T=[-.045,0,.045].map(v=>{let M=new Ye;M.position.set(P+v*G,k,z),M.scale.setScalar(G),M.rotation.z=-v*1.6;let A=new ot(new Ft(.0055,.0055,1,6),m),B=new ot(new nt(.0075,8,6),_);return M.add(A,B),i.add(M),{g:M,body:A,tip:B}}),N=Array.from({length:60},()=>{let v=new vi(new si({map:a,transparent:!0,depthWrite:!1,opacity:0}));return i.add(v),v});return p.push({k:w,t:0,sticks:T,puffs:N,top:new $(P,k,z),s:G}),u(174,[[1,1,6],[2,.45,4],[2.76,.3,3]],.25),!0}let U=new Qt({visible:!1}),L=hm.map(w=>{let P=new ot(new nn(w[6],w[7],w[8]),U);return P.position.set(w[3],w[4],w[5]),P.updateMatrixWorld(),P.userData.it=w,P}),E=document.getElementById("card"),b=document.getElementById("ct"),x=document.getElementById("cp"),I=document.getElementById("ca"),X=null;function F(w){if(X=w,!w){E.hidden=!0;return}b.textContent=w[1],x.textContent=w[2],I.hidden=!w[9],w[9]&&(I.textContent=PM[w[9]]),E.hidden=!1}let Q=[];function ee(w){let P=new ot(new xt(.45,.012,8,48),new Qt({color:16767370,transparent:!0}));P.position.set(w[3],w[4],w[5]+w[8]/2),i.add(P),Q.push({m:P,t:0})}function j(){if(!X||!X[9])return;let w=X[9];try{d[w]?(d[w](),ee(X)):C(w)||(x.textContent="H\u01B0\u01A1ng \u0111ang ch\xE1y, xin \u0111\u1EE3i t\xE0n r\u1ED3i th\u1EAFp ti\u1EBFp.")}catch{}}I.onclick=j,document.getElementById("cx").onclick=()=>F(null);let te=new wa,ae=null;n.addEventListener("pointerdown",w=>ae=[w.clientX,w.clientY]),n.addEventListener("pointerup",w=>{if(!ae||Math.hypot(w.clientX-ae[0],w.clientY-ae[1])>8)return;let P=n.getBoundingClientRect();te.setFromCamera(new Me((w.clientX-P.left)/P.width*2-1,-((w.clientY-P.top)/P.height)*2+1),e);let k=te.intersectObjects(L,!1).find(G=>G.distance<45);if(!k){F(null);return}let z=k.object.userData.it;F(z),d[z[9]]&&j()});let oe=new Ye;oe.visible=!1,i.add(oe);let re=[],he=(w,P=0)=>new Rt({color:w,roughness:.6,side:ft,emissive:w,emissiveIntensity:P}),Y=he(8001296),K=he(14263872,.15),D=[12588046,2062906,15909402,1919644,15789280];function H(w,P,k){let z=new Ye;z.position.set(w,0,P),oe.add(z);let G=new ot(new Ft(.035,.05,4.2,8),Y);G.position.y=2.1,z.add(G);let T=new Bt(1.1,1.1,14,14);T.translate(.6,0,0);let N=new Ye;N.position.y=3.45,z.add(N);let v=[1.16,.86,.6,.38,.18].map((A,B)=>{let W=T.clone(),ne=new ot(W,he(D[(k+B)%5]));return W.translate(-.6,0,0),W.scale(A,A,1),W.translate(.64,0,0),ne.userData.base=W.attributes.position.array.slice(),ne.userData.off=B*.004,ne.castShadow=B===0,N.add(ne),ne}),M=new ot(new sn(.07,.3,8),K);M.position.y=4.35,z.add(M),re.push({layers:v,ph:k*1.7,side:w<0?1:-1})}[-1,1].forEach(w=>[8.8,11.4,14.6,17.6,21.6,25.6].forEach((P,k)=>H(w*5.9,P,k+(w>0?2:0)))),[-1,1].forEach((w,P)=>H(w*7.2,30.3,P*3));let J=he(13637644,.9);for(let w of[9.6,15.2,22.6])for(let P=0;P<=16;P++){let k=-12+P*1.5,z=5-.6*Math.sin(P/16*Math.PI),G=new ot(new nt(.17,16,12),J);G.scale.y=.85,G.position.set(k,z-.18,w),oe.add(G);for(let T of[-1,1]){let N=new ot(new Ft(.07,.07,.04,10),K);N.position.set(k,z-.18+T*.15,w),oe.add(N)}if(P<16){let T=k+1.5,N=5-.6*Math.sin((P+1)/16*Math.PI),v=new ot(new Ft(.008,.008,Math.hypot(1.5,N-z),4),Y);v.position.set((k+T)/2,(z+N)/2,w),v.rotation.z=Math.PI/2+Math.atan2(N-z,1.5),oe.add(v)}}let R=new Ye;R.visible=!1,i.add(R);for(let[w,P,k,z,G]of He?[[0,4.2,31.2,14,9],[0,3,12,16,20]]:[[-5,1.5,9,6,8],[5,1.5,9,6,8],[-5,1.5,14.2,6,8],[5,1.5,14.2,6,8],[0,4.2,31.2,14,9],[0,2.3,11.2,8,9],[-5,1.5,22,6,9],[5,1.5,22,6,9]]){let T=new Mi(16752704,z,G,1.7);T.position.set(w,P,k),R.add(T)}let S={sun:s.color.getHex(),si:s.intensity,hi:r.intensity,hc:r.color.getHex(),env:i.environmentIntensity,exp:t.toneMappingExposure,fog:i.fog.color.getHex()};function y(w){let P=w==="dem";o.uniforms.night.value=P?1:0,s.color.setHex(P?9349344:S.sun),s.intensity=P?.55:S.si,r.color.setHex(P?3820152:S.hc),r.intensity=P?.35:S.hi,i.environmentIntensity=P?.16:S.env,t.toneMappingExposure=P?1.1:S.exp,i.fog.color.setHex(P?725284:S.fog),R.visible=P,oe.visible=w==="gio"}return{mode:y,thap:C,stop(w){let P=CM[w];F(P?hm.find(k=>k[0]===P):null)},tick(w,P){for(let k=Q.length-1;k>=0;k--){let z=Q[k];z.t+=w,z.m.scale.setScalar(1+z.t*2.2),z.m.material.opacity=Math.max(0,1-z.t),z.m.quaternion.copy(e.quaternion),z.t>1&&(i.remove(z.m),Q.splice(k,1))}for(let k=p.length-1;k>=0;k--){let z=p[k];z.t+=w;let G=Math.min(1,z.t/1.5),T=Math.min(1,Math.max(0,(z.t-1.5)/18)),N=.46*(1-.9*T);for(let v of z.sticks)v.g.position.y=z.top.y+(1-G)*.4,v.body.scale.y=N,v.body.position.y=N/2,v.tip.position.y=N,v.tip.visible=T<1;z.puffs.forEach((v,M)=>{let A=(P*.8+M*.067)%4,B=A/4;v.position.set(z.top.x+Math.sin(A*2+M)*.12*B+B*B*.3,z.top.y+N*z.s+A*.45,z.top.z+Math.cos(A*1.7+M)*.1*B);let W=(.025+B*.36)*(.5+z.s*.5);v.scale.set(W,W*1.6,1),v.material.opacity=G>=1&&T<1?Math.min(1,B*8)*(1-B)*.4:0}),z.t>23&&(z.sticks.forEach(v=>i.remove(v.g)),z.puffs.forEach(v=>i.remove(v)),p.splice(k,1))}if(oe.visible)for(let k of re)for(let z of k.layers){let G=z.geometry.attributes.position,T=z.userData.base;for(let N=0;N<G.count;N++){let v=T[N*3];G.setZ(N,Math.sin(v*5-P*4+k.ph)*.13*v+z.userData.off),G.setX(N,v*k.side)}G.needsUpdate=!0,z.geometry.computeVertexNormals()}}}}function fm(i){let e=new Map,t=new Map,n=i.clone();return dm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function dm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)dm(i.children[n],e.children[n],t)}var Ah=class extends Ui{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new P0(t)}),this.register(function(t){return new I0(t)}),this.register(function(t){return new L0(t)}),this.register(function(t){return new k0(t)}),this.register(function(t){return new V0(t)}),this.register(function(t){return new H0(t)}),this.register(function(t){return new D0(t)}),this.register(function(t){return new U0(t)}),this.register(function(t){return new F0(t)}),this.register(function(t){return new O0(t)}),this.register(function(t){return new C0(t)}),this.register(function(t){return new B0(t)}),this.register(function(t){return new N0(t)}),this.register(function(t){return new G0(t)}),this.register(function(t){return new z0(t)}),this.register(function(t){return new E0(t)}),this.register(function(t){return new Eh(t,Mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Eh(t,Mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new W0(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=as.extractUrlBase(e);o=as.resolveURL(l,this.path)}else o=as.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Qr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_m){try{o[Mt.KHR_BINARY_GLTF]=new X0(e)}catch(u){s&&s(u);return}r=JSON.parse(o[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new j0(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Mt.KHR_MATERIALS_UNLIT:o[u]=new R0;break;case Mt.KHR_DRACO_MESH_COMPRESSION:o[u]=new q0(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:o[u]=new Y0;break;case Mt.KHR_MESH_QUANTIZATION:o[u]=new Z0;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function IM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function en(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},E0=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Xe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],On);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ir(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Mi(h),l.distance=u;break;case"spot":l=new Ma(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ki(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},R0=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Qt}extendParams(e,t,n){let s=[];e.color=new Xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],On),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},C0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},P0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(r,r)}return Promise.all(s)}},I0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return en(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},L0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},N0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},D0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ct)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},U0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},F0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(r[0],r[1],r[2],On),Promise.all(s)}},O0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},B0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(r[0],r[1],r[2],On),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ct)),Promise.all(s)}},z0=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},G0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},k0=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},V0=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},H0=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Eh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},W0=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ai.TRIANGLES&&l.mode!==ai.TRIANGLE_STRIP&&l.mode!==ai.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let p of u){let _=new st,m=new $,g=new Tt,C=new $(1,1,1),U=new $s(p.geometry,p.material,f);for(let E=0;E<f;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,E),c.SCALE&&C.fromBufferAttribute(c.SCALE,E),U.setMatrixAt(E,_.compose(m,g,C));let L=null;for(let E in c)if(E==="_COLOR_0"){let b=c[E];U.instanceColor=new es(b.array,b.itemSize,b.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(L===null){let x=U.geometry;L=new ut,L.name=x.name;for(let I in x.attributes)L.setAttribute(I,x.attributes[I]);for(let I in x.morphAttributes)L.morphAttributes[I]=x.morphAttributes[I];x.index!==null&&L.setIndex(x.index),L.morphTargetsRelative=x.morphTargetsRelative;for(let I of x.groups)L.addGroup(I.start,I.count,I.materialIndex);x.boundingBox!==null&&(L.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(L.boundingSphere=x.boundingSphere.clone()),L.drawRange.start=x.drawRange.start,L.drawRange.count=x.drawRange.count,L.userData=Object.assign({},x.userData),U.geometry=L}let b=c[E];L.setAttribute(E,new es(b.array,b.itemSize,b.normalized))}Zt.prototype.copy.call(U,p),this.parser.assignFinalMaterial(U),d.push(U)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},_m="glTF",$a=12,pm={JSON:1313821514,BIN:5130562},X0=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_m)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-$a,r=new DataView(e,$a),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===pm.JSON){let l=new Uint8Array(e,$a+o,a);this.content=n.decode(l)}else if(c===pm.BIN){let l=$a+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},q0=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=J0[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=J0[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Mo[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let _=d.attributes[p],m=c[p];m!==void 0&&(_.normalized=m)}u(d)},a,l,On,f)})})}},Y0=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Z0=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},Rh=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,_=p-l,m=-2*d+3*f,g=d-f,C=1-m,U=g-f+u;for(let L=0;L!==a;L++){let E=o[_+L+a],b=o[_+L+c]*h,x=o[p+L+a],I=o[p+L]*h;r[L]=C*E+U*b+m*x+g*I}return r}},LM=new Tt,K0=class extends Rh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return LM.fromArray(r).normalize().toArray(r),r}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mm={9728:Xt,9729:dn,9984:so,9985:_l,9986:Da,9987:Oi},gm={33071:ti,33648:Fr,10497:Fn},b0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},J0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},NM={CUBICSPLINE:void 0,LINEAR:qs,STEP:Xs},w0={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function DM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),i.DefaultMaterial}function hr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ki(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function UM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function FM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function OM(i){let e,t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+A0(t.attributes):e=i.indices+":"+A0(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+A0(i.targets[n]);return e}function A0(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function $0(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function BM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var zM=new st,j0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new IM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new _a(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return hr(r,a,s),ki(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(as.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=b0[s.type],a=Mo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new jt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=b0[s.type],l=Mo[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,m;if(d&&d!==u){let g=Math.floor(f/d),C="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,U=t.cache.get(C);U||(_=new l(a,g*d,s.count*d/h),U=new Js(_,d/h),t.cache.add(C,U)),m=new vs(U,c,f%d/h,p)}else a===null?_=new l(s.count*c):_=new l(a,f,s.count*c),m=new jt(_,c,p);if(s.sparse!==void 0){let g=b0.SCALAR,C=Mo[s.sparse.indices.componentType],U=s.sparse.indices.byteOffset||0,L=s.sparse.values.byteOffset||0,E=new C(o[1],U,s.sparse.count*g),b=new l(o[2],L,s.sparse.count*c);a!==null&&(m=new jt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,I=E.length;x<I;x++){let X=E[x];if(m.setX(X,b[x*c]),c>=2&&m.setY(X,b[x*c+1]),c>=3&&m.setZ(X,b[x*c+2]),c>=4&&m.setW(X,b[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=mm[f.magFilter]||dn,h.minFilter=mm[f.minFilter]||Oi,h.wrapS=gm[f.wrapS]||Fn,h.wrapT=gm[f.wrapT]||Fn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xt&&h.minFilter!==dn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(m){let g=new pn(m);g.needsUpdate=!0,d(g)}),t.load(as.resolveURL(f,r.path),_,void 0,p)})})}let u=h.then(function(f){return l===!0&&a.revokeObjectURL(c),ki(f,o),f.userData.mimeType=o.mimeType||BM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Zr,zn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Yr,zn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Rt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Mt.KHR_MATERIALS_UNLIT]){let u=s[Mt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],On),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ct)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ft);let h=r.alphaMode||w0.OPAQUE;if(h===w0.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===w0.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Qt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qt){let u=r.emissiveFactor;a.emissive=new Xe().setRGB(u[0],u[1],u[2],On)}return r.emissiveTexture!==void 0&&o!==Qt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ki(u,r),t.associations.set(u,{materials:e}),r.extensions&&hr(s,u,r),u})}createUniqueName(e){let t=Gt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return xm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=OM(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=xm(new ut,l,t),l.mode===ai.TRIANGLE_STRIP?f=f.then(d=>x0(d,ka)):l.mode===ai.TRIANGLE_FAN&&(f=f.then(d=>x0(d,oo))),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?DM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let _=h[d],m=o[d],g,C=l[d];if(m.mode===ai.TRIANGLES||m.mode===ai.TRIANGLE_STRIP||m.mode===ai.TRIANGLE_FAN||m.mode===void 0){let U=r.isSkinnedMesh===!0,L=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");U&&L===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=U&&L?new ea(_,C):new ot(_,C),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ai.LINES)g=new na(_,C);else if(m.mode===ai.LINE_STRIP)g=new js(_,C);else if(m.mode===ai.LINE_LOOP)g=new ia(_,C);else if(m.mode===ai.POINTS)g=new sa(_,C);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&FM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ki(g,r),m.extensions&&hr(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&hr(s,u[0],r),u[0];let f=new Ye;r.extensions&&hr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new fn(oh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new os(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ki(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new st;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ta(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],_=d.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,C=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",C)),l.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],_=u[3],m=u[4],g=[];for(let U=0,L=f.length;U<L;U++){let E=f[U],b=d[U],x=p[U],I=_[U],X=m[U];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let F=n._createAnimationTracks(E,b,x,I,X);if(F)for(let Q=0;Q<F.length;Q++)g.push(F[Q])}let C=new tr(r,void 0,g);return ki(C,s),C})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,zM)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new $().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Xr:l.length>1?h=new Ye:l.length===1?h=l[0]:h=new Zt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ki(h,r),r.extensions&&hr(n,h,r),r.matrix!==void 0){let u=new st;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ye;n.name&&(r.name=s.createUniqueName(n.name)),ki(r,n),n.extensions&&hr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(fm(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof zn||f instanceof pn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Rs[r.path]===Rs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(Rs[r.path]){case Rs.weights:h=is;break;case Rs.rotation:h=ss;break;case Rs.translation:case Rs.scale:h=bs;break;default:n.itemSize===1?h=is:h=bs;break}let u=s.interpolation!==void 0?NM[s.interpolation]:qs,f=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let _=new h(c[d]+"."+Rs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=$0(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ss?K0:Rh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function GM(i,e,t){let n=e.attributes,s=new Bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new $(c[0],c[1],c[2]),new $(l[0],l[1],l[2])),a.normalized){let h=$0(Mo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new $,c=new $;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let _=$0(Mo[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Gn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function xm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=J0[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return mt.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),ki(i,e),GM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?UM(i,e.targets,t):i})}var $e=(i=0,e=0,t=0)=>new $(i,e,t),ym={nam:{ao:["#14306e","#d9b45a"],quan:15525850,khan:1055816,hai:1314828,ta:.62,nu:!1,cao:1.69,net:{mat:1.03,moMat:.93,mui:.9,cuoi:.12,cam:.09}},nu:{ao:["#b3122a","#f2cc6a"],quan:16052198,khan:12721203,hai:9310752,ta:.84,nu:!0,hoa:!0,xoa:!0,net:{mat:1.07,moMat:.93,mui:.85,cuoi:.25,cam:.12},cao:1.62},cu:{ao:["#560d14","#d4a84a"],quan:15525850,khan:1708046,hai:1314828,ta:.66,nu:!1,cao:1.66,gia:!0,net:{mui:.95}},be:{ao:["#e59a12","#b3121c"],quan:12065312,khan:12721186,hai:9310752,ta:.5,nu:!1,cao:.95,co:.73,dauTo:1.34,chan:.82,tay:.86,map:1.3,net:{mat:1.22,mui:.64,cuoi:.35,ma:.04,ngan:.22},be:!0},gai:{ao:["#d92f66","#ffd9a0"],quan:16183528,khan:0,hai:9310752,ta:.6,nu:!0,hoa:!0,cao:.93,co:.72,dauTo:1.33,chan:.82,tay:.86,map:1.2,mai:!0,net:{mat:1.23,mui:.64,cuoi:.4,ma:.04,ngan:.21},be:!0}};function kM(i,e,t){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,512,512),s.globalAlpha=.05,s.strokeStyle="#fff";for(let a=0;a<512;a+=4)s.beginPath(),s.moveTo(a,0),s.lineTo(a,512),s.stroke();let r=(a,c,l,h)=>{if(s.save(),s.translate(a,c),s.globalAlpha=h,s.strokeStyle=s.fillStyle=e,s.lineWidth=l*.08,t==="sen"){for(let[u,f]of[[0,1],[-.55,.88],[.55,.88],[-1.1,.7],[1.1,.7]])s.save(),s.translate(0,l*.35),s.rotate(u),s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(l*.38,-l*f*.35,l*.2,-l*f*.95,0,-l*f*1.15),s.bezierCurveTo(-l*.2,-l*f*.95,-l*.38,-l*f*.35,0,0),s.stroke(),s.restore();s.beginPath(),s.moveTo(-l*.8,l*.55),s.quadraticCurveTo(0,l*.95,l*.8,l*.55),s.stroke()}else{for(let u of[1,.84])s.beginPath(),s.arc(0,0,l*u,0,6.2832),s.stroke();s.font="bold "+Math.round(l*1.15)+"px serif",s.textAlign="center",s.textBaseline="middle",s.fillText("\u58FD",0,l*.05)}s.restore()};for(let a=0;a<=4;a++)for(let c=0;c<=4;c++)r(c*128+a%2*64,a*128,36,.6),r(c*128+a%2*64+64,a*128+64,8,.4);let o=new on(n);return o.wrapS=o.wrapT=Fn,o.colorSpace=Ct,o.anisotropy=4,o}var ci=(i,e=.6,t={})=>new Rt(Object.assign({color:i,roughness:e,side:ft},t)),VM=(i,e={})=>new Pt(Object.assign({color:i,roughness:.55,sheen:.45,sheenRoughness:.35,sheenColor:16773328,side:ft},e)),Vt=(i,e,t)=>{let n=new ot(e,t);return n.frustumCulled=!1,i.add(n),n},ur=(i,e,t=24,n=8)=>new qt(new zt(i),t,e,n);function vm(i,e,t){let n=new Rt({roughness:.62,metalness:.05,normalMap:e,side:ft});return e&&n.normalScale.set(.45,.45),n.onBeforeCompile=s=>{s.uniforms.gam={value:i},s.vertexShader=`attribute vec3 cho; attribute vec3 huong; varying vec3 vCho; varying vec3 vHuong;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCho = cho; vHuong = huong;`),s.fragmentShader=`uniform sampler2D gam; varying vec3 vCho; varying vec3 vHuong;
`+s.fragmentShader.replace("#include <map_fragment>","vec3 w = pow(abs(normalize(vHuong)), vec3(6.0)); w /= (w.x + w.y + w.z); float b = "+t.toFixed(4)+`;
 vec4 c = texture2D(gam, vCho.zy * b) * w.x + texture2D(gam, vCho.xz * b) * w.y + texture2D(gam, vCho.xy * b) * w.z; diffuseColor.rgb *= c.rgb;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.08;`)},n.customProgramCacheKey=()=>"gam"+t,n}function HM(i,e,t){let n;e.traverse(R=>{R.isSkinnedMesh&&!n&&(n=R)});let s=[];e.traverse(R=>{R.isSkinnedMesh&&s.push(R)}),e.updateMatrixWorld(!0);let r=R=>e.getObjectByName("Bip01_"+R),o=R=>r(R).getWorldPosition($e()),a=o("Neck").y,c=o("Pelvis").y,l=a/152;t.net&&r("MUpperLip")&&h();function h(){let R=t.net,S=$e(),y=(M,A,B)=>{let W=Math.max(0,Math.min(1,(B-M)/(A-M)));return W*W*(3-2*W)},w=[o("LEye"),o("REye")],P=o("MNose"),k=o("MUpperLip"),z=o("MBottomLip"),G=(k.y+z.y)/2,T=(w[0].y+w[1].y)/2,N=Math.abs(o("LMouthCorner").x)||2.4,v=new Set;for(let M of s){let A=M.geometry.attributes.position,B=M.matrixWorld.clone().invert();if(!v.has(A)){v.add(A);for(let W=0;W<A.count;W++){if(S.fromBufferAttribute(A,W).applyMatrix4(M.matrixWorld),S.y>T+7||S.y<G-12||Math.abs(S.x)>11)continue;let ne=y(w[0].z-7,w[0].z-2,S.z);if(R.mat&&ne)for(let ie of w){let fe=S.x-ie.x,ue=S.y-ie.y,ge=(1-y(1.7,3.6,Math.hypot(fe,ue)))*y(ie.z-3,ie.z-1,S.z);ge&&(S.x+=fe*(R.mat-1)*ge,S.y+=ue*(R.mat*(R.moMat||1)-1)*ge)}if(R.mui){let ie=(1-y(1.2,3.2,Math.hypot(S.x-P.x,(S.y-P.y)*.8)))*ne;S.x+=(S.x-P.x)*(R.mui-1)*ie,S.z-=Math.max(0,S.z-(P.z-1.6))*(1-R.mui)*ie}if(R.cuoi){let ie=Math.hypot(Math.abs(S.x)-N,S.y-G);S.y+=R.cuoi*(1-y(.3,2.2,ie))*ne}if(R.cam){let ie=y(G+6,G-1.5,S.y)*(1-.6*y(G-4,G-12,S.y));S.x*=1-R.cam*ie}if(R.ma){let ie=(1-y(.5,6.5,Math.hypot(Math.abs(S.x)-3.8,S.y-(G+1.5))))*ne;S.x*=1+R.ma*ie,S.z+=R.ma*2.5*ie}if(R.ngan&&S.y<T-1){let ie=y(-10,-2,S.z-w[0].z)*(1-y(G-6,G-12,S.y));S.y+=(T-1-S.y)*R.ngan*ie}S.applyMatrix4(B),A.setXYZ(W,S.x,S.y,S.z)}A.needsUpdate=!0}}}let u=["L","R"].map(R=>[o(R+"_Thigh"),o(R+"_Calf")]),f=kM(t.ao[0],t.ao[1],t.hoa?"sen":"tho"),d=s.map(R=>{let S=R.geometry,y=S.attributes.position.count,w=new Float32Array(y*3),P=new Float32Array(y*3),k=new Array(y),z=new Array(y),G=new lt().getNormalMatrix(R.matrixWorld),T=$e(),N=$e(),v=S.attributes.skinIndex,M=S.attributes.skinWeight;for(let A=0;A<y;A++){T.fromBufferAttribute(S.attributes.position,A).applyMatrix4(R.matrixWorld),N.fromBufferAttribute(S.attributes.normal,A).applyMatrix3(G).normalize(),T.toArray(w,A*3),N.toArray(P,A*3);let B=0,W=-1;for(let ie=0;ie<4;ie++)M.getComponent(A,ie)>W&&(W=M.getComponent(A,ie),B=v.getComponent(A,ie));let ne=R.skeleton.bones[B].name.replace("Bip01_","");z[A]=ne,k[A]=/Hand|Finger/.test(ne)?"tay":/Foot|Toe/.test(ne)?"giay":/Thigh|Calf/.test(ne)||ne==="Pelvis"&&T.y<c-3*l?"quan":/Spine|Pelvis|Clavicle|UpperArm|Forearm/.test(ne)?T.y<a+1.5*l||!/Spine2|Clavicle/.test(ne)?"ao":"da":/Neck/.test(ne)&&T.y<a+.5*l?"ao":"da"}return{m:R,g:S,n:y,cho:w,huong:P,loai:k,bone:z}}),p=null;for(let R of[].concat(n.material))R.name==="body"&&(p=R);let _=vm(f,p&&p.normalMap,1/(34*l)),m=new Rt({color:t.quan,roughness:.5,normalMap:p&&p.normalMap,side:ft,emissive:t.quan,emissiveIntensity:.07});m.normalScale.set(.4,.4);let g=ci(t.hai,.32,{metalness:.15,emissive:t.hai,emissiveIntensity:.1});for(let R of d){let S=[].concat(R.m.material),y=R.g.index.array,w=R.g.groups.length?R.g.groups:[{start:0,count:y.length,materialIndex:0}],P=[...S,_,m,g],k=P.map(()=>[]);for(let v of w)for(let M=v.start;M<v.start+v.count;M+=3){let A=y[M],B=y[M+1],W=y[M+2],ne=[R.loai[A],R.loai[B],R.loai[W]],ie=ne[0]===ne[1]||ne[0]===ne[2]?ne[0]:ne[1],fe=S[v.materialIndex].name==="opacity";k[fe?v.materialIndex:ie==="ao"?S.length:ie==="quan"?S.length+1:ie==="giay"?S.length+2:v.materialIndex].push(A,B,W)}let z=[];R.g.clearGroups(),k.forEach((v,M)=>{if(v.length){R.g.addGroup(z.length,v.length,M);for(let A of v)z.push(A)}}),R.g.setIndex(z),R.m.material=P,R.g.setAttribute("cho",new jt(R.cho,3)),R.g.setAttribute("huong",new jt(R.huong,3));let G=R.m.matrixWorld.clone().invert(),T=$e(),N=$e();for(let v=0;v<R.n;v++){let M=R.loai[v];if(M!=="quan"&&M!=="ao")continue;T.fromArray(R.cho,v*3),N.fromArray(R.huong,v*3);let A=.35+(t.map||0);if(M==="quan"){let B=Math.max(0,Math.min(1,(c-T.y)/c));A=.3+B*B*(t.nu?2.6:2.2),N.y*=.15}if(T.addScaledVector(N,A*l),M==="quan"){let B=T.x>=0?u[0]:u[1];if(T.y>B[1].y&&T.y<c+8){let W=Math.max(0,Math.min(1,(B[0].y-T.y)/(B[0].y-B[1].y))),ne=B[0].x+(B[1].x-B[0].x)*W,ie=B[0].z+(B[1].z-B[0].z)*W,fe=T.x-ne,ue=T.z-ie,ge=Math.hypot(fe,ue),Z=(8.4-1.6*W)*l;ge>Z&&(T.x=ne+fe*Z/ge,T.z=ie+ue*Z/ge)}}T.applyMatrix4(G),R.g.attributes.position.setXYZ(v,T.x,T.y,T.z)}R.g.attributes.position.needsUpdate=!0}for(let R of d)for(let S of[].concat(R.m.material))S===_||S===m||S===g||(t.be&&S.name==="head"&&(S.normalScale.set(.12,.12),S.roughness=.75),S.map&&(S.emissive.set(16777215),S.emissiveMap=S.map,S.emissiveIntensity=.1,S.map.anisotropy=4));let C=(R,S)=>{for(let y of d)for(let w=0;w<y.n;w++)R(y,w)&&S(y.cho[w*3],y.cho[w*3+1],y.cho[w*3+2])},U=R=>{let S=new Bn,y=$e();return C(R,(w,P,k)=>S.expandByPoint(y.set(w,P,k))),S},L=(R,S)=>(i.add(S),S.updateMatrixWorld(!0),r(R).attach(S),S),E=()=>new Ye,b=ci(15779936,.28,{metalness:.75,emissive:3811328}),x=ci(t.ao[1],.4,{metalness:.35,emissive:t.ao[1],emissiveIntensity:.12}),I=c+9*l,X=U((R,S)=>/Spine|Pelvis|Thigh/.test(R.bone[S])&&Math.abs(R.cho[S*3+1]-I)<4*l),F=U((R,S)=>/Pelvis|Thigh|Spine/.test(R.bone[S])&&Math.abs(R.cho[S*3+1]-(c-5*l))<5*l),Q=t.ta*(I-6),ee=(F.max.z+F.min.z)/2,j=(X.max.x-X.min.x)/2+.25,te=(F.max.x-F.min.x)/2+2.2,ae=vm(f,null,1/(34*l)),oe=[1,-1].map(R=>{let S=E();i.add(S);let y=(R>0?X.max.z-ee:ee-X.min.z)+.3,w=(R>0?F.max.z-ee:ee-F.min.z)+1.3,P=(A,B)=>{let W=B*Q,ne=Math.min(1,W/(16*l)),ie=(A-.5)*2*(1.48-B*.5),fe=j+(te-j)*ne+B*(t.nu?3:5),ue=y+(w-y)*ne+B*2.5;return $e(Math.sin(ie)*fe*R,-W+Math.abs(A-.5)*B*3,Math.pow(Math.max(0,Math.cos(ie)),.3)*ue*R*(1+Math.sin(A*19)*.02*B))},k=28,z=20,G=[],T=[],N=[],v=[];for(let A=0;A<=z;A++)for(let B=0;B<=k;B++){let W=P(B/k,A/z);G.push(W.x,W.y,W.z),T.push(W.x,W.y+I,W.z+ee),N.push(B/k,A/z)}for(let A=0;A<z;A++)for(let B=0;B<k;B++){let W=A*(k+1)+B,ne=W+k+1;v.push(W,ne,W+1,ne,ne+1,W+1)}let M=new ut;M.setAttribute("position",new We(G,3)),M.setAttribute("uv",new We(N,2)),M.setIndex(v),M.computeVertexNormals(),M.setAttribute("cho",new We(T,3)),M.setAttribute("huong",M.attributes.normal.clone()),Vt(S,M,ae);for(let A of[0,1])Vt(S,ur(Array.from({length:11},(B,W)=>P(A,W/10)),.3*l,30,5),x);return Vt(S,ur(Array.from({length:21},(A,B)=>P(B/20,1)),.38*l,48,5),x),S}),re=U((R,S)=>/Neck|Spine2|Clavicle|Head/.test(R.bone[S])&&Math.abs(R.cho[S*3+1]-(a+2.5*l))<1.5*l&&Math.abs(R.cho[S*3])<9*l);{let R=E();R.position.copy(re.getCenter($e())),R.position.y=a+2.2*l;let S=(re.max.x-re.min.x)/2+.25,y=(re.max.z-re.min.z)/2+.25,w=4.2*l;Vt(R,new Ft(.96,1.04,w,40,1,!0),ci(t.ao[0],.55)).scale.set(S,1,y);let P=Vt(R,new xt(1,.045,6,48),x);P.rotation.x=Math.PI/2,P.position.y=w/2,P.scale.set(S*.97,y*.97,4),L("Neck",R)}let he=(R,S)=>{let y=-1e9;return C((w,P)=>w.loai[P]==="ao"&&Math.abs(w.cho[P*3]-R)<2.6*l&&Math.abs(w.cho[P*3+1]-S)<2.6*l,(w,P,k)=>{k>y&&(y=k)}),y>-1e8?y:null},Y=o("Spine2").y,K=[[0,a+1],[4,a-4],[9,a-10],[13.5,a-17],[14,a-28],[13,c+14]].map(([R,S])=>{let y=-R*l*(t.nu?.85:1),w=(S===a+1||S>Y-30,S),P=he(y,w);return P===null?null:$e(y,w,P+.7)}).filter(Boolean);if(K.length>2){let R=new zt(K),S=E();Vt(S,new qt(R,60,.28*l,6),x);for(let y of[.04,.24,.44,.64,.92]){let w=R.getPoint(y);Vt(S,new nt(.95*l,12,10),b).position.set(w.x,w.y,w.z+.4)}L("Spine2",S)}let D=U((R,S)=>R.bone[S]==="Head"||/Eye|Brow|Nose/.test(R.bone[S]));if(t.khan&&!t.xoa){let R=VM(t.khan,{emissive:t.khan,emissiveIntensity:.08}),S=E(),y=D.max.y-7.6*l,w=U((v,M)=>(v.bone[M]==="Head"||/Brow/.test(v.bone[M]))&&v.cho[M*3+1]>y+.5*l),P=(w.max.x-w.min.x)/2+.35,k=(w.max.z-w.min.z)/2+.35,z=D.max.y-y;S.position.set(0,y,(w.max.z+w.min.z)/2),S.rotation.x=-.1;let G=(v,M,A,B)=>Vt(S,ur(Array.from({length:33},(W,ne)=>{let ie=ne/32*6.2832;return $e(Math.sin(ie)*P*A,v+Math.cos(ie)*B,Math.cos(ie)*k*A)}),M,80,8),R);for(let v=0;v<4;v++)G(v*1.05*l,.78*l,1.01-v*.006,(.2+v*.22)*l);for(let v of[-1,1])Vt(S,ur([$e(v*P*.55,0,k*.88),$e(0,3*l,k*1.06),$e(-v*P*.25,4.6*l,k*.98)],.55*l),R);let T=Math.max(3,z-3*l+1.4),N=Vt(S,new nt(1,36,14,0,6.2832,0,Math.PI/2),R);N.scale.set(P*1.015,T,k*1.015),N.position.y=3*l,Vt(S,new Ft(1,1,3.2*l,36,1,!0),R).scale.set(P*.995,1,k*.995),S.children[S.children.length-1].position.y=1.5*l,L("Head",S)}t.xoa&&J(),t.mai&&H();function H(){let R=ci(1511437,.45,{metalness:.08}),S=ci(13833258,.5,{emissive:3802120}),y=E(),w=U((T,N)=>T.bone[N]==="Head"&&T.cho[N*3+1]>D.max.y-7*l),P=(w.max.x-w.min.x)/2,k=(w.max.z+w.min.z)/2,z=D.max.y,G=(T,N)=>{let v=-1e9;return C((M,A)=>M.bone[A]!=="Neck"&&Math.abs(M.cho[A*3]-T)<1.1&&Math.abs(M.cho[A*3+1]-N)<1.1,(M,A,B)=>{B>v&&(v=B)}),v>-1e8?v:k};for(let T=-11;T<=11;T++){let N=T/11*P*.74,v=z-(6.6+Math.abs(T)*.1+(T%2?.35:0))*l,M=z-2.2*l;Vt(y,ur([$e(N*.55,M+.6,G(N*.55,M)-.6),$e(N*.85,(M+v)/2+.6,G(N*.85,(M+v)/2)+.35),$e(N,v,G(N,v)+.25)],.42*l,10,5),R)}for(let T of[-1,1]){let N=T*P*.72,v=z-.6*l,M=k-.5;Vt(y,new nt(3.3*l,24,18),R).position.set(N,v,M);let A=Vt(y,new xt(2.3*l,.55*l,8,28),S);A.position.set(N*.88,v-2.1*l,M),A.rotation.set(Math.PI/2,0,-T*.5);for(let B of[-1,1]){let W=Vt(y,new sn(1.1*l,2.6*l,10),S);W.position.set(N*.88+B*1.4,v-2*l,M+2.4*l),W.rotation.z=B*Math.PI/2}}L("Head",y)}function J(){let R=document.createElement("canvas");R.width=256,R.height=512;let S=R.getContext("2d");S.fillStyle="#150e0b",S.fillRect(0,0,256,512);for(let ge=0;ge<700;ge++){let Z=Math.random()*256,we=Math.random();S.strokeStyle=we>.93?"rgba(150,110,80,.55)":we>.5?"rgba(62,44,34,.6)":"rgba(4,3,2,.6)",S.lineWidth=.6+Math.random()*1.6,S.beginPath(),S.moveTo(Z,0),S.bezierCurveTo(Z+8,150,Z-8,330,Z+(Math.random()-.5)*14,512),S.stroke()}S.globalCompositeOperation="destination-out";for(let ge=0;ge<256;ge+=3){let Z=8+Math.random()*60;S.beginPath(),S.moveTo(ge-2,512),S.lineTo(ge+1.5,512-Z),S.lineTo(ge+5,512),S.fill()}let y=new on(R);y.colorSpace=Ct,y.anisotropy=4;let w=new Rt({map:y,roughness:.42,metalness:.08,alphaTest:.5,side:ft}),P=D.max.y-10*l,k=a-30*l,z=P-k,G=U((ge,Z)=>ge.bone[Z]==="Head"&&ge.cho[Z*3+1]>a+6*l),T=(G.max.z+G.min.z)/2,N=(G.max.x-G.min.x)/2+.4,v=T-G.min.z+.4,M=ge=>{let Z=1e9;return C((we,Te)=>we.loai[Te]!=="tay"&&Math.abs(we.cho[Te*3])<7&&Math.abs(we.cho[Te*3+1]-ge)<2.5,(we,Te,Ve)=>{Ve<Z&&(Z=Ve)}),Z<1e8?Z:T-8},A=ge=>{let Z=Math.max(0,Math.min(1,ge));return Z*Z*(3-2*Z)},B=30,W=26,ne=[];for(let ge=0;ge<=B;ge++){let Z=ge/B,we=P-.2-Z*(z-.2),Te=A((a+9*l-we)/(12*l)),Ve=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(we-(P-9*l))/(9.4*l)),2))),Se=Math.min(M(we)-1,T-4);ne.push({y:we,w:N*Ve*(1-Te)+(11.5-5*A((Z-.6)/.4))*l*Te,d:v*Ve*(1-Te)+3.2*Te,z:T*(1-Te)+(Se+3.4)*Te,mo:1.78*(1-Te)+1.45*Te})}let ie=a+6*l,fe=(ge,Z)=>{let we=A((ie-ge)/(10*l));return[Math.sin(ge*.62/l+Z)*1.25*we*l,Math.cos(ge*.62/l+Z)*.7*we*l]},ue=(ge,Z,we,Te=0,Ve=44)=>{let Se=new zt(ge),_t=[],Fe=[],ze=[];for(let le=0;le<=Ve;le++){let be=le/Ve,xe=Se.getPoint(be),[Ce,Ie]=fe(xe.y,we),_e=Z*l*Math.min(1,.45+be*3)*(1-.6*Math.pow(be,2.2)),ye=xe.x+Ce,Le=xe.z+Ie;_t.push(ye-_e,xe.y,Le-.45,ye,xe.y,Le+.45,ye+_e,xe.y,Le-.45),Fe.push(Te,1-be,Te+.12,1-be,Te+.24,1-be)}for(let le=0;le<Ve;le++)for(let be=0;be<2;be++){let xe=le*3+be,Ce=xe+3;ze.push(xe,Ce,xe+1,Ce,Ce+1,xe+1)}let q=new ut;q.setAttribute("position",new We(_t,3)),q.setAttribute("uv",new We(Fe,2)),q.setIndex(ze),q.computeVertexNormals();let O=E();Vt(O,q,w),L("Neck",O)};y.wrapS=Fn;for(let ge=0;ge<4;ge++)for(let Z=1;Z<B;Z++)ne[Z].z=(ne[Z-1].z+2*ne[Z].z+ne[Z+1].z)/4,ne[Z].d=(ne[Z-1].d+2*ne[Z].d+ne[Z+1].d)/4;for(let[ge,Z]of[[0,.95],[-.5,.82]]){let we=[],Te=[],Ve=[];for(let Fe=0;Fe<=B;Fe++){let ze=ne[Fe],q=Fe/B;for(let O=0;O<=W;O++){let le=O/W,be=(le-.5)*2*ze.mo,[xe,Ce]=fe(ze.y,Math.floor(le*7)*1.3);we.push(Math.sin(be)*ze.w*Z*(1+.12*A((q-.5)*3))+xe*.6,ze.y,ze.z-Math.cos(be)*ze.d+ge*Math.min(1,Fe/5)-Math.abs(Ce)*.7),Te.push(le*1.4+ge,1-q)}}for(let Fe=0;Fe<B;Fe++)for(let ze=0;ze<W;ze++){let q=Fe*(W+1)+ze,O=q+W+1;Ve.push(q,O,q+1,O,O+1,q+1)}let Se=new ut;Se.setAttribute("position",new We(we,3)),Se.setAttribute("uv",new We(Te,2)),Se.setIndex(Ve),Se.computeVertexNormals();let _t=E();Vt(_t,Se,w),L("Neck",_t)}}if(t.gia&&r("MUpperLip")){let R=ci(15131354,.8,{emissive:3815476}),S=o("MUpperLip"),y=o("MBottomLip"),w=E();for(let P of[-1,1])for(let k=0;k<7;k++)Vt(w,ur([$e(P*.2,S.y+.7-k*.07,S.z+1.1),$e(P*(2+k*.12),S.y+.2-k*.12,S.z+.7),$e(P*(3+k*.14),y.y-1.2-k*.3,S.z-.3)],.09,12,4),R);for(let P=-10;P<=10;P++)for(let k=0;k<2;k++){let z=P*.22,G=8.5-Math.abs(P)*.45+k;Vt(w,ur([$e(z,y.y-1.7-k*.3,y.z-.2-Math.abs(P)*.12-k*.3),$e(z*.95,y.y-2-G*.45,y.z+.7-Math.abs(P)*.1),$e(z*.4+Math.sin(P*2)*.3,y.y-2-G,y.z-.3)],.1,10,4),R)}L("Head",w)}e.traverse(R=>{R.isMesh&&(R.frustumCulled=!1,R.castShadow=!1,R.receiveShadow=!1)});for(let R of oe)for(let S of R.children)S.userData.goc=S.geometry.attributes.position.array.slice(),S.userData.doi=S.userData.goc.slice();return{ta:oe,X:r,eoY:I,hongY:c,cz:ee,dai:Q,tiLe:l,z0:[X.max.z-ee+.3,F.max.z-ee+1.3],z1:[ee-X.min.z+.3,ee-F.min.z+1.3],nu:t.nu}}function Mm(i){let e=ym[i]||ym.nam,t=new Ye,n=e.co||1,s=.01*n,r=document.createElement("canvas");r.width=r.height=128;let o=r.getContext("2d"),a=o.createRadialGradient(64,64,6,64,64,62);a.addColorStop(0,"rgba(0,0,0,.6)"),a.addColorStop(.5,"rgba(0,0,0,.3)"),a.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=a,o.fillRect(0,0,128,128);let c=Vt(t,new Bt(.85,.85),new Qt({map:new on(r),transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.012;let l=new Ye;l.visible=!1,t.add(l);for(let S of[-1,0,1])Vt(l,new Ft(.0028,.0028,.34,6),ci(9067042,.8)).position.set(S*.012,.13,0),Vt(l,new Ft(.003,.0028,.06,6),ci(11017236,.7)).position.set(S*.012,-.02,0),Vt(l,new nt(.0055,8,6),new Qt({color:16742946})).position.set(S*.012,.302,0);let h=Array.from({length:14},(S,y)=>{let w=Vt(l,new nt(.009,8,6),new Qt({color:15262426,transparent:!0,depthWrite:!1}));return w.userData.p=y/14,w}),u=null,f=null,d=null,p=null,_=0,m=null,g=0,C=0,U=0,L=0,E=null,b=0,x=new Map;t.userData.cao=e.cao,new Ah().load("assets/tho/nguoi/"+i+".glb?v=5",S=>{let y=S.scene;y.scale.setScalar(.01);let w=new Ye;w.add(y),new Ye().add(w),y.scale.setScalar(1);let k=HM(y,y,e);y.scale.setScalar(s),y.updateMatrixWorld(!0);for(let G of k.ta)G.removeFromParent(),t.add(G),G.scale.setScalar(s);if(e.dauTo&&k.X("Head").scale.set(.95,1.03,1.07).multiplyScalar(e.dauTo),e.chan){y.updateMatrixWorld(!0);let G=k.X("L_Foot").getWorldPosition($e()).y;for(let T of["L","R"])k.X(T+"_Thigh").scale.set(e.chan,1.1,1.1),k.X(T+"_UpperArm").scale.set(e.tay,1.1,1.1);y.updateMatrixWorld(!0),k.ha=G-k.X("L_Foot").getWorldPosition($e()).y}t.add(y),u=k,u.o=y,u.o.position.y=u.ha||0,t.updateMatrixWorld(!0);let z=u.X("Spine").getWorldPosition($e());t.worldToLocal(z),u.eo0=u.X("Spine").worldToLocal(t.localToWorld($e(z.x,u.eoY*s,u.cz*s))),u.ha=u.ha||0,u.o.position.y=u.ha,u.hong0=u.hongY*s+u.ha;for(let G of S.animations)for(let T of G.tracks)if(T.name==="Bip01.position"){let N=T.times.length,v=[0,1,2].map(M=>T.values[(N-1)*3+M]-T.values[M]);for(let M=0;M<N;M++)for(let A=0;A<3;A++)T.values[M*3+A]-=v[A]*(T.times[M]-T.times[0])/(T.times[N-1]-T.times[0]||1)}f=new ba(y),d=f.clipAction(S.animations.find(G=>G.name==="di")),p=f.clipAction(S.animations.find(G=>G.name==="dung")),p.setLoop(nh),d.play(),p.play(),d.setEffectiveWeight(0),t.userData.san=!0,t.userData.tick(.001,0)},void 0,S=>console.warn("Kh\xF4ng n\u1EA1p \u0111\u01B0\u1EE3c nh\xE2n v\u1EADt",S));let I=$e(),X=$e(),F=new Tt,Q=new Tt,ee=new Tt,j=S=>{x.has(S)||x.set(S,S.quaternion.clone())};function te(S,y,w){j(S),S.getWorldQuaternion(Q),S.parent.getWorldQuaternion(ee),Q.premultiply(new Tt().slerp(y,w)),S.quaternion.copy(ee.invert().multiply(Q)),S.updateWorldMatrix(!1,!0)}function ae(S,y,w,P){S.getWorldPosition(I),y.getWorldPosition(X),X.sub(I).normalize(),te(S,F.setFromUnitVectors(X,w).clone(),P)}function oe(S,y,w,P){let k=S>0?"L":"R",z=u.X(k+"_UpperArm"),G=u.X(k+"_Forearm"),T=u.X(k+"_Hand"),N=z.getWorldPosition($e()),v=G.getWorldPosition($e()),M=T.getWorldPosition($e()),A=N.distanceTo(v),B=v.distanceTo(M),W=y.clone().sub(N),ne=Math.min(W.length(),A+B-.003);W.normalize();let ie=Math.acos(Math.max(-1,Math.min(1,(A*A+ne*ne-B*B)/(2*A*ne)))),fe=$e(S*.75,-.75,-.25).applyQuaternion(P),ue=fe.sub(W.clone().multiplyScalar(fe.dot(W))).normalize(),ge=W.clone().multiplyScalar(Math.cos(ie)).addScaledVector(ue,Math.sin(ie));ae(z,G,ge,w);let Z=G.getWorldPosition($e());ae(G,T,N.clone().addScaledVector(W,ne).sub(Z).normalize(),w);let we=u.X(k+"_Finger2"),Te=u.X(k+"_Finger1"),Ve=u.X(k+"_Finger4");if(!we||!Te||!Ve)return;let Se=$e(-S*.08,.93,.34).applyQuaternion(P).normalize();ae(T,we,Se,w);let _t=T.getWorldPosition($e()),Fe=Te.getWorldPosition($e()).sub(_t).cross(Ve.getWorldPosition($e()).sub(_t)).multiplyScalar(-S).normalize(),ze=$e(-S,0,0).applyQuaternion(P);Fe.addScaledVector(Se,-Fe.dot(Se)).normalize(),ze.addScaledVector(Se,-ze.dot(Se)).normalize(),te(T,F.setFromUnitVectors(Fe,ze).clone(),w)}let re=20,he=[new Float32Array(re+1),new Float32Array(re+1)],Y=S=>t.worldToLocal(u.X(S).getWorldPosition($e()));function K(S,y){let w=u.tiLe,P=Y("Pelvis"),k=t.worldToLocal(u.X("Spine").localToWorld(u.eo0.clone())),z=$e(P.x,P.y+(u.eoY-u.hongY)*s,P.z+u.cz*s),G=k.sub(z).divideScalar(s),T=["L","R"].map(v=>["Thigh","Calf","Foot"].map(M=>Y(v+"_"+M).sub(z).divideScalar(s))),N=b>.5;u.ta.forEach((v,M)=>{let A=M===1,B=A?-1:1,W=A?u.z1:u.z0;v.position.copy(z),v.rotation.set(0,0,0);let ne=we=>{let Te=we*u.dai,Ve=Math.min(1,Te/(16*w));return W[0]+(W[1]-W[0])*Ve+we*2.5},ie=new Float32Array(re+1);for(let we=1;we<=re;we++){let Te=we/re,Ve=-Te*u.dai,Se=-1e9;for(let[_t,Fe,ze]of T)for(let[q,O,le,be]of[[_t,Fe,10.4,7.8],[Fe,ze,7.8,u.nu?9.6:9.4]]){let xe=Math.max(q.y,O.y)+3,Ce=Math.min(q.y,O.y)-1;if(Ve>xe||Ve<Ce)continue;let Ie=Math.max(0,Math.min(1,(Ve-q.y)/(O.y-q.y||.001)));Se=Math.max(Se,B*(q.z+(O.z-q.z)*Ie)+(le+(be-le)*Ie)*w)}ie[we]=Math.min(20*w,Math.max(0,Se+3.6-ne(Te)))}for(let we=2;we<=re;we++)ie[we]=Math.max(ie[we],ie[we-1]);for(let we=re;we>0;we--)if(ie[we]>0)for(let Te=we-1;Te>0;Te--)ie[Te]=Math.max(ie[Te],ie[we]*Te/we);let fe=he[M];for(let we=0;we<=re;we++)fe[we]+=(ie[we]-fe[we])*Math.min(1,S*(ie[we]>fe[we]?40:7));let ue=null;if(N){let we=T[0][1].clone().add(T[1][1]).multiplyScalar(.5),Te=T[0][0].clone().add(T[1][0]).multiplyScalar(.5);ue=A?[[0,-W[0]],[Te.y-4*w,-11*w],[Te.y-10*w,-14.5*w],[Te.y-50*w,-15*w]]:[[0,W[0]],[Te.y+9.6*w,Te.z+7*w],[we.y+9*w,we.z+3*w],[we.y+3*w,we.z+9*w],[we.y-40*w,we.z+9.5*w]]}let ge=we=>{for(let Te=1;Te<ue.length;Te++){let[Ve,Se]=ue[Te-1],[_t,Fe]=ue[Te],ze=Math.hypot(_t-Ve,Fe-Se);if(we<=ze||Te===ue.length-1){let q=we/(ze||1);return[Ve+(_t-Ve)*q,Se+(Fe-Se)*q]}we-=ze}},Z=Math.min(1,y)*1.1;for(let we of v.children){let Te=we.userData.goc,Ve=we.geometry.attributes.position;for(let Se=0;Se<Ve.count;Se++){let _t=Te[Se*3],Fe=Te[Se*3+1],ze=Te[Se*3+2],q=Math.max(0,Math.min(1,-Fe/u.dai)),O=q*re,le=Math.min(re-1,O|0),be=O-le,xe=Math.max(0,1-q*2.6);if(ue){let[_e,ye]=ge(-Fe);Ve.setXYZ(Se,_t*(.96-q*.16),_e+G.y*xe,ye+(ze-B*ne(q))*.25+G.z*xe);continue}let Ce=Math.min(1,B*ze/Math.max(1,ne(q))*1.25),Ie=(fe[le]+(fe[le+1]-fe[le])*be)*Math.max(.6,Ce);Ve.setXYZ(Se,_t+G.x*xe,Fe+G.y*xe,ze+B*Ie+G.z*xe+Math.sin(L*7+_t*.22+M*2)*Z*q*q)}Ve.needsUpdate=!0,we.material===v.children[0].material&&we.geometry.computeVertexNormals()}})}let D=(S,y,w)=>{let P=Math.max(0,Math.min(1,(w-S)/(y-S)));return P*P*(3-2*P)};t.userData.lam=S=>{m=S,g=0},t.userData.ngoi=S=>{E=S,S&&(m=null,L=0)};let H=new Ye;H.visible=!1,t.add(H);{let S=ci(16052712,.25),y=ci(2379916,.3);Vt(H,new Ft(.032,.02,.042,18,1,!0),S),Vt(H,new vn(.029,18),ci(9071134,.2)).rotation.x=-Math.PI/2,H.children[1].position.y=.012;let w=Vt(H,new xt(.0315,.0016,6,24),y);w.rotation.x=Math.PI/2,w.position.y=.019}function J(S,y,w,P){let k=S>0?"L":"R",z=u.X(k+"_UpperArm"),G=u.X(k+"_Forearm"),T=u.X(k+"_Hand"),N=z.getWorldPosition($e()),v=G.getWorldPosition($e()),M=T.getWorldPosition($e()),A=N.distanceTo(v),B=v.distanceTo(M),W=y.clone().sub(N),ne=Math.min(W.length(),A+B-.003);W.normalize();let ie=Math.acos(Math.max(-1,Math.min(1,(A*A+ne*ne-B*B)/(2*A*ne)))),fe=$e(S*.7,-.6,-.4).applyQuaternion(P),ue=fe.sub(W.clone().multiplyScalar(fe.dot(W))).normalize();ae(z,G,W.clone().multiplyScalar(Math.cos(ie)).addScaledVector(ue,Math.sin(ie)),w);let ge=G.getWorldPosition($e());ae(G,T,N.clone().addScaledVector(W,ne).sub(ge).normalize(),w)}function R(S,y){if(b+=((E?1:0)-b)*Math.min(1,S*7),b<.01){b=0,u.o.position.y=u.ha,H.visible=!1,c.visible=!0;return}let w=b,P=E?E.cao:u.cao0,k=u.tiLe*n;u.cao0=P,u.o.position.y=u.ha+(P+.095*k-u.hong0)*w,t.updateMatrixWorld(!0);let z=$e(0,0,1).applyQuaternion(y);for(let[v,M]of[["L",1],["R",-1]]){let A=u.X(v+"_Thigh"),B=u.X(v+"_Calf"),W=u.X(v+"_Foot"),ne=u.X(v+"_Toe0");ae(A,B,$e(M*.1,-.06,1).normalize().applyQuaternion(y),w),ae(B,W,$e(M*.02,-1,E&&E.kieu==="nghi"?.22:.04).normalize().applyQuaternion(y),w),ne&&ae(W,ne,$e(M*.06,-.45,.9).normalize().applyQuaternion(y),w)}let G=E&&E.kieu==="nghi",T=$e(1,0,0).applyQuaternion(y);if(G)for(let[v,M]of[["Spine",-.07],["Spine1",-.05],["Head",-.04]])te(u.X(v),F.setFromAxisAngle(T,M+Math.sin(L*.7)*.01).clone(),w);let N=0;if(E&&!G){let v=L%7;N=D(1.2,2.3,v)*(1-D(3.6,4.8,v))}for(let[v,M]of[["L",1],["R",-1]]){let A=u.X(v+"_Thigh").getWorldPosition($e()).lerp(u.X(v+"_Calf").getWorldPosition($e()),G?.72:.62);if(A.y+=.1*k,!G&&M<0){let B=u.X("Spine2").getWorldPosition($e()),W=u.X("Head").getWorldPosition($e()).addScaledVector(z,.2*k);W.y-=.04*k,W.addScaledVector(T,-.03);let ne=B.addScaledVector(z,.24*k).addScaledVector(T,-.1*k);ne.y-=.14*k,J(M,ne.lerp(W,N),w,y)}else J(M,A,w,y)}if(N>.3&&te(u.X("Head"),F.setFromAxisAngle(T,-.12*N).clone(),w),H.visible=!!E&&!G&&w>.7,H.visible){let v=u.X("R_Hand").getWorldPosition($e()),M=u.X("R_Finger2");M&&v.lerp(M.getWorldPosition($e()),.8),v.y+=.012,H.position.copy(t.worldToLocal(v))}c.visible=w<.5}return t.userData.tick=(S,y)=>{if(L+=S,!f)return;_+=(Math.min(1,y/1)-_)*Math.min(1,S*9),_>.2&&(m=null);for(let[T,N]of x)T.quaternion.copy(N);x.clear(),d.setEffectiveWeight(_),p.setEffectiveWeight(1-_),d.setEffectiveTimeScale(Math.max(.6,y/(1.35*n))),f.update(S),t.updateMatrixWorld(!0),R(S,t.getWorldQuaternion(new Tt));let w=0,P=0,k=0;if(m&&!b){g+=S;let T=m==="chap"?1e9:m==="vai"?6.4:8.6,N=m==="huong"?2.4:.8;if(w=D(0,.8,g)*(1-D(T-.8,T,g)),m==="huong"&&(k=D(.8,1.9,g)*(1-D(T-1.4,T-.6,g))),m!=="chap")for(let v=0;v<3;v++){let M=N+v*1.7;P=Math.max(P,D(M,M+.7,g)*(1-D(M+.9,M+1.55,g)))}g>T&&(m=null)}C+=(w-C)*Math.min(1,S*12),U+=(P-U)*Math.min(1,S*12);let z=t.getWorldQuaternion(new Tt),G=$e(1,0,0).applyQuaternion(z);if(U>.002)for(let[T,N]of[["Spine",.26],["Spine1",.22],["Spine2",.12],["Neck",.14]])te(u.X(T),F.setFromAxisAngle(G,N*U).clone(),1);if(l.visible=m==="huong"&&C>.6,C>.01){let T=e.cao/1.68,N=z.clone().premultiply(new Tt().setFromAxisAngle(G,U*.55)),v=u.X("Spine2").getWorldPosition($e()),M=$e(0,-.02+k*.21,.25+k*.04).multiplyScalar(T).applyQuaternion(N).add(v);for(let A of[1,-1])oe(A,$e(A*(m==="huong"?.032:.02)*T,-.035*T,-.01).applyQuaternion(N).add(M),C,N);l.position.copy(t.worldToLocal(M.clone())),l.position.y+=.02,l.position.z+=.005;for(let A of h){let B=(A.userData.p+L*.28)%1;A.position.set(Math.sin(B*9+A.userData.p*20)*.018*B,.31+B*.32,Math.cos(B*7)*.012*B),A.scale.setScalar(.5+B*1.8),A.material.opacity=(1-B)*.28}}K(S,y)},t}var fr=.26,ja=(i,e,t)=>Math.max(e,Math.min(t,i));function dr(i,e){let t=Math.abs(i),n=(s,r,o)=>t<=s||Math.abs(t-r)<=o;return t<=9.9&&e>=-3.1&&e<=6.5?.67:t<=8.5&&e>=-11.6&&e<=-4.7?1.22:t<=7.1&&e>=-20.7&&e<=-13.3?1.77:e>6.5&&e<8.1?n(1.5,3.68,1.1)?.67*(8.1-e)/1.6:0:t>6.2&&t<=7.6&&e>-4.7&&e<-3.1?.67*(7.6-t)/1.4:t>6.2&&t<=8.4&&e>-13.3&&e<-11.6?1.22*(8.4-t)/2.2:t<=6.2&&e>-4.7&&e<-3.1?n(1.3,3.5,1)?.67+.55*ja((-3.3-e)/1.4,0,1):.67:t<=6.2&&e>-13.3&&e<-11.6?n(1.3,3.5,1)?1.22+.55*ja((-11.7-e)/1.6,0,1):1.22:0}var Vi=32.7,Ch=7.5,Ph=[];for(let[i,e]of[[-8.2,17.2],[8.4,18.2]])for(let t=0;t<4;t++){let n=t*1.571+.6,s=i+Math.cos(n)*1.08,r=e+Math.sin(n)*1.08;Ph.push({x:s,z:r,mat:Math.atan2(i-s,e-r),cao:.44,kieu:"tra"})}for(let[i,e]of[[-7.4,12],[7.2,12.4]])for(let t of[-1,1])Ph.push({x:i+.15,z:e+t*.42,mat:t>0?0:Math.PI,cao:.54,kieu:"nghi"});for(let i of[-1,1])Ph.push({x:i*6.25,z:3,mat:-i*Math.PI/2,cao:.63,kieu:"tra",quay:-i*.75});var Cs=[],Sm=[],Qa=[],ec=(i,e,t,n)=>Cs.push([i,e,t,n]),Nn=(i,e,t,n)=>ec(i-t/2,i+t/2,e-n/2,e+n/2),bt=(i,e,t)=>Sm.push([i,e,t]);for(let i of[{z:1.6,hw:9.2,hd:4.2,bays:5,mo:[1,2,3]},{z:-8.2,hw:7.8,hd:2.8,bays:5,mo:[1,2,3]},{z:-17,hw:6.4,hd:3,bays:3,mo:[0,1,2],kin:!0}]){let e=i.hw*2/i.bays,t=i.z+i.hd-1.1;for(let n=0;n<=i.bays;n++)for(let s of[i.z+i.hd,t,i.z-i.hd,...i.hd>3?[i.z-.2]:[]])bt(-i.hw+n*e,s,.22);for(let n=0;n<i.bays;n++)i.mo.includes(n)||(ec(-i.hw+n*e,-i.hw+(n+1)*e,t-.08,t+.08),Qa.push(Cs[Cs.length-1]));for(let n of[-1,1])Nn(n*(i.hw+.48),i.z,.34,i.hd*2+.5),Qa.push(Cs[Cs.length-1]);i.kin&&(ec(-i.hw-.6,i.hw+.6,i.z-i.hd-.65,i.z-i.hd-.3),Qa.push(Cs[Cs.length-1]))}ec(-13,-1.75,29.2,29.8);ec(1.75,13,29.2,29.8);bt(-2.25,29.5,.6);bt(2.25,29.5,.6);Qa.push([-13,-1.75,29.2,29.8],[1.75,13,29.2,29.8],[-2.2,2.2,16.15,17.05]);for(let i of[-1,1])bt(i*5,20.4,.35),bt(i*5,25.4,.35),bt(i*11,22.8,.25),bt(i*11.5,27,.25);if(Ka)for(let i of[-1,1])bt(i*2.7,9.1,.42),bt(i*5.6,9.3,.38),bt(i*2.7,4.6,.36),bt(i*3.4,27.6,.46),bt(i*5,27.8,.4);bt(0,11.2,1.3);Nn(0,16.6,4.4,.9);bt(-9.2,13.5,1);bt(9.6,9.5,1);bt(-10,10,.35);bt(8.6,15,.35);for(let i of[-1,1]){bt(i*5,9,.35),bt(i*5,14.2,.35);for(let e of[5.6,7.4,9.2])bt(i*e,7.6,.42);bt(i*11.3,7,.25),bt(i*10.6,12,.25),bt(i*11.6,17.5,.25)}bt(-8.2,17.2,1.35);bt(8.4,18.2,1.35);Nn(-7.4,12,2.2,1.2);Nn(7.2,12.4,2.2,1.2);Nn(0,-.6,2.8,.9);Nn(0,.62,2.35,.75);Nn(0,-7.55,2.35,.75);for(let i of[-1,1])bt(i*1.85,-.5,.4),bt(i*2.15,-2.15,.2),bt(i*2.65,-2.15,.2),bt(i*6.7,-1.45,.75),bt(i*4.95,-1.8,.65),Nn(i*8.72,1.7,.4,3.6),Nn(i*7.2,3,2.3,1.7),Nn(i*7.2,.15,2,1.1),Nn(i*6.2,-9.25,2,1.1),bt(i*5.06,-9.03,.2),bt(i*7.34,-9.03,.2),bt(i*6.06,.42,.2),bt(i*8.34,.42,.2),bt(i*1.28,-18.55,.2),bt(i*5.7,-18.8,.2),Nn(i*1.85,-18.8,.7,.55),Nn(i*4.6,-19.05,1.8,.9),bt(i*1.85,-8.8,.45),Nn(i*3.05,-19,.95,.65);Nn(0,-9.05,3.6,1.35);Nn(0,-19.05,2.3,1.5);var WM=(i,e)=>i<-12.8||i>12.8||e<-23.2||Qa.some(([t,n,s,r])=>i>t-.15&&i<n+.15&&e>s-.15&&e<r+.15);function XM(i,e){if(i<-12.6||i>12.6||e<-23||e>43||e>Vi-fr&&Math.hypot(i,e-Vi)<Ch+fr)return!0;for(let[t,n,s,r]of Cs)if(i>t-fr&&i<n+fr&&e>s-fr&&e<r+fr)return!0;for(let[t,n,s]of Sm)if((i-t)**2+(e-n)**2<(s+fr)**2)return!0;return!1}function qM(i,e,t){let n=Math.ceil(Math.hypot(e,t)/.08)||1;for(let s=0;s<n;s++)for(let[r,o]of[[e/n,0],[0,t/n]]){let a=i.x+r,c=i.z+o;!XM(a,c)&&Math.abs(dr(a,c)-dr(i.x,i.z))<=.2&&(i.x=a,i.z=c)}}var YM={thanlinh:[-5.4,2],thodia:[5.4,2],anhhung:[-4.4,-7.5],thanhtuong:[-4.4,-7.5],le_tien:[0,2.4],le_trung:[0,-6.2],le_hau:[0,-16.6],bacho:[4.4,-7.5],chieumuc:[3,-15.6],maigo:[0,2.8],luhuong:[0,14.2],san:[0,14.2],tienduong:[3.68,9.5],tdtrong:[0,2.6],chiengtrong:[3.4,.6],trongchuong:[-3.4,.6],phan:[4.4,3.6],banda:[-5.6,17],trungduong:[0,-6.2],haucung:[0,-15.4]};function Tm({C:i,box:e,S:t,onHuong:n,onCa:s}){let r=document.getElementById("gan"),o=null,a=null,c=document.getElementById("joy"),l=c.firstElementChild,h={x:0,z:31.6},u=!1,f=0,d=0,p=0,_=0,m=0,g=null,C=null,U=0,L=0,E="nam",b=null,x=Math.PI,I=!0,X=null,F=0,Q={},ee={x:0,y:0,z:0};try{E=localStorage.getItem("nt.nv")||"nam"}catch{}function j(D){E=D;try{localStorage.setItem("nt.nv",D)}catch{}return b&&(b.visible=!1),b=Q[D]||(Q[D]=Mm(D)),b.parent||t.add(b),a&&Y(),b.visible=u,b.rotation.y=x,b.position.set(h.x,p,h.z),b.userData.lam(null),F=0,E}let te={};addEventListener("keydown",D=>{u&&/^(Arrow|Key[WASD])/.test(D.code)&&(te[D.code]=1,D.preventDefault())}),addEventListener("keyup",D=>te[D.code]=0),addEventListener("blur",()=>{for(let D in te)te[D]=0});function ae(D){let H=c.getBoundingClientRect(),J=H.width/2,R=(D.clientX-H.left-J)/J,S=(D.clientY-H.top-J)/J,y=Math.hypot(R,S);y>1&&(R/=y,S/=y),_=R,m=S,l.style.transform="translate("+R*J*.6+"px,"+S*J*.6+"px)"}let oe=()=>{g=null,_=m=0,l.style.transform=""};c.addEventListener("pointerdown",D=>{g=D.pointerId,c.setPointerCapture(g),ae(D)}),c.addEventListener("pointermove",D=>{D.pointerId===g&&ae(D)}),c.addEventListener("pointerup",oe),c.addEventListener("pointercancel",oe),e.addEventListener("pointerdown",D=>{u&&C===null&&(C=D.pointerId,U=D.clientX,L=D.clientY)}),e.addEventListener("pointermove",D=>{!u||D.pointerId!==C||(f+=(D.clientX-U)*.006,d=ja(d+(D.clientY-L)*.004,-.32,.7),U=D.clientX,L=D.clientY)});let re=D=>{D.pointerId===C&&(C=null)};e.addEventListener("pointerup",re),e.addEventListener("pointercancel",re);let he=()=>Math.abs(h.x)>4?null:h.z>0&&h.z<5.5?"tien":h.z>-8&&h.z<-3.5?"trung":h.z>-18.6&&h.z<-13.5?"hau":null;function Y(){a&&(h.x=a.truoc[0],h.z=a.truoc[1],a=null,b&&b.userData.ngoi(null))}function K(){if(a)return{kieu:"dung",chu:"\u2B06 \u0110\u1EE9ng d\u1EADy"};let D=null,H=1.25;for(let R of Ph){let S=Math.hypot(R.x-h.x,R.z-h.z);S<H&&Math.abs(dr(R.x,R.z)-dr(h.x,h.z))<.2&&(H=S,D=R)}return D?{kieu:D.kieu,ghe:D,chu:D.kieu==="tra"?"\u{1F375} Ng\u1ED3i u\u1ED1ng tr\xE0":"\u{1F6CF} Ng\u1ED3i ngh\u1EC9"}:(h.z>=Vi?Math.hypot(h.x,h.z-Vi)-Ch:Math.abs(h.x)<=Ch?Vi-h.z:9)<1.4?{kieu:"ca",chu:"\u{1F41F} Cho c\xE1 \u0103n"}:null}return r&&(r.onclick=()=>{let D=o;if(!D||!u||!b)return;if(D.kieu==="dung")return Y();if(D.kieu==="ca"){let J,R;if(h.z<Vi)J=ja(h.x,-5.5,5.5),R=Vi+1.3;else{let S=Math.atan2(h.z-Vi,h.x),y=Ch-1.4;J=Math.cos(S)*y,R=Math.max(Vi+1,Vi+Math.sin(S)*y)}x=Math.atan2(J-h.x,R-h.z),b.rotation.y=x,f=Math.atan2(h.x-J,h.z-R)+.35,d=.18,b.userData.lam(null),s&&s(b.position.clone().add({x:Math.sin(x)*.35,y:b.userData.cao*.6,z:Math.cos(x)*.35}),J,R);return}let H=D.ghe;a={c:H,truoc:[h.x,h.z]},h.x=H.x,h.z=H.z,x=H.mat,b.rotation.y=x,f=x+(H.quay||.75),d=.05,F=0,b.userData.ngoi({kieu:H.kieu,cao:H.cao})}),{get on(){return u},get loai(){return E},chon:j,lam(D){!u||!b||(Y(),x=Math.atan2(-Math.sin(f),-Math.cos(f)),b.userData.lam(D),F=D==="huong"&&he()?7.6:0)},pos:h,set(D,H){D||Y(),o=null,r&&(r.hidden=!0),u=D,c.hidden=!D,document.body.classList.toggle("walk",D),oe(),C=null;for(let J in te)te[J]=0;if(D){let J=YM[H]||[0,31.6];h.x=J[0],h.z=J[1],f=d=0,x=Math.PI,p=dr(h.x,h.z),I=!0,j(E)}else b&&(b.visible=!1);i.fov=D?i.aspect<1?66:52:i.aspect<1?58:42,i.updateProjectionMatrix()},tick(D){let H=-m+(te.KeyW||te.ArrowUp?1:0)-(te.KeyS||te.ArrowDown?1:0),J=_+(te.KeyD?1:0)-(te.KeyA?1:0);f+=((te.ArrowLeft?1:0)-(te.ArrowRight?1:0))*D*1.8;let R=-Math.sin(f),S=-Math.cos(f),y=1.8*D,w=h.x,P=h.z;(H||J)&&a&&Y(),(H||J)&&qM(h,(R*H-S*J)*y,(S*H+R*J)*y);let k=h.x-w,z=h.z-P,G=D>0?Math.hypot(k,z)/D:0;(H||J)&&(x=Math.atan2(R*H-S*J,S*H+R*J),F=0),p+=(dr(h.x,h.z)-p)*Math.min(1,D*10),b.position.set(h.x,p,h.z);let T=x-b.rotation.y;T=Math.atan2(Math.sin(T),Math.cos(T)),b.rotation.y+=T*Math.min(1,D*12),b.userData.tick(D,a?0:G);let N=K();if(r&&(N&&N.chu)!==(o&&o.chu)&&(r.hidden=!N,N&&(r.textContent=N.chu)),o=N,F>0&&(F-=D)<=0){let ge=he();ge&&n&&n(ge)}let v=b.userData.cao,M=p+(a?a.c.cao+v*.3:v*.86),A=ja(.3+d,-.1,.95),B=a?2.5:3.3,W=B*Math.cos(A);for(let ge=.2;ge<=W;ge+=.15)if(WM(h.x-R*ge,h.z-S*ge)){W=Math.max(.35,ge-.25);break}let ne=h.x-R*W,ie=h.z-S*W,fe=Math.max(dr(ne,ie)+.35,M+Math.sin(A)*B),ue=I?1:Math.min(1,D*12);ee.x+=(ne-ee.x)*ue,ee.y+=(fe-ee.y)*ue,ee.z+=(ie-ee.z)*ue,I=!1,i.position.set(ee.x,ee.y,ee.z),i.lookAt(h.x+R*1.1,M-.2,h.z+S*1.1),b.visible=Math.hypot(ee.x-h.x,ee.z-h.z)>.55}}}function bm({S:i,inst:e,V3:t,Z:n,Rr:s}){let o=new ot(new vn(s,48,Math.PI,Math.PI),new Rt({color:1058335,roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,n),i.add(o);let a=new ot(new vn(s,48,Math.PI,Math.PI),new Rt({color:4158054,roughness:.04,metalness:.55,transparent:!0,opacity:.34,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,.24,n),a.renderOrder=2,i.add(a);let c=(v,M,A)=>{let B=document.createElement("canvas");B.width=v,B.height=M,A(B.getContext("2d"),v,M);let W=new on(B);return W.colorSpace=Ct,W},l=c(256,256,v=>{let M=v.createRadialGradient(128,128,4,128,128,128);M.addColorStop(0,"#a9c46a"),M.addColorStop(.2,"#5d8a35"),M.addColorStop(.85,"#35601f"),M.addColorStop(1,"#6e8a34"),v.fillStyle=M,v.fillRect(0,0,256,256),v.strokeStyle="rgba(205,225,140,.5)";for(let A=0;A<19;A++){let B=A*.331;v.lineWidth=2,v.beginPath(),v.moveTo(128,128),v.quadraticCurveTo(128+Math.cos(B+.08)*70,128+Math.sin(B+.08)*70,128+Math.cos(B)*122,128+Math.sin(B)*122),v.stroke()}}),h=c(64,128,v=>{let M=v.createLinearGradient(0,128,0,0);M.addColorStop(0,"#fff7e8"),M.addColorStop(.5,"#fbe3ea"),M.addColorStop(1,"#e4558a"),v.fillStyle=M,v.fillRect(0,0,64,128),v.strokeStyle="rgba(190,50,100,.28)";for(let A=8;A<64;A+=8)v.beginPath(),v.moveTo(32,128),v.quadraticCurveTo(A,70,32+(A-32)*.3,0),v.stroke()}),u=new $r(.02,.5,40,6),f=u.attributes.position;for(let v=0;v<f.count;v++){let M=f.getX(v),A=f.getY(v),B=Math.hypot(M,A)/.5,W=Math.atan2(A,M);f.setXYZ(v,M,B*B*.13+Math.sin(W*7)*.025*B*B*B,A)}u.computeVertexNormals();let d=new vn(.34,30,.22,Math.PI*2-.44).rotateX(-Math.PI/2),p=(v,M,A)=>{let B=new Bt(1,v,6,8).translate(0,v/2,0),W=B.attributes.position;for(let ne=0;ne<W.count;ne++){let ie=W.getY(ne)/v,fe=W.getX(ne)*2,ue=M*Math.pow(Math.sin(Math.PI*Math.min(.96,.12+ie*.86)),.8)*(1-Math.pow(ie,6));W.setXYZ(ne,fe*ue*.5,W.getY(ne),fe*fe*ue*.38-A*ie*ie*v)}return B.computeVertexNormals(),B},_=v=>new Rt(Object.assign({side:ft,roughness:.55},v)),m=[],g=[],C=[],U=[],L=[],E=[],b=[],x=[],I=new Tt,X=new Kn,F=[[-5.6,1.8],[-4.2,4.3],[-2.9,5.9],[5.5,2],[4.4,4.1],[2.8,6]],Q=(v,M)=>Math.hypot(v,M-n)<s-.6&&M>n+.5;for(let[v,M]of F){for(let A=0;A<11;A++){let B=v+(Ae()-.5)*2.1,W=n+M+(Ae()-.5)*1.7;if(!Q(B,W))continue;let ne=.3+Ae()*.65,ie=.6+Ae()*.55;g.push({p:t(B,.24+ne/2-.05,W),s:[1,ne+.1,1]}),m.push({p:t(B,.24+ne,W),r:[(Ae()-.5)*.3,Ae()*6,(Ae()-.5)*.3],s:[ie,ie,ie]})}for(let A=0;A<3;A++){let B=v+(Ae()-.5)*1.7,W=n+M+(Ae()-.5)*1.4;if(!Q(B,W))continue;let ne=.75+Ae()*.45,ie=t(B,.24+ne,W);if(g.push({p:t(B,.24+ne/2,W),s:[1,ne,1]}),A===2){for(let fe=0;fe<6;fe++)X.set(.16,fe*1.047,0,"YXZ"),x.push({p:ie,q:I.setFromEuler(X).clone(),s:[.8,.85,.8]});continue}for(let[fe,ue,ge]of[[9,1.15,1.05],[8,.72,.98],[7,.34,.8]])for(let Z=0;Z<fe;Z++)X.set(ue+(Ae()-.5)*.12,Z/fe*6.283+ue,0,"YXZ"),U.push({p:ie,q:I.setFromEuler(X).clone(),s:[ge,ge,ge]});E.push({p:t(B,.24+ne+.05,W)});for(let fe=0;fe<14;fe++){let ue=fe*.449;b.push({p:t(B+Math.cos(ue)*.075,.24+ne+.08,W+Math.sin(ue)*.075),r:[Math.sin(ue)*.4,0,-Math.cos(ue)*.4]})}}}for(let v=0;v<56;v++){let M=.12+Ae()*2.9,A=2+Ae()*(s-2.8),B=Math.cos(M)*A,W=n+Math.sin(M)*A;if(!Q(B,W)||Math.abs(B)<2.2&&Ae()<.75)continue;let ne=.5+Ae()*.6;if(C.push({p:t(B,.24+.006+Ae()*.006,W),r:[0,Ae()*6,0],s:[ne,1,ne],c:[5077548,6721335,3958824,8026672][Ae()*4|0]}),v%4===0){let ie=[16777215,11897568,16110396,15759528][v/4%4|0];for(let[fe,ue,ge]of[[11,1.2,1],[9,.75,.85],[6,.35,.65]])for(let Z=0;Z<fe;Z++)X.set(ue,Z/fe*6.283+ue,0,"YXZ"),L.push({p:t(B,.24+.05,W),q:I.setFromEuler(X).clone(),s:[ge,ge,ge],c:ie});b.push({p:t(B,.24+.1,W),s:[2.2,1.6,2.2]})}}e(u,_({map:l}),m,!1),e(new Ft(.016,.022,1,6),_({color:6257973}),g,!1),e(p(.3,.17,.2),_({map:h,emissive:2757144}),U,!1),e(p(.27,.15,.3),_({map:h,emissive:2757144}),x,!1),e(new Ft(.07,.035,.09,14),_({color:13221182}),E,!1),e(new nt(.014,6,5),_({color:16761894,emissive:6964736}),b,!1),e(d,_({roughness:.4}),C,!1),e(p(.19,.075,.12),_({emissive:2236962}),L,!1);let ee=v=>M=>{let A=1;for(;A<v.length-1&&M>v[A][0];)A++;let[B,W]=[v[A-1],v[A]];return B[1]+(W[1]-B[1])*Math.min(1,Math.max(0,(M-B[0])/(W[0]-B[0])))},j=ee([[0,.2],[.03,.3],[.08,.52],[.14,.76],[.2,.92],[.28,1],[.36,.99],[.5,.9],[.65,.72],[.8,.46],[.92,.25],[1,.17]]),te=ee([[0,.2],[.03,.3],[.08,.52],[.15,.78],[.22,.93],[.3,1],[.4,.98],[.55,.86],[.72,.62],[.88,.43],[1,.37]]),ae=v=>{let M=1-Math.min(v/.03,1);return Math.sqrt(1-M*M)},oe=v=>.228*j(v)*ae(v),re=v=>.2*te(v)*ae(v),he=(v,M,A)=>{let B=[],W=[],ne=[];for(let fe=0;fe<=v;fe++)for(let ue=0;ue<=M;ue++){let ge=A(fe/v,ue/M);B.push(ge[0],ge[1],ge[2]),W.push(ge[3]||0,ge[4]||0)}for(let fe=0;fe<v;fe++)for(let ue=0;ue<M;ue++){let ge=fe*(M+1)+ue,Z=ge+M+1;ne.push(ge,Z,ge+1,Z,Z+1,ge+1)}let ie=new ut;return ie.setAttribute("position",new We(B,3)),ie.setAttribute("uv",new We(W,2)),ie.setIndex(ne),ie.computeVertexNormals(),ie},Y={kohaku:["#f1ece1",16249062],tancho:["#f3efe7",16249580],sanke:["#f0eae0",16117219],showa:["#161514",10065036],ogon:["#d2a045",15121775],platinum:["#d9dcdc",15462128],benigoi:["#c9481b",15109212]},K=v=>c(512,256,M=>{let A=(ie,fe)=>ie+Ae()*(fe-ie),B="#c2331a",W="#151312",ne=(ie,fe,ue,ge,Z,we=9)=>{M.fillStyle=ie;for(let Te=0;Te<we;Te++)M.beginPath(),M.ellipse(fe+A(-ge,ge)*.6,ue+A(-Z,Z)*.6,A(ge*.35,ge*.7),A(Z*.35,Z*.7),A(0,3.14),0,7),M.fill()};if(M.fillStyle=Y[v][0],M.fillRect(0,0,512,256),v==="kohaku")for(let ie of[70,190,310,420])ne(B,ie+A(-25,25),128+A(-18,18),A(52,76),A(56,84),12);if(v==="tancho"&&(M.fillStyle=B,M.beginPath(),M.ellipse(58,128,24,30,0,0,7),M.fill()),v==="sanke"){for(let ie of[80,230,380])ne(B,ie+A(-30,30),128+A(-15,15),A(36,55),A(40,62));for(let ie=0;ie<7;ie++)ne(W,A(130,480),128+A(-58,58),A(8,16),A(8,18),4)}if(v==="showa"){for(let ie of[60,200,330,450])ne("#efe9de",ie+A(-25,25),128+A(-45,45),A(26,44),A(26,48),6);for(let ie of[110,260,400])ne(B,ie+A(-25,25),128+A(-30,30),A(28,46),A(30,50),7)}M.strokeStyle="rgba(0,0,0,.14)",M.lineWidth=1.1;for(let ie=0,fe=4;fe<256;fe+=8,ie++)for(let ue=104+ie%2*5.5;ue<518;ue+=11)M.beginPath(),M.arc(ue-3,fe,6.2,-1.25,1.25),M.stroke();M.fillStyle="#0a0808";for(let ie of[95,161])M.beginPath(),M.arc(52,ie,6,0,7),M.fill()}),D=[],H=[],J=["kohaku","tancho","ogon","showa","sanke","kohaku","benigoi","platinum","sanke","ogon","showa","kohaku"].slice(0,He?9:12),R={};J.forEach((v,M)=>{R[v]=R[v]||K(v);let A=new Ye,B=.34+Ae()*.2,W=he(He?22:34,14,(Z,we)=>{let Te=Math.pow(Z,1.3),Ve=(we-.5)*6.2832,Se=Math.cos(Ve)*re(Te);return Se<0&&(Se*=.82),[1-2*Te,Se,Math.sin(Ve)*oe(Te),Te,we]}),ne=new Rt({color:Y[v][1],roughness:.4,side:ft,transparent:!0,opacity:.7}),ie=he(8,6,(Z,we)=>{let Te=we*2-1;return[-.98-.66*Z*(.7+.3*Math.pow(Math.abs(Te),1.4)),Te*(.07+.3*Math.pow(Z,.75))*.25,Te*(.04+.34*Z)]}),fe=[-1,1].map(Z=>he(8,3,(we,Te)=>{let Ve=-.3+we*1.2,Se=.5*(.6+.4*Math.cos(we*Math.PI/2));return[.42-Math.sin(Ve)*Se*Te,-.05-.05*Te,Z*(.18+Math.cos(Ve)*Se*Te)]})),ue=he(10,1,(Z,we)=>{let Te=.3-.74*Z;return[Te,re((1-Te)/2)+.13*Math.sin(Math.PI*Math.pow(Z,.55))*we,0]}),ge=[[W,new Rt({map:R[v],roughness:.32,metalness:v==="ogon"||v==="platinum"?.35:0,emissive:16777215,emissiveMap:R[v],emissiveIntensity:.22})],[ie,ne],[fe[0],ne],[fe[1],ne],[ue,ne]];for(let[Z,we]of ge){let Te=new ot(Z,we);Te.userData.goc=Z.attributes.position.array.slice(),Te.frustumCulled=!1,A.add(Te),H.push(Te)}A.scale.setScalar(B),i.add(A),D.push({g:A,x:-3+Ae()*6,z:n+1.2+Ae()*3.6,a:Ae()*6.28,v:.25+Ae()*.35,f:.5+Ae(),p:Ae()*6,y:.11+Ae()*.05})});let S=Array.from({length:10},()=>{let v=new ot(new $r(.93,1,40).rotateX(-Math.PI/2),new Qt({color:14677228,transparent:!0,opacity:0,depthWrite:!1}));return v.renderOrder=3,i.add(v),H.push(v),{o:v,t:9}});H.push(o,a);let y=1,w=0,P=new Rt({color:12154670,emissive:3809798}),k=new nt(.022,6,5),z=[],G=null;function T(v,M,A){G={x:M,z:A,t:14};for(let B=0;B<26;B++){let W=new ot(k,P),ne=Ae()*6.28,ie=Math.sqrt(Ae())*.55;W.position.copy(v),i.add(W),z.push({o:W,tu:v.clone(),den:t(M+Math.cos(ne)*ie,.24+.012,A+Math.sin(ne)*ie),t:-B*.035,song:5+Ae()*8})}}function N(v,M){for(let A of D){let B=Math.sin(M*.23*A.f+A.p)*.6+Math.sin(M*.6*A.f+A.p*2)*.3,W=A.x+Math.cos(A.a)*.9,ne=A.z-Math.sin(A.a)*.9;if(Math.hypot(W,ne-n)>s-.7||ne<n+.7){let fe=Math.atan2(-(n+3-A.z),-A.x);B=Math.atan2(Math.sin(fe-A.a),Math.cos(fe-A.a))*2}let ie=A.v;if(G){let fe=G.x-A.x,ue=G.z-A.z,ge=Math.hypot(fe,ue),Z=Math.atan2(-ue,fe),we=Math.atan2(Math.sin(Z-A.a),Math.cos(Z-A.a));ge>.35?(B=we*2.6,ie=A.v+Math.min(.7,ge*.3)):(B=1.6*(A.p%2>1?1:-1),ie=A.v*.5)}A.a+=B*v,A.x+=Math.cos(A.a)*ie*v,A.z-=Math.sin(A.a)*ie*v,A.p+=v*(2.5+ie*6),A.g.position.set(A.x,A.y,A.z),A.g.rotation.y=A.a;for(let fe of A.g.children){let ue=fe.geometry.attributes.position,ge=fe.userData.goc;for(let Z=0;Z<ue.count;Z++){let we=ge[Z*3],Te=Math.max(0,(1-we)/2);ue.array[Z*3+2]=ge[Z*3+2]+Math.sin(A.p-Te*3.4)*(.02+.15*Te*Te)}ue.needsUpdate=!0}}G&&(G.t-=v)<=0&&(G=null);for(let A=z.length-1;A>=0;A--){let B=z[A];if(B.t+=v,B.t<0){B.o.visible=!1;continue}B.o.visible=!0;let W=Math.min(1,B.t/.7);B.o.position.lerpVectors(B.tu,B.den,W),B.o.position.y+=Math.sin(W*Math.PI)*.45,(B.t>B.song||B.t>2.5&&D.some(ne=>Math.hypot(ne.x+Math.cos(ne.a)*.3-B.den.x,ne.z-Math.sin(ne.a)*.3-B.den.z)<.12))&&(i.remove(B.o),z.splice(A,1))}if(y-=v,y<0){y=G?.12:.7+Ae()*1.6;let A=D[Ae()*D.length|0],B=S[w++%S.length];B.t=0,B.o.position.set(A.x+Math.cos(A.a)*.4,.24+.012,A.z-Math.sin(A.a)*.4)}for(let A of S){A.t+=v;let B=A.t/2.2;A.o.scale.setScalar(.08+B*.75),A.o.material.opacity=B<1?.5*(1-B):0}}return N(0,0),{tick:N,meshes:H,choAn:T}}function wm({S:i,mesh:e,bx:t,lathe:n,tube:s,inst:r,wood:o,stone:a,gold:c,lacq:l,relief:h,vine:u,lotus:f,gv:d}){let p=o.clone();p.color.setHex(13212288),p.emissive.setHex(1837828),p.clearcoat=.15,p.roughness=.6;let _=(b,x,I)=>new $(b,x,I),m=b=>(b.castShadow=!1,b),g=n([[0,0],[.27,0],[.31,.05],[.3,.11],[.23,.17],[.215,.21],[0,.21]],32);function C(b,x,I,X){t(.66,.07,.66,a,b,x+.01,I),e(g,a,b,x+.03,I),e(n([[0,0],[.18,0],[.215,X*.14],[.232,X*.34],[.222,X*.55],[.19,X*.82],[.165,X-.04],[0,X-.04]],32),p,b,x+.23,I),t(.36,.09,.36,p,b,x+X+.21,I),t(.48,.11,.48,p,b,x+X+.3,I);for(let F of[-1,1])m(s([[b,x+X-.12,I+F*.14],[b,x+X-.02,I+F*.42],[b,x+X+.16,I+F*.6],[b,x+X+.06,I+F*.72],[b,x+X-.02,I+F*.62]],.085,.028,p,i,20,8))}let U;function L(){return U||(U=h(1.5,.42,(b,x,I)=>{b.strokeStyle=d(220),b.lineWidth=9,b.strokeRect(5,5,x-10,I-10),f(b,x/2,I/2,I*.34);for(let X of[-1,1])u(b,x/2+X*I*.5,I/2,x/2+X*x*.45,I/2,I*.22,4)},{depth:.04})),U.clone()}function E({z:b,fl:x,hw:I,hd:X,H:F,roofH:Q,bays:ee}){let j=x+F+.45,te=X+1.35,ae=I-.3,oe=I+1.35,re=I*2/ee,he=y=>j+Q*Math.pow(Math.max(0,1-y/te),1.45),Y=y=>te*(1-Math.pow(Math.max(0,Math.min(1,(y-j)/Q)),1/1.45)),K=y=>ae+(oe-ae)*(y/te);for(let y of[0,.15,.3,.45,.6,.76,.92])for(let w of y?[-1,1]:[1]){let P=y*te,k=K(P)*2-.5,z=y?.07:.12,G=m(e(new Ft(z,z,k,He?8:16),p,0,he(P)-(y?.21:.3),b+w*P));G.rotation.z=Math.PI/2}t(I*1.2,.05,.05,l,0,he(0)-.47,b+.1),t(I*1.2,.02,.07,c,0,he(0)-.5,b+.1);let D=[],H=10,J=He?.56:.36,R=new Tt,S=_(1,0,0);for(let y of[-1,1])for(let w=-oe+.3;w<=oe-.3;w+=J)for(let P=0;P<H;P++){let k=P/H*(te-.15),z=(P+1)/H*(te-.15);if(Math.abs(w)>K(k)-.12)continue;let G=_(w,he(k)-.11,b+y*k),T=_(w,he(z)-.11,b+y*z),N=T.clone().sub(G),v=N.length();N.normalize(),R.setFromAxisAngle(S,Math.atan2(-N.y,N.z)),D.push({p:G.add(T).multiplyScalar(.5),q:R.clone(),s:[1,1,v+.02]})}r(new nn(.085,.05,1),p,D,!1);for(let y=0;y<=ee;y++){let w=Math.max(-I+.12,Math.min(I-.12,-I+y*re)),P=[],k=he(0)-.55;for(let z=x+F+.55;z<k-.2&&P.length<4;z+=.43){let G=Math.min(X-.05,Y(z+.42)-.05);if(G<.35)break;P.push([z,G])}if(P.forEach(([z,G],T)=>{m(s([[w,z-.03,b-G-.12],[w,z+.04,b-G*.5],[w,z+.07,b],[w,z+.04,b+G*.5],[w,z-.03,b+G+.12]],T?.08:.11,T?.08:.11,p,i,24,He?10:14));let N=P[T+1],v=N?N[1]-.12:0;for(let M of N?[-1,1]:[0]){let A=(N?N[0]:k)-z;t(.16,A-.1,.18,p,w,z+A/2+.03,b+M*v),t(.23,.07,.27,p,w,z+A-.13,b+M*v)}}),P.length>1){let[z,G]=P[0],T=Math.min(1.5,(P[1][1]-.4)*2);if(T>.6)for(let N of[-1,1]){let v=L();v.position.set(w+N*.06,z+.25,b),v.rotation.y=N*Math.PI/2,v.scale.x=T/1.5,v.castShadow=!1,i.add(v)}}for(let z of[-1,1]){let G=[];for(let T=0;T<=6;T++){let N=.12+T/6*(te-.4);G.push([w,he(N)-.4+Math.sin(T/6*Math.PI)*.04,b+z*N])}m(s(G,.085,.06,p,i,28,He?8:12))}}for(let y of[-1,1]){let w=X-1.1;t(I*2,.2,.14,p,0,x+F+.05,b+y*w),t(I*2,.025,.15,c,0,x+F-.06,b+y*w)}}return{column:C,khung:E,lim:p}}function Am({mesh:i,rnd:e,mat:t,bodyMat:n}){let s=f=>new $(...f);function r(f,d,p,_,m=32,g=12){He&&(m=Math.ceil(m*.6),g=Math.max(5,Math.ceil(g*.6)));let C=new zt(f.map(s)),U=new qt(C,m,1,g),L=U.attributes.position,E=new $,b=new $;for(let x=0;x<=m;x++){C.getPointAt(x/m,b);let I=d(x/m);for(let X=0;X<=g;X++){let F=x*(g+1)+X;E.fromBufferAttribute(L,F).sub(b).multiplyScalar(I).add(b),L.setXYZ(F,E.x,E.y,E.z)}}return U.computeVertexNormals(),i(U,p,0,0,0,_),C}let o=(f,d,p,_)=>r(f,m=>d*Math.pow(1-m,.8)+.004,p,_,20,7),a=(f,d,p,_,m,g,C)=>{let U=i(new nt(f,He?12:24,He?9:18),d,p,_,m,g);return C&&U.scale.set(...C),U},c=new Mn;c.moveTo(-.5,0),c.quadraticCurveTo(-.35,.55,-.85,1.25),c.quadraticCurveTo(-.05,.95,.08,.6),c.quadraticCurveTo(.3,.75,.22,.95),c.quadraticCurveTo(.65,.55,.5,0),c.closePath();let l=new $n(c,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:He?3:6});l.translate(0,0,-.08);function h(f){a(.21,t,0,.04,0,f,[1.15,.95,.95]),r([[.05,.07,0],[.28,.07,0],[.46,.04,0],[.56,.1,0]],d=>.155-d*.07,t,f),a(.085,t,.55,.12,0,f,[1,.9,1.25]);for(let d of[-1,1])a(.038,t,.6,.15,d*.065,f),o([[.58,.15,d*.07],[.62,.24,d*.1],[.54,.27,d*.1],[.53,.21,d*.09]],.03,t,f);r([[0,-.06,0],[.2,-.17,0],[.38,-.23,0],[.5,-.2,0]],d=>.11-d*.065,t,f),o([[.18,-.13,0],[.32,-.15,0],[.42,-.11,0],[.47,-.14,0]],.04,t,f);for(let d of[-1,1]){o([[.44,0,d*.08],[.47,-.07,d*.095],[.45,-.13,d*.09]],.026,t,f),o([[.4,-.2,d*.05],[.44,-.14,d*.065],[.43,-.09,d*.062]],.018,t,f),o([[.1,0,d*.15],[.3,-.015,d*.14],[.48,-.01,d*.09],[.55,.04,d*.06]],.028,t,f),a(.052,t,.15,.135,d*.15,f);let p=i(new xt(.058,.016,6,20),t,.165,.135,d*.178,f);p.rotation.y=d*.3,a(.02,t,.17,.135,d*.198,f),o([[.25,.17,d*.13],[.13,.26,d*.17],[0,.25,d*.2],[-.12,.33,d*.24]],.055,t,f),r([[.02,.2,d*.09],[-.14,.36,d*.13],[-.34,.45,d*.16],[-.52,.43,d*.18]],m=>.045*(1-m)+.008,t,f,24,8),o([[-.14,.36,d*.13],[-.16,.5,d*.17],[-.24,.57,d*.18]],.028,t,f),o([[-.33,.45,d*.16],[-.36,.56,d*.2],[-.46,.6,d*.22]],.022,t,f);let _=i(l,t,-.08,.1,d*.19,f);_.scale.set(.15,.17,.3),_.rotation.set(d*.7,0,.9);for(let m=0;m<6;m++){let g=.12-m*.065,C=.36+m%2*.12;o([[-.06,g,d*.17],[-.06-C*.45,g-.06,d*(.27+m*.008)],[-.06-C*.8,g+.02,d*.25],[-.06-C,g+.13-m*.012,d*.21]],.058,t,f)}o([[.52,.09,d*.1],[.62,-.02,d*.24],[.52,-.17,d*.34],[.34,-.2,d*.36],[.26,-.1,d*.34]],.022,t,f)}for(let d=-2;d<=2;d++)o([[.3-Math.abs(d)*.04,-.24,d*.045],[.24,-.38,d*.08],[.08,-.44,d*.11],[.04,-.36,d*.12]],.042,t,f);a(.052,t,.41,-.09,0,f)}function u(f,d,p,_){let[m,g,C]=d,U=(L,E,b)=>[m+L*_,g+E*_,C+b*_*p];r([U(0,0,.5),U(-.5,-.6,1.4),U(.1,-1.25,1.55),U(.45,-1.5,1.6)],L=>_*(.55-L*.27),t,f,16,10);for(let L=0;L<3;L++)o([U(-.45,-.55-L*.12,1.4),U(-1.1,-.5-L*.2,1.55),U(-1.55,-.2-L*.25,1.4)],.2*_,t,f);for(let L=-2;L<=2;L++)o([U(.42,-1.45,1.6+L*.12),U(.95,-1.45,1.6+L*.38),U(1.15,-1.9,1.6+L*.5)],.17*_,t,f)}return function({path:d,r:p,headDir:_,headScale:m,legs:g=[.3,.72],parent:C}){let U=new Ye;C.add(U);let L=j=>p*(j<.55?.18+1.5*j:1.005-(j-.55)*.35),E=r(d,L,n,U,140,18),b=E.getLength(),x=Math.floor(b/(p*.95)),I=new $(0,1,0);for(let j=1;j<x;j++){let te=j/x,ae=E.getPointAt(te),oe=E.getTangentAt(te),re=new $().crossVectors(oe,I).normalize(),he=new $().crossVectors(re,oe).normalize();he.y<0&&(he.negate(),re.negate());let Y=L(te),K=new Tt().setFromRotationMatrix(new st().makeBasis(oe,he,new $().crossVectors(oe,he))),D=i(l,t,0,0,0,U);D.position.copy(ae).addScaledVector(he,Y*.86),D.quaternion.copy(K),D.scale.setScalar(Y*(j%2?.95:1.25))}let X=E.getPointAt(0),F=E.getTangentAt(0).negate();for(let j=0;j<6;j++){let te=j*1.05,ae=new $(Math.cos(te)*.35,Math.sin(te)*.9+.3,Math.sin(te*2)*.45);o([X.toArray(),X.clone().addScaledVector(F,p*2).addScaledVector(ae,p*1.4).toArray(),X.clone().addScaledVector(F,p*3.4).addScaledVector(ae,p*3).toArray()],p*.45,t,U)}for(let j of g){let te=E.getPointAt(j),ae=L(j);for(let oe of[-1,1])u(U,[te.x,te.y,te.z+oe*ae*.2],oe,ae*1.15)}let Q=new Ye;Q.position.copy(E.getPointAt(1)),Q.scale.setScalar(m),U.add(Q);let ee=s(_).normalize();return Q.rotation.order="YZX",Q.rotation.y=Math.atan2(-ee.z,ee.x),Q.rotation.z=Math.asin(ee.y),h(Q),U}}function Q0(i,e){i.updateMatrixWorld(!0);let t=new Map,n=[],s=new $,r=o=>[o.type,o.color.getHex(),o.roughness,o.metalness,o.emissive&&o.emissive.getHex(),o.emissiveIntensity,o.map&&o.map.uuid,o.bumpMap&&o.bumpMap.uuid,o.alphaMap&&o.alphaMap.uuid,o.roughnessMap&&o.roughnessMap.uuid,o.metalnessMap&&o.metalnessMap.uuid,o.emissiveMap&&o.emissiveMap.uuid,o.transparent,o.clearcoat,o.side,o.envMapIntensity,o.vertexColors].join("|");i.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||e.has(o)||!o.material.isMeshStandardMaterial||!o.visible)return;s.setFromMatrixPosition(o.matrixWorld);let a=r(o.material)+"|"+o.castShadow+"|"+(s.z>7?2:s.z>-12?1:0);t.has(a)||t.set(a,{m:o.material,cast:o.castShadow,list:[]}),t.get(a).list.push(o)});for(let o of t.values()){let a=o.list.map(h=>{let u=h.geometry,f=new ut,d=u.attributes.position.count;for(let p of["position","normal","uv"])f.setAttribute(p,u.attributes[p]?u.attributes[p].clone():new jt(new Float32Array(d*2),2));if(o.m.vertexColors&&f.setAttribute("color",u.attributes.color.clone()),f.setIndex(u.index?u.index.clone():[...Array(d).keys()]),f.applyMatrix4(h.matrixWorld),h.matrixWorld.determinant()<0){let p=f.index.array;for(let _=0;_<p.length;_+=3){let m=p[_];p[_]=p[_+2],p[_+2]=m}}return f}),c=mo(a,!1);if(!c)continue;let l=new ot(c,o.m);l.castShadow=o.cast,l.receiveShadow=!0,l.matrixAutoUpdate=!1,i.add(l),n.push(...o.list),a.forEach(h=>h.dispose())}n.forEach(o=>o.parent.remove(o))}var Ei=document.querySelector("#stage"),Kt=new uh({antialias:!He,powerPreference:"high-performance"});Kt.setPixelRatio(Math.min(devicePixelRatio,He?1.35:2));Kt.shadowMap.enabled=!0;Kt.shadowMap.type=sr;Kt.toneMapping=or;Kt.toneMappingExposure=.95;Ei.appendChild(Kt.domElement);var ht=new Hr;ht.fog=new Qo(13621727,70,190);var hi=new fn(50,1,.3,600),It=(i,e,t)=>new $(i,e,t),rf=It(.55,.62,.56).normalize(),of=new ln({side:Sn,depthWrite:!1,fog:!1,uniforms:{sun:{value:rf},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun;uniform float night;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
  void main(){float y=max(d.y,0.);vec3 c=mix(vec3(.66,.74,.80),vec3(.13,.30,.58),pow(y,.55));
  float cl=smoothstep(.48,.82,fbm(d.xz/(y+.12)*1.4));c=mix(c,vec3(.92,.91,.89),cl*smoothstep(.02,.25,y)*.85);
  float s=max(dot(d,sun),0.);c+=vec3(1.,.75,.45)*(pow(s,600.)*3.+pow(s,8.)*.18);
  if(night>.5){vec3 k=mix(vec3(.035,.05,.11),vec3(.004,.008,.03),pow(y,.5));vec2 q=vec2(atan(d.z,d.x)*180.,d.y*220.);k+=step(.9965,h(floor(q)))*smoothstep(.05,.3,y)*.9;float mo=dot(d,normalize(vec3(-.35,.3,-.89)));k+=vec3(1.,.95,.8)*(smoothstep(.9993,.9996,mo)*1.6+pow(max(mo,0.),200.)*.18);c=mix(k,vec3(.02,.025,.05),cl*.5);}
  gl_FragColor=vec4(c,1.);}`});ht.add(new ot(new nt(300,48,24),of));{let i=new Hr;i.add(new ot(new nt(50,32,16),of));let e=new ot(new vn(48,32),new Qt({color:9071184}));e.rotation.x=-Math.PI/2,e.position.y=-2,i.add(e),ht.environment=new co(Kt).fromScene(i,.02).texture,ht.environmentIntensity=.55}ht.add(new ya(13623541,8018496,.7));var ZM=ht.children[ht.children.length-1],Ds=new ir(16769720,2.8);Ds.position.copy(rf).multiplyScalar(60);Ds.castShadow=!0;Ds.shadow.mapSize.set(He?1024:2048,He?1024:2048);Kt.shadowMap.autoUpdate=!1;Kt.shadowMap.needsUpdate=!0;Ds.shadow.bias=-4e-4;Ds.shadow.normalBias=.03;Object.assign(Ds.shadow.camera,{left:-30,right:30,top:34,bottom:-30,near:10,far:140});ht.add(Ds);function Wi(i,e,t,n=1,s=1,r=!0){let o=document.createElement("canvas");o.width=i,o.height=e,t(o.getContext("2d"),i,e);let a=new on(o);return r&&(a.colorSpace=Ct),a.wrapS=a.wrapT=Fn,a.repeat.set(n,s),a.anisotropy=He?4:16,a}var Fh=(i,e,t,n,s)=>{for(let r=0;r<n;r++){let o=Ae()<.5?0:255;i.fillStyle="rgba("+o+","+o+","+o+","+Ae()*s+")",i.beginPath(),i.arc(Ae()*e,Ae()*t,.5+Ae()*3,0,7),i.fill()}};function af(i,e,t,n,s,r,o){let a=c=>(l,h,u)=>{l.fillStyle=c?"#333":n,l.fillRect(0,0,h,u);let f=h/s,d=u/r;for(let p=0;p<r;p++)for(let _=-1;_<=s;_++){let m=_*f+(o&&p%2?f/2:0),g=Ae();l.fillStyle=c?"#bbb":t(g),l.fillRect(m+3,p*d+3,f-6,d-6)}Fh(l,h,u,2600,c?.25:.16)};return{map:Wi(1024,1024,a(!1),i,e),bumpMap:Wi(1024,1024,a(!0),i,e,!1),bumpScale:2.5}}var Et=i=>new Rt(i),Dm=i=>"rgb("+(150+i*40|0)+","+(68+i*24|0)+","+(44+i*14|0)+")",KM=Et(Object.assign({roughness:.82},af(10,14,Dm,"#6b4a38",6,6,!1))),Is=Et(Object.assign({roughness:.9},af(6,2,i=>"rgb("+(214+i*20|0)+","+(187+i*18|0)+","+(132+i*18|0)+")","#c9b68c",8,18,!0))),wo=Et(Object.assign({roughness:.88},af(5,2,Dm,"#cbbfa8",8,20,!0))),Xi=Wi(512,512,(i,e,t)=>{i.fillStyle="#8f897c",i.fillRect(0,0,e,t),Fh(i,e,t,5e3,.3)}),Jt=Et({map:Xi,bumpMap:Xi,bumpScale:1.5,roughness:.85}),Ls=Et({map:Xi,color:12173988,roughness:.9}),JM=Wi(512,512,(i,e,t)=>{i.fillStyle="#5a2a14",i.fillRect(0,0,e,t);for(let n=0;n<320;n++){let s=Ae()*e;i.strokeStyle=Ae()<.7?"rgba(20,6,0,.4)":"rgba(200,120,70,.16)",i.lineWidth=.5+Ae()*2.5,i.beginPath();for(let r=0;r<=t;r+=16)i.lineTo(s+Math.sin(r*.02+n)*4,r);i.stroke()}}),ui=new Pt({map:JM,roughness:.45,clearcoat:.4,clearcoatRoughness:.3}),Oh=new Pt({color:7213578,roughness:.35,clearcoat:.7}),Eo=Et({color:14263872,metalness:1,roughness:.32}),Lh=Et({color:7295536,metalness:.9,roughness:.45}),Qn=Et({map:Xi,color:14275261,roughness:.9}),nc=Et({map:Xi,color:9075304,roughness:.8}),Hi=Et({map:Xi,bumpMap:Xi,bumpScale:1.8,color:6583156,roughness:.62});function dt(i,e,t=0,n=0,s=0,r=ht){let o=new ot(i,e);return o.position.set(t,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),o}var Bh=(i,e,t,n=.04)=>He&&Math.min(i,e,t)<.16?new nn(i,e,t):new po(i,e,t,He?1:2,Math.min(n,i/2.1,e/2.1,t/2.1)),Je=(i,e,t,n,s,r,o,a)=>dt(Bh(i,e,t),n,s,r,o,a),Ro=(i,e,t,n=24)=>new Ft(i,e,t,n),fs=(i,e=48)=>new kn(i.map(t=>new Me(t[0],t[1])),e),ds=i=>new nt(i,He?12:20,He?9:14);function Tn(i,e,t,n,s=ht,r=48,o=12){He&&(r=Math.max(2,Math.ceil(r*.6)),o=Math.max(4,Math.ceil(o*.6)));let a=new zt(i.map(f=>It(...f))),c=new qt(a,r,1,o),l=c.attributes.position,h=It(),u=It();for(let f=0;f<=r;f++){a.getPointAt(f/r,u);let d=e+(t-e)*(f/r);for(let p=0;p<=o;p++){let _=f*(o+1)+p;h.fromBufferAttribute(l,_).sub(u).multiplyScalar(d).add(u),l.setXYZ(_,h.x,h.y,h.z)}}return dt(c,n,0,0,0,s)}var qi=(i,e,t,n=!0)=>{let s=new $s(i,e,t.length),r=new Zt,o=new Xe;return t.forEach((a,c)=>{r.position.copy(a.p),r.scale.set(...a.s||[1,1,1]),a.q?r.quaternion.copy(a.q):r.rotation.set(...a.r||[0,0,0]),r.updateMatrix(),s.setMatrixAt(c,r.matrix),a.c!==void 0&&s.setColorAt(c,o.setHex(a.c))}),s.castShadow=n,s.receiveShadow=!0,ht.add(s),s},$M=Wi(512,512,(i,e,t)=>{i.fillStyle="#56672f",i.fillRect(0,0,e,t);for(let n=0;n<9e3;n++){let s=Ae()*e,r=Ae()*t;i.strokeStyle="hsl("+(70+Ae()*30)+",40%,"+(20+Ae()*30)+"%)",i.beginPath(),i.moveTo(s,r),i.lineTo(s+Ae()*6-3,r-3-Ae()*8),i.stroke()}},40,40);dt(new Bt(260,260),Et({map:$M,roughness:1}),0,-.02,0).rotation.x=-Math.PI/2;dt(new Bt(26,54),KM,0,.01,3).rotation.x=-Math.PI/2;Je(3.2,.04,17,Jt,0,.02,12.5);for(let i of[-1.75,1.75])Je(.3,.1,17,Jt,i,.05,12.5);var Ns=new Mn;Ns.moveTo(-.1,.11);Ns.lineTo(.1,.11);Ns.lineTo(.1,-.05);Ns.quadraticCurveTo(.07,-.13,0,-.16);Ns.quadraticCurveTo(-.07,-.13,-.1,-.05);Ns.closePath();var jM=He?new er(Ns,2).scale(1.3,1.3,1):new $n(Ns,{depth:.028,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:4}),QM=Et({map:Xi,color:16777215,roughness:.78,side:He?ft:Hn}),Em=Wi(256,256,(i,e,t)=>{i.fillStyle="#4a2414",i.fillRect(0,0,e,t);for(let n=0;n<6;n++)for(let s=0;s<6;s++){let r=Ae();i.fillStyle="rgb("+(132+r*36|0)+","+(62+r*20|0)+","+(38+r*12|0)+")",i.fillRect(s*e/6+2,n*t/6+2,e/6-4,t/6-4)}}),e2=Et({map:Em,emissiveMap:Em,emissive:3815994,roughness:.95,side:ft}),Rm=[10242606,9059880,11032116,8206888,9652787,7289388,10510396];function zh(i,e,t,n,s,r,o,a){let c=p=>t+o*Math.pow(1-p,1.45),l=p=>(_,m)=>It(i+_*(n+(s-n)*m),c(m)+a*m*m*m*Math.pow(Math.abs(_),5),e+p*m*r),h=p=>(_,m)=>It(i+p*(n+(s-n)*m),c(m)+a*m*m*m*Math.pow(Math.abs(_),5),e-p*_*r*m),u=[],f=e2;for(let[p,_,m]of[[l(1),1,n+s],[l(-1),-1,n+s],[h(1),1,r],[h(-1),-1,r]]){let U=[],L=[],E=[];for(let I=0;I<=20;I++)for(let X=0;X<=48;X++){let F=p(X/48*2-1,I/20);U.push(F.x,F.y-.06,F.z),E.push(X/48*m*2/1.2,I/20*Math.hypot(r,o)/1.2)}for(let I=0;I<20;I++)for(let X=0;X<48;X++){let F=I*49+X,Q=F+48+1;L.push(F,Q,F+1,Q,Q+1,F+1)}let b=new ut;b.setAttribute("position",new We(U,3)),b.setAttribute("uv",new We(E,2)),b.setIndex(L),b.computeVertexNormals(),dt(b,f).castShadow=!1;let x=Math.ceil(Math.hypot(r,o)/(He?.19:.14));for(let I=0;I<=x;I++){let X=.02+I/x*.98,F=p(-1,X).distanceTo(p(1,X)),Q=Math.max(1,Math.round(F/(He?.27:.2)));for(let ee=0;ee<Q;ee++){let j=-1+(ee+.5+I%2*.5)/Q*2;if(j>1)continue;let te=p(j,X),ae=p(Math.min(1,j+.01),X).sub(p(Math.max(-1,j-.01),X)).normalize(),oe=p(j,Math.min(1,X+.01)).sub(p(j,Math.max(0,X-.01))).normalize(),re=It().crossVectors(ae,oe);re.y<0&&re.negate(),re.normalize();let he=oe.clone().negate(),Y=It().crossVectors(he,re).normalize(),K=new Tt().setFromRotationMatrix(new st().makeBasis(Y,It().crossVectors(re,Y),re));K.multiply(new Tt().setFromAxisAngle(It(1,0,0),.13)),u.push({p:te.addScaledVector(re,-.012),q:K,c:Rm[Ae()*Rm.length|0]})}}}qi(jM,QM,u,!He);let d=t+o;Je(n*2+.2,.34,.26,nc,i,d+.12,e),Je(n*2+.4,.08,.34,Qn,i,d+.32,e),Je(n*2+.3,.06,.32,Qn,i,d-.02,e);for(let p=-n+.3;p<n-.2;p+=.42)for(let _ of[-1,1])dt(new xt(.09,.025,8,20),Qn,i+p,d+.13,e+_*.135);for(let p of[-1,1])for(let _ of[-1,1]){let m=[];for(let b=0;b<=8;b++){let x=l(_)(p,b/8);m.push([x.x,x.y+.1,x.z])}Tn(m,.14,.11,nc,ht,40),Tn(m.map(b=>[b[0],b[1]+.12,b[2]]),.05,.05,Qn,ht,40,8);let g=l(_)(p,1),C=It(p*.75,0,_*.66),U=Math.min(1,r/3.9),L=(b,x)=>[g.x+C.x*b*U,g.y+x*U,g.z+C.z*b*U];if(Tn([L(0,.1),L(.42,.24),L(.68,.6),L(.52,.95),L(.26,.9),L(.3,.72)],.13*U,.025*U,nc,ht,40),Tn([L(.3,.2),L(.62,.3),L(.92,.55)],.06*U,.008,Qn,ht,16,8),U<.9)continue;let E=l(_)(p,.62);dt(ds(.16),Ls,E.x,E.y+.33,E.z).scale.set(.8,1,1.1),dt(ds(.1),Ls,E.x+p*.08,E.y+.52,E.z+_*.07)}return d}var ef=Wi(512,512,(i,e,t)=>{i.fillStyle="#a3a29d",i.fillRect(0,0,e,t),Fh(i,e,t,6e3,.16)}),Um=Et({map:ef,bumpMap:ef,bumpScale:1.2,roughness:.93}),t2=Wi(512,512,(i,e,t)=>{i.fillStyle="#777",i.fillRect(0,0,e,t);for(let n=-1;n<=8;n++)for(let s=-1;s<=8;s++){let r=s*64+n%2*32,o=n*64,a=i.createRadialGradient(r+14,o+32,4,r+14,o+32,46);a.addColorStop(0,"#ddd"),a.addColorStop(1,"#555"),i.fillStyle=a,i.beginPath(),i.arc(r,o+32,40,-Math.PI/2,Math.PI/2),i.fill(),i.strokeStyle="#222",i.lineWidth=5,i.stroke()}},44,3,!1),n2=Et({map:ef,bumpMap:t2,bumpScale:5,roughness:.93}),Fm=Am({mesh:dt,rnd:Ae,mat:Um,bodyMat:n2});function Cm(i,e,t,n,s){let r=(o,a)=>[i+n*s*o,e+a,t];Fm({path:[r(0,.62),r(.1,.28),r(.24,.62),r(.4,.2),r(.56,.66),r(.72,.22),r(.84,.45),r(.9,.78)],r:.14,headDir:[n,.1,0],headScale:.7,legs:[.4,.72],parent:ht})}function Om(i,e,t){dt(Ro(.34,.34,.14,40),Oh,i,e,t).rotation.x=Math.PI/2,dt(new xt(.35,.05,10,40),Eo,i,e,t);for(let n=-5;n<=5;n++){let s=Math.PI/2+n*.36,r=.44;Tn([[i+Math.cos(s)*r,e+Math.sin(s)*r,t],[i+Math.cos(s+.12)*(r+.14),e+Math.sin(s+.12)*(r+.14),t],[i+Math.cos(s)*(r+.3),e+Math.sin(s)*(r+.3),t]],.05,.004,Eo,ht,12,6)}Je(.6,.2,.3,nc,i,e-.45,t)}var{column:Ih,khung:i2,lim:Hw}=wm({S:ht,mesh:dt,bx:Je,lathe:fs,tube:Tn,inst:qi,wood:ui,stone:Jt,gold:Eo,lacq:Oh,relief:hn,vine:In,lotus:wi,gv:_n});function tf(i,e,t,n,s,r=0){let o=new Ye;o.position.set(i,e,t),o.rotation.y=r,ht.add(o),Je(n,s,.07,ui,0,s/2,0,o);for(let[a,c]of[[s*.16,s*.22],[s*.38,s*.14]])Je(n*.76,c,.03,Oh,0,a,.045,o),dt(new xt(Math.min(n,c)*.22,.016,8,24),Eo,0,a,.066,o);Je(n*.8,s*.44,.02,Et({color:1313285,roughness:1}),0,s*.71,.036,o);for(let a=0;a<6;a++)Je(.028,s*.44,.035,ui,-n*.4+n*.8*a/5,s*.71,.056,o);for(let a=0;a<7;a++)Je(n*.8,.028,.03,ui,0,s*.5+s*.42*a/6,.056,o)}function s2({z:i,floor:e,hw:t,hd:n,H:s,roofH:r,bays:o,open:a,mo:c}){Je(t*2+1.4,e,n*2+1.4,wo,0,e/2,i),Je(t*2+1.6,.14,n*2+1.6,Jt,0,e,i);let l=e+.07,h=t*2/o;for(let _=0;_<=o;_++){let m=-t+_*h;Ih(m,l,i+n,s),Ih(m,l,i+n-1.1,s),Ih(m,l,i-n,s),n>3&&Ih(m,l,i-.2,s)}for(let _ of[-1,1]){Je(.3,s+.3,n*2+.5,wo,_*(t+.48),l+s/2+.15,i);let m=new Ye;m.position.set(_*(t+.65),l+s*.55,i),m.rotation.y=_*Math.PI/2,ht.add(m),dt(new xt(.55,.08,10,40),Qn,0,0,0,m),dt(new vn(.55,40),Et({color:1839114}),0,0,-.01,m);for(let g of[0,1,2,3])Je(1.05,.07,.05,Qn,0,0,.02,m).rotation.z=g*Math.PI/4}a||Je(t*2+1.2,s+.3,.3,wo,0,l+s/2+.15,i-n-.5);let u=i+n-1.1,f=(o-1)/2;for(let _=0;_<o;_++){let m=-t+_*h,g=4,C=(h-.4)/g;for(let U=0;U<g;U++)c.includes(_)?(U===0||U===3)&&tf(m+.2+(U===0?0:h-.4),l,u-C/2,C,s-.45,U===0?Math.PI/2:-Math.PI/2):tf(m+.2+C*(U+.5),l,u,C-.015,s-.45);Je(h-.2,.16,.16,ui,m+h/2,l+s-.28,u)}for(let _ of[i+n,i+n-1.1,i-n])Je(t*2+.5,.26,.2,ui,0,l+s+.33,_);for(let _=0;_<=o;_++){let m=-t+_*h;Tn([[m,l+s-.1,i+n],[m,l+s+.3,i+n+.45],[m,l+s+.2,i+n+.9]],.11,.05,ui,ht,20,8)}let d=hn(t*2,.34,(_,m,g)=>{In(_,8,g/2,m-8,g/2,g*.24,o*8),_.strokeStyle=_n(220),_.lineWidth=8,_.strokeRect(4,4,m-8,g-8)},{depth:.04});d.position.set(0,l+s+.02,i+n+.11),ht.add(d),i2({z:i,fl:l,hw:t,hd:n,H:s,roofH:r,bays:o});let p=zh(0,i,l+s+.45,t-.3,t+1.35,n+1.35,r,.75);return Cm(-t+.6,p+.3,i,1,t-1.3),Cm(t-.6,p+.3,i,-1,t-1.3),Om(0,p+.95,i),l}var r2=[{z:1.6,floor:.6,hw:9.2,hd:4.2,H:2.8,roofH:2.7,bays:5,open:!0,mo:[1,2,3]},{z:-8.2,floor:1.15,hw:7.8,hd:2.8,H:2.95,roofH:2.4,bays:5,open:!0,mo:[1,2,3]},{z:-17,floor:1.7,hw:6.4,hd:3,H:3.15,roofH:2.6,bays:3,mo:[0,1,2]}];for(let i of r2)s2(i);function Co(i,e,t,n,s=0,r=!0){let o=Math.ceil((t-e)/.14),a=(t-e)/o;for(let h=0;h<o;h++)Je(n,a*(h+1),.34,Jt,s,e+a*(h+1)/2,i+(o-1-h)*.32);if(!r)return;let c=o*.32,l=t-e;for(let h of[-1,1]){let u=s+h*(n/2+.28),f=new Mn;f.moveTo(-.45,0),f.lineTo(-.45,l+.16),f.lineTo(.05,l+.16),f.lineTo(c,.24),f.lineTo(c+.62,.24),f.lineTo(c+.62,0);let d=dt(new $n(f,{depth:.44,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),Um,u+.22,e,i-.17);d.rotation.y=-Math.PI/2;let p=(_,m)=>[u,e+l+.16-(l-.08)*_+m,i-.17+.05+(c-.05)*_];Fm({path:[[u,e+l+.3,i-.55],p(.05,.2),p(.25,.12),p(.45,.28),p(.65,.14),p(.84,.3),[u,e+.55,i+c-.1],[u,e+.98,i+c+.08]],r:.135,headDir:[h*.14,.12,1],headScale:.84,legs:[.36,.7],parent:ht})}}Co(6.68,0,.67,3);for(let i of[-3.68,3.68])Co(6.68,0,.67,2.2,i,!1);Je(12.4,.67,1.7,Jt,0,.335,-3.95);Je(12.4,1.22,1.9,Jt,0,.61,-12.55);Co(-4.53,.67,1.22,2.6);for(let i of[-3.5,3.5])Co(-4.53,.67,1.22,2,i,!1);Co(-13.13,1.22,1.77,2.6);for(let i of[-3.5,3.5])Co(-13.13,1.22,1.77,2,i,!1);for(let[i,e,t,n]of[[-3.95,.67,1.4,1.5],[-12.45,1.22,2.2,1.6]]){let s=Math.ceil(e/.14);for(let r of[-1,1])for(let o=0;o<s;o++){let a=e*(s-o)/s;Je(t/s+.01,a,n,Jt,r*(6.2+(o+.5)*t/s),a/2,i)}}function Bm(i,e,t,n,s){dt(Bh(n+.16,s+.16,.1),ui,0,e,t-.05);let r=[...i].reverse(),o=r.length,a=hn(n,s,(c,l,h)=>{Ln(c,0,0,l,h,h*.14),r.forEach((u,f)=>Xn(c,u,l*.07+(f+.5)*l*.86/o,h/2,Math.min(h*.6,l*.8/o)))},{depth:.05});a.position.set(0,e,t+.02),ht.add(a);for(let c of[-1,1])Je(.14,.5,.14,ui,c*n*.36,e-s/2-.2,t-.1)}function Pm(i,e,t,n){Je(n+.3,.5,n+.3,Jt,i,.25,e),Je(n,t,n,Is,i,t/2+.4,e);for(let s of[.7,t-.2,t+.4])Je(n+.16,.14,n+.16,Qn,i,s,e);Je(n+.06,.5,n+.06,Hi,i,t+.75,e),Je(n+.24,.1,n+.24,Hi,i,t+1.05,e),dt(fs([[0,0],[n*.34,0],[n*.22,.12],[n*.44,.26],[n*.3,.3],[0,.3]]),Hi,i,t+1.1,e),dt(fs([[0,0],[n*.2,.02],[n*.36,.2],[n*.3,.42],[n*.1,.62],[0,.72]]),Hi,i,t+1.38,e);for(let s=0;s<8;s++){let r=new Ye;r.position.set(i,t+1.4,e),r.rotation.y=s*Math.PI/4,ht.add(r);let o=dt(new sn(n*.13,.42,4),Hi,0,.14,n*.34,r);o.rotation.x=.35,o.scale.z=.4}}function Im(i,e,t,n,s,r){dt(Bh(s+.08,r+.08,.06),Jt,e,t,n-.02);let o=hn(s,r,(a,c,l)=>{Ln(a,0,0,c,l,c*.14),[...i].forEach((h,u)=>Xn(a,h,c/2,l*.09+u*l*.82/(i.length-1),Math.min(c*.58,l/i.length*.8)))},{depth:.04});o.position.set(e,t,n+.02),ht.add(o)}function zm(i,e,t,n,s){zh(i,e,t,n*.6,n,s,.75,.35)}function ic(i,e,t,n){let s=Math.hypot(t-i,n-e),r=-Math.atan2(n-e,t-i),o=(i+t)/2,a=(e+n)/2;Je(s,1.5,.3,Is,o,.75,a).rotation.y=r,Je(s,.3,.36,wo,o,.15,a).rotation.y=r,Je(s,.16,.5,Hi,o,1.58,a).rotation.y=r,Je(s,.1,.3,Hi,o,1.71,a).rotation.y=r;let c=Math.floor(s/3.2);for(let l=1;l<c;l++){let h=l/c;Je(.46,1.9,.46,Is,i+(t-i)*h,.95,e+(n-e)*h),dt(fs([[0,0],[.3,0],[.34,.1],[.1,.3],[0,.4]],16),Hi,i+(t-i)*h,1.9,e+(n-e)*h)}}var Ht=29.5;ic(-13,Ht,-5.6,Ht);ic(5.6,Ht,13,Ht);ic(-13,-23.5,-13,Ht);ic(13,-23.5,13,Ht);ic(-13,-23.5,13,-23.5);function o2(){for(let t of[-1,1])Pm(t*2.25,Ht,4.2,.95),Pm(t*5.2,Ht,2.9,.75),Je(2.1,2.4,.4,Is,t*3.72,1.2,Ht),Je(1.1,1.75,.46,Et({color:1181956}),t*3.72,.88,Ht),dt(new xt(.55,.09,8,32,Math.PI),Qn,t*3.72,1.76,Ht+.24),dt(new vn(.55,32,0,Math.PI),Et({color:1181956}),t*3.72,1.76,Ht+.232),Je(2.3,.3,.5,Qn,t*3.72,2.5,Ht),zm(t*3.72,Ht,2.65,1.25,.65),tf(t*1.72,.05,Ht-.85,1.65,2.95,-t*Math.PI/2);Je(3.6,.42,.55,Is,0,3.45,Ht),Je(3.7,.12,.65,Qn,0,3.7,Ht),Je(3,.95,.4,Is,0,4.2,Ht),Je(3.7,.16,.65,Qn,0,4.75,Ht);let i=zh(0,Ht,4.85,1.35,2.35,.95,1,.5);Om(0,i+.75,Ht);let e=hn(2.8,.78,(t,n,s)=>{Ln(t,0,0,n,s,s*.16),["\u5802","\u7960","\u65CF","\u5B8B"].forEach((r,o)=>Xn(t,r,n*.17+o*n*.22,s/2,s*.52))},{depth:.05});e.position.set(0,4.2,Ht+.23),ht.add(e),Bm("\u90E1\u570B\u516C\u5E9C",5.55,Ht+.8,2.4,.62),Im("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB",2.25,2.45,Ht+.6,.62,3.1),Im("\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE",-2.25,2.45,Ht+.6,.62,3.1)}Bm("\u5B8B\u5B97\u5BB6\u65CF",4.72,6.75,3.3,.82);function a2(i){Je(3.8,.3,.9,Jt,0,.15,i),Je(3.4,.35,.6,wo,0,.47,i),Je(3,1.55,.34,Is,0,1.42,i);for(let e of[-1,1])Je(.34,2,.46,Is,e*1.66,1.64,i),dt(fs([[0,0],[.24,0],[.28,.1],[.08,.28],[0,.45]],20),Hi,e*1.66,2.64,i);Je(3.3,.16,.5,Hi,0,2.27,i),zm(0,i,2.38,1.7,.45);for(let e of[1,-1]){let t=hn(2.7,1.35,(n,s,r)=>{Ln(n,0,0,s,r,r*.13),n.strokeStyle=_n(230),n.lineWidth=r*.035,n.beginPath(),n.arc(s/2,r/2,r*.3,0,7),n.stroke(),Xn(n,e>0?"\u798F":"\u58FD",s/2,r/2,r*.36);for(let o of[-1,1])wi(n,s/2+o*s*.31,r/2,r*.14),In(n,s/2+o*r*.36,r*.3,s/2+o*s*.42,r*.3,r*.07,3),In(n,s/2+o*r*.36,r*.7,s/2+o*s*.42,r*.7,r*.07,3)},{depth:.06});t.position.set(0,1.45,i+e*.2),e<0&&(t.rotation.y=Math.PI),ht.add(t)}}var Gm=[];function c2(i,e){Je(2.2,.22,2.2,Jt,i,.11,e),Je(1.6,.22,1.6,Jt,i,.33,e);for(let n=0;n<3;n++){let s=n*2.094+Math.PI/2,r=Math.cos(s),o=Math.sin(s);Tn([[i+r*.5,1.15,e+o*.5],[i+r*.76,.86,e+o*.76],[i+r*.55,.62,e+o*.55],[i+r*.68,.45,e+o*.68]],.17,.09,Lh,ht,24)}dt(fs([[0,.85],[.55,.9],[.85,1.15],[.92,1.45],[.76,1.66],[.7,1.76],[.88,1.84],[.9,1.93],[.74,1.93],[.66,1.78],[0,1.76]],80),Lh,i,0,e);for(let[n,s]of[[.87,1.18],[.9,1.5],[.89,1.93]]){let r=dt(new xt(n,.03,8,72),Eo,i,s,e);r.rotation.x=Math.PI/2}for(let n of[-1,1])Tn([[i+n*.82,1.6,e],[i+n*1.2,1.78,e],[i+n*1.24,2.16,e],[i+n*.98,2.3,e],[i+n*.82,1.98,e]],.1,.07,Lh,ht,32);dt(Ro(.7,.7,.04,48),Et({color:10129542,roughness:1}),i,1.8,e);let t=[];for(let n=0;n<30;n++){let s=Ae()*6.28,r=Math.sqrt(Ae())*.42;t.push({p:It(i+Math.cos(s)*r,2.01,e+Math.sin(s)*r),r:[Math.sin(s)*r*.35,0,-Math.cos(s)*r*.35]})}qi(Ro(.0045,.0045,.42,5),Et({color:9196326,roughness:.9}),t),qi(ds(.0065),Et({color:12735774,emissive:13777928,emissiveIntensity:1.2}),t.map(n=>({p:It(n.p.x+Math.sin(n.r[2])*-.21,n.p.y+.21,n.p.z+Math.sin(n.r[0])*.21)})),!1),Gm.push(It(i,2.5,e))}c2(0,11.2);function l2(i,e,t){let n=new Ye;n.position.set(i,0,e),n.rotation.y=t,ht.add(n),Je(1.7,.2,.9,Jt,0,.1,0,n),wh({mesh:dt,mat:Ls,y:.18,k:.66,ry:-Math.PI/2,parent:n}),Je(1.1,1.6,.22,Jt,0,1.45,0,n),dt(Ro(.55,.55,.22,32,1),Jt,0,2.25,0,n).rotation.x=Math.PI/2;let s=Wi(512,768,(r,o,a)=>{r.fillStyle="#77736a",r.fillRect(0,0,o,a),Fh(r,o,a,3e3,.25),r.strokeStyle="#3b372f",r.lineWidth=10,r.strokeRect(20,20,o-40,a-40),r.fillStyle="#2c2821",r.textAlign="center",r.font="90px Tho, serif",r.fillText("\u529F\u5FB7",o/2,120),r.font="30px Tho, serif";for(let c=0;c<9;c++)for(let l=0;l<14;l++)r.fillText("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE"[Ae()*14|0],70+c*47,210+l*37)});dt(new Bt(.95,1.45),Et({map:s,roughness:.8}),0,1.45,.115,n)}function h2(i,e){Je(1.5,.3,1.5,Jt,i,.15,e),Je(1.15,1.2,1.15,wo,i,.9,e),Je(.55,.6,1.18,Et({color:853508}),i,.72,e),dt(ds(.16),Et({color:16742944,emissive:16734728,emissiveIntensity:3}),i,.5,e+.45).scale.y=.5,Je(1.35,.12,1.35,Qn,i,1.56,e),zh(i,e,1.65,.2,.85,.85,.7,.3),dt(fs([[0,0],[.14,0],[.18,.12],[.06,.24],[.1,.32],[0,.44]],16),Ls,i,2.4,e)}function u2(i,e){Je(.55,.2,.55,Jt,i,.1,e),dt(Ro(.12,.17,.9,8),Ls,i,.65,e),Je(.5,.1,.5,Jt,i,1.15,e),Je(.34,.36,.34,Et({color:16769704,emissive:16756816,emissiveIntensity:.9}),i,1.38,e);for(let t of[-1,1])for(let n of[-1,1])Je(.07,.4,.07,Jt,i+t*.18,1.38,e+n*.18);dt(new sn(.48,.34,4),Ls,i,1.76,e).rotation.y=Math.PI/4,dt(ds(.09),Ls,i,1.97,e)}for(let i of[-1,1])for(let e of[9,14.2,20.4,25.4])u2(i*5,e);var km=[];for(let i of[-1,1])for(let e of[5.6,7.4,9.2]){dt(fs([[0,0],[.26,0],[.42,.22],[.36,.46],[.4,.52],[0,.48]],24),Et({color:3099243,roughness:.2}),i*e,0,7.6),Tn([[i*e,.45,7.6],[i*e+.14,.75,7.6],[i*e-.08,1,7.6],[i*e,1.2,7.6]],.07,.025,ui,ht,16,6);for(let[n,s,r]of[[.22,.8,.22],[-.24,1.02,.2],[0,1.28,.25]])for(let o=0;o<150;o++){let a=Ae()*6.28,c=Math.sqrt(Ae())*r;km.push({p:It(i*e+n+Math.cos(a)*c,s+(Ae()-.5)*.1+(r-c)*.25,7.6+Math.sin(a)*c),r:[Ae()*.8-.4,Ae()*6,0],c:[4025128,5078318,3431458][Ae()*3|0]})}}function Vm(i,e,t){let n=new Bt(e,i,2,8);n.translate(0,i/2,0);let s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)/i;s.setX(r,s.getX(r)*Math.sin(Math.PI*(.06+o*.92))),s.setZ(r,-t*o*o*i-Math.abs(s.getX(r))*.35)}return n.computeVertexNormals(),n}var cf=Et({color:16777215,roughness:.65,side:ft}),lf=[],Hm=[];function tc(i,e,t){Tn([[i,0,e],[i+.06,t*.5,e],[i-.03,t,e]],.17,.12,Et({map:Xi,color:10986893,roughness:.9}),ht,24,12);for(let n=.35;n<t-.4;n+=.32){let s=dt(new xt(.155-n/t*.035,.014,6,20),nc,i+.05*Math.sin(n/t*3),n,e);s.rotation.x=Math.PI/2}Tn([[i-.03,t,e],[i-.03,t+.9,e]],.13,.08,Et({color:7311162,roughness:.5}),ht,8,12);for(let n=0;n<11;n++){let s=n*2.4,r=2.1+Ae()*.6,o=.6+Ae()*.7,a=It(Math.cos(s),0,Math.sin(s)),c=l=>It(i-.03,t+.85,e).addScaledVector(a,r*l).add(It(0,o*Math.sin(l*2.2)-l*l*.9,0));Tn([0,.33,.66,1].map(l=>c(l).toArray()),.035,.008,Et({color:5599788}),ht,16,6);for(let l=2;l<30;l++)for(let h of[-1,1]){let u=l/30,f=It(-a.z*h,-.45,a.x*h).addScaledVector(a,.7).normalize(),d=new Tt().setFromUnitVectors(It(0,1,0),f),p=Math.sin(Math.PI*u)*.75+.3;lf.push({p:c(u),q:d,s:[p,p,p],c:[5208612,6130220,4483872][Ae()*3|0]})}}for(let n=0;n<26;n++)dt(ds(.055),Et({color:9086266,roughness:.4}),i+Ae()*.4-.2,t-.05-Ae()*.4,e+Ae()*.4-.2)}for(let i of[-1,1])tc(i*11.3,7,6.2),tc(i*10.6,12,5.4),tc(i*11.6,17.5,6.8),tc(i*11,22.8,5.8),tc(i*11.5,27,6.4);function Wm(i,e){let t=Et({map:Xi,color:11774096,roughness:.95}),n=(s,r,o,a,c)=>{let l=s.clone().addScaledVector(r,o),h=s.clone().lerp(l,.5).add(It(Ae()*.3-.15,Ae()*.15,Ae()*.3-.15));if(Tn([s.toArray(),h.toArray(),l.toArray()],a,a*.68,t,ht,10,8),c>0)for(let u=0;u<3;u++){let f=u*2.09+Ae();n(l,It(Math.cos(f)*.75,.6+Ae()*.4,Math.sin(f)*.75).normalize(),o*.74,a*.66,c-1)}else{for(let u=0;u<16;u++){let f=u*2.4,d=new Tt().setFromUnitVectors(It(0,1,0),It(Math.cos(f),.15+Ae()*.6,Math.sin(f)).normalize());lf.push({p:l.clone(),q:d,s:[1.9,1.05,1],c:[4155942,5406509,3562016][Ae()*3|0]})}for(let u=0;u<6;u++){let f=l.clone().add(It(Ae()*.3-.15,.2+Ae()*.12,Ae()*.3-.15));for(let d=0;d<5;d++)Hm.push({p:f,r:[-1.25,d*1.2566,0],c:16643812});dt(ds(.022),Et({color:15910202,emissive:3811328}),f.x,f.y+.012,f.z)}}};n(It(i,0,e),It(.05,1,0).normalize(),1.2,.26,2)}Wm(-10,10);Wm(8.6,15);h2(9.6,9.5);var f2=()=>{l2(-9.2,13.5,Math.PI/2.4),a2(16.6),o2()};qi(new Bt(.09,.06),cf,km);var Xm=[];for(let i=0;i<75;i++){let e=i%3,t=e===0?-15-Ae()*14:e===1?15+Ae()*14:Ae()*46-23,n=e===2?-27-Ae()*14:Ae()*52-24,s=3+Ae()*4.5;if(!(e===1&&n<14)){Tn([[t,0,n],[t+Ae()-.5,s*.6,n+Ae()-.5]],.16,.06,ui,ht,4,5);for(let r=0;r<(He?90:300);r++){let o=Ae()*6.28,a=Math.acos(Ae()*2-1),c=Math.cbrt(Ae())*(1.3+s*.18);Xm.push({p:It(t+Math.sin(a)*Math.cos(o)*c,s*.72+Math.cos(a)*c*.8,n+Math.sin(a)*Math.sin(o)*c),r:[Ae()*3,Ae()*3,Ae()*3],c:[3101216,4287016,5668911,2770972][Ae()*4|0]})}}}qi(new Bt(.34,.16).scale(He?1.8:1,He?1.8:1,1),cf,Xm,!He);qi(Vm(.55,.11,.25),cf,lf);qi(Vm(.1,.065,-.25),Et({color:16777215,roughness:.5,side:ft,emissive:2762780}),Hm,!1);var Gh;{let i=Ht+3.2,e=7.5,t=[];for(let n=0;n<=64;n++){let s=n/64*Math.PI;t.push([Math.cos(s)*e,.2,i+Math.sin(s)*e])}Tn(t,.22,.22,Jt,ht,120),Je(e*2+.4,.32,.4,Jt,0,.14,i);for(let n=0;n<=14;n++){let s=-e+n*e*2/14;Je(.16,.7,.16,Jt,s,.55,i-.05),dt(ds(.11),Ls,s,.98,i-.05)}Je(e*2,.1,.1,Jt,0,.72,i-.05),Gh=bm({S:ht,inst:qi,V3:It,Z:i,Rr:e})}var qm=Wi(128,128,i=>{for(let e=0;e<26;e++){let t=34+Ae()*60,n=34+Ae()*60,s=14+Ae()*24,r=i.createRadialGradient(t,n,0,t,n,s);r.addColorStop(0,"rgba(255,255,255,.11)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}}),d2=Array.from({length:140},(i,e)=>{let t=new vi(new si({map:qm,transparent:!0,depthWrite:!1,opacity:0,color:15131358}));return ht.add(t),{s:t,a:e/140*6}}),Ao=He?{render:()=>Kt.render(ht,hi),setSize(){},setPixelRatio(){},addPass(){}}:new gh(Kt,new rn(1,1,{type:mn,samples:4}));Ao.setPixelRatio(Kt.getPixelRatio());He||(Ao.addPass(new xh(ht,hi)),Ao.addPass(new fo(new Me(512,512),.18,.5,.96)),Ao.addPass(new _h));var nf={toancanh:[27,25,52,0,1.5,3,18],cong:[0,4.2,45,0,3.4,29,6.4],san:[0,8.8,24.6,0,1.4,4,9.5,1],luhuong:[3.6,3.2,16,-.2,1.7,10.7,2.2],tienduong:[0,3.2,11.5,0,2.4,-6,5.5],tdtrong:[0,2.45,4.1,0,1.6,-1,2.8,1.05],chiengtrong:[2.7,2.8,1.8,5.9,1.7,-1.5,1.7,1],trongchuong:[-2.7,2.8,1.8,-5.9,1.7,-1.5,1.7,1],trungduong:[0,3.5,-4.9,0,2.15,-9.2,2.2,1.2],haucung:[0,3.55,-14.7,0,3.25,-19.3,1.45,1.1],phan:[4.3,3.1,4.1,8.2,1.85,1.1,1.8,1],banda:[-3.6,3.2,20.2,-8,.6,16,2,1.1],maigo:[0,1.9,4.5,0,4.1,-.4,1.2,1],ho:[2.5,4.6,42.5,0,.2,35.2,4.2,1],le_tien:[0,3,3.2,0,1.3,.55,1.25,1.75],le_trung:[0,3.55,-5,0,1.85,-7.6,1.25,1.75],le_hau:[0,3.7,-16.2,0,2.15,-18.6,.85,1.75],thanlinh:[-5.6,2.9,3.9,-7.2,1.8,.1,1.2,1],thodia:[5.6,2.9,3.9,7.2,1.8,.1,1.2,1],anhhung:[-5.3,3.5,-6.6,-6.25,3.05,-9.4,.9,1],thanhtuong:[-6.13,3.99,-8.55,-6.25,3.86,-9.4,.21,1.4],bacho:[4.9,3.1,-6.95,6.25,2.55,-9.4,.9,1],chieumuc:[2.5,3.6,-15.2,4.6,2.7,-19.1,1.2,1],bacap:[31,11,-5,0,2.6,-8,13]},pr="cong",Dh=0,Uh=0,bo=!0,Lm=It(0,0,0),So=It(0,0,0),To=It(0,0,0),Nh=It(0,0,0);function p2(){let i=nf[pr];Nh.set(i[3],i[4],i[5]),To.set(i[0],i[1],i[2]).sub(Nh);let e=i[6]/(Math.tan(hi.fov*Math.PI/360)*hi.aspect),t=To.length();e>t&&To.multiplyScalar(Math.min(e,t*(i[7]||(pr==="san"||pr==="tienduong"||pr==="luhuong"?1.15:2.2)))/t),To.add(Nh),i[1]<6&&(To.y=i[1])}var mr=null,sf=0,li=Tm({C:hi,box:Ei,S:ht,onHuong:i=>window.NhaTho.huong(i),onCa:(i,e,t)=>Gh.choAn(i,e,t),ao:{z:Ht+3.2,r:7.5}});Ei.addEventListener("pointerdown",i=>{li.on||(mr=i.clientX,sf=i.clientY,Ei.setPointerCapture(i.pointerId))});Ei.addEventListener("pointermove",i=>{mr!==null&&(Dh=Math.max(-1.2,Math.min(1.2,Dh+(i.clientX-mr)*.005)),Uh=Math.max(-.35,Math.min(.5,Uh+(i.clientY-sf)*.004)),mr=i.clientX,sf=i.clientY)});Ei.addEventListener("pointerup",()=>mr=null);Ei.addEventListener("pointercancel",()=>mr=null);function Ym(){let i=Ei.clientWidth,e=Ei.clientHeight;Kt.setSize(i,e,!1),Ao.setSize(i,e),Kt.domElement.style.width=i+"px",Kt.domElement.style.height=e+"px",hi.aspect=i/e,hi.fov=document.body.classList.contains("walk")?i<e?66:52:i<e?58:42,hi.updateProjectionMatrix()}new ResizeObserver(Ym).observe(Ei);Ym();var Ai=null,Ps=null,Nm=performance.now();function Zm(i){let e=Math.min(.05,(i-Nm)/1e3);Nm=i;let t=i/1e3;p2();let n=bo?1:1-Math.pow(.12,e);if(bo=!1,Lm.lerp(To,n),So.lerp(Nh,n),!li.on){let s=Lm.clone().sub(So),r=s.length(),o=Math.atan2(s.x,s.z)-Dh,a=Math.max(.02,Math.min(1.4,Math.asin(s.y/r)+Uh));hi.position.set(So.x+r*Math.cos(a)*Math.sin(o),So.y+r*Math.sin(a),So.z+r*Math.cos(a)*Math.cos(o)),hi.lookAt(So)}li.on&&li.tick(e);for(let s of d2){let r=(t*.7+s.a)%6,o=r/6,a=Gm[0];s.s.position.set(a.x+Math.sin(r*1.6+s.a)*.25*o+o*o*.9,a.y+r*.55,a.z+Math.cos(r*1.3+s.a*2)*.2*o);let c=.12+o*1.1;s.s.scale.set(c,c*1.4,1),s.s.material.opacity=Math.min(1,o*8)*(1-o)*.28}Gh.tick(e,t),Ps&&Ps.tick(t),Ai&&Ai.tick(e,t),Ao.render(),requestAnimationFrame(Zm)}new FontFace("Tho","url("+jp+")").load().then(i=>document.fonts.add(i)).catch(()=>{}).then(()=>{f2(),Ps=lm({S:ht,mesh:dt,bx:Je,cyl:Ro,lathe:fs,ball:ds,tube:Tn,rb:Bh,inst:qi,wood:ui,lacq:Oh,gold:Eo,bronze:Lh,M:Et,V3:It});let i=new Set(Gh.meshes);Object.values(Ps.dang).flatMap(t=>Object.values(t)).forEach(t=>{Q0(t,new Set),t.traverse(n=>n.isMesh&&i.add(n))}),Q0(ht,i),Kt.shadowMap.needsUpdate=!0,Ai=um({S:ht,C:hi,R:Kt,box:Ei,sun:Ds,hemi:ZM,skyMat:of,smokeT:qm,sunDir:rf}),window.NhaTho.ready=!0,requestAnimationFrame(Zm)});window.NhaTho={view(i,e){nf[i]&&(li.on&&(li.set(!1),bo=!0),pr=i,Dh=Uh=0,e&&(bo=!0),Ai&&Ai.stop(i))},mode(i){Ai&&Ai.mode(i),Kt.shadowMap.needsUpdate=!0},muc:_0,dang(i,e,t){let n=Ps&&Ps.dang[i];!n||!n[e]||(n[e].visible=t,Kt.shadowMap.needsUpdate=!0)},daDang(i){let e=Ps&&Ps.dang[i];return e?Object.keys(e).filter(t=>e[t].visible):[]},huong(i){return Ai?Ai.thap({tien:"huong1",trung:"huong2",hau:"huong3"}[i]):!1},cam(i,e){li.set(!1),pr="_",nf._=[...i,...e,.1,1],bo=!0},get info(){Kt.info.autoReset=!1,Kt.info.reset(),Kt.render(ht,hi);let i={calls:Kt.info.render.calls,tris:Kt.info.render.triangles};return Kt.info.autoReset=!0,i},walk(i){li.set(i,pr),mr=null,i||(bo=!0),Ai&&Ai.stop(null)},lam(i){li.lam(i)},nguoi(i){return i?li.chon(i):li.loai},get pos(){return li.pos},ready:!1};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
