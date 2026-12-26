(()=>{var yd=0,Ph=1,vd=2;var sr=1,Md=2,to=3,Wn=0,Sn=1,pt=2,as=0,no=1,cs=2,Ih=3,Lh=4,Sd=5;var rr=100,Td=101,bd=102,wd=103,Ad=104,Ed=200,Cd=201,Rd=202,Pd=203,Nh=204,Dh=205,Id=206,Ld=207,Nd=208,Dd=209,Ud=210,Fd=211,Od=212,Bd=213,zd=214,Vc=0,Hc=1,Wc=2,Dr=3,Xc=4,qc=5,Yc=6,Kc=7,Uh=0,Gd=1,kd=2,Ui=0,Aa=1,Ea=2,Ca=3,or=4,Ra=5,Pa=6,Ia=7,xh="attached",Vd="detached",Fh=300,ls=301,bs=302,La=303,Na=304,Fn=1e3,ti=1001,Ur=1002,Ht=1003,io=1004;var Da=1005;var fn=1006,xl=1007;var Fi=1008;var Xn=1009,Oh=1010,Bh=1011,so=1012,_l=1013,Mi=1014,Rn=1015,pn=1016,yl=1017,vl=1018,ar=1020,zh=35902,Gh=35899,kh=1021,Vh=1022,ri=1023,Li=1026,Oi=1027,Ml=1028,Sl=1029,ws=1030,Tl=1031;var bl=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,wl=35840,Al=35841,El=35842,Cl=35843,Rl=36196,Pl=37492,Il=37496,Ll=37488,Nl=37489,za=37490,Dl=37491,Ul=37808,Fl=37809,Ol=37810,Bl=37811,zl=37812,Gl=37813,kl=37814,Vl=37815,Hl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Kl=37821,Zl=36492,Jl=36494,$l=36495,jl=36283,Ql=36284,Ga=36285,eu=36286,Hd=2200,Wd=2201,tu=2202,Xs=2300,qs=2301,Gc=2302,_h=2303,Hs=2400,Ws=2401,Zo=2402,nu=2500,Xd=2501,Hh=0,ka=1,ro=2,qd=3200;var iu=0,Yd=1,Si="",Rt="srgb",On="srgb-linear",Jo="linear",Ut="srgb";var kc=7680;var Kd=519,Zd=512,Jd=513,$d=514,Wh=515,jd=516,Qd=517,Xh=518,qh=519,Yh=35044;var Kh="300 es",ni=2e3,Fr=2001;function jm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Qm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qm.Float16Array=Float16Array);function eg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ep(){let i=Or("canvas");return i.style.display="block",i}var vf={},Br=null;function $o(...i){let e="THREE."+i.shift();Br?Br("log",e,...i):console.log(e,...i)}function tp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=tp(i);let e="THREE."+i.shift();if(Br)Br("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=tp(i);let e="THREE."+i.shift();if(Br)Br("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ii(...i){let e=i.join(" ");e in vf||(vf[e]=!0,tt(...i))}function np(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ip={[Vc]:Vc,[Wc]:Yc,[Xc]:Xc,[Dr]:qc,[Hc]:Hc,[Yc]:Wc,[Kc]:Kc,[qc]:Dr},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mf=1234567,Xo=Math.PI/180,Ys=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function Zh(i,e){return(i%e+e)%e}function tg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ng(i,e,t){return i!==e?(t-i)/(e-i):0}function qo(i,e,t){return(1-t)*i+t*e}function ig(i,e,t,n){return qo(i,e,1-Math.exp(-t*n))}function sg(i,e=1){return e-Math.abs(Zh(i,e*2)-e)}function rg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function og(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ag(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cg(i,e){return i+Math.random()*(e-i)}function lg(i){return i*(.5-Math.random())}function ug(i){i!==void 0&&(Mf=i);let e=Mf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hg(i){return i*Xo}function fg(i){return i*Ys}function dg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function pg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Va(i){return Math.pow(2,Math.floor(Math.log2(i)))}function mg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*u,a*l);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function su(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $h(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ru={DEG2RAD:Xo,RAD2DEG:Ys,generateUUID:Ti,clamp:xt,euclideanModulo:Zh,mapLinear:tg,inverseLerp:ng,lerp:qo,damp:ig,pingpong:sg,smoothstep:rg,smootherstep:og,randInt:ag,randFloat:cg,randFloatSpread:lg,seededRandom:ug,degToRad:hg,radToDeg:fg,isPowerOfTwo:dg,ceilPowerOfTwo:pg,floorPowerOfTwo:Va,setQuaternionFromProperEuler:mg,normalize:$h,denormalize:Jh},Me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||c!==h||l!==d||u!==p){let m=c*h+l*d+u*p+f*_;m<0&&(h=-h,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let A=Math.acos(m),F=Math.sin(A);g=Math.sin(g*A)/F,a=Math.sin(a*A)/F,c=c*g+h*a,l=l*g+d*a,u=u*g+p*a,f=f*g+_*a}else{c=c*g+h*a,l=l*g+d*a,u=u*g+p*a,f=f*g+_*a;let A=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=A,l*=A,u*=A,f*=A}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-a*d,e[t+2]=l*p+u*d+a*h-c*f,e[t+3]=u*p-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ku.copy(this).projectOnVector(e),this.sub(ku)}reflect(e){return this.sub(ku.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ku=new J,Sf=new Tt,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],A=s[1],F=s[4],P=s[7],w=s[2],T=s[5],x=s[8];return r[0]=o*_+a*A+c*w,r[3]=o*m+a*F+c*T,r[6]=o*g+a*P+c*x,r[1]=l*_+u*A+f*w,r[4]=l*m+u*F+f*T,r[7]=l*g+u*P+f*x,r[2]=h*_+d*A+p*w,r[5]=h*m+d*F+p*T,r[8]=h*g+d*P+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,d=l*r-o*c,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vu.makeScale(e,t)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vu.makeRotation(-e)),this}translate(e,t){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vu=new ut,Tf=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gg(){let i={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ut&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[On]:{primaries:e,whitePoint:n,transfer:Jo,toXYZ:Tf,fromXYZ:bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Tf,fromXYZ:bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var gt=gg();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,Zc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Or("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ji(t[n]/255)*255):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xg=0,zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hu(s[o].image)):r.push(Hu(s[o]))}else r=Hu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var _g=0,Wu=new J,dn=class i extends _i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=fn,o=Fi,a=ri,c=Xn,l=i.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Ti(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Fh;dn.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let F=(l+1)/2,P=(d+1)/2,w=(g+1)/2,T=(u+h)/4,x=(f+_)/4,C=(p+m)/4;return F>P&&F>w?F<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(F),s=T/n,r=x/n):P>w?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=T/s,r=C/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=C/r),this.set(n,s,r,t),this}let A=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(A)<.001&&(A=1),this.x=(m-p)/A,this.y=(f-_)/A,this.z=(h-u)/A,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jc=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Jc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jo=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,f,h,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,h,d,p,_,m)}set(e,t,n,s,r,o,a,c,l,u,f,h,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,p=l*u,_=l*f;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,p=l*u,_=l*f;t[0]=h-_*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+_,t[1]=c*f,t[5]=_*l+h,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){let h=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+_,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yg,e,vg)}lookAt(e,t,n){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),ps.crossVectors(n,Yn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),ps.crossVectors(n,Yn)),ps.normalize(),rc.crossVectors(Yn,ps),s[0]=ps.x,s[4]=rc.x,s[8]=Yn.x,s[1]=ps.y,s[5]=rc.y,s[9]=Yn.y,s[2]=ps.z,s[6]=rc.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],A=n[3],F=n[7],P=n[11],w=n[15],T=s[0],x=s[4],C=s[8],X=s[12],B=s[1],$=s[5],te=s[9],j=s[13],ee=s[2],oe=s[6],se=s[10],re=s[14],he=s[3],K=s[7],Z=s[11],U=s[15];return r[0]=o*T+a*B+c*ee+l*he,r[4]=o*x+a*$+c*oe+l*K,r[8]=o*C+a*te+c*se+l*Z,r[12]=o*X+a*j+c*re+l*U,r[1]=u*T+f*B+h*ee+d*he,r[5]=u*x+f*$+h*oe+d*K,r[9]=u*C+f*te+h*se+d*Z,r[13]=u*X+f*j+h*re+d*U,r[2]=p*T+_*B+m*ee+g*he,r[6]=p*x+_*$+m*oe+g*K,r[10]=p*C+_*te+m*se+g*Z,r[14]=p*X+_*j+m*re+g*U,r[3]=A*T+F*B+P*ee+w*he,r[7]=A*x+F*$+P*oe+w*K,r[11]=A*C+F*te+P*se+w*Z,r[15]=A*X+F*j+P*re+w*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],A=c*d-l*h,F=a*d-l*f,P=a*h-c*f,w=o*d-l*u,T=o*h-c*u,x=o*f-a*u;return t*(_*A-m*F+g*P)-n*(p*A-m*w+g*T)+s*(p*F-_*w+g*x)-r*(p*P-_*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],A=t*a-n*o,F=t*c-s*o,P=t*l-r*o,w=n*c-s*a,T=n*l-r*a,x=s*l-r*c,C=u*_-f*p,X=u*m-h*p,B=u*g-d*p,$=f*m-h*_,te=f*g-d*_,j=h*g-d*m,ee=A*j-F*te+P*$+w*B-T*X+x*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let oe=1/ee;return e[0]=(a*j-c*te+l*$)*oe,e[1]=(s*te-n*j-r*$)*oe,e[2]=(_*x-m*T+g*w)*oe,e[3]=(h*T-f*x-d*w)*oe,e[4]=(c*B-o*j-l*X)*oe,e[5]=(t*j-s*B+r*X)*oe,e[6]=(m*P-p*x-g*F)*oe,e[7]=(u*x-h*P+d*F)*oe,e[8]=(o*te-a*B+l*C)*oe,e[9]=(n*B-t*te-r*C)*oe,e[10]=(p*T-_*P+g*A)*oe,e[11]=(f*P-u*T-d*A)*oe,e[12]=(a*X-o*$-c*C)*oe,e[13]=(t*$-n*X+s*C)*oe,e[14]=(_*F-p*w-m*A)*oe,e[15]=(u*w-f*F+h*A)*oe,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,d=r*u,p=r*f,_=o*u,m=o*f,g=a*f,A=c*l,F=c*u,P=c*f,w=n.x,T=n.y,x=n.z;return s[0]=(1-(_+g))*w,s[1]=(d+P)*w,s[2]=(p-F)*w,s[3]=0,s[4]=(d-P)*T,s[5]=(1-(h+g))*T,s[6]=(m+A)*T,s[7]=0,s[8]=(p+F)*x,s[9]=(m-A)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),c=gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let l=1/o,u=1/a,f=1/c;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,t.setFromRotationMatrix(di),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=ni,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===ni)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Fr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ni,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===ni)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Fr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new J,di=new rt,yg=new J(0,0,0),vg=new J(1,1,1),ps=new J,rc=new J,Yn=new J,wf=new rt,Af=new Tt,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Af.setFromEuler(this),this.setFromQuaternion(Af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mg=0,Ef=new J,xr=new Tt,qi=new rt,oc=new J,Io=new J,Sg=new J,Tg=new Tt,Cf=new J(1,0,0),Rf=new J(0,1,0),Pf=new J(0,0,1),If={type:"added"},bg={type:"removed"},_r={type:"childadded",child:null},Xu={type:"childremoved",child:null},qu=!0,Yu=!0,Yt=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new Zn,n=new Tt,s=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new ut}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=qu,this.matrixWorldAutoUpdate=Yu,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Cf,e)}rotateY(e){return this.rotateOnAxis(Rf,e)}rotateZ(e){return this.rotateOnAxis(Pf,e)}translateOnAxis(e,t){return Ef.copy(e).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cf,e)}translateY(e){return this.translateOnAxis(Rf,e)}translateZ(e){return this.translateOnAxis(Pf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oc.copy(e):oc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Io,oc,this.up):qi.lookAt(oc,Io,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(qi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(If),_r.child=e,this.dispatchEvent(_r),_r.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bg),Xu.child=e,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(If),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,Sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,Tg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yu=e}};Yt.DEFAULT_UP=new J(0,1,0);var Ye=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},wg={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Ku(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Zh(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ku(o,r,e+1/3),this.g=Ku(o,r,e),this.b=Ku(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return gt.workingToColorSpace(Cn.copy(this),e),Math.round(xt(Cn.r*255,0,255))*65536+Math.round(xt(Cn.g*255,0,255))*256+Math.round(xt(Cn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Rt){gt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Bs),pi.s===0&&(pi.h=Bs.h),Bs.s===0&&(Bs.h=pi.h);let n=qo(pi.h,Bs.h,t),s=qo(pi.s,Bs.s,t),r=qo(pi.l,Bs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Xe;Xe.NAMES=sp;var Qo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vr=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new J,Yi=new J,Zu=new J,Ki=new J,yr=new J,vr=new J,Lf=new J,Ju=new J,$u=new J,ju=new J,Qu=new Nt,eh=new Nt,th=new Nt,Hr=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),Yi.subVectors(n,t),Zu.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(Yi),c=mi.dot(Zu),l=Yi.dot(Yi),u=Yi.dot(Zu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,p=(o*u-a*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ki.x),c.addScaledVector(o,Ki.y),c.addScaledVector(a,Ki.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Qu.setScalar(0),eh.setScalar(0),th.setScalar(0),Qu.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,n),th.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Qu,r.x),o.addScaledVector(eh,r.y),o.addScaledVector(th,r.z),o}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Yi.subVectors(e,t),mi.cross(Yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),mi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,n),vr.subVectors(r,n),Ju.subVectors(e,n);let c=yr.dot(Ju),l=vr.dot(Ju);if(c<=0&&l<=0)return t.copy(n);$u.subVectors(e,s);let u=yr.dot($u),f=vr.dot($u);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(yr,o);ju.subVectors(e,r);let d=yr.dot(ju),p=vr.dot(ju);if(p>=0&&d<=p)return t.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(vr,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return Lf.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Lf,a);let g=1/(m+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(yr,o).addScaledVector(vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ac.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ac.copy(n.boundingBox)),ac.applyMatrix4(e.matrixWorld),this.union(ac)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Lo),cc.subVectors(this.max,Lo),Mr.subVectors(e.a,Lo),Sr.subVectors(e.b,Lo),Tr.subVectors(e.c,Lo),!nh(Ag,Mr,Sr,Tr,cc)))return!1;ms.subVectors(Sr,Mr),gs.subVectors(Tr,Sr),zs.subVectors(Mr,Tr);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-zs.z,zs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,zs.z,0,-zs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-zs.y,zs.x,0];return nh(t,Mr,Sr,Tr,cc)?(lc.crossVectors(ms,gs),t=[lc.x,lc.y,lc.z],nh(t,Mr,Sr,Tr,cc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new J,new J,new J,new J,new J,new J,new J,new J],gi=new J,ac=new Bn,Mr=new J,Sr=new J,Tr=new J,ms=new J,gs=new J,zs=new J,Lo=new J,cc=new J,lc=new J,Gs=new J,Ag=[1,0,0,0,1,0,0,0,1];function nh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),c=e.dot(Gs),l=t.dot(Gs),u=n.dot(Gs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var an=new J,uc=new Me,Eg=0,$t=class extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?su(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uc.fromBufferAttribute(this,t),uc.applyMatrix3(e),this.setXY(t,uc.x,uc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.array)}};var Ks=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zs=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cg=new Bn,No=new J,ih=new J,kn=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(No,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(ih)),this.expandByPoint(No.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rg=0,ei=new rt,sh=new Yt,br=new J,Kn=new Bn,Do=new Bn,Ci=new J,hc=new J,fc=new J,ft=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jm(e)?Zs:Ks)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(hc.addVectors(this.boundingBox.min,Kn.min),fc.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(hc),this.boundingBox.expandByPoint(fc)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(hc.addVectors(Kn.min,Do.min),fc.addVectors(Kn.max,Do.max),Kn.expandByPoint(hc),Kn.expandByPoint(fc)):(Kn.expandByPoint(Do.min),Kn.expandByPoint(Do.max))}Kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ci.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ci));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ci.fromBufferAttribute(a,l),c&&(br.fromBufferAttribute(e,l),Ci.add(br)),s=Math.max(s,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $t(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let X=0;X<n.count;X++)a[X]=new J,c[X]=new J;let u=new J,f=new J,h=new J,d=new Me,p=new Me,_=new Me,m=new J,g=new J;function A(X,B,$){l[X]=l[B]=l[$]=1,u.fromBufferAttribute(n,X),f.fromBufferAttribute(n,B),h.fromBufferAttribute(n,$),d.fromBufferAttribute(r,X),p.fromBufferAttribute(r,B),_.fromBufferAttribute(r,$),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let te=1/(p.x*_.y-_.x*p.y);isFinite(te)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(te),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(te),a[X].add(m),a[B].add(m),a[$].add(m),c[X].add(g),c[B].add(g),c[$].add(g))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let X=0,B=F.length;X<B;++X){let $=F[X],te=$.start,j=$.count;for(let ee=te,oe=Math.min(e.count,te+j);ee<oe;ee+=3)A(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}let P=new J,w=new J,T=new J,x=new J;function C(X){T.fromBufferAttribute(s,X),x.copy(T);let B=a[X];P.copy(B),P.sub(T.multiplyScalar(T.dot(B))).normalize(),P.lengthSq()===0&&(Math.abs(x.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(x,P).normalize()),w.crossVectors(x,B);let te=w.dot(c[X])<0?-1:1;o.setXYZW(X,P.x,P.y,P.z,te)}for(let X=0,B=n.count;X<B;++X)l[X]&&C(X);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new J,r=new J,o=new J,a=new J,c=new J,l=new J,u=new J,f=new J;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ci.fromBufferAttribute(e,t),Ci.normalize(),e.setXYZ(t,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let g=0;g<u;g++)h[p++]=l[d++]}return new $t(h,u,f)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yh,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new J,ys=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?su(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$h(e,this.data.array)}},rh=new J,Pg=new J,Ig=new ut,xi=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rh.subVectors(n,t).cross(Pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ig.getNormalMatrix(e),s=this.coplanarPoint(rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Lg=0,zn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=no,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Dh,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kc,this.stencilZFail=kc,this.stencilZPass=kc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},si=class extends zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wr,Uo=new J,Ar=new J,Er=new J,Cr=new Me,Fo=new Me,rp=new rt,dc=new J,Oo=new J,pc=new J,Df=new Me,oh=new Me,Uf=new Me,yi=class extends Yt{constructor(e=new si){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Js(t,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new ys(n,3,0,!1)),wr.setAttribute("uv",new ys(n,2,3,!1))}this.geometry=wr,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&at('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ar.setFromMatrixScale(this.matrixWorld),rp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-Er.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;mc(dc.set(-.5,-.5,0),Er,o,Ar,s,r),mc(Oo.set(.5,-.5,0),Er,o,Ar,s,r),mc(pc.set(.5,.5,0),Er,o,Ar,s,r),Df.set(0,0),oh.set(1,0),Uf.set(1,1);let a=e.ray.intersectTriangle(dc,Oo,pc,!1,Uo);if(a===null&&(mc(Oo.set(-.5,.5,0),Er,o,Ar,s,r),oh.set(0,1),a=e.ray.intersectTriangle(dc,pc,Oo,!1,Uo),a===null))return;let c=e.ray.origin.distanceTo(Uo);c<e.near||c>e.far||t.push({distance:c,point:Uo.clone(),uv:Hr.getInterpolation(Uo,dc,Oo,pc,Df,oh,Uf,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function mc(i,e,t,n,s,r){Cr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Fo.x=r*Cr.x-s*Cr.y,Fo.y=s*Cr.x+r*Cr.y):Fo.copy(Cr),i.copy(e),i.x+=Fo.x,i.y+=Fo.y,i.applyMatrix4(rp)}var Ji=new J,ah=new J,gc=new J,xc=new J,vs=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ah.copy(e).add(t).multiplyScalar(.5),gc.copy(t).sub(e).normalize(),xc.copy(this.origin).sub(ah);let r=e.distanceTo(t)*.5,o=-this.direction.dot(gc),a=xc.dot(this.direction),c=-xc.dot(gc),l=xc.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*c-a,h=o*a-c,p=r*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ah).addScaledVector(gc,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,A=n.y-o.y,F=n.z-o.z,P=Math.abs(c),w=Math.abs(l),T=Math.abs(u),x,C,X,B,$,te,j,ee,oe,se,re,he;if(P>=w&&P>=T?(X=c,te=f,oe=p,he=g,c>=0?(x=l,C=u,B=h,$=d,j=_,ee=m,se=A,re=F):(x=u,C=l,B=d,$=h,j=m,ee=_,se=F,re=A)):w>=T?(X=l,te=h,oe=_,he=A,l>=0?(x=u,C=c,B=d,$=f,j=m,ee=p,se=F,re=g):(x=c,C=u,B=f,$=d,j=p,ee=m,se=g,re=F)):(X=u,te=d,oe=m,he=F,u>=0?(x=c,C=l,B=f,$=h,j=p,ee=_,se=g,re=A):(x=l,C=c,B=h,$=f,j=_,ee=p,se=A,re=g)),X===0)return null;let K=x/X,Z=C/X,U=1/X,R=B-K*te,O=$-Z*te,D=j-K*oe,I=ee-Z*oe,y=se-K*he,b=re-Z*he,L=y*I-b*D,W=R*b-O*y,G=D*O-I*R;if(s){if(L<0||W<0||G<0)return null}else if((L<0||W<0||G<0)&&(L>0||W>0||G>0))return null;let V=L+W+G;if(V===0)return null;let S=U*(L*te+W*oe+G*he);return(V>0?S<0:S>0)?null:this.at(S/V,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ff=new rt,ks=new vs,_c=new kn,Of=new J,yc=new J,vc=new J,Mc=new J,Bf=new J,zf=new J,Gf=new J,Sc=new Me,Tc=new Me,bc=new Me,ch=new Nt,wc=new Nt,kf=new J,Ac=new J,ot=class extends Yt{constructor(e=new ft,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){wc.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=c[l];f!==0&&(ch.fromBufferAttribute(o[l],t),a?wc.addScaledVector(ch,f):wc.addScaledVector(ch.sub(n),f))}n.add(wc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(r),ks.copy(e.ray).recast(e.near),!(_c.containsPoint(ks.origin)===!1&&(ks.intersectSphere(_c,Of)===null||ks.origin.distanceToSquared(Of)>(e.far-e.near)**2))&&(Ff.copy(r).invert(),ks.copy(e.ray).applyMatrix4(Ff),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],A=Math.max(m.start,d.start),F=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let P=A,w=F;P<w;P+=3){let T=a.getX(P),x=a.getX(P+1),C=a.getX(P+2);s=Ec(this,g,e,n,l,u,f,T,x,C),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let A=a.getX(m),F=a.getX(m+1),P=a.getX(m+2);s=Ec(this,o,e,n,l,u,f,A,F,P),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],A=Math.max(m.start,d.start),F=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let P=A,w=F;P<w;P+=3){let T=P,x=P+1,C=P+2;s=Ec(this,g,e,n,l,u,f,T,x,C),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let A=m,F=m+1,P=m+2;s=Ec(this,o,e,n,l,u,f,A,F,P),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ng(i,e,t,n,s,r,o,a){let c;if(e.side===Sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Wn,a),c===null)return null;Ac.copy(a),Ac.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ac);return l<t.near||l>t.far?null:{distance:l,point:Ac.clone(),object:i}}function Ec(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,yc),i.getVertexAttribute("position",c,vc),i.getVertexAttribute("position",l,Mc);let u=Ng(i,e,t,n,yc,vc,Mc,kf);if(u){let f=new J;Hr.getBarycoord(kf,yc,vc,Mc,f),s&&(i.getVertexAttribute("uv",a,Sc),i.getVertexAttribute("uv",c,Tc),i.getVertexAttribute("uv",l,bc),u.uv=new Me().addScaledVector(Sc,f.x).addScaledVector(Tc,f.y).addScaledVector(bc,f.z)),r&&(i.getVertexAttribute("uv1",a,Sc),i.getVertexAttribute("uv1",c,Tc),i.getVertexAttribute("uv1",l,bc),u.uv1=new Me().addScaledVector(Sc,f.x).addScaledVector(Tc,f.y).addScaledVector(bc,f.z)),o&&(i.getVertexAttribute("normal",a,Bf),i.getVertexAttribute("normal",c,zf),i.getVertexAttribute("normal",l,Gf),u.normal=new J().addScaledVector(Bf,f.x).addScaledVector(zf,f.y).addScaledVector(Gf,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new J,materialIndex:0};Hr.getNormal(yc,vc,Mc,h.normal),u.face=h,u.barycoord=f}return u}var Bo=new Nt,Vf=new Nt,Hf=new Nt,Wf=new Nt,zo=new Nt,Cc=new J,lh=new kn,Xf=new rt,uh=new vs,ea=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xh,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cc),this.boundingBox.expandByPoint(Cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cc),this.boundingSphere.expandByPoint(Cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lh.copy(this.boundingSphere),lh.applyMatrix4(s),e.ray.intersectsSphere(lh)!==!1&&(Xf.copy(s).invert(),uh.copy(e.ray).applyMatrix4(Xf),!(this.boundingBox!==null&&uh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,uh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(zo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,zo),n.x=zo.x,n.y=zo.y,n.z=zo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():tt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Vf.fromBufferAttribute(s.attributes.skinIndex,e),Hf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Bo.copy(t),t.set(0,0,0,0)):(Bo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Bo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Hf.getComponent(r);if(o!==0){let a=Vf.getComponent(r);Wf.copy(Bo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Wf,o)}}return t.isVector4&&(t.w=Bo.w),t.applyMatrix4(this.bindMatrixInverse)}},Wr=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xr=class extends dn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Ht,u=Ht,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qf=new rt,Dg=new rt,ta=class i{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){tt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Dg;qf.multiplyMatrices(a,t[r]),qf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xr(t,e,e,ri,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(tt("Skeleton: No bone found with UUID:",r),o=new Wr),this.bones.push(o),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Qi=class extends $t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new rt,Yf=new rt,Rc=[],Kf=new Bn,Ug=new rt,Go=new ot,ko=new kn,$s=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ug)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Kf.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),ko.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(n),e.ray.intersectsSphere(ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Yf.multiplyMatrices(n,Rr),Go.matrixWorld=Yf,Go.raycast(e,Rc);for(let o=0,a=Rc.length;o<a;o++){let c=Rc[o];c.instanceId=r,c.object=this,t.push(c)}Rc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,Ml,Rn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vs=new kn,Fg=new Me(.5,.5),Pc=new J,Ms=class{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],A=r[12],F=r[13],P=r[14],w=r[15];if(s[0].setComponents(l-o,d-u,g-p,w-A).normalize(),s[1].setComponents(l+o,d+u,g+p,w+A).normalize(),s[2].setComponents(l+a,d+f,g+_,w+F).normalize(),s[3].setComponents(l-a,d-f,g-_,w-F).normalize(),n)s[4].setComponents(c,h,m,P).normalize(),s[5].setComponents(l-c,d-h,g-m,w-P).normalize();else if(s[4].setComponents(l-c,d-h,g-m,w-P).normalize(),t===ni)s[5].setComponents(l+c,d+h,g+m,w+P).normalize();else if(t===Fr)s[5].setComponents(c,h,m,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=Fg.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pc.x=s.normal.x>0?e.max.x:e.min.x,Pc.y=s.normal.y>0?e.max.y:e.min.y,Pc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zf=new rt,jc=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(Zf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var qr=class extends zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Qc=new J,el=new J,Jf=new rt,Vo=new vs,Ic=new kn,hh=new J,$f=new J,js=class extends Yt{constructor(e=new ft,t=new qr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Qc.fromBufferAttribute(t,s-1),el.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qc.distanceTo(el);e.setAttribute("lineDistance",new We(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,e.ray.intersectsSphere(Ic)===!1)return;Jf.copy(s).invert(),Vo.copy(e.ray).applyMatrix4(Jf);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){let g=u.getX(_),A=u.getX(_+1),F=Lc(this,e,Vo,c,g,A,_);F&&t.push(F)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(d),g=Lc(this,e,Vo,c,_,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){let g=Lc(this,e,Vo,c,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Lc(this,e,Vo,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Qc.fromBufferAttribute(a,s),el.fromBufferAttribute(a,r),t.distanceSqToSegment(Qc,el,hh,$f)>n)return;hh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(hh);if(!(l<e.near||l>e.far))return{distance:l,point:$f.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var jf=new J,Qf=new J,na=class extends js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)jf.fromBufferAttribute(t,s),Qf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+jf.distanceTo(Qf);e.setAttribute("lineDistance",new We(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ia=class extends js{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Yr=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ed=new rt,yh=new vs,Nc=new kn,Dc=new J,sa=class extends Yt{constructor(e=new ft,t=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(s),Nc.radius+=r,e.ray.intersectsSphere(Nc)===!1)return;ed.copy(s).invert(),yh.copy(e.ray).applyMatrix4(ed);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=h,_=d;p<_;p++){let m=l.getX(p);Dc.fromBufferAttribute(f,m),td(Dc,m,c,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,_=d;p<_;p++)Dc.fromBufferAttribute(f,p),td(Dc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function td(i,e,t,n,s,r,o){let a=yh.distanceSqToPoint(i);if(a<t){let c=new J;yh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ra=class extends dn{constructor(e=[],t=ls,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rn=class extends dn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var es=class extends dn{constructor(e,t,n=Mi,s,r,o,a=Ht,c=Ht,l,u=Li,f=1){if(u!==Li&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oa=class extends es{constructor(e,t=Mi,n=ls,s,r,o=Ht,a=Ht,c,l=Li){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nn=class i extends ft{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(f,2));function p(_,m,g,A,F,P,w,T,x,C,X){let B=P/x,$=w/C,te=P/2,j=w/2,ee=T/2,oe=x+1,se=C+1,re=0,he=0,K=new J;for(let Z=0;Z<se;Z++){let U=Z*$-j;for(let R=0;R<oe;R++){let O=R*B-te;K[_]=O*A,K[m]=U*F,K[g]=ee,l.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[g]=T>0?1:-1,u.push(K.x,K.y,K.z),f.push(R/x),f.push(1-Z/C),re+=1}}for(let Z=0;Z<C;Z++)for(let U=0;U<x;U++){let R=h+U+oe*Z,O=h+U+oe*(Z+1),D=h+(U+1)+oe*(Z+1),I=h+(U+1)+oe*Z;c.push(R,O,I),c.push(O,D,I),he+=6}a.addGroup(d,he,X),d+=he,h+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var vn=class i extends ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new J,u=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ft=class i extends ft{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,_=[],m=n/2,g=0;A(),o===!1&&(e>0&&F(!0),t>0&&F(!1)),this.setIndex(u),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function A(){let P=new J,w=new J,T=0,x=(t-e)/n;for(let C=0;C<=r;C++){let X=[],B=C/r,$=B*(t-e)+e;for(let te=0;te<=s;te++){let j=te/s,ee=j*c+a,oe=Math.sin(ee),se=Math.cos(ee);w.x=$*oe,w.y=-B*n+m,w.z=$*se,f.push(w.x,w.y,w.z),P.set(oe,x,se).normalize(),h.push(P.x,P.y,P.z),d.push(j,1-B),X.push(p++)}_.push(X)}for(let C=0;C<s;C++)for(let X=0;X<r;X++){let B=_[X][C],$=_[X+1][C],te=_[X+1][C+1],j=_[X][C+1];(e>0||X!==0)&&(u.push(B,$,j),T+=3),(t>0||X!==r-1)&&(u.push($,te,j),T+=3)}l.addGroup(g,T,0),g+=T}function F(P){let w=p,T=new Me,x=new J,C=0,X=P===!0?e:t,B=P===!0?1:-1;for(let te=1;te<=s;te++)f.push(0,m*B,0),h.push(0,B,0),d.push(.5,.5),p++;let $=p;for(let te=0;te<=s;te++){let ee=te/s*c+a,oe=Math.cos(ee),se=Math.sin(ee);x.x=X*se,x.y=m*B,x.z=X*oe,f.push(x.x,x.y,x.z),h.push(0,B,0),T.x=oe*.5+.5,T.y=se*.5*B+.5,d.push(T.x,T.y),p++}for(let te=0;te<s;te++){let j=w+te,ee=$+te;P===!0?u.push(ee,ee+1,j):u.push(ee+1,ee,j),C+=3}l.addGroup(g,C,P===!0?1:2),g+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cn=class i extends Ft{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Me:new J);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,s=[],r=[],o=[],a=new J,c=new rt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new J)}r[0]=new J,o[0]=new J;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(xt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tl=class extends Kr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var nd=new J,id=new J,fh=new jh,dh=new jh,ph=new jh,zt=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new J){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(id.subVectors(s[0],s[1]).add(s[0]),l=id);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),fh.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,p,_,m),dh.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,p,_,m),ph.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),dh.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),ph.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(fh.calc(c),dh.calc(c),ph.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Og(i,e){let t=1-i;return t*t*e}function Bg(i,e){return 2*(1-i)*i*e}function zg(i,e){return i*i*e}function Yo(i,e,t,n){return Og(i,e)+Bg(i,t)+zg(i,n)}function Gg(i,e){let t=1-i;return t*t*t*e}function kg(i,e){let t=1-i;return 3*t*t*i*e}function Vg(i,e){return 3*(1-i)*i*i*e}function Hg(i,e){return i*i*i*e}function Ko(i,e,t,n,s){return Gg(i,e)+kg(i,t)+Vg(i,n)+Hg(i,s)}var ca=class extends Jn{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends Jn{constructor(e=new J,t=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y),Ko(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Jn{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends Jn{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Jn{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(e,s.x,r.x,o.x),Yo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends Jn{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(e,s.x,r.x,o.x),Yo(e,s.y,r.y,o.y),Yo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(sd(a,c.x,l.x,u.x,f.x),sd(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},sl=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:zt,CubicBezierCurve:ca,CubicBezierCurve3:nl,EllipseCurve:Kr,LineCurve:la,LineCurve3:il,QuadraticBezierCurve:ua,QuadraticBezierCurve3:Ss,SplineCurve:ha}),rl=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new sl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fa=class extends rl{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new la(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ua(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ca(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ha(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Kr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mn=class extends fa{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fa().fromJSON(s))}return this}};function Wg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=op(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Zg(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,f=c;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return da(r,o,t,a,c,l,0),o}function op(i,e,t,n,s){let r;if(s===o1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=rd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=rd(o/n|0,i[o],i[o+1],r);return r&&Zr(r,r.next)&&(ma(r),r=r.next),r}function Qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zr(t,t.next)||Jt(t.prev,t,t.next)===0)){if(ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function da(i,e,t,n,s,r,o){if(!i)return;!o&&r&&e1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?qg(i,n,s,r):Xg(i)){e.push(c.i,i.i,l.i),ma(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Yg(Qs(i),e),da(i,e,t,n,s,r,2)):o===2&&Kg(i,e,t,n,s,r):da(Qs(i),e,t,n,s,r,1);break}}}function Xg(i){let e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),h=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Ho(s,a,r,c,o,l,p.x,p.y)&&Jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Jt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,c,l),p=Math.min(u,f,h),_=Math.max(a,c,l),m=Math.max(u,f,h),g=vh(d,p,e,t,n),A=vh(_,m,e,t,n),F=i.prevZ,P=i.nextZ;for(;F&&F.z>=g&&P&&P.z<=A;){if(F.x>=d&&F.x<=_&&F.y>=p&&F.y<=m&&F!==s&&F!==o&&Ho(a,u,c,f,l,h,F.x,F.y)&&Jt(F.prev,F,F.next)>=0||(F=F.prevZ,P.x>=d&&P.x<=_&&P.y>=p&&P.y<=m&&P!==s&&P!==o&&Ho(a,u,c,f,l,h,P.x,P.y)&&Jt(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;F&&F.z>=g;){if(F.x>=d&&F.x<=_&&F.y>=p&&F.y<=m&&F!==s&&F!==o&&Ho(a,u,c,f,l,h,F.x,F.y)&&Jt(F.prev,F,F.next)>=0)return!1;F=F.prevZ}for(;P&&P.z<=A;){if(P.x>=d&&P.x<=_&&P.y>=p&&P.y<=m&&P!==s&&P!==o&&Ho(a,u,c,f,l,h,P.x,P.y)&&Jt(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function Yg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Zr(n,s)&&cp(n,t,t.next,s)&&pa(n,s)&&pa(s,n)&&(e.push(n.i,t.i,s.i),ma(t),ma(t.next),t=i=s),t=t.next}while(t!==i);return Qs(t)}function Kg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&i1(o,a)){let c=lp(o,a);o=Qs(o,o.next),c=Qs(c,c.next),da(o,e,t,n,s,r,0),da(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Zg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=op(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(n1(l))}s.sort(Jg);for(let r=0;r<s.length;r++)t=$g(s[r],t);return t}function Jg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $g(i,e){let t=jg(i,e);if(!t)return e;let n=lp(t,i);return Qs(n,n.next),Qs(t,t.next)}function jg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Zr(i,t))return t;do{if(Zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ap(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);pa(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Qg(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Qg(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function e1(i,e,t,n){let s=i;do s.z===0&&(s.z=vh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,t1(s)}function t1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function vh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function n1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ap(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ho(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&ap(i,e,t,n,s,r,o,a)}function i1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!s1(i,e)&&(pa(i,e)&&pa(e,i)&&r1(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||Zr(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zr(i,e){return i.x===e.x&&i.y===e.y}function cp(i,e,t,n){let s=Fc(Jt(i,e,t)),r=Fc(Jt(i,e,n)),o=Fc(Jt(t,n,i)),a=Fc(Jt(t,n,e));return!!(s!==r&&o!==a||s===0&&Uc(i,t,e)||r===0&&Uc(i,n,e)||o===0&&Uc(t,i,n)||a===0&&Uc(t,e,n))}function Uc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fc(i){return i>0?1:i<0?-1:0}function s1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function pa(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function r1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lp(i,e){let t=Mh(i.i,i.x,i.y),n=Mh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rd(i,e,t,n){let s=Mh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Sh=class{static triangulate(e,t,n=2){return Wg(e,t,n)}},Pi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];od(e),ad(n,e);let o=e.length;t.forEach(od);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,ad(n,t[c]);let a=Sh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function od(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ad(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var $n=class i extends ft{constructor(e=new Mn([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:a1,F,P=!1,w,T,x,C;if(g){F=g.getSpacedPoints(u),P=!0,h=!1;let v=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,v),T=new J,x=new J,C=new J}h||(m=0,d=0,p=0,_=0);let X=a.extractPoints(l),B=X.shape,$=X.holes;!Pi.isClockWise(B)&&(B=B.reverse());for(let v=0,M=$.length;v<M;v++){let E=$[v];Pi.isClockWise(E)&&($[v]=E.reverse())}function j(v){let E=10000000000000001e-36,H=v[0];for(let q=1;q<=v.length;q++){let ae=q%v.length,ne=v[ae],ue=ne.x-H.x,le=ne.y-H.y,Se=ue*ue+le*le,Q=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(H.x),Math.abs(H.y)),be=E*Q*Q;if(Se<=be){v.splice(ae,1),q--;continue}H=ne}}j(B),$.forEach(j);let ee=$.length,oe=B;for(let v=0;v<ee;v++){let M=$[v];B=B.concat(M)}function se(v,M,E){return M||at("ExtrudeGeometry: vec does not exist"),v.clone().addScaledVector(M,E)}let re=B.length;function he(v,M,E){let H,q,ae,ne=v.x-M.x,ue=v.y-M.y,le=E.x-v.x,Se=E.y-v.y,Q=ne*ne+ue*ue,be=ne*Se-ue*le;if(Math.abs(be)>Number.EPSILON){let Te=Math.sqrt(Q),ze=Math.sqrt(le*le+Se*Se),xe=M.x-ue/Te,nt=M.y+ne/Te,Ie=E.x-Se/ze,Ve=E.y+le/ze,Y=((Ie-xe)*Se-(Ve-nt)*le)/(ne*Se-ue*le);H=xe+ne*Y-v.x,q=nt+ue*Y-v.y;let z=H*H+q*q;if(z<=2)return new Me(H,q);ae=Math.sqrt(z/2)}else{let Te=!1;ne>Number.EPSILON?le>Number.EPSILON&&(Te=!0):ne<-Number.EPSILON?le<-Number.EPSILON&&(Te=!0):Math.sign(ue)===Math.sign(Se)&&(Te=!0),Te?(H=-ue,q=ne,ae=Math.sqrt(Q)):(H=ne,q=ue,ae=Math.sqrt(Q/2))}return new Me(H/ae,q/ae)}let K=[];for(let v=0,M=oe.length,E=M-1,H=v+1;v<M;v++,E++,H++)E===M&&(E=0),H===M&&(H=0),K[v]=he(oe[v],oe[E],oe[H]);let Z=[],U,R=K.concat();for(let v=0,M=ee;v<M;v++){let E=$[v];U=[];for(let H=0,q=E.length,ae=q-1,ne=H+1;H<q;H++,ae++,ne++)ae===q&&(ae=0),ne===q&&(ne=0),U[H]=he(E[H],E[ae],E[ne]);Z.push(U),R=R.concat(U)}let O;if(m===0)O=Pi.triangulateShape(oe,$);else{let v=[],M=[];for(let E=0;E<m;E++){let H=E/m,q=d*Math.cos(H*Math.PI/2),ae=p*Math.sin(H*Math.PI/2)+_;for(let ne=0,ue=oe.length;ne<ue;ne++){let le=se(oe[ne],K[ne],ae);W(le.x,le.y,-q),H===0&&v.push(le)}for(let ne=0,ue=ee;ne<ue;ne++){let le=$[ne];U=Z[ne];let Se=[];for(let Q=0,be=le.length;Q<be;Q++){let Te=se(le[Q],U[Q],ae);W(Te.x,Te.y,-q),H===0&&Se.push(Te)}H===0&&M.push(Se)}}O=Pi.triangulateShape(v,M)}let D=O.length,I=p+_;for(let v=0;v<re;v++){let M=h?se(B[v],R[v],I):B[v];P?(x.copy(w.normals[0]).multiplyScalar(M.x),T.copy(w.binormals[0]).multiplyScalar(M.y),C.copy(F[0]).add(x).add(T),W(C.x,C.y,C.z)):W(M.x,M.y,0)}for(let v=1;v<=u;v++)for(let M=0;M<re;M++){let E=h?se(B[M],R[M],I):B[M];P?(x.copy(w.normals[v]).multiplyScalar(E.x),T.copy(w.binormals[v]).multiplyScalar(E.y),C.copy(F[v]).add(x).add(T),W(C.x,C.y,C.z)):W(E.x,E.y,f/u*v)}for(let v=m-1;v>=0;v--){let M=v/m,E=d*Math.cos(M*Math.PI/2),H=p*Math.sin(M*Math.PI/2)+_;for(let q=0,ae=oe.length;q<ae;q++){let ne=se(oe[q],K[q],H);W(ne.x,ne.y,f+E)}for(let q=0,ae=$.length;q<ae;q++){let ne=$[q];U=Z[q];for(let ue=0,le=ne.length;ue<le;ue++){let Se=se(ne[ue],U[ue],H);P?W(Se.x,Se.y+F[u-1].y,F[u-1].x+E):W(Se.x,Se.y,f+E)}}}y(),b();function y(){let v=s.length/3;if(h){let M=0,E=re*M;for(let H=0;H<D;H++){let q=O[H];G(q[2]+E,q[1]+E,q[0]+E)}M=u+m*2,E=re*M;for(let H=0;H<D;H++){let q=O[H];G(q[0]+E,q[1]+E,q[2]+E)}}else{for(let M=0;M<D;M++){let E=O[M];G(E[2],E[1],E[0])}for(let M=0;M<D;M++){let E=O[M];G(E[0]+re*u,E[1]+re*u,E[2]+re*u)}}n.addGroup(v,s.length/3-v,0)}function b(){let v=s.length/3,M=0;L(oe,M),M+=oe.length;for(let E=0,H=$.length;E<H;E++){let q=$[E];L(q,M),M+=q.length}n.addGroup(v,s.length/3-v,1)}function L(v,M){let E=v.length;for(;--E>=0;){let H=E,q=E-1;q<0&&(q=v.length-1);for(let ae=0,ne=u+m*2;ae<ne;ae++){let ue=re*ae,le=re*(ae+1),Se=M+H+ue,Q=M+q+ue,be=M+q+le,Te=M+H+le;V(Se,Q,be,Te)}}}function W(v,M,E){c.push(v),c.push(M),c.push(E)}function G(v,M,E){S(v),S(M),S(E);let H=s.length/3,q=A.generateTopUV(n,s,H-3,H-2,H-1);N(q[0]),N(q[1]),N(q[2])}function V(v,M,E,H){S(v),S(M),S(H),S(M),S(E),S(H);let q=s.length/3,ae=A.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);N(ae[0]),N(ae[1]),N(ae[3]),N(ae[1]),N(ae[2]),N(ae[3])}function S(v){s.push(c[v*3+0]),s.push(c[v*3+1]),s.push(c[v*3+2])}function N(v){r.push(v.x),r.push(v.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return c1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new sl[s.type]().fromJSON(s)),new i(n,e.options)}},a1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Me(r,o),new Me(a,c),new Me(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-f),new Me(h,1-p),new Me(_,1-g)]:[new Me(a,1-c),new Me(u,1-f),new Me(d,1-p),new Me(m,1-g)]}};function c1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vn=class i extends ft{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=xt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,f=new J,h=new Me,d=new J,p=new J,_=new J,m=0,g=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:m=e[A+1].x-e[A].x,g=e[A+1].y-e[A].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=e[A+1].x-e[A].x,g=e[A+1].y-e[A].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let A=0;A<=t;A++){let F=n+A*u*s,P=Math.sin(F),w=Math.cos(F);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*P,f.y=e[T].y,f.z=e[T].x*w,o.push(f.x,f.y,f.z),h.x=A/t,h.y=T/(e.length-1),a.push(h.x,h.y);let x=c[3*T+0]*P,C=c[3*T+1],X=c[3*T+0]*w;l.push(x,C,X)}}for(let A=0;A<t;A++)for(let F=0;F<e.length-1;F++){let P=F+A*e.length,w=P,T=P+e.length,x=P+e.length+1,C=P+1;r.push(w,T,C),r.push(x,C,T)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Bt=class i extends ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,h=t/c,d=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let A=g*h-o;for(let F=0;F<l;F++){let P=F*f-r;p.push(P,-A,0),_.push(0,0,1),m.push(F/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let A=0;A<a;A++){let F=A+l*g,P=A+l*(g+1),w=A+1+l*(g+1),T=A+1+l*g;d.push(F,P,T),d.push(P,w,T)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Jr=class i extends ft{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=e,h=(t-e)/s,d=new J,p=new Me;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let A=g+m,F=A,P=A+n+1,w=A+n+2,T=A+1;a.push(F,P,T),a.push(P,w,T)}}this.setIndex(a),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},er=class i extends ft{constructor(e=new Mn([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2));function l(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;Pi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let A=p[m];Pi.isClockWise(A)===!0&&(p[m]=A.reverse())}let _=Pi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let A=p[m];d=d.concat(A)}for(let m=0,g=d.length;m<g;m++){let A=d[m];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let m=0,g=_.length;m<g;m++){let A=_[m],F=A[0]+f,P=A[1]+f,w=A[2]+f;n.push(F,P,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return l1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function l1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var st=class i extends ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new J,h=new J,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let A=[],F=g/n,P=o+F*a,w=e*Math.cos(P),T=Math.sqrt(e*e-w*w),x=0;g===0&&o===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let X=C/t,B=s+X*r;f.x=-T*Math.cos(B),f.y=w,f.z=T*Math.sin(B),p.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(X+x,1-F),A.push(l++)}u.push(A)}for(let g=0;g<n;g++)for(let A=0;A<t;A++){let F=u[g][A+1],P=u[g][A],w=u[g+1][A],T=u[g+1][A+1];(g!==0||o>0)&&d.push(F,P,T),(g!==n-1||c<Math.PI)&&d.push(P,w,T)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var dt=class i extends ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=new J,d=new J,p=new J;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let A=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(A),d.y=(e+t*Math.cos(m))*Math.sin(A),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),h.x=e*Math.cos(A),h.y=e*Math.sin(A),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,A=(s+1)*(_-1)+m-1,F=(s+1)*(_-1)+m,P=(s+1)*_+m;c.push(g,A,P),c.push(A,F,P)}this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Wt=class i extends ft{constructor(e=new Ss(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new J,c=new J,l=new Me,u=new J,f=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function _(){for(let F=0;F<t;F++)m(F);m(r===!1?t:0),A(),g()}function m(F){u=e.getPointAt(F/t,u);let P=o.normals[F],w=o.binormals[F];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,C=Math.sin(x),X=-Math.cos(x);c.x=X*P.x+C*w.x,c.y=X*P.y+C*w.y,c.z=X*P.z+C*w.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function g(){for(let F=1;F<=t;F++)for(let P=1;P<=s;P++){let w=(s+1)*(F-1)+(P-1),T=(s+1)*F+(P-1),x=(s+1)*F+P,C=(s+1)*(F-1)+P;p.push(w,T,C),p.push(T,x,C)}}function A(){for(let F=0;F<=t;F++)for(let P=0;P<=s;P++)l.x=F/t,l.y=P/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new sl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(cd(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(cd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let s in n)e[s]=n[s]}return e}function cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function u1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var us={clone:cr,merge:Pn},h1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h1,this.fragmentShader=f1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=u1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$r=class extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Et=class extends zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=iu,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pt=class extends Et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ol=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _s(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function d1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ld(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function p1(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hs,endingEnd:Hs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ws:r=e,a=2*t-n;break;case Zo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ws:o=e,c=2*n-t;break;case Zo:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,A=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,F=(-1-d)*m+(1.5+d)*_+.5*p,P=d*m-d*_;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+A*o[l+w]+F*o[c+w]+P*o[f+w];return r}},ga=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},ll=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ul=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[l+p],m=o[c+p],g=d*h+p*2,A=f[g],F=f[g+1],P=e*h+p*2,w=u[P],T=u[P+1],x=g1(n,t,A,w,s);r[p]=up(x,_,F,T,m)}return r}};function up(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function m1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function g1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=up(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=m1(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_s(t,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_s(e.times,Array),values:_s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Wo(e.settings)&&(n.settings={inTangents:_s(e.settings.inTangents,Array),outTangents:_s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ul(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case qs:t=this.InterpolantFactoryMethodLinear;break;case Gc:t=this.InterpolantFactoryMethodSmooth;break;case _h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return Gc;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Wo(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Wo(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){at("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){at("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&eg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let _=t[f+p];if(_!==t[h+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ud(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=qs;var ts=class extends Hn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Xs;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};xa.prototype.ValueTypeName="color";var ns=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};ns.prototype.ValueTypeName="number";var hl=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Tt.slerpFlat(r,0,o,l-a,o,l,c);return r}},is=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};is.prototype.ValueTypeName="quaternion";is.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Hn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Xs;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Ts.prototype.ValueTypeName="vector";var tr=class{constructor(e="",t=-1,n=[],s=nu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(_1(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Hn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=d1(c);c=ld(c,1,u),l=ld(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ns(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function x1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ns;case"vector":case"vector2":case"vector3":case"vector4":return Ts;case"color":return xa;case"quaternion":return is;case"bool":case"boolean":return ts;case"string":return ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function _1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=x1(i.type);if(i.times===void 0){let n=[],s=[];p1(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Wo(i.settings)&&(t.settings={inTangents:_s(i.settings.inTangents,Float32Array),outTangents:_s(i.settings.outTangents,Float32Array)}),t}var Ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(fd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!fd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function fd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hp=new fl,Di=class{constructor(e){this.manager=e!==void 0?e:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i={},Th=class extends Error{constructor(e,t){super(e),this.response=t}},jr=class extends Di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ii.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if($i[e]!==void 0){$i[e].push({onLoad:t,onProgress:n,onError:s});return}$i[e]=[],$i[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&tt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=$i[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,_=0,m=new ReadableStream({start(g){A();function A(){f.read().then(({done:F,value:P})=>{if(F)g.close();else{_+=P.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let T=0,x=u.length;T<x;T++){let C=u[T];C.onProgress&&C.onProgress(w)}g.enqueue(P),A()}},F=>{g.error(F)})}}});return new Response(m)}else throw new Th(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ii.add(`file:${e}`,l);let u=$i[e];delete $i[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=$i[e];if(u===void 0)throw this.manager.itemError(e),l;delete $i[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=new WeakMap,dl=class extends Di{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Pr.get(o);f===void 0&&(f=[],Pr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Or("img");function c(){u(),t&&t(this);let f=Pr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Pr.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),Ii.remove(`image:${e}`);let h=Pr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}Pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ii.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var _a=class extends Di{constructor(e){super(e)}load(e,t,n,s){let r=new dn,o=new dl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},nr=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ya=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mh=new rt,dd=new J,pd=new J,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Fr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oc=new J,Bc=new Tt,Ri=new J,va=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oc,Bc,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,Bc,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Oc,Bc,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,Bc,Ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xs=new J,md=new Me,gd=new Me,hn=class extends va{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,md,gd),t.subVectors(gd,md)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bh=class extends Qr{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ys*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ma=class extends nr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wh=class extends Qr{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},vi=class extends nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rs=class extends va{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ah=class extends Qr{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Ah}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var os=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var gh=new WeakMap,Sa=class extends Di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&tt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&tt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{gh.has(o)===!0?(s&&s(gh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ii.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),gh.set(c,l),Ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ii.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ir=-90,Lr=1,eo=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Ir,Lr,e,t);s.layers=this.layers,this.add(s);let r=new hn(Ir,Lr,e,t);r.layers=this.layers,this.add(r);let o=new hn(Ir,Lr,e,t);o.layers=this.layers,this.add(o);let a=new hn(Ir,Lr,e,t);a.layers=this.layers,this.add(a);let c=new hn(Ir,Lr,e,t);c.layers=this.layers,this.add(c);let l=new hn(Ir,Lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pl=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ta=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=y1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function y1(){this._document.hidden===!1&&this.reset()}var ml=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Tt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Tt.multiplyQuaternionsFlat(e,o,e,t,e,n),Tt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},e0="\\[\\]\\.:\\/",v1=new RegExp("["+e0+"]","g"),t0="[^"+e0+"]",M1="[^"+e0.replace("\\.","")+"]",S1=/((?:WC+[\/:])*)/.source.replace("WC",t0),T1=/(WCOD+)?/.source.replace("WCOD",M1),b1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",t0),w1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",t0),A1=new RegExp("^"+S1+T1+b1+w1+"$"),E1=["material","materials","bones","map"],zc=["__proto__","constructor","prototype"],Eh=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v1,"")}static parseTrackName(e){let t=A1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(zc.includes(n)||zc.includes(t.objectIndex)||zc.includes(s)||zc.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;at("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Eh;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Hs,endingEnd:Hs};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Wd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Xd:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case nu:default:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===tu;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Hd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=Ws,s.endingEnd=Ws):(e?s.endingStart=this.zeroSlopeAtStart?Ws:Hs:s.endingStart=Zo,t?s.endingEnd=this.zeroSlopeAtEnd?Ws:Hs:s.endingEnd=Zo),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let c=0,l=a.length;c!==l;++c)a[c]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},C1=new Float32Array(1),ba=class extends _i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l.get(c);u===void 0&&(u=new Map,l.set(c,u));for(let f=0;f!==r;++f){let h=s[f],d=h.name,p=u.get(d);if(p!==void 0)++p.referenceCount,o[f]=p;else{if(p=o[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let _=t&&t._propertyBindings[f].binding.parsedPath;p=new ml(Gt.create(n,d,_),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[f]=p}a[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,h=(e._localRoot||this._root).uuid;f.delete(h),c.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ga(new Float32Array(2),new Float32Array(2),1,C1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?tr.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip.get(a),l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=nu),c!==void 0){let f=c.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new gl(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?tr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(l)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var xd=new rt,wa=class{constructor(e,t,n=0,s=1/0){this.ray=new vs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xd),this}intersectObject(e,t=!0,n=[]){return Ch(e,this,n,t),n.sort(_d),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ch(e[s],this,n,t);return n.sort(_d),n}};function _d(i,e){return i.distance-e.distance}function Ch(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ch(r[o],e,t,!0)}}var Rh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function n0(i,e,t,n){let s=R1(n);switch(t){case kh:return i*e;case Ml:return i*e/s.components*s.byteLength;case Sl:return i*e/s.components*s.byteLength;case ws:return i*e*2/s.components*s.byteLength;case Tl:return i*e*2/s.components*s.byteLength;case Vh:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(e,8)/4;case wl:case El:return Math.max(i,8)*Math.max(e,8)/2;case Rl:case Pl:case Ll:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Il:case za:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Jl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ga:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R1(i){switch(i){case Xn:case Oh:return{byteLength:1,components:1};case so:case Bh:case pn:return{byteLength:2,components:1};case yl:case vl:return{byteLength:2,components:4};case Mi:case _l:case Rn:return{byteLength:4,components:1};case zh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Np(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function I1(i){let e=new WeakMap;function t(c,l){let u=c.array,f=c.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,f),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let _=h[d],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var L1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N1=`#ifdef USE_ALPHAHASH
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
#endif`,D1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B1=`#ifdef USE_AOMAP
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
#endif`,z1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G1=`#ifdef USE_BATCHING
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
#endif`,k1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,X1=`#ifdef USE_IRIDESCENCE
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
#endif`,q1=`#ifdef USE_BUMPMAP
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
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tx=`#define PI 3.141592653589793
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
} // validated`,nx=`vec3 transformedNormal = objectNormal;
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
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ax="gl_FragColor = linearToOutputTexel( gl_FragColor );",cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dx=`#ifdef USE_ENVMAP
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
#endif`,px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_x=`#ifdef USE_GRADIENTMAP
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
}`,yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tx=`#ifdef USE_ANISOTROPY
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
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cx=`PhysicalMaterial material;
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
#endif`,Rx=`uniform sampler2D dfgLUT;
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
}`,Px=`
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kx=`#if defined( USE_POINTS_UV )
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
#endif`,Vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xx=`#if defined( USE_MORPHCOLORS )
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
#endif`,qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`#ifdef USE_MORPHTARGETS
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
#endif`,Kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,t_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g_=`float getShadowMask() {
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
}`,x_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,M_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L_=`uniform sampler2D t2D;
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`uniform float backgroundBlurriness;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`#include <common>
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
}`,B_=`#if DEPTH_PACKING == 3200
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
}`,z_=`#define DISTANCE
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
}`,G_=`#define DISTANCE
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`uniform float scale;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#define LAMBERT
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
}`,K_=`#define LAMBERT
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
}`,Z_=`#define MATCAP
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
}`,J_=`#define MATCAP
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
}`,$_=`#define NORMAL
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
}`,j_=`#define NORMAL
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
}`,Q_=`#define PHONG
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
}`,ey=`#define PHONG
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
}`,ty=`#define STANDARD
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
}`,ny=`#define STANDARD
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
}`,iy=`#define TOON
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
}`,sy=`#define TOON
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
}`,ry=`uniform float size;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,cy=`uniform vec3 color;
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
}`,ly=`uniform float rotation;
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
}`,uy=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:L1,alphahash_pars_fragment:N1,alphamap_fragment:D1,alphamap_pars_fragment:U1,alphatest_fragment:F1,alphatest_pars_fragment:O1,aomap_fragment:B1,aomap_pars_fragment:z1,batching_pars_vertex:G1,batching_vertex:k1,begin_vertex:V1,beginnormal_vertex:H1,bsdfs:W1,iridescence_fragment:X1,bumpmap_pars_fragment:q1,clipping_planes_fragment:Y1,clipping_planes_pars_fragment:K1,clipping_planes_pars_vertex:Z1,clipping_planes_vertex:J1,color_fragment:$1,color_pars_fragment:j1,color_pars_vertex:Q1,color_vertex:ex,common:tx,defaultnormal_vertex:nx,displacementmap_pars_vertex:ix,displacementmap_vertex:sx,emissivemap_fragment:rx,emissivemap_pars_fragment:ox,colorspace_fragment:ax,colorspace_pars_fragment:cx,envmap_fragment:lx,envmap_common_pars_fragment:ux,envmap_pars_fragment:hx,envmap_pars_vertex:fx,envmap_physical_pars_fragment:Tx,envmap_vertex:dx,fog_vertex:px,fog_pars_vertex:mx,fog_fragment:gx,fog_pars_fragment:xx,gradientmap_pars_fragment:_x,lightmap_pars_fragment:yx,lights_lambert_fragment:vx,lights_lambert_pars_fragment:Mx,lights_pars_begin:Sx,lights_toon_fragment:bx,lights_toon_pars_fragment:wx,lights_phong_fragment:Ax,lights_phong_pars_fragment:Ex,lights_physical_fragment:Cx,lights_physical_pars_fragment:Rx,lights_fragment_begin:Px,lights_fragment_maps:Ix,lights_fragment_end:Lx,lightprobes_pars_fragment:Nx,logdepthbuf_fragment:Dx,logdepthbuf_pars_fragment:Ux,logdepthbuf_pars_vertex:Fx,logdepthbuf_vertex:Ox,map_fragment:Bx,map_pars_fragment:zx,map_particle_fragment:Gx,map_particle_pars_fragment:kx,metalnessmap_fragment:Vx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Wx,morphcolor_vertex:Xx,morphnormal_vertex:qx,morphtarget_pars_vertex:Yx,morphtarget_vertex:Kx,normal_fragment_begin:Zx,normal_fragment_maps:Jx,normal_pars_fragment:$x,normal_pars_vertex:jx,normal_vertex:Qx,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:t_,clearcoat_normal_fragment_maps:n_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:s_,opaque_fragment:r_,packing:o_,premultiplied_alpha_fragment:a_,project_vertex:c_,dithering_fragment:l_,dithering_pars_fragment:u_,roughnessmap_fragment:h_,roughnessmap_pars_fragment:f_,shadowmap_pars_fragment:d_,shadowmap_pars_vertex:p_,shadowmap_vertex:m_,shadowmask_pars_fragment:g_,skinbase_vertex:x_,skinning_pars_vertex:__,skinning_vertex:y_,skinnormal_vertex:v_,specularmap_fragment:M_,specularmap_pars_fragment:S_,tonemapping_fragment:T_,tonemapping_pars_fragment:b_,transmission_fragment:w_,transmission_pars_fragment:A_,uv_pars_fragment:E_,uv_pars_vertex:C_,uv_vertex:R_,worldpos_vertex:P_,background_vert:I_,background_frag:L_,backgroundCube_vert:N_,backgroundCube_frag:D_,cube_vert:U_,cube_frag:F_,depth_vert:O_,depth_frag:B_,distance_vert:z_,distance_frag:G_,equirect_vert:k_,equirect_frag:V_,linedashed_vert:H_,linedashed_frag:W_,meshbasic_vert:X_,meshbasic_frag:q_,meshlambert_vert:Y_,meshlambert_frag:K_,meshmatcap_vert:Z_,meshmatcap_frag:J_,meshnormal_vert:$_,meshnormal_frag:j_,meshphong_vert:Q_,meshphong_frag:ey,meshphysical_vert:ty,meshphysical_frag:ny,meshtoon_vert:iy,meshtoon_frag:sy,points_vert:ry,points_frag:oy,shadow_vert:ay,shadow_frag:cy,sprite_vert:ly,sprite_frag:uy},Xa=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:as});r.uniforms.tEquirect.value=t;let o=new ot(s,r),a=t.minFilter;return t.minFilter===Fi&&(t.minFilter=fn),new eo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},cu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new eo(1,10,null),this._boxMesh=new ot(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ls||e.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lu(i,e,t){return new Xa(i,{minFilter:Fi,generateMipmaps:e,type:pn,colorSpace:On,depthBuffer:t})}function co(i,e,t){return new ln({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:Sn,blending:as,depthTest:!1,depthWrite:!1})}function fp(i){return co(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dp(i){return co(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hy=256,pp=256,fy=512,r0=class{constructor(e){this._cubeMapGenerator=new cu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Va(6/r),16),hy),a=Math.min(2*o,pp),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=lu(o,!1,!1),n.texture.minFilter=fn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dy());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ls||e.mapping===bs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Va(s),pp),fy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dy(){return co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},zi={basic:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Pn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Pn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Pn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Xe(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Pn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Pn([Ge.points,Ge.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Pn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Pn([Ge.common,Ge.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Pn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Pn([Ge.sprite,Ge.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Pn([Ge.common,Ge.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Pn([Ge.lights,Ge.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};zi.physical={uniforms:Pn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var ou={r:0,b:0,g:0},py=new rt,Dp=new ut;Dp.set(-1,0,0,0,1,0,0,0,1);function my(i,e,t,n,s,r){let o=new Xe(0),a=s===!0?0:1,c,l,u=null,f=0,h=null,d=new WeakMap,p=null;function _(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let x=T.mapping;(x===ls||x===bs||x===La||x===Na)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(w):T=e.get(T)}return T}function m(w){let T=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let C=w.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==C){let X=T.image;if(!(X&&(T.isCubeTexture===!0?X.length===6&&X.includes(void 0)===!1:X.height>0)))return null;p===null&&(p=new r0(i)),x.renderTarget=p.fromTexture(T,C,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=C}return x.renderTarget.texture}function g(w){let T=!1,x=_(w);x===null?F(o,a):x&&x.isColor&&(F(x,1),T=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(w,T){let x=_(T);x&&x.isCubeTexture?(l===void 0&&(l=new ot(new nn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:cr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,X,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(py.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Dp),l.material.toneMapped=gt.getTransfer(x.colorSpace)!==Ut,(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ot(new Bt(2,2),new ln({name:"BackgroundMaterial",uniforms:cr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=gt.getTransfer(x.colorSpace)!==Ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function F(w,T){w.getRGB(ou,Qh(i)),t.buffers.color.setClear(ou.r,ou.g,ou.b,T,r)}function P(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,T=1){o.set(w),a=T,F(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,F(o,a)},render:g,addToRenderList:A,dispose:P}}function gy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a($,te,j,ee,oe){let se=!1,re=f($,ee,j,te);r!==re&&(r=re,l(r.object)),se=d($,ee,j,oe),se&&p($,ee,j,oe),oe!==null&&e.update(oe,i.ELEMENT_ARRAY_BUFFER),(se||o)&&(o=!1,P($,te,j,ee),oe!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function c(){return i.createVertexArray()}function l($){return i.bindVertexArray($)}function u($){return i.deleteVertexArray($)}function f($,te,j,ee){let oe=ee.wireframe===!0,se=n[te.id];se===void 0&&(se={},n[te.id]=se);let re=$.isInstancedMesh===!0?$.id:0,he=se[re];he===void 0&&(he={},se[re]=he);let K=he[j.id];K===void 0&&(K={},he[j.id]=K);let Z=K[oe];return Z===void 0&&(Z=h(c()),K[oe]=Z),Z}function h($){let te=[],j=[],ee=[];for(let oe=0;oe<t;oe++)te[oe]=0,j[oe]=0,ee[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:j,attributeDivisors:ee,object:$,attributes:{},index:null}}function d($,te,j,ee){let oe=r.attributes,se=te.attributes,re=0,he=j.getAttributes();for(let K in he)if(he[K].location>=0){let U=oe[K],R=se[K];if(R===void 0&&(K==="instanceMatrix"&&$.instanceMatrix&&(R=$.instanceMatrix),K==="instanceColor"&&$.instanceColor&&(R=$.instanceColor)),U===void 0||U.attribute!==R||R&&U.data!==R.data)return!0;re++}return r.attributesNum!==re||r.index!==ee}function p($,te,j,ee){let oe={},se=te.attributes,re=0,he=j.getAttributes();for(let K in he)if(he[K].location>=0){let U=se[K];U===void 0&&(K==="instanceMatrix"&&$.instanceMatrix&&(U=$.instanceMatrix),K==="instanceColor"&&$.instanceColor&&(U=$.instanceColor));let R={};R.attribute=U,U&&U.data&&(R.data=U.data),oe[K]=R,re++}r.attributes=oe,r.attributesNum=re,r.index=ee}function _(){let $=r.newAttributes;for(let te=0,j=$.length;te<j;te++)$[te]=0}function m($){g($,0)}function g($,te){let j=r.newAttributes,ee=r.enabledAttributes,oe=r.attributeDivisors;j[$]=1,ee[$]===0&&(i.enableVertexAttribArray($),ee[$]=1),oe[$]!==te&&(i.vertexAttribDivisor($,te),oe[$]=te)}function A(){let $=r.newAttributes,te=r.enabledAttributes;for(let j=0,ee=te.length;j<ee;j++)te[j]!==$[j]&&(i.disableVertexAttribArray(j),te[j]=0)}function F($,te,j,ee,oe,se,re){re===!0?i.vertexAttribIPointer($,te,j,oe,se):i.vertexAttribPointer($,te,j,ee,oe,se)}function P($,te,j,ee){_();let oe=ee.attributes,se=j.getAttributes(),re=te.defaultAttributeValues;for(let he in se){let K=se[he];if(K.location>=0){let Z=oe[he];if(Z===void 0&&(he==="instanceMatrix"&&$.instanceMatrix&&(Z=$.instanceMatrix),he==="instanceColor"&&$.instanceColor&&(Z=$.instanceColor)),Z!==void 0){let U=Z.normalized,R=Z.itemSize,O=e.get(Z);if(O===void 0)continue;let D=O.buffer,I=O.type,y=O.bytesPerElement,b=I===i.INT||I===i.UNSIGNED_INT||Z.gpuType===_l;if(Z.isInterleavedBufferAttribute){let L=Z.data,W=L.isInterleavedBuffer===!0?L.stride:L.itemSize,G=Z.offset;if(L.isInstancedInterleavedBuffer||L.isInstancedBufferAttribute){for(let V=0;V<K.locationSize;V++)g(K.location+V,L.meshPerAttribute);$.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let V=0;V<K.locationSize;V++)m(K.location+V);i.bindBuffer(i.ARRAY_BUFFER,D);for(let V=0;V<K.locationSize;V++)F(K.location+V,R/K.locationSize,I,U,W*y,(G+R/K.locationSize*V)*y,b)}else{if(Z.isInstancedBufferAttribute){for(let L=0;L<K.locationSize;L++)g(K.location+L,Z.meshPerAttribute);$.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let L=0;L<K.locationSize;L++)m(K.location+L);i.bindBuffer(i.ARRAY_BUFFER,D);for(let L=0;L<K.locationSize;L++)F(K.location+L,R/K.locationSize,I,U,R*y,R/K.locationSize*L*y,b)}}else if(re!==void 0){let U=re[he];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(K.location,U);break;case 3:i.vertexAttrib3fv(K.location,U);break;case 4:i.vertexAttrib4fv(K.location,U);break;default:i.vertexAttrib1fv(K.location,U)}}}}A()}function w(){X();for(let $ in n){let te=n[$];for(let j in te){let ee=te[j];for(let oe in ee){let se=ee[oe];for(let re in se)u(se[re].object),delete se[re];delete ee[oe]}}delete n[$]}}function T($){if(n[$.id]===void 0)return;let te=n[$.id];for(let j in te){let ee=te[j];for(let oe in ee){let se=ee[oe];for(let re in se)u(se[re].object),delete se[re];delete ee[oe]}}delete n[$.id]}function x($){for(let te in n){let j=n[te];for(let ee in j){let oe=j[ee];if(oe[$.id]===void 0)continue;let se=oe[$.id];for(let re in se)u(se[re].object),delete se[re];delete oe[$.id]}}}function C($){for(let te in n){let j=n[te],ee=$.isInstancedMesh===!0?$.id:0,oe=j[ee];if(oe!==void 0){for(let se in oe){let re=oe[se];for(let he in re)u(re[he].object),delete re[he];delete oe[se]}delete j[ee],Object.keys(j).length===0&&delete n[te]}}}function X(){B(),o=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:X,resetDefaultState:B,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:C,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:A}}function xy(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _y(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ri&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let C=x===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Xn&&x!==Rn&&!C&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(tt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:A,maxVaryings:F,maxFragmentUniforms:P,maxSamples:w,samples:T}}function yy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new xi,a=new ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let A=r?0:n,F=A*4,P=g.clippingState||null;c.value=P,P=u(p,h,F,d);for(let w=0;w!==F;++w)P[w]=t[w];g.clippingState=P,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=d+_*4,A=h.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<g)&&(m=new Float32Array(g));for(let F=0,P=d;F!==_;++F,P+=4)o.copy(f[F]).applyMatrix4(A,a),o.normal.toArray(m,P),m[P+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var mp=256,vy=3,My=20,Up=256,Fp=16,Sy=3,Ty=new J,by=new Xe,ao=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ty}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(by));let m=new eo(n,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mp,Va(e))}_fromTexture(e,t){e.mapping===ls||e.mapping===bs?this._setSize(e.image.length===0?mp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lu(e,!1,!1),n=Math.log2(e)-vy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wy(),this._integrationMaterial=Ay());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Fp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Sy)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Up*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ey());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function wy(){return co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Up}u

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
	`)}function Ay(){return co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fp}},`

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
	`)}function Ey(){return co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${My}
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
	`)}function Cy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===La||d===Na)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new Xa(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",l),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===La||d===Na,_=d===ls||d===bs;if(p||_){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new ao(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let A=h.image;return p&&A&&A.height>0||_&&A&&c(A)?(n===null&&(n=new ao(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===La?h.mapping=ls:d===Na&&(h.mapping=bs),h}function c(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ry(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function Py(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let A=_!==null?_.count:m.count-1,F=m.count>=65535?Zs:Ks,P=new F(Math.ceil(A/3)*6,1),w=P.array;if(_!==null){let x=_.array;g=_.version;for(let C=0,X=0;C<A;C+=3){let B=x[C+0],$=x[C+1],te=x[C+2];w[X++]=B,w[X++]=$,w[X++]=$,w[X++]=te,w[X++]=te,w[X++]=B}}else{g=m.version;for(let x=0,C=0;x<A;x+=3){let X=x+0,B=x+1,$=x+2;w[C++]=X,w[C++]=B,w[C++]=B,w[C++]=$,w[C++]=$,w[C++]=X}}P.version=g;let T=r.get(p);T&&e.remove(T),r.set(p,P)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function Iy(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ly(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ny(i,e,t){let n=new WeakMap,s=new Nt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let X=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",X)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],F=0;d===!0&&(F=1),p===!0&&(F=2),_===!0&&(F=3);let P=a.attributes.position.count*F,w=1;P>e.maxTextureSize&&(w=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let T=new Float32Array(P*w*4*f),x=new jo(T,P,w,f);x.type=Rn,x.needsUpdate=!0;let C=F*4;for(let B=0;B<f;B++){let $=m[B],te=g[B],j=A[B],ee=P*w*4*B;for(let oe=0;oe<$.count;oe++){let se=oe*C;d===!0&&(s.fromBufferAttribute($,oe),T[ee+se+0]=s.x,T[ee+se+1]=s.y,T[ee+se+2]=s.z,T[ee+se+3]=0),p===!0&&(s.fromBufferAttribute(te,oe),T[ee+se+4]=s.x,T[ee+se+5]=s.y,T[ee+se+6]=s.z,T[ee+se+7]=0),_===!0&&(s.fromBufferAttribute(j,oe),T[ee+se+8]=s.x,T[ee+se+9]=s.y,T[ee+se+10]=s.z,T[ee+se+11]=j.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new Me(P,w)},n.set(a,h),a.addEventListener("dispose",X)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Dy(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Uy={[Aa]:"LINEAR_TONE_MAPPING",[Ea]:"REINHARD_TONE_MAPPING",[Ca]:"CINEON_TONE_MAPPING",[or]:"ACES_FILMIC_TONE_MAPPING",[Pa]:"AGX_TONE_MAPPING",[Ia]:"NEUTRAL_TONE_MAPPING",[Ra]:"CUSTOM_TONE_MAPPING"};function Fy(i,e,t,n,s,r){let o=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new ft;u.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new We([0,2,0,0,2,0],2));let f=new $r({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ot(u,f),d=new rs(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,A=null,F=[],P=!1,w=performance.now();this.setSize=function(T,x){o.setSize(T,x),a!==null&&a.setSize(T,x),c!==null&&c.setSize(T,x);for(let C=0;C<F.length;C++){let X=F[C];X.setSize&&X.setSize(T,x)}},this.setEffects=function(T){F=T,P=F.length>0&&F[0].isRenderPass===!0;let x=o.width,C=o.height;F.length>0&&a===null&&(a=new sn(x,C,{type:pn,depthBuffer:!1,stencilBuffer:!1}),c=new sn(x,C,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let X=s===!0&&F.some(B=>B.needsDepthTexture===!0);X!==(o.depthTexture!==null)&&(X===!0&&l===null&&(l=new es(x,C),r===!0&&(l.format=Oi,l.type=ar)),o.dispose(),o.depthTexture=X?l:null,o.resolveDepthBuffer=X,o.storeMultisampledDepthBuffer=X);for(let B=0;B<F.length;B++){let $=F[B];$.setSize&&$.setSize(x,C),X&&$.needsDepthTexture===!0&&$.setDepthTexture&&$.setDepthTexture(l)}},this.begin=function(T,x){if(m||T.toneMapping===Ui&&F.length===0)return!1;if(A=x,x!==null){let C=x.width,X=x.height;(o.width!==C||o.height!==X)&&this.setSize(C,X)}return P===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Ui,!0},this.hasRenderPass=function(){return P},this.end=function(T){T.toneMapping=g,m=!0;let x=performance.now(),C=(x-w)/1e3;w=x;let X=o,B=a;for(let $=0;$<F.length;$++){let te=F[$];te.enabled!==!1&&(te.render(T,B,X,C),te.needsSwap!==!1&&(X=B,B=B===a?c:a))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,f.defines={},gt.getTransfer(p)===Ut&&(f.defines.SRGB_TRANSFER="");let $=Uy[_];$&&(f.defines[$]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=X.texture,T.setRenderTarget(A),T.render(h,d),A=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Op=new dn,Bp=new es(1,1),zp=new oa(1),Gp=new jo,kp=new $c,Vp=new ra,gp=[],xp=[],_p=new Float32Array(16),yp=new Float32Array(9),vp=new Float32Array(4);function lo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gp[s];if(r===void 0&&(r=new Float32Array(s),gp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hu(i,e){let t=xp[e];t===void 0&&(t=new Int32Array(e),xp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function ky(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;vp.set(n),i.uniformMatrix2fv(this.addr,!1,vp),gn(t,n)}}function Vy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;yp.set(n),i.uniformMatrix3fv(this.addr,!1,yp),gn(t,n)}}function Hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;_p.set(n),i.uniformMatrix4fv(this.addr,!1,_p),gn(t,n)}}function Wy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function Ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function fu(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function jy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fu(Bp):r=Op,t.setTexture2D(e||r,s)}function Qy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kp,s)}function ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fu(zp):r=Vp,t.setTextureCube(e||r,s)}function tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gp,s)}function nv(i){switch(i){case 5126:return Oy;case 35664:return By;case 35665:return zy;case 35666:return Gy;case 35674:return ky;case 35675:return Vy;case 35676:return Hy;case 5124:case 35670:return Wy;case 35667:case 35671:return Xy;case 35668:case 35672:return qy;case 35669:case 35673:return Yy;case 5125:return Ky;case 36294:return Zy;case 36295:return Jy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return jy;case 35679:case 36299:case 36307:return Qy;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return tv}}function iv(i,e){i.uniform1fv(this.addr,e)}function sv(i,e){let t=lo(e,this.size,2);i.uniform2fv(this.addr,t)}function rv(i,e){let t=lo(e,this.size,3);i.uniform3fv(this.addr,t)}function ov(i,e){let t=lo(e,this.size,4);i.uniform4fv(this.addr,t)}function av(i,e){let t=lo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cv(i,e){let t=lo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lv(i,e){let t=lo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function uv(i,e){i.uniform1iv(this.addr,e)}function hv(i,e){i.uniform2iv(this.addr,e)}function fv(i,e){i.uniform3iv(this.addr,e)}function dv(i,e){i.uniform4iv(this.addr,e)}function pv(i,e){i.uniform1uiv(this.addr,e)}function mv(i,e){i.uniform2uiv(this.addr,e)}function gv(i,e){i.uniform3uiv(this.addr,e)}function xv(i,e){i.uniform4uiv(this.addr,e)}function _v(i,e,t){let n=this.cache,s=e.length,r=hu(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=fu(Bp):o=Op;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function yv(i,e,t){let n=this.cache,s=e.length,r=hu(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||kp,r[o])}function vv(i,e,t){let n=this.cache,s=e.length,r=hu(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=fu(zp):o=Vp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Mv(i,e,t){let n=this.cache,s=e.length,r=hu(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gp,r[o])}function Sv(i){switch(i){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return uv;case 35667:case 35671:return hv;case 35668:case 35672:return fv;case 35669:case 35673:return dv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return Mv}}var o0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nv(t.type)}},a0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sv(t.type)}},c0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},i0=/(\w+)(\])?(\[|\.)?/g;function Mp(i,e){i.seq.push(e),i.map[e.id]=e}function Tv(i,e,t){let n=i.name,s=n.length;for(i0.lastIndex=0;;){let r=i0.exec(n),o=i0.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Mp(t,l===void 0?new o0(a,i,e):new a0(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new c0(a),Mp(t,f)),t=f}}}var oo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Tv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Sp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bv=37297,wv=0;function Av(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Tp=new ut;function Ev(i){gt._getMatrix(Tp,gt.workingColorSpace,i);let e=`mat3( ${Tp.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Jo:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function bp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Av(i.getShaderSource(e),a)}else return r}function Cv(i,e){let t=Ev(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rv={[Aa]:"Linear",[Ea]:"Reinhard",[Ca]:"Cineon",[or]:"ACESFilmic",[Pa]:"AgX",[Ia]:"Neutral",[Ra]:"Custom"};function Pv(i,e){let t=Rv[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var au=new J;function Iv(){gt.getLuminanceCoefficients(au);let i=au.x.toFixed(4),e=au.y.toFixed(4),t=au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function Nv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wa(i){return i!==""}function wp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ap(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function l0(i){return i.replace(Uv,Fv)}function Fv(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return l0(t)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(i){return i.replace(Ov,Bv)}function Bv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var zv={[sr]:"SHADOWMAP_TYPE_PCF",[to]:"SHADOWMAP_TYPE_VSM"};function Gv(i){return zv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kv={[bs]:"ENVMAP_MODE_REFRACTION"};function Vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hv={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};function Wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hv[i.combine]||"ENVMAP_BLENDING_NONE"}function Xv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Gv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Vv(t),f=Wv(t),h=Lv(t),d=Nv(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(_=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?vt.tonemapping_pars_fragment:"",t.toneMapping!==Ui?Pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,Cv("linearToOutputTexel",t.outputColorSpace),Iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wa).join(`
`)),o=l0(o),o=wp(o,t),o=Ap(o,t),a=l0(a),a=wp(a,t),a=Ap(a,t),o=Ep(o),a=Ep(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=g+_+o,F=g+m+a,P=Sp(s,s.VERTEX_SHADER,A),w=Sp(s,s.FRAGMENT_SHADER,F);s.attachShader(p,P),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(B){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(p)||"",te=s.getShaderInfoLog(P)||"",j=s.getShaderInfoLog(w)||"",ee=$.trim(),oe=te.trim(),se=j.trim(),re=!0,he=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,P,w);else{let K=bp(s,P,"vertex"),Z=bp(s,w,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+ee+`
`+K+`
`+Z)}else ee!==""?tt("WebGLProgram: Program Info Log:",ee):(oe===""||se==="")&&(he=!1);he&&(B.diagnostics={runnable:re,programLog:ee,vertexShader:{log:oe,prefix:_},fragmentShader:{log:se,prefix:m}})}s.deleteShader(P),s.deleteShader(w),x=new oo(s,p),C=Dv(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let C;this.getAttributes=function(){return C===void 0&&T(this),C};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(p,bv)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=P,this.fragmentShader=w,this}var qv=0,u0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new h0(e),t.set(e,n)),n}},h0=class{constructor(e){this.id=qv++,this.code=e,this.usedTimes=0}};function Yv(i){return i===ws||i===za||i===Ga}function Kv(i,e,t,n,s,r){let o=new Gr,a=new u0,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,C,X,B,$,te){let j=B.fog,ee=$.geometry,oe=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,se=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,re=e.get(x.envMap||oe,se),he=h[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&tt("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let Z=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,U=Z!==void 0?Z.length:0,R=0;ee.morphAttributes.position!==void 0&&(R=1),ee.morphAttributes.normal!==void 0&&(R=2),ee.morphAttributes.color!==void 0&&(R=3);let O,D,I,y;if(he){let Be=zi[he];O=Be.vertexShader,D=Be.fragmentShader}else{O=x.vertexShader,D=x.fragmentShader;let Be=a.getVertexShaderStage(x),yt=a.getFragmentShaderStage(x);a.update(x,Be,yt),I=Be.id,y=yt.id}let b=i.getRenderTarget(),L=i.state.buffers.depth.getReversed(),W=$.isInstancedMesh===!0,G=$.isBatchedMesh===!0,V=!!x.map,S=!!x.matcap,N=!!re,v=N&&re.isPMREMTexture===!0,M=!!x.aoMap,E=!!x.lightMap,H=!!x.bumpMap&&x.wireframe===!1,q=!!x.normalMap,ae=!!x.displacementMap,ne=!!x.emissiveMap,ue=!!x.metalnessMap,le=!!x.roughnessMap,Se=x.anisotropy>0,Q=x.clearcoat>0,be=x.diffuseRoughness>0,Te=x.dispersion>0,ze=x.retroreflectivity>0,xe=x.iridescence>0,nt=x.sheen>0,Ie=x.transmission>0,Ve=Se&&!!x.anisotropyMap,Y=Q&&!!x.clearcoatMap,z=Q&&!!x.clearcoatNormalMap,fe=Q&&!!x.clearcoatRoughnessMap,we=be&&!!x.diffuseRoughnessMap,ve=xe&&!!x.iridescenceMap,Pe=xe&&!!x.iridescenceThicknessMap,Le=nt&&!!x.sheenColorMap,_e=nt&&!!x.sheenRoughnessMap,ye=!!x.specularMap,Ne=!!x.specularColorMap,qe=!!x.specularIntensityMap,ie=Ie&&!!x.transmissionMap,ge=Ie&&!!x.thicknessMap,Ee=!!x.gradientMap,Re=!!x.alphaMap,Fe=x.alphaTest>0,Oe=!!x.alphaHash,ct=!!x.extensions,Ce=Ui;x.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let mt=v?re.isCompressedCubeTexture?re.image[0].mipmaps:re.mipmaps:null,Qe={shaderID:he,shaderType:x.type,shaderName:x.name,vertexShader:O,fragmentShader:D,defines:x.defines,customVertexShaderID:I,customFragmentShaderID:y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:G,batchingColor:G&&$._colorsTexture!==null,instancing:W,instancingColor:W&&$.instanceColor!==null,instancingMorph:W&&$.morphTexture!==null,outputColorSpace:b===null?i.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:V,matcap:S,envMap:N,envMapMode:N&&re.mapping,envMapPMREM:v,envMapMaxLod:v?mt.length-1:null,envMapSize:v?mt[0].width:null,aoMap:M,lightMap:E,bumpMap:H,normalMap:q,displacementMap:ae,emissiveMap:ne,normalMapObjectSpace:q&&x.normalMapType===Yd,normalMapTangentSpace:q&&x.normalMapType===iu,packedNormalMap:q&&x.normalMapType===iu&&Yv(x.normalMap.format),metalnessMap:ue,roughnessMap:le,anisotropy:Se,anisotropyMap:Ve,clearcoat:Q,clearcoatMap:Y,clearcoatNormalMap:z,clearcoatRoughnessMap:fe,diffuseRoughness:be,diffuseRoughnessMap:we,dispersion:Te,retroreflection:ze,iridescence:xe,iridescenceMap:ve,iridescenceThicknessMap:Pe,sheen:nt,sheenColorMap:Le,sheenRoughnessMap:_e,specularMap:ye,specularColorMap:Ne,specularIntensityMap:qe,transmission:Ie,transmissionMap:ie,thicknessMap:ge,gradientMap:Ee,opaque:x.transparent===!1&&x.blending===no&&x.alphaToCoverage===!1,alphaMap:Re,alphaTest:Fe,alphaHash:Oe,combine:x.combine,mapUv:V&&d(x.map.channel),aoMapUv:M&&d(x.aoMap.channel),lightMapUv:E&&d(x.lightMap.channel),bumpMapUv:H&&d(x.bumpMap.channel),normalMapUv:q&&d(x.normalMap.channel),displacementMapUv:ae&&d(x.displacementMap.channel),emissiveMapUv:ne&&d(x.emissiveMap.channel),metalnessMapUv:ue&&d(x.metalnessMap.channel),roughnessMapUv:le&&d(x.roughnessMap.channel),anisotropyMapUv:Ve&&d(x.anisotropyMap.channel),clearcoatMapUv:Y&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:z&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:_e&&d(x.sheenRoughnessMap.channel),specularMapUv:ye&&d(x.specularMap.channel),specularColorMapUv:Ne&&d(x.specularColorMap.channel),specularIntensityMapUv:qe&&d(x.specularIntensityMap.channel),transmissionMapUv:ie&&d(x.transmissionMap.channel),thicknessMapUv:ge&&d(x.thicknessMap.channel),alphaMapUv:Re&&d(x.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(q||Se),vertexNormals:!!ee.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!ee.attributes.uv&&(V||Re),fog:!!j,useFog:x.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||ee.attributes.normal===void 0&&q===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:L,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:ee.attributes.position!==void 0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:R,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:te.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:V&&x.map.isVideoTexture===!0&&gt.getTransfer(x.map.colorSpace)===Ut,decodeVideoTextureEmissive:ne&&x.emissiveMap.isVideoTexture===!0&&gt.getTransfer(x.emissiveMap.colorSpace)===Ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pt,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ct&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&x.extensions.multiDraw===!0||G)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function _(x){let C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(let X in x.defines)C.push(X),C.push(x.defines[X]);return x.isRawShaderMaterial===!1&&(m(C,x),g(C,x)),C.push(x.customProgramCacheKey),C.join()}function m(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapPMREM),x.push(C.envMapMaxLod),x.push(C.envMapSize),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.diffuseRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.numSunLights),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numSunLightShadows),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbeGrids),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function g(x,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function A(x){let C=h[x.type],X;if(C){let B=zi[C];X=us.clone(B.uniforms)}else X=x.uniforms;return X}function F(x,C){let X=u.get(C);return X!==void 0?++X.usedTimes:(X=new Xv(i,C,x,s),l.push(X),u.set(C,X)),X}function P(x){if(--x.usedTimes===0){let C=l.indexOf(x);l[C]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:A,acquireProgram:F,releaseProgram:P,releaseShaderCache:w,programs:l,dispose:T}}function Zv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,_,m,g){let A=i[e];return A===void 0?(A={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},i[e]=A):(A.id=h.id,A.object=h,A.geometry=d,A.material=p,A.materialVariant=o(h),A.groupOrder=_,A.renderOrder=h.renderOrder,A.z=m,A.group=g),e++,A}function c(h,d,p,_,m,g,A){A.reversedDepth===!0&&(m=-m);let F=a(h,d,p,_,m,g);p.transmission>0?n.push(F):p.transparent===!0?s.push(F):t.push(F)}function l(h,d,p,_,m,g){let A=a(h,d,p,_,m,g);p.transmission>0?n.unshift(A):p.transparent===!0?s.unshift(A):t.unshift(A)}function u(h,d){t.length>1&&t.sort(h||Jv),n.length>1&&n.sort(d||Rp),s.length>1&&s.sort(d||Rp)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function $v(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Pp,i.set(n,[o])):s>=r.length?(o=new Pp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new Xe};break;case"SpotLight":t={position:new J,direction:new J,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function Qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var eM=0;function tM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nM(i){let e=new jv,t=Qv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new rt,o=new rt;function a(l){let u=0,f=0,h=0,d=0,p=0,_=0,m=0,g=0,A=0,F=0,P=0,w=0,T=0,x=0,C=0,X=0;l.sort(tM);for(let $=0,te=l.length;$<te;$++){let j=l[$],ee=j.color,oe=j.intensity,se=j.distance,re=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===ws?re=j.shadow.map.texture:re=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)u+=ee.r*oe,f+=ee.g*oe,h+=ee.b*oe;else if(j.isSunLight){let he=e.get(j);if(he.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let K=j.shadow,Z=t.get(j);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=re;let U=K.getViewportCount();for(let R=0;R<U;R++)n.sunShadowMatrix[_+R]=K.getMatrix(R),n.sunShadowCascade[_+R]=K._cascadeData[R];_+=U,p++}n.sun[d]=he,d++}else if(j.isDirectionalLight){let he=e.get(j);if(he.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){let K=j.shadow,Z=t.get(j);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=j.shadow.matrix,w++}n.directional[m]=he,m++}else if(j.isSpotLight){let he=e.get(j);he.position.setFromMatrixPosition(j.matrixWorld),he.color.copy(ee).multiplyScalar(oe),he.distance=se,he.coneCos=Math.cos(j.angle),he.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),he.decay=j.decay,n.spot[A]=he;let K=j.shadow;if(j.map&&(n.spotLightMap[C]=j.map,C++,K.updateMatrices(j),j.castShadow&&X++),n.spotLightMatrix[A]=K.matrix,j.castShadow){let Z=t.get(j);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,n.spotShadow[A]=Z,n.spotShadowMap[A]=re,x++}A++}else if(j.isRectAreaLight){let he=e.get(j);he.color.copy(ee).multiplyScalar(oe),he.halfWidth.set(j.width*.5,0,0),he.halfHeight.set(0,j.height*.5,0),n.rectArea[F]=he,F++}else if(j.isPointLight){let he=e.get(j);if(he.color.copy(j.color).multiplyScalar(j.intensity),he.distance=j.distance,he.decay=j.decay,j.castShadow){let K=j.shadow,Z=t.get(j);Z.shadowIntensity=K.intensity,Z.shadowBias=K.bias,Z.shadowNormalBias=K.normalBias,Z.shadowRadius=K.radius,Z.shadowMapSize=K.mapSize,Z.shadowCameraNear=K.camera.near,Z.shadowCameraFar=K.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=re,n.pointShadowMatrix[g]=j.shadow.matrix,T++}n.point[g]=he,g++}else if(j.isHemisphereLight){let he=e.get(j);he.skyColor.copy(j.color).multiplyScalar(oe),he.groundColor.copy(j.groundColor).multiplyScalar(oe),n.hemi[P]=he,P++}}F>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let B=n.hash;(B.sunLength!==d||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==A||B.rectAreaLength!==F||B.hemiLength!==P||B.numSunShadows!==p||B.numDirectionalShadows!==w||B.numPointShadows!==T||B.numSpotShadows!==x||B.numSpotMaps!==C)&&(n.sun.length=d,n.directional.length=m,n.spot.length=A,n.rectArea.length=F,n.point.length=g,n.hemi.length=P,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+C-X,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=X,B.sunLength=d,B.directionalLength=m,B.pointLength=g,B.spotLength=A,B.rectAreaLength=F,B.hemiLength=P,B.numSunShadows=p,B.numDirectionalShadows=w,B.numPointShadows=T,B.numSpotShadows=x,B.numSpotMaps=C,n.version=eM++)}function c(l,u){let f=0,h=0,d=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let A=0,F=l.length;A<F;A++){let P=l[A];if(P.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(P.matrixWorld),w.direction.transformDirection(g),f++}else if(P.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(P.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(P.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(P.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(P.width*.5,0,0),w.halfHeight.set(0,P.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(P.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(g),d++}else if(P.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(P.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Ip(i){let e=new nM(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function iM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ip(i),e.set(s,[a])):r>=o.length?(a=new Ip(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rM=`uniform sampler2D shadow_pass;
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
}`,oM=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],aM=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Lp=new rt,Ha=new J,s0=new J;function cM(i,e,t){let n=new Ms,s=new Me,r=new Me,o=new Nt,a=new ol,c=new al,l={},u=t.maxTextureSize,f={[Wn]:Sn,[Sn]:Wn,[pt]:pt},h=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:sM,fragmentShader:rM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new ft;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ot(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let g=this.type;this.render=function(T,x,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Md&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let X=i.getRenderTarget(),B=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),te=i.state;te.setBlending(as),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);let j=g!==this.type;j&&x.traverse(function(ee){ee.material&&(Array.isArray(ee.material)?ee.material.forEach(oe=>oe.needsUpdate=!0):ee.material.needsUpdate=!0)});for(let ee=0,oe=T.length;ee<oe;ee++){let se=T[ee],re=se.shadow;if(re===void 0){tt("WebGLShadowMap:",se,"has no shadow.");continue}if(re.autoUpdate===!1&&re.needsUpdate===!1)continue;s.copy(re.mapSize);let he=re.getFrameExtents();s.multiply(he),r.copy(re.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,re.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,re.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(re.camera._reversedDepth=K,re.map===null||j===!0){if(re.map!==null&&(re.map.depthTexture!==null&&(re.map.depthTexture.dispose(),re.map.depthTexture=null),re.map.dispose()),this.type===to){if(se.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}re.map=new sn(s.x,s.y,{format:ws,type:pn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),re.map.texture.name=se.name+".shadowMap",re.map.depthTexture=new es(s.x,s.y,Rn),re.map.depthTexture.name=se.name+".shadowMapDepth",re.map.depthTexture.format=Li,re.map.depthTexture.compareFunction=null,re.map.depthTexture.minFilter=Ht,re.map.depthTexture.magFilter=Ht}else se.isPointLight?(re.map=new Xa(s.x),re.map.depthTexture=new oa(s.x,Mi)):(re.map=new sn(s.x,s.y),re.map.depthTexture=new es(s.x,s.y,Mi)),re.map.depthTexture.name=se.name+".shadowMap",re.map.depthTexture.format=Li,this.type===sr?(re.map.depthTexture.compareFunction=K?Xh:Wh,re.map.depthTexture.minFilter=fn,re.map.depthTexture.magFilter=fn):(re.map.depthTexture.compareFunction=null,re.map.depthTexture.minFilter=Ht,re.map.depthTexture.magFilter=Ht);re.camera.updateProjectionMatrix()}re.map.isWebGLCubeRenderTarget!==!0&&(re.map.width!==s.x||re.map.height!==s.y)&&re.map.setSize(s.x,s.y);let Z=re.map.isWebGLCubeRenderTarget?6:re.getViewportCount();se.isPointLight!==!0&&re.updateMatrices(se,C);let U=(re.camera.layers.mask&4294967294)!==0?re.camera.layers:C.layers;for(let R=0;R<Z;R++){let O=re.getCamera(R);if(se.isPointLight){let D=re.camera,I=re.matrix,y=se.distance||D.far;y!==D.far&&(D.far=y,D.updateProjectionMatrix()),Ha.setFromMatrixPosition(se.matrixWorld),D.position.copy(Ha),s0.copy(D.position),s0.add(oM[R]),D.up.copy(aM[R]),D.lookAt(s0),D.updateMatrixWorld(),I.makeTranslation(-Ha.x,-Ha.y,-Ha.z),Lp.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),re._frustum.setFromProjectionMatrix(Lp,D.coordinateSystem,D.reversedDepth)}if(re.map.isWebGLCubeRenderTarget)i.setRenderTarget(re.map,R),i.clear();else{R===0&&(i.setRenderTarget(re.map),i.clear());let D=re.getViewport(R);o.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),te.viewport(o)}n=re.getFrustum(R),P(x,C,O,se,U,this.type)}re.isPointLightShadow!==!0&&this.type===to&&A(re,C),re.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(X,B,$)};function A(T,x){let C=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new sn(s.x,s.y,{format:ws,type:pn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,C,h,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,C,d,_,null)}function F(T,x,C,X){let B=null,$=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if($!==void 0)B=$;else if(B=C.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let te=B.uuid,j=x.uuid,ee=l[te];ee===void 0&&(ee={},l[te]=ee);let oe=ee[j];oe===void 0&&(oe=B.clone(),ee[j]=oe,x.addEventListener("dispose",w)),B=oe}if(B.visible=x.visible,B.wireframe=x.wireframe,X===to?B.side=x.shadowSide!==null?x.shadowSide:x.side:B.side=x.shadowSide!==null?x.shadowSide:f[x.side],B.alphaMap=x.alphaMap,B.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,B.map=x.map,B.clipShadows=x.clipShadows,B.clippingPlanes=x.clippingPlanes,B.clipIntersection=x.clipIntersection,B.displacementMap=x.displacementMap,B.displacementScale=x.displacementScale,B.displacementBias=x.displacementBias,B.wireframeLinewidth=x.wireframeLinewidth,B.linewidth=x.linewidth,C.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let te=i.properties.get(B);te.light=C}return B}function P(T,x,C,X,B,$){if(T.visible===!1)return;if(T.layers.test(B)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&$===to)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let ee=e.update(T),oe=T.material;if(Array.isArray(oe)){let se=ee.groups;for(let re=0,he=se.length;re<he;re++){let K=se[re],Z=oe[K.materialIndex];if(Z&&Z.visible){let U=F(T,Z,X,$);T.onBeforeShadow(i,T,x,C,ee,U,K),i.renderBufferDirect(C,null,ee,U,T,K),T.onAfterShadow(i,T,x,C,ee,U,K)}}}else if(oe.visible){let se=F(T,oe,X,$);T.onBeforeShadow(i,T,x,C,ee,se,null),i.renderBufferDirect(C,null,ee,se,T,null),T.onAfterShadow(i,T,x,C,ee,se,null)}}let j=T.children;for(let ee=0,oe=j.length;ee<oe;ee++)P(j[ee],x,C,X,B,$)}function w(T){T.target.removeEventListener("dispose",w);for(let C in l){let X=l[C],B=T.target.uuid;B in X&&(X[B].dispose(),delete X[B])}}}function lM(i,e){function t(){let ie=!1,ge=new Nt,Ee=null,Re=new Nt(0,0,0,0);return{setMask:function(Fe){Ee!==Fe&&!ie&&(i.colorMask(Fe,Fe,Fe,Fe),Ee=Fe)},setLocked:function(Fe){ie=Fe},setClear:function(Fe,Oe,ct,Ce,mt){mt===!0&&(Fe*=Ce,Oe*=Ce,ct*=Ce),ge.set(Fe,Oe,ct,Ce),Re.equals(ge)===!1&&(i.clearColor(Fe,Oe,ct,Ce),Re.copy(ge))},reset:function(){ie=!1,Ee=null,Re.set(-1,0,0,0)}}}function n(){let ie=!1,ge=!1,Ee=null,Re=null,Fe=null;return{setReversed:function(Oe){if(ge!==Oe){let ct=e.get("EXT_clip_control");Oe?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),ge=Oe;let Ce=Fe;Fe=null,this.setClear(Ce)}},getReversed:function(){return ge},setTest:function(Oe){Oe?L(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(Oe){Ee!==Oe&&!ie&&(i.depthMask(Oe),Ee=Oe)},setFunc:function(Oe){if(ge&&(Oe=ip[Oe]),Re!==Oe){switch(Oe){case Vc:i.depthFunc(i.NEVER);break;case Hc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case Xc:i.depthFunc(i.EQUAL);break;case qc:i.depthFunc(i.GEQUAL);break;case Yc:i.depthFunc(i.GREATER);break;case Kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Oe}},setLocked:function(Oe){ie=Oe},setClear:function(Oe){Fe!==Oe&&(Fe=Oe,ge&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){ie=!1,Ee=null,Re=null,Fe=null,ge=!1}}}function s(){let ie=!1,ge=null,Ee=null,Re=null,Fe=null,Oe=null,ct=null,Ce=null,mt=null;return{setTest:function(Qe){ie||(Qe?L(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(Qe){ge!==Qe&&!ie&&(i.stencilMask(Qe),ge=Qe)},setFunc:function(Qe,Be,yt){(Ee!==Qe||Re!==Be||Fe!==yt)&&(i.stencilFunc(Qe,Be,yt),Ee=Qe,Re=Be,Fe=yt)},setOp:function(Qe,Be,yt){(Oe!==Qe||ct!==Be||Ce!==yt)&&(i.stencilOp(Qe,Be,yt),Oe=Qe,ct=Be,Ce=yt)},setLocked:function(Qe){ie=Qe},setClear:function(Qe){mt!==Qe&&(i.clearStencil(Qe),mt=Qe)},reset:function(){ie=!1,ge=null,Ee=null,Re=null,Fe=null,Oe=null,ct=null,Ce=null,mt=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,m=!1,g=null,A=null,F=null,P=null,w=null,T=null,x=null,C=new Xe(0,0,0),X=0,B=!1,$=null,te=null,j=null,ee=null,oe=null,se=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,he=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(K)[1]),re=he>=1):K.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),re=he>=2);let Z=null,U={},R=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),D=new Nt().fromArray(R),I=new Nt().fromArray(O);function y(ie,ge,Ee,Re){let Fe=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(ie,Oe),i.texParameteri(ie,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ie,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<Ee;ct++)ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(ge+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Oe}let b={};b[i.TEXTURE_2D]=y(i.TEXTURE_2D,i.TEXTURE_2D,1),b[i.TEXTURE_CUBE_MAP]=y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),b[i.TEXTURE_2D_ARRAY]=y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),b[i.TEXTURE_3D]=y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),L(i.DEPTH_TEST),o.setFunc(Dr),q(!1),ae(Ph),L(i.CULL_FACE),E(as);function L(ie){u[ie]!==!0&&(i.enable(ie),u[ie]=!0)}function W(ie){u[ie]!==!1&&(i.disable(ie),u[ie]=!1)}function G(ie,ge){return ie===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ge&&h[i.READ_FRAMEBUFFER]===ge?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ge),h[i.DRAW_FRAMEBUFFER]=ge,h[i.READ_FRAMEBUFFER]=ge,!0):h[ie]===ge?!1:(i.bindFramebuffer(ie,ge),h[ie]=ge,!0)}function V(ie){return ie===i.FRAMEBUFFER&&(ie=i.DRAW_FRAMEBUFFER),h[ie]||null}function S(ie,ge){let Ee=p,Re=!1;if(ie){Ee=d.get(ge),Ee===void 0&&(Ee=[],d.set(ge,Ee));let Fe=ie.textures;if(Ee.length!==Fe.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,ct=Fe.length;Oe<ct;Oe++)Ee[Oe]=i.COLOR_ATTACHMENT0+Oe;Ee.length=Fe.length,Re=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,Re=!0);Re&&i.drawBuffers(Ee)}function N(ie){return _!==ie?(i.useProgram(ie),_=ie,!0):!1}let v={[rr]:i.FUNC_ADD,[Td]:i.FUNC_SUBTRACT,[bd]:i.FUNC_REVERSE_SUBTRACT};v[wd]=i.MIN,v[Ad]=i.MAX;let M={[Ed]:i.ZERO,[Cd]:i.ONE,[Rd]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[Ud]:i.SRC_ALPHA_SATURATE,[Nd]:i.DST_COLOR,[Id]:i.DST_ALPHA,[Pd]:i.ONE_MINUS_SRC_COLOR,[Dh]:i.ONE_MINUS_SRC_ALPHA,[Dd]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[Od]:i.ONE_MINUS_CONSTANT_COLOR,[Bd]:i.CONSTANT_ALPHA,[zd]:i.ONE_MINUS_CONSTANT_ALPHA};function E(ie,ge,Ee,Re,Fe,Oe,ct,Ce,mt,Qe){if(ie===as){m===!0&&(W(i.BLEND),m=!1);return}if(m===!1&&(L(i.BLEND),m=!0),ie!==Sd){if(ie!==g||Qe!==B){if((A!==rr||w!==rr)&&(i.blendEquation(i.FUNC_ADD),A=rr,w=rr),Qe)switch(ie){case no:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFunc(i.ONE,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",ie);break}else switch(ie){case no:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ih:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",ie);break}F=null,P=null,T=null,x=null,C.set(0,0,0),X=0,g=ie,B=Qe}return}Fe=Fe||ge,Oe=Oe||Ee,ct=ct||Re,(ge!==A||Fe!==w)&&(i.blendEquationSeparate(v[ge],v[Fe]),A=ge,w=Fe),(Ee!==F||Re!==P||Oe!==T||ct!==x)&&(i.blendFuncSeparate(M[Ee],M[Re],M[Oe],M[ct]),F=Ee,P=Re,T=Oe,x=ct),(Ce.equals(C)===!1||mt!==X)&&(i.blendColor(Ce.r,Ce.g,Ce.b,mt),C.copy(Ce),X=mt),g=ie,B=!1}function H(ie,ge){ie.side===pt?W(i.CULL_FACE):L(i.CULL_FACE);let Ee=ie.side===Sn;ge&&(Ee=!Ee),q(Ee),ie.blending===no&&ie.transparent===!1?E(as):E(ie.blending,ie.blendEquation,ie.blendSrc,ie.blendDst,ie.blendEquationAlpha,ie.blendSrcAlpha,ie.blendDstAlpha,ie.blendColor,ie.blendAlpha,ie.premultipliedAlpha),o.setFunc(ie.depthFunc),o.setTest(ie.depthTest),o.setMask(ie.depthWrite),r.setMask(ie.colorWrite);let Re=ie.stencilWrite;a.setTest(Re),Re&&(a.setMask(ie.stencilWriteMask),a.setFunc(ie.stencilFunc,ie.stencilRef,ie.stencilFuncMask),a.setOp(ie.stencilFail,ie.stencilZFail,ie.stencilZPass)),ue(ie.polygonOffset,ie.polygonOffsetFactor,ie.polygonOffsetUnits),ie.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(ie){$!==ie&&(ie?i.frontFace(i.CW):i.frontFace(i.CCW),$=ie)}function ae(ie){ie!==yd?(L(i.CULL_FACE),ie!==te&&(ie===Ph?i.cullFace(i.BACK):ie===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),te=ie}function ne(ie){ie!==j&&(re&&i.lineWidth(ie),j=ie)}function ue(ie,ge,Ee){ie?(L(i.POLYGON_OFFSET_FILL),(ee!==ge||oe!==Ee)&&(ee=ge,oe=Ee,o.getReversed()&&(ge=-ge,Ee=-Ee),i.polygonOffset(ge,Ee))):W(i.POLYGON_OFFSET_FILL)}function le(ie){ie?L(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function Se(ie){ie===void 0&&(ie=i.TEXTURE0+se-1),Z!==ie&&(i.activeTexture(ie),Z=ie)}function Q(ie,ge,Ee){Ee===void 0&&(Z===null?Ee=i.TEXTURE0+se-1:Ee=Z);let Re=U[Ee];Re===void 0&&(Re={type:void 0,texture:void 0},U[Ee]=Re),(Re.type!==ie||Re.texture!==ge)&&(Z!==Ee&&(i.activeTexture(Ee),Z=Ee),i.bindTexture(ie,ge||b[ie]),Re.type=ie,Re.texture=ge)}function be(){let ie=U[Z];ie!==void 0&&ie.type!==void 0&&(i.bindTexture(ie.type,null),ie.type=void 0,ie.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(ie){at("WebGLState:",ie)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(ie){at("WebGLState:",ie)}}function xe(){try{i.texSubImage2D(...arguments)}catch(ie){at("WebGLState:",ie)}}function nt(){try{i.texSubImage3D(...arguments)}catch(ie){at("WebGLState:",ie)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(ie){at("WebGLState:",ie)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(ie){at("WebGLState:",ie)}}function Y(){try{i.texStorage2D(...arguments)}catch(ie){at("WebGLState:",ie)}}function z(){try{i.texStorage3D(...arguments)}catch(ie){at("WebGLState:",ie)}}function fe(){try{i.texImage2D(...arguments)}catch(ie){at("WebGLState:",ie)}}function we(){try{i.texImage3D(...arguments)}catch(ie){at("WebGLState:",ie)}}function ve(ie){return f[ie]!==void 0?f[ie]:i.getParameter(ie)}function Pe(ie,ge){f[ie]!==ge&&(i.pixelStorei(ie,ge),f[ie]=ge)}function Le(ie){D.equals(ie)===!1&&(i.scissor(ie.x,ie.y,ie.z,ie.w),D.copy(ie))}function _e(ie){I.equals(ie)===!1&&(i.viewport(ie.x,ie.y,ie.z,ie.w),I.copy(ie))}function ye(ie,ge){let Ee=l.get(ge);Ee===void 0&&(Ee=new WeakMap,l.set(ge,Ee));let Re=Ee.get(ie);Re===void 0&&(Re=i.getUniformBlockIndex(ge,ie.name),i.uniformBlockBinding(ge,Re,Re),Ee.set(ie,Re))}function Ne(ie,ge,Ee){let Fe=l.get(ge).get(ie);c[Fe]!==Ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,Fe,Ee),c[Fe]=Ee)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,U={},h={},c={},d=new WeakMap,p=[],_=null,m=!1,g=null,A=null,F=null,P=null,w=null,T=null,x=null,C=new Xe(0,0,0),X=0,B=!1,$=null,te=null,j=null,ee=null,oe=null,D.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:L,disable:W,bindFramebuffer:G,getBoundFramebuffer:V,drawBuffers:S,useProgram:N,setBlending:E,setMaterial:H,setFlipSided:q,setCullFace:ae,setLineWidth:ne,setPolygonOffset:ue,setScissorTest:le,activeTexture:Se,bindTexture:Q,unbindTexture:be,compressedTexImage2D:Te,compressedTexImage3D:ze,texImage2D:fe,texImage3D:we,pixelStorei:Pe,getParameter:ve,updateUBOMapping:ye,uniformBlockBinding:Ne,texStorage2D:Y,texStorage3D:z,texSubImage2D:xe,texSubImage3D:nt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Ve,scissor:Le,viewport:_e,reset:qe}}function uM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(Y=>p.delete(Y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(Y,z){return m?new OffscreenCanvas(Y,z):Or("canvas")}function A(Y,z,fe){let we=1,ve=Ve(Y);if((ve.width>fe||ve.height>fe)&&(we=fe/Math.max(ve.width,ve.height)),we<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let Pe=Math.floor(we*ve.width),Le=Math.floor(we*ve.height);h===void 0&&(h=g(Pe,Le));let _e=z?g(Pe,Le):h;return _e.width=Pe,_e.height=Le,_e.getContext("2d").drawImage(Y,0,0,Pe,Le),tt("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+Pe+"x"+Le+")."),_e}else return"data"in Y&&tt("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),Y;return Y}function F(Y){return Y.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:Y.generateMipmaps}function P(Y){i.generateMipmap(Y)}function w(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(Y,z,fe,we,ve,Pe=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let Le;we&&(Le=e.get("EXT_texture_norm16"),Le||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _e=z;if(z===i.RED&&(fe===i.FLOAT&&(_e=i.R32F),fe===i.HALF_FLOAT&&(_e=i.R16F),fe===i.UNSIGNED_BYTE&&(_e=i.R8),fe===i.UNSIGNED_SHORT&&Le&&(_e=Le.R16_EXT),fe===i.SHORT&&Le&&(_e=Le.R16_SNORM_EXT)),z===i.RED_INTEGER&&(fe===i.UNSIGNED_BYTE&&(_e=i.R8UI),fe===i.UNSIGNED_SHORT&&(_e=i.R16UI),fe===i.UNSIGNED_INT&&(_e=i.R32UI),fe===i.BYTE&&(_e=i.R8I),fe===i.SHORT&&(_e=i.R16I),fe===i.INT&&(_e=i.R32I)),z===i.RG&&(fe===i.FLOAT&&(_e=i.RG32F),fe===i.HALF_FLOAT&&(_e=i.RG16F),fe===i.UNSIGNED_BYTE&&(_e=i.RG8),fe===i.UNSIGNED_SHORT&&Le&&(_e=Le.RG16_EXT),fe===i.SHORT&&Le&&(_e=Le.RG16_SNORM_EXT)),z===i.RG_INTEGER&&(fe===i.UNSIGNED_BYTE&&(_e=i.RG8UI),fe===i.UNSIGNED_SHORT&&(_e=i.RG16UI),fe===i.UNSIGNED_INT&&(_e=i.RG32UI),fe===i.BYTE&&(_e=i.RG8I),fe===i.SHORT&&(_e=i.RG16I),fe===i.INT&&(_e=i.RG32I)),z===i.RGB_INTEGER&&(fe===i.UNSIGNED_BYTE&&(_e=i.RGB8UI),fe===i.UNSIGNED_SHORT&&(_e=i.RGB16UI),fe===i.UNSIGNED_INT&&(_e=i.RGB32UI),fe===i.BYTE&&(_e=i.RGB8I),fe===i.SHORT&&(_e=i.RGB16I),fe===i.INT&&(_e=i.RGB32I)),z===i.RGBA_INTEGER&&(fe===i.UNSIGNED_BYTE&&(_e=i.RGBA8UI),fe===i.UNSIGNED_SHORT&&(_e=i.RGBA16UI),fe===i.UNSIGNED_INT&&(_e=i.RGBA32UI),fe===i.BYTE&&(_e=i.RGBA8I),fe===i.SHORT&&(_e=i.RGBA16I),fe===i.INT&&(_e=i.RGBA32I)),z===i.RGB&&(fe===i.UNSIGNED_SHORT&&Le&&(_e=Le.RGB16_EXT),fe===i.SHORT&&Le&&(_e=Le.RGB16_SNORM_EXT),fe===i.UNSIGNED_INT_5_9_9_9_REV&&(_e=i.RGB9_E5),fe===i.UNSIGNED_INT_10F_11F_11F_REV&&(_e=i.R11F_G11F_B10F)),z===i.RGBA){let ye=Pe?Jo:gt.getTransfer(ve);fe===i.FLOAT&&(_e=i.RGBA32F),fe===i.HALF_FLOAT&&(_e=i.RGBA16F),fe===i.UNSIGNED_BYTE&&(_e=ye===Ut?i.SRGB8_ALPHA8:i.RGBA8),fe===i.UNSIGNED_SHORT&&Le&&(_e=Le.RGBA16_EXT),fe===i.SHORT&&Le&&(_e=Le.RGBA16_SNORM_EXT),fe===i.UNSIGNED_SHORT_4_4_4_4&&(_e=i.RGBA4),fe===i.UNSIGNED_SHORT_5_5_5_1&&(_e=i.RGB5_A1)}return(_e===i.R16F||_e===i.R32F||_e===i.RG16F||_e===i.RG32F||_e===i.RGBA16F||_e===i.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function x(Y,z){let fe;return Y?z===null||z===Mi||z===ar?fe=i.DEPTH24_STENCIL8:z===Rn?fe=i.DEPTH32F_STENCIL8:z===so&&(fe=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):z===null||z===Mi||z===ar?fe=i.DEPTH_COMPONENT24:z===Rn?fe=i.DEPTH_COMPONENT32F:z===so&&(fe=i.DEPTH_COMPONENT16),fe}function C(Y,z){return F(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==Ht&&Y.minFilter!==fn?Math.log2(Math.max(z.width,z.height))+1:Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?z.mipmaps.length:1}function X(Y){let z=new WeakRef(Y);n.get(Y).__ref=z,p.add(z),_.register(Y,z,z)}function B(Y){let z=n.get(Y).__ref;z!==void 0&&(p.delete(z),_.unregister(z))}function $(Y){j(Y.target)}function te(Y){ee(Y.target)}function j(Y){Y.removeEventListener("dispose",$),B(Y),se(Y),Y.isVideoTexture&&u.delete(Y),Y.isHTMLTexture&&f.delete(Y)}function ee(Y){Y.removeEventListener("dispose",te),B(Y),he(Y)}function oe(){for(let Y of p){let z=Y.deref();z!==void 0&&(z.isRenderTarget===!0?ee(z):j(z))}p.clear(),f.clear()}function se(Y){let z=n.get(Y);if(z.__webglInit===void 0)return;let fe=Y.source,we=d.get(fe);if(we){let ve=we[z.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&re(Y),Object.keys(we).length===0&&d.delete(fe)}n.remove(Y)}function re(Y){let z=n.get(Y);i.deleteTexture(z.__webglTexture);let fe=Y.source,we=d.get(fe);delete we[z.__cacheKey],o.memory.textures--}function he(Y){let z=n.get(Y);z.__depthDisposeCallback&&z.__depthDisposeCallback();let fe=Y.depthTexture;if(fe&&fe.renderTarget===Y&&j(fe),Y.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(z.__webglFramebuffer[ve]))for(let Pe=0;Pe<z.__webglFramebuffer[ve].length;Pe++)i.deleteFramebuffer(z.__webglFramebuffer[ve][Pe]);else i.deleteFramebuffer(z.__webglFramebuffer[ve]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[ve])}else{if(Array.isArray(z.__webglFramebuffer))for(let ve=0;ve<z.__webglFramebuffer.length;ve++)i.deleteFramebuffer(z.__webglFramebuffer[ve]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let ve=0;ve<z.__webglColorRenderbuffer.length;ve++)z.__webglColorRenderbuffer[ve]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[ve]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}let we=Y.textures;for(let ve=0,Pe=we.length;ve<Pe;ve++){let Le=n.get(we[ve]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(we[ve])}n.remove(Y)}let K=0;function Z(){K=0}function U(){return K}function R(Y){K=Y}function O(){let Y=K;return Y>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(Y+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,Y}function D(Y){let z=[];return z.push(Y.wrapS),z.push(Y.wrapT),z.push(Y.wrapR||0),z.push(Y.magFilter),z.push(Y.minFilter),z.push(Y.anisotropy),z.push(Y.internalFormat),z.push(Y.format),z.push(Y.type),z.push(Y.generateMipmaps),z.push(Y.mipmapsAutoUpdate),z.push(Y.premultiplyAlpha),z.push(Y.flipY),z.push(Y.unpackAlignment),z.push(Y.colorSpace),z.join()}function I(Y,z){let fe=n.get(Y);if(Y.isVideoTexture&&nt(Y),Y.isRenderTargetTexture===!1&&Y.isExternalTexture!==!0&&Y.version>0&&fe.__version!==Y.version){let we=Y.image;if(we===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{E(fe,Y,z);return}}else Y.isExternalTexture&&(fe.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture,i.TEXTURE0+z)}function y(Y,z){let fe=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&fe.__version!==Y.version){E(fe,Y,z);return}else Y.isExternalTexture&&(fe.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,fe.__webglTexture,i.TEXTURE0+z)}function b(Y,z){let fe=n.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&fe.__version!==Y.version){E(fe,Y,z);return}t.bindTexture(i.TEXTURE_3D,fe.__webglTexture,i.TEXTURE0+z)}function L(Y,z){let fe=n.get(Y);if(Y.version>0&&fe.__version!==Y.version){H(fe,Y,z);return}t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture,i.TEXTURE0+z)}let W={[Fn]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},G={[Ht]:i.NEAREST,[io]:i.NEAREST_MIPMAP_NEAREST,[Da]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[xl]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},V={[Zd]:i.NEVER,[qh]:i.ALWAYS,[Jd]:i.LESS,[Wh]:i.LEQUAL,[$d]:i.EQUAL,[Xh]:i.GEQUAL,[jd]:i.GREATER,[Qd]:i.NOTEQUAL};function S(Y,z){let fe=z.magFilter,we=z.minFilter;if(z.type===Rn&&z.format!==Li&&z.format!==Oi&&e.has("OES_texture_float_linear")===!1&&((fe!==Ht||we!==Ht&&we!==io)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),fe=Ht,we=we!==Ht&&we!==fn&&z.mipmaps.length>0?io:Ht),i.texParameteri(Y,i.TEXTURE_WRAP_S,W[z.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,W[z.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,W[z.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,G[fe]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,G[we]),z.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,V[z.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(z.magFilter===Ht||z.minFilter!==Da&&z.minFilter!==Fi||z.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(z.anisotropy>1||n.get(z).__currentAnisotropy){let ve=e.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(z.anisotropy,s.getMaxAnisotropy())),n.get(z).__currentAnisotropy=z.anisotropy}}}function N(Y,z){let fe=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,z.addEventListener("dispose",$),X(z));let we=z.source,ve=d.get(we);ve===void 0&&(ve={},d.set(we,ve));let Pe=D(z);if(Pe!==Y.__cacheKey){ve[Pe]===void 0&&(ve[Pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,fe=!0),ve[Pe].usedTimes++;let Le=ve[Y.__cacheKey];Le!==void 0&&(ve[Y.__cacheKey].usedTimes--,Le.usedTimes===0&&re(z)),Y.__cacheKey=Pe,Y.__webglTexture=ve[Pe].texture}return fe}function v(Y,z,fe){return Math.floor(Math.floor(Y/fe)/z)}function M(Y,z,fe,we){let Pe=Y.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,z.width,z.height,fe,we,z.data);else{Pe.sort((qe,ie)=>qe.start-ie.start);let Le=0;for(let qe=1;qe<Pe.length;qe++){let ie=Pe[Le],ge=Pe[qe],Ee=ie.start+ie.count,Re=v(ge.start,z.width,4),Fe=v(ie.start,z.width,4);ge.start<=Ee+1&&Re===Fe&&v(ge.start+ge.count-1,z.width,4)===Re?ie.count=Math.max(ie.count,ge.start+ge.count-ie.start):(++Le,Pe[Le]=ge)}Pe.length=Le+1;let _e=t.getParameter(i.UNPACK_ROW_LENGTH),ye=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,z.width);for(let qe=0,ie=Pe.length;qe<ie;qe++){let ge=Pe[qe],Ee=Math.floor(ge.start/4),Re=Math.ceil(ge.count/4),Fe=Ee%z.width,Oe=Math.floor(Ee/z.width),ct=Re,Ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,Fe,Oe,ct,Ce,fe,we,z.data)}Y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,_e),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function E(Y,z,fe){let we=i.TEXTURE_2D;(z.isDataArrayTexture||z.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),z.isData3DTexture&&(we=i.TEXTURE_3D);let ve=N(Y,z),Pe=z.source;t.bindTexture(we,Y.__webglTexture,i.TEXTURE0+fe);let Le=n.get(Pe);if(Pe.version!==Le.__version||ve===!0){if(t.activeTexture(i.TEXTURE0+fe),(typeof ImageBitmap<"u"&&z.image instanceof ImageBitmap)===!1){let Ce=gt.getPrimaries(gt.workingColorSpace),mt=z.colorSpace===Si?null:gt.getPrimaries(z.colorSpace),Qe=z.colorSpace===Si||Ce===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment);let ye=A(z.image,!1,s.maxTextureSize);ye=Ie(z,ye);let Ne=r.convert(z.format,z.colorSpace),qe=r.convert(z.type),ie=T(z.internalFormat,Ne,qe,z.normalized,z.colorSpace,z.isVideoTexture);S(we,z);let ge,Ee=z.mipmaps,Re=z.isVideoTexture!==!0,Fe=Le.__version===void 0||ve===!0,Oe=Pe.dataReady,ct=C(z,ye);if(z.isDepthTexture)ie=x(z.format===Oi,z.type),Fe&&(Re?t.texStorage2D(i.TEXTURE_2D,1,ie,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,ie,ye.width,ye.height,0,Ne,qe,null));else if(z.isDataTexture)if(Ee.length>0){Re&&Fe&&t.texStorage2D(i.TEXTURE_2D,ct,ie,Ee[0].width,Ee[0].height);for(let Ce=0,mt=Ee.length;Ce<mt;Ce++)ge=Ee[Ce],Re?Oe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,ge.width,ge.height,Ne,qe,ge.data):t.texImage2D(i.TEXTURE_2D,Ce,ie,ge.width,ge.height,0,Ne,qe,ge.data);z.generateMipmaps=!1}else Re?(Fe&&t.texStorage2D(i.TEXTURE_2D,ct,ie,ye.width,ye.height),Oe&&M(z,ye,Ne,qe)):t.texImage2D(i.TEXTURE_2D,0,ie,ye.width,ye.height,0,Ne,qe,ye.data);else if(z.isCompressedTexture)if(z.isCompressedArrayTexture){Re&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,ie,Ee[0].width,Ee[0].height,ye.depth);for(let Ce=0,mt=Ee.length;Ce<mt;Ce++)if(ge=Ee[Ce],z.format!==ri)if(Ne!==null)if(Re){if(Oe)if(z.layerUpdates.size>0){let Qe=n0(ge.width,ge.height,z.format,z.type);for(let Be of z.layerUpdates){let yt=ge.data.subarray(Be*Qe/ge.data.BYTES_PER_ELEMENT,(Be+1)*Qe/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,Be,ge.width,ge.height,1,Ne,yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,ge.width,ge.height,ye.depth,Ne,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,ie,ge.width,ge.height,ye.depth,0,ge.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,ge.width,ge.height,ye.depth,Ne,qe,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,ie,ge.width,ge.height,ye.depth,0,Ne,qe,ge.data);z.layerUpdates.size>0&&z.clearLayerUpdates()}else{Re&&Fe&&t.texStorage2D(i.TEXTURE_2D,ct,ie,Ee[0].width,Ee[0].height);for(let Ce=0,mt=Ee.length;Ce<mt;Ce++)ge=Ee[Ce],z.format!==ri?Ne!==null?Re?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,ge.width,ge.height,Ne,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,ie,ge.width,ge.height,0,ge.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Oe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,ge.width,ge.height,Ne,qe,ge.data):t.texImage2D(i.TEXTURE_2D,Ce,ie,ge.width,ge.height,0,Ne,qe,ge.data)}else if(z.isDataArrayTexture)if(Re){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,ie,ye.width,ye.height,ye.depth),Oe)if(z.layerUpdates.size>0){let Ce=n0(ye.width,ye.height,z.format,z.type);for(let mt of z.layerUpdates){let Qe=ye.data.subarray(mt*Ce/ye.data.BYTES_PER_ELEMENT,(mt+1)*Ce/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,ye.width,ye.height,1,Ne,qe,Qe)}z.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ne,qe,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,ye.width,ye.height,ye.depth,0,Ne,qe,ye.data);else if(z.isData3DTexture)Re?(Fe&&t.texStorage3D(i.TEXTURE_3D,ct,ie,ye.width,ye.height,ye.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ne,qe,ye.data)):t.texImage3D(i.TEXTURE_3D,0,ie,ye.width,ye.height,ye.depth,0,Ne,qe,ye.data);else if(z.isFramebufferTexture){if(Fe)if(Re)t.texStorage2D(i.TEXTURE_2D,ct,ie,ye.width,ye.height);else{let Ce=ye.width,mt=ye.height;for(let Qe=0;Qe<ct;Qe++)t.texImage2D(i.TEXTURE_2D,Qe,ie,Ce,mt,0,Ne,qe,null),Ce>>=1,mt>>=1}}else if(z.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ce=i.canvas;if(Ce.getAttribute("content")!=="drawable"&&Ce.setAttribute("content","drawable"),ye.hasAttribute("drawable")||ye.setAttribute("drawable",""),ye.parentNode!==Ce){Ce.appendChild(ye),f.add(z),Ce.onpaint=yt=>{let on=yt.changedElements;for(let hi of f)on.includes(hi.image)&&(hi.needsUpdate=!0)},Ce.requestPaint();return}let mt;try{mt=Ce.getElementImageDefaultSize(ye)}catch(yt){if(yt.name!=="InvalidStateError")throw yt;Ce.requestPaint();return}let Qe=Math.ceil(mt.width),Be=Math.ceil(mt.height);if(Qe===0||Be===0)return;(Fe||Y.__width!==Qe||Y.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qe,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),Y.__width=Qe,Y.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ye,{width:Qe,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Re&&Fe){let Ce=Ve(Ee[0]);t.texStorage2D(i.TEXTURE_2D,ct,ie,Ce.width,Ce.height)}for(let Ce=0,mt=Ee.length;Ce<mt;Ce++)ge=Ee[Ce],Re?Oe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Ne,qe,ge):t.texImage2D(i.TEXTURE_2D,Ce,ie,Ne,qe,ge);z.generateMipmaps=!1}else if(Re){if(Fe){let Ce=Ve(ye);t.texStorage2D(i.TEXTURE_2D,ct,ie,Ce.width,Ce.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,qe,ye)}else t.texImage2D(i.TEXTURE_2D,0,ie,Ne,qe,ye);F(z)&&z.mipmapsAutoUpdate===!0&&P(we),Le.__version=Pe.version,z.onUpdate&&z.onUpdate(z)}Y.__version=z.version}function H(Y,z,fe){if(z.image.length!==6)return;let we=N(Y,z),ve=z.source;t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+fe);let Pe=n.get(ve);if(ve.version!==Pe.__version||we===!0){t.activeTexture(i.TEXTURE0+fe);let Le=gt.getPrimaries(gt.workingColorSpace),_e=z.colorSpace===Si?null:gt.getPrimaries(z.colorSpace),ye=z.colorSpace===Si||Le===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,z.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,z.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ne=z.isCompressedTexture||z.image[0].isCompressedTexture,qe=z.image[0]&&z.image[0].isDataTexture,ie=[];for(let Be=0;Be<6;Be++)!Ne&&!qe?ie[Be]=A(z.image[Be],!0,s.maxCubemapSize):ie[Be]=qe?z.image[Be].image:z.image[Be],ie[Be]=Ie(z,ie[Be]);let ge=ie[0],Ee=r.convert(z.format,z.colorSpace),Re=r.convert(z.type),Fe=T(z.internalFormat,Ee,Re,z.normalized,z.colorSpace),Oe=z.isVideoTexture!==!0,ct=Pe.__version===void 0||we===!0,Ce=ve.dataReady,mt=C(z,ge);S(i.TEXTURE_CUBE_MAP,z);let Qe;if(z.isDepthTexture){if(Fe=x(z.format===Oi,z.type),ct)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Fe,ge.width,ge.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Fe,ge.width,ge.height,0,Ee,Re,null)}else if(Ne){Oe&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Fe,ge.width,ge.height);for(let Be=0;Be<6;Be++){Qe=ie[Be].mipmaps;for(let yt=0;yt<Qe.length;yt++){let on=Qe[yt];z.format!==ri?Ee!==null?Oe?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,0,0,on.width,on.height,Ee,on.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,Fe,on.width,on.height,0,on.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,0,0,on.width,on.height,Ee,Re,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt,Fe,on.width,on.height,0,Ee,Re,on.data)}}}else{if(Qe=z.mipmaps,Oe&&ct){Qe.length>0&&mt++;let Be=Ve(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Fe,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(qe){Oe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ie[Be].width,ie[Be].height,Ee,Re,ie[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Fe,ie[Be].width,ie[Be].height,0,Ee,Re,ie[Be].data);for(let yt=0;yt<Qe.length;yt++){let hi=Qe[yt].image[Be].image;Oe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,0,0,hi.width,hi.height,Ee,Re,hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,Fe,hi.width,hi.height,0,Ee,Re,hi.data)}}else{Oe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ee,Re,ie[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Fe,Ee,Re,ie[Be]);for(let yt=0;yt<Qe.length;yt++){let on=Qe[yt];Oe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,0,0,Ee,Re,on.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,yt+1,Fe,Ee,Re,on.image[Be])}}}F(z)&&z.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),Pe.__version=ve.version,z.onUpdate&&z.onUpdate(z)}Y.__version=z.version}function q(Y,z,fe,we,ve,Pe){let Le=r.convert(fe.format,fe.colorSpace),_e=r.convert(fe.type),ye=T(fe.internalFormat,Le,_e,fe.normalized,fe.colorSpace),Ne=n.get(z),qe=n.get(fe);if(qe.__renderTarget=z,!Ne.__hasExternalTextures){let ie=Math.max(1,z.width>>Pe),ge=Math.max(1,z.height>>Pe);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,Pe,ye,ie,ge,z.depth,0,Le,_e,null):t.texImage2D(ve,Pe,ye,ie,ge,0,Le,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,Y),xe(z)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ve,qe.__webglTexture,0,ze(z)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,ve,qe.__webglTexture,Pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(Y,z,fe){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),z.depthBuffer){let we=z.depthTexture,ve=we&&we.isDepthTexture?we.type:null,Pe=x(z.stencilBuffer,ve),Le=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(z)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(z),Pe,z.width,z.height):fe?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(z),Pe,z.width,z.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,Y)}else{let we=z.textures;for(let ve=0;ve<we.length;ve++){let Pe=we[ve],Le=r.convert(Pe.format,Pe.colorSpace),_e=r.convert(Pe.type),ye=T(Pe.internalFormat,Le,_e,Pe.normalized,Pe.colorSpace);xe(z)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(z),ye,z.width,z.height):fe?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(z),ye,z.width,z.height):i.renderbufferStorage(i.RENDERBUFFER,ye,z.width,z.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(Y,z,fe){let we=z.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,Y),!(z.depthTexture&&z.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ve=n.get(z.depthTexture);ve.__renderTarget=z;let Pe=we?z.depthTexture.image[0]:z.depthTexture.image;(!ve.__webglTexture||Pe.width!==z.width||Pe.height!==z.height)&&(Pe.width=z.width,Pe.height=z.height,z.depthTexture.needsUpdate=!0),we?L(z.depthTexture,0):I(z.depthTexture,0);let Le=ve.__webglTexture,_e=ze(z),ye=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+fe:i.TEXTURE_2D,Ne=z.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(z.depthTexture.format===Li)xe(z)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ye,Le,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ye,Le,0);else if(z.depthTexture.format===Oi)xe(z)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ye,Le,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ye,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(Y){let z=n.get(Y),fe=Y.isWebGLCubeRenderTarget===!0;if(z.__boundDepthTexture!==Y.depthTexture){let we=Y.depthTexture;if(z.__depthDisposeCallback&&z.__depthDisposeCallback(),we){let ve=()=>{delete z.__boundDepthTexture,delete z.__depthDisposeCallback,we.removeEventListener("dispose",ve)};we.addEventListener("dispose",ve),z.__depthDisposeCallback=ve}z.__boundDepthTexture=we}if(Y.depthTexture&&!z.__autoAllocateDepthBuffer)if(fe)for(let we=0;we<6;we++)ne(z.__webglFramebuffer[we],Y,we);else Y.texture.mipmaps.length>0?ne(z.__webglFramebuffer[0],Y,0):ne(z.__webglFramebuffer,Y,0);else if(fe){z.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer[we]),z.__webglDepthbuffer[we]===void 0)z.__webglDepthbuffer[we]=i.createRenderbuffer(),ae(z.__webglDepthbuffer[we],Y,!1);else{let ve=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=z.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Pe)}}else if(Y.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),z.__webglDepthbuffer===void 0)z.__webglDepthbuffer=i.createRenderbuffer(),ae(z.__webglDepthbuffer,Y,!1);else{let ve=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=z.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(Y,z,fe){let we=n.get(Y);z!==void 0&&q(we.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),fe!==void 0&&ue(Y)}function Se(Y){let z=Y.texture,fe=n.get(Y),we=n.get(z);Y.addEventListener("dispose",te),X(Y);let ve=Y.textures,Pe=Y.isWebGLCubeRenderTarget===!0,Le=ve.length>1;if(Le||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=z.version,o.memory.textures++),Pe){fe.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(z.mipmaps.length>0){fe.__webglFramebuffer[_e]=[];for(let ye=0;ye<z.mipmaps.length;ye++)fe.__webglFramebuffer[_e][ye]=i.createFramebuffer()}else fe.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(z.mipmaps.length>0){fe.__webglFramebuffer=[];for(let _e=0;_e<z.mipmaps.length;_e++)fe.__webglFramebuffer[_e]=i.createFramebuffer()}else fe.__webglFramebuffer=i.createFramebuffer();if(Le)for(let _e=0,ye=ve.length;_e<ye;_e++){let Ne=n.get(ve[_e]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(Y.samples>0&&xe(Y)===!1){fe.__webglMultisampledFramebuffer=i.createFramebuffer(),fe.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer);for(let _e=0;_e<ve.length;_e++){let ye=ve[_e];fe.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,fe.__webglColorRenderbuffer[_e]);let Ne=r.convert(ye.format,ye.colorSpace),qe=r.convert(ye.type),ie=T(ye.internalFormat,Ne,qe,ye.normalized,ye.colorSpace,Y.isXRRenderTarget===!0),ge=ze(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,ie,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,fe.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(fe.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(fe.__webglDepthRenderbuffer,Y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),S(i.TEXTURE_CUBE_MAP,z);for(let _e=0;_e<6;_e++)if(z.mipmaps.length>0)for(let ye=0;ye<z.mipmaps.length;ye++)q(fe.__webglFramebuffer[_e][ye],Y,z,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ye);else q(fe.__webglFramebuffer[_e],Y,z,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);F(z)?P(i.TEXTURE_CUBE_MAP):z.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let _e=0,ye=ve.length;_e<ye;_e++){let Ne=ve[_e],qe=n.get(Ne),ie=i.TEXTURE_2D;(Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(ie=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,qe.__webglTexture),S(ie,Ne),q(fe.__webglFramebuffer,Y,Ne,i.COLOR_ATTACHMENT0+_e,ie,0),F(Ne)&&P(ie)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(_e=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,we.__webglTexture),S(_e,z),z.mipmaps.length>0)for(let ye=0;ye<z.mipmaps.length;ye++)q(fe.__webglFramebuffer[ye],Y,z,i.COLOR_ATTACHMENT0,_e,ye);else q(fe.__webglFramebuffer,Y,z,i.COLOR_ATTACHMENT0,_e,0);F(z)?P(_e):z.mipmaps.length>0&&i.texParameteri(_e,i.TEXTURE_MAX_LEVEL,z.mipmaps.length-1),t.unbindTexture()}Y.depthBuffer&&ue(Y)}function Q(Y){let z=Y.textures;for(let fe=0,we=z.length;fe<we;fe++){let ve=z[fe];if(F(ve)&&ve.mipmapsAutoUpdate===!0){let Pe=w(Y),Le=n.get(ve).__webglTexture;t.bindTexture(Pe,Le),P(Pe),t.unbindTexture()}}}let be=[];function Te(Y){if(Y.samples>0){if(xe(Y)===!1){let z=Y.textures,fe=Y.width,we=Y.height,ve=i.COLOR_BUFFER_BIT,Pe=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(Y),_e=z.length>1;if(_e)for(let Ne=0;Ne<z.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),Y.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ne=0;Ne<z.length;Ne++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ne]);let qe=n.get(z[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,fe,we,0,0,fe,we,ve,i.NEAREST),c===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+Ne),Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&be.push(Pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Ne=0;Ne<z.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ne]);let qe=n.get(z[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&c){let z=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[z])}}}function ze(Y){return Math.min(s.maxSamples,Y.samples)}function xe(Y){let z=n.get(Y);return Y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&z.__useRenderToTexture!==!1}function nt(Y){let z=o.render.frame;u.get(Y)!==z&&(u.set(Y,z),Y.update())}function Ie(Y,z){let fe=Y.colorSpace,we=Y.format,ve=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||fe!==On&&fe!==Si&&(gt.getTransfer(fe)===Ut?(we!==ri||ve!==Xn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",fe)),z}function Ve(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(l.width=Y.naturalWidth||Y.width,l.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(l.width=Y.displayWidth,l.height=Y.displayHeight):(l.width=Y.width,l.height=Y.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=Z,this.getTextureUnits=U,this.setTextureUnits=R,this.setTexture2D=I,this.setTexture2DArray=y,this.setTexture3D=b,this.setTextureCube=L,this.rebindTextures=le,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=q,this.useMultisampledRTT=xe,this.dispose=oe}function hM(i,e){function t(n,s=Si){let r,o=gt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===so)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===ri)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===ws)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Ua||n===Fa||n===Oa||n===Ba)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Al||n===El||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Pl||n===Il||n===Ll||n===Nl||n===za||n===Dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Pl)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Gl||n===kl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ql)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Jl||n===$l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Ql||n===Ga||n===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dM=`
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

}`,f0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:fM,fragmentShader:dM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},d0=class extends _i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new f0,g={},A=t.getContextAttributes(),F=null,P=null,w=[],T=[],x=new Me,C=null,X=null,B=new hn;B.viewport=new Nt;let $=new hn;$.viewport=new Nt;let te=[B,$],j=new pl,ee=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let I=w[D];return I===void 0&&(I=new kr,w[D]=I),I.getTargetRaySpace()},this.getControllerGrip=function(D){let I=w[D];return I===void 0&&(I=new kr,w[D]=I),I.getGripSpace()},this.getHand=function(D){let I=w[D];return I===void 0&&(I=new kr,w[D]=I),I.getHandSpace()};function se(D){let I=T.indexOf(D.inputSource);if(I===-1)return;let y=w[I];y!==void 0&&(y.update(D.inputSource,D.frame,l||o),y.dispatchEvent({type:D.type,data:D.inputSource}))}function re(){s.removeEventListener("select",se),s.removeEventListener("selectstart",se),s.removeEventListener("selectend",se),s.removeEventListener("squeeze",se),s.removeEventListener("squeezestart",se),s.removeEventListener("squeezeend",se),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",he);for(let D=0;D<w.length;D++){let I=T[D];I!==null&&(T[D]=null,w[D].disconnect(I))}ee=null,oe=null,m.reset();for(let D in g)delete g[D];if(e.setRenderTarget(F),d=null,h=null,f=null,s=null,P=null,O.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(x.width,x.height,!1),X!==null){let D=X.camera;D.fov=X.fov,D.zoom=X.zoom,D.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(F=e.getRenderTarget(),s.addEventListener("select",se),s.addEventListener("selectstart",se),s.addEventListener("selectend",se),s.addEventListener("squeeze",se),s.addEventListener("squeezestart",se),s.addEventListener("squeezeend",se),s.addEventListener("end",re),s.addEventListener("inputsourceschange",he),A.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let y=null,b=null,L=null;A.depth&&(L=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,y=A.stencil?Oi:Li,b=A.stencil?ar:Mi);let W={colorFormat:t.RGBA8,depthFormat:L,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(W),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),P=new sn(h.textureWidth,h.textureHeight,{format:ri,type:Xn,depthTexture:new es(h.textureWidth,h.textureHeight,b,void 0,void 0,void 0,void 0,void 0,void 0,y),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let y={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,y),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),P=new sn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),O.setContext(s),O.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he(D){for(let I=0;I<D.removed.length;I++){let y=D.removed[I],b=T.indexOf(y);b>=0&&(T[b]=null,w[b].disconnect(y))}for(let I=0;I<D.added.length;I++){let y=D.added[I],b=T.indexOf(y);if(b===-1){for(let W=0;W<w.length;W++)if(W>=T.length){T.push(y),b=W;break}else if(T[W]===null){T[W]=y,b=W;break}if(b===-1)break}let L=w[b];L&&L.connect(y)}}function K(D,I){I===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(I.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let I=D.near,y=D.far;m.texture!==null&&(m.depthNear>0&&(I=m.depthNear),m.depthFar>0&&(y=m.depthFar)),j.near=$.near=B.near=I,j.far=$.far=B.far=y,(ee!==j.near||oe!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,oe=j.far),j.layers.mask=D.layers.mask|6,B.layers.mask=j.layers.mask&-5,$.layers.mask=j.layers.mask&-3;let b=D.parent,L=j.cameras;K(j,b);for(let W=0;W<L.length;W++)K(L[W],b);j.projectionMatrix.copy(B.projectionMatrix),j.projectionMatrixInverse.copy(B.projectionMatrixInverse),X===null&&D.isPerspectiveCamera&&(X={camera:D,fov:D.fov,zoom:D.zoom}),Z(D,j,b)};function Z(D,I,y){y===null?D.matrix.copy(I.matrixWorld):(D.matrix.copy(y.matrixWorld),D.matrix.invert(),D.matrix.multiply(I.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Ys*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(D){c=D,h!==null&&(h.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(D){return g[D]};let U=null;function R(D,I){if(u=I.getViewerPose(l||o),p=I,u!==null){let y=u.views;d!==null&&(e.setRenderTargetFramebuffer(P,d.framebuffer),e.setRenderTarget(P));let b=!1;y.length!==j.cameras.length&&(j.cameras.length=0,b=!0);for(let V=0;V<y.length;V++){let S=y[V],N=null;if(d!==null)N=d.getViewport(S);else{let M=f.getViewSubImage(h,S);N=M.viewport,V===0&&(e.setRenderTargetTextures(P,M.colorTexture,M.depthStencilTexture),e.setRenderTarget(P))}let v=te[V];v===void 0&&(v=new hn,v.layers.enable(V),v.viewport=new Nt,te[V]=v),v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.projectionMatrix.fromArray(S.projectionMatrix),v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),v.viewport.set(N.x,N.y,N.width,N.height),V===0&&(j.matrix.copy(v.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),b===!0&&j.cameras.push(v)}let L=s.enabledFeatures;if(L&&L.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let V=f.getDepthInformation(y[0]);V&&V.isValid&&V.texture&&m.init(V,s.renderState)}if(L&&L.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let V=0;V<y.length;V++){let S=y[V].camera;if(S){let N=g[S];N||(N=new aa,g[S]=N);let v=f.getCameraImage(S);N.sourceTexture=v}}}}for(let y=0;y<w.length;y++){let b=T[y],L=w[y];b!==null&&L!==void 0&&L.update(b,I,l||o)}U&&U(D,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),p=null}let O=new Np;O.setAnimationLoop(R),this.setAnimationLoop=function(D){U=D},this.dispose=function(){}}},pM=new rt,Hp=new ut;Hp.set(-1,0,0,0,1,0,0,0,1);function mM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Qh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,A,F,P){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,P)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,A,F):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let A=e.get(g),F=A.envMap,P=A.envMapRotation;F&&(m.envMap.value=F,m.envMapRotation.value.setFromMatrix4(pM.makeRotationFromEuler(P)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,A,F){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*A,m.scale.value=F*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,A){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let A=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gM(i,e,t,n){let s={},r={};function o(A,F){let P=F.program;n.uniformBlockBinding(A,P,s[A.id])}function a(A,F){let P=s[A.id];P===void 0&&(p(A),P=c(A),s[A.id]=P,A.addEventListener("dispose",m));let w=F.program;n.updateUBOMapping(A,w);let T=e.render.frame;r[A.id]!==T&&(l(A),r[A.id]=T)}function c(A){let F=i.createBuffer(),P=A.__size,w=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,P,w),i.bindBuffer(i.UNIFORM_BUFFER,null),F}function l(A){let F=s[A.id],P=A.uniforms,w=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let T=0,x=P.length;T<x;T++){let C=P[T];if(Array.isArray(C))for(let X=0,B=C.length;X<B;X++)u(C[X],T,X,w);else u(C,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(A,F,P,w){if(h(A,F,P,w)===!0){let T=A.__offset,x=A.value;if(Array.isArray(x)){let C=0;for(let X=0;X<x.length;X++){let B=x[X],$=_(B,!0);f(B,A.__data,C),C+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,A.__data)}}function f(A,F,P){typeof A=="number"||typeof A=="boolean"?F[P]=A:A.isMatrix3?(F[P]=A.elements[0],F[P+1]=A.elements[1],F[P+2]=A.elements[2],F[P+3]=0,F[P+4]=A.elements[3],F[P+5]=A.elements[4],F[P+6]=A.elements[5],F[P+7]=0,F[P+8]=A.elements[6],F[P+9]=A.elements[7],F[P+10]=A.elements[8],F[P+11]=0):ArrayBuffer.isView(A)?F.set(A.subarray(0,F.length-P),P):A.toArray(F,P)}function h(A,F,P,w){let T=A.value,x=F+"_"+P;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);let C=w[x],X=!1;for(let B=0;B<T.length;B++)d(T[B],C,B)===!0&&(X=!0);return X}return d(T,w,x)}function d(A,F,P){if(F[P]===void 0)return typeof A=="number"||typeof A=="boolean"?F[P]=A:ArrayBuffer.isView(A)?F[P]=A.slice():F[P]=A.clone(),!0;{let w=F[P];if(typeof A=="number"||typeof A=="boolean"){if(w!==A)return F[P]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(w.equals(A)===!1)return w.copy(A),!0}}return!1}function p(A){let F=A.uniforms,P=0,w=16;for(let x=0,C=F.length;x<C;x++){let X=Array.isArray(F[x])?F[x]:[F[x]];for(let B=0,$=X.length;B<$;B++){let te=X[B],j=Array.isArray(te.value)?te.value:[te.value],ee=Array.isArray(F[x])||Array.isArray(te.value),oe=P;for(let re=0,he=j.length;re<he;re++){let K=j[re],Z=_(K,ee),U=P%w,R=U%Z.boundary,O=U+R;P+=R,O!==0&&w-O<Z.storage&&(P+=w-O),re===0&&(oe=P),P+=Z.storage}let se=te.type==="int"?Int32Array:te.type==="uint"?Uint32Array:Float32Array;te.__data=new se((P-oe)/Float32Array.BYTES_PER_ELEMENT),te.__offset=oe}}let T=P%w;return T>0&&(P+=w-T),A.__size=P,A.__cache={},this}function _(A,F){let P={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(P.boundary=4,P.storage=4):A.isVector2?(P.boundary=8,P.storage=8):A.isVector3||A.isColor?(P.boundary=16,P.storage=12):A.isVector4?(P.boundary=16,P.storage=16):A.isMatrix3?(P.boundary=16,P.storage=48):A.isMatrix4?(P.boundary=16,P.storage=64):A.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(P.boundary=16,P.storage=A.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",A),F===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function m(A){let F=A.target;F.removeEventListener("dispose",m),i.deleteBuffer(s[F.id]),delete s[F.id],delete r[F.id]}function g(){for(let A in s)i.deleteBuffer(s[A]);s={},r={}}return{bind:o,update:a,dispose:g}}var xM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function _M(){return Bi===null&&(Bi=new Xr(xM,16,16,ws,pn),Bi.name="DFG_LUT",Bi.minFilter=fn,Bi.magFilter=fn,Bi.wrapS=ti,Bi.wrapT=ti,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var uu=class{constructor(e={}){let{canvas:t=ep(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Xn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([bl,Tl,Sl]),g=new Set([Xn,Mi,so,ar,yl,vl]),A=new Uint32Array(4),F=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,x=[],C=[],X=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,$=!1,te=null,j=null,ee=null,oe=null;this._outputColorSpace=Rt;let se=0,re=0,he=null,K=-1,Z=null,U=new Nt,R=new Nt,O=null,D=new Xe(0),I=0,y=t.width,b=t.height,L=1,W=null,G=null,V=new Nt(0,0,y,b),S=new Nt(0,0,y,b),N=!1,v=new Ms,M=new jc,E=!1,H=!1,q=new rt,ae=new J,ne=new Nt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function Se(){return he===null?L:1}let Q=n;function be(k,ce){return t.getContext(k,ce)}let Te,ze,xe,nt,Ie,Ve,Y,z,fe,we,ve,Pe,Le,_e,ye,Ne,qe,ie,ge,Ee,Re,Fe,Oe;try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Be,!1),Q===null){let ce="webgl2";if(Q=be(ce,k),Q===null)throw be(ce)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(k){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),at("WebGLRenderer: "+k.message),k}function ct(){Te=new Ry(Q),Te.init(),Re=new hM(Q,Te),ze=new _y(Q,Te,e,Re),xe=new lM(Q,Te),ze.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),j=Q.createFramebuffer(),ee=Q.createFramebuffer(),oe=Q.createFramebuffer(),nt=new Ly(Q),Ie=new Zv,Ve=new uM(Q,Te,xe,Ie,ze,Re,nt),Y=new Cy(B),z=new I1(Q),Fe=new gy(Q,z),fe=new Py(Q,z,nt,Fe),we=new Dy(Q,fe,z,Fe,nt),ie=new Ny(Q,ze,Ve),ye=new yy(Ie),ve=new Kv(B,Y,Te,ze,Fe,ye),Pe=new mM(B,Ie),Le=new $v,_e=new iM(Te),qe=new my(B,Y,xe,we,p,c),Ne=new cM(B,we,ze),Oe=new gM(Q,nt,ze,xe),ge=new xy(Q,Te,nt),Ee=new Iy(Q,Te,nt),nt.programs=ve.programs,B.capabilities=ze,B.extensions=Te,B.properties=Ie,B.renderLists=Le,B.shadowMap=Ne,B.state=xe,B.info=nt}_!==Xn&&(X=new Fy(_,t.width,t.height,a,s,r));let Ce=new d0(B,Q);this.xr=Ce,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let k=Te.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Te.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(k){k===void 0||k===L||(L=k,this.setSize(y,b,!1))},this.getSize=function(k){return k.set(y,b)},this.setSize=function(k,ce,me=!0){if(Ce.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}y=k,b=ce,t.width=Math.floor(k*L),t.height=Math.floor(ce*L),me===!0&&(t.style.width=k+"px",t.style.height=ce+"px"),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,k,ce)},this.getDrawingBufferSize=function(k){return k.set(y*L,b*L).floor()},this.setDrawingBufferSize=function(k,ce,me){y=k,b=ce,L=me,t.width=Math.floor(k*me),t.height=Math.floor(ce*me),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,k,ce)},this.setEffects=function(k){if(_===Xn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let ce=0;ce<k.length;ce++)if(k[ce].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(U)},this.getViewport=function(k){return k.copy(V)},this.setViewport=function(k,ce,me,de){k.isVector4?V.set(k.x,k.y,k.z,k.w):V.set(k,ce,me,de),xe.viewport(U.copy(V).multiplyScalar(Se()).round())},this.getScissor=function(k){return k.copy(S)},this.setScissor=function(k,ce,me,de){k.isVector4?S.set(k.x,k.y,k.z,k.w):S.set(k,ce,me,de),xe.scissor(R.copy(S).multiplyScalar(Se()).round())},this.getScissorTest=function(){return N},this.setScissorTest=function(k){xe.setScissorTest(N=k)},this.setOpaqueSort=function(k){W=k},this.setTransparentSort=function(k){G=k},this.getClearColor=function(k){return k.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(k=!0,ce=!0,me=!0){let de=0;if(k){let pe=!1;if(he!==null){let De=he.texture.format;pe=m.has(De)}if(pe){let De=he.texture.type,Ke=g.has(De),Ue=qe.getClearColor(),ke=qe.getClearAlpha(),it=Ue.r,lt=Ue.g,wt=Ue.b;Ke?(A[0]=it,A[1]=lt,A[2]=wt,A[3]=ke,Q.clearBufferuiv(Q.COLOR,0,A)):(F[0]=it,F[1]=lt,F[2]=wt,F[3]=ke,Q.clearBufferiv(Q.COLOR,0,F))}else de|=Q.COLOR_BUFFER_BIT}ce&&(de|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(de|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),de!==0&&Q.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),te=k},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),X!==null&&X.dispose(),qe.dispose(),Le.dispose(),_e.dispose(),Ve.dispose(),Ie.dispose(),Y.dispose(),we.dispose(),fe.dispose(),Fe.dispose(),Oe.dispose(),ve.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",uf),Ce.removeEventListener("sessionend",hf),Us.stop()};function mt(k){k.preventDefault(),$o("WebGLRenderer: Context Lost."),$=!0}function Qe(){$o("WebGLRenderer: Context Restored."),$=!1;let k=nt.autoReset,ce=Ne.enabled,me=Ne.autoUpdate,de=Ne.needsUpdate,pe=Ne.type;ct(),nt.autoReset=k,Ne.enabled=ce,Ne.autoUpdate=me,Ne.needsUpdate=de,Ne.type=pe}function Be(k){at("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function yt(k){let ce=k.target;ce.removeEventListener("dispose",yt),on(ce)}function on(k){hi(k),Ie.remove(k)}function hi(k){let ce=Ie.get(k).programs;ce!==void 0&&(ce.forEach(function(me){ve.releaseProgram(me)}),(k.isShaderMaterial||k.isNodeMaterial)&&ve.releaseShaderCache(k))}this.renderBufferDirect=function(k,ce,me,de,pe,De){ce===null&&(ce=ue);let Ke=pe.isMesh&&pe.matrixWorld.determinantAffine()<0,Ue=Zm(k,ce,me,de,pe);xe.setMaterial(de,Ke);let ke=me.index,it=1;if(de.wireframe===!0){if(ke=fe.getWireframeAttribute(me),ke===void 0)return;it=2}let lt=me.drawRange,wt=me.attributes.position,$e=lt.start*it,St=(lt.start+lt.count)*it;De!==null&&($e=Math.max($e,De.start*it),St=Math.min(St,(De.start+De.count)*it)),ke!==null?($e=Math.max($e,0),St=Math.min(St,ke.count)):wt!=null&&($e=Math.max($e,0),St=Math.min(St,wt.count));let tn=St-$e;if(tn<0||tn===1/0)return;Fe.setup(pe,de,Ue,me,ke);let Vt,kt=ge;if(ke!==null&&(Vt=z.get(ke),kt=Ee,kt.setIndex(Vt)),pe.isMesh)de.wireframe===!0?(xe.setLineWidth(de.wireframeLinewidth*Se()),kt.setMode(Q.LINES)):kt.setMode(Q.TRIANGLES);else if(pe.isLine){let wn=de.linewidth;wn===void 0&&(wn=1),xe.setLineWidth(wn*Se()),pe.isLineSegments?kt.setMode(Q.LINES):pe.isLineLoop?kt.setMode(Q.LINE_LOOP):kt.setMode(Q.LINE_STRIP)}else pe.isPoints?kt.setMode(Q.POINTS):pe.isSprite&&kt.setMode(Q.TRIANGLES);if(pe.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))kt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let wn=pe._multiDrawStarts,Ze=pe._multiDrawCounts,Dn=pe._multiDrawCount,Ot=ke?z.get(ke).bytesPerElement:1,Fs=Ie.get(de).currentProgram.getUniforms();for(let An=0;An<Dn;An++)Fs.setValue(Q,"_gl_DrawID",An),kt.render(wn[An]/Ot,Ze[An])}else if(pe.isInstancedMesh)kt.renderInstances($e,tn,pe.count);else if(me.isInstancedBufferGeometry){let wn=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Ze=Math.min(me.instanceCount,wn);kt.renderInstances($e,tn,Ze)}else kt.render($e,tn)};function lf(k,ce,me,de){te!==null&&k.isNodeMaterial&&te.setObject(de,k),E===!0&&ye.setState(k,me,!1),k.transparent===!0&&k.side===pt&&k.forceSinglePass===!1?(k.side=Sn,k.needsUpdate=!0,Po(k,ce,de),k.side=Wn,k.needsUpdate=!0,Po(k,ce,de),k.side=pt):Po(k,ce,de)}this.compile=function(k,ce,me=null){me===null&&(me=k),te!==null&&te.renderStart(k,ce,me),T=_e.get(me),T.init(ce),C.push(T),me.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ce.layers)&&(T.pushLight(pe),pe.castShadow&&T.pushShadow(pe))}),k!==me&&k.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ce.layers)&&(T.pushLight(pe),pe.castShadow&&T.pushShadow(pe))}),T.setupLights(),te!==null&&te.updateLights(T.state.lightsArray),H=this.localClippingEnabled,E=ye.init(this.clippingPlanes,H),E===!0&&ye.setGlobalState(this.clippingPlanes,ce),te!==null&&Ne.render(T.state.shadowsArray,me,ce);let de=new Set;return k.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let De=pe.material;if(De)if(Array.isArray(De))for(let Ke=0;Ke<De.length;Ke++){let Ue=De[Ke];lf(Ue,me,ce,pe),de.add(Ue)}else lf(De,me,ce,pe),de.add(De)}),T=C.pop(),te!==null&&te.renderEnd(),de},this.compileAsync=function(k,ce,me=null){let de=this.compile(k,ce,me);return new Promise(pe=>{function De(){if(de.forEach(function(Ke){let ke=Ie.get(Ke).currentProgram;(ke===void 0||ke.isReady())&&de.delete(Ke)}),de.size===0){pe(k);return}setTimeout(De,10)}Te.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let zu=null;function Ym(k){zu&&zu(k)}function uf(){Us.stop()}function hf(){Us.start()}let Us=new Np;Us.setAnimationLoop(Ym),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(k){zu=k,Ce.setAnimationLoop(k),k===null?Us.stop():Us.start()},Ce.addEventListener("sessionstart",uf),Ce.addEventListener("sessionend",hf),this.render=function(k,ce){if(ce!==void 0&&ce.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;te!==null&&te.renderStart(k,ce);let me=Ce.enabled===!0&&Ce.isPresenting===!0,de=X!==null&&(he===null||me)&&X.begin(B,he);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(ce),ce=Ce.getCamera()),k.isScene===!0&&k.onBeforeRender(B,k,ce,he),T=_e.get(k,C.length),T.init(ce),T.state.textureUnits=Ve.getTextureUnits(),C.push(T),q.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),ce.isArrayCamera?M.setFromArrayCamera(ce):v.setFromProjectionMatrix(q,ni,ce.reversedDepth),H=this.localClippingEnabled,E=ye.init(this.clippingPlanes,H),w=Le.get(k,x.length),w.init(),x.push(w),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Ke=B.xr.getDepthSensingMesh();Ke!==null&&Gu(Ke,ce,-1/0,B.sortObjects)}Gu(k,ce,0,B.sortObjects),w.finish(),te!==null&&te.updateLights(T.state.lightsArray),B.sortObjects===!0&&w.sort(W,G),le=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,le&&qe.addToRenderList(w,k),this.info.autoReset===!0&&this.info.reset(),E===!0&&ye.beginShadows();let pe=T.state.shadowsArray;if(Ne.render(pe,k,ce),E===!0&&ye.endShadows(),(de&&X.hasRenderPass())===!1){let Ke=w.opaque,Ue=w.transmissive;if(T.setupLights(),ce.isArrayCamera){let ke=ce.cameras;if(Ue.length>0)for(let it=0,lt=ke.length;it<lt;it++){let wt=ke[it];df(Ke,Ue,k,wt)}le&&qe.render(k);for(let it=0,lt=ke.length;it<lt;it++){let wt=ke[it];ff(w,k,wt,wt.viewport)}}else Ue.length>0&&df(Ke,Ue,k,ce),le&&qe.render(k),ff(w,k,ce)}he!==null&&re===0&&(Ve.updateMultisampleRenderTarget(he),Ve.updateRenderTargetMipmap(he)),de&&X.end(B),k.isScene===!0&&k.onAfterRender(B,k,ce),Fe.resetDefaultState(),K=-1,Z=null,C.pop(),C.length>0?(T=C[C.length-1],Ve.setTextureUnits(T.state.textureUnits),E===!0&&ye.setGlobalState(B.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,te!==null&&te.renderEnd()};function Gu(k,ce,me,de){if(k.visible===!1)return;if(k.layers.test(ce.layers)){if(k.isGroup)me=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(ce);else if(k.isLight)T.pushLight(k),k.castShadow&&T.pushShadow(k);else if(k.isSprite){let Ke=ce.isArrayCamera?M:v;if(!k.frustumCulled||k.intersectsFrustum(Ke)){de&&ne.setFromMatrixPosition(k.matrixWorld).applyMatrix4(q);let Ue=we.update(k),ke=k.material;ke.visible&&w.push(k,Ue,ke,me,ne.z,null,ce)}}else if(k.isMesh||k.isLine||k.isPoints){let Ke=ce.isArrayCamera?M:v;if(!k.frustumCulled||k.intersectsFrustum(Ke)){let Ue=we.update(k),ke=k.material;if(de&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),ne.copy(k.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ne.copy(Ue.boundingSphere.center)),ne.applyMatrix4(k.matrixWorld).applyMatrix4(q)),Array.isArray(ke)){let it=Ue.groups;for(let lt=0,wt=it.length;lt<wt;lt++){let $e=it[lt],St=ke[$e.materialIndex];St&&St.visible&&w.push(k,Ue,St,me,ne.z,$e,ce)}}else ke.visible&&w.push(k,Ue,ke,me,ne.z,null,ce)}}}let De=k.children;for(let Ke=0,Ue=De.length;Ke<Ue;Ke++)Gu(De[Ke],ce,me,de)}function ff(k,ce,me,de){let{opaque:pe,transmissive:De,transparent:Ke}=k;T.setupLightsView(me),E===!0&&ye.setGlobalState(B.clippingPlanes,me),de&&xe.viewport(U.copy(de)),pe.length>0&&ic(pe,ce,me),De.length>0&&ic(De,ce,me),Ke.length>0&&ic(Ke,ce,me),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function df(k,ce,me,de){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[de.id]===void 0){let $e=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[de.id]=new sn(1,1,{generateMipmaps:!0,type:$e?pn:Xn,minFilter:Fi,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let De=T.state.transmissionRenderTarget[de.id],Ke=de.viewport||U;De.setSize(Ke.z*B.transmissionResolutionScale,Ke.w*B.transmissionResolutionScale);let Ue=B.getRenderTarget(),ke=B.getActiveCubeFace(),it=B.getActiveMipmapLevel();B.setRenderTarget(De),B.getClearColor(D),I=B.getClearAlpha(),I<1&&B.setClearColor(16777215,.5),B.clear(),le&&qe.render(me);let lt=B.toneMapping;B.toneMapping=Ui;let wt=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),T.setupLightsView(de),E===!0&&ye.setGlobalState(B.clippingPlanes,de),ic(k,me,de),Ve.updateMultisampleRenderTarget(De),Ve.updateRenderTargetMipmap(De),Te.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let St=0,tn=ce.length;St<tn;St++){let Vt=ce[St],{object:kt,geometry:wn,material:Ze,group:Dn}=Vt;if(Ze.side===pt&&kt.layers.test(de.layers)){let Ot=Ze.side;Ze.side=Sn,Ze.needsUpdate=!0,pf(kt,me,de,wn,Ze,Dn),Ze.side=Ot,Ze.needsUpdate=!0,$e=!0}}$e===!0&&(Ve.updateMultisampleRenderTarget(De),Ve.updateRenderTargetMipmap(De))}B.setRenderTarget(Ue,ke,it),B.setClearColor(D,I),wt!==void 0&&(de.viewport=wt),B.toneMapping=lt}function ic(k,ce,me){let de=ce.isScene===!0?ce.overrideMaterial:null;for(let pe=0,De=k.length;pe<De;pe++){let Ke=k[pe],{object:Ue,geometry:ke,group:it}=Ke,lt=Ke.material;lt.allowOverride===!0&&de!==null&&(lt=de),Ue.layers.test(me.layers)&&pf(Ue,ce,me,ke,lt,it)}}function pf(k,ce,me,de,pe,De){te!==null&&pe.isNodeMaterial&&te.setObject(k,pe),k.onBeforeRender(B,ce,me,de,pe,De),k.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),pe.onBeforeRender(B,ce,me,de,k,De),pe.transparent===!0&&pe.side===pt&&pe.forceSinglePass===!1?(pe.side=Sn,pe.needsUpdate=!0,B.renderBufferDirect(me,ce,de,pe,k,De),pe.side=Wn,pe.needsUpdate=!0,B.renderBufferDirect(me,ce,de,pe,k,De),pe.side=pt):B.renderBufferDirect(me,ce,de,pe,k,De),k.onAfterRender(B,ce,me,de,pe,De)}function mf(k){let ce=0;for(let me of k)me.texture!==null&&ce++;return ce}function Po(k,ce,me){ce.isScene!==!0&&(ce=ue);let de=Ie.get(k),pe=T.state.lights,De=T.state.shadowsArray,Ke=pe.state.version,Ue=ve.getParameters(k,pe.state,De,ce,me,T.state.lightProbeGridArray),ke=ve.getProgramCacheKey(Ue),it=de.programs;de.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?ce.environment:null,de.fog=ce.fog;let lt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;de.envMap=Y.get(k.envMap||de.environment,lt),de.envMapRotation=de.environment!==null&&k.envMap===null?ce.environmentRotation:k.envMapRotation,it===void 0&&(k.addEventListener("dispose",yt),it=new Map,de.programs=it,de.programVariants=new Map);let wt=it.get(ke);if(wt!==void 0){if(de.currentProgram===wt&&de.lightsStateVersion===Ke)return xf(k,Ue),wt}else Ue.uniforms=ve.getUniforms(k),te!==null&&k.isNodeMaterial&&te.build(k,me,Ue),k.onBeforeCompile(Ue,B),wt=ve.acquireProgram(Ue,ke),it.set(ke,wt),de.uniforms=Ue.uniforms;let $e=de.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&($e.clippingPlanes=ye.uniform),xf(k,Ue),de.needsLights=$m(k),de.lightsStateVersion=Ke,de.needsLights&&($e.ambientLightColor.value=pe.state.ambient,$e.sunLights.value=pe.state.sun,$e.sunLightShadows.value=pe.state.sunShadow,$e.directionalLights.value=pe.state.directional,$e.directionalLightShadows.value=pe.state.directionalShadow,$e.spotLights.value=pe.state.spot,$e.spotLightShadows.value=pe.state.spotShadow,$e.rectAreaLights.value=pe.state.rectArea,$e.ltc_1.value=pe.state.rectAreaLTC1,$e.ltc_2.value=pe.state.rectAreaLTC2,$e.pointLights.value=pe.state.point,$e.pointLightShadows.value=pe.state.pointShadow,$e.hemisphereLights.value=pe.state.hemi,$e.sunShadowMatrix.value=pe.state.sunShadowMatrix,$e.sunShadowCascade.value=pe.state.sunShadowCascade,$e.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,$e.spotLightMatrix.value=pe.state.spotLightMatrix,$e.spotLightMap.value=pe.state.spotLightMap,$e.pointShadowMatrix.value=pe.state.pointShadowMatrix),de.numLightProbeGrids=mf(T.state.lightProbeGridArray),de.currentProgram=wt,de.uniformsList=null,wt}function Km(k,ce,me,de,pe){let De=Ie.get(k),Ke=De.currentProgram.id+","+de+","+pe,Ue=De.programVariants.get(Ke);return Ue===void 0?(Ue=Po(k,ce,me),De.programVariants.set(Ke,Ue)):(De.currentProgram=Ue,De.uniformsList=null,De.outputColorSpace=de,De.toneMapping=pe),Ue}function gf(k){if(k.uniformsList===null){let ce=k.currentProgram.getUniforms();k.uniformsList=oo.seqWithValue(ce.seq,k.uniforms)}return k.uniformsList}function xf(k,ce){let me=Ie.get(k);me.outputColorSpace=ce.outputColorSpace,me.batching=ce.batching,me.batchingColor=ce.batchingColor,me.instancing=ce.instancing,me.instancingColor=ce.instancingColor,me.instancingMorph=ce.instancingMorph,me.skinning=ce.skinning,me.morphTargets=ce.morphTargets,me.morphNormals=ce.morphNormals,me.morphColors=ce.morphColors,me.morphTargetsCount=ce.morphTargetsCount,me.numClippingPlanes=ce.numClippingPlanes,me.numIntersection=ce.numClipIntersection,me.vertexAlphas=ce.vertexAlphas,me.vertexTangents=ce.vertexTangents,me.toneMapping=ce.toneMapping}function Zm(k,ce,me,de,pe){ce.isScene!==!0&&(ce=ue),Ve.resetTextureUnits();let De=ce.fog,Ke=de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial?ce.environment:null,Ue=he===null?B.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:gt.workingColorSpace,ke=de.isMeshStandardMaterial||de.isMeshLambertMaterial&&!de.envMap||de.isMeshPhongMaterial&&!de.envMap,it=Y.get(de.envMap||Ke,ke),lt=de.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,wt=!!me.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),$e=!!me.morphAttributes.position,St=!!me.morphAttributes.normal,tn=!!me.morphAttributes.color,Vt=Ui;de.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Vt=B.toneMapping);let kt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,wn=kt!==void 0?kt.length:0,Ze=Ie.get(de),Dn=T.state.lights;if(E===!0&&(H===!0||k!==Z)){let qt=k===Z&&de.id===K;ye.setState(de,k,qt)}let Ot=!1,Fs=!1;de.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Dn.state.version||pe.isBatchedMesh&&Ze.batching===!1||!pe.isBatchedMesh&&Ze.batching===!0||pe.isBatchedMesh&&Ze.batchingColor===!0&&pe._colorsTexture===null||pe.isBatchedMesh&&Ze.batchingColor===!1&&pe._colorsTexture!==null||pe.isInstancedMesh&&Ze.instancing===!1||!pe.isInstancedMesh&&Ze.instancing===!0||pe.isSkinnedMesh&&Ze.skinning===!1||!pe.isSkinnedMesh&&Ze.skinning===!0||pe.isInstancedMesh&&Ze.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&Ze.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&Ze.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&Ze.instancingMorph===!1&&pe.morphTexture!==null||Ze.envMap!==it||de.fog===!0&&Ze.fog!==De||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ye.numPlanes||Ze.numIntersection!==ye.numIntersection)||Ze.vertexAlphas!==lt||Ze.vertexTangents!==wt||Ze.morphTargets!==$e||Ze.morphNormals!==St||Ze.morphColors!==tn||Ze.morphTargetsCount!==wn||Ze.numLightProbeGrids!==mf(T.state.lightProbeGridArray)?Ot=!0:(Ze.outputColorSpace!==Ue||Ze.toneMapping!==Vt)&&(Fs=!0):(Ot=!0,Ze.__version=de.version);let An=Ze.currentProgram;(Ot===!0||Fs===!0)&&(An=Fs===!0?Km(de,ce,pe,Ue,Vt):Po(de,ce,pe),te&&de.isNodeMaterial&&te.onUpdateProgram(de,An,Ze));let sc=!1,ds=!1,Os=!1,Lt=An.getUniforms(),yn=Ze.uniforms;if(xe.useProgram(An.program)&&(sc=!0,ds=!0,Os=!0),de.id!==K&&(K=de.id,ds=!0),sc||Z!==k){xe.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Lt.setValue(Q,"projectionMatrix",k.projectionMatrix),Lt.setValue(Q,"viewMatrix",k.matrixWorldInverse);let un=Lt.map.cameraPosition;un!==void 0&&un.setValue(Q,ae.setFromMatrixPosition(k.matrixWorld)),ze.logarithmicDepthBuffer&&Lt.setValue(Q,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&Lt.setValue(Q,"isOrthographic",k.isOrthographicCamera===!0),Z!==k&&(Z=k,ds=!0,Os=!0)}if(Ze.needsLights&&(Dn.state.sunShadowMap.length>0&&Lt.setValue(Q,"sunShadowMap",Dn.state.sunShadowMap,Ve),Dn.state.directionalShadowMap.length>0&&Lt.setValue(Q,"directionalShadowMap",Dn.state.directionalShadowMap,Ve),Dn.state.spotShadowMap.length>0&&Lt.setValue(Q,"spotShadowMap",Dn.state.spotShadowMap,Ve),Dn.state.pointShadowMap.length>0&&Lt.setValue(Q,"pointShadowMap",Dn.state.pointShadowMap,Ve)),pe.isSkinnedMesh){Lt.setOptional(Q,pe,"bindMatrix"),Lt.setOptional(Q,pe,"bindMatrixInverse");let qt=pe.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Lt.setValue(Q,"boneTexture",qt.boneTexture,Ve))}pe.isBatchedMesh&&(Lt.setOptional(Q,pe,"batchingTexture"),Lt.setValue(Q,"batchingTexture",pe._matricesTexture,Ve),Lt.setOptional(Q,pe,"batchingIdTexture"),Lt.setValue(Q,"batchingIdTexture",pe._indirectTexture,Ve),Lt.setOptional(Q,pe,"batchingColorTexture"),pe._colorsTexture!==null&&Lt.setValue(Q,"batchingColorTexture",pe._colorsTexture,Ve));let fi=me.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&ie.update(pe,me,An),(ds||Ze.receiveShadow!==pe.receiveShadow)&&(Ze.receiveShadow=pe.receiveShadow,Lt.setValue(Q,"receiveShadow",pe.receiveShadow)),(de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial)&&de.envMap===null&&ce.environment!==null&&(yn.envMapIntensity.value=ce.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=_M()),ds){if(Lt.setValue(Q,"toneMappingExposure",B.toneMappingExposure),Ze.needsLights&&Jm(yn,Os),De&&de.fog===!0&&Pe.refreshFogUniforms(yn,De),Pe.refreshMaterialUniforms(yn,de,L,b,T.state.transmissionRenderTarget[k.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let qt=P,un=0;for(let Ei of T.state.lightProbeGridArray)Ei.texture!==null&&(qt.textures[un]=Ei.texture,qt.min[un]=Ei.boundingBox.min,qt.max[un]=Ei.boundingBox.max,qt.resolution[un]=Ei.resolution,qt.intensity[un]=Ei.intensity,un++);for(let Ei in qt)qt[Ei].length=un;yn.probesSH.value=qt.textures,yn.probesMin.value=qt.min,yn.probesMax.value=qt.max,yn.probesResolution.value=qt.resolution,yn.probesIntensity.value=qt.intensity}oo.upload(Q,gf(Ze),yn,Ve)}if(de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(oo.upload(Q,gf(Ze),yn,Ve),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&Lt.setValue(Q,"center",pe.center),Lt.setValue(Q,"modelViewMatrix",pe.modelViewMatrix),Lt.setValue(Q,"normalMatrix",pe.normalMatrix),Lt.setValue(Q,"modelMatrix",pe.matrixWorld),de.uniformsGroups!==void 0){let qt=de.uniformsGroups;for(let un=0,Ei=qt.length;un<Ei;un++){let yf=qt[un];Oe.update(yf,An),Oe.bind(yf,An)}}return An}function Jm(k,ce){k.ambientLightColor.needsUpdate=ce,k.sunLights.needsUpdate=ce,k.sunLightShadows.needsUpdate=ce,k.directionalLights.needsUpdate=ce,k.directionalLightShadows.needsUpdate=ce,k.pointLights.needsUpdate=ce,k.pointLightShadows.needsUpdate=ce,k.spotLights.needsUpdate=ce,k.spotLightShadows.needsUpdate=ce,k.rectAreaLights.needsUpdate=ce,k.hemisphereLights.needsUpdate=ce}function $m(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(k,ce,me){let de=Ie.get(k);de.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),Ie.get(k.texture).__webglTexture=ce,Ie.get(k.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:me,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,ce){let me=Ie.get(k);me.__webglFramebuffer=ce,me.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(k,ce=0,me=0){he=k,se=ce,re=me;let de=null,pe=!1,De=!1;if(k){let Ue=Ie.get(k);if(Ue.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(Q.FRAMEBUFFER,Ue.__webglFramebuffer),U.copy(k.viewport),R.copy(k.scissor),O=k.scissorTest,xe.viewport(U),xe.scissor(R),xe.setScissorTest(O),K=-1;return}else if(Ue.__webglFramebuffer===void 0)Ve.setupRenderTarget(k);else if(Ue.__hasExternalTextures)Ve.rebindTextures(k,Ie.get(k.texture).__webglTexture,Ie.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let lt=k.depthTexture;if(Ue.__boundDepthTexture!==lt){if(lt!==null&&Ie.has(lt)&&(k.width!==lt.image.width||k.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(k)}}let ke=k.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(De=!0);let it=Ie.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(it[ce])?de=it[ce][me]:de=it[ce],pe=!0):k.samples>0&&Ve.useMultisampledRTT(k)===!1?de=Ie.get(k).__webglMultisampledFramebuffer:Array.isArray(it)?de=it[me]:de=it,U.copy(k.viewport),R.copy(k.scissor),O=k.scissorTest}else U.copy(V).multiplyScalar(L).round(),R.copy(S).multiplyScalar(L).round(),O=N;if(me!==0&&(de=j),xe.bindFramebuffer(Q.FRAMEBUFFER,de)&&xe.drawBuffers(k,de),xe.viewport(U),xe.scissor(R),xe.setScissorTest(O),pe){let Ue=Ie.get(k.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ue.__webglTexture,me)}else if(De){let Ue=ce;for(let ke=0;ke<k.textures.length;ke++){let it=Ie.get(k.textures[ke]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+ke,it.__webglTexture,me,Ue)}}else if(k!==null&&me!==0){let Ue=Ie.get(k.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ue.__webglTexture,me)}K=-1};function _f(k){let ce=Ie.get(k);return(ce.__readFormat!==k.format||ce.__readType!==k.type)&&(ce.__readFormat=k.format,ce.__readType=k.type,ce.__formatReadable=ze.textureFormatReadable(k.format),ce.__typeReadable=ze.textureTypeReadable(k.type)),ce}this.readRenderTargetPixels=function(k,ce,me,de,pe,De,Ke,Ue=0){if(!(k&&k.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ie.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ke!==void 0&&(ke=ke[Ke]),Array.isArray(ke)&&(ke=ke[0]),ke){let it=xe.getBoundFramebuffer(Q.READ_FRAMEBUFFER);xe.bindFramebuffer(Q.READ_FRAMEBUFFER,ke);try{let lt=k.textures[Ue],wt=lt.format,$e=lt.type;k.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ue);let St=_f(lt);if(St.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=k.width-de&&me>=0&&me<=k.height-pe&&Q.readPixels(ce,me,de,pe,Re.convert(wt),Re.convert($e),De)}finally{xe.bindFramebuffer(Q.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(k,ce,me,de,pe,De,Ke,Ue=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ie.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ke!==void 0&&(ke=ke[Ke]),Array.isArray(ke)&&(ke=ke[0]),ke)if(ce>=0&&ce<=k.width-de&&me>=0&&me<=k.height-pe){let it=xe.getBoundFramebuffer(Q.READ_FRAMEBUFFER);xe.bindFramebuffer(Q.READ_FRAMEBUFFER,ke);let lt=k.textures[Ue],wt=lt.format,$e=lt.type;k.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ue);let St=_f(lt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,tn),Q.bufferData(Q.PIXEL_PACK_BUFFER,De.byteLength,Q.STREAM_READ),Q.readPixels(ce,me,de,pe,Re.convert(wt),Re.convert($e),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(Q.READ_FRAMEBUFFER,it);let Vt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await np(Q,Vt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,tn),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,De),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(tn),Q.deleteSync(Vt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,ce=null,me=0){let de=Math.pow(2,-me),pe=Math.floor(k.image.width*de),De=Math.floor(k.image.height*de),Ke=ce!==null?ce.x:0,Ue=ce!==null?ce.y:0;Ve.setTexture2D(k,0),xe.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,me,0,0,Ke,Ue,pe,De),xe.unbindTexture()},this.copyTextureToTexture=function(k,ce,me=null,de=null,pe=0,De=0){let Ke,Ue,ke,it,lt,wt,$e,St,tn,Vt=k.isCompressedTexture?k.mipmaps[De]:k.image;if(me!==null)Ke=me.max.x-me.min.x,Ue=me.max.y-me.min.y,ke=me.isBox3?me.max.z-me.min.z:1,it=me.min.x,lt=me.min.y,wt=me.isBox3?me.min.z:0;else{let Lt=Math.pow(2,-pe);Ke=Math.floor(k.width*Lt),Ue=Math.floor(k.height*Lt),k.isDataArrayTexture?ke=Vt.depth:k.isData3DTexture?ke=Math.floor(Vt.depth*Lt):ke=1,it=0,lt=0,wt=0}de!==null?($e=de.x,St=de.y,tn=de.z):($e=0,St=0,tn=0);let kt=Re.convert(ce.format),wn=Re.convert(ce.type),Ze;ce.isData3DTexture?(Ve.setTexture3D(ce,0),Ze=Q.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(Ve.setTexture2DArray(ce,0),Ze=Q.TEXTURE_2D_ARRAY):(Ve.setTexture2D(ce,0),Ze=Q.TEXTURE_2D),xe.activeTexture(Q.TEXTURE0),xe.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,ce.flipY),xe.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),xe.pixelStorei(Q.UNPACK_ALIGNMENT,ce.unpackAlignment);let Dn=xe.getParameter(Q.UNPACK_ROW_LENGTH),Ot=xe.getParameter(Q.UNPACK_IMAGE_HEIGHT),Fs=xe.getParameter(Q.UNPACK_SKIP_PIXELS),An=xe.getParameter(Q.UNPACK_SKIP_ROWS),sc=xe.getParameter(Q.UNPACK_SKIP_IMAGES);xe.pixelStorei(Q.UNPACK_ROW_LENGTH,Vt.width),xe.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Vt.height),xe.pixelStorei(Q.UNPACK_SKIP_PIXELS,it),xe.pixelStorei(Q.UNPACK_SKIP_ROWS,lt),xe.pixelStorei(Q.UNPACK_SKIP_IMAGES,wt);let ds=k.isDataArrayTexture||k.isData3DTexture,Os=ce.isDataArrayTexture||ce.isData3DTexture;if(k.isDepthTexture){let Lt=Ie.get(k),yn=Ie.get(ce),fi=Ie.get(Lt.__renderTarget),qt=Ie.get(yn.__renderTarget);xe.bindFramebuffer(Q.READ_FRAMEBUFFER,fi.__webglFramebuffer),xe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let un=0;un<ke;un++)ds&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ie.get(k).__webglTexture,pe,wt+un),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ie.get(ce).__webglTexture,De,tn+un)),Q.blitFramebuffer(it,lt,it+Ke,lt+Ue,$e,St,$e+Ke,St+Ue,Q.DEPTH_BUFFER_BIT,Q.NEAREST);xe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),xe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(pe!==0||k.isRenderTargetTexture||Ie.has(k)){let Lt=Ie.get(k),yn=Ie.get(ce);xe.bindFramebuffer(Q.READ_FRAMEBUFFER,ee),xe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,oe);for(let fi=0;fi<ke;fi++)ds?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Lt.__webglTexture,pe,wt+fi):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Lt.__webglTexture,pe),Os?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,yn.__webglTexture,De,tn+fi):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,yn.__webglTexture,De),pe!==0?Q.blitFramebuffer(it,lt,it+Ke,lt+Ue,$e,St,$e+Ke,St+Ue,Q.COLOR_BUFFER_BIT,Q.NEAREST):Os?Q.copyTexSubImage3D(Ze,De,$e,St,tn+fi,it,lt,Ke,Ue):Q.copyTexSubImage2D(Ze,De,$e,St,it,lt,Ke,Ue);xe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),xe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Os?k.isDataTexture||k.isData3DTexture?Q.texSubImage3D(Ze,De,$e,St,tn,Ke,Ue,ke,kt,wn,Vt.data):ce.isCompressedArrayTexture?Q.compressedTexSubImage3D(Ze,De,$e,St,tn,Vt.width,Vt.height,ke,kt,Vt.data):Q.texSubImage3D(Ze,De,$e,St,tn,Ke,Ue,ke,kt,wn,Vt):k.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,De,$e,St,Ke,Ue,kt,wn,Vt.data):k.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,De,$e,St,Vt.width,Vt.height,kt,Vt.data):Q.texSubImage2D(Q.TEXTURE_2D,De,$e,St,Ke,Ue,kt,wn,Vt);xe.pixelStorei(Q.UNPACK_ROW_LENGTH,Dn),xe.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ot),xe.pixelStorei(Q.UNPACK_SKIP_PIXELS,Fs),xe.pixelStorei(Q.UNPACK_SKIP_ROWS,An),xe.pixelStorei(Q.UNPACK_SKIP_IMAGES,sc),De===0&&ce.generateMipmaps===!0&&ce.mipmapsAutoUpdate===!0&&Q.generateMipmap(Ze),xe.unbindTexture()},this.initRenderTarget=function(k){Ie.get(k).__webglFramebuffer===void 0&&Ve.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?Ve.setTextureCube(k,0):k.isData3DTexture?Ve.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?Ve.setTexture2DArray(k,0):Ve.setTexture2D(k,0),xe.unbindTexture()},this.resetState=function(){se=0,re=0,he=null,xe.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var uo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var jn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yM=new rs(-1,1,1,-1,0,1),p0=class extends ft{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},vM=new p0,As=class{constructor(e){this._mesh=new ot(vM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var du=class extends jn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ln?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=us.clone(e.uniforms),this.material=new ln({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new As(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qa=class extends jn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},pu=class extends jn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var mu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Me);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new du(uo),this.copyPass.material.blending=as,this.timer=new Ta}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}qa!==void 0&&(o instanceof qa?n=!0:o instanceof pu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var gu=class extends jn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Wp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ho=class i extends jn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Me(e.x,e.y):new Me(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,o,{type:pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new sn(r,o,{type:pn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new sn(r,o,{type:pn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=Wp;this.highPassUniforms=us.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ln({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Me(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=us.clone(uo.uniforms),this.blendMaterial=new ln({uniforms:this.copyUniforms,vertexShader:uo.vertexShader,fragmentShader:uo.fragmentShader,premultipliedAlpha:!0,blending:cs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new jt,this._fsQuad=new As(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Me(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],c=o+1<e?t[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new ln({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Me(.5,.5)},direction:{value:new Me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};ho.BlurDirectionX=new Me(1,0);ho.BlurDirectionY=new Me(0,1);var Ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var xu=class extends jn{constructor(){super(),this.isOutputPass=!0,this.uniforms=us.clone(Ya.uniforms),this.material=new $r({name:Ya.name,uniforms:this.uniforms,vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader}),this._fsQuad=new As(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===Ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Aa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ca?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===or?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Pa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ia?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ra&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ka=new J;function oi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ka.copy(e),Ka[n]=0,Ka.normalize();let l=.5*o/(o+a),u=1-Ka.angleTo(i)/c;return Math.sign(Ka[t])===1?u*l:a/(o+a)+l+l*(1-u)}var fo=class i extends nn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new J,l=new J,u=new J(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,_=new J,m=.5/o;for(let g=0,A=0;g<f.length;g+=3,A+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[g+0]=u.x*Math.sign(c.x)+l.x*r,f[g+1]=u.y*Math.sign(c.y)+l.y*r,f[g+2]=u.z*Math.sign(c.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/p)){case 0:_.set(1,0,0),d[A+0]=oi(_,l,"z","y",r,n),d[A+1]=1-oi(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[A+0]=1-oi(_,l,"z","y",r,n),d[A+1]=1-oi(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[A+0]=1-oi(_,l,"x","z",r,e),d[A+1]=oi(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[A+0]=1-oi(_,l,"x","z",r,e),d[A+1]=1-oi(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[A+0]=1-oi(_,l,"x","y",r,e),d[A+1]=1-oi(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[A+0]=oi(_,l,"x","y",r,e),d[A+1]=1-oi(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function po(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ft;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(let u in r){let f=Xp(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][h]);let p=Xp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function Xp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Rn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new $t(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let _=u.getComponent(h,p);a.setComponent(h+f,p,_)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Kp=new Float64Array(1),qp=new Int32Array(Kp.buffer);function Zp(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let T of n)s+=T.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,c=Math.pow(10,Math.log10(1/e)),l=a*c,u=new Float64Array(r*s),f=0;for(let T of n){let x=T.itemSize;for(let C=0;C<r;C++)for(let X=0;X<x;X++){let B=Math.trunc(T.getComponent(C,X)*c+l)+0;u[C*s+f+X]=B===B?B:.5}f+=x}let h=1;for(;h<r*2;)h<<=1;let d=h-1,p=new Uint32Array(h).fill(4294967295),_=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(o),A=0;for(let T=0;T<o;T++){let x=t?t.getX(T):T,C=_[x];if(C===4294967295){let X=x*s,B=-2128831035;for(let te=0;te<s;te++)Kp[0]=u[X+te],B^=qp[0]^qp[1],B=Math.imul(B,2654435761),B^=B>>>16;B=Math.imul(B,2246822507),B^=B>>>13,B=Math.imul(B,3266489909),B^=B>>>16;let $=B&d;for(;;){let te=p[$];if(te===4294967295){m[A]=x,C=A++,p[$]=x;break}let j=te*s,ee=!0;for(let oe=0;oe<s;oe++)if(u[j+oe]!==u[X+oe]){ee=!1;break}if(ee){C=_[te];break}$=$+1&d}_[x]=C}g[T]=C}let F=m.subarray(0,A),P=new Map,w=i.clone();for(let T in i.attributes)w.setAttribute(T,Yp(i.attributes[T],F,P));for(let T in i.morphAttributes)w.morphAttributes[T]=i.morphAttributes[T].map(x=>Yp(x,F,P));return w.setIndex(A>65535?new Zs(g.buffer,1):new Ks(g,1)),w}function m0(i,e){if(e===Hh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ro||e===ka){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ro)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Yp(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[e[l]*r+u];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var g0=(()=>{try{let i=new URLSearchParams(location.search).get("q");if(i==="cao"||i==="nhe")return localStorage.setItem("nt.q",i),i;let e=localStorage.getItem("nt.q");if(e==="cao"||e==="nhe")return e}catch{}return matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"nhe":"cao"})(),He=g0==="nhe";var Jp=11,Ae=()=>(Jp=Jp*16807%2147483647)/2147483647;function x0(i,e,t,n){let s=new Float32Array(i.length),r=new Float32Array(i.length),o=2*n+1;for(let a=0;a<t;a++){let c=0;for(let l=-n;l<=n;l++)c+=i[a*e+Math.min(e-1,Math.max(0,l))];for(let l=0;l<e;l++)s[a*e+l]=c/o,c+=i[a*e+Math.min(e-1,l+n+1)]-i[a*e+Math.max(0,l-n)]}for(let a=0;a<e;a++){let c=0;for(let l=-n;l<=n;l++)c+=s[Math.min(t-1,Math.max(0,l))*e+a];for(let l=0;l<t;l++)r[l*e+a]=c/o,c+=s[Math.min(t-1,l+n+1)*e+a]-s[Math.max(0,l-n)*e+a]}return r}function _n(i,e,t,n={}){let s=Math.round(i*(He?230:380)),r=Math.round(e*(He?230:380)),o=s/i,a=document.createElement("canvas");a.width=s,a.height=r;let c=a.getContext("2d",{willReadFrequently:!0});c.fillStyle="#000",c.fillRect(0,0,s,r),c.lineCap=c.lineJoin="round",t(c,s,r,o);let l=c.getImageData(0,0,s,r).data,u=new Float32Array(s*r);for(let x=0;x<s*r;x++)u[x]=l[x*4]/255;let f=x0(x0(u,s,r,He?2:3),s,r,He?1:2),h=x0(u,s,r,He?5:8),d=c.createImageData(s,r),p=c.createImageData(s,r),_=c.createImageData(s,r);for(let x=0;x<s*r;x++){let C=Math.min(1,Math.max(0,(u[x]-.06)*5)),X=Math.max(.35,Math.min(1.15,1+(f[x]-h[x])*1.6)),B=[255*X,196*X,84*X],$=C<1?1-Math.min(.5,h[x]*.9):1,te=[112*$,9*$,7*$];for(let j=0;j<3;j++){let ee=Math.min(255,te[j]*(1-C)+B[j]*C);d.data[x*4+j]=ee,_.data[x*4+j]=ee*(C>.5?.16:.05)}p.data[x*4+1]=255*(.24*(1-C)+.3*C),p.data[x*4+2]=255*.92*C,d.data[x*4+3]=p.data[x*4+3]=_.data[x*4+3]=255}let m=(x,C)=>{let X=document.createElement("canvas");X.width=s,X.height=r,X.getContext("2d").putImageData(x,0,0);let B=new rn(X);return C&&(B.colorSpace=Rt),B.anisotropy=8,B},g=m(p),A=new Pt({map:m(d,1),roughnessMap:g,metalnessMap:g,roughness:1,metalness:1,emissive:16777215,emissiveMap:m(_,1),clearcoat:.35,clearcoatRoughness:.2,side:pt});if(n.cut){let x=document.createElement("canvas");x.width=s,x.height=r;let C=x.getContext("2d");C.fillStyle="#000",C.fillRect(0,0,s,r),C.fillStyle="#fff",C.beginPath(),n.cut(C,s,r,o),C.fill(),A.alphaMap=new rn(x),A.alphaTest=.5}let F=new Bt(i,e,Math.round(i*(He?45:110)),Math.round(e*(He?45:110))),P=F.attributes.position,w=F.attributes.uv;for(let x=0;x<P.count;x++){let C=Math.min(s-1,Math.floor(w.getX(x)*s)),X=Math.min(r-1,Math.floor((1-w.getY(x))*r));P.setZ(x,f[X*s+C]*(n.depth||.07))}F.computeVertexNormals();let T=new ot(F,A);return T.castShadow=T.receiveShadow=!n.cut,T}var xn=i=>"rgb("+i+","+i+","+i+")";function lr(i,e,t,n,s,r,o,a=0){i.strokeStyle=xn(o);for(let c=0;c<46;c++){let l=u=>{let f=a+s*u*.19,h=n*(1-u/52);return[e+Math.cos(f)*h,t+Math.sin(f)*h]};i.lineWidth=r*(1-c/56),i.beginPath(),i.moveTo(...l(c)),i.lineTo(...l(c+1)),i.stroke()}}function mo(i,e,t,n,s,r,o){i.save(),i.translate(e,t),i.rotate(n),i.fillStyle=xn(o),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(s*.3,-r,s*.8,-r*.7,s,0),i.bezierCurveTo(s*.8,r*.7,s*.3,r,0,0),i.fill(),i.strokeStyle=xn(Math.round(o*.45)),i.lineWidth=Math.max(1.5,r*.12),i.beginPath(),i.moveTo(s*.15,0),i.lineTo(s*.78,0),i.stroke(),i.restore()}function bi(i,e,t,n){for(let s=0;s<12;s++)mo(i,e,t,s*Math.PI/6,n,n*.34,170);for(let s=0;s<8;s++)mo(i,e,t,s*Math.PI/4+.4,n*.66,n*.27,235);i.fillStyle=xn(255),i.beginPath(),i.arc(e,t,n*.2,0,7),i.fill()}function Ln(i,e,t,n,s,r,o){let a=n-e,c=s-t,l=Math.hypot(a,c),u=a/l,f=c/l,h=p=>{let _=Math.sin(p*o*Math.PI)*r;return[e+a*p-f*_,t+c*p+u*_]};i.strokeStyle=xn(190),i.lineWidth=r*.3,i.beginPath();for(let p=0;p<=120;p++)i.lineTo(...h(p/120));i.stroke();let d=Math.atan2(f,u);for(let p=0;p<o;p++){let _=(p+.5)/o,[m,g]=h(_),A=p%2?-1:1,F=e+a*_+f*r*A*.55,P=t+c*_-u*r*A*.55;lr(i,F,P,r*.85,A,r*.34,215,d+A*1.2),mo(i,m,g,d-A*.7,r*1.25,r*.34,165),mo(i,m,g,d+A*2.3,r*1.1,r*.3,140)}}function _0(i,e,t,n,s,r){let o=Math.hypot(n-e,s-t),a=Math.floor(o/(r*2.6));i.fillStyle=xn(220);for(let c=0;c<=a;c++)i.beginPath(),i.arc(e+(n-e)*c/a,t+(s-t)*c/a,r,0,7),i.fill()}function Gn(i,e,t,n,s,r){i.strokeStyle=xn(230),i.lineWidth=r*.14,i.strokeRect(e+r*.08,t+r*.08,n-r*.16,s-r*.16),i.strokeRect(e+r*.94,t+r*.94,n-r*1.88,s-r*1.88);let o=Math.max(2,Math.round((n-2*r)/(r*1.5))),a=Math.max(2,Math.round((s-2*r)/(r*1.5)));for(let c of[t+r*.5,t+s-r*.5])Ln(i,e+r,c,e+n-r,c,r*.22,o);for(let c of[e+r*.5,e+n-r*.5])Ln(i,c,t+r,c,t+s-r,r*.22,a);for(let[c,l]of[[e,t],[e+n-r,t],[e,t+s-r],[e+n-r,t+s-r]])bi(i,c+r/2,l+r/2,r*.44)}function Qn(i,e,t,n,s){i.font=s+"px Tho, serif",i.textAlign="center",i.textBaseline="middle",i.strokeStyle=xn(120),i.lineWidth=s*.07,i.strokeText(e,t,n),i.fillStyle=xn(255),i.fillText(e,t,n)}var $p="data:font/woff2;base64,d09GMgABAAAAADMQABIAAAAAWIgAADKvAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGYFkGyAcQgZgP1NUQVQqAINkEQgKgZ5o/VkBNgIkA3QLdAAEIAWEEAcgDAcXJBh0G1FGM6PBxgEAUmyKKColT7L/ywEHh4WV48JjUZqgEtvWfjsI1U5VVejgG7u6x+7Vl84+lpVRmQijx/MKGMLKM5sRehbsOIwuc09hyP+vOUJjn+TCE7/W3vzZEzGgVLpYKJswaTTiXkSblki80KhXkXQJ9xme32aPSgklv2I1BmCgEiWYgVGNzphRM2bOuWzX6fo2l3lRLougnff/ZR9ZBgrxp7/Zv35gq+a3hDuCPWriqZhtPi3oXBOJ3PV/17Rncza7lCD9Y3i+E35ywmxCtvbOFnhAuQLmbukAMyCXvf5vOuvLTnlPGj224ZnHXEu/bWkdfcugJNg44DRCSvcFX5OrMnhN0snCtlYcdIjqU0OMBLjnnA2+rzlToL03O9+rAklAoa82sQWSpGz9+LlhaZRKiFFMtqH2P+Zvd5h0dXN08P/TWbYz0oH3QnaAqkMsOqxS3buiTdNIfzSWZ0Yje6X12bL2Yn4PDu0jkoNaX8C5MG2K7sog4eupbtKWiBV1KZoyJsMlEiqa7mryQcZh3n9lPvSoOtBE5R7O+1jM5lW8FlXaKGD0IkWJSIHsCZ2DBD00EhwNbOdqRRHw3nPZhcD7eCX5wPZ5JenA9ntVJcAbmtXVOZCYseZo5RPW+0+EhmUAhK2kEUJ9asCsGyQMyNX5nAyEq/7HhIu/orS4hNXC3AiiZiwPgIVY7GrGjTZA2Iq6oxcHShAwRgybobNmBTGtOm0AqSCqm+qmuqlundw6Ym7a04tqhwK4rfQBTB4nkik8QpBwPBvh6PVujY4wDZD2F0elOmPdAC8QozDQAZ/6A9AWEtgCUdxv1ARfX86rgl0t17AqVW0HCCCBRhLR+IOMlC6skULhBhb6IiwkQhsRGfE1ckWUIupdTHucfTw8/kdCWyJMH65P1hfq+/QTyX+kVKUuT92fXZT9W45LLi7XNNc+1zl3Wf72wswiQXFAsaxkqGRHtXvNg/rY+pT6tPrBBnVDSEts2+525/7niwoHceOVE4GTpSlh9gUJjP5/aadvZu/2w9t3byduy9t6ditjc+fGFxvxGyjr+9eT155Yu2fthrXda5tW81etXlm/Mn1q21TQkvkl9CVg8uPku8mF45Wjx0deLf5j8cvh8eG63k89oZ03O690Xu5c3vFXx/Pm+00LGtGVERUXyp3zT+e9yr3AmbDS9ZhvM6X6oIoIfCzC0R1ZPLpYHYUxTLjJobewAawkz0HKqGCkNQ+QpGQsHGxiWJV4wtyKfvYb/qM9op3Ugecsvrdvyy7JkyKkDIpG3rQmRFmEowi/kqFIu2Y6cwaixlotQdfMbQr4p0crKiHLbrSzIXN3BPdNwIal5n7mLD16defJuUsYWdygVpt1awpeQXGL7GA4NSDC4lEUO1x0kBrhsTJOr89V0gXAkpFCtE71kyraVw+5OPPMklw0KWaFDh17oLSt1OkmtDNmA2h7O13OhElUeKj3BKm7vjbbFlURUTf4J1Vk/Uubdu4UzWatBHR9E58KjespHOx7MDfFCw4UrviofpAXoFEdIHruxS4s/UUDDMQnkReE4WRP4PXdiUsLXC7dTVGKBqvgkdhBazllXoK2lyCHR1IfOErAKICW/SvqQMy3wVFlAIO0vP3peOuXxiWYp26ADGxygohFpYYAeMrrtmq752cJmJlhz8XxnYSk8gKjvozs0Zcldkwp1Fn6v8F506ZFWoyz4p0T3JWPr9Zj7u2RvvVwX0NIlYbnZZ3D/2CNlmC56IYhhxaqFV3ol0HK63vvzJ0dElBpFRqhh540u+JI9v4YvXs9Ir4S2fd/Dq04x0snuid5v8rIt5wSAVdFg9r8o4walhgjekh9cgZZI+1xjZyeNizS9JBmZBhheGR72ndKpevfu9qC/S8aY+aLTJ1zKc6Oox3iPFCp9jcqrQh1bCE5V3X28RPZngEHVKI+x0aDS5UuoaZGg32qZ0rY3WiDJVqvne+aGGhbLjMZKeHIozE7J45jsutuv8OUhN1skitE6iyFks8EqpEC5p/FATrorQY33WYhKYLJPLKhxC/gvt32LtTdUyNZJZOjtwO9uiIdlnTmo3n17AaNMQ1tZ6q6ilSEIUxboIkaOV4Dq0WM4CCakVOxInuVDko0bjlymZK+h/8FsJVaCHLdIZpQlDJPFHpeTXIg/F4VdJFKW2NNxeh8+Xg0tdES79Cq+JW7iqqQsEOoFo2cqC+DCYrhcrjalBrUHAeIbysV6qbbEJ/rlRCCHAg0NTzYMaUWz9tH+6WgaTruNeCkoAGZdNg2Oe8I2D45Nhhpr4w7w8mOmKRS3VR78W5YrcTZ/s3qIIcDNkMBgUVdSIX+mYzEnVdCXpa6lNoJ3tLA7yMgkIO/bmGsm0iKSxCyFf5QOrGOXU5c13ko4DYSqYunSGec6y9CFYiRRJbP44FDDBRloAjjCyiaf0ImrjeFx0AexhRyTzUmdeNaZ4NEF46jVwWtn3LZqrxLaNKL4qi52f3gX1K4l/U5ntW/1c9ASADcPv3YMgwi06nCSKTeJD4gneyOZ8GoGT29hXOb5uM1khWMbNsrr89N/fha0ppMPj+tpKWY1ntrl+PI44fOC7I2nSZIId8vVkgdrpshGfuHNqrCnWkRummInLNuz9dTv6OI+kC1iylHV/weo3FlO6czr66KSeS8PYDCt5bYgH4MVkpfG7vTgsORDidDwkBiftQ1uQ0tFHb09T7EWWXMAZ+GlTECndHw8cA62QaTwSzc9rG7XFZq2feeiB1dk89M2mkV9RWSDMaFxt9VwNnIEUTReugvvHF1hDkjpHfy92sKOcaB13EmhrYFB/ocPuYdrd0Yl6e45+a00Q4+3htrcEChaufRackxBtogzFND6IEHpt/5Z/b27NS/I2zNbtdfAxPZc+O9U+m7BIXJrHZT7WA65nTzGa05lPVlYyJb1O/pr5TL1HT/lyycIWs4+hw+74D2PEE5l2/PHKf6Bdmmtdqz0RPvtLhnygBfI9OKtBuTJ9XJzrAbCA5/tjeZ6S7pvDKMHxxnB7Uyg8oOO5lkfVqpdMQ3Wm2C1KAlt6BzcLqJ112SRFYPTUNIQLnIKgJfkt4Qm6RH2dDgUDZHnG2qKeWIbqOhF28VManwEkAhvdOx1w6lt8EqCSX7b1BVNI7HG71DEu/4vdQMxkLDDgfnGi/Ga3EkDzV5Cg+1vl3XNLSsqXb9/h8sGRL2xXewbNaKD/xXtRNPktkr/Uc9agCVVLHBplYLQIRiEw8gReT5MQtmEJecOHSZvkWVctwdRxd0Fr621NHEzeJJu5n2P1QC5TJS9z5ylXOX/SGf84x55pImNYIVCLNBU2rTdBQKSNJmb5JF29rIo16XA7KZ9ZJmXLg++rgi9VUsIXfc+0ShDJtspEZD7HUEEYm6D5yup4o1XekOL406FuZMEkKCXKktWI9p42CaPJzcTF2E1Dwu/H/mIHOpN8cRxWwsBSnNOIxOqj8CGOoBBwTwGi84J8DfvjwauUaQ9ukHL72iochGLDaYA3+S7WHG53Q/hU//SgeR3Mp03wXZiihzgDAJM36Ek2joNAq4r6ODwvOQl7h5iMT05i31v72+SOTOyUOZWJGZ42xo0RD3plAJ4+GmLImZwnhQq4pzxowvmaEIvqz/pWU31RALV+3vaAAIVfA+D2XX/M24vCkMSzwMFiyh15SdJHhDTuDiQ4VBYBYLBiqEUoAeLZafn96Gc+9TiIFQ4bJ3Cum0kQX8W3OIt8T75RAkoa5VAJ4jP5NfnfyKpe1A2hKrzRUZbcmI9Zq409wZF4lv3Jdb6IXFndx5OUtjEFk9cqQlMCG7igh74Hy5qYtqi88klQfwL1SbCJLJLUztfFu4nbPFjsCgPNhnA7RMU22WJexKWYaOEPEnBMdBsI4sDo07QMZPu980adO/wEnQj5eCglh8TnjXLkezqZTB3K8TL9rEc9vHDNufNbXGUMdecUk2e2CZ1Y0CaQa6KZIQngcRGEd9L5X6wa2Dun7jP2QRfC0NJLKsPRBQ38OSKXaq3UhBc3ifosVWkztn0PdR1fppsMxwNWVBXaa8Kvaq26cNtU/eVcMEeyKG3wCHQK8fwlKtd/4a2BJBuEM6pqWWVvcUdIdlwZ390qCbutYQZlfOwgNpAorkEsSOTnULMsLzkFhkD8QiV3GCyjJ9zSqQkViq9RbYYzzV2CK81bxyMajGVB6LJgobHYsk0cwATo/wBQ0d3VA5AUaCGNgxkCFpfBQ6e3RK79OcG3hDO4RSSzkBbfNKugAHqpw1pStFIVAu1I3a6a6DxWUizD03CSiYN8Mkbx1cAJFAujTGmXtZeTgs934LkyRiyoq3jpKyK8LosSmdIAQz4D7YojBiVAiA6zITztXrg0v4wswzqIJdLQU5fHHqmeSNW3ukbCRODPQ7Ug20flHzxlJY3z4p/clGlXFIyg1jihBUSCNNgHl7W2Iw/XP7kQKQF7F4J1BE9q8hu9cCHaQDGFUBSCCrssaRWGUKvilPLQtX/iHb/9nQZcyMslJgEqMDmmsGQZ2UpMGTQ/Q0BZQfnIn56OgQHEUNco8gmYpM52o5edSmcMo3GgrADJJK7wDnHY8fa8hyfqKBtSchQpIwO7VBTSodFmVtgSAAsnBogZWcePDZBgQpDt/VQ0GycYd1zcF2OO5IJrup93kh+rhObLkACvJZTEKfEv+pnGAswPSpANdrEOy5KR8BL4SgzATLWrGK19ob0pYAxgld2y+IQba2UDDIJDlZkGuPvnzEF7lYNsg/TaaW2JGwAJMqKVpW+QiGMqY+sukVCVXbeLty6FR5BYngKSoroP1B4zkKIZ8qI7eozZ94xYZPR2KcLessnr8yhjjxxJ9Ly4YwKyWSbVsM5zqWxYBnNWBlDeucJN+kXZfJhzpbbwlMZI2F5HO8PBYYDYXJK0yKCW8hn7/YguVJ3MDiLSjqdaGVD6Q2cLEuIiapRcjk8nHwr8gcfZhVi1xN/KAywW/AdlFKj7xUyRCm4/DSP54sSrTi7c0/klPvVa7Q5xavUvMVZxJ+/nVybg7+Qz2V2aqT9e7dGkEKRxPV8KKF3W83b8kV08tvlXAuvZ86r3SNEUaLtMl9LasDOWErecLU2HTRDEJQy8zb7H8uDkw1pKB/l9yFNQ7Kz2em9R73/4J7hTuzSwKtnW/ok0N5tt48LlC603UJLfL7S02xwzpz0gk0O6xpL1C1WfDoE6j7n6Jvh0IzMjTH2TFIVftG3Crqx2iBKYFF1RqaLMclHtL/FIOTZboR4CHrQQPosxwyEFXMotsTb27/xeABWTVG2A4cKEs65gePrljZkyWDyoMRAiTCi+gc+5Iei1BDGyLZ6qy/QqY6Y5mSbaM0pnbPSY2h7/er1TvRRQu8vBNWnywTj+5ism3a1ljp0w7NyyhKVL8aXsz6YqXWMPdDLjZdCXeMMvjAmoZvUNOPl/HYH74reyU56LEotoTpm0DsM643oN7mHXJfDTV0I5qDH9GM2Uak7A2WXCeFccITndLrTactMhltBhDZjSMVQiw0lehzZ/1fnrMen9klEL84sJw02v6D987VA3vOxzhKJO75LsXdc6uFL6sj7vYC4sjahZNyE9W2fTbvRGv7mtUflF3rmYhPnl0n2fMS2OxkPu/g1RAKnHoEWftjCJWe5//ouvLd73wvLYjlhVERXs8S95lTmzSr3BUF4Om3lBKLCr16Q+1eE9wvS1gubtZ2d8SoUrDJyHDDKehNK3vm+dS8p3rQmR8XnHvc8zHlS9xeT2W9s+29Z4EoSwnERWTun/V3EFMc8wo3tLQEu09sD98sPQnYmVwfX6pDXt76Ba069/HB4E0Bp6jphR6Me881SKswU26hQCWAR5GSRZaypXsD8HRjjamMM53iQDI3kSk2xsy4hRAeMYfp40aDQVKqPlw/xmxkJjpviuXAColVnKrMKyvBuT0YCwl7keG28hTYO3zLnPmJkGs4BEx33NFlvG7v7+YSdkfz6cNk3Lxi0cTcP38HJoLVg8+Fr8DthNsHPWIsnUqal4a5b9jh2mDZF64fwTIwHMJGmo5q2rJyXVz+R/VOPHzoMIFhGpdEj07yOR3tDs/ZjExyXpncPp1eZeoT4pxRImwxHgCYhcYJzKxAuzCscstrF4iZaBNdERf4e1Aq2LPypbmEPdax9RAZNy8vHhelHI/0TqAamvNudb6zTrcpPuQ0ijPB+hIP0AMppkND6+IKsAk7cYjxS8Zik2k/D85kuX3tXo9Kddqo753Oqzb3CeVnVom6jMfAzTIzyOy/KbxE3ZYp9HvbiRwsZrNcSduEAXNrUXtkttLnUV0V0vlKOS4QS3eIpDxdn/QG+gu99jF0K4qb5R0C/D/T+Ky/ROsHsCaYD4QD9HCaxdDKdXHLOAoeHt61GW8CKVNosenepyNdz0hXoBO8xvKq1kVVM33LPJo6RRvAOar1N4ydojdk6/czlR/b3DHfaOFwho+vn994Kv0txk7eFTz97Qy+3+ywNmri4307L4bg5z2II75zJdjLNCHSJYjLNjzYdMXSkfw/AjaFCKG1UOFWSAIBt12hOm1dwZUPyH7SrHEHL7z6opYphA0dPYG1I0ZYniSSkDl8psHoAXLZr4q8Ybt9whTIQbe9oS002svWCskhU2HpyP2MjYLJtK7pqgq36WytYaVkJ/MU7Gb1zcnLi1y/zSpQmbrwl4S13IBllkHH+4Ao8sK47IKcvM5kL/kwKh4ORRJn7DbxBwVsHKIb+X7Y3sxzBff7b3Dng6Ncwhk2XAHc3CvhOeD2HFMq4fSpCafc7L+5s2J1e8q3rBopEXaHK6o2hx12P5a2xmeJt6sqpDFVjaOXoaQcX+7SgGbMXS9OcO156DxwO9ntwAG7ovhy4iA9JnVlYzTvVoJnJXEFPU4Ws04NdKaJuEML9wcQnqM2qODB5lsPF4XvsYRUnxgHQFNDpIT1ryGhbRYMGqJo8mHDd+s3YGDmIMM+bxVozI38wLoZVhwgDZCCDkM/oDW7A1QdmQLntyfN5X1MDi3tP3RUi5kxyxdM+myEZkDOYPLYLqR7qCl0xVv3tBx3mWYxomP/zfrmDoXFbKxdubIv16NOKytfE7XLeyc59M4nsGfVezcJJ8Gwgb0RjCzYxcN8IiAN6XlT4JxS3l/sKsM+MN52FjqLyp0xw+SYKy//f3dxhf/FIl2DLUGnba7NeQ+KH0s5F2IyZlbm/rmXhD1idWC812kDtEF+QwQWCVVQ0CzaIwyibyXgxdLGJAHh+lbEgiAGO9pqTpUMRkvXGklY5bH3mMqkHq/5t89e24NaTJTD+zZpxi0X3zMv76HP8qPNK2R8raslbpqmIWuevRgohIm9OWDtk61+MhCvCJewRFxi3Ty4W/5LwniQ/VQWoAYF2RES1rVNNwkqZU1Z7Ls3x6MciNn2mMCnd3cp48Dikl1mEnaE02GYLAZUJLeSJayJjAELdQQY7j/uivlEOEf9/SQJ91i+a/nbiJPQSdWMO2hya4HaL6Ge/eBQLxLwi+oSBE7PpxEhHGMmItEBMi/xHikegVVtINqcnnHMVfE0SHbNkSlaDBFcH47A4LKx+0ukBJnDd/UarzopXtoJPjVxnanoEvvf4vevGF3g2Z2mqtnhd452FZ7pnbxyGsyCfEDWGN8WTJon4IdKd2IxMh7zfzEY9F0FrUvjygNbstWOLwqRcZUQ67cgDfQfZLy7mbdGHa9+fH1p+lCsLCxMGyOdABe5tZwORqtRseU2Os7tzetIeh6n0bTNzPAW6FbEAVSwbX903XhajXlhmmNNmf9C+hBM1ykCVT+OSkx6DFKT8UJki82aqNtOy/58veXGJbDUJJqeRIp0GGSyA4B5PEVrEskI3VFWwMK7MaI0m4qmly0sdq6P8qkfi9jkvpMQM1PpvFJocjgAP2Y3HT2s9am2ieWdxpyJO/wmAixoiJKwPkPJ1IMHbzr+LnyexaPIb53HvfKA5aIvmR2ULs3tJRWdttJcW82aaev7V0q13vFUGRZxyv4x8WN73Wvgx3KXME0MI8Cy/3hELrg9ZyeTcJqbrhwywn+HX3TnqmIc4jGC5+YU+wQigFHlq3CkSbzRMmJESEfl0ucPSvyrvDKJ35Xh4nBT7hjUD0xexM2QcJdprsOv9y1XxIG2ktVkCcs3fuQfVSIYKd3Fk7B7/1QPlsYKUDLFzt57zd/y+iyS6j2e95ybXrZi3OKqcpcnbLURn11U3bSTZH1j1rU5yDoEzVv22xV1JxFQ3w5j8TnYx7GfoVcbuXb5M7E0BwG7GsaLZgfmUEt44C++Y6HGUouEurcuFWQTwfXWCCyhHmPbf/ma5o8pY05RwMKAHuF1nCDHN8e+B6BGXpdIC8Jjwxf0e5/rsTQudqm3TSSIEpJzHQbAnrbzUtuZXye/1DqOwA6jMhEkmfHTgGFzlgRUg1EQCki0XeIyM/7OcDN9qFUoRpHr+82ZpbeMt4Eea4xDxMfGwmUH4EYqtvyfMVPRZ8qZsLC0wII6R78C56JDnb/ybo9+aReOuQRRdMcaIvJj321JUCmrc2ORsAmlWOttRXhgFsoJySNPf2hkT1uF0VlnJgtKFJ1CUj2eBPuHbyLT2OjQ1KEdO2xjSf7xs4BQgyWc3AsF9gG3Uxs1GkNVLPL13aK4IlvdnYsoDDiGyjJVr3SibqsfE/7/ybULuTkA2gT9syUGmcKz2XdOBvfBWYSd37rMPryjY2VaGNep9uqzYH5VV9QMVHBIvOTr/EdB9eE+bdPJ29nRW4KO4C7TutGCUi73UU8ZGGlew5OwQg3bgJcEccCbe3yoGA3akofJEpaNoe+SVISh+GXrF4RpOQXi+HJFLa3CIp/Y6i8Jxuveb41ZYxvoodp659I5MAIpL3ukYZf+dRg82mw7+PkaL6fJFYNDKnV9xdSpi/GSrGxNXwGyUtyYzpOvcDqhqVnx9AhLOo3ZLIa2QcCm6Ex4DvBeQRv7WUFQCtiz4z09eo64nTlQeBY4O8eQSjj3MJ7dFzns/yNJUY575Psyt/UtSfWbiIgvuaf6z+rvHc1LepcA9v47oRmpPSdRf+YOzTFW/I2WmQeYPXTcq9WDNTtu8CXs/Biu/wY/sv2U4ujZQB8tJbj15EyJd9ea+MGQ9a6J50PTwZ4TKBkGQ5gAw8sOLHD1W3cBjXQz5QS93hwt+mIuySyoz1LZ1p0L6/XvxX5fkyD6ZG6eritTbqpLDCwUF1zFlUijwWBRlISFo4wfhDim5vhw9/UpY6E+tfZaxxnyzpAYs6CMyGGzXIqniE64DWnIBCtLQkQTpNf4NVHS2l/sorLnPfYsEuMQ3GM+zH8tcgMbMko+1bJcBriDWO8j3sx/qVXa8vTcs7UfnLugrtkKJVprM3Cx0G0d9prTShwqBJFoFy0wznlX8tAWBYSt7WDb5goJu9Xw0vJ7roeerDZSxvelkuLJ6dqZavMwWNXAsVtrxq62DW4awVstQWuNooXEWEv3sxZMtbnU4YyLjKzmxzwutOxyqhfc7Mf992wAN07T0l9jQXde8FU8IjbvA5XNjzLSJbqb4+2uCWofpj90fpj6UHcdWg3pYI18n+KCUPVn+GWkJ9/kP81LtLGzCfftRViYspjMZ9cbnuy3EmFpsISgXFVDnVheJCr6a7eD3Rc3eGJlebHCsfahV4FLmVXeVPlN23vXL6I/uptxcJngxg1oc99tBfi7/bWEudYgMSrG/fS4hHxwl2VM0p9bHkNePMA0/jXXkl6/AmOhHaijbGdAT/PZFDxgf85YxdtqchiW4E3H3HVvV+XFJbh1jjnkmVVkoWNksrK0I2dBPXI9oSCZkv3S2axw67aqc8TX5TKccc9hfDJiF+hGVmGr3G9nH9wy0uqelyxtWK7ZwzsLy11KJeX5btX3NRWG2zg4Tp2UuSf0+G62OI8tS7rwJEXt+feqE4jL+VQabK1ThRMJhTxnRzO/tAPqhrp6X1EYA4TrA08fRJllhjqFqThRf2WwNOYaK7mpolGND3XZszJFuI/4peNm/U2QR5x1PKBfF6E84hTutMVoN+xg8qtJaB2UJZWWpsb4vIHX4ldTc7e4td+wM9P1LTrVSZy5PoMz3vSQGk/YCu/0g4GqsMxfEtYWA3fVEgcx1TVtYXOo7USfbAc51UcHxsrWUSTsPuiFOI91op+PfTv0pyrJwZdqF1taobLcYOe5HBfz/yAsnDhgZ4jJH4mvsFwU4ZSVIsw3qUK0As3bzJye0MrLe29IB9/dIqAIxHvzRkCdxp2GDpke9xoXkfMxO4Rs6SDeX9GcpnJ6K0IsCGaynKMUomEh6TByxMiSNfsc769sSDu2LxEpD2AxDDt3Q7uRb4ym38+LeidcmHW+pSXpCXZLI3xz2fmoQpIAr5BUph7Zi8imtJgGtpZdnyEWb92WdY7wutUdZ9z1H7UZ/HIvgz1jzp2Y75Afl6KzifXitWC65HPz0HEoW6brylMnw9tcmfJg+1C01chvJ+I6SQD2bBhHrMevT7OCTkOnRtTH8+1Ru3/dubqo6YrxydY0126lf9FkxAbRerLuTCQ4ex0tlXDKDfuArScSQOA4gAD6GBJCHr2OD1A3Z6ocX4y4MqRam2A0deXR46oaEnhzchZLasB/2od3mhKYKLTkMeFgWXO6R40qSLqNdjQTh5HKEvVwv27h8En+ESAlyEPC/GPL3A4i/pHin/4Iji1kuwNv/xeb8b/V6wX4OSwqIoDFYicJQIfnXeihMxrhyqV3afv1iNV8aw4Q53EiYxYVVNbFfhNvUCiRIX4lGzWPTRZdtmrqenBmV5u8O1rbeS7pASN/W+B93Ct5FEZTaQrtHenIIP7qazIcB/7FUGBcY1FObcgFx40KBTLIu2g66CKrUSza9Yl9MrErUtl6IOGqScbe2DtEykg82rKEB+29qQYdUZ2vJaxHBtUbVzC754uFhB1umAJW6VRxDJASrSTMkYqYKmUqGE0fNcJ8IlB/mg5RzHqGHpdFTU35jdqvIstnKPh5eSqK5sqFIl3JocHNFYFMC3vD6PnXi3ZZ6mbDnnFd9x+Cdq6dmiHh5j30i3hYGU0lCnzVYN1t2o9d/wBm09i7/GBsAY2MEYVFTEr3kO1vA56VjYL6R87vxuPYXbzFAVvU1ahg1YHQZOPEI8nRMXn4EPssVIurXGokb80II/0q6hhDlSiN79X/YT2BZkX+75WmV2bcsflfRXgXH/lm1YwqUym7fTCdczdOcKtyVTUF+wimx7BCAwIrfPX0hCBLXQw7xbUNRsY9gslRzLAAbaV/Ej0v1Co4np3mkqdeJZdXFMe8fz2oc7xcBQgQxR16Df3ujr1suR4V3mTKfVfiAEYGz/AkbIwhY7RKAULNINMTf874jLjyVqHUsCheidHqv642MDMs5D2QApF05vnf121WLTu1EET8V4a4N+Cayl0Olq/EXonMA7dfcMn/QBh8vHNLSBY4u+ujm4STp584YYSbV8xPA6sbDk/dWcow+0i01amnTzfcIYH0KBieNIlD7KPiHtkCOoSf4xJVgYY8DRrGyEg4MrG80qteK8vcKT4n/9e4IXJ38YKmmO+68xLNsz36BuVy1+uk3n/hq/JEGAuxXpoboK37KivwzgX+FpNK2W0vOVPHtI8RO6ltFGMrlAzWdRmcKfT080uLeotpYNTH/nH8D/9Oigntsi2iKpKWwwpmgz3BASfmzIhrBwrO6uyilcPCiher2XEcPTOaKpPEtyGIpXozjNSebtu0DpGKk89OTAAaoDF9+9WEYOe1J4qk+4h/Re3J+CcYF+38aWF52R8BwRtuFfwgJLusV3UnZhdxnMSa2/CAZpvV9CvIlp+IcWrteAXGACqgH3kOyS5zCxmd7pMX11J3YyO5SbVWlfaZDhbybt+KX3L8sMPixI5Q0Sa3cMfdhCNJkSDlLmnt8obdcXbBig5h/ovtrHB2FCOUEBC3GI56yTgBx5Y70mOb1iHTcLLZiQ2vaYDGFPfp4DHWljJazA395Lt3yX+HIBPsbaIVle+Tl/7xodjF58gedrs2MiY8Xp5D8tcFqp37wWSnjK911lvpMzYr7QeRezFpSNKHhw/1WV1l2+ymYEUYIwQOiXyKlD53w0X4fKRZfVA6OmRssU3YYoR7RJWTqPn83IRErVmttWsLsd0nX0zAbHnTifz5jcm8MH09BKd36UG/F821WCgGvJbvB+2po0YSdo7hMvCgnXdwhh168+SYAw+3J11CPSdzafmeoNXjH+gVc9juEyUzICRU/U/PrHM2LzvPyljNipCay+PgYJ2QHWKhI4MpZ2OV3EmBgqUNLviAJoIy6lMMPg/zuQNnZaiM7eugIQK4JozkCAgKgLx7IB/ojcBpicD4vQq30mZt5BJtwJhtosVVzI2092w9WFi6xgjziWAHtR21IOwp1a93tUoKWO3W/LzDJM0km55M1ljoshCoW4xTCIy7A124YC0iDSffPzHxmgaoDGG3GhFq9VtTmPtpB6uBk8p5HSra7kVreMUtP83IDaC9Sxgr1XX8MEsULLNvhGdRU6iZRnqCytxHgSCkh/AwRrY0RvIoIg0r3z9R85oOLB07pUZKfvR/CfROFiP6p+cbJUnn1v5boXw98a7Nugg+9tIzh1w/agh/4F/Uy0K33nOnPf/rF3hzgL2H1Fu+lZhplEhOUFwjSOkqUe/w/JDQ3kjGlusevBeTa/nlmVkxtkuUPtIu+lgYI18RApK8PCTMTsMvr0joDRQCQ09d90BO59OMi7vnbDv4NIGGvNhjUcECvfukWqvYRD+YLlyRVBordLw+6WB/8gOxp3/Z8/dk0Gr+DEOoxx0UH4HWQSt+h1ZCa25DKyHAiQo5QMHPy6mj0jh/MOXnDIlqsN7pPGb3GaIytK84boFVErJikMuUVndBXVrcHjDjzA8Dj3uvSxiDrk5tvLb9Zu4NXmUmGhAu9gnsSVL7eH5chFiH6KR+LvKLBxGunhLmN5D7Efro7ryTgJuH4+SmBve8kPCJm5T8lT+PlBM6YKeHv//zCPVypG1JhXLQbuO06pCSNCO6cmcblb7oPKEUX5K/31rtSMlOaYmxweZxq22q8TWir3C8VFyaqGJfR6ezcz46J5ibRPU32uYQnr5ZiSEIegmR0+sntUmnitrqN2SkcBIDnZtbUweAd4sEHPfdKWFkGcicTE2v57hXYGeyxsfjSw9mI6bNKv8HRIdoMP0+HorW4kIdF76abpuFzpqP4Hf3I1cDS9aejuLFUorao3MZ9Kbd9FvePuhaoKqmIlZItVAVDfU3hTvVHgsu9K90Kl8TDdn2AQ94m1hWnywUv21HergyGQ9w+9BICWT83Av0iUKhmP+e4eblKRgUlc05hI2AKqDiM+rWqxcFYkMc2uan2/bj9/AW49dc+HP0YOvn5Mm/ZiJZzyTDnHsfSvBXp3ANgJb3ZYqVjWnH9q1w7A2xDEX5XSB+f2mRwK5TGXjyUuK5A5aI7CDPv1dhEPNb6MYhihDUyq0sSrkrKHdph7r770EnoUPnQQDbUsLUGGbffdHiw1zGnk4vPg/NWq3Fv+tC7qZYcVb1lo7ekAuyjzrOVZs+9FnPeKxV11Xl2FhYqSuHFjdHOtVeCS+WVfErTydBAX2A7YlG8CD6MSHoEnhB/q5VXOArhPbZE3R4PIFeDBnlVOb8+wMsLFlDlrDMDG1mtWLZghSh+O0UokjMYP3lvQ5iQl8X+skbU4VBb7MQqc4M5r6oWKgRMsxAjVDDci0u1Gn01XTrecJZ2hq8ZydyDbBkzXQUj8lZvxXeQXZBF+3GKXOBqpryHFsLS1VZ71BdpEPtg7A8aalr6a4wuf2UNr2rNPowdo4xhn0nWUUzQi3is/gtnmQ0t7F5Th++ie3RbzWB1zRvuCQ1miynGHCrOG9zhXrvc84fgdl9moTZbaAeuZUTgRgOtJWuQQeM8bD5ZUlaYo4los73u38XPrTe/H52csivWDo80eequBwflm66NkWuxTbjLluOI7/+dYpxa8AxGJ5sttNqP/dVU9CLsmxX0SdKaE2MhtVLFoTZRI38zNRY86clHmyEjoh/BGkgVTakgYyuNlbFCcXPjyJ5301MyC8/ot784FAhD9DsToFMwJr5Tt9wEIC3lDDRaG2pBGB38fjMpz7hh7y0wOlPKuZPvOCedj0RN68wbpuWC8BCTxOIK0O/JXNpyna8WNqQJHSc4yFSxAwmD10BVQR3fxEUQ8V3GamEclv/pMUncCavFJHyJpOe5FgEItB6k3skoVhhXp3y7g8uigBmD+ASZlstt59i1t79KCt6k1g0ZrOC/r7V0wW93I3VSj0tFaiOOMxlmx5mrYcvnWiZ8JiYqqAvIJ1if8j2jQ8AIpljp/WSv5cabcVtR0TCTYPxG3ir7PodEVfFNs3w1agYBFGwQlhl5fOldd+Er9SQpBK/+AEPdTJhhvwuGBSQtegmD1axOzer0agqbxwR687c1ewQDhY0uC8//vS/ihEFywq6B93NaicfOA89hh4ZNTaCNc2nm85Lsw0n0J+r39e1z2AB3DMD0T3XHyJDEjmcRpKniH35ix1BuL+nhDVowC6IpQ+QFZ91zOAllIXAo21vnFrl9xfhVtmziC1oHbPfc0Fy0URCGa9A71u80GvAeBwR8iobrC0/Q5GwJYYp3BRUAYkCFXXZap836DRGp3XE7tUKioi04vHUs0XthNY1FgTm5AW6klyODAbu725m1kFkUgOXe/kn0VuGSDbv6/sdcsimL9h7ypusw5wQcSraxYrWNKHf2wN2uYEWOhTUc+SIZw4RXF9djiPU4x6vcf6idmxZRHjajv+j9Y1Ga9sB24RKgJOyN4kNNlp862f9f53IN1VUtHWqKV3rBYZEw9CSPK6f1JAkwM89REWGsdie4j+h29CtqvmNH6kF4c5WfNZSA6MrBkidPSWsEwY/4ODfjdhMj7VO6Ih9s/trkyaRZZv3aZQ9bL+WHYZ0Uph0ysq05kvRyjJT42wfMO79G3Q3k+svb04V4Od+IAaLWOyQWC5EgPCpHZz8xt9j3i8n+QF/hV8qeMtHH+tSby18L3D/guZp6/XLPaKJeC1xexivIT66nZl+naKQVaQZbrjV3ly7xTq4WTS+n1O1/EJNbU3NbHlteUuKpiRC4DgXjCBepJmM2qRDfMi186X2NA1S9IU/AU4fqXxWC/TLrADgzlD4zCLoDfh8hBcQAUr0cglrq7A/XRIFmgujJKy3O/XrSdjLNMcuGaUS5BL2OixNbovyvKoTdhhPwDctTqm77kiV9awj+6ckV4+Qwet0KRoXj72b2MxlEwFDp6n5dHfTYjgueodEbSxfZ3o6B0kIpet2uMlYDN8QEGLvIWFOCfuTxPqrguXBZz3dqV9FxF2mObadKIclE7Y7LI/tDfa+4ip1H6Avga/uj668bc/L6yD5JRdXjpIAcMNR+DjsrdRmyJ4ITOSyqq4/BNzBkDAZz0eLlP1N7+HhZL+WwI5/GpQM9ux4KZFwhhxXqMThIMXRg8+6xPg33lcLgrxkEuZjVn6nnw4kdd4XRhZRVrtpuHlPeDX8Fmuvz2BAz8mCM9baa60mO4aW/b9JgXgXGagOP2z1HItal6OEh1hcaXL12M2y7L9mabPZ1f4fN0aQeknewEhNpn1DkLCkJ2jadbXR6h1E3GPFw/5I7wAoQIWnPXbVMjJmy5tQFOwHiz11jQ9qXREQ9grqxEMWRU3AWueF9Cq2II2OGJuAvGMzymS226yrvNsINVbqB/hxKUVYfXPbhKghQ9J7WGfYQsHNy8MxKCqHYz6S29rYX4IaAW8gxEj+NehaJ4cokzSVb7OcdVgw5cWXxfASHXWyhBgAoaVJ2oAXRLwpmpSFtxeYlFzVE4PxUdhg2hh+WU28gDNnhgjlmjCH8/P7ifwguTv67Q8mWmg0SxoXmy8wYxV6albdl2U4tpLigMepjHMkCxnQwWC+U69a/vZfJNOg43G3TFdEuDZW0szOy41iUQ/btEyfjR/3LZVqSEnEt50NLf7XFKazTsPQB+jweeRZL477wK5AIEa7S5gTBmZhiFxRXRKLeDYe4mWRbS20pm/xYRNSOdL+be3LS79OmU6V749y4FJN1Xr9kgMEp0aURpDxfu/0wruLEXc8t8R7ezsCm6DyGCVjyV2lgRSaiOf18CRK5PICE/JxB5BrHwHFcH9L03h+2VmEuJRPoW2zaYC6obu2yEUFxsHrsgfZdmFQVNARvcLqzqpSNTqBQt1mt8sTVzR7PVl2cVCi4Uiiot6zEnGYIjudPqDNUNHt8df51feG0lA/Eo4RLoBEkUzC+mQo65gDxLuAz8w0vAJu4QH6kek4n1xX50JHic4z/CRA35jn0JmeoMnjNDRbxDWUxvRnHkTyvzMYKI8fYdgUl4OMO3bPhm1VT+IS+2+HRztQ4UJvxvVgCEC/Jnp47Lv+7zqwsGSEzGevMWB7quwjyFXvU5Zt7dtkcLmSZkN5vyl+9mWNiBntnIP/5q0M/Yyo09NTaTEIlUNQCP2prhGWFgvf6bAZvqPMWkEO3VodoTlbcCNRIQ/xF+CdjfNvO2UC6yizqtBH2W3PTlScMPrYqWSLJ4O9l0y+hHOiDQRnus8tl1TwPvL+6kB39chQQRr5tvDL9yrsP91G/TI4jRy8tNEn5hrfTKnxiRClEx0tvc+6pADrjNAXlx3HVj8+3xX5zYR5b1ryzrLn1pbO83HbNQ0gIwmWByIjF7dkupH3YTY/ROOb+BtLCsJEn+G3kQo+4+Pel2hrZxNu3Z1SNAHiFeokQFYR4c46zgYqT//UTObbqHoJ9E58Ecdbvpx7avfnJlEcMQAIA++wnhf895DoBCJ/3/DUvrp9opcWLGgYWEwFYOIhxkG/PiYibFZMGKMxAeZ4dEalL2XdvM5AgppQpyDC7D0yWdusRhhBhcUEiPnmmB2ZShBmAiwdzCkStB1WtRgVEGKPF0M+vY6D4Sd+HBwyo+MQRFodRlaPQ5Hi/Vg0oohcQwSibMR3tApe9tjL5MCcBzfuvLggHUzw3VAmS6kM2bZuL0/VNKqML75am3eVXq0ZllmwYpk5GBzKquCZizL1CvlyjBdNsXgqdYZV5LFgSeQSrZuTK/o0ZyoUKVsQ1fdeBQ/L3KbL9+QikDsxjTCV1xAzMBGgw0azu4jYhl6l/KwzKmGeijySIrOK1ZTInW49sWLrF8pOWM7G6mB0FyISR4E4OI4WBZGLYHVw5uDhxjpiHcfYBcsCe/3H1WNrlrxwgPioftXZaCw2BgFc+MqZTFjicMNGcmPGslDoc3ECQDDDAXMZdMQ4TGPGrARjzYzRbIMIB9syqGxYwsACAA==";function _u({parent:i,mat:e,matNoi:t}){let n=new Ye;i.add(n);let s=(a,c,l=0,u=0,f=0)=>{let h=new ot(a,c);return h.position.set(l,u,f),h.castShadow=h.receiveShadow=!0,n.add(h),h},r=(a,c=56)=>new Vn(a.map(l=>new Me(l[0],l[1])),c),o=(a,c,l,u=20)=>s(new Wt(new zt(a.map(f=>new J(...f))),u,c,8),l);s(r([[0,.055],[.13,.06],[.215,.1],[.248,.165],[.225,.235],[.195,.265],[.2,.285],[.25,.318],[.246,.334],[.212,.33],[.195,.29],[0,.29]]),e);for(let[a,c]of[[.218,.102],[.232,.222],[.197,.27],[.249,.326]])s(new dt(a,.009,8,56),t,0,c,0).rotation.x=Math.PI/2;for(let a=0;a<24;a++){let c=a/24*6.2832;s(new st(.02,8,6),t,Math.cos(c)*.2,.09,Math.sin(c)*.2).scale.set(.8,1.5,.8)}for(let a of[-1,1]){let c=s(new dt(.048,.007,8,28),t,0,.165,a*.249);for(let[l,u,f,h]of[[.062,.008,0,.024],[.046,.008,0,.004],[.064,.008,0,-.018],[.008,.066,0,0]])s(new nn(l,u,.008),t,f,.165+h,a*.25);for(let l of[-1,1])o([[l*.065,.165,a*.238],[l*.11,.195,a*.222],[l*.15,.175,a*.198],[l*.13,.145,a*.208],[l*.105,.162,a*.222]],.007,t,24)}for(let a of[-1,1])o([[a*.2,.27,0],[a*.3,.3,0],[a*.325,.385,0],[a*.275,.415,0],[a*.25,.375,0],[a*.275,.355,0]],.019,e,32),o([[a*.23,.17,0],[a*.305,.215,0],[a*.3,.3,0]],.015,e),s(new st(.028,10,8),t,a*.296,.302,0);for(let a=0;a<3;a++){let c=a*6.2832/3+Math.PI/2,l=Math.cos(c),u=Math.sin(c);o([[l*.17,.12,u*.17],[l*.225,.07,u*.225],[l*.19,.012,u*.19]],.03,e),s(new st(.042,10,8),t,l*.21,.098,u*.21),s(new st(.036,10,8),e,l*.19,.022,u*.19).scale.y=.6}return n}function jp(i){let e=7,t=()=>(e=e*16807%2147483647)/2147483647;function n(U,R,O){let D=document.createElement("canvas");D.width=U,D.height=R,O(D.getContext("2d"),U,R);let I=new rn(D);return I.colorSpace=Rt,I.anisotropy=8,I}function s(U,R){return n(512,512,(O,D,I)=>{O.fillStyle=U,O.fillRect(0,0,D,I);for(let y=0;y<260;y++){let b=t()*I,L=2+t()*9,W=.004+t()*.012,G=t()*6;O.strokeStyle=t()<.7?R:"rgba(190,110,60,.14)",O.lineWidth=.5+t()*2.2,O.beginPath();for(let V=0;V<=D;V+=8)O.lineTo(V,b+Math.sin(V*W+G)*L);O.stroke()}})}let r=s("#4a1c0e","rgba(20,4,0,.45)"),o=new Pt({map:r,roughness:.38,clearcoat:.6,clearcoatRoughness:.25}),a=new Pt({color:7211784,roughness:.32,clearcoat:.8,clearcoatRoughness:.2}),c=new Et({color:14724424,metalness:1,roughness:.3}),l=new Et({color:9067044,metalness:.95,roughness:.34}),u=(U,R=.6,O={})=>new Et(Object.assign({color:U,roughness:R},O)),f=new Pt({color:15855592,roughness:.12,clearcoat:1});function h(U,R,O=0,D=0,I=0,y=i){let b=new ot(U,R);return b.position.set(O,D,I),b.castShadow=b.receiveShadow=!0,y.add(b),b}let d=(U,R,O,D=.02)=>new fo(U,R,O,3,Math.min(D,U/2.1,R/2.1,O/2.1)),p=(U,R=48)=>new Vn(U.map(O=>new Me(O[0],O[1])),R),_=U=>new st(U,24,18),m=(U,R,O,D=24)=>new Ft(U,R,O,D),g=(U,R,O,D,I,y,b)=>{let L=h(new dt(U,R,10,48),O,D,I,y,b);return L.rotation.x=Math.PI/2,L},A=(U=0,R=0,O=0)=>{let D=new Ye;return D.position.set(U,R,O),i.add(D),D};function F(U,R,O,D=.1){let I=A();h(d(U,R,.09),c,0,0,0,I);let y=h(new Bt(U-.07,R-.07),new Et({map:O,roughness:.55,metalness:.15,emissive:16777215,emissiveMap:O,emissiveIntensity:D,envMapIntensity:.4}),0,0,.047,I);return y.castShadow=!1,I}function P(){let U=A(0,3.6,-1.17);h(d(3.12,.96,.07,.03),c,0,0,-.04,U),U.add(_n(3.04,.88,(D,I,y,b)=>{Gn(D,0,0,I,y,y*.19),D.strokeStyle=xn(200),D.lineWidth=5,D.strokeRect(y*.23,y*.23,I-y*.46,y*.54),["\u5149","\u6D41","\u5FB7"].forEach((L,W)=>Qn(D,L,I/2+(W-1)*y*.66,y*.51,y*.49));for(let L of[-1,1]){let W=I/2+L*y*1.3;bi(D,W,y/2,y*.12),lr(D,W,y*.34,y*.09,L,y*.035,200,1.5),lr(D,W,y*.66,y*.09,-L,y*.035,200,-1.5)}},{depth:.085}));let R=_n(2.2,.55,(D,I,y)=>{let b=I/2,L=y*.62,W=y*.25;for(let G=-6;G<=6;G++){let V=-Math.PI/2+G*.29;mo(D,b+Math.cos(V)*W*.9,L+Math.sin(V)*W*.9,V,y*(G%2?.24:.34),y*.05,200)}D.fillStyle=xn(230),D.beginPath(),D.arc(b,L,W,0,7),D.fill(),lr(D,b,L,W*.72,1,W*.16,110);for(let G of[-1,1])Ln(D,b+G*W*1.3,y*.8,b+G*I*.47,y*.88,y*.11,5),lr(D,b+G*W*1.9,y*.6,y*.17,G,y*.07,220,2)},{cut:(D,I,y)=>{D.moveTo(0,y),D.quadraticCurveTo(I*.28,y*.55,I*.38,y*.2),D.quadraticCurveTo(I/2,-y*.2,I*.62,y*.2),D.quadraticCurveTo(I*.72,y*.55,I,y)},depth:.07});R.position.set(0,4.34,-1.17),i.add(R),[["\u7956\u529F\u5B97\u5FB7\u5343\u5E74\u76DB",1.93],["\u5B50\u5B5D\u5B6B\u8CE2\u842C\u4EE3\u69AE",-1.93]].forEach(([D,I])=>{let y=A(I,2.45,-1.02);h(d(.56,3.1,.07,.03),c,0,0,-.04,y),y.add(_n(.5,3.04,(b,L,W)=>{Gn(b,0,0,L,W,L*.17),[...D].forEach((G,V)=>{let S=W*.1+V*W*.8/6;Qn(b,G,L/2,S,L*.52)})},{depth:.07}))});let O=_n(3.3,1,(D,I,y,b)=>{D.strokeStyle=xn(230),D.lineWidth=12,D.strokeRect(4,4,I-8,y*.1),_0(D,8,y*.165,I-8,y*.165,y*.025),Ln(D,20,y*.31,I-20,y*.31,y*.09,14),bi(D,I/2,y*.37,y*.15);for(let L of[-1,1]){let W=I/2+L*I*.445;Ln(D,W,y*.36,W,y*.96,y*.085,4),bi(D,W,y*.37,y*.1),Ln(D,W-L*I*.04,y*.45,I/2+L*I*.14,y*.36,y*.05,8)}},{depth:.06,cut:(D,I,y)=>{D.moveTo(0,0),D.lineTo(I,0),D.lineTo(I,y),D.lineTo(I*.9,y),D.bezierCurveTo(I*.91,y*.55,I*.8,y*.6,I*.72,y*.44),D.bezierCurveTo(I*.66,y*.58,I*.56,y*.38,I*.5,y*.56),D.bezierCurveTo(I*.44,y*.38,I*.34,y*.58,I*.28,y*.44),D.bezierCurveTo(I*.2,y*.6,I*.09,y*.55,I*.1,y),D.lineTo(0,y),D.closePath()}});O.position.set(0,2.5,-1.07),i.add(O)}function w(U,R,O,D,I){h(d(U,.11,R,.03),o,0,O-.055,I),h(d(U-.06,.03,.03),c,0,O-.115,I+R/2-.02);let y=U-.3,b=_n(y,.4,(W,G,V)=>{Gn(W,0,0,G,V,V*.2);for(let S of[-1,1])Ln(W,G/2+S*V*.45,V/2,G/2+S*(G/2-V*.4),V/2,V*.14,6);W.fillStyle="#000",W.beginPath(),W.arc(G/2,V/2,V*.34,0,7),W.fill(),W.strokeStyle=xn(230),W.lineWidth=V*.04,W.stroke(),W.fillStyle=xn(255),W.font=V*.46+"px Tho, serif",W.textAlign="center",W.textBaseline="middle",W.fillText("\u58FD",G/2,V/2)},{depth:.045});b.position.set(0,O-.33,I+R/2-.09),i.add(b);let L=O-.1-D;for(let W of[-1,1])for(let G of[-1,1]){let V=W*(U/2-.14),S=I+G*(R/2-.13);h(d(.17,L,.17,.05),o,V,D+L/2,S);for(let N of[O-.56,D+.3])h(d(.2,.05,.2,.02),c,V,N,S);h(d(.26,.13,.26,.06),c,V,D+.065,S)}}w(3.9,1.5,0,-1.9,-.45),w(3,.95,-.82,-1.9,.9),P();function x(U,R,O,D){let I=new Mn;return I.moveTo(0,0),I.quadraticCurveTo(R,U*.45,0,U),I.quadraticCurveTo(-R,U*.45,0,0),h(new er(I,12),O,0,0,0,D)}let C=n(512,512,(U,R,O)=>{U.fillStyle="#c8913c",U.fillRect(0,0,R,O);for(let D=0;D<1400;D++)U.fillStyle=t()<.5?"rgba(90,50,10,.07)":"rgba(255,225,150,.06)",U.beginPath(),U.arc(t()*R,t()*O,1+t()*7,0,7),U.fill()}),X=n(1024,256,(U,R,O)=>{U.fillStyle="#666",U.fillRect(0,0,R,O),U.lineCap="round";for(let D of[O*.18,O*.82])_0(U,0,D,R,D,7);for(let D=0;D<6;D++){let I=(D+.5)*(R/6);bi(U,I,O/2,O*.2),lr(U,I+R/12,O/2,O*.16,D%2?1:-1,12,220)}});X.colorSpace=Si,X.wrapS=Fn;let B=new Pt({map:C,metalness:1,roughness:.24,clearcoat:.5,clearcoatRoughness:.15,envMapIntensity:1.7}),$=B.clone();$.bumpMap=X,$.bumpScale=6;let te=(U,R,O,D,I,y=40)=>{let b=new zt(U.map(S=>new J(...S))),L=new Wt(b,y,1,14),W=L.attributes.position,G=new J,V=new J;for(let S=0;S<=y;S++){b.getPointAt(S/y,V);let N=R+(O-R)*(S/y);for(let v=0;v<=14;v++){let M=S*15+v;G.fromBufferAttribute(W,M).sub(V).multiplyScalar(N).add(V),W.setXYZ(M,G.x,G.y,G.z)}}return h(L,D,0,0,0,I)};{let U=A(0,0,-.45);h(d(.62,.06,.4),o,0,.03,0,U),h(d(.54,.05,.34),c,0,.085,0,U);for(let R=0;R<3;R++){let O=R*Math.PI*2/3+Math.PI/2,D=Math.cos(O),I=Math.sin(O);te([[D*.15,.36,I*.15],[D*.22,.27,I*.22],[D*.17,.17,I*.17],[D*.21,.12,I*.21]],.055,.028,B,U,20),h(_(.045),B,D*.19,.3,I*.19,U)}h(p([[0,.26],[.15,.27],[.25,.34],[.29,.44],[.26,.53],[.2,.58],[.2,.62],[.255,.65],[.26,.68],[.22,.69]],96),$,0,0,0,U);for(let R of[.34,.58,.66])g(R===.34?.25:R===.58?.205:.262,.012,c,0,R,0,U);h(p([[.23,.68],[.2,.74],[.13,.81],[.06,.85],[.06,.88],[0,.88]],96),$,0,0,0,U);for(let R of[-1,1])te([[R*.24,.54,0],[R*.37,.6,0],[R*.39,.73,0],[R*.3,.79,0],[R*.26,.69,0]],.036,.022,B,U),h(_(.03),B,R*.39,.73,0,U);h(_(.065),B,0,.93,-.01,U).scale.set(1,.85,1.25),h(_(.048),B,0,1,.07,U),h(_(.026),B,0,.985,.115,U);for(let R of[-1,1])h(new cn(.016,.05,10),B,R*.03,1.052,.06,U).rotation.z=-R*.5,te([[R*.04,.93,.05],[R*.05,.875,.09]],.022,.018,B,U,8);te([[0,.94,-.08],[0,1.02,-.13],[0,1.08,-.08]],.028,.008,B,U,16)}for(let U of[-1,1]){let R=A(U*.82,0,-.3);R.scale.set(U<0?1:-1,1,1),h(d(.42,.05,.28),o,0,.025,0,R),h(new st(.15,40,20,0,Math.PI*2,0,Math.PI/2),$,-.01,.07,0,R).scale.set(1.15,.6,.85),g(.15,.014,B,-.01,.07,0,R).scale.set(1.15,.85,1),te([[.13,.085,0],[.2,.1,0],[.235,.15,0]],.032,.026,B,R,12),h(_(.035),B,.245,.16,0,R).scale.set(1.3,.9,1);for(let[O,D]of[[.1,.11],[-.1,.11],[.1,-.11],[-.1,-.11]])h(_(.035),B,O,.07,D,R).scale.y=.6;for(let O of[-.045,.045]){te([[.02,.15,O],[-.035,.37,O],[0,.6,O]],.015,.022,B,R,16);for(let D of[-.04,0,.04])te([[.02,.165,O],[.085,.15,O+D]],.01,.004,B,R,6)}h(_(.13),$,-.03,.66,0,R).scale.set(1.25,.82,.8);for(let O of[-1,1])for(let D=0;D<6;D++){let I=x(.3-D*.018,.05,B,R);I.position.set(.03-D*.012,.73-D*.028,O*(.095+D*.004)),I.rotation.z=1.85+D*.1,I.rotation.y=O*.12}for(let O=-2;O<=2;O++)te([[-.14,.66,O*.02],[-.27,.62,O*.04],[-.34,.5+Math.abs(O)*.02,O*.055]],.022,.004,B,R,16);te([[.06,.69,0],[.18,.8,0],[.11,.93,0],[.07,1.05,0],[.12,1.13,0]],.052,.022,B,R,48),h(_(.037),B,.13,1.14,0,R).scale.x=1.3,te([[.16,1.138,0],[.3,1.1,0]],.017,.003,B,R,10);for(let O of[-.028,.028])h(_(.008),u(1707269,.2),.145,1.15,O,R);te([[.11,1.175,0],[.06,1.2,0],[.01,1.18,0]],.009,.003,B,R,10);for(let O=0;O<5;O++){let D=new Ye;D.position.set(.3,1.09,0),D.rotation.y=O*1.26,R.add(D),x(.085,.035,B,D).rotation.x=.5}h(_(.018),c,.3,1.11,0,R)}for(let U of[-1.5,1.5]){let R=A(U,0,-.66);h(p([[0,0],[.13,0],[.135,.04],[.085,.08],[.082,.5],[.115,.58],[.12,.6],[.095,.6],[.075,.52]],64),$,0,0,0,R);for(let O of[.09,.3,.48])g(.087,.009,c,0,O,0,R);for(let O=0;O<9;O++){let D=O*2.4,I=.015+O%3*.018;h(m(.005,.005,.45,6),u(9198124,.9),Math.cos(D)*I,.68,Math.sin(D)*I,R).rotation.set(Math.sin(D)*I*1.4,0,-Math.cos(D)*I*1.4)}}let j=new J(0,0,.02);{let U=A(j.x,0,j.z);_u({parent:U,mat:$,matNoi:B}),h(m(.2,.2,.02,48),u(9274745,1),0,.29,0,U)}let ee=[],oe=n(64,128,U=>{let R=U.createRadialGradient(32,86,2,32,76,52);R.addColorStop(0,"rgba(255,255,230,1)"),R.addColorStop(.3,"rgba(255,200,80,.95)"),R.addColorStop(.65,"rgba(255,110,20,.45)"),R.addColorStop(1,"rgba(255,80,0,0)"),U.fillStyle=R,U.beginPath(),U.moveTo(32,4),U.bezierCurveTo(44,46,62,70,56,96),U.bezierCurveTo(48,128,16,128,8,96),U.bezierCurveTo(2,70,20,46,32,4),U.fill()});for(let U of[-1.2,1.2]){let R=A(U,0,-.18);h(p([[0,0],[.18,0],[.185,.03],[.15,.06],[.16,.09],[.07,.14],[.035,.22],[.055,.27],[.095,.33],[.09,.38],[.04,.44],[.03,.52],[.05,.56],[.03,.6],[.035,.66],[.13,.71],[.135,.735],[.11,.735],[0,.72]],80),B,0,0,0,R);for(let[I,y]of[[.165,.05],[.095,.355],[.133,.728]])g(I,.01,c,0,y,0,R);h(m(.056,.06,.46,32),u(11735564,.35,{emissive:2753024}),0,.96,0,R),h(m(.004,.004,.04,6),u(2236962,1),0,1.21,0,R);let O=new yi(new si({map:oe,blending:cs,depthWrite:!1,color:16763024}));O.center.set(.5,.15),O.position.set(0,1.21,0),O.scale.set(.1,.22,1),R.add(O);let D=new vi(16752704,1.6,5,1.8);D.position.set(0,1.35,.2),R.add(D),ee.push({f:O,l:D,p:U})}let se={},re=(U,R)=>{let O=new Ye;R(O),O.visible=!1,i.add(O),se[U]={g:O,t:0}},he=u(3107626,.55,{side:pt});re("hoa",U=>{h(p([[0,0],[.11,0],[.16,.12],[.17,.24],[.07,.4],[.065,.5],[.11,.55],[.085,.55],[0,.5]]),f,-1.66,0,-.1,U);let D=u(15899572,.5,{side:pt}),I=u(16773870,.5,{side:pt});[[0,1.3,0],[-.22,1.08,.06],[.2,1.12,.03],[-.06,.96,.17],[.14,.9,.16]].forEach(([y,b,L],W)=>{h(new Wt(new Ss(new J(-1.66,.45,-.1),new J(-1.66+y*.2,.8,-.1+L*.3),new J(-1.66+y,b,-.1+L)),16,.011,6),he,0,0,0,U);let G=new Ye;G.position.set(-1.66+y,b,-.1+L),G.rotation.x=.35,U.add(G);for(let V=0;V<2;V++)for(let S=0;S<8;S++){let N=new Ye;N.rotation.y=S/8*Math.PI*2+V*.4,G.add(N);let v=x(.15-V*.03,.07,W%3===2?I:D,N);v.rotation.x=1.05-V*.6}h(_(.028),u(15254842,.6),0,.02,0,G)});for(let y=0;y<6;y++){let b=new Ye;b.position.set(-1.66,.55,-.1),b.rotation.y=y*1.1,U.add(b),x(.36,.13,he,b).rotation.x=.9+y%2*.35}});function K(U,R,O,D,I){h(p([[0,0],[D*.5,0],[D*.3,.05],[D*.25,.13],[D,.17],[D*1.05,.2],[D*.95,.2],[0,.18]]),l,U,R,O,I)}re("qua",U=>{K(1.64,0,-.1,.3,U),h(_(.15),u(11122746,.55),1.64,.34,-.1-.04,U);for(let D=0;D<5;D++){let I=new Ss(new J(-.2,.08,0),new J(0,-.05,0),new J(.2,.1,0)),y=h(new Wt(I,16,.036,10),u(14267946,.45),1.64+(D-2)*.012,.23,-.1+.08+D*.04,U);y.rotation.y=(D-2)*.09}[[-.17,.27,.07,15235343],[.18,.27,.06,15235343],[.1,.42,.03,12788250],[-.11,.42,.02,14239772]].forEach(([D,I,y,b])=>h(_(.08),u(b,.45),1.64+D,I,-.1+y,U))}),re("tra",U=>{h(d(.62,.035,.24),a,-.62,.018,.14,U);for(let R of[-1,0,1]){let O=-.62+R*.19;h(p([[0,0],[.04,0],[.07,.1],[.062,.1],[.038,.015],[0,.015]]),f,O,.035,.14,U),h(m(.058,.058,.004),u(R?9071134:12572902,.05),O,.115,.14,U)}}),re("ruou",U=>{h(p([[0,0],[.09,0],[.13,.08],[.13,.18],[.04,.31],[.033,.42],[.05,.45],[0,.45]]),f,.95,0,.1,U),g(.128,.008,c,.95,.13,.1,U),h(_(.038),a,.95,.47,.1,U),h(d(.5,.035,.2),a,.52,.018,.17,U);for(let R of[-1,0,1])h(p([[0,0],[.028,0],[.05,.075],[.043,.075],[.025,.012],[0,.012]]),f,.52+R*.15,.035,.17,U)});let Z=-.82;re("banh",U=>{let R=u(3495711,.7),O=u(14272906,.8);[[0,0],[0,.13]].forEach(([,D],I)=>{let y=new Ye;y.position.set(-1.1,Z+.065+D,.82),y.rotation.y=I*.3,U.add(y),h(d(.38,.125,.38,.025),R,0,0,0,y);for(let b of[-.09,.09])h(d(.014,.135,.39),O,b,0,0,y),h(d(.39,.135,.014),O,0,0,b,y)}),K(-.62,Z,1.14,.17,U),[[0,.24,0],[-.07,.23,.04],[.07,.23,.04],[0,.23,-.07],[0,.31,0]].forEach(([D,I,y],b)=>h(m(.055,.06,.055),u(b%2?13212245:14200938,.65),-.62+D,Z+I,1.14+y,U))}),re("co",U=>{h(m(.6,.57,.035,64),l,.05,Z+.018,.88,U),g(.59,.016,c,.05,Z+.04,.88,U);let R=(O,D,I,y)=>{h(p([[0,0],[I*.6,0],[I,.05],[I*.93,.055],[I*.55,.018],[0,.018]]),f,O,Z+.035,D,U),y(O,Z+.06,D)};R(-.2,.74,.21,(O,D,I)=>{let y=h(_(.14),u(12595228,.75),O,D-.01,I,U);y.scale.y=.62;for(let b=0;b<90;b++){let L=t()*6.28,W=Math.sqrt(t())*.13;h(_(.011),u(13910826,.6),O+Math.cos(L)*W,D-.01+.087*Math.sqrt(Math.max(0,1-(W/.14)**2)),I+Math.sin(L)*W,U).castShadow=!1}}),R(.26,.86,.27,(O,D,I)=>{let y=new Pt({color:13208108,roughness:.42,clearcoat:.5}),b=(L,W,G,V,S,N,v)=>{let M=h(_(L),y,O+S,D+N,I+v,U);return M.scale.set(W,G,V),M};b(.12,1.3,.8,.95,.02,.08,0),b(.06,1,.9,.9,.16,.1,0);for(let L of[-1,1])b(.075,1.35,.6,.3,.03,.13,L*.1).rotation.z=.45;h(new Wt(new zt([new J(O-.08,D+.1,I),new J(O-.155,D+.16,I),new J(O-.165,D+.215,I)]),14,.028,10),y,0,0,0,U),b(.034,1.15,1,.85,-.172,.222,0),h(new cn(.01,.035,8),y,O-.218,D+.216,I,U).rotation.z=Math.PI/2+.15,h(_(.022),u(10292504,.7),O-.232,D+.206,I,U),h(_(.016),u(10295826,.7),O-.17,D+.257,I,U).scale.set(1.5,.8,.4)}),R(-.28,1.08,.13,(O,D,I)=>{for(let y=0;y<6;y++)h(m(.028,.028,.1),u(13209469,.6),O+(y%3-1)*.06,D+(y>2?.045:0),I,U).rotation.x=Math.PI/2}),R(.18,1.14,.12,(O,D,I)=>{h(_(.075),u(7311156,.7),O,D-.01,I,U).scale.y=.5})}),re("trau",U=>{K(.98,Z,1.16,.2,U);for(let R=0;R<7;R++){let O=new Ye;O.position.set(.96,Z+.205+R*.004,1.16),O.rotation.y=R*.9,U.add(O),x(.18,.11,u(4160812,.5,{side:pt}),O).rotation.x=Math.PI/2-.08}for(let[R,O]of[[0,0],[.07,.04],[-.04,.07]])h(_(.038),u(7114543,.4),.98+R,Z+.27,1.14+O,U).scale.y=1.35}),re("ma",U=>{let R=u(15318335,.75);for(let O=0;O<9;O++){let D=h(d(.3,.018,.22,.004),R,1.24+(t()-.5)*.02,Z+.01+O*.02,.74,U);D.rotation.y=(t()-.5)*.15}h(d(.11,.004,.11),u(11735564,.5),1.24,Z+.19,.74,U)});for(let U in se)se[U].g.visible=!0;return h(d(2.3,.84,.5),o,0,.42,-.98),h(d(2.32,.03,.52),c,0,.83,-.98),{flames:ee}}function Qp({parent:i,mesh:e,vang:t,x:n,y:s,z:r,s:o=.092}){let a=new Ye;a.position.set(n,s,r),a.scale.setScalar(o),i.add(a);let c=(K,Z,U=0,R=0,O=0)=>e(K,Z,U,R,O,a),l=t.clone();l.vertexColors=!0,l.metalness=.82,l.roughness=.38,l.emissiveIntensity=.7,l.side=Wn;let u=t.clone();u.color.setHex(14459958),u.roughness=.42;let f=t.clone();f.color.setHex(15380800),f.roughness=.5;let h=t.clone();h.color.setHex(16507808),h.roughness=.2;let d=t.clone();d.color.setHex(3810308),d.roughness=.12,d.emissive=new Xe(0);let p=t.clone();p.color.setHex(9067538),p.roughness=.2;let _=t.clone(),m=(K,Z)=>Math.exp(-((K/Z)**2)),g=(K,Z,U,R,O,D)=>m(K-U,O)*m(Z-R,D),A=(K,Z,U)=>{let R=Math.min(1,Math.max(0,(U-K)/(Z-K)));return R*R*(3-2*R)},F=(K,Z)=>{if(Z<=K[0][0])return K[0][1];for(let U=1;U<K.length;U++)if(Z<=K[U][0]){let[R,O]=K[U-1],[D,I]=K[U],y=K[Math.max(0,U-2)][1],b=K[Math.min(K.length-1,U+1)][1],L=(Z-R)/(D-R);return .5*(2*O+(I-y)*L+(2*y-5*O+4*I-b)*L*L+(3*O-y-3*I+b)*L*L*L)}return K[K.length-1][1]},P=[[-1.2,.03],[-1.13,.3],[-1,.47],[-.82,.63],[-.6,.79],[-.32,.9],[-.05,.96],[.2,.93],[.45,.95],[.72,.94],[.95,.8],[1.1,.52],[1.2,.02]],w=[[-1.2,.3],[-1.13,.6],[-1,.74],[-.82,.8],[-.6,.85],[-.3,.9],[0,.89],[.25,.95],[.5,.97],[.75,.9],[.95,.72],[1.1,.45],[1.2,.05]],T=[[-1.2,.02],[-.9,.2],[-.6,.45],[-.2,.82],[.2,1.05],[.6,1.08],[.95,.85],[1.2,.05]],x=K=>-.615-.3*K*K+.012*Math.cos(K*20)*m(K,.12);function C(K,Z){let U=Math.abs(K),R=0;R+=.11*g(U,Z,.38,.33,.27,.085),R+=.035*g(K,Z,0,.36,.11,.1),R-=.018*g(U,Z,.072,.38,.024,.09),R+=.045*g(U,Z,.34,.66,.26,.19);for(let[L,W]of[[.6,.009],[.74,.007]])R-=W*m(Z-L-.02*Math.cos(K*7),.022)*m(K,.45);R-=.2*g(U,Z,.38,.13,.19,.125),R+=.016*g(U,Z,.37,-.05,.18,.05),R-=.04*g(U,Z,.88,.42,.15,.25),R+=.16*g(U,Z,.63,-.1,.15,.11),R-=.11*g(U,Z,.58,-.5,.15,.17);let O=A(.36,-.29,Z)*A(-.43,-.31,Z);R+=O*(.27+.02*m(Z-0,.1))*m(K,.075+.055*A(.2,-.3,Z)),R+=.1*g(K,Z,0,-.27,.095,.075),R+=.14*g(U,Z,.14,-.32,.065,.062),R-=.05*m(Math.hypot(U-.14,(Z+.32)*1.1)-.095,.018)*A(.12,.17,U),R-=.05*g(U,Z,.085,-.395,.045,.02);let D=Math.min(1,Math.max(0,(-.3-Z)/.42));Z<-.26&&Z>-.8&&(R+=(-.1*m(U-(.23+.27*Math.pow(D,.8)),.032)+.055*m(U-(.32+.27*Math.pow(D,.8)),.055))*m(Z+.52,.22)),R+=.02*g(U,Z,.055,-.49,.022,.06)-.022*g(K,Z,0,-.49,.028,.065),R+=.06*g(K,Z,0,-.63,.34,.16);let I=x(K),y=A(.34,.2,U),b=I+.066-.018*m(K,.06)+.01*m(U-.09,.06)-.2*K*K;return R+=.11*y*A(b+.012,b-.008,Z)*A(I-.004,I+.025,Z),R+=.135*A(.31,.1,U)*m(Z-(I-.068),.046),R-=.085*A(.34,.26,U)*m(Z-I,.014),R-=.035*g(K,Z,0,-.775,.2,.038),R-=.03*g(U,Z,.33,I,.035,.035),R+=.085*g(K,Z,0,-.93,.25,.11),R}let X=(K,Z)=>{let U=Math.max(.03,F(P,Z)),R=Math.min(.985,Math.abs(K)/U),O=Math.pow(R,1/.86),D=Math.sqrt(1-O*O);return F(w,Z)*Math.pow(D,.82)+C(K,Z)*A(.2,.7,D)};{let K=He?150:240,Z=He?170:260,U=[],R=[],O=[];for(let I=0;I<=Z;I++){let y=I/Z*2-1,b=-.1+(y<0?1.1:1.3)*(.6*y+.4*y*y*y),L=Math.max(.001,F(P,b)),W=F(w,b),G=F(T,b);for(let V=0;V<=K;V++){let S=V/K*2-1,N=Math.PI*(.38*S+.62*S*S*S),v=Math.sin(N),M=Math.cos(N),E=L*Math.sign(v)*Math.pow(Math.abs(v),.86),H=A(.2,.7,M),q=(M>=0?W:-G)*Math.pow(Math.abs(M),.82)+(H>0?C(E,b)*H:0);U.push(E,b,q);let ae=Math.abs(E),ne=x(E),ue=1,le=0;H>.3&&(ue-=.16*g(ae,b,.63,-.33,.17,.1)+.3*g(ae,b,.38,.2,.17,.06)+.5*m(b-ne,.012)*A(.34,.26,ae)+.55*g(ae,b,.085,-.398,.04,.018),ue-=.16*m(Math.hypot(ae-.14,(b+.32)*1.1)-.095,.016)*A(.12,.17,ae)+.14*m(b+.775,.028)*m(E,.18),b<-.28&&b>-.8&&(ue-=.45*m(ae-(.23+.27*Math.pow(Math.min(1,Math.max(0,(-.3-b)/.42)),.8)),.032)*m(b+.52,.2)),le=A(.3,.2,ae)*A(ne-.11,ne-.085,b)*A(ne+.075,ne+.045,b)),R.push(ue*(1-.08*le),ue*(1-.27*le),ue*(1-.34*le))}}for(let I=0;I<Z;I++)for(let y=0;y<K;y++){let b=I*(K+1)+y,L=b+K+1;O.push(b,b+1,L,L,b+1,L+1)}let D=new ft;D.setAttribute("position",new We(U,3)),D.setAttribute("color",new We(R,3)),D.setIndex(O),D.computeVertexNormals(),c(D,l)}let B=(K,Z,U,R=20,O=D=>Math.pow(1-D,.75)*A(-.15,.12,D)+.04)=>{let D=new zt(K.map(G=>new J(...G))),I=He?4:6;He&&(R=Math.max(6,Math.round(R*.55)));let y=new Wt(D,R,1,I),b=y.attributes.position,L=new J,W=new J;for(let G=0;G<=R;G++){D.getPointAt(G/R,W);let V=Z*O(G/R);for(let S=0;S<=I;S++){let N=G*(I+1)+S;L.fromBufferAttribute(b,N).sub(W).multiplyScalar(V).add(W),b.setXYZ(N,L.x,L.y,L.z)}}return y.computeVertexNormals(),c(y,U)},$=7,te=()=>($=$*16807%2147483647)/2147483647-.5;for(let K of[-1,1]){let Z=K*.375,U=.13,R=.215,O=.19,D=X(Z,U)-R+.082,I=(G,V,S=0)=>D+Math.sqrt(Math.max(0,(R+S)**2-G*G-V*V)),y=G=>.16*G*K,b=G=>.078*Math.pow(Math.max(0,1-(G/O)**2),.8)+y(G),L=G=>-.044*Math.max(0,1-(G/O)**2)+y(G);c(new st(R,40,30),h,Z,U,D);let W=(G,V,S,N,v)=>{let M=c(new st(R+V,32,8,0,Math.PI*2,0,Math.asin(G/(R+V))),S,Z,U,D);M.rotation.x=Math.PI/2-Math.asin(v/R),M.rotation.z=-Math.asin(N/R)};W(.08,.0025,p,-K*.006,.006),W(.042,.0045,d,-K*.006,.006),c(new st(.012,10,8),h,Z+.016,U+.028,I(.022,.022,.005));for(let[G,V,S]of[[b,1,.1],[L,-1,.078]]){let M=[],E=[],H=[];for(let ne=0;ne<=7;ne++)for(let ue=0;ue<=36;ue++){let le=-O*1.12+ue/36*O*2.24,Se=ne/7,Q=G(le)+V*S*Se,be=I(le,Q,.018),Te=be*(1-A(.35,1,Se))+(X(Z+le,U+Q)+.006)*A(.35,1,Se);M.push(Z+le,U+Q,Te);let ze=1-.14*m(Se-.45,.12)*(V>0?1:.5);E.push(ze,ze,ze)}for(let ne=0;ne<7;ne++)for(let ue=0;ue<36;ue++){let le=ne*37+ue,Se=le+36+1;V>0?H.push(le,le+1,Se,Se,le+1,Se+1):H.push(le,Se,le+1,Se,Se+1,le+1)}let q=new ft;q.setAttribute("position",new We(M,3)),q.setAttribute("color",new We(E,3)),q.setIndex(H),q.computeVertexNormals(),c(q,l);let ae=[];for(let ne=0;ne<=12;ne++){let ue=-O+ne/12*O*2;ae.push([Z+ue,U+G(ue),I(ue,G(ue),.022)])}B(ae,V>0?.017:.0085,V>0?f:p,32,ne=>.45+.55*Math.sin(Math.PI*ne))}{let G=[];for(let V=0;V<=10;V++){let S=-O*.9+V/10*O*1.9,N=b(S)+.033;G.push([Z+S,U+N,Math.max(X(Z+S,U+N)+.008,I(S,N,.022))])}B(G,.0065,p,24,V=>Math.sin(Math.PI*(.05+.9*V)))}B([[Z+K*O*.95,U+y(K*O),I(O*.95,.02,.02)],[Z+K*.22,U+.05,X(Z+K*.22,U+.05)+.004],[Z+K*.29,U+.085,X(Z+K*.29,U+.085)-.004]],.008,f,10)}let j=K=>.285+.17*Math.pow(K,.85)-.02*Math.pow(K,6);for(let K of[-1,1])for(let Z=0;Z<110;Z++){let U=Z%55/54,R=.11+.56*U+te()*.02,O=j(U)+te()*.085*(1-.6*U),D=R+.15+U*.04,I=j(Math.min(1.25,U+.27))+.012+te()*.03,y=(b,L,W)=>[K*b,L,X(b,L)+W];B([y(R,O,-.006),y((R+D)/2,(O+I)/2+.012,.026),y(D,I,.012)],.016*(1-.45*U*U),f,8)}let ee=(K,Z)=>X(K,Z),oe=u.clone();oe.color.setHex(13670960);for(let K of[-1,1])for(let Z=0;Z<26;Z++){let U=Z%13/12,R=.02+U*.17+te()*.012,O=-.462-U*.035+te()*.02;B([[K*R,O,ee(R,O)-.006],[K*(R+.06),O-.04,ee(R+.06,O-.04)+.025],[K*(R+.13),O-.13-U*.03,ee(R+.13,O-.13)+.012]],.015,Z%3?oe:u,14)}for(let K=0;K<144;K++){let Z=K%3,U=(K/3|0)/47-.5,R=U*.56+te()*.02,O=-.84-Z*.08-U*U*.3+te()*.07,D=Math.sin(K*1.7)*.045,I=1.85-Math.abs(U)*1.4+te()*.22;B([[R,O,ee(R,O)-.02],[R*1.08+D,O-I*.26,1.04-Z*.055-U*U*.6],[R*.72-D,O-I*.55,1.14-Z*.05-U*U*.4],[R*.4+D*.8,O-I*.8,1.17-Z*.045],[R*.14-D*.3,O-I,1.2-Z*.04+te()*.07]],.031,u,34)}for(let K=-5;K<=5;K++){let Z=K*.012;B([[Z*.9,-.76,ee(Z,-.76)-.008],[Z*.8,-.86,ee(Z,-.86)+.035],[Z*.15,-1.02+Math.abs(Z),ee(0,-.93)+.075]],.0105,K%2?oe:u,10)}let se=t.clone();se.color.setHex(12159016),se.roughness=.46;for(let K of[-1,1]){for(let Z=0;Z<14;Z++){let U=Z/13;B([[K*.9,.72,.46-U*.5],[K*.985,.48-U*.04,.34-U*.46],[K*1,.34-U*.1,.1-U*.46],[K*.9,.2-U*.2,-.3-U*.45]],.024,se,16)}for(let Z=0;Z<6;Z++){let U=Z/5;B([[K*.93,.42-U*.08,.4-U*.09],[K*.985,.24-U*.07,.36-U*.07],[K*.96,.08-U*.06,.34-U*.04]],.022,u,12)}}for(let K of[-1,1]){let Z=(O,D)=>B(O.map(([I,y,b])=>[K*I,y,b]),D,t,24,()=>1);Z([[.94,.14,.14],[1.04,.3,.02],[1.06,.16,-.14],[1.02,-.14,-.08],[.97,-.3,.03],[.93,-.22,.12]],.045),Z([[.97,.1,.06],[1,.16,-.03],[.99,-.06,-.05],[.96,-.12,.03]],.03),c(new st(.17,20,14),t,K*.945,0,-.01).scale.set(.35,1.45,.9),c(new st(.09,16,12),t,K*.93,-.27,.02).scale.set(.5,1.2,.8)}c(new st(1,48,32,Math.PI*.94,Math.PI*1.12),se,0,.12,-.1).scale.set(1,1.08,1.02);for(let K=0;K<46;K++){let Z=Math.PI*(.6+.8*(K/45)),U=Math.sin(Z),R=Math.cos(Z);B([[U*.99,.72,R*1.03-.1],[U*1.02,.15,R*1.04-.1],[U*.86,-.42,R*.9-.1],[U*.62,-.72,R*.62-.1]],.035,se,18)}let re=t.clone();re.color.setHex(13868084),re.roughness=.42;let he=(K,Z,U,R,O)=>{let D=[];for(let I=0;I<48;I++){let y=I/48*Math.PI*2,b=Math.sin(y),L=Math.cos(y),W=K+.1*L-.1+R*b,G=F(P,Math.min(1.05,W))+Z,V=(L>=0?F(w,Math.min(1.05,W)):F(T,W))+Z;D.push(new J(G*Math.sign(b)*Math.pow(Math.abs(b),.86),W,V*Math.sign(L)*Math.pow(Math.abs(L),.82)))}c(new Wt(new zt(D,!0),160,U,12,!0),O)};he(.85,.12,.115,0,_),[[1.01,.18,.08],[1.17,.17,.12],[1.31,.07,.15]].forEach(([K,Z,U],R)=>{he(K,Z,.12,U,R%2?_:re),he(K+.015,Z-.006,.12,-U,R%2?re:_)}),c(new st(1.11,56,28,0,Math.PI*2,0,Math.PI/2),_,0,1.17,-.09).scale.set(1,.62,1.08);for(let K of[-1,1]){let Z=B([[K*.14,.78,-1.1],[K*.3,.3,-1.2],[K*.34,-.3,-1.13],[K*.42,-.85,-1.08]],.17,re,24,R=>.55+.45*R),U=Z.geometry.attributes.position;for(let R=0;R<U.count;R++)U.setZ(R,-1.14+(U.getZ(R)+1.14)*.45);Z.geometry.computeVertexNormals()}{let K=F(w,.97)+.31;for(let Z=0;Z<8;Z++){let U=Z/8*6.2832;c(new st(.05,10,8),_,Math.cos(U)*.095,1.02+Math.sin(U)*.095,K-.03).scale.set(1,1,.6)}c(new st(.07,18,14),h,0,1.02,K)}return a}function em({parent:i,mesh:e,x:t,y:n,z:s,k:r=1}){let o=new Ye;o.position.set(t,n,s),o.scale.setScalar(r),i.add(o);let a=(y,b,L,W)=>{let G=document.createElement("canvas");G.width=y,G.height=b,L(G.getContext("2d"),y,b);let V=new rn(G);return W&&(V.colorSpace=Rt),V.anisotropy=8,V},c=new Et({color:15907912,metalness:.92,roughness:.34,emissive:3810820,side:pt}),l=c.clone();l.color.setHex(12881708),l.roughness=.44;let u=(y,b=5)=>{let L=c.clone();return L.bumpMap=y,L.bumpScale=b,L},f=He?56:96,h=(y,b,L=0,W=0,G=0)=>e(y,b,L,W,G,o),d=(y,b,L,W,G,V)=>{let S=h(new st(y,He?14:24,He?10:18),b,L,W,G);return V&&S.scale.set(...V),S},p=(y,b,L,W=c,G=24)=>{let V=new zt(y.map(E=>new J(...E))),S=new Wt(V,G,1,12),N=S.attributes.position,v=new J,M=new J;for(let E=0;E<=G;E++){V.getPointAt(E/G,M);let H=b+(L-b)*(E/G);for(let q=0;q<=12;q++){let ae=E*13+q;v.fromBufferAttribute(N,ae).sub(M).multiplyScalar(H).add(M),N.setXYZ(ae,v.x,v.y,v.z)}}return S.computeVertexNormals(),h(S,W)},_=(y,b,L,W,G,V=Math.PI/2,S=1,N=c)=>{let v=h(new dt(y,b,8,f),N,L,W,G);return v.rotation.x=V,v.scale.y=S,v},m=(y,b,L=0)=>{let W=[],G=[],V=[],S=f,N=y[0][0],v=y[y.length-1][0];y.forEach(([E,H,q,ae=0])=>{let ne=(E-N)/(v-N);for(let ue=0;ue<=S;ue++){let le=(ue/S-.5)*6.2832,Se=1+L*Math.pow(1-ne,1.6)*(Math.sin(le*9+.6)*.7+Math.sin(le*17)*.3);W.push(Math.sin(le)*H*Se,E,Math.cos(le)*q*Se+ae),G.push(ue/S,ne)}});for(let E=0;E<y.length-1;E++)for(let H=0;H<S;H++){let q=E*(S+1)+H,ae=q+S+1;V.push(q,q+1,ae,ae,q+1,ae+1)}let M=new ft;return M.setAttribute("position",new We(W,3)),M.setAttribute("uv",new We(G,2)),M.setIndex(V),M.computeVertexNormals(),h(M,b)},g=.24,A=new Ft(.29*Math.SQRT2,.35*Math.SQRT2,g,4,1).rotateY(Math.PI/4);h(A,c,0,g/2+.035,0).scale.z=.62,h(new nn(.73,.035,.47),l,0,.018,0),h(new nn(.6,.025,.39),c,0,g+.047,0);let F=a(1024,384,(y,b,L)=>{y.fillStyle="#c89530",y.fillRect(0,0,b,L),y.strokeStyle="#5a3a06",y.lineWidth=9,y.strokeRect(14,14,b-28,L-28),y.lineWidth=4,y.strokeRect(34,34,b-68,L-68),y.fillStyle="#4a2e02",y.textAlign="center",y.font="bold 58px serif",y.fillText("QU\u1ED0C C\xD4NG TI\u1EBET CH\u1EBE",b/2,116),y.fillText("H\u01AFNG \u0110\u1EA0O \u0110\u1EA0I V\u01AF\u01A0NG",b/2,190),y.font="bold 100px serif",y.fillText("TR\u1EA6N QU\u1ED0C TU\u1EA4N",b/2,312)},!0),P=h(new Bt(.5,.19),new Et({map:F,metalness:.45,roughness:.4,emissive:16777215,emissiveMap:F,emissiveIntensity:.16}),0,g/2+.035,.214);P.rotation.x=-Math.atan(.06*.62/g);let w=g+.06;for(let y of[-1,1])p([[y*.085,w+.42,0],[y*.11,w+.22,.01],[y*.125,w+.05,.015]],.078,.062,c,10),_(.068,.009,y*.118,w+.17,.012),d(.066,c,y*.132,w+.035,.06,[.95,.6,1.75]),p([[y*.135,w+.03,.14],[y*.14,w+.04,.19],[y*.142,w+.085,.185]],.034,.012,c,10),_(.06,.008,y*.132,w+.012,.06,Math.PI/2,1.75);let T=a(1024,512,(y,b,L)=>{y.fillStyle="#808080",y.fillRect(0,0,b,L),y.lineCap="round";let W=(G,V)=>{y.lineWidth=G,y.strokeStyle="#fff",y.beginPath(),V(),y.stroke(),y.lineWidth=G*.4,y.strokeStyle="#222",y.beginPath(),V(),y.stroke()};for(let G=0;G<3;G++)for(let V=-1;V<22;V++)for(let S of[30,19,9])W(5,()=>y.arc(V*50+G%2*25,L-16-G*24,S,Math.PI,0));for(let G=-1;G<7;G++){let V=G*170+60;W(9,()=>{y.moveTo(V,L-92),y.bezierCurveTo(V+20,L-210,V+110,L-230,V+130,L-150),y.bezierCurveTo(V+142,L-100,V+80,L-96,V+78,L-140)}),W(7,()=>{y.arc(V+42,L-150,26,0,4.6)}),W(7,()=>{y.moveTo(V+120,L-100),y.quadraticCurveTo(V+150,L-190,V+182,L-112)})}W(8,()=>{y.moveTo(0,L-6),y.lineTo(b,L-6)}),W(6,()=>{y.moveTo(b*.5,0),y.quadraticCurveTo(b*.54,L*.6,b*.62,L)})});m([[w+.2,.3,.2,.012],[w+.3,.27,.175,.008],[w+.45,.215,.14],[w+.6,.17,.12],[w+.71,.155,.11]],u(T,7),.085),m([[w+.2,.3,.2,.012],[w+.205,.285,.188,.012]],l,.085);let x=new Bt(1,1,16,20),C=x.attributes.position;for(let y=0;y<C.count;y++){let b=C.getX(y)*2,L=.5-C.getY(y),W=.07+.075*L;C.setXYZ(y,b*W+.012*L,w+.69-L*.47,.122+.105*Math.pow(L,1.3)-b*b*.028+Math.sin(b*5)*.006*L)}x.computeVertexNormals(),h(x,u(T,6));for(let y of[-1,1])p([[y*.072,w+.69,.098],[y*.105,w+.48,.14],[y*.155,w+.22,.205]],.006,.006,l,16);let X=a(512,256,(y,b,L)=>{y.fillStyle="#808080",y.fillRect(0,0,b,L),y.strokeStyle="#a8a8a8",y.lineWidth=4;for(let W=0;W<5;W++)for(let G=0;G<9;G++)y.beginPath(),y.arc(G*62+W%2*31,W*56+20,17,.5,5.4),y.stroke()});m([[w+.71,.155,.11],[w+.8,.165,.118],[w+.92,.215,.135],[w+1.01,.23,.13],[w+1.08,.195,.11],[w+1.125,.115,.085],[w+1.15,.065,.065]],u(X,2.5)),m([[w+1.135,.072,.07,.004],[w+1.178,.058,.058,.006]],u(X,3)),_(.059,.006,0,w+1.178,.006,Math.PI/2,1,l),_(.065,.0035,0,w+1.159,.005,Math.PI/2,1,l),_(.073,.007,0,w+1.138,.004),p([[.05,w+1.135,.06],[.105,w+1.05,.112],[.165,w+.92,.112],[.17,w+.78,.09]],.008,.008,l,24);let B=a(512,512,(y,b)=>{y.fillStyle="#666",y.fillRect(0,0,b,b),y.lineCap="round",y.lineJoin="round";let L=(G,V,S="#fff")=>{y.lineWidth=G,y.strokeStyle=S,y.beginPath(),V(),y.stroke()};L(22,()=>y.rect(14,14,b-28,b-28)),L(8,()=>y.rect(44,44,b-88,b-88));let W=()=>{y.moveTo(256,190),y.bezierCurveTo(390,185,420,330,320,385),y.bezierCurveTo(230,435,110,380,125,285),y.bezierCurveTo(135,225,215,235,210,295),y.bezierCurveTo(212,345,300,345,300,295)};L(46,W),L(30,W,"#aaa");for(let G=0;G<26;G++){let V=G/26*6.2832,S=262+Math.cos(V)*130,N=302+Math.sin(V)*88;L(5,()=>y.arc(S,N,14,V-.6,V+2.2))}y.fillStyle="#ddd",y.beginPath(),y.ellipse(256,155,58,52,0,0,7),y.fill();for(let G of[-1,1]){let V=S=>256+G*S;y.fillStyle="#fff",y.beginPath(),y.arc(V(24),142,15,0,7),y.fill(),y.fillStyle="#222",y.beginPath(),y.arc(V(24),143,7,0,7),y.fill(),L(10,()=>{y.moveTo(V(28),108),y.quadraticCurveTo(V(50),70,V(100),66)}),L(7,()=>{y.moveTo(V(58),82),y.lineTo(V(66),56)}),L(6,()=>{y.moveTo(V(20),182),y.bezierCurveTo(V(80),215,V(95),150,V(150),170)});for(let S=0;S<4;S++)L(8,()=>{y.moveTo(V(52),135+S*17),y.quadraticCurveTo(V(92),128+S*24,V(100-S*6),108+S*30)});L(12,()=>{y.moveTo(V(108),300),y.quadraticCurveTo(V(160),270,V(168),232)});for(let S of[-20,0,20])L(6,()=>{y.moveTo(V(166),238),y.lineTo(V(168+S),206)});for(let[S,N]of[[165,100],[172,368]])L(7,()=>y.arc(V(S),N,24,.3,5.4)),L(6,()=>y.arc(V(S-4),N+3,10,.3,5.4))}L(8,()=>y.arc(256,178,26,.2,2.94),"#333"),L(7,()=>y.arc(256,160,12,3.3,6.1),"#333");for(let G=0;G<7;G++)for(let V of[30,17])L(5,()=>y.arc(76+G*60,462,V,Math.PI,0))}),$=new Bt(.19,.175,12,12),te=$.attributes.position;for(let y=0;y<te.count;y++){let b=te.getX(y);te.setZ(y,-b*b*1.9+te.getY(y)*.02)}$.computeVertexNormals();let j=u(B,9);j.map=a(512,512,y=>{y.drawImage(B.image,0,0),y.globalCompositeOperation="screen",y.fillStyle="#777",y.fillRect(0,0,512,512)},!0),h($,j,0,w+.925,.145);for(let y of[-1,1])p([[y*.096,w+.838,.133],[y*.096,w+1.012,.135]],.006,.006,c,4),p([[-.096,w+.925+y*.088,.13],[0,w+.925+y*.088,.15],[.096,w+.925+y*.088,.13]],.006,.006,c,12);m([[w+.7,.166,.122],[w+.745,.168,.124],[w+.79,.17,.122]],l);for(let y of[.703,.787])_(.169,.008,0,w+y,0,Math.PI/2,.73);for(let y=-3;y<=3;y++){let b=y*.36;d(.018,c,Math.sin(b)*.17,w+.745,Math.cos(b)*.126,[1.3,1,.55])}d(.034,c,.085,w+.715,.118,[1,1,.7]),_(.026,.009,.085,w+.715,.143,0);for(let y of[0,1])p([[.085,w+.7,.14],[.09+y*.035,w+.58,.17+y*.004],[.085+y*.055,w+.45,.175]],.014,.008,c,16);let ee=new Bt(1,1,36,24),oe=ee.attributes.position;for(let y=0;y<oe.count;y++){let b=oe.getX(y)*2,L=.5-oe.getY(y),W=.2+.15*Math.pow(L,.8);oe.setXYZ(y,b*W,w+1.09-L*1,-.1-.135*L+Math.pow(Math.abs(b),2.2)*.085*(1-L*.6)+Math.sin(b*11+L*2)*.026*L)}ee.computeVertexNormals(),h(ee,l);let se=y=>new J(...y),re=(y,b,L,W,G)=>{let V=se(y),S=se(b).normalize(),N=new J(0,0,1).addScaledVector(S,-S.z).normalize(),v=new J().crossVectors(S,N).multiplyScalar(L),M=(q,ae,ne=W)=>V.clone().addScaledVector(S,q).addScaledVector(N,Math.cos(ae)*ne).addScaledVector(v,Math.sin(ae)*ne).toArray();[.03,.01,-.01,-.03].forEach((q,ae)=>{let ne=ae===3?.0088:.0102,ue=W+ne*.8;p([M(q,-1.1,ue),M(q,-.15,ue+.006),M(q,.9,ue),M(q,2,ue),M(q-.002,2.9,ue-.002)],ne*1.08,ne*.8,c,18),d(ne*1.12,c,...M(q,-.1,ue+.005)),d(ne*.8,c,...M(q-.002,2.9,ue-.002))});let E=se(M(0,-1.45,W+.016));d(.03,c,E.x,E.y,E.z,[.8,1.35,1]).quaternion.setFromUnitVectors(new J(0,1,0),S),p([M(.028,-1.6,W+.022),M(.05,-2.4,W+.016),M(.04,-3.45,W+.008)],.015,.009,c,12),d(.009,c,...M(.04,-3.45,W+.008)),p([E.toArray(),E.clone().lerp(se(G),.55).toArray(),G],.026,.03,c,10)},he=(y,b,L,W)=>{let G=(N,v,M,E=[0,0,0])=>N.map((H,q)=>H+(v[q]-H)*M+E[q]);p([y,G(y,b,.5,[Math.sign(y[0])*.012,0,0]),b],.072,.062,c,18),d(.062,c,...b),d(.056,c,...y),p([b,G(b,L,.5),L],.062,.054,c,18);let V=se(L).sub(se(b)).normalize();for(let[N,v]of[[0,.054]]){let M=se(L).addScaledVector(V,-N);h(new dt(v,.006,8,f),l,M.x,M.y,M.z).quaternion.setFromUnitVectors(new J(0,0,1),V)}d(.046,l,...se(L).addScaledVector(V,-.012).toArray()),p([G(b,L,.65,[0,-.025,0]),G(b,W,.6),W],.045,.01,c,16).geometry.computeBoundingBox(),p([b,G(b,W,.6),W],.052,.008,l,16)},K=-.095,Z=.215;he([-.17,w+1.045,0],[-.272,w+.855,.005],[-.178,w+.848,.168],[-.262,w+.64,.04]),p([[K-.008,w+.71,Z],[K+.008,w+1.03,Z]],.025,.025,c,4);for(let[y,b,L]of[[.71,-.008,.033],[.74,-.0065,.029],[1,.0065,.029],[1.03,.008,.033]])_(L-.006,.007,K+b,w+y,Z);d(.02,c,K+.01,w+1.05,Z),d(.019,c,K-.01,w+.69,Z),re([K-.001,w+.852,Z],[.05,1,0],1,.025,[-.172,w+.848,.172]);let U=se([.228,w+.755,.152]),R=se([.352,w+.03,.07]),O=U.clone().sub(R).normalize(),D=y=>U.clone().lerp(R,y),I=(y,b,L,W,G=c)=>p([D(y).toArray(),D(b).toArray()],L,W,G,8);he([.17,w+1.045,0],[.292,w+.85,-.012],[.296,w+.718,.112],[.305,w+.55,-.005]),I(.02,.185,.016,.016,l);for(let y of[.04,.165])I(y-.006,y+.006,.02,.02);{let y=D(0);d(.027,c,y.x,y.y,y.z,[1.1,.85,.8]).quaternion.setFromUnitVectors(new J(0,1,0),O)}re(D(.105).toArray(),O.toArray(),-1,.016,[.292,w+.712,.118]);{let y=D(.2),b=new Ye;b.position.copy(y),b.quaternion.setFromUnitVectors(new J(0,1,0),O),o.add(b),e(new nn(.11,.022,.04),c,0,0,0,b);for(let L of[-1,1])e(new st(.019,14,10),c,L*.06,.006,0,b);e(new st(.024,16,12),l,0,-.008,0,b).scale.set(1,1.2,.95)}{let y=D(.21),b=D(1),L=y.distanceTo(b),W=new Ft(.027,.019,L,20),G=h(W,l,...y.clone().lerp(b,.5).toArray());G.scale.z=.6,G.quaternion.setFromUnitVectors(new J(0,1,0),O);for(let V of[.24,.45,.72,.97]){let S=D(V),N=.028-.009*(V-.21),v=_(N,.006,S.x,S.y,S.z);v.quaternion.setFromUnitVectors(new J(0,0,1),O),v.scale.set(1,.65,1)}d(.022,c,b.x,b.y,b.z,[1,1.2,.7])}return p([[0,w+1.13,.004],[0,w+1.24,.014]],.05,.048,c,4),Qp({parent:o,mesh:e,vang:c,x:0,y:w+1.29,z:.022,s:.094}),o}var SM=["2026-02-17","2027-02-06","2028-01-26","2029-02-13","2030-02-02","2031-01-23","2032-02-11","2033-01-31","2034-02-19","2035-02-08","2036-01-28","2037-02-15","2038-02-04","2039-01-24","2040-02-12"],Za=(()=>{let i=new URLSearchParams(location.search).get("tet");if(i==="1")return!0;if(i==="0")return!1;let e=Date.now();return SM.some(t=>{let n=(e-new Date(t+"T00:00:00+07:00"))/864e5;return n>=-30&&n<15})})();var et=(i,e,t)=>new J(i,e,t),Su={},At=(i,e=.55,t={})=>Su[i+":"+e]||(Su[i+":"+e]=new Et(Object.assign({color:i,roughness:e,side:pt},t))),tm=11,Dt=()=>(tm=tm*16807%2147483647)/2147483647;function Ja(){let i=new Map;return{them:(n,s,r,o,a)=>{let c=n.clone();c.applyMatrix4(new rt().compose(r||et(0,0,0),o||new Tt,a||et(1,1,1))),i.has(s)||i.set(s,[]),i.get(s).push(c)},xuat:(n,s,r,o,a=1)=>{let c=new Ye;c.position.set(s,r,o),c.scale.setScalar(a);for(let[l,u]of i){let f=new ot(po(u,!1),l);f.castShadow=f.receiveShadow=!0,c.add(f),u.forEach(h=>h.dispose())}return n.add(c),c}}}function xo(i,e,t,n=14,s=7){let r=new zt(i),o=new Wt(r,n,1,s),a=o.attributes.position,c=et(0,0,0),l=et(0,0,0);for(let u=0;u<=n;u++){r.getPointAt(u/n,c);let f=e+(t-e)*(u/n);for(let h=0;h<=s;h++){let d=u*(s+1)+h;l.fromBufferAttribute(a,d).sub(c).multiplyScalar(f).add(c),a.setXYZ(d,l.x,l.y,l.z)}}return o.computeVertexNormals(),o}function y0(i,e=28){let t=new zt(i.map(l=>et(l[0],l[1],0))),n=new zt(i.map((l,u)=>et(u,l[2],l[3]))),s=34,r=[],o=[],a=[];for(let l=0;l<=s;l++){let u=t.getPoint(l/s),f=n.getPoint(l/s);for(let h=0;h<=e;h++){let d=h/e*Math.PI*2;r.push(u.x,u.y+Math.sin(d)*Math.max(.001,f.y),Math.cos(d)*Math.max(.001,f.z)),o.push(l/s,h/e)}}for(let l=0;l<s;l++)for(let u=0;u<e;u++){let f=l*(e+1)+u,h=f+e+1;a.push(f,h,f+1,h,h+1,f+1)}let c=new ft;return c.setAttribute("position",new We(r,3)),c.setAttribute("uv",new We(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function _o(i,e,t,n=.5){let s=new Bt(1,1,4,7),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)*2,c=r.getY(o)+.5,l=e*Math.pow(Math.sin(Math.PI*Math.min(.97,.06+c*.94)),n);r.setXYZ(o,a*l*.5,t*i*c*c+a*a*l*.28,c*i)}return s.computeVertexNormals(),s}var qn=(i,e,t)=>new Tt().setFromEuler(new Zn(i,e,t,"YXZ")),yu;function TM(){if(yu)return yu;let i=[];return(He?[[14,.062,.05],[12,.05,-.35],[9,.038,-.75],[6,.026,-1.15]]:[[22,.064,.08],[20,.056,-.18],[16,.048,-.45],[13,.039,-.75],[9,.03,-1.05],[6,.022,-1.35]]).forEach(([t,n,s],r)=>{for(let o=0;o<t;o++){let a=_o(n*(.9+Dt()*.2),.0125,.34,.6);a.applyMatrix4(new rt().compose(et(0,r*.0045,0),qn(s+(Dt()-.5)*.14,o/t*6.2832+r*.31,0),et(1,1,1))),i.push(a)}}),yu=po(i,!1),yu}function im(i){let e=_o(i,i*.62,.12,.7),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getZ(n)/i;t.setX(n,t.getX(n)*(1+Math.sin(s*19)*.22))}return e}function Tu(i,e,t,n,s,r){let o=Ja(),a=At(15659244,.14),c=At(4155942),l=At(3496223,.6),u=At(r,.5,{emissive:r,emissiveIntensity:.1}),f=At(13214236,.6);return o.them(new Vn([[0,0],[.075,0],[.085,.015],[.115,.11],[.085,.21],[.052,.28],[.05,.31],[.085,.36],[.07,.36],[0,.33]].map(d=>new Me(...d)),32),a),o.them(new dt(.11,.008,6,32),At(2772879,.3),et(0,.115,0),qn(1.5708,0,0)),Tu.L.forEach(([d,p,_],m)=>{let g=et(d*.1,.3,_*.1),A=et(d,p,_),F=g.clone().lerp(A,.55).add(et(d*.12,0,.02));o.them(xo([g,F,A],.008,.0055,8,5),c);let P=qn(.55+_*1.6,0,-d*1.5),w=1.05+m*7%5*.07;o.them(TM(),u,A,P,et(w,w,w)),o.them(new st(.012,10,8),f,A.clone().add(et(0,.028,0).applyQuaternion(P)),P,et(1,.6,1));for(let T=0;T<3;T++){let x=g.clone().lerp(A,.3+T*.2);o.them(im(.11-T*.015),l,x,qn(-.15-Dt()*.3,m*1.9+T*2.3,0))}}),o.xuat(i,e,t,n,s)}Tu.L=[[0,.83,0],[-.13,.74,.04],[.14,.73,.02],[-.07,.66,.1],[.08,.62,.1],[-.18,.6,-.02],[.19,.57,-.01],[-.01,.54,.13],[-.09,.79,-.06],[.09,.8,-.05]];function bM(){let i=[[-.075,.098,0,-.01,.092,0,.082,.088,.03],[-.01,.094,0,.085,.102,0,.088,.058,.035],[.085,.104,0,.158,.15,0,.042,.012,.03],[-.075,.115,0,-.14,.178,0,.056,.027,.04],[-.14,.178,0,-.15,.228,0,.027,.021,.02],[-.15,.232,0,-.174,.229,0,.028,.018,.014]];for(let e of[-1,1])i.push([.045,.085,e*.062,-.022,.05,e*.082,.048,.022,.018],[-.022,.05,e*.082,.062,.024,e*.09,.019,.012,.014],[.062,.024,e*.09,.135,.02,e*.06,.011,.008,.008],[.135,.02,e*.06,.168,.014,e*.072,.007,.003,.004],[.135,.02,e*.06,.17,.016,e*.048,.007,.003,.004],[-.068,.128,e*.07,-.018,.096,e*.092,.029,.019,.012],[-.018,.096,e*.092,.035,.138,e*.09,.02,.016,.007],[.035,.138,e*.09,.052,.192,e*.064,.015,.005,.007],[.02,.133,e*.086,.08,.166,e*.058,.012,.004,.007]);return i}var go;function wM(){if(go)return go;let i=bM(),e=He?.0068:.0048,t=[-.24,-.012,-.15],n=[Math.ceil(.44/e),Math.ceil(.35/e),Math.ceil(.3/e)],s=(w,T,x)=>{let C=1;for(let[X,B,$,te,j,ee,oe,se,re]of i){let he=te-X,K=j-B,Z=ee-$,U=Math.max(0,Math.min(1,((w-X)*he+(T-B)*K+(x-$)*Z)/(he*he+K*K+Z*Z))),R=Math.hypot(w-X-he*U,T-B-K*U,x-$-Z*U)-(oe+(se-oe)*U),O=Math.max(re-Math.abs(C-R),0)/re;C=Math.min(C,R)-O*O*re*.25}return C},r=[n[0]+1,n[1]+1,n[2]+1],o=new Float32Array(r[0]*r[1]*r[2]),a=(w,T,x)=>w+r[0]*(T+r[1]*x),c=4,l=c*e*1.6;for(let w=0;w<r[2];w+=c)for(let T=0;T<r[1];T+=c)for(let x=0;x<r[0];x+=c){let C=s(t[0]+(x+1.5)*e,t[1]+(T+1.5)*e,t[2]+(w+1.5)*e),X=Math.abs(C)<l;for(let B=w;B<Math.min(w+c,r[2]);B++)for(let $=T;$<Math.min(T+c,r[1]);$++)for(let te=x;te<Math.min(x+c,r[0]);te++)o[a(te,$,B)]=X?s(t[0]+te*e,t[1]+$*e,t[2]+B*e):C}let u=new Int32Array(o.length).fill(-1),f=[],h=[],d=[],p=[],_=[],m=new Xe(16174942),g=new Xe(15376926),A=new Xe(11821068),F=new Xe,P=(w,T,x)=>Math.sin(w*131+Math.sin(x*97)*2)*Math.sin(T*117+Math.sin(w*83)*2)*Math.sin(x*143+Math.sin(T*71)*2);for(let w=0;w<n[2];w++)for(let T=0;T<n[1];T++)for(let x=0;x<n[0];x++){let C=0,X=0,B=0,$=0;for(let he=0;he<3;he++)for(let K=0;K<2;K++)for(let Z=0;Z<2;Z++){let U=[x,T,w],R=[x,T,w];U[(he+1)%3]+=K,U[(he+2)%3]+=Z,R[(he+1)%3]+=K,R[(he+2)%3]+=Z,R[he]++;let O=o[a(...U)],D=o[a(...R)];if(O<0!=D<0){let I=O/(O-D);C+=U[0]+(R[0]-U[0])*I,X+=U[1]+(R[1]-U[1])*I,B+=U[2]+(R[2]-U[2])*I,$++}}if(!$)continue;let te=t[0]+C/$*e,j=t[1]+X/$*e,ee=t[2]+B/$*e,oe=.002,se=et(s(te+oe,j,ee)-s(te-oe,j,ee),s(te,j+oe,ee)-s(te,j-oe,ee),s(te,j,ee+oe)-s(te,j,ee-oe)).normalize();u[a(x,T,w)]=f.length/3,f.push(te,j,ee),h.push(se.x,se.y,se.z),p.push(te*4,ee*4);let re=Math.max(0,Math.min(1,1-s(te+se.x*.016,j+se.y*.016,ee+se.z*.016)/.016));F.copy(m).lerp(g,Math.max(0,Math.min(1,.55+se.y*.6+P(te*.35,j*.35,ee*.35)*.9))),F.lerp(A,Math.min(1,re*1.25+Math.max(0,P(te*.55+3,j*.55,ee*.55))*.75+(j>.213?.12:0))),F.multiplyScalar(1+P(te*2.6,j*2.6,ee*2.6)*.09),d.push(F.r,F.g,F.b)}for(let w=0;w<n[2];w++)for(let T=0;T<n[1];T++)for(let x=0;x<n[0];x++)for(let C=0;C<3;C++){let X=[x,T,w],B=(C+1)%3,$=(C+2)%3;if(!X[B]||!X[$])continue;let te=[x,T,w];te[C]++;let j=o[a(...X)]<0;if(j===o[a(...te)]<0)continue;let ee=[[1,1],[0,1],[0,0],[1,0]].map(([oe,se])=>{let re=[x,T,w];return re[B]-=oe,re[$]-=se,u[a(...re)]});j||ee.reverse(),_.push(ee[0],ee[1],ee[2],ee[0],ee[2],ee[3])}go=new ft;for(let[w,T,x]of[["position",f,3],["normal",h,3],["color",d,3],["uv",p,2]])go.setAttribute(w,new We(T,x));return go.setIndex(_),go}function sm(i,e,t,n,s=1){let r=Ja(),o=Su.ga||(Su.ga=new Pt({vertexColors:!0,roughness:.36,clearcoat:.55,clearcoatRoughness:.22,emissive:2757632})),a=At(14260778,.3),c=At(12068890,.38),l=At(2757126,.25),u=At(3104546,.55),f=new Ye;f.position.set(e,t,n),f.scale.setScalar(s),i.add(f);let h=new ot(wM(),o);h.castShadow=h.receiveShadow=!0,f.add(h),r.them(y0([[-.232,.291,.002,.002],[-.21,.296,.008,.008],[-.188,.298,.011,.013]],12),a),r.them(y0([[-.224,.276,.001,.001],[-.205,.279,.005,.006],[-.186,.281,.007,.01]],10),a);let d=new Mn;d.moveTo(-.2,.308);for(let[m,g]of[[-.203,.327],[-.191,.321],[-.185,.337],[-.174,.324],[-.164,.339],[-.155,.322],[-.143,.329],[-.141,.312],[-.146,.296],[-.17,.314]])d.lineTo(m,g);let p=new $n(d,{depth:.006,bevelThickness:.003,bevelSize:.0025,bevelSegments:2});p.translate(0,0,-.003),r.them(p.index?p:Zp(p),c);for(let m of[-1,1])r.them(new dt(.0065,.0017,6,12,3.14159),l,et(-.184,.301,m*.0232),qn(0,0,3.14159)),r.them(y0([[-.194,.272,.002,.002],[-.186,.261,.013,.0045],[-.176,.268,.003,.002]],10),c,et(0,0,m*.01));let _=et(-.233,.284,.004);for(let m=0;m<16;m++){let g=m<6?0:m<11?1:2;r.them(_o(.027-g*.006,.026-g*.005,.6,.5),At(12850204,.5),_,qn(-.2-g*.55,m*2.4,0))}for(let m of[-1,1])r.them(im(.045),u,_.clone().add(et(.008,-.006,0)),qn(.3,m*1.3,0));return r.xuat(f,.016,-.062,0),f}function rm(i,e,t,n,s=1){let r=Ja(),o=At(15659244,.14),a=At(13617596,.9),c=At(2300950,.8),l=At(12851215,.35),u=At(4160030,.45),f=At(14995274,.3);r.them(new Vn([[0,0],[.04,0],[.066,.012],[.062,.015],[.04,.006],[0,.006]].map(h=>new Me(...h)),28),o),r.them(new st(.024,14,8),a,et(-.012,.006,.006),null,et(1,.45,1));for(let h=0;h<40;h++){let d=Dt()*6.28,p=Dt()*.022;r.them(new st(.0016,4,3),c,et(-.012+Math.cos(d)*p,.018-p*p*9,.006+Math.sin(d)*p))}for(let h=0;h<3;h++)r.them(xo([et(.004,.01,-.028+h*.009),et(.022,.014,-.02+h*.012),et(.04,.012,-.022+h*.016)],.0045,.001,8,6),l);r.them(new st(.022,18,8,0,6.2832,1.5708,1.5708),u,et(.022,.028,.022)),r.them(new vn(.021,18),f,et(.022,.0282,.022),qn(-1.5708,0,0));for(let h=0;h<4;h++)r.them(new nn(.04,8e-4,.0016),o,et(.022,.029,.022),qn(0,h*.7854,0));return r.xuat(i,e,t,n,s)}var vu;function AM(){if(vu)return vu;let i=[];for(let e=0;e<5;e++){let t=_o(.03,.028,.32,.45);t.applyMatrix4(new rt().compose(et(0,0,0),qn(-.12,e*1.2566,0),et(1,1,1))),i.push(t)}return vu=po(i,!1),vu}var om=()=>{let i=Dt()*6.2832,e=Dt()*1.9;return qn(e,i,Dt()*6)};function nm(i,e,t,n,s){let r=new zt(e),o=t?At(16765470,.45,{emissive:6965760}):At(15889306,.5,{emissive:4852764}),a=At(t?14184986:10230848),c=At(t?13222444:14173548),l=At(6986284,.5);for(let u=0;u<n;u++){let f=r.getPointAt(.12+.88*Dt()).add(et((Dt()-.5)*.045,(Dt()-.5)*.045,(Dt()-.5)*.045)),h=qn(.5+Dt()*.9,(Dt()-.5)*2.4,Dt()*6),d=s*(.85+Dt()*.35);i.them(AM(),o,f,h,et(d,d,d)),i.them(new st(.0065,6,5),a,f.clone().add(et(0,.005,0).applyQuaternion(h)),null,et(d,d,d)),u%3===0&&i.them(new st(.009,8,6),c,r.getPointAt(Dt()).add(et((Dt()-.5)*.05,Dt()*.03,(Dt()-.5)*.05)),null,et(s,s*1.2,s)),u%5===0&&i.them(_o(.05*s,.02*s,.2,.6),l,f,om())}}function v0(i,e,t,n,s,r,o,a,c){let l=At(e?6965802:4860448,.85);for(let u=0;u<r;u++){let f=u*2.4+Dt(),h=s*(u===0?.12:.55+Dt()*.45),d=n*(u===0?1:.55+Dt()*.4),p=[t.clone(),t.clone().add(et(Math.cos(f)*h*.3+(Dt()-.5)*.06,d*.42,Math.sin(f)*h*.2)),t.clone().add(et(Math.cos(f)*h*.55+(Dt()-.5)*.09,d*.68,Math.sin(f)*h*.35)),t.clone().add(et(Math.cos(f)*h,d,Math.sin(f)*h*.55))];i.them(xo(p,c*(u?.7:1),c*.18,14,6),l),nm(i,p,e,o,a);let _=new zt(p);for(let m=0;m<3;m++){let g=_.getPointAt(.35+m*.2),A=g.clone().add(et((Dt()-.5)*s*.75,n*(.08+Dt()*.14),(Dt()-.5)*s*.4)),F=g.clone().lerp(A,.5).add(et((Dt()-.5)*.05,-.02,0));i.them(xo([g,F,A],c*.32,c*.12,8,5),l),nm(i,[g,F,A],e,Math.ceil(o*.45),a)}}}var Mu=i=>He?Math.ceil(i*.6):i;function M0(i,e,t,n,s,r){let o=Ja(),a=r==="mai";o.them(new Vn([[0,0],[.07,0],[.1,.08],[.095,.17],[.045,.26],[.042,.33],[.07,.37],[.055,.37],[0,.34]].map(c=>new Me(...c)),28),At(a?2051983:9378324,.18));for(let c of[.05,.19,.33])o.them(new dt(c===.19?.093:c===.05?.088:.046,.006,6,28),At(14263872,.3,{metalness:.8}),et(0,c,0),qn(1.5708,0,0));return v0(o,a,et(0,.3,0),.82,.42,4,Mu(30),.95,.017),o.xuat(i,e,t,n,s)}function yo(i,e,t,n,s,r){let o=Ja(),a=At(r==="quat"?2050670:r==="mai"?8002066:2315583,.2),c=At(14263872,.3,{metalness:.8});o.them(new Vn([[0,0],[.24,0],[.27,.04],[.24,.07],[.36,.3],[.33,.44],[.39,.5],[.34,.5],[0,.45]].map(l=>new Me(...l)),36),a);for(let[l,u]of[[.362,.3],[.385,.495]])o.them(new dt(l,.012,6,40),c,et(0,u,0),qn(1.5708,0,0));if(o.them(new Ft(.32,.32,.03,28),At(3810324,1),et(0,.45,0)),r==="quat"){o.them(xo([et(0,.45,0),et(.02,.8,0),et(0,1.55,0)],.035,.008),At(5913890,.9));let l=[At(2906654,.5),At(4158758,.5)],u=[At(16091668,.32,{emissive:4857856}),At(16364060,.32,{emissive:4861952})],f=p=>{let _=Math.pow(Dt(),.9),m=.5*Math.pow(1-_,.75)+.05,g=Dt()*6.2832,A=p?m*(.9+Dt()*.12):m*Math.sqrt(Dt());return et(Math.cos(g)*A,.62+_*1.05,Math.sin(g)*A)},h=_o(.085,.045,.15,.7);for(let p=0;p<Mu(900);p++)o.them(h,l[p%2],f(p%3>0),om(),He?et(1.35,1.35,1.2):null);let d=new st(.036,12,9);for(let p=0;p<90;p++)o.them(d,u[p%4?0:1],f(!0),null,et(1,.94,1));o.them(new st(.04,10,8),At(12851215,.4),et(0,1.72,0))}else{let l=r==="mai";o.them(xo([et(0,.45,0),et(.09,.68,.02),et(-.07,.86,0),et(.01,1.04,0)],.07,.035,20,9),At(l?6965802:4860448,.85)),v0(o,l,et(.01,.95,0),.95,.72,6,Mu(38),1.45,.032),v0(o,l,et(-.04,.74,0),.5,.62,4,Mu(24),1.4,.022)}return o.xuat(i,e,t,n,s)}function am({S:i,mesh:e,bx:t,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:c,lacq:l,gold:u,bronze:f,brass:h,M:d,altar:p,batHuong:_,den:m,hoanh:g,grp:A}){let F=new Pt({color:15659244,roughness:.12,clearcoat:1}),P={},w=(S,N=.5)=>P[S+":"+N]=P[S+":"+N]||d({color:S,roughness:N}),T=(S,N,v,M,E=F)=>e(s([[0,0],[M*.55,0],[M*.6,.012],[M,.035],[M*.96,.045],[0,.022]],28),E,S,N,v);function x(S,N,v,M=1){e(s([[0,0],[.11,0],[.05,.05],[.06,.1],[.22,.13],[.21,.145],[0,.135]],32),h,S,N,v).scale.setScalar(M);let E=(H,q,ae,ne,ue)=>e(r(ne*M),ue,S+H*M,N+q*M,v+ae*M);E(0,.24,-.02,.095,w(13226058,.45)),o([[S,N+.32*M,v-.02*M],[S,N+.37*M,v-.02*M]],.008*M,.006*M,w(5925666),i,2,5);for(let H=0;H<9;H++){let q=-.5+H*.26;o([[S+Math.cos(q)*.07*M,N+.16*M,v+Math.sin(q)*.07*M],[S+Math.cos(q)*.19*M,N+.16*M,v+Math.sin(q)*.19*M],[S+Math.cos(q)*.22*M,N+.25*M,v+Math.sin(q)*.22*M]],.026*M,.012*M,w(15254060),i,8,7)}[[-.13,.19,.04,15235343],[-.11,.19,-.09,12788250],[.02,.19,-.14,15245328],[.13,.19,-.08,8824878],[-.07,.2,.12,12788250]].forEach(([H,q,ae,ne])=>E(H,q,ae,.052,w(ne,.4)))}function C(S,N,v,M=1,E=!1){if(E==="cucvang"||E==="cuctrang")return void Tu(i,S,N,v,M*1.05,E==="cucvang"?16761876:16184552);e(s([[0,0],[.07,0],[.11,.12],[.05,.28],[.08,.36],[0,.34]],28),F,S,N,v).scale.setScalar(M);for(let H=0;H<11;H++){let q=(Ae()-.5)*.36*M,ae=(.48+Ae()*.32)*M,ne=(Ae()-.5)*.1*M;o([[S,N+.3*M,v],[S+q,N+ae,v+ne]],.006,.006,w(4155942),i,2,5);let ue=E?H%3?15899572:16773870:[16041500,13115167,16774894][H%3],le=e(r(.042*M),w(ue),S+q,N+ae,v+ne);le.scale.y=E?1.4:.7,H%2&&e(r(.05*M),w(4880940),S+q*.6,N+ae*.72,v+ne).scale.set(1,.18,.55)}}function X(S,N,v,M=1){for(let[E,H,q]of[[-.085,0,0],[.085,0,0],[0,.085,0]]){t(.16*M,.078*M,.16*M,w(5204778,.7),S+E*M,N+(.04+H)*M,v+q*M);for(let ae of[-1,1])t(.009*M,.082*M,.163*M,w(12067610),S+(E+ae*.028)*M,N+(.04+H)*M,v+q*M)}}function B(S,N,v,M=1){T(S,N,v,.17*M);let E=e(r(.12*M),w(14178076,.85),S,N+.04*M,v);E.scale.y=.55,sm(i,S+.012*M,N+.085*M,v,.84*M),rm(i,S+.2*M,N,v+.14*M,.9*M)}function $(S,N,v,M=1){T(S,N,v,.13*M,h);for(let[E,H,q]of[[-.05,.02,15853256],[.05,.02,15853256],[0,-.05,14169386]])e(n(.022*M,.038*M,.11*M,16),w(q),S+E*M,N+.085*M,v+H*M),e(n(.024*M,.024*M,.012*M,16),w(14263580,.3),S+E*M,N+.144*M,v+H*M)}function te(S,N,v,M=1){T(S,N,v,.12*M);for(let E=0;E<6;E++){let H=E*.5-1.3,q=e(r(.05*M),w(4028970,.45),S+Math.sin(H)*.05*M,N+(.05+E*.003)*M,v+Math.cos(H)*.03*M);q.scale.set(.7,.14,1.2),q.rotation.y=H}for(let E=0;E<3;E++)e(r(.028*M),w(10135602,.4),S+(E-1)*.05*M,N+.085*M,v-.02*M).scale.y=1.25}function j(S,N,v,M=1){e(s([[0,0],[.055,0],[.085,.08],[.07,.15],[.022,.2],[.02,.27],[.033,.29],[0,.29]],24),F,S-.2*M,N,v).scale.setScalar(M),e(r(.028*M),w(12067610),S-.2*M,N+.31*M,v),t(.3*M,.018*M,.11*M,l,S+.03*M,N+.01*M,v);for(let E=-1;E<=1;E++)e(s([[0,0],[.022,0],[.038,.048],[.033,.048],[0,.014]],16),F,S+(.03+E*.095)*M,N+.019*M,v).scale.setScalar(M)}function ee(S,N,v,M=1){T(S,N,v,.13*M,h);for(let E=0;E<5;E++)t(.16*M,.014*M,.09*M,w(E%2?14263580:13119518,.6),S+(Ae()-.5)*.01,N+(.03+E*.015)*M,v)}function oe(S,N,v,M=1){let E=w(7027238,.3);t(.4*M,.018*M,.17*M,l,S,N+.01*M,v),e(r(.065*M),E,S-.11*M,N+.075*M,v).scale.y=.8,e(n(.028*M,.034*M,.018*M,12),E,S-.11*M,N+.135*M,v),o([[S-.06*M,N+.07*M,v],[S-.01*M,N+.11*M,v]],.012*M,.007*M,E,i,4,6);for(let H=0;H<2;H++)e(s([[0,0],[.02,0],[.035,.045],[.03,.045],[0,.012]],14),F,S+(.06+H*.085)*M,N+.019*M,v).scale.setScalar(M)}function se(S,N,v){e(n(.5,.47,.035,48),h,S,N+.018,v).scale.z=.62;let M=N+.036,E=(q,ae,ne)=>{e(s([[0,0],[.035,0],[.085,.075],[.078,.075],[0,.04]],24),F,S+q,M,v+ae),e(n(.072,.072,.008,20),w(ne,.3),S+q,M+.062,v+ae)},H=(q,ae)=>T(S+q,M,v+ae,.1);E(0,-.02,13148746),E(-.3,-.1,9075258),H(.19,-.1);for(let q=0;q<6;q++)e(n(.028,.028,.022,14),w(15124660),S+.19+Math.cos(q*1.05)*.045,M+.05,v-.1+Math.sin(q*1.05)*.045);H(-.17,.1);for(let q=0;q<5;q++)t(.028,.02,.085,w(12614202),S-.23+q*.03,M+.05,v+.1);H(.14,.11);for(let q=0;q<6;q++)o([[S+.09+q%3*.035,M+.05+(q>2?.03:0),v+.075],[S+.11+q%3*.035,M+.05+(q>2?.03:0),v+.145]],.017,.017,w(11561502,.6),i,2,8);H(.36,.04),e(r(.075),w(16052452,.85),S+.36,M+.035,v+.04).scale.y=.55,H(-.37,.07);for(let q=0;q<9;q++)e(r(.022),w(4885034),S-.37+(Ae()-.5)*.09,M+.05,v+.07+(Ae()-.5)*.09).scale.y=.6;for(let q=-2;q<=2;q++)o([[S+q*.035,M+.012,v+.2],[S+q*.035+.02,M+.012,v+.3]],.005,.004,l,i,2,5)}let re=d({color:16766106,emissive:16751156,emissiveIntensity:1.5,roughness:.9}),he=document.createElement("canvas");he.width=he.height=128;{let S=he.getContext("2d"),N=S.createRadialGradient(64,64,4,64,64,64);N.addColorStop(0,"rgba(255,190,90,.75)"),N.addColorStop(.35,"rgba(255,140,40,.25)"),N.addColorStop(1,"rgba(255,120,20,0)"),S.fillStyle=N,S.fillRect(0,0,128,128)}let K=new rn(he),Z=[];function U(S,N,v,M){let E=A(S,N,v);E.scale.setScalar(M);let H=(ae,ne,ue)=>e(ae,ne,0,ue,0,E);H(s([[0,0],[.085,0],[.125,.028],[.11,.045],[0,.045]],6),h,0),H(n(.066,.066,.15,6),re,.12);for(let ae=0;ae<6;ae++){let ne=ae/6*6.2832;e(n(.008,.008,.155,6),f,Math.sin(ne)*.078,.12,Math.cos(ne)*.078,E);let ue=ne+.5236;e(a(.008,.15,.004),f,Math.sin(ue)*.06,.12,Math.cos(ue)*.06,E).rotation.y=ue}for(let ae of[.048,.1,.145,.195])H(s([[.072,0],[.084,0],[.084,.009],[.072,.009]],6),f,ae);H(s([[0,.195],[.165,.195],[.172,.212],[.115,.222],[.07,.25],[.035,.285],[0,.29]],6),h,0);for(let ae=0;ae<6;ae++){let ne=ae/6*6.2832,ue=Math.sin(ne),le=Math.cos(ne);o([[ue*.15,.208,le*.15],[ue*.182,.214,le*.182],[ue*.196,.242,le*.196]],.012,.004,h,E,6,6)}H(s([[0,0],[.022,.004],[.032,.028],[.012,.052],[0,.068]],16),u,.287);let q=new yi(new si({map:K,transparent:!0,depthWrite:!1,blending:cs,opacity:.6}));q.position.set(S,N+.13*M,v+.05),q.scale.setScalar(.85*M),Z.push({sp:q,p:Ae()*6})}function R(S,N,v,M=1){e(s([[0,0],[.11,0],[.085,.03],[.03,.07],[.026,.13],[.05,.16],[0,.16]],6),h,S,N,v).scale.setScalar(M),U(S,N+.155*M,v,M)}function O(S,N,v,M=1){e(s([[0,0],[.19,0],[.17,.05],[.08,.11],[.045,.2],[.035,.5],[.055,.55],[.035,.6],[.04,.88],[.085,.95],[0,.95]],24),f,S,N,v).scale.setScalar(M),U(S,N+.945*M,v,M*1.25)}let D=()=>{for(let S of Z)i.add(S.sp)},I=S=>{for(let N of Z)N.sp.material.opacity=.52+Math.sin(S*3.1+N.p)*.07+Math.sin(S*7.7+N.p*2)*.04};function y(S,N,v,M=1,E="quan"){let H=A(S,N,v);H.scale.setScalar(M);let q=f,ae=(le,Se,Q,be,Te,ze)=>{let xe=e(r(le),Se,Q,be,Te,H);return ze&&xe.scale.set(...ze),xe},ne=(le,Se,Q,be=q)=>o(le,Se,Q,be,H,16,10);t(.62,.08,.46,u,0,.04,0,H),t(.52,.1,.38,q,0,.13,0,H),t(.56,.5,.06,q,0,.43,-.2,H);for(let le of[-1,1])ne([[le*.29,.14,-.18],[le*.3,.38,-.16],[le*.3,.38,.14],[le*.34,.4,.2]],.032,.032,u),ne([[le*.28,.66,-.2],[le*.37,.73,-.2]],.03,.022,u);e(s([[0,0],[.27,0],[.25,.07],[.16,.13],[0,.14]],32),q,0,.17,.02,H).scale.set(1,1.5,.8),e(s([[0,0],[.15,0],[.13,.12],[.17,.28],[.14,.34],[.05,.38],[0,.38]],32),q,0,.28,-.03,H).scale.z=.72;let ue=e(new dt(.15,.018,8,32),u,0,.39,-.02,H);ue.rotation.x=Math.PI/2,ue.scale.y=.76;for(let le of[-1,1])ne([[le*.13,.6,-.03],[le*.24,.46,.02],[le*.17,.39,.13],[le*.05,.43,.17]],.065,.045),ae(.032,q,le*.04,.44,.18),ae(.055,q,le*.09,.19,.23,[1,.6,1.5]);ae(.092,q,0,.73,0,[.95,1.12,.95]),ae(.018,q,0,.72,.092,[.8,1.4,1]);for(let le of[-1,1])ne([[le*.012,.755,.09],[le*.042,.766,.082],[le*.066,.75,.062]],.007,.004),ae(.011,q,le*.034,.737,.082,[1.4,.6,1]),ae(.022,q,le*.093,.72,0,[.6,1.3,1]);for(let le=-2;le<=2;le++)ne([[le*.022,.675,.075],[le*.033,.58-(2-Math.abs(le))*.02,.13],[le*.028,.5-(2-Math.abs(le))*.03,.13]],.013,.003);if(E==="quan"){e(n(.085,.095,.07,24),q,0,.82,-.005,H),e(n(.06,.08,.08,24),q,0,.88,-.03,H);for(let le of[-1,1])t(.15,.04,.012,u,le*.15,.84,-.08,H).rotation.z=le*.15;t(.035,.22,.012,u,0,.53,.19,H).rotation.x=-.25}else if(E==="tuong"){e(s([[.1,0],[.11,.03],[.075,.09],[.03,.13],[0,.14]],24),q,0,.79,0,H),ae(.022,u,0,.95,0),ne([[0,.93,0],[0,1,-.04],[.02,.99,-.11]],.018,.004,u);for(let le of[-1,1])ae(.075,q,le*.17,.6,-.02,[1.1,.75,1]),ne([[le*.08,.8,0],[le*.14,.85,-.02]],.02,.008,u);ne([[-.19,.2,.17],[-.05,.43,.2]],.015,.015,u),ne([[-.05,.43,.2],[.02,.55,.2]],.02,.012,q),ae(.04,u,0,.45,.16)}else ae(.097,q,0,.775,-.008,[1,.62,1]),ae(.025,u,0,.85,-.008),ne([[.2,.17,.2],[.14,.45,.19],[.12,.62,.17]],.014,.012,u),ae(.038,u,.12,.65,.17),ae(.075,q,0,.38,.07,[1.15,1,.9])}function b(S,N,v,M,E=1){t(.34*E,.08*E,.16*E,u,S,N+.04*E,v),t(.26*E,.05*E,.12*E,l,S,N+.105*E,v),t(.22*E,.56*E,.04*E,u,S,N+.41*E,v);let H=_n(.18,.5,(q,ae,ne)=>{Gn(q,0,0,ae,ne,ae*.13),[...M].forEach((ue,le)=>Qn(q,ue,ae/2,ne*.17+le*ne*(M.length>4?.135:.21),ae*.52))},{depth:.02});H.scale.setScalar(E),H.position.set(S,N+.41*E,v+.025*E),i.add(H);for(let q of[-1,1])o([[S+q*.11*E,N+.68*E,v],[S+q*.15*E,N+.73*E,v],[S+q*.1*E,N+.76*E,v]],.022*E,.008*E,u,i,8,7);e(r(.04*E),u,S,N+.74*E,v)}function L(S,N,v){let M=document.createElement("canvas");M.width=768,M.height=768;let E=M.getContext("2d");E.fillStyle="#b9120f",E.fillRect(0,0,768,768),E.strokeStyle="#e8bd45",E.lineWidth=18,E.strokeRect(14,14,740,740),E.fillStyle="#ffd632",E.beginPath();for(let q=0;q<10;q++){let ae=-Math.PI/2+q*Math.PI/5,ne=q%2?70:182;E.lineTo(384+Math.cos(ae)*ne,250+Math.sin(ae)*ne)}E.fill(),E.textAlign="center",E.font="bold 58px serif",E.fillText("CH\u1EE6 T\u1ECACH",384,510),E.font="bold 86px serif",E.fillText("H\u1ED2 CH\xCD MINH",384,610),E.font="34px serif",E.fillText("Kh\xF4ng c\xF3 g\xEC qu\xFD h\u01A1n \u0111\u1ED9c l\u1EADp, t\u1EF1 do",384,694);let H=new rn(M);H.colorSpace=Rt,H.anisotropy=8,t(1.22,1.22,.05,u,S,N,v-.03),e(new Bt(1.14,1.14),d({map:H,emissive:16777215,emissiveMap:H,emissiveIntensity:.18,roughness:.6}),S,N,v+.002)}function W(S,N,v,M){let E=M.kieu==="tran"?3.22:2.75;t(1.95,E,.07,c,S,N+E/2,v-.55);for(let q of[-1,1])t(.09,E+.05,.12,l,S+q*.98,N+E/2+.025,v-.53);p(S,N,v,1.75,.8,.98);let H=N+1.03;M.bac?L(S,N+1.95,v-.47):M.kieu==="tran"?(t(.82,.28,.46,l,S,H+.14,v-.24),em({parent:i,mesh:e,x:S,y:H+.28,z:v-.24,k:.84}),g(M.chu,S,N+3.03,v-.47,1.45,.3)):(t(.7,.28,.3,l,S,H+.14,v-.22),y(S,H+.28,v-.22,.82,M.kieu),g(M.chu,S,N+2.42,v-.47,1.45,.36)),_(S,H,v+(M.kieu==="tran"?.3:.14),M.kieu==="tran"?.34:.55);for(let q of[-1,1])O(S+q*1.14,N,v+.12,.92);for(let q of[-1,1])m(S+q*.74,H,v-.22,.6);C(S-(M.bac?.6:.5),H,v-.2,M.bac?.6:.75,M.bac),x(S+.5,H,v-.12,.75),j(S+(M.kieu==="tran"?-.31:.04),H,v+.3,M.kieu==="tran"?.58:.72),$(S-.54,H,v+.18,.85),te(S+.56,H,v+.22,.85)}function G(S,N,v){p(S,N,v,2.3,.7,.72)}function V(S,N,v,M,E){let H=new Ye;H.position.set(S,N,v),H.scale.setScalar(M);let q={},ae={hoa:()=>C(-.98,0,-.17,.62,E==="co"?M<1?!0:"cuctrang":"cucvang"),qua:()=>x(-.55,0,-.14,.72),banh:()=>X(.56,0,-.17,1.05),tra:()=>oe(.97,0,-.17,.72),ruou:()=>j(-.66,0,.19,.66),co:()=>E==="co"?se(0,0,.02):B(0,0,.04,1.25),trau:()=>te(.62,0,.18,.9),ma:()=>ee(.98,0,.18,.95)};for(let ne in ae){let ue=i.children.length;ae[ne]();let le=new Ye;for(let Se of i.children.slice(ue))le.add(Se);i.add(H),H.add(le),le.visible=!1,q[ne]=le}return q}return{mamDang:V,denNhat:R,denDung:O,dong:D,tick:I,tra:oe,mamQua:x,loHoa:C,banhChung:X,xoiGa:B,oan:$,trauCau:te,ruou:j,tienVang:ee,tuong:y,baiVi:b,banBen:W,banLe:G}}function bu({mesh:i,mat:e,x:t=0,y:n=0,z:s=0,k:r=.2,ry:o=0,parent:a}){let c=new Ye;c.position.set(t,n,s),c.rotation.y=o,c.scale.setScalar(r),a.add(c);let l=new st(1,He?56:96,He?20:36,0,Math.PI*2,0,Math.PI/2),u=l.attributes.position,f=[[-.7,0],[-.36,0],[0,0],[.36,0],[.7,0]];for(let _ of[-1,1])for(let m of[-.54,-.19,.18,.53])f.push([m,_*.5]);for(let _=0;_<u.count;_++){let m=u.getX(_),g=u.getY(_),A=u.getZ(_),F=Math.hypot(m,A),P=1;if(F<.82){let w=9,T=9;for(let[C,X]of f){let B=Math.hypot(m-C,A-X);B<w?(T=w,w=B):B<T&&(T=B)}P=T-w<.055?.93:1.02+Math.max(0,.16-w)*.22+(Math.abs(w-.1)<.018?-.022:0)}else F<.87?P=.925:P=(Math.atan2(A,m)/(Math.PI*2)*22+22)%1<.09?.95:1.035;u.setXYZ(_,m*P*1.18,g*P*.66,A*P*.96)}l.computeVertexNormals(),i(l,e,0,.34,0,c);let h=i(new dt(1,.085,8,He?44:88),e,0,.34,0,c);h.rotation.x=Math.PI/2,h.scale.set(1.18,.96,1);let d=(_,m,g,A,F)=>{let P=i(new st(_,20,14),e,m,g,A,c);return F&&P.scale.set(...F),P};d(1,0,.3,0,[1.04,.2,.82]);let p=(_,m,g)=>{let A=new zt(_.map(x=>new J(...x))),F=new Wt(A,14,1,12),P=F.attributes.position,w=new J,T=new J;for(let x=0;x<=14;x++){A.getPointAt(x/14,T);let C=m+(g-m)*(x/14);for(let X=0;X<=12;X++){let B=x*13+X;w.fromBufferAttribute(P,B).sub(T).multiplyScalar(C).add(T),P.setXYZ(B,w.x,w.y,w.z)}}F.computeVertexNormals(),i(F,e,0,0,0,c)};p([[.95,.36,0],[1.28,.42,0],[1.46,.62,0],[1.56,.74,0]],.27,.19);for(let _ of[0,1]){let m=i(new dt(.245-_*.03,.025,6,20),e,1.2+_*.12,.4+_*.09,0,c);m.rotation.set(0,Math.PI/2,0),m.rotateX(.5+_*.2)}d(.25,1.66,.77,0,[1.3,.88,.98]),d(.14,1.92,.72,0,[1.1,.75,1]),p([[2.04,.71,-.07],[1.86,.66,-.2],[1.62,.66,-.23]],.016,.012),p([[2.04,.71,.07],[1.86,.66,.2],[1.62,.66,.23]],.016,.012);for(let _ of[-1,1])d(.062,1.74,.85,_*.19),p([[1.64,.9,_*.2],[1.76,.945,_*.2],[1.86,.87,_*.17]],.035,.015),d(.024,2.05,.76,_*.05);for(let _ of[1,-1])for(let m of[-1,1]){let g=_*.72,A=g+_*.36;p([[g,.34,m*.6],[g+_*.22,.3,m*.95],[A,.1,m*1.02]],.24,.17),d(.19,A+.04,.09,m*1.03,[1.25,.52,1.05]);for(let F=-1;F<=1;F++){let P=i(new cn(.04,.16,8),e,A+.29,.05,m*1.03+F*.11,c);P.rotation.z=-Math.PI/2-.2}}return p([[-1.05,.34,0],[-1.34,.22,0],[-1.55,.08,.1]],.12,.015),c}function cm({S:i,mesh:e,bx:t,cyl:n,lathe:s,ball:r,tube:o,rb:a,inst:c,wood:l,lacq:u,gold:f,bronze:h,M:d,V3:p}){let _=new Pt({color:13144380,metalness:1,roughness:.25,clearcoat:.5,envMapIntensity:1.6}),m=I=>d({color:I,roughness:.55,side:pt}),g=m(10687502),A=m(14263580),F=d({color:14205850,roughness:.7}),P=(I,y,b,L=0)=>{let W=new Ye;return W.position.set(I,y,b),W.rotation.y=L,i.add(W),W},w=(I,y,b,L,W,G,V,S=!0)=>{let N=e(new dt(I,y,He?6:10,He?20:40),b,L,W,G,V);return S&&(N.rotation.x=Math.PI/2),N},T=d({color:16756800,emissive:16747040,emissiveIntensity:7}),x=(I,y,b,L,W=9,G=!1)=>{if(He&&!G)return;let V=new vi(16754768,L,W,1.7);V.position.set(I,y,b),i.add(V)};function C(I,y,b,L,W,G,V=i){t(L,.1,W,l,I,y+G,b,V),t(L-.05,.03,W-.02,f,I,y+G-.07,b,V);let S=_n(L-.2,.42,(N,v,M)=>{Gn(N,0,0,v,M,M*.2),Ln(N,M*.3,M/2,v/2-M*.35,M/2,M*.14,4),Ln(N,v/2+M*.35,M/2,v-M*.3,M/2,M*.14,4),bi(N,v/2,M/2,M*.3)},{depth:.04});S.position.set(I,y+G-.31,b+W/2-.08),V.add(S);for(let N of[-1,1])for(let v of[-1,1])t(.13,G-.05,.13,l,I+N*(L/2-.1),y+(G-.05)/2,b+v*(W/2-.1),V),t(.18,.1,.18,f,I+N*(L/2-.1),y+.05,b+v*(W/2-.1),V)}function X(I,y,b,L=1){let W=_u({parent:i,mat:h,matNoi:_});W.position.set(I,y,b),W.scale.setScalar(L),e(n(.2*L,.2*L,.02,32),d({color:9274745,roughness:1}),I,y+.29*L,b);for(let G=-3;G<=3;G++)e(n(.006,.006,.4,6),u,I+G*.025*L,y+.46*L,b-Math.abs(G)*.008),e(r(.011),T,I+G*.025*L,y+.46*L+.2,b-Math.abs(G)*.008)}function B(I,y,b,L=1){e(s([[0,0],[.15,0],[.12,.05],[.04,.14],[.08,.24],[.03,.36],[.035,.52],[.11,.58],[0,.57]]),_,I,y,b).scale.setScalar(L),e(n(.045,.048,.32,16),u,I,y+.73*L,b).scale.setScalar(L),e(r(.028),T,I,y+.93*L,b).scale.set(L,L*2,L)}function $(I,y,b,L=1){let W=P(I,y,b);W.scale.setScalar(L);for(let G=0;G<3;G++){let V=G*Math.PI*2/3+Math.PI/2,S=Math.cos(V),N=Math.sin(V);o([[S*.15,.25,N*.15],[S*.21,.14,N*.21],[S*.16,.02,N*.16]],.055,.03,_,W,12,8)}e(s([[0,.16],[.16,.17],[.28,.3],[.26,.42],[.19,.48],[.25,.54],[.2,.58],[.12,.7],[.04,.76],[0,.76]],64),_,0,0,0,W),w(.27,.012,f,0,.36,0,W);for(let G of[-1,1])o([[G*.24,.42,0],[G*.37,.48,0],[G*.37,.64,0],[G*.25,.6,0]],.034,.022,_,W,20,8);e(r(.07),_,0,.83,0,W)}function te(I,y,b,L,W){let G=P(I,y,b);G.scale.set(W*L,L,L),bu({mesh:e,mat:h,y:-.005,k:.21,parent:G});for(let V of[-1,1])o([[.02,.2,V*.05],[-.05,.42,V*.05],[0,.66,V*.05]],.018,.026,_,G,12,8);e(r(.14),_,-.03,.72,0,G).scale.set(1.25,.82,.8);for(let V of[-1,1])for(let S=0;S<5;S++)o([[.06-S*.02,.8-S*.04,V*.1],[-.15,.76-S*.05,V*.14],[-.33,.62-S*.04,V*.1]],.024,.004,_,G,10,6);o([[.06,.75,0],[.2,.86,0],[.12,1,0],[.08,1.14,0],[.13,1.22,0]],.055,.024,_,G,32,10),e(r(.04),_,.14,1.23,0,G).scale.x=1.3,o([[.17,1.23,0],[.33,1.19,0]],.018,.003,_,G,8,6),e(r(.035),f,.34,1.19,0,G)}function j(I,y,b,L,W,G){e(a(W+.1,G+.1,.08),f,y,b,L-.03);let V=_n(W,G,(S,N,v)=>{Gn(S,0,0,N,v,v*.17),[...I].reverse().forEach((M,E,H)=>Qn(S,M,N/2+(E-(H.length-1)/2)*v*.72,v*.52,v*.5))},{depth:.06});V.position.set(y,b,L+.02),i.add(V)}function ee(I,y,b,L,W,G){e(a(W+.07,G+.07,.07),f,y,b,L-.03);let V=_n(W,G,(S,N,v)=>{Gn(S,0,0,N,v,N*.15),[...I].forEach((M,E)=>Qn(S,M,N/2,v*.1+E*v*.8/(I.length-1),N*.54))},{depth:.045});V.position.set(y,b,L+.02),i.add(V)}function oe(I,y,b){o([[I,y+.75,b],[I,y+.3,b]],.008,.008,l,i,2,5);let L=P(I,y,b);e(r(.24),d({color:12851215,emissive:11016712,emissiveIntensity:.9,roughness:.5}),0,0,0,L).scale.y=.85;for(let W of[-1,1])e(n(.1,.1,.05,20),f,0,W*.21,0,L);for(let W=-3;W<=3;W++)e(n(.005,.005,.22,4),A,W*.018,-.34,0,L)}let se=am({S:i,mesh:e,bx:t,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:l,lacq:u,gold:f,bronze:h,brass:_,M:d,altar:C,batHuong:X,den:B,hoanh:j,grp:P}),re={};{C(0,.67,-.6,2.7,.85,1.05),X(0,.67+1.1,-.45,.9),$(0,.67+1.1,-.8,.55);for(let S of[-1,1])B(S*.82,.67+1.1,-.6,.8),te(S*1.85,.67,-.5,1.25,-S);se.ruou(.04,.67+1.1,-.24,.8),se.trauCau(-.3,.67+1.1,-.72,.9);for(let S of[-1,1])se.denNhat(S*1.18,.67+1.1,-.45,.85);se.banLe(0,.67,.62),re.tien=se.mamDang(0,.67+.77,.62,1,"xoi"),se.banBen(-7.2,.67,.3,{chu:"\u5A01\u9748\u986F\u8D6B",kieu:"quan"}),se.banBen(7.2,.67,.3,{chu:"\u798F\u5FB7\u6B63\u795E",kieu:"ong"}),e(s([[0,0],[.12,0],[.07,.1],[.2,.14],[0,.13]]),_,.52,.67+1.1,-.5);for(let S=0;S<9;S++)e(r(.065),d({color:[15235343,14267946,8824878,12788250][S%4],roughness:.45}),.52+Math.cos(S*.8)*(S<6?.11:.04),.67+1.27+(S<6?0:.09),-.5+Math.sin(S*.8)*(S<6?.1:.04));se.loHoa(-.52,.67+1.1,-.5,1,"cucvang");let y=d({color:13215850,roughness:.9});for(let S of[-1,1])for(let N of[3]){let v=S*7.2;for(let M=-1;M<=1;M++)t(.72,.13,1.6,l,v+M*.735,.67+.55,N);t(2.26,.07,1.66,l,v,.67+.46,N);for(let M of[-1,1])for(let E of[-1,1])e(s([[0,0],[.13,0],[.07,.08],[.12,.3],[.09,.43],[0,.43]],20),l,v+M*.98,.67,N+E*.68);t(1.7,.012,1.2,y,v,.67+.622,N);for(let M of[-1,1])t(1.7,.006,.1,g,v,.67+.63,N+M*.52);t(.5,.035,.34,u,v,.67+.65,N),e(r(.085),d({color:7027238,roughness:.3}),v-.1,.67+.74,N).scale.y=.8,o([[v-.03,.67+.73,N],[v+.04,.67+.77,N]],.014,.008,d({color:7027238}),i,4,6);for(let M of[-1,1])e(n(.035,.025,.05,12),d({color:15659244,roughness:.15}),v+.15,.67+.695,N+M*.08)}{let S=P(-6.7,.67,-1.45,.5);for(let v of[-1,1])o([[v*.5,0,.35],[v*.42,1,0]],.07,.06,l,S,6,8),o([[v*.5,0,-.35],[v*.42,1,0]],.07,.06,l,S,6,8);let N=new Ye;N.position.y=1.35,N.rotation.x=Math.PI/2,S.add(N),e(s([[.52,-.42],[.63,-.2],[.66,0],[.63,.2],[.52,.42]],48),u,0,0,0,N);for(let v of[-1,1]){e(n(.52,.52,.02,48),F,0,v*.42,0,N),w(.53,.035,f,0,v*.41,0,N);for(let M=0;M<28;M++)e(r(.026),f,Math.cos(M/28*6.283)*.565,v*.35,Math.sin(M/28*6.283)*.565,N)}o([[.62,.05,.5],[.3,.9,.55]],.03,.02,l,S,4,8),e(r(.08),g,.3,.9,.55,S)}let b=(S,N,v,M,E)=>{let H=P(S,.67,N,v);for(let q of[-1,1])t(.11,E,.11,l,q*M/2,E/2,0,H),t(.18,.1,.62,l,q*M/2,.05,0,H),e(r(.09),f,q*M/2,E+.06,0,H);return o([[-M/2-.2,E-.04,0],[-M/4,E+.08,0],[0,E+.02,0],[M/4,E+.08,0],[M/2+.2,E-.04,0]],.075,.075,u,H,24,10),w(.1,.018,f,0,E+.18,0,H,!1),H};{let S=b(6.7,-1.45,-.45,1.35,1.95),N=e(s([[0,.13],[.11,.12],[.16,.06],[.44,.04],[.52,.01],[.52,-.07],[.49,-.07],[.48,-.02],[0,-.01]],56),_,0,1.05,0,S);N.rotation.x=Math.PI/2;for(let v of[.26,.38])w(v,.008,h,0,1.05,.05,S,!1);for(let v of[-1,1])o([[v*.3,1.45,0],[v*.45,1.94,0]],.01,.01,g,S,2,5)}{let S=b(4.95,-1.8,0,1.3,1.85),N=new Mn;N.moveTo(-.52,-.2),N.quadraticCurveTo(-.55,.08,-.34,.1),N.quadraticCurveTo(-.22,.36,0,.37),N.quadraticCurveTo(.22,.36,.34,.1),N.quadraticCurveTo(.55,.08,.52,-.2),N.quadraticCurveTo(.3,-.04,.16,-.2),N.quadraticCurveTo(0,-.02,-.16,-.2),N.quadraticCurveTo(-.3,-.04,-.52,-.2),e(new $n(N,{depth:.06,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3}),_,0,1.12,-.03,S),w(.1,.016,f,0,1.19,.07,S,!1),e(r(.04),f,0,1.19,.07,S),o([[0,1.5,0],[0,1.84,0]],.012,.012,g,S,2,6)}{let S=b(-4.95,-1.8,0,1.2,1.95);e(s([[.4,0],[.42,.06],[.34,.16],[.3,.55],[.24,.7],[.1,.78],[0,.79]],56),h,0,.75,0,S);for(let[N,v]of[[.41,.8],[.31,1.12],[.29,1.3]])w(N,.018,_,0,v,0,S);w(.09,.03,h,0,1.6,0,S,!1),o([[0,1.67,0],[0,1.94,0]],.014,.014,g,S,2,6)}let L=(S,N,v,M)=>{let E=new Mn;return S.forEach((H,q)=>q?E.lineTo(H[0],H[1]):E.moveTo(H[0],H[1])),e(new $n(E,{depth:.014,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),_,N,v,-.007,M)},W=(S,N,v,M=.3,E=.04)=>e(new cn(E,M,4),_,S,N+M/2+.03,0,v),G=(S,N,v,M)=>L([[.02*M,.02],[.14*M,-.06],[.2*M,.1],[.14*M,.27],[.02*M,.17],[.09*M,.1]],S,N,v),V=[(S,N,v)=>{L([[-.028,.04],[-.028,.46],[0,.56],[.028,.46],[.028,.04]],S,N,v),t(.17,.03,.05,f,S,N+.04,0,v)},(S,N,v)=>L([[-.02,0],[-.03,.34],[.03,.56],[.17,.6],[.1,.46],[.12,.3],[.06,.12],[.03,0]],S,N,v),(S,N,v)=>{e(r(.11),_,S,N+.14,0,v);for(let M=0;M<8;M++){let E=M*.785;e(new cn(.022,.08,6),_,S+Math.cos(E)*.13,N+.14+Math.sin(E)*.13,0,v).rotation.z=E-Math.PI/2}W(S,N+.22,v,.12,.03)},(S,N,v)=>{G(S,N+.04,v,1),G(S,N+.04,v,-1),W(S,N+.24,v,.2)},(S,N,v)=>{o([[S,N,0],[S-.07,N+.14,0],[S+.07,N+.28,0],[S-.05,N+.42,0],[S,N+.56,0]],.028,.004,_,v,24,6)},(S,N,v)=>{W(S,N,v,.42),G(S,N,v,1),G(S,N,v,-1)},(S,N,v)=>{o([[S-.14,N+.3,0],[S-.11,N+.1,0],[S,N+.04,0],[S+.11,N+.1,0],[S+.14,N+.3,0]],.018,.012,_,v,24,6),W(S,N,v,.4,.028)},(S,N,v)=>{W(S,N+.06,v,.36,.06),e(n(.012,.07,.14,8),g,S,N+.02,0,v)},(S,N,v)=>{t(.34,.05,.05,_,S,N+.06,0,v);for(let M=-3;M<=3;M++)e(new cn(.018,.14,6),_,S+M*.052,N+.15,0,v)},(S,N,v)=>{W(S,N,v,.3),o([[S,N+.14,0],[S+.15,N+.2,0],[S+.18,N+.08,0],[S+.11,N+.02,0]],.022,.004,_,v,16,6)},(S,N,v)=>{L([[-.02,0],[-.04,.2],[-.02,.5],[.1,.64],[.09,.48],[.2,.44],[.1,.34],[.11,.14],[.03,0]],S,N,v),e(r(.04),f,S,N,0,v)},(S,N,v)=>{G(S,N+.06,v,1),W(S,N+.2,v,.16,.03),t(.11,.1,.03,_,S-.07,N+.14,0,v)},(S,N,v)=>{for(let M of[-1,1])e(r(.065),_,S+M*.075,N+.16,0,v),o([[S,N,0],[S+M*.075,N+.12,0]],.012,.012,_,v,4,6);W(S,N+.12,v,.22,.025)},(S,N,v)=>{for(let M of[-1,1])o([[S,N+.02,0],[S+M*.08,N+.22,0],[S+M*.17,N+.3,0],[S+M*.17,N+.19,0]],.02,.005,_,v,20,6);W(S,N,v,.34,.025)},(S,N,v)=>{e(s([[0,0],[.04,.02],[.07,.16],[.02,.36],[0,.42]],16),_,S,N+.04,0,v)},(S,N,v)=>{let M=e(new vn(.17,24,Math.PI*.08,Math.PI*.84),A,S,N+.04,0,v);M.scale.y=1.7;for(let E=0;E<5;E++){let H=.3+E*.63;o([[S,N+.04,.012],[S+Math.cos(H)*.17,N+.04+Math.sin(H)*.29,.012]],.006,.006,f,v,2,5)}},(S,N,v)=>{for(let M=0;M<6;M++){let E=new Ye;E.position.set(S,N+.1,0),E.rotation.y=M*1.047,v.add(E),e(new cn(.045,.24,4),f,0,.09,.06,E).rotation.x=.38}e(r(.055),g,S,N+.18,0,v)},(S,N,v)=>{e(new dt(.11,.018,He?5:8,He?16:32),_,S,N+.17,0,v);for(let M=0;M<6;M++){let E=M*1.047;e(new cn(.022,.1,6),_,S+Math.cos(E)*.17,N+.17+Math.sin(E)*.17,0,v).rotation.z=E-Math.PI/2}}];for(let S of[-1,1]){let N=P(S*8.72,.67,1.7,-S*Math.PI/2);t(3.5,.12,.34,l,0,.2,0,N),t(3.5,.1,.18,l,0,1.2,0,N),t(3.5,.03,.2,f,0,1.27,0,N);for(let v of[-1,0,1])t(.1,1.35,.14,l,v*1.72,.68,-.04,N),e(r(.07),f,v*1.72,1.4,-.04,N);for(let v=0;v<9;v++){let M=-1.52+v*.38;e(n(.022,.022,2.05,8),u,M,1.12,.05,N);let E=new Ye;E.position.set(0,0,.05),N.add(E),w(.04,.014,f,M,2.16,0,E),e(n(.004,.065,.18,8),g,M,2.05,0,E),V[(S>0?9:0)+v](M,2.16,E)}}for(let S of[-1,1])for(let[N,v,M]of[[2.15,A,.34],[2.65,g,.28]]){let E=P(S*N,.67,-2.15);e(n(.2,.26,.16,16),l,0,.08,0,E),e(n(.022,.022,2.5,8),u,0,1.3,0,E),e(new Ft(M,M,.46,32,1,!0),v,0,2.2,0,E),e(new cn(M,.2,32,1,!0),v,0,2.53,0,E),e(new Ft(M*1.02,M*1.02,.12,32,1,!0),v===g?A:g,0,1.91,0,E);for(let H of[1.97,2.43])w(M,.012,f,0,H,0,E);e(r(.06),f,0,2.67,0,E)}for(let S of[-3.7,3.7])oe(S,.67+2.3,3.6);x(0,.67+2.4,1.6,10,11,!0),x(-6.5,.67+2.3,1,5,8),x(6.5,.67+2.3,1,5,8)}{t(3.6,.16,1.3,l,0,1.22+.08,-8.9-.2),C(0,1.22+.16,-8.9,2.6,.85,1.05);let b=1.22+1.21;X(0,b+.05,-8.9+.15,.95),t(.5,.26,.36,l,0,b+.18,-8.9-.2),$(0,b+.31,-8.9-.2,.6);for(let L of[-1,1])B(L*.95,b+.05,-8.9,.85),te(L*1.85,1.22,-8.9+.1,1.35,-L),e(s([[0,0],[.1,0],[.065,.06],[.065,.36],[.09,.42],[0,.4]]),_,L*.62,b+.05,-8.9-.15);for(let L=-1;L<=1;L++)e(s([[0,0],[.04,0],[.065,.09],[0,.08]],20),_,L*.16,b+.05,-8.9+.34);t(3.3,3,.1,l,0,1.22+1.5,-8.9-.82),j("\u656C\u5982\u5728",0,1.22+2.6,-8.9-.72,2.2,.55),ee("\u6728\u51FA\u5343\u679D\u7531\u6709\u672C",1.48,1.22+1.35,-8.9-.72,.34,2.2),ee("\u6C34\u6D41\u842C\u6D3E\u6EAF\u5F9E\u6E90",-1.48,1.22+1.35,-8.9-.72,.34,2.2),se.loHoa(-.52,b+.05,-8.9-.05,.9,"cuctrang"),se.oan(.5,b+.05,-8.9+.02,1.25),se.tra(.5,b+.05,-8.9+.28,.9);for(let L of[-1,1])se.denNhat(L*1.18,b+.05,-8.9+.1,.9);se.banLe(0,1.22,-7.55),re.trung=se.mamDang(0,1.22+.77,-7.55,1,"co"),se.banBen(-6.2,1.22,-8.9-.25,{chu:"\u9673\u671D\u986F\u8056",kieu:"tran"}),se.banBen(6.2,1.22,-8.9-.25,{bac:!0});for(let L of[-3.1,3.1])oe(L,1.22+2.35,-6);x(0,1.22+2.5,-7,10,10,!0),x(-6.2,1.22+2,-8.9+.8,3,6),x(6.2,1.22+2,-8.9+.8,3,6)}{let b=P(0,2.7199999999999998,-19);if(b.scale.setScalar(.5),jp(b),He){let G=[];b.traverse(V=>V.isPointLight&&G.push(V)),G.forEach(V=>V.parent.remove(V))}re.hau=se.mamDang(0,1.77+.54,-18.55,.66,"co");let L=new Ye;L.position.set(0,.85,-.98),b.add(L),t(1.15,.14,.5,f,0,.07,0,L),t(1,.16,.42,u,0,.22,0,L);for(let G of[-1,1])t(.09,.62,.09,f,G*.46,.6,-.13,L),t(.08,.3,.08,f,G*.46,.44,.16,L),o([[G*.46,.62,-.15],[G*.5,.6,.05],[G*.48,.64,.18],[G*.56,.76,.24]],.055,.035,f,L,20,8),e(r(.065),f,G*.58,.79,.26,L);o([[-.55,.95,-.14],[-.3,1.02,-.14],[0,1.22,-.14],[.3,1.02,-.14],[.55,.95,-.14]],.05,.05,f,L,32,10);let W=_n(.44,.92,(G,V,S)=>{Gn(G,0,0,V,S,V*.14),[..."\u5B8B\u65CF\u5148\u7956\u795E\u4F4D"].forEach((N,v)=>Qn(G,N,V/2,S*.13+v*S*.148,V*.4))},{depth:.04});W.position.set(0,.78,-.02),L.add(W);for(let G of[-3.05,3.05])t(.9,.12,.6,l,G,1.77+.9,-19),t(.8,.9,.5,u,G,1.77+.45,-19),t(.62,.34,.4,l,G,1.77+1.13,-19),w(.08,.012,f,G,1.77+1.13,-18.79,i,!1);t(7.4,3.1,.06,d({map:l.map,color:9071192,roughness:.6}),0,1.77+1.55,-19.63);for(let G of[-1,1]){let V=G*1.85;t(.66,.85,.52,u,V,1.77+.425,-18.8),t(.72,.06,.58,f,V,1.77+.88,-18.8),se.tuong(V,1.77+.91,-18.8,1,"quan");let S=G*4.6;C(S,1.77,-19,1.75,.8,1);let N=1.77+1.05;for(let v=-1;v<=1;v++)se.baiVi(S+v*.46,N,-19.22+Math.abs(v)*.04,"\u5148\u7956\u795E\u4F4D",v?.82:.98);j(G<0?"\u5DE6\u662D":"\u53F3\u7A46",S,1.77+2.35,-19.55,.95,.4),X(S,N,-18.9,.55);for(let v of[-1,1])B(S+v*.74,N,-19.1,.6);se.mamQua(S-.5,N,-18.85,.7),se.loHoa(S+.52,N,-18.9,.7,!0),se.ruou(S+.03,N,-18.68,.65)}for(let G of[-1,1])se.denDung(G*1.28,1.77,-18.55,1),se.denDung(G*4.6+G*1.1,1.77,-18.8,.95);x(0,1.77+2.6,-16.8,10,10,!0),x(0,1.77+1.2,-17.7,3,5)}if(se.dong(),Za)for(let[I,y]of[[-1,"dao"],[1,"mai"]])M0(i,I*1.2,1.77,-.86,1.15,y),M0(i,I*1.24,2.48,-9.28,1.15,y),yo(i,I*2.7,0,9.1,1.25,y),yo(i,I*5.6,0,9.3,1.05,"quat"),yo(i,I*2.7,.67,4.6,.95,y),yo(i,I*3.4,0,27.6,1.35,y),yo(i,I*5,0,27.8,1.1,"quat");let he=d({color:10262410,roughness:.75}),K=d({color:14673628,roughness:.15}),Z=d({color:7027238,roughness:.35}),U=(I,y,b)=>{e(r(.11),Z,I,y+.085,b).scale.y=.8,e(n(.05,.06,.03,12),Z,I,y+.18,b),o([[I+.08,y+.08,b],[I+.19,y+.15,b]],.02,.011,Z,i,4,6),e(new dt(.06,.013,He?4:6,He?10:16),Z,I-.13,y+.09,b);for(let[L,W]of[[.26,.13],[-.24,.17],[.05,-.27]])e(n(.042,.03,.06,14),K,I+L,y+.03,b+W)};for(let[I,y]of[[-8.2,17.2],[8.4,18.2]]){e(s([[0,0],[.38,0],[.22,.14],[.19,.55],[.3,.66],[0,.66]],32),he,I,0,y),e(n(.72,.68,.11,48),he,I,.72,y),U(I,.78,y);for(let b=0;b<4;b++){let L=b*1.571+.6;e(s([[0,0],[.2,0],[.27,.12],[.28,.26],[.22,.42],[0,.44]],24),he,I+Math.cos(L)*1.08,0,y+Math.sin(L)*1.08)}}let R=d({color:12032597,roughness:.55}),O=d({color:9204278,roughness:.6}),D=(I,y,b=.042)=>{o([I,y],b,b,R,i,6,8);for(let L of[.04,.5,.96])e(r(b*1.18),O,I[0]+(y[0]-I[0])*L,I[1]+(y[1]-I[1])*L,I[2]+(y[2]-I[2])*L)};for(let[I,y]of[[-7.4,12],[7.2,12.4]]){for(let b of[-1,1])for(let L of[-1,1])D([I+b*.95,0,y+L*.52],[I+b*.95,.5,y+L*.52],.05);for(let b of[-1,1])D([I-1.05,.46,y+b*.55],[I+1.05,.46,y+b*.55],.05),D([I-.95,.18,y+b*.52],[I+.95,.18,y+b*.52],.028);for(let b=0;b<17;b++)t(.095,.028,1.14,R,I-.98+b*.1225,.52,y);U(I-.35,.54,y);for(let b=0;b<2;b++){let L=e(new vn(.24,24,.5,2.2),d({color:14206868,roughness:.8,side:pt}),I+.45,.545+b*.008,y+.15);L.rotation.x=-Math.PI/2}}return{tick:se.tick,dang:re}}var lm=[["trong","Tr\u1ED1ng \u0111\u1EA1i","Tr\u1ED1ng \u0111\xE1nh m\u1EDF \u0111\u1EA7u v\xE0 gi\u1EEF nh\u1ECBp cho bu\u1ED5i t\u1EBF, b\xE1o cho con ch\xE1u t\u1EC1 t\u1EF1u.",-6.7,2,-1.45,1.5,2,1.5,"trong"],["chuong","Chu\xF4ng \u0111\u1ED3ng","Ti\u1EBFng chu\xF4ng tr\u1EA7m ng\xE2n, nh\u1EAFc m\u1ECDi ng\u01B0\u1EDDi l\u1EAFng l\xF2ng tr\u01B0\u1EDBc khi h\xE0nh l\u1EC5.",-4.95,1.75,-1.8,1.3,1.9,.8,"chuong"],["chieng","Chi\xEAng \u0111\u1ED3ng","Chi\xEAng \u0111i c\xF9ng tr\u1ED1ng trong nghi th\u1EE9c t\u1EBF, \u0111i\u1EC3m nh\u1ECBp m\u1ED7i tu\u1EA7n l\u1EC5.",6.7,1.75,-1.45,1.4,2,.9,"chieng"],["khanh","Kh\xE1nh \u0111\u1ED3ng","Kh\xE1nh \u0111\u1ED3ng \xE2m v\u1EDBi ch\u1EEF \u201Ckh\xE1nh\u201D ngh\u0129a l\xE0 m\u1EEBng, g\u1EEDi mong \u01B0\u1EDBc ph\xFAc l\xE0nh.",4.95,1.8,-1.8,1.4,1.8,.7,"khanh"],["huongan","H\u01B0\u01A1ng \xE1n ti\u1EC1n \u0111\u01B0\u1EDDng","B\xE0n d\xE2ng h\u01B0\u01A1ng, n\u01A1i con ch\xE1u \u0111\u1EE9ng l\u1EC5 tr\u01B0\u1EDBc khi v\xE0o trong.",0,1.5,-.6,2.2,1.6,.9,"huong1"],["phan","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",7.2,1.2,3,2.3,.9,1.7],["phan2","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",-7.2,1.2,3,2.3,.9,1.7],["chong","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",-7.4,.5,12,2.2,.9,1.3],["chong2","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",7.2,.5,12.4,2.2,.9,1.3],["banda","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",-8.2,.6,17.2,2.4,1.2,2.4],["banda2","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",8.4,.6,18.2,2.4,1.2,2.4],["hac","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",1.6,1.7,-.5,.9,2.1,.8],["hac2","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",-1.6,1.7,-.5,.9,2.1,.8],["batbuu","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",8.72,2,1.7,.8,2.8,3.6],["batbuu2","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",-8.72,2,1.7,.8,2.8,3.6],["tan","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",2.4,2.3,-2.15,1,2.6,.6],["tan2","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",-2.4,2.3,-2.15,1,2.6,.6],["congdong","Ban c\xF4ng \u0111\u1ED3ng","Th\u1EDD chung c\xE1c v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u656C\u5982\u5728 (K\xEDnh nh\u01B0 t\u1EA1i): k\xEDnh c\u1EA9n nh\u01B0 ng\u01B0\u1EDDi \u0111ang c\xF2n \u0111\xF3.",0,2.7,-9,3.2,3,1.2],["baivi","H\u1EADu cung: long ngai, b\xE0i v\u1ECB","N\u01A1i t\xF4n nghi\xEAm nh\u1EA5t, \u0111\u1EB7t b\xE0i v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u5FB7\u6D41\u5149 (\u0110\u1EE9c l\u01B0u quang): \u0111\u1EE9c c\u1EE7a t\u1ED5 ti\xEAn to\u1EA3 s\xE1ng m\xE3i.",0,3.3,-19.3,2.4,2.6,.8],["giapha","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",3.05,2.7,-19,.9,1.3,.7],["giapha2","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",-3.05,2.7,-19,.9,1.3,.7],["luhuong","L\u01B0 h\u01B0\u01A1ng ngo\xE0i s\xE2n","N\xE9n h\u01B0\u01A1ng \u0111\u1EA7u ti\xEAn k\xEDnh tr\u1EDDi \u0111\u1EA5t v\xE0 ti\xEAn t\u1ED5 tr\u01B0\u1EDBc khi v\xE0o nh\xE0 th\u1EDD.",0,1.4,11.2,2.4,2.2,2,"huong0"],["binhphong","B\xECnh phong","Ch\u1EAFn tr\u01B0\u1EDBc s\xE2n theo quan ni\u1EC7m phong thu\u1EF7, gi\u1EEF s\u1EF1 k\xEDn \u0111\xE1o, t\u1EE5 kh\xED l\xE0nh.",0,1.6,16.6,4,2.8,.8],["bia","Bia c\xF4ng \u0111\u1EE9c","Ghi c\xF4ng nh\u1EEFng ng\u01B0\u1EDDi \u0111\xF3ng g\xF3p d\u1EF1ng v\xE0 tu s\u1EEDa nh\xE0 th\u1EDD.",-9.2,1.5,13.5,1.6,2.6,1.6],["lau","L\u1EA7u ho\xE1 v\xE0ng","N\u01A1i ho\xE1 v\xE0ng m\xE3 sau khi l\u1EC5 xong.",9.6,1.5,9.5,1.7,2.8,1.7],["thanlinh","Ban Th\u1EA7n linh","Th\u1EDD th\u1EA7n linh cai qu\u1EA3n \u0111\u1EA5t \u0111ai n\u01A1i d\u1EF1ng nh\xE0 th\u1EDD. Ho\xE0nh phi \u5A01\u9748\u986F\u8D6B (Uy linh hi\u1EC3n h\xE1ch).",-7.2,1.9,.3,1.9,2.4,.9],["thodia","Ban Th\u1ED5 \u0111\u1ECBa","Th\u1EDD Th\u1ED5 c\xF4ng, Th\u1ED5 \u0111\u1ECBa tr\xF4ng coi, gi\u1EEF y\xEAn \u0111\u1EA5t h\u01B0\u01A1ng ho\u1EA3. Ho\xE0nh phi \u798F\u5FB7\u6B63\u795E (Ph\xFAc \u0111\u1EE9c ch\xEDnh th\u1EA7n).",7.2,1.9,.3,1.9,2.4,.9],["anhhung","Ban Anh h\xF9ng d\xE2n t\u1ED9c","T\u01B0\u1EDFng nh\u1EDB \u0110\u1EE9c Th\xE1nh Tr\u1EA7n H\u01B0ng \u0110\u1EA1o v\xE0 c\xE1c b\u1EADc anh h\xF9ng c\xF3 c\xF4ng gi\u1EEF n\u01B0\u1EDBc. Ho\xE0nh phi \u9673\u671D\u986F\u8056 (Tr\u1EA7n tri\u1EC1u hi\u1EC3n th\xE1nh).",-6.2,2.5,-9.15,1.9,2.6,.9],["bacho","Ban th\u1EDD B\xE1c H\u1ED3","Con ch\xE1u t\u01B0\u1EDFng nh\u1EDB c\xF4ng \u01A1n Ch\u1EE7 t\u1ECBch H\u1ED3 Ch\xED Minh.",6.2,2.5,-9.15,1.9,2.6,.9],["chieumuc","Ban t\u1EA3 chi\xEAu","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn tr\xE1i theo l\u1ED1i chi\xEAu m\u1EE5c.",-4.6,2.9,-19,1.8,1.8,.8],["chieumuc2","Ban h\u1EEFu m\u1EE5c","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn ph\u1EA3i theo l\u1ED1i chi\xEAu m\u1EE5c.",4.6,2.9,-19,1.8,1.8,.8],["cong","C\u1ED5ng nh\xE0 th\u1EDD","\u5B8B\u65CF\u7960\u5802 (T\u1ED1ng t\u1ED9c t\u1EEB \u0111\u01B0\u1EDDng): nh\xE0 th\u1EDD h\u1ECD T\u1ED1ng. Con ch\xE1u b\u01B0\u1EDBc qua c\u1ED5ng l\xE0 v\u1EC1 v\u1EDBi c\u1ED9i ngu\u1ED3n.",0,4.1,29.5,3.2,1.4,1],["ho","H\u1ED3 b\xE1n nguy\u1EC7t","M\u1EB7t n\u01B0\u1EDBc tr\u01B0\u1EDBc nh\xE0 th\u1EDD, theo quan ni\u1EC7m x\u01B0a l\xE0 n\u01A1i t\u1EE5 ph\xFAc. Trong h\u1ED3 c\xF3 sen, s\xFAng v\xE0 \u0111\xE0n c\xE1 koi.",0,.3,36.5,12,.6,6]],EM={ho:"ho",thanlinh:"thanlinh",thodia:"thodia",anhhung:"anhhung",bacho:"bacho",chieumuc:"chieumuc2",luhuong:"luhuong",chiengtrong:"chieng",trongchuong:"trong",trungduong:"congdong",haucung:"baivi",tdtrong:"huongan"},CM={trong:"\u0110\xE1nh tr\u1ED1ng",chuong:"Th\u1EC9nh chu\xF4ng",chieng:"\u0110\xE1nh chi\xEAng",khanh:"G\xF5 kh\xE1nh",huong0:"Th\u1EAFp h\u01B0\u01A1ng",huong1:"Th\u1EAFp h\u01B0\u01A1ng"};function um({S:i,C:e,R:t,box:n,sun:s,hemi:r,skyMat:o,smokeT:a,sunDir:c}){let l,u=()=>(l=l||new(window.AudioContext||window.webkitAudioContext),l.resume(),l);function f(b,L,W){let G=u(),V=G.currentTime,S=G.createGain();S.gain.value=W,S.connect(G.destination);for(let[N,v,M,E]of L)for(let H of[0,E||1.3]){let q=G.createOscillator(),ae=G.createGain();q.frequency.value=b*N+H,ae.gain.setValueAtTime(1e-4,V),ae.gain.exponentialRampToValueAtTime(v/2,V+.012),ae.gain.exponentialRampToValueAtTime(1e-4,V+M),q.connect(ae).connect(S),q.start(V),q.stop(V+M)}}function h(b=0){let L=u(),W=L.currentTime+b,G=L.createOscillator(),V=L.createGain();G.frequency.setValueAtTime(125,W),G.frequency.exponentialRampToValueAtTime(52,W+.35),V.gain.setValueAtTime(.9,W),V.gain.exponentialRampToValueAtTime(.001,W+1.1),G.connect(V).connect(L.destination),G.start(W),G.stop(W+1.15);let S=L.createBuffer(1,L.sampleRate*.25,L.sampleRate),N=S.getChannelData(0);for(let H=0;H<N.length;H++)N[H]=(Math.random()*2-1)*Math.pow(1-H/N.length,3);let v=L.createBufferSource(),M=L.createBiquadFilter(),E=L.createGain();M.type="lowpass",M.frequency.value=700,E.gain.value=.5,v.buffer=S,v.connect(M).connect(E).connect(L.destination),v.start(W)}let d={trong(){[0,.55,1,1.3].forEach(h)},chuong(){f(148,[[1,1,8],[2,.5,6],[2.76,.35,4],[5.4,.15,2.2]],.3)},chieng(){f(98,[[1,1,6,.8],[1.48,.55,5,2.1],[2.09,.45,4,3.2],[2.56,.3,3,4],[3.9,.14,1.8,6]],.32)},khanh(){f(392,[[1,1,4],[2.32,.5,2.6],[3.86,.28,1.6],[6.1,.1,.8]],.22)}},p=[],_=new Et({color:16738848,emissive:16730632,emissiveIntensity:1.6}),m=new Et({color:6964514,roughness:.9}),g={huong0:[0,1.82,11.65,1.05],huong1:[0,2,-.28,.85],huong2:[0,2.74,-8.75,.85],huong3:[0,2.86,-18.99,.45]};function A(b){if(p.some(v=>v.k===b))return!1;let[L,W,G,V]=g[b],S=[-.045,0,.045].map(v=>{let M=new Ye;M.position.set(L+v*V,W,G),M.scale.setScalar(V),M.rotation.z=-v*1.6;let E=new ot(new Ft(.0055,.0055,1,6),m),H=new ot(new st(.0075,8,6),_);return M.add(E,H),i.add(M),{g:M,body:E,tip:H}}),N=Array.from({length:60},()=>{let v=new yi(new si({map:a,transparent:!0,depthWrite:!1,opacity:0}));return i.add(v),v});return p.push({k:b,t:0,sticks:S,puffs:N,top:new J(L,W,G),s:V}),f(174,[[1,1,6],[2,.45,4],[2.76,.3,3]],.25),!0}let F=new jt({visible:!1}),P=lm.map(b=>{let L=new ot(new nn(b[6],b[7],b[8]),F);return L.position.set(b[3],b[4],b[5]),L.updateMatrixWorld(),L.userData.it=b,L}),w=document.getElementById("card"),T=document.getElementById("ct"),x=document.getElementById("cp"),C=document.getElementById("ca"),X=null;function B(b){if(X=b,!b){w.hidden=!0;return}T.textContent=b[1],x.textContent=b[2],C.hidden=!b[9],b[9]&&(C.textContent=CM[b[9]]),w.hidden=!1}let $=[];function te(b){let L=new ot(new dt(.45,.012,8,48),new jt({color:16767370,transparent:!0}));L.position.set(b[3],b[4],b[5]+b[8]/2),i.add(L),$.push({m:L,t:0})}function j(){if(!X||!X[9])return;let b=X[9];try{d[b]?(d[b](),te(X)):A(b)||(x.textContent="H\u01B0\u01A1ng \u0111ang ch\xE1y, xin \u0111\u1EE3i t\xE0n r\u1ED3i th\u1EAFp ti\u1EBFp.")}catch{}}C.onclick=j,document.getElementById("cx").onclick=()=>B(null);let ee=new wa,oe=null;n.addEventListener("pointerdown",b=>oe=[b.clientX,b.clientY]),n.addEventListener("pointerup",b=>{if(!oe||Math.hypot(b.clientX-oe[0],b.clientY-oe[1])>8)return;let L=n.getBoundingClientRect();ee.setFromCamera(new Me((b.clientX-L.left)/L.width*2-1,-((b.clientY-L.top)/L.height)*2+1),e);let W=ee.intersectObjects(P,!1).find(V=>V.distance<45);if(!W){B(null);return}let G=W.object.userData.it;B(G),d[G[9]]&&j()});let se=new Ye;se.visible=!1,i.add(se);let re=[],he=(b,L=0)=>new Et({color:b,roughness:.6,side:pt,emissive:b,emissiveIntensity:L}),K=he(8001296),Z=he(14263872,.15),U=[12588046,2062906,15909402,1919644,15789280];function R(b,L,W){let G=new Ye;G.position.set(b,0,L),se.add(G);let V=new ot(new Ft(.035,.05,4.2,8),K);V.position.y=2.1,G.add(V);let S=new Bt(1.1,1.1,14,14);S.translate(.6,0,0);let N=new Ye;N.position.y=3.45,G.add(N);let v=[1.16,.86,.6,.38,.18].map((E,H)=>{let q=S.clone(),ae=new ot(q,he(U[(W+H)%5]));return q.translate(-.6,0,0),q.scale(E,E,1),q.translate(.64,0,0),ae.userData.base=q.attributes.position.array.slice(),ae.userData.off=H*.004,ae.castShadow=H===0,N.add(ae),ae}),M=new ot(new cn(.07,.3,8),Z);M.position.y=4.35,G.add(M),re.push({layers:v,ph:W*1.7,side:b<0?1:-1})}[-1,1].forEach(b=>[8.8,11.4,14.6,17.6,21.6,25.6].forEach((L,W)=>R(b*5.9,L,W+(b>0?2:0)))),[-1,1].forEach((b,L)=>R(b*7.2,30.3,L*3));let O=he(13637644,.9);for(let b of[9.6,15.2,22.6])for(let L=0;L<=16;L++){let W=-12+L*1.5,G=5-.6*Math.sin(L/16*Math.PI),V=new ot(new st(.17,16,12),O);V.scale.y=.85,V.position.set(W,G-.18,b),se.add(V);for(let S of[-1,1]){let N=new ot(new Ft(.07,.07,.04,10),Z);N.position.set(W,G-.18+S*.15,b),se.add(N)}if(L<16){let S=W+1.5,N=5-.6*Math.sin((L+1)/16*Math.PI),v=new ot(new Ft(.008,.008,Math.hypot(1.5,N-G),4),K);v.position.set((W+S)/2,(G+N)/2,b),v.rotation.z=Math.PI/2+Math.atan2(N-G,1.5),se.add(v)}}let D=new Ye;D.visible=!1,i.add(D);for(let[b,L,W,G,V]of He?[[0,4.2,31.2,14,9],[0,3,12,16,20]]:[[-5,1.5,9,6,8],[5,1.5,9,6,8],[-5,1.5,14.2,6,8],[5,1.5,14.2,6,8],[0,4.2,31.2,14,9],[0,2.3,11.2,8,9],[-5,1.5,22,6,9],[5,1.5,22,6,9]]){let S=new vi(16752704,G,V,1.7);S.position.set(b,L,W),D.add(S)}let I={sun:s.color.getHex(),si:s.intensity,hi:r.intensity,hc:r.color.getHex(),env:i.environmentIntensity,exp:t.toneMappingExposure,fog:i.fog.color.getHex()};function y(b){let L=b==="dem";o.uniforms.night.value=L?1:0,s.color.setHex(L?9349344:I.sun),s.intensity=L?.55:I.si,r.color.setHex(L?3820152:I.hc),r.intensity=L?.35:I.hi,i.environmentIntensity=L?.16:I.env,t.toneMappingExposure=L?1.1:I.exp,i.fog.color.setHex(L?725284:I.fog),D.visible=L,se.visible=b==="gio"}return{mode:y,thap:A,stop(b){let L=EM[b];B(L?lm.find(W=>W[0]===L):null)},tick(b,L){for(let W=$.length-1;W>=0;W--){let G=$[W];G.t+=b,G.m.scale.setScalar(1+G.t*2.2),G.m.material.opacity=Math.max(0,1-G.t),G.m.quaternion.copy(e.quaternion),G.t>1&&(i.remove(G.m),$.splice(W,1))}for(let W=p.length-1;W>=0;W--){let G=p[W];G.t+=b;let V=Math.min(1,G.t/1.5),S=Math.min(1,Math.max(0,(G.t-1.5)/18)),N=.46*(1-.9*S);for(let v of G.sticks)v.g.position.y=G.top.y+(1-V)*.4,v.body.scale.y=N,v.body.position.y=N/2,v.tip.position.y=N,v.tip.visible=S<1;G.puffs.forEach((v,M)=>{let E=(L*.8+M*.067)%4,H=E/4;v.position.set(G.top.x+Math.sin(E*2+M)*.12*H+H*H*.3,G.top.y+N*G.s+E*.45,G.top.z+Math.cos(E*1.7+M)*.1*H);let q=(.025+H*.36)*(.5+G.s*.5);v.scale.set(q,q*1.6,1),v.material.opacity=V>=1&&S<1?Math.min(1,H*8)*(1-H)*.4:0}),G.t>23&&(G.sticks.forEach(v=>i.remove(v.g)),G.puffs.forEach(v=>i.remove(v)),p.splice(W,1))}if(se.visible)for(let W of re)for(let G of W.layers){let V=G.geometry.attributes.position,S=G.userData.base;for(let N=0;N<V.count;N++){let v=S[N*3];V.setZ(N,Math.sin(v*5-L*4+W.ph)*.13*v+G.userData.off),V.setX(N,v*W.side)}V.needsUpdate=!0,G.geometry.computeVertexNormals()}}}}function hm(i){let e=new Map,t=new Map,n=i.clone();return fm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function fm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)fm(i.children[n],e.children[n],t)}var wu=class extends Di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new C0(t)}),this.register(function(t){return new R0(t)}),this.register(function(t){return new P0(t)}),this.register(function(t){return new z0(t)}),this.register(function(t){return new G0(t)}),this.register(function(t){return new k0(t)}),this.register(function(t){return new L0(t)}),this.register(function(t){return new N0(t)}),this.register(function(t){return new D0(t)}),this.register(function(t){return new U0(t)}),this.register(function(t){return new E0(t)}),this.register(function(t){return new F0(t)}),this.register(function(t){return new I0(t)}),this.register(function(t){return new B0(t)}),this.register(function(t){return new O0(t)}),this.register(function(t){return new w0(t)}),this.register(function(t){return new Au(t,Mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Au(t,Mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new V0(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=os.extractUrlBase(e);o=os.resolveURL(l,this.path)}else o=os.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new jr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===xm){try{o[Mt.KHR_BINARY_GLTF]=new H0(e)}catch(f){s&&s(f);return}r=JSON.parse(o[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new J0(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Mt.KHR_MATERIALS_UNLIT:o[f]=new A0;break;case Mt.KHR_DRACO_MESH_COMPRESSION:o[f]=new W0(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:o[f]=new X0;break;case Mt.KHR_MESH_QUANTIZATION:o[f]=new q0;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function RM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Qt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},w0=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Xe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],On);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ir(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new vi(u),l.distance=f;break;case"spot":l=new Ma(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},A0=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return jt}extendParams(e,t,n){let s=[];e.color=new Xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],On),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(s)}},E0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},C0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(r,r)}return Promise.all(s)}},R0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},P0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},I0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},L0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],On)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Rt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},N0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},D0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(r[0],r[1],r[2],On),Promise.all(s)}},U0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},F0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(r[0],r[1],r[2],On),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Rt)),Promise.all(s)}},O0=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},B0=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Qt(this.parser,e,this.name)!==null?Pt:null}extendMaterialParams(e,t){let n=Qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},z0=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},G0=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},k0=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Au=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},V0=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ai.TRIANGLES&&l.mode!==ai.TRIANGLE_STRIP&&l.mode!==ai.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(let p of f){let _=new rt,m=new J,g=new Tt,A=new J(1,1,1),F=new $s(p.geometry,p.material,h);for(let w=0;w<h;w++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,w),c.SCALE&&A.fromBufferAttribute(c.SCALE,w),F.setMatrixAt(w,_.compose(m,g,A));let P=null;for(let w in c)if(w==="_COLOR_0"){let T=c[w];F.instanceColor=new Qi(T.array,T.itemSize,T.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(P===null){let x=F.geometry;P=new ft,P.name=x.name;for(let C in x.attributes)P.setAttribute(C,x.attributes[C]);for(let C in x.morphAttributes)P.morphAttributes[C]=x.morphAttributes[C];x.index!==null&&P.setIndex(x.index),P.morphTargetsRelative=x.morphTargetsRelative;for(let C of x.groups)P.addGroup(C.start,C.count,C.materialIndex);x.boundingBox!==null&&(P.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(P.boundingSphere=x.boundingSphere.clone()),P.drawRange.start=x.drawRange.start,P.drawRange.count=x.drawRange.count,P.userData=Object.assign({},x.userData),F.geometry=P}let T=c[w];P.setAttribute(w,new Qi(T.array,T.itemSize,T.normalized))}Yt.prototype.copy.call(F,p),this.parser.assignFinalMaterial(F),d.push(F)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},xm="glTF",$a=12,dm={JSON:1313821514,BIN:5130562},H0=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-$a,r=new DataView(e,$a),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===dm.JSON){let l=new Uint8Array(e,$a+o,a);this.content=n.decode(l)}else if(c===dm.BIN){let l=$a+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},W0=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let f=K0[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=K0[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=vo[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let _=d.attributes[p],m=c[p];m!==void 0&&(_.normalized=m)}f(d)},a,l,On,h)})})}},X0=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},q0=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},Eu=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,p=e*l,_=p-l,m=-2*d+3*h,g=d-h,A=1-m,F=g-h+f;for(let P=0;P!==a;P++){let w=o[_+P+a],T=o[_+P+c]*u,x=o[p+P+a],C=o[p+P]*u;r[P]=A*w+F*T+m*x+g*C}return r}},PM=new Tt,Y0=class extends Eu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return PM.fromArray(r).normalize().toArray(r),r}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pm={9728:Ht,9729:fn,9984:io,9985:xl,9986:Da,9987:Fi},mm={33071:ti,33648:Ur,10497:Fn},S0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},K0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},IM={CUBICSPLINE:void 0,LINEAR:qs,STEP:Xs},T0={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function LM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wn})),i.DefaultMaterial}function ur(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function NM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function DM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function UM(i){let e,t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+b0(t.attributes):e=i.indices+":"+b0(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+b0(i.targets[n]);return e}function b0(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Z0(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function FM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var OM=new rt,J0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new RM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new _a(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ur(r,a,s),Gi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(os.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=S0[s.type],a=vo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new $t(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=S0[s.type],l=vo[s.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,m;if(d&&d!==f){let g=Math.floor(h/d),A="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,F=t.cache.get(A);F||(_=new l(a,g*d,s.count*d/u),F=new Js(_,d/u),t.cache.add(A,F)),m=new ys(F,c,h%d/u,p)}else a===null?_=new l(s.count*c):_=new l(a,h,s.count*c),m=new $t(_,c,p);if(s.sparse!==void 0){let g=S0.SCALAR,A=vo[s.sparse.indices.componentType],F=s.sparse.indices.byteOffset||0,P=s.sparse.values.byteOffset||0,w=new A(o[1],F,s.sparse.count*g),T=new l(o[2],P,s.sparse.count*c);a!==null&&(m=new $t(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,C=w.length;x<C;x++){let X=w[x];if(m.setX(X,T[x*c]),c>=2&&m.setY(X,T[x*c+1]),c>=3&&m.setZ(X,T[x*c+2]),c>=4&&m.setW(X,T[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=pm[h.magFilter]||fn,u.minFilter=pm[h.minFilter]||Fi,u.wrapS=mm[h.wrapS]||Fn,u.wrapT=mm[h.wrapT]||Fn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ht&&u.minFilter!==fn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(m){let g=new dn(m);g.needsUpdate=!0,d(g)}),t.load(os.resolveURL(h,r.path),_,void 0,p)})})}let f=u.then(function(h){return l===!0&&a.revokeObjectURL(c),Gi(h,o),h.userData.mimeType=o.mimeType||FM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Yr,zn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new qr,zn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Et}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Mt.KHR_MATERIALS_UNLIT]){let f=s[Mt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],On),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Rt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=pt);let u=r.alphaMode||T0.OPAQUE;if(u===T0.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===T0.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==jt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==jt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==jt){let f=r.emissiveFactor;a.emissive=new Xe().setRGB(f[0],f[1],f[2],On)}return r.emissiveTexture!==void 0&&o!==jt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Gi(f,r),t.associations.set(f,{materials:e}),r.extensions&&ur(s,f,r),f})}createUniqueName(e){let t=Gt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return gm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=UM(l),f=s[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=gm(new ft,l,t),l.mode===ai.TRIANGLE_STRIP?h=h.then(d=>m0(d,ka)):l.mode===ai.TRIANGLE_FAN&&(h=h.then(d=>m0(d,ro))),s[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?LM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let _=u[d],m=o[d],g,A=l[d];if(m.mode===ai.TRIANGLES||m.mode===ai.TRIANGLE_STRIP||m.mode===ai.TRIANGLE_FAN||m.mode===void 0){let F=r.isSkinnedMesh===!0,P=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");F&&P===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=F&&P?new ea(_,A):new ot(_,A),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ai.LINES)g=new na(_,A);else if(m.mode===ai.LINE_STRIP)g=new js(_,A);else if(m.mode===ai.LINE_LOOP)g=new ia(_,A);else if(m.mode===ai.POINTS)g=new sa(_,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&DM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Gi(g,r),m.extensions&&ur(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&ur(s,f[0],r),f[0];let h=new Ye;r.extensions&&ur(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hn(ru.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new rs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let f=o[l];if(f){a.push(f);let h=new rt;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ta(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],p=s.samplers[d.sampler],_=d.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,A=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",A)),l.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],_=f[3],m=f[4],g=[];for(let F=0,P=h.length;F<P;F++){let w=h[F],T=d[F],x=p[F],C=_[F],X=m[F];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let B=n._createAnimationTracks(w,T,x,C,X);if(B)for(let $=0;$<B.length;$++)g.push(B[$])}let A=new tr(r,void 0,g);return Gi(A,s),A})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,OM)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new J().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Wr:l.length>1?u=new Ye:l.length===1?u=l[0]:u=new Yt,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Gi(u,r),r.extensions&&ur(n,u,r),r.matrix!==void 0){let f=new rt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ye;n.name&&(r.name=s.createUniqueName(n.name)),Gi(r,n),n.extensions&&ur(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++){let h=c[u];h.parent!==null?r.add(hm(h)):r.add(h)}let l=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof zn||h instanceof dn)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Es[r.path]===Es.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Es[r.path]){case Es.weights:u=ns;break;case Es.rotation:u=is;break;case Es.translation:case Es.scale:u=Ts;break;default:n.itemSize===1?u=ns:u=Ts;break}let f=s.interpolation!==void 0?IM[s.interpolation]:qs,h=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let _=new u(c[d]+"."+Es[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Z0(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof is?Y0:Eu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function BM(i,e,t){let n=e.attributes,s=new Bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new J(c[0],c[1],c[2]),new J(l[0],l[1],l[2])),a.normalized){let u=Z0(vo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new J,c=new J;for(let l=0,u=r.length;l<u;l++){let f=r[l];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let _=Z0(vo[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new kn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function gm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=K0[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return gt.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),Gi(i,e),BM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?NM(i,e.targets,t):i})}var Je=(i=0,e=0,t=0)=>new J(i,e,t),_m={nam:{ao:["#14306e","#d9b45a"],quan:15525850,khan:1055816,hai:1314828,ta:.62,nu:!1,cao:1.69},nu:{ao:["#b3122a","#f2cc6a"],quan:16052198,khan:12721203,hai:9310752,ta:.84,nu:!0,hoa:!0,xoa:!0,traiXoan:.11,cao:1.62},cu:{ao:["#560d14","#d4a84a"],quan:15525850,khan:1708046,hai:1314828,ta:.66,nu:!1,cao:1.66,gia:!0},be:{ao:["#e59a12","#b3121c"],quan:12065312,khan:12721186,hai:9310752,ta:.6,nu:!1,cao:1.05,co:.8,dauTo:1.17,be:!0},gai:{ao:["#d92f66","#ffd9a0"],quan:16183528,khan:0,hai:9310752,ta:.72,nu:!0,hoa:!0,cao:1.02,co:.79,dauTo:1.17,be:!0}};function zM(i,e,t){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,512,512),s.globalAlpha=.05,s.strokeStyle="#fff";for(let a=0;a<512;a+=4)s.beginPath(),s.moveTo(a,0),s.lineTo(a,512),s.stroke();let r=(a,c,l,u)=>{if(s.save(),s.translate(a,c),s.globalAlpha=u,s.strokeStyle=s.fillStyle=e,s.lineWidth=l*.08,t==="sen"){for(let[f,h]of[[0,1],[-.55,.88],[.55,.88],[-1.1,.7],[1.1,.7]])s.save(),s.translate(0,l*.35),s.rotate(f),s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(l*.38,-l*h*.35,l*.2,-l*h*.95,0,-l*h*1.15),s.bezierCurveTo(-l*.2,-l*h*.95,-l*.38,-l*h*.35,0,0),s.stroke(),s.restore();s.beginPath(),s.moveTo(-l*.8,l*.55),s.quadraticCurveTo(0,l*.95,l*.8,l*.55),s.stroke()}else{for(let f of[1,.84])s.beginPath(),s.arc(0,0,l*f,0,6.2832),s.stroke();s.font="bold "+Math.round(l*1.15)+"px serif",s.textAlign="center",s.textBaseline="middle",s.fillText("\u58FD",0,l*.05)}s.restore()};for(let a=0;a<=4;a++)for(let c=0;c<=4;c++)r(c*128+a%2*64,a*128,36,.6),r(c*128+a%2*64+64,a*128+64,8,.4);let o=new rn(n);return o.wrapS=o.wrapT=Fn,o.colorSpace=Rt,o.anisotropy=4,o}var ki=(i,e=.6,t={})=>new Et(Object.assign({color:i,roughness:e,side:pt},t)),GM=(i,e={})=>new Pt(Object.assign({color:i,roughness:.55,sheen:.45,sheenRoughness:.35,sheenColor:16773328,side:pt},e)),Zt=(i,e,t)=>{let n=new ot(e,t);return n.frustumCulled=!1,i.add(n),n},Mo=(i,e,t=24,n=8)=>new Wt(new zt(i),t,e,n);function ym(i,e,t){let n=new Et({roughness:.62,metalness:.05,normalMap:e,side:pt});return e&&n.normalScale.set(.45,.45),n.onBeforeCompile=s=>{s.uniforms.gam={value:i},s.vertexShader=`attribute vec3 cho; attribute vec3 huong; varying vec3 vCho; varying vec3 vHuong;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCho = cho; vHuong = huong;`),s.fragmentShader=`uniform sampler2D gam; varying vec3 vCho; varying vec3 vHuong;
`+s.fragmentShader.replace("#include <map_fragment>","vec3 w = pow(abs(normalize(vHuong)), vec3(6.0)); w /= (w.x + w.y + w.z); float b = "+t.toFixed(4)+`;
 vec4 c = texture2D(gam, vCho.zy * b) * w.x + texture2D(gam, vCho.xz * b) * w.y + texture2D(gam, vCho.xy * b) * w.z; diffuseColor.rgb *= c.rgb;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.08;`)},n.customProgramCacheKey=()=>"gam"+t,n}function kM(i,e,t){let n;e.traverse(R=>{R.isSkinnedMesh&&!n&&(n=R)});let s=[];e.traverse(R=>{R.isSkinnedMesh&&s.push(R)}),e.updateMatrixWorld(!0);let r=R=>e.getObjectByName("Bip01_"+R),o=R=>r(R).getWorldPosition(Je()),a=o("Neck").y,c=o("Pelvis").y,l=a/152;if(t.traiXoan&&r("MUpperLip")){let R=o("MUpperLip").y,O=Je(),D=(y,b,L)=>{let W=Math.max(0,Math.min(1,(L-y)/(b-y)));return W*W*(3-2*W)},I=new Set;for(let y of s){let b=y.geometry.attributes.position,L=y.matrixWorld.clone().invert();if(!I.has(b)){I.add(b);for(let W=0;W<b.count;W++){if(O.fromBufferAttribute(b,W).applyMatrix4(y.matrixWorld),O.y>R+6||O.y<R-13||Math.abs(O.x)>10)continue;let G=D(R+6,R-1.5,O.y)*(1-.6*D(R-4,R-13,O.y));O.x*=1-t.traiXoan*G,O.applyMatrix4(L),b.setXYZ(W,O.x,O.y,O.z)}b.needsUpdate=!0}}}if(t.xoa){let R=o("Head").z-8.5,O=o("Head").y,D=Je(),I=new Set;for(let y of s){let b=y.geometry.attributes.position,L=y.matrixWorld.clone().invert();if(!I.has(b)){I.add(b);for(let W=0;W<b.count;W++)D.fromBufferAttribute(b,W).applyMatrix4(y.matrixWorld),!(D.y<O||D.z>R)&&(D.z=R+(D.z-R)*.2,D.applyMatrix4(L),b.setXYZ(W,D.x,D.y,D.z));b.needsUpdate=!0}}}let u=["L","R"].map(R=>[o(R+"_Thigh"),o(R+"_Calf")]),f=zM(t.ao[0],t.ao[1],t.hoa?"sen":"tho"),h=s.map(R=>{let O=R.geometry,D=O.attributes.position.count,I=new Float32Array(D*3),y=new Float32Array(D*3),b=new Array(D),L=new Array(D),W=new ut().getNormalMatrix(R.matrixWorld),G=Je(),V=Je(),S=O.attributes.skinIndex,N=O.attributes.skinWeight;for(let v=0;v<D;v++){G.fromBufferAttribute(O.attributes.position,v).applyMatrix4(R.matrixWorld),V.fromBufferAttribute(O.attributes.normal,v).applyMatrix3(W).normalize(),G.toArray(I,v*3),V.toArray(y,v*3);let M=0,E=-1;for(let q=0;q<4;q++)N.getComponent(v,q)>E&&(E=N.getComponent(v,q),M=S.getComponent(v,q));let H=R.skeleton.bones[M].name.replace("Bip01_","");L[v]=H,b[v]=/Hand|Finger/.test(H)?"tay":/Foot|Toe/.test(H)?"giay":/Thigh|Calf/.test(H)||H==="Pelvis"&&G.y<c-3*l?"quan":/Spine|Pelvis|Clavicle|UpperArm|Forearm/.test(H)?G.y<a+1.5*l||!/Spine2|Clavicle/.test(H)?"ao":"da":/Neck/.test(H)&&G.y<a+.5*l?"ao":"da"}return{m:R,g:O,n:D,cho:I,huong:y,loai:b,bone:L}}),d=null;for(let R of[].concat(n.material))R.name==="body"&&(d=R);let p=ym(f,d&&d.normalMap,1/(34*l)),_=new Et({color:t.quan,roughness:.5,normalMap:d&&d.normalMap,side:pt,emissive:t.quan,emissiveIntensity:.07});_.normalScale.set(.4,.4);let m=ki(t.hai,.32,{metalness:.15,emissive:t.hai,emissiveIntensity:.1});for(let R of h){let O=[].concat(R.m.material),D=R.g.index.array,I=R.g.groups.length?R.g.groups:[{start:0,count:D.length,materialIndex:0}],y=[...O,p,_,m],b=y.map(()=>[]);for(let S of I)for(let N=S.start;N<S.start+S.count;N+=3){let v=D[N],M=D[N+1],E=D[N+2],H=[R.loai[v],R.loai[M],R.loai[E]],q=H[0]===H[1]||H[0]===H[2]?H[0]:H[1],ae=O[S.materialIndex].name==="opacity";b[ae?S.materialIndex:q==="ao"?O.length:q==="quan"?O.length+1:q==="giay"?O.length+2:S.materialIndex].push(v,M,E)}let L=[];R.g.clearGroups(),b.forEach((S,N)=>{if(S.length){R.g.addGroup(L.length,S.length,N);for(let v of S)L.push(v)}}),R.g.setIndex(L),R.m.material=y,R.g.setAttribute("cho",new $t(R.cho,3)),R.g.setAttribute("huong",new $t(R.huong,3));let W=R.m.matrixWorld.clone().invert(),G=Je(),V=Je();for(let S=0;S<R.n;S++){let N=R.loai[S];if(N!=="quan"&&N!=="ao")continue;G.fromArray(R.cho,S*3),V.fromArray(R.huong,S*3);let v=.35;if(N==="quan"){let M=Math.max(0,Math.min(1,(c-G.y)/c));v=.3+M*M*(t.nu?2.6:2.2),V.y*=.15}if(G.addScaledVector(V,v*l),N==="quan"){let M=G.x>=0?u[0]:u[1];if(G.y>M[1].y&&G.y<c+8){let E=Math.max(0,Math.min(1,(M[0].y-G.y)/(M[0].y-M[1].y))),H=M[0].x+(M[1].x-M[0].x)*E,q=M[0].z+(M[1].z-M[0].z)*E,ae=G.x-H,ne=G.z-q,ue=Math.hypot(ae,ne),le=(8.4-1.6*E)*l;ue>le&&(G.x=H+ae*le/ue,G.z=q+ne*le/ue)}}G.applyMatrix4(W),R.g.attributes.position.setXYZ(S,G.x,G.y,G.z)}R.g.attributes.position.needsUpdate=!0}for(let R of h)for(let O of[].concat(R.m.material))O===p||O===_||O===m||O.map&&(O.emissive.set(16777215),O.emissiveMap=O.map,O.emissiveIntensity=.1,O.map.anisotropy=4);let g=(R,O)=>{for(let D of h)for(let I=0;I<D.n;I++)R(D,I)&&O(D.cho[I*3],D.cho[I*3+1],D.cho[I*3+2])},A=R=>{let O=new Bn,D=Je();return g(R,(I,y,b)=>O.expandByPoint(D.set(I,y,b))),O},F=(R,O)=>(i.add(O),O.updateMatrixWorld(!0),r(R).attach(O),O),P=()=>new Ye,w=ki(15779936,.28,{metalness:.75,emissive:3811328}),T=ki(t.ao[1],.4,{metalness:.35,emissive:t.ao[1],emissiveIntensity:.12}),x=c+9*l,C=A((R,O)=>/Spine|Pelvis|Thigh/.test(R.bone[O])&&Math.abs(R.cho[O*3+1]-x)<4*l),X=A((R,O)=>/Pelvis|Thigh|Spine/.test(R.bone[O])&&Math.abs(R.cho[O*3+1]-(c-5*l))<5*l),B=t.ta*(x-6),$=(X.max.z+X.min.z)/2,te=(C.max.x-C.min.x)/2+.25,j=(X.max.x-X.min.x)/2+2.2,ee=ym(f,null,1/(34*l)),oe=[1,-1].map(R=>{let O=P();i.add(O);let D=(R>0?C.max.z-$:$-C.min.z)+.3,I=(R>0?X.max.z-$:$-X.min.z)+1.3,y=(v,M)=>{let E=M*B,H=Math.min(1,E/(16*l)),q=(v-.5)*2*(1.48-M*.5),ae=te+(j-te)*H+M*(t.nu?3:5),ne=D+(I-D)*H+M*2.5;return Je(Math.sin(q)*ae*R,-E+Math.abs(v-.5)*M*3,Math.pow(Math.max(0,Math.cos(q)),.3)*ne*R*(1+Math.sin(v*19)*.02*M))},b=28,L=20,W=[],G=[],V=[],S=[];for(let v=0;v<=L;v++)for(let M=0;M<=b;M++){let E=y(M/b,v/L);W.push(E.x,E.y,E.z),G.push(E.x,E.y+x,E.z+$),V.push(M/b,v/L)}for(let v=0;v<L;v++)for(let M=0;M<b;M++){let E=v*(b+1)+M,H=E+b+1;S.push(E,H,E+1,H,H+1,E+1)}let N=new ft;N.setAttribute("position",new We(W,3)),N.setAttribute("uv",new We(V,2)),N.setIndex(S),N.computeVertexNormals(),N.setAttribute("cho",new We(G,3)),N.setAttribute("huong",N.attributes.normal.clone()),Zt(O,N,ee);for(let v of[0,1])Zt(O,Mo(Array.from({length:11},(M,E)=>y(v,E/10)),.3*l,30,5),T);return Zt(O,Mo(Array.from({length:21},(v,M)=>y(M/20,1)),.38*l,48,5),T),O}),se=A((R,O)=>/Neck|Spine2|Clavicle|Head/.test(R.bone[O])&&Math.abs(R.cho[O*3+1]-(a+2.5*l))<1.5*l&&Math.abs(R.cho[O*3])<9*l);{let R=P();R.position.copy(se.getCenter(Je())),R.position.y=a+2.2*l;let O=(se.max.x-se.min.x)/2+.25,D=(se.max.z-se.min.z)/2+.25,I=4.2*l;Zt(R,new Ft(.96,1.04,I,40,1,!0),ki(t.ao[0],.55)).scale.set(O,1,D);let y=Zt(R,new dt(1,.045,6,48),T);y.rotation.x=Math.PI/2,y.position.y=I/2,y.scale.set(O*.97,D*.97,4),F("Neck",R)}let re=(R,O)=>{let D=-1e9;return g((I,y)=>I.loai[y]==="ao"&&Math.abs(I.cho[y*3]-R)<2.6*l&&Math.abs(I.cho[y*3+1]-O)<2.6*l,(I,y,b)=>{b>D&&(D=b)}),D>-1e8?D:null},he=o("Spine2").y,K=[[0,a+1],[4,a-4],[9,a-10],[13.5,a-17],[14,a-28],[13,c+14]].map(([R,O])=>{let D=-R*l*(t.nu?.85:1),I=(O===a+1||O>he-30,O),y=re(D,I);return y===null?null:Je(D,I,y+.7)}).filter(Boolean);if(K.length>2){let R=new zt(K),O=P();Zt(O,new Wt(R,60,.28*l,6),T);for(let D of[.04,.24,.44,.64,.92]){let I=R.getPoint(D);Zt(O,new st(.95*l,12,10),w).position.set(I.x,I.y,I.z+.4)}F("Spine2",O)}let Z=A((R,O)=>R.bone[O]==="Head"||/Eye|Brow|Nose/.test(R.bone[O]));if(t.khan&&!t.xoa){let R=GM(t.khan,{emissive:t.khan,emissiveIntensity:.08}),O=P(),D=Z.max.y-7.6*l,I=A((S,N)=>(S.bone[N]==="Head"||/Brow/.test(S.bone[N]))&&S.cho[N*3+1]>D+.5*l),y=(I.max.x-I.min.x)/2+.35,b=(I.max.z-I.min.z)/2+.35,L=Z.max.y-D;O.position.set(0,D,(I.max.z+I.min.z)/2),O.rotation.x=-.1;let W=(S,N,v,M)=>Zt(O,Mo(Array.from({length:33},(E,H)=>{let q=H/32*6.2832;return Je(Math.sin(q)*y*v,S+Math.cos(q)*M,Math.cos(q)*b*v)}),N,80,8),R);for(let S=0;S<4;S++)W(S*1.05*l,.78*l,1.01-S*.006,(.2+S*.22)*l);for(let S of[-1,1])Zt(O,Mo([Je(S*y*.55,0,b*.88),Je(0,3*l,b*1.06),Je(-S*y*.25,4.6*l,b*.98)],.55*l),R);let G=Math.max(3,L-3*l+1.4),V=Zt(O,new st(1,36,14,0,6.2832,0,Math.PI/2),R);V.scale.set(y*1.015,G,b*1.015),V.position.y=3*l,Zt(O,new Ft(1,1,3.2*l,36,1,!0),R).scale.set(y*.995,1,b*.995),O.children[O.children.length-1].position.y=1.5*l,F("Head",O)}t.xoa&&U();function U(){let R=document.createElement("canvas");R.width=256,R.height=512;let O=R.getContext("2d");O.fillStyle="#150e0b",O.fillRect(0,0,256,512);for(let ne=0;ne<700;ne++){let ue=Math.random()*256,le=Math.random();O.strokeStyle=le>.93?"rgba(150,110,80,.55)":le>.5?"rgba(62,44,34,.6)":"rgba(4,3,2,.6)",O.lineWidth=.6+Math.random()*1.6,O.beginPath(),O.moveTo(ue,0),O.bezierCurveTo(ue+8,150,ue-8,330,ue+(Math.random()-.5)*14,512),O.stroke()}O.globalCompositeOperation="destination-out";for(let ne=0;ne<256;ne+=3){let ue=8+Math.random()*60;O.beginPath(),O.moveTo(ne-2,512),O.lineTo(ne+1.5,512-ue),O.lineTo(ne+5,512),O.fill()}let D=new rn(R);D.colorSpace=Rt,D.anisotropy=4;let I=new Et({map:D,roughness:.42,metalness:.08,alphaTest:.5,side:pt}),y=Z.max.y,b=a-33*l,L=y-b,W=A((ne,ue)=>ne.bone[ue]==="Head"&&ne.cho[ue*3+1]>a+6*l),G=(W.max.z+W.min.z)/2,V=(W.max.x-W.min.x)/2+.4,S=G-W.min.z+.4,N=ne=>{let ue=1e9;return g((le,Se)=>le.loai[Se]!=="tay"&&Math.abs(le.cho[Se*3])<7&&Math.abs(le.cho[Se*3+1]-ne)<2.5,(le,Se,Q)=>{Q<ue&&(ue=Q)}),ue<1e8?ue:G-8},v=ne=>{let ue=Math.max(0,Math.min(1,ne));return ue*ue*(3-2*ue)},M=30,E=26,H=[];for(let ne=0;ne<=M;ne++){let ue=ne/M,le=y-.2-ue*(L-.2),Se=v((a+9*l-le)/(12*l)),Q=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(le-(y-9*l))/(9.4*l)),2))),be=Math.min(N(le)-1.1,G-4);H.push({y:le,w:V*Q*(1-Se)+(11.5-5*v((ue-.6)/.4))*l*Se,d:S*Q*(1-Se)+3.2*Se,z:G*(1-Se)+(be+3.2)*Se,mo:2.05*(1-Se)+1.45*Se})}for(let[ne,ue]of[[0,1],[-.45,.9]]){let le=[],Se=[],Q=[];for(let ze=0;ze<=M;ze++){let xe=H[ze];for(let nt=0;nt<=E;nt++){let Ie=nt/E,Ve=(Ie-.5)*2*xe.mo;le.push(Math.sin(Ve)*xe.w*ue,xe.y,xe.z-Math.cos(Ve)*xe.d+ne*Math.min(1,ze/5)),Se.push(Ie*1.4+ne,1-ze/M)}}for(let ze=0;ze<M;ze++)for(let xe=0;xe<E;xe++){let nt=ze*(E+1)+xe,Ie=nt+E+1;Q.push(nt,Ie,nt+1,Ie,Ie+1,nt+1)}let be=new ft;be.setAttribute("position",new We(le,3)),be.setAttribute("uv",new We(Se,2)),be.setIndex(Q),be.computeVertexNormals(),D.wrapS=Fn;let Te=P();Zt(Te,be,I),F("Neck",Te)}let q=(ne,ue)=>{let le=-1e9;return g((Se,Q)=>Se.loai[Q]!=="tay"&&Math.abs(Se.cho[Q*3]-ne)<2.5&&Math.abs(Se.cho[Q*3+1]-ue)<2.5,(Se,Q,be)=>{be>le&&(le=be)}),le>-1e8?le:G};for(let ne of[-1,1]){let ue=[Je(ne*V*.86,y-7*l,G+S*.18),Je(ne*(V+.2),y-14*l,G+.8),Je(ne*6.4*l,a+1,q(ne*6.4,a+1)+.8),Je(ne*7.2*l,a-8*l,q(ne*7.2,a-8)+1),Je(ne*6.6*l,a-17*l,q(ne*6.6,a-17)+1)],le=new zt(ue),Se=[],Q=[],be=[],Te=24;for(let nt=0;nt<=Te;nt++){let Ie=le.getPoint(nt/Te),Ve=1.7*l*(1-.55*(nt/Te));Se.push(Ie.x-Ve,Ie.y,Ie.z-.3,Ie.x,Ie.y,Ie.z+.4,Ie.x+Ve,Ie.y,Ie.z-.3),Q.push(.1,1-nt/Te,.2,1-nt/Te,.3,1-nt/Te)}for(let nt=0;nt<Te;nt++)for(let Ie=0;Ie<2;Ie++){let Ve=nt*3+Ie,Y=Ve+3;be.push(Ve,Y,Ve+1,Y,Y+1,Ve+1)}let ze=new ft;ze.setAttribute("position",new We(Se,3)),ze.setAttribute("uv",new We(Q,2)),ze.setIndex(be),ze.computeVertexNormals();let xe=P();Zt(xe,ze,I),F("Neck",xe)}let ae=P();Zt(ae,new dt(1.5,.3,8,24),w).position.set(V*.92,y-7.5*l,G+S*.1),ae.children[0].rotation.y=Math.PI/2,F("Head",ae)}if(t.gia&&r("MUpperLip")){let R=ki(15131354,.8,{emissive:3815476}),O=o("MUpperLip"),D=o("MBottomLip"),I=P();for(let y of[-1,1])for(let b=0;b<7;b++)Zt(I,Mo([Je(y*.2,O.y+.7-b*.07,O.z+1.1),Je(y*(2+b*.12),O.y+.2-b*.12,O.z+.7),Je(y*(3+b*.14),D.y-1.2-b*.3,O.z-.3)],.09,12,4),R);for(let y=-10;y<=10;y++)for(let b=0;b<2;b++){let L=y*.22,W=8.5-Math.abs(y)*.45+b;Zt(I,Mo([Je(L,D.y-1.7-b*.3,D.z-.2-Math.abs(y)*.12-b*.3),Je(L*.95,D.y-2-W*.45,D.z+.7-Math.abs(y)*.1),Je(L*.4+Math.sin(y*2)*.3,D.y-2-W,D.z-.3)],.1,10,4),R)}F("Head",I)}e.traverse(R=>{R.isMesh&&(R.frustumCulled=!1,R.castShadow=!1,R.receiveShadow=!1)});for(let R of oe)for(let O of R.children)O.userData.goc=O.geometry.attributes.position.array.slice(),O.userData.doi=O.userData.goc.slice();return{ta:oe,X:r,eoY:x,hongY:c,cz:$,dai:B,tiLe:l,z0:[C.max.z-$+.3,X.max.z-$+1.3],z1:[$-C.min.z+.3,$-X.min.z+1.3],nu:t.nu}}function vm(i){let e=_m[i]||_m.nam,t=new Ye,n=e.co||1,s=.01*n,r=document.createElement("canvas");r.width=r.height=128;let o=r.getContext("2d"),a=o.createRadialGradient(64,64,6,64,64,62);a.addColorStop(0,"rgba(0,0,0,.6)"),a.addColorStop(.5,"rgba(0,0,0,.3)"),a.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=a,o.fillRect(0,0,128,128);let c=Zt(t,new Bt(.85,.85),new jt({map:new rn(r),transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.012;let l=new Ye;l.visible=!1,t.add(l);for(let I of[-1,0,1])Zt(l,new Ft(.0028,.0028,.34,6),ki(9067042,.8)).position.set(I*.012,.13,0),Zt(l,new Ft(.003,.0028,.06,6),ki(11017236,.7)).position.set(I*.012,-.02,0),Zt(l,new st(.0055,8,6),new jt({color:16742946})).position.set(I*.012,.302,0);let u=Array.from({length:14},(I,y)=>{let b=Zt(l,new st(.009,8,6),new jt({color:15262426,transparent:!0,depthWrite:!1}));return b.userData.p=y/14,b}),f=null,h=null,d=null,p=null,_=0,m=null,g=0,A=0,F=0,P=0,w=null,T=0,x=new Map;t.userData.cao=e.cao,new wu().load("assets/tho/nguoi/"+i+".glb?v=3",I=>{let y=I.scene;y.scale.setScalar(.01);let b=new Ye;b.add(y),new Ye().add(b),y.scale.setScalar(1);let W=kM(y,y,e);y.scale.setScalar(s),y.updateMatrixWorld(!0);for(let V of W.ta)V.removeFromParent(),t.add(V),V.scale.setScalar(s);e.dauTo&&W.X("Head").scale.setScalar(e.dauTo),t.add(y),f=W,f.o=y,t.updateMatrixWorld(!0);let G=f.X("Spine").getWorldPosition(Je());t.worldToLocal(G),f.eo0=f.X("Spine").worldToLocal(t.localToWorld(Je(G.x,f.eoY*s,f.cz*s))),f.hong0=f.hongY*s;for(let V of I.animations)for(let S of V.tracks)if(S.name==="Bip01.position"){let N=S.times.length,v=[0,1,2].map(M=>S.values[(N-1)*3+M]-S.values[M]);for(let M=0;M<N;M++)for(let E=0;E<3;E++)S.values[M*3+E]-=v[E]*(S.times[M]-S.times[0])/(S.times[N-1]-S.times[0]||1)}h=new ba(y),d=h.clipAction(I.animations.find(V=>V.name==="di")),p=h.clipAction(I.animations.find(V=>V.name==="dung")),p.setLoop(tu),d.play(),p.play(),d.setEffectiveWeight(0),t.userData.san=!0,t.userData.tick(.001,0)},void 0,I=>console.warn("Kh\xF4ng n\u1EA1p \u0111\u01B0\u1EE3c nh\xE2n v\u1EADt",I));let C=Je(),X=Je(),B=new Tt,$=new Tt,te=new Tt,j=I=>{x.has(I)||x.set(I,I.quaternion.clone())};function ee(I,y,b){j(I),I.getWorldQuaternion($),I.parent.getWorldQuaternion(te),$.premultiply(new Tt().slerp(y,b)),I.quaternion.copy(te.invert().multiply($)),I.updateWorldMatrix(!1,!0)}function oe(I,y,b,L){I.getWorldPosition(C),y.getWorldPosition(X),X.sub(C).normalize(),ee(I,B.setFromUnitVectors(X,b).clone(),L)}function se(I,y,b,L){let W=I>0?"L":"R",G=f.X(W+"_UpperArm"),V=f.X(W+"_Forearm"),S=f.X(W+"_Hand"),N=G.getWorldPosition(Je()),v=V.getWorldPosition(Je()),M=S.getWorldPosition(Je()),E=N.distanceTo(v),H=v.distanceTo(M),q=y.clone().sub(N),ae=Math.min(q.length(),E+H-.003);q.normalize();let ne=Math.acos(Math.max(-1,Math.min(1,(E*E+ae*ae-H*H)/(2*E*ae)))),ue=Je(I*.75,-.75,-.25).applyQuaternion(L),le=ue.sub(q.clone().multiplyScalar(ue.dot(q))).normalize(),Se=q.clone().multiplyScalar(Math.cos(ne)).addScaledVector(le,Math.sin(ne));oe(G,V,Se,b);let Q=V.getWorldPosition(Je());oe(V,S,N.clone().addScaledVector(q,ae).sub(Q).normalize(),b);let be=f.X(W+"_Finger2"),Te=f.X(W+"_Finger1"),ze=f.X(W+"_Finger4");if(!be||!Te||!ze)return;let xe=Je(-I*.08,.93,.34).applyQuaternion(L).normalize();oe(S,be,xe,b);let nt=S.getWorldPosition(Je()),Ie=Te.getWorldPosition(Je()).sub(nt).cross(ze.getWorldPosition(Je()).sub(nt)).multiplyScalar(-I).normalize(),Ve=Je(-I,0,0).applyQuaternion(L);Ie.addScaledVector(xe,-Ie.dot(xe)).normalize(),Ve.addScaledVector(xe,-Ve.dot(xe)).normalize(),ee(S,B.setFromUnitVectors(Ie,Ve).clone(),b)}let re=20,he=[new Float32Array(re+1),new Float32Array(re+1)],K=I=>t.worldToLocal(f.X(I).getWorldPosition(Je()));function Z(I,y){let b=f.tiLe,L=K("Pelvis"),W=t.worldToLocal(f.X("Spine").localToWorld(f.eo0.clone())),G=Je(L.x,L.y+(f.eoY-f.hongY)*s,L.z+f.cz*s),V=W.sub(G).divideScalar(s),S=["L","R"].map(v=>["Thigh","Calf","Foot"].map(M=>K(v+"_"+M).sub(G).divideScalar(s))),N=T>.5;f.ta.forEach((v,M)=>{let E=M===1,H=E?-1:1,q=E?f.z1:f.z0;v.position.copy(G),v.rotation.set(0,0,0);let ae=be=>{let Te=be*f.dai,ze=Math.min(1,Te/(16*b));return q[0]+(q[1]-q[0])*ze+be*2.5},ne=new Float32Array(re+1);for(let be=1;be<=re;be++){let Te=be/re,ze=-Te*f.dai,xe=-1e9;for(let[nt,Ie,Ve]of S)for(let[Y,z,fe,we]of[[nt,Ie,10.4,7.8],[Ie,Ve,7.8,f.nu?9.6:9.4]]){let ve=Math.max(Y.y,z.y)+3,Pe=Math.min(Y.y,z.y)-1;if(ze>ve||ze<Pe)continue;let Le=Math.max(0,Math.min(1,(ze-Y.y)/(z.y-Y.y||.001)));xe=Math.max(xe,H*(Y.z+(z.z-Y.z)*Le)+(fe+(we-fe)*Le)*b)}ne[be]=Math.min(20*b,Math.max(0,xe+3.6-ae(Te)))}for(let be=2;be<=re;be++)ne[be]=Math.max(ne[be],ne[be-1]);for(let be=re;be>0;be--)if(ne[be]>0)for(let Te=be-1;Te>0;Te--)ne[Te]=Math.max(ne[Te],ne[be]*Te/be);let ue=he[M];for(let be=0;be<=re;be++)ue[be]+=(ne[be]-ue[be])*Math.min(1,I*(ne[be]>ue[be]?40:7));let le=null;if(N){let be=S[0][1].clone().add(S[1][1]).multiplyScalar(.5),Te=S[0][0].clone().add(S[1][0]).multiplyScalar(.5);le=E?[[0,-q[0]],[Te.y-4*b,-11*b],[Te.y-10*b,-14.5*b],[Te.y-50*b,-15*b]]:[[0,q[0]],[Te.y+9.6*b,Te.z+7*b],[be.y+9*b,be.z+3*b],[be.y+3*b,be.z+9*b],[be.y-40*b,be.z+9.5*b]]}let Se=be=>{for(let Te=1;Te<le.length;Te++){let[ze,xe]=le[Te-1],[nt,Ie]=le[Te],Ve=Math.hypot(nt-ze,Ie-xe);if(be<=Ve||Te===le.length-1){let Y=be/(Ve||1);return[ze+(nt-ze)*Y,xe+(Ie-xe)*Y]}be-=Ve}},Q=Math.min(1,y)*1.1;for(let be of v.children){let Te=be.userData.goc,ze=be.geometry.attributes.position;for(let xe=0;xe<ze.count;xe++){let nt=Te[xe*3],Ie=Te[xe*3+1],Ve=Te[xe*3+2],Y=Math.max(0,Math.min(1,-Ie/f.dai)),z=Y*re,fe=Math.min(re-1,z|0),we=z-fe,ve=Math.max(0,1-Y*2.6);if(le){let[_e,ye]=Se(-Ie);ze.setXYZ(xe,nt*(.96-Y*.16),_e+V.y*ve,ye+(Ve-H*ae(Y))*.25+V.z*ve);continue}let Pe=Math.min(1,H*Ve/Math.max(1,ae(Y))*1.25),Le=(ue[fe]+(ue[fe+1]-ue[fe])*we)*Math.max(.6,Pe);ze.setXYZ(xe,nt+V.x*ve,Ie+V.y*ve,Ve+H*Le+V.z*ve+Math.sin(P*7+nt*.22+M*2)*Q*Y*Y)}ze.needsUpdate=!0,be.material===v.children[0].material&&be.geometry.computeVertexNormals()}})}let U=(I,y,b)=>{let L=Math.max(0,Math.min(1,(b-I)/(y-I)));return L*L*(3-2*L)};t.userData.lam=I=>{m=I,g=0},t.userData.ngoi=I=>{w=I,I&&(m=null,P=0)};let R=new Ye;R.visible=!1,t.add(R);{let I=ki(16052712,.25),y=ki(2379916,.3);Zt(R,new Ft(.032,.02,.042,18,1,!0),I),Zt(R,new vn(.029,18),ki(9071134,.2)).rotation.x=-Math.PI/2,R.children[1].position.y=.012;let b=Zt(R,new dt(.0315,.0016,6,24),y);b.rotation.x=Math.PI/2,b.position.y=.019}function O(I,y,b,L){let W=I>0?"L":"R",G=f.X(W+"_UpperArm"),V=f.X(W+"_Forearm"),S=f.X(W+"_Hand"),N=G.getWorldPosition(Je()),v=V.getWorldPosition(Je()),M=S.getWorldPosition(Je()),E=N.distanceTo(v),H=v.distanceTo(M),q=y.clone().sub(N),ae=Math.min(q.length(),E+H-.003);q.normalize();let ne=Math.acos(Math.max(-1,Math.min(1,(E*E+ae*ae-H*H)/(2*E*ae)))),ue=Je(I*.7,-.6,-.4).applyQuaternion(L),le=ue.sub(q.clone().multiplyScalar(ue.dot(q))).normalize();oe(G,V,q.clone().multiplyScalar(Math.cos(ne)).addScaledVector(le,Math.sin(ne)),b);let Se=V.getWorldPosition(Je());oe(V,S,N.clone().addScaledVector(q,ae).sub(Se).normalize(),b)}function D(I,y){if(T+=((w?1:0)-T)*Math.min(1,I*7),T<.01){T=0,f.o.position.y=0,R.visible=!1,c.visible=!0;return}let b=T,L=w?w.cao:f.cao0,W=f.tiLe*n;f.cao0=L,f.o.position.y=(L+.095*W-f.hong0)*b,t.updateMatrixWorld(!0);let G=Je(0,0,1).applyQuaternion(y);for(let[v,M]of[["L",1],["R",-1]]){let E=f.X(v+"_Thigh"),H=f.X(v+"_Calf"),q=f.X(v+"_Foot"),ae=f.X(v+"_Toe0");oe(E,H,Je(M*.1,-.06,1).normalize().applyQuaternion(y),b),oe(H,q,Je(M*.02,-1,w&&w.kieu==="nghi"?.22:.04).normalize().applyQuaternion(y),b),ae&&oe(q,ae,Je(M*.06,-.45,.9).normalize().applyQuaternion(y),b)}let V=w&&w.kieu==="nghi",S=Je(1,0,0).applyQuaternion(y);if(V)for(let[v,M]of[["Spine",-.07],["Spine1",-.05],["Head",-.04]])ee(f.X(v),B.setFromAxisAngle(S,M+Math.sin(P*.7)*.01).clone(),b);let N=0;if(w&&!V){let v=P%7;N=U(1.2,2.3,v)*(1-U(3.6,4.8,v))}for(let[v,M]of[["L",1],["R",-1]]){let E=f.X(v+"_Thigh").getWorldPosition(Je()).lerp(f.X(v+"_Calf").getWorldPosition(Je()),V?.72:.62);if(E.y+=.1*W,!V&&M<0){let H=f.X("Spine2").getWorldPosition(Je()),q=f.X("Head").getWorldPosition(Je()).addScaledVector(G,.2*W);q.y-=.04*W,q.addScaledVector(S,-.03);let ae=H.addScaledVector(G,.24*W).addScaledVector(S,-.1*W);ae.y-=.14*W,O(M,ae.lerp(q,N),b,y)}else O(M,E,b,y)}if(N>.3&&ee(f.X("Head"),B.setFromAxisAngle(S,-.12*N).clone(),b),R.visible=!!w&&!V&&b>.7,R.visible){let v=f.X("R_Hand").getWorldPosition(Je()),M=f.X("R_Finger2");M&&v.lerp(M.getWorldPosition(Je()),.8),v.y+=.012,R.position.copy(t.worldToLocal(v))}c.visible=b<.5}return t.userData.tick=(I,y)=>{if(P+=I,!h)return;_+=(Math.min(1,y/1)-_)*Math.min(1,I*9),_>.2&&(m=null);for(let[S,N]of x)S.quaternion.copy(N);x.clear(),d.setEffectiveWeight(_),p.setEffectiveWeight(1-_),d.setEffectiveTimeScale(Math.max(.6,y/(1.35*n))),h.update(I),t.updateMatrixWorld(!0),D(I,t.getWorldQuaternion(new Tt));let b=0,L=0,W=0;if(m&&!T){g+=I;let S=m==="chap"?1e9:m==="vai"?6.4:8.6,N=m==="huong"?2.4:.8;if(b=U(0,.8,g)*(1-U(S-.8,S,g)),m==="huong"&&(W=U(.8,1.9,g)*(1-U(S-1.4,S-.6,g))),m!=="chap")for(let v=0;v<3;v++){let M=N+v*1.7;L=Math.max(L,U(M,M+.7,g)*(1-U(M+.9,M+1.55,g)))}g>S&&(m=null)}A+=(b-A)*Math.min(1,I*12),F+=(L-F)*Math.min(1,I*12);let G=t.getWorldQuaternion(new Tt),V=Je(1,0,0).applyQuaternion(G);if(F>.002)for(let[S,N]of[["Spine",.26],["Spine1",.22],["Spine2",.12],["Neck",.14]])ee(f.X(S),B.setFromAxisAngle(V,N*F).clone(),1);if(l.visible=m==="huong"&&A>.6,A>.01){let S=e.cao/1.68,N=G.clone().premultiply(new Tt().setFromAxisAngle(V,F*.55)),v=f.X("Spine2").getWorldPosition(Je()),M=Je(0,-.02+W*.21,.25+W*.04).multiplyScalar(S).applyQuaternion(N).add(v);for(let E of[1,-1])se(E,Je(E*(m==="huong"?.032:.02)*S,-.035*S,-.01).applyQuaternion(N).add(M),A,N);l.position.copy(t.worldToLocal(M.clone())),l.position.y+=.02,l.position.z+=.005;for(let E of u){let H=(E.userData.p+P*.28)%1;E.position.set(Math.sin(H*9+E.userData.p*20)*.018*H,.31+H*.32,Math.cos(H*7)*.012*H),E.scale.setScalar(.5+H*1.8),E.material.opacity=(1-H)*.28}}Z(I,y)},t}var hr=.26,ja=(i,e,t)=>Math.max(e,Math.min(t,i));function fr(i,e){let t=Math.abs(i),n=(s,r,o)=>t<=s||Math.abs(t-r)<=o;return t<=9.9&&e>=-3.1&&e<=6.5?.67:t<=8.5&&e>=-11.6&&e<=-4.7?1.22:t<=7.1&&e>=-20.7&&e<=-13.3?1.77:e>6.5&&e<8.1?n(1.5,3.68,1.1)?.67*(8.1-e)/1.6:0:t<=6.2&&e>-4.7&&e<-3.1?n(1.3,3.5,1)?.67+.55*ja((-3.3-e)/1.4,0,1):.67:t<=6.2&&e>-13.3&&e<-11.6?n(1.3,3.5,1)?1.22+.55*ja((-11.7-e)/1.6,0,1):1.22:0}var Vi=32.7,Cu=7.5,Ru=[];for(let[i,e]of[[-8.2,17.2],[8.4,18.2]])for(let t=0;t<4;t++){let n=t*1.571+.6,s=i+Math.cos(n)*1.08,r=e+Math.sin(n)*1.08;Ru.push({x:s,z:r,mat:Math.atan2(i-s,e-r),cao:.44,kieu:"tra"})}for(let[i,e]of[[-7.4,12],[7.2,12.4]])for(let t of[-1,1])Ru.push({x:i+.15,z:e+t*.42,mat:t>0?0:Math.PI,cao:.54,kieu:"nghi"});for(let i of[-1,1])Ru.push({x:i*6.25,z:3,mat:-i*Math.PI/2,cao:.63,kieu:"tra",quay:-i*.75});var Cs=[],Mm=[],Qa=[],ec=(i,e,t,n)=>Cs.push([i,e,t,n]),Nn=(i,e,t,n)=>ec(i-t/2,i+t/2,e-n/2,e+n/2),bt=(i,e,t)=>Mm.push([i,e,t]);for(let i of[{z:1.6,hw:9.2,hd:4.2,bays:5,mo:[1,2,3]},{z:-8.2,hw:7.8,hd:2.8,bays:5,mo:[1,2,3]},{z:-17,hw:6.4,hd:3,bays:3,mo:[0,1,2],kin:!0}]){let e=i.hw*2/i.bays,t=i.z+i.hd-1.1;for(let n=0;n<=i.bays;n++)for(let s of[i.z+i.hd,t,i.z-i.hd,...i.hd>3?[i.z-.2]:[]])bt(-i.hw+n*e,s,.22);for(let n=0;n<i.bays;n++)i.mo.includes(n)||(ec(-i.hw+n*e,-i.hw+(n+1)*e,t-.08,t+.08),Qa.push(Cs[Cs.length-1]));for(let n of[-1,1])Nn(n*(i.hw+.48),i.z,.34,i.hd*2+.5),Qa.push(Cs[Cs.length-1]);i.kin&&(ec(-i.hw-.6,i.hw+.6,i.z-i.hd-.65,i.z-i.hd-.3),Qa.push(Cs[Cs.length-1]))}ec(-13,-1.75,29.2,29.8);ec(1.75,13,29.2,29.8);bt(-2.25,29.5,.6);bt(2.25,29.5,.6);Qa.push([-13,-1.75,29.2,29.8],[1.75,13,29.2,29.8],[-2.2,2.2,16.15,17.05]);for(let i of[-1,1])bt(i*5,20.4,.35),bt(i*5,25.4,.35),bt(i*11,22.8,.25),bt(i*11.5,27,.25);if(Za)for(let i of[-1,1])bt(i*2.7,9.1,.42),bt(i*5.6,9.3,.38),bt(i*2.7,4.6,.36),bt(i*3.4,27.6,.46),bt(i*5,27.8,.4);bt(0,11.2,1.3);Nn(0,16.6,4.4,.9);bt(-9.2,13.5,1);bt(9.6,9.5,1);bt(-10,10,.35);bt(8.6,15,.35);for(let i of[-1,1]){bt(i*5,9,.35),bt(i*5,14.2,.35);for(let e of[5.6,7.4,9.2])bt(i*e,7.6,.42);bt(i*11.3,7,.25),bt(i*10.6,12,.25),bt(i*11.6,17.5,.25)}bt(-8.2,17.2,1.35);bt(8.4,18.2,1.35);Nn(-7.4,12,2.2,1.2);Nn(7.2,12.4,2.2,1.2);Nn(0,-.6,2.8,.9);Nn(0,.62,2.35,.75);Nn(0,-7.55,2.35,.75);for(let i of[-1,1])bt(i*1.85,-.5,.4),bt(i*2.15,-2.15,.2),bt(i*2.65,-2.15,.2),bt(i*6.7,-1.45,.75),bt(i*4.95,-1.8,.65),Nn(i*8.72,1.7,.4,3.6),Nn(i*7.2,3,2.3,1.7),Nn(i*7.2,.15,2,1.1),Nn(i*6.2,-9.25,2,1.1),bt(i*5.06,-9.03,.2),bt(i*7.34,-9.03,.2),bt(i*6.06,.42,.2),bt(i*8.34,.42,.2),bt(i*1.28,-18.55,.2),bt(i*5.7,-18.8,.2),Nn(i*1.85,-18.8,.7,.55),Nn(i*4.6,-19.05,1.8,.9),bt(i*1.85,-8.8,.45),Nn(i*3.05,-19,.95,.65);Nn(0,-9.05,3.6,1.35);Nn(0,-19.05,2.3,1.5);var VM=(i,e)=>i<-12.8||i>12.8||e<-23.2||Qa.some(([t,n,s,r])=>i>t-.15&&i<n+.15&&e>s-.15&&e<r+.15);function HM(i,e){if(i<-12.6||i>12.6||e<-23||e>43||e>Vi-hr&&Math.hypot(i,e-Vi)<Cu+hr)return!0;for(let[t,n,s,r]of Cs)if(i>t-hr&&i<n+hr&&e>s-hr&&e<r+hr)return!0;for(let[t,n,s]of Mm)if((i-t)**2+(e-n)**2<(s+hr)**2)return!0;return!1}function WM(i,e,t){let n=Math.ceil(Math.hypot(e,t)/.08)||1;for(let s=0;s<n;s++)for(let[r,o]of[[e/n,0],[0,t/n]]){let a=i.x+r,c=i.z+o;!HM(a,c)&&Math.abs(fr(a,c)-fr(i.x,i.z))<=.2&&(i.x=a,i.z=c)}}var XM={thanlinh:[-5.4,2],thodia:[5.4,2],anhhung:[-4.4,-7.5],thanhtuong:[-4.4,-7.5],le_tien:[0,2.4],le_trung:[0,-6.2],le_hau:[0,-16.6],bacho:[4.4,-7.5],chieumuc:[3,-15.6],maigo:[0,2.8],luhuong:[0,14.2],san:[0,14.2],tienduong:[3.68,9.5],tdtrong:[0,2.6],chiengtrong:[3.4,.6],trongchuong:[-3.4,.6],phan:[4.4,3.6],banda:[-5.6,17],trungduong:[0,-6.2],haucung:[0,-15.4]};function Sm({C:i,box:e,S:t,onHuong:n,onCa:s}){let r=document.getElementById("gan"),o=null,a=null,c=document.getElementById("joy"),l=c.firstElementChild,u={x:0,z:31.6},f=!1,h=0,d=0,p=0,_=0,m=0,g=null,A=null,F=0,P=0,w="nam",T=null,x=Math.PI,C=!0,X=null,B=0,$={},te={x:0,y:0,z:0};try{w=localStorage.getItem("nt.nv")||"nam"}catch{}function j(U){w=U;try{localStorage.setItem("nt.nv",U)}catch{}return T&&(T.visible=!1),T=$[U]||($[U]=vm(U)),T.parent||t.add(T),a&&K(),T.visible=f,T.rotation.y=x,T.position.set(u.x,p,u.z),T.userData.lam(null),B=0,w}let ee={};addEventListener("keydown",U=>{f&&/^(Arrow|Key[WASD])/.test(U.code)&&(ee[U.code]=1,U.preventDefault())}),addEventListener("keyup",U=>ee[U.code]=0),addEventListener("blur",()=>{for(let U in ee)ee[U]=0});function oe(U){let R=c.getBoundingClientRect(),O=R.width/2,D=(U.clientX-R.left-O)/O,I=(U.clientY-R.top-O)/O,y=Math.hypot(D,I);y>1&&(D/=y,I/=y),_=D,m=I,l.style.transform="translate("+D*O*.6+"px,"+I*O*.6+"px)"}let se=()=>{g=null,_=m=0,l.style.transform=""};c.addEventListener("pointerdown",U=>{g=U.pointerId,c.setPointerCapture(g),oe(U)}),c.addEventListener("pointermove",U=>{U.pointerId===g&&oe(U)}),c.addEventListener("pointerup",se),c.addEventListener("pointercancel",se),e.addEventListener("pointerdown",U=>{f&&A===null&&(A=U.pointerId,F=U.clientX,P=U.clientY)}),e.addEventListener("pointermove",U=>{!f||U.pointerId!==A||(h+=(U.clientX-F)*.006,d=ja(d+(U.clientY-P)*.004,-.32,.7),F=U.clientX,P=U.clientY)});let re=U=>{U.pointerId===A&&(A=null)};e.addEventListener("pointerup",re),e.addEventListener("pointercancel",re);let he=()=>Math.abs(u.x)>4?null:u.z>0&&u.z<5.5?"tien":u.z>-8&&u.z<-3.5?"trung":u.z>-18.6&&u.z<-13.5?"hau":null;function K(){a&&(u.x=a.truoc[0],u.z=a.truoc[1],a=null,T&&T.userData.ngoi(null))}function Z(){if(a)return{kieu:"dung",chu:"\u2B06 \u0110\u1EE9ng d\u1EADy"};let U=null,R=1.25;for(let D of Ru){let I=Math.hypot(D.x-u.x,D.z-u.z);I<R&&Math.abs(fr(D.x,D.z)-fr(u.x,u.z))<.2&&(R=I,U=D)}return U?{kieu:U.kieu,ghe:U,chu:U.kieu==="tra"?"\u{1F375} Ng\u1ED3i u\u1ED1ng tr\xE0":"\u{1F6CF} Ng\u1ED3i ngh\u1EC9"}:(u.z>=Vi?Math.hypot(u.x,u.z-Vi)-Cu:Math.abs(u.x)<=Cu?Vi-u.z:9)<1.4?{kieu:"ca",chu:"\u{1F41F} Cho c\xE1 \u0103n"}:null}return r&&(r.onclick=()=>{let U=o;if(!U||!f||!T)return;if(U.kieu==="dung")return K();if(U.kieu==="ca"){let O,D;if(u.z<Vi)O=ja(u.x,-5.5,5.5),D=Vi+1.3;else{let I=Math.atan2(u.z-Vi,u.x),y=Cu-1.4;O=Math.cos(I)*y,D=Math.max(Vi+1,Vi+Math.sin(I)*y)}x=Math.atan2(O-u.x,D-u.z),T.rotation.y=x,h=Math.atan2(u.x-O,u.z-D)+.35,d=.18,T.userData.lam(null),s&&s(T.position.clone().add({x:Math.sin(x)*.35,y:T.userData.cao*.6,z:Math.cos(x)*.35}),O,D);return}let R=U.ghe;a={c:R,truoc:[u.x,u.z]},u.x=R.x,u.z=R.z,x=R.mat,T.rotation.y=x,h=x+(R.quay||.75),d=.05,B=0,T.userData.ngoi({kieu:R.kieu,cao:R.cao})}),{get on(){return f},get loai(){return w},chon:j,lam(U){!f||!T||(K(),x=Math.atan2(-Math.sin(h),-Math.cos(h)),T.userData.lam(U),B=U==="huong"&&he()?7.6:0)},pos:u,set(U,R){U||K(),o=null,r&&(r.hidden=!0),f=U,c.hidden=!U,document.body.classList.toggle("walk",U),se(),A=null;for(let O in ee)ee[O]=0;if(U){let O=XM[R]||[0,31.6];u.x=O[0],u.z=O[1],h=d=0,x=Math.PI,p=fr(u.x,u.z),C=!0,j(w)}else T&&(T.visible=!1);i.fov=U?i.aspect<1?66:52:i.aspect<1?58:42,i.updateProjectionMatrix()},tick(U){let R=-m+(ee.KeyW||ee.ArrowUp?1:0)-(ee.KeyS||ee.ArrowDown?1:0),O=_+(ee.KeyD?1:0)-(ee.KeyA?1:0);h+=((ee.ArrowLeft?1:0)-(ee.ArrowRight?1:0))*U*1.8;let D=-Math.sin(h),I=-Math.cos(h),y=1.8*U,b=u.x,L=u.z;(R||O)&&a&&K(),(R||O)&&WM(u,(D*R-I*O)*y,(I*R+D*O)*y);let W=u.x-b,G=u.z-L,V=U>0?Math.hypot(W,G)/U:0;(R||O)&&(x=Math.atan2(D*R-I*O,I*R+D*O),B=0),p+=(fr(u.x,u.z)-p)*Math.min(1,U*10),T.position.set(u.x,p,u.z);let S=x-T.rotation.y;S=Math.atan2(Math.sin(S),Math.cos(S)),T.rotation.y+=S*Math.min(1,U*12),T.userData.tick(U,a?0:V);let N=Z();if(r&&(N&&N.chu)!==(o&&o.chu)&&(r.hidden=!N,N&&(r.textContent=N.chu)),o=N,B>0&&(B-=U)<=0){let Se=he();Se&&n&&n(Se)}let v=T.userData.cao,M=p+(a?a.c.cao+v*.3:v*.86),E=ja(.3+d,-.1,.95),H=a?2.5:3.3,q=H*Math.cos(E);for(let Se=.2;Se<=q;Se+=.15)if(VM(u.x-D*Se,u.z-I*Se)){q=Math.max(.35,Se-.25);break}let ae=u.x-D*q,ne=u.z-I*q,ue=Math.max(fr(ae,ne)+.35,M+Math.sin(E)*H),le=C?1:Math.min(1,U*12);te.x+=(ae-te.x)*le,te.y+=(ue-te.y)*le,te.z+=(ne-te.z)*le,C=!1,i.position.set(te.x,te.y,te.z),i.lookAt(u.x+D*1.1,M-.2,u.z+I*1.1),T.visible=Math.hypot(te.x-u.x,te.z-u.z)>.55}}}function Tm({S:i,inst:e,V3:t,Z:n,Rr:s}){let o=new ot(new vn(s,48,Math.PI,Math.PI),new Et({color:1058335,roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,n),i.add(o);let a=new ot(new vn(s,48,Math.PI,Math.PI),new Et({color:4158054,roughness:.04,metalness:.55,transparent:!0,opacity:.34,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,.24,n),a.renderOrder=2,i.add(a);let c=(v,M,E)=>{let H=document.createElement("canvas");H.width=v,H.height=M,E(H.getContext("2d"),v,M);let q=new rn(H);return q.colorSpace=Rt,q},l=c(256,256,v=>{let M=v.createRadialGradient(128,128,4,128,128,128);M.addColorStop(0,"#a9c46a"),M.addColorStop(.2,"#5d8a35"),M.addColorStop(.85,"#35601f"),M.addColorStop(1,"#6e8a34"),v.fillStyle=M,v.fillRect(0,0,256,256),v.strokeStyle="rgba(205,225,140,.5)";for(let E=0;E<19;E++){let H=E*.331;v.lineWidth=2,v.beginPath(),v.moveTo(128,128),v.quadraticCurveTo(128+Math.cos(H+.08)*70,128+Math.sin(H+.08)*70,128+Math.cos(H)*122,128+Math.sin(H)*122),v.stroke()}}),u=c(64,128,v=>{let M=v.createLinearGradient(0,128,0,0);M.addColorStop(0,"#fff7e8"),M.addColorStop(.5,"#fbe3ea"),M.addColorStop(1,"#e4558a"),v.fillStyle=M,v.fillRect(0,0,64,128),v.strokeStyle="rgba(190,50,100,.28)";for(let E=8;E<64;E+=8)v.beginPath(),v.moveTo(32,128),v.quadraticCurveTo(E,70,32+(E-32)*.3,0),v.stroke()}),f=new Jr(.02,.5,40,6),h=f.attributes.position;for(let v=0;v<h.count;v++){let M=h.getX(v),E=h.getY(v),H=Math.hypot(M,E)/.5,q=Math.atan2(E,M);h.setXYZ(v,M,H*H*.13+Math.sin(q*7)*.025*H*H*H,E)}f.computeVertexNormals();let d=new vn(.34,30,.22,Math.PI*2-.44).rotateX(-Math.PI/2),p=(v,M,E)=>{let H=new Bt(1,v,6,8).translate(0,v/2,0),q=H.attributes.position;for(let ae=0;ae<q.count;ae++){let ne=q.getY(ae)/v,ue=q.getX(ae)*2,le=M*Math.pow(Math.sin(Math.PI*Math.min(.96,.12+ne*.86)),.8)*(1-Math.pow(ne,6));q.setXYZ(ae,ue*le*.5,q.getY(ae),ue*ue*le*.38-E*ne*ne*v)}return H.computeVertexNormals(),H},_=v=>new Et(Object.assign({side:pt,roughness:.55},v)),m=[],g=[],A=[],F=[],P=[],w=[],T=[],x=[],C=new Tt,X=new Zn,B=[[-5.6,1.8],[-4.2,4.3],[-2.9,5.9],[5.5,2],[4.4,4.1],[2.8,6]],$=(v,M)=>Math.hypot(v,M-n)<s-.6&&M>n+.5;for(let[v,M]of B){for(let E=0;E<11;E++){let H=v+(Ae()-.5)*2.1,q=n+M+(Ae()-.5)*1.7;if(!$(H,q))continue;let ae=.3+Ae()*.65,ne=.6+Ae()*.55;g.push({p:t(H,.24+ae/2-.05,q),s:[1,ae+.1,1]}),m.push({p:t(H,.24+ae,q),r:[(Ae()-.5)*.3,Ae()*6,(Ae()-.5)*.3],s:[ne,ne,ne]})}for(let E=0;E<3;E++){let H=v+(Ae()-.5)*1.7,q=n+M+(Ae()-.5)*1.4;if(!$(H,q))continue;let ae=.75+Ae()*.45,ne=t(H,.24+ae,q);if(g.push({p:t(H,.24+ae/2,q),s:[1,ae,1]}),E===2){for(let ue=0;ue<6;ue++)X.set(.16,ue*1.047,0,"YXZ"),x.push({p:ne,q:C.setFromEuler(X).clone(),s:[.8,.85,.8]});continue}for(let[ue,le,Se]of[[9,1.15,1.05],[8,.72,.98],[7,.34,.8]])for(let Q=0;Q<ue;Q++)X.set(le+(Ae()-.5)*.12,Q/ue*6.283+le,0,"YXZ"),F.push({p:ne,q:C.setFromEuler(X).clone(),s:[Se,Se,Se]});w.push({p:t(H,.24+ae+.05,q)});for(let ue=0;ue<14;ue++){let le=ue*.449;T.push({p:t(H+Math.cos(le)*.075,.24+ae+.08,q+Math.sin(le)*.075),r:[Math.sin(le)*.4,0,-Math.cos(le)*.4]})}}}for(let v=0;v<56;v++){let M=.12+Ae()*2.9,E=2+Ae()*(s-2.8),H=Math.cos(M)*E,q=n+Math.sin(M)*E;if(!$(H,q)||Math.abs(H)<2.2&&Ae()<.75)continue;let ae=.5+Ae()*.6;if(A.push({p:t(H,.24+.006+Ae()*.006,q),r:[0,Ae()*6,0],s:[ae,1,ae],c:[5077548,6721335,3958824,8026672][Ae()*4|0]}),v%4===0){let ne=[16777215,11897568,16110396,15759528][v/4%4|0];for(let[ue,le,Se]of[[11,1.2,1],[9,.75,.85],[6,.35,.65]])for(let Q=0;Q<ue;Q++)X.set(le,Q/ue*6.283+le,0,"YXZ"),P.push({p:t(H,.24+.05,q),q:C.setFromEuler(X).clone(),s:[Se,Se,Se],c:ne});T.push({p:t(H,.24+.1,q),s:[2.2,1.6,2.2]})}}e(f,_({map:l}),m,!1),e(new Ft(.016,.022,1,6),_({color:6257973}),g,!1),e(p(.3,.17,.2),_({map:u,emissive:2757144}),F,!1),e(p(.27,.15,.3),_({map:u,emissive:2757144}),x,!1),e(new Ft(.07,.035,.09,14),_({color:13221182}),w,!1),e(new st(.014,6,5),_({color:16761894,emissive:6964736}),T,!1),e(d,_({roughness:.4}),A,!1),e(p(.19,.075,.12),_({emissive:2236962}),P,!1);let te=v=>M=>{let E=1;for(;E<v.length-1&&M>v[E][0];)E++;let[H,q]=[v[E-1],v[E]];return H[1]+(q[1]-H[1])*Math.min(1,Math.max(0,(M-H[0])/(q[0]-H[0])))},j=te([[0,.2],[.03,.3],[.08,.52],[.14,.76],[.2,.92],[.28,1],[.36,.99],[.5,.9],[.65,.72],[.8,.46],[.92,.25],[1,.17]]),ee=te([[0,.2],[.03,.3],[.08,.52],[.15,.78],[.22,.93],[.3,1],[.4,.98],[.55,.86],[.72,.62],[.88,.43],[1,.37]]),oe=v=>{let M=1-Math.min(v/.03,1);return Math.sqrt(1-M*M)},se=v=>.228*j(v)*oe(v),re=v=>.2*ee(v)*oe(v),he=(v,M,E)=>{let H=[],q=[],ae=[];for(let ue=0;ue<=v;ue++)for(let le=0;le<=M;le++){let Se=E(ue/v,le/M);H.push(Se[0],Se[1],Se[2]),q.push(Se[3]||0,Se[4]||0)}for(let ue=0;ue<v;ue++)for(let le=0;le<M;le++){let Se=ue*(M+1)+le,Q=Se+M+1;ae.push(Se,Q,Se+1,Q,Q+1,Se+1)}let ne=new ft;return ne.setAttribute("position",new We(H,3)),ne.setAttribute("uv",new We(q,2)),ne.setIndex(ae),ne.computeVertexNormals(),ne},K={kohaku:["#f1ece1",16249062],tancho:["#f3efe7",16249580],sanke:["#f0eae0",16117219],showa:["#161514",10065036],ogon:["#d2a045",15121775],platinum:["#d9dcdc",15462128],benigoi:["#c9481b",15109212]},Z=v=>c(512,256,M=>{let E=(ne,ue)=>ne+Ae()*(ue-ne),H="#c2331a",q="#151312",ae=(ne,ue,le,Se,Q,be=9)=>{M.fillStyle=ne;for(let Te=0;Te<be;Te++)M.beginPath(),M.ellipse(ue+E(-Se,Se)*.6,le+E(-Q,Q)*.6,E(Se*.35,Se*.7),E(Q*.35,Q*.7),E(0,3.14),0,7),M.fill()};if(M.fillStyle=K[v][0],M.fillRect(0,0,512,256),v==="kohaku")for(let ne of[70,190,310,420])ae(H,ne+E(-25,25),128+E(-18,18),E(52,76),E(56,84),12);if(v==="tancho"&&(M.fillStyle=H,M.beginPath(),M.ellipse(58,128,24,30,0,0,7),M.fill()),v==="sanke"){for(let ne of[80,230,380])ae(H,ne+E(-30,30),128+E(-15,15),E(36,55),E(40,62));for(let ne=0;ne<7;ne++)ae(q,E(130,480),128+E(-58,58),E(8,16),E(8,18),4)}if(v==="showa"){for(let ne of[60,200,330,450])ae("#efe9de",ne+E(-25,25),128+E(-45,45),E(26,44),E(26,48),6);for(let ne of[110,260,400])ae(H,ne+E(-25,25),128+E(-30,30),E(28,46),E(30,50),7)}M.strokeStyle="rgba(0,0,0,.14)",M.lineWidth=1.1;for(let ne=0,ue=4;ue<256;ue+=8,ne++)for(let le=104+ne%2*5.5;le<518;le+=11)M.beginPath(),M.arc(le-3,ue,6.2,-1.25,1.25),M.stroke();M.fillStyle="#0a0808";for(let ne of[95,161])M.beginPath(),M.arc(52,ne,6,0,7),M.fill()}),U=[],R=[],O=["kohaku","tancho","ogon","showa","sanke","kohaku","benigoi","platinum","sanke","ogon","showa","kohaku"].slice(0,He?9:12),D={};O.forEach((v,M)=>{D[v]=D[v]||Z(v);let E=new Ye,H=.34+Ae()*.2,q=he(He?22:34,14,(Q,be)=>{let Te=Math.pow(Q,1.3),ze=(be-.5)*6.2832,xe=Math.cos(ze)*re(Te);return xe<0&&(xe*=.82),[1-2*Te,xe,Math.sin(ze)*se(Te),Te,be]}),ae=new Et({color:K[v][1],roughness:.4,side:pt,transparent:!0,opacity:.7}),ne=he(8,6,(Q,be)=>{let Te=be*2-1;return[-.98-.66*Q*(.7+.3*Math.pow(Math.abs(Te),1.4)),Te*(.07+.3*Math.pow(Q,.75))*.25,Te*(.04+.34*Q)]}),ue=[-1,1].map(Q=>he(8,3,(be,Te)=>{let ze=-.3+be*1.2,xe=.5*(.6+.4*Math.cos(be*Math.PI/2));return[.42-Math.sin(ze)*xe*Te,-.05-.05*Te,Q*(.18+Math.cos(ze)*xe*Te)]})),le=he(10,1,(Q,be)=>{let Te=.3-.74*Q;return[Te,re((1-Te)/2)+.13*Math.sin(Math.PI*Math.pow(Q,.55))*be,0]}),Se=[[q,new Et({map:D[v],roughness:.32,metalness:v==="ogon"||v==="platinum"?.35:0,emissive:16777215,emissiveMap:D[v],emissiveIntensity:.22})],[ne,ae],[ue[0],ae],[ue[1],ae],[le,ae]];for(let[Q,be]of Se){let Te=new ot(Q,be);Te.userData.goc=Q.attributes.position.array.slice(),Te.frustumCulled=!1,E.add(Te),R.push(Te)}E.scale.setScalar(H),i.add(E),U.push({g:E,x:-3+Ae()*6,z:n+1.2+Ae()*3.6,a:Ae()*6.28,v:.25+Ae()*.35,f:.5+Ae(),p:Ae()*6,y:.11+Ae()*.05})});let I=Array.from({length:10},()=>{let v=new ot(new Jr(.93,1,40).rotateX(-Math.PI/2),new jt({color:14677228,transparent:!0,opacity:0,depthWrite:!1}));return v.renderOrder=3,i.add(v),R.push(v),{o:v,t:9}});R.push(o,a);let y=1,b=0,L=new Et({color:12154670,emissive:3809798}),W=new st(.022,6,5),G=[],V=null;function S(v,M,E){V={x:M,z:E,t:14};for(let H=0;H<26;H++){let q=new ot(W,L),ae=Ae()*6.28,ne=Math.sqrt(Ae())*.55;q.position.copy(v),i.add(q),G.push({o:q,tu:v.clone(),den:t(M+Math.cos(ae)*ne,.24+.012,E+Math.sin(ae)*ne),t:-H*.035,song:5+Ae()*8})}}function N(v,M){for(let E of U){let H=Math.sin(M*.23*E.f+E.p)*.6+Math.sin(M*.6*E.f+E.p*2)*.3,q=E.x+Math.cos(E.a)*.9,ae=E.z-Math.sin(E.a)*.9;if(Math.hypot(q,ae-n)>s-.7||ae<n+.7){let ue=Math.atan2(-(n+3-E.z),-E.x);H=Math.atan2(Math.sin(ue-E.a),Math.cos(ue-E.a))*2}let ne=E.v;if(V){let ue=V.x-E.x,le=V.z-E.z,Se=Math.hypot(ue,le),Q=Math.atan2(-le,ue),be=Math.atan2(Math.sin(Q-E.a),Math.cos(Q-E.a));Se>.35?(H=be*2.6,ne=E.v+Math.min(.7,Se*.3)):(H=1.6*(E.p%2>1?1:-1),ne=E.v*.5)}E.a+=H*v,E.x+=Math.cos(E.a)*ne*v,E.z-=Math.sin(E.a)*ne*v,E.p+=v*(2.5+ne*6),E.g.position.set(E.x,E.y,E.z),E.g.rotation.y=E.a;for(let ue of E.g.children){let le=ue.geometry.attributes.position,Se=ue.userData.goc;for(let Q=0;Q<le.count;Q++){let be=Se[Q*3],Te=Math.max(0,(1-be)/2);le.array[Q*3+2]=Se[Q*3+2]+Math.sin(E.p-Te*3.4)*(.02+.15*Te*Te)}le.needsUpdate=!0}}V&&(V.t-=v)<=0&&(V=null);for(let E=G.length-1;E>=0;E--){let H=G[E];if(H.t+=v,H.t<0){H.o.visible=!1;continue}H.o.visible=!0;let q=Math.min(1,H.t/.7);H.o.position.lerpVectors(H.tu,H.den,q),H.o.position.y+=Math.sin(q*Math.PI)*.45,(H.t>H.song||H.t>2.5&&U.some(ae=>Math.hypot(ae.x+Math.cos(ae.a)*.3-H.den.x,ae.z-Math.sin(ae.a)*.3-H.den.z)<.12))&&(i.remove(H.o),G.splice(E,1))}if(y-=v,y<0){y=V?.12:.7+Ae()*1.6;let E=U[Ae()*U.length|0],H=I[b++%I.length];H.t=0,H.o.position.set(E.x+Math.cos(E.a)*.4,.24+.012,E.z-Math.sin(E.a)*.4)}for(let E of I){E.t+=v;let H=E.t/2.2;E.o.scale.setScalar(.08+H*.75),E.o.material.opacity=H<1?.5*(1-H):0}}return N(0,0),{tick:N,meshes:R,choAn:S}}function bm({S:i,mesh:e,bx:t,lathe:n,tube:s,inst:r,wood:o,stone:a,gold:c,lacq:l,relief:u,vine:f,lotus:h,gv:d}){let p=o.clone();p.color.setHex(13212288),p.emissive.setHex(1837828),p.clearcoat=.15,p.roughness=.6;let _=(T,x,C)=>new J(T,x,C),m=T=>(T.castShadow=!1,T),g=n([[0,0],[.27,0],[.31,.05],[.3,.11],[.23,.17],[.215,.21],[0,.21]],32);function A(T,x,C,X){t(.66,.07,.66,a,T,x+.01,C),e(g,a,T,x+.03,C),e(n([[0,0],[.18,0],[.215,X*.14],[.232,X*.34],[.222,X*.55],[.19,X*.82],[.165,X-.04],[0,X-.04]],32),p,T,x+.23,C),t(.36,.09,.36,p,T,x+X+.21,C),t(.48,.11,.48,p,T,x+X+.3,C);for(let B of[-1,1])m(s([[T,x+X-.12,C+B*.14],[T,x+X-.02,C+B*.42],[T,x+X+.16,C+B*.6],[T,x+X+.06,C+B*.72],[T,x+X-.02,C+B*.62]],.085,.028,p,i,20,8))}let F;function P(){return F||(F=u(1.5,.42,(T,x,C)=>{T.strokeStyle=d(220),T.lineWidth=9,T.strokeRect(5,5,x-10,C-10),h(T,x/2,C/2,C*.34);for(let X of[-1,1])f(T,x/2+X*C*.5,C/2,x/2+X*x*.45,C/2,C*.22,4)},{depth:.04})),F.clone()}function w({z:T,fl:x,hw:C,hd:X,H:B,roofH:$,bays:te}){let j=x+B+.45,ee=X+1.35,oe=C-.3,se=C+1.35,re=C*2/te,he=y=>j+$*Math.pow(Math.max(0,1-y/ee),1.45),K=y=>ee*(1-Math.pow(Math.max(0,Math.min(1,(y-j)/$)),1/1.45)),Z=y=>oe+(se-oe)*(y/ee);for(let y of[0,.15,.3,.45,.6,.76,.92])for(let b of y?[-1,1]:[1]){let L=y*ee,W=Z(L)*2-.5,G=y?.07:.12,V=m(e(new Ft(G,G,W,He?8:16),p,0,he(L)-(y?.21:.3),T+b*L));V.rotation.z=Math.PI/2}t(C*1.2,.05,.05,l,0,he(0)-.47,T+.1),t(C*1.2,.02,.07,c,0,he(0)-.5,T+.1);let U=[],R=10,O=He?.56:.36,D=new Tt,I=_(1,0,0);for(let y of[-1,1])for(let b=-se+.3;b<=se-.3;b+=O)for(let L=0;L<R;L++){let W=L/R*(ee-.15),G=(L+1)/R*(ee-.15);if(Math.abs(b)>Z(W)-.12)continue;let V=_(b,he(W)-.11,T+y*W),S=_(b,he(G)-.11,T+y*G),N=S.clone().sub(V),v=N.length();N.normalize(),D.setFromAxisAngle(I,Math.atan2(-N.y,N.z)),U.push({p:V.add(S).multiplyScalar(.5),q:D.clone(),s:[1,1,v+.02]})}r(new nn(.085,.05,1),p,U,!1);for(let y=0;y<=te;y++){let b=Math.max(-C+.12,Math.min(C-.12,-C+y*re)),L=[],W=he(0)-.55;for(let G=x+B+.55;G<W-.2&&L.length<4;G+=.43){let V=Math.min(X-.05,K(G+.42)-.05);if(V<.35)break;L.push([G,V])}if(L.forEach(([G,V],S)=>{m(s([[b,G-.03,T-V-.12],[b,G+.04,T-V*.5],[b,G+.07,T],[b,G+.04,T+V*.5],[b,G-.03,T+V+.12]],S?.08:.11,S?.08:.11,p,i,24,He?10:14));let N=L[S+1],v=N?N[1]-.12:0;for(let M of N?[-1,1]:[0]){let E=(N?N[0]:W)-G;t(.16,E-.1,.18,p,b,G+E/2+.03,T+M*v),t(.23,.07,.27,p,b,G+E-.13,T+M*v)}}),L.length>1){let[G,V]=L[0],S=Math.min(1.5,(L[1][1]-.4)*2);if(S>.6)for(let N of[-1,1]){let v=P();v.position.set(b+N*.06,G+.25,T),v.rotation.y=N*Math.PI/2,v.scale.x=S/1.5,v.castShadow=!1,i.add(v)}}for(let G of[-1,1]){let V=[];for(let S=0;S<=6;S++){let N=.12+S/6*(ee-.4);V.push([b,he(N)-.4+Math.sin(S/6*Math.PI)*.04,T+G*N])}m(s(V,.085,.06,p,i,28,He?8:12))}}for(let y of[-1,1]){let b=X-1.1;t(C*2,.2,.14,p,0,x+B+.05,T+y*b),t(C*2,.025,.15,c,0,x+B-.06,T+y*b)}}return{column:A,khung:w,lim:p}}function wm({mesh:i,rnd:e,mat:t,bodyMat:n}){let s=h=>new J(...h);function r(h,d,p,_,m=32,g=12){He&&(m=Math.ceil(m*.6),g=Math.max(5,Math.ceil(g*.6)));let A=new zt(h.map(s)),F=new Wt(A,m,1,g),P=F.attributes.position,w=new J,T=new J;for(let x=0;x<=m;x++){A.getPointAt(x/m,T);let C=d(x/m);for(let X=0;X<=g;X++){let B=x*(g+1)+X;w.fromBufferAttribute(P,B).sub(T).multiplyScalar(C).add(T),P.setXYZ(B,w.x,w.y,w.z)}}return F.computeVertexNormals(),i(F,p,0,0,0,_),A}let o=(h,d,p,_)=>r(h,m=>d*Math.pow(1-m,.8)+.004,p,_,20,7),a=(h,d,p,_,m,g,A)=>{let F=i(new st(h,He?12:24,He?9:18),d,p,_,m,g);return A&&F.scale.set(...A),F},c=new Mn;c.moveTo(-.5,0),c.quadraticCurveTo(-.35,.55,-.85,1.25),c.quadraticCurveTo(-.05,.95,.08,.6),c.quadraticCurveTo(.3,.75,.22,.95),c.quadraticCurveTo(.65,.55,.5,0),c.closePath();let l=new $n(c,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:He?3:6});l.translate(0,0,-.08);function u(h){a(.21,t,0,.04,0,h,[1.15,.95,.95]),r([[.05,.07,0],[.28,.07,0],[.46,.04,0],[.56,.1,0]],d=>.155-d*.07,t,h),a(.085,t,.55,.12,0,h,[1,.9,1.25]);for(let d of[-1,1])a(.038,t,.6,.15,d*.065,h),o([[.58,.15,d*.07],[.62,.24,d*.1],[.54,.27,d*.1],[.53,.21,d*.09]],.03,t,h);r([[0,-.06,0],[.2,-.17,0],[.38,-.23,0],[.5,-.2,0]],d=>.11-d*.065,t,h),o([[.18,-.13,0],[.32,-.15,0],[.42,-.11,0],[.47,-.14,0]],.04,t,h);for(let d of[-1,1]){o([[.44,0,d*.08],[.47,-.07,d*.095],[.45,-.13,d*.09]],.026,t,h),o([[.4,-.2,d*.05],[.44,-.14,d*.065],[.43,-.09,d*.062]],.018,t,h),o([[.1,0,d*.15],[.3,-.015,d*.14],[.48,-.01,d*.09],[.55,.04,d*.06]],.028,t,h),a(.052,t,.15,.135,d*.15,h);let p=i(new dt(.058,.016,6,20),t,.165,.135,d*.178,h);p.rotation.y=d*.3,a(.02,t,.17,.135,d*.198,h),o([[.25,.17,d*.13],[.13,.26,d*.17],[0,.25,d*.2],[-.12,.33,d*.24]],.055,t,h),r([[.02,.2,d*.09],[-.14,.36,d*.13],[-.34,.45,d*.16],[-.52,.43,d*.18]],m=>.045*(1-m)+.008,t,h,24,8),o([[-.14,.36,d*.13],[-.16,.5,d*.17],[-.24,.57,d*.18]],.028,t,h),o([[-.33,.45,d*.16],[-.36,.56,d*.2],[-.46,.6,d*.22]],.022,t,h);let _=i(l,t,-.08,.1,d*.19,h);_.scale.set(.15,.17,.3),_.rotation.set(d*.7,0,.9);for(let m=0;m<6;m++){let g=.12-m*.065,A=.36+m%2*.12;o([[-.06,g,d*.17],[-.06-A*.45,g-.06,d*(.27+m*.008)],[-.06-A*.8,g+.02,d*.25],[-.06-A,g+.13-m*.012,d*.21]],.058,t,h)}o([[.52,.09,d*.1],[.62,-.02,d*.24],[.52,-.17,d*.34],[.34,-.2,d*.36],[.26,-.1,d*.34]],.022,t,h)}for(let d=-2;d<=2;d++)o([[.3-Math.abs(d)*.04,-.24,d*.045],[.24,-.38,d*.08],[.08,-.44,d*.11],[.04,-.36,d*.12]],.042,t,h);a(.052,t,.41,-.09,0,h)}function f(h,d,p,_){let[m,g,A]=d,F=(P,w,T)=>[m+P*_,g+w*_,A+T*_*p];r([F(0,0,.5),F(-.5,-.6,1.4),F(.1,-1.25,1.55),F(.45,-1.5,1.6)],P=>_*(.55-P*.27),t,h,16,10);for(let P=0;P<3;P++)o([F(-.45,-.55-P*.12,1.4),F(-1.1,-.5-P*.2,1.55),F(-1.55,-.2-P*.25,1.4)],.2*_,t,h);for(let P=-2;P<=2;P++)o([F(.42,-1.45,1.6+P*.12),F(.95,-1.45,1.6+P*.38),F(1.15,-1.9,1.6+P*.5)],.17*_,t,h)}return function({path:d,r:p,headDir:_,headScale:m,legs:g=[.3,.72],parent:A}){let F=new Ye;A.add(F);let P=j=>p*(j<.55?.18+1.5*j:1.005-(j-.55)*.35),w=r(d,P,n,F,140,18),T=w.getLength(),x=Math.floor(T/(p*.95)),C=new J(0,1,0);for(let j=1;j<x;j++){let ee=j/x,oe=w.getPointAt(ee),se=w.getTangentAt(ee),re=new J().crossVectors(se,C).normalize(),he=new J().crossVectors(re,se).normalize();he.y<0&&(he.negate(),re.negate());let K=P(ee),Z=new Tt().setFromRotationMatrix(new rt().makeBasis(se,he,new J().crossVectors(se,he))),U=i(l,t,0,0,0,F);U.position.copy(oe).addScaledVector(he,K*.86),U.quaternion.copy(Z),U.scale.setScalar(K*(j%2?.95:1.25))}let X=w.getPointAt(0),B=w.getTangentAt(0).negate();for(let j=0;j<6;j++){let ee=j*1.05,oe=new J(Math.cos(ee)*.35,Math.sin(ee)*.9+.3,Math.sin(ee*2)*.45);o([X.toArray(),X.clone().addScaledVector(B,p*2).addScaledVector(oe,p*1.4).toArray(),X.clone().addScaledVector(B,p*3.4).addScaledVector(oe,p*3).toArray()],p*.45,t,F)}for(let j of g){let ee=w.getPointAt(j),oe=P(j);for(let se of[-1,1])f(F,[ee.x,ee.y,ee.z+se*oe*.2],se,oe*1.15)}let $=new Ye;$.position.copy(w.getPointAt(1)),$.scale.setScalar(m),F.add($);let te=s(_).normalize();return $.rotation.order="YZX",$.rotation.y=Math.atan2(-te.z,te.x),$.rotation.z=Math.asin(te.y),u($),F}}function $0(i,e){i.updateMatrixWorld(!0);let t=new Map,n=[],s=new J,r=o=>[o.type,o.color.getHex(),o.roughness,o.metalness,o.emissive&&o.emissive.getHex(),o.emissiveIntensity,o.map&&o.map.uuid,o.bumpMap&&o.bumpMap.uuid,o.alphaMap&&o.alphaMap.uuid,o.roughnessMap&&o.roughnessMap.uuid,o.metalnessMap&&o.metalnessMap.uuid,o.emissiveMap&&o.emissiveMap.uuid,o.transparent,o.clearcoat,o.side,o.envMapIntensity,o.vertexColors].join("|");i.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||e.has(o)||!o.material.isMeshStandardMaterial||!o.visible)return;s.setFromMatrixPosition(o.matrixWorld);let a=r(o.material)+"|"+o.castShadow+"|"+(s.z>7?2:s.z>-12?1:0);t.has(a)||t.set(a,{m:o.material,cast:o.castShadow,list:[]}),t.get(a).list.push(o)});for(let o of t.values()){let a=o.list.map(u=>{let f=u.geometry,h=new ft,d=f.attributes.position.count;for(let p of["position","normal","uv"])h.setAttribute(p,f.attributes[p]?f.attributes[p].clone():new $t(new Float32Array(d*2),2));if(o.m.vertexColors&&h.setAttribute("color",f.attributes.color.clone()),h.setIndex(f.index?f.index.clone():[...Array(d).keys()]),h.applyMatrix4(u.matrixWorld),u.matrixWorld.determinant()<0){let p=h.index.array;for(let _=0;_<p.length;_+=3){let m=p[_];p[_]=p[_+2],p[_+2]=m}}return h}),c=po(a,!1);if(!c)continue;let l=new ot(c,o.m);l.castShadow=o.cast,l.receiveShadow=!0,l.matrixAutoUpdate=!1,i.add(l),n.push(...o.list),a.forEach(u=>u.dispose())}n.forEach(o=>o.parent.remove(o))}var Ai=document.querySelector("#stage"),Kt=new uu({antialias:!He,powerPreference:"high-performance"});Kt.setPixelRatio(Math.min(devicePixelRatio,He?1.35:2));Kt.shadowMap.enabled=!0;Kt.shadowMap.type=sr;Kt.toneMapping=or;Kt.toneMappingExposure=.95;Ai.appendChild(Kt.domElement);var ht=new Vr;ht.fog=new Qo(13621727,70,190);var li=new hn(50,1,.3,600),It=(i,e,t)=>new J(i,e,t),nf=It(.55,.62,.56).normalize(),sf=new ln({side:Sn,depthWrite:!1,fog:!1,uniforms:{sun:{value:nf},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun;uniform float night;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
  void main(){float y=max(d.y,0.);vec3 c=mix(vec3(.66,.74,.80),vec3(.13,.30,.58),pow(y,.55));
  float cl=smoothstep(.48,.82,fbm(d.xz/(y+.12)*1.4));c=mix(c,vec3(.92,.91,.89),cl*smoothstep(.02,.25,y)*.85);
  float s=max(dot(d,sun),0.);c+=vec3(1.,.75,.45)*(pow(s,600.)*3.+pow(s,8.)*.18);
  if(night>.5){vec3 k=mix(vec3(.035,.05,.11),vec3(.004,.008,.03),pow(y,.5));vec2 q=vec2(atan(d.z,d.x)*180.,d.y*220.);k+=step(.9965,h(floor(q)))*smoothstep(.05,.3,y)*.9;float mo=dot(d,normalize(vec3(-.35,.3,-.89)));k+=vec3(1.,.95,.8)*(smoothstep(.9993,.9996,mo)*1.6+pow(max(mo,0.),200.)*.18);c=mix(k,vec3(.02,.025,.05),cl*.5);}
  gl_FragColor=vec4(c,1.);}`});ht.add(new ot(new st(300,48,24),sf));{let i=new Vr;i.add(new ot(new st(50,32,16),sf));let e=new ot(new vn(48,32),new jt({color:9071184}));e.rotation.x=-Math.PI/2,e.position.y=-2,i.add(e),ht.environment=new ao(Kt).fromScene(i,.02).texture,ht.environmentIntensity=.55}ht.add(new ya(13623541,8018496,.7));var qM=ht.children[ht.children.length-1],Ds=new ir(16769720,2.8);Ds.position.copy(nf).multiplyScalar(60);Ds.castShadow=!0;Ds.shadow.mapSize.set(He?1024:2048,He?1024:2048);Kt.shadowMap.autoUpdate=!1;Kt.shadowMap.needsUpdate=!0;Ds.shadow.bias=-4e-4;Ds.shadow.normalBias=.03;Object.assign(Ds.shadow.camera,{left:-30,right:30,top:34,bottom:-30,near:10,far:140});ht.add(Ds);function Wi(i,e,t,n=1,s=1,r=!0){let o=document.createElement("canvas");o.width=i,o.height=e,t(o.getContext("2d"),i,e);let a=new rn(o);return r&&(a.colorSpace=Rt),a.wrapS=a.wrapT=Fn,a.repeat.set(n,s),a.anisotropy=He?4:16,a}var Uu=(i,e,t,n,s)=>{for(let r=0;r<n;r++){let o=Ae()<.5?0:255;i.fillStyle="rgba("+o+","+o+","+o+","+Ae()*s+")",i.beginPath(),i.arc(Ae()*e,Ae()*t,.5+Ae()*3,0,7),i.fill()}};function rf(i,e,t,n,s,r,o){let a=c=>(l,u,f)=>{l.fillStyle=c?"#333":n,l.fillRect(0,0,u,f);let h=u/s,d=f/r;for(let p=0;p<r;p++)for(let _=-1;_<=s;_++){let m=_*h+(o&&p%2?h/2:0),g=Ae();l.fillStyle=c?"#bbb":t(g),l.fillRect(m+3,p*d+3,h-6,d-6)}Uu(l,u,f,2600,c?.25:.16)};return{map:Wi(1024,1024,a(!1),i,e),bumpMap:Wi(1024,1024,a(!0),i,e,!1),bumpScale:2.5}}var Ct=i=>new Et(i),Nm=i=>"rgb("+(150+i*40|0)+","+(68+i*24|0)+","+(44+i*14|0)+")",YM=Ct(Object.assign({roughness:.82},rf(10,14,Nm,"#6b4a38",6,6,!1))),Ps=Ct(Object.assign({roughness:.9},rf(6,2,i=>"rgb("+(214+i*20|0)+","+(187+i*18|0)+","+(132+i*18|0)+")","#c9b68c",8,18,!0))),wo=Ct(Object.assign({roughness:.88},rf(5,2,Nm,"#cbbfa8",8,20,!0))),Ls=Wi(512,512,(i,e,t)=>{i.fillStyle="#8f897c",i.fillRect(0,0,e,t),Uu(i,e,t,5e3,.3)}),en=Ct({map:Ls,bumpMap:Ls,bumpScale:1.5,roughness:.85}),ui=Ct({map:Ls,color:12173988,roughness:.9}),KM=Wi(512,512,(i,e,t)=>{i.fillStyle="#5a2a14",i.fillRect(0,0,e,t);for(let n=0;n<320;n++){let s=Ae()*e;i.strokeStyle=Ae()<.7?"rgba(20,6,0,.4)":"rgba(200,120,70,.16)",i.lineWidth=.5+Ae()*2.5,i.beginPath();for(let r=0;r<=t;r+=16)i.lineTo(s+Math.sin(r*.02+n)*4,r);i.stroke()}}),Hi=new Pt({map:KM,roughness:.45,clearcoat:.4,clearcoatRoughness:.3}),Fu=new Pt({color:7213578,roughness:.35,clearcoat:.7}),Eo=Ct({color:14263872,metalness:1,roughness:.32}),Iu=Ct({color:7295536,metalness:.9,roughness:.45}),Tn=Ct({map:Ls,color:14275261,roughness:.9}),Is=Ct({map:Ls,color:9075304,roughness:.8});function _t(i,e,t=0,n=0,s=0,r=ht){let o=new ot(i,e);return o.position.set(t,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),o}var of=(i,e,t,n=.04)=>He&&Math.min(i,e,t)<.16?new nn(i,e,t):new fo(i,e,t,He?1:2,Math.min(n,i/2.1,e/2.1,t/2.1)),je=(i,e,t,n,s,r,o,a)=>_t(of(i,e,t),n,s,r,o,a),Co=(i,e,t,n=24)=>new Ft(i,e,t,n),hs=(i,e=48)=>new Vn(i.map(t=>new Me(t[0],t[1])),e),fs=i=>new st(i,He?12:20,He?9:14);function bn(i,e,t,n,s=ht,r=48,o=12){He&&(r=Math.max(2,Math.ceil(r*.6)),o=Math.max(4,Math.ceil(o*.6)));let a=new zt(i.map(h=>It(...h))),c=new Wt(a,r,1,o),l=c.attributes.position,u=It(),f=It();for(let h=0;h<=r;h++){a.getPointAt(h/r,f);let d=e+(t-e)*(h/r);for(let p=0;p<=o;p++){let _=h*(o+1)+p;u.fromBufferAttribute(l,_).sub(f).multiplyScalar(d).add(f),l.setXYZ(_,u.x,u.y,u.z)}}return _t(c,n,0,0,0,s)}var Xi=(i,e,t,n=!0)=>{let s=new $s(i,e,t.length),r=new Yt,o=new Xe;return t.forEach((a,c)=>{r.position.copy(a.p),r.scale.set(...a.s||[1,1,1]),a.q?r.quaternion.copy(a.q):r.rotation.set(...a.r||[0,0,0]),r.updateMatrix(),s.setMatrixAt(c,r.matrix),a.c!==void 0&&s.setColorAt(c,o.setHex(a.c))}),s.castShadow=n,s.receiveShadow=!0,ht.add(s),s},ZM=Wi(512,512,(i,e,t)=>{i.fillStyle="#56672f",i.fillRect(0,0,e,t);for(let n=0;n<9e3;n++){let s=Ae()*e,r=Ae()*t;i.strokeStyle="hsl("+(70+Ae()*30)+",40%,"+(20+Ae()*30)+"%)",i.beginPath(),i.moveTo(s,r),i.lineTo(s+Ae()*6-3,r-3-Ae()*8),i.stroke()}},40,40);_t(new Bt(260,260),Ct({map:ZM,roughness:1}),0,-.02,0).rotation.x=-Math.PI/2;_t(new Bt(26,54),YM,0,.01,3).rotation.x=-Math.PI/2;je(3.2,.04,17,en,0,.02,12.5);for(let i of[-1.75,1.75])je(.3,.1,17,en,i,.05,12.5);var Ns=new Mn;Ns.moveTo(-.1,.11);Ns.lineTo(.1,.11);Ns.lineTo(.1,-.05);Ns.quadraticCurveTo(.07,-.13,0,-.16);Ns.quadraticCurveTo(-.07,-.13,-.1,-.05);Ns.closePath();var JM=He?new er(Ns,2).scale(1.3,1.3,1):new $n(Ns,{depth:.028,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:4}),$M=Ct({map:Ls,color:16777215,roughness:.78,side:He?pt:Wn}),Am=Wi(256,256,(i,e,t)=>{i.fillStyle="#4a2414",i.fillRect(0,0,e,t);for(let n=0;n<6;n++)for(let s=0;s<6;s++){let r=Ae();i.fillStyle="rgb("+(132+r*36|0)+","+(62+r*20|0)+","+(38+r*12|0)+")",i.fillRect(s*e/6+2,n*t/6+2,e/6-4,t/6-4)}}),jM=Ct({map:Am,emissiveMap:Am,emissive:3815994,roughness:.95,side:pt}),Em=[10242606,9059880,11032116,8206888,9652787,7289388,10510396];function Ou(i,e,t,n,s,r,o,a){let c=p=>t+o*Math.pow(1-p,1.45),l=p=>(_,m)=>It(i+_*(n+(s-n)*m),c(m)+a*m*m*m*Math.pow(Math.abs(_),5),e+p*m*r),u=p=>(_,m)=>It(i+p*(n+(s-n)*m),c(m)+a*m*m*m*Math.pow(Math.abs(_),5),e-p*_*r*m),f=[],h=jM;for(let[p,_,m]of[[l(1),1,n+s],[l(-1),-1,n+s],[u(1),1,r],[u(-1),-1,r]]){let F=[],P=[],w=[];for(let C=0;C<=20;C++)for(let X=0;X<=48;X++){let B=p(X/48*2-1,C/20);F.push(B.x,B.y-.06,B.z),w.push(X/48*m*2/1.2,C/20*Math.hypot(r,o)/1.2)}for(let C=0;C<20;C++)for(let X=0;X<48;X++){let B=C*49+X,$=B+48+1;P.push(B,$,B+1,$,$+1,B+1)}let T=new ft;T.setAttribute("position",new We(F,3)),T.setAttribute("uv",new We(w,2)),T.setIndex(P),T.computeVertexNormals(),_t(T,h).castShadow=!1;let x=Math.ceil(Math.hypot(r,o)/(He?.19:.14));for(let C=0;C<=x;C++){let X=.02+C/x*.98,B=p(-1,X).distanceTo(p(1,X)),$=Math.max(1,Math.round(B/(He?.27:.2)));for(let te=0;te<$;te++){let j=-1+(te+.5+C%2*.5)/$*2;if(j>1)continue;let ee=p(j,X),oe=p(Math.min(1,j+.01),X).sub(p(Math.max(-1,j-.01),X)).normalize(),se=p(j,Math.min(1,X+.01)).sub(p(j,Math.max(0,X-.01))).normalize(),re=It().crossVectors(oe,se);re.y<0&&re.negate(),re.normalize();let he=se.clone().negate(),K=It().crossVectors(he,re).normalize(),Z=new Tt().setFromRotationMatrix(new rt().makeBasis(K,It().crossVectors(re,K),re));Z.multiply(new Tt().setFromAxisAngle(It(1,0,0),.13)),f.push({p:ee.addScaledVector(re,-.012),q:Z,c:Em[Ae()*Em.length|0]})}}}Xi(JM,$M,f,!He);let d=t+o;je(n*2+.2,.34,.26,Is,i,d+.12,e),je(n*2+.4,.08,.34,Tn,i,d+.32,e),je(n*2+.3,.06,.32,Tn,i,d-.02,e);for(let p=-n+.3;p<n-.2;p+=.42)for(let _ of[-1,1])_t(new dt(.09,.025,8,20),Tn,i+p,d+.13,e+_*.135);for(let p of[-1,1])for(let _ of[-1,1]){let m=[];for(let T=0;T<=8;T++){let x=l(_)(p,T/8);m.push([x.x,x.y+.1,x.z])}bn(m,.14,.11,Is,ht,40),bn(m.map(T=>[T[0],T[1]+.12,T[2]]),.05,.05,Tn,ht,40,8);let g=l(_)(p,1),A=It(p*.75,0,_*.66),F=Math.min(1,r/3.9),P=(T,x)=>[g.x+A.x*T*F,g.y+x*F,g.z+A.z*T*F];if(bn([P(0,.1),P(.42,.24),P(.68,.6),P(.52,.95),P(.26,.9),P(.3,.72)],.13*F,.025*F,Is,ht,40),bn([P(.3,.2),P(.62,.3),P(.92,.55)],.06*F,.008,Tn,ht,16,8),F<.9)continue;let w=l(_)(p,.62);_t(fs(.16),ui,w.x,w.y+.33,w.z).scale.set(.8,1,1.1),_t(fs(.1),ui,w.x+p*.08,w.y+.52,w.z+_*.07)}return d}var j0=Wi(512,512,(i,e,t)=>{i.fillStyle="#a3a29d",i.fillRect(0,0,e,t),Uu(i,e,t,6e3,.16)}),Dm=Ct({map:j0,bumpMap:j0,bumpScale:1.2,roughness:.93}),QM=Wi(512,512,(i,e,t)=>{i.fillStyle="#777",i.fillRect(0,0,e,t);for(let n=-1;n<=8;n++)for(let s=-1;s<=8;s++){let r=s*64+n%2*32,o=n*64,a=i.createRadialGradient(r+14,o+32,4,r+14,o+32,46);a.addColorStop(0,"#ddd"),a.addColorStop(1,"#555"),i.fillStyle=a,i.beginPath(),i.arc(r,o+32,40,-Math.PI/2,Math.PI/2),i.fill(),i.strokeStyle="#222",i.lineWidth=5,i.stroke()}},44,3,!1),e2=Ct({map:j0,bumpMap:QM,bumpScale:5,roughness:.93}),Um=wm({mesh:_t,rnd:Ae,mat:Dm,bodyMat:e2});function Cm(i,e,t,n,s){let r=(o,a)=>[i+n*s*o,e+a,t];Um({path:[r(0,.62),r(.1,.28),r(.24,.62),r(.4,.2),r(.56,.66),r(.72,.22),r(.84,.45),r(.9,.78)],r:.14,headDir:[n,.1,0],headScale:.7,legs:[.4,.72],parent:ht})}function Fm(i,e,t){_t(Co(.34,.34,.14,40),Fu,i,e,t).rotation.x=Math.PI/2,_t(new dt(.35,.05,10,40),Eo,i,e,t);for(let n=-5;n<=5;n++){let s=Math.PI/2+n*.36,r=.44;bn([[i+Math.cos(s)*r,e+Math.sin(s)*r,t],[i+Math.cos(s+.12)*(r+.14),e+Math.sin(s+.12)*(r+.14),t],[i+Math.cos(s)*(r+.3),e+Math.sin(s)*(r+.3),t]],.05,.004,Eo,ht,12,6)}je(.6,.2,.3,Is,i,e-.45,t)}var{column:Pu,khung:t2,lim:kw}=bm({S:ht,mesh:_t,bx:je,lathe:hs,tube:bn,inst:Xi,wood:Hi,stone:en,gold:Eo,lacq:Fu,relief:_n,vine:Ln,lotus:bi,gv:xn});function Q0(i,e,t,n,s,r=0){let o=new Ye;o.position.set(i,e,t),o.rotation.y=r,ht.add(o),je(n,s,.07,Hi,0,s/2,0,o);for(let[a,c]of[[s*.16,s*.22],[s*.38,s*.14]])je(n*.76,c,.03,Fu,0,a,.045,o),_t(new dt(Math.min(n,c)*.22,.016,8,24),Eo,0,a,.066,o);je(n*.8,s*.44,.02,Ct({color:1313285,roughness:1}),0,s*.71,.036,o);for(let a=0;a<6;a++)je(.028,s*.44,.035,Hi,-n*.4+n*.8*a/5,s*.71,.056,o);for(let a=0;a<7;a++)je(n*.8,.028,.03,Hi,0,s*.5+s*.42*a/6,.056,o)}function n2({z:i,floor:e,hw:t,hd:n,H:s,roofH:r,bays:o,open:a,mo:c}){je(t*2+1.4,e,n*2+1.4,wo,0,e/2,i),je(t*2+1.6,.14,n*2+1.6,en,0,e,i);let l=e+.07,u=t*2/o;for(let _=0;_<=o;_++){let m=-t+_*u;Pu(m,l,i+n,s),Pu(m,l,i+n-1.1,s),Pu(m,l,i-n,s),n>3&&Pu(m,l,i-.2,s)}for(let _ of[-1,1]){je(.3,s+.3,n*2+.5,wo,_*(t+.48),l+s/2+.15,i);let m=new Ye;m.position.set(_*(t+.65),l+s*.55,i),m.rotation.y=_*Math.PI/2,ht.add(m),_t(new dt(.55,.08,10,40),Tn,0,0,0,m),_t(new vn(.55,40),Ct({color:1839114}),0,0,-.01,m);for(let g of[0,1,2,3])je(1.05,.07,.05,Tn,0,0,.02,m).rotation.z=g*Math.PI/4}a||je(t*2+1.2,s+.3,.3,wo,0,l+s/2+.15,i-n-.5);let f=i+n-1.1,h=(o-1)/2;for(let _=0;_<o;_++){let m=-t+_*u,g=4,A=(u-.4)/g;for(let F=0;F<g;F++)c.includes(_)?(F===0||F===3)&&Q0(m+.2+(F===0?0:u-.4),l,f-A/2,A,s-.45,F===0?Math.PI/2:-Math.PI/2):Q0(m+.2+A*(F+.5),l,f,A-.015,s-.45);je(u-.2,.16,.16,Hi,m+u/2,l+s-.28,f)}for(let _ of[i+n,i+n-1.1,i-n])je(t*2+.5,.26,.2,Hi,0,l+s+.33,_);for(let _=0;_<=o;_++){let m=-t+_*u;bn([[m,l+s-.1,i+n],[m,l+s+.3,i+n+.45],[m,l+s+.2,i+n+.9]],.11,.05,Hi,ht,20,8)}let d=_n(t*2,.34,(_,m,g)=>{Ln(_,8,g/2,m-8,g/2,g*.24,o*8),_.strokeStyle=xn(220),_.lineWidth=8,_.strokeRect(4,4,m-8,g-8)},{depth:.04});d.position.set(0,l+s+.02,i+n+.11),ht.add(d),t2({z:i,fl:l,hw:t,hd:n,H:s,roofH:r,bays:o});let p=Ou(0,i,l+s+.45,t-.3,t+1.35,n+1.35,r,.75);return Cm(-t+.6,p+.3,i,1,t-1.3),Cm(t-.6,p+.3,i,-1,t-1.3),Fm(0,p+.95,i),l}var i2=[{z:1.6,floor:.6,hw:9.2,hd:4.2,H:2.8,roofH:2.7,bays:5,open:!0,mo:[1,2,3]},{z:-8.2,floor:1.15,hw:7.8,hd:2.8,H:2.95,roofH:2.4,bays:5,open:!0,mo:[1,2,3]},{z:-17,floor:1.7,hw:6.4,hd:3,H:3.15,roofH:2.6,bays:3,mo:[0,1,2]}];for(let i of i2)n2(i);function Ro(i,e,t,n,s=0,r=!0){let o=Math.ceil((t-e)/.14),a=(t-e)/o;for(let u=0;u<o;u++)je(n,a*(u+1),.34,en,s,e+a*(u+1)/2,i+(o-1-u)*.32);if(!r)return;let c=o*.32,l=t-e;for(let u of[-1,1]){let f=s+u*(n/2+.28),h=new Mn;h.moveTo(-.45,0),h.lineTo(-.45,l+.16),h.lineTo(.05,l+.16),h.lineTo(c,.24),h.lineTo(c+.62,.24),h.lineTo(c+.62,0);let d=_t(new $n(h,{depth:.44,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),Dm,f+.22,e,i-.17);d.rotation.y=-Math.PI/2;let p=(_,m)=>[f,e+l+.16-(l-.08)*_+m,i-.17+.05+(c-.05)*_];Um({path:[[f,e+l+.3,i-.55],p(.05,.2),p(.25,.12),p(.45,.28),p(.65,.14),p(.84,.3),[f,e+.55,i+c-.1],[f,e+.98,i+c+.08]],r:.135,headDir:[u*.14,.12,1],headScale:.84,legs:[.36,.7],parent:ht})}}Ro(6.68,0,.67,3);for(let i of[-3.68,3.68])Ro(6.68,0,.67,2.2,i,!1);je(12.4,.67,1.7,en,0,.335,-3.95);je(12.4,1.22,1.9,en,0,.61,-12.55);Ro(-4.53,.67,1.22,2.6);for(let i of[-3.5,3.5])Ro(-4.53,.67,1.22,2,i,!1);Ro(-13.13,1.22,1.77,2.6);for(let i of[-3.5,3.5])Ro(-13.13,1.22,1.77,2,i,!1);function Rm(i,e,t,n){je(n+.3,.5,n+.3,en,i,.25,e),je(n,t,n,Ps,i,t/2+.4,e);for(let s of[.7,t-.2,t+.4])je(n+.16,.14,n+.16,Tn,i,s,e);je(n+.06,.5,n+.06,Is,i,t+.75,e),je(n+.24,.1,n+.24,Tn,i,t+1.05,e),_t(hs([[0,0],[n*.34,0],[n*.22,.12],[n*.44,.26],[n*.3,.3],[0,.3]]),ui,i,t+1.1,e),_t(hs([[0,0],[n*.2,.02],[n*.36,.2],[n*.3,.42],[n*.1,.62],[0,.72]]),Tn,i,t+1.38,e);for(let s=0;s<8;s++){let r=new Ye;r.position.set(i,t+1.4,e),r.rotation.y=s*Math.PI/4,ht.add(r);let o=_t(new cn(n*.13,.42,4),ui,0,.14,n*.34,r);o.rotation.x=.35,o.scale.z=.4}}function Pm(i,e,t,n,s,r){_t(of(s+.08,r+.08,.06),en,e,t,n-.02);let o=_n(s,r,(a,c,l)=>{Gn(a,0,0,c,l,c*.14),[...i].forEach((u,f)=>Qn(a,u,c/2,l*.09+f*l*.82/(i.length-1),Math.min(c*.58,l/i.length*.8)))},{depth:.04});o.position.set(e,t,n+.02),ht.add(o)}function Om(i,e,t,n,s){Ou(i,e,t,n*.6,n,s,.75,.35)}function nc(i,e,t,n){let s=Math.hypot(t-i,n-e),r=-Math.atan2(n-e,t-i),o=(i+t)/2,a=(e+n)/2;je(s,1.5,.3,Ps,o,.75,a).rotation.y=r,je(s,.3,.36,wo,o,.15,a).rotation.y=r,je(s,.16,.5,Is,o,1.58,a).rotation.y=r,je(s,.1,.3,Tn,o,1.71,a).rotation.y=r;let c=Math.floor(s/3.2);for(let l=1;l<c;l++){let u=l/c;je(.46,1.9,.46,Ps,i+(t-i)*u,.95,e+(n-e)*u),_t(hs([[0,0],[.3,0],[.34,.1],[.1,.3],[0,.4]],16),Is,i+(t-i)*u,1.9,e+(n-e)*u)}}var Xt=29.5;nc(-13,Xt,-5.6,Xt);nc(5.6,Xt,13,Xt);nc(-13,-23.5,-13,Xt);nc(13,-23.5,13,Xt);nc(-13,-23.5,13,-23.5);function s2(){for(let t of[-1,1])Rm(t*2.25,Xt,4.2,.95),Rm(t*5.2,Xt,2.9,.75),je(2.1,2.4,.4,Ps,t*3.72,1.2,Xt),je(1.1,1.75,.46,Ct({color:1181956}),t*3.72,.88,Xt),_t(new dt(.55,.09,8,32,Math.PI),Tn,t*3.72,1.76,Xt+.24),_t(new vn(.55,32,0,Math.PI),Ct({color:1181956}),t*3.72,1.76,Xt+.232),je(2.3,.3,.5,Tn,t*3.72,2.5,Xt),Om(t*3.72,Xt,2.65,1.25,.65),Q0(t*1.72,.05,Xt-.85,1.65,2.95,-t*Math.PI/2);je(3.6,.42,.55,Ps,0,3.45,Xt),je(3.7,.12,.65,Tn,0,3.7,Xt),je(3,.95,.4,Ps,0,4.2,Xt),je(3.7,.16,.65,Tn,0,4.75,Xt);let i=Ou(0,Xt,4.85,1.35,2.35,.95,1,.5);Fm(0,i+.75,Xt);let e=_n(2.8,.78,(t,n,s)=>{Gn(t,0,0,n,s,s*.16),["\u5802","\u7960","\u65CF","\u5B8B"].forEach((r,o)=>Qn(t,r,n*.17+o*n*.22,s/2,s*.52))},{depth:.05});e.position.set(0,4.2,Xt+.23),ht.add(e),Pm("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB",2.25,2.45,Xt+.6,.62,3.1),Pm("\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE",-2.25,2.45,Xt+.6,.62,3.1)}function r2(i){je(3.8,.3,.9,en,0,.15,i),je(3.4,.35,.6,wo,0,.47,i),je(3,1.55,.34,Ps,0,1.42,i);for(let e of[-1,1]){je(.34,2,.46,Ps,e*1.66,1.64,i),_t(hs([[0,0],[.24,0],[.28,.1],[.08,.28],[0,.45]],20),ui,e*1.66,2.64,i);let t=new ot(new dt(.34,.12,12,32),ui);t.position.set(e*1.98,.95,i),t.castShadow=!0,ht.add(t)}je(3.3,.16,.5,Tn,0,2.27,i),Om(0,i,2.38,1.7,.45);for(let e of[1,-1]){let t=_n(2.7,1.35,(n,s,r)=>{Gn(n,0,0,s,r,r*.13),n.strokeStyle=xn(230),n.lineWidth=r*.035,n.beginPath(),n.arc(s/2,r/2,r*.3,0,7),n.stroke(),Qn(n,e>0?"\u798F":"\u58FD",s/2,r/2,r*.36);for(let o of[-1,1])bi(n,s/2+o*s*.31,r/2,r*.14),Ln(n,s/2+o*r*.36,r*.3,s/2+o*s*.42,r*.3,r*.07,3),Ln(n,s/2+o*r*.36,r*.7,s/2+o*s*.42,r*.7,r*.07,3)},{depth:.06});t.position.set(0,1.45,i+e*.2),e<0&&(t.rotation.y=Math.PI),ht.add(t)}}var Bm=[];function o2(i,e){je(2.2,.22,2.2,en,i,.11,e),je(1.6,.22,1.6,en,i,.33,e);for(let n=0;n<3;n++){let s=n*2.094+Math.PI/2,r=Math.cos(s),o=Math.sin(s);bn([[i+r*.5,1.15,e+o*.5],[i+r*.76,.86,e+o*.76],[i+r*.55,.62,e+o*.55],[i+r*.68,.45,e+o*.68]],.17,.09,Iu,ht,24)}_t(hs([[0,.85],[.55,.9],[.85,1.15],[.92,1.45],[.76,1.66],[.7,1.76],[.88,1.84],[.9,1.93],[.74,1.93],[.66,1.78],[0,1.76]],80),Iu,i,0,e);for(let[n,s]of[[.87,1.18],[.9,1.5],[.89,1.93]]){let r=_t(new dt(n,.03,8,72),Eo,i,s,e);r.rotation.x=Math.PI/2}for(let n of[-1,1])bn([[i+n*.82,1.6,e],[i+n*1.2,1.78,e],[i+n*1.24,2.16,e],[i+n*.98,2.3,e],[i+n*.82,1.98,e]],.1,.07,Iu,ht,32);_t(Co(.7,.7,.04,48),Ct({color:10129542,roughness:1}),i,1.8,e);let t=[];for(let n=0;n<30;n++){let s=Ae()*6.28,r=Math.sqrt(Ae())*.42;t.push({p:It(i+Math.cos(s)*r,2.01,e+Math.sin(s)*r),r:[Math.sin(s)*r*.35,0,-Math.cos(s)*r*.35]})}Xi(Co(.0045,.0045,.42,5),Ct({color:9196326,roughness:.9}),t),Xi(fs(.0065),Ct({color:12735774,emissive:13777928,emissiveIntensity:1.2}),t.map(n=>({p:It(n.p.x+Math.sin(n.r[2])*-.21,n.p.y+.21,n.p.z+Math.sin(n.r[0])*.21)})),!1),Bm.push(It(i,2.5,e))}o2(0,11.2);function a2(i,e,t){let n=new Ye;n.position.set(i,0,e),n.rotation.y=t,ht.add(n),je(1.7,.2,.9,en,0,.1,0,n),bu({mesh:_t,mat:ui,y:.18,k:.66,ry:-Math.PI/2,parent:n}),je(1.1,1.6,.22,en,0,1.45,0,n),_t(Co(.55,.55,.22,32,1),en,0,2.25,0,n).rotation.x=Math.PI/2;let s=Wi(512,768,(r,o,a)=>{r.fillStyle="#77736a",r.fillRect(0,0,o,a),Uu(r,o,a,3e3,.25),r.strokeStyle="#3b372f",r.lineWidth=10,r.strokeRect(20,20,o-40,a-40),r.fillStyle="#2c2821",r.textAlign="center",r.font="90px Tho, serif",r.fillText("\u529F\u5FB7",o/2,120),r.font="30px Tho, serif";for(let c=0;c<9;c++)for(let l=0;l<14;l++)r.fillText("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE"[Ae()*14|0],70+c*47,210+l*37)});_t(new Bt(.95,1.45),Ct({map:s,roughness:.8}),0,1.45,.115,n)}function c2(i,e){je(1.5,.3,1.5,en,i,.15,e),je(1.15,1.2,1.15,wo,i,.9,e),je(.55,.6,1.18,Ct({color:853508}),i,.72,e),_t(fs(.16),Ct({color:16742944,emissive:16734728,emissiveIntensity:3}),i,.5,e+.45).scale.y=.5,je(1.35,.12,1.35,Tn,i,1.56,e),Ou(i,e,1.65,.2,.85,.85,.7,.3),_t(hs([[0,0],[.14,0],[.18,.12],[.06,.24],[.1,.32],[0,.44]],16),ui,i,2.4,e)}function l2(i,e){je(.55,.2,.55,en,i,.1,e),_t(Co(.12,.17,.9,8),ui,i,.65,e),je(.5,.1,.5,en,i,1.15,e),je(.34,.36,.34,Ct({color:16769704,emissive:16756816,emissiveIntensity:.9}),i,1.38,e);for(let t of[-1,1])for(let n of[-1,1])je(.07,.4,.07,en,i+t*.18,1.38,e+n*.18);_t(new cn(.48,.34,4),ui,i,1.76,e).rotation.y=Math.PI/4,_t(fs(.09),ui,i,1.97,e)}for(let i of[-1,1])for(let e of[9,14.2,20.4,25.4])l2(i*5,e);var zm=[];for(let i of[-1,1])for(let e of[5.6,7.4,9.2]){_t(hs([[0,0],[.26,0],[.42,.22],[.36,.46],[.4,.52],[0,.48]],24),Ct({color:3099243,roughness:.2}),i*e,0,7.6),bn([[i*e,.45,7.6],[i*e+.14,.75,7.6],[i*e-.08,1,7.6],[i*e,1.2,7.6]],.07,.025,Hi,ht,16,6);for(let[n,s,r]of[[.22,.8,.22],[-.24,1.02,.2],[0,1.28,.25]])for(let o=0;o<150;o++){let a=Ae()*6.28,c=Math.sqrt(Ae())*r;zm.push({p:It(i*e+n+Math.cos(a)*c,s+(Ae()-.5)*.1+(r-c)*.25,7.6+Math.sin(a)*c),r:[Ae()*.8-.4,Ae()*6,0],c:[4025128,5078318,3431458][Ae()*3|0]})}}function Gm(i,e,t){let n=new Bt(e,i,2,8);n.translate(0,i/2,0);let s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)/i;s.setX(r,s.getX(r)*Math.sin(Math.PI*(.06+o*.92))),s.setZ(r,-t*o*o*i-Math.abs(s.getX(r))*.35)}return n.computeVertexNormals(),n}var af=Ct({color:16777215,roughness:.65,side:pt}),cf=[],km=[];function tc(i,e,t){bn([[i,0,e],[i+.06,t*.5,e],[i-.03,t,e]],.17,.12,Ct({map:Ls,color:10986893,roughness:.9}),ht,24,12);for(let n=.35;n<t-.4;n+=.32){let s=_t(new dt(.155-n/t*.035,.014,6,20),Is,i+.05*Math.sin(n/t*3),n,e);s.rotation.x=Math.PI/2}bn([[i-.03,t,e],[i-.03,t+.9,e]],.13,.08,Ct({color:7311162,roughness:.5}),ht,8,12);for(let n=0;n<11;n++){let s=n*2.4,r=2.1+Ae()*.6,o=.6+Ae()*.7,a=It(Math.cos(s),0,Math.sin(s)),c=l=>It(i-.03,t+.85,e).addScaledVector(a,r*l).add(It(0,o*Math.sin(l*2.2)-l*l*.9,0));bn([0,.33,.66,1].map(l=>c(l).toArray()),.035,.008,Ct({color:5599788}),ht,16,6);for(let l=2;l<30;l++)for(let u of[-1,1]){let f=l/30,h=It(-a.z*u,-.45,a.x*u).addScaledVector(a,.7).normalize(),d=new Tt().setFromUnitVectors(It(0,1,0),h),p=Math.sin(Math.PI*f)*.75+.3;cf.push({p:c(f),q:d,s:[p,p,p],c:[5208612,6130220,4483872][Ae()*3|0]})}}for(let n=0;n<26;n++)_t(fs(.055),Ct({color:9086266,roughness:.4}),i+Ae()*.4-.2,t-.05-Ae()*.4,e+Ae()*.4-.2)}for(let i of[-1,1])tc(i*11.3,7,6.2),tc(i*10.6,12,5.4),tc(i*11.6,17.5,6.8),tc(i*11,22.8,5.8),tc(i*11.5,27,6.4);function Vm(i,e){let t=Ct({map:Ls,color:11774096,roughness:.95}),n=(s,r,o,a,c)=>{let l=s.clone().addScaledVector(r,o),u=s.clone().lerp(l,.5).add(It(Ae()*.3-.15,Ae()*.15,Ae()*.3-.15));if(bn([s.toArray(),u.toArray(),l.toArray()],a,a*.68,t,ht,10,8),c>0)for(let f=0;f<3;f++){let h=f*2.09+Ae();n(l,It(Math.cos(h)*.75,.6+Ae()*.4,Math.sin(h)*.75).normalize(),o*.74,a*.66,c-1)}else{for(let f=0;f<16;f++){let h=f*2.4,d=new Tt().setFromUnitVectors(It(0,1,0),It(Math.cos(h),.15+Ae()*.6,Math.sin(h)).normalize());cf.push({p:l.clone(),q:d,s:[1.9,1.05,1],c:[4155942,5406509,3562016][Ae()*3|0]})}for(let f=0;f<6;f++){let h=l.clone().add(It(Ae()*.3-.15,.2+Ae()*.12,Ae()*.3-.15));for(let d=0;d<5;d++)km.push({p:h,r:[-1.25,d*1.2566,0],c:16643812});_t(fs(.022),Ct({color:15910202,emissive:3811328}),h.x,h.y+.012,h.z)}}};n(It(i,0,e),It(.05,1,0).normalize(),1.2,.26,2)}Vm(-10,10);Vm(8.6,15);c2(9.6,9.5);var u2=()=>{a2(-9.2,13.5,Math.PI/2.4),r2(16.6),s2()};Xi(new Bt(.09,.06),af,zm);var Hm=[];for(let i=0;i<75;i++){let e=i%3,t=e===0?-15-Ae()*14:e===1?15+Ae()*14:Ae()*46-23,n=e===2?-27-Ae()*14:Ae()*52-24,s=3+Ae()*4.5;if(!(e===1&&n<14)){bn([[t,0,n],[t+Ae()-.5,s*.6,n+Ae()-.5]],.16,.06,Hi,ht,4,5);for(let r=0;r<(He?90:300);r++){let o=Ae()*6.28,a=Math.acos(Ae()*2-1),c=Math.cbrt(Ae())*(1.3+s*.18);Hm.push({p:It(t+Math.sin(a)*Math.cos(o)*c,s*.72+Math.cos(a)*c*.8,n+Math.sin(a)*Math.sin(o)*c),r:[Ae()*3,Ae()*3,Ae()*3],c:[3101216,4287016,5668911,2770972][Ae()*4|0]})}}}Xi(new Bt(.34,.16).scale(He?1.8:1,He?1.8:1,1),af,Hm,!He);Xi(Gm(.55,.11,.25),af,cf);Xi(Gm(.1,.065,-.25),Ct({color:16777215,roughness:.5,side:pt,emissive:2762780}),km,!1);var Bu;{let i=Xt+3.2,e=7.5,t=[];for(let n=0;n<=64;n++){let s=n/64*Math.PI;t.push([Math.cos(s)*e,.2,i+Math.sin(s)*e])}bn(t,.22,.22,en,ht,120),je(e*2+.4,.32,.4,en,0,.14,i);for(let n=0;n<=14;n++){let s=-e+n*e*2/14;je(.16,.7,.16,en,s,.55,i-.05),_t(fs(.11),ui,s,.98,i-.05)}je(e*2,.1,.1,en,0,.72,i-.05),Bu=Tm({S:ht,inst:Xi,V3:It,Z:i,Rr:e})}var Wm=Wi(128,128,i=>{for(let e=0;e<26;e++){let t=34+Ae()*60,n=34+Ae()*60,s=14+Ae()*24,r=i.createRadialGradient(t,n,0,t,n,s);r.addColorStop(0,"rgba(255,255,255,.11)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}}),h2=Array.from({length:140},(i,e)=>{let t=new yi(new si({map:Wm,transparent:!0,depthWrite:!1,opacity:0,color:15131358}));return ht.add(t),{s:t,a:e/140*6}}),Ao=He?{render:()=>Kt.render(ht,li),setSize(){},setPixelRatio(){},addPass(){}}:new mu(Kt,new sn(1,1,{type:pn,samples:4}));Ao.setPixelRatio(Kt.getPixelRatio());He||(Ao.addPass(new gu(ht,li)),Ao.addPass(new ho(new Me(512,512),.18,.5,.96)),Ao.addPass(new xu));var ef={toancanh:[27,25,52,0,1.5,3,18],cong:[0,4.2,45,0,3.4,29,6.4],san:[0,8.8,24.6,0,1.4,4,9.5,1],luhuong:[3.6,3.2,16,-.2,1.7,10.7,2.2],tienduong:[0,3.2,11.5,0,2.4,-6,5.5],tdtrong:[0,2.45,4.1,0,1.6,-1,2.8,1.05],chiengtrong:[2.7,2.8,1.8,5.9,1.7,-1.5,1.7,1],trongchuong:[-2.7,2.8,1.8,-5.9,1.7,-1.5,1.7,1],trungduong:[0,3.5,-4.9,0,2.15,-9.2,2.2,1.2],haucung:[0,3.55,-14.7,0,3.25,-19.3,1.45,1.1],phan:[4.3,3.1,4.1,8.2,1.85,1.1,1.8,1],banda:[-3.6,3.2,20.2,-8,.6,16,2,1.1],maigo:[0,1.9,4.5,0,4.1,-.4,1.2,1],ho:[2.5,4.6,42.5,0,.2,35.2,4.2,1],le_tien:[0,3,3.2,0,1.3,.55,1.25,1.75],le_trung:[0,3.55,-5,0,1.85,-7.6,1.25,1.75],le_hau:[0,3.7,-16.2,0,2.15,-18.6,.85,1.75],thanlinh:[-5.6,2.9,3.9,-7.2,1.8,.1,1.2,1],thodia:[5.6,2.9,3.9,7.2,1.8,.1,1.2,1],anhhung:[-5.3,3.5,-6.6,-6.25,3.05,-9.4,.9,1],thanhtuong:[-6.13,3.99,-8.55,-6.25,3.86,-9.4,.21,1.4],bacho:[4.9,3.1,-6.95,6.25,2.55,-9.4,.9,1],chieumuc:[2.5,3.6,-15.2,4.6,2.7,-19.1,1.2,1],bacap:[31,11,-5,0,2.6,-8,13]},dr="cong",Nu=0,Du=0,bo=!0,Im=It(0,0,0),So=It(0,0,0),To=It(0,0,0),Lu=It(0,0,0);function f2(){let i=ef[dr];Lu.set(i[3],i[4],i[5]),To.set(i[0],i[1],i[2]).sub(Lu);let e=i[6]/(Math.tan(li.fov*Math.PI/360)*li.aspect),t=To.length();e>t&&To.multiplyScalar(Math.min(e,t*(i[7]||(dr==="san"||dr==="tienduong"||dr==="luhuong"?1.15:2.2)))/t),To.add(Lu),i[1]<6&&(To.y=i[1])}var pr=null,tf=0,ci=Sm({C:li,box:Ai,S:ht,onHuong:i=>window.NhaTho.huong(i),onCa:(i,e,t)=>Bu.choAn(i,e,t),ao:{z:Xt+3.2,r:7.5}});Ai.addEventListener("pointerdown",i=>{ci.on||(pr=i.clientX,tf=i.clientY,Ai.setPointerCapture(i.pointerId))});Ai.addEventListener("pointermove",i=>{pr!==null&&(Nu=Math.max(-1.2,Math.min(1.2,Nu+(i.clientX-pr)*.005)),Du=Math.max(-.35,Math.min(.5,Du+(i.clientY-tf)*.004)),pr=i.clientX,tf=i.clientY)});Ai.addEventListener("pointerup",()=>pr=null);Ai.addEventListener("pointercancel",()=>pr=null);function Xm(){let i=Ai.clientWidth,e=Ai.clientHeight;Kt.setSize(i,e,!1),Ao.setSize(i,e),Kt.domElement.style.width=i+"px",Kt.domElement.style.height=e+"px",li.aspect=i/e,li.fov=document.body.classList.contains("walk")?i<e?66:52:i<e?58:42,li.updateProjectionMatrix()}new ResizeObserver(Xm).observe(Ai);Xm();var wi=null,Rs=null,Lm=performance.now();function qm(i){let e=Math.min(.05,(i-Lm)/1e3);Lm=i;let t=i/1e3;f2();let n=bo?1:1-Math.pow(.12,e);if(bo=!1,Im.lerp(To,n),So.lerp(Lu,n),!ci.on){let s=Im.clone().sub(So),r=s.length(),o=Math.atan2(s.x,s.z)-Nu,a=Math.max(.02,Math.min(1.4,Math.asin(s.y/r)+Du));li.position.set(So.x+r*Math.cos(a)*Math.sin(o),So.y+r*Math.sin(a),So.z+r*Math.cos(a)*Math.cos(o)),li.lookAt(So)}ci.on&&ci.tick(e);for(let s of h2){let r=(t*.7+s.a)%6,o=r/6,a=Bm[0];s.s.position.set(a.x+Math.sin(r*1.6+s.a)*.25*o+o*o*.9,a.y+r*.55,a.z+Math.cos(r*1.3+s.a*2)*.2*o);let c=.12+o*1.1;s.s.scale.set(c,c*1.4,1),s.s.material.opacity=Math.min(1,o*8)*(1-o)*.28}Bu.tick(e,t),Rs&&Rs.tick(t),wi&&wi.tick(e,t),Ao.render(),requestAnimationFrame(qm)}new FontFace("Tho","url("+$p+")").load().then(i=>document.fonts.add(i)).catch(()=>{}).then(()=>{u2(),Rs=cm({S:ht,mesh:_t,bx:je,cyl:Co,lathe:hs,ball:fs,tube:bn,rb:of,inst:Xi,wood:Hi,lacq:Fu,gold:Eo,bronze:Iu,M:Ct,V3:It});let i=new Set(Bu.meshes);Object.values(Rs.dang).flatMap(t=>Object.values(t)).forEach(t=>{$0(t,new Set),t.traverse(n=>n.isMesh&&i.add(n))}),$0(ht,i),Kt.shadowMap.needsUpdate=!0,wi=um({S:ht,C:li,R:Kt,box:Ai,sun:Ds,hemi:qM,skyMat:sf,smokeT:Wm,sunDir:nf}),window.NhaTho.ready=!0,requestAnimationFrame(qm)});window.NhaTho={view(i,e){ef[i]&&(ci.on&&(ci.set(!1),bo=!0),dr=i,Nu=Du=0,e&&(bo=!0),wi&&wi.stop(i))},mode(i){wi&&wi.mode(i),Kt.shadowMap.needsUpdate=!0},muc:g0,dang(i,e,t){let n=Rs&&Rs.dang[i];!n||!n[e]||(n[e].visible=t,Kt.shadowMap.needsUpdate=!0)},daDang(i){let e=Rs&&Rs.dang[i];return e?Object.keys(e).filter(t=>e[t].visible):[]},huong(i){return wi?wi.thap({tien:"huong1",trung:"huong2",hau:"huong3"}[i]):!1},cam(i,e){ci.set(!1),dr="_",ef._=[...i,...e,.1,1],bo=!0},get info(){Kt.info.autoReset=!1,Kt.info.reset(),Kt.render(ht,li);let i={calls:Kt.info.render.calls,tris:Kt.info.render.triangles};return Kt.info.autoReset=!0,i},walk(i){ci.set(i,dr),pr=null,i||(bo=!0),wi&&wi.stop(null)},lam(i){ci.lam(i)},nguoi(i){return i?ci.chon(i):ci.loai},get pos(){return ci.pos},ready:!1};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
