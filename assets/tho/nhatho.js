(()=>{var gd=0,Ah=1,xd=2;var nr=1,_d=2,Qr=3,Wn=0,vn=1,ft=2,rs=0,jr=1,os=2,Eh=3,Rh=4,yd=5;var ir=100,vd=101,Md=102,Sd=103,Td=104,bd=200,wd=201,Ad=202,Ed=203,Ch=204,Ph=205,Rd=206,Cd=207,Pd=208,Id=209,Ld=210,Nd=211,Dd=212,Ud=213,Fd=214,Gc=0,kc=1,Vc=2,Ir=3,Hc=4,Wc=5,Xc=6,qc=7,Ih=0,Od=1,Bd=2,Ui=0,Ta=1,ba=2,wa=3,sr=4,Aa=5,Ea=6,Ra=7,dh="attached",zd="detached",Lh=300,as=301,Ss=302,Ca=303,Pa=304,Gn=1e3,ti=1001,Lr=1002,Vt=1003,eo=1004;var Ia=1005;var hn=1006,ml=1007;var Fi=1008;var Xn=1009,Nh=1010,Dh=1011,to=1012,gl=1013,Mi=1014,Cn=1015,dn=1016,xl=1017,_l=1018,rr=1020,Uh=35902,Fh=35899,Oh=1021,Bh=1022,ri=1023,Li=1026,Oi=1027,yl=1028,vl=1029,Ts=1030,Ml=1031;var Sl=1033,La=33776,Na=33777,Da=33778,Ua=33779,Tl=35840,bl=35841,wl=35842,Al=35843,El=36196,Rl=37492,Cl=37496,Pl=37488,Il=37489,Fa=37490,Ll=37491,Nl=37808,Dl=37809,Ul=37810,Fl=37811,Ol=37812,Bl=37813,zl=37814,Gl=37815,kl=37816,Vl=37817,Hl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,Kl=36494,Zl=36495,Jl=36283,$l=36284,Oa=36285,Ql=36286,Gd=2200,kd=2201,jl=2202,Hs=2300,Ws=2301,Bc=2302,ph=2303,ks=2400,Vs=2401,qo=2402,eu=2500,Vd=2501,zh=0,Ba=1,no=2,Hd=3200;var tu=0,Wd=1,Si="",Ct="srgb",Fn="srgb-linear",Yo="linear",Nt="srgb";var zc=7680;var Xd=519,qd=512,Yd=513,Kd=514,Gh=515,Zd=516,Jd=517,kh=518,Vh=519,Hh=35044;var Wh="300 es",ni=2e3,Nr=2001;function Zm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Jm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jm.Float16Array=Float16Array);function $m(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){let i=Dr("canvas");return i.style.display="block",i}var xf={},Ur=null;function Ko(...i){let e="THREE."+i.shift();Ur?Ur("log",e,...i):console.log(e,...i)}function Qd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Qd(i);let e="THREE."+i.shift();if(Ur)Ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Qd(i);let e="THREE."+i.shift();if(Ur)Ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ii(...i){let e=i.join(" ");e in xf||(xf[e]=!0,Ze(...i))}function jd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ep={[Gc]:Gc,[Vc]:Xc,[Hc]:Hc,[Ir]:Wc,[kc]:kc,[Xc]:Vc,[qc]:qc,[Wc]:Ir},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_f=1234567,Vo=Math.PI/180,Xs=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Xh(i,e){return(i%e+e)%e}function Qm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jm(i,e,t){return i!==e?(t-i)/(e-i):0}function Ho(i,e,t){return(1-t)*i+t*e}function eg(i,e,t,n){return Ho(i,e,1-Math.exp(-t*n))}function tg(i,e=1){return e-Math.abs(Xh(i,e*2)-e)}function ng(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function rg(i,e){return i+Math.random()*(e-i)}function og(i){return i*(.5-Math.random())}function ag(i){i!==void 0&&(_f=i);let e=_f+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cg(i){return i*Vo}function lg(i){return i*Xs}function ug(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function hg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function za(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*u,a*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var iu={DEG2RAD:Vo,RAD2DEG:Xs,generateUUID:Ti,clamp:ht,euclideanModulo:Xh,mapLinear:Qm,inverseLerp:jm,lerp:Ho,damp:eg,pingpong:tg,smoothstep:ng,smootherstep:ig,randInt:sg,randFloat:rg,randFloatSpread:og,seededRandom:ag,degToRad:cg,radToDeg:lg,isPowerOfTwo:ug,ceilPowerOfTwo:hg,floorPowerOfTwo:za,setQuaternionFromProperEuler:fg,normalize:Yh,denormalize:qh},ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||c!==h||l!==d||u!==p){let m=c*h+l*d+u*p+f*_;m<0&&(h=-h,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),I=Math.sin(M);g=Math.sin(g*M)/I,a=Math.sin(a*M)/I,c=c*g+h*a,l=l*g+d*a,u=u*g+p*a,f=f*g+_*a}else{c=c*g+h*a,l=l*g+d*a,u=u*g+p*a,f=f*g+_*a;let M=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=M,l*=M,u*=M,f*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-a*d,e[t+2]=l*p+u*d+a*h-c*f,e[t+3]=u*p-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ou.copy(this).projectOnVector(e),this.sub(Ou)}reflect(e){return this.sub(Ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ou=new J,yf=new vt,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],M=s[1],I=s[4],R=s[7],w=s[2],T=s[5],x=s[8];return r[0]=o*_+a*M+c*w,r[3]=o*m+a*I+c*T,r[6]=o*g+a*R+c*x,r[1]=l*_+u*M+f*w,r[4]=l*m+u*I+f*T,r[7]=l*g+u*R+f*x,r[2]=h*_+d*M+p*w,r[5]=h*m+d*I+p*T,r[8]=h*g+d*R+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,d=l*r-o*c,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bu.makeScale(e,t)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bu.makeRotation(-e)),this}translate(e,t){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bu=new st,vf=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dg(){let i={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fn]:{primaries:e,whitePoint:n,transfer:Yo,toXYZ:vf,fromXYZ:Mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:vf,fromXYZ:Mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var ut=dg();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,Yc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=Dr("canvas")),fr.width=e.width,fr.height=e.height;let s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pg=0,Fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zu(s[o].image)):r.push(zu(s[o]))}else r=zu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var mg=0,Gu=new J,fn=class i extends _i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=hn,o=Fi,a=ri,c=Xn,l=i.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ti(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gu).x}get height(){return this.source.getSize(Gu).y}get depth(){return this.source.getSize(Gu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Lh;fn.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(l+1)/2,R=(d+1)/2,w=(g+1)/2,T=(u+h)/4,x=(f+_)/4,A=(p+m)/4;return I>R&&I>w?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=T/n,r=x/n):R>w?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=T/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=A/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Kc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zo=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zc=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $e=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,f,h,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,h,d,p,_,m)}set(e,t,n,s,r,o,a,c,l,u,f,h,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),o=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,p=l*u,_=l*f;t[0]=h+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,p=l*u,_=l*f;t[0]=h-_*a,t[4]=-o*f,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,d=o*f,p=a*u,_=a*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+_,t[1]=c*f,t[5]=_*l+h,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=_-h*f,t[8]=p*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-_*f}else if(e.order==="XZY"){let h=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+_,t[5]=o*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gg,e,xg)}lookAt(e,t,n){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),fs.crossVectors(n,Yn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),fs.crossVectors(n,Yn)),fs.normalize(),ic.crossVectors(Yn,fs),s[0]=fs.x,s[4]=ic.x,s[8]=Yn.x,s[1]=fs.y,s[5]=ic.y,s[9]=Yn.y,s[2]=fs.z,s[6]=ic.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],M=n[3],I=n[7],R=n[11],w=n[15],T=s[0],x=s[4],A=s[8],H=s[12],B=s[1],Q=s[5],ne=s[9],$=s[13],K=s[2],Y=s[6],te=s[10],ie=s[14],ae=s[3],W=s[7],q=s[11],E=s[15];return r[0]=o*T+a*B+c*K+l*ae,r[4]=o*x+a*Q+c*Y+l*W,r[8]=o*A+a*ne+c*te+l*q,r[12]=o*H+a*$+c*ie+l*E,r[1]=u*T+f*B+h*K+d*ae,r[5]=u*x+f*Q+h*Y+d*W,r[9]=u*A+f*ne+h*te+d*q,r[13]=u*H+f*$+h*ie+d*E,r[2]=p*T+_*B+m*K+g*ae,r[6]=p*x+_*Q+m*Y+g*W,r[10]=p*A+_*ne+m*te+g*q,r[14]=p*H+_*$+m*ie+g*E,r[3]=M*T+I*B+R*K+w*ae,r[7]=M*x+I*Q+R*Y+w*W,r[11]=M*A+I*ne+R*te+w*q,r[15]=M*H+I*$+R*ie+w*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],M=c*d-l*h,I=a*d-l*f,R=a*h-c*f,w=o*d-l*u,T=o*h-c*u,x=o*f-a*u;return t*(_*M-m*I+g*R)-n*(p*M-m*w+g*T)+s*(p*I-_*w+g*x)-r*(p*R-_*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],M=t*a-n*o,I=t*c-s*o,R=t*l-r*o,w=n*c-s*a,T=n*l-r*a,x=s*l-r*c,A=u*_-f*p,H=u*m-h*p,B=u*g-d*p,Q=f*m-h*_,ne=f*g-d*_,$=h*g-d*m,K=M*$-I*ne+R*Q+w*B-T*H+x*A;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/K;return e[0]=(a*$-c*ne+l*Q)*Y,e[1]=(s*ne-n*$-r*Q)*Y,e[2]=(_*x-m*T+g*w)*Y,e[3]=(h*T-f*x-d*w)*Y,e[4]=(c*B-o*$-l*H)*Y,e[5]=(t*$-s*B+r*H)*Y,e[6]=(m*R-p*x-g*I)*Y,e[7]=(u*x-h*R+d*I)*Y,e[8]=(o*ne-a*B+l*A)*Y,e[9]=(n*B-t*ne-r*A)*Y,e[10]=(p*T-_*R+g*M)*Y,e[11]=(f*R-u*T-d*M)*Y,e[12]=(a*H-o*Q-c*A)*Y,e[13]=(t*Q-n*H+s*A)*Y,e[14]=(_*I-p*w-m*M)*Y,e[15]=(u*w-f*I+h*M)*Y,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,d=r*u,p=r*f,_=o*u,m=o*f,g=a*f,M=c*l,I=c*u,R=c*f,w=n.x,T=n.y,x=n.z;return s[0]=(1-(_+g))*w,s[1]=(d+R)*w,s[2]=(p-I)*w,s[3]=0,s[4]=(d-R)*T,s[5]=(1-(h+g))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(p+I)*x,s[9]=(m-M)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),c=dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let l=1/o,u=1/a,f=1/c;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,t.setFromRotationMatrix(di),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=ni,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===ni)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Nr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ni,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===ni)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Nr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new J,di=new $e,gg=new J(0,0,0),xg=new J(1,1,1),fs=new J,ic=new J,Yn=new J,Sf=new $e,Tf=new vt,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_g=0,bf=new J,pr=new vt,Wi=new $e,sc=new J,Ro=new J,yg=new J,vg=new vt,wf=new J(1,0,0),Af=new J(0,1,0),Ef=new J(0,0,1),Rf={type:"added"},Mg={type:"removed"},mr={type:"childadded",child:null},ku={type:"childremoved",child:null},Vu=!0,Hu=!0,Xt=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new Zn,n=new vt,s=new J(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new st}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=Vu,this.matrixWorldAutoUpdate=Hu,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(wf,e)}rotateY(e){return this.rotateOnAxis(Af,e)}rotateZ(e){return this.rotateOnAxis(Ef,e)}translateOnAxis(e,t){return bf.copy(e).applyQuaternion(this.quaternion),this.position.add(bf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wf,e)}translateY(e){return this.translateOnAxis(Af,e)}translateZ(e){return this.translateOnAxis(Ef,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sc.copy(e):sc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Ro,sc,this.up):Wi.lookAt(sc,Ro,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Wi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rf),mr.child=e,this.dispatchEvent(mr),mr.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mg),ku.child=e,this.dispatchEvent(ku),ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rf),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,e,yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ro,vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hu=e}};Xt.DEFAULT_UP=new J(0,1,0);var He=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sg={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Wu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Xh(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wu(o,r,e+1/3),this.g=Wu(o,r,e),this.b=Wu(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=tp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ut.workingToColorSpace(En.copy(this),e),Math.round(ht(En.r*255,0,255))*65536+Math.round(ht(En.g*255,0,255))*256+Math.round(ht(En.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Ct){ut.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Fs),pi.s===0&&(pi.h=Fs.h),Fs.s===0&&(Fs.h=pi.h);let n=Ho(pi.h,Fs.h,t),s=Ho(pi.s,Fs.s,t),r=Ho(pi.l,Fs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Be;Be.NAMES=tp;var Jo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zr=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new J,Xi=new J,Xu=new J,qi=new J,gr=new J,xr=new J,Cf=new J,qu=new J,Yu=new J,Ku=new J,Zu=new Pt,Ju=new Pt,$u=new Pt,Gr=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),Xi.subVectors(n,t),Xu.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(Xi),c=mi.dot(Xu),l=Xi.dot(Xi),u=Xi.dot(Xu),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,p=(o*u-a*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(o,qi.y),c.addScaledVector(a,qi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zu.setScalar(0),Ju.setScalar(0),$u.setScalar(0),Zu.fromBufferAttribute(e,t),Ju.fromBufferAttribute(e,n),$u.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zu,r.x),o.addScaledVector(Ju,r.y),o.addScaledVector($u,r.z),o}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Xi.subVectors(e,t),mi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),mi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,n),xr.subVectors(r,n),qu.subVectors(e,n);let c=gr.dot(qu),l=xr.dot(qu);if(c<=0&&l<=0)return t.copy(n);Yu.subVectors(e,s);let u=gr.dot(Yu),f=xr.dot(Yu);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(gr,o);Ku.subVectors(e,r);let d=gr.dot(Ku),p=xr.dot(Ku);if(p>=0&&d<=p)return t.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(xr,a);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return Cf.subVectors(r,s),a=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(Cf,a);let g=1/(m+_+h);return o=_*g,a=h*g,t.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},On=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rc.copy(n.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Co),oc.subVectors(this.max,Co),_r.subVectors(e.a,Co),yr.subVectors(e.b,Co),vr.subVectors(e.c,Co),!Qu(Tg,_r,yr,vr,oc)))return!1;ds.subVectors(yr,_r),ps.subVectors(vr,yr),Os.subVectors(_r,vr);let t=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Os.z,Os.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Os.z,0,-Os.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Os.y,Os.x,0];return Qu(t,_r,yr,vr,oc)?(ac.crossVectors(ds,ps),t=[ac.x,ac.y,ac.z],Qu(t,_r,yr,vr,oc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new J,new J,new J,new J,new J,new J,new J,new J],gi=new J,rc=new On,_r=new J,yr=new J,vr=new J,ds=new J,ps=new J,Os=new J,Co=new J,oc=new J,ac=new J,Bs=new J,Tg=[1,0,0,0,1,0,0,0,1];function Qu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bs.fromArray(i,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=e.dot(Bs),l=t.dot(Bs),u=n.dot(Bs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var rn=new J,cc=new ge,bg=0,Zt=class extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hh,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yh(e,this.array)}};var qs=class extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ys=class extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ze=class extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wg=new On,Po=new J,ju=new J,kn=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);let t=Po.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Po,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(ju)),this.expandByPoint(Po.copy(e.center).sub(ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ag=0,ei=new $e,eh=new Xt,Mr=new J,Kn=new On,Io=new On,Ri=new J,lc=new J,uc=new J,at=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zm(e)?Ys:qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return eh.lookAt(e),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(lc.addVectors(this.boundingBox.min,Kn.min),uc.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(lc),this.boundingBox.expandByPoint(uc)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Io.setFromBufferAttribute(a),this.morphTargetsRelative?(lc.addVectors(Kn.min,Io.min),uc.addVectors(Kn.max,Io.max),Kn.expandByPoint(lc),Kn.expandByPoint(uc)):(Kn.expandByPoint(Io.min),Kn.expandByPoint(Io.max))}Kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ri.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ri));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ri.fromBufferAttribute(a,l),c&&(Mr.fromBufferAttribute(e,l),Ri.add(Mr)),s=Math.max(s,n.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let H=0;H<n.count;H++)a[H]=new J,c[H]=new J;let u=new J,f=new J,h=new J,d=new ge,p=new ge,_=new ge,m=new J,g=new J;function M(H,B,Q){l[H]=l[B]=l[Q]=1,u.fromBufferAttribute(n,H),f.fromBufferAttribute(n,B),h.fromBufferAttribute(n,Q),d.fromBufferAttribute(r,H),p.fromBufferAttribute(r,B),_.fromBufferAttribute(r,Q),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let ne=1/(p.x*_.y-_.x*p.y);isFinite(ne)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(ne),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(ne),a[H].add(m),a[B].add(m),a[Q].add(m),c[H].add(g),c[B].add(g),c[Q].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let H=0,B=I.length;H<B;++H){let Q=I[H],ne=Q.start,$=Q.count;for(let K=ne,Y=Math.min(e.count,ne+$);K<Y;K+=3)M(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let R=new J,w=new J,T=new J,x=new J;function A(H){T.fromBufferAttribute(s,H),x.copy(T);let B=a[H];R.copy(B),R.sub(T.multiplyScalar(T.dot(B))).normalize(),R.lengthSq()===0&&(Math.abs(x.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(x,R).normalize()),w.crossVectors(x,B);let ne=w.dot(c[H])<0?-1:1;o.setXYZW(H,R.x,R.y,R.z,ne)}for(let H=0,B=n.count;H<B;++H)l[H]&&A(H);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new J,r=new J,o=new J,a=new J,c=new J,l=new J,u=new J,f=new J;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let g=0;g<u;g++)h[p++]=l[d++]}return new Zt(h,u,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hh,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new J,xs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?nu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ko("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ko("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yh(e,this.data.array)}},th=new J,Eg=new J,Rg=new st,xi=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=th.subVectors(n,t).cross(Eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rg.getNormalMatrix(e),s=this.coplanarPoint(th).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cg=0,Bn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=jr,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ph,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zc,this.stencilZFail=zc,this.stencilZPass=zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},si=class extends Bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sr,Lo=new J,Tr=new J,br=new J,wr=new ge,No=new ge,np=new $e,hc=new J,Do=new J,fc=new J,If=new ge,nh=new ge,Lf=new ge,yi=class extends Xt{constructor(e=new si){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ks(t,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new xs(n,3,0,!1)),Sr.setAttribute("uv",new xs(n,2,3,!1))}this.geometry=Sr,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-br.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;dc(hc.set(-.5,-.5,0),br,o,Tr,s,r),dc(Do.set(.5,-.5,0),br,o,Tr,s,r),dc(fc.set(.5,.5,0),br,o,Tr,s,r),If.set(0,0),nh.set(1,0),Lf.set(1,1);let a=e.ray.intersectTriangle(hc,Do,fc,!1,Lo);if(a===null&&(dc(Do.set(-.5,.5,0),br,o,Tr,s,r),nh.set(0,1),a=e.ray.intersectTriangle(hc,fc,Do,!1,Lo),a===null))return;let c=e.ray.origin.distanceTo(Lo);c<e.near||c>e.far||t.push({distance:c,point:Lo.clone(),uv:Gr.getInterpolation(Lo,hc,Do,fc,If,nh,Lf,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function dc(i,e,t,n,s,r){wr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(No.x=r*wr.x-s*wr.y,No.y=s*wr.x+r*wr.y):No.copy(wr),i.copy(e),i.x+=No.x,i.y+=No.y,i.applyMatrix4(np)}var Ki=new J,ih=new J,pc=new J,mc=new J,_s=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ih.copy(e).add(t).multiplyScalar(.5),pc.copy(t).sub(e).normalize(),mc.copy(this.origin).sub(ih);let r=e.distanceTo(t)*.5,o=-this.direction.dot(pc),a=mc.dot(this.direction),c=-mc.dot(pc),l=mc.lengthSq(),u=Math.abs(1-o*o),f,h,d,p;if(u>0)if(f=o*c-a,h=o*a-c,p=r*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ih).addScaledVector(pc,h),d}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);let n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,M=n.y-o.y,I=n.z-o.z,R=Math.abs(c),w=Math.abs(l),T=Math.abs(u),x,A,H,B,Q,ne,$,K,Y,te,ie,ae;if(R>=w&&R>=T?(H=c,ne=f,Y=p,ae=g,c>=0?(x=l,A=u,B=h,Q=d,$=_,K=m,te=M,ie=I):(x=u,A=l,B=d,Q=h,$=m,K=_,te=I,ie=M)):w>=T?(H=l,ne=h,Y=_,ae=M,l>=0?(x=u,A=c,B=d,Q=f,$=m,K=p,te=I,ie=g):(x=c,A=u,B=f,Q=d,$=p,K=m,te=g,ie=I)):(H=u,ne=d,Y=m,ae=I,u>=0?(x=c,A=l,B=f,Q=h,$=p,K=_,te=g,ie=M):(x=l,A=c,B=h,Q=f,$=_,K=p,te=M,ie=g)),H===0)return null;let W=x/H,q=A/H,E=1/H,U=B-W*ne,X=Q-q*ne,N=$-W*Y,F=K-q*Y,y=te-W*ae,P=ie-q*ae,L=y*F-P*N,O=U*P-X*y,z=N*X-F*U;if(s){if(L<0||O<0||z<0)return null}else if((L<0||O<0||z<0)&&(L>0||O>0||z>0))return null;let D=L+O+z;if(D===0)return null;let v=E*(L*ne+O*Y+z*ae);return(D>0?v<0:v>0)?null:this.at(v/D,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nf=new $e,zs=new _s,gc=new kn,Df=new J,xc=new J,_c=new J,yc=new J,Uf=new J,Ff=new J,Of=new J,vc=new ge,Mc=new ge,Sc=new ge,sh=new Pt,Tc=new Pt,Bf=new J,bc=new J,et=class extends Xt{constructor(e=new at,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Tc.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=c[l];f!==0&&(sh.fromBufferAttribute(o[l],t),a?Tc.addScaledVector(sh,f):Tc.addScaledVector(sh.sub(n),f))}n.add(Tc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(gc.containsPoint(zs.origin)===!1&&(zs.intersectSphere(gc,Df)===null||zs.origin.distanceToSquared(Df)>(e.far-e.near)**2))&&(Nf.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,d.start),I=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let R=M,w=I;R<w;R+=3){let T=a.getX(R),x=a.getX(R+1),A=a.getX(R+2);s=wc(this,g,e,n,l,u,f,T,x,A),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let M=a.getX(m),I=a.getX(m+1),R=a.getX(m+2);s=wc(this,o,e,n,l,u,f,M,I,R),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,d.start),I=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let R=M,w=I;R<w;R+=3){let T=R,x=R+1,A=R+2;s=wc(this,g,e,n,l,u,f,T,x,A),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let M=m,I=m+1,R=m+2;s=wc(this,o,e,n,l,u,f,M,I,R),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Pg(i,e,t,n,s,r,o,a){let c;if(e.side===vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Wn,a),c===null)return null;bc.copy(a),bc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(bc);return l<t.near||l>t.far?null:{distance:l,point:bc.clone(),object:i}}function wc(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,xc),i.getVertexAttribute("position",c,_c),i.getVertexAttribute("position",l,yc);let u=Pg(i,e,t,n,xc,_c,yc,Bf);if(u){let f=new J;Gr.getBarycoord(Bf,xc,_c,yc,f),s&&(i.getVertexAttribute("uv",a,vc),i.getVertexAttribute("uv",c,Mc),i.getVertexAttribute("uv",l,Sc),u.uv=new ge().addScaledVector(vc,f.x).addScaledVector(Mc,f.y).addScaledVector(Sc,f.z)),r&&(i.getVertexAttribute("uv1",a,vc),i.getVertexAttribute("uv1",c,Mc),i.getVertexAttribute("uv1",l,Sc),u.uv1=new ge().addScaledVector(vc,f.x).addScaledVector(Mc,f.y).addScaledVector(Sc,f.z)),o&&(i.getVertexAttribute("normal",a,Uf),i.getVertexAttribute("normal",c,Ff),i.getVertexAttribute("normal",l,Of),u.normal=new J().addScaledVector(Uf,f.x).addScaledVector(Ff,f.y).addScaledVector(Of,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new J,materialIndex:0};Gr.getNormal(xc,_c,yc,h.normal),u.face=h,u.barycoord=f}return u}var Uo=new Pt,zf=new Pt,Gf=new Pt,kf=new Pt,Fo=new Pt,Ac=new J,rh=new kn,Vf=new $e,oh=new _s,$o=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ac),this.boundingBox.expandByPoint(Ac)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ac),this.boundingSphere.expandByPoint(Ac)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rh.copy(this.boundingSphere),rh.applyMatrix4(s),e.ray.intersectsSphere(rh)!==!1&&(Vf.copy(s).invert(),oh.copy(e.ray).applyMatrix4(Vf),!(this.boundingBox!==null&&oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,oh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Fo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Fo),n.x=Fo.x,n.y=Fo.y,n.z=Fo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;zf.fromBufferAttribute(s.attributes.skinIndex,e),Gf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Uo.copy(t),t.set(0,0,0,0)):(Uo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Uo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Gf.getComponent(r);if(o!==0){let a=zf.getComponent(r);kf.copy(Uo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(kf,o)}}return t.isVector4&&(t.w=Uo.w),t.applyMatrix4(this.bindMatrixInverse)}},kr=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vr=class extends fn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Vt,u=Vt,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hf=new $e,Ig=new $e,Qo=class i{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ig;Hf.multiplyMatrices(a,t[r]),Hf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vr(t,e,e,ri,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ze("Skeleton: No bone found with UUID:",r),o=new kr),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},$i=class extends Zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new $e,Wf=new $e,Ec=[],Xf=new On,Lg=new $e,Oo=new et,Bo=new kn,Zs=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Xf.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Xf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Bo.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(n),e.ray.intersectsSphere(Bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),Wf.multiplyMatrices(n,Ar),Oo.matrixWorld=Wf,Oo.raycast(e,Ec);for(let o=0,a=Ec.length;o<a;o++){let c=Ec[o];c.instanceId=r,c.object=this,t.push(c)}Ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,yl,Cn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gs=new kn,Ng=new ge(.5,.5),Rc=new J,ys=class{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],M=r[12],I=r[13],R=r[14],w=r[15];if(s[0].setComponents(l-o,d-u,g-p,w-M).normalize(),s[1].setComponents(l+o,d+u,g+p,w+M).normalize(),s[2].setComponents(l+a,d+f,g+_,w+I).normalize(),s[3].setComponents(l-a,d-f,g-_,w-I).normalize(),n)s[4].setComponents(c,h,m,R).normalize(),s[5].setComponents(l-c,d-h,g-m,w-R).normalize();else if(s[4].setComponents(l-c,d-h,g-m,w-R).normalize(),t===ni)s[5].setComponents(l+c,d+h,g+m,w+R).normalize();else if(t===Nr)s[5].setComponents(c,h,m,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=Ng.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Rc.x=s.normal.x>0?e.max.x:e.min.x,Rc.y=s.normal.y>0?e.max.y:e.min.y,Rc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qf=new $e,Jc=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(qf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ys),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hr=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$c=new J,Qc=new J,Yf=new $e,zo=new _s,Cc=new kn,ah=new J,Kf=new J,Js=class extends Xt{constructor(e=new at,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$c.fromBufferAttribute(t,s-1),Qc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$c.distanceTo(Qc);e.setAttribute("lineDistance",new ze(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cc.copy(n.boundingSphere),Cc.applyMatrix4(s),Cc.radius+=r,e.ray.intersectsSphere(Cc)===!1)return;Yf.copy(s).invert(),zo.copy(e.ray).applyMatrix4(Yf);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){let g=u.getX(_),M=u.getX(_+1),I=Pc(this,e,zo,c,g,M,_);I&&t.push(I)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(d),g=Pc(this,e,zo,c,_,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){let g=Pc(this,e,zo,c,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Pc(this,e,zo,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if($c.fromBufferAttribute(a,s),Qc.fromBufferAttribute(a,r),t.distanceSqToSegment($c,Qc,ah,Kf)>n)return;ah.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ah);if(!(l<e.near||l>e.far))return{distance:l,point:Kf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Zf=new J,Jf=new J,jo=class extends Js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zf.fromBufferAttribute(t,s),Jf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zf.distanceTo(Jf);e.setAttribute("lineDistance",new ze(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ea=class extends Js{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wr=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$f=new $e,mh=new _s,Ic=new kn,Lc=new J,ta=class extends Xt{constructor(e=new at,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,e.ray.intersectsSphere(Ic)===!1)return;$f.copy(s).invert(),mh.copy(e.ray).applyMatrix4($f);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=h,_=d;p<_;p++){let m=l.getX(p);Lc.fromBufferAttribute(f,m),Qf(Lc,m,c,s,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=h,_=d;p<_;p++)Lc.fromBufferAttribute(f,p),Qf(Lc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qf(i,e,t,n,s,r,o){let a=mh.distanceSqToPoint(i);if(a<t){let c=new J;mh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var na=class extends fn{constructor(e=[],t=as,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},on=class extends fn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends fn{constructor(e,t,n=Mi,s,r,o,a=Vt,c=Vt,l,u=Li,f=1){if(u!==Li&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ia=class extends Qi{constructor(e,t=Mi,n=as,s,r,o=Vt,a=Vt,c,l=Li){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sa=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tn=class i extends at{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(f,2));function p(_,m,g,M,I,R,w,T,x,A,H){let B=R/x,Q=w/A,ne=R/2,$=w/2,K=T/2,Y=x+1,te=A+1,ie=0,ae=0,W=new J;for(let q=0;q<te;q++){let E=q*Q-$;for(let U=0;U<Y;U++){let X=U*B-ne;W[_]=X*M,W[m]=E*I,W[g]=K,l.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[g]=T>0?1:-1,u.push(W.x,W.y,W.z),f.push(U/x),f.push(1-q/A),ie+=1}}for(let q=0;q<A;q++)for(let E=0;E<x;E++){let U=h+E+Y*q,X=h+E+Y*(q+1),N=h+(E+1)+Y*(q+1),F=h+(E+1)+Y*q;c.push(U,X,F),c.push(X,N,F),ae+=6}a.addGroup(d,ae,H),d+=ae,h+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Rn=class i extends at{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new J,u=new ge;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ft=class i extends at{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,_=[],m=n/2,g=0;M(),o===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(u),this.setAttribute("position",new ze(f,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2));function M(){let R=new J,w=new J,T=0,x=(t-e)/n;for(let A=0;A<=r;A++){let H=[],B=A/r,Q=B*(t-e)+e;for(let ne=0;ne<=s;ne++){let $=ne/s,K=$*c+a,Y=Math.sin(K),te=Math.cos(K);w.x=Q*Y,w.y=-B*n+m,w.z=Q*te,f.push(w.x,w.y,w.z),R.set(Y,x,te).normalize(),h.push(R.x,R.y,R.z),d.push($,1-B),H.push(p++)}_.push(H)}for(let A=0;A<s;A++)for(let H=0;H<r;H++){let B=_[H][A],Q=_[H+1][A],ne=_[H+1][A+1],$=_[H][A+1];(e>0||H!==0)&&(u.push(B,Q,$),T+=3),(t>0||H!==r-1)&&(u.push(Q,ne,$),T+=3)}l.addGroup(g,T,0),g+=T}function I(R){let w=p,T=new ge,x=new J,A=0,H=R===!0?e:t,B=R===!0?1:-1;for(let ne=1;ne<=s;ne++)f.push(0,m*B,0),h.push(0,B,0),d.push(.5,.5),p++;let Q=p;for(let ne=0;ne<=s;ne++){let K=ne/s*c+a,Y=Math.cos(K),te=Math.sin(K);x.x=H*te,x.y=m*B,x.z=H*Y,f.push(x.x,x.y,x.z),h.push(0,B,0),T.x=Y*.5+.5,T.y=te*.5*B+.5,d.push(T.x,T.y),p++}for(let ne=0;ne<s;ne++){let $=w+ne,K=Q+ne;R===!0?u.push(K,K+1,$):u.push(K+1,K,$),A+=3}l.addGroup(g,A,R===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},an=class i extends Ft{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ge:new J);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new J,s=[],r=[],o=[],a=new J,c=new $e;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new J)}r[0]=new J,o[0]=new J;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ht(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ht(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xr=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},jc=class extends Xr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var jf=new J,ed=new J,ch=new Kh,lh=new Kh,uh=new Kh,Ot=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new J){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ed.subVectors(s[0],s[1]).add(s[0]),l=ed);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(jf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=jf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ch.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,p,_,m),lh.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,p,_,m),uh.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),lh.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),uh.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(ch.calc(c),lh.calc(c),uh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function td(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Dg(i,e){let t=1-i;return t*t*e}function Ug(i,e){return 2*(1-i)*i*e}function Fg(i,e){return i*i*e}function Wo(i,e,t,n){return Dg(i,e)+Ug(i,t)+Fg(i,n)}function Og(i,e){let t=1-i;return t*t*t*e}function Bg(i,e){let t=1-i;return 3*t*t*i*e}function zg(i,e){return 3*(1-i)*i*i*e}function Gg(i,e){return i*i*i*e}function Xo(i,e,t,n,s){return Og(i,e)+Bg(i,t)+zg(i,n)+Gg(i,s)}var ra=class extends Jn{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xo(e,s.x,r.x,o.x,a.x),Xo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends Jn{constructor(e=new J,t=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xo(e,s.x,r.x,o.x,a.x),Xo(e,s.y,r.y,o.y,a.y),Xo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends Jn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends Jn{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Jn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Wo(e,s.x,r.x,o.x),Wo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vs=class extends Jn{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Wo(e,s.x,r.x,o.x),Wo(e,s.y,r.y,o.y),Wo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(td(a,c.x,l.x,u.x,f.x),td(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:jc,CatmullRomCurve3:Ot,CubicBezierCurve:ra,CubicBezierCurve3:el,EllipseCurve:Xr,LineCurve:oa,LineCurve3:tl,QuadraticBezierCurve:aa,QuadraticBezierCurve3:vs,SplineCurve:ca}),il=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},la=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oa(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new aa(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ra(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Xr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yn=class extends la{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new la().fromJSON(s))}return this}};function kg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ip(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=qg(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,f=c;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return ua(r,o,t,a,c,l,0),o}function ip(i,e,t,n,s){let r;if(s===i1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=nd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=nd(o/n|0,i[o],i[o+1],r);return r&&qr(r,r.next)&&(fa(r),r=r.next),r}function $s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(qr(t,t.next)||Kt(t.prev,t,t.next)===0)){if(fa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ua(i,e,t,n,s,r,o){if(!i)return;!o&&r&&$g(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Hg(i,n,s,r):Vg(i)){e.push(c.i,i.i,l.i),fa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Wg($s(i),e),ua(i,e,t,n,s,r,2)):o===2&&Xg(i,e,t,n,s,r):ua($s(i),e,t,n,s,r,1);break}}}function Vg(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),h=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Go(s,a,r,c,o,l,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Hg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Kt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,c,l),p=Math.min(u,f,h),_=Math.max(a,c,l),m=Math.max(u,f,h),g=gh(d,p,e,t,n),M=gh(_,m,e,t,n),I=i.prevZ,R=i.nextZ;for(;I&&I.z>=g&&R&&R.z<=M;){if(I.x>=d&&I.x<=_&&I.y>=p&&I.y<=m&&I!==s&&I!==o&&Go(a,u,c,f,l,h,I.x,I.y)&&Kt(I.prev,I,I.next)>=0||(I=I.prevZ,R.x>=d&&R.x<=_&&R.y>=p&&R.y<=m&&R!==s&&R!==o&&Go(a,u,c,f,l,h,R.x,R.y)&&Kt(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;I&&I.z>=g;){if(I.x>=d&&I.x<=_&&I.y>=p&&I.y<=m&&I!==s&&I!==o&&Go(a,u,c,f,l,h,I.x,I.y)&&Kt(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;R&&R.z<=M;){if(R.x>=d&&R.x<=_&&R.y>=p&&R.y<=m&&R!==s&&R!==o&&Go(a,u,c,f,l,h,R.x,R.y)&&Kt(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function Wg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!qr(n,s)&&rp(n,t,t.next,s)&&ha(n,s)&&ha(s,n)&&(e.push(n.i,t.i,s.i),fa(t),fa(t.next),t=i=s),t=t.next}while(t!==i);return $s(t)}function Xg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&e1(o,a)){let c=op(o,a);o=$s(o,o.next),c=$s(c,c.next),ua(o,e,t,n,s,r,0),ua(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=ip(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(jg(l))}s.sort(Yg);for(let r=0;r<s.length;r++)t=Kg(s[r],t);return t}function Yg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Kg(i,e){let t=Zg(i,e);if(!t)return e;let n=op(t,i);return $s(n,n.next),$s(t,t.next)}function Zg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(qr(i,t))return t;do{if(qr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&sp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ha(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Jg(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Jg(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function $g(i,e,t,n){let s=i;do s.z===0&&(s.z=gh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qg(s)}function Qg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function gh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Go(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&sp(i,e,t,n,s,r,o,a)}function e1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!t1(i,e)&&(ha(i,e)&&ha(e,i)&&n1(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||qr(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qr(i,e){return i.x===e.x&&i.y===e.y}function rp(i,e,t,n){let s=Dc(Kt(i,e,t)),r=Dc(Kt(i,e,n)),o=Dc(Kt(t,n,i)),a=Dc(Kt(t,n,e));return!!(s!==r&&o!==a||s===0&&Nc(i,t,e)||r===0&&Nc(i,n,e)||o===0&&Nc(t,i,n)||a===0&&Nc(t,e,n))}function Nc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Dc(i){return i>0?1:i<0?-1:0}function t1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ha(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function n1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function op(i,e){let t=xh(i.i,i.x,i.y),n=xh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nd(i,e,t,n){let s=xh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _h=class{static triangulate(e,t,n=2){return kg(e,t,n)}},Pi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];id(e),sd(n,e);let o=e.length;t.forEach(id);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,sd(n,t[c]);let a=_h.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function id(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var $n=class i extends at{constructor(e=new yn([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new ze(s,3)),this.setAttribute("uv",new ze(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:s1,I,R=!1,w,T,x,A;if(g){I=g.getSpacedPoints(u),R=!0,h=!1;let S=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,S),T=new J,x=new J,A=new J}h||(m=0,d=0,p=0,_=0);let H=a.extractPoints(l),B=H.shape,Q=H.holes;!Pi.isClockWise(B)&&(B=B.reverse());for(let S=0,b=Q.length;S<b;S++){let G=Q[S];Pi.isClockWise(G)&&(Q[S]=G.reverse())}function $(S){let G=10000000000000001e-36,ee=S[0];for(let j=1;j<=S.length;j++){let ce=j%S.length,fe=S[ce],ve=fe.x-ee.x,ye=fe.y-ee.y,We=ve*ve+ye*ye,re=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(ee.x),Math.abs(ee.y)),Gt=G*re*re;if(We<=Gt){S.splice(ce,1),j--;continue}ee=fe}}$(B),Q.forEach($);let K=Q.length,Y=B;for(let S=0;S<K;S++){let b=Q[S];B=B.concat(b)}function te(S,b,G){return b||je("ExtrudeGeometry: vec does not exist"),S.clone().addScaledVector(b,G)}let ie=B.length;function ae(S,b,G){let ee,j,ce,fe=S.x-b.x,ve=S.y-b.y,ye=G.x-S.x,We=G.y-S.y,re=fe*fe+ve*ve,Gt=fe*We-ve*ye;if(Math.abs(Gt)>Number.EPSILON){let ct=Math.sqrt(re),wt=Math.sqrt(ye*ye+We*We),Ae=b.x-ve/ct,jt=b.y+fe/ct,tt=G.x-We/wt,rt=G.y+ye/wt,Z=((tt-Ae)*We-(rt-jt)*ye)/(fe*We-ve*ye);ee=Ae+fe*Z-S.x,j=jt+ve*Z-S.y;let k=ee*ee+j*j;if(k<=2)return new ge(ee,j);ce=Math.sqrt(k/2)}else{let ct=!1;fe>Number.EPSILON?ye>Number.EPSILON&&(ct=!0):fe<-Number.EPSILON?ye<-Number.EPSILON&&(ct=!0):Math.sign(ve)===Math.sign(We)&&(ct=!0),ct?(ee=-ve,j=fe,ce=Math.sqrt(re)):(ee=fe,j=ve,ce=Math.sqrt(re/2))}return new ge(ee/ce,j/ce)}let W=[];for(let S=0,b=Y.length,G=b-1,ee=S+1;S<b;S++,G++,ee++)G===b&&(G=0),ee===b&&(ee=0),W[S]=ae(Y[S],Y[G],Y[ee]);let q=[],E,U=W.concat();for(let S=0,b=K;S<b;S++){let G=Q[S];E=[];for(let ee=0,j=G.length,ce=j-1,fe=ee+1;ee<j;ee++,ce++,fe++)ce===j&&(ce=0),fe===j&&(fe=0),E[ee]=ae(G[ee],G[ce],G[fe]);q.push(E),U=U.concat(E)}let X;if(m===0)X=Pi.triangulateShape(Y,Q);else{let S=[],b=[];for(let G=0;G<m;G++){let ee=G/m,j=d*Math.cos(ee*Math.PI/2),ce=p*Math.sin(ee*Math.PI/2)+_;for(let fe=0,ve=Y.length;fe<ve;fe++){let ye=te(Y[fe],W[fe],ce);O(ye.x,ye.y,-j),ee===0&&S.push(ye)}for(let fe=0,ve=K;fe<ve;fe++){let ye=Q[fe];E=q[fe];let We=[];for(let re=0,Gt=ye.length;re<Gt;re++){let ct=te(ye[re],E[re],ce);O(ct.x,ct.y,-j),ee===0&&We.push(ct)}ee===0&&b.push(We)}}X=Pi.triangulateShape(S,b)}let N=X.length,F=p+_;for(let S=0;S<ie;S++){let b=h?te(B[S],U[S],F):B[S];R?(x.copy(w.normals[0]).multiplyScalar(b.x),T.copy(w.binormals[0]).multiplyScalar(b.y),A.copy(I[0]).add(x).add(T),O(A.x,A.y,A.z)):O(b.x,b.y,0)}for(let S=1;S<=u;S++)for(let b=0;b<ie;b++){let G=h?te(B[b],U[b],F):B[b];R?(x.copy(w.normals[S]).multiplyScalar(G.x),T.copy(w.binormals[S]).multiplyScalar(G.y),A.copy(I[S]).add(x).add(T),O(A.x,A.y,A.z)):O(G.x,G.y,f/u*S)}for(let S=m-1;S>=0;S--){let b=S/m,G=d*Math.cos(b*Math.PI/2),ee=p*Math.sin(b*Math.PI/2)+_;for(let j=0,ce=Y.length;j<ce;j++){let fe=te(Y[j],W[j],ee);O(fe.x,fe.y,f+G)}for(let j=0,ce=Q.length;j<ce;j++){let fe=Q[j];E=q[j];for(let ve=0,ye=fe.length;ve<ye;ve++){let We=te(fe[ve],E[ve],ee);R?O(We.x,We.y+I[u-1].y,I[u-1].x+G):O(We.x,We.y,f+G)}}}y(),P();function y(){let S=s.length/3;if(h){let b=0,G=ie*b;for(let ee=0;ee<N;ee++){let j=X[ee];z(j[2]+G,j[1]+G,j[0]+G)}b=u+m*2,G=ie*b;for(let ee=0;ee<N;ee++){let j=X[ee];z(j[0]+G,j[1]+G,j[2]+G)}}else{for(let b=0;b<N;b++){let G=X[b];z(G[2],G[1],G[0])}for(let b=0;b<N;b++){let G=X[b];z(G[0]+ie*u,G[1]+ie*u,G[2]+ie*u)}}n.addGroup(S,s.length/3-S,0)}function P(){let S=s.length/3,b=0;L(Y,b),b+=Y.length;for(let G=0,ee=Q.length;G<ee;G++){let j=Q[G];L(j,b),b+=j.length}n.addGroup(S,s.length/3-S,1)}function L(S,b){let G=S.length;for(;--G>=0;){let ee=G,j=G-1;j<0&&(j=S.length-1);for(let ce=0,fe=u+m*2;ce<fe;ce++){let ve=ie*ce,ye=ie*(ce+1),We=b+ee+ve,re=b+j+ve,Gt=b+j+ye,ct=b+ee+ye;D(We,re,Gt,ct)}}}function O(S,b,G){c.push(S),c.push(b),c.push(G)}function z(S,b,G){v(S),v(b),v(G);let ee=s.length/3,j=M.generateTopUV(n,s,ee-3,ee-2,ee-1);C(j[0]),C(j[1]),C(j[2])}function D(S,b,G,ee){v(S),v(b),v(ee),v(b),v(G),v(ee);let j=s.length/3,ce=M.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);C(ce[0]),C(ce[1]),C(ce[3]),C(ce[1]),C(ce[2]),C(ce[3])}function v(S){s.push(c[S*3+0]),s.push(c[S*3+1]),s.push(c[S*3+2])}function C(S){r.push(S.x),r.push(S.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return r1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new nl[s.type]().fromJSON(s)),new i(n,e.options)}},s1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ge(r,o),new ge(a,c),new ge(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ge(o,1-c),new ge(l,1-f),new ge(h,1-p),new ge(_,1-g)]:[new ge(a,1-c),new ge(u,1-f),new ge(d,1-p),new ge(m,1-g)]}};function r1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vn=class i extends at{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,f=new J,h=new ge,d=new J,p=new J,_=new J,m=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let M=0;M<=t;M++){let I=n+M*u*s,R=Math.sin(I),w=Math.cos(I);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*R,f.y=e[T].y,f.z=e[T].x*w,o.push(f.x,f.y,f.z),h.x=M/t,h.y=T/(e.length-1),a.push(h.x,h.y);let x=c[3*T+0]*R,A=c[3*T+1],H=c[3*T+0]*w;l.push(x,A,H)}}for(let M=0;M<t;M++)for(let I=0;I<e.length-1;I++){let R=I+M*e.length,w=R,T=R+e.length,x=R+e.length+1,A=R+1;r.push(w,T,A),r.push(x,A,T)}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ut=class i extends at{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,h=t/c,d=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let M=g*h-o;for(let I=0;I<l;I++){let R=I*f-r;p.push(R,-M,0),_.push(0,0,1),m.push(I/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<a;M++){let I=M+l*g,R=M+l*(g+1),w=M+1+l*(g+1),T=M+1+l*g;d.push(I,R,T),d.push(R,w,T)}this.setIndex(d),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(_,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Yr=class i extends at{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=e,h=(t-e)/s,d=new J,p=new ge;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let M=g+m,I=M,R=M+n+1,w=M+n+2,T=M+1;a.push(I,R,T),a.push(R,w,T)}}this.setIndex(a),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Qs=class i extends at{constructor(e=new yn([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(r,3)),this.setAttribute("uv",new ze(o,2));function l(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;Pi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let M=p[m];Pi.isClockWise(M)===!0&&(p[m]=M.reverse())}let _=Pi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let M=p[m];d=d.concat(M)}for(let m=0,g=d.length;m<g;m++){let M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,g=_.length;m<g;m++){let M=_[m],I=M[0]+f,R=M[1]+f,w=M[2]+f;n.push(I,R,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return o1(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function o1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Qe=class i extends at{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new J,h=new J,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let M=[],I=g/n,R=o+I*a,w=e*Math.cos(R),T=Math.sqrt(e*e-w*w),x=0;g===0&&o===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let A=0;A<=t;A++){let H=A/t,B=s+H*r;f.x=-T*Math.cos(B),f.y=w,f.z=T*Math.sin(B),p.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(H+x,1-I),M.push(l++)}u.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){let I=u[g][M+1],R=u[g][M],w=u[g+1][M],T=u[g+1][M+1];(g!==0||o>0)&&d.push(I,R,T),(g!==n-1||c<Math.PI)&&d.push(R,w,T)}this.setIndex(d),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(_,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mt=class i extends at{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=new J,d=new J,p=new J;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let M=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(M),d.y=(e+t*Math.cos(m))*Math.sin(M),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,I=(s+1)*(_-1)+m,R=(s+1)*_+m;c.push(g,M,R),c.push(M,I,R)}this.setIndex(c),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ht=class i extends at{constructor(e=new vs(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new J,c=new J,l=new ge,u=new J,f=[],h=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ze(f,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2));function _(){for(let I=0;I<t;I++)m(I);m(r===!1?t:0),M(),g()}function m(I){u=e.getPointAt(I/t,u);let R=o.normals[I],w=o.binormals[I];for(let T=0;T<=s;T++){let x=T/s*Math.PI*2,A=Math.sin(x),H=-Math.cos(x);c.x=H*R.x+A*w.x,c.y=H*R.y+A*w.y,c.z=H*R.z+A*w.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,f.push(a.x,a.y,a.z)}}function g(){for(let I=1;I<=t;I++)for(let R=1;R<=s;R++){let w=(s+1)*(I-1)+(R-1),T=(s+1)*I+(R-1),x=(s+1)*I+R,A=(s+1)*(I-1)+R;p.push(w,T,A),p.push(T,x,A)}}function M(){for(let I=0;I<=t;I++)for(let R=0;R<=s;R++)l.x=I/t,l.y=R/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(rd(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(rd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let s in n)e[s]=n[s]}return e}function rd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function a1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var cs={clone:or,merge:Pn},c1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c1,this.fragmentShader=l1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=a1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kr=class extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},It=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},At=class extends It{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var sl=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function u1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function od(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function h1(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ks,endingEnd:ks}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vs:r=e,a=2*t-n;break;case qo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vs:o=e,c=2*n-t;break;case qo:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,I=(-1-d)*m+(1.5+d)*_+.5*p,R=d*m-d*_;for(let w=0;w!==a;++w)r[w]=g*o[u+w]+M*o[l+w]+I*o[c+w]+R*o[f+w];return r}},da=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},al=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},cl=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*p;return r}let h=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[l+p],m=o[c+p],g=d*h+p*2,M=f[g],I=f[g+1],R=e*h+p*2,w=u[R],T=u[R+1],x=d1(n,t,M,w,s);r[p]=ap(x,_,I,T,m)}return r}};function ap(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function f1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function d1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=ap(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=f1(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ko(e.settings)&&(n.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case Ws:t=this.InterpolantFactoryMethodLinear;break;case Bc:t=this.InterpolantFactoryMethodSmooth;break;case ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return Bc;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ko(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ko(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&$m(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let _=t[f+p];if(_!==t[h+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function cd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Ws;var ji=class extends Hn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Hs;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="color";var es=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};es.prototype.ValueTypeName="number";var ll=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)vt.slerpFlat(r,0,o,l-a,o,l,c);return r}},ts=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}};ts.prototype.ValueTypeName="quaternion";ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Hn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Hs;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};Ms.prototype.ValueTypeName="vector";var js=class{constructor(e="",t=-1,n=[],s=eu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(m1(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Hn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=u1(c);c=od(c,1,u),l=od(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new es(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function p1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return es;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return pa;case"quaternion":return ts;case"bool":case"boolean":return ji;case"string":return ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function m1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=p1(i.type);if(i.times===void 0){let n=[],s=[];h1(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ko(i.settings)&&(t.settings={inTangents:gs(i.settings.inTangents,Float32Array),outTangents:gs(i.settings.outTangents,Float32Array)}),t}var Ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ld(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ld(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ld(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ul=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cp=new ul,Di=class{constructor(e){this.manager=e!==void 0?e:cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zi={},yh=class extends Error{constructor(e,t){super(e),this.response=t}},Zr=class extends Di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ii.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Zi[e]!==void 0){Zi[e].push({onLoad:t,onProgress:n,onError:s});return}Zi[e]=[],Zi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Zi[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,_=0,m=new ReadableStream({start(g){M();function M(){f.read().then(({done:I,value:R})=>{if(I)g.close();else{_+=R.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let T=0,x=u.length;T<x;T++){let A=u[T];A.onProgress&&A.onProgress(w)}g.enqueue(R),M()}},I=>{g.error(I)})}}});return new Response(m)}else throw new yh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ii.add(`file:${e}`,l);let u=Zi[e];delete Zi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Zi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Zi[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Er=new WeakMap,hl=class extends Di{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Er.get(o);f===void 0&&(f=[],Er.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Dr("img");function c(){u(),t&&t(this);let f=Er.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Er.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),Ii.remove(`image:${e}`);let h=Er.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}Er.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ii.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ma=class extends Di{constructor(e){super(e)}load(e,t,n,s){let r=new fn,o=new hl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},er=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ga=class extends er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hh=new $e,ud=new J,hd=new J,Jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(ud),hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Nr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uc=new J,Fc=new vt,Ci=new J,xa=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uc,Fc,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Fc,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Uc,Fc,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Fc,Ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ms=new J,fd=new ge,dd=new ge,un=class extends xa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,fd,dd),t.subVectors(dd,fd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vh=class extends Jr{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Xs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},_a=class extends er{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Mh=class extends Jr{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},vi=class extends er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},is=class extends xa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sh=class extends Jr{constructor(){super(new is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ss=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fh=new WeakMap,ya=class extends Di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ii.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{fh.has(o)===!0?(s&&s(fh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ii.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),fh.set(c,l),Ii.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ii.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=-90,Cr=1,$r=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Rr,Cr,e,t);s.layers=this.layers,this.add(s);let r=new un(Rr,Cr,e,t);r.layers=this.layers,this.add(r);let o=new un(Rr,Cr,e,t);o.layers=this.layers,this.add(o);let a=new un(Rr,Cr,e,t);a.layers=this.layers,this.add(a);let c=new un(Rr,Cr,e,t);c.layers=this.layers,this.add(c);let l=new un(Rr,Cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fl=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},va=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=g1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function g1(){this._document.hidden===!1&&this.reset()}var dl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){vt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;vt.multiplyQuaternionsFlat(e,o,e,t,e,n),vt.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Jh="\\[\\]\\.:\\/",x1=new RegExp("["+Jh+"]","g"),$h="[^"+Jh+"]",_1="[^"+Jh.replace("\\.","")+"]",y1=/((?:WC+[\/:])*)/.source.replace("WC",$h),v1=/(WCOD+)?/.source.replace("WCOD",_1),M1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),S1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),T1=new RegExp("^"+y1+v1+M1+S1+"$"),b1=["material","materials","bones","map"],Oc=["__proto__","constructor","prototype"],Th=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x1,"")}static parseTrackName(e){let t=T1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);b1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oc.includes(n)||Oc.includes(t.objectIndex)||Oc.includes(s)||Oc.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Th;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:ks,endingEnd:ks};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=kd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Vd:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case eu:default:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===jl;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Gd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=Vs,s.endingEnd=Vs):(e?s.endingStart=this.zeroSlopeAtStart?Vs:ks:s.endingStart=qo,t?s.endingEnd=this.zeroSlopeAtEnd?Vs:ks:s.endingEnd=qo),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let c=0,l=a.length;c!==l;++c)a[c]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},w1=new Float32Array(1),Ma=class extends _i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l.get(c);u===void 0&&(u=new Map,l.set(c,u));for(let f=0;f!==r;++f){let h=s[f],d=h.name,p=u.get(d);if(p!==void 0)++p.referenceCount,o[f]=p;else{if(p=o[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let _=t&&t._propertyBindings[f].binding.parsedPath;p=new dl(Bt.create(n,d,_),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[f]=p}a[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r.get(t);if(o===void 0)o={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,o);else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o.get(r),c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,h=(e._localRoot||this._root).uuid;f.delete(h),c.length===0&&o.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(t);o===void 0&&(o=new Map,s.set(t,o)),o.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new da(new Float32Array(2),new Float32Array(2),1,w1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?js.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip.get(a),l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=eu),c!==void 0){let f=c.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new pl(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?js.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(l)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(t);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var pd=new $e,Sa=class{constructor(e,t,n=0,s=1/0){this.ray=new _s(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pd),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(md),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,n,t);return n.sort(md),n}};function md(i,e){return i.distance-e.distance}function bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)bh(r[o],e,t,!0)}}var wh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Qh(i,e,t,n){let s=A1(n);switch(t){case Oh:return i*e;case yl:return i*e/s.components*s.byteLength;case vl:return i*e/s.components*s.byteLength;case Ts:return i*e*2/s.components*s.byteLength;case Ml:return i*e*2/s.components*s.byteLength;case Bh:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case Sl:return i*e*4/s.components*s.byteLength;case La:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Da:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:case Al:return Math.max(i,16)*Math.max(e,8)/4;case Tl:case wl:return Math.max(i,8)*Math.max(e,8)/2;case El:case Rl:case Pl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Fa:case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yl:case Kl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Oa:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A1(i){switch(i){case Xn:case Nh:return{byteLength:1,components:1};case to:case Dh:case dn:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case Mi:case gl:case Cn:return{byteLength:4,components:1};case Uh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function R1(i){let e=new WeakMap;function t(c,l){let u=c.array,f=c.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,f),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let _=h[d],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var C1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P1=`#ifdef USE_ALPHAHASH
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
#endif`,I1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U1=`#ifdef USE_AOMAP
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
#endif`,F1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O1=`#ifdef USE_BATCHING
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
#endif`,B1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V1=`#ifdef USE_IRIDESCENCE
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
#endif`,H1=`#ifdef USE_BUMPMAP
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
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q1=`#define PI 3.141592653589793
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
} // validated`,j1=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sx="gl_FragColor = linearToOutputTexel( gl_FragColor );",rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mx=`#ifdef USE_GRADIENTMAP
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
}`,gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vx=`#ifdef USE_ANISOTROPY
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wx=`PhysicalMaterial material;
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
#endif`,Ax=`uniform sampler2D dfgLUT;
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
}`,Ex=`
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
#endif`,Rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Px=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,Xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$x=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,s_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d_=`float getShadowMask() {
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
}`,p_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x_=`#ifdef USE_SKINNING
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
#endif`,__=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C_=`uniform sampler2D t2D;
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform float backgroundBlurriness;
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`#include <common>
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
}`,U_=`#if DEPTH_PACKING == 3200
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
}`,F_=`#define DISTANCE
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
}`,O_=`#define DISTANCE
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`uniform float scale;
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
}`,k_=`uniform vec3 diffuse;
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
}`,V_=`#include <common>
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
}`,H_=`uniform vec3 diffuse;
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
}`,W_=`#define LAMBERT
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
}`,X_=`#define LAMBERT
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
}`,q_=`#define MATCAP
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
}`,Y_=`#define MATCAP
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
}`,K_=`#define NORMAL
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
}`,Z_=`#define NORMAL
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
}`,J_=`#define PHONG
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
}`,$_=`#define PHONG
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
}`,Q_=`#define STANDARD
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
}`,j_=`#define STANDARD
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
}`,ey=`#define TOON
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
}`,ty=`#define TOON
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
}`,ny=`uniform float size;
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#include <common>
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
}`,ry=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ay=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:C1,alphahash_pars_fragment:P1,alphamap_fragment:I1,alphamap_pars_fragment:L1,alphatest_fragment:N1,alphatest_pars_fragment:D1,aomap_fragment:U1,aomap_pars_fragment:F1,batching_pars_vertex:O1,batching_vertex:B1,begin_vertex:z1,beginnormal_vertex:G1,bsdfs:k1,iridescence_fragment:V1,bumpmap_pars_fragment:H1,clipping_planes_fragment:W1,clipping_planes_pars_fragment:X1,clipping_planes_pars_vertex:q1,clipping_planes_vertex:Y1,color_fragment:K1,color_pars_fragment:Z1,color_pars_vertex:J1,color_vertex:$1,common:Q1,defaultnormal_vertex:j1,displacementmap_pars_vertex:ex,displacementmap_vertex:tx,emissivemap_fragment:nx,emissivemap_pars_fragment:ix,colorspace_fragment:sx,colorspace_pars_fragment:rx,envmap_fragment:ox,envmap_common_pars_fragment:ax,envmap_pars_fragment:cx,envmap_pars_vertex:lx,envmap_physical_pars_fragment:vx,envmap_vertex:ux,fog_vertex:hx,fog_pars_vertex:fx,fog_fragment:dx,fog_pars_fragment:px,gradientmap_pars_fragment:mx,lightmap_pars_fragment:gx,lights_lambert_fragment:xx,lights_lambert_pars_fragment:_x,lights_pars_begin:yx,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:Tx,lights_phong_pars_fragment:bx,lights_physical_fragment:wx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Ex,lights_fragment_maps:Rx,lights_fragment_end:Cx,lightprobes_pars_fragment:Px,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Dx,map_fragment:Ux,map_pars_fragment:Fx,map_particle_fragment:Ox,map_particle_pars_fragment:Bx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:Gx,morphinstance_vertex:kx,morphcolor_vertex:Vx,morphnormal_vertex:Hx,morphtarget_pars_vertex:Wx,morphtarget_vertex:Xx,normal_fragment_begin:qx,normal_fragment_maps:Yx,normal_pars_fragment:Kx,normal_pars_vertex:Zx,normal_vertex:Jx,normalmap_pars_fragment:$x,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:jx,clearcoat_pars_fragment:e_,iridescence_pars_fragment:t_,opaque_fragment:n_,packing:i_,premultiplied_alpha_fragment:s_,project_vertex:r_,dithering_fragment:o_,dithering_pars_fragment:a_,roughnessmap_fragment:c_,roughnessmap_pars_fragment:l_,shadowmap_pars_fragment:u_,shadowmap_pars_vertex:h_,shadowmap_vertex:f_,shadowmask_pars_fragment:d_,skinbase_vertex:p_,skinning_pars_vertex:m_,skinning_vertex:g_,skinnormal_vertex:x_,specularmap_fragment:__,specularmap_pars_fragment:y_,tonemapping_fragment:v_,tonemapping_pars_fragment:M_,transmission_fragment:S_,transmission_pars_fragment:T_,uv_pars_fragment:b_,uv_pars_vertex:w_,uv_vertex:A_,worldpos_vertex:E_,background_vert:R_,background_frag:C_,backgroundCube_vert:P_,backgroundCube_frag:I_,cube_vert:L_,cube_frag:N_,depth_vert:D_,depth_frag:U_,distance_vert:F_,distance_frag:O_,equirect_vert:B_,equirect_frag:z_,linedashed_vert:G_,linedashed_frag:k_,meshbasic_vert:V_,meshbasic_frag:H_,meshlambert_vert:W_,meshlambert_frag:X_,meshmatcap_vert:q_,meshmatcap_frag:Y_,meshnormal_vert:K_,meshnormal_frag:Z_,meshphong_vert:J_,meshphong_frag:$_,meshphysical_vert:Q_,meshphysical_frag:j_,meshtoon_vert:ey,meshtoon_frag:ty,points_vert:ny,points_frag:iy,shadow_vert:sy,shadow_frag:ry,sprite_vert:oy,sprite_frag:ay},Va=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:rs});r.uniforms.tEquirect.value=t;let o=new et(s,r),a=t.minFilter;return t.minFilter===Fi&&(t.minFilter=hn),new $r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ou=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $r(1,10,null),this._boxMesh=new et(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===as||e.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=up(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function au(i,e,t){return new Va(i,{minFilter:Fi,generateMipmaps:e,type:dn,colorSpace:Fn,depthBuffer:t})}function ro(i,e,t){return new cn({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:vn,blending:rs,depthTest:!1,depthWrite:!1})}function lp(i){return ro(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function up(i){return ro(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cy=256,hp=256,ly=512,t0=class{constructor(e){this._cubeMapGenerator=new ou(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(za(6/r),16),cy),a=Math.min(2*o,hp),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=au(o,!1,!1),n.texture.minFilter=hn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=uy());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===as||e.mapping===Ss?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(za(s),hp),ly);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=au(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function uy(){return ro("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ue={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},zi={basic:{uniforms:Pn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Pn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Pn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Pn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Pn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Be(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Pn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Pn([Ue.points,Ue.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Pn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Pn([Ue.common,Ue.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Pn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Pn([Ue.sprite,Ue.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Pn([Ue.common,Ue.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Pn([Ue.lights,Ue.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};zi.physical={uniforms:Pn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var su={r:0,b:0,g:0},hy=new $e,Ip=new st;Ip.set(-1,0,0,0,1,0,0,0,1);function fy(i,e,t,n,s,r){let o=new Be(0),a=s===!0?0:1,c,l,u=null,f=0,h=null,d=new WeakMap,p=null;function _(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let x=T.mapping;(x===as||x===Ss||x===Ca||x===Pa)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(w):T=e.get(T)}return T}function m(w){let T=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let A=w.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==A){let H=T.image;if(!(H&&(T.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;p===null&&(p=new t0(i)),x.renderTarget=p.fromTexture(T,A,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function g(w){let T=!1,x=_(w);x===null?I(o,a):x&&x.isColor&&(I(x,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(w,T){let x=_(T);x&&x.isCubeTexture?(l===void 0&&(l=new et(new tn(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:or(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,H,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hy.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ip),l.material.toneMapped=ut.getTransfer(x.colorSpace)!==Nt,(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new et(new Ut(2,2),new cn({name:"BackgroundMaterial",uniforms:or(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ut.getTransfer(x.colorSpace)!==Nt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function I(w,T){w.getRGB(su,Zh(i)),t.buffers.color.setClear(su.r,su.g,su.b,T,r)}function R(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,T=1){o.set(w),a=T,I(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,I(o,a)},render:g,addToRenderList:M,dispose:R}}function dy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(Q,ne,$,K,Y){let te=!1,ie=f(Q,K,$,ne);r!==ie&&(r=ie,l(r.object)),te=d(Q,K,$,Y),te&&p(Q,K,$,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,R(Q,ne,$,K),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return i.createVertexArray()}function l(Q){return i.bindVertexArray(Q)}function u(Q){return i.deleteVertexArray(Q)}function f(Q,ne,$,K){let Y=K.wireframe===!0,te=n[ne.id];te===void 0&&(te={},n[ne.id]=te);let ie=Q.isInstancedMesh===!0?Q.id:0,ae=te[ie];ae===void 0&&(ae={},te[ie]=ae);let W=ae[$.id];W===void 0&&(W={},ae[$.id]=W);let q=W[Y];return q===void 0&&(q=h(c()),W[Y]=q),q}function h(Q){let ne=[],$=[],K=[];for(let Y=0;Y<t;Y++)ne[Y]=0,$[Y]=0,K[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ne,enabledAttributes:$,attributeDivisors:K,object:Q,attributes:{},index:null}}function d(Q,ne,$,K){let Y=r.attributes,te=ne.attributes,ie=0,ae=$.getAttributes();for(let W in ae)if(ae[W].location>=0){let E=Y[W],U=te[W];if(U===void 0&&(W==="instanceMatrix"&&Q.instanceMatrix&&(U=Q.instanceMatrix),W==="instanceColor"&&Q.instanceColor&&(U=Q.instanceColor)),E===void 0||E.attribute!==U||U&&E.data!==U.data)return!0;ie++}return r.attributesNum!==ie||r.index!==K}function p(Q,ne,$,K){let Y={},te=ne.attributes,ie=0,ae=$.getAttributes();for(let W in ae)if(ae[W].location>=0){let E=te[W];E===void 0&&(W==="instanceMatrix"&&Q.instanceMatrix&&(E=Q.instanceMatrix),W==="instanceColor"&&Q.instanceColor&&(E=Q.instanceColor));let U={};U.attribute=E,E&&E.data&&(U.data=E.data),Y[W]=U,ie++}r.attributes=Y,r.attributesNum=ie,r.index=K}function _(){let Q=r.newAttributes;for(let ne=0,$=Q.length;ne<$;ne++)Q[ne]=0}function m(Q){g(Q,0)}function g(Q,ne){let $=r.newAttributes,K=r.enabledAttributes,Y=r.attributeDivisors;$[Q]=1,K[Q]===0&&(i.enableVertexAttribArray(Q),K[Q]=1),Y[Q]!==ne&&(i.vertexAttribDivisor(Q,ne),Y[Q]=ne)}function M(){let Q=r.newAttributes,ne=r.enabledAttributes;for(let $=0,K=ne.length;$<K;$++)ne[$]!==Q[$]&&(i.disableVertexAttribArray($),ne[$]=0)}function I(Q,ne,$,K,Y,te,ie){ie===!0?i.vertexAttribIPointer(Q,ne,$,Y,te):i.vertexAttribPointer(Q,ne,$,K,Y,te)}function R(Q,ne,$,K){_();let Y=K.attributes,te=$.getAttributes(),ie=ne.defaultAttributeValues;for(let ae in te){let W=te[ae];if(W.location>=0){let q=Y[ae];if(q===void 0&&(ae==="instanceMatrix"&&Q.instanceMatrix&&(q=Q.instanceMatrix),ae==="instanceColor"&&Q.instanceColor&&(q=Q.instanceColor)),q!==void 0){let E=q.normalized,U=q.itemSize,X=e.get(q);if(X===void 0)continue;let N=X.buffer,F=X.type,y=X.bytesPerElement,P=F===i.INT||F===i.UNSIGNED_INT||q.gpuType===gl;if(q.isInterleavedBufferAttribute){let L=q.data,O=L.isInterleavedBuffer===!0?L.stride:L.itemSize,z=q.offset;if(L.isInstancedInterleavedBuffer||L.isInstancedBufferAttribute){for(let D=0;D<W.locationSize;D++)g(W.location+D,L.meshPerAttribute);Q.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let D=0;D<W.locationSize;D++)m(W.location+D);i.bindBuffer(i.ARRAY_BUFFER,N);for(let D=0;D<W.locationSize;D++)I(W.location+D,U/W.locationSize,F,E,O*y,(z+U/W.locationSize*D)*y,P)}else{if(q.isInstancedBufferAttribute){for(let L=0;L<W.locationSize;L++)g(W.location+L,q.meshPerAttribute);Q.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let L=0;L<W.locationSize;L++)m(W.location+L);i.bindBuffer(i.ARRAY_BUFFER,N);for(let L=0;L<W.locationSize;L++)I(W.location+L,U/W.locationSize,F,E,U*y,U/W.locationSize*L*y,P)}}else if(ie!==void 0){let E=ie[ae];if(E!==void 0)switch(E.length){case 2:i.vertexAttrib2fv(W.location,E);break;case 3:i.vertexAttrib3fv(W.location,E);break;case 4:i.vertexAttrib4fv(W.location,E);break;default:i.vertexAttrib1fv(W.location,E)}}}}M()}function w(){H();for(let Q in n){let ne=n[Q];for(let $ in ne){let K=ne[$];for(let Y in K){let te=K[Y];for(let ie in te)u(te[ie].object),delete te[ie];delete K[Y]}}delete n[Q]}}function T(Q){if(n[Q.id]===void 0)return;let ne=n[Q.id];for(let $ in ne){let K=ne[$];for(let Y in K){let te=K[Y];for(let ie in te)u(te[ie].object),delete te[ie];delete K[Y]}}delete n[Q.id]}function x(Q){for(let ne in n){let $=n[ne];for(let K in $){let Y=$[K];if(Y[Q.id]===void 0)continue;let te=Y[Q.id];for(let ie in te)u(te[ie].object),delete te[ie];delete Y[Q.id]}}}function A(Q){for(let ne in n){let $=n[ne],K=Q.isInstancedMesh===!0?Q.id:0,Y=$[K];if(Y!==void 0){for(let te in Y){let ie=Y[te];for(let ae in ie)u(ie[ae].object),delete ie[ae];delete Y[te]}delete $[K],Object.keys($).length===0&&delete n[ne]}}}function H(){B(),o=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:B,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function py(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function my(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ri&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let A=x===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Xn&&x!==Cn&&!A&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ze("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:I,maxFragmentUniforms:R,maxSamples:w,samples:T}}function gy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new xi,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let M=r?0:n,I=M*4,R=g.clippingState||null;c.value=R,R=u(p,h,I,d);for(let w=0;w!==I;++w)R[w]=t[w];g.clippingState=R,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=d+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let I=0,R=d;I!==_;++I,R+=4)o.copy(f[I]).applyMatrix4(M,a),o.normal.toArray(m,R),m[R+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var fp=256,xy=3,_y=20,Lp=256,Np=16,yy=3,vy=new J,My=new Be,so=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ou(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=vy}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(My));let m=new $r(n,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fp,za(e))}_fromTexture(e,t){e.mapping===as||e.mapping===Ss?this._setSize(e.image.length===0?fp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=au(e,!1,!1),n=Math.log2(e)-xy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=au(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sy(),this._integrationMaterial=Ty());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Np);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-yy)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Lp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=by());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Sy(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lp}u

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
	`)}function Ty(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Np}},`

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
	`)}function by(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_y}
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
	`)}function wy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ca||d===Pa)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new Va(p.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",l),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===Ca||d===Pa,_=d===as||d===Ss;if(p||_){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new so(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return p&&M&&M.height>0||_&&M&&c(M)?(n===null&&(n=new so(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===Ca?h.mapping=as:d===Pa&&(h.mapping=Ss),h}function c(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Ay(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function Ey(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,I=m.count>=65535?Ys:qs,R=new I(Math.ceil(M/3)*6,1),w=R.array;if(_!==null){let x=_.array;g=_.version;for(let A=0,H=0;A<M;A+=3){let B=x[A+0],Q=x[A+1],ne=x[A+2];w[H++]=B,w[H++]=Q,w[H++]=Q,w[H++]=ne,w[H++]=ne,w[H++]=B}}else{g=m.version;for(let x=0,A=0;x<M;x+=3){let H=x+0,B=x+1,Q=x+2;w[A++]=H,w[A++]=B,w[A++]=B,w[A++]=Q,w[A++]=Q,w[A++]=H}}R.version=g;let T=r.get(p);T&&e.remove(T),r.set(p,R)}function h(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function Ry(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Cy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Py(i,e,t){let n=new WeakMap,s=new Pt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let H=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",H)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],I=0;d===!0&&(I=1),p===!0&&(I=2),_===!0&&(I=3);let R=a.attributes.position.count*I,w=1;R>e.maxTextureSize&&(w=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let T=new Float32Array(R*w*4*f),x=new Zo(T,R,w,f);x.type=Cn,x.needsUpdate=!0;let A=I*4;for(let B=0;B<f;B++){let Q=m[B],ne=g[B],$=M[B],K=R*w*4*B;for(let Y=0;Y<Q.count;Y++){let te=Y*A;d===!0&&(s.fromBufferAttribute(Q,Y),T[K+te+0]=s.x,T[K+te+1]=s.y,T[K+te+2]=s.z,T[K+te+3]=0),p===!0&&(s.fromBufferAttribute(ne,Y),T[K+te+4]=s.x,T[K+te+5]=s.y,T[K+te+6]=s.z,T[K+te+7]=0),_===!0&&(s.fromBufferAttribute($,Y),T[K+te+8]=s.x,T[K+te+9]=s.y,T[K+te+10]=s.z,T[K+te+11]=$.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new ge(R,w)},n.set(a,h),a.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Iy(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Ly={[Ta]:"LINEAR_TONE_MAPPING",[ba]:"REINHARD_TONE_MAPPING",[wa]:"CINEON_TONE_MAPPING",[sr]:"ACES_FILMIC_TONE_MAPPING",[Ea]:"AGX_TONE_MAPPING",[Ra]:"NEUTRAL_TONE_MAPPING",[Aa]:"CUSTOM_TONE_MAPPING"};function Ny(i,e,t,n,s,r){let o=new nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new at;u.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ze([0,2,0,0,2,0],2));let f=new Kr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new et(u,f),d=new is(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,M=null,I=[],R=!1,w=performance.now();this.setSize=function(T,x){o.setSize(T,x),a!==null&&a.setSize(T,x),c!==null&&c.setSize(T,x);for(let A=0;A<I.length;A++){let H=I[A];H.setSize&&H.setSize(T,x)}},this.setEffects=function(T){I=T,R=I.length>0&&I[0].isRenderPass===!0;let x=o.width,A=o.height;I.length>0&&a===null&&(a=new nn(x,A,{type:dn,depthBuffer:!1,stencilBuffer:!1}),c=new nn(x,A,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&I.some(B=>B.needsDepthTexture===!0);H!==(o.depthTexture!==null)&&(H===!0&&l===null&&(l=new Qi(x,A),r===!0&&(l.format=Oi,l.type=rr)),o.dispose(),o.depthTexture=H?l:null,o.resolveDepthBuffer=H,o.storeMultisampledDepthBuffer=H);for(let B=0;B<I.length;B++){let Q=I[B];Q.setSize&&Q.setSize(x,A),H&&Q.needsDepthTexture===!0&&Q.setDepthTexture&&Q.setDepthTexture(l)}},this.begin=function(T,x){if(m||T.toneMapping===Ui&&I.length===0)return!1;if(M=x,x!==null){let A=x.width,H=x.height;(o.width!==A||o.height!==H)&&this.setSize(A,H)}return R===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Ui,!0},this.hasRenderPass=function(){return R},this.end=function(T){T.toneMapping=g,m=!0;let x=performance.now(),A=(x-w)/1e3;w=x;let H=o,B=a;for(let Q=0;Q<I.length;Q++){let ne=I[Q];ne.enabled!==!1&&(ne.render(T,B,H,A),ne.needsSwap!==!1&&(H=B,B=B===a?c:a))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,f.defines={},ut.getTransfer(p)===Nt&&(f.defines.SRGB_TRANSFER="");let Q=Ly[_];Q&&(f.defines[Q]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=H.texture,T.setRenderTarget(M),T.render(h,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Dp=new fn,Up=new Qi(1,1),Fp=new ia(1),Op=new Zo,Bp=new Zc,zp=new na,dp=[],pp=[],mp=new Float32Array(16),gp=new Float32Array(9),xp=new Float32Array(4);function oo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dp[s];if(r===void 0&&(r=new Float32Array(s),dp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lu(i,e){let t=pp[e];t===void 0&&(t=new Int32Array(e),pp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function By(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;xp.set(n),i.uniformMatrix2fv(this.addr,!1,xp),mn(t,n)}}function zy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;gp.set(n),i.uniformMatrix3fv(this.addr,!1,gp),mn(t,n)}}function Gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;mp.set(n),i.uniformMatrix4fv(this.addr,!1,mp),mn(t,n)}}function ky(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function Xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function uu(i){return i.version===0&&(i.compareFunction=Vh,i.needsUpdate=!0),i}function Zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uu(Up):r=Dp,t.setTexture2D(e||r,s)}function Jy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bp,s)}function $y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uu(Fp):r=zp,t.setTextureCube(e||r,s)}function Qy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Op,s)}function jy(i){switch(i){case 5126:return Dy;case 35664:return Uy;case 35665:return Fy;case 35666:return Oy;case 35674:return By;case 35675:return zy;case 35676:return Gy;case 5124:case 35670:return ky;case 35667:case 35671:return Vy;case 35668:case 35672:return Hy;case 35669:case 35673:return Wy;case 5125:return Xy;case 36294:return qy;case 36295:return Yy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return Jy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Qy}}function ev(i,e){i.uniform1fv(this.addr,e)}function tv(i,e){let t=oo(e,this.size,2);i.uniform2fv(this.addr,t)}function nv(i,e){let t=oo(e,this.size,3);i.uniform3fv(this.addr,t)}function iv(i,e){let t=oo(e,this.size,4);i.uniform4fv(this.addr,t)}function sv(i,e){let t=oo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rv(i,e){let t=oo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ov(i,e){let t=oo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function av(i,e){i.uniform1iv(this.addr,e)}function cv(i,e){i.uniform2iv(this.addr,e)}function lv(i,e){i.uniform3iv(this.addr,e)}function uv(i,e){i.uniform4iv(this.addr,e)}function hv(i,e){i.uniform1uiv(this.addr,e)}function fv(i,e){i.uniform2uiv(this.addr,e)}function dv(i,e){i.uniform3uiv(this.addr,e)}function pv(i,e){i.uniform4uiv(this.addr,e)}function mv(i,e,t){let n=this.cache,s=e.length,r=lu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=uu(Up):o=Dp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function gv(i,e,t){let n=this.cache,s=e.length,r=lu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bp,r[o])}function xv(i,e,t){let n=this.cache,s=e.length,r=lu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=uu(Fp):o=zp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function _v(i,e,t){let n=this.cache,s=e.length,r=lu(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Op,r[o])}function yv(i){switch(i){case 5126:return ev;case 35664:return tv;case 35665:return nv;case 35666:return iv;case 35674:return sv;case 35675:return rv;case 35676:return ov;case 5124:case 35670:return av;case 35667:case 35671:return cv;case 35668:case 35672:return lv;case 35669:case 35673:return uv;case 5125:return hv;case 36294:return fv;case 36295:return dv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return _v}}var n0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jy(t.type)}},i0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yv(t.type)}},s0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},jh=/(\w+)(\])?(\[|\.)?/g;function _p(i,e){i.seq.push(e),i.map[e.id]=e}function vv(i,e,t){let n=i.name,s=n.length;for(jh.lastIndex=0;;){let r=jh.exec(n),o=jh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_p(t,l===void 0?new n0(a,i,e):new i0(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new s0(a),_p(t,f)),t=f}}}var io=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);vv(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function yp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Mv=37297,Sv=0;function Tv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vp=new st;function bv(i){ut._getMatrix(vp,ut.workingColorSpace,i);let e=`mat3( ${vp.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Yo:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Tv(i.getShaderSource(e),a)}else return r}function wv(i,e){let t=bv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Av={[Ta]:"Linear",[ba]:"Reinhard",[wa]:"Cineon",[sr]:"ACESFilmic",[Ea]:"AgX",[Ra]:"Neutral",[Aa]:"Custom"};function Ev(i,e){let t=Av[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new J;function Rv(){ut.getLuminanceCoefficients(ru);let i=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function Pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Iv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ka(i){return i!==""}function Sp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function r0(i){return i.replace(Lv,Nv)}function Nv(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return r0(t)}var Dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(i){return i.replace(Dv,Uv)}function Uv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Fv={[nr]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function Ov(i){return Fv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bv={[Ss]:"ENVMAP_MODE_REFRACTION"};function zv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gv={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[Od]:"ENVMAP_BLENDING_MIX",[Bd]:"ENVMAP_BLENDING_ADD"};function kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gv[i.combine]||"ENVMAP_BLENDING_NONE"}function Vv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ov(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zv(t),f=kv(t),h=Cv(t),d=Pv(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ka).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ka).join(`
`),m.length>0&&(m+=`
`)):(_=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),m=[wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?gt.tonemapping_pars_fragment:"",t.toneMapping!==Ui?Ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,wv("linearToOutputTexel",t.outputColorSpace),Rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ka).join(`
`)),o=r0(o),o=Sp(o,t),o=Tp(o,t),a=r0(a),a=Sp(a,t),a=Tp(a,t),o=bp(o),a=bp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+_+o,I=g+m+a,R=yp(s,s.VERTEX_SHADER,M),w=yp(s,s.FRAGMENT_SHADER,I);s.attachShader(p,R),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(B){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(p)||"",ne=s.getShaderInfoLog(R)||"",$=s.getShaderInfoLog(w)||"",K=Q.trim(),Y=ne.trim(),te=$.trim(),ie=!0,ae=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,R,w);else{let W=Mp(s,R,"vertex"),q=Mp(s,w,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+K+`
`+W+`
`+q)}else K!==""?Ze("WebGLProgram: Program Info Log:",K):(Y===""||te==="")&&(ae=!1);ae&&(B.diagnostics={runnable:ie,programLog:K,vertexShader:{log:Y,prefix:_},fragmentShader:{log:te,prefix:m}})}s.deleteShader(R),s.deleteShader(w),x=new io(s,p),A=Iv(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(p,Mv)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=w,this}var Hv=0,o0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new a0(e),t.set(e,n)),n}},a0=class{constructor(e){this.id=Hv++,this.code=e,this.usedTimes=0}};function Wv(i){return i===Ts||i===Fa||i===Oa}function Xv(i,e,t,n,s,r){let o=new Or,a=new o0,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,A,H,B,Q,ne){let $=B.fog,K=Q.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,te=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ie=e.get(x.envMap||Y,te),ae=h[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let q=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,E=q!==void 0?q.length:0,U=0;K.morphAttributes.position!==void 0&&(U=1),K.morphAttributes.normal!==void 0&&(U=2),K.morphAttributes.color!==void 0&&(U=3);let X,N,F,y;if(ae){let De=zi[ae];X=De.vertexShader,N=De.fragmentShader}else{X=x.vertexShader,N=x.fragmentShader;let De=a.getVertexShaderStage(x),pt=a.getFragmentShaderStage(x);a.update(x,De,pt),F=De.id,y=pt.id}let P=i.getRenderTarget(),L=i.state.buffers.depth.getReversed(),O=Q.isInstancedMesh===!0,z=Q.isBatchedMesh===!0,D=!!x.map,v=!!x.matcap,C=!!ie,S=C&&ie.isPMREMTexture===!0,b=!!x.aoMap,G=!!x.lightMap,ee=!!x.bumpMap&&x.wireframe===!1,j=!!x.normalMap,ce=!!x.displacementMap,fe=!!x.emissiveMap,ve=!!x.metalnessMap,ye=!!x.roughnessMap,We=x.anisotropy>0,re=x.clearcoat>0,Gt=x.diffuseRoughness>0,ct=x.dispersion>0,wt=x.retroreflectivity>0,Ae=x.iridescence>0,jt=x.sheen>0,tt=x.transmission>0,rt=We&&!!x.anisotropyMap,Z=re&&!!x.clearcoatMap,k=re&&!!x.clearcoatNormalMap,le=re&&!!x.clearcoatRoughnessMap,Me=Gt&&!!x.diffuseRoughnessMap,_e=Ae&&!!x.iridescenceMap,Ee=Ae&&!!x.iridescenceThicknessMap,Ce=jt&&!!x.sheenColorMap,me=jt&&!!x.sheenRoughnessMap,xe=!!x.specularMap,Re=!!x.specularColorMap,Ge=!!x.specularIntensityMap,se=tt&&!!x.transmissionMap,pe=tt&&!!x.thicknessMap,Se=!!x.gradientMap,we=!!x.alphaMap,Le=x.alphaTest>0,Ne=!!x.alphaHash,nt=!!x.extensions,Te=Ui;x.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Te=i.toneMapping);let lt=S?ie.isCompressedCubeTexture?ie.image[0].mipmaps:ie.mipmaps:null,Ye={shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:X,fragmentShader:N,defines:x.defines,customVertexShaderID:F,customFragmentShaderID:y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:z,batchingColor:z&&Q._colorsTexture!==null,instancing:O,instancingColor:O&&Q.instanceColor!==null,instancingMorph:O&&Q.morphTexture!==null,outputColorSpace:P===null?i.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:D,matcap:v,envMap:C,envMapMode:C&&ie.mapping,envMapPMREM:S,envMapMaxLod:S?lt.length-1:null,envMapSize:S?lt[0].width:null,aoMap:b,lightMap:G,bumpMap:ee,normalMap:j,displacementMap:ce,emissiveMap:fe,normalMapObjectSpace:j&&x.normalMapType===Wd,normalMapTangentSpace:j&&x.normalMapType===tu,packedNormalMap:j&&x.normalMapType===tu&&Wv(x.normalMap.format),metalnessMap:ve,roughnessMap:ye,anisotropy:We,anisotropyMap:rt,clearcoat:re,clearcoatMap:Z,clearcoatNormalMap:k,clearcoatRoughnessMap:le,diffuseRoughness:Gt,diffuseRoughnessMap:Me,dispersion:ct,retroreflection:wt,iridescence:Ae,iridescenceMap:_e,iridescenceThicknessMap:Ee,sheen:jt,sheenColorMap:Ce,sheenRoughnessMap:me,specularMap:xe,specularColorMap:Re,specularIntensityMap:Ge,transmission:tt,transmissionMap:se,thicknessMap:pe,gradientMap:Se,opaque:x.transparent===!1&&x.blending===jr&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Le,alphaHash:Ne,combine:x.combine,mapUv:D&&d(x.map.channel),aoMapUv:b&&d(x.aoMap.channel),lightMapUv:G&&d(x.lightMap.channel),bumpMapUv:ee&&d(x.bumpMap.channel),normalMapUv:j&&d(x.normalMap.channel),displacementMapUv:ce&&d(x.displacementMap.channel),emissiveMapUv:fe&&d(x.emissiveMap.channel),metalnessMapUv:ve&&d(x.metalnessMap.channel),roughnessMapUv:ye&&d(x.roughnessMap.channel),anisotropyMapUv:rt&&d(x.anisotropyMap.channel),clearcoatMapUv:Z&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:k&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:me&&d(x.sheenRoughnessMap.channel),specularMapUv:xe&&d(x.specularMap.channel),specularColorMapUv:Re&&d(x.specularColorMap.channel),specularIntensityMapUv:Ge&&d(x.specularIntensityMap.channel),transmissionMapUv:se&&d(x.transmissionMap.channel),thicknessMapUv:pe&&d(x.thicknessMap.channel),alphaMapUv:we&&d(x.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(j||We),vertexNormals:!!K.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!K.attributes.uv&&(D||we),fog:!!$,useFog:x.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||K.attributes.normal===void 0&&j===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:L,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:U,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:ne.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:D&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===Nt,decodeVideoTextureEmissive:fe&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===Nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ft,flipSided:x.side===vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||z)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function _(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let H in x.defines)A.push(H),A.push(x.defines[H]);return x.isRawShaderMaterial===!1&&(m(A,x),g(A,x)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function g(x,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let A=h[x.type],H;if(A){let B=zi[A];H=cs.clone(B.uniforms)}else H=x.uniforms;return H}function I(x,A){let H=u.get(A);return H!==void 0?++H.usedTimes:(H=new Vv(i,A,x,s),l.push(H),u.set(A,H)),H}function R(x){if(--x.usedTimes===0){let A=l.indexOf(x);l[A]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:I,releaseProgram:R,releaseShaderCache:w,programs:l,dispose:T}}function qv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Yv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ap(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ep(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,p,_,m,g){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:d,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},i[e]=M):(M.id=h.id,M.object=h,M.geometry=d,M.material=p,M.materialVariant=o(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=g),e++,M}function c(h,d,p,_,m,g,M){M.reversedDepth===!0&&(m=-m);let I=a(h,d,p,_,m,g);p.transmission>0?n.push(I):p.transparent===!0?s.push(I):t.push(I)}function l(h,d,p,_,m,g){let M=a(h,d,p,_,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,d){t.length>1&&t.sort(h||Yv),n.length>1&&n.sort(d||Ap),s.length>1&&s.sort(d||Ap)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function Kv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ep,i.set(n,[o])):s>=r.length?(o=new Ep,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new Be};break;case"SpotLight":t={position:new J,direction:new J,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function Jv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $v=0;function Qv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jv(i){let e=new Zv,t=Jv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new $e,o=new $e;function a(l){let u=0,f=0,h=0,d=0,p=0,_=0,m=0,g=0,M=0,I=0,R=0,w=0,T=0,x=0,A=0,H=0;l.sort(Qv);for(let Q=0,ne=l.length;Q<ne;Q++){let $=l[Q],K=$.color,Y=$.intensity,te=$.distance,ie=null;if($.shadow&&$.shadow.map&&($.shadow.map.texture.format===Ts?ie=$.shadow.map.texture:ie=$.shadow.map.depthTexture||$.shadow.map.texture),$.isAmbientLight)u+=K.r*Y,f+=K.g*Y,h+=K.b*Y;else if($.isSunLight){let ae=e.get($);if(ae.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let W=$.shadow,q=t.get($);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=ie;let E=W.getViewportCount();for(let U=0;U<E;U++)n.sunShadowMatrix[_+U]=W.getMatrix(U),n.sunShadowCascade[_+U]=W._cascadeData[U];_+=E,p++}n.sun[d]=ae,d++}else if($.isDirectionalLight){let ae=e.get($);if(ae.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let W=$.shadow,q=t.get($);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=$.shadow.matrix,w++}n.directional[m]=ae,m++}else if($.isSpotLight){let ae=e.get($);ae.position.setFromMatrixPosition($.matrixWorld),ae.color.copy(K).multiplyScalar(Y),ae.distance=te,ae.coneCos=Math.cos($.angle),ae.penumbraCos=Math.cos($.angle*(1-$.penumbra)),ae.decay=$.decay,n.spot[M]=ae;let W=$.shadow;if($.map&&(n.spotLightMap[A]=$.map,A++,W.updateMatrices($),$.castShadow&&H++),n.spotLightMatrix[M]=W.matrix,$.castShadow){let q=t.get($);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=ie,x++}M++}else if($.isRectAreaLight){let ae=e.get($);ae.color.copy(K).multiplyScalar(Y),ae.halfWidth.set($.width*.5,0,0),ae.halfHeight.set(0,$.height*.5,0),n.rectArea[I]=ae,I++}else if($.isPointLight){let ae=e.get($);if(ae.color.copy($.color).multiplyScalar($.intensity),ae.distance=$.distance,ae.decay=$.decay,$.castShadow){let W=$.shadow,q=t.get($);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=ie,n.pointShadowMatrix[g]=$.shadow.matrix,T++}n.point[g]=ae,g++}else if($.isHemisphereLight){let ae=e.get($);ae.skyColor.copy($.color).multiplyScalar(Y),ae.groundColor.copy($.groundColor).multiplyScalar(Y),n.hemi[R]=ae,R++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let B=n.hash;(B.sunLength!==d||B.directionalLength!==m||B.pointLength!==g||B.spotLength!==M||B.rectAreaLength!==I||B.hemiLength!==R||B.numSunShadows!==p||B.numDirectionalShadows!==w||B.numPointShadows!==T||B.numSpotShadows!==x||B.numSpotMaps!==A)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=I,n.point.length=g,n.hemi.length=R,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+A-H,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=H,B.sunLength=d,B.directionalLength=m,B.pointLength=g,B.spotLength=M,B.rectAreaLength=I,B.hemiLength=R,B.numSunShadows=p,B.numDirectionalShadows=w,B.numPointShadows=T,B.numSpotShadows=x,B.numSpotMaps=A,n.version=$v++)}function c(l,u){let f=0,h=0,d=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let M=0,I=l.length;M<I;M++){let R=l[M];if(R.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(R.matrixWorld),w.direction.transformDirection(g),f++}else if(R.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),h++}else if(R.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(R.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(R.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(R.width*.5,0,0),w.halfHeight.set(0,R.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(R.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(R.matrixWorld),w.position.applyMatrix4(g),d++}else if(R.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(R.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Rp(i){let e=new jv(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function eM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Rp(i),e.set(s,[a])):r>=o.length?(a=new Rp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var tM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nM=`uniform sampler2D shadow_pass;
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
}`,iM=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],sM=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Cp=new $e,Ga=new J,e0=new J;function rM(i,e,t){let n=new ys,s=new ge,r=new ge,o=new Pt,a=new sl,c=new rl,l={},u=t.maxTextureSize,f={[Wn]:vn,[vn]:Wn,[ft]:ft},h=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:tM,fragmentShader:nM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new at;p.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new et(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let g=this.type;this.render=function(T,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===_d&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);let H=i.getRenderTarget(),B=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),ne=i.state;ne.setBlending(rs),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);let $=g!==this.type;$&&x.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(Y=>Y.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,Y=T.length;K<Y;K++){let te=T[K],ie=te.shadow;if(ie===void 0){Ze("WebGLShadowMap:",te,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let ae=ie.getFrameExtents();s.multiply(ae),r.copy(ie.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,ie.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,ie.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(ie.camera._reversedDepth=W,ie.map===null||$===!0){if(ie.map!==null&&(ie.map.depthTexture!==null&&(ie.map.depthTexture.dispose(),ie.map.depthTexture=null),ie.map.dispose()),this.type===Qr){if(te.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ie.map=new nn(s.x,s.y,{format:Ts,type:dn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),ie.map.texture.name=te.name+".shadowMap",ie.map.depthTexture=new Qi(s.x,s.y,Cn),ie.map.depthTexture.name=te.name+".shadowMapDepth",ie.map.depthTexture.format=Li,ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=Vt,ie.map.depthTexture.magFilter=Vt}else te.isPointLight?(ie.map=new Va(s.x),ie.map.depthTexture=new ia(s.x,Mi)):(ie.map=new nn(s.x,s.y),ie.map.depthTexture=new Qi(s.x,s.y,Mi)),ie.map.depthTexture.name=te.name+".shadowMap",ie.map.depthTexture.format=Li,this.type===nr?(ie.map.depthTexture.compareFunction=W?kh:Gh,ie.map.depthTexture.minFilter=hn,ie.map.depthTexture.magFilter=hn):(ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=Vt,ie.map.depthTexture.magFilter=Vt);ie.camera.updateProjectionMatrix()}ie.map.isWebGLCubeRenderTarget!==!0&&(ie.map.width!==s.x||ie.map.height!==s.y)&&ie.map.setSize(s.x,s.y);let q=ie.map.isWebGLCubeRenderTarget?6:ie.getViewportCount();te.isPointLight!==!0&&ie.updateMatrices(te,A);let E=(ie.camera.layers.mask&4294967294)!==0?ie.camera.layers:A.layers;for(let U=0;U<q;U++){let X=ie.getCamera(U);if(te.isPointLight){let N=ie.camera,F=ie.matrix,y=te.distance||N.far;y!==N.far&&(N.far=y,N.updateProjectionMatrix()),Ga.setFromMatrixPosition(te.matrixWorld),N.position.copy(Ga),e0.copy(N.position),e0.add(iM[U]),N.up.copy(sM[U]),N.lookAt(e0),N.updateMatrixWorld(),F.makeTranslation(-Ga.x,-Ga.y,-Ga.z),Cp.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ie._frustum.setFromProjectionMatrix(Cp,N.coordinateSystem,N.reversedDepth)}if(ie.map.isWebGLCubeRenderTarget)i.setRenderTarget(ie.map,U),i.clear();else{U===0&&(i.setRenderTarget(ie.map),i.clear());let N=ie.getViewport(U);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),ne.viewport(o)}n=ie.getFrustum(U),R(x,A,X,te,E,this.type)}ie.isPointLightShadow!==!0&&this.type===Qr&&M(ie,A),ie.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(H,B,Q)};function M(T,x){let A=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new nn(s.x,s.y,{format:Ts,type:dn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,A,h,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,A,d,_,null)}function I(T,x,A,H){let B=null,Q=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(Q!==void 0)B=Q;else if(B=A.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let ne=B.uuid,$=x.uuid,K=l[ne];K===void 0&&(K={},l[ne]=K);let Y=K[$];Y===void 0&&(Y=B.clone(),K[$]=Y,x.addEventListener("dispose",w)),B=Y}if(B.visible=x.visible,B.wireframe=x.wireframe,H===Qr?B.side=x.shadowSide!==null?x.shadowSide:x.side:B.side=x.shadowSide!==null?x.shadowSide:f[x.side],B.alphaMap=x.alphaMap,B.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,B.map=x.map,B.clipShadows=x.clipShadows,B.clippingPlanes=x.clippingPlanes,B.clipIntersection=x.clipIntersection,B.displacementMap=x.displacementMap,B.displacementScale=x.displacementScale,B.displacementBias=x.displacementBias,B.wireframeLinewidth=x.wireframeLinewidth,B.linewidth=x.linewidth,A.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let ne=i.properties.get(B);ne.light=A}return B}function R(T,x,A,H,B,Q){if(T.visible===!1)return;if(T.layers.test(B)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&Q===Qr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let K=e.update(T),Y=T.material;if(Array.isArray(Y)){let te=K.groups;for(let ie=0,ae=te.length;ie<ae;ie++){let W=te[ie],q=Y[W.materialIndex];if(q&&q.visible){let E=I(T,q,H,Q);T.onBeforeShadow(i,T,x,A,K,E,W),i.renderBufferDirect(A,null,K,E,T,W),T.onAfterShadow(i,T,x,A,K,E,W)}}}else if(Y.visible){let te=I(T,Y,H,Q);T.onBeforeShadow(i,T,x,A,K,te,null),i.renderBufferDirect(A,null,K,te,T,null),T.onAfterShadow(i,T,x,A,K,te,null)}}let $=T.children;for(let K=0,Y=$.length;K<Y;K++)R($[K],x,A,H,B,Q)}function w(T){T.target.removeEventListener("dispose",w);for(let A in l){let H=l[A],B=T.target.uuid;B in H&&(H[B].dispose(),delete H[B])}}}function oM(i,e){function t(){let se=!1,pe=new Pt,Se=null,we=new Pt(0,0,0,0);return{setMask:function(Le){Se!==Le&&!se&&(i.colorMask(Le,Le,Le,Le),Se=Le)},setLocked:function(Le){se=Le},setClear:function(Le,Ne,nt,Te,lt){lt===!0&&(Le*=Te,Ne*=Te,nt*=Te),pe.set(Le,Ne,nt,Te),we.equals(pe)===!1&&(i.clearColor(Le,Ne,nt,Te),we.copy(pe))},reset:function(){se=!1,Se=null,we.set(-1,0,0,0)}}}function n(){let se=!1,pe=!1,Se=null,we=null,Le=null;return{setReversed:function(Ne){if(pe!==Ne){let nt=e.get("EXT_clip_control");Ne?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),pe=Ne;let Te=Le;Le=null,this.setClear(Te)}},getReversed:function(){return pe},setTest:function(Ne){Ne?L(i.DEPTH_TEST):O(i.DEPTH_TEST)},setMask:function(Ne){Se!==Ne&&!se&&(i.depthMask(Ne),Se=Ne)},setFunc:function(Ne){if(pe&&(Ne=ep[Ne]),we!==Ne){switch(Ne){case Gc:i.depthFunc(i.NEVER);break;case kc:i.depthFunc(i.ALWAYS);break;case Vc:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case Hc:i.depthFunc(i.EQUAL);break;case Wc:i.depthFunc(i.GEQUAL);break;case Xc:i.depthFunc(i.GREATER);break;case qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Ne}},setLocked:function(Ne){se=Ne},setClear:function(Ne){Le!==Ne&&(Le=Ne,pe&&(Ne=1-Ne),i.clearDepth(Ne))},reset:function(){se=!1,Se=null,we=null,Le=null,pe=!1}}}function s(){let se=!1,pe=null,Se=null,we=null,Le=null,Ne=null,nt=null,Te=null,lt=null;return{setTest:function(Ye){se||(Ye?L(i.STENCIL_TEST):O(i.STENCIL_TEST))},setMask:function(Ye){pe!==Ye&&!se&&(i.stencilMask(Ye),pe=Ye)},setFunc:function(Ye,De,pt){(Se!==Ye||we!==De||Le!==pt)&&(i.stencilFunc(Ye,De,pt),Se=Ye,we=De,Le=pt)},setOp:function(Ye,De,pt){(Ne!==Ye||nt!==De||Te!==pt)&&(i.stencilOp(Ye,De,pt),Ne=Ye,nt=De,Te=pt)},setLocked:function(Ye){se=Ye},setClear:function(Ye){lt!==Ye&&(i.clearStencil(Ye),lt=Ye)},reset:function(){se=!1,pe=null,Se=null,we=null,Le=null,Ne=null,nt=null,Te=null,lt=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,m=!1,g=null,M=null,I=null,R=null,w=null,T=null,x=null,A=new Be(0,0,0),H=0,B=!1,Q=null,ne=null,$=null,K=null,Y=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,ae=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(W)[1]),ie=ae>=1):W.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),ie=ae>=2);let q=null,E={},U=i.getParameter(i.SCISSOR_BOX),X=i.getParameter(i.VIEWPORT),N=new Pt().fromArray(U),F=new Pt().fromArray(X);function y(se,pe,Se,we){let Le=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(se,Ne),i.texParameteri(se,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(se,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<Se;nt++)se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(pe+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Ne}let P={};P[i.TEXTURE_2D]=y(i.TEXTURE_2D,i.TEXTURE_2D,1),P[i.TEXTURE_CUBE_MAP]=y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[i.TEXTURE_2D_ARRAY]=y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),P[i.TEXTURE_3D]=y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),L(i.DEPTH_TEST),o.setFunc(Ir),j(!1),ce(Ah),L(i.CULL_FACE),G(rs);function L(se){u[se]!==!0&&(i.enable(se),u[se]=!0)}function O(se){u[se]!==!1&&(i.disable(se),u[se]=!1)}function z(se,pe){return se===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===pe&&h[i.READ_FRAMEBUFFER]===pe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pe),h[i.DRAW_FRAMEBUFFER]=pe,h[i.READ_FRAMEBUFFER]=pe,!0):h[se]===pe?!1:(i.bindFramebuffer(se,pe),h[se]=pe,!0)}function D(se){return se===i.FRAMEBUFFER&&(se=i.DRAW_FRAMEBUFFER),h[se]||null}function v(se,pe){let Se=p,we=!1;if(se){Se=d.get(pe),Se===void 0&&(Se=[],d.set(pe,Se));let Le=se.textures;if(Se.length!==Le.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,nt=Le.length;Ne<nt;Ne++)Se[Ne]=i.COLOR_ATTACHMENT0+Ne;Se.length=Le.length,we=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,we=!0);we&&i.drawBuffers(Se)}function C(se){return _!==se?(i.useProgram(se),_=se,!0):!1}let S={[ir]:i.FUNC_ADD,[vd]:i.FUNC_SUBTRACT,[Md]:i.FUNC_REVERSE_SUBTRACT};S[Sd]=i.MIN,S[Td]=i.MAX;let b={[bd]:i.ZERO,[wd]:i.ONE,[Ad]:i.SRC_COLOR,[Ch]:i.SRC_ALPHA,[Ld]:i.SRC_ALPHA_SATURATE,[Pd]:i.DST_COLOR,[Rd]:i.DST_ALPHA,[Ed]:i.ONE_MINUS_SRC_COLOR,[Ph]:i.ONE_MINUS_SRC_ALPHA,[Id]:i.ONE_MINUS_DST_COLOR,[Cd]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[Dd]:i.ONE_MINUS_CONSTANT_COLOR,[Ud]:i.CONSTANT_ALPHA,[Fd]:i.ONE_MINUS_CONSTANT_ALPHA};function G(se,pe,Se,we,Le,Ne,nt,Te,lt,Ye){if(se===rs){m===!0&&(O(i.BLEND),m=!1);return}if(m===!1&&(L(i.BLEND),m=!0),se!==yd){if(se!==g||Ye!==B){if((M!==ir||w!==ir)&&(i.blendEquation(i.FUNC_ADD),M=ir,w=ir),Ye)switch(se){case jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case os:i.blendFunc(i.ONE,i.ONE);break;case Eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",se);break}else switch(se){case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Eh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",se);break}I=null,R=null,T=null,x=null,A.set(0,0,0),H=0,g=se,B=Ye}return}Le=Le||pe,Ne=Ne||Se,nt=nt||we,(pe!==M||Le!==w)&&(i.blendEquationSeparate(S[pe],S[Le]),M=pe,w=Le),(Se!==I||we!==R||Ne!==T||nt!==x)&&(i.blendFuncSeparate(b[Se],b[we],b[Ne],b[nt]),I=Se,R=we,T=Ne,x=nt),(Te.equals(A)===!1||lt!==H)&&(i.blendColor(Te.r,Te.g,Te.b,lt),A.copy(Te),H=lt),g=se,B=!1}function ee(se,pe){se.side===ft?O(i.CULL_FACE):L(i.CULL_FACE);let Se=se.side===vn;pe&&(Se=!Se),j(Se),se.blending===jr&&se.transparent===!1?G(rs):G(se.blending,se.blendEquation,se.blendSrc,se.blendDst,se.blendEquationAlpha,se.blendSrcAlpha,se.blendDstAlpha,se.blendColor,se.blendAlpha,se.premultipliedAlpha),o.setFunc(se.depthFunc),o.setTest(se.depthTest),o.setMask(se.depthWrite),r.setMask(se.colorWrite);let we=se.stencilWrite;a.setTest(we),we&&(a.setMask(se.stencilWriteMask),a.setFunc(se.stencilFunc,se.stencilRef,se.stencilFuncMask),a.setOp(se.stencilFail,se.stencilZFail,se.stencilZPass)),ve(se.polygonOffset,se.polygonOffsetFactor,se.polygonOffsetUnits),se.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):O(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(se){Q!==se&&(se?i.frontFace(i.CW):i.frontFace(i.CCW),Q=se)}function ce(se){se!==gd?(L(i.CULL_FACE),se!==ne&&(se===Ah?i.cullFace(i.BACK):se===xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):O(i.CULL_FACE),ne=se}function fe(se){se!==$&&(ie&&i.lineWidth(se),$=se)}function ve(se,pe,Se){se?(L(i.POLYGON_OFFSET_FILL),(K!==pe||Y!==Se)&&(K=pe,Y=Se,o.getReversed()&&(pe=-pe,Se=-Se),i.polygonOffset(pe,Se))):O(i.POLYGON_OFFSET_FILL)}function ye(se){se?L(i.SCISSOR_TEST):O(i.SCISSOR_TEST)}function We(se){se===void 0&&(se=i.TEXTURE0+te-1),q!==se&&(i.activeTexture(se),q=se)}function re(se,pe,Se){Se===void 0&&(q===null?Se=i.TEXTURE0+te-1:Se=q);let we=E[Se];we===void 0&&(we={type:void 0,texture:void 0},E[Se]=we),(we.type!==se||we.texture!==pe)&&(q!==Se&&(i.activeTexture(Se),q=Se),i.bindTexture(se,pe||P[se]),we.type=se,we.texture=pe)}function Gt(){let se=E[q];se!==void 0&&se.type!==void 0&&(i.bindTexture(se.type,null),se.type=void 0,se.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(se){je("WebGLState:",se)}}function wt(){try{i.compressedTexImage3D(...arguments)}catch(se){je("WebGLState:",se)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(se){je("WebGLState:",se)}}function jt(){try{i.texSubImage3D(...arguments)}catch(se){je("WebGLState:",se)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(se){je("WebGLState:",se)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(se){je("WebGLState:",se)}}function Z(){try{i.texStorage2D(...arguments)}catch(se){je("WebGLState:",se)}}function k(){try{i.texStorage3D(...arguments)}catch(se){je("WebGLState:",se)}}function le(){try{i.texImage2D(...arguments)}catch(se){je("WebGLState:",se)}}function Me(){try{i.texImage3D(...arguments)}catch(se){je("WebGLState:",se)}}function _e(se){return f[se]!==void 0?f[se]:i.getParameter(se)}function Ee(se,pe){f[se]!==pe&&(i.pixelStorei(se,pe),f[se]=pe)}function Ce(se){N.equals(se)===!1&&(i.scissor(se.x,se.y,se.z,se.w),N.copy(se))}function me(se){F.equals(se)===!1&&(i.viewport(se.x,se.y,se.z,se.w),F.copy(se))}function xe(se,pe){let Se=l.get(pe);Se===void 0&&(Se=new WeakMap,l.set(pe,Se));let we=Se.get(se);we===void 0&&(we=i.getUniformBlockIndex(pe,se.name),i.uniformBlockBinding(pe,we,we),Se.set(se,we))}function Re(se,pe,Se){let Le=l.get(pe).get(se);c[Le]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,Se),c[Le]=Se)}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},q=null,E={},h={},c={},d=new WeakMap,p=[],_=null,m=!1,g=null,M=null,I=null,R=null,w=null,T=null,x=null,A=new Be(0,0,0),H=0,B=!1,Q=null,ne=null,$=null,K=null,Y=null,N.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:L,disable:O,bindFramebuffer:z,getBoundFramebuffer:D,drawBuffers:v,useProgram:C,setBlending:G,setMaterial:ee,setFlipSided:j,setCullFace:ce,setLineWidth:fe,setPolygonOffset:ve,setScissorTest:ye,activeTexture:We,bindTexture:re,unbindTexture:Gt,compressedTexImage2D:ct,compressedTexImage3D:wt,texImage2D:le,texImage3D:Me,pixelStorei:Ee,getParameter:_e,updateUBOMapping:xe,uniformBlockBinding:Re,texStorage2D:Z,texStorage3D:k,texSubImage2D:Ae,texSubImage3D:jt,compressedTexSubImage2D:tt,compressedTexSubImage3D:rt,scissor:Ce,viewport:me,reset:Ge}}function aM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(Z=>p.delete(Z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(Z,k){return m?new OffscreenCanvas(Z,k):Dr("canvas")}function M(Z,k,le){let Me=1,_e=rt(Z);if((_e.width>le||_e.height>le)&&(Me=le/Math.max(_e.width,_e.height)),Me<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let Ee=Math.floor(Me*_e.width),Ce=Math.floor(Me*_e.height);h===void 0&&(h=g(Ee,Ce));let me=k?g(Ee,Ce):h;return me.width=Ee,me.height=Ce,me.getContext("2d").drawImage(Z,0,0,Ee,Ce),Ze("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Ee+"x"+Ce+")."),me}else return"data"in Z&&Ze("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),Z;return Z}function I(Z){return Z.type===Cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:Z.generateMipmaps}function R(Z){i.generateMipmap(Z)}function w(Z){return Z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?i.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(Z,k,le,Me,_e,Ee=!1){if(Z!==null){if(i[Z]!==void 0)return i[Z];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let Ce;Me&&(Ce=e.get("EXT_texture_norm16"),Ce||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=k;if(k===i.RED&&(le===i.FLOAT&&(me=i.R32F),le===i.HALF_FLOAT&&(me=i.R16F),le===i.UNSIGNED_BYTE&&(me=i.R8),le===i.UNSIGNED_SHORT&&Ce&&(me=Ce.R16_EXT),le===i.SHORT&&Ce&&(me=Ce.R16_SNORM_EXT)),k===i.RED_INTEGER&&(le===i.UNSIGNED_BYTE&&(me=i.R8UI),le===i.UNSIGNED_SHORT&&(me=i.R16UI),le===i.UNSIGNED_INT&&(me=i.R32UI),le===i.BYTE&&(me=i.R8I),le===i.SHORT&&(me=i.R16I),le===i.INT&&(me=i.R32I)),k===i.RG&&(le===i.FLOAT&&(me=i.RG32F),le===i.HALF_FLOAT&&(me=i.RG16F),le===i.UNSIGNED_BYTE&&(me=i.RG8),le===i.UNSIGNED_SHORT&&Ce&&(me=Ce.RG16_EXT),le===i.SHORT&&Ce&&(me=Ce.RG16_SNORM_EXT)),k===i.RG_INTEGER&&(le===i.UNSIGNED_BYTE&&(me=i.RG8UI),le===i.UNSIGNED_SHORT&&(me=i.RG16UI),le===i.UNSIGNED_INT&&(me=i.RG32UI),le===i.BYTE&&(me=i.RG8I),le===i.SHORT&&(me=i.RG16I),le===i.INT&&(me=i.RG32I)),k===i.RGB_INTEGER&&(le===i.UNSIGNED_BYTE&&(me=i.RGB8UI),le===i.UNSIGNED_SHORT&&(me=i.RGB16UI),le===i.UNSIGNED_INT&&(me=i.RGB32UI),le===i.BYTE&&(me=i.RGB8I),le===i.SHORT&&(me=i.RGB16I),le===i.INT&&(me=i.RGB32I)),k===i.RGBA_INTEGER&&(le===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),le===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),le===i.UNSIGNED_INT&&(me=i.RGBA32UI),le===i.BYTE&&(me=i.RGBA8I),le===i.SHORT&&(me=i.RGBA16I),le===i.INT&&(me=i.RGBA32I)),k===i.RGB&&(le===i.UNSIGNED_SHORT&&Ce&&(me=Ce.RGB16_EXT),le===i.SHORT&&Ce&&(me=Ce.RGB16_SNORM_EXT),le===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),le===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),k===i.RGBA){let xe=Ee?Yo:ut.getTransfer(_e);le===i.FLOAT&&(me=i.RGBA32F),le===i.HALF_FLOAT&&(me=i.RGBA16F),le===i.UNSIGNED_BYTE&&(me=xe===Nt?i.SRGB8_ALPHA8:i.RGBA8),le===i.UNSIGNED_SHORT&&Ce&&(me=Ce.RGBA16_EXT),le===i.SHORT&&Ce&&(me=Ce.RGBA16_SNORM_EXT),le===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),le===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function x(Z,k){let le;return Z?k===null||k===Mi||k===rr?le=i.DEPTH24_STENCIL8:k===Cn?le=i.DEPTH32F_STENCIL8:k===to&&(le=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===Mi||k===rr?le=i.DEPTH_COMPONENT24:k===Cn?le=i.DEPTH_COMPONENT32F:k===to&&(le=i.DEPTH_COMPONENT16),le}function A(Z,k){return I(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==Vt&&Z.minFilter!==hn?Math.log2(Math.max(k.width,k.height))+1:Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?k.mipmaps.length:1}function H(Z){let k=new WeakRef(Z);n.get(Z).__ref=k,p.add(k),_.register(Z,k,k)}function B(Z){let k=n.get(Z).__ref;k!==void 0&&(p.delete(k),_.unregister(k))}function Q(Z){$(Z.target)}function ne(Z){K(Z.target)}function $(Z){Z.removeEventListener("dispose",Q),B(Z),te(Z),Z.isVideoTexture&&u.delete(Z),Z.isHTMLTexture&&f.delete(Z)}function K(Z){Z.removeEventListener("dispose",ne),B(Z),ae(Z)}function Y(){for(let Z of p){let k=Z.deref();k!==void 0&&(k.isRenderTarget===!0?K(k):$(k))}p.clear(),f.clear()}function te(Z){let k=n.get(Z);if(k.__webglInit===void 0)return;let le=Z.source,Me=d.get(le);if(Me){let _e=Me[k.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&ie(Z),Object.keys(Me).length===0&&d.delete(le)}n.remove(Z)}function ie(Z){let k=n.get(Z);i.deleteTexture(k.__webglTexture);let le=Z.source,Me=d.get(le);delete Me[k.__cacheKey],o.memory.textures--}function ae(Z){let k=n.get(Z);k.__depthDisposeCallback&&k.__depthDisposeCallback();let le=Z.depthTexture;if(le&&le.renderTarget===Z&&$(le),Z.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(k.__webglFramebuffer[_e]))for(let Ee=0;Ee<k.__webglFramebuffer[_e].length;Ee++)i.deleteFramebuffer(k.__webglFramebuffer[_e][Ee]);else i.deleteFramebuffer(k.__webglFramebuffer[_e]);k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer[_e])}else{if(Array.isArray(k.__webglFramebuffer))for(let _e=0;_e<k.__webglFramebuffer.length;_e++)i.deleteFramebuffer(k.__webglFramebuffer[_e]);else i.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&i.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&i.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let _e=0;_e<k.__webglColorRenderbuffer.length;_e++)k.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(k.__webglColorRenderbuffer[_e]);k.__webglDepthRenderbuffer&&i.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let Me=Z.textures;for(let _e=0,Ee=Me.length;_e<Ee;_e++){let Ce=n.get(Me[_e]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),o.memory.textures--),n.remove(Me[_e])}n.remove(Z)}let W=0;function q(){W=0}function E(){return W}function U(Z){W=Z}function X(){let Z=W;return Z>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(Z+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,Z}function N(Z){let k=[];return k.push(Z.wrapS),k.push(Z.wrapT),k.push(Z.wrapR||0),k.push(Z.magFilter),k.push(Z.minFilter),k.push(Z.anisotropy),k.push(Z.internalFormat),k.push(Z.format),k.push(Z.type),k.push(Z.generateMipmaps),k.push(Z.mipmapsAutoUpdate),k.push(Z.premultiplyAlpha),k.push(Z.flipY),k.push(Z.unpackAlignment),k.push(Z.colorSpace),k.join()}function F(Z,k){let le=n.get(Z);if(Z.isVideoTexture&&jt(Z),Z.isRenderTargetTexture===!1&&Z.isExternalTexture!==!0&&Z.version>0&&le.__version!==Z.version){let Me=Z.image;if(Me===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{G(le,Z,k);return}}else Z.isExternalTexture&&(le.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,le.__webglTexture,i.TEXTURE0+k)}function y(Z,k){let le=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&le.__version!==Z.version){G(le,Z,k);return}else Z.isExternalTexture&&(le.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,le.__webglTexture,i.TEXTURE0+k)}function P(Z,k){let le=n.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&le.__version!==Z.version){G(le,Z,k);return}t.bindTexture(i.TEXTURE_3D,le.__webglTexture,i.TEXTURE0+k)}function L(Z,k){let le=n.get(Z);if(Z.version>0&&le.__version!==Z.version){ee(le,Z,k);return}t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture,i.TEXTURE0+k)}let O={[Gn]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Lr]:i.MIRRORED_REPEAT},z={[Vt]:i.NEAREST,[eo]:i.NEAREST_MIPMAP_NEAREST,[Ia]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[ml]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},D={[qd]:i.NEVER,[Vh]:i.ALWAYS,[Yd]:i.LESS,[Gh]:i.LEQUAL,[Kd]:i.EQUAL,[kh]:i.GEQUAL,[Zd]:i.GREATER,[Jd]:i.NOTEQUAL};function v(Z,k){let le=k.magFilter,Me=k.minFilter;if(k.type===Cn&&k.format!==Li&&k.format!==Oi&&e.has("OES_texture_float_linear")===!1&&((le!==Vt||Me!==Vt&&Me!==eo)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),le=Vt,Me=Me!==Vt&&Me!==hn&&k.mipmaps.length>0?eo:Vt),i.texParameteri(Z,i.TEXTURE_WRAP_S,O[k.wrapS]),i.texParameteri(Z,i.TEXTURE_WRAP_T,O[k.wrapT]),(Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Z,i.TEXTURE_WRAP_R,O[k.wrapR]),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,z[le]),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,z[Me]),k.compareFunction&&(i.texParameteri(Z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Z,i.TEXTURE_COMPARE_FUNC,D[k.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===Vt||k.minFilter!==Ia&&k.minFilter!==Fi||k.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||n.get(k).__currentAnisotropy){let _e=e.get("EXT_texture_filter_anisotropic");i.texParameterf(Z,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,s.getMaxAnisotropy())),n.get(k).__currentAnisotropy=k.anisotropy}}}function C(Z,k){let le=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,k.addEventListener("dispose",Q),H(k));let Me=k.source,_e=d.get(Me);_e===void 0&&(_e={},d.set(Me,_e));let Ee=N(k);if(Ee!==Z.__cacheKey){_e[Ee]===void 0&&(_e[Ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,le=!0),_e[Ee].usedTimes++;let Ce=_e[Z.__cacheKey];Ce!==void 0&&(_e[Z.__cacheKey].usedTimes--,Ce.usedTimes===0&&ie(k)),Z.__cacheKey=Ee,Z.__webglTexture=_e[Ee].texture}return le}function S(Z,k,le){return Math.floor(Math.floor(Z/le)/k)}function b(Z,k,le,Me){let Ee=Z.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,k.width,k.height,le,Me,k.data);else{Ee.sort((Ge,se)=>Ge.start-se.start);let Ce=0;for(let Ge=1;Ge<Ee.length;Ge++){let se=Ee[Ce],pe=Ee[Ge],Se=se.start+se.count,we=S(pe.start,k.width,4),Le=S(se.start,k.width,4);pe.start<=Se+1&&we===Le&&S(pe.start+pe.count-1,k.width,4)===we?se.count=Math.max(se.count,pe.start+pe.count-se.start):(++Ce,Ee[Ce]=pe)}Ee.length=Ce+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),xe=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,k.width);for(let Ge=0,se=Ee.length;Ge<se;Ge++){let pe=Ee[Ge],Se=Math.floor(pe.start/4),we=Math.ceil(pe.count/4),Le=Se%k.width,Ne=Math.floor(Se/k.width),nt=we,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,Le,Ne,nt,Te,le,Me,k.data)}Z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function G(Z,k,le){let Me=i.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),k.isData3DTexture&&(Me=i.TEXTURE_3D);let _e=C(Z,k),Ee=k.source;t.bindTexture(Me,Z.__webglTexture,i.TEXTURE0+le);let Ce=n.get(Ee);if(Ee.version!==Ce.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+le),(typeof ImageBitmap<"u"&&k.image instanceof ImageBitmap)===!1){let Te=ut.getPrimaries(ut.workingColorSpace),lt=k.colorSpace===Si?null:ut.getPrimaries(k.colorSpace),Ye=k.colorSpace===Si||Te===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,k.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,k.unpackAlignment);let xe=M(k.image,!1,s.maxTextureSize);xe=tt(k,xe);let Re=r.convert(k.format,k.colorSpace),Ge=r.convert(k.type),se=T(k.internalFormat,Re,Ge,k.normalized,k.colorSpace,k.isVideoTexture);v(Me,k);let pe,Se=k.mipmaps,we=k.isVideoTexture!==!0,Le=Ce.__version===void 0||_e===!0,Ne=Ee.dataReady,nt=A(k,xe);if(k.isDepthTexture)se=x(k.format===Oi,k.type),Le&&(we?t.texStorage2D(i.TEXTURE_2D,1,se,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,se,xe.width,xe.height,0,Re,Ge,null));else if(k.isDataTexture)if(Se.length>0){we&&Le&&t.texStorage2D(i.TEXTURE_2D,nt,se,Se[0].width,Se[0].height);for(let Te=0,lt=Se.length;Te<lt;Te++)pe=Se[Te],we?Ne&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,pe.width,pe.height,Re,Ge,pe.data):t.texImage2D(i.TEXTURE_2D,Te,se,pe.width,pe.height,0,Re,Ge,pe.data);k.generateMipmaps=!1}else we?(Le&&t.texStorage2D(i.TEXTURE_2D,nt,se,xe.width,xe.height),Ne&&b(k,xe,Re,Ge)):t.texImage2D(i.TEXTURE_2D,0,se,xe.width,xe.height,0,Re,Ge,xe.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){we&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,se,Se[0].width,Se[0].height,xe.depth);for(let Te=0,lt=Se.length;Te<lt;Te++)if(pe=Se[Te],k.format!==ri)if(Re!==null)if(we){if(Ne)if(k.layerUpdates.size>0){let Ye=Qh(pe.width,pe.height,k.format,k.type);for(let De of k.layerUpdates){let pt=pe.data.subarray(De*Ye/pe.data.BYTES_PER_ELEMENT,(De+1)*Ye/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,De,pe.width,pe.height,1,Re,pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,pe.width,pe.height,xe.depth,Re,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,se,pe.width,pe.height,xe.depth,0,pe.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,pe.width,pe.height,xe.depth,Re,Ge,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,se,pe.width,pe.height,xe.depth,0,Re,Ge,pe.data);k.layerUpdates.size>0&&k.clearLayerUpdates()}else{we&&Le&&t.texStorage2D(i.TEXTURE_2D,nt,se,Se[0].width,Se[0].height);for(let Te=0,lt=Se.length;Te<lt;Te++)pe=Se[Te],k.format!==ri?Re!==null?we?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,pe.width,pe.height,Re,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,se,pe.width,pe.height,0,pe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Ne&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,pe.width,pe.height,Re,Ge,pe.data):t.texImage2D(i.TEXTURE_2D,Te,se,pe.width,pe.height,0,Re,Ge,pe.data)}else if(k.isDataArrayTexture)if(we){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,se,xe.width,xe.height,xe.depth),Ne)if(k.layerUpdates.size>0){let Te=Qh(xe.width,xe.height,k.format,k.type);for(let lt of k.layerUpdates){let Ye=xe.data.subarray(lt*Te/xe.data.BYTES_PER_ELEMENT,(lt+1)*Te/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,xe.width,xe.height,1,Re,Ge,Ye)}k.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Re,Ge,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,xe.width,xe.height,xe.depth,0,Re,Ge,xe.data);else if(k.isData3DTexture)we?(Le&&t.texStorage3D(i.TEXTURE_3D,nt,se,xe.width,xe.height,xe.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Re,Ge,xe.data)):t.texImage3D(i.TEXTURE_3D,0,se,xe.width,xe.height,xe.depth,0,Re,Ge,xe.data);else if(k.isFramebufferTexture){if(Le)if(we)t.texStorage2D(i.TEXTURE_2D,nt,se,xe.width,xe.height);else{let Te=xe.width,lt=xe.height;for(let Ye=0;Ye<nt;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,se,Te,lt,0,Re,Ge,null),Te>>=1,lt>>=1}}else if(k.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Te=i.canvas;if(Te.getAttribute("content")!=="drawable"&&Te.setAttribute("content","drawable"),xe.hasAttribute("drawable")||xe.setAttribute("drawable",""),xe.parentNode!==Te){Te.appendChild(xe),f.add(k),Te.onpaint=pt=>{let sn=pt.changedElements;for(let hi of f)sn.includes(hi.image)&&(hi.needsUpdate=!0)},Te.requestPaint();return}let lt;try{lt=Te.getElementImageDefaultSize(xe)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;Te.requestPaint();return}let Ye=Math.ceil(lt.width),De=Math.ceil(lt.height);if(Ye===0||De===0)return;(Le||Z.__width!==Ye||Z.__height!==De)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ye,De,0,i.RGBA,i.UNSIGNED_BYTE,null),Z.__width=Ye,Z.__height=De),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,xe,{width:Ye,height:De}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(we&&Le){let Te=rt(Se[0]);t.texStorage2D(i.TEXTURE_2D,nt,se,Te.width,Te.height)}for(let Te=0,lt=Se.length;Te<lt;Te++)pe=Se[Te],we?Ne&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Re,Ge,pe):t.texImage2D(i.TEXTURE_2D,Te,se,Re,Ge,pe);k.generateMipmaps=!1}else if(we){if(Le){let Te=rt(xe);t.texStorage2D(i.TEXTURE_2D,nt,se,Te.width,Te.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ge,xe)}else t.texImage2D(i.TEXTURE_2D,0,se,Re,Ge,xe);I(k)&&k.mipmapsAutoUpdate===!0&&R(Me),Ce.__version=Ee.version,k.onUpdate&&k.onUpdate(k)}Z.__version=k.version}function ee(Z,k,le){if(k.image.length!==6)return;let Me=C(Z,k),_e=k.source;t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+le);let Ee=n.get(_e);if(_e.version!==Ee.__version||Me===!0){t.activeTexture(i.TEXTURE0+le);let Ce=ut.getPrimaries(ut.workingColorSpace),me=k.colorSpace===Si?null:ut.getPrimaries(k.colorSpace),xe=k.colorSpace===Si||Ce===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,k.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,k.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Re=k.isCompressedTexture||k.image[0].isCompressedTexture,Ge=k.image[0]&&k.image[0].isDataTexture,se=[];for(let De=0;De<6;De++)!Re&&!Ge?se[De]=M(k.image[De],!0,s.maxCubemapSize):se[De]=Ge?k.image[De].image:k.image[De],se[De]=tt(k,se[De]);let pe=se[0],Se=r.convert(k.format,k.colorSpace),we=r.convert(k.type),Le=T(k.internalFormat,Se,we,k.normalized,k.colorSpace),Ne=k.isVideoTexture!==!0,nt=Ee.__version===void 0||Me===!0,Te=_e.dataReady,lt=A(k,pe);v(i.TEXTURE_CUBE_MAP,k);let Ye;if(k.isDepthTexture){if(Le=x(k.format===Oi,k.type),nt)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,pe.width,pe.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Le,pe.width,pe.height,0,Se,we,null)}else if(Re){Ne&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Le,pe.width,pe.height);for(let De=0;De<6;De++){Ye=se[De].mipmaps;for(let pt=0;pt<Ye.length;pt++){let sn=Ye[pt];k.format!==ri?Se!==null?Ne?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt,0,0,sn.width,sn.height,Se,sn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt,Le,sn.width,sn.height,0,sn.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt,0,0,sn.width,sn.height,Se,we,sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt,Le,sn.width,sn.height,0,Se,we,sn.data)}}}else{if(Ye=k.mipmaps,Ne&&nt){Ye.length>0&&lt++;let De=rt(se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Le,De.width,De.height)}for(let De=0;De<6;De++)if(Ge){Ne?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,se[De].width,se[De].height,Se,we,se[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Le,se[De].width,se[De].height,0,Se,we,se[De].data);for(let pt=0;pt<Ye.length;pt++){let hi=Ye[pt].image[De].image;Ne?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt+1,0,0,hi.width,hi.height,Se,we,hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt+1,Le,hi.width,hi.height,0,Se,we,hi.data)}}else{Ne?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Se,we,se[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Le,Se,we,se[De]);for(let pt=0;pt<Ye.length;pt++){let sn=Ye[pt];Ne?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt+1,0,0,Se,we,sn.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,pt+1,Le,Se,we,sn.image[De])}}}I(k)&&k.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),Ee.__version=_e.version,k.onUpdate&&k.onUpdate(k)}Z.__version=k.version}function j(Z,k,le,Me,_e,Ee){let Ce=r.convert(le.format,le.colorSpace),me=r.convert(le.type),xe=T(le.internalFormat,Ce,me,le.normalized,le.colorSpace),Re=n.get(k),Ge=n.get(le);if(Ge.__renderTarget=k,!Re.__hasExternalTextures){let se=Math.max(1,k.width>>Ee),pe=Math.max(1,k.height>>Ee);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Ee,xe,se,pe,k.depth,0,Ce,me,null):t.texImage2D(_e,Ee,xe,se,pe,0,Ce,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,Z),Ae(k)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,_e,Ge.__webglTexture,0,wt(k)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,_e,Ge.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(Z,k,le){if(i.bindRenderbuffer(i.RENDERBUFFER,Z),k.depthBuffer){let Me=k.depthTexture,_e=Me&&Me.isDepthTexture?Me.type:null,Ee=x(k.stencilBuffer,_e),Ce=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(k)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(k),Ee,k.width,k.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(k),Ee,k.width,k.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,Z)}else{let Me=k.textures;for(let _e=0;_e<Me.length;_e++){let Ee=Me[_e],Ce=r.convert(Ee.format,Ee.colorSpace),me=r.convert(Ee.type),xe=T(Ee.internalFormat,Ce,me,Ee.normalized,Ee.colorSpace);Ae(k)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(k),xe,k.width,k.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(k),xe,k.width,k.height):i.renderbufferStorage(i.RENDERBUFFER,xe,k.width,k.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(Z,k,le){let Me=k.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,Z),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(k.depthTexture);_e.__renderTarget=k;let Ee=Me?k.depthTexture.image[0]:k.depthTexture.image;(!_e.__webglTexture||Ee.width!==k.width||Ee.height!==k.height)&&(Ee.width=k.width,Ee.height=k.height,k.depthTexture.needsUpdate=!0),Me?L(k.depthTexture,0):F(k.depthTexture,0);let Ce=_e.__webglTexture,me=wt(k),xe=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+le:i.TEXTURE_2D,Re=k.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(k.depthTexture.format===Li)Ae(k)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,xe,Ce,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Re,xe,Ce,0);else if(k.depthTexture.format===Oi)Ae(k)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,xe,Ce,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Re,xe,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(Z){let k=n.get(Z),le=Z.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==Z.depthTexture){let Me=Z.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),Me){let _e=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,Me.removeEventListener("dispose",_e)};Me.addEventListener("dispose",_e),k.__depthDisposeCallback=_e}k.__boundDepthTexture=Me}if(Z.depthTexture&&!k.__autoAllocateDepthBuffer)if(le)for(let Me=0;Me<6;Me++)fe(k.__webglFramebuffer[Me],Z,Me);else Z.texture.mipmaps.length>0?fe(k.__webglFramebuffer[0],Z,0):fe(k.__webglFramebuffer,Z,0);else if(le){k.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer[Me]),k.__webglDepthbuffer[Me]===void 0)k.__webglDepthbuffer[Me]=i.createRenderbuffer(),ce(k.__webglDepthbuffer[Me],Z,!1);else{let _e=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=k.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Ee)}}else if(Z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=i.createRenderbuffer(),ce(k.__webglDepthbuffer,Z,!1);else{let _e=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=k.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(Z,k,le){let Me=n.get(Z);k!==void 0&&j(Me.__webglFramebuffer,Z,Z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),le!==void 0&&ve(Z)}function We(Z){let k=Z.texture,le=n.get(Z),Me=n.get(k);Z.addEventListener("dispose",ne),H(Z);let _e=Z.textures,Ee=Z.isWebGLCubeRenderTarget===!0,Ce=_e.length>1;if(Ce||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=k.version,o.memory.textures++),Ee){le.__webglFramebuffer=[];for(let me=0;me<6;me++)if(k.mipmaps.length>0){le.__webglFramebuffer[me]=[];for(let xe=0;xe<k.mipmaps.length;xe++)le.__webglFramebuffer[me][xe]=i.createFramebuffer()}else le.__webglFramebuffer[me]=i.createFramebuffer()}else{if(k.mipmaps.length>0){le.__webglFramebuffer=[];for(let me=0;me<k.mipmaps.length;me++)le.__webglFramebuffer[me]=i.createFramebuffer()}else le.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let me=0,xe=_e.length;me<xe;me++){let Re=n.get(_e[me]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(Z.samples>0&&Ae(Z)===!1){le.__webglMultisampledFramebuffer=i.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let me=0;me<_e.length;me++){let xe=_e[me];le.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,le.__webglColorRenderbuffer[me]);let Re=r.convert(xe.format,xe.colorSpace),Ge=r.convert(xe.type),se=T(xe.internalFormat,Re,Ge,xe.normalized,xe.colorSpace,Z.isXRRenderTarget===!0),pe=wt(Z);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,se,Z.width,Z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,le.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),Z.depthBuffer&&(le.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(le.__webglDepthRenderbuffer,Z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),v(i.TEXTURE_CUBE_MAP,k);for(let me=0;me<6;me++)if(k.mipmaps.length>0)for(let xe=0;xe<k.mipmaps.length;xe++)j(le.__webglFramebuffer[me][xe],Z,k,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe);else j(le.__webglFramebuffer[me],Z,k,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);I(k)?R(i.TEXTURE_CUBE_MAP):k.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,k.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let me=0,xe=_e.length;me<xe;me++){let Re=_e[me],Ge=n.get(Re),se=i.TEXTURE_2D;(Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(se=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,Ge.__webglTexture),v(se,Re),j(le.__webglFramebuffer,Z,Re,i.COLOR_ATTACHMENT0+me,se,0),I(Re)&&R(se)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(me=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Me.__webglTexture),v(me,k),k.mipmaps.length>0)for(let xe=0;xe<k.mipmaps.length;xe++)j(le.__webglFramebuffer[xe],Z,k,i.COLOR_ATTACHMENT0,me,xe);else j(le.__webglFramebuffer,Z,k,i.COLOR_ATTACHMENT0,me,0);I(k)?R(me):k.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,k.mipmaps.length-1),t.unbindTexture()}Z.depthBuffer&&ve(Z)}function re(Z){let k=Z.textures;for(let le=0,Me=k.length;le<Me;le++){let _e=k[le];if(I(_e)&&_e.mipmapsAutoUpdate===!0){let Ee=w(Z),Ce=n.get(_e).__webglTexture;t.bindTexture(Ee,Ce),R(Ee),t.unbindTexture()}}}let Gt=[];function ct(Z){if(Z.samples>0){if(Ae(Z)===!1){let k=Z.textures,le=Z.width,Me=Z.height,_e=i.COLOR_BUFFER_BIT,Ee=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(Z),me=k.length>1;if(me)for(let Re=0;Re<k.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),Z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Re=0;Re<k.length;Re++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let Ge=n.get(k[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,le,Me,0,0,le,Me,_e,i.NEAREST),c===!0&&(Gt.length=0,Gt.push(i.COLOR_ATTACHMENT0+Re),Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&Gt.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Re=0;Re<k.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);let Ge=n.get(k[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&c){let k=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[k])}}}function wt(Z){return Math.min(s.maxSamples,Z.samples)}function Ae(Z){let k=n.get(Z);return Z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function jt(Z){let k=o.render.frame;u.get(Z)!==k&&(u.set(Z,k),Z.update())}function tt(Z,k){let le=Z.colorSpace,Me=Z.format,_e=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||le!==Fn&&le!==Si&&(ut.getTransfer(le)===Nt?(Me!==ri||_e!==Xn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",le)),k}function rt(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(l.width=Z.naturalWidth||Z.width,l.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(l.width=Z.displayWidth,l.height=Z.displayHeight):(l.width=Z.width,l.height=Z.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=q,this.getTextureUnits=E,this.setTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=y,this.setTexture3D=P,this.setTextureCube=L,this.rebindTextures=ye,this.setupRenderTarget=We,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Ae,this.dispose=Y}function cM(i,e){function t(n,s=Si){let r,o=ut.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===to)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===Oh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===ri)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===La||n===Na||n===Da||n===Ua)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===bl||n===wl||n===Al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Fa||n===Ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===Rl)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fa)return r.COMPRESSED_RG11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Gl||n===kl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yl||n===Kl||n===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yl)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===$l||n===Oa||n===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var lM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uM=`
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

}`,c0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:lM,fragmentShader:uM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Ut(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},l0=class extends _i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new c0,g={},M=t.getContextAttributes(),I=null,R=null,w=[],T=[],x=new ge,A=null,H=null,B=new un;B.viewport=new Pt;let Q=new un;Q.viewport=new Pt;let ne=[B,Q],$=new fl,K=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let F=w[N];return F===void 0&&(F=new Br,w[N]=F),F.getTargetRaySpace()},this.getControllerGrip=function(N){let F=w[N];return F===void 0&&(F=new Br,w[N]=F),F.getGripSpace()},this.getHand=function(N){let F=w[N];return F===void 0&&(F=new Br,w[N]=F),F.getHandSpace()};function te(N){let F=T.indexOf(N.inputSource);if(F===-1)return;let y=w[F];y!==void 0&&(y.update(N.inputSource,N.frame,l||o),y.dispatchEvent({type:N.type,data:N.inputSource}))}function ie(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",ae);for(let N=0;N<w.length;N++){let F=T[N];F!==null&&(T[N]=null,w[N].disconnect(F))}K=null,Y=null,m.reset();for(let N in g)delete g[N];if(e.setRenderTarget(I),d=null,h=null,f=null,s=null,R=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),H!==null){let N=H.camera;N.fov=H.fov,N.zoom=H.zoom,N.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let y=null,P=null,L=null;M.depth&&(L=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,y=M.stencil?Oi:Li,P=M.stencil?rr:Mi);let O={colorFormat:t.RGBA8,depthFormat:L,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(O),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),R=new nn(h.textureWidth,h.textureHeight,{format:ri,type:Xn,depthTexture:new Qi(h.textureWidth,h.textureHeight,P,void 0,void 0,void 0,void 0,void 0,void 0,y),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let y={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,y),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),R=new nn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),X.setContext(s),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(N){for(let F=0;F<N.removed.length;F++){let y=N.removed[F],P=T.indexOf(y);P>=0&&(T[P]=null,w[P].disconnect(y))}for(let F=0;F<N.added.length;F++){let y=N.added[F],P=T.indexOf(y);if(P===-1){for(let O=0;O<w.length;O++)if(O>=T.length){T.push(y),P=O;break}else if(T[O]===null){T[O]=y,P=O;break}if(P===-1)break}let L=w[P];L&&L.connect(y)}}function W(N,F){F===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(F.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let F=N.near,y=N.far;m.texture!==null&&(m.depthNear>0&&(F=m.depthNear),m.depthFar>0&&(y=m.depthFar)),$.near=Q.near=B.near=F,$.far=Q.far=B.far=y,(K!==$.near||Y!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),K=$.near,Y=$.far),$.layers.mask=N.layers.mask|6,B.layers.mask=$.layers.mask&-5,Q.layers.mask=$.layers.mask&-3;let P=N.parent,L=$.cameras;W($,P);for(let O=0;O<L.length;O++)W(L[O],P);$.projectionMatrix.copy(B.projectionMatrix),$.projectionMatrixInverse.copy(B.projectionMatrixInverse),H===null&&N.isPerspectiveCamera&&(H={camera:N,fov:N.fov,zoom:N.zoom}),q(N,$,P)};function q(N,F,y){y===null?N.matrix.copy(F.matrixWorld):(N.matrix.copy(y.matrixWorld),N.matrix.invert(),N.matrix.multiply(F.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(F.projectionMatrix),N.projectionMatrixInverse.copy(F.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Xs*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(N){c=N,h!==null&&(h.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh($)},this.getCameraTexture=function(N){return g[N]};let E=null;function U(N,F){if(u=F.getViewerPose(l||o),p=F,u!==null){let y=u.views;d!==null&&(e.setRenderTargetFramebuffer(R,d.framebuffer),e.setRenderTarget(R));let P=!1;y.length!==$.cameras.length&&($.cameras.length=0,P=!0);for(let D=0;D<y.length;D++){let v=y[D],C=null;if(d!==null)C=d.getViewport(v);else{let b=f.getViewSubImage(h,v);C=b.viewport,D===0&&(e.setRenderTargetTextures(R,b.colorTexture,b.depthStencilTexture),e.setRenderTarget(R))}let S=ne[D];S===void 0&&(S=new un,S.layers.enable(D),S.viewport=new Pt,ne[D]=S),S.matrix.fromArray(v.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.projectionMatrix.fromArray(v.projectionMatrix),S.projectionMatrixInverse.copy(S.projectionMatrix).invert(),S.viewport.set(C.x,C.y,C.width,C.height),D===0&&($.matrix.copy(S.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),P===!0&&$.cameras.push(S)}let L=s.enabledFeatures;if(L&&L.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let D=f.getDepthInformation(y[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(L&&L.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let D=0;D<y.length;D++){let v=y[D].camera;if(v){let C=g[v];C||(C=new sa,g[v]=C);let S=f.getCameraImage(v);C.sourceTexture=S}}}}for(let y=0;y<w.length;y++){let P=T[y],L=w[y];P!==null&&L!==void 0&&L.update(P,F,l||o)}E&&E(N,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),p=null}let X=new Pp;X.setAnimationLoop(U),this.setAnimationLoop=function(N){E=N},this.dispose=function(){}}},hM=new $e,Gp=new st;Gp.set(-1,0,0,0,1,0,0,0,1);function fM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Zh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,I,R){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,R)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,M,I):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),I=M.envMap,R=M.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(hM.makeRotationFromEuler(R)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,M,I){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=I*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dM(i,e,t,n){let s={},r={};function o(M,I){let R=I.program;n.uniformBlockBinding(M,R,s[M.id])}function a(M,I){let R=s[M.id];R===void 0&&(p(M),R=c(M),s[M.id]=R,M.addEventListener("dispose",m));let w=I.program;n.updateUBOMapping(M,w);let T=e.render.frame;r[M.id]!==T&&(l(M),r[M.id]=T)}function c(M){let I=i.createBuffer(),R=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function l(M){let I=s[M.id],R=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let T=0,x=R.length;T<x;T++){let A=R[T];if(Array.isArray(A))for(let H=0,B=A.length;H<B;H++)u(A[H],T,H,w);else u(A,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,I,R,w){if(h(M,I,R,w)===!0){let T=M.__offset,x=M.value;if(Array.isArray(x)){let A=0;for(let H=0;H<x.length;H++){let B=x[H],Q=_(B,!0);f(B,M.__data,A),A+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}function f(M,I,R){typeof M=="number"||typeof M=="boolean"?I[R]=M:M.isMatrix3?(I[R]=M.elements[0],I[R+1]=M.elements[1],I[R+2]=M.elements[2],I[R+3]=0,I[R+4]=M.elements[3],I[R+5]=M.elements[4],I[R+6]=M.elements[5],I[R+7]=0,I[R+8]=M.elements[6],I[R+9]=M.elements[7],I[R+10]=M.elements[8],I[R+11]=0):ArrayBuffer.isView(M)?I.set(M.subarray(0,I.length-R),R):M.toArray(I,R)}function h(M,I,R,w){let T=M.value,x=I+"_"+R;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);let A=w[x],H=!1;for(let B=0;B<T.length;B++)d(T[B],A,B)===!0&&(H=!0);return H}return d(T,w,x)}function d(M,I,R){if(I[R]===void 0)return typeof M=="number"||typeof M=="boolean"?I[R]=M:ArrayBuffer.isView(M)?I[R]=M.slice():I[R]=M.clone(),!0;{let w=I[R];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return I[R]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function p(M){let I=M.uniforms,R=0,w=16;for(let x=0,A=I.length;x<A;x++){let H=Array.isArray(I[x])?I[x]:[I[x]];for(let B=0,Q=H.length;B<Q;B++){let ne=H[B],$=Array.isArray(ne.value)?ne.value:[ne.value],K=Array.isArray(I[x])||Array.isArray(ne.value),Y=R;for(let ie=0,ae=$.length;ie<ae;ie++){let W=$[ie],q=_(W,K),E=R%w,U=E%q.boundary,X=E+U;R+=U,X!==0&&w-X<q.storage&&(R+=w-X),ie===0&&(Y=R),R+=q.storage}let te=ne.type==="int"?Int32Array:ne.type==="uint"?Uint32Array:Float32Array;ne.__data=new te((R-Y)/Float32Array.BYTES_PER_ELEMENT),ne.__offset=Y}}let T=R%w;return T>0&&(R+=w-T),M.__size=R,M.__cache={},this}function _(M,I){let R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=16,R.storage=48):M.isMatrix4?(R.boundary=16,R.storage=64):M.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(R.boundary=16,R.storage=M.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",M),I===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function m(M){let I=M.target;I.removeEventListener("dispose",m),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:g}}var pM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function mM(){return Bi===null&&(Bi=new Vr(pM,16,16,Ts,dn),Bi.name="DFG_LUT",Bi.minFilter=hn,Bi.magFilter=hn,Bi.wrapS=ti,Bi.wrapT=ti,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var cu=class{constructor(e={}){let{canvas:t=$d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Xn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([Sl,Ml,vl]),g=new Set([Xn,Mi,to,rr,xl,_l]),M=new Uint32Array(4),I=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,x=[],A=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,Q=!1,ne=null,$=null,K=null,Y=null;this._outputColorSpace=Ct;let te=0,ie=0,ae=null,W=-1,q=null,E=new Pt,U=new Pt,X=null,N=new Be(0),F=0,y=t.width,P=t.height,L=1,O=null,z=null,D=new Pt(0,0,y,P),v=new Pt(0,0,y,P),C=!1,S=new ys,b=new Jc,G=!1,ee=!1,j=new $e,ce=new J,fe=new Pt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function We(){return ae===null?L:1}let re=n;function Gt(V,oe){return t.getContext(V,oe)}let ct,wt,Ae,jt,tt,rt,Z,k,le,Me,_e,Ee,Ce,me,xe,Re,Ge,se,pe,Se,we,Le,Ne;try{let V={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",De,!1),re===null){let oe="webgl2";if(re=Gt(oe,V),re===null)throw Gt(oe)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(V){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",De,!1),je("WebGLRenderer: "+V.message),V}function nt(){ct=new Ay(re),ct.init(),we=new cM(re,ct),wt=new my(re,ct,e,we),Ae=new oM(re,ct),wt.reversedDepthBuffer&&h&&Ae.buffers.depth.setReversed(!0),$=re.createFramebuffer(),K=re.createFramebuffer(),Y=re.createFramebuffer(),jt=new Cy(re),tt=new qv,rt=new aM(re,ct,Ae,tt,wt,we,jt),Z=new wy(B),k=new R1(re),Le=new dy(re,k),le=new Ey(re,k,jt,Le),Me=new Iy(re,le,k,Le,jt),se=new Py(re,wt,rt),xe=new gy(tt),_e=new Xv(B,Z,ct,wt,Le,xe),Ee=new fM(B,tt),Ce=new Kv,me=new eM(ct),Ge=new fy(B,Z,Ae,Me,p,c),Re=new rM(B,Me,wt),Ne=new dM(re,jt,wt,Ae),pe=new py(re,ct,jt),Se=new Ry(re,ct,jt),jt.programs=_e.programs,B.capabilities=wt,B.extensions=ct,B.properties=tt,B.renderLists=Ce,B.shadowMap=Re,B.state=Ae,B.info=jt}_!==Xn&&(H=new Ny(_,t.width,t.height,a,s,r));let Te=new l0(B,re);this.xr=Te,this.getContext=function(){return re},this.getContextAttributes=function(){return re.getContextAttributes()},this.forceContextLoss=function(){let V=ct.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=ct.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(V){V===void 0||V===L||(L=V,this.setSize(y,P,!1))},this.getSize=function(V){return V.set(y,P)},this.setSize=function(V,oe,de=!0){if(Te.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}y=V,P=oe,t.width=Math.floor(V*L),t.height=Math.floor(oe*L),de===!0&&(t.style.width=V+"px",t.style.height=oe+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,V,oe)},this.getDrawingBufferSize=function(V){return V.set(y*L,P*L).floor()},this.setDrawingBufferSize=function(V,oe,de){y=V,P=oe,L=de,t.width=Math.floor(V*de),t.height=Math.floor(oe*de),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,V,oe)},this.setEffects=function(V){if(_===Xn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(V){for(let oe=0;oe<V.length;oe++)if(V[oe].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(V||[])},this.getCurrentViewport=function(V){return V.copy(E)},this.getViewport=function(V){return V.copy(D)},this.setViewport=function(V,oe,de,ue){V.isVector4?D.set(V.x,V.y,V.z,V.w):D.set(V,oe,de,ue),Ae.viewport(E.copy(D).multiplyScalar(We()).round())},this.getScissor=function(V){return V.copy(v)},this.setScissor=function(V,oe,de,ue){V.isVector4?v.set(V.x,V.y,V.z,V.w):v.set(V,oe,de,ue),Ae.scissor(U.copy(v).multiplyScalar(We()).round())},this.getScissorTest=function(){return C},this.setScissorTest=function(V){Ae.setScissorTest(C=V)},this.setOpaqueSort=function(V){O=V},this.setTransparentSort=function(V){z=V},this.getClearColor=function(V){return V.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(V=!0,oe=!0,de=!0){let ue=0;if(V){let he=!1;if(ae!==null){let Pe=ae.texture.format;he=m.has(Pe)}if(he){let Pe=ae.texture.type,ke=g.has(Pe),Ie=Ge.getClearColor(),Fe=Ge.getClearAlpha(),Je=Ie.r,it=Ie.g,St=Ie.b;ke?(M[0]=Je,M[1]=it,M[2]=St,M[3]=Fe,re.clearBufferuiv(re.COLOR,0,M)):(I[0]=Je,I[1]=it,I[2]=St,I[3]=Fe,re.clearBufferiv(re.COLOR,0,I))}else ue|=re.COLOR_BUFFER_BIT}oe&&(ue|=re.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(ue|=re.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue!==0&&re.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(V){V.setRenderer(this),ne=V},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",De,!1),H!==null&&H.dispose(),Ge.dispose(),Ce.dispose(),me.dispose(),rt.dispose(),tt.dispose(),Z.dispose(),Me.dispose(),le.dispose(),Le.dispose(),Ne.dispose(),_e.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",af),Te.removeEventListener("sessionend",cf),Ns.stop()};function lt(V){V.preventDefault(),Ko("WebGLRenderer: Context Lost."),Q=!0}function Ye(){Ko("WebGLRenderer: Context Restored."),Q=!1;let V=jt.autoReset,oe=Re.enabled,de=Re.autoUpdate,ue=Re.needsUpdate,he=Re.type;nt(),jt.autoReset=V,Re.enabled=oe,Re.autoUpdate=de,Re.needsUpdate=ue,Re.type=he}function De(V){je("WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function pt(V){let oe=V.target;oe.removeEventListener("dispose",pt),sn(oe)}function sn(V){hi(V),tt.remove(V)}function hi(V){let oe=tt.get(V).programs;oe!==void 0&&(oe.forEach(function(de){_e.releaseProgram(de)}),(V.isShaderMaterial||V.isNodeMaterial)&&_e.releaseShaderCache(V))}this.renderBufferDirect=function(V,oe,de,ue,he,Pe){oe===null&&(oe=ve);let ke=he.isMesh&&he.matrixWorld.determinantAffine()<0,Ie=qm(V,oe,de,ue,he);Ae.setMaterial(ue,ke);let Fe=de.index,Je=1;if(ue.wireframe===!0){if(Fe=le.getWireframeAttribute(de),Fe===void 0)return;Je=2}let it=de.drawRange,St=de.attributes.position,Xe=it.start*Je,_t=(it.start+it.count)*Je;Pe!==null&&(Xe=Math.max(Xe,Pe.start*Je),_t=Math.min(_t,(Pe.start+Pe.count)*Je)),Fe!==null?(Xe=Math.max(Xe,0),_t=Math.min(_t,Fe.count)):St!=null&&(Xe=Math.max(Xe,0),_t=Math.min(_t,St.count));let en=_t-Xe;if(en<0||en===1/0)return;Le.setup(he,ue,Ie,de,Fe);let kt,zt=pe;if(Fe!==null&&(kt=k.get(Fe),zt=Se,zt.setIndex(kt)),he.isMesh)ue.wireframe===!0?(Ae.setLineWidth(ue.wireframeLinewidth*We()),zt.setMode(re.LINES)):zt.setMode(re.TRIANGLES);else if(he.isLine){let bn=ue.linewidth;bn===void 0&&(bn=1),Ae.setLineWidth(bn*We()),he.isLineSegments?zt.setMode(re.LINES):he.isLineLoop?zt.setMode(re.LINE_LOOP):zt.setMode(re.LINE_STRIP)}else he.isPoints?zt.setMode(re.POINTS):he.isSprite&&zt.setMode(re.TRIANGLES);if(he.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))zt.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let bn=he._multiDrawStarts,Ve=he._multiDrawCounts,Dn=he._multiDrawCount,Dt=Fe?k.get(Fe).bytesPerElement:1,Ds=tt.get(ue).currentProgram.getUniforms();for(let wn=0;wn<Dn;wn++)Ds.setValue(re,"_gl_DrawID",wn),zt.render(bn[wn]/Dt,Ve[wn])}else if(he.isInstancedMesh)zt.renderInstances(Xe,en,he.count);else if(de.isInstancedBufferGeometry){let bn=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Ve=Math.min(de.instanceCount,bn);zt.renderInstances(Xe,en,Ve)}else zt.render(Xe,en)};function of(V,oe,de,ue){ne!==null&&V.isNodeMaterial&&ne.setObject(ue,V),G===!0&&xe.setState(V,de,!1),V.transparent===!0&&V.side===ft&&V.forceSinglePass===!1?(V.side=vn,V.needsUpdate=!0,Eo(V,oe,ue),V.side=Wn,V.needsUpdate=!0,Eo(V,oe,ue),V.side=ft):Eo(V,oe,ue)}this.compile=function(V,oe,de=null){de===null&&(de=V),ne!==null&&ne.renderStart(V,oe,de),T=me.get(de),T.init(oe),A.push(T),de.traverseVisible(function(he){he.isLight&&he.layers.test(oe.layers)&&(T.pushLight(he),he.castShadow&&T.pushShadow(he))}),V!==de&&V.traverseVisible(function(he){he.isLight&&he.layers.test(oe.layers)&&(T.pushLight(he),he.castShadow&&T.pushShadow(he))}),T.setupLights(),ne!==null&&ne.updateLights(T.state.lightsArray),ee=this.localClippingEnabled,G=xe.init(this.clippingPlanes,ee),G===!0&&xe.setGlobalState(this.clippingPlanes,oe),ne!==null&&Re.render(T.state.shadowsArray,de,oe);let ue=new Set;return V.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let Pe=he.material;if(Pe)if(Array.isArray(Pe))for(let ke=0;ke<Pe.length;ke++){let Ie=Pe[ke];of(Ie,de,oe,he),ue.add(Ie)}else of(Pe,de,oe,he),ue.add(Pe)}),T=A.pop(),ne!==null&&ne.renderEnd(),ue},this.compileAsync=function(V,oe,de=null){let ue=this.compile(V,oe,de);return new Promise(he=>{function Pe(){if(ue.forEach(function(ke){let Fe=tt.get(ke).currentProgram;(Fe===void 0||Fe.isReady())&&ue.delete(ke)}),ue.size===0){he(V);return}setTimeout(Pe,10)}ct.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Uu=null;function Wm(V){Uu&&Uu(V)}function af(){Ns.stop()}function cf(){Ns.start()}let Ns=new Pp;Ns.setAnimationLoop(Wm),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(V){Uu=V,Te.setAnimationLoop(V),V===null?Ns.stop():Ns.start()},Te.addEventListener("sessionstart",af),Te.addEventListener("sessionend",cf),this.render=function(V,oe){if(oe!==void 0&&oe.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;ne!==null&&ne.renderStart(V,oe);let de=Te.enabled===!0&&Te.isPresenting===!0,ue=H!==null&&(ae===null||de)&&H.begin(B,ae);if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(oe),oe=Te.getCamera()),V.isScene===!0&&V.onBeforeRender(B,V,oe,ae),T=me.get(V,A.length),T.init(oe),T.state.textureUnits=rt.getTextureUnits(),A.push(T),j.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),oe.isArrayCamera?b.setFromArrayCamera(oe):S.setFromProjectionMatrix(j,ni,oe.reversedDepth),ee=this.localClippingEnabled,G=xe.init(this.clippingPlanes,ee),w=Ce.get(V,x.length),w.init(),x.push(w),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let ke=B.xr.getDepthSensingMesh();ke!==null&&Fu(ke,oe,-1/0,B.sortObjects)}Fu(V,oe,0,B.sortObjects),w.finish(),ne!==null&&ne.updateLights(T.state.lightsArray),B.sortObjects===!0&&w.sort(O,z),ye=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,ye&&Ge.addToRenderList(w,V),this.info.autoReset===!0&&this.info.reset(),G===!0&&xe.beginShadows();let he=T.state.shadowsArray;if(Re.render(he,V,oe),G===!0&&xe.endShadows(),(ue&&H.hasRenderPass())===!1){let ke=w.opaque,Ie=w.transmissive;if(T.setupLights(),oe.isArrayCamera){let Fe=oe.cameras;if(Ie.length>0)for(let Je=0,it=Fe.length;Je<it;Je++){let St=Fe[Je];uf(ke,Ie,V,St)}ye&&Ge.render(V);for(let Je=0,it=Fe.length;Je<it;Je++){let St=Fe[Je];lf(w,V,St,St.viewport)}}else Ie.length>0&&uf(ke,Ie,V,oe),ye&&Ge.render(V),lf(w,V,oe)}ae!==null&&ie===0&&(rt.updateMultisampleRenderTarget(ae),rt.updateRenderTargetMipmap(ae)),ue&&H.end(B),V.isScene===!0&&V.onAfterRender(B,V,oe),Le.resetDefaultState(),W=-1,q=null,A.pop(),A.length>0?(T=A[A.length-1],rt.setTextureUnits(T.state.textureUnits),G===!0&&xe.setGlobalState(B.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,ne!==null&&ne.renderEnd()};function Fu(V,oe,de,ue){if(V.visible===!1)return;if(V.layers.test(oe.layers)){if(V.isGroup)de=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(oe);else if(V.isLight)T.pushLight(V),V.castShadow&&T.pushShadow(V);else if(V.isSprite){let ke=oe.isArrayCamera?b:S;if(!V.frustumCulled||V.intersectsFrustum(ke)){ue&&fe.setFromMatrixPosition(V.matrixWorld).applyMatrix4(j);let Ie=Me.update(V),Fe=V.material;Fe.visible&&w.push(V,Ie,Fe,de,fe.z,null,oe)}}else if(V.isMesh||V.isLine||V.isPoints){let ke=oe.isArrayCamera?b:S;if(!V.frustumCulled||V.intersectsFrustum(ke)){let Ie=Me.update(V),Fe=V.material;if(ue&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),fe.copy(V.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),fe.copy(Ie.boundingSphere.center)),fe.applyMatrix4(V.matrixWorld).applyMatrix4(j)),Array.isArray(Fe)){let Je=Ie.groups;for(let it=0,St=Je.length;it<St;it++){let Xe=Je[it],_t=Fe[Xe.materialIndex];_t&&_t.visible&&w.push(V,Ie,_t,de,fe.z,Xe,oe)}}else Fe.visible&&w.push(V,Ie,Fe,de,fe.z,null,oe)}}}let Pe=V.children;for(let ke=0,Ie=Pe.length;ke<Ie;ke++)Fu(Pe[ke],oe,de,ue)}function lf(V,oe,de,ue){let{opaque:he,transmissive:Pe,transparent:ke}=V;T.setupLightsView(de),G===!0&&xe.setGlobalState(B.clippingPlanes,de),ue&&Ae.viewport(E.copy(ue)),he.length>0&&tc(he,oe,de),Pe.length>0&&tc(Pe,oe,de),ke.length>0&&tc(ke,oe,de),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function uf(V,oe,de,ue){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ue.id]===void 0){let Xe=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ue.id]=new nn(1,1,{generateMipmaps:!0,type:Xe?dn:Xn,minFilter:Fi,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Pe=T.state.transmissionRenderTarget[ue.id],ke=ue.viewport||E;Pe.setSize(ke.z*B.transmissionResolutionScale,ke.w*B.transmissionResolutionScale);let Ie=B.getRenderTarget(),Fe=B.getActiveCubeFace(),Je=B.getActiveMipmapLevel();B.setRenderTarget(Pe),B.getClearColor(N),F=B.getClearAlpha(),F<1&&B.setClearColor(16777215,.5),B.clear(),ye&&Ge.render(de);let it=B.toneMapping;B.toneMapping=Ui;let St=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),T.setupLightsView(ue),G===!0&&xe.setGlobalState(B.clippingPlanes,ue),tc(V,de,ue),rt.updateMultisampleRenderTarget(Pe),rt.updateRenderTargetMipmap(Pe),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let _t=0,en=oe.length;_t<en;_t++){let kt=oe[_t],{object:zt,geometry:bn,material:Ve,group:Dn}=kt;if(Ve.side===ft&&zt.layers.test(ue.layers)){let Dt=Ve.side;Ve.side=vn,Ve.needsUpdate=!0,hf(zt,de,ue,bn,Ve,Dn),Ve.side=Dt,Ve.needsUpdate=!0,Xe=!0}}Xe===!0&&(rt.updateMultisampleRenderTarget(Pe),rt.updateRenderTargetMipmap(Pe))}B.setRenderTarget(Ie,Fe,Je),B.setClearColor(N,F),St!==void 0&&(ue.viewport=St),B.toneMapping=it}function tc(V,oe,de){let ue=oe.isScene===!0?oe.overrideMaterial:null;for(let he=0,Pe=V.length;he<Pe;he++){let ke=V[he],{object:Ie,geometry:Fe,group:Je}=ke,it=ke.material;it.allowOverride===!0&&ue!==null&&(it=ue),Ie.layers.test(de.layers)&&hf(Ie,oe,de,Fe,it,Je)}}function hf(V,oe,de,ue,he,Pe){ne!==null&&he.isNodeMaterial&&ne.setObject(V,he),V.onBeforeRender(B,oe,de,ue,he,Pe),V.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),he.onBeforeRender(B,oe,de,ue,V,Pe),he.transparent===!0&&he.side===ft&&he.forceSinglePass===!1?(he.side=vn,he.needsUpdate=!0,B.renderBufferDirect(de,oe,ue,he,V,Pe),he.side=Wn,he.needsUpdate=!0,B.renderBufferDirect(de,oe,ue,he,V,Pe),he.side=ft):B.renderBufferDirect(de,oe,ue,he,V,Pe),V.onAfterRender(B,oe,de,ue,he,Pe)}function ff(V){let oe=0;for(let de of V)de.texture!==null&&oe++;return oe}function Eo(V,oe,de){oe.isScene!==!0&&(oe=ve);let ue=tt.get(V),he=T.state.lights,Pe=T.state.shadowsArray,ke=he.state.version,Ie=_e.getParameters(V,he.state,Pe,oe,de,T.state.lightProbeGridArray),Fe=_e.getProgramCacheKey(Ie),Je=ue.programs;ue.environment=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?oe.environment:null,ue.fog=oe.fog;let it=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap;ue.envMap=Z.get(V.envMap||ue.environment,it),ue.envMapRotation=ue.environment!==null&&V.envMap===null?oe.environmentRotation:V.envMapRotation,Je===void 0&&(V.addEventListener("dispose",pt),Je=new Map,ue.programs=Je,ue.programVariants=new Map);let St=Je.get(Fe);if(St!==void 0){if(ue.currentProgram===St&&ue.lightsStateVersion===ke)return pf(V,Ie),St}else Ie.uniforms=_e.getUniforms(V),ne!==null&&V.isNodeMaterial&&ne.build(V,de,Ie),V.onBeforeCompile(Ie,B),St=_e.acquireProgram(Ie,Fe),Je.set(Fe,St),ue.uniforms=Ie.uniforms;let Xe=ue.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(Xe.clippingPlanes=xe.uniform),pf(V,Ie),ue.needsLights=Km(V),ue.lightsStateVersion=ke,ue.needsLights&&(Xe.ambientLightColor.value=he.state.ambient,Xe.sunLights.value=he.state.sun,Xe.sunLightShadows.value=he.state.sunShadow,Xe.directionalLights.value=he.state.directional,Xe.directionalLightShadows.value=he.state.directionalShadow,Xe.spotLights.value=he.state.spot,Xe.spotLightShadows.value=he.state.spotShadow,Xe.rectAreaLights.value=he.state.rectArea,Xe.ltc_1.value=he.state.rectAreaLTC1,Xe.ltc_2.value=he.state.rectAreaLTC2,Xe.pointLights.value=he.state.point,Xe.pointLightShadows.value=he.state.pointShadow,Xe.hemisphereLights.value=he.state.hemi,Xe.sunShadowMatrix.value=he.state.sunShadowMatrix,Xe.sunShadowCascade.value=he.state.sunShadowCascade,Xe.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Xe.spotLightMatrix.value=he.state.spotLightMatrix,Xe.spotLightMap.value=he.state.spotLightMap,Xe.pointShadowMatrix.value=he.state.pointShadowMatrix),ue.numLightProbeGrids=ff(T.state.lightProbeGridArray),ue.currentProgram=St,ue.uniformsList=null,St}function Xm(V,oe,de,ue,he){let Pe=tt.get(V),ke=Pe.currentProgram.id+","+ue+","+he,Ie=Pe.programVariants.get(ke);return Ie===void 0?(Ie=Eo(V,oe,de),Pe.programVariants.set(ke,Ie)):(Pe.currentProgram=Ie,Pe.uniformsList=null,Pe.outputColorSpace=ue,Pe.toneMapping=he),Ie}function df(V){if(V.uniformsList===null){let oe=V.currentProgram.getUniforms();V.uniformsList=io.seqWithValue(oe.seq,V.uniforms)}return V.uniformsList}function pf(V,oe){let de=tt.get(V);de.outputColorSpace=oe.outputColorSpace,de.batching=oe.batching,de.batchingColor=oe.batchingColor,de.instancing=oe.instancing,de.instancingColor=oe.instancingColor,de.instancingMorph=oe.instancingMorph,de.skinning=oe.skinning,de.morphTargets=oe.morphTargets,de.morphNormals=oe.morphNormals,de.morphColors=oe.morphColors,de.morphTargetsCount=oe.morphTargetsCount,de.numClippingPlanes=oe.numClippingPlanes,de.numIntersection=oe.numClipIntersection,de.vertexAlphas=oe.vertexAlphas,de.vertexTangents=oe.vertexTangents,de.toneMapping=oe.toneMapping}function qm(V,oe,de,ue,he){oe.isScene!==!0&&(oe=ve),rt.resetTextureUnits();let Pe=oe.fog,ke=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial?oe.environment:null,Ie=ae===null?B.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ut.workingColorSpace,Fe=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial&&!ue.envMap||ue.isMeshPhongMaterial&&!ue.envMap,Je=Z.get(ue.envMap||ke,Fe),it=ue.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,St=!!de.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Xe=!!de.morphAttributes.position,_t=!!de.morphAttributes.normal,en=!!de.morphAttributes.color,kt=Ui;ue.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(kt=B.toneMapping);let zt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,bn=zt!==void 0?zt.length:0,Ve=tt.get(ue),Dn=T.state.lights;if(G===!0&&(ee===!0||V!==q)){let Wt=V===q&&ue.id===W;xe.setState(ue,V,Wt)}let Dt=!1,Ds=!1;ue.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Dn.state.version||he.isBatchedMesh&&Ve.batching===!1||!he.isBatchedMesh&&Ve.batching===!0||he.isBatchedMesh&&Ve.batchingColor===!0&&he._colorsTexture===null||he.isBatchedMesh&&Ve.batchingColor===!1&&he._colorsTexture!==null||he.isInstancedMesh&&Ve.instancing===!1||!he.isInstancedMesh&&Ve.instancing===!0||he.isSkinnedMesh&&Ve.skinning===!1||!he.isSkinnedMesh&&Ve.skinning===!0||he.isInstancedMesh&&Ve.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&Ve.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&Ve.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&Ve.instancingMorph===!1&&he.morphTexture!==null||Ve.envMap!==Je||ue.fog===!0&&Ve.fog!==Pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==xe.numPlanes||Ve.numIntersection!==xe.numIntersection)||Ve.vertexAlphas!==it||Ve.vertexTangents!==St||Ve.morphTargets!==Xe||Ve.morphNormals!==_t||Ve.morphColors!==en||Ve.morphTargetsCount!==bn||Ve.numLightProbeGrids!==ff(T.state.lightProbeGridArray)?Dt=!0:(Ve.outputColorSpace!==Ie||Ve.toneMapping!==kt)&&(Ds=!0):(Dt=!0,Ve.__version=ue.version);let wn=Ve.currentProgram;(Dt===!0||Ds===!0)&&(wn=Ds===!0?Xm(ue,oe,he,Ie,kt):Eo(ue,oe,he),ne&&ue.isNodeMaterial&&ne.onUpdateProgram(ue,wn,Ve));let nc=!1,hs=!1,Us=!1,Rt=wn.getUniforms(),_n=Ve.uniforms;if(Ae.useProgram(wn.program)&&(nc=!0,hs=!0,Us=!0),ue.id!==W&&(W=ue.id,hs=!0),nc||q!==V){Ae.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),Rt.setValue(re,"projectionMatrix",V.projectionMatrix),Rt.setValue(re,"viewMatrix",V.matrixWorldInverse);let ln=Rt.map.cameraPosition;ln!==void 0&&ln.setValue(re,ce.setFromMatrixPosition(V.matrixWorld)),wt.logarithmicDepthBuffer&&Rt.setValue(re,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Rt.setValue(re,"isOrthographic",V.isOrthographicCamera===!0),q!==V&&(q=V,hs=!0,Us=!0)}if(Ve.needsLights&&(Dn.state.sunShadowMap.length>0&&Rt.setValue(re,"sunShadowMap",Dn.state.sunShadowMap,rt),Dn.state.directionalShadowMap.length>0&&Rt.setValue(re,"directionalShadowMap",Dn.state.directionalShadowMap,rt),Dn.state.spotShadowMap.length>0&&Rt.setValue(re,"spotShadowMap",Dn.state.spotShadowMap,rt),Dn.state.pointShadowMap.length>0&&Rt.setValue(re,"pointShadowMap",Dn.state.pointShadowMap,rt)),he.isSkinnedMesh){Rt.setOptional(re,he,"bindMatrix"),Rt.setOptional(re,he,"bindMatrixInverse");let Wt=he.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Rt.setValue(re,"boneTexture",Wt.boneTexture,rt))}he.isBatchedMesh&&(Rt.setOptional(re,he,"batchingTexture"),Rt.setValue(re,"batchingTexture",he._matricesTexture,rt),Rt.setOptional(re,he,"batchingIdTexture"),Rt.setValue(re,"batchingIdTexture",he._indirectTexture,rt),Rt.setOptional(re,he,"batchingColorTexture"),he._colorsTexture!==null&&Rt.setValue(re,"batchingColorTexture",he._colorsTexture,rt));let fi=de.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&se.update(he,de,wn),(hs||Ve.receiveShadow!==he.receiveShadow)&&(Ve.receiveShadow=he.receiveShadow,Rt.setValue(re,"receiveShadow",he.receiveShadow)),(ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial)&&ue.envMap===null&&oe.environment!==null&&(_n.envMapIntensity.value=oe.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=mM()),hs){if(Rt.setValue(re,"toneMappingExposure",B.toneMappingExposure),Ve.needsLights&&Ym(_n,Us),Pe&&ue.fog===!0&&Ee.refreshFogUniforms(_n,Pe),Ee.refreshMaterialUniforms(_n,ue,L,P,T.state.transmissionRenderTarget[V.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Wt=R,ln=0;for(let Ei of T.state.lightProbeGridArray)Ei.texture!==null&&(Wt.textures[ln]=Ei.texture,Wt.min[ln]=Ei.boundingBox.min,Wt.max[ln]=Ei.boundingBox.max,Wt.resolution[ln]=Ei.resolution,Wt.intensity[ln]=Ei.intensity,ln++);for(let Ei in Wt)Wt[Ei].length=ln;_n.probesSH.value=Wt.textures,_n.probesMin.value=Wt.min,_n.probesMax.value=Wt.max,_n.probesResolution.value=Wt.resolution,_n.probesIntensity.value=Wt.intensity}io.upload(re,df(Ve),_n,rt)}if(ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(io.upload(re,df(Ve),_n,rt),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Rt.setValue(re,"center",he.center),Rt.setValue(re,"modelViewMatrix",he.modelViewMatrix),Rt.setValue(re,"normalMatrix",he.normalMatrix),Rt.setValue(re,"modelMatrix",he.matrixWorld),ue.uniformsGroups!==void 0){let Wt=ue.uniformsGroups;for(let ln=0,Ei=Wt.length;ln<Ei;ln++){let gf=Wt[ln];Ne.update(gf,wn),Ne.bind(gf,wn)}}return wn}function Ym(V,oe){V.ambientLightColor.needsUpdate=oe,V.sunLights.needsUpdate=oe,V.sunLightShadows.needsUpdate=oe,V.directionalLights.needsUpdate=oe,V.directionalLightShadows.needsUpdate=oe,V.pointLights.needsUpdate=oe,V.pointLightShadows.needsUpdate=oe,V.spotLights.needsUpdate=oe,V.spotLightShadows.needsUpdate=oe,V.rectAreaLights.needsUpdate=oe,V.hemisphereLights.needsUpdate=oe}function Km(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(V,oe,de){let ue=tt.get(V);ue.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),tt.get(V.texture).__webglTexture=oe,tt.get(V.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:de,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,oe){let de=tt.get(V);de.__webglFramebuffer=oe,de.__useDefaultFramebuffer=oe===void 0},this.setRenderTarget=function(V,oe=0,de=0){ae=V,te=oe,ie=de;let ue=null,he=!1,Pe=!1;if(V){let Ie=tt.get(V);if(Ie.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(re.FRAMEBUFFER,Ie.__webglFramebuffer),E.copy(V.viewport),U.copy(V.scissor),X=V.scissorTest,Ae.viewport(E),Ae.scissor(U),Ae.setScissorTest(X),W=-1;return}else if(Ie.__webglFramebuffer===void 0)rt.setupRenderTarget(V);else if(Ie.__hasExternalTextures)rt.rebindTextures(V,tt.get(V.texture).__webglTexture,tt.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let it=V.depthTexture;if(Ie.__boundDepthTexture!==it){if(it!==null&&tt.has(it)&&(V.width!==it.image.width||V.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(V)}}let Fe=V.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Pe=!0);let Je=tt.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(Je[oe])?ue=Je[oe][de]:ue=Je[oe],he=!0):V.samples>0&&rt.useMultisampledRTT(V)===!1?ue=tt.get(V).__webglMultisampledFramebuffer:Array.isArray(Je)?ue=Je[de]:ue=Je,E.copy(V.viewport),U.copy(V.scissor),X=V.scissorTest}else E.copy(D).multiplyScalar(L).round(),U.copy(v).multiplyScalar(L).round(),X=C;if(de!==0&&(ue=$),Ae.bindFramebuffer(re.FRAMEBUFFER,ue)&&Ae.drawBuffers(V,ue),Ae.viewport(E),Ae.scissor(U),Ae.setScissorTest(X),he){let Ie=tt.get(V.texture);re.framebufferTexture2D(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ie.__webglTexture,de)}else if(Pe){let Ie=oe;for(let Fe=0;Fe<V.textures.length;Fe++){let Je=tt.get(V.textures[Fe]);re.framebufferTextureLayer(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0+Fe,Je.__webglTexture,de,Ie)}}else if(V!==null&&de!==0){let Ie=tt.get(V.texture);re.framebufferTexture2D(re.FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_2D,Ie.__webglTexture,de)}W=-1};function mf(V){let oe=tt.get(V);return(oe.__readFormat!==V.format||oe.__readType!==V.type)&&(oe.__readFormat=V.format,oe.__readType=V.type,oe.__formatReadable=wt.textureFormatReadable(V.format),oe.__typeReadable=wt.textureTypeReadable(V.type)),oe}this.readRenderTargetPixels=function(V,oe,de,ue,he,Pe,ke,Ie=0){if(!(V&&V.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=tt.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let Je=Ae.getBoundFramebuffer(re.READ_FRAMEBUFFER);Ae.bindFramebuffer(re.READ_FRAMEBUFFER,Fe);try{let it=V.textures[Ie],St=it.format,Xe=it.type;V.textures.length>1&&re.readBuffer(re.COLOR_ATTACHMENT0+Ie);let _t=mf(it);if(_t.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=V.width-ue&&de>=0&&de<=V.height-he&&re.readPixels(oe,de,ue,he,we.convert(St),we.convert(Xe),Pe)}finally{Ae.bindFramebuffer(re.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(V,oe,de,ue,he,Pe,ke,Ie=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=tt.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(oe>=0&&oe<=V.width-ue&&de>=0&&de<=V.height-he){let Je=Ae.getBoundFramebuffer(re.READ_FRAMEBUFFER);Ae.bindFramebuffer(re.READ_FRAMEBUFFER,Fe);let it=V.textures[Ie],St=it.format,Xe=it.type;V.textures.length>1&&re.readBuffer(re.COLOR_ATTACHMENT0+Ie);let _t=mf(it);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=re.createBuffer();re.bindBuffer(re.PIXEL_PACK_BUFFER,en),re.bufferData(re.PIXEL_PACK_BUFFER,Pe.byteLength,re.STREAM_READ),re.readPixels(oe,de,ue,he,we.convert(St),we.convert(Xe),0),re.bindBuffer(re.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(re.READ_FRAMEBUFFER,Je);let kt=re.fenceSync(re.SYNC_GPU_COMMANDS_COMPLETE,0);return re.flush(),await jd(re,kt,4),re.bindBuffer(re.PIXEL_PACK_BUFFER,en),re.getBufferSubData(re.PIXEL_PACK_BUFFER,0,Pe),re.bindBuffer(re.PIXEL_PACK_BUFFER,null),re.deleteBuffer(en),re.deleteSync(kt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,oe=null,de=0){let ue=Math.pow(2,-de),he=Math.floor(V.image.width*ue),Pe=Math.floor(V.image.height*ue),ke=oe!==null?oe.x:0,Ie=oe!==null?oe.y:0;rt.setTexture2D(V,0),Ae.activeTexture(re.TEXTURE0),re.copyTexSubImage2D(re.TEXTURE_2D,de,0,0,ke,Ie,he,Pe),Ae.unbindTexture()},this.copyTextureToTexture=function(V,oe,de=null,ue=null,he=0,Pe=0){let ke,Ie,Fe,Je,it,St,Xe,_t,en,kt=V.isCompressedTexture?V.mipmaps[Pe]:V.image;if(de!==null)ke=de.max.x-de.min.x,Ie=de.max.y-de.min.y,Fe=de.isBox3?de.max.z-de.min.z:1,Je=de.min.x,it=de.min.y,St=de.isBox3?de.min.z:0;else{let Rt=Math.pow(2,-he);ke=Math.floor(V.width*Rt),Ie=Math.floor(V.height*Rt),V.isDataArrayTexture?Fe=kt.depth:V.isData3DTexture?Fe=Math.floor(kt.depth*Rt):Fe=1,Je=0,it=0,St=0}ue!==null?(Xe=ue.x,_t=ue.y,en=ue.z):(Xe=0,_t=0,en=0);let zt=we.convert(oe.format),bn=we.convert(oe.type),Ve;oe.isData3DTexture?(rt.setTexture3D(oe,0),Ve=re.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(rt.setTexture2DArray(oe,0),Ve=re.TEXTURE_2D_ARRAY):(rt.setTexture2D(oe,0),Ve=re.TEXTURE_2D),Ae.activeTexture(re.TEXTURE0),Ae.pixelStorei(re.UNPACK_FLIP_Y_WEBGL,oe.flipY),Ae.pixelStorei(re.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),Ae.pixelStorei(re.UNPACK_ALIGNMENT,oe.unpackAlignment);let Dn=Ae.getParameter(re.UNPACK_ROW_LENGTH),Dt=Ae.getParameter(re.UNPACK_IMAGE_HEIGHT),Ds=Ae.getParameter(re.UNPACK_SKIP_PIXELS),wn=Ae.getParameter(re.UNPACK_SKIP_ROWS),nc=Ae.getParameter(re.UNPACK_SKIP_IMAGES);Ae.pixelStorei(re.UNPACK_ROW_LENGTH,kt.width),Ae.pixelStorei(re.UNPACK_IMAGE_HEIGHT,kt.height),Ae.pixelStorei(re.UNPACK_SKIP_PIXELS,Je),Ae.pixelStorei(re.UNPACK_SKIP_ROWS,it),Ae.pixelStorei(re.UNPACK_SKIP_IMAGES,St);let hs=V.isDataArrayTexture||V.isData3DTexture,Us=oe.isDataArrayTexture||oe.isData3DTexture;if(V.isDepthTexture){let Rt=tt.get(V),_n=tt.get(oe),fi=tt.get(Rt.__renderTarget),Wt=tt.get(_n.__renderTarget);Ae.bindFramebuffer(re.READ_FRAMEBUFFER,fi.__webglFramebuffer),Ae.bindFramebuffer(re.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let ln=0;ln<Fe;ln++)hs&&(re.framebufferTextureLayer(re.READ_FRAMEBUFFER,re.COLOR_ATTACHMENT0,tt.get(V).__webglTexture,he,St+ln),re.framebufferTextureLayer(re.DRAW_FRAMEBUFFER,re.COLOR_ATTACHMENT0,tt.get(oe).__webglTexture,Pe,en+ln)),re.blitFramebuffer(Je,it,Je+ke,it+Ie,Xe,_t,Xe+ke,_t+Ie,re.DEPTH_BUFFER_BIT,re.NEAREST);Ae.bindFramebuffer(re.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(re.DRAW_FRAMEBUFFER,null)}else if(he!==0||V.isRenderTargetTexture||tt.has(V)){let Rt=tt.get(V),_n=tt.get(oe);Ae.bindFramebuffer(re.READ_FRAMEBUFFER,K),Ae.bindFramebuffer(re.DRAW_FRAMEBUFFER,Y);for(let fi=0;fi<Fe;fi++)hs?re.framebufferTextureLayer(re.READ_FRAMEBUFFER,re.COLOR_ATTACHMENT0,Rt.__webglTexture,he,St+fi):re.framebufferTexture2D(re.READ_FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_2D,Rt.__webglTexture,he),Us?re.framebufferTextureLayer(re.DRAW_FRAMEBUFFER,re.COLOR_ATTACHMENT0,_n.__webglTexture,Pe,en+fi):re.framebufferTexture2D(re.DRAW_FRAMEBUFFER,re.COLOR_ATTACHMENT0,re.TEXTURE_2D,_n.__webglTexture,Pe),he!==0?re.blitFramebuffer(Je,it,Je+ke,it+Ie,Xe,_t,Xe+ke,_t+Ie,re.COLOR_BUFFER_BIT,re.NEAREST):Us?re.copyTexSubImage3D(Ve,Pe,Xe,_t,en+fi,Je,it,ke,Ie):re.copyTexSubImage2D(Ve,Pe,Xe,_t,Je,it,ke,Ie);Ae.bindFramebuffer(re.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(re.DRAW_FRAMEBUFFER,null)}else Us?V.isDataTexture||V.isData3DTexture?re.texSubImage3D(Ve,Pe,Xe,_t,en,ke,Ie,Fe,zt,bn,kt.data):oe.isCompressedArrayTexture?re.compressedTexSubImage3D(Ve,Pe,Xe,_t,en,kt.width,kt.height,Fe,zt,kt.data):re.texSubImage3D(Ve,Pe,Xe,_t,en,ke,Ie,Fe,zt,bn,kt):V.isDataTexture?re.texSubImage2D(re.TEXTURE_2D,Pe,Xe,_t,ke,Ie,zt,bn,kt.data):V.isCompressedTexture?re.compressedTexSubImage2D(re.TEXTURE_2D,Pe,Xe,_t,kt.width,kt.height,zt,kt.data):re.texSubImage2D(re.TEXTURE_2D,Pe,Xe,_t,ke,Ie,zt,bn,kt);Ae.pixelStorei(re.UNPACK_ROW_LENGTH,Dn),Ae.pixelStorei(re.UNPACK_IMAGE_HEIGHT,Dt),Ae.pixelStorei(re.UNPACK_SKIP_PIXELS,Ds),Ae.pixelStorei(re.UNPACK_SKIP_ROWS,wn),Ae.pixelStorei(re.UNPACK_SKIP_IMAGES,nc),Pe===0&&oe.generateMipmaps===!0&&oe.mipmapsAutoUpdate===!0&&re.generateMipmap(Ve),Ae.unbindTexture()},this.initRenderTarget=function(V){tt.get(V).__webglFramebuffer===void 0&&rt.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?rt.setTextureCube(V,0):V.isData3DTexture?rt.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?rt.setTexture2DArray(V,0):rt.setTexture2D(V,0),Ae.unbindTexture()},this.resetState=function(){te=0,ie=0,ae=null,Ae.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var ao={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Qn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gM=new is(-1,1,1,-1,0,1),u0=class extends at{constructor(){super(),this.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ze([0,2,0,0,2,0],2))}},xM=new u0,bs=class{constructor(e){this._mesh=new et(xM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var hu=class extends Qn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof cn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cs.clone(e.uniforms),this.material=new cn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new bs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ha=class extends Qn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},fu=class extends Qn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var du=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ge);this._width=n.width,this._height=n.height,t=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hu(ao),this.copyPass.material.blending=rs,this.timer=new va}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ha!==void 0&&(o instanceof Ha?n=!0:o instanceof fu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pu=class extends Qn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Be}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var kp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var co=class i extends Qn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new Be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(r,o,{type:dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new nn(r,o,{type:dn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new nn(r,o,{type:dn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),o=Math.round(o/2)}let a=kp;this.highPassUniforms=cs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ge(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cs.clone(ao.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,premultipliedAlpha:!0,blending:os,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Be,this._oldClearAlpha=1,this._basic=new Jt,this._fsQuad=new bs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ge(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],c=o+1<e?t[o+1]:0,l=a+c;s.push((o*a+(o+1)*c)/l),r.push(l)}return new cn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new cn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};co.BlurDirectionX=new ge(1,0);co.BlurDirectionY=new ge(0,1);var Wa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var mu=class extends Qn{constructor(){super(),this.isOutputPass=!0,this.uniforms=cs.clone(Wa.uniforms),this.material=new Kr({name:Wa.name,uniforms:this.uniforms,vertexShader:Wa.vertexShader,fragmentShader:Wa.fragmentShader}),this._fsQuad=new bs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ta?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Aa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Xa=new J;function oi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Xa.copy(e),Xa[n]=0,Xa.normalize();let l=.5*o/(o+a),u=1-Xa.angleTo(i)/c;return Math.sign(Xa[t])===1?u*l:a/(o+a)+l+l*(1-u)}var lo=class i extends tn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new J,l=new J,u=new J(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,_=new J,m=.5/o;for(let g=0,M=0;g<f.length;g+=3,M+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[g+0]=u.x*Math.sign(c.x)+l.x*r,f[g+1]=u.y*Math.sign(c.y)+l.y*r,f[g+2]=u.z*Math.sign(c.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/p)){case 0:_.set(1,0,0),d[M+0]=oi(_,l,"z","y",r,n),d[M+1]=1-oi(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[M+0]=1-oi(_,l,"z","y",r,n),d[M+1]=1-oi(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[M+0]=1-oi(_,l,"x","z",r,e),d[M+1]=oi(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[M+0]=1-oi(_,l,"x","z",r,e),d[M+1]=1-oi(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[M+0]=1-oi(_,l,"x","y",r,e),d[M+1]=1-oi(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[M+0]=oi(_,l,"x","y",r,e),d[M+1]=1-oi(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function uo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new at;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(let u in r){let f=Vp(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][h]);let p=Vp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}}return c}function Vp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Cn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Zt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let _=u.getComponent(h,p);a.setComponent(h+f,p,_)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Xp=new Float64Array(1),Hp=new Int32Array(Xp.buffer);function qp(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let T of n)s+=T.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,c=Math.pow(10,Math.log10(1/e)),l=a*c,u=new Float64Array(r*s),f=0;for(let T of n){let x=T.itemSize;for(let A=0;A<r;A++)for(let H=0;H<x;H++){let B=Math.trunc(T.getComponent(A,H)*c+l)+0;u[A*s+f+H]=B===B?B:.5}f+=x}let h=1;for(;h<r*2;)h<<=1;let d=h-1,p=new Uint32Array(h).fill(4294967295),_=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(o),M=0;for(let T=0;T<o;T++){let x=t?t.getX(T):T,A=_[x];if(A===4294967295){let H=x*s,B=-2128831035;for(let ne=0;ne<s;ne++)Xp[0]=u[H+ne],B^=Hp[0]^Hp[1],B=Math.imul(B,2654435761),B^=B>>>16;B=Math.imul(B,2246822507),B^=B>>>13,B=Math.imul(B,3266489909),B^=B>>>16;let Q=B&d;for(;;){let ne=p[Q];if(ne===4294967295){m[M]=x,A=M++,p[Q]=x;break}let $=ne*s,K=!0;for(let Y=0;Y<s;Y++)if(u[$+Y]!==u[H+Y]){K=!1;break}if(K){A=_[ne];break}Q=Q+1&d}_[x]=A}g[T]=A}let I=m.subarray(0,M),R=new Map,w=i.clone();for(let T in i.attributes)w.setAttribute(T,Wp(i.attributes[T],I,R));for(let T in i.morphAttributes)w.morphAttributes[T]=i.morphAttributes[T].map(x=>Wp(x,I,R));return w.setIndex(M>65535?new Ys(g.buffer,1):new qs(g,1)),w}function h0(i,e){if(e===zh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===no||e===Ba){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===no)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Wp(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[e[l]*r+u];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var f0=(()=>{try{let i=new URLSearchParams(location.search).get("q");if(i==="cao"||i==="nhe")return localStorage.setItem("nt.q",i),i;let e=localStorage.getItem("nt.q");if(e==="cao"||e==="nhe")return e}catch{}return matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"nhe":"cao"})(),Oe=f0==="nhe";var Yp=11,be=()=>(Yp=Yp*16807%2147483647)/2147483647;function d0(i,e,t,n){let s=new Float32Array(i.length),r=new Float32Array(i.length),o=2*n+1;for(let a=0;a<t;a++){let c=0;for(let l=-n;l<=n;l++)c+=i[a*e+Math.min(e-1,Math.max(0,l))];for(let l=0;l<e;l++)s[a*e+l]=c/o,c+=i[a*e+Math.min(e-1,l+n+1)]-i[a*e+Math.max(0,l-n)]}for(let a=0;a<e;a++){let c=0;for(let l=-n;l<=n;l++)c+=s[Math.min(t-1,Math.max(0,l))*e+a];for(let l=0;l<t;l++)r[l*e+a]=c/o,c+=s[Math.min(t-1,l+n+1)*e+a]-s[Math.max(0,l-n)*e+a]}return r}function xn(i,e,t,n={}){let s=Math.round(i*(Oe?230:380)),r=Math.round(e*(Oe?230:380)),o=s/i,a=document.createElement("canvas");a.width=s,a.height=r;let c=a.getContext("2d",{willReadFrequently:!0});c.fillStyle="#000",c.fillRect(0,0,s,r),c.lineCap=c.lineJoin="round",t(c,s,r,o);let l=c.getImageData(0,0,s,r).data,u=new Float32Array(s*r);for(let x=0;x<s*r;x++)u[x]=l[x*4]/255;let f=d0(d0(u,s,r,Oe?2:3),s,r,Oe?1:2),h=d0(u,s,r,Oe?5:8),d=c.createImageData(s,r),p=c.createImageData(s,r),_=c.createImageData(s,r);for(let x=0;x<s*r;x++){let A=Math.min(1,Math.max(0,(u[x]-.06)*5)),H=Math.max(.35,Math.min(1.15,1+(f[x]-h[x])*1.6)),B=[255*H,196*H,84*H],Q=A<1?1-Math.min(.5,h[x]*.9):1,ne=[112*Q,9*Q,7*Q];for(let $=0;$<3;$++){let K=Math.min(255,ne[$]*(1-A)+B[$]*A);d.data[x*4+$]=K,_.data[x*4+$]=K*(A>.5?.16:.05)}p.data[x*4+1]=255*(.24*(1-A)+.3*A),p.data[x*4+2]=255*.92*A,d.data[x*4+3]=p.data[x*4+3]=_.data[x*4+3]=255}let m=(x,A)=>{let H=document.createElement("canvas");H.width=s,H.height=r,H.getContext("2d").putImageData(x,0,0);let B=new on(H);return A&&(B.colorSpace=Ct),B.anisotropy=8,B},g=m(p),M=new At({map:m(d,1),roughnessMap:g,metalnessMap:g,roughness:1,metalness:1,emissive:16777215,emissiveMap:m(_,1),clearcoat:.35,clearcoatRoughness:.2,side:ft});if(n.cut){let x=document.createElement("canvas");x.width=s,x.height=r;let A=x.getContext("2d");A.fillStyle="#000",A.fillRect(0,0,s,r),A.fillStyle="#fff",A.beginPath(),n.cut(A,s,r,o),A.fill(),M.alphaMap=new on(x),M.alphaTest=.5}let I=new Ut(i,e,Math.round(i*(Oe?45:110)),Math.round(e*(Oe?45:110))),R=I.attributes.position,w=I.attributes.uv;for(let x=0;x<R.count;x++){let A=Math.min(s-1,Math.floor(w.getX(x)*s)),H=Math.min(r-1,Math.floor((1-w.getY(x))*r));R.setZ(x,f[H*s+A]*(n.depth||.07))}I.computeVertexNormals();let T=new et(I,M);return T.castShadow=T.receiveShadow=!n.cut,T}var gn=i=>"rgb("+i+","+i+","+i+")";function ar(i,e,t,n,s,r,o,a=0){i.strokeStyle=gn(o);for(let c=0;c<46;c++){let l=u=>{let f=a+s*u*.19,h=n*(1-u/52);return[e+Math.cos(f)*h,t+Math.sin(f)*h]};i.lineWidth=r*(1-c/56),i.beginPath(),i.moveTo(...l(c)),i.lineTo(...l(c+1)),i.stroke()}}function ho(i,e,t,n,s,r,o){i.save(),i.translate(e,t),i.rotate(n),i.fillStyle=gn(o),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(s*.3,-r,s*.8,-r*.7,s,0),i.bezierCurveTo(s*.8,r*.7,s*.3,r,0,0),i.fill(),i.strokeStyle=gn(Math.round(o*.45)),i.lineWidth=Math.max(1.5,r*.12),i.beginPath(),i.moveTo(s*.15,0),i.lineTo(s*.78,0),i.stroke(),i.restore()}function bi(i,e,t,n){for(let s=0;s<12;s++)ho(i,e,t,s*Math.PI/6,n,n*.34,170);for(let s=0;s<8;s++)ho(i,e,t,s*Math.PI/4+.4,n*.66,n*.27,235);i.fillStyle=gn(255),i.beginPath(),i.arc(e,t,n*.2,0,7),i.fill()}function Ln(i,e,t,n,s,r,o){let a=n-e,c=s-t,l=Math.hypot(a,c),u=a/l,f=c/l,h=p=>{let _=Math.sin(p*o*Math.PI)*r;return[e+a*p-f*_,t+c*p+u*_]};i.strokeStyle=gn(190),i.lineWidth=r*.3,i.beginPath();for(let p=0;p<=120;p++)i.lineTo(...h(p/120));i.stroke();let d=Math.atan2(f,u);for(let p=0;p<o;p++){let _=(p+.5)/o,[m,g]=h(_),M=p%2?-1:1,I=e+a*_+f*r*M*.55,R=t+c*_-u*r*M*.55;ar(i,I,R,r*.85,M,r*.34,215,d+M*1.2),ho(i,m,g,d-M*.7,r*1.25,r*.34,165),ho(i,m,g,d+M*2.3,r*1.1,r*.3,140)}}function p0(i,e,t,n,s,r){let o=Math.hypot(n-e,s-t),a=Math.floor(o/(r*2.6));i.fillStyle=gn(220);for(let c=0;c<=a;c++)i.beginPath(),i.arc(e+(n-e)*c/a,t+(s-t)*c/a,r,0,7),i.fill()}function zn(i,e,t,n,s,r){i.strokeStyle=gn(230),i.lineWidth=r*.14,i.strokeRect(e+r*.08,t+r*.08,n-r*.16,s-r*.16),i.strokeRect(e+r*.94,t+r*.94,n-r*1.88,s-r*1.88);let o=Math.max(2,Math.round((n-2*r)/(r*1.5))),a=Math.max(2,Math.round((s-2*r)/(r*1.5)));for(let c of[t+r*.5,t+s-r*.5])Ln(i,e+r,c,e+n-r,c,r*.22,o);for(let c of[e+r*.5,e+n-r*.5])Ln(i,c,t+r,c,t+s-r,r*.22,a);for(let[c,l]of[[e,t],[e+n-r,t],[e,t+s-r],[e+n-r,t+s-r]])bi(i,c+r/2,l+r/2,r*.44)}function jn(i,e,t,n,s){i.font=s+"px Tho, serif",i.textAlign="center",i.textBaseline="middle",i.strokeStyle=gn(120),i.lineWidth=s*.07,i.strokeText(e,t,n),i.fillStyle=gn(255),i.fillText(e,t,n)}var Kp="data:font/woff2;base64,d09GMgABAAAAADMQABIAAAAAWIgAADKvAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGYFkGyAcQgZgP1NUQVQqAINkEQgKgZ5o/VkBNgIkA3QLdAAEIAWEEAcgDAcXJBh0G1FGM6PBxgEAUmyKKColT7L/ywEHh4WV48JjUZqgEtvWfjsI1U5VVejgG7u6x+7Vl84+lpVRmQijx/MKGMLKM5sRehbsOIwuc09hyP+vOUJjn+TCE7/W3vzZEzGgVLpYKJswaTTiXkSblki80KhXkXQJ9xme32aPSgklv2I1BmCgEiWYgVGNzphRM2bOuWzX6fo2l3lRLougnff/ZR9ZBgrxp7/Zv35gq+a3hDuCPWriqZhtPi3oXBOJ3PV/17Rncza7lCD9Y3i+E35ywmxCtvbOFnhAuQLmbukAMyCXvf5vOuvLTnlPGj224ZnHXEu/bWkdfcugJNg44DRCSvcFX5OrMnhN0snCtlYcdIjqU0OMBLjnnA2+rzlToL03O9+rAklAoa82sQWSpGz9+LlhaZRKiFFMtqH2P+Zvd5h0dXN08P/TWbYz0oH3QnaAqkMsOqxS3buiTdNIfzSWZ0Yje6X12bL2Yn4PDu0jkoNaX8C5MG2K7sog4eupbtKWiBV1KZoyJsMlEiqa7mryQcZh3n9lPvSoOtBE5R7O+1jM5lW8FlXaKGD0IkWJSIHsCZ2DBD00EhwNbOdqRRHw3nPZhcD7eCX5wPZ5JenA9ntVJcAbmtXVOZCYseZo5RPW+0+EhmUAhK2kEUJ9asCsGyQMyNX5nAyEq/7HhIu/orS4hNXC3AiiZiwPgIVY7GrGjTZA2Iq6oxcHShAwRgybobNmBTGtOm0AqSCqm+qmuqlundw6Ym7a04tqhwK4rfQBTB4nkik8QpBwPBvh6PVujY4wDZD2F0elOmPdAC8QozDQAZ/6A9AWEtgCUdxv1ARfX86rgl0t17AqVW0HCCCBRhLR+IOMlC6skULhBhb6IiwkQhsRGfE1ckWUIupdTHucfTw8/kdCWyJMH65P1hfq+/QTyX+kVKUuT92fXZT9W45LLi7XNNc+1zl3Wf72wswiQXFAsaxkqGRHtXvNg/rY+pT6tPrBBnVDSEts2+525/7niwoHceOVE4GTpSlh9gUJjP5/aadvZu/2w9t3byduy9t6ditjc+fGFxvxGyjr+9eT155Yu2fthrXda5tW81etXlm/Mn1q21TQkvkl9CVg8uPku8mF45Wjx0deLf5j8cvh8eG63k89oZ03O690Xu5c3vFXx/Pm+00LGtGVERUXyp3zT+e9yr3AmbDS9ZhvM6X6oIoIfCzC0R1ZPLpYHYUxTLjJobewAawkz0HKqGCkNQ+QpGQsHGxiWJV4wtyKfvYb/qM9op3Ugecsvrdvyy7JkyKkDIpG3rQmRFmEowi/kqFIu2Y6cwaixlotQdfMbQr4p0crKiHLbrSzIXN3BPdNwIal5n7mLD16defJuUsYWdygVpt1awpeQXGL7GA4NSDC4lEUO1x0kBrhsTJOr89V0gXAkpFCtE71kyraVw+5OPPMklw0KWaFDh17oLSt1OkmtDNmA2h7O13OhElUeKj3BKm7vjbbFlURUTf4J1Vk/Uubdu4UzWatBHR9E58KjespHOx7MDfFCw4UrviofpAXoFEdIHruxS4s/UUDDMQnkReE4WRP4PXdiUsLXC7dTVGKBqvgkdhBazllXoK2lyCHR1IfOErAKICW/SvqQMy3wVFlAIO0vP3peOuXxiWYp26ADGxygohFpYYAeMrrtmq752cJmJlhz8XxnYSk8gKjvozs0Zcldkwp1Fn6v8F506ZFWoyz4p0T3JWPr9Zj7u2RvvVwX0NIlYbnZZ3D/2CNlmC56IYhhxaqFV3ol0HK63vvzJ0dElBpFRqhh540u+JI9v4YvXs9Ir4S2fd/Dq04x0snuid5v8rIt5wSAVdFg9r8o4walhgjekh9cgZZI+1xjZyeNizS9JBmZBhheGR72ndKpevfu9qC/S8aY+aLTJ1zKc6Oox3iPFCp9jcqrQh1bCE5V3X28RPZngEHVKI+x0aDS5UuoaZGg32qZ0rY3WiDJVqvne+aGGhbLjMZKeHIozE7J45jsutuv8OUhN1skitE6iyFks8EqpEC5p/FATrorQY33WYhKYLJPLKhxC/gvt32LtTdUyNZJZOjtwO9uiIdlnTmo3n17AaNMQ1tZ6q6ilSEIUxboIkaOV4Dq0WM4CCakVOxInuVDko0bjlymZK+h/8FsJVaCHLdIZpQlDJPFHpeTXIg/F4VdJFKW2NNxeh8+Xg0tdES79Cq+JW7iqqQsEOoFo2cqC+DCYrhcrjalBrUHAeIbysV6qbbEJ/rlRCCHAg0NTzYMaUWz9tH+6WgaTruNeCkoAGZdNg2Oe8I2D45Nhhpr4w7w8mOmKRS3VR78W5YrcTZ/s3qIIcDNkMBgUVdSIX+mYzEnVdCXpa6lNoJ3tLA7yMgkIO/bmGsm0iKSxCyFf5QOrGOXU5c13ko4DYSqYunSGec6y9CFYiRRJbP44FDDBRloAjjCyiaf0ImrjeFx0AexhRyTzUmdeNaZ4NEF46jVwWtn3LZqrxLaNKL4qi52f3gX1K4l/U5ntW/1c9ASADcPv3YMgwi06nCSKTeJD4gneyOZ8GoGT29hXOb5uM1khWMbNsrr89N/fha0ppMPj+tpKWY1ntrl+PI44fOC7I2nSZIId8vVkgdrpshGfuHNqrCnWkRummInLNuz9dTv6OI+kC1iylHV/weo3FlO6czr66KSeS8PYDCt5bYgH4MVkpfG7vTgsORDidDwkBiftQ1uQ0tFHb09T7EWWXMAZ+GlTECndHw8cA62QaTwSzc9rG7XFZq2feeiB1dk89M2mkV9RWSDMaFxt9VwNnIEUTReugvvHF1hDkjpHfy92sKOcaB13EmhrYFB/ocPuYdrd0Yl6e45+a00Q4+3htrcEChaufRackxBtogzFND6IEHpt/5Z/b27NS/I2zNbtdfAxPZc+O9U+m7BIXJrHZT7WA65nTzGa05lPVlYyJb1O/pr5TL1HT/lyycIWs4+hw+74D2PEE5l2/PHKf6Bdmmtdqz0RPvtLhnygBfI9OKtBuTJ9XJzrAbCA5/tjeZ6S7pvDKMHxxnB7Uyg8oOO5lkfVqpdMQ3Wm2C1KAlt6BzcLqJ112SRFYPTUNIQLnIKgJfkt4Qm6RH2dDgUDZHnG2qKeWIbqOhF28VManwEkAhvdOx1w6lt8EqCSX7b1BVNI7HG71DEu/4vdQMxkLDDgfnGi/Ga3EkDzV5Cg+1vl3XNLSsqXb9/h8sGRL2xXewbNaKD/xXtRNPktkr/Uc9agCVVLHBplYLQIRiEw8gReT5MQtmEJecOHSZvkWVctwdRxd0Fr621NHEzeJJu5n2P1QC5TJS9z5ylXOX/SGf84x55pImNYIVCLNBU2rTdBQKSNJmb5JF29rIo16XA7KZ9ZJmXLg++rgi9VUsIXfc+0ShDJtspEZD7HUEEYm6D5yup4o1XekOL406FuZMEkKCXKktWI9p42CaPJzcTF2E1Dwu/H/mIHOpN8cRxWwsBSnNOIxOqj8CGOoBBwTwGi84J8DfvjwauUaQ9ukHL72iochGLDaYA3+S7WHG53Q/hU//SgeR3Mp03wXZiihzgDAJM36Ek2joNAq4r6ODwvOQl7h5iMT05i31v72+SOTOyUOZWJGZ42xo0RD3plAJ4+GmLImZwnhQq4pzxowvmaEIvqz/pWU31RALV+3vaAAIVfA+D2XX/M24vCkMSzwMFiyh15SdJHhDTuDiQ4VBYBYLBiqEUoAeLZafn96Gc+9TiIFQ4bJ3Cum0kQX8W3OIt8T75RAkoa5VAJ4jP5NfnfyKpe1A2hKrzRUZbcmI9Zq409wZF4lv3Jdb6IXFndx5OUtjEFk9cqQlMCG7igh74Hy5qYtqi88klQfwL1SbCJLJLUztfFu4nbPFjsCgPNhnA7RMU22WJexKWYaOEPEnBMdBsI4sDo07QMZPu980adO/wEnQj5eCglh8TnjXLkezqZTB3K8TL9rEc9vHDNufNbXGUMdecUk2e2CZ1Y0CaQa6KZIQngcRGEd9L5X6wa2Dun7jP2QRfC0NJLKsPRBQ38OSKXaq3UhBc3ifosVWkztn0PdR1fppsMxwNWVBXaa8Kvaq26cNtU/eVcMEeyKG3wCHQK8fwlKtd/4a2BJBuEM6pqWWVvcUdIdlwZ390qCbutYQZlfOwgNpAorkEsSOTnULMsLzkFhkD8QiV3GCyjJ9zSqQkViq9RbYYzzV2CK81bxyMajGVB6LJgobHYsk0cwATo/wBQ0d3VA5AUaCGNgxkCFpfBQ6e3RK79OcG3hDO4RSSzkBbfNKugAHqpw1pStFIVAu1I3a6a6DxWUizD03CSiYN8Mkbx1cAJFAujTGmXtZeTgs934LkyRiyoq3jpKyK8LosSmdIAQz4D7YojBiVAiA6zITztXrg0v4wswzqIJdLQU5fHHqmeSNW3ukbCRODPQ7Ug20flHzxlJY3z4p/clGlXFIyg1jihBUSCNNgHl7W2Iw/XP7kQKQF7F4J1BE9q8hu9cCHaQDGFUBSCCrssaRWGUKvilPLQtX/iHb/9nQZcyMslJgEqMDmmsGQZ2UpMGTQ/Q0BZQfnIn56OgQHEUNco8gmYpM52o5edSmcMo3GgrADJJK7wDnHY8fa8hyfqKBtSchQpIwO7VBTSodFmVtgSAAsnBogZWcePDZBgQpDt/VQ0GycYd1zcF2OO5IJrup93kh+rhObLkACvJZTEKfEv+pnGAswPSpANdrEOy5KR8BL4SgzATLWrGK19ob0pYAxgld2y+IQba2UDDIJDlZkGuPvnzEF7lYNsg/TaaW2JGwAJMqKVpW+QiGMqY+sukVCVXbeLty6FR5BYngKSoroP1B4zkKIZ8qI7eozZ94xYZPR2KcLessnr8yhjjxxJ9Ly4YwKyWSbVsM5zqWxYBnNWBlDeucJN+kXZfJhzpbbwlMZI2F5HO8PBYYDYXJK0yKCW8hn7/YguVJ3MDiLSjqdaGVD6Q2cLEuIiapRcjk8nHwr8gcfZhVi1xN/KAywW/AdlFKj7xUyRCm4/DSP54sSrTi7c0/klPvVa7Q5xavUvMVZxJ+/nVybg7+Qz2V2aqT9e7dGkEKRxPV8KKF3W83b8kV08tvlXAuvZ86r3SNEUaLtMl9LasDOWErecLU2HTRDEJQy8zb7H8uDkw1pKB/l9yFNQ7Kz2em9R73/4J7hTuzSwKtnW/ok0N5tt48LlC603UJLfL7S02xwzpz0gk0O6xpL1C1WfDoE6j7n6Jvh0IzMjTH2TFIVftG3Crqx2iBKYFF1RqaLMclHtL/FIOTZboR4CHrQQPosxwyEFXMotsTb27/xeABWTVG2A4cKEs65gePrljZkyWDyoMRAiTCi+gc+5Iei1BDGyLZ6qy/QqY6Y5mSbaM0pnbPSY2h7/er1TvRRQu8vBNWnywTj+5ism3a1ljp0w7NyyhKVL8aXsz6YqXWMPdDLjZdCXeMMvjAmoZvUNOPl/HYH74reyU56LEotoTpm0DsM643oN7mHXJfDTV0I5qDH9GM2Uak7A2WXCeFccITndLrTactMhltBhDZjSMVQiw0lehzZ/1fnrMen9klEL84sJw02v6D987VA3vOxzhKJO75LsXdc6uFL6sj7vYC4sjahZNyE9W2fTbvRGv7mtUflF3rmYhPnl0n2fMS2OxkPu/g1RAKnHoEWftjCJWe5//ouvLd73wvLYjlhVERXs8S95lTmzSr3BUF4Om3lBKLCr16Q+1eE9wvS1gubtZ2d8SoUrDJyHDDKehNK3vm+dS8p3rQmR8XnHvc8zHlS9xeT2W9s+29Z4EoSwnERWTun/V3EFMc8wo3tLQEu09sD98sPQnYmVwfX6pDXt76Ba069/HB4E0Bp6jphR6Me881SKswU26hQCWAR5GSRZaypXsD8HRjjamMM53iQDI3kSk2xsy4hRAeMYfp40aDQVKqPlw/xmxkJjpviuXAColVnKrMKyvBuT0YCwl7keG28hTYO3zLnPmJkGs4BEx33NFlvG7v7+YSdkfz6cNk3Lxi0cTcP38HJoLVg8+Fr8DthNsHPWIsnUqal4a5b9jh2mDZF64fwTIwHMJGmo5q2rJyXVz+R/VOPHzoMIFhGpdEj07yOR3tDs/ZjExyXpncPp1eZeoT4pxRImwxHgCYhcYJzKxAuzCscstrF4iZaBNdERf4e1Aq2LPypbmEPdax9RAZNy8vHhelHI/0TqAamvNudb6zTrcpPuQ0ijPB+hIP0AMppkND6+IKsAk7cYjxS8Zik2k/D85kuX3tXo9Kddqo753Oqzb3CeVnVom6jMfAzTIzyOy/KbxE3ZYp9HvbiRwsZrNcSduEAXNrUXtkttLnUV0V0vlKOS4QS3eIpDxdn/QG+gu99jF0K4qb5R0C/D/T+Ky/ROsHsCaYD4QD9HCaxdDKdXHLOAoeHt61GW8CKVNosenepyNdz0hXoBO8xvKq1kVVM33LPJo6RRvAOar1N4ydojdk6/czlR/b3DHfaOFwho+vn994Kv0txk7eFTz97Qy+3+ywNmri4307L4bg5z2II75zJdjLNCHSJYjLNjzYdMXSkfw/AjaFCKG1UOFWSAIBt12hOm1dwZUPyH7SrHEHL7z6opYphA0dPYG1I0ZYniSSkDl8psHoAXLZr4q8Ybt9whTIQbe9oS002svWCskhU2HpyP2MjYLJtK7pqgq36WytYaVkJ/MU7Gb1zcnLi1y/zSpQmbrwl4S13IBllkHH+4Ao8sK47IKcvM5kL/kwKh4ORRJn7DbxBwVsHKIb+X7Y3sxzBff7b3Dng6Ncwhk2XAHc3CvhOeD2HFMq4fSpCafc7L+5s2J1e8q3rBopEXaHK6o2hx12P5a2xmeJt6sqpDFVjaOXoaQcX+7SgGbMXS9OcO156DxwO9ntwAG7ovhy4iA9JnVlYzTvVoJnJXEFPU4Ws04NdKaJuEML9wcQnqM2qODB5lsPF4XvsYRUnxgHQFNDpIT1ryGhbRYMGqJo8mHDd+s3YGDmIMM+bxVozI38wLoZVhwgDZCCDkM/oDW7A1QdmQLntyfN5X1MDi3tP3RUi5kxyxdM+myEZkDOYPLYLqR7qCl0xVv3tBx3mWYxomP/zfrmDoXFbKxdubIv16NOKytfE7XLeyc59M4nsGfVezcJJ8Gwgb0RjCzYxcN8IiAN6XlT4JxS3l/sKsM+MN52FjqLyp0xw+SYKy//f3dxhf/FIl2DLUGnba7NeQ+KH0s5F2IyZlbm/rmXhD1idWC812kDtEF+QwQWCVVQ0CzaIwyibyXgxdLGJAHh+lbEgiAGO9pqTpUMRkvXGklY5bH3mMqkHq/5t89e24NaTJTD+zZpxi0X3zMv76HP8qPNK2R8raslbpqmIWuevRgohIm9OWDtk61+MhCvCJewRFxi3Ty4W/5LwniQ/VQWoAYF2RES1rVNNwkqZU1Z7Ls3x6MciNn2mMCnd3cp48Dikl1mEnaE02GYLAZUJLeSJayJjAELdQQY7j/uivlEOEf9/SQJ91i+a/nbiJPQSdWMO2hya4HaL6Ge/eBQLxLwi+oSBE7PpxEhHGMmItEBMi/xHikegVVtINqcnnHMVfE0SHbNkSlaDBFcH47A4LKx+0ukBJnDd/UarzopXtoJPjVxnanoEvvf4vevGF3g2Z2mqtnhd452FZ7pnbxyGsyCfEDWGN8WTJon4IdKd2IxMh7zfzEY9F0FrUvjygNbstWOLwqRcZUQ67cgDfQfZLy7mbdGHa9+fH1p+lCsLCxMGyOdABe5tZwORqtRseU2Os7tzetIeh6n0bTNzPAW6FbEAVSwbX903XhajXlhmmNNmf9C+hBM1ykCVT+OSkx6DFKT8UJki82aqNtOy/58veXGJbDUJJqeRIp0GGSyA4B5PEVrEskI3VFWwMK7MaI0m4qmly0sdq6P8qkfi9jkvpMQM1PpvFJocjgAP2Y3HT2s9am2ieWdxpyJO/wmAixoiJKwPkPJ1IMHbzr+LnyexaPIb53HvfKA5aIvmR2ULs3tJRWdttJcW82aaev7V0q13vFUGRZxyv4x8WN73Wvgx3KXME0MI8Cy/3hELrg9ZyeTcJqbrhwywn+HX3TnqmIc4jGC5+YU+wQigFHlq3CkSbzRMmJESEfl0ucPSvyrvDKJ35Xh4nBT7hjUD0xexM2QcJdprsOv9y1XxIG2ktVkCcs3fuQfVSIYKd3Fk7B7/1QPlsYKUDLFzt57zd/y+iyS6j2e95ybXrZi3OKqcpcnbLURn11U3bSTZH1j1rU5yDoEzVv22xV1JxFQ3w5j8TnYx7GfoVcbuXb5M7E0BwG7GsaLZgfmUEt44C++Y6HGUouEurcuFWQTwfXWCCyhHmPbf/ma5o8pY05RwMKAHuF1nCDHN8e+B6BGXpdIC8Jjwxf0e5/rsTQudqm3TSSIEpJzHQbAnrbzUtuZXye/1DqOwA6jMhEkmfHTgGFzlgRUg1EQCki0XeIyM/7OcDN9qFUoRpHr+82ZpbeMt4Eea4xDxMfGwmUH4EYqtvyfMVPRZ8qZsLC0wII6R78C56JDnb/ybo9+aReOuQRRdMcaIvJj321JUCmrc2ORsAmlWOttRXhgFsoJySNPf2hkT1uF0VlnJgtKFJ1CUj2eBPuHbyLT2OjQ1KEdO2xjSf7xs4BQgyWc3AsF9gG3Uxs1GkNVLPL13aK4IlvdnYsoDDiGyjJVr3SibqsfE/7/ybULuTkA2gT9syUGmcKz2XdOBvfBWYSd37rMPryjY2VaGNep9uqzYH5VV9QMVHBIvOTr/EdB9eE+bdPJ29nRW4KO4C7TutGCUi73UU8ZGGlew5OwQg3bgJcEccCbe3yoGA3akofJEpaNoe+SVISh+GXrF4RpOQXi+HJFLa3CIp/Y6i8Jxuveb41ZYxvoodp659I5MAIpL3ukYZf+dRg82mw7+PkaL6fJFYNDKnV9xdSpi/GSrGxNXwGyUtyYzpOvcDqhqVnx9AhLOo3ZLIa2QcCm6Ex4DvBeQRv7WUFQCtiz4z09eo64nTlQeBY4O8eQSjj3MJ7dFzns/yNJUY575Psyt/UtSfWbiIgvuaf6z+rvHc1LepcA9v47oRmpPSdRf+YOzTFW/I2WmQeYPXTcq9WDNTtu8CXs/Biu/wY/sv2U4ujZQB8tJbj15EyJd9ea+MGQ9a6J50PTwZ4TKBkGQ5gAw8sOLHD1W3cBjXQz5QS93hwt+mIuySyoz1LZ1p0L6/XvxX5fkyD6ZG6eritTbqpLDCwUF1zFlUijwWBRlISFo4wfhDim5vhw9/UpY6E+tfZaxxnyzpAYs6CMyGGzXIqniE64DWnIBCtLQkQTpNf4NVHS2l/sorLnPfYsEuMQ3GM+zH8tcgMbMko+1bJcBriDWO8j3sx/qVXa8vTcs7UfnLugrtkKJVprM3Cx0G0d9prTShwqBJFoFy0wznlX8tAWBYSt7WDb5goJu9Xw0vJ7roeerDZSxvelkuLJ6dqZavMwWNXAsVtrxq62DW4awVstQWuNooXEWEv3sxZMtbnU4YyLjKzmxzwutOxyqhfc7Mf992wAN07T0l9jQXde8FU8IjbvA5XNjzLSJbqb4+2uCWofpj90fpj6UHcdWg3pYI18n+KCUPVn+GWkJ9/kP81LtLGzCfftRViYspjMZ9cbnuy3EmFpsISgXFVDnVheJCr6a7eD3Rc3eGJlebHCsfahV4FLmVXeVPlN23vXL6I/uptxcJngxg1oc99tBfi7/bWEudYgMSrG/fS4hHxwl2VM0p9bHkNePMA0/jXXkl6/AmOhHaijbGdAT/PZFDxgf85YxdtqchiW4E3H3HVvV+XFJbh1jjnkmVVkoWNksrK0I2dBPXI9oSCZkv3S2axw67aqc8TX5TKccc9hfDJiF+hGVmGr3G9nH9wy0uqelyxtWK7ZwzsLy11KJeX5btX3NRWG2zg4Tp2UuSf0+G62OI8tS7rwJEXt+feqE4jL+VQabK1ThRMJhTxnRzO/tAPqhrp6X1EYA4TrA08fRJllhjqFqThRf2WwNOYaK7mpolGND3XZszJFuI/4peNm/U2QR5x1PKBfF6E84hTutMVoN+xg8qtJaB2UJZWWpsb4vIHX4ldTc7e4td+wM9P1LTrVSZy5PoMz3vSQGk/YCu/0g4GqsMxfEtYWA3fVEgcx1TVtYXOo7USfbAc51UcHxsrWUSTsPuiFOI91op+PfTv0pyrJwZdqF1taobLcYOe5HBfz/yAsnDhgZ4jJH4mvsFwU4ZSVIsw3qUK0As3bzJye0MrLe29IB9/dIqAIxHvzRkCdxp2GDpke9xoXkfMxO4Rs6SDeX9GcpnJ6K0IsCGaynKMUomEh6TByxMiSNfsc769sSDu2LxEpD2AxDDt3Q7uRb4ym38+LeidcmHW+pSXpCXZLI3xz2fmoQpIAr5BUph7Zi8imtJgGtpZdnyEWb92WdY7wutUdZ9z1H7UZ/HIvgz1jzp2Y75Afl6KzifXitWC65HPz0HEoW6brylMnw9tcmfJg+1C01chvJ+I6SQD2bBhHrMevT7OCTkOnRtTH8+1Ru3/dubqo6YrxydY0126lf9FkxAbRerLuTCQ4ex0tlXDKDfuArScSQOA4gAD6GBJCHr2OD1A3Z6ocX4y4MqRam2A0deXR46oaEnhzchZLasB/2od3mhKYKLTkMeFgWXO6R40qSLqNdjQTh5HKEvVwv27h8En+ESAlyEPC/GPL3A4i/pHin/4Iji1kuwNv/xeb8b/V6wX4OSwqIoDFYicJQIfnXeihMxrhyqV3afv1iNV8aw4Q53EiYxYVVNbFfhNvUCiRIX4lGzWPTRZdtmrqenBmV5u8O1rbeS7pASN/W+B93Ct5FEZTaQrtHenIIP7qazIcB/7FUGBcY1FObcgFx40KBTLIu2g66CKrUSza9Yl9MrErUtl6IOGqScbe2DtEykg82rKEB+29qQYdUZ2vJaxHBtUbVzC754uFhB1umAJW6VRxDJASrSTMkYqYKmUqGE0fNcJ8IlB/mg5RzHqGHpdFTU35jdqvIstnKPh5eSqK5sqFIl3JocHNFYFMC3vD6PnXi3ZZ6mbDnnFd9x+Cdq6dmiHh5j30i3hYGU0lCnzVYN1t2o9d/wBm09i7/GBsAY2MEYVFTEr3kO1vA56VjYL6R87vxuPYXbzFAVvU1ahg1YHQZOPEI8nRMXn4EPssVIurXGokb80II/0q6hhDlSiN79X/YT2BZkX+75WmV2bcsflfRXgXH/lm1YwqUym7fTCdczdOcKtyVTUF+wimx7BCAwIrfPX0hCBLXQw7xbUNRsY9gslRzLAAbaV/Ej0v1Co4np3mkqdeJZdXFMe8fz2oc7xcBQgQxR16Df3ujr1suR4V3mTKfVfiAEYGz/AkbIwhY7RKAULNINMTf874jLjyVqHUsCheidHqv642MDMs5D2QApF05vnf121WLTu1EET8V4a4N+Cayl0Olq/EXonMA7dfcMn/QBh8vHNLSBY4u+ujm4STp584YYSbV8xPA6sbDk/dWcow+0i01amnTzfcIYH0KBieNIlD7KPiHtkCOoSf4xJVgYY8DRrGyEg4MrG80qteK8vcKT4n/9e4IXJ38YKmmO+68xLNsz36BuVy1+uk3n/hq/JEGAuxXpoboK37KivwzgX+FpNK2W0vOVPHtI8RO6ltFGMrlAzWdRmcKfT080uLeotpYNTH/nH8D/9Oigntsi2iKpKWwwpmgz3BASfmzIhrBwrO6uyilcPCiher2XEcPTOaKpPEtyGIpXozjNSebtu0DpGKk89OTAAaoDF9+9WEYOe1J4qk+4h/Re3J+CcYF+38aWF52R8BwRtuFfwgJLusV3UnZhdxnMSa2/CAZpvV9CvIlp+IcWrteAXGACqgH3kOyS5zCxmd7pMX11J3YyO5SbVWlfaZDhbybt+KX3L8sMPixI5Q0Sa3cMfdhCNJkSDlLmnt8obdcXbBig5h/ovtrHB2FCOUEBC3GI56yTgBx5Y70mOb1iHTcLLZiQ2vaYDGFPfp4DHWljJazA395Lt3yX+HIBPsbaIVle+Tl/7xodjF58gedrs2MiY8Xp5D8tcFqp37wWSnjK911lvpMzYr7QeRezFpSNKHhw/1WV1l2+ymYEUYIwQOiXyKlD53w0X4fKRZfVA6OmRssU3YYoR7RJWTqPn83IRErVmttWsLsd0nX0zAbHnTifz5jcm8MH09BKd36UG/F821WCgGvJbvB+2po0YSdo7hMvCgnXdwhh168+SYAw+3J11CPSdzafmeoNXjH+gVc9juEyUzICRU/U/PrHM2LzvPyljNipCay+PgYJ2QHWKhI4MpZ2OV3EmBgqUNLviAJoIy6lMMPg/zuQNnZaiM7eugIQK4JozkCAgKgLx7IB/ojcBpicD4vQq30mZt5BJtwJhtosVVzI2092w9WFi6xgjziWAHtR21IOwp1a93tUoKWO3W/LzDJM0km55M1ljoshCoW4xTCIy7A124YC0iDSffPzHxmgaoDGG3GhFq9VtTmPtpB6uBk8p5HSra7kVreMUtP83IDaC9Sxgr1XX8MEsULLNvhGdRU6iZRnqCytxHgSCkh/AwRrY0RvIoIg0r3z9R85oOLB07pUZKfvR/CfROFiP6p+cbJUnn1v5boXw98a7Nugg+9tIzh1w/agh/4F/Uy0K33nOnPf/rF3hzgL2H1Fu+lZhplEhOUFwjSOkqUe/w/JDQ3kjGlusevBeTa/nlmVkxtkuUPtIu+lgYI18RApK8PCTMTsMvr0joDRQCQ09d90BO59OMi7vnbDv4NIGGvNhjUcECvfukWqvYRD+YLlyRVBordLw+6WB/8gOxp3/Z8/dk0Gr+DEOoxx0UH4HWQSt+h1ZCa25DKyHAiQo5QMHPy6mj0jh/MOXnDIlqsN7pPGb3GaIytK84boFVErJikMuUVndBXVrcHjDjzA8Dj3uvSxiDrk5tvLb9Zu4NXmUmGhAu9gnsSVL7eH5chFiH6KR+LvKLBxGunhLmN5D7Efro7ryTgJuH4+SmBve8kPCJm5T8lT+PlBM6YKeHv//zCPVypG1JhXLQbuO06pCSNCO6cmcblb7oPKEUX5K/31rtSMlOaYmxweZxq22q8TWir3C8VFyaqGJfR6ezcz46J5ibRPU32uYQnr5ZiSEIegmR0+sntUmnitrqN2SkcBIDnZtbUweAd4sEHPfdKWFkGcicTE2v57hXYGeyxsfjSw9mI6bNKv8HRIdoMP0+HorW4kIdF76abpuFzpqP4Hf3I1cDS9aejuLFUorao3MZ9Kbd9FvePuhaoKqmIlZItVAVDfU3hTvVHgsu9K90Kl8TDdn2AQ94m1hWnywUv21HergyGQ9w+9BICWT83Av0iUKhmP+e4eblKRgUlc05hI2AKqDiM+rWqxcFYkMc2uan2/bj9/AW49dc+HP0YOvn5Mm/ZiJZzyTDnHsfSvBXp3ANgJb3ZYqVjWnH9q1w7A2xDEX5XSB+f2mRwK5TGXjyUuK5A5aI7CDPv1dhEPNb6MYhihDUyq0sSrkrKHdph7r770EnoUPnQQDbUsLUGGbffdHiw1zGnk4vPg/NWq3Fv+tC7qZYcVb1lo7ekAuyjzrOVZs+9FnPeKxV11Xl2FhYqSuHFjdHOtVeCS+WVfErTydBAX2A7YlG8CD6MSHoEnhB/q5VXOArhPbZE3R4PIFeDBnlVOb8+wMsLFlDlrDMDG1mtWLZghSh+O0UokjMYP3lvQ5iQl8X+skbU4VBb7MQqc4M5r6oWKgRMsxAjVDDci0u1Gn01XTrecJZ2hq8ZydyDbBkzXQUj8lZvxXeQXZBF+3GKXOBqpryHFsLS1VZ71BdpEPtg7A8aalr6a4wuf2UNr2rNPowdo4xhn0nWUUzQi3is/gtnmQ0t7F5Th++ie3RbzWB1zRvuCQ1miynGHCrOG9zhXrvc84fgdl9moTZbaAeuZUTgRgOtJWuQQeM8bD5ZUlaYo4los73u38XPrTe/H52csivWDo80eequBwflm66NkWuxTbjLluOI7/+dYpxa8AxGJ5sttNqP/dVU9CLsmxX0SdKaE2MhtVLFoTZRI38zNRY86clHmyEjoh/BGkgVTakgYyuNlbFCcXPjyJ5301MyC8/ot784FAhD9DsToFMwJr5Tt9wEIC3lDDRaG2pBGB38fjMpz7hh7y0wOlPKuZPvOCedj0RN68wbpuWC8BCTxOIK0O/JXNpyna8WNqQJHSc4yFSxAwmD10BVQR3fxEUQ8V3GamEclv/pMUncCavFJHyJpOe5FgEItB6k3skoVhhXp3y7g8uigBmD+ASZlstt59i1t79KCt6k1g0ZrOC/r7V0wW93I3VSj0tFaiOOMxlmx5mrYcvnWiZ8JiYqqAvIJ1if8j2jQ8AIpljp/WSv5cabcVtR0TCTYPxG3ir7PodEVfFNs3w1agYBFGwQlhl5fOldd+Er9SQpBK/+AEPdTJhhvwuGBSQtegmD1axOzer0agqbxwR687c1ewQDhY0uC8//vS/ihEFywq6B93NaicfOA89hh4ZNTaCNc2nm85Lsw0n0J+r39e1z2AB3DMD0T3XHyJDEjmcRpKniH35ix1BuL+nhDVowC6IpQ+QFZ91zOAllIXAo21vnFrl9xfhVtmziC1oHbPfc0Fy0URCGa9A71u80GvAeBwR8iobrC0/Q5GwJYYp3BRUAYkCFXXZap836DRGp3XE7tUKioi04vHUs0XthNY1FgTm5AW6klyODAbu725m1kFkUgOXe/kn0VuGSDbv6/sdcsimL9h7ypusw5wQcSraxYrWNKHf2wN2uYEWOhTUc+SIZw4RXF9djiPU4x6vcf6idmxZRHjajv+j9Y1Ga9sB24RKgJOyN4kNNlp862f9f53IN1VUtHWqKV3rBYZEw9CSPK6f1JAkwM89REWGsdie4j+h29CtqvmNH6kF4c5WfNZSA6MrBkidPSWsEwY/4ODfjdhMj7VO6Ih9s/trkyaRZZv3aZQ9bL+WHYZ0Uph0ysq05kvRyjJT42wfMO79G3Q3k+svb04V4Od+IAaLWOyQWC5EgPCpHZz8xt9j3i8n+QF/hV8qeMtHH+tSby18L3D/guZp6/XLPaKJeC1xexivIT66nZl+naKQVaQZbrjV3ly7xTq4WTS+n1O1/EJNbU3NbHlteUuKpiRC4DgXjCBepJmM2qRDfMi186X2NA1S9IU/AU4fqXxWC/TLrADgzlD4zCLoDfh8hBcQAUr0cglrq7A/XRIFmgujJKy3O/XrSdjLNMcuGaUS5BL2OixNbovyvKoTdhhPwDctTqm77kiV9awj+6ckV4+Qwet0KRoXj72b2MxlEwFDp6n5dHfTYjgueodEbSxfZ3o6B0kIpet2uMlYDN8QEGLvIWFOCfuTxPqrguXBZz3dqV9FxF2mObadKIclE7Y7LI/tDfa+4ip1H6Avga/uj668bc/L6yD5JRdXjpIAcMNR+DjsrdRmyJ4ITOSyqq4/BNzBkDAZz0eLlP1N7+HhZL+WwI5/GpQM9ux4KZFwhhxXqMThIMXRg8+6xPg33lcLgrxkEuZjVn6nnw4kdd4XRhZRVrtpuHlPeDX8Fmuvz2BAz8mCM9baa60mO4aW/b9JgXgXGagOP2z1HItal6OEh1hcaXL12M2y7L9mabPZ1f4fN0aQeknewEhNpn1DkLCkJ2jadbXR6h1E3GPFw/5I7wAoQIWnPXbVMjJmy5tQFOwHiz11jQ9qXREQ9grqxEMWRU3AWueF9Cq2II2OGJuAvGMzymS226yrvNsINVbqB/hxKUVYfXPbhKghQ9J7WGfYQsHNy8MxKCqHYz6S29rYX4IaAW8gxEj+NehaJ4cokzSVb7OcdVgw5cWXxfASHXWyhBgAoaVJ2oAXRLwpmpSFtxeYlFzVE4PxUdhg2hh+WU28gDNnhgjlmjCH8/P7ifwguTv67Q8mWmg0SxoXmy8wYxV6albdl2U4tpLigMepjHMkCxnQwWC+U69a/vZfJNOg43G3TFdEuDZW0szOy41iUQ/btEyfjR/3LZVqSEnEt50NLf7XFKazTsPQB+jweeRZL477wK5AIEa7S5gTBmZhiFxRXRKLeDYe4mWRbS20pm/xYRNSOdL+be3LS79OmU6V749y4FJN1Xr9kgMEp0aURpDxfu/0wruLEXc8t8R7ezsCm6DyGCVjyV2lgRSaiOf18CRK5PICE/JxB5BrHwHFcH9L03h+2VmEuJRPoW2zaYC6obu2yEUFxsHrsgfZdmFQVNARvcLqzqpSNTqBQt1mt8sTVzR7PVl2cVCi4Uiiot6zEnGYIjudPqDNUNHt8df51feG0lA/Eo4RLoBEkUzC+mQo65gDxLuAz8w0vAJu4QH6kek4n1xX50JHic4z/CRA35jn0JmeoMnjNDRbxDWUxvRnHkTyvzMYKI8fYdgUl4OMO3bPhm1VT+IS+2+HRztQ4UJvxvVgCEC/Jnp47Lv+7zqwsGSEzGevMWB7quwjyFXvU5Zt7dtkcLmSZkN5vyl+9mWNiBntnIP/5q0M/Yyo09NTaTEIlUNQCP2prhGWFgvf6bAZvqPMWkEO3VodoTlbcCNRIQ/xF+CdjfNvO2UC6yizqtBH2W3PTlScMPrYqWSLJ4O9l0y+hHOiDQRnus8tl1TwPvL+6kB39chQQRr5tvDL9yrsP91G/TI4jRy8tNEn5hrfTKnxiRClEx0tvc+6pADrjNAXlx3HVj8+3xX5zYR5b1ryzrLn1pbO83HbNQ0gIwmWByIjF7dkupH3YTY/ROOb+BtLCsJEn+G3kQo+4+Pel2hrZxNu3Z1SNAHiFeokQFYR4c46zgYqT//UTObbqHoJ9E58Ecdbvpx7avfnJlEcMQAIA++wnhf895DoBCJ/3/DUvrp9opcWLGgYWEwFYOIhxkG/PiYibFZMGKMxAeZ4dEalL2XdvM5AgppQpyDC7D0yWdusRhhBhcUEiPnmmB2ZShBmAiwdzCkStB1WtRgVEGKPF0M+vY6D4Sd+HBwyo+MQRFodRlaPQ5Hi/Vg0oohcQwSibMR3tApe9tjL5MCcBzfuvLggHUzw3VAmS6kM2bZuL0/VNKqML75am3eVXq0ZllmwYpk5GBzKquCZizL1CvlyjBdNsXgqdYZV5LFgSeQSrZuTK/o0ZyoUKVsQ1fdeBQ/L3KbL9+QikDsxjTCV1xAzMBGgw0azu4jYhl6l/KwzKmGeijySIrOK1ZTInW49sWLrF8pOWM7G6mB0FyISR4E4OI4WBZGLYHVw5uDhxjpiHcfYBcsCe/3H1WNrlrxwgPioftXZaCw2BgFc+MqZTFjicMNGcmPGslDoc3ECQDDDAXMZdMQ4TGPGrARjzYzRbIMIB9syqGxYwsACAA==";function gu({parent:i,mat:e,matNoi:t}){let n=new He;i.add(n);let s=(a,c,l=0,u=0,f=0)=>{let h=new et(a,c);return h.position.set(l,u,f),h.castShadow=h.receiveShadow=!0,n.add(h),h},r=(a,c=56)=>new Vn(a.map(l=>new ge(l[0],l[1])),c),o=(a,c,l,u=20)=>s(new Ht(new Ot(a.map(f=>new J(...f))),u,c,8),l);s(r([[0,.055],[.13,.06],[.215,.1],[.248,.165],[.225,.235],[.195,.265],[.2,.285],[.25,.318],[.246,.334],[.212,.33],[.195,.29],[0,.29]]),e);for(let[a,c]of[[.218,.102],[.232,.222],[.197,.27],[.249,.326]])s(new mt(a,.009,8,56),t,0,c,0).rotation.x=Math.PI/2;for(let a=0;a<24;a++){let c=a/24*6.2832;s(new Qe(.02,8,6),t,Math.cos(c)*.2,.09,Math.sin(c)*.2).scale.set(.8,1.5,.8)}for(let a of[-1,1]){let c=s(new mt(.048,.007,8,28),t,0,.165,a*.249);for(let[l,u,f,h]of[[.062,.008,0,.024],[.046,.008,0,.004],[.064,.008,0,-.018],[.008,.066,0,0]])s(new tn(l,u,.008),t,f,.165+h,a*.25);for(let l of[-1,1])o([[l*.065,.165,a*.238],[l*.11,.195,a*.222],[l*.15,.175,a*.198],[l*.13,.145,a*.208],[l*.105,.162,a*.222]],.007,t,24)}for(let a of[-1,1])o([[a*.2,.27,0],[a*.3,.3,0],[a*.325,.385,0],[a*.275,.415,0],[a*.25,.375,0],[a*.275,.355,0]],.019,e,32),o([[a*.23,.17,0],[a*.305,.215,0],[a*.3,.3,0]],.015,e),s(new Qe(.028,10,8),t,a*.296,.302,0);for(let a=0;a<3;a++){let c=a*6.2832/3+Math.PI/2,l=Math.cos(c),u=Math.sin(c);o([[l*.17,.12,u*.17],[l*.225,.07,u*.225],[l*.19,.012,u*.19]],.03,e),s(new Qe(.042,10,8),t,l*.21,.098,u*.21),s(new Qe(.036,10,8),e,l*.19,.022,u*.19).scale.y=.6}return n}function Zp(i){let e=7,t=()=>(e=e*16807%2147483647)/2147483647;function n(E,U,X){let N=document.createElement("canvas");N.width=E,N.height=U,X(N.getContext("2d"),E,U);let F=new on(N);return F.colorSpace=Ct,F.anisotropy=8,F}function s(E,U){return n(512,512,(X,N,F)=>{X.fillStyle=E,X.fillRect(0,0,N,F);for(let y=0;y<260;y++){let P=t()*F,L=2+t()*9,O=.004+t()*.012,z=t()*6;X.strokeStyle=t()<.7?U:"rgba(190,110,60,.14)",X.lineWidth=.5+t()*2.2,X.beginPath();for(let D=0;D<=N;D+=8)X.lineTo(D,P+Math.sin(D*O+z)*L);X.stroke()}})}let r=s("#4a1c0e","rgba(20,4,0,.45)"),o=new At({map:r,roughness:.38,clearcoat:.6,clearcoatRoughness:.25}),a=new At({color:7211784,roughness:.32,clearcoat:.8,clearcoatRoughness:.2}),c=new It({color:14724424,metalness:1,roughness:.3}),l=new It({color:9067044,metalness:.95,roughness:.34}),u=(E,U=.6,X={})=>new It(Object.assign({color:E,roughness:U},X)),f=new At({color:15855592,roughness:.12,clearcoat:1});function h(E,U,X=0,N=0,F=0,y=i){let P=new et(E,U);return P.position.set(X,N,F),P.castShadow=P.receiveShadow=!0,y.add(P),P}let d=(E,U,X,N=.02)=>new lo(E,U,X,3,Math.min(N,E/2.1,U/2.1,X/2.1)),p=(E,U=48)=>new Vn(E.map(X=>new ge(X[0],X[1])),U),_=E=>new Qe(E,24,18),m=(E,U,X,N=24)=>new Ft(E,U,X,N),g=(E,U,X,N,F,y,P)=>{let L=h(new mt(E,U,10,48),X,N,F,y,P);return L.rotation.x=Math.PI/2,L},M=(E=0,U=0,X=0)=>{let N=new He;return N.position.set(E,U,X),i.add(N),N};function I(E,U,X,N=.1){let F=M();h(d(E,U,.09),c,0,0,0,F);let y=h(new Ut(E-.07,U-.07),new It({map:X,roughness:.55,metalness:.15,emissive:16777215,emissiveMap:X,emissiveIntensity:N,envMapIntensity:.4}),0,0,.047,F);return y.castShadow=!1,F}function R(){let E=M(0,3.6,-1.17);h(d(3.12,.96,.07,.03),c,0,0,-.04,E),E.add(xn(3.04,.88,(N,F,y,P)=>{zn(N,0,0,F,y,y*.19),N.strokeStyle=gn(200),N.lineWidth=5,N.strokeRect(y*.23,y*.23,F-y*.46,y*.54),["\u5149","\u6D41","\u5FB7"].forEach((L,O)=>jn(N,L,F/2+(O-1)*y*.66,y*.51,y*.49));for(let L of[-1,1]){let O=F/2+L*y*1.3;bi(N,O,y/2,y*.12),ar(N,O,y*.34,y*.09,L,y*.035,200,1.5),ar(N,O,y*.66,y*.09,-L,y*.035,200,-1.5)}},{depth:.085}));let U=xn(2.2,.55,(N,F,y)=>{let P=F/2,L=y*.62,O=y*.25;for(let z=-6;z<=6;z++){let D=-Math.PI/2+z*.29;ho(N,P+Math.cos(D)*O*.9,L+Math.sin(D)*O*.9,D,y*(z%2?.24:.34),y*.05,200)}N.fillStyle=gn(230),N.beginPath(),N.arc(P,L,O,0,7),N.fill(),ar(N,P,L,O*.72,1,O*.16,110);for(let z of[-1,1])Ln(N,P+z*O*1.3,y*.8,P+z*F*.47,y*.88,y*.11,5),ar(N,P+z*O*1.9,y*.6,y*.17,z,y*.07,220,2)},{cut:(N,F,y)=>{N.moveTo(0,y),N.quadraticCurveTo(F*.28,y*.55,F*.38,y*.2),N.quadraticCurveTo(F/2,-y*.2,F*.62,y*.2),N.quadraticCurveTo(F*.72,y*.55,F,y)},depth:.07});U.position.set(0,4.34,-1.17),i.add(U),[["\u7956\u529F\u5B97\u5FB7\u5343\u5E74\u76DB",1.93],["\u5B50\u5B5D\u5B6B\u8CE2\u842C\u4EE3\u69AE",-1.93]].forEach(([N,F])=>{let y=M(F,2.45,-1.02);h(d(.56,3.1,.07,.03),c,0,0,-.04,y),y.add(xn(.5,3.04,(P,L,O)=>{zn(P,0,0,L,O,L*.17),[...N].forEach((z,D)=>{let v=O*.1+D*O*.8/6;jn(P,z,L/2,v,L*.52)})},{depth:.07}))});let X=xn(3.3,1,(N,F,y,P)=>{N.strokeStyle=gn(230),N.lineWidth=12,N.strokeRect(4,4,F-8,y*.1),p0(N,8,y*.165,F-8,y*.165,y*.025),Ln(N,20,y*.31,F-20,y*.31,y*.09,14),bi(N,F/2,y*.37,y*.15);for(let L of[-1,1]){let O=F/2+L*F*.445;Ln(N,O,y*.36,O,y*.96,y*.085,4),bi(N,O,y*.37,y*.1),Ln(N,O-L*F*.04,y*.45,F/2+L*F*.14,y*.36,y*.05,8)}},{depth:.06,cut:(N,F,y)=>{N.moveTo(0,0),N.lineTo(F,0),N.lineTo(F,y),N.lineTo(F*.9,y),N.bezierCurveTo(F*.91,y*.55,F*.8,y*.6,F*.72,y*.44),N.bezierCurveTo(F*.66,y*.58,F*.56,y*.38,F*.5,y*.56),N.bezierCurveTo(F*.44,y*.38,F*.34,y*.58,F*.28,y*.44),N.bezierCurveTo(F*.2,y*.6,F*.09,y*.55,F*.1,y),N.lineTo(0,y),N.closePath()}});X.position.set(0,2.5,-1.07),i.add(X)}function w(E,U,X,N,F){h(d(E,.11,U,.03),o,0,X-.055,F),h(d(E-.06,.03,.03),c,0,X-.115,F+U/2-.02);let y=E-.3,P=xn(y,.4,(O,z,D)=>{zn(O,0,0,z,D,D*.2);for(let v of[-1,1])Ln(O,z/2+v*D*.45,D/2,z/2+v*(z/2-D*.4),D/2,D*.14,6);O.fillStyle="#000",O.beginPath(),O.arc(z/2,D/2,D*.34,0,7),O.fill(),O.strokeStyle=gn(230),O.lineWidth=D*.04,O.stroke(),O.fillStyle=gn(255),O.font=D*.46+"px Tho, serif",O.textAlign="center",O.textBaseline="middle",O.fillText("\u58FD",z/2,D/2)},{depth:.045});P.position.set(0,X-.33,F+U/2-.09),i.add(P);let L=X-.1-N;for(let O of[-1,1])for(let z of[-1,1]){let D=O*(E/2-.14),v=F+z*(U/2-.13);h(d(.17,L,.17,.05),o,D,N+L/2,v);for(let C of[X-.56,N+.3])h(d(.2,.05,.2,.02),c,D,C,v);h(d(.26,.13,.26,.06),c,D,N+.065,v)}}w(3.9,1.5,0,-1.9,-.45),w(3,.95,-.82,-1.9,.9),R();function x(E,U,X,N){let F=new yn;return F.moveTo(0,0),F.quadraticCurveTo(U,E*.45,0,E),F.quadraticCurveTo(-U,E*.45,0,0),h(new Qs(F,12),X,0,0,0,N)}let A=n(512,512,(E,U,X)=>{E.fillStyle="#c8913c",E.fillRect(0,0,U,X);for(let N=0;N<1400;N++)E.fillStyle=t()<.5?"rgba(90,50,10,.07)":"rgba(255,225,150,.06)",E.beginPath(),E.arc(t()*U,t()*X,1+t()*7,0,7),E.fill()}),H=n(1024,256,(E,U,X)=>{E.fillStyle="#666",E.fillRect(0,0,U,X),E.lineCap="round";for(let N of[X*.18,X*.82])p0(E,0,N,U,N,7);for(let N=0;N<6;N++){let F=(N+.5)*(U/6);bi(E,F,X/2,X*.2),ar(E,F+U/12,X/2,X*.16,N%2?1:-1,12,220)}});H.colorSpace=Si,H.wrapS=Gn;let B=new At({map:A,metalness:1,roughness:.24,clearcoat:.5,clearcoatRoughness:.15,envMapIntensity:1.7}),Q=B.clone();Q.bumpMap=H,Q.bumpScale=6;let ne=(E,U,X,N,F,y=40)=>{let P=new Ot(E.map(v=>new J(...v))),L=new Ht(P,y,1,14),O=L.attributes.position,z=new J,D=new J;for(let v=0;v<=y;v++){P.getPointAt(v/y,D);let C=U+(X-U)*(v/y);for(let S=0;S<=14;S++){let b=v*15+S;z.fromBufferAttribute(O,b).sub(D).multiplyScalar(C).add(D),O.setXYZ(b,z.x,z.y,z.z)}}return h(L,N,0,0,0,F)};{let E=M(0,0,-.45);h(d(.62,.06,.4),o,0,.03,0,E),h(d(.54,.05,.34),c,0,.085,0,E);for(let U=0;U<3;U++){let X=U*Math.PI*2/3+Math.PI/2,N=Math.cos(X),F=Math.sin(X);ne([[N*.15,.36,F*.15],[N*.22,.27,F*.22],[N*.17,.17,F*.17],[N*.21,.12,F*.21]],.055,.028,B,E,20),h(_(.045),B,N*.19,.3,F*.19,E)}h(p([[0,.26],[.15,.27],[.25,.34],[.29,.44],[.26,.53],[.2,.58],[.2,.62],[.255,.65],[.26,.68],[.22,.69]],96),Q,0,0,0,E);for(let U of[.34,.58,.66])g(U===.34?.25:U===.58?.205:.262,.012,c,0,U,0,E);h(p([[.23,.68],[.2,.74],[.13,.81],[.06,.85],[.06,.88],[0,.88]],96),Q,0,0,0,E);for(let U of[-1,1])ne([[U*.24,.54,0],[U*.37,.6,0],[U*.39,.73,0],[U*.3,.79,0],[U*.26,.69,0]],.036,.022,B,E),h(_(.03),B,U*.39,.73,0,E);h(_(.065),B,0,.93,-.01,E).scale.set(1,.85,1.25),h(_(.048),B,0,1,.07,E),h(_(.026),B,0,.985,.115,E);for(let U of[-1,1])h(new an(.016,.05,10),B,U*.03,1.052,.06,E).rotation.z=-U*.5,ne([[U*.04,.93,.05],[U*.05,.875,.09]],.022,.018,B,E,8);ne([[0,.94,-.08],[0,1.02,-.13],[0,1.08,-.08]],.028,.008,B,E,16)}for(let E of[-1,1]){let U=M(E*.82,0,-.3);U.scale.set(E<0?1:-1,1,1),h(d(.42,.05,.28),o,0,.025,0,U),h(new Qe(.15,40,20,0,Math.PI*2,0,Math.PI/2),Q,-.01,.07,0,U).scale.set(1.15,.6,.85),g(.15,.014,B,-.01,.07,0,U).scale.set(1.15,.85,1),ne([[.13,.085,0],[.2,.1,0],[.235,.15,0]],.032,.026,B,U,12),h(_(.035),B,.245,.16,0,U).scale.set(1.3,.9,1);for(let[X,N]of[[.1,.11],[-.1,.11],[.1,-.11],[-.1,-.11]])h(_(.035),B,X,.07,N,U).scale.y=.6;for(let X of[-.045,.045]){ne([[.02,.15,X],[-.035,.37,X],[0,.6,X]],.015,.022,B,U,16);for(let N of[-.04,0,.04])ne([[.02,.165,X],[.085,.15,X+N]],.01,.004,B,U,6)}h(_(.13),Q,-.03,.66,0,U).scale.set(1.25,.82,.8);for(let X of[-1,1])for(let N=0;N<6;N++){let F=x(.3-N*.018,.05,B,U);F.position.set(.03-N*.012,.73-N*.028,X*(.095+N*.004)),F.rotation.z=1.85+N*.1,F.rotation.y=X*.12}for(let X=-2;X<=2;X++)ne([[-.14,.66,X*.02],[-.27,.62,X*.04],[-.34,.5+Math.abs(X)*.02,X*.055]],.022,.004,B,U,16);ne([[.06,.69,0],[.18,.8,0],[.11,.93,0],[.07,1.05,0],[.12,1.13,0]],.052,.022,B,U,48),h(_(.037),B,.13,1.14,0,U).scale.x=1.3,ne([[.16,1.138,0],[.3,1.1,0]],.017,.003,B,U,10);for(let X of[-.028,.028])h(_(.008),u(1707269,.2),.145,1.15,X,U);ne([[.11,1.175,0],[.06,1.2,0],[.01,1.18,0]],.009,.003,B,U,10);for(let X=0;X<5;X++){let N=new He;N.position.set(.3,1.09,0),N.rotation.y=X*1.26,U.add(N),x(.085,.035,B,N).rotation.x=.5}h(_(.018),c,.3,1.11,0,U)}for(let E of[-1.5,1.5]){let U=M(E,0,-.66);h(p([[0,0],[.13,0],[.135,.04],[.085,.08],[.082,.5],[.115,.58],[.12,.6],[.095,.6],[.075,.52]],64),Q,0,0,0,U);for(let X of[.09,.3,.48])g(.087,.009,c,0,X,0,U);for(let X=0;X<9;X++){let N=X*2.4,F=.015+X%3*.018;h(m(.005,.005,.45,6),u(9198124,.9),Math.cos(N)*F,.68,Math.sin(N)*F,U).rotation.set(Math.sin(N)*F*1.4,0,-Math.cos(N)*F*1.4)}}let $=new J(0,0,.02);{let E=M($.x,0,$.z);gu({parent:E,mat:Q,matNoi:B}),h(m(.2,.2,.02,48),u(9274745,1),0,.29,0,E)}let K=[],Y=n(64,128,E=>{let U=E.createRadialGradient(32,86,2,32,76,52);U.addColorStop(0,"rgba(255,255,230,1)"),U.addColorStop(.3,"rgba(255,200,80,.95)"),U.addColorStop(.65,"rgba(255,110,20,.45)"),U.addColorStop(1,"rgba(255,80,0,0)"),E.fillStyle=U,E.beginPath(),E.moveTo(32,4),E.bezierCurveTo(44,46,62,70,56,96),E.bezierCurveTo(48,128,16,128,8,96),E.bezierCurveTo(2,70,20,46,32,4),E.fill()});for(let E of[-1.2,1.2]){let U=M(E,0,-.18);h(p([[0,0],[.18,0],[.185,.03],[.15,.06],[.16,.09],[.07,.14],[.035,.22],[.055,.27],[.095,.33],[.09,.38],[.04,.44],[.03,.52],[.05,.56],[.03,.6],[.035,.66],[.13,.71],[.135,.735],[.11,.735],[0,.72]],80),B,0,0,0,U);for(let[F,y]of[[.165,.05],[.095,.355],[.133,.728]])g(F,.01,c,0,y,0,U);h(m(.056,.06,.46,32),u(11735564,.35,{emissive:2753024}),0,.96,0,U),h(m(.004,.004,.04,6),u(2236962,1),0,1.21,0,U);let X=new yi(new si({map:Y,blending:os,depthWrite:!1,color:16763024}));X.center.set(.5,.15),X.position.set(0,1.21,0),X.scale.set(.1,.22,1),U.add(X);let N=new vi(16752704,1.6,5,1.8);N.position.set(0,1.35,.2),U.add(N),K.push({f:X,l:N,p:E})}let te={},ie=(E,U)=>{let X=new He;U(X),X.visible=!1,i.add(X),te[E]={g:X,t:0}},ae=u(3107626,.55,{side:ft});ie("hoa",E=>{h(p([[0,0],[.11,0],[.16,.12],[.17,.24],[.07,.4],[.065,.5],[.11,.55],[.085,.55],[0,.5]]),f,-1.66,0,-.1,E);let N=u(15899572,.5,{side:ft}),F=u(16773870,.5,{side:ft});[[0,1.3,0],[-.22,1.08,.06],[.2,1.12,.03],[-.06,.96,.17],[.14,.9,.16]].forEach(([y,P,L],O)=>{h(new Ht(new vs(new J(-1.66,.45,-.1),new J(-1.66+y*.2,.8,-.1+L*.3),new J(-1.66+y,P,-.1+L)),16,.011,6),ae,0,0,0,E);let z=new He;z.position.set(-1.66+y,P,-.1+L),z.rotation.x=.35,E.add(z);for(let D=0;D<2;D++)for(let v=0;v<8;v++){let C=new He;C.rotation.y=v/8*Math.PI*2+D*.4,z.add(C);let S=x(.15-D*.03,.07,O%3===2?F:N,C);S.rotation.x=1.05-D*.6}h(_(.028),u(15254842,.6),0,.02,0,z)});for(let y=0;y<6;y++){let P=new He;P.position.set(-1.66,.55,-.1),P.rotation.y=y*1.1,E.add(P),x(.36,.13,ae,P).rotation.x=.9+y%2*.35}});function W(E,U,X,N,F){h(p([[0,0],[N*.5,0],[N*.3,.05],[N*.25,.13],[N,.17],[N*1.05,.2],[N*.95,.2],[0,.18]]),l,E,U,X,F)}ie("qua",E=>{W(1.64,0,-.1,.3,E),h(_(.15),u(11122746,.55),1.64,.34,-.1-.04,E);for(let N=0;N<5;N++){let F=new vs(new J(-.2,.08,0),new J(0,-.05,0),new J(.2,.1,0)),y=h(new Ht(F,16,.036,10),u(14267946,.45),1.64+(N-2)*.012,.23,-.1+.08+N*.04,E);y.rotation.y=(N-2)*.09}[[-.17,.27,.07,15235343],[.18,.27,.06,15235343],[.1,.42,.03,12788250],[-.11,.42,.02,14239772]].forEach(([N,F,y,P])=>h(_(.08),u(P,.45),1.64+N,F,-.1+y,E))}),ie("tra",E=>{h(d(.62,.035,.24),a,-.62,.018,.14,E);for(let U of[-1,0,1]){let X=-.62+U*.19;h(p([[0,0],[.04,0],[.07,.1],[.062,.1],[.038,.015],[0,.015]]),f,X,.035,.14,E),h(m(.058,.058,.004),u(U?9071134:12572902,.05),X,.115,.14,E)}}),ie("ruou",E=>{h(p([[0,0],[.09,0],[.13,.08],[.13,.18],[.04,.31],[.033,.42],[.05,.45],[0,.45]]),f,.95,0,.1,E),g(.128,.008,c,.95,.13,.1,E),h(_(.038),a,.95,.47,.1,E),h(d(.5,.035,.2),a,.52,.018,.17,E);for(let U of[-1,0,1])h(p([[0,0],[.028,0],[.05,.075],[.043,.075],[.025,.012],[0,.012]]),f,.52+U*.15,.035,.17,E)});let q=-.82;ie("banh",E=>{let U=u(3495711,.7),X=u(14272906,.8);[[0,0],[0,.13]].forEach(([,N],F)=>{let y=new He;y.position.set(-1.1,q+.065+N,.82),y.rotation.y=F*.3,E.add(y),h(d(.38,.125,.38,.025),U,0,0,0,y);for(let P of[-.09,.09])h(d(.014,.135,.39),X,P,0,0,y),h(d(.39,.135,.014),X,0,0,P,y)}),W(-.62,q,1.14,.17,E),[[0,.24,0],[-.07,.23,.04],[.07,.23,.04],[0,.23,-.07],[0,.31,0]].forEach(([N,F,y],P)=>h(m(.055,.06,.055),u(P%2?13212245:14200938,.65),-.62+N,q+F,1.14+y,E))}),ie("co",E=>{h(m(.6,.57,.035,64),l,.05,q+.018,.88,E),g(.59,.016,c,.05,q+.04,.88,E);let U=(X,N,F,y)=>{h(p([[0,0],[F*.6,0],[F,.05],[F*.93,.055],[F*.55,.018],[0,.018]]),f,X,q+.035,N,E),y(X,q+.06,N)};U(-.2,.74,.21,(X,N,F)=>{let y=h(_(.14),u(12595228,.75),X,N-.01,F,E);y.scale.y=.62;for(let P=0;P<90;P++){let L=t()*6.28,O=Math.sqrt(t())*.13;h(_(.011),u(13910826,.6),X+Math.cos(L)*O,N-.01+.087*Math.sqrt(Math.max(0,1-(O/.14)**2)),F+Math.sin(L)*O,E).castShadow=!1}}),U(.26,.86,.27,(X,N,F)=>{let y=new At({color:13208108,roughness:.42,clearcoat:.5}),P=(L,O,z,D,v,C,S)=>{let b=h(_(L),y,X+v,N+C,F+S,E);return b.scale.set(O,z,D),b};P(.12,1.3,.8,.95,.02,.08,0),P(.06,1,.9,.9,.16,.1,0);for(let L of[-1,1])P(.075,1.35,.6,.3,.03,.13,L*.1).rotation.z=.45;h(new Ht(new Ot([new J(X-.08,N+.1,F),new J(X-.155,N+.16,F),new J(X-.165,N+.215,F)]),14,.028,10),y,0,0,0,E),P(.034,1.15,1,.85,-.172,.222,0),h(new an(.01,.035,8),y,X-.218,N+.216,F,E).rotation.z=Math.PI/2+.15,h(_(.022),u(10292504,.7),X-.232,N+.206,F,E),h(_(.016),u(10295826,.7),X-.17,N+.257,F,E).scale.set(1.5,.8,.4)}),U(-.28,1.08,.13,(X,N,F)=>{for(let y=0;y<6;y++)h(m(.028,.028,.1),u(13209469,.6),X+(y%3-1)*.06,N+(y>2?.045:0),F,E).rotation.x=Math.PI/2}),U(.18,1.14,.12,(X,N,F)=>{h(_(.075),u(7311156,.7),X,N-.01,F,E).scale.y=.5})}),ie("trau",E=>{W(.98,q,1.16,.2,E);for(let U=0;U<7;U++){let X=new He;X.position.set(.96,q+.205+U*.004,1.16),X.rotation.y=U*.9,E.add(X),x(.18,.11,u(4160812,.5,{side:ft}),X).rotation.x=Math.PI/2-.08}for(let[U,X]of[[0,0],[.07,.04],[-.04,.07]])h(_(.038),u(7114543,.4),.98+U,q+.27,1.14+X,E).scale.y=1.35}),ie("ma",E=>{let U=u(15318335,.75);for(let X=0;X<9;X++){let N=h(d(.3,.018,.22,.004),U,1.24+(t()-.5)*.02,q+.01+X*.02,.74,E);N.rotation.y=(t()-.5)*.15}h(d(.11,.004,.11),u(11735564,.5),1.24,q+.19,.74,E)});for(let E in te)te[E].g.visible=!0;return h(d(2.3,.84,.5),o,0,.42,-.98),h(d(2.32,.03,.52),c,0,.83,-.98),{flames:K}}function Jp({parent:i,mesh:e,vang:t,x:n,y:s,z:r,s:o=.092}){let a=new He;a.position.set(n,s,r),a.scale.setScalar(o),i.add(a);let c=(W,q,E=0,U=0,X=0)=>e(W,q,E,U,X,a),l=t.clone();l.vertexColors=!0,l.metalness=.82,l.roughness=.38,l.emissiveIntensity=.7,l.side=Wn;let u=t.clone();u.color.setHex(14459958),u.roughness=.42;let f=t.clone();f.color.setHex(15380800),f.roughness=.5;let h=t.clone();h.color.setHex(16507808),h.roughness=.2;let d=t.clone();d.color.setHex(3810308),d.roughness=.12,d.emissive=new Be(0);let p=t.clone();p.color.setHex(9067538),p.roughness=.2;let _=t.clone(),m=(W,q)=>Math.exp(-((W/q)**2)),g=(W,q,E,U,X,N)=>m(W-E,X)*m(q-U,N),M=(W,q,E)=>{let U=Math.min(1,Math.max(0,(E-W)/(q-W)));return U*U*(3-2*U)},I=(W,q)=>{if(q<=W[0][0])return W[0][1];for(let E=1;E<W.length;E++)if(q<=W[E][0]){let[U,X]=W[E-1],[N,F]=W[E],y=W[Math.max(0,E-2)][1],P=W[Math.min(W.length-1,E+1)][1],L=(q-U)/(N-U);return .5*(2*X+(F-y)*L+(2*y-5*X+4*F-P)*L*L+(3*X-y-3*F+P)*L*L*L)}return W[W.length-1][1]},R=[[-1.2,.03],[-1.13,.3],[-1,.47],[-.82,.63],[-.6,.79],[-.32,.9],[-.05,.96],[.2,.93],[.45,.95],[.72,.94],[.95,.8],[1.1,.52],[1.2,.02]],w=[[-1.2,.3],[-1.13,.6],[-1,.74],[-.82,.8],[-.6,.85],[-.3,.9],[0,.89],[.25,.95],[.5,.97],[.75,.9],[.95,.72],[1.1,.45],[1.2,.05]],T=[[-1.2,.02],[-.9,.2],[-.6,.45],[-.2,.82],[.2,1.05],[.6,1.08],[.95,.85],[1.2,.05]],x=W=>-.615-.3*W*W+.012*Math.cos(W*20)*m(W,.12);function A(W,q){let E=Math.abs(W),U=0;U+=.11*g(E,q,.38,.33,.27,.085),U+=.035*g(W,q,0,.36,.11,.1),U-=.018*g(E,q,.072,.38,.024,.09),U+=.045*g(E,q,.34,.66,.26,.19);for(let[L,O]of[[.6,.009],[.74,.007]])U-=O*m(q-L-.02*Math.cos(W*7),.022)*m(W,.45);U-=.2*g(E,q,.38,.13,.19,.125),U+=.016*g(E,q,.37,-.05,.18,.05),U-=.04*g(E,q,.88,.42,.15,.25),U+=.16*g(E,q,.63,-.1,.15,.11),U-=.11*g(E,q,.58,-.5,.15,.17);let X=M(.36,-.29,q)*M(-.43,-.31,q);U+=X*(.27+.02*m(q-0,.1))*m(W,.075+.055*M(.2,-.3,q)),U+=.1*g(W,q,0,-.27,.095,.075),U+=.14*g(E,q,.14,-.32,.065,.062),U-=.05*m(Math.hypot(E-.14,(q+.32)*1.1)-.095,.018)*M(.12,.17,E),U-=.05*g(E,q,.085,-.395,.045,.02);let N=Math.min(1,Math.max(0,(-.3-q)/.42));q<-.26&&q>-.8&&(U+=(-.1*m(E-(.23+.27*Math.pow(N,.8)),.032)+.055*m(E-(.32+.27*Math.pow(N,.8)),.055))*m(q+.52,.22)),U+=.02*g(E,q,.055,-.49,.022,.06)-.022*g(W,q,0,-.49,.028,.065),U+=.06*g(W,q,0,-.63,.34,.16);let F=x(W),y=M(.34,.2,E),P=F+.066-.018*m(W,.06)+.01*m(E-.09,.06)-.2*W*W;return U+=.11*y*M(P+.012,P-.008,q)*M(F-.004,F+.025,q),U+=.135*M(.31,.1,E)*m(q-(F-.068),.046),U-=.085*M(.34,.26,E)*m(q-F,.014),U-=.035*g(W,q,0,-.775,.2,.038),U-=.03*g(E,q,.33,F,.035,.035),U+=.085*g(W,q,0,-.93,.25,.11),U}let H=(W,q)=>{let E=Math.max(.03,I(R,q)),U=Math.min(.985,Math.abs(W)/E),X=Math.pow(U,1/.86),N=Math.sqrt(1-X*X);return I(w,q)*Math.pow(N,.82)+A(W,q)*M(.2,.7,N)};{let W=Oe?150:240,q=Oe?170:260,E=[],U=[],X=[];for(let F=0;F<=q;F++){let y=F/q*2-1,P=-.1+(y<0?1.1:1.3)*(.6*y+.4*y*y*y),L=Math.max(.001,I(R,P)),O=I(w,P),z=I(T,P);for(let D=0;D<=W;D++){let v=D/W*2-1,C=Math.PI*(.38*v+.62*v*v*v),S=Math.sin(C),b=Math.cos(C),G=L*Math.sign(S)*Math.pow(Math.abs(S),.86),ee=M(.2,.7,b),j=(b>=0?O:-z)*Math.pow(Math.abs(b),.82)+(ee>0?A(G,P)*ee:0);E.push(G,P,j);let ce=Math.abs(G),fe=x(G),ve=1,ye=0;ee>.3&&(ve-=.16*g(ce,P,.63,-.33,.17,.1)+.3*g(ce,P,.38,.2,.17,.06)+.5*m(P-fe,.012)*M(.34,.26,ce)+.55*g(ce,P,.085,-.398,.04,.018),ve-=.16*m(Math.hypot(ce-.14,(P+.32)*1.1)-.095,.016)*M(.12,.17,ce)+.14*m(P+.775,.028)*m(G,.18),P<-.28&&P>-.8&&(ve-=.45*m(ce-(.23+.27*Math.pow(Math.min(1,Math.max(0,(-.3-P)/.42)),.8)),.032)*m(P+.52,.2)),ye=M(.3,.2,ce)*M(fe-.11,fe-.085,P)*M(fe+.075,fe+.045,P)),U.push(ve*(1-.08*ye),ve*(1-.27*ye),ve*(1-.34*ye))}}for(let F=0;F<q;F++)for(let y=0;y<W;y++){let P=F*(W+1)+y,L=P+W+1;X.push(P,P+1,L,L,P+1,L+1)}let N=new at;N.setAttribute("position",new ze(E,3)),N.setAttribute("color",new ze(U,3)),N.setIndex(X),N.computeVertexNormals(),c(N,l)}let B=(W,q,E,U=20,X=N=>Math.pow(1-N,.75)*M(-.15,.12,N)+.04)=>{let N=new Ot(W.map(z=>new J(...z))),F=Oe?4:6;Oe&&(U=Math.max(6,Math.round(U*.55)));let y=new Ht(N,U,1,F),P=y.attributes.position,L=new J,O=new J;for(let z=0;z<=U;z++){N.getPointAt(z/U,O);let D=q*X(z/U);for(let v=0;v<=F;v++){let C=z*(F+1)+v;L.fromBufferAttribute(P,C).sub(O).multiplyScalar(D).add(O),P.setXYZ(C,L.x,L.y,L.z)}}return y.computeVertexNormals(),c(y,E)},Q=7,ne=()=>(Q=Q*16807%2147483647)/2147483647-.5;for(let W of[-1,1]){let q=W*.375,E=.13,U=.215,X=.19,N=H(q,E)-U+.082,F=(z,D,v=0)=>N+Math.sqrt(Math.max(0,(U+v)**2-z*z-D*D)),y=z=>.16*z*W,P=z=>.078*Math.pow(Math.max(0,1-(z/X)**2),.8)+y(z),L=z=>-.044*Math.max(0,1-(z/X)**2)+y(z);c(new Qe(U,40,30),h,q,E,N);let O=(z,D,v,C,S)=>{let b=c(new Qe(U+D,32,8,0,Math.PI*2,0,Math.asin(z/(U+D))),v,q,E,N);b.rotation.x=Math.PI/2-Math.asin(S/U),b.rotation.z=-Math.asin(C/U)};O(.08,.0025,p,-W*.006,.006),O(.042,.0045,d,-W*.006,.006),c(new Qe(.012,10,8),h,q+.016,E+.028,F(.022,.022,.005));for(let[z,D,v]of[[P,1,.1],[L,-1,.078]]){let b=[],G=[],ee=[];for(let fe=0;fe<=7;fe++)for(let ve=0;ve<=36;ve++){let ye=-X*1.12+ve/36*X*2.24,We=fe/7,re=z(ye)+D*v*We,Gt=F(ye,re,.018),ct=Gt*(1-M(.35,1,We))+(H(q+ye,E+re)+.006)*M(.35,1,We);b.push(q+ye,E+re,ct);let wt=1-.14*m(We-.45,.12)*(D>0?1:.5);G.push(wt,wt,wt)}for(let fe=0;fe<7;fe++)for(let ve=0;ve<36;ve++){let ye=fe*37+ve,We=ye+36+1;D>0?ee.push(ye,ye+1,We,We,ye+1,We+1):ee.push(ye,We,ye+1,We,We+1,ye+1)}let j=new at;j.setAttribute("position",new ze(b,3)),j.setAttribute("color",new ze(G,3)),j.setIndex(ee),j.computeVertexNormals(),c(j,l);let ce=[];for(let fe=0;fe<=12;fe++){let ve=-X+fe/12*X*2;ce.push([q+ve,E+z(ve),F(ve,z(ve),.022)])}B(ce,D>0?.017:.0085,D>0?f:p,32,fe=>.45+.55*Math.sin(Math.PI*fe))}{let z=[];for(let D=0;D<=10;D++){let v=-X*.9+D/10*X*1.9,C=P(v)+.033;z.push([q+v,E+C,Math.max(H(q+v,E+C)+.008,F(v,C,.022))])}B(z,.0065,p,24,D=>Math.sin(Math.PI*(.05+.9*D)))}B([[q+W*X*.95,E+y(W*X),F(X*.95,.02,.02)],[q+W*.22,E+.05,H(q+W*.22,E+.05)+.004],[q+W*.29,E+.085,H(q+W*.29,E+.085)-.004]],.008,f,10)}let $=W=>.285+.17*Math.pow(W,.85)-.02*Math.pow(W,6);for(let W of[-1,1])for(let q=0;q<110;q++){let E=q%55/54,U=.11+.56*E+ne()*.02,X=$(E)+ne()*.085*(1-.6*E),N=U+.15+E*.04,F=$(Math.min(1.25,E+.27))+.012+ne()*.03,y=(P,L,O)=>[W*P,L,H(P,L)+O];B([y(U,X,-.006),y((U+N)/2,(X+F)/2+.012,.026),y(N,F,.012)],.016*(1-.45*E*E),f,8)}let K=(W,q)=>H(W,q),Y=u.clone();Y.color.setHex(13670960);for(let W of[-1,1])for(let q=0;q<26;q++){let E=q%13/12,U=.02+E*.17+ne()*.012,X=-.462-E*.035+ne()*.02;B([[W*U,X,K(U,X)-.006],[W*(U+.06),X-.04,K(U+.06,X-.04)+.025],[W*(U+.13),X-.13-E*.03,K(U+.13,X-.13)+.012]],.015,q%3?Y:u,14)}for(let W=0;W<144;W++){let q=W%3,E=(W/3|0)/47-.5,U=E*.56+ne()*.02,X=-.84-q*.08-E*E*.3+ne()*.07,N=Math.sin(W*1.7)*.045,F=1.85-Math.abs(E)*1.4+ne()*.22;B([[U,X,K(U,X)-.02],[U*1.08+N,X-F*.26,1.04-q*.055-E*E*.6],[U*.72-N,X-F*.55,1.14-q*.05-E*E*.4],[U*.4+N*.8,X-F*.8,1.17-q*.045],[U*.14-N*.3,X-F,1.2-q*.04+ne()*.07]],.031,u,34)}for(let W=-5;W<=5;W++){let q=W*.012;B([[q*.9,-.76,K(q,-.76)-.008],[q*.8,-.86,K(q,-.86)+.035],[q*.15,-1.02+Math.abs(q),K(0,-.93)+.075]],.0105,W%2?Y:u,10)}let te=t.clone();te.color.setHex(12159016),te.roughness=.46;for(let W of[-1,1]){for(let q=0;q<14;q++){let E=q/13;B([[W*.9,.72,.46-E*.5],[W*.985,.48-E*.04,.34-E*.46],[W*1,.34-E*.1,.1-E*.46],[W*.9,.2-E*.2,-.3-E*.45]],.024,te,16)}for(let q=0;q<6;q++){let E=q/5;B([[W*.93,.42-E*.08,.4-E*.09],[W*.985,.24-E*.07,.36-E*.07],[W*.96,.08-E*.06,.34-E*.04]],.022,u,12)}}for(let W of[-1,1]){let q=(X,N)=>B(X.map(([F,y,P])=>[W*F,y,P]),N,t,24,()=>1);q([[.94,.14,.14],[1.04,.3,.02],[1.06,.16,-.14],[1.02,-.14,-.08],[.97,-.3,.03],[.93,-.22,.12]],.045),q([[.97,.1,.06],[1,.16,-.03],[.99,-.06,-.05],[.96,-.12,.03]],.03),c(new Qe(.17,20,14),t,W*.945,0,-.01).scale.set(.35,1.45,.9),c(new Qe(.09,16,12),t,W*.93,-.27,.02).scale.set(.5,1.2,.8)}c(new Qe(1,48,32,Math.PI*.94,Math.PI*1.12),te,0,.12,-.1).scale.set(1,1.08,1.02);for(let W=0;W<46;W++){let q=Math.PI*(.6+.8*(W/45)),E=Math.sin(q),U=Math.cos(q);B([[E*.99,.72,U*1.03-.1],[E*1.02,.15,U*1.04-.1],[E*.86,-.42,U*.9-.1],[E*.62,-.72,U*.62-.1]],.035,te,18)}let ie=t.clone();ie.color.setHex(13868084),ie.roughness=.42;let ae=(W,q,E,U,X)=>{let N=[];for(let F=0;F<48;F++){let y=F/48*Math.PI*2,P=Math.sin(y),L=Math.cos(y),O=W+.1*L-.1+U*P,z=I(R,Math.min(1.05,O))+q,D=(L>=0?I(w,Math.min(1.05,O)):I(T,O))+q;N.push(new J(z*Math.sign(P)*Math.pow(Math.abs(P),.86),O,D*Math.sign(L)*Math.pow(Math.abs(L),.82)))}c(new Ht(new Ot(N,!0),160,E,12,!0),X)};ae(.85,.12,.115,0,_),[[1.01,.18,.08],[1.17,.17,.12],[1.31,.07,.15]].forEach(([W,q,E],U)=>{ae(W,q,.12,E,U%2?_:ie),ae(W+.015,q-.006,.12,-E,U%2?ie:_)}),c(new Qe(1.11,56,28,0,Math.PI*2,0,Math.PI/2),_,0,1.17,-.09).scale.set(1,.62,1.08);for(let W of[-1,1]){let q=B([[W*.14,.78,-1.1],[W*.3,.3,-1.2],[W*.34,-.3,-1.13],[W*.42,-.85,-1.08]],.17,ie,24,U=>.55+.45*U),E=q.geometry.attributes.position;for(let U=0;U<E.count;U++)E.setZ(U,-1.14+(E.getZ(U)+1.14)*.45);q.geometry.computeVertexNormals()}{let W=I(w,.97)+.31;for(let q=0;q<8;q++){let E=q/8*6.2832;c(new Qe(.05,10,8),_,Math.cos(E)*.095,1.02+Math.sin(E)*.095,W-.03).scale.set(1,1,.6)}c(new Qe(.07,18,14),h,0,1.02,W)}return a}function $p({parent:i,mesh:e,x:t,y:n,z:s,k:r=1}){let o=new He;o.position.set(t,n,s),o.scale.setScalar(r),i.add(o);let a=(y,P,L,O)=>{let z=document.createElement("canvas");z.width=y,z.height=P,L(z.getContext("2d"),y,P);let D=new on(z);return O&&(D.colorSpace=Ct),D.anisotropy=8,D},c=new It({color:15907912,metalness:.92,roughness:.34,emissive:3810820,side:ft}),l=c.clone();l.color.setHex(12881708),l.roughness=.44;let u=(y,P=5)=>{let L=c.clone();return L.bumpMap=y,L.bumpScale=P,L},f=Oe?56:96,h=(y,P,L=0,O=0,z=0)=>e(y,P,L,O,z,o),d=(y,P,L,O,z,D)=>{let v=h(new Qe(y,Oe?14:24,Oe?10:18),P,L,O,z);return D&&v.scale.set(...D),v},p=(y,P,L,O=c,z=24)=>{let D=new Ot(y.map(G=>new J(...G))),v=new Ht(D,z,1,12),C=v.attributes.position,S=new J,b=new J;for(let G=0;G<=z;G++){D.getPointAt(G/z,b);let ee=P+(L-P)*(G/z);for(let j=0;j<=12;j++){let ce=G*13+j;S.fromBufferAttribute(C,ce).sub(b).multiplyScalar(ee).add(b),C.setXYZ(ce,S.x,S.y,S.z)}}return v.computeVertexNormals(),h(v,O)},_=(y,P,L,O,z,D=Math.PI/2,v=1,C=c)=>{let S=h(new mt(y,P,8,f),C,L,O,z);return S.rotation.x=D,S.scale.y=v,S},m=(y,P,L=0)=>{let O=[],z=[],D=[],v=f,C=y[0][0],S=y[y.length-1][0];y.forEach(([G,ee,j,ce=0])=>{let fe=(G-C)/(S-C);for(let ve=0;ve<=v;ve++){let ye=(ve/v-.5)*6.2832,We=1+L*Math.pow(1-fe,1.6)*(Math.sin(ye*9+.6)*.7+Math.sin(ye*17)*.3);O.push(Math.sin(ye)*ee*We,G,Math.cos(ye)*j*We+ce),z.push(ve/v,fe)}});for(let G=0;G<y.length-1;G++)for(let ee=0;ee<v;ee++){let j=G*(v+1)+ee,ce=j+v+1;D.push(j,j+1,ce,ce,j+1,ce+1)}let b=new at;return b.setAttribute("position",new ze(O,3)),b.setAttribute("uv",new ze(z,2)),b.setIndex(D),b.computeVertexNormals(),h(b,P)},g=.24,M=new Ft(.29*Math.SQRT2,.35*Math.SQRT2,g,4,1).rotateY(Math.PI/4);h(M,c,0,g/2+.035,0).scale.z=.62,h(new tn(.73,.035,.47),l,0,.018,0),h(new tn(.6,.025,.39),c,0,g+.047,0);let I=a(1024,384,(y,P,L)=>{y.fillStyle="#c89530",y.fillRect(0,0,P,L),y.strokeStyle="#5a3a06",y.lineWidth=9,y.strokeRect(14,14,P-28,L-28),y.lineWidth=4,y.strokeRect(34,34,P-68,L-68),y.fillStyle="#4a2e02",y.textAlign="center",y.font="bold 58px serif",y.fillText("QU\u1ED0C C\xD4NG TI\u1EBET CH\u1EBE",P/2,116),y.fillText("H\u01AFNG \u0110\u1EA0O \u0110\u1EA0I V\u01AF\u01A0NG",P/2,190),y.font="bold 100px serif",y.fillText("TR\u1EA6N QU\u1ED0C TU\u1EA4N",P/2,312)},!0),R=h(new Ut(.5,.19),new It({map:I,metalness:.45,roughness:.4,emissive:16777215,emissiveMap:I,emissiveIntensity:.16}),0,g/2+.035,.214);R.rotation.x=-Math.atan(.06*.62/g);let w=g+.06;for(let y of[-1,1])p([[y*.085,w+.42,0],[y*.11,w+.22,.01],[y*.125,w+.05,.015]],.078,.062,c,10),_(.068,.009,y*.118,w+.17,.012),d(.066,c,y*.132,w+.035,.06,[.95,.6,1.75]),p([[y*.135,w+.03,.14],[y*.14,w+.04,.19],[y*.142,w+.085,.185]],.034,.012,c,10),_(.06,.008,y*.132,w+.012,.06,Math.PI/2,1.75);let T=a(1024,512,(y,P,L)=>{y.fillStyle="#808080",y.fillRect(0,0,P,L),y.lineCap="round";let O=(z,D)=>{y.lineWidth=z,y.strokeStyle="#fff",y.beginPath(),D(),y.stroke(),y.lineWidth=z*.4,y.strokeStyle="#222",y.beginPath(),D(),y.stroke()};for(let z=0;z<3;z++)for(let D=-1;D<22;D++)for(let v of[30,19,9])O(5,()=>y.arc(D*50+z%2*25,L-16-z*24,v,Math.PI,0));for(let z=-1;z<7;z++){let D=z*170+60;O(9,()=>{y.moveTo(D,L-92),y.bezierCurveTo(D+20,L-210,D+110,L-230,D+130,L-150),y.bezierCurveTo(D+142,L-100,D+80,L-96,D+78,L-140)}),O(7,()=>{y.arc(D+42,L-150,26,0,4.6)}),O(7,()=>{y.moveTo(D+120,L-100),y.quadraticCurveTo(D+150,L-190,D+182,L-112)})}O(8,()=>{y.moveTo(0,L-6),y.lineTo(P,L-6)}),O(6,()=>{y.moveTo(P*.5,0),y.quadraticCurveTo(P*.54,L*.6,P*.62,L)})});m([[w+.2,.3,.2,.012],[w+.3,.27,.175,.008],[w+.45,.215,.14],[w+.6,.17,.12],[w+.71,.155,.11]],u(T,7),.085),m([[w+.2,.3,.2,.012],[w+.205,.285,.188,.012]],l,.085);let x=new Ut(1,1,16,20),A=x.attributes.position;for(let y=0;y<A.count;y++){let P=A.getX(y)*2,L=.5-A.getY(y),O=.07+.075*L;A.setXYZ(y,P*O+.012*L,w+.69-L*.47,.122+.105*Math.pow(L,1.3)-P*P*.028+Math.sin(P*5)*.006*L)}x.computeVertexNormals(),h(x,u(T,6));for(let y of[-1,1])p([[y*.072,w+.69,.098],[y*.105,w+.48,.14],[y*.155,w+.22,.205]],.006,.006,l,16);let H=a(512,256,(y,P,L)=>{y.fillStyle="#808080",y.fillRect(0,0,P,L),y.strokeStyle="#a8a8a8",y.lineWidth=4;for(let O=0;O<5;O++)for(let z=0;z<9;z++)y.beginPath(),y.arc(z*62+O%2*31,O*56+20,17,.5,5.4),y.stroke()});m([[w+.71,.155,.11],[w+.8,.165,.118],[w+.92,.215,.135],[w+1.01,.23,.13],[w+1.08,.195,.11],[w+1.125,.115,.085],[w+1.15,.065,.065]],u(H,2.5)),m([[w+1.135,.072,.07,.004],[w+1.178,.058,.058,.006]],u(H,3)),_(.059,.006,0,w+1.178,.006,Math.PI/2,1,l),_(.065,.0035,0,w+1.159,.005,Math.PI/2,1,l),_(.073,.007,0,w+1.138,.004),p([[.05,w+1.135,.06],[.105,w+1.05,.112],[.165,w+.92,.112],[.17,w+.78,.09]],.008,.008,l,24);let B=a(512,512,(y,P)=>{y.fillStyle="#666",y.fillRect(0,0,P,P),y.lineCap="round",y.lineJoin="round";let L=(z,D,v="#fff")=>{y.lineWidth=z,y.strokeStyle=v,y.beginPath(),D(),y.stroke()};L(22,()=>y.rect(14,14,P-28,P-28)),L(8,()=>y.rect(44,44,P-88,P-88));let O=()=>{y.moveTo(256,190),y.bezierCurveTo(390,185,420,330,320,385),y.bezierCurveTo(230,435,110,380,125,285),y.bezierCurveTo(135,225,215,235,210,295),y.bezierCurveTo(212,345,300,345,300,295)};L(46,O),L(30,O,"#aaa");for(let z=0;z<26;z++){let D=z/26*6.2832,v=262+Math.cos(D)*130,C=302+Math.sin(D)*88;L(5,()=>y.arc(v,C,14,D-.6,D+2.2))}y.fillStyle="#ddd",y.beginPath(),y.ellipse(256,155,58,52,0,0,7),y.fill();for(let z of[-1,1]){let D=v=>256+z*v;y.fillStyle="#fff",y.beginPath(),y.arc(D(24),142,15,0,7),y.fill(),y.fillStyle="#222",y.beginPath(),y.arc(D(24),143,7,0,7),y.fill(),L(10,()=>{y.moveTo(D(28),108),y.quadraticCurveTo(D(50),70,D(100),66)}),L(7,()=>{y.moveTo(D(58),82),y.lineTo(D(66),56)}),L(6,()=>{y.moveTo(D(20),182),y.bezierCurveTo(D(80),215,D(95),150,D(150),170)});for(let v=0;v<4;v++)L(8,()=>{y.moveTo(D(52),135+v*17),y.quadraticCurveTo(D(92),128+v*24,D(100-v*6),108+v*30)});L(12,()=>{y.moveTo(D(108),300),y.quadraticCurveTo(D(160),270,D(168),232)});for(let v of[-20,0,20])L(6,()=>{y.moveTo(D(166),238),y.lineTo(D(168+v),206)});for(let[v,C]of[[165,100],[172,368]])L(7,()=>y.arc(D(v),C,24,.3,5.4)),L(6,()=>y.arc(D(v-4),C+3,10,.3,5.4))}L(8,()=>y.arc(256,178,26,.2,2.94),"#333"),L(7,()=>y.arc(256,160,12,3.3,6.1),"#333");for(let z=0;z<7;z++)for(let D of[30,17])L(5,()=>y.arc(76+z*60,462,D,Math.PI,0))}),Q=new Ut(.19,.175,12,12),ne=Q.attributes.position;for(let y=0;y<ne.count;y++){let P=ne.getX(y);ne.setZ(y,-P*P*1.9+ne.getY(y)*.02)}Q.computeVertexNormals();let $=u(B,9);$.map=a(512,512,y=>{y.drawImage(B.image,0,0),y.globalCompositeOperation="screen",y.fillStyle="#777",y.fillRect(0,0,512,512)},!0),h(Q,$,0,w+.925,.145);for(let y of[-1,1])p([[y*.096,w+.838,.133],[y*.096,w+1.012,.135]],.006,.006,c,4),p([[-.096,w+.925+y*.088,.13],[0,w+.925+y*.088,.15],[.096,w+.925+y*.088,.13]],.006,.006,c,12);m([[w+.7,.166,.122],[w+.745,.168,.124],[w+.79,.17,.122]],l);for(let y of[.703,.787])_(.169,.008,0,w+y,0,Math.PI/2,.73);for(let y=-3;y<=3;y++){let P=y*.36;d(.018,c,Math.sin(P)*.17,w+.745,Math.cos(P)*.126,[1.3,1,.55])}d(.034,c,.085,w+.715,.118,[1,1,.7]),_(.026,.009,.085,w+.715,.143,0);for(let y of[0,1])p([[.085,w+.7,.14],[.09+y*.035,w+.58,.17+y*.004],[.085+y*.055,w+.45,.175]],.014,.008,c,16);let K=new Ut(1,1,36,24),Y=K.attributes.position;for(let y=0;y<Y.count;y++){let P=Y.getX(y)*2,L=.5-Y.getY(y),O=.2+.15*Math.pow(L,.8);Y.setXYZ(y,P*O,w+1.09-L*1,-.1-.135*L+Math.pow(Math.abs(P),2.2)*.085*(1-L*.6)+Math.sin(P*11+L*2)*.026*L)}K.computeVertexNormals(),h(K,l);let te=y=>new J(...y),ie=(y,P,L,O,z)=>{let D=te(y),v=te(P).normalize(),C=new J(0,0,1).addScaledVector(v,-v.z).normalize(),S=new J().crossVectors(v,C).multiplyScalar(L),b=(j,ce,fe=O)=>D.clone().addScaledVector(v,j).addScaledVector(C,Math.cos(ce)*fe).addScaledVector(S,Math.sin(ce)*fe).toArray();[.03,.01,-.01,-.03].forEach((j,ce)=>{let fe=ce===3?.0088:.0102,ve=O+fe*.8;p([b(j,-1.1,ve),b(j,-.15,ve+.006),b(j,.9,ve),b(j,2,ve),b(j-.002,2.9,ve-.002)],fe*1.08,fe*.8,c,18),d(fe*1.12,c,...b(j,-.1,ve+.005)),d(fe*.8,c,...b(j-.002,2.9,ve-.002))});let G=te(b(0,-1.45,O+.016));d(.03,c,G.x,G.y,G.z,[.8,1.35,1]).quaternion.setFromUnitVectors(new J(0,1,0),v),p([b(.028,-1.6,O+.022),b(.05,-2.4,O+.016),b(.04,-3.45,O+.008)],.015,.009,c,12),d(.009,c,...b(.04,-3.45,O+.008)),p([G.toArray(),G.clone().lerp(te(z),.55).toArray(),z],.026,.03,c,10)},ae=(y,P,L,O)=>{let z=(C,S,b,G=[0,0,0])=>C.map((ee,j)=>ee+(S[j]-ee)*b+G[j]);p([y,z(y,P,.5,[Math.sign(y[0])*.012,0,0]),P],.072,.062,c,18),d(.062,c,...P),d(.056,c,...y),p([P,z(P,L,.5),L],.062,.054,c,18);let D=te(L).sub(te(P)).normalize();for(let[C,S]of[[0,.054]]){let b=te(L).addScaledVector(D,-C);h(new mt(S,.006,8,f),l,b.x,b.y,b.z).quaternion.setFromUnitVectors(new J(0,0,1),D)}d(.046,l,...te(L).addScaledVector(D,-.012).toArray()),p([z(P,L,.65,[0,-.025,0]),z(P,O,.6),O],.045,.01,c,16).geometry.computeBoundingBox(),p([P,z(P,O,.6),O],.052,.008,l,16)},W=-.095,q=.215;ae([-.17,w+1.045,0],[-.272,w+.855,.005],[-.178,w+.848,.168],[-.262,w+.64,.04]),p([[W-.008,w+.71,q],[W+.008,w+1.03,q]],.025,.025,c,4);for(let[y,P,L]of[[.71,-.008,.033],[.74,-.0065,.029],[1,.0065,.029],[1.03,.008,.033]])_(L-.006,.007,W+P,w+y,q);d(.02,c,W+.01,w+1.05,q),d(.019,c,W-.01,w+.69,q),ie([W-.001,w+.852,q],[.05,1,0],1,.025,[-.172,w+.848,.172]);let E=te([.228,w+.755,.152]),U=te([.352,w+.03,.07]),X=E.clone().sub(U).normalize(),N=y=>E.clone().lerp(U,y),F=(y,P,L,O,z=c)=>p([N(y).toArray(),N(P).toArray()],L,O,z,8);ae([.17,w+1.045,0],[.292,w+.85,-.012],[.296,w+.718,.112],[.305,w+.55,-.005]),F(.02,.185,.016,.016,l);for(let y of[.04,.165])F(y-.006,y+.006,.02,.02);{let y=N(0);d(.027,c,y.x,y.y,y.z,[1.1,.85,.8]).quaternion.setFromUnitVectors(new J(0,1,0),X)}ie(N(.105).toArray(),X.toArray(),-1,.016,[.292,w+.712,.118]);{let y=N(.2),P=new He;P.position.copy(y),P.quaternion.setFromUnitVectors(new J(0,1,0),X),o.add(P),e(new tn(.11,.022,.04),c,0,0,0,P);for(let L of[-1,1])e(new Qe(.019,14,10),c,L*.06,.006,0,P);e(new Qe(.024,16,12),l,0,-.008,0,P).scale.set(1,1.2,.95)}{let y=N(.21),P=N(1),L=y.distanceTo(P),O=new Ft(.027,.019,L,20),z=h(O,l,...y.clone().lerp(P,.5).toArray());z.scale.z=.6,z.quaternion.setFromUnitVectors(new J(0,1,0),X);for(let D of[.24,.45,.72,.97]){let v=N(D),C=.028-.009*(D-.21),S=_(C,.006,v.x,v.y,v.z);S.quaternion.setFromUnitVectors(new J(0,0,1),X),S.scale.set(1,.65,1)}d(.022,c,P.x,P.y,P.z,[1,1.2,.7])}return p([[0,w+1.13,.004],[0,w+1.24,.014]],.05,.048,c,4),Jp({parent:o,mesh:e,vang:c,x:0,y:w+1.29,z:.022,s:.094}),o}var yM=["2026-02-17","2027-02-06","2028-01-26","2029-02-13","2030-02-02","2031-01-23","2032-02-11","2033-01-31","2034-02-19","2035-02-08","2036-01-28","2037-02-15","2038-02-04","2039-01-24","2040-02-12"],qa=(()=>{let i=new URLSearchParams(location.search).get("tet");if(i==="1")return!0;if(i==="0")return!1;let e=Date.now();return yM.some(t=>{let n=(e-new Date(t+"T00:00:00+07:00"))/864e5;return n>=-30&&n<15})})();var Ke=(i,e,t)=>new J(i,e,t),vu={},Tt=(i,e=.55,t={})=>vu[i+":"+e]||(vu[i+":"+e]=new It(Object.assign({color:i,roughness:e,side:ft},t))),Qp=11,Lt=()=>(Qp=Qp*16807%2147483647)/2147483647;function Ya(){let i=new Map;return{them:(n,s,r,o,a)=>{let c=n.clone();c.applyMatrix4(new $e().compose(r||Ke(0,0,0),o||new vt,a||Ke(1,1,1))),i.has(s)||i.set(s,[]),i.get(s).push(c)},xuat:(n,s,r,o,a=1)=>{let c=new He;c.position.set(s,r,o),c.scale.setScalar(a);for(let[l,u]of i){let f=new et(uo(u,!1),l);f.castShadow=f.receiveShadow=!0,c.add(f),u.forEach(h=>h.dispose())}return n.add(c),c}}}function po(i,e,t,n=14,s=7){let r=new Ot(i),o=new Ht(r,n,1,s),a=o.attributes.position,c=Ke(0,0,0),l=Ke(0,0,0);for(let u=0;u<=n;u++){r.getPointAt(u/n,c);let f=e+(t-e)*(u/n);for(let h=0;h<=s;h++){let d=u*(s+1)+h;l.fromBufferAttribute(a,d).sub(c).multiplyScalar(f).add(c),a.setXYZ(d,l.x,l.y,l.z)}}return o.computeVertexNormals(),o}function m0(i,e=28){let t=new Ot(i.map(l=>Ke(l[0],l[1],0))),n=new Ot(i.map((l,u)=>Ke(u,l[2],l[3]))),s=34,r=[],o=[],a=[];for(let l=0;l<=s;l++){let u=t.getPoint(l/s),f=n.getPoint(l/s);for(let h=0;h<=e;h++){let d=h/e*Math.PI*2;r.push(u.x,u.y+Math.sin(d)*Math.max(.001,f.y),Math.cos(d)*Math.max(.001,f.z)),o.push(l/s,h/e)}}for(let l=0;l<s;l++)for(let u=0;u<e;u++){let f=l*(e+1)+u,h=f+e+1;a.push(f,h,f+1,h,h+1,f+1)}let c=new at;return c.setAttribute("position",new ze(r,3)),c.setAttribute("uv",new ze(o,2)),c.setIndex(a),c.computeVertexNormals(),c}function mo(i,e,t,n=.5){let s=new Ut(1,1,4,7),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)*2,c=r.getY(o)+.5,l=e*Math.pow(Math.sin(Math.PI*Math.min(.97,.06+c*.94)),n);r.setXYZ(o,a*l*.5,t*i*c*c+a*a*l*.28,c*i)}return s.computeVertexNormals(),s}var qn=(i,e,t)=>new vt().setFromEuler(new Zn(i,e,t,"YXZ")),xu;function vM(){if(xu)return xu;let i=[];return(Oe?[[14,.062,.05],[12,.05,-.35],[9,.038,-.75],[6,.026,-1.15]]:[[22,.064,.08],[20,.056,-.18],[16,.048,-.45],[13,.039,-.75],[9,.03,-1.05],[6,.022,-1.35]]).forEach(([t,n,s],r)=>{for(let o=0;o<t;o++){let a=mo(n*(.9+Lt()*.2),.0125,.34,.6);a.applyMatrix4(new $e().compose(Ke(0,r*.0045,0),qn(s+(Lt()-.5)*.14,o/t*6.2832+r*.31,0),Ke(1,1,1))),i.push(a)}}),xu=uo(i,!1),xu}function em(i){let e=mo(i,i*.62,.12,.7),t=e.attributes.position;for(let n=0;n<t.count;n++){let s=t.getZ(n)/i;t.setX(n,t.getX(n)*(1+Math.sin(s*19)*.22))}return e}function Mu(i,e,t,n,s,r){let o=Ya(),a=Tt(15659244,.14),c=Tt(4155942),l=Tt(3496223,.6),u=Tt(r,.5,{emissive:r,emissiveIntensity:.1}),f=Tt(13214236,.6);return o.them(new Vn([[0,0],[.075,0],[.085,.015],[.115,.11],[.085,.21],[.052,.28],[.05,.31],[.085,.36],[.07,.36],[0,.33]].map(d=>new ge(...d)),32),a),o.them(new mt(.11,.008,6,32),Tt(2772879,.3),Ke(0,.115,0),qn(1.5708,0,0)),Mu.L.forEach(([d,p,_],m)=>{let g=Ke(d*.1,.3,_*.1),M=Ke(d,p,_),I=g.clone().lerp(M,.55).add(Ke(d*.12,0,.02));o.them(po([g,I,M],.008,.0055,8,5),c);let R=qn(.55+_*1.6,0,-d*1.5),w=1.05+m*7%5*.07;o.them(vM(),u,M,R,Ke(w,w,w)),o.them(new Qe(.012,10,8),f,M.clone().add(Ke(0,.028,0).applyQuaternion(R)),R,Ke(1,.6,1));for(let T=0;T<3;T++){let x=g.clone().lerp(M,.3+T*.2);o.them(em(.11-T*.015),l,x,qn(-.15-Lt()*.3,m*1.9+T*2.3,0))}}),o.xuat(i,e,t,n,s)}Mu.L=[[0,.83,0],[-.13,.74,.04],[.14,.73,.02],[-.07,.66,.1],[.08,.62,.1],[-.18,.6,-.02],[.19,.57,-.01],[-.01,.54,.13],[-.09,.79,-.06],[.09,.8,-.05]];function MM(){let i=[[-.075,.098,0,-.01,.092,0,.082,.088,.03],[-.01,.094,0,.085,.102,0,.088,.058,.035],[.085,.104,0,.158,.15,0,.042,.012,.03],[-.075,.115,0,-.14,.178,0,.056,.027,.04],[-.14,.178,0,-.15,.228,0,.027,.021,.02],[-.15,.232,0,-.174,.229,0,.028,.018,.014]];for(let e of[-1,1])i.push([.045,.085,e*.062,-.022,.05,e*.082,.048,.022,.018],[-.022,.05,e*.082,.062,.024,e*.09,.019,.012,.014],[.062,.024,e*.09,.135,.02,e*.06,.011,.008,.008],[.135,.02,e*.06,.168,.014,e*.072,.007,.003,.004],[.135,.02,e*.06,.17,.016,e*.048,.007,.003,.004],[-.068,.128,e*.07,-.018,.096,e*.092,.029,.019,.012],[-.018,.096,e*.092,.035,.138,e*.09,.02,.016,.007],[.035,.138,e*.09,.052,.192,e*.064,.015,.005,.007],[.02,.133,e*.086,.08,.166,e*.058,.012,.004,.007]);return i}var fo;function SM(){if(fo)return fo;let i=MM(),e=Oe?.0068:.0048,t=[-.24,-.012,-.15],n=[Math.ceil(.44/e),Math.ceil(.35/e),Math.ceil(.3/e)],s=(w,T,x)=>{let A=1;for(let[H,B,Q,ne,$,K,Y,te,ie]of i){let ae=ne-H,W=$-B,q=K-Q,E=Math.max(0,Math.min(1,((w-H)*ae+(T-B)*W+(x-Q)*q)/(ae*ae+W*W+q*q))),U=Math.hypot(w-H-ae*E,T-B-W*E,x-Q-q*E)-(Y+(te-Y)*E),X=Math.max(ie-Math.abs(A-U),0)/ie;A=Math.min(A,U)-X*X*ie*.25}return A},r=[n[0]+1,n[1]+1,n[2]+1],o=new Float32Array(r[0]*r[1]*r[2]),a=(w,T,x)=>w+r[0]*(T+r[1]*x),c=4,l=c*e*1.6;for(let w=0;w<r[2];w+=c)for(let T=0;T<r[1];T+=c)for(let x=0;x<r[0];x+=c){let A=s(t[0]+(x+1.5)*e,t[1]+(T+1.5)*e,t[2]+(w+1.5)*e),H=Math.abs(A)<l;for(let B=w;B<Math.min(w+c,r[2]);B++)for(let Q=T;Q<Math.min(T+c,r[1]);Q++)for(let ne=x;ne<Math.min(x+c,r[0]);ne++)o[a(ne,Q,B)]=H?s(t[0]+ne*e,t[1]+Q*e,t[2]+B*e):A}let u=new Int32Array(o.length).fill(-1),f=[],h=[],d=[],p=[],_=[],m=new Be(16174942),g=new Be(15376926),M=new Be(11821068),I=new Be,R=(w,T,x)=>Math.sin(w*131+Math.sin(x*97)*2)*Math.sin(T*117+Math.sin(w*83)*2)*Math.sin(x*143+Math.sin(T*71)*2);for(let w=0;w<n[2];w++)for(let T=0;T<n[1];T++)for(let x=0;x<n[0];x++){let A=0,H=0,B=0,Q=0;for(let ae=0;ae<3;ae++)for(let W=0;W<2;W++)for(let q=0;q<2;q++){let E=[x,T,w],U=[x,T,w];E[(ae+1)%3]+=W,E[(ae+2)%3]+=q,U[(ae+1)%3]+=W,U[(ae+2)%3]+=q,U[ae]++;let X=o[a(...E)],N=o[a(...U)];if(X<0!=N<0){let F=X/(X-N);A+=E[0]+(U[0]-E[0])*F,H+=E[1]+(U[1]-E[1])*F,B+=E[2]+(U[2]-E[2])*F,Q++}}if(!Q)continue;let ne=t[0]+A/Q*e,$=t[1]+H/Q*e,K=t[2]+B/Q*e,Y=.002,te=Ke(s(ne+Y,$,K)-s(ne-Y,$,K),s(ne,$+Y,K)-s(ne,$-Y,K),s(ne,$,K+Y)-s(ne,$,K-Y)).normalize();u[a(x,T,w)]=f.length/3,f.push(ne,$,K),h.push(te.x,te.y,te.z),p.push(ne*4,K*4);let ie=Math.max(0,Math.min(1,1-s(ne+te.x*.016,$+te.y*.016,K+te.z*.016)/.016));I.copy(m).lerp(g,Math.max(0,Math.min(1,.55+te.y*.6+R(ne*.35,$*.35,K*.35)*.9))),I.lerp(M,Math.min(1,ie*1.25+Math.max(0,R(ne*.55+3,$*.55,K*.55))*.75+($>.213?.12:0))),I.multiplyScalar(1+R(ne*2.6,$*2.6,K*2.6)*.09),d.push(I.r,I.g,I.b)}for(let w=0;w<n[2];w++)for(let T=0;T<n[1];T++)for(let x=0;x<n[0];x++)for(let A=0;A<3;A++){let H=[x,T,w],B=(A+1)%3,Q=(A+2)%3;if(!H[B]||!H[Q])continue;let ne=[x,T,w];ne[A]++;let $=o[a(...H)]<0;if($===o[a(...ne)]<0)continue;let K=[[1,1],[0,1],[0,0],[1,0]].map(([Y,te])=>{let ie=[x,T,w];return ie[B]-=Y,ie[Q]-=te,u[a(...ie)]});$||K.reverse(),_.push(K[0],K[1],K[2],K[0],K[2],K[3])}fo=new at;for(let[w,T,x]of[["position",f,3],["normal",h,3],["color",d,3],["uv",p,2]])fo.setAttribute(w,new ze(T,x));return fo.setIndex(_),fo}function tm(i,e,t,n,s=1){let r=Ya(),o=vu.ga||(vu.ga=new At({vertexColors:!0,roughness:.36,clearcoat:.55,clearcoatRoughness:.22,emissive:2757632})),a=Tt(14260778,.3),c=Tt(12068890,.38),l=Tt(2757126,.25),u=Tt(3104546,.55),f=new He;f.position.set(e,t,n),f.scale.setScalar(s),i.add(f);let h=new et(SM(),o);h.castShadow=h.receiveShadow=!0,f.add(h),r.them(m0([[-.232,.291,.002,.002],[-.21,.296,.008,.008],[-.188,.298,.011,.013]],12),a),r.them(m0([[-.224,.276,.001,.001],[-.205,.279,.005,.006],[-.186,.281,.007,.01]],10),a);let d=new yn;d.moveTo(-.2,.308);for(let[m,g]of[[-.203,.327],[-.191,.321],[-.185,.337],[-.174,.324],[-.164,.339],[-.155,.322],[-.143,.329],[-.141,.312],[-.146,.296],[-.17,.314]])d.lineTo(m,g);let p=new $n(d,{depth:.006,bevelThickness:.003,bevelSize:.0025,bevelSegments:2});p.translate(0,0,-.003),r.them(p.index?p:qp(p),c);for(let m of[-1,1])r.them(new mt(.0065,.0017,6,12,3.14159),l,Ke(-.184,.301,m*.0232),qn(0,0,3.14159)),r.them(m0([[-.194,.272,.002,.002],[-.186,.261,.013,.0045],[-.176,.268,.003,.002]],10),c,Ke(0,0,m*.01));let _=Ke(-.233,.284,.004);for(let m=0;m<16;m++){let g=m<6?0:m<11?1:2;r.them(mo(.027-g*.006,.026-g*.005,.6,.5),Tt(12850204,.5),_,qn(-.2-g*.55,m*2.4,0))}for(let m of[-1,1])r.them(em(.045),u,_.clone().add(Ke(.008,-.006,0)),qn(.3,m*1.3,0));return r.xuat(f,.016,-.062,0),f}function nm(i,e,t,n,s=1){let r=Ya(),o=Tt(15659244,.14),a=Tt(13617596,.9),c=Tt(2300950,.8),l=Tt(12851215,.35),u=Tt(4160030,.45),f=Tt(14995274,.3);r.them(new Vn([[0,0],[.04,0],[.066,.012],[.062,.015],[.04,.006],[0,.006]].map(h=>new ge(...h)),28),o),r.them(new Qe(.024,14,8),a,Ke(-.012,.006,.006),null,Ke(1,.45,1));for(let h=0;h<40;h++){let d=Lt()*6.28,p=Lt()*.022;r.them(new Qe(.0016,4,3),c,Ke(-.012+Math.cos(d)*p,.018-p*p*9,.006+Math.sin(d)*p))}for(let h=0;h<3;h++)r.them(po([Ke(.004,.01,-.028+h*.009),Ke(.022,.014,-.02+h*.012),Ke(.04,.012,-.022+h*.016)],.0045,.001,8,6),l);r.them(new Qe(.022,18,8,0,6.2832,1.5708,1.5708),u,Ke(.022,.028,.022)),r.them(new Rn(.021,18),f,Ke(.022,.0282,.022),qn(-1.5708,0,0));for(let h=0;h<4;h++)r.them(new tn(.04,8e-4,.0016),o,Ke(.022,.029,.022),qn(0,h*.7854,0));return r.xuat(i,e,t,n,s)}var _u;function TM(){if(_u)return _u;let i=[];for(let e=0;e<5;e++){let t=mo(.03,.028,.32,.45);t.applyMatrix4(new $e().compose(Ke(0,0,0),qn(-.12,e*1.2566,0),Ke(1,1,1))),i.push(t)}return _u=uo(i,!1),_u}var im=()=>{let i=Lt()*6.2832,e=Lt()*1.9;return qn(e,i,Lt()*6)};function jp(i,e,t,n,s){let r=new Ot(e),o=t?Tt(16765470,.45,{emissive:6965760}):Tt(15889306,.5,{emissive:4852764}),a=Tt(t?14184986:10230848),c=Tt(t?13222444:14173548),l=Tt(6986284,.5);for(let u=0;u<n;u++){let f=r.getPointAt(.12+.88*Lt()).add(Ke((Lt()-.5)*.045,(Lt()-.5)*.045,(Lt()-.5)*.045)),h=qn(.5+Lt()*.9,(Lt()-.5)*2.4,Lt()*6),d=s*(.85+Lt()*.35);i.them(TM(),o,f,h,Ke(d,d,d)),i.them(new Qe(.0065,6,5),a,f.clone().add(Ke(0,.005,0).applyQuaternion(h)),null,Ke(d,d,d)),u%3===0&&i.them(new Qe(.009,8,6),c,r.getPointAt(Lt()).add(Ke((Lt()-.5)*.05,Lt()*.03,(Lt()-.5)*.05)),null,Ke(s,s*1.2,s)),u%5===0&&i.them(mo(.05*s,.02*s,.2,.6),l,f,im())}}function g0(i,e,t,n,s,r,o,a,c){let l=Tt(e?6965802:4860448,.85);for(let u=0;u<r;u++){let f=u*2.4+Lt(),h=s*(u===0?.12:.55+Lt()*.45),d=n*(u===0?1:.55+Lt()*.4),p=[t.clone(),t.clone().add(Ke(Math.cos(f)*h*.3+(Lt()-.5)*.06,d*.42,Math.sin(f)*h*.2)),t.clone().add(Ke(Math.cos(f)*h*.55+(Lt()-.5)*.09,d*.68,Math.sin(f)*h*.35)),t.clone().add(Ke(Math.cos(f)*h,d,Math.sin(f)*h*.55))];i.them(po(p,c*(u?.7:1),c*.18,14,6),l),jp(i,p,e,o,a);let _=new Ot(p);for(let m=0;m<3;m++){let g=_.getPointAt(.35+m*.2),M=g.clone().add(Ke((Lt()-.5)*s*.75,n*(.08+Lt()*.14),(Lt()-.5)*s*.4)),I=g.clone().lerp(M,.5).add(Ke((Lt()-.5)*.05,-.02,0));i.them(po([g,I,M],c*.32,c*.12,8,5),l),jp(i,[g,I,M],e,Math.ceil(o*.45),a)}}}var yu=i=>Oe?Math.ceil(i*.6):i;function x0(i,e,t,n,s,r){let o=Ya(),a=r==="mai";o.them(new Vn([[0,0],[.07,0],[.1,.08],[.095,.17],[.045,.26],[.042,.33],[.07,.37],[.055,.37],[0,.34]].map(c=>new ge(...c)),28),Tt(a?2051983:9378324,.18));for(let c of[.05,.19,.33])o.them(new mt(c===.19?.093:c===.05?.088:.046,.006,6,28),Tt(14263872,.3,{metalness:.8}),Ke(0,c,0),qn(1.5708,0,0));return g0(o,a,Ke(0,.3,0),.82,.42,4,yu(30),.95,.017),o.xuat(i,e,t,n,s)}function go(i,e,t,n,s,r){let o=Ya(),a=Tt(r==="quat"?2050670:r==="mai"?8002066:2315583,.2),c=Tt(14263872,.3,{metalness:.8});o.them(new Vn([[0,0],[.24,0],[.27,.04],[.24,.07],[.36,.3],[.33,.44],[.39,.5],[.34,.5],[0,.45]].map(l=>new ge(...l)),36),a);for(let[l,u]of[[.362,.3],[.385,.495]])o.them(new mt(l,.012,6,40),c,Ke(0,u,0),qn(1.5708,0,0));if(o.them(new Ft(.32,.32,.03,28),Tt(3810324,1),Ke(0,.45,0)),r==="quat"){o.them(po([Ke(0,.45,0),Ke(.02,.8,0),Ke(0,1.55,0)],.035,.008),Tt(5913890,.9));let l=[Tt(2906654,.5),Tt(4158758,.5)],u=[Tt(16091668,.32,{emissive:4857856}),Tt(16364060,.32,{emissive:4861952})],f=p=>{let _=Math.pow(Lt(),.9),m=.5*Math.pow(1-_,.75)+.05,g=Lt()*6.2832,M=p?m*(.9+Lt()*.12):m*Math.sqrt(Lt());return Ke(Math.cos(g)*M,.62+_*1.05,Math.sin(g)*M)},h=mo(.085,.045,.15,.7);for(let p=0;p<yu(900);p++)o.them(h,l[p%2],f(p%3>0),im(),Oe?Ke(1.35,1.35,1.2):null);let d=new Qe(.036,12,9);for(let p=0;p<90;p++)o.them(d,u[p%4?0:1],f(!0),null,Ke(1,.94,1));o.them(new Qe(.04,10,8),Tt(12851215,.4),Ke(0,1.72,0))}else{let l=r==="mai";o.them(po([Ke(0,.45,0),Ke(.09,.68,.02),Ke(-.07,.86,0),Ke(.01,1.04,0)],.07,.035,20,9),Tt(l?6965802:4860448,.85)),g0(o,l,Ke(.01,.95,0),.95,.72,6,yu(38),1.45,.032),g0(o,l,Ke(-.04,.74,0),.5,.62,4,yu(24),1.4,.022)}return o.xuat(i,e,t,n,s)}function sm({S:i,mesh:e,bx:t,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:c,lacq:l,gold:u,bronze:f,brass:h,M:d,altar:p,batHuong:_,den:m,hoanh:g,grp:M}){let I=new At({color:15659244,roughness:.12,clearcoat:1}),R={},w=(v,C=.5)=>R[v+":"+C]=R[v+":"+C]||d({color:v,roughness:C}),T=(v,C,S,b,G=I)=>e(s([[0,0],[b*.55,0],[b*.6,.012],[b,.035],[b*.96,.045],[0,.022]],28),G,v,C,S);function x(v,C,S,b=1){e(s([[0,0],[.11,0],[.05,.05],[.06,.1],[.22,.13],[.21,.145],[0,.135]],32),h,v,C,S).scale.setScalar(b);let G=(ee,j,ce,fe,ve)=>e(r(fe*b),ve,v+ee*b,C+j*b,S+ce*b);G(0,.24,-.02,.095,w(13226058,.45)),o([[v,C+.32*b,S-.02*b],[v,C+.37*b,S-.02*b]],.008*b,.006*b,w(5925666),i,2,5);for(let ee=0;ee<9;ee++){let j=-.5+ee*.26;o([[v+Math.cos(j)*.07*b,C+.16*b,S+Math.sin(j)*.07*b],[v+Math.cos(j)*.19*b,C+.16*b,S+Math.sin(j)*.19*b],[v+Math.cos(j)*.22*b,C+.25*b,S+Math.sin(j)*.22*b]],.026*b,.012*b,w(15254060),i,8,7)}[[-.13,.19,.04,15235343],[-.11,.19,-.09,12788250],[.02,.19,-.14,15245328],[.13,.19,-.08,8824878],[-.07,.2,.12,12788250]].forEach(([ee,j,ce,fe])=>G(ee,j,ce,.052,w(fe,.4)))}function A(v,C,S,b=1,G=!1){if(G==="cucvang"||G==="cuctrang")return void Mu(i,v,C,S,b*1.05,G==="cucvang"?16761876:16184552);e(s([[0,0],[.07,0],[.11,.12],[.05,.28],[.08,.36],[0,.34]],28),I,v,C,S).scale.setScalar(b);for(let ee=0;ee<11;ee++){let j=(be()-.5)*.36*b,ce=(.48+be()*.32)*b,fe=(be()-.5)*.1*b;o([[v,C+.3*b,S],[v+j,C+ce,S+fe]],.006,.006,w(4155942),i,2,5);let ve=G?ee%3?15899572:16773870:[16041500,13115167,16774894][ee%3],ye=e(r(.042*b),w(ve),v+j,C+ce,S+fe);ye.scale.y=G?1.4:.7,ee%2&&e(r(.05*b),w(4880940),v+j*.6,C+ce*.72,S+fe).scale.set(1,.18,.55)}}function H(v,C,S,b=1){for(let[G,ee,j]of[[-.085,0,0],[.085,0,0],[0,.085,0]]){t(.16*b,.078*b,.16*b,w(5204778,.7),v+G*b,C+(.04+ee)*b,S+j*b);for(let ce of[-1,1])t(.009*b,.082*b,.163*b,w(12067610),v+(G+ce*.028)*b,C+(.04+ee)*b,S+j*b)}}function B(v,C,S,b=1){T(v,C,S,.17*b);let G=e(r(.12*b),w(14178076,.85),v,C+.04*b,S);G.scale.y=.55,tm(i,v+.012*b,C+.085*b,S,.84*b),nm(i,v+.2*b,C,S+.14*b,.9*b)}function Q(v,C,S,b=1){T(v,C,S,.13*b,h);for(let[G,ee,j]of[[-.05,.02,15853256],[.05,.02,15853256],[0,-.05,14169386]])e(n(.022*b,.038*b,.11*b,16),w(j),v+G*b,C+.085*b,S+ee*b),e(n(.024*b,.024*b,.012*b,16),w(14263580,.3),v+G*b,C+.144*b,S+ee*b)}function ne(v,C,S,b=1){T(v,C,S,.12*b);for(let G=0;G<6;G++){let ee=G*.5-1.3,j=e(r(.05*b),w(4028970,.45),v+Math.sin(ee)*.05*b,C+(.05+G*.003)*b,S+Math.cos(ee)*.03*b);j.scale.set(.7,.14,1.2),j.rotation.y=ee}for(let G=0;G<3;G++)e(r(.028*b),w(10135602,.4),v+(G-1)*.05*b,C+.085*b,S-.02*b).scale.y=1.25}function $(v,C,S,b=1){e(s([[0,0],[.055,0],[.085,.08],[.07,.15],[.022,.2],[.02,.27],[.033,.29],[0,.29]],24),I,v-.2*b,C,S).scale.setScalar(b),e(r(.028*b),w(12067610),v-.2*b,C+.31*b,S),t(.3*b,.018*b,.11*b,l,v+.03*b,C+.01*b,S);for(let G=-1;G<=1;G++)e(s([[0,0],[.022,0],[.038,.048],[.033,.048],[0,.014]],16),I,v+(.03+G*.095)*b,C+.019*b,S).scale.setScalar(b)}function K(v,C,S,b=1){T(v,C,S,.13*b,h);for(let G=0;G<5;G++)t(.16*b,.014*b,.09*b,w(G%2?14263580:13119518,.6),v+(be()-.5)*.01,C+(.03+G*.015)*b,S)}function Y(v,C,S,b=1){let G=w(7027238,.3);t(.4*b,.018*b,.17*b,l,v,C+.01*b,S),e(r(.065*b),G,v-.11*b,C+.075*b,S).scale.y=.8,e(n(.028*b,.034*b,.018*b,12),G,v-.11*b,C+.135*b,S),o([[v-.06*b,C+.07*b,S],[v-.01*b,C+.11*b,S]],.012*b,.007*b,G,i,4,6);for(let ee=0;ee<2;ee++)e(s([[0,0],[.02,0],[.035,.045],[.03,.045],[0,.012]],14),I,v+(.06+ee*.085)*b,C+.019*b,S).scale.setScalar(b)}function te(v,C,S){e(n(.5,.47,.035,48),h,v,C+.018,S).scale.z=.62;let b=C+.036,G=(j,ce,fe)=>{e(s([[0,0],[.035,0],[.085,.075],[.078,.075],[0,.04]],24),I,v+j,b,S+ce),e(n(.072,.072,.008,20),w(fe,.3),v+j,b+.062,S+ce)},ee=(j,ce)=>T(v+j,b,S+ce,.1);G(0,-.02,13148746),G(-.3,-.1,9075258),ee(.19,-.1);for(let j=0;j<6;j++)e(n(.028,.028,.022,14),w(15124660),v+.19+Math.cos(j*1.05)*.045,b+.05,S-.1+Math.sin(j*1.05)*.045);ee(-.17,.1);for(let j=0;j<5;j++)t(.028,.02,.085,w(12614202),v-.23+j*.03,b+.05,S+.1);ee(.14,.11);for(let j=0;j<6;j++)o([[v+.09+j%3*.035,b+.05+(j>2?.03:0),S+.075],[v+.11+j%3*.035,b+.05+(j>2?.03:0),S+.145]],.017,.017,w(11561502,.6),i,2,8);ee(.36,.04),e(r(.075),w(16052452,.85),v+.36,b+.035,S+.04).scale.y=.55,ee(-.37,.07);for(let j=0;j<9;j++)e(r(.022),w(4885034),v-.37+(be()-.5)*.09,b+.05,S+.07+(be()-.5)*.09).scale.y=.6;for(let j=-2;j<=2;j++)o([[v+j*.035,b+.012,S+.2],[v+j*.035+.02,b+.012,S+.3]],.005,.004,l,i,2,5)}let ie=d({color:16766106,emissive:16751156,emissiveIntensity:1.5,roughness:.9}),ae=document.createElement("canvas");ae.width=ae.height=128;{let v=ae.getContext("2d"),C=v.createRadialGradient(64,64,4,64,64,64);C.addColorStop(0,"rgba(255,190,90,.75)"),C.addColorStop(.35,"rgba(255,140,40,.25)"),C.addColorStop(1,"rgba(255,120,20,0)"),v.fillStyle=C,v.fillRect(0,0,128,128)}let W=new on(ae),q=[];function E(v,C,S,b){let G=M(v,C,S);G.scale.setScalar(b);let ee=(ce,fe,ve)=>e(ce,fe,0,ve,0,G);ee(s([[0,0],[.085,0],[.125,.028],[.11,.045],[0,.045]],6),h,0),ee(n(.066,.066,.15,6),ie,.12);for(let ce=0;ce<6;ce++){let fe=ce/6*6.2832;e(n(.008,.008,.155,6),f,Math.sin(fe)*.078,.12,Math.cos(fe)*.078,G);let ve=fe+.5236;e(a(.008,.15,.004),f,Math.sin(ve)*.06,.12,Math.cos(ve)*.06,G).rotation.y=ve}for(let ce of[.048,.1,.145,.195])ee(s([[.072,0],[.084,0],[.084,.009],[.072,.009]],6),f,ce);ee(s([[0,.195],[.165,.195],[.172,.212],[.115,.222],[.07,.25],[.035,.285],[0,.29]],6),h,0);for(let ce=0;ce<6;ce++){let fe=ce/6*6.2832,ve=Math.sin(fe),ye=Math.cos(fe);o([[ve*.15,.208,ye*.15],[ve*.182,.214,ye*.182],[ve*.196,.242,ye*.196]],.012,.004,h,G,6,6)}ee(s([[0,0],[.022,.004],[.032,.028],[.012,.052],[0,.068]],16),u,.287);let j=new yi(new si({map:W,transparent:!0,depthWrite:!1,blending:os,opacity:.6}));j.position.set(v,C+.13*b,S+.05),j.scale.setScalar(.85*b),q.push({sp:j,p:be()*6})}function U(v,C,S,b=1){e(s([[0,0],[.11,0],[.085,.03],[.03,.07],[.026,.13],[.05,.16],[0,.16]],6),h,v,C,S).scale.setScalar(b),E(v,C+.155*b,S,b)}function X(v,C,S,b=1){e(s([[0,0],[.19,0],[.17,.05],[.08,.11],[.045,.2],[.035,.5],[.055,.55],[.035,.6],[.04,.88],[.085,.95],[0,.95]],24),f,v,C,S).scale.setScalar(b),E(v,C+.945*b,S,b*1.25)}let N=()=>{for(let v of q)i.add(v.sp)},F=v=>{for(let C of q)C.sp.material.opacity=.52+Math.sin(v*3.1+C.p)*.07+Math.sin(v*7.7+C.p*2)*.04};function y(v,C,S,b=1,G="quan"){let ee=M(v,C,S);ee.scale.setScalar(b);let j=f,ce=(ye,We,re,Gt,ct,wt)=>{let Ae=e(r(ye),We,re,Gt,ct,ee);return wt&&Ae.scale.set(...wt),Ae},fe=(ye,We,re,Gt=j)=>o(ye,We,re,Gt,ee,16,10);t(.62,.08,.46,u,0,.04,0,ee),t(.52,.1,.38,j,0,.13,0,ee),t(.56,.5,.06,j,0,.43,-.2,ee);for(let ye of[-1,1])fe([[ye*.29,.14,-.18],[ye*.3,.38,-.16],[ye*.3,.38,.14],[ye*.34,.4,.2]],.032,.032,u),fe([[ye*.28,.66,-.2],[ye*.37,.73,-.2]],.03,.022,u);e(s([[0,0],[.27,0],[.25,.07],[.16,.13],[0,.14]],32),j,0,.17,.02,ee).scale.set(1,1.5,.8),e(s([[0,0],[.15,0],[.13,.12],[.17,.28],[.14,.34],[.05,.38],[0,.38]],32),j,0,.28,-.03,ee).scale.z=.72;let ve=e(new mt(.15,.018,8,32),u,0,.39,-.02,ee);ve.rotation.x=Math.PI/2,ve.scale.y=.76;for(let ye of[-1,1])fe([[ye*.13,.6,-.03],[ye*.24,.46,.02],[ye*.17,.39,.13],[ye*.05,.43,.17]],.065,.045),ce(.032,j,ye*.04,.44,.18),ce(.055,j,ye*.09,.19,.23,[1,.6,1.5]);ce(.092,j,0,.73,0,[.95,1.12,.95]),ce(.018,j,0,.72,.092,[.8,1.4,1]);for(let ye of[-1,1])fe([[ye*.012,.755,.09],[ye*.042,.766,.082],[ye*.066,.75,.062]],.007,.004),ce(.011,j,ye*.034,.737,.082,[1.4,.6,1]),ce(.022,j,ye*.093,.72,0,[.6,1.3,1]);for(let ye=-2;ye<=2;ye++)fe([[ye*.022,.675,.075],[ye*.033,.58-(2-Math.abs(ye))*.02,.13],[ye*.028,.5-(2-Math.abs(ye))*.03,.13]],.013,.003);if(G==="quan"){e(n(.085,.095,.07,24),j,0,.82,-.005,ee),e(n(.06,.08,.08,24),j,0,.88,-.03,ee);for(let ye of[-1,1])t(.15,.04,.012,u,ye*.15,.84,-.08,ee).rotation.z=ye*.15;t(.035,.22,.012,u,0,.53,.19,ee).rotation.x=-.25}else if(G==="tuong"){e(s([[.1,0],[.11,.03],[.075,.09],[.03,.13],[0,.14]],24),j,0,.79,0,ee),ce(.022,u,0,.95,0),fe([[0,.93,0],[0,1,-.04],[.02,.99,-.11]],.018,.004,u);for(let ye of[-1,1])ce(.075,j,ye*.17,.6,-.02,[1.1,.75,1]),fe([[ye*.08,.8,0],[ye*.14,.85,-.02]],.02,.008,u);fe([[-.19,.2,.17],[-.05,.43,.2]],.015,.015,u),fe([[-.05,.43,.2],[.02,.55,.2]],.02,.012,j),ce(.04,u,0,.45,.16)}else ce(.097,j,0,.775,-.008,[1,.62,1]),ce(.025,u,0,.85,-.008),fe([[.2,.17,.2],[.14,.45,.19],[.12,.62,.17]],.014,.012,u),ce(.038,u,.12,.65,.17),ce(.075,j,0,.38,.07,[1.15,1,.9])}function P(v,C,S,b,G=1){t(.34*G,.08*G,.16*G,u,v,C+.04*G,S),t(.26*G,.05*G,.12*G,l,v,C+.105*G,S),t(.22*G,.56*G,.04*G,u,v,C+.41*G,S);let ee=xn(.18,.5,(j,ce,fe)=>{zn(j,0,0,ce,fe,ce*.13),[...b].forEach((ve,ye)=>jn(j,ve,ce/2,fe*.17+ye*fe*(b.length>4?.135:.21),ce*.52))},{depth:.02});ee.scale.setScalar(G),ee.position.set(v,C+.41*G,S+.025*G),i.add(ee);for(let j of[-1,1])o([[v+j*.11*G,C+.68*G,S],[v+j*.15*G,C+.73*G,S],[v+j*.1*G,C+.76*G,S]],.022*G,.008*G,u,i,8,7);e(r(.04*G),u,v,C+.74*G,S)}function L(v,C,S){let b=document.createElement("canvas");b.width=768,b.height=768;let G=b.getContext("2d");G.fillStyle="#b9120f",G.fillRect(0,0,768,768),G.strokeStyle="#e8bd45",G.lineWidth=18,G.strokeRect(14,14,740,740),G.fillStyle="#ffd632",G.beginPath();for(let j=0;j<10;j++){let ce=-Math.PI/2+j*Math.PI/5,fe=j%2?70:182;G.lineTo(384+Math.cos(ce)*fe,250+Math.sin(ce)*fe)}G.fill(),G.textAlign="center",G.font="bold 58px serif",G.fillText("CH\u1EE6 T\u1ECACH",384,510),G.font="bold 86px serif",G.fillText("H\u1ED2 CH\xCD MINH",384,610),G.font="34px serif",G.fillText("Kh\xF4ng c\xF3 g\xEC qu\xFD h\u01A1n \u0111\u1ED9c l\u1EADp, t\u1EF1 do",384,694);let ee=new on(b);ee.colorSpace=Ct,ee.anisotropy=8,t(1.22,1.22,.05,u,v,C,S-.03),e(new Ut(1.14,1.14),d({map:ee,emissive:16777215,emissiveMap:ee,emissiveIntensity:.18,roughness:.6}),v,C,S+.002)}function O(v,C,S,b){let G=b.kieu==="tran"?3.22:2.75;t(1.95,G,.07,c,v,C+G/2,S-.55);for(let j of[-1,1])t(.09,G+.05,.12,l,v+j*.98,C+G/2+.025,S-.53);p(v,C,S,1.75,.8,.98);let ee=C+1.03;b.bac?L(v,C+1.95,S-.47):b.kieu==="tran"?(t(.82,.28,.46,l,v,ee+.14,S-.24),$p({parent:i,mesh:e,x:v,y:ee+.28,z:S-.24,k:.84}),g(b.chu,v,C+3.03,S-.47,1.45,.3)):(t(.7,.28,.3,l,v,ee+.14,S-.22),y(v,ee+.28,S-.22,.82,b.kieu),g(b.chu,v,C+2.42,S-.47,1.45,.36)),_(v,ee,S+(b.kieu==="tran"?.3:.14),b.kieu==="tran"?.34:.55);for(let j of[-1,1])X(v+j*1.14,C,S+.12,.92);for(let j of[-1,1])m(v+j*.74,ee,S-.22,.6);A(v-(b.bac?.6:.5),ee,S-.2,b.bac?.6:.75,b.bac),x(v+.5,ee,S-.12,.75),$(v+(b.kieu==="tran"?-.31:.04),ee,S+.3,b.kieu==="tran"?.58:.72),Q(v-.54,ee,S+.18,.85),ne(v+.56,ee,S+.22,.85)}function z(v,C,S){p(v,C,S,2.3,.7,.72)}function D(v,C,S,b,G){let ee=new He;ee.position.set(v,C,S),ee.scale.setScalar(b);let j={},ce={hoa:()=>A(-.98,0,-.17,.62,G==="co"?b<1?!0:"cuctrang":"cucvang"),qua:()=>x(-.55,0,-.14,.72),banh:()=>H(.56,0,-.17,1.05),tra:()=>Y(.97,0,-.17,.72),ruou:()=>$(-.66,0,.19,.66),co:()=>G==="co"?te(0,0,.02):B(0,0,.04,1.25),trau:()=>ne(.62,0,.18,.9),ma:()=>K(.98,0,.18,.95)};for(let fe in ce){let ve=i.children.length;ce[fe]();let ye=new He;for(let We of i.children.slice(ve))ye.add(We);i.add(ee),ee.add(ye),ye.visible=!1,j[fe]=ye}return j}return{mamDang:D,denNhat:U,denDung:X,dong:N,tick:F,tra:Y,mamQua:x,loHoa:A,banhChung:H,xoiGa:B,oan:Q,trauCau:ne,ruou:$,tienVang:K,tuong:y,baiVi:P,banBen:O,banLe:z}}function Su({mesh:i,mat:e,x:t=0,y:n=0,z:s=0,k:r=.2,ry:o=0,parent:a}){let c=new He;c.position.set(t,n,s),c.rotation.y=o,c.scale.setScalar(r),a.add(c);let l=new Qe(1,Oe?56:96,Oe?20:36,0,Math.PI*2,0,Math.PI/2),u=l.attributes.position,f=[[-.7,0],[-.36,0],[0,0],[.36,0],[.7,0]];for(let _ of[-1,1])for(let m of[-.54,-.19,.18,.53])f.push([m,_*.5]);for(let _=0;_<u.count;_++){let m=u.getX(_),g=u.getY(_),M=u.getZ(_),I=Math.hypot(m,M),R=1;if(I<.82){let w=9,T=9;for(let[A,H]of f){let B=Math.hypot(m-A,M-H);B<w?(T=w,w=B):B<T&&(T=B)}R=T-w<.055?.93:1.02+Math.max(0,.16-w)*.22+(Math.abs(w-.1)<.018?-.022:0)}else I<.87?R=.925:R=(Math.atan2(M,m)/(Math.PI*2)*22+22)%1<.09?.95:1.035;u.setXYZ(_,m*R*1.18,g*R*.66,M*R*.96)}l.computeVertexNormals(),i(l,e,0,.34,0,c);let h=i(new mt(1,.085,8,Oe?44:88),e,0,.34,0,c);h.rotation.x=Math.PI/2,h.scale.set(1.18,.96,1);let d=(_,m,g,M,I)=>{let R=i(new Qe(_,20,14),e,m,g,M,c);return I&&R.scale.set(...I),R};d(1,0,.3,0,[1.04,.2,.82]);let p=(_,m,g)=>{let M=new Ot(_.map(x=>new J(...x))),I=new Ht(M,14,1,12),R=I.attributes.position,w=new J,T=new J;for(let x=0;x<=14;x++){M.getPointAt(x/14,T);let A=m+(g-m)*(x/14);for(let H=0;H<=12;H++){let B=x*13+H;w.fromBufferAttribute(R,B).sub(T).multiplyScalar(A).add(T),R.setXYZ(B,w.x,w.y,w.z)}}I.computeVertexNormals(),i(I,e,0,0,0,c)};p([[.95,.36,0],[1.28,.42,0],[1.46,.62,0],[1.56,.74,0]],.27,.19);for(let _ of[0,1]){let m=i(new mt(.245-_*.03,.025,6,20),e,1.2+_*.12,.4+_*.09,0,c);m.rotation.set(0,Math.PI/2,0),m.rotateX(.5+_*.2)}d(.25,1.66,.77,0,[1.3,.88,.98]),d(.14,1.92,.72,0,[1.1,.75,1]),p([[2.04,.71,-.07],[1.86,.66,-.2],[1.62,.66,-.23]],.016,.012),p([[2.04,.71,.07],[1.86,.66,.2],[1.62,.66,.23]],.016,.012);for(let _ of[-1,1])d(.062,1.74,.85,_*.19),p([[1.64,.9,_*.2],[1.76,.945,_*.2],[1.86,.87,_*.17]],.035,.015),d(.024,2.05,.76,_*.05);for(let _ of[1,-1])for(let m of[-1,1]){let g=_*.72,M=g+_*.36;p([[g,.34,m*.6],[g+_*.22,.3,m*.95],[M,.1,m*1.02]],.24,.17),d(.19,M+.04,.09,m*1.03,[1.25,.52,1.05]);for(let I=-1;I<=1;I++){let R=i(new an(.04,.16,8),e,M+.29,.05,m*1.03+I*.11,c);R.rotation.z=-Math.PI/2-.2}}return p([[-1.05,.34,0],[-1.34,.22,0],[-1.55,.08,.1]],.12,.015),c}function rm({S:i,mesh:e,bx:t,cyl:n,lathe:s,ball:r,tube:o,rb:a,inst:c,wood:l,lacq:u,gold:f,bronze:h,M:d,V3:p}){let _=new At({color:13144380,metalness:1,roughness:.25,clearcoat:.5,envMapIntensity:1.6}),m=F=>d({color:F,roughness:.55,side:ft}),g=m(10687502),M=m(14263580),I=d({color:14205850,roughness:.7}),R=(F,y,P,L=0)=>{let O=new He;return O.position.set(F,y,P),O.rotation.y=L,i.add(O),O},w=(F,y,P,L,O,z,D,v=!0)=>{let C=e(new mt(F,y,Oe?6:10,Oe?20:40),P,L,O,z,D);return v&&(C.rotation.x=Math.PI/2),C},T=d({color:16756800,emissive:16747040,emissiveIntensity:7}),x=(F,y,P,L,O=9,z=!1)=>{if(Oe&&!z)return;let D=new vi(16754768,L,O,1.7);D.position.set(F,y,P),i.add(D)};function A(F,y,P,L,O,z,D=i){t(L,.1,O,l,F,y+z,P,D),t(L-.05,.03,O-.02,f,F,y+z-.07,P,D);let v=xn(L-.2,.42,(C,S,b)=>{zn(C,0,0,S,b,b*.2),Ln(C,b*.3,b/2,S/2-b*.35,b/2,b*.14,4),Ln(C,S/2+b*.35,b/2,S-b*.3,b/2,b*.14,4),bi(C,S/2,b/2,b*.3)},{depth:.04});v.position.set(F,y+z-.31,P+O/2-.08),D.add(v);for(let C of[-1,1])for(let S of[-1,1])t(.13,z-.05,.13,l,F+C*(L/2-.1),y+(z-.05)/2,P+S*(O/2-.1),D),t(.18,.1,.18,f,F+C*(L/2-.1),y+.05,P+S*(O/2-.1),D)}function H(F,y,P,L=1){let O=gu({parent:i,mat:h,matNoi:_});O.position.set(F,y,P),O.scale.setScalar(L),e(n(.2*L,.2*L,.02,32),d({color:9274745,roughness:1}),F,y+.29*L,P);for(let z=-3;z<=3;z++)e(n(.006,.006,.4,6),u,F+z*.025*L,y+.46*L,P-Math.abs(z)*.008),e(r(.011),T,F+z*.025*L,y+.46*L+.2,P-Math.abs(z)*.008)}function B(F,y,P,L=1){e(s([[0,0],[.15,0],[.12,.05],[.04,.14],[.08,.24],[.03,.36],[.035,.52],[.11,.58],[0,.57]]),_,F,y,P).scale.setScalar(L),e(n(.045,.048,.32,16),u,F,y+.73*L,P).scale.setScalar(L),e(r(.028),T,F,y+.93*L,P).scale.set(L,L*2,L)}function Q(F,y,P,L=1){let O=R(F,y,P);O.scale.setScalar(L);for(let z=0;z<3;z++){let D=z*Math.PI*2/3+Math.PI/2,v=Math.cos(D),C=Math.sin(D);o([[v*.15,.25,C*.15],[v*.21,.14,C*.21],[v*.16,.02,C*.16]],.055,.03,_,O,12,8)}e(s([[0,.16],[.16,.17],[.28,.3],[.26,.42],[.19,.48],[.25,.54],[.2,.58],[.12,.7],[.04,.76],[0,.76]],64),_,0,0,0,O),w(.27,.012,f,0,.36,0,O);for(let z of[-1,1])o([[z*.24,.42,0],[z*.37,.48,0],[z*.37,.64,0],[z*.25,.6,0]],.034,.022,_,O,20,8);e(r(.07),_,0,.83,0,O)}function ne(F,y,P,L,O){let z=R(F,y,P);z.scale.set(O*L,L,L),Su({mesh:e,mat:h,y:-.005,k:.21,parent:z});for(let D of[-1,1])o([[.02,.2,D*.05],[-.05,.42,D*.05],[0,.66,D*.05]],.018,.026,_,z,12,8);e(r(.14),_,-.03,.72,0,z).scale.set(1.25,.82,.8);for(let D of[-1,1])for(let v=0;v<5;v++)o([[.06-v*.02,.8-v*.04,D*.1],[-.15,.76-v*.05,D*.14],[-.33,.62-v*.04,D*.1]],.024,.004,_,z,10,6);o([[.06,.75,0],[.2,.86,0],[.12,1,0],[.08,1.14,0],[.13,1.22,0]],.055,.024,_,z,32,10),e(r(.04),_,.14,1.23,0,z).scale.x=1.3,o([[.17,1.23,0],[.33,1.19,0]],.018,.003,_,z,8,6),e(r(.035),f,.34,1.19,0,z)}function $(F,y,P,L,O,z){e(a(O+.1,z+.1,.08),f,y,P,L-.03);let D=xn(O,z,(v,C,S)=>{zn(v,0,0,C,S,S*.17),[...F].reverse().forEach((b,G,ee)=>jn(v,b,C/2+(G-(ee.length-1)/2)*S*.72,S*.52,S*.5))},{depth:.06});D.position.set(y,P,L+.02),i.add(D)}function K(F,y,P,L,O,z){e(a(O+.07,z+.07,.07),f,y,P,L-.03);let D=xn(O,z,(v,C,S)=>{zn(v,0,0,C,S,C*.15),[...F].forEach((b,G)=>jn(v,b,C/2,S*.1+G*S*.8/(F.length-1),C*.54))},{depth:.045});D.position.set(y,P,L+.02),i.add(D)}function Y(F,y,P){o([[F,y+.75,P],[F,y+.3,P]],.008,.008,l,i,2,5);let L=R(F,y,P);e(r(.24),d({color:12851215,emissive:11016712,emissiveIntensity:.9,roughness:.5}),0,0,0,L).scale.y=.85;for(let O of[-1,1])e(n(.1,.1,.05,20),f,0,O*.21,0,L);for(let O=-3;O<=3;O++)e(n(.005,.005,.22,4),M,O*.018,-.34,0,L)}let te=sm({S:i,mesh:e,bx:t,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:l,lacq:u,gold:f,bronze:h,brass:_,M:d,altar:A,batHuong:H,den:B,hoanh:$,grp:R}),ie={};{A(0,.67,-.6,2.7,.85,1.05),H(0,.67+1.1,-.45,.9),Q(0,.67+1.1,-.8,.55);for(let v of[-1,1])B(v*.82,.67+1.1,-.6,.8),ne(v*1.85,.67,-.5,1.25,-v);te.ruou(.04,.67+1.1,-.24,.8),te.trauCau(-.3,.67+1.1,-.72,.9);for(let v of[-1,1])te.denNhat(v*1.18,.67+1.1,-.45,.85);te.banLe(0,.67,.62),ie.tien=te.mamDang(0,.67+.77,.62,1,"xoi"),te.banBen(-7.2,.67,.3,{chu:"\u5A01\u9748\u986F\u8D6B",kieu:"quan"}),te.banBen(7.2,.67,.3,{chu:"\u798F\u5FB7\u6B63\u795E",kieu:"ong"}),e(s([[0,0],[.12,0],[.07,.1],[.2,.14],[0,.13]]),_,.52,.67+1.1,-.5);for(let v=0;v<9;v++)e(r(.065),d({color:[15235343,14267946,8824878,12788250][v%4],roughness:.45}),.52+Math.cos(v*.8)*(v<6?.11:.04),.67+1.27+(v<6?0:.09),-.5+Math.sin(v*.8)*(v<6?.1:.04));te.loHoa(-.52,.67+1.1,-.5,1,"cucvang");let y=d({color:13215850,roughness:.9});for(let v of[-1,1])for(let C of[3]){let S=v*7.2;for(let b=-1;b<=1;b++)t(.72,.13,1.6,l,S+b*.735,.67+.55,C);t(2.26,.07,1.66,l,S,.67+.46,C);for(let b of[-1,1])for(let G of[-1,1])e(s([[0,0],[.13,0],[.07,.08],[.12,.3],[.09,.43],[0,.43]],20),l,S+b*.98,.67,C+G*.68);t(1.7,.012,1.2,y,S,.67+.622,C);for(let b of[-1,1])t(1.7,.006,.1,g,S,.67+.63,C+b*.52);t(.5,.035,.34,u,S,.67+.65,C),e(r(.085),d({color:7027238,roughness:.3}),S-.1,.67+.74,C).scale.y=.8,o([[S-.03,.67+.73,C],[S+.04,.67+.77,C]],.014,.008,d({color:7027238}),i,4,6);for(let b of[-1,1])e(n(.035,.025,.05,12),d({color:15659244,roughness:.15}),S+.15,.67+.695,C+b*.08)}{let v=R(-6.7,.67,-1.45,.5);for(let S of[-1,1])o([[S*.5,0,.35],[S*.42,1,0]],.07,.06,l,v,6,8),o([[S*.5,0,-.35],[S*.42,1,0]],.07,.06,l,v,6,8);let C=new He;C.position.y=1.35,C.rotation.x=Math.PI/2,v.add(C),e(s([[.52,-.42],[.63,-.2],[.66,0],[.63,.2],[.52,.42]],48),u,0,0,0,C);for(let S of[-1,1]){e(n(.52,.52,.02,48),I,0,S*.42,0,C),w(.53,.035,f,0,S*.41,0,C);for(let b=0;b<28;b++)e(r(.026),f,Math.cos(b/28*6.283)*.565,S*.35,Math.sin(b/28*6.283)*.565,C)}o([[.62,.05,.5],[.3,.9,.55]],.03,.02,l,v,4,8),e(r(.08),g,.3,.9,.55,v)}let P=(v,C,S,b,G)=>{let ee=R(v,.67,C,S);for(let j of[-1,1])t(.11,G,.11,l,j*b/2,G/2,0,ee),t(.18,.1,.62,l,j*b/2,.05,0,ee),e(r(.09),f,j*b/2,G+.06,0,ee);return o([[-b/2-.2,G-.04,0],[-b/4,G+.08,0],[0,G+.02,0],[b/4,G+.08,0],[b/2+.2,G-.04,0]],.075,.075,u,ee,24,10),w(.1,.018,f,0,G+.18,0,ee,!1),ee};{let v=P(6.7,-1.45,-.45,1.35,1.95),C=e(s([[0,.13],[.11,.12],[.16,.06],[.44,.04],[.52,.01],[.52,-.07],[.49,-.07],[.48,-.02],[0,-.01]],56),_,0,1.05,0,v);C.rotation.x=Math.PI/2;for(let S of[.26,.38])w(S,.008,h,0,1.05,.05,v,!1);for(let S of[-1,1])o([[S*.3,1.45,0],[S*.45,1.94,0]],.01,.01,g,v,2,5)}{let v=P(4.95,-1.8,0,1.3,1.85),C=new yn;C.moveTo(-.52,-.2),C.quadraticCurveTo(-.55,.08,-.34,.1),C.quadraticCurveTo(-.22,.36,0,.37),C.quadraticCurveTo(.22,.36,.34,.1),C.quadraticCurveTo(.55,.08,.52,-.2),C.quadraticCurveTo(.3,-.04,.16,-.2),C.quadraticCurveTo(0,-.02,-.16,-.2),C.quadraticCurveTo(-.3,-.04,-.52,-.2),e(new $n(C,{depth:.06,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3}),_,0,1.12,-.03,v),w(.1,.016,f,0,1.19,.07,v,!1),e(r(.04),f,0,1.19,.07,v),o([[0,1.5,0],[0,1.84,0]],.012,.012,g,v,2,6)}{let v=P(-4.95,-1.8,0,1.2,1.95);e(s([[.4,0],[.42,.06],[.34,.16],[.3,.55],[.24,.7],[.1,.78],[0,.79]],56),h,0,.75,0,v);for(let[C,S]of[[.41,.8],[.31,1.12],[.29,1.3]])w(C,.018,_,0,S,0,v);w(.09,.03,h,0,1.6,0,v,!1),o([[0,1.67,0],[0,1.94,0]],.014,.014,g,v,2,6)}let L=(v,C,S,b)=>{let G=new yn;return v.forEach((ee,j)=>j?G.lineTo(ee[0],ee[1]):G.moveTo(ee[0],ee[1])),e(new $n(G,{depth:.014,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),_,C,S,-.007,b)},O=(v,C,S,b=.3,G=.04)=>e(new an(G,b,4),_,v,C+b/2+.03,0,S),z=(v,C,S,b)=>L([[.02*b,.02],[.14*b,-.06],[.2*b,.1],[.14*b,.27],[.02*b,.17],[.09*b,.1]],v,C,S),D=[(v,C,S)=>{L([[-.028,.04],[-.028,.46],[0,.56],[.028,.46],[.028,.04]],v,C,S),t(.17,.03,.05,f,v,C+.04,0,S)},(v,C,S)=>L([[-.02,0],[-.03,.34],[.03,.56],[.17,.6],[.1,.46],[.12,.3],[.06,.12],[.03,0]],v,C,S),(v,C,S)=>{e(r(.11),_,v,C+.14,0,S);for(let b=0;b<8;b++){let G=b*.785;e(new an(.022,.08,6),_,v+Math.cos(G)*.13,C+.14+Math.sin(G)*.13,0,S).rotation.z=G-Math.PI/2}O(v,C+.22,S,.12,.03)},(v,C,S)=>{z(v,C+.04,S,1),z(v,C+.04,S,-1),O(v,C+.24,S,.2)},(v,C,S)=>{o([[v,C,0],[v-.07,C+.14,0],[v+.07,C+.28,0],[v-.05,C+.42,0],[v,C+.56,0]],.028,.004,_,S,24,6)},(v,C,S)=>{O(v,C,S,.42),z(v,C,S,1),z(v,C,S,-1)},(v,C,S)=>{o([[v-.14,C+.3,0],[v-.11,C+.1,0],[v,C+.04,0],[v+.11,C+.1,0],[v+.14,C+.3,0]],.018,.012,_,S,24,6),O(v,C,S,.4,.028)},(v,C,S)=>{O(v,C+.06,S,.36,.06),e(n(.012,.07,.14,8),g,v,C+.02,0,S)},(v,C,S)=>{t(.34,.05,.05,_,v,C+.06,0,S);for(let b=-3;b<=3;b++)e(new an(.018,.14,6),_,v+b*.052,C+.15,0,S)},(v,C,S)=>{O(v,C,S,.3),o([[v,C+.14,0],[v+.15,C+.2,0],[v+.18,C+.08,0],[v+.11,C+.02,0]],.022,.004,_,S,16,6)},(v,C,S)=>{L([[-.02,0],[-.04,.2],[-.02,.5],[.1,.64],[.09,.48],[.2,.44],[.1,.34],[.11,.14],[.03,0]],v,C,S),e(r(.04),f,v,C,0,S)},(v,C,S)=>{z(v,C+.06,S,1),O(v,C+.2,S,.16,.03),t(.11,.1,.03,_,v-.07,C+.14,0,S)},(v,C,S)=>{for(let b of[-1,1])e(r(.065),_,v+b*.075,C+.16,0,S),o([[v,C,0],[v+b*.075,C+.12,0]],.012,.012,_,S,4,6);O(v,C+.12,S,.22,.025)},(v,C,S)=>{for(let b of[-1,1])o([[v,C+.02,0],[v+b*.08,C+.22,0],[v+b*.17,C+.3,0],[v+b*.17,C+.19,0]],.02,.005,_,S,20,6);O(v,C,S,.34,.025)},(v,C,S)=>{e(s([[0,0],[.04,.02],[.07,.16],[.02,.36],[0,.42]],16),_,v,C+.04,0,S)},(v,C,S)=>{let b=e(new Rn(.17,24,Math.PI*.08,Math.PI*.84),M,v,C+.04,0,S);b.scale.y=1.7;for(let G=0;G<5;G++){let ee=.3+G*.63;o([[v,C+.04,.012],[v+Math.cos(ee)*.17,C+.04+Math.sin(ee)*.29,.012]],.006,.006,f,S,2,5)}},(v,C,S)=>{for(let b=0;b<6;b++){let G=new He;G.position.set(v,C+.1,0),G.rotation.y=b*1.047,S.add(G),e(new an(.045,.24,4),f,0,.09,.06,G).rotation.x=.38}e(r(.055),g,v,C+.18,0,S)},(v,C,S)=>{e(new mt(.11,.018,Oe?5:8,Oe?16:32),_,v,C+.17,0,S);for(let b=0;b<6;b++){let G=b*1.047;e(new an(.022,.1,6),_,v+Math.cos(G)*.17,C+.17+Math.sin(G)*.17,0,S).rotation.z=G-Math.PI/2}}];for(let v of[-1,1]){let C=R(v*8.72,.67,1.7,-v*Math.PI/2);t(3.5,.12,.34,l,0,.2,0,C),t(3.5,.1,.18,l,0,1.2,0,C),t(3.5,.03,.2,f,0,1.27,0,C);for(let S of[-1,0,1])t(.1,1.35,.14,l,S*1.72,.68,-.04,C),e(r(.07),f,S*1.72,1.4,-.04,C);for(let S=0;S<9;S++){let b=-1.52+S*.38;e(n(.022,.022,2.05,8),u,b,1.12,.05,C);let G=new He;G.position.set(0,0,.05),C.add(G),w(.04,.014,f,b,2.16,0,G),e(n(.004,.065,.18,8),g,b,2.05,0,G),D[(v>0?9:0)+S](b,2.16,G)}}for(let v of[-1,1])for(let[C,S,b]of[[2.15,M,.34],[2.65,g,.28]]){let G=R(v*C,.67,-2.15);e(n(.2,.26,.16,16),l,0,.08,0,G),e(n(.022,.022,2.5,8),u,0,1.3,0,G),e(new Ft(b,b,.46,32,1,!0),S,0,2.2,0,G),e(new an(b,.2,32,1,!0),S,0,2.53,0,G),e(new Ft(b*1.02,b*1.02,.12,32,1,!0),S===g?M:g,0,1.91,0,G);for(let ee of[1.97,2.43])w(b,.012,f,0,ee,0,G);e(r(.06),f,0,2.67,0,G)}for(let v of[-3.7,3.7])Y(v,.67+2.3,3.6);x(0,.67+2.4,1.6,10,11,!0),x(-6.5,.67+2.3,1,5,8),x(6.5,.67+2.3,1,5,8)}{t(3.6,.16,1.3,l,0,1.22+.08,-8.9-.2),A(0,1.22+.16,-8.9,2.6,.85,1.05);let P=1.22+1.21;H(0,P+.05,-8.9+.15,.95),t(.5,.26,.36,l,0,P+.18,-8.9-.2),Q(0,P+.31,-8.9-.2,.6);for(let L of[-1,1])B(L*.95,P+.05,-8.9,.85),ne(L*1.85,1.22,-8.9+.1,1.35,-L),e(s([[0,0],[.1,0],[.065,.06],[.065,.36],[.09,.42],[0,.4]]),_,L*.62,P+.05,-8.9-.15);for(let L=-1;L<=1;L++)e(s([[0,0],[.04,0],[.065,.09],[0,.08]],20),_,L*.16,P+.05,-8.9+.34);t(3.3,3,.1,l,0,1.22+1.5,-8.9-.82),$("\u656C\u5982\u5728",0,1.22+2.6,-8.9-.72,2.2,.55),K("\u6728\u51FA\u5343\u679D\u7531\u6709\u672C",1.48,1.22+1.35,-8.9-.72,.34,2.2),K("\u6C34\u6D41\u842C\u6D3E\u6EAF\u5F9E\u6E90",-1.48,1.22+1.35,-8.9-.72,.34,2.2),te.loHoa(-.52,P+.05,-8.9-.05,.9,"cuctrang"),te.oan(.5,P+.05,-8.9+.02,1.25),te.tra(.5,P+.05,-8.9+.28,.9);for(let L of[-1,1])te.denNhat(L*1.18,P+.05,-8.9+.1,.9);te.banLe(0,1.22,-7.55),ie.trung=te.mamDang(0,1.22+.77,-7.55,1,"co"),te.banBen(-6.2,1.22,-8.9-.25,{chu:"\u9673\u671D\u986F\u8056",kieu:"tran"}),te.banBen(6.2,1.22,-8.9-.25,{bac:!0});for(let L of[-3.1,3.1])Y(L,1.22+2.35,-6);x(0,1.22+2.5,-7,10,10,!0),x(-6.2,1.22+2,-8.9+.8,3,6),x(6.2,1.22+2,-8.9+.8,3,6)}{let P=R(0,2.7199999999999998,-19);if(P.scale.setScalar(.5),Zp(P),Oe){let z=[];P.traverse(D=>D.isPointLight&&z.push(D)),z.forEach(D=>D.parent.remove(D))}ie.hau=te.mamDang(0,1.77+.54,-18.55,.66,"co");let L=new He;L.position.set(0,.85,-.98),P.add(L),t(1.15,.14,.5,f,0,.07,0,L),t(1,.16,.42,u,0,.22,0,L);for(let z of[-1,1])t(.09,.62,.09,f,z*.46,.6,-.13,L),t(.08,.3,.08,f,z*.46,.44,.16,L),o([[z*.46,.62,-.15],[z*.5,.6,.05],[z*.48,.64,.18],[z*.56,.76,.24]],.055,.035,f,L,20,8),e(r(.065),f,z*.58,.79,.26,L);o([[-.55,.95,-.14],[-.3,1.02,-.14],[0,1.22,-.14],[.3,1.02,-.14],[.55,.95,-.14]],.05,.05,f,L,32,10);let O=xn(.44,.92,(z,D,v)=>{zn(z,0,0,D,v,D*.14),[..."\u5B8B\u65CF\u5148\u7956\u795E\u4F4D"].forEach((C,S)=>jn(z,C,D/2,v*.13+S*v*.148,D*.4))},{depth:.04});O.position.set(0,.78,-.02),L.add(O);for(let z of[-3.05,3.05])t(.9,.12,.6,l,z,1.77+.9,-19),t(.8,.9,.5,u,z,1.77+.45,-19),t(.62,.34,.4,l,z,1.77+1.13,-19),w(.08,.012,f,z,1.77+1.13,-18.79,i,!1);t(7.4,3.1,.06,d({map:l.map,color:9071192,roughness:.6}),0,1.77+1.55,-19.63);for(let z of[-1,1]){let D=z*1.85;t(.66,.85,.52,u,D,1.77+.425,-18.8),t(.72,.06,.58,f,D,1.77+.88,-18.8),te.tuong(D,1.77+.91,-18.8,1,"quan");let v=z*4.6;A(v,1.77,-19,1.75,.8,1);let C=1.77+1.05;for(let S=-1;S<=1;S++)te.baiVi(v+S*.46,C,-19.22+Math.abs(S)*.04,"\u5148\u7956\u795E\u4F4D",S?.82:.98);$(z<0?"\u5DE6\u662D":"\u53F3\u7A46",v,1.77+2.35,-19.55,.95,.4),H(v,C,-18.9,.55);for(let S of[-1,1])B(v+S*.74,C,-19.1,.6);te.mamQua(v-.5,C,-18.85,.7),te.loHoa(v+.52,C,-18.9,.7,!0),te.ruou(v+.03,C,-18.68,.65)}for(let z of[-1,1])te.denDung(z*1.28,1.77,-18.55,1),te.denDung(z*4.6+z*1.1,1.77,-18.8,.95);x(0,1.77+2.6,-16.8,10,10,!0),x(0,1.77+1.2,-17.7,3,5)}if(te.dong(),qa)for(let[F,y]of[[-1,"dao"],[1,"mai"]])x0(i,F*1.2,1.77,-.86,1.15,y),x0(i,F*1.24,2.48,-9.28,1.15,y),go(i,F*2.7,0,9.1,1.25,y),go(i,F*5.6,0,9.3,1.05,"quat"),go(i,F*2.7,.67,4.6,.95,y),go(i,F*3.4,0,27.6,1.35,y),go(i,F*5,0,27.8,1.1,"quat");let ae=d({color:10262410,roughness:.75}),W=d({color:14673628,roughness:.15}),q=d({color:7027238,roughness:.35}),E=(F,y,P)=>{e(r(.11),q,F,y+.085,P).scale.y=.8,e(n(.05,.06,.03,12),q,F,y+.18,P),o([[F+.08,y+.08,P],[F+.19,y+.15,P]],.02,.011,q,i,4,6),e(new mt(.06,.013,Oe?4:6,Oe?10:16),q,F-.13,y+.09,P);for(let[L,O]of[[.26,.13],[-.24,.17],[.05,-.27]])e(n(.042,.03,.06,14),W,F+L,y+.03,P+O)};for(let[F,y]of[[-8.2,17.2],[8.4,18.2]]){e(s([[0,0],[.38,0],[.22,.14],[.19,.55],[.3,.66],[0,.66]],32),ae,F,0,y),e(n(.72,.68,.11,48),ae,F,.72,y),E(F,.78,y);for(let P=0;P<4;P++){let L=P*1.571+.6;e(s([[0,0],[.2,0],[.27,.12],[.28,.26],[.22,.42],[0,.44]],24),ae,F+Math.cos(L)*1.08,0,y+Math.sin(L)*1.08)}}let U=d({color:12032597,roughness:.55}),X=d({color:9204278,roughness:.6}),N=(F,y,P=.042)=>{o([F,y],P,P,U,i,6,8);for(let L of[.04,.5,.96])e(r(P*1.18),X,F[0]+(y[0]-F[0])*L,F[1]+(y[1]-F[1])*L,F[2]+(y[2]-F[2])*L)};for(let[F,y]of[[-7.4,12],[7.2,12.4]]){for(let P of[-1,1])for(let L of[-1,1])N([F+P*.95,0,y+L*.52],[F+P*.95,.5,y+L*.52],.05);for(let P of[-1,1])N([F-1.05,.46,y+P*.55],[F+1.05,.46,y+P*.55],.05),N([F-.95,.18,y+P*.52],[F+.95,.18,y+P*.52],.028);for(let P=0;P<17;P++)t(.095,.028,1.14,U,F-.98+P*.1225,.52,y);E(F-.35,.54,y);for(let P=0;P<2;P++){let L=e(new Rn(.24,24,.5,2.2),d({color:14206868,roughness:.8,side:ft}),F+.45,.545+P*.008,y+.15);L.rotation.x=-Math.PI/2}}return{tick:te.tick,dang:ie}}var om=[["trong","Tr\u1ED1ng \u0111\u1EA1i","Tr\u1ED1ng \u0111\xE1nh m\u1EDF \u0111\u1EA7u v\xE0 gi\u1EEF nh\u1ECBp cho bu\u1ED5i t\u1EBF, b\xE1o cho con ch\xE1u t\u1EC1 t\u1EF1u.",-6.7,2,-1.45,1.5,2,1.5,"trong"],["chuong","Chu\xF4ng \u0111\u1ED3ng","Ti\u1EBFng chu\xF4ng tr\u1EA7m ng\xE2n, nh\u1EAFc m\u1ECDi ng\u01B0\u1EDDi l\u1EAFng l\xF2ng tr\u01B0\u1EDBc khi h\xE0nh l\u1EC5.",-4.95,1.75,-1.8,1.3,1.9,.8,"chuong"],["chieng","Chi\xEAng \u0111\u1ED3ng","Chi\xEAng \u0111i c\xF9ng tr\u1ED1ng trong nghi th\u1EE9c t\u1EBF, \u0111i\u1EC3m nh\u1ECBp m\u1ED7i tu\u1EA7n l\u1EC5.",6.7,1.75,-1.45,1.4,2,.9,"chieng"],["khanh","Kh\xE1nh \u0111\u1ED3ng","Kh\xE1nh \u0111\u1ED3ng \xE2m v\u1EDBi ch\u1EEF \u201Ckh\xE1nh\u201D ngh\u0129a l\xE0 m\u1EEBng, g\u1EEDi mong \u01B0\u1EDBc ph\xFAc l\xE0nh.",4.95,1.8,-1.8,1.4,1.8,.7,"khanh"],["huongan","H\u01B0\u01A1ng \xE1n ti\u1EC1n \u0111\u01B0\u1EDDng","B\xE0n d\xE2ng h\u01B0\u01A1ng, n\u01A1i con ch\xE1u \u0111\u1EE9ng l\u1EC5 tr\u01B0\u1EDBc khi v\xE0o trong.",0,1.5,-.6,2.2,1.6,.9,"huong1"],["phan","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",7.2,1.2,3,2.3,.9,1.7],["phan2","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",-7.2,1.2,3,2.3,.9,1.7],["chong","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",-7.4,.5,12,2.2,.9,1.3],["chong2","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",7.2,.5,12.4,2.2,.9,1.3],["banda","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",-8.2,.6,17.2,2.4,1.2,2.4],["banda2","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",8.4,.6,18.2,2.4,1.2,2.4],["hac","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",1.6,1.7,-.5,.9,2.1,.8],["hac2","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",-1.6,1.7,-.5,.9,2.1,.8],["batbuu","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",8.72,2,1.7,.8,2.8,3.6],["batbuu2","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",-8.72,2,1.7,.8,2.8,3.6],["tan","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",2.4,2.3,-2.15,1,2.6,.6],["tan2","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",-2.4,2.3,-2.15,1,2.6,.6],["congdong","Ban c\xF4ng \u0111\u1ED3ng","Th\u1EDD chung c\xE1c v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u656C\u5982\u5728 (K\xEDnh nh\u01B0 t\u1EA1i): k\xEDnh c\u1EA9n nh\u01B0 ng\u01B0\u1EDDi \u0111ang c\xF2n \u0111\xF3.",0,2.7,-9,3.2,3,1.2],["baivi","H\u1EADu cung: long ngai, b\xE0i v\u1ECB","N\u01A1i t\xF4n nghi\xEAm nh\u1EA5t, \u0111\u1EB7t b\xE0i v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u5FB7\u6D41\u5149 (\u0110\u1EE9c l\u01B0u quang): \u0111\u1EE9c c\u1EE7a t\u1ED5 ti\xEAn to\u1EA3 s\xE1ng m\xE3i.",0,3.3,-19.3,2.4,2.6,.8],["giapha","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",3.05,2.7,-19,.9,1.3,.7],["giapha2","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",-3.05,2.7,-19,.9,1.3,.7],["luhuong","L\u01B0 h\u01B0\u01A1ng ngo\xE0i s\xE2n","N\xE9n h\u01B0\u01A1ng \u0111\u1EA7u ti\xEAn k\xEDnh tr\u1EDDi \u0111\u1EA5t v\xE0 ti\xEAn t\u1ED5 tr\u01B0\u1EDBc khi v\xE0o nh\xE0 th\u1EDD.",0,1.4,11.2,2.4,2.2,2,"huong0"],["binhphong","B\xECnh phong","Ch\u1EAFn tr\u01B0\u1EDBc s\xE2n theo quan ni\u1EC7m phong thu\u1EF7, gi\u1EEF s\u1EF1 k\xEDn \u0111\xE1o, t\u1EE5 kh\xED l\xE0nh.",0,1.6,16.6,4,2.8,.8],["bia","Bia c\xF4ng \u0111\u1EE9c","Ghi c\xF4ng nh\u1EEFng ng\u01B0\u1EDDi \u0111\xF3ng g\xF3p d\u1EF1ng v\xE0 tu s\u1EEDa nh\xE0 th\u1EDD.",-9.2,1.5,13.5,1.6,2.6,1.6],["lau","L\u1EA7u ho\xE1 v\xE0ng","N\u01A1i ho\xE1 v\xE0ng m\xE3 sau khi l\u1EC5 xong.",9.6,1.5,9.5,1.7,2.8,1.7],["thanlinh","Ban Th\u1EA7n linh","Th\u1EDD th\u1EA7n linh cai qu\u1EA3n \u0111\u1EA5t \u0111ai n\u01A1i d\u1EF1ng nh\xE0 th\u1EDD. Ho\xE0nh phi \u5A01\u9748\u986F\u8D6B (Uy linh hi\u1EC3n h\xE1ch).",-7.2,1.9,.3,1.9,2.4,.9],["thodia","Ban Th\u1ED5 \u0111\u1ECBa","Th\u1EDD Th\u1ED5 c\xF4ng, Th\u1ED5 \u0111\u1ECBa tr\xF4ng coi, gi\u1EEF y\xEAn \u0111\u1EA5t h\u01B0\u01A1ng ho\u1EA3. Ho\xE0nh phi \u798F\u5FB7\u6B63\u795E (Ph\xFAc \u0111\u1EE9c ch\xEDnh th\u1EA7n).",7.2,1.9,.3,1.9,2.4,.9],["anhhung","Ban Anh h\xF9ng d\xE2n t\u1ED9c","T\u01B0\u1EDFng nh\u1EDB \u0110\u1EE9c Th\xE1nh Tr\u1EA7n H\u01B0ng \u0110\u1EA1o v\xE0 c\xE1c b\u1EADc anh h\xF9ng c\xF3 c\xF4ng gi\u1EEF n\u01B0\u1EDBc. Ho\xE0nh phi \u9673\u671D\u986F\u8056 (Tr\u1EA7n tri\u1EC1u hi\u1EC3n th\xE1nh).",-6.2,2.5,-9.15,1.9,2.6,.9],["bacho","Ban th\u1EDD B\xE1c H\u1ED3","Con ch\xE1u t\u01B0\u1EDFng nh\u1EDB c\xF4ng \u01A1n Ch\u1EE7 t\u1ECBch H\u1ED3 Ch\xED Minh.",6.2,2.5,-9.15,1.9,2.6,.9],["chieumuc","Ban t\u1EA3 chi\xEAu","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn tr\xE1i theo l\u1ED1i chi\xEAu m\u1EE5c.",-4.6,2.9,-19,1.8,1.8,.8],["chieumuc2","Ban h\u1EEFu m\u1EE5c","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn ph\u1EA3i theo l\u1ED1i chi\xEAu m\u1EE5c.",4.6,2.9,-19,1.8,1.8,.8],["cong","C\u1ED5ng nh\xE0 th\u1EDD","\u5B8B\u65CF\u7960\u5802 (T\u1ED1ng t\u1ED9c t\u1EEB \u0111\u01B0\u1EDDng): nh\xE0 th\u1EDD h\u1ECD T\u1ED1ng. Con ch\xE1u b\u01B0\u1EDBc qua c\u1ED5ng l\xE0 v\u1EC1 v\u1EDBi c\u1ED9i ngu\u1ED3n.",0,4.1,29.5,3.2,1.4,1],["ho","H\u1ED3 b\xE1n nguy\u1EC7t","M\u1EB7t n\u01B0\u1EDBc tr\u01B0\u1EDBc nh\xE0 th\u1EDD, theo quan ni\u1EC7m x\u01B0a l\xE0 n\u01A1i t\u1EE5 ph\xFAc. Trong h\u1ED3 c\xF3 sen, s\xFAng v\xE0 \u0111\xE0n c\xE1 koi.",0,.3,36.5,12,.6,6]],bM={ho:"ho",thanlinh:"thanlinh",thodia:"thodia",anhhung:"anhhung",bacho:"bacho",chieumuc:"chieumuc2",luhuong:"luhuong",chiengtrong:"chieng",trongchuong:"trong",trungduong:"congdong",haucung:"baivi",tdtrong:"huongan"},wM={trong:"\u0110\xE1nh tr\u1ED1ng",chuong:"Th\u1EC9nh chu\xF4ng",chieng:"\u0110\xE1nh chi\xEAng",khanh:"G\xF5 kh\xE1nh",huong0:"Th\u1EAFp h\u01B0\u01A1ng",huong1:"Th\u1EAFp h\u01B0\u01A1ng"};function am({S:i,C:e,R:t,box:n,sun:s,hemi:r,skyMat:o,smokeT:a,sunDir:c}){let l,u=()=>(l=l||new(window.AudioContext||window.webkitAudioContext),l.resume(),l);function f(P,L,O){let z=u(),D=z.currentTime,v=z.createGain();v.gain.value=O,v.connect(z.destination);for(let[C,S,b,G]of L)for(let ee of[0,G||1.3]){let j=z.createOscillator(),ce=z.createGain();j.frequency.value=P*C+ee,ce.gain.setValueAtTime(1e-4,D),ce.gain.exponentialRampToValueAtTime(S/2,D+.012),ce.gain.exponentialRampToValueAtTime(1e-4,D+b),j.connect(ce).connect(v),j.start(D),j.stop(D+b)}}function h(P=0){let L=u(),O=L.currentTime+P,z=L.createOscillator(),D=L.createGain();z.frequency.setValueAtTime(125,O),z.frequency.exponentialRampToValueAtTime(52,O+.35),D.gain.setValueAtTime(.9,O),D.gain.exponentialRampToValueAtTime(.001,O+1.1),z.connect(D).connect(L.destination),z.start(O),z.stop(O+1.15);let v=L.createBuffer(1,L.sampleRate*.25,L.sampleRate),C=v.getChannelData(0);for(let ee=0;ee<C.length;ee++)C[ee]=(Math.random()*2-1)*Math.pow(1-ee/C.length,3);let S=L.createBufferSource(),b=L.createBiquadFilter(),G=L.createGain();b.type="lowpass",b.frequency.value=700,G.gain.value=.5,S.buffer=v,S.connect(b).connect(G).connect(L.destination),S.start(O)}let d={trong(){[0,.55,1,1.3].forEach(h)},chuong(){f(148,[[1,1,8],[2,.5,6],[2.76,.35,4],[5.4,.15,2.2]],.3)},chieng(){f(98,[[1,1,6,.8],[1.48,.55,5,2.1],[2.09,.45,4,3.2],[2.56,.3,3,4],[3.9,.14,1.8,6]],.32)},khanh(){f(392,[[1,1,4],[2.32,.5,2.6],[3.86,.28,1.6],[6.1,.1,.8]],.22)}},p=[],_=new It({color:16738848,emissive:16730632,emissiveIntensity:5}),m=new It({color:6964514,roughness:.9}),g={huong0:[0,1.82,11.65,1.35],huong1:[0,2,-.28,.85],huong2:[0,2.74,-8.75,.85],huong3:[0,2.86,-18.99,.45]};function M(P){if(p.some(S=>S.k===P))return!1;let[L,O,z,D]=g[P],v=[-.09,0,.09].map(S=>{let b=new He;b.position.set(L+S*D,O,z),b.scale.setScalar(D),b.rotation.z=-S*1.2;let G=new et(new Ft(.018,.018,1,8),m),ee=new et(new Qe(.028,12,8),_);return b.add(G,ee),i.add(b),{g:b,body:G,tip:ee}}),C=Array.from({length:60},()=>{let S=new yi(new si({map:a,transparent:!0,depthWrite:!1,opacity:0}));return i.add(S),S});return p.push({k:P,t:0,sticks:v,puffs:C,top:new J(L,O,z),s:D}),f(174,[[1,1,6],[2,.45,4],[2.76,.3,3]],.25),!0}let I=new Jt({visible:!1}),R=om.map(P=>{let L=new et(new tn(P[6],P[7],P[8]),I);return L.position.set(P[3],P[4],P[5]),L.updateMatrixWorld(),L.userData.it=P,L}),w=document.getElementById("card"),T=document.getElementById("ct"),x=document.getElementById("cp"),A=document.getElementById("ca"),H=null;function B(P){if(H=P,!P){w.hidden=!0;return}T.textContent=P[1],x.textContent=P[2],A.hidden=!P[9],P[9]&&(A.textContent=wM[P[9]]),w.hidden=!1}let Q=[];function ne(P){let L=new et(new mt(.45,.012,8,48),new Jt({color:16767370,transparent:!0}));L.position.set(P[3],P[4],P[5]+P[8]/2),i.add(L),Q.push({m:L,t:0})}function $(){if(!H||!H[9])return;let P=H[9];try{d[P]?(d[P](),ne(H)):M(P)||(x.textContent="H\u01B0\u01A1ng \u0111ang ch\xE1y, xin \u0111\u1EE3i t\xE0n r\u1ED3i th\u1EAFp ti\u1EBFp.")}catch{}}A.onclick=$,document.getElementById("cx").onclick=()=>B(null);let K=new Sa,Y=null;n.addEventListener("pointerdown",P=>Y=[P.clientX,P.clientY]),n.addEventListener("pointerup",P=>{if(!Y||Math.hypot(P.clientX-Y[0],P.clientY-Y[1])>8)return;let L=n.getBoundingClientRect();K.setFromCamera(new ge((P.clientX-L.left)/L.width*2-1,-((P.clientY-L.top)/L.height)*2+1),e);let O=K.intersectObjects(R,!1).find(D=>D.distance<45);if(!O){B(null);return}let z=O.object.userData.it;B(z),d[z[9]]&&$()});let te=new He;te.visible=!1,i.add(te);let ie=[],ae=(P,L=0)=>new It({color:P,roughness:.6,side:ft,emissive:P,emissiveIntensity:L}),W=ae(8001296),q=ae(14263872,.15),E=[12588046,2062906,15909402,1919644,15789280];function U(P,L,O){let z=new He;z.position.set(P,0,L),te.add(z);let D=new et(new Ft(.035,.05,4.2,8),W);D.position.y=2.1,z.add(D);let v=new Ut(1.1,1.1,14,14);v.translate(.6,0,0);let C=new He;C.position.y=3.45,z.add(C);let S=[1.16,.86,.6,.38,.18].map((G,ee)=>{let j=v.clone(),ce=new et(j,ae(E[(O+ee)%5]));return j.translate(-.6,0,0),j.scale(G,G,1),j.translate(.64,0,0),ce.userData.base=j.attributes.position.array.slice(),ce.userData.off=ee*.004,ce.castShadow=ee===0,C.add(ce),ce}),b=new et(new an(.07,.3,8),q);b.position.y=4.35,z.add(b),ie.push({layers:S,ph:O*1.7,side:P<0?1:-1})}[-1,1].forEach(P=>[8.8,11.4,14.6,17.6,21.6,25.6].forEach((L,O)=>U(P*5.9,L,O+(P>0?2:0)))),[-1,1].forEach((P,L)=>U(P*7.2,30.3,L*3));let X=ae(13637644,.9);for(let P of[9.6,15.2,22.6])for(let L=0;L<=16;L++){let O=-12+L*1.5,z=5-.6*Math.sin(L/16*Math.PI),D=new et(new Qe(.17,16,12),X);D.scale.y=.85,D.position.set(O,z-.18,P),te.add(D);for(let v of[-1,1]){let C=new et(new Ft(.07,.07,.04,10),q);C.position.set(O,z-.18+v*.15,P),te.add(C)}if(L<16){let v=O+1.5,C=5-.6*Math.sin((L+1)/16*Math.PI),S=new et(new Ft(.008,.008,Math.hypot(1.5,C-z),4),W);S.position.set((O+v)/2,(z+C)/2,P),S.rotation.z=Math.PI/2+Math.atan2(C-z,1.5),te.add(S)}}let N=new He;N.visible=!1,i.add(N);for(let[P,L,O,z,D]of Oe?[[0,4.2,31.2,14,9],[0,3,12,16,20]]:[[-5,1.5,9,6,8],[5,1.5,9,6,8],[-5,1.5,14.2,6,8],[5,1.5,14.2,6,8],[0,4.2,31.2,14,9],[0,2.3,11.2,8,9],[-5,1.5,22,6,9],[5,1.5,22,6,9]]){let v=new vi(16752704,z,D,1.7);v.position.set(P,L,O),N.add(v)}let F={sun:s.color.getHex(),si:s.intensity,hi:r.intensity,hc:r.color.getHex(),env:i.environmentIntensity,exp:t.toneMappingExposure,fog:i.fog.color.getHex()};function y(P){let L=P==="dem";o.uniforms.night.value=L?1:0,s.color.setHex(L?9349344:F.sun),s.intensity=L?.55:F.si,r.color.setHex(L?3820152:F.hc),r.intensity=L?.35:F.hi,i.environmentIntensity=L?.16:F.env,t.toneMappingExposure=L?1.1:F.exp,i.fog.color.setHex(L?725284:F.fog),N.visible=L,te.visible=P==="gio"}return{mode:y,thap:M,stop(P){let L=bM[P];B(L?om.find(O=>O[0]===L):null)},tick(P,L){for(let O=Q.length-1;O>=0;O--){let z=Q[O];z.t+=P,z.m.scale.setScalar(1+z.t*2.2),z.m.material.opacity=Math.max(0,1-z.t),z.m.quaternion.copy(e.quaternion),z.t>1&&(i.remove(z.m),Q.splice(O,1))}for(let O=p.length-1;O>=0;O--){let z=p[O];z.t+=P;let D=Math.min(1,z.t/1.5),v=Math.min(1,Math.max(0,(z.t-1.5)/18)),C=.75*(1-.9*v);for(let S of z.sticks)S.g.position.y=z.top.y+(1-D)*.4,S.body.scale.y=C,S.body.position.y=C/2,S.tip.position.y=C,S.tip.visible=v<1;z.puffs.forEach((S,b)=>{let G=(L*.8+b*.067)%4,ee=G/4;S.position.set(z.top.x+Math.sin(G*2+b)*.12*ee+ee*ee*.3,z.top.y+C*z.s+G*.45,z.top.z+Math.cos(G*1.7+b)*.1*ee);let j=.07+ee*.6;S.scale.set(j,j*1.6,1),S.material.opacity=D>=1&&v<1?Math.min(1,ee*8)*(1-ee)*.4:0}),z.t>23&&(z.sticks.forEach(S=>i.remove(S.g)),z.puffs.forEach(S=>i.remove(S)),p.splice(O,1))}if(te.visible)for(let O of ie)for(let z of O.layers){let D=z.geometry.attributes.position,v=z.userData.base;for(let C=0;C<D.count;C++){let S=v[C*3];D.setZ(C,Math.sin(S*5-L*4+O.ph)*.13*S+z.userData.off),D.setX(C,S*O.side)}D.needsUpdate=!0,z.geometry.computeVertexNormals()}}}}function cm(i){let e=new Map,t=new Map,n=i.clone();return lm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function lm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)lm(i.children[n],e.children[n],t)}var Tu=class extends Di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new b0(t)}),this.register(function(t){return new w0(t)}),this.register(function(t){return new A0(t)}),this.register(function(t){return new U0(t)}),this.register(function(t){return new F0(t)}),this.register(function(t){return new O0(t)}),this.register(function(t){return new R0(t)}),this.register(function(t){return new C0(t)}),this.register(function(t){return new P0(t)}),this.register(function(t){return new I0(t)}),this.register(function(t){return new T0(t)}),this.register(function(t){return new L0(t)}),this.register(function(t){return new E0(t)}),this.register(function(t){return new D0(t)}),this.register(function(t){return new N0(t)}),this.register(function(t){return new M0(t)}),this.register(function(t){return new bu(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new bu(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new B0(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ss.extractUrlBase(e);o=ss.resolveURL(l,this.path)}else o=ss.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Zr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pm){try{o[xt.KHR_BINARY_GLTF]=new z0(e)}catch(f){s&&s(f);return}r=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new q0(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case xt.KHR_MATERIALS_UNLIT:o[f]=new S0;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[f]=new G0(r,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[f]=new k0;break;case xt.KHR_MESH_QUANTIZATION:o[f]=new V0;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function AM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function $t(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},M0=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Be(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Fn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new tr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new vi(u),l.distance=f;break;case"spot":l=new _a(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},S0=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Jt}extendParams(e,t,n){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Fn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},T0=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},b0=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return $t(this.parser,e,this.name)!==null?At:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(r,r)}return Promise.all(s)}},w0=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return $t(this.parser,e,this.name)!==null?At:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},A0=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?At:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},E0=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return $t(this.parser,e,this.name)!==null?At:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},R0=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return $t(this.parser,e,this.name)!==null?At:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Fn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ct)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},C0=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?At:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},P0=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return $t(this.parser,e,this.name)!==null?At:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(r[0],r[1],r[2],Fn),Promise.all(s)}},I0=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?At:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},L0=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?At:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(r[0],r[1],r[2],Fn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ct)),Promise.all(s)}},N0=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return $t(this.parser,e,this.name)!==null?At:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},D0=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return $t(this.parser,e,this.name)!==null?At:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},U0=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},F0=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},O0=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},bu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},B0=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ai.TRIANGLES&&l.mode!==ai.TRIANGLE_STRIP&&l.mode!==ai.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(let p of f){let _=new $e,m=new J,g=new vt,M=new J(1,1,1),I=new Zs(p.geometry,p.material,h);for(let w=0;w<h;w++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,w),c.SCALE&&M.fromBufferAttribute(c.SCALE,w),I.setMatrixAt(w,_.compose(m,g,M));let R=null;for(let w in c)if(w==="_COLOR_0"){let T=c[w];I.instanceColor=new $i(T.array,T.itemSize,T.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(R===null){let x=I.geometry;R=new at,R.name=x.name;for(let A in x.attributes)R.setAttribute(A,x.attributes[A]);for(let A in x.morphAttributes)R.morphAttributes[A]=x.morphAttributes[A];x.index!==null&&R.setIndex(x.index),R.morphTargetsRelative=x.morphTargetsRelative;for(let A of x.groups)R.addGroup(A.start,A.count,A.materialIndex);x.boundingBox!==null&&(R.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(R.boundingSphere=x.boundingSphere.clone()),R.drawRange.start=x.drawRange.start,R.drawRange.count=x.drawRange.count,R.userData=Object.assign({},x.userData),I.geometry=R}let T=c[w];R.setAttribute(w,new $i(T.array,T.itemSize,T.normalized))}Xt.prototype.copy.call(I,p),this.parser.assignFinalMaterial(I),d.push(I)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},pm="glTF",Ka=12,um={JSON:1313821514,BIN:5130562},z0=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ka,r=new DataView(e,Ka),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===um.JSON){let l=new Uint8Array(e,Ka+o,a);this.content=n.decode(l)}else if(c===um.BIN){let l=Ka+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},G0=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let f=W0[u]||u.toLowerCase();a[f]=o[u]}for(let u in e.attributes){let f=W0[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=xo[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let _=d.attributes[p],m=c[p];m!==void 0&&(_.normalized=m)}f(d)},a,l,Fn,h)})})}},k0=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},V0=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},wu=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,p=e*l,_=p-l,m=-2*d+3*h,g=d-h,M=1-m,I=g-h+f;for(let R=0;R!==a;R++){let w=o[_+R+a],T=o[_+R+c]*u,x=o[p+R+a],A=o[p+R]*u;r[R]=M*w+I*T+m*x+g*A}return r}},EM=new vt,H0=class extends wu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return EM.fromArray(r).normalize().toArray(r),r}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hm={9728:Vt,9729:hn,9984:eo,9985:ml,9986:Ia,9987:Fi},fm={33071:ti,33648:Lr,10497:Gn},_0={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},W0={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},RM={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Hs},y0={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function CM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new It({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wn})),i.DefaultMaterial}function cr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function PM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function IM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function LM(i){let e,t=i.extensions&&i.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+v0(t.attributes):e=i.indices+":"+v0(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+v0(i.targets[n]);return e}function v0(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function X0(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function NM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var DM=new $e,q0=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new AM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ma(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ya(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return cr(r,a,s),Gi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ss.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=_0[s.type],a=xo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Zt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=_0[s.type],l=xo[s.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,m;if(d&&d!==f){let g=Math.floor(h/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,I=t.cache.get(M);I||(_=new l(a,g*d,s.count*d/u),I=new Ks(_,d/u),t.cache.add(M,I)),m=new xs(I,c,h%d/u,p)}else a===null?_=new l(s.count*c):_=new l(a,h,s.count*c),m=new Zt(_,c,p);if(s.sparse!==void 0){let g=_0.SCALAR,M=xo[s.sparse.indices.componentType],I=s.sparse.indices.byteOffset||0,R=s.sparse.values.byteOffset||0,w=new M(o[1],I,s.sparse.count*g),T=new l(o[2],R,s.sparse.count*c);a!==null&&(m=new Zt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,A=w.length;x<A;x++){let H=w[x];if(m.setX(H,T[x*c]),c>=2&&m.setY(H,T[x*c+1]),c>=3&&m.setZ(H,T[x*c+2]),c>=4&&m.setW(H,T[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=hm[h.magFilter]||hn,u.minFilter=hm[h.minFilter]||Fi,u.wrapS=fm[h.wrapS]||Gn,u.wrapT=fm[h.wrapT]||Gn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Vt&&u.minFilter!==hn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(m){let g=new fn(m);g.needsUpdate=!0,d(g)}),t.load(ss.resolveURL(h,r.path),_,void 0,p)})})}let f=u.then(function(h){return l===!0&&a.revokeObjectURL(c),Gi(h,o),h.userData.mimeType=o.mimeType||NM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Wr,Bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Hr,Bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return It}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[xt.KHR_MATERIALS_UNLIT]){let f=s[xt.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Fn),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,Ct)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=ft);let u=r.alphaMode||y0.OPAQUE;if(u===y0.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===y0.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Jt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Jt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Jt){let f=r.emissiveFactor;a.emissive=new Be().setRGB(f[0],f[1],f[2],Fn)}return r.emissiveTexture!==void 0&&o!==Jt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(l).then(function(){let f=new o(a);return r.name&&(f.name=r.name),Gi(f,r),t.associations.set(f,{materials:e}),r.extensions&&cr(s,f,r),f})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return dm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=LM(l),f=s[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=dm(new at,l,t),l.mode===ai.TRIANGLE_STRIP?h=h.then(d=>h0(d,Ba)):l.mode===ai.TRIANGLE_FAN&&(h=h.then(d=>h0(d,no))),s[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?CM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let _=u[d],m=o[d],g,M=l[d];if(m.mode===ai.TRIANGLES||m.mode===ai.TRIANGLE_STRIP||m.mode===ai.TRIANGLE_FAN||m.mode===void 0){let I=r.isSkinnedMesh===!0,R=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");I&&R===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=I&&R?new $o(_,M):new et(_,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ai.LINES)g=new jo(_,M);else if(m.mode===ai.LINE_STRIP)g=new Js(_,M);else if(m.mode===ai.LINE_LOOP)g=new ea(_,M);else if(m.mode===ai.POINTS)g=new ta(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&IM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Gi(g,r),m.extensions&&cr(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&cr(s,f[0],r),f[0];let h=new He;r.extensions&&cr(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(iu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new is(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let f=o[l];if(f){a.push(f);let h=new $e;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Qo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],p=s.samplers[d.sampler],_=d.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",M)),l.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],_=f[3],m=f[4],g=[];for(let I=0,R=h.length;I<R;I++){let w=h[I],T=d[I],x=p[I],A=_[I],H=m[I];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let B=n._createAnimationTracks(w,T,x,A,H);if(B)for(let Q=0;Q<B.length;Q++)g.push(B[Q])}let M=new js(r,void 0,g);return Gi(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,DM)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new J().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new kr:l.length>1?u=new He:l.length===1?u=l[0]:u=new Xt,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Gi(u,r),r.extensions&&cr(n,u,r),r.matrix!==void 0){let f=new $e;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new He;n.name&&(r.name=s.createUniqueName(n.name)),Gi(r,n),n.extensions&&cr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++){let h=c[u];h.parent!==null?r.add(cm(h)):r.add(h)}let l=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Bn||h instanceof fn)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}ws[r.path]===ws.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(ws[r.path]){case ws.weights:u=es;break;case ws.rotation:u=ts;break;case ws.translation:case ws.scale:u=Ms;break;default:n.itemSize===1?u=es:u=Ms;break}let f=s.interpolation!==void 0?RM[s.interpolation]:Ws,h=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let _=new u(c[d]+"."+ws[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=X0(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ts?H0:wu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function UM(i,e,t){let n=e.attributes,s=new On;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new J(c[0],c[1],c[2]),new J(l[0],l[1],l[2])),a.normalized){let u=X0(xo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new J,c=new J;for(let l=0,u=r.length;l<u;l++){let f=r[l];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let _=X0(xo[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new kn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function dm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=W0[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ut.workingColorSpace!==Fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Gi(i,e),UM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?PM(i,e.targets,t):i})}var yt=(i=0,e=0,t=0)=>new J(i,e,t),mm={nam:{ao:["#14306e","#d9b45a"],quan:15525850,khan:1055816,hai:1314828,ta:.62,nu:!1,cao:1.69},nu:{ao:["#b3122a","#f2cc6a"],quan:16052198,khan:12721203,hai:9310752,ta:.97,nu:!0,cao:1.62},cu:{ao:["#560d14","#d4a84a"],quan:15525850,khan:1708046,hai:1314828,ta:.66,nu:!1,cao:1.66,gia:!0},be:{ao:["#e59a12","#b3121c"],quan:12065312,khan:12721186,hai:9310752,ta:.6,nu:!1,cao:1.28,be:!0}};function FM(i,e,t){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,512,512),s.globalAlpha=.05,s.strokeStyle="#fff";for(let a=0;a<512;a+=4)s.beginPath(),s.moveTo(a,0),s.lineTo(a,512),s.stroke();let r=(a,c,l,u)=>{if(s.save(),s.translate(a,c),s.globalAlpha=u,s.strokeStyle=s.fillStyle=e,s.lineWidth=l*.08,t==="sen"){for(let[f,h]of[[0,1],[-.55,.88],[.55,.88],[-1.1,.7],[1.1,.7]])s.save(),s.translate(0,l*.35),s.rotate(f),s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(l*.38,-l*h*.35,l*.2,-l*h*.95,0,-l*h*1.15),s.bezierCurveTo(-l*.2,-l*h*.95,-l*.38,-l*h*.35,0,0),s.stroke(),s.restore();s.beginPath(),s.moveTo(-l*.8,l*.55),s.quadraticCurveTo(0,l*.95,l*.8,l*.55),s.stroke()}else{for(let f of[1,.84])s.beginPath(),s.arc(0,0,l*f,0,6.2832),s.stroke();s.font="bold "+Math.round(l*1.15)+"px serif",s.textAlign="center",s.textBaseline="middle",s.fillText("\u58FD",0,l*.05)}s.restore()};for(let a=0;a<=4;a++)for(let c=0;c<=4;c++)r(c*128+a%2*64,a*128,36,.6),r(c*128+a%2*64+64,a*128+64,8,.4);let o=new on(n);return o.wrapS=o.wrapT=Gn,o.colorSpace=Ct,o.anisotropy=4,o}var lr=(i,e=.6,t={})=>new It(Object.assign({color:i,roughness:e,side:ft},t)),OM=(i,e={})=>new At(Object.assign({color:i,roughness:.55,sheen:.45,sheenRoughness:.35,sheenColor:16773328,side:ft},e)),Mn=(i,e,t)=>{let n=new et(e,t);return n.frustumCulled=!1,i.add(n),n},_o=(i,e,t=24,n=8)=>new Ht(new Ot(i),t,e,n);function gm(i,e,t){let n=new It({roughness:.62,metalness:.05,normalMap:e,side:ft});return e&&n.normalScale.set(.45,.45),n.onBeforeCompile=s=>{s.uniforms.gam={value:i},s.vertexShader=`attribute vec3 cho; attribute vec3 huong; varying vec3 vCho; varying vec3 vHuong;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCho = cho; vHuong = huong;`),s.fragmentShader=`uniform sampler2D gam; varying vec3 vCho; varying vec3 vHuong;
`+s.fragmentShader.replace("#include <map_fragment>","vec3 w = pow(abs(normalize(vHuong)), vec3(6.0)); w /= (w.x + w.y + w.z); float b = "+t.toFixed(4)+`;
 vec4 c = texture2D(gam, vCho.zy * b) * w.x + texture2D(gam, vCho.xz * b) * w.y + texture2D(gam, vCho.xy * b) * w.z; diffuseColor.rgb *= c.rgb;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += diffuseColor.rgb * 0.08;`)},n.customProgramCacheKey=()=>"gam"+t,n}function BM(i,e,t){let n;e.traverse(E=>{E.isSkinnedMesh&&!n&&(n=E)});let s=[];e.traverse(E=>{E.isSkinnedMesh&&s.push(E)}),e.updateMatrixWorld(!0);let r=E=>e.getObjectByName("Bip01_"+E),o=E=>r(E).getWorldPosition(yt()),a=o("Neck").y,c=o("Pelvis").y,l=a/152,u=FM(t.ao[0],t.ao[1],t.nu?"sen":"tho"),f=s.map(E=>{let U=E.geometry,X=U.attributes.position.count,N=new Float32Array(X*3),F=new Float32Array(X*3),y=new Array(X),P=new Array(X),L=new st().getNormalMatrix(E.matrixWorld),O=yt(),z=yt(),D=U.attributes.skinIndex,v=U.attributes.skinWeight;for(let C=0;C<X;C++){O.fromBufferAttribute(U.attributes.position,C).applyMatrix4(E.matrixWorld),z.fromBufferAttribute(U.attributes.normal,C).applyMatrix3(L).normalize(),O.toArray(N,C*3),z.toArray(F,C*3);let S=0,b=-1;for(let ee=0;ee<4;ee++)v.getComponent(C,ee)>b&&(b=v.getComponent(C,ee),S=D.getComponent(C,ee));let G=E.skeleton.bones[S].name.replace("Bip01_","");P[C]=G,y[C]=/Hand|Finger/.test(G)?"tay":/Foot|Toe/.test(G)?"giay":/Thigh|Calf/.test(G)||G==="Pelvis"&&O.y<c-3*l?"quan":/Spine|Pelvis|Clavicle|UpperArm|Forearm/.test(G)?O.y<a+1.5*l||!/Spine2|Clavicle/.test(G)?"ao":"da":/Neck/.test(G)&&O.y<a+.5*l?"ao":"da"}return{m:E,g:U,n:X,cho:N,huong:F,loai:y,bone:P}}),h=null;for(let E of[].concat(n.material))E.name==="body"&&(h=E);let d=gm(u,h&&h.normalMap,1/(34*l)),p=new It({color:t.quan,roughness:.5,normalMap:h&&h.normalMap,side:ft,emissive:t.quan,emissiveIntensity:.07});p.normalScale.set(.4,.4);let _=lr(t.hai,.32,{metalness:.15,emissive:t.hai,emissiveIntensity:.1});for(let E of f){let U=[].concat(E.m.material),X=E.g.index.array,N=E.g.groups.length?E.g.groups:[{start:0,count:X.length,materialIndex:0}],F=[...U,d,p,_],y=F.map(()=>[]);for(let D of N)for(let v=D.start;v<D.start+D.count;v+=3){let C=X[v],S=X[v+1],b=X[v+2],G=[E.loai[C],E.loai[S],E.loai[b]],ee=G[0]===G[1]||G[0]===G[2]?G[0]:G[1],j=U[D.materialIndex].name==="opacity";y[j?D.materialIndex:ee==="ao"?U.length:ee==="quan"?U.length+1:ee==="giay"?U.length+2:D.materialIndex].push(C,S,b)}let P=[];E.g.clearGroups(),y.forEach((D,v)=>{if(D.length){E.g.addGroup(P.length,D.length,v);for(let C of D)P.push(C)}}),E.g.setIndex(P),E.m.material=F,E.g.setAttribute("cho",new Zt(E.cho,3)),E.g.setAttribute("huong",new Zt(E.huong,3));let L=E.m.matrixWorld.clone().invert(),O=yt(),z=yt();for(let D=0;D<E.n;D++){let v=E.loai[D];if(v!=="quan"&&v!=="ao")continue;O.fromArray(E.cho,D*3),z.fromArray(E.huong,D*3);let C=.35;if(v==="quan"){let S=Math.max(0,Math.min(1,(c-O.y)/c));C=.3+S*S*(t.nu?4.2:2.8),z.y*=.15}O.addScaledVector(z,C*l).applyMatrix4(L),E.g.attributes.position.setXYZ(D,O.x,O.y,O.z)}E.g.attributes.position.needsUpdate=!0}for(let E of f)for(let U of[].concat(E.m.material))U===d||U===p||U===_||U.map&&(U.emissive.set(16777215),U.emissiveMap=U.map,U.emissiveIntensity=.1,U.map.anisotropy=4);let m=(E,U)=>{for(let X of f)for(let N=0;N<X.n;N++)E(X,N)&&U(X.cho[N*3],X.cho[N*3+1],X.cho[N*3+2])},g=E=>{let U=new On,X=yt();return m(E,(N,F,y)=>U.expandByPoint(X.set(N,F,y))),U},M=(E,U)=>(i.add(U),U.updateMatrixWorld(!0),r(E).attach(U),U),I=()=>new He,R=lr(15779936,.28,{metalness:.75,emissive:3811328}),w=lr(t.ao[1],.4,{metalness:.35,emissive:t.ao[1],emissiveIntensity:.12}),T=c+9*l,x=g((E,U)=>/Spine|Pelvis|Thigh/.test(E.bone[U])&&Math.abs(E.cho[U*3+1]-T)<4*l),A=g((E,U)=>/Pelvis|Thigh|Spine/.test(E.bone[U])&&Math.abs(E.cho[U*3+1]-(c-5*l))<5*l),H=t.ta*(T-6),B=(A.max.z+A.min.z)/2,Q=(x.max.x-x.min.x)/2+.25,ne=(A.max.x-A.min.x)/2+1,$=gm(u,null,1/(34*l)),K=[1,-1].map(E=>{let U=I();i.add(U);let X=(E>0?x.max.z-B:B-x.min.z)+.3,N=(E>0?A.max.z-B:B-A.min.z)+1.3,F=(C,S)=>{let b=S*H,G=Math.min(1,b/(16*l)),ee=(C-.5)*2*(1.48-S*.5),j=Q+(ne-Q)*G+S*(t.nu?3:5),ce=X+(N-X)*G+S*2.5;return yt(Math.sin(ee)*j*E,-b+Math.abs(C-.5)*S*3,Math.cos(ee)*ce*E*(1+Math.sin(C*19)*.03*S))},y=28,P=20,L=[],O=[],z=[],D=[];for(let C=0;C<=P;C++)for(let S=0;S<=y;S++){let b=F(S/y,C/P);L.push(b.x,b.y,b.z),O.push(b.x,b.y+T,b.z+B),z.push(S/y,C/P)}for(let C=0;C<P;C++)for(let S=0;S<y;S++){let b=C*(y+1)+S,G=b+y+1;D.push(b,G,b+1,G,G+1,b+1)}let v=new at;v.setAttribute("position",new ze(L,3)),v.setAttribute("uv",new ze(z,2)),v.setIndex(D),v.computeVertexNormals(),v.setAttribute("cho",new ze(O,3)),v.setAttribute("huong",v.attributes.normal.clone()),Mn(U,v,$);for(let C of[0,1])Mn(U,_o(Array.from({length:11},(S,b)=>F(C,b/10)),.3*l,30,5),w);return Mn(U,_o(Array.from({length:21},(C,S)=>F(S/20,1)),.38*l,48,5),w),U}),Y=g((E,U)=>/Neck|Spine2|Clavicle|Head/.test(E.bone[U])&&Math.abs(E.cho[U*3+1]-(a+2.5*l))<1.5*l&&Math.abs(E.cho[U*3])<9*l);{let E=I();E.position.copy(Y.getCenter(yt())),E.position.y=a+2.2*l;let U=(Y.max.x-Y.min.x)/2+.25,X=(Y.max.z-Y.min.z)/2+.25,N=4.2*l;Mn(E,new Ft(.96,1.04,N,40,1,!0),lr(t.ao[0],.55)).scale.set(U,1,X);let F=Mn(E,new mt(1,.045,6,48),w);F.rotation.x=Math.PI/2,F.position.y=N/2,F.scale.set(U*.97,X*.97,4),M("Neck",E)}let te=(E,U)=>{let X=-1e9;return m((N,F)=>N.loai[F]==="ao"&&Math.abs(N.cho[F*3]-E)<2.6*l&&Math.abs(N.cho[F*3+1]-U)<2.6*l,(N,F,y)=>{y>X&&(X=y)}),X>-1e8?X:null},ie=o("Spine2").y,ae=[[0,a+1],[4,a-4],[9,a-10],[13.5,a-17],[14,a-28],[13,c+14]].map(([E,U])=>{let X=-E*l*(t.nu?.85:1),N=(U===a+1||U>ie-30,U),F=te(X,N);return F===null?null:yt(X,N,F+.7)}).filter(Boolean);if(ae.length>2){let E=new Ot(ae),U=I();Mn(U,new Ht(E,60,.28*l,6),w);for(let X of[.04,.24,.44,.64,.92]){let N=E.getPoint(X);Mn(U,new Qe(.95*l,12,10),R).position.set(N.x,N.y,N.z+.4)}M("Spine2",U)}let W=g((E,U)=>E.bone[U]==="Head"||/Eye|Brow|Nose/.test(E.bone[U])),q=g((E,U)=>(E.bone[U]==="Head"||/Brow/.test(E.bone[U]))&&Math.abs(E.cho[U*3+1]-(W.max.y-5.5*l))<1.2*l);{let E=OM(t.khan,{emissive:t.khan,emissiveIntensity:.08}),U=I(),X=(q.max.x-q.min.x)/2+.5,N=(q.max.z-q.min.z)/2+.5;U.position.set(0,W.max.y-(t.nu?8.4:7.3)*l,(q.max.z+q.min.z)/2),U.rotation.x=t.nu?-.34:-.14;let F=(y,P,L,O)=>Mn(U,_o(Array.from({length:33},(z,D)=>{let v=D/32*6.2832;return yt(Math.sin(v)*X*L,y+Math.cos(v)*O,Math.cos(v)*N*L)}),P,80,8),E);if(t.nu){for(let P=0;P<4;P++)F(P*1.25,1.15,1.06-P*.012,.3);let y=F(1.2,.22,1.15,.3);y.material=R}else{for(let P=0;P<4;P++)F(P*1.05*l,.78*l,1.02-P*.008,(.25+P*.28)*l);for(let P of[-1,1])Mn(U,_o([yt(P*X*.55,0,N*.9),yt(0,3*l,N*1.1),yt(-P*X*.25,4.8*l,N*.98)],.6*l),E);let y=Mn(U,new Qe(1,32,12,0,6.2832,0,Math.PI/2),E);y.scale.set(X*.99,3.4*l,N*.99),y.position.y=2.6*l}M("Head",U)}if(t.gia&&r("MUpperLip")){let E=lr(15131354,.8,{emissive:3815476}),U=o("MUpperLip"),X=o("MBottomLip"),N=I();for(let F of[-1,1])for(let y=0;y<7;y++)Mn(N,_o([yt(F*.2,U.y+.7-y*.07,U.z+1.1),yt(F*(2+y*.12),U.y+.2-y*.12,U.z+.7),yt(F*(3+y*.14),X.y-1.2-y*.3,U.z-.3)],.09,12,4),E);for(let F=-10;F<=10;F++)for(let y=0;y<2;y++){let P=F*.22,L=8.5-Math.abs(F)*.45+y;Mn(N,_o([yt(P,X.y-1.7-y*.3,X.z-.2-Math.abs(F)*.12-y*.3),yt(P*.95,X.y-2-L*.45,X.z+.7-Math.abs(F)*.1),yt(P*.4+Math.sin(F*2)*.3,X.y-2-L,X.z-.3)],.1,10,4),E)}M("Head",N)}return e.traverse(E=>{E.isMesh&&(E.frustumCulled=!1,E.castShadow=!1,E.receiveShadow=!1)}),{ta:K,X:r,eoY:T,hongY:c,cz:B}}function xm(i){let e=mm[i]||mm.nam,t=new He,n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,6,64,64,62);r.addColorStop(0,"rgba(0,0,0,.6)"),r.addColorStop(.5,"rgba(0,0,0,.3)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,128,128);let o=Mn(t,new Ut(.85,.85),new Jt({map:new on(n),transparent:!0,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=.012;let a=new He;a.visible=!1,t.add(a);for(let K of[-1,0,1])Mn(a,new Ft(.0028,.0028,.34,6),lr(9067042,.8)).position.set(K*.012,.13,0),Mn(a,new Ft(.003,.0028,.06,6),lr(11017236,.7)).position.set(K*.012,-.02,0),Mn(a,new Qe(.0055,8,6),new Jt({color:16742946})).position.set(K*.012,.302,0);let c=Array.from({length:14},(K,Y)=>{let te=Mn(a,new Qe(.009,8,6),new Jt({color:15262426,transparent:!0,depthWrite:!1}));return te.userData.p=Y/14,te}),l=null,u=null,f=null,h=null,d=0,p=null,_=0,m=0,g=0,M=0,I=new Map;t.userData.cao=e.cao,new Tu().load("assets/tho/nguoi/"+i+".glb",K=>{let Y=K.scene;Y.scale.setScalar(.01);let te=new He;te.add(Y),new He().add(te),Y.scale.setScalar(1);let ae=BM(Y,Y,e);Y.scale.setScalar(.01),Y.updateMatrixWorld(!0);for(let W of ae.ta)W.removeFromParent(),t.add(W),W.scale.setScalar(.01);t.add(Y),l=ae,l.o=Y;for(let W of K.animations)for(let q of W.tracks)if(q.name==="Bip01.position"){let E=q.times.length,U=[0,1,2].map(X=>q.values[(E-1)*3+X]-q.values[X]);for(let X=0;X<E;X++)for(let N=0;N<3;N++)q.values[X*3+N]-=U[N]*(q.times[X]-q.times[0])/(q.times[E-1]-q.times[0]||1)}u=new Ma(Y),f=u.clipAction(K.animations.find(W=>W.name==="di")),h=u.clipAction(K.animations.find(W=>W.name==="dung")),h.setLoop(jl),f.play(),h.play(),f.setEffectiveWeight(0),t.userData.san=!0,t.userData.tick(.001,0)},void 0,K=>console.warn("Kh\xF4ng n\u1EA1p \u0111\u01B0\u1EE3c nh\xE2n v\u1EADt",K));let R=yt(),w=yt(),T=new vt,x=new vt,A=new vt,H=K=>{I.has(K)||I.set(K,K.quaternion.clone())};function B(K,Y,te){H(K),K.getWorldQuaternion(x),K.parent.getWorldQuaternion(A),x.premultiply(new vt().slerp(Y,te)),K.quaternion.copy(A.invert().multiply(x)),K.updateWorldMatrix(!1,!0)}function Q(K,Y,te,ie){K.getWorldPosition(R),Y.getWorldPosition(w),w.sub(R).normalize(),B(K,T.setFromUnitVectors(w,te).clone(),ie)}function ne(K,Y,te,ie){let ae=K>0?"L":"R",W=l.X(ae+"_UpperArm"),q=l.X(ae+"_Forearm"),E=l.X(ae+"_Hand"),U=W.getWorldPosition(yt()),X=q.getWorldPosition(yt()),N=E.getWorldPosition(yt()),F=U.distanceTo(X),y=X.distanceTo(N),P=Y.clone().sub(U),L=Math.min(P.length(),F+y-.003);P.normalize();let O=Math.acos(Math.max(-1,Math.min(1,(F*F+L*L-y*y)/(2*F*L)))),z=yt(K*.75,-.75,-.25).applyQuaternion(ie),D=z.sub(P.clone().multiplyScalar(z.dot(P))).normalize(),v=P.clone().multiplyScalar(Math.cos(O)).addScaledVector(D,Math.sin(O));Q(W,q,v,te);let C=q.getWorldPosition(yt());Q(q,E,U.clone().addScaledVector(P,L).sub(C).normalize(),te);let S=l.X(ae+"_Finger2"),b=l.X(ae+"_Finger1"),G=l.X(ae+"_Finger4");if(!S||!b||!G)return;let ee=yt(-K*.08,.93,.34).applyQuaternion(ie).normalize();Q(E,S,ee,te);let j=E.getWorldPosition(yt()),ce=b.getWorldPosition(yt()).sub(j).cross(G.getWorldPosition(yt()).sub(j)).multiplyScalar(-K).normalize(),fe=yt(-K,0,0).applyQuaternion(ie);ce.addScaledVector(ee,-ce.dot(ee)).normalize(),fe.addScaledVector(ee,-fe.dot(ee)).normalize(),B(E,T.setFromUnitVectors(ce,fe).clone(),te)}let $=(K,Y,te)=>{let ie=Math.max(0,Math.min(1,(te-K)/(Y-K)));return ie*ie*(3-2*ie)};return t.userData.lam=K=>{p=K,_=0},t.userData.tick=(K,Y)=>{if(M+=K,!u)return;d+=(Math.min(1,Y/1)-d)*Math.min(1,K*9),d>.2&&(p=null);for(let[N,F]of I)N.quaternion.copy(F);I.clear(),f.setEffectiveWeight(d),h.setEffectiveWeight(1-d),f.setEffectiveTimeScale(Math.max(.6,Y/(1.35*(e.cao/1.68)))),u.update(K),t.updateMatrixWorld(!0);let te=0,ie=0,ae=0;if(p){_+=K;let N=p==="chap"?1e9:p==="vai"?6.4:8.6,F=p==="huong"?2.4:.8;if(te=$(0,.8,_)*(1-$(N-.8,N,_)),p==="huong"&&(ae=$(.8,1.9,_)*(1-$(N-1.4,N-.6,_))),p!=="chap")for(let y=0;y<3;y++){let P=F+y*1.7;ie=Math.max(ie,$(P,P+.7,_)*(1-$(P+.9,P+1.55,_)))}_>N&&(p=null)}m+=(te-m)*Math.min(1,K*12),g+=(ie-g)*Math.min(1,K*12);let W=t.getWorldQuaternion(new vt),q=yt(1,0,0).applyQuaternion(W);if(g>.002)for(let[N,F]of[["Spine",.26],["Spine1",.22],["Spine2",.12],["Neck",.14]])B(l.X(N),T.setFromAxisAngle(q,F*g).clone(),1);if(a.visible=p==="huong"&&m>.6,m>.01){let N=e.cao/1.68,F=W.clone().premultiply(new vt().setFromAxisAngle(q,g*.55)),y=l.X("Spine2").getWorldPosition(yt()),P=yt(0,-.02+ae*.21,.25+ae*.04).multiplyScalar(N).applyQuaternion(F).add(y);for(let L of[1,-1])ne(L,yt(L*(p==="huong"?.032:.02)*N,-.035*N,-.01).applyQuaternion(F).add(P),m,F);a.position.copy(t.worldToLocal(P.clone())),a.position.y+=.02,a.position.z+=.005;for(let L of c){let O=(L.userData.p+M*.28)%1;L.position.set(Math.sin(O*9+L.userData.p*20)*.018*O,.31+O*.32,Math.cos(O*7)*.012*O),L.scale.setScalar(.5+O*1.8),L.material.opacity=(1-O)*.28}}let E=t.worldToLocal(l.X("Pelvis").getWorldPosition(yt())),U=0,X=0;for(let N of["L","R"]){let F=t.worldToLocal(l.X(N+"_Calf").getWorldPosition(yt())).sub(t.worldToLocal(l.X(N+"_Thigh").getWorldPosition(yt()))),y=Math.atan2(F.z,-F.y);U=Math.max(U,y),X=Math.min(X,y)}l.ta.forEach((N,F)=>{N.position.set(E.x,E.y+(l.eoY-l.hongY)*.01,E.z+l.cz*.01),N.rotation.x=F?-X*.85+g*.05:-U*.9})},t}var Za=.26,Au=(i,e,t)=>Math.max(e,Math.min(t,i));function Ja(i,e){let t=Math.abs(i),n=(s,r,o)=>t<=s||Math.abs(t-r)<=o;return t<=9.9&&e>=-3.1&&e<=6.5?.67:t<=8.5&&e>=-11.6&&e<=-4.7?1.22:t<=7.1&&e>=-20.7&&e<=-13.3?1.77:e>6.5&&e<8.1?n(1.5,3.68,1.1)?.67*(8.1-e)/1.6:0:t<=6.2&&e>-4.7&&e<-3.1?n(1.3,3.5,1)?.67+.55*Au((-3.3-e)/1.4,0,1):.67:t<=6.2&&e>-13.3&&e<-11.6?n(1.3,3.5,1)?1.22+.55*Au((-11.7-e)/1.6,0,1):1.22:0}var As=[],_m=[],$a=[],Qa=(i,e,t,n)=>As.push([i,e,t,n]),Nn=(i,e,t,n)=>Qa(i-t/2,i+t/2,e-n/2,e+n/2),Mt=(i,e,t)=>_m.push([i,e,t]);for(let i of[{z:1.6,hw:9.2,hd:4.2,bays:5,mo:[1,2,3]},{z:-8.2,hw:7.8,hd:2.8,bays:5,mo:[1,2,3]},{z:-17,hw:6.4,hd:3,bays:3,mo:[0,1,2],kin:!0}]){let e=i.hw*2/i.bays,t=i.z+i.hd-1.1;for(let n=0;n<=i.bays;n++)for(let s of[i.z+i.hd,t,i.z-i.hd,...i.hd>3?[i.z-.2]:[]])Mt(-i.hw+n*e,s,.22);for(let n=0;n<i.bays;n++)i.mo.includes(n)||(Qa(-i.hw+n*e,-i.hw+(n+1)*e,t-.08,t+.08),$a.push(As[As.length-1]));for(let n of[-1,1])Nn(n*(i.hw+.48),i.z,.34,i.hd*2+.5),$a.push(As[As.length-1]);i.kin&&(Qa(-i.hw-.6,i.hw+.6,i.z-i.hd-.65,i.z-i.hd-.3),$a.push(As[As.length-1]))}Qa(-13,-1.75,29.2,29.8);Qa(1.75,13,29.2,29.8);Mt(-2.25,29.5,.6);Mt(2.25,29.5,.6);$a.push([-13,-1.75,29.2,29.8],[1.75,13,29.2,29.8],[-2.2,2.2,16.15,17.05]);for(let i of[-1,1])Mt(i*5,20.4,.35),Mt(i*5,25.4,.35),Mt(i*11,22.8,.25),Mt(i*11.5,27,.25);if(qa)for(let i of[-1,1])Mt(i*2.7,9.1,.42),Mt(i*5.6,9.3,.38),Mt(i*2.7,4.6,.36),Mt(i*3.4,27.6,.46),Mt(i*5,27.8,.4);Mt(0,11.2,1.3);Nn(0,16.6,4.4,.9);Mt(-9.2,13.5,1);Mt(9.6,9.5,1);Mt(-10,10,.35);Mt(8.6,15,.35);for(let i of[-1,1]){Mt(i*5,9,.35),Mt(i*5,14.2,.35);for(let e of[5.6,7.4,9.2])Mt(i*e,7.6,.42);Mt(i*11.3,7,.25),Mt(i*10.6,12,.25),Mt(i*11.6,17.5,.25)}Mt(-8.2,17.2,1.35);Mt(8.4,18.2,1.35);Nn(-7.4,12,2.2,1.2);Nn(7.2,12.4,2.2,1.2);Nn(0,-.6,2.8,.9);Nn(0,.62,2.35,.75);Nn(0,-7.55,2.35,.75);for(let i of[-1,1])Mt(i*1.85,-.5,.4),Mt(i*2.15,-2.15,.2),Mt(i*2.65,-2.15,.2),Mt(i*6.7,-1.45,.75),Mt(i*4.95,-1.8,.65),Nn(i*8.72,1.7,.4,3.6),Nn(i*7.2,3,2.3,1.7),Nn(i*7.2,.15,2,1.1),Nn(i*6.2,-9.25,2,1.1),Mt(i*5.06,-9.03,.2),Mt(i*7.34,-9.03,.2),Mt(i*6.06,.42,.2),Mt(i*8.34,.42,.2),Mt(i*1.28,-18.55,.2),Mt(i*5.7,-18.8,.2),Nn(i*1.85,-18.8,.7,.55),Nn(i*4.6,-19.05,1.8,.9),Mt(i*1.85,-8.8,.45),Nn(i*3.05,-19,.95,.65);Nn(0,-9.05,3.6,1.35);Nn(0,-19.05,2.3,1.5);var zM=(i,e)=>i<-12.8||i>12.8||e<-23.2||$a.some(([t,n,s,r])=>i>t-.15&&i<n+.15&&e>s-.15&&e<r+.15);function GM(i,e){if(i<-12.6||i>12.6||e<-23||e>32.2)return!0;for(let[t,n,s,r]of As)if(i>t-Za&&i<n+Za&&e>s-Za&&e<r+Za)return!0;for(let[t,n,s]of _m)if((i-t)**2+(e-n)**2<(s+Za)**2)return!0;return!1}function kM(i,e,t){let n=Math.ceil(Math.hypot(e,t)/.08)||1;for(let s=0;s<n;s++)for(let[r,o]of[[e/n,0],[0,t/n]]){let a=i.x+r,c=i.z+o;!GM(a,c)&&Math.abs(Ja(a,c)-Ja(i.x,i.z))<=.2&&(i.x=a,i.z=c)}}var VM={thanlinh:[-5.4,2],thodia:[5.4,2],anhhung:[-4.4,-7.5],thanhtuong:[-4.4,-7.5],le_tien:[0,2.4],le_trung:[0,-6.2],le_hau:[0,-16.6],bacho:[4.4,-7.5],chieumuc:[3,-15.6],maigo:[0,2.8],luhuong:[0,14.2],san:[0,14.2],tienduong:[3.68,9.5],tdtrong:[0,2.6],chiengtrong:[3.4,.6],trongchuong:[-3.4,.6],phan:[4.4,3.6],banda:[-5.6,17],trungduong:[0,-6.2],haucung:[0,-15.4]};function ym({C:i,box:e,S:t,onHuong:n}){let s=document.getElementById("joy"),r=s.firstElementChild,o={x:0,z:31.6},a=!1,c=0,l=0,u=0,f=0,h=0,d=null,p=null,_=0,m=0,g="nam",M=null,I=Math.PI,R=!0,w=null,T=0,x={},A={x:0,y:0,z:0};try{g=localStorage.getItem("nt.nv")||"nam"}catch{}function H(Y){g=Y;try{localStorage.setItem("nt.nv",Y)}catch{}return M&&(M.visible=!1),M=x[Y]||(x[Y]=xm(Y)),M.parent||t.add(M),M.visible=a,M.rotation.y=I,M.position.set(o.x,u,o.z),M.userData.lam(null),T=0,g}let B={};addEventListener("keydown",Y=>{a&&/^(Arrow|Key[WASD])/.test(Y.code)&&(B[Y.code]=1,Y.preventDefault())}),addEventListener("keyup",Y=>B[Y.code]=0),addEventListener("blur",()=>{for(let Y in B)B[Y]=0});function Q(Y){let te=s.getBoundingClientRect(),ie=te.width/2,ae=(Y.clientX-te.left-ie)/ie,W=(Y.clientY-te.top-ie)/ie,q=Math.hypot(ae,W);q>1&&(ae/=q,W/=q),f=ae,h=W,r.style.transform="translate("+ae*ie*.6+"px,"+W*ie*.6+"px)"}let ne=()=>{d=null,f=h=0,r.style.transform=""};s.addEventListener("pointerdown",Y=>{d=Y.pointerId,s.setPointerCapture(d),Q(Y)}),s.addEventListener("pointermove",Y=>{Y.pointerId===d&&Q(Y)}),s.addEventListener("pointerup",ne),s.addEventListener("pointercancel",ne),e.addEventListener("pointerdown",Y=>{a&&p===null&&(p=Y.pointerId,_=Y.clientX,m=Y.clientY)}),e.addEventListener("pointermove",Y=>{!a||Y.pointerId!==p||(c+=(Y.clientX-_)*.006,l=Au(l+(Y.clientY-m)*.004,-.32,.7),_=Y.clientX,m=Y.clientY)});let $=Y=>{Y.pointerId===p&&(p=null)};e.addEventListener("pointerup",$),e.addEventListener("pointercancel",$);let K=()=>Math.abs(o.x)>4?null:o.z>0&&o.z<5.5?"tien":o.z>-8&&o.z<-3.5?"trung":o.z>-18.6&&o.z<-13.5?"hau":null;return{get on(){return a},get loai(){return g},chon:H,lam(Y){!a||!M||(I=Math.atan2(-Math.sin(c),-Math.cos(c)),M.userData.lam(Y),T=Y==="huong"&&K()?7.6:0)},pos:o,set(Y,te){a=Y,s.hidden=!Y,document.body.classList.toggle("walk",Y),ne(),p=null;for(let ie in B)B[ie]=0;if(Y){let ie=VM[te]||[0,31.6];o.x=ie[0],o.z=ie[1],c=l=0,I=Math.PI,u=Ja(o.x,o.z),R=!0,H(g)}else M&&(M.visible=!1);i.fov=Y?i.aspect<1?66:52:i.aspect<1?58:42,i.updateProjectionMatrix()},tick(Y){let te=-h+(B.KeyW||B.ArrowUp?1:0)-(B.KeyS||B.ArrowDown?1:0),ie=f+(B.KeyD?1:0)-(B.KeyA?1:0);c+=((B.ArrowLeft?1:0)-(B.ArrowRight?1:0))*Y*1.8;let ae=-Math.sin(c),W=-Math.cos(c),q=1.8*Y,E=o.x,U=o.z;(te||ie)&&kM(o,(ae*te-W*ie)*q,(W*te+ae*ie)*q);let X=o.x-E,N=o.z-U,F=Y>0?Math.hypot(X,N)/Y:0;(te||ie)&&(I=Math.atan2(ae*te-W*ie,W*te+ae*ie),T=0),u+=(Ja(o.x,o.z)-u)*Math.min(1,Y*10),M.position.set(o.x,u,o.z);let y=I-M.rotation.y;if(y=Math.atan2(Math.sin(y),Math.cos(y)),M.rotation.y+=y*Math.min(1,Y*12),M.userData.tick(Y,F),T>0&&(T-=Y)<=0){let G=K();G&&n&&n(G)}let P=M.userData.cao,L=u+P*.86,O=Au(.3+l,-.1,.95),z=3.3,D=z*Math.cos(O);for(let G=.2;G<=D;G+=.15)if(zM(o.x-ae*G,o.z-W*G)){D=Math.max(.35,G-.25);break}let v=o.x-ae*D,C=o.z-W*D,S=Math.max(Ja(v,C)+.35,L+Math.sin(O)*z),b=R?1:Math.min(1,Y*12);A.x+=(v-A.x)*b,A.y+=(S-A.y)*b,A.z+=(C-A.z)*b,R=!1,i.position.set(A.x,A.y,A.z),i.lookAt(o.x+ae*1.1,L-.2,o.z+W*1.1),M.visible=Math.hypot(A.x-o.x,A.z-o.z)>.55}}}function vm({S:i,inst:e,V3:t,Z:n,Rr:s}){let o=new et(new Rn(s,48,Math.PI,Math.PI),new It({color:1058335,roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,n),i.add(o);let a=new et(new Rn(s,48,Math.PI,Math.PI),new It({color:4158054,roughness:.04,metalness:.55,transparent:!0,opacity:.34,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,.24,n),a.renderOrder=2,i.add(a);let c=(O,z,D)=>{let v=document.createElement("canvas");v.width=O,v.height=z,D(v.getContext("2d"),O,z);let C=new on(v);return C.colorSpace=Ct,C},l=c(256,256,O=>{let z=O.createRadialGradient(128,128,4,128,128,128);z.addColorStop(0,"#a9c46a"),z.addColorStop(.2,"#5d8a35"),z.addColorStop(.85,"#35601f"),z.addColorStop(1,"#6e8a34"),O.fillStyle=z,O.fillRect(0,0,256,256),O.strokeStyle="rgba(205,225,140,.5)";for(let D=0;D<19;D++){let v=D*.331;O.lineWidth=2,O.beginPath(),O.moveTo(128,128),O.quadraticCurveTo(128+Math.cos(v+.08)*70,128+Math.sin(v+.08)*70,128+Math.cos(v)*122,128+Math.sin(v)*122),O.stroke()}}),u=c(64,128,O=>{let z=O.createLinearGradient(0,128,0,0);z.addColorStop(0,"#fff7e8"),z.addColorStop(.5,"#fbe3ea"),z.addColorStop(1,"#e4558a"),O.fillStyle=z,O.fillRect(0,0,64,128),O.strokeStyle="rgba(190,50,100,.28)";for(let D=8;D<64;D+=8)O.beginPath(),O.moveTo(32,128),O.quadraticCurveTo(D,70,32+(D-32)*.3,0),O.stroke()}),f=new Yr(.02,.5,40,6),h=f.attributes.position;for(let O=0;O<h.count;O++){let z=h.getX(O),D=h.getY(O),v=Math.hypot(z,D)/.5,C=Math.atan2(D,z);h.setXYZ(O,z,v*v*.13+Math.sin(C*7)*.025*v*v*v,D)}f.computeVertexNormals();let d=new Rn(.34,30,.22,Math.PI*2-.44).rotateX(-Math.PI/2),p=(O,z,D)=>{let v=new Ut(1,O,6,8).translate(0,O/2,0),C=v.attributes.position;for(let S=0;S<C.count;S++){let b=C.getY(S)/O,G=C.getX(S)*2,ee=z*Math.pow(Math.sin(Math.PI*Math.min(.96,.12+b*.86)),.8)*(1-Math.pow(b,6));C.setXYZ(S,G*ee*.5,C.getY(S),G*G*ee*.38-D*b*b*O)}return v.computeVertexNormals(),v},_=O=>new It(Object.assign({side:ft,roughness:.55},O)),m=[],g=[],M=[],I=[],R=[],w=[],T=[],x=[],A=new vt,H=new Zn,B=[[-5.6,1.8],[-4.2,4.3],[-2.9,5.9],[5.5,2],[4.4,4.1],[2.8,6]],Q=(O,z)=>Math.hypot(O,z-n)<s-.6&&z>n+.5;for(let[O,z]of B){for(let D=0;D<11;D++){let v=O+(be()-.5)*2.1,C=n+z+(be()-.5)*1.7;if(!Q(v,C))continue;let S=.3+be()*.65,b=.6+be()*.55;g.push({p:t(v,.24+S/2-.05,C),s:[1,S+.1,1]}),m.push({p:t(v,.24+S,C),r:[(be()-.5)*.3,be()*6,(be()-.5)*.3],s:[b,b,b]})}for(let D=0;D<3;D++){let v=O+(be()-.5)*1.7,C=n+z+(be()-.5)*1.4;if(!Q(v,C))continue;let S=.75+be()*.45,b=t(v,.24+S,C);if(g.push({p:t(v,.24+S/2,C),s:[1,S,1]}),D===2){for(let G=0;G<6;G++)H.set(.16,G*1.047,0,"YXZ"),x.push({p:b,q:A.setFromEuler(H).clone(),s:[.8,.85,.8]});continue}for(let[G,ee,j]of[[9,1.15,1.05],[8,.72,.98],[7,.34,.8]])for(let ce=0;ce<G;ce++)H.set(ee+(be()-.5)*.12,ce/G*6.283+ee,0,"YXZ"),I.push({p:b,q:A.setFromEuler(H).clone(),s:[j,j,j]});w.push({p:t(v,.24+S+.05,C)});for(let G=0;G<14;G++){let ee=G*.449;T.push({p:t(v+Math.cos(ee)*.075,.24+S+.08,C+Math.sin(ee)*.075),r:[Math.sin(ee)*.4,0,-Math.cos(ee)*.4]})}}}for(let O=0;O<56;O++){let z=.12+be()*2.9,D=2+be()*(s-2.8),v=Math.cos(z)*D,C=n+Math.sin(z)*D;if(!Q(v,C)||Math.abs(v)<2.2&&be()<.75)continue;let S=.5+be()*.6;if(M.push({p:t(v,.24+.006+be()*.006,C),r:[0,be()*6,0],s:[S,1,S],c:[5077548,6721335,3958824,8026672][be()*4|0]}),O%4===0){let b=[16777215,11897568,16110396,15759528][O/4%4|0];for(let[G,ee,j]of[[11,1.2,1],[9,.75,.85],[6,.35,.65]])for(let ce=0;ce<G;ce++)H.set(ee,ce/G*6.283+ee,0,"YXZ"),R.push({p:t(v,.24+.05,C),q:A.setFromEuler(H).clone(),s:[j,j,j],c:b});T.push({p:t(v,.24+.1,C),s:[2.2,1.6,2.2]})}}e(f,_({map:l}),m,!1),e(new Ft(.016,.022,1,6),_({color:6257973}),g,!1),e(p(.3,.17,.2),_({map:u,emissive:2757144}),I,!1),e(p(.27,.15,.3),_({map:u,emissive:2757144}),x,!1),e(new Ft(.07,.035,.09,14),_({color:13221182}),w,!1),e(new Qe(.014,6,5),_({color:16761894,emissive:6964736}),T,!1),e(d,_({roughness:.4}),M,!1),e(p(.19,.075,.12),_({emissive:2236962}),R,!1);let ne=O=>z=>{let D=1;for(;D<O.length-1&&z>O[D][0];)D++;let[v,C]=[O[D-1],O[D]];return v[1]+(C[1]-v[1])*Math.min(1,Math.max(0,(z-v[0])/(C[0]-v[0])))},$=ne([[0,.2],[.03,.3],[.08,.52],[.14,.76],[.2,.92],[.28,1],[.36,.99],[.5,.9],[.65,.72],[.8,.46],[.92,.25],[1,.17]]),K=ne([[0,.2],[.03,.3],[.08,.52],[.15,.78],[.22,.93],[.3,1],[.4,.98],[.55,.86],[.72,.62],[.88,.43],[1,.37]]),Y=O=>{let z=1-Math.min(O/.03,1);return Math.sqrt(1-z*z)},te=O=>.228*$(O)*Y(O),ie=O=>.2*K(O)*Y(O),ae=(O,z,D)=>{let v=[],C=[],S=[];for(let G=0;G<=O;G++)for(let ee=0;ee<=z;ee++){let j=D(G/O,ee/z);v.push(j[0],j[1],j[2]),C.push(j[3]||0,j[4]||0)}for(let G=0;G<O;G++)for(let ee=0;ee<z;ee++){let j=G*(z+1)+ee,ce=j+z+1;S.push(j,ce,j+1,ce,ce+1,j+1)}let b=new at;return b.setAttribute("position",new ze(v,3)),b.setAttribute("uv",new ze(C,2)),b.setIndex(S),b.computeVertexNormals(),b},W={kohaku:["#f1ece1",16249062],tancho:["#f3efe7",16249580],sanke:["#f0eae0",16117219],showa:["#161514",10065036],ogon:["#d2a045",15121775],platinum:["#d9dcdc",15462128],benigoi:["#c9481b",15109212]},q=O=>c(512,256,z=>{let D=(b,G)=>b+be()*(G-b),v="#c2331a",C="#151312",S=(b,G,ee,j,ce,fe=9)=>{z.fillStyle=b;for(let ve=0;ve<fe;ve++)z.beginPath(),z.ellipse(G+D(-j,j)*.6,ee+D(-ce,ce)*.6,D(j*.35,j*.7),D(ce*.35,ce*.7),D(0,3.14),0,7),z.fill()};if(z.fillStyle=W[O][0],z.fillRect(0,0,512,256),O==="kohaku")for(let b of[70,190,310,420])S(v,b+D(-25,25),128+D(-18,18),D(52,76),D(56,84),12);if(O==="tancho"&&(z.fillStyle=v,z.beginPath(),z.ellipse(58,128,24,30,0,0,7),z.fill()),O==="sanke"){for(let b of[80,230,380])S(v,b+D(-30,30),128+D(-15,15),D(36,55),D(40,62));for(let b=0;b<7;b++)S(C,D(130,480),128+D(-58,58),D(8,16),D(8,18),4)}if(O==="showa"){for(let b of[60,200,330,450])S("#efe9de",b+D(-25,25),128+D(-45,45),D(26,44),D(26,48),6);for(let b of[110,260,400])S(v,b+D(-25,25),128+D(-30,30),D(28,46),D(30,50),7)}z.strokeStyle="rgba(0,0,0,.14)",z.lineWidth=1.1;for(let b=0,G=4;G<256;G+=8,b++)for(let ee=104+b%2*5.5;ee<518;ee+=11)z.beginPath(),z.arc(ee-3,G,6.2,-1.25,1.25),z.stroke();z.fillStyle="#0a0808";for(let b of[95,161])z.beginPath(),z.arc(52,b,6,0,7),z.fill()}),E=[],U=[],X=["kohaku","tancho","ogon","showa","sanke","kohaku","benigoi","platinum","sanke","ogon","showa","kohaku"].slice(0,Oe?9:12),N={};X.forEach((O,z)=>{N[O]=N[O]||q(O);let D=new He,v=.34+be()*.2,C=ae(Oe?22:34,14,(ce,fe)=>{let ve=Math.pow(ce,1.3),ye=(fe-.5)*6.2832,We=Math.cos(ye)*ie(ve);return We<0&&(We*=.82),[1-2*ve,We,Math.sin(ye)*te(ve),ve,fe]}),S=new It({color:W[O][1],roughness:.4,side:ft,transparent:!0,opacity:.7}),b=ae(8,6,(ce,fe)=>{let ve=fe*2-1;return[-.98-.66*ce*(.7+.3*Math.pow(Math.abs(ve),1.4)),ve*(.07+.3*Math.pow(ce,.75))*.25,ve*(.04+.34*ce)]}),G=[-1,1].map(ce=>ae(8,3,(fe,ve)=>{let ye=-.3+fe*1.2,We=.5*(.6+.4*Math.cos(fe*Math.PI/2));return[.42-Math.sin(ye)*We*ve,-.05-.05*ve,ce*(.18+Math.cos(ye)*We*ve)]})),ee=ae(10,1,(ce,fe)=>{let ve=.3-.74*ce;return[ve,ie((1-ve)/2)+.13*Math.sin(Math.PI*Math.pow(ce,.55))*fe,0]}),j=[[C,new It({map:N[O],roughness:.32,metalness:O==="ogon"||O==="platinum"?.35:0,emissive:16777215,emissiveMap:N[O],emissiveIntensity:.22})],[b,S],[G[0],S],[G[1],S],[ee,S]];for(let[ce,fe]of j){let ve=new et(ce,fe);ve.userData.goc=ce.attributes.position.array.slice(),ve.frustumCulled=!1,D.add(ve),U.push(ve)}D.scale.setScalar(v),i.add(D),E.push({g:D,x:-3+be()*6,z:n+1.2+be()*3.6,a:be()*6.28,v:.25+be()*.35,f:.5+be(),p:be()*6,y:.11+be()*.05})});let F=Array.from({length:10},()=>{let O=new et(new Yr(.93,1,40).rotateX(-Math.PI/2),new Jt({color:14677228,transparent:!0,opacity:0,depthWrite:!1}));return O.renderOrder=3,i.add(O),U.push(O),{o:O,t:9}});U.push(o,a);let y=1,P=0;function L(O,z){for(let D of E){let v=Math.sin(z*.23*D.f+D.p)*.6+Math.sin(z*.6*D.f+D.p*2)*.3,C=D.x+Math.cos(D.a)*.9,S=D.z-Math.sin(D.a)*.9;if(Math.hypot(C,S-n)>s-.7||S<n+.7){let b=Math.atan2(-(n+3-D.z),-D.x);v=Math.atan2(Math.sin(b-D.a),Math.cos(b-D.a))*2}D.a+=v*O,D.x+=Math.cos(D.a)*D.v*O,D.z-=Math.sin(D.a)*D.v*O,D.p+=O*(2.5+D.v*6),D.g.position.set(D.x,D.y,D.z),D.g.rotation.y=D.a;for(let b of D.g.children){let G=b.geometry.attributes.position,ee=b.userData.goc;for(let j=0;j<G.count;j++){let ce=ee[j*3],fe=Math.max(0,(1-ce)/2);G.array[j*3+2]=ee[j*3+2]+Math.sin(D.p-fe*3.4)*(.02+.15*fe*fe)}G.needsUpdate=!0}}if(y-=O,y<0){y=.7+be()*1.6;let D=E[be()*E.length|0],v=F[P++%F.length];v.t=0,v.o.position.set(D.x+Math.cos(D.a)*.4,.24+.012,D.z-Math.sin(D.a)*.4)}for(let D of F){D.t+=O;let v=D.t/2.2;D.o.scale.setScalar(.08+v*.75),D.o.material.opacity=v<1?.5*(1-v):0}}return L(0,0),{tick:L,meshes:U}}function Mm({S:i,mesh:e,bx:t,lathe:n,tube:s,inst:r,wood:o,stone:a,gold:c,lacq:l,relief:u,vine:f,lotus:h,gv:d}){let p=o.clone();p.color.setHex(13212288),p.emissive.setHex(1837828),p.clearcoat=.15,p.roughness=.6;let _=(T,x,A)=>new J(T,x,A),m=T=>(T.castShadow=!1,T),g=n([[0,0],[.27,0],[.31,.05],[.3,.11],[.23,.17],[.215,.21],[0,.21]],32);function M(T,x,A,H){t(.66,.07,.66,a,T,x+.01,A),e(g,a,T,x+.03,A),e(n([[0,0],[.18,0],[.215,H*.14],[.232,H*.34],[.222,H*.55],[.19,H*.82],[.165,H-.04],[0,H-.04]],32),p,T,x+.23,A),t(.36,.09,.36,p,T,x+H+.21,A),t(.48,.11,.48,p,T,x+H+.3,A);for(let B of[-1,1])m(s([[T,x+H-.12,A+B*.14],[T,x+H-.02,A+B*.42],[T,x+H+.16,A+B*.6],[T,x+H+.06,A+B*.72],[T,x+H-.02,A+B*.62]],.085,.028,p,i,20,8))}let I;function R(){return I||(I=u(1.5,.42,(T,x,A)=>{T.strokeStyle=d(220),T.lineWidth=9,T.strokeRect(5,5,x-10,A-10),h(T,x/2,A/2,A*.34);for(let H of[-1,1])f(T,x/2+H*A*.5,A/2,x/2+H*x*.45,A/2,A*.22,4)},{depth:.04})),I.clone()}function w({z:T,fl:x,hw:A,hd:H,H:B,roofH:Q,bays:ne}){let $=x+B+.45,K=H+1.35,Y=A-.3,te=A+1.35,ie=A*2/ne,ae=y=>$+Q*Math.pow(Math.max(0,1-y/K),1.45),W=y=>K*(1-Math.pow(Math.max(0,Math.min(1,(y-$)/Q)),1/1.45)),q=y=>Y+(te-Y)*(y/K);for(let y of[0,.15,.3,.45,.6,.76,.92])for(let P of y?[-1,1]:[1]){let L=y*K,O=q(L)*2-.5,z=y?.07:.12,D=m(e(new Ft(z,z,O,Oe?8:16),p,0,ae(L)-(y?.21:.3),T+P*L));D.rotation.z=Math.PI/2}t(A*1.2,.05,.05,l,0,ae(0)-.47,T+.1),t(A*1.2,.02,.07,c,0,ae(0)-.5,T+.1);let E=[],U=10,X=Oe?.56:.36,N=new vt,F=_(1,0,0);for(let y of[-1,1])for(let P=-te+.3;P<=te-.3;P+=X)for(let L=0;L<U;L++){let O=L/U*(K-.15),z=(L+1)/U*(K-.15);if(Math.abs(P)>q(O)-.12)continue;let D=_(P,ae(O)-.11,T+y*O),v=_(P,ae(z)-.11,T+y*z),C=v.clone().sub(D),S=C.length();C.normalize(),N.setFromAxisAngle(F,Math.atan2(-C.y,C.z)),E.push({p:D.add(v).multiplyScalar(.5),q:N.clone(),s:[1,1,S+.02]})}r(new tn(.085,.05,1),p,E,!1);for(let y=0;y<=ne;y++){let P=Math.max(-A+.12,Math.min(A-.12,-A+y*ie)),L=[],O=ae(0)-.55;for(let z=x+B+.55;z<O-.2&&L.length<4;z+=.43){let D=Math.min(H-.05,W(z+.42)-.05);if(D<.35)break;L.push([z,D])}if(L.forEach(([z,D],v)=>{m(s([[P,z-.03,T-D-.12],[P,z+.04,T-D*.5],[P,z+.07,T],[P,z+.04,T+D*.5],[P,z-.03,T+D+.12]],v?.08:.11,v?.08:.11,p,i,24,Oe?10:14));let C=L[v+1],S=C?C[1]-.12:0;for(let b of C?[-1,1]:[0]){let G=(C?C[0]:O)-z;t(.16,G-.1,.18,p,P,z+G/2+.03,T+b*S),t(.23,.07,.27,p,P,z+G-.13,T+b*S)}}),L.length>1){let[z,D]=L[0],v=Math.min(1.5,(L[1][1]-.4)*2);if(v>.6)for(let C of[-1,1]){let S=R();S.position.set(P+C*.06,z+.25,T),S.rotation.y=C*Math.PI/2,S.scale.x=v/1.5,S.castShadow=!1,i.add(S)}}for(let z of[-1,1]){let D=[];for(let v=0;v<=6;v++){let C=.12+v/6*(K-.4);D.push([P,ae(C)-.4+Math.sin(v/6*Math.PI)*.04,T+z*C])}m(s(D,.085,.06,p,i,28,Oe?8:12))}}for(let y of[-1,1]){let P=H-1.1;t(A*2,.2,.14,p,0,x+B+.05,T+y*P),t(A*2,.025,.15,c,0,x+B-.06,T+y*P)}}return{column:M,khung:w,lim:p}}function Sm({mesh:i,rnd:e,mat:t,bodyMat:n}){let s=h=>new J(...h);function r(h,d,p,_,m=32,g=12){Oe&&(m=Math.ceil(m*.6),g=Math.max(5,Math.ceil(g*.6)));let M=new Ot(h.map(s)),I=new Ht(M,m,1,g),R=I.attributes.position,w=new J,T=new J;for(let x=0;x<=m;x++){M.getPointAt(x/m,T);let A=d(x/m);for(let H=0;H<=g;H++){let B=x*(g+1)+H;w.fromBufferAttribute(R,B).sub(T).multiplyScalar(A).add(T),R.setXYZ(B,w.x,w.y,w.z)}}return I.computeVertexNormals(),i(I,p,0,0,0,_),M}let o=(h,d,p,_)=>r(h,m=>d*Math.pow(1-m,.8)+.004,p,_,20,7),a=(h,d,p,_,m,g,M)=>{let I=i(new Qe(h,Oe?12:24,Oe?9:18),d,p,_,m,g);return M&&I.scale.set(...M),I},c=new yn;c.moveTo(-.5,0),c.quadraticCurveTo(-.35,.55,-.85,1.25),c.quadraticCurveTo(-.05,.95,.08,.6),c.quadraticCurveTo(.3,.75,.22,.95),c.quadraticCurveTo(.65,.55,.5,0),c.closePath();let l=new $n(c,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:Oe?3:6});l.translate(0,0,-.08);function u(h){a(.21,t,0,.04,0,h,[1.15,.95,.95]),r([[.05,.07,0],[.28,.07,0],[.46,.04,0],[.56,.1,0]],d=>.155-d*.07,t,h),a(.085,t,.55,.12,0,h,[1,.9,1.25]);for(let d of[-1,1])a(.038,t,.6,.15,d*.065,h),o([[.58,.15,d*.07],[.62,.24,d*.1],[.54,.27,d*.1],[.53,.21,d*.09]],.03,t,h);r([[0,-.06,0],[.2,-.17,0],[.38,-.23,0],[.5,-.2,0]],d=>.11-d*.065,t,h),o([[.18,-.13,0],[.32,-.15,0],[.42,-.11,0],[.47,-.14,0]],.04,t,h);for(let d of[-1,1]){o([[.44,0,d*.08],[.47,-.07,d*.095],[.45,-.13,d*.09]],.026,t,h),o([[.4,-.2,d*.05],[.44,-.14,d*.065],[.43,-.09,d*.062]],.018,t,h),o([[.1,0,d*.15],[.3,-.015,d*.14],[.48,-.01,d*.09],[.55,.04,d*.06]],.028,t,h),a(.052,t,.15,.135,d*.15,h);let p=i(new mt(.058,.016,6,20),t,.165,.135,d*.178,h);p.rotation.y=d*.3,a(.02,t,.17,.135,d*.198,h),o([[.25,.17,d*.13],[.13,.26,d*.17],[0,.25,d*.2],[-.12,.33,d*.24]],.055,t,h),r([[.02,.2,d*.09],[-.14,.36,d*.13],[-.34,.45,d*.16],[-.52,.43,d*.18]],m=>.045*(1-m)+.008,t,h,24,8),o([[-.14,.36,d*.13],[-.16,.5,d*.17],[-.24,.57,d*.18]],.028,t,h),o([[-.33,.45,d*.16],[-.36,.56,d*.2],[-.46,.6,d*.22]],.022,t,h);let _=i(l,t,-.08,.1,d*.19,h);_.scale.set(.15,.17,.3),_.rotation.set(d*.7,0,.9);for(let m=0;m<6;m++){let g=.12-m*.065,M=.36+m%2*.12;o([[-.06,g,d*.17],[-.06-M*.45,g-.06,d*(.27+m*.008)],[-.06-M*.8,g+.02,d*.25],[-.06-M,g+.13-m*.012,d*.21]],.058,t,h)}o([[.52,.09,d*.1],[.62,-.02,d*.24],[.52,-.17,d*.34],[.34,-.2,d*.36],[.26,-.1,d*.34]],.022,t,h)}for(let d=-2;d<=2;d++)o([[.3-Math.abs(d)*.04,-.24,d*.045],[.24,-.38,d*.08],[.08,-.44,d*.11],[.04,-.36,d*.12]],.042,t,h);a(.052,t,.41,-.09,0,h)}function f(h,d,p,_){let[m,g,M]=d,I=(R,w,T)=>[m+R*_,g+w*_,M+T*_*p];r([I(0,0,.5),I(-.5,-.6,1.4),I(.1,-1.25,1.55),I(.45,-1.5,1.6)],R=>_*(.55-R*.27),t,h,16,10);for(let R=0;R<3;R++)o([I(-.45,-.55-R*.12,1.4),I(-1.1,-.5-R*.2,1.55),I(-1.55,-.2-R*.25,1.4)],.2*_,t,h);for(let R=-2;R<=2;R++)o([I(.42,-1.45,1.6+R*.12),I(.95,-1.45,1.6+R*.38),I(1.15,-1.9,1.6+R*.5)],.17*_,t,h)}return function({path:d,r:p,headDir:_,headScale:m,legs:g=[.3,.72],parent:M}){let I=new He;M.add(I);let R=$=>p*($<.55?.18+1.5*$:1.005-($-.55)*.35),w=r(d,R,n,I,140,18),T=w.getLength(),x=Math.floor(T/(p*.95)),A=new J(0,1,0);for(let $=1;$<x;$++){let K=$/x,Y=w.getPointAt(K),te=w.getTangentAt(K),ie=new J().crossVectors(te,A).normalize(),ae=new J().crossVectors(ie,te).normalize();ae.y<0&&(ae.negate(),ie.negate());let W=R(K),q=new vt().setFromRotationMatrix(new $e().makeBasis(te,ae,new J().crossVectors(te,ae))),E=i(l,t,0,0,0,I);E.position.copy(Y).addScaledVector(ae,W*.86),E.quaternion.copy(q),E.scale.setScalar(W*($%2?.95:1.25))}let H=w.getPointAt(0),B=w.getTangentAt(0).negate();for(let $=0;$<6;$++){let K=$*1.05,Y=new J(Math.cos(K)*.35,Math.sin(K)*.9+.3,Math.sin(K*2)*.45);o([H.toArray(),H.clone().addScaledVector(B,p*2).addScaledVector(Y,p*1.4).toArray(),H.clone().addScaledVector(B,p*3.4).addScaledVector(Y,p*3).toArray()],p*.45,t,I)}for(let $ of g){let K=w.getPointAt($),Y=R($);for(let te of[-1,1])f(I,[K.x,K.y,K.z+te*Y*.2],te,Y*1.15)}let Q=new He;Q.position.copy(w.getPointAt(1)),Q.scale.setScalar(m),I.add(Q);let ne=s(_).normalize();return Q.rotation.order="YZX",Q.rotation.y=Math.atan2(-ne.z,ne.x),Q.rotation.z=Math.asin(ne.y),u(Q),I}}function Y0(i,e){i.updateMatrixWorld(!0);let t=new Map,n=[],s=new J,r=o=>[o.type,o.color.getHex(),o.roughness,o.metalness,o.emissive&&o.emissive.getHex(),o.emissiveIntensity,o.map&&o.map.uuid,o.bumpMap&&o.bumpMap.uuid,o.alphaMap&&o.alphaMap.uuid,o.roughnessMap&&o.roughnessMap.uuid,o.metalnessMap&&o.metalnessMap.uuid,o.emissiveMap&&o.emissiveMap.uuid,o.transparent,o.clearcoat,o.side,o.envMapIntensity,o.vertexColors].join("|");i.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||e.has(o)||!o.material.isMeshStandardMaterial||!o.visible)return;s.setFromMatrixPosition(o.matrixWorld);let a=r(o.material)+"|"+o.castShadow+"|"+(s.z>7?2:s.z>-12?1:0);t.has(a)||t.set(a,{m:o.material,cast:o.castShadow,list:[]}),t.get(a).list.push(o)});for(let o of t.values()){let a=o.list.map(u=>{let f=u.geometry,h=new at,d=f.attributes.position.count;for(let p of["position","normal","uv"])h.setAttribute(p,f.attributes[p]?f.attributes[p].clone():new Zt(new Float32Array(d*2),2));if(o.m.vertexColors&&h.setAttribute("color",f.attributes.color.clone()),h.setIndex(f.index?f.index.clone():[...Array(d).keys()]),h.applyMatrix4(u.matrixWorld),u.matrixWorld.determinant()<0){let p=h.index.array;for(let _=0;_<p.length;_+=3){let m=p[_];p[_]=p[_+2],p[_+2]=m}}return h}),c=uo(a,!1);if(!c)continue;let l=new et(c,o.m);l.castShadow=o.cast,l.receiveShadow=!0,l.matrixAutoUpdate=!1,i.add(l),n.push(...o.list),a.forEach(u=>u.dispose())}n.forEach(o=>o.parent.remove(o))}var Ai=document.querySelector("#stage"),Yt=new cu({antialias:!Oe,powerPreference:"high-performance"});Yt.setPixelRatio(Math.min(devicePixelRatio,Oe?1.35:2));Yt.shadowMap.enabled=!0;Yt.shadowMap.type=nr;Yt.toneMapping=sr;Yt.toneMappingExposure=.95;Ai.appendChild(Yt.domElement);var ot=new zr;ot.fog=new Jo(13621727,70,190);var li=new un(50,1,.3,600),Et=(i,e,t)=>new J(i,e,t),Q0=Et(.55,.62,.56).normalize(),j0=new cn({side:vn,depthWrite:!1,fog:!1,uniforms:{sun:{value:Q0},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun;uniform float night;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
  void main(){float y=max(d.y,0.);vec3 c=mix(vec3(.66,.74,.80),vec3(.13,.30,.58),pow(y,.55));
  float cl=smoothstep(.48,.82,fbm(d.xz/(y+.12)*1.4));c=mix(c,vec3(.92,.91,.89),cl*smoothstep(.02,.25,y)*.85);
  float s=max(dot(d,sun),0.);c+=vec3(1.,.75,.45)*(pow(s,600.)*3.+pow(s,8.)*.18);
  if(night>.5){vec3 k=mix(vec3(.035,.05,.11),vec3(.004,.008,.03),pow(y,.5));vec2 q=vec2(atan(d.z,d.x)*180.,d.y*220.);k+=step(.9965,h(floor(q)))*smoothstep(.05,.3,y)*.9;float mo=dot(d,normalize(vec3(-.35,.3,-.89)));k+=vec3(1.,.95,.8)*(smoothstep(.9993,.9996,mo)*1.6+pow(max(mo,0.),200.)*.18);c=mix(k,vec3(.02,.025,.05),cl*.5);}
  gl_FragColor=vec4(c,1.);}`});ot.add(new et(new Qe(300,48,24),j0));{let i=new zr;i.add(new et(new Qe(50,32,16),j0));let e=new et(new Rn(48,32),new Jt({color:9071184}));e.rotation.x=-Math.PI/2,e.position.y=-2,i.add(e),ot.environment=new so(Yt).fromScene(i,.02).texture,ot.environmentIntensity=.55}ot.add(new ga(13623541,8018496,.7));var HM=ot.children[ot.children.length-1],Ls=new tr(16769720,2.8);Ls.position.copy(Q0).multiplyScalar(60);Ls.castShadow=!0;Ls.shadow.mapSize.set(Oe?1024:2048,Oe?1024:2048);Yt.shadowMap.autoUpdate=!1;Yt.shadowMap.needsUpdate=!0;Ls.shadow.bias=-4e-4;Ls.shadow.normalBias=.03;Object.assign(Ls.shadow.camera,{left:-30,right:30,top:34,bottom:-30,near:10,far:140});ot.add(Ls);function Vi(i,e,t,n=1,s=1,r=!0){let o=document.createElement("canvas");o.width=i,o.height=e,t(o.getContext("2d"),i,e);let a=new on(o);return r&&(a.colorSpace=Ct),a.wrapS=a.wrapT=Gn,a.repeat.set(n,s),a.anisotropy=Oe?4:16,a}var Lu=(i,e,t,n,s)=>{for(let r=0;r<n;r++){let o=be()<.5?0:255;i.fillStyle="rgba("+o+","+o+","+o+","+be()*s+")",i.beginPath(),i.arc(be()*e,be()*t,.5+be()*3,0,7),i.fill()}};function ef(i,e,t,n,s,r,o){let a=c=>(l,u,f)=>{l.fillStyle=c?"#333":n,l.fillRect(0,0,u,f);let h=u/s,d=f/r;for(let p=0;p<r;p++)for(let _=-1;_<=s;_++){let m=_*h+(o&&p%2?h/2:0),g=be();l.fillStyle=c?"#bbb":t(g),l.fillRect(m+3,p*d+3,h-6,d-6)}Lu(l,u,f,2600,c?.25:.16)};return{map:Vi(1024,1024,a(!1),i,e),bumpMap:Vi(1024,1024,a(!0),i,e,!1),bumpScale:2.5}}var bt=i=>new It(i),Pm=i=>"rgb("+(150+i*40|0)+","+(68+i*24|0)+","+(44+i*14|0)+")",WM=bt(Object.assign({roughness:.82},ef(10,14,Pm,"#6b4a38",6,6,!1))),Rs=bt(Object.assign({roughness:.9},ef(6,2,i=>"rgb("+(214+i*20|0)+","+(187+i*18|0)+","+(132+i*18|0)+")","#c9b68c",8,18,!0))),So=bt(Object.assign({roughness:.88},ef(5,2,Pm,"#cbbfa8",8,20,!0))),Ps=Vi(512,512,(i,e,t)=>{i.fillStyle="#8f897c",i.fillRect(0,0,e,t),Lu(i,e,t,5e3,.3)}),Qt=bt({map:Ps,bumpMap:Ps,bumpScale:1.5,roughness:.85}),ui=bt({map:Ps,color:12173988,roughness:.9}),XM=Vi(512,512,(i,e,t)=>{i.fillStyle="#5a2a14",i.fillRect(0,0,e,t);for(let n=0;n<320;n++){let s=be()*e;i.strokeStyle=be()<.7?"rgba(20,6,0,.4)":"rgba(200,120,70,.16)",i.lineWidth=.5+be()*2.5,i.beginPath();for(let r=0;r<=t;r+=16)i.lineTo(s+Math.sin(r*.02+n)*4,r);i.stroke()}}),ki=new At({map:XM,roughness:.45,clearcoat:.4,clearcoatRoughness:.3}),Nu=new At({color:7213578,roughness:.35,clearcoat:.7}),bo=bt({color:14263872,metalness:1,roughness:.32}),Ru=bt({color:7295536,metalness:.9,roughness:.45}),Sn=bt({map:Ps,color:14275261,roughness:.9}),Cs=bt({map:Ps,color:9075304,roughness:.8});function dt(i,e,t=0,n=0,s=0,r=ot){let o=new et(i,e);return o.position.set(t,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),o}var tf=(i,e,t,n=.04)=>Oe&&Math.min(i,e,t)<.16?new tn(i,e,t):new lo(i,e,t,Oe?1:2,Math.min(n,i/2.1,e/2.1,t/2.1)),qe=(i,e,t,n,s,r,o,a)=>dt(tf(i,e,t),n,s,r,o,a),wo=(i,e,t,n=24)=>new Ft(i,e,t,n),ls=(i,e=48)=>new Vn(i.map(t=>new ge(t[0],t[1])),e),us=i=>new Qe(i,Oe?12:20,Oe?9:14);function Tn(i,e,t,n,s=ot,r=48,o=12){Oe&&(r=Math.max(2,Math.ceil(r*.6)),o=Math.max(4,Math.ceil(o*.6)));let a=new Ot(i.map(h=>Et(...h))),c=new Ht(a,r,1,o),l=c.attributes.position,u=Et(),f=Et();for(let h=0;h<=r;h++){a.getPointAt(h/r,f);let d=e+(t-e)*(h/r);for(let p=0;p<=o;p++){let _=h*(o+1)+p;u.fromBufferAttribute(l,_).sub(f).multiplyScalar(d).add(f),l.setXYZ(_,u.x,u.y,u.z)}}return dt(c,n,0,0,0,s)}var Hi=(i,e,t,n=!0)=>{let s=new Zs(i,e,t.length),r=new Xt,o=new Be;return t.forEach((a,c)=>{r.position.copy(a.p),r.scale.set(...a.s||[1,1,1]),a.q?r.quaternion.copy(a.q):r.rotation.set(...a.r||[0,0,0]),r.updateMatrix(),s.setMatrixAt(c,r.matrix),a.c!==void 0&&s.setColorAt(c,o.setHex(a.c))}),s.castShadow=n,s.receiveShadow=!0,ot.add(s),s},qM=Vi(512,512,(i,e,t)=>{i.fillStyle="#56672f",i.fillRect(0,0,e,t);for(let n=0;n<9e3;n++){let s=be()*e,r=be()*t;i.strokeStyle="hsl("+(70+be()*30)+",40%,"+(20+be()*30)+"%)",i.beginPath(),i.moveTo(s,r),i.lineTo(s+be()*6-3,r-3-be()*8),i.stroke()}},40,40);dt(new Ut(260,260),bt({map:qM,roughness:1}),0,-.02,0).rotation.x=-Math.PI/2;dt(new Ut(26,54),WM,0,.01,3).rotation.x=-Math.PI/2;qe(3.2,.04,17,Qt,0,.02,12.5);for(let i of[-1.75,1.75])qe(.3,.1,17,Qt,i,.05,12.5);var Is=new yn;Is.moveTo(-.1,.11);Is.lineTo(.1,.11);Is.lineTo(.1,-.05);Is.quadraticCurveTo(.07,-.13,0,-.16);Is.quadraticCurveTo(-.07,-.13,-.1,-.05);Is.closePath();var YM=Oe?new Qs(Is,2).scale(1.3,1.3,1):new $n(Is,{depth:.028,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:4}),KM=bt({map:Ps,color:16777215,roughness:.78,side:Oe?ft:Wn}),Tm=Vi(256,256,(i,e,t)=>{i.fillStyle="#4a2414",i.fillRect(0,0,e,t);for(let n=0;n<6;n++)for(let s=0;s<6;s++){let r=be();i.fillStyle="rgb("+(132+r*36|0)+","+(62+r*20|0)+","+(38+r*12|0)+")",i.fillRect(s*e/6+2,n*t/6+2,e/6-4,t/6-4)}}),ZM=bt({map:Tm,emissiveMap:Tm,emissive:3815994,roughness:.95,side:ft}),bm=[10242606,9059880,11032116,8206888,9652787,7289388,10510396];function Du(i,e,t,n,s,r,o,a){let c=p=>t+o*Math.pow(1-p,1.45),l=p=>(_,m)=>Et(i+_*(n+(s-n)*m),c(m)+a*m*m*m*Math.pow(Math.abs(_),5),e+p*m*r),u=p=>(_,m)=>Et(i+p*(n+(s-n)*m),c(m)+a*m*m*m*Math.pow(Math.abs(_),5),e-p*_*r*m),f=[],h=ZM;for(let[p,_,m]of[[l(1),1,n+s],[l(-1),-1,n+s],[u(1),1,r],[u(-1),-1,r]]){let I=[],R=[],w=[];for(let A=0;A<=20;A++)for(let H=0;H<=48;H++){let B=p(H/48*2-1,A/20);I.push(B.x,B.y-.06,B.z),w.push(H/48*m*2/1.2,A/20*Math.hypot(r,o)/1.2)}for(let A=0;A<20;A++)for(let H=0;H<48;H++){let B=A*49+H,Q=B+48+1;R.push(B,Q,B+1,Q,Q+1,B+1)}let T=new at;T.setAttribute("position",new ze(I,3)),T.setAttribute("uv",new ze(w,2)),T.setIndex(R),T.computeVertexNormals(),dt(T,h).castShadow=!1;let x=Math.ceil(Math.hypot(r,o)/(Oe?.19:.14));for(let A=0;A<=x;A++){let H=.02+A/x*.98,B=p(-1,H).distanceTo(p(1,H)),Q=Math.max(1,Math.round(B/(Oe?.27:.2)));for(let ne=0;ne<Q;ne++){let $=-1+(ne+.5+A%2*.5)/Q*2;if($>1)continue;let K=p($,H),Y=p(Math.min(1,$+.01),H).sub(p(Math.max(-1,$-.01),H)).normalize(),te=p($,Math.min(1,H+.01)).sub(p($,Math.max(0,H-.01))).normalize(),ie=Et().crossVectors(Y,te);ie.y<0&&ie.negate(),ie.normalize();let ae=te.clone().negate(),W=Et().crossVectors(ae,ie).normalize(),q=new vt().setFromRotationMatrix(new $e().makeBasis(W,Et().crossVectors(ie,W),ie));q.multiply(new vt().setFromAxisAngle(Et(1,0,0),.13)),f.push({p:K.addScaledVector(ie,-.012),q,c:bm[be()*bm.length|0]})}}}Hi(YM,KM,f,!Oe);let d=t+o;qe(n*2+.2,.34,.26,Cs,i,d+.12,e),qe(n*2+.4,.08,.34,Sn,i,d+.32,e),qe(n*2+.3,.06,.32,Sn,i,d-.02,e);for(let p=-n+.3;p<n-.2;p+=.42)for(let _ of[-1,1])dt(new mt(.09,.025,8,20),Sn,i+p,d+.13,e+_*.135);for(let p of[-1,1])for(let _ of[-1,1]){let m=[];for(let T=0;T<=8;T++){let x=l(_)(p,T/8);m.push([x.x,x.y+.1,x.z])}Tn(m,.14,.11,Cs,ot,40),Tn(m.map(T=>[T[0],T[1]+.12,T[2]]),.05,.05,Sn,ot,40,8);let g=l(_)(p,1),M=Et(p*.75,0,_*.66),I=Math.min(1,r/3.9),R=(T,x)=>[g.x+M.x*T*I,g.y+x*I,g.z+M.z*T*I];if(Tn([R(0,.1),R(.42,.24),R(.68,.6),R(.52,.95),R(.26,.9),R(.3,.72)],.13*I,.025*I,Cs,ot,40),Tn([R(.3,.2),R(.62,.3),R(.92,.55)],.06*I,.008,Sn,ot,16,8),I<.9)continue;let w=l(_)(p,.62);dt(us(.16),ui,w.x,w.y+.33,w.z).scale.set(.8,1,1.1),dt(us(.1),ui,w.x+p*.08,w.y+.52,w.z+_*.07)}return d}var K0=Vi(512,512,(i,e,t)=>{i.fillStyle="#a3a29d",i.fillRect(0,0,e,t),Lu(i,e,t,6e3,.16)}),Im=bt({map:K0,bumpMap:K0,bumpScale:1.2,roughness:.93}),JM=Vi(512,512,(i,e,t)=>{i.fillStyle="#777",i.fillRect(0,0,e,t);for(let n=-1;n<=8;n++)for(let s=-1;s<=8;s++){let r=s*64+n%2*32,o=n*64,a=i.createRadialGradient(r+14,o+32,4,r+14,o+32,46);a.addColorStop(0,"#ddd"),a.addColorStop(1,"#555"),i.fillStyle=a,i.beginPath(),i.arc(r,o+32,40,-Math.PI/2,Math.PI/2),i.fill(),i.strokeStyle="#222",i.lineWidth=5,i.stroke()}},44,3,!1),$M=bt({map:K0,bumpMap:JM,bumpScale:5,roughness:.93}),Lm=Sm({mesh:dt,rnd:be,mat:Im,bodyMat:$M});function wm(i,e,t,n,s){let r=(o,a)=>[i+n*s*o,e+a,t];Lm({path:[r(0,.62),r(.1,.28),r(.24,.62),r(.4,.2),r(.56,.66),r(.72,.22),r(.84,.45),r(.9,.78)],r:.14,headDir:[n,.1,0],headScale:.7,legs:[.4,.72],parent:ot})}function Nm(i,e,t){dt(wo(.34,.34,.14,40),Nu,i,e,t).rotation.x=Math.PI/2,dt(new mt(.35,.05,10,40),bo,i,e,t);for(let n=-5;n<=5;n++){let s=Math.PI/2+n*.36,r=.44;Tn([[i+Math.cos(s)*r,e+Math.sin(s)*r,t],[i+Math.cos(s+.12)*(r+.14),e+Math.sin(s+.12)*(r+.14),t],[i+Math.cos(s)*(r+.3),e+Math.sin(s)*(r+.3),t]],.05,.004,bo,ot,12,6)}qe(.6,.2,.3,Cs,i,e-.45,t)}var{column:Eu,khung:QM,lim:Bw}=Mm({S:ot,mesh:dt,bx:qe,lathe:ls,tube:Tn,inst:Hi,wood:ki,stone:Qt,gold:bo,lacq:Nu,relief:xn,vine:Ln,lotus:bi,gv:gn});function Z0(i,e,t,n,s,r=0){let o=new He;o.position.set(i,e,t),o.rotation.y=r,ot.add(o),qe(n,s,.07,ki,0,s/2,0,o);for(let[a,c]of[[s*.16,s*.22],[s*.38,s*.14]])qe(n*.76,c,.03,Nu,0,a,.045,o),dt(new mt(Math.min(n,c)*.22,.016,8,24),bo,0,a,.066,o);qe(n*.8,s*.44,.02,bt({color:1313285,roughness:1}),0,s*.71,.036,o);for(let a=0;a<6;a++)qe(.028,s*.44,.035,ki,-n*.4+n*.8*a/5,s*.71,.056,o);for(let a=0;a<7;a++)qe(n*.8,.028,.03,ki,0,s*.5+s*.42*a/6,.056,o)}function jM({z:i,floor:e,hw:t,hd:n,H:s,roofH:r,bays:o,open:a,mo:c}){qe(t*2+1.4,e,n*2+1.4,So,0,e/2,i),qe(t*2+1.6,.14,n*2+1.6,Qt,0,e,i);let l=e+.07,u=t*2/o;for(let _=0;_<=o;_++){let m=-t+_*u;Eu(m,l,i+n,s),Eu(m,l,i+n-1.1,s),Eu(m,l,i-n,s),n>3&&Eu(m,l,i-.2,s)}for(let _ of[-1,1]){qe(.3,s+.3,n*2+.5,So,_*(t+.48),l+s/2+.15,i);let m=new He;m.position.set(_*(t+.65),l+s*.55,i),m.rotation.y=_*Math.PI/2,ot.add(m),dt(new mt(.55,.08,10,40),Sn,0,0,0,m),dt(new Rn(.55,40),bt({color:1839114}),0,0,-.01,m);for(let g of[0,1,2,3])qe(1.05,.07,.05,Sn,0,0,.02,m).rotation.z=g*Math.PI/4}a||qe(t*2+1.2,s+.3,.3,So,0,l+s/2+.15,i-n-.5);let f=i+n-1.1,h=(o-1)/2;for(let _=0;_<o;_++){let m=-t+_*u,g=4,M=(u-.4)/g;for(let I=0;I<g;I++)c.includes(_)?(I===0||I===3)&&Z0(m+.2+(I===0?0:u-.4),l,f-M/2,M,s-.45,I===0?Math.PI/2:-Math.PI/2):Z0(m+.2+M*(I+.5),l,f,M-.015,s-.45);qe(u-.2,.16,.16,ki,m+u/2,l+s-.28,f)}for(let _ of[i+n,i+n-1.1,i-n])qe(t*2+.5,.26,.2,ki,0,l+s+.33,_);for(let _=0;_<=o;_++){let m=-t+_*u;Tn([[m,l+s-.1,i+n],[m,l+s+.3,i+n+.45],[m,l+s+.2,i+n+.9]],.11,.05,ki,ot,20,8)}let d=xn(t*2,.34,(_,m,g)=>{Ln(_,8,g/2,m-8,g/2,g*.24,o*8),_.strokeStyle=gn(220),_.lineWidth=8,_.strokeRect(4,4,m-8,g-8)},{depth:.04});d.position.set(0,l+s+.02,i+n+.11),ot.add(d),QM({z:i,fl:l,hw:t,hd:n,H:s,roofH:r,bays:o});let p=Du(0,i,l+s+.45,t-.3,t+1.35,n+1.35,r,.75);return wm(-t+.6,p+.3,i,1,t-1.3),wm(t-.6,p+.3,i,-1,t-1.3),Nm(0,p+.95,i),l}var e2=[{z:1.6,floor:.6,hw:9.2,hd:4.2,H:2.8,roofH:2.7,bays:5,open:!0,mo:[1,2,3]},{z:-8.2,floor:1.15,hw:7.8,hd:2.8,H:2.95,roofH:2.4,bays:5,open:!0,mo:[1,2,3]},{z:-17,floor:1.7,hw:6.4,hd:3,H:3.15,roofH:2.6,bays:3,mo:[0,1,2]}];for(let i of e2)jM(i);function Ao(i,e,t,n,s=0,r=!0){let o=Math.ceil((t-e)/.14),a=(t-e)/o;for(let u=0;u<o;u++)qe(n,a*(u+1),.34,Qt,s,e+a*(u+1)/2,i+(o-1-u)*.32);if(!r)return;let c=o*.32,l=t-e;for(let u of[-1,1]){let f=s+u*(n/2+.28),h=new yn;h.moveTo(-.45,0),h.lineTo(-.45,l+.16),h.lineTo(.05,l+.16),h.lineTo(c,.24),h.lineTo(c+.62,.24),h.lineTo(c+.62,0);let d=dt(new $n(h,{depth:.44,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),Im,f+.22,e,i-.17);d.rotation.y=-Math.PI/2;let p=(_,m)=>[f,e+l+.16-(l-.08)*_+m,i-.17+.05+(c-.05)*_];Lm({path:[[f,e+l+.3,i-.55],p(.05,.2),p(.25,.12),p(.45,.28),p(.65,.14),p(.84,.3),[f,e+.55,i+c-.1],[f,e+.98,i+c+.08]],r:.135,headDir:[u*.14,.12,1],headScale:.84,legs:[.36,.7],parent:ot})}}Ao(6.68,0,.67,3);for(let i of[-3.68,3.68])Ao(6.68,0,.67,2.2,i,!1);qe(12.4,.67,1.7,Qt,0,.335,-3.95);qe(12.4,1.22,1.9,Qt,0,.61,-12.55);Ao(-4.53,.67,1.22,2.6);for(let i of[-3.5,3.5])Ao(-4.53,.67,1.22,2,i,!1);Ao(-13.13,1.22,1.77,2.6);for(let i of[-3.5,3.5])Ao(-13.13,1.22,1.77,2,i,!1);function Am(i,e,t,n){qe(n+.3,.5,n+.3,Qt,i,.25,e),qe(n,t,n,Rs,i,t/2+.4,e);for(let s of[.7,t-.2,t+.4])qe(n+.16,.14,n+.16,Sn,i,s,e);qe(n+.06,.5,n+.06,Cs,i,t+.75,e),qe(n+.24,.1,n+.24,Sn,i,t+1.05,e),dt(ls([[0,0],[n*.34,0],[n*.22,.12],[n*.44,.26],[n*.3,.3],[0,.3]]),ui,i,t+1.1,e),dt(ls([[0,0],[n*.2,.02],[n*.36,.2],[n*.3,.42],[n*.1,.62],[0,.72]]),Sn,i,t+1.38,e);for(let s=0;s<8;s++){let r=new He;r.position.set(i,t+1.4,e),r.rotation.y=s*Math.PI/4,ot.add(r);let o=dt(new an(n*.13,.42,4),ui,0,.14,n*.34,r);o.rotation.x=.35,o.scale.z=.4}}function Em(i,e,t,n,s,r){dt(tf(s+.08,r+.08,.06),Qt,e,t,n-.02);let o=xn(s,r,(a,c,l)=>{zn(a,0,0,c,l,c*.14),[...i].forEach((u,f)=>jn(a,u,c/2,l*.09+f*l*.82/(i.length-1),Math.min(c*.58,l/i.length*.8)))},{depth:.04});o.position.set(e,t,n+.02),ot.add(o)}function Dm(i,e,t,n,s){Du(i,e,t,n*.6,n,s,.75,.35)}function ec(i,e,t,n){let s=Math.hypot(t-i,n-e),r=-Math.atan2(n-e,t-i),o=(i+t)/2,a=(e+n)/2;qe(s,1.5,.3,Rs,o,.75,a).rotation.y=r,qe(s,.3,.36,So,o,.15,a).rotation.y=r,qe(s,.16,.5,Cs,o,1.58,a).rotation.y=r,qe(s,.1,.3,Sn,o,1.71,a).rotation.y=r;let c=Math.floor(s/3.2);for(let l=1;l<c;l++){let u=l/c;qe(.46,1.9,.46,Rs,i+(t-i)*u,.95,e+(n-e)*u),dt(ls([[0,0],[.3,0],[.34,.1],[.1,.3],[0,.4]],16),Cs,i+(t-i)*u,1.9,e+(n-e)*u)}}var qt=29.5;ec(-13,qt,-5.6,qt);ec(5.6,qt,13,qt);ec(-13,-23.5,-13,qt);ec(13,-23.5,13,qt);ec(-13,-23.5,13,-23.5);function t2(){for(let t of[-1,1])Am(t*2.25,qt,4.2,.95),Am(t*5.2,qt,2.9,.75),qe(2.1,2.4,.4,Rs,t*3.72,1.2,qt),qe(1.1,1.75,.46,bt({color:1181956}),t*3.72,.88,qt),dt(new mt(.55,.09,8,32,Math.PI),Sn,t*3.72,1.76,qt+.24),dt(new Rn(.55,32,0,Math.PI),bt({color:1181956}),t*3.72,1.76,qt+.232),qe(2.3,.3,.5,Sn,t*3.72,2.5,qt),Dm(t*3.72,qt,2.65,1.25,.65),Z0(t*1.72,.05,qt-.85,1.65,2.95,-t*Math.PI/2);qe(3.6,.42,.55,Rs,0,3.45,qt),qe(3.7,.12,.65,Sn,0,3.7,qt),qe(3,.95,.4,Rs,0,4.2,qt),qe(3.7,.16,.65,Sn,0,4.75,qt);let i=Du(0,qt,4.85,1.35,2.35,.95,1,.5);Nm(0,i+.75,qt);let e=xn(2.8,.78,(t,n,s)=>{zn(t,0,0,n,s,s*.16),["\u5802","\u7960","\u65CF","\u5B8B"].forEach((r,o)=>jn(t,r,n*.17+o*n*.22,s/2,s*.52))},{depth:.05});e.position.set(0,4.2,qt+.23),ot.add(e),Em("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB",2.25,2.45,qt+.6,.62,3.1),Em("\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE",-2.25,2.45,qt+.6,.62,3.1)}function n2(i){qe(3.8,.3,.9,Qt,0,.15,i),qe(3.4,.35,.6,So,0,.47,i),qe(3,1.55,.34,Rs,0,1.42,i);for(let e of[-1,1]){qe(.34,2,.46,Rs,e*1.66,1.64,i),dt(ls([[0,0],[.24,0],[.28,.1],[.08,.28],[0,.45]],20),ui,e*1.66,2.64,i);let t=new et(new mt(.34,.12,12,32),ui);t.position.set(e*1.98,.95,i),t.castShadow=!0,ot.add(t)}qe(3.3,.16,.5,Sn,0,2.27,i),Dm(0,i,2.38,1.7,.45);for(let e of[1,-1]){let t=xn(2.7,1.35,(n,s,r)=>{zn(n,0,0,s,r,r*.13),n.strokeStyle=gn(230),n.lineWidth=r*.035,n.beginPath(),n.arc(s/2,r/2,r*.3,0,7),n.stroke(),jn(n,e>0?"\u798F":"\u58FD",s/2,r/2,r*.36);for(let o of[-1,1])bi(n,s/2+o*s*.31,r/2,r*.14),Ln(n,s/2+o*r*.36,r*.3,s/2+o*s*.42,r*.3,r*.07,3),Ln(n,s/2+o*r*.36,r*.7,s/2+o*s*.42,r*.7,r*.07,3)},{depth:.06});t.position.set(0,1.45,i+e*.2),e<0&&(t.rotation.y=Math.PI),ot.add(t)}}var Um=[];function i2(i,e){qe(2.2,.22,2.2,Qt,i,.11,e),qe(1.6,.22,1.6,Qt,i,.33,e);for(let n=0;n<3;n++){let s=n*2.094+Math.PI/2,r=Math.cos(s),o=Math.sin(s);Tn([[i+r*.5,1.15,e+o*.5],[i+r*.76,.86,e+o*.76],[i+r*.55,.62,e+o*.55],[i+r*.68,.45,e+o*.68]],.17,.09,Ru,ot,24)}dt(ls([[0,.85],[.55,.9],[.85,1.15],[.92,1.45],[.76,1.66],[.7,1.76],[.88,1.84],[.9,1.93],[.74,1.93],[.66,1.78],[0,1.76]],80),Ru,i,0,e);for(let[n,s]of[[.87,1.18],[.9,1.5],[.89,1.93]]){let r=dt(new mt(n,.03,8,72),bo,i,s,e);r.rotation.x=Math.PI/2}for(let n of[-1,1])Tn([[i+n*.82,1.6,e],[i+n*1.2,1.78,e],[i+n*1.24,2.16,e],[i+n*.98,2.3,e],[i+n*.82,1.98,e]],.1,.07,Ru,ot,32);dt(wo(.7,.7,.04,48),bt({color:10129542,roughness:1}),i,1.8,e);let t=[];for(let n=0;n<46;n++){let s=be()*6.28,r=Math.sqrt(be())*.42;t.push({p:Et(i+Math.cos(s)*r,2.12,e+Math.sin(s)*r),r:[Math.sin(s)*r*.35,0,-Math.cos(s)*r*.35]})}Hi(wo(.012,.012,.66,6),bt({color:9196326,roughness:.9}),t),Hi(us(.022),bt({color:16734740,emissive:16730632,emissiveIntensity:5}),t.map(n=>({p:Et(n.p.x+Math.sin(n.r[2])*-.33,n.p.y+.33,n.p.z+Math.sin(n.r[0])*.33)})),!1),Um.push(Et(i,2.5,e))}i2(0,11.2);function s2(i,e,t){let n=new He;n.position.set(i,0,e),n.rotation.y=t,ot.add(n),qe(1.7,.2,.9,Qt,0,.1,0,n),Su({mesh:dt,mat:ui,y:.18,k:.66,ry:-Math.PI/2,parent:n}),qe(1.1,1.6,.22,Qt,0,1.45,0,n),dt(wo(.55,.55,.22,32,1),Qt,0,2.25,0,n).rotation.x=Math.PI/2;let s=Vi(512,768,(r,o,a)=>{r.fillStyle="#77736a",r.fillRect(0,0,o,a),Lu(r,o,a,3e3,.25),r.strokeStyle="#3b372f",r.lineWidth=10,r.strokeRect(20,20,o-40,a-40),r.fillStyle="#2c2821",r.textAlign="center",r.font="90px Tho, serif",r.fillText("\u529F\u5FB7",o/2,120),r.font="30px Tho, serif";for(let c=0;c<9;c++)for(let l=0;l<14;l++)r.fillText("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE"[be()*14|0],70+c*47,210+l*37)});dt(new Ut(.95,1.45),bt({map:s,roughness:.8}),0,1.45,.115,n)}function r2(i,e){qe(1.5,.3,1.5,Qt,i,.15,e),qe(1.15,1.2,1.15,So,i,.9,e),qe(.55,.6,1.18,bt({color:853508}),i,.72,e),dt(us(.16),bt({color:16742944,emissive:16734728,emissiveIntensity:3}),i,.5,e+.45).scale.y=.5,qe(1.35,.12,1.35,Sn,i,1.56,e),Du(i,e,1.65,.2,.85,.85,.7,.3),dt(ls([[0,0],[.14,0],[.18,.12],[.06,.24],[.1,.32],[0,.44]],16),ui,i,2.4,e)}function o2(i,e){qe(.55,.2,.55,Qt,i,.1,e),dt(wo(.12,.17,.9,8),ui,i,.65,e),qe(.5,.1,.5,Qt,i,1.15,e),qe(.34,.36,.34,bt({color:16769704,emissive:16756816,emissiveIntensity:.9}),i,1.38,e);for(let t of[-1,1])for(let n of[-1,1])qe(.07,.4,.07,Qt,i+t*.18,1.38,e+n*.18);dt(new an(.48,.34,4),ui,i,1.76,e).rotation.y=Math.PI/4,dt(us(.09),ui,i,1.97,e)}for(let i of[-1,1])for(let e of[9,14.2,20.4,25.4])o2(i*5,e);var Fm=[];for(let i of[-1,1])for(let e of[5.6,7.4,9.2]){dt(ls([[0,0],[.26,0],[.42,.22],[.36,.46],[.4,.52],[0,.48]],24),bt({color:3099243,roughness:.2}),i*e,0,7.6),Tn([[i*e,.45,7.6],[i*e+.14,.75,7.6],[i*e-.08,1,7.6],[i*e,1.2,7.6]],.07,.025,ki,ot,16,6);for(let[n,s,r]of[[.22,.8,.22],[-.24,1.02,.2],[0,1.28,.25]])for(let o=0;o<150;o++){let a=be()*6.28,c=Math.sqrt(be())*r;Fm.push({p:Et(i*e+n+Math.cos(a)*c,s+(be()-.5)*.1+(r-c)*.25,7.6+Math.sin(a)*c),r:[be()*.8-.4,be()*6,0],c:[4025128,5078318,3431458][be()*3|0]})}}function Om(i,e,t){let n=new Ut(e,i,2,8);n.translate(0,i/2,0);let s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)/i;s.setX(r,s.getX(r)*Math.sin(Math.PI*(.06+o*.92))),s.setZ(r,-t*o*o*i-Math.abs(s.getX(r))*.35)}return n.computeVertexNormals(),n}var nf=bt({color:16777215,roughness:.65,side:ft}),sf=[],Bm=[];function ja(i,e,t){Tn([[i,0,e],[i+.06,t*.5,e],[i-.03,t,e]],.17,.12,bt({map:Ps,color:10986893,roughness:.9}),ot,24,12);for(let n=.35;n<t-.4;n+=.32){let s=dt(new mt(.155-n/t*.035,.014,6,20),Cs,i+.05*Math.sin(n/t*3),n,e);s.rotation.x=Math.PI/2}Tn([[i-.03,t,e],[i-.03,t+.9,e]],.13,.08,bt({color:7311162,roughness:.5}),ot,8,12);for(let n=0;n<11;n++){let s=n*2.4,r=2.1+be()*.6,o=.6+be()*.7,a=Et(Math.cos(s),0,Math.sin(s)),c=l=>Et(i-.03,t+.85,e).addScaledVector(a,r*l).add(Et(0,o*Math.sin(l*2.2)-l*l*.9,0));Tn([0,.33,.66,1].map(l=>c(l).toArray()),.035,.008,bt({color:5599788}),ot,16,6);for(let l=2;l<30;l++)for(let u of[-1,1]){let f=l/30,h=Et(-a.z*u,-.45,a.x*u).addScaledVector(a,.7).normalize(),d=new vt().setFromUnitVectors(Et(0,1,0),h),p=Math.sin(Math.PI*f)*.75+.3;sf.push({p:c(f),q:d,s:[p,p,p],c:[5208612,6130220,4483872][be()*3|0]})}}for(let n=0;n<26;n++)dt(us(.055),bt({color:9086266,roughness:.4}),i+be()*.4-.2,t-.05-be()*.4,e+be()*.4-.2)}for(let i of[-1,1])ja(i*11.3,7,6.2),ja(i*10.6,12,5.4),ja(i*11.6,17.5,6.8),ja(i*11,22.8,5.8),ja(i*11.5,27,6.4);function zm(i,e){let t=bt({map:Ps,color:11774096,roughness:.95}),n=(s,r,o,a,c)=>{let l=s.clone().addScaledVector(r,o),u=s.clone().lerp(l,.5).add(Et(be()*.3-.15,be()*.15,be()*.3-.15));if(Tn([s.toArray(),u.toArray(),l.toArray()],a,a*.68,t,ot,10,8),c>0)for(let f=0;f<3;f++){let h=f*2.09+be();n(l,Et(Math.cos(h)*.75,.6+be()*.4,Math.sin(h)*.75).normalize(),o*.74,a*.66,c-1)}else{for(let f=0;f<16;f++){let h=f*2.4,d=new vt().setFromUnitVectors(Et(0,1,0),Et(Math.cos(h),.15+be()*.6,Math.sin(h)).normalize());sf.push({p:l.clone(),q:d,s:[1.9,1.05,1],c:[4155942,5406509,3562016][be()*3|0]})}for(let f=0;f<6;f++){let h=l.clone().add(Et(be()*.3-.15,.2+be()*.12,be()*.3-.15));for(let d=0;d<5;d++)Bm.push({p:h,r:[-1.25,d*1.2566,0],c:16643812});dt(us(.022),bt({color:15910202,emissive:3811328}),h.x,h.y+.012,h.z)}}};n(Et(i,0,e),Et(.05,1,0).normalize(),1.2,.26,2)}zm(-10,10);zm(8.6,15);r2(9.6,9.5);var a2=()=>{s2(-9.2,13.5,Math.PI/2.4),n2(16.6),t2()};Hi(new Ut(.09,.06),nf,Fm);var Gm=[];for(let i=0;i<75;i++){let e=i%3,t=e===0?-15-be()*14:e===1?15+be()*14:be()*46-23,n=e===2?-27-be()*14:be()*52-24,s=3+be()*4.5;if(!(e===1&&n<14)){Tn([[t,0,n],[t+be()-.5,s*.6,n+be()-.5]],.16,.06,ki,ot,4,5);for(let r=0;r<(Oe?90:300);r++){let o=be()*6.28,a=Math.acos(be()*2-1),c=Math.cbrt(be())*(1.3+s*.18);Gm.push({p:Et(t+Math.sin(a)*Math.cos(o)*c,s*.72+Math.cos(a)*c*.8,n+Math.sin(a)*Math.sin(o)*c),r:[be()*3,be()*3,be()*3],c:[3101216,4287016,5668911,2770972][be()*4|0]})}}}Hi(new Ut(.34,.16).scale(Oe?1.8:1,Oe?1.8:1,1),nf,Gm,!Oe);Hi(Om(.55,.11,.25),nf,sf);Hi(Om(.1,.065,-.25),bt({color:16777215,roughness:.5,side:ft,emissive:2762780}),Bm,!1);var rf;{let i=qt+3.2,e=7.5,t=[];for(let n=0;n<=64;n++){let s=n/64*Math.PI;t.push([Math.cos(s)*e,.2,i+Math.sin(s)*e])}Tn(t,.22,.22,Qt,ot,120),qe(e*2+.4,.32,.4,Qt,0,.14,i);for(let n=0;n<=14;n++){let s=-e+n*e*2/14;qe(.16,.7,.16,Qt,s,.55,i-.05),dt(us(.11),ui,s,.98,i-.05)}qe(e*2,.1,.1,Qt,0,.72,i-.05),rf=vm({S:ot,inst:Hi,V3:Et,Z:i,Rr:e})}var km=Vi(128,128,i=>{for(let e=0;e<26;e++){let t=34+be()*60,n=34+be()*60,s=14+be()*24,r=i.createRadialGradient(t,n,0,t,n,s);r.addColorStop(0,"rgba(255,255,255,.11)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}}),c2=Array.from({length:140},(i,e)=>{let t=new yi(new si({map:km,transparent:!0,depthWrite:!1,opacity:0,color:15131358}));return ot.add(t),{s:t,a:e/140*6}}),To=Oe?{render:()=>Yt.render(ot,li),setSize(){},setPixelRatio(){},addPass(){}}:new du(Yt,new nn(1,1,{type:dn,samples:4}));To.setPixelRatio(Yt.getPixelRatio());Oe||(To.addPass(new pu(ot,li)),To.addPass(new co(new ge(512,512),.18,.5,.96)),To.addPass(new mu));var J0={toancanh:[27,25,52,0,1.5,3,18],cong:[0,4.2,45,0,3.4,29,6.4],san:[0,8.8,24.6,0,1.4,4,9.5,1],luhuong:[3.6,3.2,16,-.2,1.7,10.7,2.2],tienduong:[0,3.2,11.5,0,2.4,-6,5.5],tdtrong:[0,2.45,4.1,0,1.6,-1,2.8,1.05],chiengtrong:[2.7,2.8,1.8,5.9,1.7,-1.5,1.7,1],trongchuong:[-2.7,2.8,1.8,-5.9,1.7,-1.5,1.7,1],trungduong:[0,3.5,-4.9,0,2.15,-9.2,2.2,1.2],haucung:[0,3.55,-14.7,0,3.25,-19.3,1.45,1.1],phan:[4.3,3.1,4.1,8.2,1.85,1.1,1.8,1],banda:[-3.6,3.2,20.2,-8,.6,16,2,1.1],maigo:[0,1.9,4.5,0,4.1,-.4,1.2,1],ho:[2.5,4.6,42.5,0,.2,35.2,4.2,1],le_tien:[0,3,3.2,0,1.3,.55,1.25,1.75],le_trung:[0,3.55,-5,0,1.85,-7.6,1.25,1.75],le_hau:[0,3.7,-16.2,0,2.15,-18.6,.85,1.75],thanlinh:[-5.6,2.9,3.9,-7.2,1.8,.1,1.2,1],thodia:[5.6,2.9,3.9,7.2,1.8,.1,1.2,1],anhhung:[-5.3,3.5,-6.6,-6.25,3.05,-9.4,.9,1],thanhtuong:[-6.13,3.99,-8.55,-6.25,3.86,-9.4,.21,1.4],bacho:[4.9,3.1,-6.95,6.25,2.55,-9.4,.9,1],chieumuc:[2.5,3.6,-15.2,4.6,2.7,-19.1,1.2,1],bacap:[31,11,-5,0,2.6,-8,13]},ur="cong",Pu=0,Iu=0,Mo=!0,Rm=Et(0,0,0),yo=Et(0,0,0),vo=Et(0,0,0),Cu=Et(0,0,0);function l2(){let i=J0[ur];Cu.set(i[3],i[4],i[5]),vo.set(i[0],i[1],i[2]).sub(Cu);let e=i[6]/(Math.tan(li.fov*Math.PI/360)*li.aspect),t=vo.length();e>t&&vo.multiplyScalar(Math.min(e,t*(i[7]||(ur==="san"||ur==="tienduong"||ur==="luhuong"?1.15:2.2)))/t),vo.add(Cu),i[1]<6&&(vo.y=i[1])}var hr=null,$0=0,ci=ym({C:li,box:Ai,S:ot,onHuong:i=>window.NhaTho.huong(i)});Ai.addEventListener("pointerdown",i=>{ci.on||(hr=i.clientX,$0=i.clientY,Ai.setPointerCapture(i.pointerId))});Ai.addEventListener("pointermove",i=>{hr!==null&&(Pu=Math.max(-1.2,Math.min(1.2,Pu+(i.clientX-hr)*.005)),Iu=Math.max(-.35,Math.min(.5,Iu+(i.clientY-$0)*.004)),hr=i.clientX,$0=i.clientY)});Ai.addEventListener("pointerup",()=>hr=null);Ai.addEventListener("pointercancel",()=>hr=null);function Vm(){let i=Ai.clientWidth,e=Ai.clientHeight;Yt.setSize(i,e,!1),To.setSize(i,e),Yt.domElement.style.width=i+"px",Yt.domElement.style.height=e+"px",li.aspect=i/e,li.fov=document.body.classList.contains("walk")?i<e?66:52:i<e?58:42,li.updateProjectionMatrix()}new ResizeObserver(Vm).observe(Ai);Vm();var wi=null,Es=null,Cm=performance.now();function Hm(i){let e=Math.min(.05,(i-Cm)/1e3);Cm=i;let t=i/1e3;l2();let n=Mo?1:1-Math.pow(.12,e);if(Mo=!1,Rm.lerp(vo,n),yo.lerp(Cu,n),!ci.on){let s=Rm.clone().sub(yo),r=s.length(),o=Math.atan2(s.x,s.z)-Pu,a=Math.max(.02,Math.min(1.4,Math.asin(s.y/r)+Iu));li.position.set(yo.x+r*Math.cos(a)*Math.sin(o),yo.y+r*Math.sin(a),yo.z+r*Math.cos(a)*Math.cos(o)),li.lookAt(yo)}ci.on&&ci.tick(e);for(let s of c2){let r=(t*.7+s.a)%6,o=r/6,a=Um[0];s.s.position.set(a.x+Math.sin(r*1.6+s.a)*.25*o+o*o*.9,a.y+r*.55,a.z+Math.cos(r*1.3+s.a*2)*.2*o);let c=.12+o*1.1;s.s.scale.set(c,c*1.4,1),s.s.material.opacity=Math.min(1,o*8)*(1-o)*.28}rf.tick(e,t),Es&&Es.tick(t),wi&&wi.tick(e,t),To.render(),requestAnimationFrame(Hm)}new FontFace("Tho","url("+Kp+")").load().then(i=>document.fonts.add(i)).catch(()=>{}).then(()=>{a2(),Es=rm({S:ot,mesh:dt,bx:qe,cyl:wo,lathe:ls,ball:us,tube:Tn,rb:tf,inst:Hi,wood:ki,lacq:Nu,gold:bo,bronze:Ru,M:bt,V3:Et});let i=new Set(rf.meshes);Object.values(Es.dang).flatMap(t=>Object.values(t)).forEach(t=>{Y0(t,new Set),t.traverse(n=>n.isMesh&&i.add(n))}),Y0(ot,i),Yt.shadowMap.needsUpdate=!0,wi=am({S:ot,C:li,R:Yt,box:Ai,sun:Ls,hemi:HM,skyMat:j0,smokeT:km,sunDir:Q0}),window.NhaTho.ready=!0,requestAnimationFrame(Hm)});window.NhaTho={view(i,e){J0[i]&&(ci.on&&(ci.set(!1),Mo=!0),ur=i,Pu=Iu=0,e&&(Mo=!0),wi&&wi.stop(i))},mode(i){wi&&wi.mode(i),Yt.shadowMap.needsUpdate=!0},muc:f0,dang(i,e,t){let n=Es&&Es.dang[i];!n||!n[e]||(n[e].visible=t,Yt.shadowMap.needsUpdate=!0)},daDang(i){let e=Es&&Es.dang[i];return e?Object.keys(e).filter(t=>e[t].visible):[]},huong(i){return wi?wi.thap({tien:"huong1",trung:"huong2",hau:"huong3"}[i]):!1},cam(i,e){ci.set(!1),ur="_",J0._=[...i,...e,.1,1],Mo=!0},get info(){Yt.info.autoReset=!1,Yt.info.reset(),Yt.render(ot,li);let i={calls:Yt.info.render.calls,tris:Yt.info.render.triangles};return Yt.info.autoReset=!0,i},walk(i){ci.set(i,ur),hr=null,i||(Mo=!0),wi&&wi.stop(null)},lam(i){ci.lam(i)},nguoi(i){return i?ci.chon(i):ci.loai},get pos(){return ci.pos},ready:!1};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
