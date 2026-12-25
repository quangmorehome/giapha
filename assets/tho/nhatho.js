(()=>{var d0=0,mh=1,p0=2;var Ts=1,m0=2,pr=3,Zn=0,fn=1,Se=2,Fi=0,mr=1,Oi=2,gh=3,xh=4,g0=5;var ws=100,x0=101,_0=102,v0=103,y0=104,M0=200,S0=201,b0=202,T0=203,_h=204,vh=205,w0=206,A0=207,E0=208,C0=209,R0=210,P0=211,I0=212,L0=213,N0=214,Da=0,Ua=1,Fa=2,Qs=3,Oa=4,Ba=5,za=6,Ga=7,yh=0,D0=1,U0=2,yi=0,Eo=1,Co=2,Ro=3,As=4,Po=5,Io=6,Lo=7;var Mh=300,Bi=301,es=302,No=303,Do=304,Zi=1e3,mi=1001,Va=1002,He=1003,fl=1004;var Sh=1005;var En=1006,F0=1007;var Es=1008;var Nn=1009,bh=1010,Th=1011,gr=1012,dl=1013,oi=1014,Rn=1015,nn=1016,pl=1017,ml=1018,Cs=1020,wh=35902,Ah=35899,Eh=1021,Ch=1022,ai=1023,xi=1026,Mi=1027,gl=1028,xl=1029,ns=1030,_l=1031;var vl=1033,Uo=33776,Fo=33777,Oo=33778,Bo=33779,yl=35840,Ml=35841,Sl=35842,bl=35843,Tl=36196,wl=37492,Al=37496,El=37488,Cl=37489,zo=37490,Rl=37491,Pl=37808,Il=37809,Ll=37810,Nl=37811,Dl=37812,Ul=37813,Fl=37814,Ol=37815,Bl=37816,zl=37817,Gl=37818,Vl=37819,kl=37820,Hl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,Go=36285,Jl=36286;var $r=2300,ka=2301,La=2302,ih=2303,sh=2400,rh=2401,oh=2402;var O0=3200;var Kl=0,B0=1,li="",Be="srgb",Qr="srgb-linear",jr="linear",Ae="srgb";var Na=7680;var z0=519,G0=512,V0=513,k0=514,Rh=515,H0=516,W0=517,Ph=518,Ih=519,Lh=35044;var Nh="300 es",Xn=2e3,js=2001;function Od(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Bd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bd.Float16Array=Float16Array);function zd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function X0(){let i=to("canvas");return i.style.display="block",i}var Cu={},tr=null;function eo(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function q0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=q0(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=q0(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qn(...i){let t=i.join(" ");t in Cu||(Cu[t]=!0,jt(...i))}function Y0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Z0={[Da]:Da,[Fa]:za,[Oa]:Oa,[Qs]:Ba,[Ua]:Ua,[za]:Fa,[Ga]:Ga,[Ba]:Qs},_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rc=Math.PI/180,Ha=180/Math.PI;function is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Gd(i,t){return(i%t+t)%t}function Pc(i,t,e){return(1-e)*i+e*t}function $l(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function J0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function K0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let w=Math.acos(m),E=Math.sin(w);x=Math.sin(x*w)/E,a=Math.sin(a*w)/E,l=l*x+u*a,c=c*x+f*a,h=h*x+p*a,d=d*x+_*a}else{l=l*x+u*a,c=c*x+f*a,h=h*x+p*a,d=d*x+_*a;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ic.copy(this).projectOnVector(t),this.sub(Ic)}reflect(t){return this.sub(Ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new Z,Ru=new Ve,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=s[0],m=s[3],x=s[6],w=s[1],E=s[4],C=s[7],M=s[2],S=s[5],g=s[8];return r[0]=o*_+a*w+l*M,r[3]=o*m+a*E+l*S,r[6]=o*x+a*C+l*g,r[1]=c*_+h*w+d*M,r[4]=c*m+h*E+d*S,r[7]=c*x+h*C+d*g,r[2]=u*_+f*w+p*M,r[5]=u*m+f*E+p*S,r[8]=u*x+f*C+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(t,e)),this}rotate(t){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-t)),this}translate(t,e){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new se,Pu=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:t,whitePoint:n,transfer:jr,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var de=Vd();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ns===void 0&&(Ns=to("canvas")),Ns.width=t.width,Ns.height=t.height;let s=Ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kd=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Hd=0,Dc=new Z,Cn=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mi,s=mi,r=En,o=Es,a=ai,l=Nn,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=is(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Mh;Cn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,C=(f+1)/2,M=(x+1)/2,S=(h+u)/4,g=(d+_)/4,A=(p+m)/4;return E>C&&E>M?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=g/n):C>M?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=S/s,r=A/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=g/r,s=A/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-p)/w,this.y=(d-_)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},no=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,_,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wd,t,Xd)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Wi.crossVectors(n,Un),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Wi.crossVectors(n,Un)),Wi.normalize(),ea.crossVectors(Un,Wi),s[0]=Wi.x,s[4]=ea.x,s[8]=Un.x,s[1]=Wi.y,s[5]=ea.y,s[9]=Un.y,s[2]=Wi.z,s[6]=ea.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],m=n[10],x=n[14],w=n[3],E=n[7],C=n[11],M=n[15],S=s[0],g=s[4],A=s[8],H=s[12],F=s[1],J=s[5],Q=s[9],Y=s[13],tt=s[2],rt=s[6],nt=s[10],st=s[14],at=s[3],W=s[7],q=s[11],O=s[15];return r[0]=o*S+a*F+l*tt+c*at,r[4]=o*g+a*J+l*rt+c*W,r[8]=o*A+a*Q+l*nt+c*q,r[12]=o*H+a*Y+l*st+c*O,r[1]=h*S+d*F+u*tt+f*at,r[5]=h*g+d*J+u*rt+f*W,r[9]=h*A+d*Q+u*nt+f*q,r[13]=h*H+d*Y+u*st+f*O,r[2]=p*S+_*F+m*tt+x*at,r[6]=p*g+_*J+m*rt+x*W,r[10]=p*A+_*Q+m*nt+x*q,r[14]=p*H+_*Y+m*st+x*O,r[3]=w*S+E*F+C*tt+M*at,r[7]=w*g+E*J+C*rt+M*W,r[11]=w*A+E*Q+C*nt+M*q,r[15]=w*H+E*Y+C*st+M*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],_=t[7],m=t[11],x=t[15],w=l*f-c*u,E=a*f-c*d,C=a*u-l*d,M=o*f-c*h,S=o*u-l*h,g=o*d-a*h;return e*(_*w-m*E+x*C)-n*(p*w-m*M+x*S)+s*(p*E-_*M+x*g)-r*(p*C-_*S+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],_=t[13],m=t[14],x=t[15],w=e*a-n*o,E=e*l-s*o,C=e*c-r*o,M=n*l-s*a,S=n*c-r*a,g=s*c-r*l,A=h*_-d*p,H=h*m-u*p,F=h*x-f*p,J=d*m-u*_,Q=d*x-f*_,Y=u*x-f*m,tt=w*Y-E*Q+C*J+M*F-S*H+g*A;if(tt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let rt=1/tt;return t[0]=(a*Y-l*Q+c*J)*rt,t[1]=(s*Q-n*Y-r*J)*rt,t[2]=(_*g-m*S+x*M)*rt,t[3]=(u*S-d*g-f*M)*rt,t[4]=(l*F-o*Y-c*H)*rt,t[5]=(e*Y-s*F+r*H)*rt,t[6]=(m*C-p*g-x*E)*rt,t[7]=(h*g-u*C+f*E)*rt,t[8]=(o*Q-a*F+c*A)*rt,t[9]=(n*F-e*Q-r*A)*rt,t[10]=(p*S-_*C+x*w)*rt,t[11]=(d*C-h*S-f*w)*rt,t[12]=(a*H-o*J-l*A)*rt,t[13]=(e*J-n*H+s*A)*rt,t[14]=(_*E-p*M-m*w)*rt,t[15]=(h*M-d*E+u*w)*rt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,_=o*h,m=o*d,x=a*d,w=l*c,E=l*h,C=l*d,M=n.x,S=n.y,g=n.z;return s[0]=(1-(_+x))*M,s[1]=(f+C)*M,s[2]=(p-E)*M,s[3]=0,s[4]=(f-C)*S,s[5]=(1-(u+x))*S,s[6]=(m+w)*S,s[7]=0,s[8]=(p+E)*g,s[9]=(m-w)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ds.set(s[0],s[1],s[2]).length(),a=Ds.set(s[4],s[5],s[6]).length(),l=Ds.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ti.copy(this);let c=1/o,h=1/a,d=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,e.setFromRotationMatrix(ti),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Xn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===js)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Xn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===js)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ds=new Z,ti=new pe,Wd=new Z(0,0,0),Xd=new Z(1,1,1),Wi=new Z,ea=new Z,Un=new Z,Lu=new pe,Nu=new Ve,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qd=0,Du=new Z,Us=new Ve,Ei=new pe,na=new Z,zr=new Z,Yd=new Z,Zd=new Ve,Uu=new Z(1,0,0),Fu=new Z(0,1,0),Ou=new Z(0,0,1),Bu={type:"added"},Jd={type:"removed"},Fs={type:"childadded",child:null},Uc={type:"childremoved",child:null},Fc=!0,Oc=!0,cn=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new On,n=new Ve,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new se}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Fc,this.matrixWorldAutoUpdate=Oc,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Fu,t)}rotateZ(t){return this.rotateOnAxis(Ou,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Fu,t)}translateZ(t){return this.translateOnAxis(Ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(zr,na,this.up):Ei.lookAt(na,zr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Ei),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jd),Uc.child=t,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,Yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc=t}};cn.DEFAULT_UP=new Z(0,1,0);var Jt=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kd={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Gd(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Bc(o,r,t+1/3),this.g=Bc(o,r,t),this.b=Bc(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=$0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return de.workingToColorSpace(_n.copy(this),t),Math.round(he(_n.r*255,0,255))*65536+Math.round(he(_n.g*255,0,255))*256+Math.round(he(_n.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Be){de.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(ps),ei.s===0&&(ei.h=ps.h),ps.s===0&&(ps.h=ei.h);let n=Pc(ei.h,ps.h,e),s=Pc(ei.s,ps.s,e),r=Pc(ei.l,ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Yt;Yt.NAMES=$0;var io=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sr=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new Z,Ci=new Z,zc=new Z,Ri=new Z,Os=new Z,Bs=new Z,zu=new Z,Gc=new Z,Vc=new Z,kc=new Z,Hc=new Pe,Wc=new Pe,Xc=new Pe,rr=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Ci.subVectors(n,e),zc.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(Ci),l=ni.dot(zc),c=Ci.dot(Ci),h=Ci.dot(zc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Hc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Hc.fromBufferAttribute(t,e),Wc.fromBufferAttribute(t,n),Xc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Hc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Ci.subVectors(t,e),ni.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ni.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,n),Bs.subVectors(r,n),Gc.subVectors(t,n);let l=Os.dot(Gc),c=Bs.dot(Gc);if(l<=0&&c<=0)return e.copy(n);Vc.subVectors(t,s);let h=Os.dot(Vc),d=Bs.dot(Vc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Os,o);kc.subVectors(t,r);let f=Os.dot(kc),p=Bs.dot(kc);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Bs,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return zu.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(zu,a);let x=1/(m+_+u);return o=_*x,a=u*x,e.copy(n).addScaledVector(Os,o).addScaledVector(Bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gr),sa.subVectors(this.max,Gr),zs.subVectors(t.a,Gr),Gs.subVectors(t.b,Gr),Vs.subVectors(t.c,Gr),!qc($d,zs,Gs,Vs,sa)))return!1;Xi.subVectors(Gs,zs),qi.subVectors(Vs,Gs),ms.subVectors(zs,Vs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ms.z,ms.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ms.z,0,-ms.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ms.y,ms.x,0];return qc(e,zs,Gs,Vs,sa)?(ra.crossVectors(Xi,qi),e=[ra.x,ra.y,ra.z],qc(e,zs,Gs,Vs,sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ii=new Z,ia=new vi,zs=new Z,Gs=new Z,Vs=new Z,Xi=new Z,qi=new Z,ms=new Z,Gr=new Z,sa=new Z,ra=new Z,gs=new Z,$d=[1,0,0,0,1,0,0,0,1];function qc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gs.fromArray(i,r);let a=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),c=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $e=new Z,oa=new xt,Qd=0,yn=class extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Ql(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):J0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):K0(t,this.array)}};var vs=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ys=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},jd=new vi,Vr=new Z,Yc=new Z,Ji=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Yc)),this.expandByPoint(Vr.copy(t.center).sub(Yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tp=0,Wn=new pe,Zc=new cn,ks=new Z,Fn=new vi,kr=new vi,di=new Z,aa=new Z,la=new Z,_e=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Od(t)?ys:vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(aa.addVectors(this.boundingBox.min,Fn.min),la.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(aa),this.boundingBox.expandByPoint(la)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(aa.addVectors(Fn.min,kr.min),la.addVectors(Fn.max,kr.max),Fn.expandByPoint(aa),Fn.expandByPoint(la)):(Fn.expandByPoint(kr.min),Fn.expandByPoint(kr.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)di.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(t,c),di.add(ks)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)a[H]=new Z,l[H]=new Z;let h=new Z,d=new Z,u=new Z,f=new xt,p=new xt,_=new xt,m=new Z,x=new Z;function w(H,F,J){c[H]=c[F]=c[J]=1,h.fromBufferAttribute(n,H),d.fromBufferAttribute(n,F),u.fromBufferAttribute(n,J),f.fromBufferAttribute(r,H),p.fromBufferAttribute(r,F),_.fromBufferAttribute(r,J),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let Q=1/(p.x*_.y-_.x*p.y);isFinite(Q)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(Q),x.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(Q),a[H].add(m),a[F].add(m),a[J].add(m),l[H].add(x),l[F].add(x),l[J].add(x))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let H=0,F=E.length;H<F;++H){let J=E[H],Q=J.start,Y=J.count;for(let tt=Q,rt=Math.min(t.count,Q+Y);tt<rt;tt+=3)w(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}let C=new Z,M=new Z,S=new Z,g=new Z;function A(H){S.fromBufferAttribute(s,H),g.copy(S);let F=a[H];C.copy(F),C.sub(S.multiplyScalar(S.dot(F))).normalize(),C.lengthSq()===0&&(Math.abs(g.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(g,C).normalize()),M.crossVectors(g,F);let Q=M.dot(l[H])<0?-1:1;o.setXYZW(H,C.x,C.y,C.z,Q)}for(let H=0,F=n.count;H<F;++H)c[H]&&A(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,h=new Z,d=new Z;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let x=0;x<h;x++)u[p++]=c[f++]}return new yn(u,h,d)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},so=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lh,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=is()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var An=new Z,or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ql(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){eo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){eo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):J0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):K0(t,this.data.array)}},Jc=new Z,ep=new Z,np=new se,si=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jc.subVectors(n,e).cross(ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||np.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ip=0,Ni=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=is(),this.name="",this.type="Material",this.blending=mr,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=vh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Yn=class extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hs,Hr=new Z,Ws=new Z,Xs=new Z,qs=new xt,Wr=new xt,Q0=new pe,ca=new Z,Xr=new Z,ha=new Z,Vu=new xt,Kc=new xt,ku=new xt,ri=class extends cn{constructor(t=new Yn){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new so(e,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new or(n,3,0,!1)),Hs.setAttribute("uv",new or(n,2,3,!1))}this.geometry=Hs,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Q0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ua(ca.set(-.5,-.5,0),Xs,o,Ws,s,r),ua(Xr.set(.5,-.5,0),Xs,o,Ws,s,r),ua(ha.set(.5,.5,0),Xs,o,Ws,s,r),Vu.set(0,0),Kc.set(1,0),ku.set(1,1);let a=t.ray.intersectTriangle(ca,Xr,ha,!1,Hr);if(a===null&&(ua(Xr.set(-.5,.5,0),Xs,o,Ws,s,r),Kc.set(0,1),a=t.ray.intersectTriangle(ca,ha,Xr,!1,Hr),a===null))return;let l=t.ray.origin.distanceTo(Hr);l<t.near||l>t.far||e.push({distance:l,point:Hr.clone(),uv:rr.getInterpolation(Hr,ca,Xr,ha,Vu,Kc,ku,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ua(i,t,e,n,s,r){qs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Wr.x=r*qs.x-s*qs.y,Wr.y=s*qs.x+r*qs.y):Wr.copy(qs),i.copy(t),i.x+=Wr.x,i.y+=Wr.y,i.applyMatrix4(Q0)}var Ii=new Z,$c=new Z,fa=new Z,da=new Z,ro=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$c.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),da.copy(this.origin).sub($c);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fa),a=da.dot(this.direction),l=-da.dot(fa),c=da.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($c).addScaledVector(fa,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=n.x-o.x,w=n.y-o.y,E=n.z-o.z,C=Math.abs(l),M=Math.abs(c),S=Math.abs(h),g,A,H,F,J,Q,Y,tt,rt,nt,st,at;if(C>=M&&C>=S?(H=l,Q=d,rt=p,at=x,l>=0?(g=c,A=h,F=u,J=f,Y=_,tt=m,nt=w,st=E):(g=h,A=c,F=f,J=u,Y=m,tt=_,nt=E,st=w)):M>=S?(H=c,Q=u,rt=_,at=w,c>=0?(g=h,A=l,F=f,J=d,Y=m,tt=p,nt=E,st=x):(g=l,A=h,F=d,J=f,Y=p,tt=m,nt=x,st=E)):(H=h,Q=f,rt=m,at=E,h>=0?(g=l,A=c,F=d,J=u,Y=p,tt=_,nt=x,st=w):(g=c,A=l,F=u,J=d,Y=_,tt=p,nt=w,st=x)),H===0)return null;let W=g/H,q=A/H,O=1/H,k=F-W*Q,$=J-q*Q,z=Y-W*rt,G=tt-q*rt,v=nt-W*at,I=st-q*at,P=v*G-I*z,U=k*I-$*v,N=z*$-G*k;if(s){if(P<0||U<0||N<0)return null}else if((P<0||U<0||N<0)&&(P>0||U>0||N>0))return null;let L=P+U+N;if(L===0)return null;let y=O*(P*Q+U*rt+N*at);return(L>0?y<0:y>0)?null:this.at(y/L,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hu=new pe,xs=new ro,pa=new Ji,Wu=new Z,ma=new Z,ga=new Z,xa=new Z,Xu=new Z,qu=new Z,Yu=new Z,_a=new xt,va=new xt,ya=new xt,Qc=new Pe,Ma=new Pe,Zu=new Z,Sa=new Z,ie=class extends cn{constructor(t=new _e,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ma.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Qc.fromBufferAttribute(o[c],e),a?Ma.addScaledVector(Qc,d):Ma.addScaledVector(Qc.sub(n),d))}n.add(Ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(pa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(pa,Wu)===null||xs.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Hu.copy(r).invert(),xs.copy(t.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=o[m.materialIndex],w=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let C=w,M=E;C<M;C+=3){let S=a.getX(C),g=a.getX(C+1),A=a.getX(C+2);s=ba(this,x,t,n,c,h,d,S,g,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let w=a.getX(m),E=a.getX(m+1),C=a.getX(m+2);s=ba(this,o,t,n,c,h,d,w,E,C),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=o[m.materialIndex],w=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let C=w,M=E;C<M;C+=3){let S=C,g=C+1,A=C+2;s=ba(this,x,t,n,c,h,d,S,g,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let w=m,E=m+1,C=m+2;s=ba(this,o,t,n,c,h,d,w,E,C),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function sp(i,t,e,n,s,r,o,a){let l;if(t.side===fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Zn,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:i}}function ba(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ma),i.getVertexAttribute("position",l,ga),i.getVertexAttribute("position",c,xa);let h=sp(i,t,e,n,ma,ga,xa,Zu);if(h){let d=new Z;rr.getBarycoord(Zu,ma,ga,xa,d),s&&(i.getVertexAttribute("uv",a,_a),i.getVertexAttribute("uv",l,va),i.getVertexAttribute("uv",c,ya),h.uv=new xt().addScaledVector(_a,d.x).addScaledVector(va,d.y).addScaledVector(ya,d.z)),r&&(i.getVertexAttribute("uv1",a,_a),i.getVertexAttribute("uv1",l,va),i.getVertexAttribute("uv1",c,ya),h.uv1=new xt().addScaledVector(_a,d.x).addScaledVector(va,d.y).addScaledVector(ya,d.z)),o&&(i.getVertexAttribute("normal",a,Xu),i.getVertexAttribute("normal",l,qu),i.getVertexAttribute("normal",c,Yu),h.normal=new Z().addScaledVector(Xu,d.x).addScaledVector(qu,d.y).addScaledVector(Yu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Z,materialIndex:0};rr.getNormal(ma,ga,xa,u.normal),h.face=u,h.barycoord=d}return h}var oo=class extends Cn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=He,h=He,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new pe,Ju=new pe,Ta=[],Ku=new vi,rp=new pe,qr=new ie,Yr=new Ji,ao=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Ku.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Yr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(n),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),Ju.multiplyMatrices(n,Ys),qr.matrixWorld=Ju,qr.raycast(t,Ta);for(let o=0,a=Ta.length;o<a;o++){let l=Ta[o];l.instanceId=r,l.object=this,e.push(l)}Ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(s*this.count),s,this.count,gl,Rn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_s=new Ji,op=new xt(.5,.5),wa=new Z,Ki=class{constructor(t=new si,e=new si,n=new si,s=new si,r=new si,o=new si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],x=r[11],w=r[12],E=r[13],C=r[14],M=r[15];if(s[0].setComponents(c-o,f-h,x-p,M-w).normalize(),s[1].setComponents(c+o,f+h,x+p,M+w).normalize(),s[2].setComponents(c+a,f+d,x+_,M+E).normalize(),s[3].setComponents(c-a,f-d,x-_,M-E).normalize(),n)s[4].setComponents(l,u,m,C).normalize(),s[5].setComponents(c-l,f-u,x-m,M-C).normalize();else if(s[4].setComponents(c-l,f-u,x-m,M-C).normalize(),e===Xn)s[5].setComponents(c+l,f+u,x+m,M+C).normalize();else if(e===js)s[5].setComponents(l,u,m,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){_s.center.set(0,0,0);let e=op.distanceTo(t.center);return _s.radius=.7071067811865476+e,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$u=new pe,Ya=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix($u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var lo=class extends Cn{constructor(t=[],e=Bi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hn=class extends Cn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends Cn{constructor(t,e,n=oi,s,r,o,a=He,l=He,c,h=xi,d=1){if(h!==xi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},co=class extends Di{constructor(t,e=oi,n=Bi,s,r,o=He,a=He,l,c=xi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ho=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ze=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2));function p(_,m,x,w,E,C,M,S,g,A,H){let F=C/g,J=M/A,Q=C/2,Y=M/2,tt=S/2,rt=g+1,nt=A+1,st=0,at=0,W=new Z;for(let q=0;q<nt;q++){let O=q*J-Y;for(let k=0;k<rt;k++){let $=k*F-Q;W[_]=$*w,W[m]=O*E,W[x]=tt,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[x]=S>0?1:-1,h.push(W.x,W.y,W.z),d.push(k/g),d.push(1-q/A),st+=1}}for(let q=0;q<A;q++)for(let O=0;O<g;O++){let k=u+O+rt*q,$=u+O+rt*(q+1),z=u+(O+1)+rt*(q+1),G=u+(O+1)+rt*q;l.push(k,$,G),l.push($,z,G),at+=6}a.addGroup(f,at,H),f+=at,u+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mn=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Z,h=new xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,_=[],m=n/2,x=0;w(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(f,2));function w(){let C=new Z,M=new Z,S=0,g=(e-t)/n;for(let A=0;A<=r;A++){let H=[],F=A/r,J=F*(e-t)+t;for(let Q=0;Q<=s;Q++){let Y=Q/s,tt=Y*l+a,rt=Math.sin(tt),nt=Math.cos(tt);M.x=J*rt,M.y=-F*n+m,M.z=J*nt,d.push(M.x,M.y,M.z),C.set(rt,g,nt).normalize(),u.push(C.x,C.y,C.z),f.push(Y,1-F),H.push(p++)}_.push(H)}for(let A=0;A<s;A++)for(let H=0;H<r;H++){let F=_[H][A],J=_[H+1][A],Q=_[H+1][A+1],Y=_[H][A+1];(t>0||H!==0)&&(h.push(F,J,Y),S+=3),(e>0||H!==r-1)&&(h.push(J,Q,Y),S+=3)}c.addGroup(x,S,0),x+=S}function E(C){let M=p,S=new xt,g=new Z,A=0,H=C===!0?t:e,F=C===!0?1:-1;for(let Q=1;Q<=s;Q++)d.push(0,m*F,0),u.push(0,F,0),f.push(.5,.5),p++;let J=p;for(let Q=0;Q<=s;Q++){let tt=Q/s*l+a,rt=Math.cos(tt),nt=Math.sin(tt);g.x=H*nt,g.y=m*F,g.z=H*rt,d.push(g.x,g.y,g.z),u.push(0,F,0),S.x=rt*.5+.5,S.y=nt*.5*F+.5,f.push(S.x,S.y),p++}for(let Q=0;Q<s;Q++){let Y=M+Q,tt=J+Q;C===!0?h.push(tt,tt+1,Y):h.push(tt+1,tt,Y),A+=3}c.addGroup(x,A,C===!0?1:2),x+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qe=class i extends Ne{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new xt:new Z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],o=[],a=new Z,l=new pe;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new Z)}r[0]=new Z,o[0]=new Z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(he(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Za=class extends lr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Qu=new Z,ju=new Z,jc=new Dh,th=new Dh,eh=new Dh,De=class extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ju.subVectors(s[0],s[1]).add(s[0]),c=ju);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),jc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,_,m),th.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,_,m),eh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),th.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),eh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(jc.calc(l),th.calc(l),eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function t0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ap(i,t){let e=1-i;return e*e*t}function lp(i,t){return 2*(1-i)*i*t}function cp(i,t){return i*i*t}function Jr(i,t,e,n){return ap(i,t)+lp(i,e)+cp(i,n)}function hp(i,t){let e=1-i;return e*e*e*t}function up(i,t){let e=1-i;return 3*e*e*i*t}function fp(i,t){return 3*(1-i)*i*i*t}function dp(i,t){return i*i*i*t}function Kr(i,t,e,n,s){return hp(i,t)+up(i,e)+fp(i,n)+dp(i,s)}var uo=class extends zn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ja=class extends zn{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y),Kr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fo=class extends zn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends zn{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends zn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,s.x,r.x,o.x),Jr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$i=class extends zn{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jr(t,s.x,r.x,o.x),Jr(t,s.y,r.y,o.y),Jr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(t0(a,l.x,c.x,h.x,d.x),t0(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},$a=Object.freeze({__proto__:null,ArcCurve:Za,CatmullRomCurve3:De,CubicBezierCurve:uo,CubicBezierCurve3:Ja,EllipseCurve:lr,LineCurve:fo,LineCurve3:Ka,QuadraticBezierCurve:po,QuadraticBezierCurve3:$i,SplineCurve:mo}),Qa=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $a[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new $a[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},go=class extends Qa{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fo(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new po(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new uo(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new lr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},un=class extends go{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new go().fromJSON(s))}return this}};function pp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=j0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=vp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return xo(r,o,e,a,l,c,0),o}function j0(i,t,e,n,s){let r;if(s===Pp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=e0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=e0(o/n|0,i[o],i[o+1],r);return r&&cr(r,r.next)&&(vo(r),r=r.next),r}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cr(e,e.next)||ke(e.prev,e,e.next)===0)){if(vo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Tp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?gp(i,n,s,r):mp(i)){t.push(l.i,i.i,c.i),vo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=xp(Ms(i),t),xo(i,t,e,n,s,r,2)):o===2&&_p(i,t,e,n,s,r):xo(Ms(i),t,e,n,s,r,1);break}}}function mp(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Zr(s,a,r,l,o,c,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),_=Math.max(a,l,c),m=Math.max(h,d,u),x=ah(f,p,t,e,n),w=ah(_,m,t,e,n),E=i.prevZ,C=i.nextZ;for(;E&&E.z>=x&&C&&C.z<=w;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Zr(a,h,l,d,c,u,E.x,E.y)&&ke(E.prev,E,E.next)>=0||(E=E.prevZ,C.x>=f&&C.x<=_&&C.y>=p&&C.y<=m&&C!==s&&C!==o&&Zr(a,h,l,d,c,u,C.x,C.y)&&ke(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;E&&E.z>=x;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Zr(a,h,l,d,c,u,E.x,E.y)&&ke(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;C&&C.z<=w;){if(C.x>=f&&C.x<=_&&C.y>=p&&C.y<=m&&C!==s&&C!==o&&Zr(a,h,l,d,c,u,C.x,C.y)&&ke(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function xp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!cr(n,s)&&ef(n,e,e.next,s)&&_o(n,s)&&_o(s,n)&&(t.push(n.i,e.i,s.i),vo(e),vo(e.next),e=i=s),e=e.next}while(e!==i);return Ms(e)}function _p(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ep(o,a)){let l=nf(o,a);o=Ms(o,o.next),l=Ms(l,l.next),xo(o,t,e,n,s,r,0),xo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function vp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=j0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ap(c))}s.sort(yp);for(let r=0;r<s.length;r++)e=Mp(s[r],e);return e}function yp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Mp(i,t){let e=Sp(i,t);if(!e)return t;let n=nf(e,i);return Ms(n,n.next),Ms(e,e.next)}function Sp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(cr(i,e))return e;do{if(cr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&tf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);_o(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&bp(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function bp(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function Tp(i,t,e,n){let s=i;do s.z===0&&(s.z=ah(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wp(s)}function wp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ah(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ap(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function tf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Zr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&tf(i,t,e,n,s,r,o,a)}function Ep(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cp(i,t)&&(_o(i,t)&&_o(t,i)&&Rp(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||cr(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cr(i,t){return i.x===t.x&&i.y===t.y}function ef(i,t,e,n){let s=Ea(ke(i,t,e)),r=Ea(ke(i,t,n)),o=Ea(ke(e,n,i)),a=Ea(ke(e,n,t));return!!(s!==r&&o!==a||s===0&&Aa(i,e,t)||r===0&&Aa(i,n,t)||o===0&&Aa(e,i,n)||a===0&&Aa(e,t,n))}function Aa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ea(i){return i>0?1:i<0?-1:0}function Cp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ef(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _o(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function Rp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function nf(i,t){let e=lh(i.i,i.x,i.y),n=lh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function e0(i,t,e,n){let s=lh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ch=class{static triangulate(t,e,n=2){return pp(t,e,n)}},gi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];n0(t),i0(n,t);let o=t.length;e.forEach(n0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,i0(n,e[l]);let a=ch.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function n0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function i0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gn=class i extends _e{constructor(t=new un([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ht(s,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Ip,E,C=!1,M,S,g,A;if(x){E=x.getSpacedPoints(h),C=!0,u=!1;let b=x.isCatmullRomCurve3?x.closed:!1;M=x.computeFrenetFrames(h,b),S=new Z,g=new Z,A=new Z}u||(m=0,f=0,p=0,_=0);let H=a.extractPoints(c),F=H.shape,J=H.holes;!gi.isClockWise(F)&&(F=F.reverse());for(let b=0,T=J.length;b<T;b++){let V=J[b];gi.isClockWise(V)&&(J[b]=V.reverse())}function Y(b){let V=10000000000000001e-36,j=b[0];for(let K=1;K<=b.length;K++){let lt=K%b.length,ft=b[lt],yt=ft.x-j.x,vt=ft.y-j.y,Vt=yt*yt+vt*vt,it=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(j.x),Math.abs(j.y)),Ie=V*it*it;if(Vt<=Ie){b.splice(lt,1),K--;continue}j=ft}}Y(F),J.forEach(Y);let tt=J.length,rt=F;for(let b=0;b<tt;b++){let T=J[b];F=F.concat(T)}function nt(b,T,V){return T||Kt("ExtrudeGeometry: vec does not exist"),b.clone().addScaledVector(T,V)}let st=F.length;function at(b,T,V){let j,K,lt,ft=b.x-T.x,yt=b.y-T.y,vt=V.x-b.x,Vt=V.y-b.y,it=ft*ft+yt*yt,Ie=ft*Vt-yt*vt;if(Math.abs(Ie)>Number.EPSILON){let oe=Math.sqrt(it),Me=Math.sqrt(vt*vt+Vt*Vt),At=T.x-yt/oe,qe=T.y+ft/oe,$t=V.x-Vt/Me,ne=V.y+vt/Me,X=(($t-At)*Vt-(ne-qe)*vt)/(ft*Vt-yt*vt);j=At+ft*X-b.x,K=qe+yt*X-b.y;let D=j*j+K*K;if(D<=2)return new xt(j,K);lt=Math.sqrt(D/2)}else{let oe=!1;ft>Number.EPSILON?vt>Number.EPSILON&&(oe=!0):ft<-Number.EPSILON?vt<-Number.EPSILON&&(oe=!0):Math.sign(yt)===Math.sign(Vt)&&(oe=!0),oe?(j=-yt,K=ft,lt=Math.sqrt(it)):(j=ft,K=yt,lt=Math.sqrt(it/2))}return new xt(j/lt,K/lt)}let W=[];for(let b=0,T=rt.length,V=T-1,j=b+1;b<T;b++,V++,j++)V===T&&(V=0),j===T&&(j=0),W[b]=at(rt[b],rt[V],rt[j]);let q=[],O,k=W.concat();for(let b=0,T=tt;b<T;b++){let V=J[b];O=[];for(let j=0,K=V.length,lt=K-1,ft=j+1;j<K;j++,lt++,ft++)lt===K&&(lt=0),ft===K&&(ft=0),O[j]=at(V[j],V[lt],V[ft]);q.push(O),k=k.concat(O)}let $;if(m===0)$=gi.triangulateShape(rt,J);else{let b=[],T=[];for(let V=0;V<m;V++){let j=V/m,K=f*Math.cos(j*Math.PI/2),lt=p*Math.sin(j*Math.PI/2)+_;for(let ft=0,yt=rt.length;ft<yt;ft++){let vt=nt(rt[ft],W[ft],lt);U(vt.x,vt.y,-K),j===0&&b.push(vt)}for(let ft=0,yt=tt;ft<yt;ft++){let vt=J[ft];O=q[ft];let Vt=[];for(let it=0,Ie=vt.length;it<Ie;it++){let oe=nt(vt[it],O[it],lt);U(oe.x,oe.y,-K),j===0&&Vt.push(oe)}j===0&&T.push(Vt)}}$=gi.triangulateShape(b,T)}let z=$.length,G=p+_;for(let b=0;b<st;b++){let T=u?nt(F[b],k[b],G):F[b];C?(g.copy(M.normals[0]).multiplyScalar(T.x),S.copy(M.binormals[0]).multiplyScalar(T.y),A.copy(E[0]).add(g).add(S),U(A.x,A.y,A.z)):U(T.x,T.y,0)}for(let b=1;b<=h;b++)for(let T=0;T<st;T++){let V=u?nt(F[T],k[T],G):F[T];C?(g.copy(M.normals[b]).multiplyScalar(V.x),S.copy(M.binormals[b]).multiplyScalar(V.y),A.copy(E[b]).add(g).add(S),U(A.x,A.y,A.z)):U(V.x,V.y,d/h*b)}for(let b=m-1;b>=0;b--){let T=b/m,V=f*Math.cos(T*Math.PI/2),j=p*Math.sin(T*Math.PI/2)+_;for(let K=0,lt=rt.length;K<lt;K++){let ft=nt(rt[K],W[K],j);U(ft.x,ft.y,d+V)}for(let K=0,lt=J.length;K<lt;K++){let ft=J[K];O=q[K];for(let yt=0,vt=ft.length;yt<vt;yt++){let Vt=nt(ft[yt],O[yt],j);C?U(Vt.x,Vt.y+E[h-1].y,E[h-1].x+V):U(Vt.x,Vt.y,d+V)}}}v(),I();function v(){let b=s.length/3;if(u){let T=0,V=st*T;for(let j=0;j<z;j++){let K=$[j];N(K[2]+V,K[1]+V,K[0]+V)}T=h+m*2,V=st*T;for(let j=0;j<z;j++){let K=$[j];N(K[0]+V,K[1]+V,K[2]+V)}}else{for(let T=0;T<z;T++){let V=$[T];N(V[2],V[1],V[0])}for(let T=0;T<z;T++){let V=$[T];N(V[0]+st*h,V[1]+st*h,V[2]+st*h)}}n.addGroup(b,s.length/3-b,0)}function I(){let b=s.length/3,T=0;P(rt,T),T+=rt.length;for(let V=0,j=J.length;V<j;V++){let K=J[V];P(K,T),T+=K.length}n.addGroup(b,s.length/3-b,1)}function P(b,T){let V=b.length;for(;--V>=0;){let j=V,K=V-1;K<0&&(K=b.length-1);for(let lt=0,ft=h+m*2;lt<ft;lt++){let yt=st*lt,vt=st*(lt+1),Vt=T+j+yt,it=T+K+yt,Ie=T+K+vt,oe=T+j+vt;L(Vt,it,Ie,oe)}}}function U(b,T,V){l.push(b),l.push(T),l.push(V)}function N(b,T,V){y(b),y(T),y(V);let j=s.length/3,K=w.generateTopUV(n,s,j-3,j-2,j-1);R(K[0]),R(K[1]),R(K[2])}function L(b,T,V,j){y(b),y(T),y(j),y(T),y(V),y(j);let K=s.length/3,lt=w.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);R(lt[0]),R(lt[1]),R(lt[3]),R(lt[1]),R(lt[2]),R(lt[3])}function y(b){s.push(l[b*3+0]),s.push(l[b*3+1]),s.push(l[b*3+2])}function R(b){r.push(b.x),r.push(b.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $a[s.type]().fromJSON(s)),new i(n,t.options)}},Ip={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new xt(o,1-l),new xt(c,1-d),new xt(u,1-p),new xt(_,1-x)]:[new xt(a,1-l),new xt(h,1-d),new xt(f,1-p),new xt(m,1-x)]}};function Lp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ln=class i extends _e{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new Z,u=new xt,f=new Z,p=new Z,_=new Z,m=0,x=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,x=t[w+1].y-t[w].y,f.x=x*1,f.y=-m,f.z=x*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,x=t[w+1].y-t[w].y,f.x=x*1,f.y=-m,f.z=x*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let w=0;w<=e;w++){let E=n+w*h*s,C=Math.sin(E),M=Math.cos(E);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*C,d.y=t[S].y,d.z=t[S].x*M,o.push(d.x,d.y,d.z),u.x=w/e,u.y=S/(t.length-1),a.push(u.x,u.y);let g=l[3*S+0]*C,A=l[3*S+1],H=l[3*S+0]*M;c.push(g,A,H)}}for(let w=0;w<e;w++)for(let E=0;E<t.length-1;E++){let C=E+w*t.length,M=C,S=C+t.length,g=C+t.length+1,A=C+1;r.push(M,S,A),r.push(g,A,S)}this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("uv",new Ht(a,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ce=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],_=[],m=[];for(let x=0;x<h;x++){let w=x*u-o;for(let E=0;E<c;E++){let C=E*d-r;p.push(C,-w,0),_.push(0,0,1),m.push(E/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let w=0;w<a;w++){let E=w+c*x,C=w+c*(x+1),M=w+1+c*(x+1),S=w+1+c*x;f.push(E,C,S),f.push(C,M,S)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hr=class i extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new Z,p=new xt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let x=r+m/n*o;f.x=d*Math.cos(x),f.y=d*Math.sin(x),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<s;_++){let m=_*(n+1);for(let x=0;x<n;x++){let w=x+m,E=w,C=w+n+1,M=w+n+2,S=w+1;a.push(E,C,S),a.push(C,M,S)}}this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ss=class i extends _e{constructor(t=new un([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ht(s,3)),this.setAttribute("normal",new Ht(r,3)),this.setAttribute("uv",new Ht(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;gi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,x=p.length;m<x;m++){let w=p[m];gi.isClockWise(w)===!0&&(p[m]=w.reverse())}let _=gi.triangulateShape(f,p);for(let m=0,x=p.length;m<x;m++){let w=p[m];f=f.concat(w)}for(let m=0,x=f.length;m<x;m++){let w=f[m];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let m=0,x=_.length;m<x;m++){let w=_[m],E=w[0]+d,C=w[1]+d,M=w[2]+d;n.push(E,C,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Np(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Np(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ee=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new Z,u=new Z,f=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let w=[],E=x/n,C=o+E*a,M=t*Math.cos(C),S=Math.sqrt(t*t-M*M),g=0;x===0&&o===0?g=.5/e:x===n&&l===Math.PI&&(g=-.5/e);for(let A=0;A<=e;A++){let H=A/e,F=s+H*r;d.x=-S*Math.cos(F),d.y=M,d.z=S*Math.sin(F),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(H+g,1-E),w.push(c++)}h.push(w)}for(let x=0;x<n;x++)for(let w=0;w<e;w++){let E=h[x][w+1],C=h[x][w],M=h[x+1][w],S=h[x+1][w+1];(x!==0||o>0)&&f.push(E,C,S),(x!==n-1||l<Math.PI)&&f.push(C,M,S)}this.setIndex(f),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(_,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var me=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new Z,f=new Z,p=new Z;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let x=0;x<=s;x++){let w=x/s*r;f.x=(t+e*Math.cos(m))*Math.cos(w),f.y=(t+e*Math.cos(m))*Math.sin(w),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(w),u.y=t*Math.sin(w),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(x/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,w=(s+1)*(_-1)+m-1,E=(s+1)*(_-1)+m,C=(s+1)*_+m;l.push(x,w,C),l.push(w,E,C)}this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var We=class i extends _e{constructor(t=new $i(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Z,l=new Z,c=new xt,h=new Z,d=[],u=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(f,2));function _(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),w(),x()}function m(E){h=t.getPointAt(E/e,h);let C=o.normals[E],M=o.binormals[E];for(let S=0;S<=s;S++){let g=S/s*Math.PI*2,A=Math.sin(g),H=-Math.cos(g);l.x=H*C.x+A*M.x,l.y=H*C.y+A*M.y,l.z=H*C.z+A*M.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function x(){for(let E=1;E<=e;E++)for(let C=1;C<=s;C++){let M=(s+1)*(E-1)+(C-1),S=(s+1)*E+(C-1),g=(s+1)*E+C,A=(s+1)*(E-1)+C;p.push(M,S,A),p.push(S,g,A)}}function w(){for(let E=0;E<=e;E++)for(let C=0;C<=s;C++)c.x=E/e,c.y=C/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new $a[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(s0(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(s0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function s0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var zi={clone:Rs,merge:Sn},Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ur=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ue=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tn=class extends Ue{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ja=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=O0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tl=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},el=class extends Qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sh,endingEnd:sh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rh:r=t,a=2*e-n;break;case oh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:o=t,l=2*n-e;break;case oh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,x=-u*m+2*u*_-u*p,w=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,E=(-1-f)*m+(1.5+f)*_+.5*p,C=f*m-f*_;for(let M=0;M!==a;++M)r[M]=x*o[h+M]+w*o[c+M]+E*o[l+M]+C*o[d+M];return r}},nl=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},il=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sl=class extends Qi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],x=f*u+p*2,w=d[x],E=d[x+1],C=t*u+p*2,M=h[C],S=h[C+1],g=Bp(n,e,w,M,s);r[p]=sf(g,_,E,S,m)}return r}};function sf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Op(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=sf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Op(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ca(t.settings)&&(n.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $r:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case ih:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return ih}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ca(this.settings)&&(r0(this.settings.inTangents,t),r0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ca(this.settings)&&(o0(this.settings.inTangents,t),o0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&zd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===La,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[u+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function r0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function o0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=ka;var ji=class extends Vn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=$r;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="color";var ol=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="number";var al=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},yo=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Vn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=$r;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rf=new cl,hl=class{constructor(t){this.manager=t!==void 0?t:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Mo=class extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nh=new pe,a0=new Z,l0=new Z,So=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;a0.setFromMatrixPosition(t.matrixWorld),e.position.copy(a0),l0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(l0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){nh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===js||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(nh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ra=new Z,Pa=new Ve,pi=new Z,bo=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ra,Pa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Pa,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ra,Pa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Pa,pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new Z,c0=new xt,h0=new xt,vn=class extends bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ha*2*Math.atan(Math.tan(Rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,c0,h0),e.subVectors(h0,c0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hh=class extends So{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},Ui=class extends fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},bs=class extends bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uh=class extends So{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=-90,Ks=1,dr=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Js,Ks,t,e);s.layers=this.layers,this.add(s);let r=new vn(Js,Ks,t,e);r.layers=this.layers,this.add(r);let o=new vn(Js,Ks,t,e);o.layers=this.layers,this.add(o);let a=new vn(Js,Ks,t,e);a.layers=this.layers,this.add(a);let l=new vn(Js,Ks,t,e);l.layers=this.layers,this.add(l);let c=new vn(Js,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ul=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},wo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=zp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function zp(){this._document.hidden===!1&&this.reset()}var Fh="\\[\\]\\.:\\/",Gp=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",Vp="[^"+Fh.replace("\\.","")+"]",kp=/((?:WC+[\/:])*)/.source.replace("WC",Oh),Hp=/(WCOD+)?/.source.replace("WCOD",Vp),Wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),Xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),qp=new RegExp("^"+kp+Hp+Wp+Xp+"$"),Yp=["material","materials","bones","map"],Ia=["__proto__","constructor","prototype"],fh=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gp,"")}static parseTrackName(t){let e=qp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ia.includes(n)||Ia.includes(e.objectIndex)||Ia.includes(s)||Ia.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=fh;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sv=new Float32Array(1);var u0=new pe,Ao=class{constructor(t,e,n=0,s=1/0){this.ray=new ro(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return u0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(u0),this}intersectObject(t,e=!0,n=[]){return dh(t,this,n,e),n.sort(f0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)dh(t[s],this,n,e);return n.sort(f0),n}};function f0(i,t){return i.distance-t.distance}function dh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)dh(r[o],t,e,!0)}}var ph=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Bh(i,t,e,n){let s=Zp(n);switch(e){case Eh:return i*t;case gl:return i*t/s.components*s.byteLength;case xl:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case _l:return i*t*2/s.components*s.byteLength;case Ch:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case vl:return i*t*4/s.components*s.byteLength;case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:case bl:return Math.max(i,16)*Math.max(t,8)/4;case yl:case Sl:return Math.max(i,8)*Math.max(t,8)/2;case Tl:case wl:case El:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Al:case zo:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Go:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zp(i){switch(i){case Nn:case bh:return{byteLength:1,components:1};case gr:case Th:case nn:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case oi:case dl:case Rn:return{byteLength:4,components:1};case wh:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ef(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tm(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let _=u[f],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qm=`#ifdef USE_ANISOTROPY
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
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
#endif`,Qm=`uniform sampler2D dfgLUT;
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
}`,jm=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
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
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform float backgroundBlurriness;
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,a1=`#if DEPTH_PACKING == 3200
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
}`,l1=`#define DISTANCE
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
}`,c1=`#define DISTANCE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,x1=`#define LAMBERT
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
}`,_1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,M1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,b1=`#define PHONG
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
}`,T1=`#define STANDARD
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
}`,w1=`#define STANDARD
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
}`,A1=`#define TOON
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
}`,E1=`#define TOON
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
}`,C1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,N1=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:em,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:om,aomap_fragment:am,aomap_pars_fragment:lm,batching_pars_vertex:cm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:fm,bsdfs:dm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:vm,color_fragment:ym,color_pars_fragment:Mm,color_pars_vertex:Sm,color_vertex:bm,common:Tm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Am,displacementmap_vertex:Em,emissivemap_fragment:Cm,emissivemap_pars_fragment:Rm,colorspace_fragment:Pm,colorspace_pars_fragment:Im,envmap_fragment:Lm,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Dm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:qm,envmap_vertex:Fm,fog_vertex:Om,fog_pars_vertex:Bm,fog_fragment:zm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Vm,lightmap_pars_fragment:km,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:Ym,lights_toon_pars_fragment:Zm,lights_phong_fragment:Jm,lights_phong_pars_fragment:Km,lights_physical_fragment:$m,lights_physical_pars_fragment:Qm,lights_fragment_begin:jm,lights_fragment_maps:tg,lights_fragment_end:eg,lightprobes_pars_fragment:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:og,map_fragment:ag,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:_g,normal_fragment_maps:vg,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:Sg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Eg,opaque_fragment:Cg,packing:Rg,premultiplied_alpha_fragment:Pg,project_vertex:Ig,dithering_fragment:Lg,dithering_pars_fragment:Ng,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:Gg,skinning_pars_vertex:Vg,skinning_vertex:kg,skinnormal_vertex:Hg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:Zg,transmission_pars_fragment:Jg,uv_pars_fragment:Kg,uv_pars_vertex:$g,uv_vertex:Qg,worldpos_vertex:jg,background_vert:t1,background_frag:e1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:o1,depth_frag:a1,distance_vert:l1,distance_frag:c1,equirect_vert:h1,equirect_frag:u1,linedashed_vert:f1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:_1,meshmatcap_frag:v1,meshnormal_vert:y1,meshnormal_frag:M1,meshphong_vert:S1,meshphong_frag:b1,meshphysical_vert:T1,meshphysical_frag:w1,meshtoon_vert:A1,meshtoon_frag:E1,points_vert:C1,points_frag:R1,shadow_vert:P1,shadow_frag:I1,sprite_vert:L1,sprite_frag:N1},Ho=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ze(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Fi});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===Es&&(e.minFilter=En),new dr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ec=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new ie(new Ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=af(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=of(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(i,t,e){return new Ho(i,{minFilter:Es,generateMipmaps:t,type:nn,colorSpace:Qr,depthBuffer:e})}function vr(i,t,e){return new je({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:fn,blending:Fi,depthTest:!1,depthWrite:!1})}function of(i){return vr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function af(i){return vr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var D1=256,lf=256,U1=512,Vh=class{constructor(t){this._cubeMapGenerator=new ec(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max($l(6/r),16),D1),a=Math.min(2*o,lf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=nc(o,!1,!1),n.texture.minFilter=En);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=F1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($l(s),lf),U1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function F1(){return vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},bi={basic:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Sn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Sn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Sn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Sn([Ut.points,Ut.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Sn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Sn([Ut.common,Ut.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Sn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Sn([Ut.sprite,Ut.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Sn([Ut.common,Ut.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Sn([Ut.lights,Ut.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};bi.physical={uniforms:Sn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var jl={r:0,b:0,g:0},O1=new pe,Cf=new se;Cf.set(-1,0,0,0,1,0,0,0,1);function B1(i,t,e,n,s,r){let o=new Yt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function _(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let g=S.mapping;(g===Bi||g===es||g===No||g===Do)&&M.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(M):S=t.get(S)}return S}function m(M){let S=M.background,g=f.get(M);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(M,g));let A=M.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==A){let H=S.image;if(!(H&&(S.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;p===null&&(p=new Vh(i)),g.renderTarget=p.fromTexture(S,A,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=A}return g.renderTarget.texture}function x(M){let S=!1,g=_(M);g===null?E(o,a):g&&g.isColor&&(E(g,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(M,S){let g=_(S);g&&g.isCubeTexture?(c===void 0&&(c=new ie(new Ze(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Rs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,H,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cf),c.material.toneMapped=de.getTransfer(g.colorSpace)!==Ae,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ie(new Ce(2,2),new je({name:"BackgroundMaterial",uniforms:Rs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=de.getTransfer(g.colorSpace)!==Ae,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function E(M,S){M.getRGB(jl,Uh(i)),e.buffers.color.setClear(jl.r,jl.g,jl.b,S,r)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),a=S,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,E(o,a)},render:x,addToRenderList:w,dispose:C}}function z1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(J,Q,Y,tt,rt){let nt=!1,st=d(J,tt,Y,Q);r!==st&&(r=st,c(r.object)),nt=f(J,tt,Y,rt),nt&&p(J,tt,Y,rt),rt!==null&&t.update(rt,i.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,C(J,Q,Y,tt),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function l(){return i.createVertexArray()}function c(J){return i.bindVertexArray(J)}function h(J){return i.deleteVertexArray(J)}function d(J,Q,Y,tt){let rt=tt.wireframe===!0,nt=n[Q.id];nt===void 0&&(nt={},n[Q.id]=nt);let st=J.isInstancedMesh===!0?J.id:0,at=nt[st];at===void 0&&(at={},nt[st]=at);let W=at[Y.id];W===void 0&&(W={},at[Y.id]=W);let q=W[rt];return q===void 0&&(q=u(l()),W[rt]=q),q}function u(J){let Q=[],Y=[],tt=[];for(let rt=0;rt<e;rt++)Q[rt]=0,Y[rt]=0,tt[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:Y,attributeDivisors:tt,object:J,attributes:{},index:null}}function f(J,Q,Y,tt){let rt=r.attributes,nt=Q.attributes,st=0,at=Y.getAttributes();for(let W in at)if(at[W].location>=0){let O=rt[W],k=nt[W];if(k===void 0&&(W==="instanceMatrix"&&J.instanceMatrix&&(k=J.instanceMatrix),W==="instanceColor"&&J.instanceColor&&(k=J.instanceColor)),O===void 0||O.attribute!==k||k&&O.data!==k.data)return!0;st++}return r.attributesNum!==st||r.index!==tt}function p(J,Q,Y,tt){let rt={},nt=Q.attributes,st=0,at=Y.getAttributes();for(let W in at)if(at[W].location>=0){let O=nt[W];O===void 0&&(W==="instanceMatrix"&&J.instanceMatrix&&(O=J.instanceMatrix),W==="instanceColor"&&J.instanceColor&&(O=J.instanceColor));let k={};k.attribute=O,O&&O.data&&(k.data=O.data),rt[W]=k,st++}r.attributes=rt,r.attributesNum=st,r.index=tt}function _(){let J=r.newAttributes;for(let Q=0,Y=J.length;Q<Y;Q++)J[Q]=0}function m(J){x(J,0)}function x(J,Q){let Y=r.newAttributes,tt=r.enabledAttributes,rt=r.attributeDivisors;Y[J]=1,tt[J]===0&&(i.enableVertexAttribArray(J),tt[J]=1),rt[J]!==Q&&(i.vertexAttribDivisor(J,Q),rt[J]=Q)}function w(){let J=r.newAttributes,Q=r.enabledAttributes;for(let Y=0,tt=Q.length;Y<tt;Y++)Q[Y]!==J[Y]&&(i.disableVertexAttribArray(Y),Q[Y]=0)}function E(J,Q,Y,tt,rt,nt,st){st===!0?i.vertexAttribIPointer(J,Q,Y,rt,nt):i.vertexAttribPointer(J,Q,Y,tt,rt,nt)}function C(J,Q,Y,tt){_();let rt=tt.attributes,nt=Y.getAttributes(),st=Q.defaultAttributeValues;for(let at in nt){let W=nt[at];if(W.location>=0){let q=rt[at];if(q===void 0&&(at==="instanceMatrix"&&J.instanceMatrix&&(q=J.instanceMatrix),at==="instanceColor"&&J.instanceColor&&(q=J.instanceColor)),q!==void 0){let O=q.normalized,k=q.itemSize,$=t.get(q);if($===void 0)continue;let z=$.buffer,G=$.type,v=$.bytesPerElement,I=G===i.INT||G===i.UNSIGNED_INT||q.gpuType===dl;if(q.isInterleavedBufferAttribute){let P=q.data,U=P.isInterleavedBuffer===!0?P.stride:P.itemSize,N=q.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let L=0;L<W.locationSize;L++)x(W.location+L,P.meshPerAttribute);J.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let L=0;L<W.locationSize;L++)m(W.location+L);i.bindBuffer(i.ARRAY_BUFFER,z);for(let L=0;L<W.locationSize;L++)E(W.location+L,k/W.locationSize,G,O,U*v,(N+k/W.locationSize*L)*v,I)}else{if(q.isInstancedBufferAttribute){for(let P=0;P<W.locationSize;P++)x(W.location+P,q.meshPerAttribute);J.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let P=0;P<W.locationSize;P++)m(W.location+P);i.bindBuffer(i.ARRAY_BUFFER,z);for(let P=0;P<W.locationSize;P++)E(W.location+P,k/W.locationSize,G,O,k*v,k/W.locationSize*P*v,I)}}else if(st!==void 0){let O=st[at];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(W.location,O);break;case 3:i.vertexAttrib3fv(W.location,O);break;case 4:i.vertexAttrib4fv(W.location,O);break;default:i.vertexAttrib1fv(W.location,O)}}}}w()}function M(){H();for(let J in n){let Q=n[J];for(let Y in Q){let tt=Q[Y];for(let rt in tt){let nt=tt[rt];for(let st in nt)h(nt[st].object),delete nt[st];delete tt[rt]}}delete n[J]}}function S(J){if(n[J.id]===void 0)return;let Q=n[J.id];for(let Y in Q){let tt=Q[Y];for(let rt in tt){let nt=tt[rt];for(let st in nt)h(nt[st].object),delete nt[st];delete tt[rt]}}delete n[J.id]}function g(J){for(let Q in n){let Y=n[Q];for(let tt in Y){let rt=Y[tt];if(rt[J.id]===void 0)continue;let nt=rt[J.id];for(let st in nt)h(nt[st].object),delete nt[st];delete rt[J.id]}}}function A(J){for(let Q in n){let Y=n[Q],tt=J.isInstancedMesh===!0?J.id:0,rt=Y[tt];if(rt!==void 0){for(let nt in rt){let st=rt[nt];for(let at in st)h(st[at].object),delete st[at];delete rt[nt]}delete Y[tt],Object.keys(Y).length===0&&delete n[Q]}}}function H(){F(),o=!0,r!==s&&(r=s,c(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:F,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:A,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function G1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function V1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==ai&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let A=g===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Nn&&g!==Rn&&!A&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:C,maxSamples:M,samples:S}}function k1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new si,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,E=w*4,C=x.clippingState||null;l.value=C,C=h(p,u,E,f);for(let M=0;M!==E;++M)C[M]=e[M];x.clippingState=C,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=f+_*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<x)&&(m=new Float32Array(x));for(let E=0,C=f;E!==_;++E,C+=4)o.copy(d[E]).applyMatrix4(w,a),o.normal.toArray(m,C),m[C+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var cf=256,H1=3,W1=20,Rf=256,Pf=16,X1=3,q1=new Z,Y1=new Yt,_r=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ec(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=q1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Y1));let m=new dr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cf,$l(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===es?this._setSize(t.image.length===0?cf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nc(t,!1,!1),n=Math.log2(t)-H1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Z1(),this._integrationMaterial=J1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Pf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-X1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Rf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=K1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Z1(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rf}u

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
	`)}function J1(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pf}},`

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
	`)}function K1(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W1}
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
	`)}function $1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===No||f===Do)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Ho(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===No||f===Do,_=f===Bi||f===es;if(p||_){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new _r(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return p&&w&&w.height>0||_&&w&&l(w)?(n===null&&(n=new _r(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===No?u.mapping=Bi:f===Do&&(u.mapping=es),u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Q1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qn("WebGLRenderer: "+n+" extension not supported."),s}}}function j1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let w=_!==null?_.count:m.count-1,E=m.count>=65535?ys:vs,C=new E(Math.ceil(w/3)*6,1),M=C.array;if(_!==null){let g=_.array;x=_.version;for(let A=0,H=0;A<w;A+=3){let F=g[A+0],J=g[A+1],Q=g[A+2];M[H++]=F,M[H++]=J,M[H++]=J,M[H++]=Q,M[H++]=Q,M[H++]=F}}else{x=m.version;for(let g=0,A=0;g<w;g+=3){let H=g+0,F=g+1,J=g+2;M[A++]=H,M[A++]=F,M[A++]=F,M[A++]=J,M[A++]=J,M[A++]=H}}C.version=x;let S=r.get(p);S&&t.remove(S),r.set(p,C)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function tx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ex(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nx(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let H=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let C=a.attributes.position.count*E,M=1;C>t.maxTextureSize&&(M=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let S=new Float32Array(C*M*4*d),g=new no(S,C,M,d);g.type=Rn,g.needsUpdate=!0;let A=E*4;for(let F=0;F<d;F++){let J=m[F],Q=x[F],Y=w[F],tt=C*M*4*F;for(let rt=0;rt<J.count;rt++){let nt=rt*A;f===!0&&(s.fromBufferAttribute(J,rt),S[tt+nt+0]=s.x,S[tt+nt+1]=s.y,S[tt+nt+2]=s.z,S[tt+nt+3]=0),p===!0&&(s.fromBufferAttribute(Q,rt),S[tt+nt+4]=s.x,S[tt+nt+5]=s.y,S[tt+nt+6]=s.z,S[tt+nt+7]=0),_===!0&&(s.fromBufferAttribute(Y,rt),S[tt+nt+8]=s.x,S[tt+nt+9]=s.y,S[tt+nt+10]=s.z,S[tt+nt+11]=Y.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new xt(C,M)},n.set(a,u),a.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ix(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var sx={[Eo]:"LINEAR_TONE_MAPPING",[Co]:"REINHARD_TONE_MAPPING",[Ro]:"CINEON_TONE_MAPPING",[As]:"ACES_FILMIC_TONE_MAPPING",[Io]:"AGX_TONE_MAPPING",[Lo]:"NEUTRAL_TONE_MAPPING",[Po]:"CUSTOM_TONE_MAPPING"};function rx(i,t,e,n,s,r){let o=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new _e;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let d=new ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ie(h,d),f=new bs(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,w=null,E=[],C=!1,M=performance.now();this.setSize=function(S,g){o.setSize(S,g),a!==null&&a.setSize(S,g),l!==null&&l.setSize(S,g);for(let A=0;A<E.length;A++){let H=E[A];H.setSize&&H.setSize(S,g)}},this.setEffects=function(S){E=S,C=E.length>0&&E[0].isRenderPass===!0;let g=o.width,A=o.height;E.length>0&&a===null&&(a=new Je(g,A,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(g,A,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&E.some(F=>F.needsDepthTexture===!0);H!==(o.depthTexture!==null)&&(H===!0&&c===null&&(c=new Di(g,A),r===!0&&(c.format=Mi,c.type=Cs)),o.dispose(),o.depthTexture=H?c:null,o.resolveDepthBuffer=H,o.storeMultisampledDepthBuffer=H);for(let F=0;F<E.length;F++){let J=E[F];J.setSize&&J.setSize(g,A),H&&J.needsDepthTexture===!0&&J.setDepthTexture&&J.setDepthTexture(c)}},this.begin=function(S,g){if(m||S.toneMapping===yi&&E.length===0)return!1;if(w=g,g!==null){let A=g.width,H=g.height;(o.width!==A||o.height!==H)&&this.setSize(A,H)}return C===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=yi,!0},this.hasRenderPass=function(){return C},this.end=function(S){S.toneMapping=x,m=!0;let g=performance.now(),A=(g-M)/1e3;M=g;let H=o,F=a;for(let J=0;J<E.length;J++){let Q=E[J];Q.enabled!==!1&&(Q.render(S,F,H,A),Q.needsSwap!==!1&&(H=F,F=F===a?l:a))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,d.defines={},de.getTransfer(p)===Ae&&(d.defines.SRGB_TRANSFER="");let J=sx[_];J&&(d.defines[J]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=H.texture,S.setRenderTarget(w),S.render(u,f),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var If=new Cn,Lf=new Di(1,1),Nf=new co(1),Df=new no,Uf=new qa,Ff=new lo,hf=[],uf=[],ff=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hf[s];if(r===void 0&&(r=new Float32Array(s),hf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sc(i,t){let e=uf[t];e===void 0&&(e=new Int32Array(t),uf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;pf.set(n),i.uniformMatrix2fv(this.addr,!1,pf),rn(e,n)}}function ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;df.set(n),i.uniformMatrix3fv(this.addr,!1,df),rn(e,n)}}function fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;ff.set(n),i.uniformMatrix4fv(this.addr,!1,ff),rn(e,n)}}function dx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function rc(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rc(Lf):r=If,e.setTexture2D(t||r,s)}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Uf,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rc(Nf):r=Ff,e.setTextureCube(t||r,s)}function Tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Df,s)}function wx(i){switch(i){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Tx}}function Ax(i,t){i.uniform1fv(this.addr,t)}function Ex(i,t){let e=yr(t,this.size,2);i.uniform2fv(this.addr,e)}function Cx(i,t){let e=yr(t,this.size,3);i.uniform3fv(this.addr,e)}function Rx(i,t){let e=yr(t,this.size,4);i.uniform4fv(this.addr,e)}function Px(i,t){let e=yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ix(i,t){let e=yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lx(i,t){let e=yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nx(i,t){i.uniform1iv(this.addr,t)}function Dx(i,t){i.uniform2iv(this.addr,t)}function Ux(i,t){i.uniform3iv(this.addr,t)}function Fx(i,t){i.uniform4iv(this.addr,t)}function Ox(i,t){i.uniform1uiv(this.addr,t)}function Bx(i,t){i.uniform2uiv(this.addr,t)}function zx(i,t){i.uniform3uiv(this.addr,t)}function Gx(i,t){i.uniform4uiv(this.addr,t)}function Vx(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=rc(Lf):o=If;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function kx(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Uf,r[o])}function Hx(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=rc(Nf):o=Ff;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Wx(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Df,r[o])}function Xx(i){switch(i){case 5126:return Ax;case 35664:return Ex;case 35665:return Cx;case 35666:return Rx;case 35674:return Px;case 35675:return Ix;case 35676:return Lx;case 5124:case 35670:return Nx;case 35667:case 35671:return Dx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}var kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wx(e.type)}},Hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xx(e.type)}},Wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},zh=/(\w+)(\])?(\[|\.)?/g;function mf(i,t){i.seq.push(t),i.map[t.id]=t}function qx(i,t,e){let n=i.name,s=n.length;for(zh.lastIndex=0;;){let r=zh.exec(n),o=zh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mf(e,c===void 0?new kh(a,i,t):new Hh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Wh(a),mf(e,d)),e=d}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);qx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function gf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yx=37297,Zx=0;function Jx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var xf=new se;function Kx(i){de._getMatrix(xf,de.workingColorSpace,i);let t=`mat3( ${xf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case jr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _f(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jx(i.getShaderSource(t),a)}else return r}function $x(i,t){let e=Kx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qx={[Eo]:"Linear",[Co]:"Reinhard",[Ro]:"Cineon",[As]:"ACESFilmic",[Io]:"AgX",[Lo]:"Neutral",[Po]:"Custom"};function jx(i,t){let e=Qx[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tc=new Z;function t_(){de.getLuminanceCoefficients(tc);let i=tc.x.toFixed(4),t=tc.y.toFixed(4),e=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function n_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ko(i){return i!==""}function vf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(s_,r_)}function r_(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xh(e)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mf(i){return i.replace(o_,a_)}function a_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var l_={[Ts]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function c_(i){return l_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h_={[es]:"ENVMAP_MODE_REFRACTION"};function u_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":h_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f_={[yh]:"ENVMAP_BLENDING_MULTIPLY",[D0]:"ENVMAP_BLENDING_MIX",[U0]:"ENVMAP_BLENDING_ADD"};function d_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":f_[i.combine]||"ENVMAP_BLENDING_NONE"}function p_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=c_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=u_(e),d=d_(e),u=e_(e),f=n_(r),p=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ko).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ko).join(`
`),m.length>0&&(m+=`
`)):(_=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),m=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ue.tonemapping_pars_fragment:"",e.toneMapping!==yi?jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,$x("linearToOutputTexel",e.outputColorSpace),t_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ko).join(`
`)),o=Xh(o),o=vf(o,e),o=yf(o,e),a=Xh(a),a=vf(a,e),a=yf(a,e),o=Mf(o),a=Mf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=x+_+o,E=x+m+a,C=gf(s,s.VERTEX_SHADER,w),M=gf(s,s.FRAGMENT_SHADER,E);s.attachShader(p,C),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(F){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(p)||"",Q=s.getShaderInfoLog(C)||"",Y=s.getShaderInfoLog(M)||"",tt=J.trim(),rt=Q.trim(),nt=Y.trim(),st=!0,at=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,C,M);else{let W=_f(s,C,"vertex"),q=_f(s,M,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+tt+`
`+W+`
`+q)}else tt!==""?jt("WebGLProgram: Program Info Log:",tt):(rt===""||nt==="")&&(at=!1);at&&(F.diagnostics={runnable:st,programLog:tt,vertexShader:{log:rt,prefix:_},fragmentShader:{log:nt,prefix:m}})}s.deleteShader(C),s.deleteShader(M),g=new xr(s,p),A=i_(s,p)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let A;this.getAttributes=function(){return A===void 0&&S(this),A};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(p,Yx)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=C,this.fragmentShader=M,this}var m_=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yh(t),e.set(t,n)),n}},Yh=class{constructor(t){this.id=m_++,this.code=t,this.usedTimes=0}};function g_(i){return i===ns||i===zo||i===Go}function x_(i,t,e,n,s,r){let o=new nr,a=new qh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,A,H,F,J,Q){let Y=F.fog,tt=J.geometry,rt=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?F.environment:null,nt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,st=t.get(g.envMap||rt,nt),at=u[g.type],W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&jt("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let q=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,O=q!==void 0?q.length:0,k=0;tt.morphAttributes.position!==void 0&&(k=1),tt.morphAttributes.normal!==void 0&&(k=2),tt.morphAttributes.color!==void 0&&(k=3);let $,z,G,v;if(at){let Dt=bi[at];$=Dt.vertexShader,z=Dt.fragmentShader}else{$=g.vertexShader,z=g.fragmentShader;let Dt=a.getVertexShaderStage(g),ce=a.getFragmentShaderStage(g);a.update(g,Dt,ce),G=Dt.id,v=ce.id}let I=i.getRenderTarget(),P=i.state.buffers.depth.getReversed(),U=J.isInstancedMesh===!0,N=J.isBatchedMesh===!0,L=!!g.map,y=!!g.matcap,R=!!st,b=R&&st.isPMREMTexture===!0,T=!!g.aoMap,V=!!g.lightMap,j=!!g.bumpMap&&g.wireframe===!1,K=!!g.normalMap,lt=!!g.displacementMap,ft=!!g.emissiveMap,yt=!!g.metalnessMap,vt=!!g.roughnessMap,Vt=g.anisotropy>0,it=g.clearcoat>0,Ie=g.diffuseRoughness>0,oe=g.dispersion>0,Me=g.retroreflectivity>0,At=g.iridescence>0,qe=g.sheen>0,$t=g.transmission>0,ne=Vt&&!!g.anisotropyMap,X=it&&!!g.clearcoatMap,D=it&&!!g.clearcoatNormalMap,ct=it&&!!g.clearcoatRoughnessMap,Mt=Ie&&!!g.diffuseRoughnessMap,_t=At&&!!g.iridescenceMap,Et=At&&!!g.iridescenceThicknessMap,Rt=qe&&!!g.sheenColorMap,mt=qe&&!!g.sheenRoughnessMap,gt=!!g.specularMap,Ct=!!g.specularColorMap,Bt=!!g.specularIntensityMap,et=$t&&!!g.transmissionMap,pt=$t&&!!g.thicknessMap,St=!!g.gradientMap,wt=!!g.alphaMap,Lt=g.alphaTest>0,Nt=!!g.alphaHash,Qt=!!g.extensions,bt=yi;g.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=i.toneMapping);let ae=b?st.isCompressedCubeTexture?st.image[0].mipmaps:st.mipmaps:null,Xt={shaderID:at,shaderType:g.type,shaderName:g.name,vertexShader:$,fragmentShader:z,defines:g.defines,customVertexShaderID:G,customFragmentShaderID:v,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:N,batchingColor:N&&J._colorsTexture!==null,instancing:U,instancingColor:U&&J.instanceColor!==null,instancingMorph:U&&J.morphTexture!==null,outputColorSpace:I===null?i.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:L,matcap:y,envMap:R,envMapMode:R&&st.mapping,envMapPMREM:b,envMapMaxLod:b?ae.length-1:null,envMapSize:b?ae[0].width:null,aoMap:T,lightMap:V,bumpMap:j,normalMap:K,displacementMap:lt,emissiveMap:ft,normalMapObjectSpace:K&&g.normalMapType===B0,normalMapTangentSpace:K&&g.normalMapType===Kl,packedNormalMap:K&&g.normalMapType===Kl&&g_(g.normalMap.format),metalnessMap:yt,roughnessMap:vt,anisotropy:Vt,anisotropyMap:ne,clearcoat:it,clearcoatMap:X,clearcoatNormalMap:D,clearcoatRoughnessMap:ct,diffuseRoughness:Ie,diffuseRoughnessMap:Mt,dispersion:oe,retroreflection:Me,iridescence:At,iridescenceMap:_t,iridescenceThicknessMap:Et,sheen:qe,sheenColorMap:Rt,sheenRoughnessMap:mt,specularMap:gt,specularColorMap:Ct,specularIntensityMap:Bt,transmission:$t,transmissionMap:et,thicknessMap:pt,gradientMap:St,opaque:g.transparent===!1&&g.blending===mr&&g.alphaToCoverage===!1,alphaMap:wt,alphaTest:Lt,alphaHash:Nt,combine:g.combine,mapUv:L&&f(g.map.channel),aoMapUv:T&&f(g.aoMap.channel),lightMapUv:V&&f(g.lightMap.channel),bumpMapUv:j&&f(g.bumpMap.channel),normalMapUv:K&&f(g.normalMap.channel),displacementMapUv:lt&&f(g.displacementMap.channel),emissiveMapUv:ft&&f(g.emissiveMap.channel),metalnessMapUv:yt&&f(g.metalnessMap.channel),roughnessMapUv:vt&&f(g.roughnessMap.channel),anisotropyMapUv:ne&&f(g.anisotropyMap.channel),clearcoatMapUv:X&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:D&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:mt&&f(g.sheenRoughnessMap.channel),specularMapUv:gt&&f(g.specularMap.channel),specularColorMapUv:Ct&&f(g.specularColorMap.channel),specularIntensityMapUv:Bt&&f(g.specularIntensityMap.channel),transmissionMapUv:et&&f(g.transmissionMap.channel),thicknessMapUv:pt&&f(g.thicknessMap.channel),alphaMapUv:wt&&f(g.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(K||Vt),vertexNormals:!!tt.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!tt.attributes.uv&&(L||wt),fog:!!Y,useFog:g.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||tt.attributes.normal===void 0&&K===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:P,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:tt.attributes.position!==void 0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:k,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:Q.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:L&&g.map.isVideoTexture===!0&&de.getTransfer(g.map.colorSpace)===Ae,decodeVideoTextureEmissive:ft&&g.emissiveMap.isVideoTexture===!0&&de.getTransfer(g.emissiveMap.colorSpace)===Ae,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Se,flipSided:g.side===fn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Qt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&g.extensions.multiDraw===!0||N)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function _(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let H in g.defines)A.push(H),A.push(g.defines[H]);return g.isRawShaderMaterial===!1&&(m(A,g),x(A,g)),A.push(g.customProgramCacheKey),A.join()}function m(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapPMREM),g.push(A.envMapMaxLod),g.push(A.envMapSize),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.diffuseRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbeGrids),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function x(g,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function w(g){let A=u[g.type],H;if(A){let F=bi[A];H=zi.clone(F.uniforms)}else H=g.uniforms;return H}function E(g,A){let H=h.get(A);return H!==void 0?++H.usedTimes:(H=new p_(i,A,g,s),c.push(H),h.set(A,H)),H}function C(g){if(--g.usedTimes===0){let A=c.indexOf(g);c[A]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function M(g){a.remove(g)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:w,acquireProgram:E,releaseProgram:C,releaseShaderCache:M,programs:c,dispose:S}}function __(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,_,m,x){let w=i[t];return w===void 0?(w={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:x},i[t]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=p,w.materialVariant=o(u),w.groupOrder=_,w.renderOrder=u.renderOrder,w.z=m,w.group=x),t++,w}function l(u,f,p,_,m,x,w){w.reversedDepth===!0&&(m=-m);let E=a(u,f,p,_,m,x);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(u,f,p,_,m,x){let w=a(u,f,p,_,m,x);p.transmission>0?n.unshift(w):p.transparent===!0?s.unshift(w):e.unshift(w)}function h(u,f){e.length>1&&e.sort(u||v_),n.length>1&&n.sort(f||bf),s.length>1&&s.sort(f||bf)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function y_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Tf,i.set(n,[o])):s>=r.length?(o=new Tf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function M_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Yt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function S_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var b_=0;function T_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w_(i){let t=new M_,e=S_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new pe,o=new pe;function a(c){let h=0,d=0,u=0,f=0,p=0,_=0,m=0,x=0,w=0,E=0,C=0,M=0,S=0,g=0,A=0,H=0;c.sort(T_);for(let J=0,Q=c.length;J<Q;J++){let Y=c[J],tt=Y.color,rt=Y.intensity,nt=Y.distance,st=null;if(Y.shadow&&Y.shadow.map&&(Y.shadow.map.texture.format===ns?st=Y.shadow.map.texture:st=Y.shadow.map.depthTexture||Y.shadow.map.texture),Y.isAmbientLight)h+=tt.r*rt,d+=tt.g*rt,u+=tt.b*rt;else if(Y.isSunLight){let at=t.get(Y);if(at.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let W=Y.shadow,q=e.get(Y);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=st;let O=W.getViewportCount();for(let k=0;k<O;k++)n.sunShadowMatrix[_+k]=W.getMatrix(k),n.sunShadowCascade[_+k]=W._cascadeData[k];_+=O,p++}n.sun[f]=at,f++}else if(Y.isDirectionalLight){let at=t.get(Y);if(at.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){let W=Y.shadow,q=e.get(Y);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=st,n.directionalShadowMatrix[m]=Y.shadow.matrix,M++}n.directional[m]=at,m++}else if(Y.isSpotLight){let at=t.get(Y);at.position.setFromMatrixPosition(Y.matrixWorld),at.color.copy(tt).multiplyScalar(rt),at.distance=nt,at.coneCos=Math.cos(Y.angle),at.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),at.decay=Y.decay,n.spot[w]=at;let W=Y.shadow;if(Y.map&&(n.spotLightMap[A]=Y.map,A++,W.updateMatrices(Y),Y.castShadow&&H++),n.spotLightMatrix[w]=W.matrix,Y.castShadow){let q=e.get(Y);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.spotShadow[w]=q,n.spotShadowMap[w]=st,g++}w++}else if(Y.isRectAreaLight){let at=t.get(Y);at.color.copy(tt).multiplyScalar(rt),at.halfWidth.set(Y.width*.5,0,0),at.halfHeight.set(0,Y.height*.5,0),n.rectArea[E]=at,E++}else if(Y.isPointLight){let at=t.get(Y);if(at.color.copy(Y.color).multiplyScalar(Y.intensity),at.distance=Y.distance,at.decay=Y.decay,Y.castShadow){let W=Y.shadow,q=e.get(Y);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=st,n.pointShadowMatrix[x]=Y.shadow.matrix,S++}n.point[x]=at,x++}else if(Y.isHemisphereLight){let at=t.get(Y);at.skyColor.copy(Y.color).multiplyScalar(rt),at.groundColor.copy(Y.groundColor).multiplyScalar(rt),n.hemi[C]=at,C++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let F=n.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==x||F.spotLength!==w||F.rectAreaLength!==E||F.hemiLength!==C||F.numSunShadows!==p||F.numDirectionalShadows!==M||F.numPointShadows!==S||F.numSpotShadows!==g||F.numSpotMaps!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=w,n.rectArea.length=E,n.point.length=x,n.hemi.length=C,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+A-H,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=H,F.sunLength=f,F.directionalLength=m,F.pointLength=x,F.spotLength=w,F.rectAreaLength=E,F.hemiLength=C,F.numSunShadows=p,F.numDirectionalShadows=M,F.numPointShadows=S,F.numSpotShadows=g,F.numSpotMaps=A,n.version=b_++)}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0,x=h.matrixWorldInverse;for(let w=0,E=c.length;w<E;w++){let C=c[w];if(C.isSunLight){let M=n.sun[d];M.direction.setFromMatrixPosition(C.matrixWorld),M.direction.transformDirection(x),d++}else if(C.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(C.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),p++}else if(C.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(x),o.identity(),r.copy(C.matrixWorld),r.premultiply(x),o.extractRotation(r),M.halfWidth.set(C.width*.5,0,0),M.halfHeight.set(0,C.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(C.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(C.matrixWorld),M.position.applyMatrix4(x),f++}else if(C.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(C.matrixWorld),M.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function wf(i){let t=new w_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function A_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wf(i),t.set(s,[a])):r>=o.length?(a=new wf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`,R_=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],P_=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Af=new pe,Vo=new Z,Gh=new Z;function I_(i,t,e){let n=new Ki,s=new xt,r=new xt,o=new Pe,a=new ja,l=new tl,c={},h=e.maxTextureSize,d={[Zn]:fn,[fn]:Zn,[Se]:Se},u=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:E_,fragmentShader:C_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ie(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let x=this.type;this.render=function(S,g,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===m0&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let H=i.getRenderTarget(),F=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(Fi),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let Y=x!==this.type;Y&&g.traverse(function(tt){tt.material&&(Array.isArray(tt.material)?tt.material.forEach(rt=>rt.needsUpdate=!0):tt.material.needsUpdate=!0)});for(let tt=0,rt=S.length;tt<rt;tt++){let nt=S[tt],st=nt.shadow;if(st===void 0){jt("WebGLShadowMap:",nt,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);let at=st.getFrameExtents();s.multiply(at),r.copy(st.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,st.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,st.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(st.camera._reversedDepth=W,st.map===null||Y===!0){if(st.map!==null&&(st.map.depthTexture!==null&&(st.map.depthTexture.dispose(),st.map.depthTexture=null),st.map.dispose()),this.type===pr){if(nt.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}st.map=new Je(s.x,s.y,{format:ns,type:nn,minFilter:En,magFilter:En,generateMipmaps:!1}),st.map.texture.name=nt.name+".shadowMap",st.map.depthTexture=new Di(s.x,s.y,Rn),st.map.depthTexture.name=nt.name+".shadowMapDepth",st.map.depthTexture.format=xi,st.map.depthTexture.compareFunction=null,st.map.depthTexture.minFilter=He,st.map.depthTexture.magFilter=He}else nt.isPointLight?(st.map=new Ho(s.x),st.map.depthTexture=new co(s.x,oi)):(st.map=new Je(s.x,s.y),st.map.depthTexture=new Di(s.x,s.y,oi)),st.map.depthTexture.name=nt.name+".shadowMap",st.map.depthTexture.format=xi,this.type===Ts?(st.map.depthTexture.compareFunction=W?Ph:Rh,st.map.depthTexture.minFilter=En,st.map.depthTexture.magFilter=En):(st.map.depthTexture.compareFunction=null,st.map.depthTexture.minFilter=He,st.map.depthTexture.magFilter=He);st.camera.updateProjectionMatrix()}st.map.isWebGLCubeRenderTarget!==!0&&(st.map.width!==s.x||st.map.height!==s.y)&&st.map.setSize(s.x,s.y);let q=st.map.isWebGLCubeRenderTarget?6:st.getViewportCount();nt.isPointLight!==!0&&st.updateMatrices(nt,A);let O=(st.camera.layers.mask&4294967294)!==0?st.camera.layers:A.layers;for(let k=0;k<q;k++){let $=st.getCamera(k);if(nt.isPointLight){let z=st.camera,G=st.matrix,v=nt.distance||z.far;v!==z.far&&(z.far=v,z.updateProjectionMatrix()),Vo.setFromMatrixPosition(nt.matrixWorld),z.position.copy(Vo),Gh.copy(z.position),Gh.add(R_[k]),z.up.copy(P_[k]),z.lookAt(Gh),z.updateMatrixWorld(),G.makeTranslation(-Vo.x,-Vo.y,-Vo.z),Af.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),st._frustum.setFromProjectionMatrix(Af,z.coordinateSystem,z.reversedDepth)}if(st.map.isWebGLCubeRenderTarget)i.setRenderTarget(st.map,k),i.clear();else{k===0&&(i.setRenderTarget(st.map),i.clear());let z=st.getViewport(k);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),Q.viewport(o)}n=st.getFrustum(k),C(g,A,$,nt,O,this.type)}st.isPointLightShadow!==!0&&this.type===pr&&w(st,A),st.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(H,F,J)};function w(S,g){let A=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Je(s.x,s.y,{format:ns,type:nn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(g,null,A,u,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(g,null,A,f,_,null)}function E(S,g,A,H){let F=null,J=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(J!==void 0)F=J;else if(F=A.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let Q=F.uuid,Y=g.uuid,tt=c[Q];tt===void 0&&(tt={},c[Q]=tt);let rt=tt[Y];rt===void 0&&(rt=F.clone(),tt[Y]=rt,g.addEventListener("dispose",M)),F=rt}if(F.visible=g.visible,F.wireframe=g.wireframe,H===pr?F.side=g.shadowSide!==null?g.shadowSide:g.side:F.side=g.shadowSide!==null?g.shadowSide:d[g.side],F.alphaMap=g.alphaMap,F.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,F.map=g.map,F.clipShadows=g.clipShadows,F.clippingPlanes=g.clippingPlanes,F.clipIntersection=g.clipIntersection,F.displacementMap=g.displacementMap,F.displacementScale=g.displacementScale,F.displacementBias=g.displacementBias,F.wireframeLinewidth=g.wireframeLinewidth,F.linewidth=g.linewidth,A.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let Q=i.properties.get(F);Q.light=A}return F}function C(S,g,A,H,F,J){if(S.visible===!1)return;if(S.layers.test(F)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&J===pr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let tt=t.update(S),rt=S.material;if(Array.isArray(rt)){let nt=tt.groups;for(let st=0,at=nt.length;st<at;st++){let W=nt[st],q=rt[W.materialIndex];if(q&&q.visible){let O=E(S,q,H,J);S.onBeforeShadow(i,S,g,A,tt,O,W),i.renderBufferDirect(A,null,tt,O,S,W),S.onAfterShadow(i,S,g,A,tt,O,W)}}}else if(rt.visible){let nt=E(S,rt,H,J);S.onBeforeShadow(i,S,g,A,tt,nt,null),i.renderBufferDirect(A,null,tt,nt,S,null),S.onAfterShadow(i,S,g,A,tt,nt,null)}}let Y=S.children;for(let tt=0,rt=Y.length;tt<rt;tt++)C(Y[tt],g,A,H,F,J)}function M(S){S.target.removeEventListener("dispose",M);for(let A in c){let H=c[A],F=S.target.uuid;F in H&&(H[F].dispose(),delete H[F])}}}function L_(i,t){function e(){let et=!1,pt=new Pe,St=null,wt=new Pe(0,0,0,0);return{setMask:function(Lt){St!==Lt&&!et&&(i.colorMask(Lt,Lt,Lt,Lt),St=Lt)},setLocked:function(Lt){et=Lt},setClear:function(Lt,Nt,Qt,bt,ae){ae===!0&&(Lt*=bt,Nt*=bt,Qt*=bt),pt.set(Lt,Nt,Qt,bt),wt.equals(pt)===!1&&(i.clearColor(Lt,Nt,Qt,bt),wt.copy(pt))},reset:function(){et=!1,St=null,wt.set(-1,0,0,0)}}}function n(){let et=!1,pt=!1,St=null,wt=null,Lt=null;return{setReversed:function(Nt){if(pt!==Nt){let Qt=t.get("EXT_clip_control");Nt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),pt=Nt;let bt=Lt;Lt=null,this.setClear(bt)}},getReversed:function(){return pt},setTest:function(Nt){Nt?P(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(Nt){St!==Nt&&!et&&(i.depthMask(Nt),St=Nt)},setFunc:function(Nt){if(pt&&(Nt=Z0[Nt]),wt!==Nt){switch(Nt){case Da:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Nt}},setLocked:function(Nt){et=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,pt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){et=!1,St=null,wt=null,Lt=null,pt=!1}}}function s(){let et=!1,pt=null,St=null,wt=null,Lt=null,Nt=null,Qt=null,bt=null,ae=null;return{setTest:function(Xt){et||(Xt?P(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(Xt){pt!==Xt&&!et&&(i.stencilMask(Xt),pt=Xt)},setFunc:function(Xt,Dt,ce){(St!==Xt||wt!==Dt||Lt!==ce)&&(i.stencilFunc(Xt,Dt,ce),St=Xt,wt=Dt,Lt=ce)},setOp:function(Xt,Dt,ce){(Nt!==Xt||Qt!==Dt||bt!==ce)&&(i.stencilOp(Xt,Dt,ce),Nt=Xt,Qt=Dt,bt=ce)},setLocked:function(Xt){et=Xt},setClear:function(Xt){ae!==Xt&&(i.clearStencil(Xt),ae=Xt)},reset:function(){et=!1,pt=null,St=null,wt=null,Lt=null,Nt=null,Qt=null,bt=null,ae=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,x=null,w=null,E=null,C=null,M=null,S=null,g=null,A=new Yt(0,0,0),H=0,F=!1,J=null,Q=null,Y=null,tt=null,rt=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),st=!1,at=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(W)[1]),st=at>=1):W.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),st=at>=2);let q=null,O={},k=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),z=new Pe().fromArray(k),G=new Pe().fromArray($);function v(et,pt,St,wt){let Lt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(et,Nt),i.texParameteri(et,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(et,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<St;Qt++)et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(pt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Nt}let I={};I[i.TEXTURE_2D]=v(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=v(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=v(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=v(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(i.DEPTH_TEST),o.setFunc(Qs),K(!1),lt(mh),P(i.CULL_FACE),V(Fi);function P(et){h[et]!==!0&&(i.enable(et),h[et]=!0)}function U(et){h[et]!==!1&&(i.disable(et),h[et]=!1)}function N(et,pt){return et===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pt&&u[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),u[i.DRAW_FRAMEBUFFER]=pt,u[i.READ_FRAMEBUFFER]=pt,!0):u[et]===pt?!1:(i.bindFramebuffer(et,pt),u[et]=pt,!0)}function L(et){return et===i.FRAMEBUFFER&&(et=i.DRAW_FRAMEBUFFER),u[et]||null}function y(et,pt){let St=p,wt=!1;if(et){St=f.get(pt),St===void 0&&(St=[],f.set(pt,St));let Lt=et.textures;if(St.length!==Lt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,Qt=Lt.length;Nt<Qt;Nt++)St[Nt]=i.COLOR_ATTACHMENT0+Nt;St.length=Lt.length,wt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,wt=!0);wt&&i.drawBuffers(St)}function R(et){return _!==et?(i.useProgram(et),_=et,!0):!1}let b={[ws]:i.FUNC_ADD,[x0]:i.FUNC_SUBTRACT,[_0]:i.FUNC_REVERSE_SUBTRACT};b[v0]=i.MIN,b[y0]=i.MAX;let T={[M0]:i.ZERO,[S0]:i.ONE,[b0]:i.SRC_COLOR,[_h]:i.SRC_ALPHA,[R0]:i.SRC_ALPHA_SATURATE,[E0]:i.DST_COLOR,[w0]:i.DST_ALPHA,[T0]:i.ONE_MINUS_SRC_COLOR,[vh]:i.ONE_MINUS_SRC_ALPHA,[C0]:i.ONE_MINUS_DST_COLOR,[A0]:i.ONE_MINUS_DST_ALPHA,[P0]:i.CONSTANT_COLOR,[I0]:i.ONE_MINUS_CONSTANT_COLOR,[L0]:i.CONSTANT_ALPHA,[N0]:i.ONE_MINUS_CONSTANT_ALPHA};function V(et,pt,St,wt,Lt,Nt,Qt,bt,ae,Xt){if(et===Fi){m===!0&&(U(i.BLEND),m=!1);return}if(m===!1&&(P(i.BLEND),m=!0),et!==g0){if(et!==x||Xt!==F){if((w!==ws||M!==ws)&&(i.blendEquation(i.FUNC_ADD),w=ws,M=ws),Xt)switch(et){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFunc(i.ONE,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",et);break}else switch(et){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",et);break}E=null,C=null,S=null,g=null,A.set(0,0,0),H=0,x=et,F=Xt}return}Lt=Lt||pt,Nt=Nt||St,Qt=Qt||wt,(pt!==w||Lt!==M)&&(i.blendEquationSeparate(b[pt],b[Lt]),w=pt,M=Lt),(St!==E||wt!==C||Nt!==S||Qt!==g)&&(i.blendFuncSeparate(T[St],T[wt],T[Nt],T[Qt]),E=St,C=wt,S=Nt,g=Qt),(bt.equals(A)===!1||ae!==H)&&(i.blendColor(bt.r,bt.g,bt.b,ae),A.copy(bt),H=ae),x=et,F=!1}function j(et,pt){et.side===Se?U(i.CULL_FACE):P(i.CULL_FACE);let St=et.side===fn;pt&&(St=!St),K(St),et.blending===mr&&et.transparent===!1?V(Fi):V(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),o.setFunc(et.depthFunc),o.setTest(et.depthTest),o.setMask(et.depthWrite),r.setMask(et.colorWrite);let wt=et.stencilWrite;a.setTest(wt),wt&&(a.setMask(et.stencilWriteMask),a.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),a.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),yt(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(et){J!==et&&(et?i.frontFace(i.CW):i.frontFace(i.CCW),J=et)}function lt(et){et!==d0?(P(i.CULL_FACE),et!==Q&&(et===mh?i.cullFace(i.BACK):et===p0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),Q=et}function ft(et){et!==Y&&(st&&i.lineWidth(et),Y=et)}function yt(et,pt,St){et?(P(i.POLYGON_OFFSET_FILL),(tt!==pt||rt!==St)&&(tt=pt,rt=St,o.getReversed()&&(pt=-pt,St=-St),i.polygonOffset(pt,St))):U(i.POLYGON_OFFSET_FILL)}function vt(et){et?P(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function Vt(et){et===void 0&&(et=i.TEXTURE0+nt-1),q!==et&&(i.activeTexture(et),q=et)}function it(et,pt,St){St===void 0&&(q===null?St=i.TEXTURE0+nt-1:St=q);let wt=O[St];wt===void 0&&(wt={type:void 0,texture:void 0},O[St]=wt),(wt.type!==et||wt.texture!==pt)&&(q!==St&&(i.activeTexture(St),q=St),i.bindTexture(et,pt||I[et]),wt.type=et,wt.texture=pt)}function Ie(){let et=O[q];et!==void 0&&et.type!==void 0&&(i.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(et){Kt("WebGLState:",et)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(et){Kt("WebGLState:",et)}}function At(){try{i.texSubImage2D(...arguments)}catch(et){Kt("WebGLState:",et)}}function qe(){try{i.texSubImage3D(...arguments)}catch(et){Kt("WebGLState:",et)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(et){Kt("WebGLState:",et)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(et){Kt("WebGLState:",et)}}function X(){try{i.texStorage2D(...arguments)}catch(et){Kt("WebGLState:",et)}}function D(){try{i.texStorage3D(...arguments)}catch(et){Kt("WebGLState:",et)}}function ct(){try{i.texImage2D(...arguments)}catch(et){Kt("WebGLState:",et)}}function Mt(){try{i.texImage3D(...arguments)}catch(et){Kt("WebGLState:",et)}}function _t(et){return d[et]!==void 0?d[et]:i.getParameter(et)}function Et(et,pt){d[et]!==pt&&(i.pixelStorei(et,pt),d[et]=pt)}function Rt(et){z.equals(et)===!1&&(i.scissor(et.x,et.y,et.z,et.w),z.copy(et))}function mt(et){G.equals(et)===!1&&(i.viewport(et.x,et.y,et.z,et.w),G.copy(et))}function gt(et,pt){let St=c.get(pt);St===void 0&&(St=new WeakMap,c.set(pt,St));let wt=St.get(et);wt===void 0&&(wt=i.getUniformBlockIndex(pt,et.name),i.uniformBlockBinding(pt,wt,wt),St.set(et,wt))}function Ct(et,pt,St){let Lt=c.get(pt).get(et);l[Lt]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,St),l[Lt]=St)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,O={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,x=null,w=null,E=null,C=null,M=null,S=null,g=null,A=new Yt(0,0,0),H=0,F=!1,J=null,Q=null,Y=null,tt=null,rt=null,z.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:U,bindFramebuffer:N,getBoundFramebuffer:L,drawBuffers:y,useProgram:R,setBlending:V,setMaterial:j,setFlipSided:K,setCullFace:lt,setLineWidth:ft,setPolygonOffset:yt,setScissorTest:vt,activeTexture:Vt,bindTexture:it,unbindTexture:Ie,compressedTexImage2D:oe,compressedTexImage3D:Me,texImage2D:ct,texImage3D:Mt,pixelStorei:Et,getParameter:_t,updateUBOMapping:gt,uniformBlockBinding:Ct,texStorage2D:X,texStorage3D:D,texSubImage2D:At,texSubImage3D:qe,compressedTexSubImage2D:$t,compressedTexSubImage3D:ne,scissor:Rt,viewport:mt,reset:Bt}}function N_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(X=>p.delete(X)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(X,D){return m?new OffscreenCanvas(X,D):to("canvas")}function w(X,D,ct){let Mt=1,_t=ne(X);if((_t.width>ct||_t.height>ct)&&(Mt=ct/Math.max(_t.width,_t.height)),Mt<1)if(typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&X instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&X instanceof ImageBitmap||typeof VideoFrame<"u"&&X instanceof VideoFrame){let Et=Math.floor(Mt*_t.width),Rt=Math.floor(Mt*_t.height);u===void 0&&(u=x(Et,Rt));let mt=D?x(Et,Rt):u;return mt.width=Et,mt.height=Rt,mt.getContext("2d").drawImage(X,0,0,Et,Rt),jt("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+Et+"x"+Rt+")."),mt}else return"data"in X&&jt("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),X;return X}function E(X){return X.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:X.generateMipmaps}function C(X){i.generateMipmap(X)}function M(X){return X.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:X.isWebGL3DRenderTarget?i.TEXTURE_3D:X.isWebGLArrayRenderTarget||X.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(X,D,ct,Mt,_t,Et=!1){if(X!==null){if(i[X]!==void 0)return i[X];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+X+"'")}let Rt;Mt&&(Rt=t.get("EXT_texture_norm16"),Rt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=D;if(D===i.RED&&(ct===i.FLOAT&&(mt=i.R32F),ct===i.HALF_FLOAT&&(mt=i.R16F),ct===i.UNSIGNED_BYTE&&(mt=i.R8),ct===i.UNSIGNED_SHORT&&Rt&&(mt=Rt.R16_EXT),ct===i.SHORT&&Rt&&(mt=Rt.R16_SNORM_EXT)),D===i.RED_INTEGER&&(ct===i.UNSIGNED_BYTE&&(mt=i.R8UI),ct===i.UNSIGNED_SHORT&&(mt=i.R16UI),ct===i.UNSIGNED_INT&&(mt=i.R32UI),ct===i.BYTE&&(mt=i.R8I),ct===i.SHORT&&(mt=i.R16I),ct===i.INT&&(mt=i.R32I)),D===i.RG&&(ct===i.FLOAT&&(mt=i.RG32F),ct===i.HALF_FLOAT&&(mt=i.RG16F),ct===i.UNSIGNED_BYTE&&(mt=i.RG8),ct===i.UNSIGNED_SHORT&&Rt&&(mt=Rt.RG16_EXT),ct===i.SHORT&&Rt&&(mt=Rt.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(ct===i.UNSIGNED_BYTE&&(mt=i.RG8UI),ct===i.UNSIGNED_SHORT&&(mt=i.RG16UI),ct===i.UNSIGNED_INT&&(mt=i.RG32UI),ct===i.BYTE&&(mt=i.RG8I),ct===i.SHORT&&(mt=i.RG16I),ct===i.INT&&(mt=i.RG32I)),D===i.RGB_INTEGER&&(ct===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),ct===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),ct===i.UNSIGNED_INT&&(mt=i.RGB32UI),ct===i.BYTE&&(mt=i.RGB8I),ct===i.SHORT&&(mt=i.RGB16I),ct===i.INT&&(mt=i.RGB32I)),D===i.RGBA_INTEGER&&(ct===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),ct===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),ct===i.UNSIGNED_INT&&(mt=i.RGBA32UI),ct===i.BYTE&&(mt=i.RGBA8I),ct===i.SHORT&&(mt=i.RGBA16I),ct===i.INT&&(mt=i.RGBA32I)),D===i.RGB&&(ct===i.UNSIGNED_SHORT&&Rt&&(mt=Rt.RGB16_EXT),ct===i.SHORT&&Rt&&(mt=Rt.RGB16_SNORM_EXT),ct===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),ct===i.UNSIGNED_INT_10F_11F_11F_REV&&(mt=i.R11F_G11F_B10F)),D===i.RGBA){let gt=Et?jr:de.getTransfer(_t);ct===i.FLOAT&&(mt=i.RGBA32F),ct===i.HALF_FLOAT&&(mt=i.RGBA16F),ct===i.UNSIGNED_BYTE&&(mt=gt===Ae?i.SRGB8_ALPHA8:i.RGBA8),ct===i.UNSIGNED_SHORT&&Rt&&(mt=Rt.RGBA16_EXT),ct===i.SHORT&&Rt&&(mt=Rt.RGBA16_SNORM_EXT),ct===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),ct===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function g(X,D){let ct;return X?D===null||D===oi||D===Cs?ct=i.DEPTH24_STENCIL8:D===Rn?ct=i.DEPTH32F_STENCIL8:D===gr&&(ct=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===oi||D===Cs?ct=i.DEPTH_COMPONENT24:D===Rn?ct=i.DEPTH_COMPONENT32F:D===gr&&(ct=i.DEPTH_COMPONENT16),ct}function A(X,D){return E(X)===!0||X.isFramebufferTexture&&X.minFilter!==He&&X.minFilter!==En?Math.log2(Math.max(D.width,D.height))+1:X.mipmaps.length>0?X.mipmaps.length:X.isCompressedTexture&&Array.isArray(X.image)?D.mipmaps.length:1}function H(X){let D=new WeakRef(X);n.get(X).__ref=D,p.add(D),_.register(X,D,D)}function F(X){let D=n.get(X).__ref;D!==void 0&&(p.delete(D),_.unregister(D))}function J(X){Y(X.target)}function Q(X){tt(X.target)}function Y(X){X.removeEventListener("dispose",J),F(X),nt(X),X.isVideoTexture&&h.delete(X),X.isHTMLTexture&&d.delete(X)}function tt(X){X.removeEventListener("dispose",Q),F(X),at(X)}function rt(){for(let X of p){let D=X.deref();D!==void 0&&(D.isRenderTarget===!0?tt(D):Y(D))}p.clear(),d.clear()}function nt(X){let D=n.get(X);if(D.__webglInit===void 0)return;let ct=X.source,Mt=f.get(ct);if(Mt){let _t=Mt[D.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&st(X),Object.keys(Mt).length===0&&f.delete(ct)}n.remove(X)}function st(X){let D=n.get(X);i.deleteTexture(D.__webglTexture);let ct=X.source,Mt=f.get(ct);delete Mt[D.__cacheKey],o.memory.textures--}function at(X){let D=n.get(X);D.__depthDisposeCallback&&D.__depthDisposeCallback();let ct=X.depthTexture;if(ct&&ct.renderTarget===X&&Y(ct),X.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(D.__webglFramebuffer[_t]))for(let Et=0;Et<D.__webglFramebuffer[_t].length;Et++)i.deleteFramebuffer(D.__webglFramebuffer[_t][Et]);else i.deleteFramebuffer(D.__webglFramebuffer[_t]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[_t])}else{if(Array.isArray(D.__webglFramebuffer))for(let _t=0;_t<D.__webglFramebuffer.length;_t++)i.deleteFramebuffer(D.__webglFramebuffer[_t]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let _t=0;_t<D.__webglColorRenderbuffer.length;_t++)D.__webglColorRenderbuffer[_t]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[_t]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Mt=X.textures;for(let _t=0,Et=Mt.length;_t<Et;_t++){let Rt=n.get(Mt[_t]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(Mt[_t])}n.remove(X)}let W=0;function q(){W=0}function O(){return W}function k(X){W=X}function $(){let X=W;return X>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(X+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,X}function z(X){let D=[];return D.push(X.wrapS),D.push(X.wrapT),D.push(X.wrapR||0),D.push(X.magFilter),D.push(X.minFilter),D.push(X.anisotropy),D.push(X.internalFormat),D.push(X.format),D.push(X.type),D.push(X.generateMipmaps),D.push(X.mipmapsAutoUpdate),D.push(X.premultiplyAlpha),D.push(X.flipY),D.push(X.unpackAlignment),D.push(X.colorSpace),D.join()}function G(X,D){let ct=n.get(X);if(X.isVideoTexture&&qe(X),X.isRenderTargetTexture===!1&&X.isExternalTexture!==!0&&X.version>0&&ct.__version!==X.version){let Mt=X.image;if(Mt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{V(ct,X,D);return}}else X.isExternalTexture&&(ct.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture,i.TEXTURE0+D)}function v(X,D){let ct=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&ct.__version!==X.version){V(ct,X,D);return}else X.isExternalTexture&&(ct.__webglTexture=X.sourceTexture?X.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ct.__webglTexture,i.TEXTURE0+D)}function I(X,D){let ct=n.get(X);if(X.isRenderTargetTexture===!1&&X.version>0&&ct.__version!==X.version){V(ct,X,D);return}e.bindTexture(i.TEXTURE_3D,ct.__webglTexture,i.TEXTURE0+D)}function P(X,D){let ct=n.get(X);if(X.version>0&&ct.__version!==X.version){j(ct,X,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture,i.TEXTURE0+D)}let U={[Zi]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},N={[He]:i.NEAREST,[fl]:i.NEAREST_MIPMAP_NEAREST,[Sh]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[F0]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},L={[G0]:i.NEVER,[Ih]:i.ALWAYS,[V0]:i.LESS,[Rh]:i.LEQUAL,[k0]:i.EQUAL,[Ph]:i.GEQUAL,[H0]:i.GREATER,[W0]:i.NOTEQUAL};function y(X,D){let ct=D.magFilter,Mt=D.minFilter;if(D.type===Rn&&D.format!==xi&&D.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((ct!==He||Mt!==He&&Mt!==fl)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ct=He,Mt=Mt!==He&&Mt!==En&&D.mipmaps.length>0?fl:He),i.texParameteri(X,i.TEXTURE_WRAP_S,U[D.wrapS]),i.texParameteri(X,i.TEXTURE_WRAP_T,U[D.wrapT]),(X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY)&&i.texParameteri(X,i.TEXTURE_WRAP_R,U[D.wrapR]),i.texParameteri(X,i.TEXTURE_MAG_FILTER,N[ct]),i.texParameteri(X,i.TEXTURE_MIN_FILTER,N[Mt]),D.compareFunction&&(i.texParameteri(X,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(X,i.TEXTURE_COMPARE_FUNC,L[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===He||D.minFilter!==Sh&&D.minFilter!==Es||D.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let _t=t.get("EXT_texture_filter_anisotropic");i.texParameterf(X,_t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function R(X,D){let ct=!1;X.__webglInit===void 0&&(X.__webglInit=!0,D.addEventListener("dispose",J),H(D));let Mt=D.source,_t=f.get(Mt);_t===void 0&&(_t={},f.set(Mt,_t));let Et=z(D);if(Et!==X.__cacheKey){_t[Et]===void 0&&(_t[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ct=!0),_t[Et].usedTimes++;let Rt=_t[X.__cacheKey];Rt!==void 0&&(_t[X.__cacheKey].usedTimes--,Rt.usedTimes===0&&st(D)),X.__cacheKey=Et,X.__webglTexture=_t[Et].texture}return ct}function b(X,D,ct){return Math.floor(Math.floor(X/ct)/D)}function T(X,D,ct,Mt){let Et=X.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,ct,Mt,D.data);else{Et.sort((Bt,et)=>Bt.start-et.start);let Rt=0;for(let Bt=1;Bt<Et.length;Bt++){let et=Et[Rt],pt=Et[Bt],St=et.start+et.count,wt=b(pt.start,D.width,4),Lt=b(et.start,D.width,4);pt.start<=St+1&&wt===Lt&&b(pt.start+pt.count-1,D.width,4)===wt?et.count=Math.max(et.count,pt.start+pt.count-et.start):(++Rt,Et[Rt]=pt)}Et.length=Rt+1;let mt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let Bt=0,et=Et.length;Bt<et;Bt++){let pt=Et[Bt],St=Math.floor(pt.start/4),wt=Math.ceil(pt.count/4),Lt=St%D.width,Nt=Math.floor(St/D.width),Qt=wt,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Nt,Qt,bt,ct,Mt,D.data)}X.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function V(X,D,ct){let Mt=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(Mt=i.TEXTURE_3D);let _t=R(X,D),Et=D.source;e.bindTexture(Mt,X.__webglTexture,i.TEXTURE0+ct);let Rt=n.get(Et);if(Et.version!==Rt.__version||_t===!0){if(e.activeTexture(i.TEXTURE0+ct),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let bt=de.getPrimaries(de.workingColorSpace),ae=D.colorSpace===li?null:de.getPrimaries(D.colorSpace),Xt=D.colorSpace===li||bt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let gt=w(D.image,!1,s.maxTextureSize);gt=$t(D,gt);let Ct=r.convert(D.format,D.colorSpace),Bt=r.convert(D.type),et=S(D.internalFormat,Ct,Bt,D.normalized,D.colorSpace,D.isVideoTexture);y(Mt,D);let pt,St=D.mipmaps,wt=D.isVideoTexture!==!0,Lt=Rt.__version===void 0||_t===!0,Nt=Et.dataReady,Qt=A(D,gt);if(D.isDepthTexture)et=g(D.format===Mi,D.type),Lt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,et,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,et,gt.width,gt.height,0,Ct,Bt,null));else if(D.isDataTexture)if(St.length>0){wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Qt,et,St[0].width,St[0].height);for(let bt=0,ae=St.length;bt<ae;bt++)pt=St[bt],wt?Nt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,pt.width,pt.height,Ct,Bt,pt.data):e.texImage2D(i.TEXTURE_2D,bt,et,pt.width,pt.height,0,Ct,Bt,pt.data);D.generateMipmaps=!1}else wt?(Lt&&e.texStorage2D(i.TEXTURE_2D,Qt,et,gt.width,gt.height),Nt&&T(D,gt,Ct,Bt)):e.texImage2D(i.TEXTURE_2D,0,et,gt.width,gt.height,0,Ct,Bt,gt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){wt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,et,St[0].width,St[0].height,gt.depth);for(let bt=0,ae=St.length;bt<ae;bt++)if(pt=St[bt],D.format!==ai)if(Ct!==null)if(wt){if(Nt)if(D.layerUpdates.size>0){let Xt=Bh(pt.width,pt.height,D.format,D.type);for(let Dt of D.layerUpdates){let ce=pt.data.subarray(Dt*Xt/pt.data.BYTES_PER_ELEMENT,(Dt+1)*Xt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Dt,pt.width,pt.height,1,Ct,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,pt.width,pt.height,gt.depth,Ct,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,et,pt.width,pt.height,gt.depth,0,pt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,pt.width,pt.height,gt.depth,Ct,Bt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,et,pt.width,pt.height,gt.depth,0,Ct,Bt,pt.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Qt,et,St[0].width,St[0].height);for(let bt=0,ae=St.length;bt<ae;bt++)pt=St[bt],D.format!==ai?Ct!==null?wt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,pt.width,pt.height,Ct,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,et,pt.width,pt.height,0,pt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Nt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,pt.width,pt.height,Ct,Bt,pt.data):e.texImage2D(i.TEXTURE_2D,bt,et,pt.width,pt.height,0,Ct,Bt,pt.data)}else if(D.isDataArrayTexture)if(wt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,et,gt.width,gt.height,gt.depth),Nt)if(D.layerUpdates.size>0){let bt=Bh(gt.width,gt.height,D.format,D.type);for(let ae of D.layerUpdates){let Xt=gt.data.subarray(ae*bt/gt.data.BYTES_PER_ELEMENT,(ae+1)*bt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,gt.width,gt.height,1,Ct,Bt,Xt)}D.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Bt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,gt.width,gt.height,gt.depth,0,Ct,Bt,gt.data);else if(D.isData3DTexture)wt?(Lt&&e.texStorage3D(i.TEXTURE_3D,Qt,et,gt.width,gt.height,gt.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Bt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,et,gt.width,gt.height,gt.depth,0,Ct,Bt,gt.data);else if(D.isFramebufferTexture){if(Lt)if(wt)e.texStorage2D(i.TEXTURE_2D,Qt,et,gt.width,gt.height);else{let bt=gt.width,ae=gt.height;for(let Xt=0;Xt<Qt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,et,bt,ae,0,Ct,Bt,null),bt>>=1,ae>>=1}}else if(D.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let bt=i.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==bt){bt.appendChild(gt),d.add(D),bt.onpaint=ce=>{let Ke=ce.changedElements;for(let Qn of d)Ke.includes(Qn.image)&&(Qn.needsUpdate=!0)},bt.requestPaint();return}let ae;try{ae=bt.getElementImageDefaultSize(gt)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;bt.requestPaint();return}let Xt=Math.ceil(ae.width),Dt=Math.ceil(ae.height);if(Xt===0||Dt===0)return;(Lt||X.__width!==Xt||X.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),X.__width=Xt,X.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:Xt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(wt&&Lt){let bt=ne(St[0]);e.texStorage2D(i.TEXTURE_2D,Qt,et,bt.width,bt.height)}for(let bt=0,ae=St.length;bt<ae;bt++)pt=St[bt],wt?Nt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Ct,Bt,pt):e.texImage2D(i.TEXTURE_2D,bt,et,Ct,Bt,pt);D.generateMipmaps=!1}else if(wt){if(Lt){let bt=ne(gt);e.texStorage2D(i.TEXTURE_2D,Qt,et,bt.width,bt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Bt,gt)}else e.texImage2D(i.TEXTURE_2D,0,et,Ct,Bt,gt);E(D)&&D.mipmapsAutoUpdate===!0&&C(Mt),Rt.__version=Et.version,D.onUpdate&&D.onUpdate(D)}X.__version=D.version}function j(X,D,ct){if(D.image.length!==6)return;let Mt=R(X,D),_t=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+ct);let Et=n.get(_t);if(_t.version!==Et.__version||Mt===!0){e.activeTexture(i.TEXTURE0+ct);let Rt=de.getPrimaries(de.workingColorSpace),mt=D.colorSpace===li?null:de.getPrimaries(D.colorSpace),gt=D.colorSpace===li||Rt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ct=D.isCompressedTexture||D.image[0].isCompressedTexture,Bt=D.image[0]&&D.image[0].isDataTexture,et=[];for(let Dt=0;Dt<6;Dt++)!Ct&&!Bt?et[Dt]=w(D.image[Dt],!0,s.maxCubemapSize):et[Dt]=Bt?D.image[Dt].image:D.image[Dt],et[Dt]=$t(D,et[Dt]);let pt=et[0],St=r.convert(D.format,D.colorSpace),wt=r.convert(D.type),Lt=S(D.internalFormat,St,wt,D.normalized,D.colorSpace),Nt=D.isVideoTexture!==!0,Qt=Et.__version===void 0||Mt===!0,bt=_t.dataReady,ae=A(D,pt);y(i.TEXTURE_CUBE_MAP,D);let Xt;if(D.isDepthTexture){if(Lt=g(D.format===Mi,D.type),Qt)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,pt.width,pt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,pt.width,pt.height,0,St,wt,null)}else if(Ct){Nt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Lt,pt.width,pt.height);for(let Dt=0;Dt<6;Dt++){Xt=et[Dt].mipmaps;for(let ce=0;ce<Xt.length;ce++){let Ke=Xt[ce];D.format!==ai?St!==null?Nt?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce,0,0,Ke.width,Ke.height,St,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce,Lt,Ke.width,Ke.height,0,Ke.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce,0,0,Ke.width,Ke.height,St,wt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce,Lt,Ke.width,Ke.height,0,St,wt,Ke.data)}}}else{if(Xt=D.mipmaps,Nt&&Qt){Xt.length>0&&ae++;let Dt=ne(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Lt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Bt){Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,et[Dt].width,et[Dt].height,St,wt,et[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,et[Dt].width,et[Dt].height,0,St,wt,et[Dt].data);for(let ce=0;ce<Xt.length;ce++){let Qn=Xt[ce].image[Dt].image;Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce+1,0,0,Qn.width,Qn.height,St,wt,Qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce+1,Lt,Qn.width,Qn.height,0,St,wt,Qn.data)}}else{Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,St,wt,et[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,St,wt,et[Dt]);for(let ce=0;ce<Xt.length;ce++){let Ke=Xt[ce];Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce+1,0,0,St,wt,Ke.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce+1,Lt,St,wt,Ke.image[Dt])}}}E(D)&&D.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Et.__version=_t.version,D.onUpdate&&D.onUpdate(D)}X.__version=D.version}function K(X,D,ct,Mt,_t,Et){let Rt=r.convert(ct.format,ct.colorSpace),mt=r.convert(ct.type),gt=S(ct.internalFormat,Rt,mt,ct.normalized,ct.colorSpace),Ct=n.get(D),Bt=n.get(ct);if(Bt.__renderTarget=D,!Ct.__hasExternalTextures){let et=Math.max(1,D.width>>Et),pt=Math.max(1,D.height>>Et);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,Et,gt,et,pt,D.depth,0,Rt,mt,null):e.texImage2D(_t,Et,gt,et,pt,0,Rt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,X),At(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,_t,Bt.__webglTexture,0,Me(D)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,_t,Bt.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(X,D,ct){if(i.bindRenderbuffer(i.RENDERBUFFER,X),D.depthBuffer){let Mt=D.depthTexture,_t=Mt&&Mt.isDepthTexture?Mt.type:null,Et=g(D.stencilBuffer,_t),Rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(D),Et,D.width,D.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(D),Et,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Et,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,X)}else{let Mt=D.textures;for(let _t=0;_t<Mt.length;_t++){let Et=Mt[_t],Rt=r.convert(Et.format,Et.colorSpace),mt=r.convert(Et.type),gt=S(Et.internalFormat,Rt,mt,Et.normalized,Et.colorSpace);At(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(D),gt,D.width,D.height):ct?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(D),gt,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,gt,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(X,D,ct){let Mt=D.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,X),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=n.get(D.depthTexture);_t.__renderTarget=D;let Et=Mt?D.depthTexture.image[0]:D.depthTexture.image;(!_t.__webglTexture||Et.width!==D.width||Et.height!==D.height)&&(Et.width=D.width,Et.height=D.height,D.depthTexture.needsUpdate=!0),Mt?P(D.depthTexture,0):G(D.depthTexture,0);let Rt=_t.__webglTexture,mt=Me(D),gt=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ct:i.TEXTURE_2D,Ct=D.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===xi)At(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,gt,Rt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,gt,Rt,0);else if(D.depthTexture.format===Mi)At(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,gt,Rt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,gt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(X){let D=n.get(X),ct=X.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==X.depthTexture){let Mt=X.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),Mt){let _t=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,Mt.removeEventListener("dispose",_t)};Mt.addEventListener("dispose",_t),D.__depthDisposeCallback=_t}D.__boundDepthTexture=Mt}if(X.depthTexture&&!D.__autoAllocateDepthBuffer)if(ct)for(let Mt=0;Mt<6;Mt++)ft(D.__webglFramebuffer[Mt],X,Mt);else X.texture.mipmaps.length>0?ft(D.__webglFramebuffer[0],X,0):ft(D.__webglFramebuffer,X,0);else if(ct){D.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[Mt]),D.__webglDepthbuffer[Mt]===void 0)D.__webglDepthbuffer[Mt]=i.createRenderbuffer(),lt(D.__webglDepthbuffer[Mt],X,!1);else{let _t=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=D.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Et)}}else if(X.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),lt(D.__webglDepthbuffer,X,!1);else{let _t=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(X,D,ct){let Mt=n.get(X);D!==void 0&&K(Mt.__webglFramebuffer,X,X.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ct!==void 0&&yt(X)}function Vt(X){let D=X.texture,ct=n.get(X),Mt=n.get(D);X.addEventListener("dispose",Q),H(X);let _t=X.textures,Et=X.isWebGLCubeRenderTarget===!0,Rt=_t.length>1;if(Rt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=D.version,o.memory.textures++),Et){ct.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(D.mipmaps.length>0){ct.__webglFramebuffer[mt]=[];for(let gt=0;gt<D.mipmaps.length;gt++)ct.__webglFramebuffer[mt][gt]=i.createFramebuffer()}else ct.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(D.mipmaps.length>0){ct.__webglFramebuffer=[];for(let mt=0;mt<D.mipmaps.length;mt++)ct.__webglFramebuffer[mt]=i.createFramebuffer()}else ct.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let mt=0,gt=_t.length;mt<gt;mt++){let Ct=n.get(_t[mt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(X.samples>0&&At(X)===!1){ct.__webglMultisampledFramebuffer=i.createFramebuffer(),ct.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer);for(let mt=0;mt<_t.length;mt++){let gt=_t[mt];ct.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ct.__webglColorRenderbuffer[mt]);let Ct=r.convert(gt.format,gt.colorSpace),Bt=r.convert(gt.type),et=S(gt.internalFormat,Ct,Bt,gt.normalized,gt.colorSpace,X.isXRRenderTarget===!0),pt=Me(X);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,et,X.width,X.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,ct.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),X.depthBuffer&&(ct.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(ct.__webglDepthRenderbuffer,X,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),y(i.TEXTURE_CUBE_MAP,D);for(let mt=0;mt<6;mt++)if(D.mipmaps.length>0)for(let gt=0;gt<D.mipmaps.length;gt++)K(ct.__webglFramebuffer[mt][gt],X,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,gt);else K(ct.__webglFramebuffer[mt],X,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);E(D)?C(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let mt=0,gt=_t.length;mt<gt;mt++){let Ct=_t[mt],Bt=n.get(Ct),et=i.TEXTURE_2D;(X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(et=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,Bt.__webglTexture),y(et,Ct),K(ct.__webglFramebuffer,X,Ct,i.COLOR_ATTACHMENT0+mt,et,0),E(Ct)&&C(et)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((X.isWebGL3DRenderTarget||X.isWebGLArrayRenderTarget)&&(mt=X.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Mt.__webglTexture),y(mt,D),D.mipmaps.length>0)for(let gt=0;gt<D.mipmaps.length;gt++)K(ct.__webglFramebuffer[gt],X,D,i.COLOR_ATTACHMENT0,mt,gt);else K(ct.__webglFramebuffer,X,D,i.COLOR_ATTACHMENT0,mt,0);E(D)?C(mt):D.mipmaps.length>0&&i.texParameteri(mt,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}X.depthBuffer&&yt(X)}function it(X){let D=X.textures;for(let ct=0,Mt=D.length;ct<Mt;ct++){let _t=D[ct];if(E(_t)&&_t.mipmapsAutoUpdate===!0){let Et=M(X),Rt=n.get(_t).__webglTexture;e.bindTexture(Et,Rt),C(Et),e.unbindTexture()}}}let Ie=[];function oe(X){if(X.samples>0){if(At(X)===!1){let D=X.textures,ct=X.width,Mt=X.height,_t=i.COLOR_BUFFER_BIT,Et=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(X),mt=D.length>1;if(mt)for(let Ct=0;Ct<D.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),X.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ct=0;Ct<D.length;Ct++){if(X.resolveDepthBuffer&&(X.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),X.stencilBuffer&&X.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ct]);let Bt=n.get(D[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,ct,Mt,0,0,ct,Mt,_t,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+Ct),X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&Ie.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Ct=0;Ct<D.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ct]);let Bt=n.get(D[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(X.depthBuffer&&X.storeMultisampledDepthBuffer===!1&&l){let D=X.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Me(X){return Math.min(s.maxSamples,X.samples)}function At(X){let D=n.get(X);return X.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function qe(X){let D=o.render.frame;h.get(X)!==D&&(h.set(X,D),X.update())}function $t(X,D){let ct=X.colorSpace,Mt=X.format,_t=X.type;return X.isCompressedTexture===!0||X.isVideoTexture===!0||ct!==Qr&&ct!==li&&(de.getTransfer(ct)===Ae?(Mt!==ai||_t!==Nn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",ct)),D}function ne(X){return typeof HTMLImageElement<"u"&&X instanceof HTMLImageElement?(c.width=X.naturalWidth||X.width,c.height=X.naturalHeight||X.height):typeof VideoFrame<"u"&&X instanceof VideoFrame?(c.width=X.displayWidth,c.height=X.displayHeight):(c.width=X.width,c.height=X.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=q,this.getTextureUnits=O,this.setTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=v,this.setTexture3D=I,this.setTextureCube=P,this.rebindTextures=vt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=K,this.useMultisampledRTT=At,this.dispose=rt}function D_(i,t){function e(n,s=li){let r,o=de.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===Th)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===Eh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===ai)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===Uo||n===Fo||n===Oo||n===Bo)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===Ml||n===Sl||n===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===wl||n===Al||n===El||n===Cl||n===zo||n===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===wl)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zo)return r.COMPRESSED_RG11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Gl||n===Vl||n===kl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===Go||n===Jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new je({vertexShader:U_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Zh,x={},w=e.getContextAttributes(),E=null,C=null,M=[],S=[],g=new xt,A=null,H=null,F=new vn;F.viewport=new Pe;let J=new vn;J.viewport=new Pe;let Q=[F,J],Y=new ul,tt=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let G=M[z];return G===void 0&&(G=new ir,M[z]=G),G.getTargetRaySpace()},this.getControllerGrip=function(z){let G=M[z];return G===void 0&&(G=new ir,M[z]=G),G.getGripSpace()},this.getHand=function(z){let G=M[z];return G===void 0&&(G=new ir,M[z]=G),G.getHandSpace()};function nt(z){let G=S.indexOf(z.inputSource);if(G===-1)return;let v=M[G];v!==void 0&&(v.update(z.inputSource,z.frame,c||o),v.dispatchEvent({type:z.type,data:z.inputSource}))}function st(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",at);for(let z=0;z<M.length;z++){let G=S[z];G!==null&&(S[z]=null,M[z].disconnect(G))}tt=null,rt=null,m.reset();for(let z in x)delete x[z];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,C=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(g.width,g.height,!1),H!==null){let z=H.camera;z.fov=H.fov,z.zoom=H.zoom,z.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",st),s.addEventListener("inputsourceschange",at),w.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let v=null,I=null,P=null;w.depth&&(P=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,v=w.stencil?Mi:xi,I=w.stencil?Cs:oi);let U={colorFormat:e.RGBA8,depthFormat:P,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(U),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),C=new Je(u.textureWidth,u.textureHeight,{format:ai,type:Nn,depthTexture:new Di(u.textureWidth,u.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,v),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let v={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,v),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new Je(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(z){for(let G=0;G<z.removed.length;G++){let v=z.removed[G],I=S.indexOf(v);I>=0&&(S[I]=null,M[I].disconnect(v))}for(let G=0;G<z.added.length;G++){let v=z.added[G],I=S.indexOf(v);if(I===-1){for(let U=0;U<M.length;U++)if(U>=S.length){S.push(v),I=U;break}else if(S[U]===null){S[U]=v,I=U;break}if(I===-1)break}let P=M[I];P&&P.connect(v)}}function W(z,G){G===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(G.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let G=z.near,v=z.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(v=m.depthFar)),Y.near=J.near=F.near=G,Y.far=J.far=F.far=v,(tt!==Y.near||rt!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),tt=Y.near,rt=Y.far),Y.layers.mask=z.layers.mask|6,F.layers.mask=Y.layers.mask&-5,J.layers.mask=Y.layers.mask&-3;let I=z.parent,P=Y.cameras;W(Y,I);for(let U=0;U<P.length;U++)W(P[U],I);Y.projectionMatrix.copy(F.projectionMatrix),Y.projectionMatrixInverse.copy(F.projectionMatrixInverse),H===null&&z.isPerspectiveCamera&&(H={camera:z,fov:z.fov,zoom:z.zoom}),q(z,Y,I)};function q(z,G,v){v===null?z.matrix.copy(G.matrixWorld):(z.matrix.copy(v.matrixWorld),z.matrix.invert(),z.matrix.multiply(G.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(G.projectionMatrix),z.projectionMatrixInverse.copy(G.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ha*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(z){return x[z]};let O=null;function k(z,G){if(h=G.getViewerPose(c||o),p=G,h!==null){let v=h.views;f!==null&&(t.setRenderTargetFramebuffer(C,f.framebuffer),t.setRenderTarget(C));let I=!1;v.length!==Y.cameras.length&&(Y.cameras.length=0,I=!0);for(let L=0;L<v.length;L++){let y=v[L],R=null;if(f!==null)R=f.getViewport(y);else{let T=d.getViewSubImage(u,y);R=T.viewport,L===0&&(t.setRenderTargetTextures(C,T.colorTexture,T.depthStencilTexture),t.setRenderTarget(C))}let b=Q[L];b===void 0&&(b=new vn,b.layers.enable(L),b.viewport=new Pe,Q[L]=b),b.matrix.fromArray(y.transform.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale),b.projectionMatrix.fromArray(y.projectionMatrix),b.projectionMatrixInverse.copy(b.projectionMatrix).invert(),b.viewport.set(R.x,R.y,R.width,R.height),L===0&&(Y.matrix.copy(b.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),I===!0&&Y.cameras.push(b)}let P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let L=d.getDepthInformation(v[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(P&&P.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let L=0;L<v.length;L++){let y=v[L].camera;if(y){let R=x[y];R||(R=new ho,x[y]=R);let b=d.getCameraImage(y);R.sourceTexture=b}}}}for(let v=0;v<M.length;v++){let I=S[v],P=M[v];I!==null&&P!==void 0&&P.update(I,G,c||o)}O&&O(z,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),p=null}let $=new Ef;$.setAnimationLoop(k),this.setAnimationLoop=function(z){O=z},this.dispose=function(){}}},O_=new pe,Of=new se;Of.set(-1,0,0,0,1,0,0,0,1);function B_(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Uh(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,w,E,C){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&f(m,x,C)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,w,E):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===fn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===fn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let w=t.get(x),E=w.envMap,C=w.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(C)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Of),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,w,E){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*w,m.scale.value=E*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,w){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===fn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let w=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z_(i,t,e,n){let s={},r={};function o(w,E){let C=E.program;n.uniformBlockBinding(w,C,s[w.id])}function a(w,E){let C=s[w.id];C===void 0&&(p(w),C=l(w),s[w.id]=C,w.addEventListener("dispose",m));let M=E.program;n.updateUBOMapping(w,M);let S=t.render.frame;r[w.id]!==S&&(c(w),r[w.id]=S)}function l(w){let E=i.createBuffer(),C=w.__size,M=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,C,M),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(w){let E=s[w.id],C=w.uniforms,M=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,g=C.length;S<g;S++){let A=C[S];if(Array.isArray(A))for(let H=0,F=A.length;H<F;H++)h(A[H],S,H,M);else h(A,S,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,E,C,M){if(u(w,E,C,M)===!0){let S=w.__offset,g=w.value;if(Array.isArray(g)){let A=0;for(let H=0;H<g.length;H++){let F=g[H],J=_(F,!0);d(F,w.__data,A),A+=J.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,w.__data)}}function d(w,E,C){typeof w=="number"||typeof w=="boolean"?E[C]=w:w.isMatrix3?(E[C]=w.elements[0],E[C+1]=w.elements[1],E[C+2]=w.elements[2],E[C+3]=0,E[C+4]=w.elements[3],E[C+5]=w.elements[4],E[C+6]=w.elements[5],E[C+7]=0,E[C+8]=w.elements[6],E[C+9]=w.elements[7],E[C+10]=w.elements[8],E[C+11]=0):ArrayBuffer.isView(w)?E.set(w.subarray(0,E.length-C),C):w.toArray(E,C)}function u(w,E,C,M){let S=w.value,g=E+"_"+C;if(Array.isArray(S)){M[g]===void 0&&(M[g]=[]);let A=M[g],H=!1;for(let F=0;F<S.length;F++)f(S[F],A,F)===!0&&(H=!0);return H}return f(S,M,g)}function f(w,E,C){if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:ArrayBuffer.isView(w)?E[C]=w.slice():E[C]=w.clone(),!0;{let M=E[C];if(typeof w=="number"||typeof w=="boolean"){if(M!==w)return E[C]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(M.equals(w)===!1)return M.copy(w),!0}}return!1}function p(w){let E=w.uniforms,C=0,M=16;for(let g=0,A=E.length;g<A;g++){let H=Array.isArray(E[g])?E[g]:[E[g]];for(let F=0,J=H.length;F<J;F++){let Q=H[F],Y=Array.isArray(Q.value)?Q.value:[Q.value],tt=Array.isArray(E[g])||Array.isArray(Q.value),rt=C;for(let st=0,at=Y.length;st<at;st++){let W=Y[st],q=_(W,tt),O=C%M,k=O%q.boundary,$=O+k;C+=k,$!==0&&M-$<q.storage&&(C+=M-$),st===0&&(rt=C),C+=q.storage}let nt=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new nt((C-rt)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=rt}}let S=C%M;return S>0&&(C+=M-S),w.__size=C,w.__cache={},this}function _(w,E){let C={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(C.boundary=4,C.storage=4):w.isVector2?(C.boundary=8,C.storage=8):w.isVector3||w.isColor?(C.boundary=16,C.storage=12):w.isVector4?(C.boundary=16,C.storage=16):w.isMatrix3?(C.boundary=16,C.storage=48):w.isMatrix4?(C.boundary=16,C.storage=64):w.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(C.boundary=16,C.storage=w.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",w),E===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function m(w){let E=w.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function x(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:x}}var G_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function V_(){return Si===null&&(Si=new oo(G_,16,16,ns,nn),Si.name="DFG_LUT",Si.minFilter=En,Si.magFilter=En,Si.wrapS=mi,Si.wrapT=mi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var ic=class{constructor(t={}){let{canvas:e=X0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Nn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([vl,_l,xl]),x=new Set([Nn,oi,gr,Cs,pl,ml]),w=new Uint32Array(4),E=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,S=null,g=[],A=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,J=!1,Q=null,Y=null,tt=null,rt=null;this._outputColorSpace=Be;let nt=0,st=0,at=null,W=-1,q=null,O=new Pe,k=new Pe,$=null,z=new Yt(0),G=0,v=e.width,I=e.height,P=1,U=null,N=null,L=new Pe(0,0,v,I),y=new Pe(0,0,v,I),R=!1,b=new Ki,T=new Ya,V=!1,j=!1,K=new pe,lt=new Z,ft=new Pe,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Vt(){return at===null?P:1}let it=n;function Ie(B,ot){return e.getContext(B,ot)}let oe,Me,At,qe,$t,ne,X,D,ct,Mt,_t,Et,Rt,mt,gt,Ct,Bt,et,pt,St,wt,Lt,Nt;try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),it===null){let ot="webgl2";if(it=Ie(ot,B),it===null)throw Ie(ot)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(B){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Kt("WebGLRenderer: "+B.message),B}function Qt(){oe=new Q1(it),oe.init(),wt=new D_(it,oe),Me=new V1(it,oe,t,wt),At=new L_(it,oe),Me.reversedDepthBuffer&&u&&At.buffers.depth.setReversed(!0),Y=it.createFramebuffer(),tt=it.createFramebuffer(),rt=it.createFramebuffer(),qe=new ex(it),$t=new __,ne=new N_(it,oe,At,$t,Me,wt,qe),X=new $1(F),D=new tm(it),Lt=new z1(it,D),ct=new j1(it,D,qe,Lt),Mt=new ix(it,ct,D,Lt,qe),et=new nx(it,Me,ne),gt=new k1($t),_t=new x_(F,X,oe,Me,Lt,gt),Et=new B_(F,$t),Rt=new y_,mt=new A_(oe),Bt=new B1(F,X,At,Mt,p,l),Ct=new I_(F,Mt,Me),Nt=new z_(it,qe,Me,At),pt=new G1(it,oe,qe),St=new tx(it,oe,qe),qe.programs=_t.programs,F.capabilities=Me,F.extensions=oe,F.properties=$t,F.renderLists=Rt,F.shadowMap=Ct,F.state=At,F.info=qe}_!==Nn&&(H=new rx(_,e.width,e.height,a,s,r));let bt=new Jh(F,it);this.xr=bt,this.getContext=function(){return it},this.getContextAttributes=function(){return it.getContextAttributes()},this.forceContextLoss=function(){let B=oe.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=oe.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(B){B===void 0||B===P||(P=B,this.setSize(v,I,!1))},this.getSize=function(B){return B.set(v,I)},this.setSize=function(B,ot,dt=!0){if(bt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}v=B,I=ot,e.width=Math.floor(B*P),e.height=Math.floor(ot*P),dt===!0&&(e.style.width=B+"px",e.style.height=ot+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,B,ot)},this.getDrawingBufferSize=function(B){return B.set(v*P,I*P).floor()},this.setDrawingBufferSize=function(B,ot,dt){v=B,I=ot,P=dt,e.width=Math.floor(B*dt),e.height=Math.floor(ot*dt),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,B,ot)},this.setEffects=function(B){if(_===Nn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let ot=0;ot<B.length;ot++)if(B[ot].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(O)},this.getViewport=function(B){return B.copy(L)},this.setViewport=function(B,ot,dt,ht){B.isVector4?L.set(B.x,B.y,B.z,B.w):L.set(B,ot,dt,ht),At.viewport(O.copy(L).multiplyScalar(Vt()).round())},this.getScissor=function(B){return B.copy(y)},this.setScissor=function(B,ot,dt,ht){B.isVector4?y.set(B.x,B.y,B.z,B.w):y.set(B,ot,dt,ht),At.scissor(k.copy(y).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return R},this.setScissorTest=function(B){At.setScissorTest(R=B)},this.setOpaqueSort=function(B){U=B},this.setTransparentSort=function(B){N=B},this.getClearColor=function(B){return B.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(B=!0,ot=!0,dt=!0){let ht=0;if(B){let ut=!1;if(at!==null){let Pt=at.texture.format;ut=m.has(Pt)}if(ut){let Pt=at.texture.type,zt=x.has(Pt),It=Bt.getClearColor(),Ft=Bt.getClearAlpha(),Zt=It.r,te=It.g,xe=It.b;zt?(w[0]=Zt,w[1]=te,w[2]=xe,w[3]=Ft,it.clearBufferuiv(it.COLOR,0,w)):(E[0]=Zt,E[1]=te,E[2]=xe,E[3]=Ft,it.clearBufferiv(it.COLOR,0,E))}else ht|=it.COLOR_BUFFER_BIT}ot&&(ht|=it.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(ht|=it.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&it.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),Q=B},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),H!==null&&H.dispose(),Bt.dispose(),Rt.dispose(),mt.dispose(),ne.dispose(),$t.dispose(),X.dispose(),Mt.dispose(),ct.dispose(),Lt.dispose(),Nt.dispose(),_t.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",_u),bt.removeEventListener("sessionend",vu),us.stop()};function ae(B){B.preventDefault(),eo("WebGLRenderer: Context Lost."),J=!0}function Xt(){eo("WebGLRenderer: Context Restored."),J=!1;let B=qe.autoReset,ot=Ct.enabled,dt=Ct.autoUpdate,ht=Ct.needsUpdate,ut=Ct.type;Qt(),qe.autoReset=B,Ct.enabled=ot,Ct.autoUpdate=dt,Ct.needsUpdate=ht,Ct.type=ut}function Dt(B){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function ce(B){let ot=B.target;ot.removeEventListener("dispose",ce),Ke(ot)}function Ke(B){Qn(B),$t.remove(B)}function Qn(B){let ot=$t.get(B).programs;ot!==void 0&&(ot.forEach(function(dt){_t.releaseProgram(dt)}),(B.isShaderMaterial||B.isNodeMaterial)&&_t.releaseShaderCache(B))}this.renderBufferDirect=function(B,ot,dt,ht,ut,Pt){ot===null&&(ot=yt);let zt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,It=Dd(B,ot,dt,ht,ut);At.setMaterial(ht,zt);let Ft=dt.index,Zt=1;if(ht.wireframe===!0){if(Ft=ct.getWireframeAttribute(dt),Ft===void 0)return;Zt=2}let te=dt.drawRange,xe=dt.attributes.position,kt=te.start*Zt,fe=(te.start+te.count)*Zt;Pt!==null&&(kt=Math.max(kt,Pt.start*Zt),fe=Math.min(fe,(Pt.start+Pt.count)*Zt)),Ft!==null?(kt=Math.max(kt,0),fe=Math.min(fe,Ft.count)):xe!=null&&(kt=Math.max(kt,0),fe=Math.min(fe,xe.count));let Ye=fe-kt;if(Ye<0||Ye===1/0)return;Lt.setup(ut,ht,It,dt,Ft);let Le,Re=pt;if(Ft!==null&&(Le=D.get(Ft),Re=St,Re.setIndex(Le)),ut.isMesh)ht.wireframe===!0?(At.setLineWidth(ht.wireframeLinewidth*Vt()),Re.setMode(it.LINES)):Re.setMode(it.TRIANGLES);else if(ut.isLine){let mn=ht.linewidth;mn===void 0&&(mn=1),At.setLineWidth(mn*Vt()),ut.isLineSegments?Re.setMode(it.LINES):ut.isLineLoop?Re.setMode(it.LINE_LOOP):Re.setMode(it.LINE_STRIP)}else ut.isPoints?Re.setMode(it.POINTS):ut.isSprite&&Re.setMode(it.TRIANGLES);if(ut.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Re.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let mn=ut._multiDrawStarts,Gt=ut._multiDrawCounts,wn=ut._multiDrawCount,Ee=Ft?D.get(Ft).bytesPerElement:1,fs=$t.get(ht).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)fs.setValue(it,"_gl_DrawID",gn),Re.render(mn[gn]/Ee,Gt[gn])}else if(ut.isInstancedMesh)Re.renderInstances(kt,Ye,ut.count);else if(dt.isInstancedBufferGeometry){let mn=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Gt=Math.min(dt.instanceCount,mn);Re.renderInstances(kt,Ye,Gt)}else Re.render(kt,Ye)};function xu(B,ot,dt,ht){Q!==null&&B.isNodeMaterial&&Q.setObject(ht,B),V===!0&&gt.setState(B,dt,!1),B.transparent===!0&&B.side===Se&&B.forceSinglePass===!1?(B.side=fn,B.needsUpdate=!0,Br(B,ot,ht),B.side=Zn,B.needsUpdate=!0,Br(B,ot,ht),B.side=Se):Br(B,ot,ht)}this.compile=function(B,ot,dt=null){dt===null&&(dt=B),Q!==null&&Q.renderStart(B,ot,dt),S=mt.get(dt),S.init(ot),A.push(S),dt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(ot.layers)&&(S.pushLight(ut),ut.castShadow&&S.pushShadow(ut))}),B!==dt&&B.traverseVisible(function(ut){ut.isLight&&ut.layers.test(ot.layers)&&(S.pushLight(ut),ut.castShadow&&S.pushShadow(ut))}),S.setupLights(),Q!==null&&Q.updateLights(S.state.lightsArray),j=this.localClippingEnabled,V=gt.init(this.clippingPlanes,j),V===!0&&gt.setGlobalState(this.clippingPlanes,ot),Q!==null&&Ct.render(S.state.shadowsArray,dt,ot);let ht=new Set;return B.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Pt=ut.material;if(Pt)if(Array.isArray(Pt))for(let zt=0;zt<Pt.length;zt++){let It=Pt[zt];xu(It,dt,ot,ut),ht.add(It)}else xu(Pt,dt,ot,ut),ht.add(Pt)}),S=A.pop(),Q!==null&&Q.renderEnd(),ht},this.compileAsync=function(B,ot,dt=null){let ht=this.compile(B,ot,dt);return new Promise(ut=>{function Pt(){if(ht.forEach(function(zt){let Ft=$t.get(zt).currentProgram;(Ft===void 0||Ft.isReady())&&ht.delete(zt)}),ht.size===0){ut(B);return}setTimeout(Pt,10)}oe.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Ec=null;function Ld(B){Ec&&Ec(B)}function _u(){us.stop()}function vu(){us.start()}let us=new Ef;us.setAnimationLoop(Ld),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(B){Ec=B,bt.setAnimationLoop(B),B===null?us.stop():us.start()},bt.addEventListener("sessionstart",_u),bt.addEventListener("sessionend",vu),this.render=function(B,ot){if(ot!==void 0&&ot.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;Q!==null&&Q.renderStart(B,ot);let dt=bt.enabled===!0&&bt.isPresenting===!0,ht=H!==null&&(at===null||dt)&&H.begin(F,at);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(ot),ot=bt.getCamera()),B.isScene===!0&&B.onBeforeRender(F,B,ot,at),S=mt.get(B,A.length),S.init(ot),S.state.textureUnits=ne.getTextureUnits(),A.push(S),K.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),ot.isArrayCamera?T.setFromArrayCamera(ot):b.setFromProjectionMatrix(K,Xn,ot.reversedDepth),j=this.localClippingEnabled,V=gt.init(this.clippingPlanes,j),M=Rt.get(B,g.length),M.init(),g.push(M),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let zt=F.xr.getDepthSensingMesh();zt!==null&&Cc(zt,ot,-1/0,F.sortObjects)}Cc(B,ot,0,F.sortObjects),M.finish(),Q!==null&&Q.updateLights(S.state.lightsArray),F.sortObjects===!0&&M.sort(U,N),vt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,vt&&Bt.addToRenderList(M,B),this.info.autoReset===!0&&this.info.reset(),V===!0&&gt.beginShadows();let ut=S.state.shadowsArray;if(Ct.render(ut,B,ot),V===!0&&gt.endShadows(),(ht&&H.hasRenderPass())===!1){let zt=M.opaque,It=M.transmissive;if(S.setupLights(),ot.isArrayCamera){let Ft=ot.cameras;if(It.length>0)for(let Zt=0,te=Ft.length;Zt<te;Zt++){let xe=Ft[Zt];Mu(zt,It,B,xe)}vt&&Bt.render(B);for(let Zt=0,te=Ft.length;Zt<te;Zt++){let xe=Ft[Zt];yu(M,B,xe,xe.viewport)}}else It.length>0&&Mu(zt,It,B,ot),vt&&Bt.render(B),yu(M,B,ot)}at!==null&&st===0&&(ne.updateMultisampleRenderTarget(at),ne.updateRenderTargetMipmap(at)),ht&&H.end(F),B.isScene===!0&&B.onAfterRender(F,B,ot),Lt.resetDefaultState(),W=-1,q=null,A.pop(),A.length>0?(S=A[A.length-1],ne.setTextureUnits(S.state.textureUnits),V===!0&&gt.setGlobalState(F.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?M=g[g.length-1]:M=null,Q!==null&&Q.renderEnd()};function Cc(B,ot,dt,ht){if(B.visible===!1)return;if(B.layers.test(ot.layers)){if(B.isGroup)dt=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(ot);else if(B.isLight)S.pushLight(B),B.castShadow&&S.pushShadow(B);else if(B.isSprite){let zt=ot.isArrayCamera?T:b;if(!B.frustumCulled||B.intersectsFrustum(zt)){ht&&ft.setFromMatrixPosition(B.matrixWorld).applyMatrix4(K);let It=Mt.update(B),Ft=B.material;Ft.visible&&M.push(B,It,Ft,dt,ft.z,null,ot)}}else if(B.isMesh||B.isLine||B.isPoints){let zt=ot.isArrayCamera?T:b;if(!B.frustumCulled||B.intersectsFrustum(zt)){let It=Mt.update(B),Ft=B.material;if(ht&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),ft.copy(B.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ft.copy(It.boundingSphere.center)),ft.applyMatrix4(B.matrixWorld).applyMatrix4(K)),Array.isArray(Ft)){let Zt=It.groups;for(let te=0,xe=Zt.length;te<xe;te++){let kt=Zt[te],fe=Ft[kt.materialIndex];fe&&fe.visible&&M.push(B,It,fe,dt,ft.z,kt,ot)}}else Ft.visible&&M.push(B,It,Ft,dt,ft.z,null,ot)}}}let Pt=B.children;for(let zt=0,It=Pt.length;zt<It;zt++)Cc(Pt[zt],ot,dt,ht)}function yu(B,ot,dt,ht){let{opaque:ut,transmissive:Pt,transparent:zt}=B;S.setupLightsView(dt),V===!0&&gt.setGlobalState(F.clippingPlanes,dt),ht&&At.viewport(O.copy(ht)),ut.length>0&&jo(ut,ot,dt),Pt.length>0&&jo(Pt,ot,dt),zt.length>0&&jo(zt,ot,dt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Mu(B,ot,dt,ht){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ht.id]===void 0){let kt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ht.id]=new Je(1,1,{generateMipmaps:!0,type:kt?nn:Nn,minFilter:Es,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Pt=S.state.transmissionRenderTarget[ht.id],zt=ht.viewport||O;Pt.setSize(zt.z*F.transmissionResolutionScale,zt.w*F.transmissionResolutionScale);let It=F.getRenderTarget(),Ft=F.getActiveCubeFace(),Zt=F.getActiveMipmapLevel();F.setRenderTarget(Pt),F.getClearColor(z),G=F.getClearAlpha(),G<1&&F.setClearColor(16777215,.5),F.clear(),vt&&Bt.render(dt);let te=F.toneMapping;F.toneMapping=yi;let xe=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),S.setupLightsView(ht),V===!0&&gt.setGlobalState(F.clippingPlanes,ht),jo(B,dt,ht),ne.updateMultisampleRenderTarget(Pt),ne.updateRenderTargetMipmap(Pt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let fe=0,Ye=ot.length;fe<Ye;fe++){let Le=ot[fe],{object:Re,geometry:mn,material:Gt,group:wn}=Le;if(Gt.side===Se&&Re.layers.test(ht.layers)){let Ee=Gt.side;Gt.side=fn,Gt.needsUpdate=!0,Su(Re,dt,ht,mn,Gt,wn),Gt.side=Ee,Gt.needsUpdate=!0,kt=!0}}kt===!0&&(ne.updateMultisampleRenderTarget(Pt),ne.updateRenderTargetMipmap(Pt))}F.setRenderTarget(It,Ft,Zt),F.setClearColor(z,G),xe!==void 0&&(ht.viewport=xe),F.toneMapping=te}function jo(B,ot,dt){let ht=ot.isScene===!0?ot.overrideMaterial:null;for(let ut=0,Pt=B.length;ut<Pt;ut++){let zt=B[ut],{object:It,geometry:Ft,group:Zt}=zt,te=zt.material;te.allowOverride===!0&&ht!==null&&(te=ht),It.layers.test(dt.layers)&&Su(It,ot,dt,Ft,te,Zt)}}function Su(B,ot,dt,ht,ut,Pt){Q!==null&&ut.isNodeMaterial&&Q.setObject(B,ut),B.onBeforeRender(F,ot,dt,ht,ut,Pt),B.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ut.onBeforeRender(F,ot,dt,ht,B,Pt),ut.transparent===!0&&ut.side===Se&&ut.forceSinglePass===!1?(ut.side=fn,ut.needsUpdate=!0,F.renderBufferDirect(dt,ot,ht,ut,B,Pt),ut.side=Zn,ut.needsUpdate=!0,F.renderBufferDirect(dt,ot,ht,ut,B,Pt),ut.side=Se):F.renderBufferDirect(dt,ot,ht,ut,B,Pt),B.onAfterRender(F,ot,dt,ht,ut,Pt)}function bu(B){let ot=0;for(let dt of B)dt.texture!==null&&ot++;return ot}function Br(B,ot,dt){ot.isScene!==!0&&(ot=yt);let ht=$t.get(B),ut=S.state.lights,Pt=S.state.shadowsArray,zt=ut.state.version,It=_t.getParameters(B,ut.state,Pt,ot,dt,S.state.lightProbeGridArray),Ft=_t.getProgramCacheKey(It),Zt=ht.programs;ht.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?ot.environment:null,ht.fog=ot.fog;let te=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;ht.envMap=X.get(B.envMap||ht.environment,te),ht.envMapRotation=ht.environment!==null&&B.envMap===null?ot.environmentRotation:B.envMapRotation,Zt===void 0&&(B.addEventListener("dispose",ce),Zt=new Map,ht.programs=Zt,ht.programVariants=new Map);let xe=Zt.get(Ft);if(xe!==void 0){if(ht.currentProgram===xe&&ht.lightsStateVersion===zt)return wu(B,It),xe}else It.uniforms=_t.getUniforms(B),Q!==null&&B.isNodeMaterial&&Q.build(B,dt,It),B.onBeforeCompile(It,F),xe=_t.acquireProgram(It,Ft),Zt.set(Ft,xe),ht.uniforms=It.uniforms;let kt=ht.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(kt.clippingPlanes=gt.uniform),wu(B,It),ht.needsLights=Fd(B),ht.lightsStateVersion=zt,ht.needsLights&&(kt.ambientLightColor.value=ut.state.ambient,kt.sunLights.value=ut.state.sun,kt.sunLightShadows.value=ut.state.sunShadow,kt.directionalLights.value=ut.state.directional,kt.directionalLightShadows.value=ut.state.directionalShadow,kt.spotLights.value=ut.state.spot,kt.spotLightShadows.value=ut.state.spotShadow,kt.rectAreaLights.value=ut.state.rectArea,kt.ltc_1.value=ut.state.rectAreaLTC1,kt.ltc_2.value=ut.state.rectAreaLTC2,kt.pointLights.value=ut.state.point,kt.pointLightShadows.value=ut.state.pointShadow,kt.hemisphereLights.value=ut.state.hemi,kt.sunShadowMatrix.value=ut.state.sunShadowMatrix,kt.sunShadowCascade.value=ut.state.sunShadowCascade,kt.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,kt.spotLightMatrix.value=ut.state.spotLightMatrix,kt.spotLightMap.value=ut.state.spotLightMap,kt.pointShadowMatrix.value=ut.state.pointShadowMatrix),ht.numLightProbeGrids=bu(S.state.lightProbeGridArray),ht.currentProgram=xe,ht.uniformsList=null,xe}function Nd(B,ot,dt,ht,ut){let Pt=$t.get(B),zt=Pt.currentProgram.id+","+ht+","+ut,It=Pt.programVariants.get(zt);return It===void 0?(It=Br(B,ot,dt),Pt.programVariants.set(zt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=ht,Pt.toneMapping=ut),It}function Tu(B){if(B.uniformsList===null){let ot=B.currentProgram.getUniforms();B.uniformsList=xr.seqWithValue(ot.seq,B.uniforms)}return B.uniformsList}function wu(B,ot){let dt=$t.get(B);dt.outputColorSpace=ot.outputColorSpace,dt.batching=ot.batching,dt.batchingColor=ot.batchingColor,dt.instancing=ot.instancing,dt.instancingColor=ot.instancingColor,dt.instancingMorph=ot.instancingMorph,dt.skinning=ot.skinning,dt.morphTargets=ot.morphTargets,dt.morphNormals=ot.morphNormals,dt.morphColors=ot.morphColors,dt.morphTargetsCount=ot.morphTargetsCount,dt.numClippingPlanes=ot.numClippingPlanes,dt.numIntersection=ot.numClipIntersection,dt.vertexAlphas=ot.vertexAlphas,dt.vertexTangents=ot.vertexTangents,dt.toneMapping=ot.toneMapping}function Dd(B,ot,dt,ht,ut){ot.isScene!==!0&&(ot=yt),ne.resetTextureUnits();let Pt=ot.fog,zt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?ot.environment:null,It=at===null?F.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:de.workingColorSpace,Ft=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,Zt=X.get(ht.envMap||zt,Ft),te=ht.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,xe=!!dt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),kt=!!dt.morphAttributes.position,fe=!!dt.morphAttributes.normal,Ye=!!dt.morphAttributes.color,Le=yi;ht.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Le=F.toneMapping);let Re=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,mn=Re!==void 0?Re.length:0,Gt=$t.get(ht),wn=S.state.lights;if(V===!0&&(j===!0||B!==q)){let Fe=B===q&&ht.id===W;gt.setState(ht,B,Fe)}let Ee=!1,fs=!1;ht.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==wn.state.version||ut.isBatchedMesh&&Gt.batching===!1||!ut.isBatchedMesh&&Gt.batching===!0||ut.isBatchedMesh&&Gt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Gt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Gt.instancing===!1||!ut.isInstancedMesh&&Gt.instancing===!0||ut.isSkinnedMesh&&Gt.skinning===!1||!ut.isSkinnedMesh&&Gt.skinning===!0||ut.isInstancedMesh&&Gt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Gt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Gt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Gt.instancingMorph===!1&&ut.morphTexture!==null||Gt.envMap!==Zt||ht.fog===!0&&Gt.fog!==Pt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==gt.numPlanes||Gt.numIntersection!==gt.numIntersection)||Gt.vertexAlphas!==te||Gt.vertexTangents!==xe||Gt.morphTargets!==kt||Gt.morphNormals!==fe||Gt.morphColors!==Ye||Gt.morphTargetsCount!==mn||Gt.numLightProbeGrids!==bu(S.state.lightProbeGridArray)?Ee=!0:(Gt.outputColorSpace!==It||Gt.toneMapping!==Le)&&(fs=!0):(Ee=!0,Gt.__version=ht.version);let gn=Gt.currentProgram;(Ee===!0||fs===!0)&&(gn=fs===!0?Nd(ht,ot,ut,It,Le):Br(ht,ot,ut),Q&&ht.isNodeMaterial&&Q.onUpdateProgram(ht,gn,Gt));let ta=!1,Hi=!1,ds=!1,Te=gn.getUniforms(),ln=Gt.uniforms;if(At.useProgram(gn.program)&&(ta=!0,Hi=!0,ds=!0),ht.id!==W&&(W=ht.id,Hi=!0),ta||q!==B){At.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Te.setValue(it,"projectionMatrix",B.projectionMatrix),Te.setValue(it,"viewMatrix",B.matrixWorldInverse);let en=Te.map.cameraPosition;en!==void 0&&en.setValue(it,lt.setFromMatrixPosition(B.matrixWorld)),Me.logarithmicDepthBuffer&&Te.setValue(it,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Te.setValue(it,"isOrthographic",B.isOrthographicCamera===!0),q!==B&&(q=B,Hi=!0,ds=!0)}if(Gt.needsLights&&(wn.state.sunShadowMap.length>0&&Te.setValue(it,"sunShadowMap",wn.state.sunShadowMap,ne),wn.state.directionalShadowMap.length>0&&Te.setValue(it,"directionalShadowMap",wn.state.directionalShadowMap,ne),wn.state.spotShadowMap.length>0&&Te.setValue(it,"spotShadowMap",wn.state.spotShadowMap,ne),wn.state.pointShadowMap.length>0&&Te.setValue(it,"pointShadowMap",wn.state.pointShadowMap,ne)),ut.isSkinnedMesh){Te.setOptional(it,ut,"bindMatrix"),Te.setOptional(it,ut,"bindMatrixInverse");let Fe=ut.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Te.setValue(it,"boneTexture",Fe.boneTexture,ne))}ut.isBatchedMesh&&(Te.setOptional(it,ut,"batchingTexture"),Te.setValue(it,"batchingTexture",ut._matricesTexture,ne),Te.setOptional(it,ut,"batchingIdTexture"),Te.setValue(it,"batchingIdTexture",ut._indirectTexture,ne),Te.setOptional(it,ut,"batchingColorTexture"),ut._colorsTexture!==null&&Te.setValue(it,"batchingColorTexture",ut._colorsTexture,ne));let jn=dt.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&et.update(ut,dt,gn),(Hi||Gt.receiveShadow!==ut.receiveShadow)&&(Gt.receiveShadow=ut.receiveShadow,Te.setValue(it,"receiveShadow",ut.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&ot.environment!==null&&(ln.envMapIntensity.value=ot.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=V_()),Hi){if(Te.setValue(it,"toneMappingExposure",F.toneMappingExposure),Gt.needsLights&&Ud(ln,ds),Pt&&ht.fog===!0&&Et.refreshFogUniforms(ln,Pt),Et.refreshMaterialUniforms(ln,ht,P,I,S.state.transmissionRenderTarget[B.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Fe=C,en=0;for(let fi of S.state.lightProbeGridArray)fi.texture!==null&&(Fe.textures[en]=fi.texture,Fe.min[en]=fi.boundingBox.min,Fe.max[en]=fi.boundingBox.max,Fe.resolution[en]=fi.resolution,Fe.intensity[en]=fi.intensity,en++);for(let fi in Fe)Fe[fi].length=en;ln.probesSH.value=Fe.textures,ln.probesMin.value=Fe.min,ln.probesMax.value=Fe.max,ln.probesResolution.value=Fe.resolution,ln.probesIntensity.value=Fe.intensity}xr.upload(it,Tu(Gt),ln,ne)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(xr.upload(it,Tu(Gt),ln,ne),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Te.setValue(it,"center",ut.center),Te.setValue(it,"modelViewMatrix",ut.modelViewMatrix),Te.setValue(it,"normalMatrix",ut.normalMatrix),Te.setValue(it,"modelMatrix",ut.matrixWorld),ht.uniformsGroups!==void 0){let Fe=ht.uniformsGroups;for(let en=0,fi=Fe.length;en<fi;en++){let Eu=Fe[en];Nt.update(Eu,gn),Nt.bind(Eu,gn)}}return gn}function Ud(B,ot){B.ambientLightColor.needsUpdate=ot,B.sunLights.needsUpdate=ot,B.sunLightShadows.needsUpdate=ot,B.directionalLights.needsUpdate=ot,B.directionalLightShadows.needsUpdate=ot,B.pointLights.needsUpdate=ot,B.pointLightShadows.needsUpdate=ot,B.spotLights.needsUpdate=ot,B.spotLightShadows.needsUpdate=ot,B.rectAreaLights.needsUpdate=ot,B.hemisphereLights.needsUpdate=ot}function Fd(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return st},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(B,ot,dt){let ht=$t.get(B);ht.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),$t.get(B.texture).__webglTexture=ot,$t.get(B.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:dt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,ot){let dt=$t.get(B);dt.__webglFramebuffer=ot,dt.__useDefaultFramebuffer=ot===void 0},this.setRenderTarget=function(B,ot=0,dt=0){at=B,nt=ot,st=dt;let ht=null,ut=!1,Pt=!1;if(B){let It=$t.get(B);if(It.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(it.FRAMEBUFFER,It.__webglFramebuffer),O.copy(B.viewport),k.copy(B.scissor),$=B.scissorTest,At.viewport(O),At.scissor(k),At.setScissorTest($),W=-1;return}else if(It.__webglFramebuffer===void 0)ne.setupRenderTarget(B);else if(It.__hasExternalTextures)ne.rebindTextures(B,$t.get(B.texture).__webglTexture,$t.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let te=B.depthTexture;if(It.__boundDepthTexture!==te){if(te!==null&&$t.has(te)&&(B.width!==te.image.width||B.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(B)}}let Ft=B.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Pt=!0);let Zt=$t.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Zt[ot])?ht=Zt[ot][dt]:ht=Zt[ot],ut=!0):B.samples>0&&ne.useMultisampledRTT(B)===!1?ht=$t.get(B).__webglMultisampledFramebuffer:Array.isArray(Zt)?ht=Zt[dt]:ht=Zt,O.copy(B.viewport),k.copy(B.scissor),$=B.scissorTest}else O.copy(L).multiplyScalar(P).round(),k.copy(y).multiplyScalar(P).round(),$=R;if(dt!==0&&(ht=Y),At.bindFramebuffer(it.FRAMEBUFFER,ht)&&At.drawBuffers(B,ht),At.viewport(O),At.scissor(k),At.setScissorTest($),ut){let It=$t.get(B.texture);it.framebufferTexture2D(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_CUBE_MAP_POSITIVE_X+ot,It.__webglTexture,dt)}else if(Pt){let It=ot;for(let Ft=0;Ft<B.textures.length;Ft++){let Zt=$t.get(B.textures[Ft]);it.framebufferTextureLayer(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0+Ft,Zt.__webglTexture,dt,It)}}else if(B!==null&&dt!==0){let It=$t.get(B.texture);it.framebufferTexture2D(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,It.__webglTexture,dt)}W=-1};function Au(B){let ot=$t.get(B);return(ot.__readFormat!==B.format||ot.__readType!==B.type)&&(ot.__readFormat=B.format,ot.__readType=B.type,ot.__formatReadable=Me.textureFormatReadable(B.format),ot.__typeReadable=Me.textureTypeReadable(B.type)),ot}this.readRenderTargetPixels=function(B,ot,dt,ht,ut,Pt,zt,It=0){if(!(B&&B.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=$t.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Zt=At.getBoundFramebuffer(it.READ_FRAMEBUFFER);At.bindFramebuffer(it.READ_FRAMEBUFFER,Ft);try{let te=B.textures[It],xe=te.format,kt=te.type;B.textures.length>1&&it.readBuffer(it.COLOR_ATTACHMENT0+It);let fe=Au(te);if(fe.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=B.width-ht&&dt>=0&&dt<=B.height-ut&&it.readPixels(ot,dt,ht,ut,wt.convert(xe),wt.convert(kt),Pt)}finally{At.bindFramebuffer(it.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(B,ot,dt,ht,ut,Pt,zt,It=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=$t.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(ot>=0&&ot<=B.width-ht&&dt>=0&&dt<=B.height-ut){let Zt=At.getBoundFramebuffer(it.READ_FRAMEBUFFER);At.bindFramebuffer(it.READ_FRAMEBUFFER,Ft);let te=B.textures[It],xe=te.format,kt=te.type;B.textures.length>1&&it.readBuffer(it.COLOR_ATTACHMENT0+It);let fe=Au(te);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=it.createBuffer();it.bindBuffer(it.PIXEL_PACK_BUFFER,Ye),it.bufferData(it.PIXEL_PACK_BUFFER,Pt.byteLength,it.STREAM_READ),it.readPixels(ot,dt,ht,ut,wt.convert(xe),wt.convert(kt),0),it.bindBuffer(it.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(it.READ_FRAMEBUFFER,Zt);let Le=it.fenceSync(it.SYNC_GPU_COMMANDS_COMPLETE,0);return it.flush(),await Y0(it,Le,4),it.bindBuffer(it.PIXEL_PACK_BUFFER,Ye),it.getBufferSubData(it.PIXEL_PACK_BUFFER,0,Pt),it.bindBuffer(it.PIXEL_PACK_BUFFER,null),it.deleteBuffer(Ye),it.deleteSync(Le),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,ot=null,dt=0){let ht=Math.pow(2,-dt),ut=Math.floor(B.image.width*ht),Pt=Math.floor(B.image.height*ht),zt=ot!==null?ot.x:0,It=ot!==null?ot.y:0;ne.setTexture2D(B,0),At.activeTexture(it.TEXTURE0),it.copyTexSubImage2D(it.TEXTURE_2D,dt,0,0,zt,It,ut,Pt),At.unbindTexture()},this.copyTextureToTexture=function(B,ot,dt=null,ht=null,ut=0,Pt=0){let zt,It,Ft,Zt,te,xe,kt,fe,Ye,Le=B.isCompressedTexture?B.mipmaps[Pt]:B.image;if(dt!==null)zt=dt.max.x-dt.min.x,It=dt.max.y-dt.min.y,Ft=dt.isBox3?dt.max.z-dt.min.z:1,Zt=dt.min.x,te=dt.min.y,xe=dt.isBox3?dt.min.z:0;else{let Te=Math.pow(2,-ut);zt=Math.floor(B.width*Te),It=Math.floor(B.height*Te),B.isDataArrayTexture?Ft=Le.depth:B.isData3DTexture?Ft=Math.floor(Le.depth*Te):Ft=1,Zt=0,te=0,xe=0}ht!==null?(kt=ht.x,fe=ht.y,Ye=ht.z):(kt=0,fe=0,Ye=0);let Re=wt.convert(ot.format),mn=wt.convert(ot.type),Gt;ot.isData3DTexture?(ne.setTexture3D(ot,0),Gt=it.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?(ne.setTexture2DArray(ot,0),Gt=it.TEXTURE_2D_ARRAY):(ne.setTexture2D(ot,0),Gt=it.TEXTURE_2D),At.activeTexture(it.TEXTURE0),At.pixelStorei(it.UNPACK_FLIP_Y_WEBGL,ot.flipY),At.pixelStorei(it.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),At.pixelStorei(it.UNPACK_ALIGNMENT,ot.unpackAlignment);let wn=At.getParameter(it.UNPACK_ROW_LENGTH),Ee=At.getParameter(it.UNPACK_IMAGE_HEIGHT),fs=At.getParameter(it.UNPACK_SKIP_PIXELS),gn=At.getParameter(it.UNPACK_SKIP_ROWS),ta=At.getParameter(it.UNPACK_SKIP_IMAGES);At.pixelStorei(it.UNPACK_ROW_LENGTH,Le.width),At.pixelStorei(it.UNPACK_IMAGE_HEIGHT,Le.height),At.pixelStorei(it.UNPACK_SKIP_PIXELS,Zt),At.pixelStorei(it.UNPACK_SKIP_ROWS,te),At.pixelStorei(it.UNPACK_SKIP_IMAGES,xe);let Hi=B.isDataArrayTexture||B.isData3DTexture,ds=ot.isDataArrayTexture||ot.isData3DTexture;if(B.isDepthTexture){let Te=$t.get(B),ln=$t.get(ot),jn=$t.get(Te.__renderTarget),Fe=$t.get(ln.__renderTarget);At.bindFramebuffer(it.READ_FRAMEBUFFER,jn.__webglFramebuffer),At.bindFramebuffer(it.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let en=0;en<Ft;en++)Hi&&(it.framebufferTextureLayer(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,$t.get(B).__webglTexture,ut,xe+en),it.framebufferTextureLayer(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,$t.get(ot).__webglTexture,Pt,Ye+en)),it.blitFramebuffer(Zt,te,Zt+zt,te+It,kt,fe,kt+zt,fe+It,it.DEPTH_BUFFER_BIT,it.NEAREST);At.bindFramebuffer(it.READ_FRAMEBUFFER,null),At.bindFramebuffer(it.DRAW_FRAMEBUFFER,null)}else if(ut!==0||B.isRenderTargetTexture||$t.has(B)){let Te=$t.get(B),ln=$t.get(ot);At.bindFramebuffer(it.READ_FRAMEBUFFER,tt),At.bindFramebuffer(it.DRAW_FRAMEBUFFER,rt);for(let jn=0;jn<Ft;jn++)Hi?it.framebufferTextureLayer(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,Te.__webglTexture,ut,xe+jn):it.framebufferTexture2D(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,Te.__webglTexture,ut),ds?it.framebufferTextureLayer(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,ln.__webglTexture,Pt,Ye+jn):it.framebufferTexture2D(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,ln.__webglTexture,Pt),ut!==0?it.blitFramebuffer(Zt,te,Zt+zt,te+It,kt,fe,kt+zt,fe+It,it.COLOR_BUFFER_BIT,it.NEAREST):ds?it.copyTexSubImage3D(Gt,Pt,kt,fe,Ye+jn,Zt,te,zt,It):it.copyTexSubImage2D(Gt,Pt,kt,fe,Zt,te,zt,It);At.bindFramebuffer(it.READ_FRAMEBUFFER,null),At.bindFramebuffer(it.DRAW_FRAMEBUFFER,null)}else ds?B.isDataTexture||B.isData3DTexture?it.texSubImage3D(Gt,Pt,kt,fe,Ye,zt,It,Ft,Re,mn,Le.data):ot.isCompressedArrayTexture?it.compressedTexSubImage3D(Gt,Pt,kt,fe,Ye,Le.width,Le.height,Ft,Re,Le.data):it.texSubImage3D(Gt,Pt,kt,fe,Ye,zt,It,Ft,Re,mn,Le):B.isDataTexture?it.texSubImage2D(it.TEXTURE_2D,Pt,kt,fe,zt,It,Re,mn,Le.data):B.isCompressedTexture?it.compressedTexSubImage2D(it.TEXTURE_2D,Pt,kt,fe,Le.width,Le.height,Re,Le.data):it.texSubImage2D(it.TEXTURE_2D,Pt,kt,fe,zt,It,Re,mn,Le);At.pixelStorei(it.UNPACK_ROW_LENGTH,wn),At.pixelStorei(it.UNPACK_IMAGE_HEIGHT,Ee),At.pixelStorei(it.UNPACK_SKIP_PIXELS,fs),At.pixelStorei(it.UNPACK_SKIP_ROWS,gn),At.pixelStorei(it.UNPACK_SKIP_IMAGES,ta),Pt===0&&ot.generateMipmaps===!0&&ot.mipmapsAutoUpdate===!0&&it.generateMipmap(Gt),At.unbindTexture()},this.initRenderTarget=function(B){$t.get(B).__webglFramebuffer===void 0&&ne.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?ne.setTextureCube(B,0):B.isData3DTexture?ne.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ne.setTexture2DArray(B,0):ne.setTexture2D(B,0),At.unbindTexture()},this.resetState=function(){nt=0,st=0,at=null,At.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},k_=new bs(-1,1,1,-1,0,1),Kh=class extends _e{constructor(){super(),this.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ht([0,2,0,0,2,0],2))}},H_=new Kh,ss=class{constructor(t){this._mesh=new ie(H_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,k_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var oc=class extends kn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=zi.clone(t.uniforms),this.material=new je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ss(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wo=class extends kn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ac=class extends kn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var lc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new xt);this._width=n.width,this._height=n.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oc(Mr),this.copyPass.material.blending=Fi,this.timer=new wo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Wo!==void 0&&(o instanceof Wo?n=!0:o instanceof ac&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var cc=class extends kn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Yt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Bf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Sr=class i extends kn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new xt(t.x,t.y):new xt(256,256),this.clearColor=new Yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(r,o,{type:nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Je(r,o,{type:nn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Je(r,o,{type:nn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Bf;this.highPassUniforms=zi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new je({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new xt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zi.clone(Mr.uniforms),this.blendMaterial=new je({uniforms:this.copyUniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader,premultipliedAlpha:!0,blending:Oi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Yt,this._oldClearAlpha=1,this._basic=new Bn,this._fsQuad=new ss(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new je({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new xt(.5,.5)},direction:{value:new xt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new je({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Sr.BlurDirectionX=new xt(1,0);Sr.BlurDirectionY=new xt(0,1);var Xo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var hc=class extends kn{constructor(){super(),this.isOutputPass=!0,this.uniforms=zi.clone(Xo.uniforms),this.material=new ur({name:Xo.name,uniforms:this.uniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader}),this._fsQuad=new ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},de.getTransfer(this._outputColorSpace)===Ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Eo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Co?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===As?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Po&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qo=new Z;function Jn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;qo.copy(t),qo[n]=0,qo.normalize();let c=.5*o/(o+a),h=1-qo.angleTo(i)/l;return Math.sign(qo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var br=class i extends Ze{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new Z,c=new Z,h=new Z(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,_=new Z,m=.5/o;for(let x=0,w=0;x<d.length;x+=3,w+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[x+0]=h.x*Math.sign(l.x)+c.x*r,d[x+1]=h.y*Math.sign(l.y)+c.y*r,d[x+2]=h.z*Math.sign(l.z)+c.z*r,u[x+0]=c.x,u[x+1]=c.y,u[x+2]=c.z,Math.floor(x/p)){case 0:_.set(1,0,0),f[w+0]=Jn(_,c,"z","y",r,n),f[w+1]=1-Jn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[w+0]=1-Jn(_,c,"z","y",r,n),f[w+1]=1-Jn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[w+0]=1-Jn(_,c,"x","z",r,t),f[w+1]=Jn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[w+0]=1-Jn(_,c,"x","z",r,t),f[w+1]=1-Jn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[w+0]=1-Jn(_,c,"x","y",r,t),f[w+1]=1-Jn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[w+0]=Jn(_,c,"x","y",r,t),f[w+1]=1-Jn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Tr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _e;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=zf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);let p=zf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function zf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Rn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new yn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);a.setComponent(u+d,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var kf=new Float64Array(1),Gf=new Int32Array(kf.buffer);function Hf(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let S of n)s+=S.itemSize;let r=n.length>0?n[0].count:0,o=e?e.count:r,a=t*.5,l=Math.pow(10,Math.log10(1/t)),c=a*l,h=new Float64Array(r*s),d=0;for(let S of n){let g=S.itemSize;for(let A=0;A<r;A++)for(let H=0;H<g;H++){let F=Math.trunc(S.getComponent(A,H)*l+c)+0;h[A*s+d+H]=F===F?F:.5}d+=g}let u=1;for(;u<r*2;)u<<=1;let f=u-1,p=new Uint32Array(u).fill(4294967295),_=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),x=new Uint32Array(o),w=0;for(let S=0;S<o;S++){let g=e?e.getX(S):S,A=_[g];if(A===4294967295){let H=g*s,F=-2128831035;for(let Q=0;Q<s;Q++)kf[0]=h[H+Q],F^=Gf[0]^Gf[1],F=Math.imul(F,2654435761),F^=F>>>16;F=Math.imul(F,2246822507),F^=F>>>13,F=Math.imul(F,3266489909),F^=F>>>16;let J=F&f;for(;;){let Q=p[J];if(Q===4294967295){m[w]=g,A=w++,p[J]=g;break}let Y=Q*s,tt=!0;for(let rt=0;rt<s;rt++)if(h[Y+rt]!==h[H+rt]){tt=!1;break}if(tt){A=_[Q];break}J=J+1&f}_[g]=A}x[S]=A}let E=m.subarray(0,w),C=new Map,M=i.clone();for(let S in i.attributes)M.setAttribute(S,Vf(i.attributes[S],E,C));for(let S in i.morphAttributes)M.morphAttributes[S]=i.morphAttributes[S].map(g=>Vf(g,E,C));return M.setIndex(w>65535?new ys(x.buffer,1):new vs(x,1)),M}function Vf(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?e.get(s):void 0;if(o===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&e.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}var $h=(()=>{try{let i=new URLSearchParams(location.search).get("q");if(i==="cao"||i==="nhe")return localStorage.setItem("nt.q",i),i;let t=localStorage.getItem("nt.q");if(t==="cao"||t==="nhe")return t}catch{}return matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"nhe":"cao"})(),Ot=$h==="nhe";var Wf=11,Tt=()=>(Wf=Wf*16807%2147483647)/2147483647;function Qh(i,t,e,n){let s=new Float32Array(i.length),r=new Float32Array(i.length),o=2*n+1;for(let a=0;a<e;a++){let l=0;for(let c=-n;c<=n;c++)l+=i[a*t+Math.min(t-1,Math.max(0,c))];for(let c=0;c<t;c++)s[a*t+c]=l/o,l+=i[a*t+Math.min(t-1,c+n+1)]-i[a*t+Math.max(0,c-n)]}for(let a=0;a<t;a++){let l=0;for(let c=-n;c<=n;c++)l+=s[Math.min(e-1,Math.max(0,c))*t+a];for(let c=0;c<e;c++)r[c*t+a]=l/o,l+=s[Math.min(e-1,c+n+1)*t+a]-s[Math.max(0,c-n)*t+a]}return r}function an(i,t,e,n={}){let s=Math.round(i*(Ot?230:380)),r=Math.round(t*(Ot?230:380)),o=s/i,a=document.createElement("canvas");a.width=s,a.height=r;let l=a.getContext("2d",{willReadFrequently:!0});l.fillStyle="#000",l.fillRect(0,0,s,r),l.lineCap=l.lineJoin="round",e(l,s,r,o);let c=l.getImageData(0,0,s,r).data,h=new Float32Array(s*r);for(let g=0;g<s*r;g++)h[g]=c[g*4]/255;let d=Qh(Qh(h,s,r,Ot?2:3),s,r,Ot?1:2),u=Qh(h,s,r,Ot?5:8),f=l.createImageData(s,r),p=l.createImageData(s,r),_=l.createImageData(s,r);for(let g=0;g<s*r;g++){let A=Math.min(1,Math.max(0,(h[g]-.06)*5)),H=Math.max(.35,Math.min(1.15,1+(d[g]-u[g])*1.6)),F=[255*H,196*H,84*H],J=A<1?1-Math.min(.5,u[g]*.9):1,Q=[112*J,9*J,7*J];for(let Y=0;Y<3;Y++){let tt=Math.min(255,Q[Y]*(1-A)+F[Y]*A);f.data[g*4+Y]=tt,_.data[g*4+Y]=tt*(A>.5?.16:.05)}p.data[g*4+1]=255*(.24*(1-A)+.3*A),p.data[g*4+2]=255*.92*A,f.data[g*4+3]=p.data[g*4+3]=_.data[g*4+3]=255}let m=(g,A)=>{let H=document.createElement("canvas");H.width=s,H.height=r,H.getContext("2d").putImageData(g,0,0);let F=new hn(H);return A&&(F.colorSpace=Be),F.anisotropy=8,F},x=m(p),w=new tn({map:m(f,1),roughnessMap:x,metalnessMap:x,roughness:1,metalness:1,emissive:16777215,emissiveMap:m(_,1),clearcoat:.35,clearcoatRoughness:.2,side:Se});if(n.cut){let g=document.createElement("canvas");g.width=s,g.height=r;let A=g.getContext("2d");A.fillStyle="#000",A.fillRect(0,0,s,r),A.fillStyle="#fff",A.beginPath(),n.cut(A,s,r,o),A.fill(),w.alphaMap=new hn(g),w.alphaTest=.5}let E=new Ce(i,t,Math.round(i*(Ot?45:110)),Math.round(t*(Ot?45:110))),C=E.attributes.position,M=E.attributes.uv;for(let g=0;g<C.count;g++){let A=Math.min(s-1,Math.floor(M.getX(g)*s)),H=Math.min(r-1,Math.floor((1-M.getY(g))*r));C.setZ(g,d[H*s+A]*(n.depth||.07))}E.computeVertexNormals();let S=new ie(E,w);return S.castShadow=S.receiveShadow=!n.cut,S}var on=i=>"rgb("+i+","+i+","+i+")";function Ps(i,t,e,n,s,r,o,a=0){i.strokeStyle=on(o);for(let l=0;l<46;l++){let c=h=>{let d=a+s*h*.19,u=n*(1-h/52);return[t+Math.cos(d)*u,e+Math.sin(d)*u]};i.lineWidth=r*(1-l/56),i.beginPath(),i.moveTo(...c(l)),i.lineTo(...c(l+1)),i.stroke()}}function wr(i,t,e,n,s,r,o){i.save(),i.translate(t,e),i.rotate(n),i.fillStyle=on(o),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(s*.3,-r,s*.8,-r*.7,s,0),i.bezierCurveTo(s*.8,r*.7,s*.3,r,0,0),i.fill(),i.strokeStyle=on(Math.round(o*.45)),i.lineWidth=Math.max(1.5,r*.12),i.beginPath(),i.moveTo(s*.15,0),i.lineTo(s*.78,0),i.stroke(),i.restore()}function ci(i,t,e,n){for(let s=0;s<12;s++)wr(i,t,e,s*Math.PI/6,n,n*.34,170);for(let s=0;s<8;s++)wr(i,t,e,s*Math.PI/4+.4,n*.66,n*.27,235);i.fillStyle=on(255),i.beginPath(),i.arc(t,e,n*.2,0,7),i.fill()}function bn(i,t,e,n,s,r,o){let a=n-t,l=s-e,c=Math.hypot(a,l),h=a/c,d=l/c,u=p=>{let _=Math.sin(p*o*Math.PI)*r;return[t+a*p-d*_,e+l*p+h*_]};i.strokeStyle=on(190),i.lineWidth=r*.3,i.beginPath();for(let p=0;p<=120;p++)i.lineTo(...u(p/120));i.stroke();let f=Math.atan2(d,h);for(let p=0;p<o;p++){let _=(p+.5)/o,[m,x]=u(_),w=p%2?-1:1,E=t+a*_+d*r*w*.55,C=e+l*_-h*r*w*.55;Ps(i,E,C,r*.85,w,r*.34,215,f+w*1.2),wr(i,m,x,f-w*.7,r*1.25,r*.34,165),wr(i,m,x,f+w*2.3,r*1.1,r*.3,140)}}function jh(i,t,e,n,s,r){let o=Math.hypot(n-t,s-e),a=Math.floor(o/(r*2.6));i.fillStyle=on(220);for(let l=0;l<=a;l++)i.beginPath(),i.arc(t+(n-t)*l/a,e+(s-e)*l/a,r,0,7),i.fill()}function In(i,t,e,n,s,r){i.strokeStyle=on(230),i.lineWidth=r*.14,i.strokeRect(t+r*.08,e+r*.08,n-r*.16,s-r*.16),i.strokeRect(t+r*.94,e+r*.94,n-r*1.88,s-r*1.88);let o=Math.max(2,Math.round((n-2*r)/(r*1.5))),a=Math.max(2,Math.round((s-2*r)/(r*1.5)));for(let l of[e+r*.5,e+s-r*.5])bn(i,t+r,l,t+n-r,l,r*.22,o);for(let l of[t+r*.5,t+n-r*.5])bn(i,l,e+r,l,e+s-r,r*.22,a);for(let[l,c]of[[t,e],[t+n-r,e],[t,e+s-r],[t+n-r,e+s-r]])ci(i,l+r/2,c+r/2,r*.44)}function Hn(i,t,e,n,s){i.font=s+"px Tho, serif",i.textAlign="center",i.textBaseline="middle",i.strokeStyle=on(120),i.lineWidth=s*.07,i.strokeText(t,e,n),i.fillStyle=on(255),i.fillText(t,e,n)}var Xf="data:font/woff2;base64,d09GMgABAAAAADMQABIAAAAAWIgAADKvAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGYFkGyAcQgZgP1NUQVQqAINkEQgKgZ5o/VkBNgIkA3QLdAAEIAWEEAcgDAcXJBh0G1FGM6PBxgEAUmyKKColT7L/ywEHh4WV48JjUZqgEtvWfjsI1U5VVejgG7u6x+7Vl84+lpVRmQijx/MKGMLKM5sRehbsOIwuc09hyP+vOUJjn+TCE7/W3vzZEzGgVLpYKJswaTTiXkSblki80KhXkXQJ9xme32aPSgklv2I1BmCgEiWYgVGNzphRM2bOuWzX6fo2l3lRLougnff/ZR9ZBgrxp7/Zv35gq+a3hDuCPWriqZhtPi3oXBOJ3PV/17Rncza7lCD9Y3i+E35ywmxCtvbOFnhAuQLmbukAMyCXvf5vOuvLTnlPGj224ZnHXEu/bWkdfcugJNg44DRCSvcFX5OrMnhN0snCtlYcdIjqU0OMBLjnnA2+rzlToL03O9+rAklAoa82sQWSpGz9+LlhaZRKiFFMtqH2P+Zvd5h0dXN08P/TWbYz0oH3QnaAqkMsOqxS3buiTdNIfzSWZ0Yje6X12bL2Yn4PDu0jkoNaX8C5MG2K7sog4eupbtKWiBV1KZoyJsMlEiqa7mryQcZh3n9lPvSoOtBE5R7O+1jM5lW8FlXaKGD0IkWJSIHsCZ2DBD00EhwNbOdqRRHw3nPZhcD7eCX5wPZ5JenA9ntVJcAbmtXVOZCYseZo5RPW+0+EhmUAhK2kEUJ9asCsGyQMyNX5nAyEq/7HhIu/orS4hNXC3AiiZiwPgIVY7GrGjTZA2Iq6oxcHShAwRgybobNmBTGtOm0AqSCqm+qmuqlundw6Ym7a04tqhwK4rfQBTB4nkik8QpBwPBvh6PVujY4wDZD2F0elOmPdAC8QozDQAZ/6A9AWEtgCUdxv1ARfX86rgl0t17AqVW0HCCCBRhLR+IOMlC6skULhBhb6IiwkQhsRGfE1ckWUIupdTHucfTw8/kdCWyJMH65P1hfq+/QTyX+kVKUuT92fXZT9W45LLi7XNNc+1zl3Wf72wswiQXFAsaxkqGRHtXvNg/rY+pT6tPrBBnVDSEts2+525/7niwoHceOVE4GTpSlh9gUJjP5/aadvZu/2w9t3byduy9t6ditjc+fGFxvxGyjr+9eT155Yu2fthrXda5tW81etXlm/Mn1q21TQkvkl9CVg8uPku8mF45Wjx0deLf5j8cvh8eG63k89oZ03O690Xu5c3vFXx/Pm+00LGtGVERUXyp3zT+e9yr3AmbDS9ZhvM6X6oIoIfCzC0R1ZPLpYHYUxTLjJobewAawkz0HKqGCkNQ+QpGQsHGxiWJV4wtyKfvYb/qM9op3Ugecsvrdvyy7JkyKkDIpG3rQmRFmEowi/kqFIu2Y6cwaixlotQdfMbQr4p0crKiHLbrSzIXN3BPdNwIal5n7mLD16defJuUsYWdygVpt1awpeQXGL7GA4NSDC4lEUO1x0kBrhsTJOr89V0gXAkpFCtE71kyraVw+5OPPMklw0KWaFDh17oLSt1OkmtDNmA2h7O13OhElUeKj3BKm7vjbbFlURUTf4J1Vk/Uubdu4UzWatBHR9E58KjespHOx7MDfFCw4UrviofpAXoFEdIHruxS4s/UUDDMQnkReE4WRP4PXdiUsLXC7dTVGKBqvgkdhBazllXoK2lyCHR1IfOErAKICW/SvqQMy3wVFlAIO0vP3peOuXxiWYp26ADGxygohFpYYAeMrrtmq752cJmJlhz8XxnYSk8gKjvozs0Zcldkwp1Fn6v8F506ZFWoyz4p0T3JWPr9Zj7u2RvvVwX0NIlYbnZZ3D/2CNlmC56IYhhxaqFV3ol0HK63vvzJ0dElBpFRqhh540u+JI9v4YvXs9Ir4S2fd/Dq04x0snuid5v8rIt5wSAVdFg9r8o4walhgjekh9cgZZI+1xjZyeNizS9JBmZBhheGR72ndKpevfu9qC/S8aY+aLTJ1zKc6Oox3iPFCp9jcqrQh1bCE5V3X28RPZngEHVKI+x0aDS5UuoaZGg32qZ0rY3WiDJVqvne+aGGhbLjMZKeHIozE7J45jsutuv8OUhN1skitE6iyFks8EqpEC5p/FATrorQY33WYhKYLJPLKhxC/gvt32LtTdUyNZJZOjtwO9uiIdlnTmo3n17AaNMQ1tZ6q6ilSEIUxboIkaOV4Dq0WM4CCakVOxInuVDko0bjlymZK+h/8FsJVaCHLdIZpQlDJPFHpeTXIg/F4VdJFKW2NNxeh8+Xg0tdES79Cq+JW7iqqQsEOoFo2cqC+DCYrhcrjalBrUHAeIbysV6qbbEJ/rlRCCHAg0NTzYMaUWz9tH+6WgaTruNeCkoAGZdNg2Oe8I2D45Nhhpr4w7w8mOmKRS3VR78W5YrcTZ/s3qIIcDNkMBgUVdSIX+mYzEnVdCXpa6lNoJ3tLA7yMgkIO/bmGsm0iKSxCyFf5QOrGOXU5c13ko4DYSqYunSGec6y9CFYiRRJbP44FDDBRloAjjCyiaf0ImrjeFx0AexhRyTzUmdeNaZ4NEF46jVwWtn3LZqrxLaNKL4qi52f3gX1K4l/U5ntW/1c9ASADcPv3YMgwi06nCSKTeJD4gneyOZ8GoGT29hXOb5uM1khWMbNsrr89N/fha0ppMPj+tpKWY1ntrl+PI44fOC7I2nSZIId8vVkgdrpshGfuHNqrCnWkRummInLNuz9dTv6OI+kC1iylHV/weo3FlO6czr66KSeS8PYDCt5bYgH4MVkpfG7vTgsORDidDwkBiftQ1uQ0tFHb09T7EWWXMAZ+GlTECndHw8cA62QaTwSzc9rG7XFZq2feeiB1dk89M2mkV9RWSDMaFxt9VwNnIEUTReugvvHF1hDkjpHfy92sKOcaB13EmhrYFB/ocPuYdrd0Yl6e45+a00Q4+3htrcEChaufRackxBtogzFND6IEHpt/5Z/b27NS/I2zNbtdfAxPZc+O9U+m7BIXJrHZT7WA65nTzGa05lPVlYyJb1O/pr5TL1HT/lyycIWs4+hw+74D2PEE5l2/PHKf6Bdmmtdqz0RPvtLhnygBfI9OKtBuTJ9XJzrAbCA5/tjeZ6S7pvDKMHxxnB7Uyg8oOO5lkfVqpdMQ3Wm2C1KAlt6BzcLqJ112SRFYPTUNIQLnIKgJfkt4Qm6RH2dDgUDZHnG2qKeWIbqOhF28VManwEkAhvdOx1w6lt8EqCSX7b1BVNI7HG71DEu/4vdQMxkLDDgfnGi/Ga3EkDzV5Cg+1vl3XNLSsqXb9/h8sGRL2xXewbNaKD/xXtRNPktkr/Uc9agCVVLHBplYLQIRiEw8gReT5MQtmEJecOHSZvkWVctwdRxd0Fr621NHEzeJJu5n2P1QC5TJS9z5ylXOX/SGf84x55pImNYIVCLNBU2rTdBQKSNJmb5JF29rIo16XA7KZ9ZJmXLg++rgi9VUsIXfc+0ShDJtspEZD7HUEEYm6D5yup4o1XekOL406FuZMEkKCXKktWI9p42CaPJzcTF2E1Dwu/H/mIHOpN8cRxWwsBSnNOIxOqj8CGOoBBwTwGi84J8DfvjwauUaQ9ukHL72iochGLDaYA3+S7WHG53Q/hU//SgeR3Mp03wXZiihzgDAJM36Ek2joNAq4r6ODwvOQl7h5iMT05i31v72+SOTOyUOZWJGZ42xo0RD3plAJ4+GmLImZwnhQq4pzxowvmaEIvqz/pWU31RALV+3vaAAIVfA+D2XX/M24vCkMSzwMFiyh15SdJHhDTuDiQ4VBYBYLBiqEUoAeLZafn96Gc+9TiIFQ4bJ3Cum0kQX8W3OIt8T75RAkoa5VAJ4jP5NfnfyKpe1A2hKrzRUZbcmI9Zq409wZF4lv3Jdb6IXFndx5OUtjEFk9cqQlMCG7igh74Hy5qYtqi88klQfwL1SbCJLJLUztfFu4nbPFjsCgPNhnA7RMU22WJexKWYaOEPEnBMdBsI4sDo07QMZPu980adO/wEnQj5eCglh8TnjXLkezqZTB3K8TL9rEc9vHDNufNbXGUMdecUk2e2CZ1Y0CaQa6KZIQngcRGEd9L5X6wa2Dun7jP2QRfC0NJLKsPRBQ38OSKXaq3UhBc3ifosVWkztn0PdR1fppsMxwNWVBXaa8Kvaq26cNtU/eVcMEeyKG3wCHQK8fwlKtd/4a2BJBuEM6pqWWVvcUdIdlwZ390qCbutYQZlfOwgNpAorkEsSOTnULMsLzkFhkD8QiV3GCyjJ9zSqQkViq9RbYYzzV2CK81bxyMajGVB6LJgobHYsk0cwATo/wBQ0d3VA5AUaCGNgxkCFpfBQ6e3RK79OcG3hDO4RSSzkBbfNKugAHqpw1pStFIVAu1I3a6a6DxWUizD03CSiYN8Mkbx1cAJFAujTGmXtZeTgs934LkyRiyoq3jpKyK8LosSmdIAQz4D7YojBiVAiA6zITztXrg0v4wswzqIJdLQU5fHHqmeSNW3ukbCRODPQ7Ug20flHzxlJY3z4p/clGlXFIyg1jihBUSCNNgHl7W2Iw/XP7kQKQF7F4J1BE9q8hu9cCHaQDGFUBSCCrssaRWGUKvilPLQtX/iHb/9nQZcyMslJgEqMDmmsGQZ2UpMGTQ/Q0BZQfnIn56OgQHEUNco8gmYpM52o5edSmcMo3GgrADJJK7wDnHY8fa8hyfqKBtSchQpIwO7VBTSodFmVtgSAAsnBogZWcePDZBgQpDt/VQ0GycYd1zcF2OO5IJrup93kh+rhObLkACvJZTEKfEv+pnGAswPSpANdrEOy5KR8BL4SgzATLWrGK19ob0pYAxgld2y+IQba2UDDIJDlZkGuPvnzEF7lYNsg/TaaW2JGwAJMqKVpW+QiGMqY+sukVCVXbeLty6FR5BYngKSoroP1B4zkKIZ8qI7eozZ94xYZPR2KcLessnr8yhjjxxJ9Ly4YwKyWSbVsM5zqWxYBnNWBlDeucJN+kXZfJhzpbbwlMZI2F5HO8PBYYDYXJK0yKCW8hn7/YguVJ3MDiLSjqdaGVD6Q2cLEuIiapRcjk8nHwr8gcfZhVi1xN/KAywW/AdlFKj7xUyRCm4/DSP54sSrTi7c0/klPvVa7Q5xavUvMVZxJ+/nVybg7+Qz2V2aqT9e7dGkEKRxPV8KKF3W83b8kV08tvlXAuvZ86r3SNEUaLtMl9LasDOWErecLU2HTRDEJQy8zb7H8uDkw1pKB/l9yFNQ7Kz2em9R73/4J7hTuzSwKtnW/ok0N5tt48LlC603UJLfL7S02xwzpz0gk0O6xpL1C1WfDoE6j7n6Jvh0IzMjTH2TFIVftG3Crqx2iBKYFF1RqaLMclHtL/FIOTZboR4CHrQQPosxwyEFXMotsTb27/xeABWTVG2A4cKEs65gePrljZkyWDyoMRAiTCi+gc+5Iei1BDGyLZ6qy/QqY6Y5mSbaM0pnbPSY2h7/er1TvRRQu8vBNWnywTj+5ism3a1ljp0w7NyyhKVL8aXsz6YqXWMPdDLjZdCXeMMvjAmoZvUNOPl/HYH74reyU56LEotoTpm0DsM643oN7mHXJfDTV0I5qDH9GM2Uak7A2WXCeFccITndLrTactMhltBhDZjSMVQiw0lehzZ/1fnrMen9klEL84sJw02v6D987VA3vOxzhKJO75LsXdc6uFL6sj7vYC4sjahZNyE9W2fTbvRGv7mtUflF3rmYhPnl0n2fMS2OxkPu/g1RAKnHoEWftjCJWe5//ouvLd73wvLYjlhVERXs8S95lTmzSr3BUF4Om3lBKLCr16Q+1eE9wvS1gubtZ2d8SoUrDJyHDDKehNK3vm+dS8p3rQmR8XnHvc8zHlS9xeT2W9s+29Z4EoSwnERWTun/V3EFMc8wo3tLQEu09sD98sPQnYmVwfX6pDXt76Ba069/HB4E0Bp6jphR6Me881SKswU26hQCWAR5GSRZaypXsD8HRjjamMM53iQDI3kSk2xsy4hRAeMYfp40aDQVKqPlw/xmxkJjpviuXAColVnKrMKyvBuT0YCwl7keG28hTYO3zLnPmJkGs4BEx33NFlvG7v7+YSdkfz6cNk3Lxi0cTcP38HJoLVg8+Fr8DthNsHPWIsnUqal4a5b9jh2mDZF64fwTIwHMJGmo5q2rJyXVz+R/VOPHzoMIFhGpdEj07yOR3tDs/ZjExyXpncPp1eZeoT4pxRImwxHgCYhcYJzKxAuzCscstrF4iZaBNdERf4e1Aq2LPypbmEPdax9RAZNy8vHhelHI/0TqAamvNudb6zTrcpPuQ0ijPB+hIP0AMppkND6+IKsAk7cYjxS8Zik2k/D85kuX3tXo9Kddqo753Oqzb3CeVnVom6jMfAzTIzyOy/KbxE3ZYp9HvbiRwsZrNcSduEAXNrUXtkttLnUV0V0vlKOS4QS3eIpDxdn/QG+gu99jF0K4qb5R0C/D/T+Ky/ROsHsCaYD4QD9HCaxdDKdXHLOAoeHt61GW8CKVNosenepyNdz0hXoBO8xvKq1kVVM33LPJo6RRvAOar1N4ydojdk6/czlR/b3DHfaOFwho+vn994Kv0txk7eFTz97Qy+3+ywNmri4307L4bg5z2II75zJdjLNCHSJYjLNjzYdMXSkfw/AjaFCKG1UOFWSAIBt12hOm1dwZUPyH7SrHEHL7z6opYphA0dPYG1I0ZYniSSkDl8psHoAXLZr4q8Ybt9whTIQbe9oS002svWCskhU2HpyP2MjYLJtK7pqgq36WytYaVkJ/MU7Gb1zcnLi1y/zSpQmbrwl4S13IBllkHH+4Ao8sK47IKcvM5kL/kwKh4ORRJn7DbxBwVsHKIb+X7Y3sxzBff7b3Dng6Ncwhk2XAHc3CvhOeD2HFMq4fSpCafc7L+5s2J1e8q3rBopEXaHK6o2hx12P5a2xmeJt6sqpDFVjaOXoaQcX+7SgGbMXS9OcO156DxwO9ntwAG7ovhy4iA9JnVlYzTvVoJnJXEFPU4Ws04NdKaJuEML9wcQnqM2qODB5lsPF4XvsYRUnxgHQFNDpIT1ryGhbRYMGqJo8mHDd+s3YGDmIMM+bxVozI38wLoZVhwgDZCCDkM/oDW7A1QdmQLntyfN5X1MDi3tP3RUi5kxyxdM+myEZkDOYPLYLqR7qCl0xVv3tBx3mWYxomP/zfrmDoXFbKxdubIv16NOKytfE7XLeyc59M4nsGfVezcJJ8Gwgb0RjCzYxcN8IiAN6XlT4JxS3l/sKsM+MN52FjqLyp0xw+SYKy//f3dxhf/FIl2DLUGnba7NeQ+KH0s5F2IyZlbm/rmXhD1idWC812kDtEF+QwQWCVVQ0CzaIwyibyXgxdLGJAHh+lbEgiAGO9pqTpUMRkvXGklY5bH3mMqkHq/5t89e24NaTJTD+zZpxi0X3zMv76HP8qPNK2R8raslbpqmIWuevRgohIm9OWDtk61+MhCvCJewRFxi3Ty4W/5LwniQ/VQWoAYF2RES1rVNNwkqZU1Z7Ls3x6MciNn2mMCnd3cp48Dikl1mEnaE02GYLAZUJLeSJayJjAELdQQY7j/uivlEOEf9/SQJ91i+a/nbiJPQSdWMO2hya4HaL6Ge/eBQLxLwi+oSBE7PpxEhHGMmItEBMi/xHikegVVtINqcnnHMVfE0SHbNkSlaDBFcH47A4LKx+0ukBJnDd/UarzopXtoJPjVxnanoEvvf4vevGF3g2Z2mqtnhd452FZ7pnbxyGsyCfEDWGN8WTJon4IdKd2IxMh7zfzEY9F0FrUvjygNbstWOLwqRcZUQ67cgDfQfZLy7mbdGHa9+fH1p+lCsLCxMGyOdABe5tZwORqtRseU2Os7tzetIeh6n0bTNzPAW6FbEAVSwbX903XhajXlhmmNNmf9C+hBM1ykCVT+OSkx6DFKT8UJki82aqNtOy/58veXGJbDUJJqeRIp0GGSyA4B5PEVrEskI3VFWwMK7MaI0m4qmly0sdq6P8qkfi9jkvpMQM1PpvFJocjgAP2Y3HT2s9am2ieWdxpyJO/wmAixoiJKwPkPJ1IMHbzr+LnyexaPIb53HvfKA5aIvmR2ULs3tJRWdttJcW82aaev7V0q13vFUGRZxyv4x8WN73Wvgx3KXME0MI8Cy/3hELrg9ZyeTcJqbrhwywn+HX3TnqmIc4jGC5+YU+wQigFHlq3CkSbzRMmJESEfl0ucPSvyrvDKJ35Xh4nBT7hjUD0xexM2QcJdprsOv9y1XxIG2ktVkCcs3fuQfVSIYKd3Fk7B7/1QPlsYKUDLFzt57zd/y+iyS6j2e95ybXrZi3OKqcpcnbLURn11U3bSTZH1j1rU5yDoEzVv22xV1JxFQ3w5j8TnYx7GfoVcbuXb5M7E0BwG7GsaLZgfmUEt44C++Y6HGUouEurcuFWQTwfXWCCyhHmPbf/ma5o8pY05RwMKAHuF1nCDHN8e+B6BGXpdIC8Jjwxf0e5/rsTQudqm3TSSIEpJzHQbAnrbzUtuZXye/1DqOwA6jMhEkmfHTgGFzlgRUg1EQCki0XeIyM/7OcDN9qFUoRpHr+82ZpbeMt4Eea4xDxMfGwmUH4EYqtvyfMVPRZ8qZsLC0wII6R78C56JDnb/ybo9+aReOuQRRdMcaIvJj321JUCmrc2ORsAmlWOttRXhgFsoJySNPf2hkT1uF0VlnJgtKFJ1CUj2eBPuHbyLT2OjQ1KEdO2xjSf7xs4BQgyWc3AsF9gG3Uxs1GkNVLPL13aK4IlvdnYsoDDiGyjJVr3SibqsfE/7/ybULuTkA2gT9syUGmcKz2XdOBvfBWYSd37rMPryjY2VaGNep9uqzYH5VV9QMVHBIvOTr/EdB9eE+bdPJ29nRW4KO4C7TutGCUi73UU8ZGGlew5OwQg3bgJcEccCbe3yoGA3akofJEpaNoe+SVISh+GXrF4RpOQXi+HJFLa3CIp/Y6i8Jxuveb41ZYxvoodp659I5MAIpL3ukYZf+dRg82mw7+PkaL6fJFYNDKnV9xdSpi/GSrGxNXwGyUtyYzpOvcDqhqVnx9AhLOo3ZLIa2QcCm6Ex4DvBeQRv7WUFQCtiz4z09eo64nTlQeBY4O8eQSjj3MJ7dFzns/yNJUY575Psyt/UtSfWbiIgvuaf6z+rvHc1LepcA9v47oRmpPSdRf+YOzTFW/I2WmQeYPXTcq9WDNTtu8CXs/Biu/wY/sv2U4ujZQB8tJbj15EyJd9ea+MGQ9a6J50PTwZ4TKBkGQ5gAw8sOLHD1W3cBjXQz5QS93hwt+mIuySyoz1LZ1p0L6/XvxX5fkyD6ZG6eritTbqpLDCwUF1zFlUijwWBRlISFo4wfhDim5vhw9/UpY6E+tfZaxxnyzpAYs6CMyGGzXIqniE64DWnIBCtLQkQTpNf4NVHS2l/sorLnPfYsEuMQ3GM+zH8tcgMbMko+1bJcBriDWO8j3sx/qVXa8vTcs7UfnLugrtkKJVprM3Cx0G0d9prTShwqBJFoFy0wznlX8tAWBYSt7WDb5goJu9Xw0vJ7roeerDZSxvelkuLJ6dqZavMwWNXAsVtrxq62DW4awVstQWuNooXEWEv3sxZMtbnU4YyLjKzmxzwutOxyqhfc7Mf992wAN07T0l9jQXde8FU8IjbvA5XNjzLSJbqb4+2uCWofpj90fpj6UHcdWg3pYI18n+KCUPVn+GWkJ9/kP81LtLGzCfftRViYspjMZ9cbnuy3EmFpsISgXFVDnVheJCr6a7eD3Rc3eGJlebHCsfahV4FLmVXeVPlN23vXL6I/uptxcJngxg1oc99tBfi7/bWEudYgMSrG/fS4hHxwl2VM0p9bHkNePMA0/jXXkl6/AmOhHaijbGdAT/PZFDxgf85YxdtqchiW4E3H3HVvV+XFJbh1jjnkmVVkoWNksrK0I2dBPXI9oSCZkv3S2axw67aqc8TX5TKccc9hfDJiF+hGVmGr3G9nH9wy0uqelyxtWK7ZwzsLy11KJeX5btX3NRWG2zg4Tp2UuSf0+G62OI8tS7rwJEXt+feqE4jL+VQabK1ThRMJhTxnRzO/tAPqhrp6X1EYA4TrA08fRJllhjqFqThRf2WwNOYaK7mpolGND3XZszJFuI/4peNm/U2QR5x1PKBfF6E84hTutMVoN+xg8qtJaB2UJZWWpsb4vIHX4ldTc7e4td+wM9P1LTrVSZy5PoMz3vSQGk/YCu/0g4GqsMxfEtYWA3fVEgcx1TVtYXOo7USfbAc51UcHxsrWUSTsPuiFOI91op+PfTv0pyrJwZdqF1taobLcYOe5HBfz/yAsnDhgZ4jJH4mvsFwU4ZSVIsw3qUK0As3bzJye0MrLe29IB9/dIqAIxHvzRkCdxp2GDpke9xoXkfMxO4Rs6SDeX9GcpnJ6K0IsCGaynKMUomEh6TByxMiSNfsc769sSDu2LxEpD2AxDDt3Q7uRb4ym38+LeidcmHW+pSXpCXZLI3xz2fmoQpIAr5BUph7Zi8imtJgGtpZdnyEWb92WdY7wutUdZ9z1H7UZ/HIvgz1jzp2Y75Afl6KzifXitWC65HPz0HEoW6brylMnw9tcmfJg+1C01chvJ+I6SQD2bBhHrMevT7OCTkOnRtTH8+1Ru3/dubqo6YrxydY0126lf9FkxAbRerLuTCQ4ex0tlXDKDfuArScSQOA4gAD6GBJCHr2OD1A3Z6ocX4y4MqRam2A0deXR46oaEnhzchZLasB/2od3mhKYKLTkMeFgWXO6R40qSLqNdjQTh5HKEvVwv27h8En+ESAlyEPC/GPL3A4i/pHin/4Iji1kuwNv/xeb8b/V6wX4OSwqIoDFYicJQIfnXeihMxrhyqV3afv1iNV8aw4Q53EiYxYVVNbFfhNvUCiRIX4lGzWPTRZdtmrqenBmV5u8O1rbeS7pASN/W+B93Ct5FEZTaQrtHenIIP7qazIcB/7FUGBcY1FObcgFx40KBTLIu2g66CKrUSza9Yl9MrErUtl6IOGqScbe2DtEykg82rKEB+29qQYdUZ2vJaxHBtUbVzC754uFhB1umAJW6VRxDJASrSTMkYqYKmUqGE0fNcJ8IlB/mg5RzHqGHpdFTU35jdqvIstnKPh5eSqK5sqFIl3JocHNFYFMC3vD6PnXi3ZZ6mbDnnFd9x+Cdq6dmiHh5j30i3hYGU0lCnzVYN1t2o9d/wBm09i7/GBsAY2MEYVFTEr3kO1vA56VjYL6R87vxuPYXbzFAVvU1ahg1YHQZOPEI8nRMXn4EPssVIurXGokb80II/0q6hhDlSiN79X/YT2BZkX+75WmV2bcsflfRXgXH/lm1YwqUym7fTCdczdOcKtyVTUF+wimx7BCAwIrfPX0hCBLXQw7xbUNRsY9gslRzLAAbaV/Ej0v1Co4np3mkqdeJZdXFMe8fz2oc7xcBQgQxR16Df3ujr1suR4V3mTKfVfiAEYGz/AkbIwhY7RKAULNINMTf874jLjyVqHUsCheidHqv642MDMs5D2QApF05vnf121WLTu1EET8V4a4N+Cayl0Olq/EXonMA7dfcMn/QBh8vHNLSBY4u+ujm4STp584YYSbV8xPA6sbDk/dWcow+0i01amnTzfcIYH0KBieNIlD7KPiHtkCOoSf4xJVgYY8DRrGyEg4MrG80qteK8vcKT4n/9e4IXJ38YKmmO+68xLNsz36BuVy1+uk3n/hq/JEGAuxXpoboK37KivwzgX+FpNK2W0vOVPHtI8RO6ltFGMrlAzWdRmcKfT080uLeotpYNTH/nH8D/9Oigntsi2iKpKWwwpmgz3BASfmzIhrBwrO6uyilcPCiher2XEcPTOaKpPEtyGIpXozjNSebtu0DpGKk89OTAAaoDF9+9WEYOe1J4qk+4h/Re3J+CcYF+38aWF52R8BwRtuFfwgJLusV3UnZhdxnMSa2/CAZpvV9CvIlp+IcWrteAXGACqgH3kOyS5zCxmd7pMX11J3YyO5SbVWlfaZDhbybt+KX3L8sMPixI5Q0Sa3cMfdhCNJkSDlLmnt8obdcXbBig5h/ovtrHB2FCOUEBC3GI56yTgBx5Y70mOb1iHTcLLZiQ2vaYDGFPfp4DHWljJazA395Lt3yX+HIBPsbaIVle+Tl/7xodjF58gedrs2MiY8Xp5D8tcFqp37wWSnjK911lvpMzYr7QeRezFpSNKHhw/1WV1l2+ymYEUYIwQOiXyKlD53w0X4fKRZfVA6OmRssU3YYoR7RJWTqPn83IRErVmttWsLsd0nX0zAbHnTifz5jcm8MH09BKd36UG/F821WCgGvJbvB+2po0YSdo7hMvCgnXdwhh168+SYAw+3J11CPSdzafmeoNXjH+gVc9juEyUzICRU/U/PrHM2LzvPyljNipCay+PgYJ2QHWKhI4MpZ2OV3EmBgqUNLviAJoIy6lMMPg/zuQNnZaiM7eugIQK4JozkCAgKgLx7IB/ojcBpicD4vQq30mZt5BJtwJhtosVVzI2092w9WFi6xgjziWAHtR21IOwp1a93tUoKWO3W/LzDJM0km55M1ljoshCoW4xTCIy7A124YC0iDSffPzHxmgaoDGG3GhFq9VtTmPtpB6uBk8p5HSra7kVreMUtP83IDaC9Sxgr1XX8MEsULLNvhGdRU6iZRnqCytxHgSCkh/AwRrY0RvIoIg0r3z9R85oOLB07pUZKfvR/CfROFiP6p+cbJUnn1v5boXw98a7Nugg+9tIzh1w/agh/4F/Uy0K33nOnPf/rF3hzgL2H1Fu+lZhplEhOUFwjSOkqUe/w/JDQ3kjGlusevBeTa/nlmVkxtkuUPtIu+lgYI18RApK8PCTMTsMvr0joDRQCQ09d90BO59OMi7vnbDv4NIGGvNhjUcECvfukWqvYRD+YLlyRVBordLw+6WB/8gOxp3/Z8/dk0Gr+DEOoxx0UH4HWQSt+h1ZCa25DKyHAiQo5QMHPy6mj0jh/MOXnDIlqsN7pPGb3GaIytK84boFVErJikMuUVndBXVrcHjDjzA8Dj3uvSxiDrk5tvLb9Zu4NXmUmGhAu9gnsSVL7eH5chFiH6KR+LvKLBxGunhLmN5D7Efro7ryTgJuH4+SmBve8kPCJm5T8lT+PlBM6YKeHv//zCPVypG1JhXLQbuO06pCSNCO6cmcblb7oPKEUX5K/31rtSMlOaYmxweZxq22q8TWir3C8VFyaqGJfR6ezcz46J5ibRPU32uYQnr5ZiSEIegmR0+sntUmnitrqN2SkcBIDnZtbUweAd4sEHPfdKWFkGcicTE2v57hXYGeyxsfjSw9mI6bNKv8HRIdoMP0+HorW4kIdF76abpuFzpqP4Hf3I1cDS9aejuLFUorao3MZ9Kbd9FvePuhaoKqmIlZItVAVDfU3hTvVHgsu9K90Kl8TDdn2AQ94m1hWnywUv21HergyGQ9w+9BICWT83Av0iUKhmP+e4eblKRgUlc05hI2AKqDiM+rWqxcFYkMc2uan2/bj9/AW49dc+HP0YOvn5Mm/ZiJZzyTDnHsfSvBXp3ANgJb3ZYqVjWnH9q1w7A2xDEX5XSB+f2mRwK5TGXjyUuK5A5aI7CDPv1dhEPNb6MYhihDUyq0sSrkrKHdph7r770EnoUPnQQDbUsLUGGbffdHiw1zGnk4vPg/NWq3Fv+tC7qZYcVb1lo7ekAuyjzrOVZs+9FnPeKxV11Xl2FhYqSuHFjdHOtVeCS+WVfErTydBAX2A7YlG8CD6MSHoEnhB/q5VXOArhPbZE3R4PIFeDBnlVOb8+wMsLFlDlrDMDG1mtWLZghSh+O0UokjMYP3lvQ5iQl8X+skbU4VBb7MQqc4M5r6oWKgRMsxAjVDDci0u1Gn01XTrecJZ2hq8ZydyDbBkzXQUj8lZvxXeQXZBF+3GKXOBqpryHFsLS1VZ71BdpEPtg7A8aalr6a4wuf2UNr2rNPowdo4xhn0nWUUzQi3is/gtnmQ0t7F5Th++ie3RbzWB1zRvuCQ1miynGHCrOG9zhXrvc84fgdl9moTZbaAeuZUTgRgOtJWuQQeM8bD5ZUlaYo4los73u38XPrTe/H52csivWDo80eequBwflm66NkWuxTbjLluOI7/+dYpxa8AxGJ5sttNqP/dVU9CLsmxX0SdKaE2MhtVLFoTZRI38zNRY86clHmyEjoh/BGkgVTakgYyuNlbFCcXPjyJ5301MyC8/ot784FAhD9DsToFMwJr5Tt9wEIC3lDDRaG2pBGB38fjMpz7hh7y0wOlPKuZPvOCedj0RN68wbpuWC8BCTxOIK0O/JXNpyna8WNqQJHSc4yFSxAwmD10BVQR3fxEUQ8V3GamEclv/pMUncCavFJHyJpOe5FgEItB6k3skoVhhXp3y7g8uigBmD+ASZlstt59i1t79KCt6k1g0ZrOC/r7V0wW93I3VSj0tFaiOOMxlmx5mrYcvnWiZ8JiYqqAvIJ1if8j2jQ8AIpljp/WSv5cabcVtR0TCTYPxG3ir7PodEVfFNs3w1agYBFGwQlhl5fOldd+Er9SQpBK/+AEPdTJhhvwuGBSQtegmD1axOzer0agqbxwR687c1ewQDhY0uC8//vS/ihEFywq6B93NaicfOA89hh4ZNTaCNc2nm85Lsw0n0J+r39e1z2AB3DMD0T3XHyJDEjmcRpKniH35ix1BuL+nhDVowC6IpQ+QFZ91zOAllIXAo21vnFrl9xfhVtmziC1oHbPfc0Fy0URCGa9A71u80GvAeBwR8iobrC0/Q5GwJYYp3BRUAYkCFXXZap836DRGp3XE7tUKioi04vHUs0XthNY1FgTm5AW6klyODAbu725m1kFkUgOXe/kn0VuGSDbv6/sdcsimL9h7ypusw5wQcSraxYrWNKHf2wN2uYEWOhTUc+SIZw4RXF9djiPU4x6vcf6idmxZRHjajv+j9Y1Ga9sB24RKgJOyN4kNNlp862f9f53IN1VUtHWqKV3rBYZEw9CSPK6f1JAkwM89REWGsdie4j+h29CtqvmNH6kF4c5WfNZSA6MrBkidPSWsEwY/4ODfjdhMj7VO6Ih9s/trkyaRZZv3aZQ9bL+WHYZ0Uph0ysq05kvRyjJT42wfMO79G3Q3k+svb04V4Od+IAaLWOyQWC5EgPCpHZz8xt9j3i8n+QF/hV8qeMtHH+tSby18L3D/guZp6/XLPaKJeC1xexivIT66nZl+naKQVaQZbrjV3ly7xTq4WTS+n1O1/EJNbU3NbHlteUuKpiRC4DgXjCBepJmM2qRDfMi186X2NA1S9IU/AU4fqXxWC/TLrADgzlD4zCLoDfh8hBcQAUr0cglrq7A/XRIFmgujJKy3O/XrSdjLNMcuGaUS5BL2OixNbovyvKoTdhhPwDctTqm77kiV9awj+6ckV4+Qwet0KRoXj72b2MxlEwFDp6n5dHfTYjgueodEbSxfZ3o6B0kIpet2uMlYDN8QEGLvIWFOCfuTxPqrguXBZz3dqV9FxF2mObadKIclE7Y7LI/tDfa+4ip1H6Avga/uj668bc/L6yD5JRdXjpIAcMNR+DjsrdRmyJ4ITOSyqq4/BNzBkDAZz0eLlP1N7+HhZL+WwI5/GpQM9ux4KZFwhhxXqMThIMXRg8+6xPg33lcLgrxkEuZjVn6nnw4kdd4XRhZRVrtpuHlPeDX8Fmuvz2BAz8mCM9baa60mO4aW/b9JgXgXGagOP2z1HItal6OEh1hcaXL12M2y7L9mabPZ1f4fN0aQeknewEhNpn1DkLCkJ2jadbXR6h1E3GPFw/5I7wAoQIWnPXbVMjJmy5tQFOwHiz11jQ9qXREQ9grqxEMWRU3AWueF9Cq2II2OGJuAvGMzymS226yrvNsINVbqB/hxKUVYfXPbhKghQ9J7WGfYQsHNy8MxKCqHYz6S29rYX4IaAW8gxEj+NehaJ4cokzSVb7OcdVgw5cWXxfASHXWyhBgAoaVJ2oAXRLwpmpSFtxeYlFzVE4PxUdhg2hh+WU28gDNnhgjlmjCH8/P7ifwguTv67Q8mWmg0SxoXmy8wYxV6albdl2U4tpLigMepjHMkCxnQwWC+U69a/vZfJNOg43G3TFdEuDZW0szOy41iUQ/btEyfjR/3LZVqSEnEt50NLf7XFKazTsPQB+jweeRZL477wK5AIEa7S5gTBmZhiFxRXRKLeDYe4mWRbS20pm/xYRNSOdL+be3LS79OmU6V749y4FJN1Xr9kgMEp0aURpDxfu/0wruLEXc8t8R7ezsCm6DyGCVjyV2lgRSaiOf18CRK5PICE/JxB5BrHwHFcH9L03h+2VmEuJRPoW2zaYC6obu2yEUFxsHrsgfZdmFQVNARvcLqzqpSNTqBQt1mt8sTVzR7PVl2cVCi4Uiiot6zEnGYIjudPqDNUNHt8df51feG0lA/Eo4RLoBEkUzC+mQo65gDxLuAz8w0vAJu4QH6kek4n1xX50JHic4z/CRA35jn0JmeoMnjNDRbxDWUxvRnHkTyvzMYKI8fYdgUl4OMO3bPhm1VT+IS+2+HRztQ4UJvxvVgCEC/Jnp47Lv+7zqwsGSEzGevMWB7quwjyFXvU5Zt7dtkcLmSZkN5vyl+9mWNiBntnIP/5q0M/Yyo09NTaTEIlUNQCP2prhGWFgvf6bAZvqPMWkEO3VodoTlbcCNRIQ/xF+CdjfNvO2UC6yizqtBH2W3PTlScMPrYqWSLJ4O9l0y+hHOiDQRnus8tl1TwPvL+6kB39chQQRr5tvDL9yrsP91G/TI4jRy8tNEn5hrfTKnxiRClEx0tvc+6pADrjNAXlx3HVj8+3xX5zYR5b1ryzrLn1pbO83HbNQ0gIwmWByIjF7dkupH3YTY/ROOb+BtLCsJEn+G3kQo+4+Pel2hrZxNu3Z1SNAHiFeokQFYR4c46zgYqT//UTObbqHoJ9E58Ecdbvpx7avfnJlEcMQAIA++wnhf895DoBCJ/3/DUvrp9opcWLGgYWEwFYOIhxkG/PiYibFZMGKMxAeZ4dEalL2XdvM5AgppQpyDC7D0yWdusRhhBhcUEiPnmmB2ZShBmAiwdzCkStB1WtRgVEGKPF0M+vY6D4Sd+HBwyo+MQRFodRlaPQ5Hi/Vg0oohcQwSibMR3tApe9tjL5MCcBzfuvLggHUzw3VAmS6kM2bZuL0/VNKqML75am3eVXq0ZllmwYpk5GBzKquCZizL1CvlyjBdNsXgqdYZV5LFgSeQSrZuTK/o0ZyoUKVsQ1fdeBQ/L3KbL9+QikDsxjTCV1xAzMBGgw0azu4jYhl6l/KwzKmGeijySIrOK1ZTInW49sWLrF8pOWM7G6mB0FyISR4E4OI4WBZGLYHVw5uDhxjpiHcfYBcsCe/3H1WNrlrxwgPioftXZaCw2BgFc+MqZTFjicMNGcmPGslDoc3ECQDDDAXMZdMQ4TGPGrARjzYzRbIMIB9syqGxYwsACAA==";function uc({parent:i,mat:t,matNoi:e}){let n=new Jt;i.add(n);let s=(a,l,c=0,h=0,d=0)=>{let u=new ie(a,l);return u.position.set(c,h,d),u.castShadow=u.receiveShadow=!0,n.add(u),u},r=(a,l=56)=>new Ln(a.map(c=>new xt(c[0],c[1])),l),o=(a,l,c,h=20)=>s(new We(new De(a.map(d=>new Z(...d))),h,l,8),c);s(r([[0,.055],[.13,.06],[.215,.1],[.248,.165],[.225,.235],[.195,.265],[.2,.285],[.25,.318],[.246,.334],[.212,.33],[.195,.29],[0,.29]]),t);for(let[a,l]of[[.218,.102],[.232,.222],[.197,.27],[.249,.326]])s(new me(a,.009,8,56),e,0,l,0).rotation.x=Math.PI/2;for(let a=0;a<24;a++){let l=a/24*6.2832;s(new ee(.02,8,6),e,Math.cos(l)*.2,.09,Math.sin(l)*.2).scale.set(.8,1.5,.8)}for(let a of[-1,1]){let l=s(new me(.048,.007,8,28),e,0,.165,a*.249);for(let[c,h,d,u]of[[.062,.008,0,.024],[.046,.008,0,.004],[.064,.008,0,-.018],[.008,.066,0,0]])s(new Ze(c,h,.008),e,d,.165+u,a*.25);for(let c of[-1,1])o([[c*.065,.165,a*.238],[c*.11,.195,a*.222],[c*.15,.175,a*.198],[c*.13,.145,a*.208],[c*.105,.162,a*.222]],.007,e,24)}for(let a of[-1,1])o([[a*.2,.27,0],[a*.3,.3,0],[a*.325,.385,0],[a*.275,.415,0],[a*.25,.375,0],[a*.275,.355,0]],.019,t,32),o([[a*.23,.17,0],[a*.305,.215,0],[a*.3,.3,0]],.015,t),s(new ee(.028,10,8),e,a*.296,.302,0);for(let a=0;a<3;a++){let l=a*6.2832/3+Math.PI/2,c=Math.cos(l),h=Math.sin(l);o([[c*.17,.12,h*.17],[c*.225,.07,h*.225],[c*.19,.012,h*.19]],.03,t),s(new ee(.042,10,8),e,c*.21,.098,h*.21),s(new ee(.036,10,8),t,c*.19,.022,h*.19).scale.y=.6}return n}function qf(i){let t=7,e=()=>(t=t*16807%2147483647)/2147483647;function n(O,k,$){let z=document.createElement("canvas");z.width=O,z.height=k,$(z.getContext("2d"),O,k);let G=new hn(z);return G.colorSpace=Be,G.anisotropy=8,G}function s(O,k){return n(512,512,($,z,G)=>{$.fillStyle=O,$.fillRect(0,0,z,G);for(let v=0;v<260;v++){let I=e()*G,P=2+e()*9,U=.004+e()*.012,N=e()*6;$.strokeStyle=e()<.7?k:"rgba(190,110,60,.14)",$.lineWidth=.5+e()*2.2,$.beginPath();for(let L=0;L<=z;L+=8)$.lineTo(L,I+Math.sin(L*U+N)*P);$.stroke()}})}let r=s("#4a1c0e","rgba(20,4,0,.45)"),o=new tn({map:r,roughness:.38,clearcoat:.6,clearcoatRoughness:.25}),a=new tn({color:7211784,roughness:.32,clearcoat:.8,clearcoatRoughness:.2}),l=new Ue({color:14724424,metalness:1,roughness:.3}),c=new Ue({color:9067044,metalness:.95,roughness:.34}),h=(O,k=.6,$={})=>new Ue(Object.assign({color:O,roughness:k},$)),d=new tn({color:15855592,roughness:.12,clearcoat:1});function u(O,k,$=0,z=0,G=0,v=i){let I=new ie(O,k);return I.position.set($,z,G),I.castShadow=I.receiveShadow=!0,v.add(I),I}let f=(O,k,$,z=.02)=>new br(O,k,$,3,Math.min(z,O/2.1,k/2.1,$/2.1)),p=(O,k=48)=>new Ln(O.map($=>new xt($[0],$[1])),k),_=O=>new ee(O,24,18),m=(O,k,$,z=24)=>new Ne(O,k,$,z),x=(O,k,$,z,G,v,I)=>{let P=u(new me(O,k,10,48),$,z,G,v,I);return P.rotation.x=Math.PI/2,P},w=(O=0,k=0,$=0)=>{let z=new Jt;return z.position.set(O,k,$),i.add(z),z};function E(O,k,$,z=.1){let G=w();u(f(O,k,.09),l,0,0,0,G);let v=u(new Ce(O-.07,k-.07),new Ue({map:$,roughness:.55,metalness:.15,emissive:16777215,emissiveMap:$,emissiveIntensity:z,envMapIntensity:.4}),0,0,.047,G);return v.castShadow=!1,G}function C(){let O=w(0,3.6,-1.17);u(f(3.12,.96,.07,.03),l,0,0,-.04,O),O.add(an(3.04,.88,(z,G,v,I)=>{In(z,0,0,G,v,v*.19),z.strokeStyle=on(200),z.lineWidth=5,z.strokeRect(v*.23,v*.23,G-v*.46,v*.54),["\u5149","\u6D41","\u5FB7"].forEach((P,U)=>Hn(z,P,G/2+(U-1)*v*.66,v*.51,v*.49));for(let P of[-1,1]){let U=G/2+P*v*1.3;ci(z,U,v/2,v*.12),Ps(z,U,v*.34,v*.09,P,v*.035,200,1.5),Ps(z,U,v*.66,v*.09,-P,v*.035,200,-1.5)}},{depth:.085}));let k=an(2.2,.55,(z,G,v)=>{let I=G/2,P=v*.62,U=v*.25;for(let N=-6;N<=6;N++){let L=-Math.PI/2+N*.29;wr(z,I+Math.cos(L)*U*.9,P+Math.sin(L)*U*.9,L,v*(N%2?.24:.34),v*.05,200)}z.fillStyle=on(230),z.beginPath(),z.arc(I,P,U,0,7),z.fill(),Ps(z,I,P,U*.72,1,U*.16,110);for(let N of[-1,1])bn(z,I+N*U*1.3,v*.8,I+N*G*.47,v*.88,v*.11,5),Ps(z,I+N*U*1.9,v*.6,v*.17,N,v*.07,220,2)},{cut:(z,G,v)=>{z.moveTo(0,v),z.quadraticCurveTo(G*.28,v*.55,G*.38,v*.2),z.quadraticCurveTo(G/2,-v*.2,G*.62,v*.2),z.quadraticCurveTo(G*.72,v*.55,G,v)},depth:.07});k.position.set(0,4.34,-1.17),i.add(k),[["\u7956\u529F\u5B97\u5FB7\u5343\u5E74\u76DB",1.93],["\u5B50\u5B5D\u5B6B\u8CE2\u842C\u4EE3\u69AE",-1.93]].forEach(([z,G])=>{let v=w(G,2.45,-1.02);u(f(.56,3.1,.07,.03),l,0,0,-.04,v),v.add(an(.5,3.04,(I,P,U)=>{In(I,0,0,P,U,P*.17),[...z].forEach((N,L)=>{let y=U*.1+L*U*.8/6;Hn(I,N,P/2,y,P*.52)})},{depth:.07}))});let $=an(3.3,1,(z,G,v,I)=>{z.strokeStyle=on(230),z.lineWidth=12,z.strokeRect(4,4,G-8,v*.1),jh(z,8,v*.165,G-8,v*.165,v*.025),bn(z,20,v*.31,G-20,v*.31,v*.09,14),ci(z,G/2,v*.37,v*.15);for(let P of[-1,1]){let U=G/2+P*G*.445;bn(z,U,v*.36,U,v*.96,v*.085,4),ci(z,U,v*.37,v*.1),bn(z,U-P*G*.04,v*.45,G/2+P*G*.14,v*.36,v*.05,8)}},{depth:.06,cut:(z,G,v)=>{z.moveTo(0,0),z.lineTo(G,0),z.lineTo(G,v),z.lineTo(G*.9,v),z.bezierCurveTo(G*.91,v*.55,G*.8,v*.6,G*.72,v*.44),z.bezierCurveTo(G*.66,v*.58,G*.56,v*.38,G*.5,v*.56),z.bezierCurveTo(G*.44,v*.38,G*.34,v*.58,G*.28,v*.44),z.bezierCurveTo(G*.2,v*.6,G*.09,v*.55,G*.1,v),z.lineTo(0,v),z.closePath()}});$.position.set(0,2.5,-1.07),i.add($)}function M(O,k,$,z,G){u(f(O,.11,k,.03),o,0,$-.055,G),u(f(O-.06,.03,.03),l,0,$-.115,G+k/2-.02);let v=O-.3,I=an(v,.4,(U,N,L)=>{In(U,0,0,N,L,L*.2);for(let y of[-1,1])bn(U,N/2+y*L*.45,L/2,N/2+y*(N/2-L*.4),L/2,L*.14,6);U.fillStyle="#000",U.beginPath(),U.arc(N/2,L/2,L*.34,0,7),U.fill(),U.strokeStyle=on(230),U.lineWidth=L*.04,U.stroke(),U.fillStyle=on(255),U.font=L*.46+"px Tho, serif",U.textAlign="center",U.textBaseline="middle",U.fillText("\u58FD",N/2,L/2)},{depth:.045});I.position.set(0,$-.33,G+k/2-.09),i.add(I);let P=$-.1-z;for(let U of[-1,1])for(let N of[-1,1]){let L=U*(O/2-.14),y=G+N*(k/2-.13);u(f(.17,P,.17,.05),o,L,z+P/2,y);for(let R of[$-.56,z+.3])u(f(.2,.05,.2,.02),l,L,R,y);u(f(.26,.13,.26,.06),l,L,z+.065,y)}}M(3.9,1.5,0,-1.9,-.45),M(3,.95,-.82,-1.9,.9),C();function g(O,k,$,z){let G=new un;return G.moveTo(0,0),G.quadraticCurveTo(k,O*.45,0,O),G.quadraticCurveTo(-k,O*.45,0,0),u(new Ss(G,12),$,0,0,0,z)}let A=n(512,512,(O,k,$)=>{O.fillStyle="#c8913c",O.fillRect(0,0,k,$);for(let z=0;z<1400;z++)O.fillStyle=e()<.5?"rgba(90,50,10,.07)":"rgba(255,225,150,.06)",O.beginPath(),O.arc(e()*k,e()*$,1+e()*7,0,7),O.fill()}),H=n(1024,256,(O,k,$)=>{O.fillStyle="#666",O.fillRect(0,0,k,$),O.lineCap="round";for(let z of[$*.18,$*.82])jh(O,0,z,k,z,7);for(let z=0;z<6;z++){let G=(z+.5)*(k/6);ci(O,G,$/2,$*.2),Ps(O,G+k/12,$/2,$*.16,z%2?1:-1,12,220)}});H.colorSpace=li,H.wrapS=Zi;let F=new tn({map:A,metalness:1,roughness:.24,clearcoat:.5,clearcoatRoughness:.15,envMapIntensity:1.7}),J=F.clone();J.bumpMap=H,J.bumpScale=6;let Q=(O,k,$,z,G,v=40)=>{let I=new De(O.map(y=>new Z(...y))),P=new We(I,v,1,14),U=P.attributes.position,N=new Z,L=new Z;for(let y=0;y<=v;y++){I.getPointAt(y/v,L);let R=k+($-k)*(y/v);for(let b=0;b<=14;b++){let T=y*15+b;N.fromBufferAttribute(U,T).sub(L).multiplyScalar(R).add(L),U.setXYZ(T,N.x,N.y,N.z)}}return u(P,z,0,0,0,G)};{let O=w(0,0,-.45);u(f(.62,.06,.4),o,0,.03,0,O),u(f(.54,.05,.34),l,0,.085,0,O);for(let k=0;k<3;k++){let $=k*Math.PI*2/3+Math.PI/2,z=Math.cos($),G=Math.sin($);Q([[z*.15,.36,G*.15],[z*.22,.27,G*.22],[z*.17,.17,G*.17],[z*.21,.12,G*.21]],.055,.028,F,O,20),u(_(.045),F,z*.19,.3,G*.19,O)}u(p([[0,.26],[.15,.27],[.25,.34],[.29,.44],[.26,.53],[.2,.58],[.2,.62],[.255,.65],[.26,.68],[.22,.69]],96),J,0,0,0,O);for(let k of[.34,.58,.66])x(k===.34?.25:k===.58?.205:.262,.012,l,0,k,0,O);u(p([[.23,.68],[.2,.74],[.13,.81],[.06,.85],[.06,.88],[0,.88]],96),J,0,0,0,O);for(let k of[-1,1])Q([[k*.24,.54,0],[k*.37,.6,0],[k*.39,.73,0],[k*.3,.79,0],[k*.26,.69,0]],.036,.022,F,O),u(_(.03),F,k*.39,.73,0,O);u(_(.065),F,0,.93,-.01,O).scale.set(1,.85,1.25),u(_(.048),F,0,1,.07,O),u(_(.026),F,0,.985,.115,O);for(let k of[-1,1])u(new Qe(.016,.05,10),F,k*.03,1.052,.06,O).rotation.z=-k*.5,Q([[k*.04,.93,.05],[k*.05,.875,.09]],.022,.018,F,O,8);Q([[0,.94,-.08],[0,1.02,-.13],[0,1.08,-.08]],.028,.008,F,O,16)}for(let O of[-1,1]){let k=w(O*.82,0,-.3);k.scale.set(O<0?1:-1,1,1),u(f(.42,.05,.28),o,0,.025,0,k),u(new ee(.15,40,20,0,Math.PI*2,0,Math.PI/2),J,-.01,.07,0,k).scale.set(1.15,.6,.85),x(.15,.014,F,-.01,.07,0,k).scale.set(1.15,.85,1),Q([[.13,.085,0],[.2,.1,0],[.235,.15,0]],.032,.026,F,k,12),u(_(.035),F,.245,.16,0,k).scale.set(1.3,.9,1);for(let[$,z]of[[.1,.11],[-.1,.11],[.1,-.11],[-.1,-.11]])u(_(.035),F,$,.07,z,k).scale.y=.6;for(let $ of[-.045,.045]){Q([[.02,.15,$],[-.035,.37,$],[0,.6,$]],.015,.022,F,k,16);for(let z of[-.04,0,.04])Q([[.02,.165,$],[.085,.15,$+z]],.01,.004,F,k,6)}u(_(.13),J,-.03,.66,0,k).scale.set(1.25,.82,.8);for(let $ of[-1,1])for(let z=0;z<6;z++){let G=g(.3-z*.018,.05,F,k);G.position.set(.03-z*.012,.73-z*.028,$*(.095+z*.004)),G.rotation.z=1.85+z*.1,G.rotation.y=$*.12}for(let $=-2;$<=2;$++)Q([[-.14,.66,$*.02],[-.27,.62,$*.04],[-.34,.5+Math.abs($)*.02,$*.055]],.022,.004,F,k,16);Q([[.06,.69,0],[.18,.8,0],[.11,.93,0],[.07,1.05,0],[.12,1.13,0]],.052,.022,F,k,48),u(_(.037),F,.13,1.14,0,k).scale.x=1.3,Q([[.16,1.138,0],[.3,1.1,0]],.017,.003,F,k,10);for(let $ of[-.028,.028])u(_(.008),h(1707269,.2),.145,1.15,$,k);Q([[.11,1.175,0],[.06,1.2,0],[.01,1.18,0]],.009,.003,F,k,10);for(let $=0;$<5;$++){let z=new Jt;z.position.set(.3,1.09,0),z.rotation.y=$*1.26,k.add(z),g(.085,.035,F,z).rotation.x=.5}u(_(.018),l,.3,1.11,0,k)}for(let O of[-1.5,1.5]){let k=w(O,0,-.66);u(p([[0,0],[.13,0],[.135,.04],[.085,.08],[.082,.5],[.115,.58],[.12,.6],[.095,.6],[.075,.52]],64),J,0,0,0,k);for(let $ of[.09,.3,.48])x(.087,.009,l,0,$,0,k);for(let $=0;$<9;$++){let z=$*2.4,G=.015+$%3*.018;u(m(.005,.005,.45,6),h(9198124,.9),Math.cos(z)*G,.68,Math.sin(z)*G,k).rotation.set(Math.sin(z)*G*1.4,0,-Math.cos(z)*G*1.4)}}let Y=new Z(0,0,.02);{let O=w(Y.x,0,Y.z);uc({parent:O,mat:J,matNoi:F}),u(m(.2,.2,.02,48),h(9274745,1),0,.29,0,O)}let tt=[],rt=n(64,128,O=>{let k=O.createRadialGradient(32,86,2,32,76,52);k.addColorStop(0,"rgba(255,255,230,1)"),k.addColorStop(.3,"rgba(255,200,80,.95)"),k.addColorStop(.65,"rgba(255,110,20,.45)"),k.addColorStop(1,"rgba(255,80,0,0)"),O.fillStyle=k,O.beginPath(),O.moveTo(32,4),O.bezierCurveTo(44,46,62,70,56,96),O.bezierCurveTo(48,128,16,128,8,96),O.bezierCurveTo(2,70,20,46,32,4),O.fill()});for(let O of[-1.2,1.2]){let k=w(O,0,-.18);u(p([[0,0],[.18,0],[.185,.03],[.15,.06],[.16,.09],[.07,.14],[.035,.22],[.055,.27],[.095,.33],[.09,.38],[.04,.44],[.03,.52],[.05,.56],[.03,.6],[.035,.66],[.13,.71],[.135,.735],[.11,.735],[0,.72]],80),F,0,0,0,k);for(let[G,v]of[[.165,.05],[.095,.355],[.133,.728]])x(G,.01,l,0,v,0,k);u(m(.056,.06,.46,32),h(11735564,.35,{emissive:2753024}),0,.96,0,k),u(m(.004,.004,.04,6),h(2236962,1),0,1.21,0,k);let $=new ri(new Yn({map:rt,blending:Oi,depthWrite:!1,color:16763024}));$.center.set(.5,.15),$.position.set(0,1.21,0),$.scale.set(.1,.22,1),k.add($);let z=new Ui(16752704,1.6,5,1.8);z.position.set(0,1.35,.2),k.add(z),tt.push({f:$,l:z,p:O})}let nt={},st=(O,k)=>{let $=new Jt;k($),$.visible=!1,i.add($),nt[O]={g:$,t:0}},at=h(3107626,.55,{side:Se});st("hoa",O=>{u(p([[0,0],[.11,0],[.16,.12],[.17,.24],[.07,.4],[.065,.5],[.11,.55],[.085,.55],[0,.5]]),d,-1.66,0,-.1,O);let z=h(15899572,.5,{side:Se}),G=h(16773870,.5,{side:Se});[[0,1.3,0],[-.22,1.08,.06],[.2,1.12,.03],[-.06,.96,.17],[.14,.9,.16]].forEach(([v,I,P],U)=>{u(new We(new $i(new Z(-1.66,.45,-.1),new Z(-1.66+v*.2,.8,-.1+P*.3),new Z(-1.66+v,I,-.1+P)),16,.011,6),at,0,0,0,O);let N=new Jt;N.position.set(-1.66+v,I,-.1+P),N.rotation.x=.35,O.add(N);for(let L=0;L<2;L++)for(let y=0;y<8;y++){let R=new Jt;R.rotation.y=y/8*Math.PI*2+L*.4,N.add(R);let b=g(.15-L*.03,.07,U%3===2?G:z,R);b.rotation.x=1.05-L*.6}u(_(.028),h(15254842,.6),0,.02,0,N)});for(let v=0;v<6;v++){let I=new Jt;I.position.set(-1.66,.55,-.1),I.rotation.y=v*1.1,O.add(I),g(.36,.13,at,I).rotation.x=.9+v%2*.35}});function W(O,k,$,z,G){u(p([[0,0],[z*.5,0],[z*.3,.05],[z*.25,.13],[z,.17],[z*1.05,.2],[z*.95,.2],[0,.18]]),c,O,k,$,G)}st("qua",O=>{W(1.64,0,-.1,.3,O),u(_(.15),h(11122746,.55),1.64,.34,-.1-.04,O);for(let z=0;z<5;z++){let G=new $i(new Z(-.2,.08,0),new Z(0,-.05,0),new Z(.2,.1,0)),v=u(new We(G,16,.036,10),h(14267946,.45),1.64+(z-2)*.012,.23,-.1+.08+z*.04,O);v.rotation.y=(z-2)*.09}[[-.17,.27,.07,15235343],[.18,.27,.06,15235343],[.1,.42,.03,12788250],[-.11,.42,.02,14239772]].forEach(([z,G,v,I])=>u(_(.08),h(I,.45),1.64+z,G,-.1+v,O))}),st("tra",O=>{u(f(.62,.035,.24),a,-.62,.018,.14,O);for(let k of[-1,0,1]){let $=-.62+k*.19;u(p([[0,0],[.04,0],[.07,.1],[.062,.1],[.038,.015],[0,.015]]),d,$,.035,.14,O),u(m(.058,.058,.004),h(k?9071134:12572902,.05),$,.115,.14,O)}}),st("ruou",O=>{u(p([[0,0],[.09,0],[.13,.08],[.13,.18],[.04,.31],[.033,.42],[.05,.45],[0,.45]]),d,.95,0,.1,O),x(.128,.008,l,.95,.13,.1,O),u(_(.038),a,.95,.47,.1,O),u(f(.5,.035,.2),a,.52,.018,.17,O);for(let k of[-1,0,1])u(p([[0,0],[.028,0],[.05,.075],[.043,.075],[.025,.012],[0,.012]]),d,.52+k*.15,.035,.17,O)});let q=-.82;st("banh",O=>{let k=h(3495711,.7),$=h(14272906,.8);[[0,0],[0,.13]].forEach(([,z],G)=>{let v=new Jt;v.position.set(-1.1,q+.065+z,.82),v.rotation.y=G*.3,O.add(v),u(f(.38,.125,.38,.025),k,0,0,0,v);for(let I of[-.09,.09])u(f(.014,.135,.39),$,I,0,0,v),u(f(.39,.135,.014),$,0,0,I,v)}),W(-.62,q,1.14,.17,O),[[0,.24,0],[-.07,.23,.04],[.07,.23,.04],[0,.23,-.07],[0,.31,0]].forEach(([z,G,v],I)=>u(m(.055,.06,.055),h(I%2?13212245:14200938,.65),-.62+z,q+G,1.14+v,O))}),st("co",O=>{u(m(.6,.57,.035,64),c,.05,q+.018,.88,O),x(.59,.016,l,.05,q+.04,.88,O);let k=($,z,G,v)=>{u(p([[0,0],[G*.6,0],[G,.05],[G*.93,.055],[G*.55,.018],[0,.018]]),d,$,q+.035,z,O),v($,q+.06,z)};k(-.2,.74,.21,($,z,G)=>{let v=u(_(.14),h(12595228,.75),$,z-.01,G,O);v.scale.y=.62;for(let I=0;I<90;I++){let P=e()*6.28,U=Math.sqrt(e())*.13;u(_(.011),h(13910826,.6),$+Math.cos(P)*U,z-.01+.087*Math.sqrt(Math.max(0,1-(U/.14)**2)),G+Math.sin(P)*U,O).castShadow=!1}}),k(.26,.86,.27,($,z,G)=>{let v=new tn({color:13208108,roughness:.42,clearcoat:.5}),I=(P,U,N,L,y,R,b)=>{let T=u(_(P),v,$+y,z+R,G+b,O);return T.scale.set(U,N,L),T};I(.12,1.3,.8,.95,.02,.08,0),I(.06,1,.9,.9,.16,.1,0);for(let P of[-1,1])I(.075,1.35,.6,.3,.03,.13,P*.1).rotation.z=.45;u(new We(new De([new Z($-.08,z+.1,G),new Z($-.155,z+.16,G),new Z($-.165,z+.215,G)]),14,.028,10),v,0,0,0,O),I(.034,1.15,1,.85,-.172,.222,0),u(new Qe(.01,.035,8),v,$-.218,z+.216,G,O).rotation.z=Math.PI/2+.15,u(_(.022),h(10292504,.7),$-.232,z+.206,G,O),u(_(.016),h(10295826,.7),$-.17,z+.257,G,O).scale.set(1.5,.8,.4)}),k(-.28,1.08,.13,($,z,G)=>{for(let v=0;v<6;v++)u(m(.028,.028,.1),h(13209469,.6),$+(v%3-1)*.06,z+(v>2?.045:0),G,O).rotation.x=Math.PI/2}),k(.18,1.14,.12,($,z,G)=>{u(_(.075),h(7311156,.7),$,z-.01,G,O).scale.y=.5})}),st("trau",O=>{W(.98,q,1.16,.2,O);for(let k=0;k<7;k++){let $=new Jt;$.position.set(.96,q+.205+k*.004,1.16),$.rotation.y=k*.9,O.add($),g(.18,.11,h(4160812,.5,{side:Se}),$).rotation.x=Math.PI/2-.08}for(let[k,$]of[[0,0],[.07,.04],[-.04,.07]])u(_(.038),h(7114543,.4),.98+k,q+.27,1.14+$,O).scale.y=1.35}),st("ma",O=>{let k=h(15318335,.75);for(let $=0;$<9;$++){let z=u(f(.3,.018,.22,.004),k,1.24+(e()-.5)*.02,q+.01+$*.02,.74,O);z.rotation.y=(e()-.5)*.15}u(f(.11,.004,.11),h(11735564,.5),1.24,q+.19,.74,O)});for(let O in nt)nt[O].g.visible=!0;return u(f(2.3,.84,.5),o,0,.42,-.98),u(f(2.32,.03,.52),l,0,.83,-.98),{flames:tt}}function Yf({parent:i,mesh:t,vang:e,x:n,y:s,z:r,s:o=.092}){let a=new Jt;a.position.set(n,s,r),a.scale.setScalar(o),i.add(a);let l=(W,q,O=0,k=0,$=0)=>t(W,q,O,k,$,a),c=e.clone();c.vertexColors=!0,c.metalness=.82,c.roughness=.38,c.emissiveIntensity=.7,c.side=Zn;let h=e.clone();h.color.setHex(14459958),h.roughness=.42;let d=e.clone();d.color.setHex(15380800),d.roughness=.5;let u=e.clone();u.color.setHex(16507808),u.roughness=.2;let f=e.clone();f.color.setHex(3810308),f.roughness=.12,f.emissive=new Yt(0);let p=e.clone();p.color.setHex(9067538),p.roughness=.2;let _=e.clone(),m=(W,q)=>Math.exp(-((W/q)**2)),x=(W,q,O,k,$,z)=>m(W-O,$)*m(q-k,z),w=(W,q,O)=>{let k=Math.min(1,Math.max(0,(O-W)/(q-W)));return k*k*(3-2*k)},E=(W,q)=>{if(q<=W[0][0])return W[0][1];for(let O=1;O<W.length;O++)if(q<=W[O][0]){let[k,$]=W[O-1],[z,G]=W[O],v=W[Math.max(0,O-2)][1],I=W[Math.min(W.length-1,O+1)][1],P=(q-k)/(z-k);return .5*(2*$+(G-v)*P+(2*v-5*$+4*G-I)*P*P+(3*$-v-3*G+I)*P*P*P)}return W[W.length-1][1]},C=[[-1.2,.03],[-1.13,.3],[-1,.47],[-.82,.63],[-.6,.79],[-.32,.9],[-.05,.96],[.2,.93],[.45,.95],[.72,.94],[.95,.8],[1.1,.52],[1.2,.02]],M=[[-1.2,.3],[-1.13,.6],[-1,.74],[-.82,.8],[-.6,.85],[-.3,.9],[0,.89],[.25,.95],[.5,.97],[.75,.9],[.95,.72],[1.1,.45],[1.2,.05]],S=[[-1.2,.02],[-.9,.2],[-.6,.45],[-.2,.82],[.2,1.05],[.6,1.08],[.95,.85],[1.2,.05]],g=W=>-.615-.3*W*W+.012*Math.cos(W*20)*m(W,.12);function A(W,q){let O=Math.abs(W),k=0;k+=.11*x(O,q,.38,.33,.27,.085),k+=.035*x(W,q,0,.36,.11,.1),k-=.018*x(O,q,.072,.38,.024,.09),k+=.045*x(O,q,.34,.66,.26,.19);for(let[P,U]of[[.6,.009],[.74,.007]])k-=U*m(q-P-.02*Math.cos(W*7),.022)*m(W,.45);k-=.2*x(O,q,.38,.13,.19,.125),k+=.016*x(O,q,.37,-.05,.18,.05),k-=.04*x(O,q,.88,.42,.15,.25),k+=.16*x(O,q,.63,-.1,.15,.11),k-=.11*x(O,q,.58,-.5,.15,.17);let $=w(.36,-.29,q)*w(-.43,-.31,q);k+=$*(.27+.02*m(q-0,.1))*m(W,.075+.055*w(.2,-.3,q)),k+=.1*x(W,q,0,-.27,.095,.075),k+=.14*x(O,q,.14,-.32,.065,.062),k-=.05*m(Math.hypot(O-.14,(q+.32)*1.1)-.095,.018)*w(.12,.17,O),k-=.05*x(O,q,.085,-.395,.045,.02);let z=Math.min(1,Math.max(0,(-.3-q)/.42));q<-.26&&q>-.8&&(k+=(-.1*m(O-(.23+.27*Math.pow(z,.8)),.032)+.055*m(O-(.32+.27*Math.pow(z,.8)),.055))*m(q+.52,.22)),k+=.02*x(O,q,.055,-.49,.022,.06)-.022*x(W,q,0,-.49,.028,.065),k+=.06*x(W,q,0,-.63,.34,.16);let G=g(W),v=w(.34,.2,O),I=G+.066-.018*m(W,.06)+.01*m(O-.09,.06)-.2*W*W;return k+=.11*v*w(I+.012,I-.008,q)*w(G-.004,G+.025,q),k+=.135*w(.31,.1,O)*m(q-(G-.068),.046),k-=.085*w(.34,.26,O)*m(q-G,.014),k-=.035*x(W,q,0,-.775,.2,.038),k-=.03*x(O,q,.33,G,.035,.035),k+=.085*x(W,q,0,-.93,.25,.11),k}let H=(W,q)=>{let O=Math.max(.03,E(C,q)),k=Math.min(.985,Math.abs(W)/O),$=Math.pow(k,1/.86),z=Math.sqrt(1-$*$);return E(M,q)*Math.pow(z,.82)+A(W,q)*w(.2,.7,z)};{let W=Ot?150:240,q=Ot?170:260,O=[],k=[],$=[];for(let G=0;G<=q;G++){let v=G/q*2-1,I=-.1+(v<0?1.1:1.3)*(.6*v+.4*v*v*v),P=Math.max(.001,E(C,I)),U=E(M,I),N=E(S,I);for(let L=0;L<=W;L++){let y=L/W*2-1,R=Math.PI*(.38*y+.62*y*y*y),b=Math.sin(R),T=Math.cos(R),V=P*Math.sign(b)*Math.pow(Math.abs(b),.86),j=w(.2,.7,T),K=(T>=0?U:-N)*Math.pow(Math.abs(T),.82)+(j>0?A(V,I)*j:0);O.push(V,I,K);let lt=Math.abs(V),ft=g(V),yt=1,vt=0;j>.3&&(yt-=.16*x(lt,I,.63,-.33,.17,.1)+.3*x(lt,I,.38,.2,.17,.06)+.5*m(I-ft,.012)*w(.34,.26,lt)+.55*x(lt,I,.085,-.398,.04,.018),yt-=.16*m(Math.hypot(lt-.14,(I+.32)*1.1)-.095,.016)*w(.12,.17,lt)+.14*m(I+.775,.028)*m(V,.18),I<-.28&&I>-.8&&(yt-=.45*m(lt-(.23+.27*Math.pow(Math.min(1,Math.max(0,(-.3-I)/.42)),.8)),.032)*m(I+.52,.2)),vt=w(.3,.2,lt)*w(ft-.11,ft-.085,I)*w(ft+.075,ft+.045,I)),k.push(yt*(1-.08*vt),yt*(1-.27*vt),yt*(1-.34*vt))}}for(let G=0;G<q;G++)for(let v=0;v<W;v++){let I=G*(W+1)+v,P=I+W+1;$.push(I,I+1,P,P,I+1,P+1)}let z=new _e;z.setAttribute("position",new Ht(O,3)),z.setAttribute("color",new Ht(k,3)),z.setIndex($),z.computeVertexNormals(),l(z,c)}let F=(W,q,O,k=20,$=z=>Math.pow(1-z,.75)*w(-.15,.12,z)+.04)=>{let z=new De(W.map(N=>new Z(...N))),G=Ot?4:6;Ot&&(k=Math.max(6,Math.round(k*.55)));let v=new We(z,k,1,G),I=v.attributes.position,P=new Z,U=new Z;for(let N=0;N<=k;N++){z.getPointAt(N/k,U);let L=q*$(N/k);for(let y=0;y<=G;y++){let R=N*(G+1)+y;P.fromBufferAttribute(I,R).sub(U).multiplyScalar(L).add(U),I.setXYZ(R,P.x,P.y,P.z)}}return v.computeVertexNormals(),l(v,O)},J=7,Q=()=>(J=J*16807%2147483647)/2147483647-.5;for(let W of[-1,1]){let q=W*.375,O=.13,k=.215,$=.19,z=H(q,O)-k+.082,G=(N,L,y=0)=>z+Math.sqrt(Math.max(0,(k+y)**2-N*N-L*L)),v=N=>.16*N*W,I=N=>.078*Math.pow(Math.max(0,1-(N/$)**2),.8)+v(N),P=N=>-.044*Math.max(0,1-(N/$)**2)+v(N);l(new ee(k,40,30),u,q,O,z);let U=(N,L,y,R,b)=>{let T=l(new ee(k+L,32,8,0,Math.PI*2,0,Math.asin(N/(k+L))),y,q,O,z);T.rotation.x=Math.PI/2-Math.asin(b/k),T.rotation.z=-Math.asin(R/k)};U(.08,.0025,p,-W*.006,.006),U(.042,.0045,f,-W*.006,.006),l(new ee(.012,10,8),u,q+.016,O+.028,G(.022,.022,.005));for(let[N,L,y]of[[I,1,.1],[P,-1,.078]]){let T=[],V=[],j=[];for(let ft=0;ft<=7;ft++)for(let yt=0;yt<=36;yt++){let vt=-$*1.12+yt/36*$*2.24,Vt=ft/7,it=N(vt)+L*y*Vt,Ie=G(vt,it,.018),oe=Ie*(1-w(.35,1,Vt))+(H(q+vt,O+it)+.006)*w(.35,1,Vt);T.push(q+vt,O+it,oe);let Me=1-.14*m(Vt-.45,.12)*(L>0?1:.5);V.push(Me,Me,Me)}for(let ft=0;ft<7;ft++)for(let yt=0;yt<36;yt++){let vt=ft*37+yt,Vt=vt+36+1;L>0?j.push(vt,vt+1,Vt,Vt,vt+1,Vt+1):j.push(vt,Vt,vt+1,Vt,Vt+1,vt+1)}let K=new _e;K.setAttribute("position",new Ht(T,3)),K.setAttribute("color",new Ht(V,3)),K.setIndex(j),K.computeVertexNormals(),l(K,c);let lt=[];for(let ft=0;ft<=12;ft++){let yt=-$+ft/12*$*2;lt.push([q+yt,O+N(yt),G(yt,N(yt),.022)])}F(lt,L>0?.017:.0085,L>0?d:p,32,ft=>.45+.55*Math.sin(Math.PI*ft))}{let N=[];for(let L=0;L<=10;L++){let y=-$*.9+L/10*$*1.9,R=I(y)+.033;N.push([q+y,O+R,Math.max(H(q+y,O+R)+.008,G(y,R,.022))])}F(N,.0065,p,24,L=>Math.sin(Math.PI*(.05+.9*L)))}F([[q+W*$*.95,O+v(W*$),G($*.95,.02,.02)],[q+W*.22,O+.05,H(q+W*.22,O+.05)+.004],[q+W*.29,O+.085,H(q+W*.29,O+.085)-.004]],.008,d,10)}let Y=W=>.285+.17*Math.pow(W,.85)-.02*Math.pow(W,6);for(let W of[-1,1])for(let q=0;q<110;q++){let O=q%55/54,k=.11+.56*O+Q()*.02,$=Y(O)+Q()*.085*(1-.6*O),z=k+.15+O*.04,G=Y(Math.min(1.25,O+.27))+.012+Q()*.03,v=(I,P,U)=>[W*I,P,H(I,P)+U];F([v(k,$,-.006),v((k+z)/2,($+G)/2+.012,.026),v(z,G,.012)],.016*(1-.45*O*O),d,8)}let tt=(W,q)=>H(W,q),rt=h.clone();rt.color.setHex(13670960);for(let W of[-1,1])for(let q=0;q<26;q++){let O=q%13/12,k=.02+O*.17+Q()*.012,$=-.462-O*.035+Q()*.02;F([[W*k,$,tt(k,$)-.006],[W*(k+.06),$-.04,tt(k+.06,$-.04)+.025],[W*(k+.13),$-.13-O*.03,tt(k+.13,$-.13)+.012]],.015,q%3?rt:h,14)}for(let W=0;W<144;W++){let q=W%3,O=(W/3|0)/47-.5,k=O*.56+Q()*.02,$=-.84-q*.08-O*O*.3+Q()*.07,z=Math.sin(W*1.7)*.045,G=1.85-Math.abs(O)*1.4+Q()*.22;F([[k,$,tt(k,$)-.02],[k*1.08+z,$-G*.26,1.04-q*.055-O*O*.6],[k*.72-z,$-G*.55,1.14-q*.05-O*O*.4],[k*.4+z*.8,$-G*.8,1.17-q*.045],[k*.14-z*.3,$-G,1.2-q*.04+Q()*.07]],.031,h,34)}for(let W=-5;W<=5;W++){let q=W*.012;F([[q*.9,-.76,tt(q,-.76)-.008],[q*.8,-.86,tt(q,-.86)+.035],[q*.15,-1.02+Math.abs(q),tt(0,-.93)+.075]],.0105,W%2?rt:h,10)}let nt=e.clone();nt.color.setHex(12159016),nt.roughness=.46;for(let W of[-1,1]){for(let q=0;q<14;q++){let O=q/13;F([[W*.9,.72,.46-O*.5],[W*.985,.48-O*.04,.34-O*.46],[W*1,.34-O*.1,.1-O*.46],[W*.9,.2-O*.2,-.3-O*.45]],.024,nt,16)}for(let q=0;q<6;q++){let O=q/5;F([[W*.93,.42-O*.08,.4-O*.09],[W*.985,.24-O*.07,.36-O*.07],[W*.96,.08-O*.06,.34-O*.04]],.022,h,12)}}for(let W of[-1,1]){let q=($,z)=>F($.map(([G,v,I])=>[W*G,v,I]),z,e,24,()=>1);q([[.94,.14,.14],[1.04,.3,.02],[1.06,.16,-.14],[1.02,-.14,-.08],[.97,-.3,.03],[.93,-.22,.12]],.045),q([[.97,.1,.06],[1,.16,-.03],[.99,-.06,-.05],[.96,-.12,.03]],.03),l(new ee(.17,20,14),e,W*.945,0,-.01).scale.set(.35,1.45,.9),l(new ee(.09,16,12),e,W*.93,-.27,.02).scale.set(.5,1.2,.8)}l(new ee(1,48,32,Math.PI*.94,Math.PI*1.12),nt,0,.12,-.1).scale.set(1,1.08,1.02);for(let W=0;W<46;W++){let q=Math.PI*(.6+.8*(W/45)),O=Math.sin(q),k=Math.cos(q);F([[O*.99,.72,k*1.03-.1],[O*1.02,.15,k*1.04-.1],[O*.86,-.42,k*.9-.1],[O*.62,-.72,k*.62-.1]],.035,nt,18)}let st=e.clone();st.color.setHex(13868084),st.roughness=.42;let at=(W,q,O,k,$)=>{let z=[];for(let G=0;G<48;G++){let v=G/48*Math.PI*2,I=Math.sin(v),P=Math.cos(v),U=W+.1*P-.1+k*I,N=E(C,Math.min(1.05,U))+q,L=(P>=0?E(M,Math.min(1.05,U)):E(S,U))+q;z.push(new Z(N*Math.sign(I)*Math.pow(Math.abs(I),.86),U,L*Math.sign(P)*Math.pow(Math.abs(P),.82)))}l(new We(new De(z,!0),160,O,12,!0),$)};at(.85,.12,.115,0,_),[[1.01,.18,.08],[1.17,.17,.12],[1.31,.07,.15]].forEach(([W,q,O],k)=>{at(W,q,.12,O,k%2?_:st),at(W+.015,q-.006,.12,-O,k%2?st:_)}),l(new ee(1.11,56,28,0,Math.PI*2,0,Math.PI/2),_,0,1.17,-.09).scale.set(1,.62,1.08);for(let W of[-1,1]){let q=F([[W*.14,.78,-1.1],[W*.3,.3,-1.2],[W*.34,-.3,-1.13],[W*.42,-.85,-1.08]],.17,st,24,k=>.55+.45*k),O=q.geometry.attributes.position;for(let k=0;k<O.count;k++)O.setZ(k,-1.14+(O.getZ(k)+1.14)*.45);q.geometry.computeVertexNormals()}{let W=E(M,.97)+.31;for(let q=0;q<8;q++){let O=q/8*6.2832;l(new ee(.05,10,8),_,Math.cos(O)*.095,1.02+Math.sin(O)*.095,W-.03).scale.set(1,1,.6)}l(new ee(.07,18,14),u,0,1.02,W)}return a}function Zf({parent:i,mesh:t,x:e,y:n,z:s,k:r=1}){let o=new Jt;o.position.set(e,n,s),o.scale.setScalar(r),i.add(o);let a=(v,I,P,U)=>{let N=document.createElement("canvas");N.width=v,N.height=I,P(N.getContext("2d"),v,I);let L=new hn(N);return U&&(L.colorSpace=Be),L.anisotropy=8,L},l=new Ue({color:15907912,metalness:.92,roughness:.34,emissive:3810820,side:Se}),c=l.clone();c.color.setHex(12881708),c.roughness=.44;let h=(v,I=5)=>{let P=l.clone();return P.bumpMap=v,P.bumpScale=I,P},d=Ot?56:96,u=(v,I,P=0,U=0,N=0)=>t(v,I,P,U,N,o),f=(v,I,P,U,N,L)=>{let y=u(new ee(v,Ot?14:24,Ot?10:18),I,P,U,N);return L&&y.scale.set(...L),y},p=(v,I,P,U=l,N=24)=>{let L=new De(v.map(V=>new Z(...V))),y=new We(L,N,1,12),R=y.attributes.position,b=new Z,T=new Z;for(let V=0;V<=N;V++){L.getPointAt(V/N,T);let j=I+(P-I)*(V/N);for(let K=0;K<=12;K++){let lt=V*13+K;b.fromBufferAttribute(R,lt).sub(T).multiplyScalar(j).add(T),R.setXYZ(lt,b.x,b.y,b.z)}}return y.computeVertexNormals(),u(y,U)},_=(v,I,P,U,N,L=Math.PI/2,y=1,R=l)=>{let b=u(new me(v,I,8,d),R,P,U,N);return b.rotation.x=L,b.scale.y=y,b},m=(v,I,P=0)=>{let U=[],N=[],L=[],y=d,R=v[0][0],b=v[v.length-1][0];v.forEach(([V,j,K,lt=0])=>{let ft=(V-R)/(b-R);for(let yt=0;yt<=y;yt++){let vt=(yt/y-.5)*6.2832,Vt=1+P*Math.pow(1-ft,1.6)*(Math.sin(vt*9+.6)*.7+Math.sin(vt*17)*.3);U.push(Math.sin(vt)*j*Vt,V,Math.cos(vt)*K*Vt+lt),N.push(yt/y,ft)}});for(let V=0;V<v.length-1;V++)for(let j=0;j<y;j++){let K=V*(y+1)+j,lt=K+y+1;L.push(K,K+1,lt,lt,K+1,lt+1)}let T=new _e;return T.setAttribute("position",new Ht(U,3)),T.setAttribute("uv",new Ht(N,2)),T.setIndex(L),T.computeVertexNormals(),u(T,I)},x=.24,w=new Ne(.29*Math.SQRT2,.35*Math.SQRT2,x,4,1).rotateY(Math.PI/4);u(w,l,0,x/2+.035,0).scale.z=.62,u(new Ze(.73,.035,.47),c,0,.018,0),u(new Ze(.6,.025,.39),l,0,x+.047,0);let E=a(1024,384,(v,I,P)=>{v.fillStyle="#c89530",v.fillRect(0,0,I,P),v.strokeStyle="#5a3a06",v.lineWidth=9,v.strokeRect(14,14,I-28,P-28),v.lineWidth=4,v.strokeRect(34,34,I-68,P-68),v.fillStyle="#4a2e02",v.textAlign="center",v.font="bold 58px serif",v.fillText("QU\u1ED0C C\xD4NG TI\u1EBET CH\u1EBE",I/2,116),v.fillText("H\u01AFNG \u0110\u1EA0O \u0110\u1EA0I V\u01AF\u01A0NG",I/2,190),v.font="bold 100px serif",v.fillText("TR\u1EA6N QU\u1ED0C TU\u1EA4N",I/2,312)},!0),C=u(new Ce(.5,.19),new Ue({map:E,metalness:.45,roughness:.4,emissive:16777215,emissiveMap:E,emissiveIntensity:.16}),0,x/2+.035,.214);C.rotation.x=-Math.atan(.06*.62/x);let M=x+.06;for(let v of[-1,1])p([[v*.085,M+.42,0],[v*.11,M+.22,.01],[v*.125,M+.05,.015]],.078,.062,l,10),_(.068,.009,v*.118,M+.17,.012),f(.066,l,v*.132,M+.035,.06,[.95,.6,1.75]),p([[v*.135,M+.03,.14],[v*.14,M+.04,.19],[v*.142,M+.085,.185]],.034,.012,l,10),_(.06,.008,v*.132,M+.012,.06,Math.PI/2,1.75);let S=a(1024,512,(v,I,P)=>{v.fillStyle="#808080",v.fillRect(0,0,I,P),v.lineCap="round";let U=(N,L)=>{v.lineWidth=N,v.strokeStyle="#fff",v.beginPath(),L(),v.stroke(),v.lineWidth=N*.4,v.strokeStyle="#222",v.beginPath(),L(),v.stroke()};for(let N=0;N<3;N++)for(let L=-1;L<22;L++)for(let y of[30,19,9])U(5,()=>v.arc(L*50+N%2*25,P-16-N*24,y,Math.PI,0));for(let N=-1;N<7;N++){let L=N*170+60;U(9,()=>{v.moveTo(L,P-92),v.bezierCurveTo(L+20,P-210,L+110,P-230,L+130,P-150),v.bezierCurveTo(L+142,P-100,L+80,P-96,L+78,P-140)}),U(7,()=>{v.arc(L+42,P-150,26,0,4.6)}),U(7,()=>{v.moveTo(L+120,P-100),v.quadraticCurveTo(L+150,P-190,L+182,P-112)})}U(8,()=>{v.moveTo(0,P-6),v.lineTo(I,P-6)}),U(6,()=>{v.moveTo(I*.5,0),v.quadraticCurveTo(I*.54,P*.6,I*.62,P)})});m([[M+.2,.3,.2,.012],[M+.3,.27,.175,.008],[M+.45,.215,.14],[M+.6,.17,.12],[M+.71,.155,.11]],h(S,7),.085),m([[M+.2,.3,.2,.012],[M+.205,.285,.188,.012]],c,.085);let g=new Ce(1,1,16,20),A=g.attributes.position;for(let v=0;v<A.count;v++){let I=A.getX(v)*2,P=.5-A.getY(v),U=.07+.075*P;A.setXYZ(v,I*U+.012*P,M+.69-P*.47,.122+.105*Math.pow(P,1.3)-I*I*.028+Math.sin(I*5)*.006*P)}g.computeVertexNormals(),u(g,h(S,6));for(let v of[-1,1])p([[v*.072,M+.69,.098],[v*.105,M+.48,.14],[v*.155,M+.22,.205]],.006,.006,c,16);let H=a(512,256,(v,I,P)=>{v.fillStyle="#808080",v.fillRect(0,0,I,P),v.strokeStyle="#a8a8a8",v.lineWidth=4;for(let U=0;U<5;U++)for(let N=0;N<9;N++)v.beginPath(),v.arc(N*62+U%2*31,U*56+20,17,.5,5.4),v.stroke()});m([[M+.71,.155,.11],[M+.8,.165,.118],[M+.92,.215,.135],[M+1.01,.23,.13],[M+1.08,.195,.11],[M+1.125,.115,.085],[M+1.15,.065,.065]],h(H,2.5)),m([[M+1.135,.072,.07,.004],[M+1.178,.058,.058,.006]],h(H,3)),_(.059,.006,0,M+1.178,.006,Math.PI/2,1,c),_(.065,.0035,0,M+1.159,.005,Math.PI/2,1,c),_(.073,.007,0,M+1.138,.004),p([[.05,M+1.135,.06],[.105,M+1.05,.112],[.165,M+.92,.112],[.17,M+.78,.09]],.008,.008,c,24);let F=a(512,512,(v,I)=>{v.fillStyle="#666",v.fillRect(0,0,I,I),v.lineCap="round",v.lineJoin="round";let P=(N,L,y="#fff")=>{v.lineWidth=N,v.strokeStyle=y,v.beginPath(),L(),v.stroke()};P(22,()=>v.rect(14,14,I-28,I-28)),P(8,()=>v.rect(44,44,I-88,I-88));let U=()=>{v.moveTo(256,190),v.bezierCurveTo(390,185,420,330,320,385),v.bezierCurveTo(230,435,110,380,125,285),v.bezierCurveTo(135,225,215,235,210,295),v.bezierCurveTo(212,345,300,345,300,295)};P(46,U),P(30,U,"#aaa");for(let N=0;N<26;N++){let L=N/26*6.2832,y=262+Math.cos(L)*130,R=302+Math.sin(L)*88;P(5,()=>v.arc(y,R,14,L-.6,L+2.2))}v.fillStyle="#ddd",v.beginPath(),v.ellipse(256,155,58,52,0,0,7),v.fill();for(let N of[-1,1]){let L=y=>256+N*y;v.fillStyle="#fff",v.beginPath(),v.arc(L(24),142,15,0,7),v.fill(),v.fillStyle="#222",v.beginPath(),v.arc(L(24),143,7,0,7),v.fill(),P(10,()=>{v.moveTo(L(28),108),v.quadraticCurveTo(L(50),70,L(100),66)}),P(7,()=>{v.moveTo(L(58),82),v.lineTo(L(66),56)}),P(6,()=>{v.moveTo(L(20),182),v.bezierCurveTo(L(80),215,L(95),150,L(150),170)});for(let y=0;y<4;y++)P(8,()=>{v.moveTo(L(52),135+y*17),v.quadraticCurveTo(L(92),128+y*24,L(100-y*6),108+y*30)});P(12,()=>{v.moveTo(L(108),300),v.quadraticCurveTo(L(160),270,L(168),232)});for(let y of[-20,0,20])P(6,()=>{v.moveTo(L(166),238),v.lineTo(L(168+y),206)});for(let[y,R]of[[165,100],[172,368]])P(7,()=>v.arc(L(y),R,24,.3,5.4)),P(6,()=>v.arc(L(y-4),R+3,10,.3,5.4))}P(8,()=>v.arc(256,178,26,.2,2.94),"#333"),P(7,()=>v.arc(256,160,12,3.3,6.1),"#333");for(let N=0;N<7;N++)for(let L of[30,17])P(5,()=>v.arc(76+N*60,462,L,Math.PI,0))}),J=new Ce(.19,.175,12,12),Q=J.attributes.position;for(let v=0;v<Q.count;v++){let I=Q.getX(v);Q.setZ(v,-I*I*1.9+Q.getY(v)*.02)}J.computeVertexNormals();let Y=h(F,9);Y.map=a(512,512,v=>{v.drawImage(F.image,0,0),v.globalCompositeOperation="screen",v.fillStyle="#777",v.fillRect(0,0,512,512)},!0),u(J,Y,0,M+.925,.145);for(let v of[-1,1])p([[v*.096,M+.838,.133],[v*.096,M+1.012,.135]],.006,.006,l,4),p([[-.096,M+.925+v*.088,.13],[0,M+.925+v*.088,.15],[.096,M+.925+v*.088,.13]],.006,.006,l,12);m([[M+.7,.166,.122],[M+.745,.168,.124],[M+.79,.17,.122]],c);for(let v of[.703,.787])_(.169,.008,0,M+v,0,Math.PI/2,.73);for(let v=-3;v<=3;v++){let I=v*.36;f(.018,l,Math.sin(I)*.17,M+.745,Math.cos(I)*.126,[1.3,1,.55])}f(.034,l,.085,M+.715,.118,[1,1,.7]),_(.026,.009,.085,M+.715,.143,0);for(let v of[0,1])p([[.085,M+.7,.14],[.09+v*.035,M+.58,.17+v*.004],[.085+v*.055,M+.45,.175]],.014,.008,l,16);let tt=new Ce(1,1,36,24),rt=tt.attributes.position;for(let v=0;v<rt.count;v++){let I=rt.getX(v)*2,P=.5-rt.getY(v),U=.2+.15*Math.pow(P,.8);rt.setXYZ(v,I*U,M+1.09-P*1,-.1-.135*P+Math.pow(Math.abs(I),2.2)*.085*(1-P*.6)+Math.sin(I*11+P*2)*.026*P)}tt.computeVertexNormals(),u(tt,c);let nt=v=>new Z(...v),st=(v,I,P,U,N)=>{let L=nt(v),y=nt(I).normalize(),R=new Z(0,0,1).addScaledVector(y,-y.z).normalize(),b=new Z().crossVectors(y,R).multiplyScalar(P),T=(K,lt,ft=U)=>L.clone().addScaledVector(y,K).addScaledVector(R,Math.cos(lt)*ft).addScaledVector(b,Math.sin(lt)*ft).toArray();[.03,.01,-.01,-.03].forEach((K,lt)=>{let ft=lt===3?.0088:.0102,yt=U+ft*.8;p([T(K,-1.1,yt),T(K,-.15,yt+.006),T(K,.9,yt),T(K,2,yt),T(K-.002,2.9,yt-.002)],ft*1.08,ft*.8,l,18),f(ft*1.12,l,...T(K,-.1,yt+.005)),f(ft*.8,l,...T(K-.002,2.9,yt-.002))});let V=nt(T(0,-1.45,U+.016));f(.03,l,V.x,V.y,V.z,[.8,1.35,1]).quaternion.setFromUnitVectors(new Z(0,1,0),y),p([T(.028,-1.6,U+.022),T(.05,-2.4,U+.016),T(.04,-3.45,U+.008)],.015,.009,l,12),f(.009,l,...T(.04,-3.45,U+.008)),p([V.toArray(),V.clone().lerp(nt(N),.55).toArray(),N],.026,.03,l,10)},at=(v,I,P,U)=>{let N=(R,b,T,V=[0,0,0])=>R.map((j,K)=>j+(b[K]-j)*T+V[K]);p([v,N(v,I,.5,[Math.sign(v[0])*.012,0,0]),I],.072,.062,l,18),f(.062,l,...I),f(.056,l,...v),p([I,N(I,P,.5),P],.062,.054,l,18);let L=nt(P).sub(nt(I)).normalize();for(let[R,b]of[[0,.054]]){let T=nt(P).addScaledVector(L,-R);u(new me(b,.006,8,d),c,T.x,T.y,T.z).quaternion.setFromUnitVectors(new Z(0,0,1),L)}f(.046,c,...nt(P).addScaledVector(L,-.012).toArray()),p([N(I,P,.65,[0,-.025,0]),N(I,U,.6),U],.045,.01,l,16).geometry.computeBoundingBox(),p([I,N(I,U,.6),U],.052,.008,c,16)},W=-.095,q=.215;at([-.17,M+1.045,0],[-.272,M+.855,.005],[-.178,M+.848,.168],[-.262,M+.64,.04]),p([[W-.008,M+.71,q],[W+.008,M+1.03,q]],.025,.025,l,4);for(let[v,I,P]of[[.71,-.008,.033],[.74,-.0065,.029],[1,.0065,.029],[1.03,.008,.033]])_(P-.006,.007,W+I,M+v,q);f(.02,l,W+.01,M+1.05,q),f(.019,l,W-.01,M+.69,q),st([W-.001,M+.852,q],[.05,1,0],1,.025,[-.172,M+.848,.172]);let O=nt([.228,M+.755,.152]),k=nt([.352,M+.03,.07]),$=O.clone().sub(k).normalize(),z=v=>O.clone().lerp(k,v),G=(v,I,P,U,N=l)=>p([z(v).toArray(),z(I).toArray()],P,U,N,8);at([.17,M+1.045,0],[.292,M+.85,-.012],[.296,M+.718,.112],[.305,M+.55,-.005]),G(.02,.185,.016,.016,c);for(let v of[.04,.165])G(v-.006,v+.006,.02,.02);{let v=z(0);f(.027,l,v.x,v.y,v.z,[1.1,.85,.8]).quaternion.setFromUnitVectors(new Z(0,1,0),$)}st(z(.105).toArray(),$.toArray(),-1,.016,[.292,M+.712,.118]);{let v=z(.2),I=new Jt;I.position.copy(v),I.quaternion.setFromUnitVectors(new Z(0,1,0),$),o.add(I),t(new Ze(.11,.022,.04),l,0,0,0,I);for(let P of[-1,1])t(new ee(.019,14,10),l,P*.06,.006,0,I);t(new ee(.024,16,12),c,0,-.008,0,I).scale.set(1,1.2,.95)}{let v=z(.21),I=z(1),P=v.distanceTo(I),U=new Ne(.027,.019,P,20),N=u(U,c,...v.clone().lerp(I,.5).toArray());N.scale.z=.6,N.quaternion.setFromUnitVectors(new Z(0,1,0),$);for(let L of[.24,.45,.72,.97]){let y=z(L),R=.028-.009*(L-.21),b=_(R,.006,y.x,y.y,y.z);b.quaternion.setFromUnitVectors(new Z(0,0,1),$),b.scale.set(1,.65,1)}f(.022,l,I.x,I.y,I.z,[1,1.2,.7])}return p([[0,M+1.13,.004],[0,M+1.24,.014]],.05,.048,l,4),Yf({parent:o,mesh:t,vang:l,x:0,y:M+1.29,z:.022,s:.094}),o}var X_=["2026-02-17","2027-02-06","2028-01-26","2029-02-13","2030-02-02","2031-01-23","2032-02-11","2033-01-31","2034-02-19","2035-02-08","2036-01-28","2037-02-15","2038-02-04","2039-01-24","2040-02-12"],Yo=(()=>{let i=new URLSearchParams(location.search).get("tet");if(i==="1")return!0;if(i==="0")return!1;let t=Date.now();return X_.some(e=>{let n=(t-new Date(e+"T00:00:00+07:00"))/864e5;return n>=-30&&n<15})})();var qt=(i,t,e)=>new Z(i,t,e),mc={},ve=(i,t=.55,e={})=>mc[i+":"+t]||(mc[i+":"+t]=new Ue(Object.assign({color:i,roughness:t,side:Se},e))),Jf=11,we=()=>(Jf=Jf*16807%2147483647)/2147483647;function Zo(){let i=new Map;return{them:(n,s,r,o,a)=>{let l=n.clone();l.applyMatrix4(new pe().compose(r||qt(0,0,0),o||new Ve,a||qt(1,1,1))),i.has(s)||i.set(s,[]),i.get(s).push(l)},xuat:(n,s,r,o,a=1)=>{let l=new Jt;l.position.set(s,r,o),l.scale.setScalar(a);for(let[c,h]of i){let d=new ie(Tr(h,!1),c);d.castShadow=d.receiveShadow=!0,l.add(d),h.forEach(u=>u.dispose())}return n.add(l),l}}}function Er(i,t,e,n=14,s=7){let r=new De(i),o=new We(r,n,1,s),a=o.attributes.position,l=qt(0,0,0),c=qt(0,0,0);for(let h=0;h<=n;h++){r.getPointAt(h/n,l);let d=t+(e-t)*(h/n);for(let u=0;u<=s;u++){let f=h*(s+1)+u;c.fromBufferAttribute(a,f).sub(l).multiplyScalar(d).add(l),a.setXYZ(f,c.x,c.y,c.z)}}return o.computeVertexNormals(),o}function tu(i,t=28){let e=new De(i.map(c=>qt(c[0],c[1],0))),n=new De(i.map((c,h)=>qt(h,c[2],c[3]))),s=34,r=[],o=[],a=[];for(let c=0;c<=s;c++){let h=e.getPoint(c/s),d=n.getPoint(c/s);for(let u=0;u<=t;u++){let f=u/t*Math.PI*2;r.push(h.x,h.y+Math.sin(f)*Math.max(.001,d.y),Math.cos(f)*Math.max(.001,d.z)),o.push(c/s,u/t)}}for(let c=0;c<s;c++)for(let h=0;h<t;h++){let d=c*(t+1)+h,u=d+t+1;a.push(d,u,d+1,u,u+1,d+1)}let l=new _e;return l.setAttribute("position",new Ht(r,3)),l.setAttribute("uv",new Ht(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function Cr(i,t,e,n=.5){let s=new Ce(1,1,4,7),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)*2,l=r.getY(o)+.5,c=t*Math.pow(Math.sin(Math.PI*Math.min(.97,.06+l*.94)),n);r.setXYZ(o,a*c*.5,e*i*l*l+a*a*c*.28,l*i)}return s.computeVertexNormals(),s}var Dn=(i,t,e)=>new Ve().setFromEuler(new On(i,t,e,"YXZ")),fc;function q_(){if(fc)return fc;let i=[];return(Ot?[[14,.062,.05],[12,.05,-.35],[9,.038,-.75],[6,.026,-1.15]]:[[22,.064,.08],[20,.056,-.18],[16,.048,-.45],[13,.039,-.75],[9,.03,-1.05],[6,.022,-1.35]]).forEach(([e,n,s],r)=>{for(let o=0;o<e;o++){let a=Cr(n*(.9+we()*.2),.0125,.34,.6);a.applyMatrix4(new pe().compose(qt(0,r*.0045,0),Dn(s+(we()-.5)*.14,o/e*6.2832+r*.31,0),qt(1,1,1))),i.push(a)}}),fc=Tr(i,!1),fc}function $f(i){let t=Cr(i,i*.62,.12,.7),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getZ(n)/i;e.setX(n,e.getX(n)*(1+Math.sin(s*19)*.22))}return t}function gc(i,t,e,n,s,r){let o=Zo(),a=ve(15659244,.14),l=ve(4155942),c=ve(3496223,.6),h=ve(r,.5,{emissive:r,emissiveIntensity:.1}),d=ve(13214236,.6);return o.them(new Ln([[0,0],[.075,0],[.085,.015],[.115,.11],[.085,.21],[.052,.28],[.05,.31],[.085,.36],[.07,.36],[0,.33]].map(f=>new xt(...f)),32),a),o.them(new me(.11,.008,6,32),ve(2772879,.3),qt(0,.115,0),Dn(1.5708,0,0)),gc.L.forEach(([f,p,_],m)=>{let x=qt(f*.1,.3,_*.1),w=qt(f,p,_),E=x.clone().lerp(w,.55).add(qt(f*.12,0,.02));o.them(Er([x,E,w],.008,.0055,8,5),l);let C=Dn(.55+_*1.6,0,-f*1.5),M=1.05+m*7%5*.07;o.them(q_(),h,w,C,qt(M,M,M)),o.them(new ee(.012,10,8),d,w.clone().add(qt(0,.028,0).applyQuaternion(C)),C,qt(1,.6,1));for(let S=0;S<3;S++){let g=x.clone().lerp(w,.3+S*.2);o.them($f(.11-S*.015),c,g,Dn(-.15-we()*.3,m*1.9+S*2.3,0))}}),o.xuat(i,t,e,n,s)}gc.L=[[0,.83,0],[-.13,.74,.04],[.14,.73,.02],[-.07,.66,.1],[.08,.62,.1],[-.18,.6,-.02],[.19,.57,-.01],[-.01,.54,.13],[-.09,.79,-.06],[.09,.8,-.05]];function Y_(){let i=[[-.075,.098,0,-.01,.092,0,.082,.088,.03],[-.01,.094,0,.085,.102,0,.088,.058,.035],[.085,.104,0,.158,.15,0,.042,.012,.03],[-.095,.12,0,-.142,.19,0,.048,.029,.026],[-.142,.19,0,-.14,.248,0,.029,.022,.012],[-.14,.248,0,-.166,.29,0,.022,.021,.01],[-.166,.294,0,-.19,.291,0,.028,.018,.012]];for(let t of[-1,1])i.push([.045,.085,t*.07,-.03,.048,t*.098,.05,.029,.012],[-.03,.048,t*.098,.062,.024,t*.1,.025,.014,.008],[.062,.024,t*.1,.135,.02,t*.06,.012,.008,.006],[.135,.02,t*.06,.168,.014,t*.072,.007,.003,.004],[.135,.02,t*.06,.17,.016,t*.048,.007,.003,.004],[-.078,.13,t*.078,-.022,.092,t*.105,.03,.023,.008],[-.022,.092,t*.105,.035,.14,t*.096,.023,.018,.007],[.035,.14,t*.096,.05,.205,t*.064,.018,.005,.006],[.02,.135,t*.09,.082,.172,t*.058,.014,.004,.006]);return i}var Ar;function Z_(){if(Ar)return Ar;let i=Y_(),t=Ot?.0068:.0048,e=[-.24,-.012,-.15],n=[Math.ceil(.44/t),Math.ceil(.35/t),Math.ceil(.3/t)],s=(M,S,g)=>{let A=1;for(let[H,F,J,Q,Y,tt,rt,nt,st]of i){let at=Q-H,W=Y-F,q=tt-J,O=Math.max(0,Math.min(1,((M-H)*at+(S-F)*W+(g-J)*q)/(at*at+W*W+q*q))),k=Math.hypot(M-H-at*O,S-F-W*O,g-J-q*O)-(rt+(nt-rt)*O),$=Math.max(st-Math.abs(A-k),0)/st;A=Math.min(A,k)-$*$*st*.25}return A},r=[n[0]+1,n[1]+1,n[2]+1],o=new Float32Array(r[0]*r[1]*r[2]),a=(M,S,g)=>M+r[0]*(S+r[1]*g),l=4,c=l*t*1.6;for(let M=0;M<r[2];M+=l)for(let S=0;S<r[1];S+=l)for(let g=0;g<r[0];g+=l){let A=s(e[0]+(g+1.5)*t,e[1]+(S+1.5)*t,e[2]+(M+1.5)*t),H=Math.abs(A)<c;for(let F=M;F<Math.min(M+l,r[2]);F++)for(let J=S;J<Math.min(S+l,r[1]);J++)for(let Q=g;Q<Math.min(g+l,r[0]);Q++)o[a(Q,J,F)]=H?s(e[0]+Q*t,e[1]+J*t,e[2]+F*t):A}let h=new Int32Array(o.length).fill(-1),d=[],u=[],f=[],p=[],_=[],m=new Yt(16174942),x=new Yt(15376926),w=new Yt(11821068),E=new Yt,C=(M,S,g)=>Math.sin(M*131+Math.sin(g*97)*2)*Math.sin(S*117+Math.sin(M*83)*2)*Math.sin(g*143+Math.sin(S*71)*2);for(let M=0;M<n[2];M++)for(let S=0;S<n[1];S++)for(let g=0;g<n[0];g++){let A=0,H=0,F=0,J=0;for(let at=0;at<3;at++)for(let W=0;W<2;W++)for(let q=0;q<2;q++){let O=[g,S,M],k=[g,S,M];O[(at+1)%3]+=W,O[(at+2)%3]+=q,k[(at+1)%3]+=W,k[(at+2)%3]+=q,k[at]++;let $=o[a(...O)],z=o[a(...k)];if($<0!=z<0){let G=$/($-z);A+=O[0]+(k[0]-O[0])*G,H+=O[1]+(k[1]-O[1])*G,F+=O[2]+(k[2]-O[2])*G,J++}}if(!J)continue;let Q=e[0]+A/J*t,Y=e[1]+H/J*t,tt=e[2]+F/J*t,rt=.002,nt=qt(s(Q+rt,Y,tt)-s(Q-rt,Y,tt),s(Q,Y+rt,tt)-s(Q,Y-rt,tt),s(Q,Y,tt+rt)-s(Q,Y,tt-rt)).normalize();h[a(g,S,M)]=d.length/3,d.push(Q,Y,tt),u.push(nt.x,nt.y,nt.z),p.push(Q*4,tt*4);let st=Math.max(0,Math.min(1,1-s(Q+nt.x*.016,Y+nt.y*.016,tt+nt.z*.016)/.016));E.copy(m).lerp(x,Math.max(0,Math.min(1,.55+nt.y*.6+C(Q*.35,Y*.35,tt*.35)*.9))),E.lerp(w,Math.min(1,st*1.25+Math.max(0,C(Q*.55+3,Y*.55,tt*.55))*.75+(Y>.275?.15:0))),E.multiplyScalar(1+C(Q*2.6,Y*2.6,tt*2.6)*.09),f.push(E.r,E.g,E.b)}for(let M=0;M<n[2];M++)for(let S=0;S<n[1];S++)for(let g=0;g<n[0];g++)for(let A=0;A<3;A++){let H=[g,S,M],F=(A+1)%3,J=(A+2)%3;if(!H[F]||!H[J])continue;let Q=[g,S,M];Q[A]++;let Y=o[a(...H)]<0;if(Y===o[a(...Q)]<0)continue;let tt=[[1,1],[0,1],[0,0],[1,0]].map(([rt,nt])=>{let st=[g,S,M];return st[F]-=rt,st[J]-=nt,h[a(...st)]});Y||tt.reverse(),_.push(tt[0],tt[1],tt[2],tt[0],tt[2],tt[3])}Ar=new _e;for(let[M,S,g]of[["position",d,3],["normal",u,3],["color",f,3],["uv",p,2]])Ar.setAttribute(M,new Ht(S,g));return Ar.setIndex(_),Ar}function Qf(i,t,e,n,s=1){let r=Zo(),o=mc.ga||(mc.ga=new tn({vertexColors:!0,roughness:.36,clearcoat:.55,clearcoatRoughness:.22,emissive:2757632})),a=ve(14260778,.3),l=ve(12068890,.38),c=ve(2757126,.25),h=ve(3104546,.55),d=new Jt;d.position.set(t,e,n),d.scale.setScalar(s),i.add(d);let u=new ie(Z_(),o);u.castShadow=u.receiveShadow=!0,d.add(u),r.them(tu([[-.232,.291,.002,.002],[-.21,.296,.008,.008],[-.188,.298,.011,.013]],12),a),r.them(tu([[-.224,.276,.001,.001],[-.205,.279,.005,.006],[-.186,.281,.007,.01]],10),a);let f=new un;f.moveTo(-.2,.308);for(let[m,x]of[[-.203,.327],[-.191,.321],[-.185,.337],[-.174,.324],[-.164,.339],[-.155,.322],[-.143,.329],[-.141,.312],[-.146,.296],[-.17,.314]])f.lineTo(m,x);let p=new Gn(f,{depth:.006,bevelThickness:.003,bevelSize:.0025,bevelSegments:2});p.translate(0,0,-.003),r.them(p.index?p:Hf(p),l);for(let m of[-1,1])r.them(new me(.0065,.0017,6,12,3.14159),c,qt(-.184,.301,m*.0232),Dn(0,0,3.14159)),r.them(tu([[-.194,.272,.002,.002],[-.186,.261,.013,.0045],[-.176,.268,.003,.002]],10),l,qt(0,0,m*.01));let _=qt(-.233,.284,.004);for(let m=0;m<16;m++){let x=m<6?0:m<11?1:2;r.them(Cr(.027-x*.006,.026-x*.005,.6,.5),ve(12850204,.5),_,Dn(-.2-x*.55,m*2.4,0))}for(let m of[-1,1])r.them($f(.045),h,_.clone().add(qt(.008,-.006,0)),Dn(.3,m*1.3,0));return r.xuat(d,0,0,0),d}function jf(i,t,e,n,s=1){let r=Zo(),o=ve(15659244,.14),a=ve(13617596,.9),l=ve(2300950,.8),c=ve(12851215,.35),h=ve(4160030,.45),d=ve(14995274,.3);r.them(new Ln([[0,0],[.04,0],[.066,.012],[.062,.015],[.04,.006],[0,.006]].map(u=>new xt(...u)),28),o),r.them(new ee(.024,14,8),a,qt(-.012,.006,.006),null,qt(1,.45,1));for(let u=0;u<40;u++){let f=we()*6.28,p=we()*.022;r.them(new ee(.0016,4,3),l,qt(-.012+Math.cos(f)*p,.018-p*p*9,.006+Math.sin(f)*p))}for(let u=0;u<3;u++)r.them(Er([qt(.004,.01,-.028+u*.009),qt(.022,.014,-.02+u*.012),qt(.04,.012,-.022+u*.016)],.0045,.001,8,6),c);r.them(new ee(.022,18,8,0,6.2832,1.5708,1.5708),h,qt(.022,.028,.022)),r.them(new Mn(.021,18),d,qt(.022,.0282,.022),Dn(-1.5708,0,0));for(let u=0;u<4;u++)r.them(new Ze(.04,8e-4,.0016),o,qt(.022,.029,.022),Dn(0,u*.7854,0));return r.xuat(i,t,e,n,s)}var dc;function J_(){if(dc)return dc;let i=[];for(let t=0;t<5;t++){let e=Cr(.03,.028,.32,.45);e.applyMatrix4(new pe().compose(qt(0,0,0),Dn(-.12,t*1.2566,0),qt(1,1,1))),i.push(e)}return dc=Tr(i,!1),dc}var td=()=>{let i=we()*6.2832,t=we()*1.9;return Dn(t,i,we()*6)};function Kf(i,t,e,n,s){let r=new De(t),o=e?ve(16765470,.45,{emissive:6965760}):ve(15889306,.5,{emissive:4852764}),a=ve(e?14184986:10230848),l=ve(e?13222444:14173548),c=ve(6986284,.5);for(let h=0;h<n;h++){let d=r.getPointAt(.12+.88*we()).add(qt((we()-.5)*.045,(we()-.5)*.045,(we()-.5)*.045)),u=Dn(.5+we()*.9,(we()-.5)*2.4,we()*6),f=s*(.85+we()*.35);i.them(J_(),o,d,u,qt(f,f,f)),i.them(new ee(.0065,6,5),a,d.clone().add(qt(0,.005,0).applyQuaternion(u)),null,qt(f,f,f)),h%3===0&&i.them(new ee(.009,8,6),l,r.getPointAt(we()).add(qt((we()-.5)*.05,we()*.03,(we()-.5)*.05)),null,qt(s,s*1.2,s)),h%5===0&&i.them(Cr(.05*s,.02*s,.2,.6),c,d,td())}}function eu(i,t,e,n,s,r,o,a,l){let c=ve(t?6965802:4860448,.85);for(let h=0;h<r;h++){let d=h*2.4+we(),u=s*(h===0?.12:.55+we()*.45),f=n*(h===0?1:.55+we()*.4),p=[e.clone(),e.clone().add(qt(Math.cos(d)*u*.3+(we()-.5)*.06,f*.42,Math.sin(d)*u*.2)),e.clone().add(qt(Math.cos(d)*u*.55+(we()-.5)*.09,f*.68,Math.sin(d)*u*.35)),e.clone().add(qt(Math.cos(d)*u,f,Math.sin(d)*u*.55))];i.them(Er(p,l*(h?.7:1),l*.18,14,6),c),Kf(i,p,t,o,a);let _=new De(p);for(let m=0;m<3;m++){let x=_.getPointAt(.35+m*.2),w=x.clone().add(qt((we()-.5)*s*.75,n*(.08+we()*.14),(we()-.5)*s*.4)),E=x.clone().lerp(w,.5).add(qt((we()-.5)*.05,-.02,0));i.them(Er([x,E,w],l*.32,l*.12,8,5),c),Kf(i,[x,E,w],t,Math.ceil(o*.45),a)}}}var pc=i=>Ot?Math.ceil(i*.6):i;function nu(i,t,e,n,s,r){let o=Zo(),a=r==="mai";o.them(new Ln([[0,0],[.07,0],[.1,.08],[.095,.17],[.045,.26],[.042,.33],[.07,.37],[.055,.37],[0,.34]].map(l=>new xt(...l)),28),ve(a?2051983:9378324,.18));for(let l of[.05,.19,.33])o.them(new me(l===.19?.093:l===.05?.088:.046,.006,6,28),ve(14263872,.3,{metalness:.8}),qt(0,l,0),Dn(1.5708,0,0));return eu(o,a,qt(0,.3,0),.82,.42,4,pc(30),.95,.017),o.xuat(i,t,e,n,s)}function Rr(i,t,e,n,s,r){let o=Zo(),a=ve(r==="quat"?2050670:r==="mai"?8002066:2315583,.2),l=ve(14263872,.3,{metalness:.8});o.them(new Ln([[0,0],[.24,0],[.27,.04],[.24,.07],[.36,.3],[.33,.44],[.39,.5],[.34,.5],[0,.45]].map(c=>new xt(...c)),36),a);for(let[c,h]of[[.362,.3],[.385,.495]])o.them(new me(c,.012,6,40),l,qt(0,h,0),Dn(1.5708,0,0));if(o.them(new Ne(.32,.32,.03,28),ve(3810324,1),qt(0,.45,0)),r==="quat"){o.them(Er([qt(0,.45,0),qt(.02,.8,0),qt(0,1.55,0)],.035,.008),ve(5913890,.9));let c=[ve(2906654,.5),ve(4158758,.5)],h=[ve(16091668,.32,{emissive:4857856}),ve(16364060,.32,{emissive:4861952})],d=p=>{let _=Math.pow(we(),.9),m=.5*Math.pow(1-_,.75)+.05,x=we()*6.2832,w=p?m*(.9+we()*.12):m*Math.sqrt(we());return qt(Math.cos(x)*w,.62+_*1.05,Math.sin(x)*w)},u=Cr(.085,.045,.15,.7);for(let p=0;p<pc(900);p++)o.them(u,c[p%2],d(p%3>0),td(),Ot?qt(1.35,1.35,1.2):null);let f=new ee(.036,12,9);for(let p=0;p<90;p++)o.them(f,h[p%4?0:1],d(!0),null,qt(1,.94,1));o.them(new ee(.04,10,8),ve(12851215,.4),qt(0,1.72,0))}else{let c=r==="mai";o.them(Er([qt(0,.45,0),qt(.09,.68,.02),qt(-.07,.86,0),qt(.01,1.04,0)],.07,.035,20,9),ve(c?6965802:4860448,.85)),eu(o,c,qt(.01,.95,0),.95,.72,6,pc(38),1.45,.032),eu(o,c,qt(-.04,.74,0),.5,.62,4,pc(24),1.4,.022)}return o.xuat(i,t,e,n,s)}function ed({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:l,lacq:c,gold:h,bronze:d,brass:u,M:f,altar:p,batHuong:_,den:m,hoanh:x,grp:w}){let E=new tn({color:15659244,roughness:.12,clearcoat:1}),C={},M=(y,R=.5)=>C[y+":"+R]=C[y+":"+R]||f({color:y,roughness:R}),S=(y,R,b,T,V=E)=>t(s([[0,0],[T*.55,0],[T*.6,.012],[T,.035],[T*.96,.045],[0,.022]],28),V,y,R,b);function g(y,R,b,T=1){t(s([[0,0],[.11,0],[.05,.05],[.06,.1],[.22,.13],[.21,.145],[0,.135]],32),u,y,R,b).scale.setScalar(T);let V=(j,K,lt,ft,yt)=>t(r(ft*T),yt,y+j*T,R+K*T,b+lt*T);V(0,.24,-.02,.095,M(13226058,.45)),o([[y,R+.32*T,b-.02*T],[y,R+.37*T,b-.02*T]],.008*T,.006*T,M(5925666),i,2,5);for(let j=0;j<9;j++){let K=-.5+j*.26;o([[y+Math.cos(K)*.07*T,R+.16*T,b+Math.sin(K)*.07*T],[y+Math.cos(K)*.19*T,R+.16*T,b+Math.sin(K)*.19*T],[y+Math.cos(K)*.22*T,R+.25*T,b+Math.sin(K)*.22*T]],.026*T,.012*T,M(15254060),i,8,7)}[[-.13,.19,.04,15235343],[-.11,.19,-.09,12788250],[.02,.19,-.14,15245328],[.13,.19,-.08,8824878],[-.07,.2,.12,12788250]].forEach(([j,K,lt,ft])=>V(j,K,lt,.052,M(ft,.4)))}function A(y,R,b,T=1,V=!1){if(V==="cucvang"||V==="cuctrang")return void gc(i,y,R,b,T*1.05,V==="cucvang"?16761876:16184552);t(s([[0,0],[.07,0],[.11,.12],[.05,.28],[.08,.36],[0,.34]],28),E,y,R,b).scale.setScalar(T);for(let j=0;j<11;j++){let K=(Tt()-.5)*.36*T,lt=(.48+Tt()*.32)*T,ft=(Tt()-.5)*.1*T;o([[y,R+.3*T,b],[y+K,R+lt,b+ft]],.006,.006,M(4155942),i,2,5);let yt=V?j%3?15899572:16773870:[16041500,13115167,16774894][j%3],vt=t(r(.042*T),M(yt),y+K,R+lt,b+ft);vt.scale.y=V?1.4:.7,j%2&&t(r(.05*T),M(4880940),y+K*.6,R+lt*.72,b+ft).scale.set(1,.18,.55)}}function H(y,R,b,T=1){for(let[V,j,K]of[[-.085,0,0],[.085,0,0],[0,.085,0]]){e(.16*T,.078*T,.16*T,M(5204778,.7),y+V*T,R+(.04+j)*T,b+K*T);for(let lt of[-1,1])e(.009*T,.082*T,.163*T,M(12067610),y+(V+lt*.028)*T,R+(.04+j)*T,b+K*T)}}function F(y,R,b,T=1){S(y,R,b,.17*T);let V=t(r(.12*T),M(14178076,.85),y,R+.04*T,b);V.scale.y=.55,Qf(i,y+.012*T,R+.085*T,b,.84*T),jf(i,y+.2*T,R,b+.14*T,.9*T)}function J(y,R,b,T=1){S(y,R,b,.13*T,u);for(let[V,j,K]of[[-.05,.02,15853256],[.05,.02,15853256],[0,-.05,14169386]])t(n(.022*T,.038*T,.11*T,16),M(K),y+V*T,R+.085*T,b+j*T),t(n(.024*T,.024*T,.012*T,16),M(14263580,.3),y+V*T,R+.144*T,b+j*T)}function Q(y,R,b,T=1){S(y,R,b,.12*T);for(let V=0;V<6;V++){let j=V*.5-1.3,K=t(r(.05*T),M(4028970,.45),y+Math.sin(j)*.05*T,R+(.05+V*.003)*T,b+Math.cos(j)*.03*T);K.scale.set(.7,.14,1.2),K.rotation.y=j}for(let V=0;V<3;V++)t(r(.028*T),M(10135602,.4),y+(V-1)*.05*T,R+.085*T,b-.02*T).scale.y=1.25}function Y(y,R,b,T=1){t(s([[0,0],[.055,0],[.085,.08],[.07,.15],[.022,.2],[.02,.27],[.033,.29],[0,.29]],24),E,y-.2*T,R,b).scale.setScalar(T),t(r(.028*T),M(12067610),y-.2*T,R+.31*T,b),e(.3*T,.018*T,.11*T,c,y+.03*T,R+.01*T,b);for(let V=-1;V<=1;V++)t(s([[0,0],[.022,0],[.038,.048],[.033,.048],[0,.014]],16),E,y+(.03+V*.095)*T,R+.019*T,b).scale.setScalar(T)}function tt(y,R,b,T=1){S(y,R,b,.13*T,u);for(let V=0;V<5;V++)e(.16*T,.014*T,.09*T,M(V%2?14263580:13119518,.6),y+(Tt()-.5)*.01,R+(.03+V*.015)*T,b)}function rt(y,R,b,T=1){let V=M(7027238,.3);e(.4*T,.018*T,.17*T,c,y,R+.01*T,b),t(r(.065*T),V,y-.11*T,R+.075*T,b).scale.y=.8,t(n(.028*T,.034*T,.018*T,12),V,y-.11*T,R+.135*T,b),o([[y-.06*T,R+.07*T,b],[y-.01*T,R+.11*T,b]],.012*T,.007*T,V,i,4,6);for(let j=0;j<2;j++)t(s([[0,0],[.02,0],[.035,.045],[.03,.045],[0,.012]],14),E,y+(.06+j*.085)*T,R+.019*T,b).scale.setScalar(T)}function nt(y,R,b){t(n(.5,.47,.035,48),u,y,R+.018,b).scale.z=.62;let T=R+.036,V=(K,lt,ft)=>{t(s([[0,0],[.035,0],[.085,.075],[.078,.075],[0,.04]],24),E,y+K,T,b+lt),t(n(.072,.072,.008,20),M(ft,.3),y+K,T+.062,b+lt)},j=(K,lt)=>S(y+K,T,b+lt,.1);V(0,-.02,13148746),V(-.3,-.1,9075258),j(.19,-.1);for(let K=0;K<6;K++)t(n(.028,.028,.022,14),M(15124660),y+.19+Math.cos(K*1.05)*.045,T+.05,b-.1+Math.sin(K*1.05)*.045);j(-.17,.1);for(let K=0;K<5;K++)e(.028,.02,.085,M(12614202),y-.23+K*.03,T+.05,b+.1);j(.14,.11);for(let K=0;K<6;K++)o([[y+.09+K%3*.035,T+.05+(K>2?.03:0),b+.075],[y+.11+K%3*.035,T+.05+(K>2?.03:0),b+.145]],.017,.017,M(11561502,.6),i,2,8);j(.36,.04),t(r(.075),M(16052452,.85),y+.36,T+.035,b+.04).scale.y=.55,j(-.37,.07);for(let K=0;K<9;K++)t(r(.022),M(4885034),y-.37+(Tt()-.5)*.09,T+.05,b+.07+(Tt()-.5)*.09).scale.y=.6;for(let K=-2;K<=2;K++)o([[y+K*.035,T+.012,b+.2],[y+K*.035+.02,T+.012,b+.3]],.005,.004,c,i,2,5)}let st=f({color:16766106,emissive:16751156,emissiveIntensity:1.5,roughness:.9}),at=document.createElement("canvas");at.width=at.height=128;{let y=at.getContext("2d"),R=y.createRadialGradient(64,64,4,64,64,64);R.addColorStop(0,"rgba(255,190,90,.75)"),R.addColorStop(.35,"rgba(255,140,40,.25)"),R.addColorStop(1,"rgba(255,120,20,0)"),y.fillStyle=R,y.fillRect(0,0,128,128)}let W=new hn(at),q=[];function O(y,R,b,T){let V=w(y,R,b);V.scale.setScalar(T);let j=(lt,ft,yt)=>t(lt,ft,0,yt,0,V);j(s([[0,0],[.085,0],[.125,.028],[.11,.045],[0,.045]],6),u,0),j(n(.066,.066,.15,6),st,.12);for(let lt=0;lt<6;lt++){let ft=lt/6*6.2832;t(n(.008,.008,.155,6),d,Math.sin(ft)*.078,.12,Math.cos(ft)*.078,V);let yt=ft+.5236;t(a(.008,.15,.004),d,Math.sin(yt)*.06,.12,Math.cos(yt)*.06,V).rotation.y=yt}for(let lt of[.048,.1,.145,.195])j(s([[.072,0],[.084,0],[.084,.009],[.072,.009]],6),d,lt);j(s([[0,.195],[.165,.195],[.172,.212],[.115,.222],[.07,.25],[.035,.285],[0,.29]],6),u,0);for(let lt=0;lt<6;lt++){let ft=lt/6*6.2832,yt=Math.sin(ft),vt=Math.cos(ft);o([[yt*.15,.208,vt*.15],[yt*.182,.214,vt*.182],[yt*.196,.242,vt*.196]],.012,.004,u,V,6,6)}j(s([[0,0],[.022,.004],[.032,.028],[.012,.052],[0,.068]],16),h,.287);let K=new ri(new Yn({map:W,transparent:!0,depthWrite:!1,blending:Oi,opacity:.6}));K.position.set(y,R+.13*T,b+.05),K.scale.setScalar(.85*T),q.push({sp:K,p:Tt()*6})}function k(y,R,b,T=1){t(s([[0,0],[.11,0],[.085,.03],[.03,.07],[.026,.13],[.05,.16],[0,.16]],6),u,y,R,b).scale.setScalar(T),O(y,R+.155*T,b,T)}function $(y,R,b,T=1){t(s([[0,0],[.19,0],[.17,.05],[.08,.11],[.045,.2],[.035,.5],[.055,.55],[.035,.6],[.04,.88],[.085,.95],[0,.95]],24),d,y,R,b).scale.setScalar(T),O(y,R+.945*T,b,T*1.25)}let z=()=>{for(let y of q)i.add(y.sp)},G=y=>{for(let R of q)R.sp.material.opacity=.52+Math.sin(y*3.1+R.p)*.07+Math.sin(y*7.7+R.p*2)*.04};function v(y,R,b,T=1,V="quan"){let j=w(y,R,b);j.scale.setScalar(T);let K=d,lt=(vt,Vt,it,Ie,oe,Me)=>{let At=t(r(vt),Vt,it,Ie,oe,j);return Me&&At.scale.set(...Me),At},ft=(vt,Vt,it,Ie=K)=>o(vt,Vt,it,Ie,j,16,10);e(.62,.08,.46,h,0,.04,0,j),e(.52,.1,.38,K,0,.13,0,j),e(.56,.5,.06,K,0,.43,-.2,j);for(let vt of[-1,1])ft([[vt*.29,.14,-.18],[vt*.3,.38,-.16],[vt*.3,.38,.14],[vt*.34,.4,.2]],.032,.032,h),ft([[vt*.28,.66,-.2],[vt*.37,.73,-.2]],.03,.022,h);t(s([[0,0],[.27,0],[.25,.07],[.16,.13],[0,.14]],32),K,0,.17,.02,j).scale.set(1,1.5,.8),t(s([[0,0],[.15,0],[.13,.12],[.17,.28],[.14,.34],[.05,.38],[0,.38]],32),K,0,.28,-.03,j).scale.z=.72;let yt=t(new me(.15,.018,8,32),h,0,.39,-.02,j);yt.rotation.x=Math.PI/2,yt.scale.y=.76;for(let vt of[-1,1])ft([[vt*.13,.6,-.03],[vt*.24,.46,.02],[vt*.17,.39,.13],[vt*.05,.43,.17]],.065,.045),lt(.032,K,vt*.04,.44,.18),lt(.055,K,vt*.09,.19,.23,[1,.6,1.5]);lt(.092,K,0,.73,0,[.95,1.12,.95]),lt(.018,K,0,.72,.092,[.8,1.4,1]);for(let vt of[-1,1])ft([[vt*.012,.755,.09],[vt*.042,.766,.082],[vt*.066,.75,.062]],.007,.004),lt(.011,K,vt*.034,.737,.082,[1.4,.6,1]),lt(.022,K,vt*.093,.72,0,[.6,1.3,1]);for(let vt=-2;vt<=2;vt++)ft([[vt*.022,.675,.075],[vt*.033,.58-(2-Math.abs(vt))*.02,.13],[vt*.028,.5-(2-Math.abs(vt))*.03,.13]],.013,.003);if(V==="quan"){t(n(.085,.095,.07,24),K,0,.82,-.005,j),t(n(.06,.08,.08,24),K,0,.88,-.03,j);for(let vt of[-1,1])e(.15,.04,.012,h,vt*.15,.84,-.08,j).rotation.z=vt*.15;e(.035,.22,.012,h,0,.53,.19,j).rotation.x=-.25}else if(V==="tuong"){t(s([[.1,0],[.11,.03],[.075,.09],[.03,.13],[0,.14]],24),K,0,.79,0,j),lt(.022,h,0,.95,0),ft([[0,.93,0],[0,1,-.04],[.02,.99,-.11]],.018,.004,h);for(let vt of[-1,1])lt(.075,K,vt*.17,.6,-.02,[1.1,.75,1]),ft([[vt*.08,.8,0],[vt*.14,.85,-.02]],.02,.008,h);ft([[-.19,.2,.17],[-.05,.43,.2]],.015,.015,h),ft([[-.05,.43,.2],[.02,.55,.2]],.02,.012,K),lt(.04,h,0,.45,.16)}else lt(.097,K,0,.775,-.008,[1,.62,1]),lt(.025,h,0,.85,-.008),ft([[.2,.17,.2],[.14,.45,.19],[.12,.62,.17]],.014,.012,h),lt(.038,h,.12,.65,.17),lt(.075,K,0,.38,.07,[1.15,1,.9])}function I(y,R,b,T,V=1){e(.34*V,.08*V,.16*V,h,y,R+.04*V,b),e(.26*V,.05*V,.12*V,c,y,R+.105*V,b),e(.22*V,.56*V,.04*V,h,y,R+.41*V,b);let j=an(.18,.5,(K,lt,ft)=>{In(K,0,0,lt,ft,lt*.13),[...T].forEach((yt,vt)=>Hn(K,yt,lt/2,ft*.17+vt*ft*(T.length>4?.135:.21),lt*.52))},{depth:.02});j.scale.setScalar(V),j.position.set(y,R+.41*V,b+.025*V),i.add(j);for(let K of[-1,1])o([[y+K*.11*V,R+.68*V,b],[y+K*.15*V,R+.73*V,b],[y+K*.1*V,R+.76*V,b]],.022*V,.008*V,h,i,8,7);t(r(.04*V),h,y,R+.74*V,b)}function P(y,R,b){let T=document.createElement("canvas");T.width=768,T.height=768;let V=T.getContext("2d");V.fillStyle="#b9120f",V.fillRect(0,0,768,768),V.strokeStyle="#e8bd45",V.lineWidth=18,V.strokeRect(14,14,740,740),V.fillStyle="#ffd632",V.beginPath();for(let K=0;K<10;K++){let lt=-Math.PI/2+K*Math.PI/5,ft=K%2?70:182;V.lineTo(384+Math.cos(lt)*ft,250+Math.sin(lt)*ft)}V.fill(),V.textAlign="center",V.font="bold 58px serif",V.fillText("CH\u1EE6 T\u1ECACH",384,510),V.font="bold 86px serif",V.fillText("H\u1ED2 CH\xCD MINH",384,610),V.font="34px serif",V.fillText("Kh\xF4ng c\xF3 g\xEC qu\xFD h\u01A1n \u0111\u1ED9c l\u1EADp, t\u1EF1 do",384,694);let j=new hn(T);j.colorSpace=Be,j.anisotropy=8,e(1.22,1.22,.05,h,y,R,b-.03),t(new Ce(1.14,1.14),f({map:j,emissive:16777215,emissiveMap:j,emissiveIntensity:.18,roughness:.6}),y,R,b+.002)}function U(y,R,b,T){let V=T.kieu==="tran"?3.22:2.75;e(1.95,V,.07,l,y,R+V/2,b-.55);for(let K of[-1,1])e(.09,V+.05,.12,c,y+K*.98,R+V/2+.025,b-.53);p(y,R,b,1.75,.8,.98);let j=R+1.03;T.bac?P(y,R+1.95,b-.47):T.kieu==="tran"?(e(.82,.28,.46,c,y,j+.14,b-.24),Zf({parent:i,mesh:t,x:y,y:j+.28,z:b-.24,k:.84}),x(T.chu,y,R+3.03,b-.47,1.45,.3)):(e(.7,.28,.3,c,y,j+.14,b-.22),v(y,j+.28,b-.22,.82,T.kieu),x(T.chu,y,R+2.42,b-.47,1.45,.36)),_(y,j,b+(T.kieu==="tran"?.3:.14),T.kieu==="tran"?.34:.55);for(let K of[-1,1])$(y+K*1.14,R,b+.12,.92);for(let K of[-1,1])m(y+K*.74,j,b-.22,.6);A(y-(T.bac?.6:.5),j,b-.2,T.bac?.6:.75,T.bac),g(y+.5,j,b-.12,.75),Y(y+(T.kieu==="tran"?-.31:.04),j,b+.3,T.kieu==="tran"?.58:.72),J(y-.54,j,b+.18,.85),Q(y+.56,j,b+.22,.85)}function N(y,R,b){p(y,R,b,2.3,.7,.72)}function L(y,R,b,T,V){let j=new Jt;j.position.set(y,R,b),j.scale.setScalar(T);let K={},lt={hoa:()=>A(-.98,0,-.17,.62,V==="co"?T<1?!0:"cuctrang":"cucvang"),qua:()=>g(-.55,0,-.14,.72),banh:()=>H(.56,0,-.17,1.05),tra:()=>rt(.97,0,-.17,.72),ruou:()=>Y(-.66,0,.19,.66),co:()=>V==="co"?nt(0,0,.02):F(0,0,.04,1.25),trau:()=>Q(.62,0,.18,.9),ma:()=>tt(.98,0,.18,.95)};for(let ft in lt){let yt=i.children.length;lt[ft]();let vt=new Jt;for(let Vt of i.children.slice(yt))vt.add(Vt);i.add(j),j.add(vt),vt.visible=!1,K[ft]=vt}return K}return{mamDang:L,denNhat:k,denDung:$,dong:z,tick:G,tra:rt,mamQua:g,loHoa:A,banhChung:H,xoiGa:F,oan:J,trauCau:Q,ruou:Y,tienVang:tt,tuong:v,baiVi:I,banBen:U,banLe:N}}function xc({mesh:i,mat:t,x:e=0,y:n=0,z:s=0,k:r=.2,ry:o=0,parent:a}){let l=new Jt;l.position.set(e,n,s),l.rotation.y=o,l.scale.setScalar(r),a.add(l);let c=new ee(1,Ot?56:96,Ot?20:36,0,Math.PI*2,0,Math.PI/2),h=c.attributes.position,d=[[-.7,0],[-.36,0],[0,0],[.36,0],[.7,0]];for(let _ of[-1,1])for(let m of[-.54,-.19,.18,.53])d.push([m,_*.5]);for(let _=0;_<h.count;_++){let m=h.getX(_),x=h.getY(_),w=h.getZ(_),E=Math.hypot(m,w),C=1;if(E<.82){let M=9,S=9;for(let[A,H]of d){let F=Math.hypot(m-A,w-H);F<M?(S=M,M=F):F<S&&(S=F)}C=S-M<.055?.93:1.02+Math.max(0,.16-M)*.22+(Math.abs(M-.1)<.018?-.022:0)}else E<.87?C=.925:C=(Math.atan2(w,m)/(Math.PI*2)*22+22)%1<.09?.95:1.035;h.setXYZ(_,m*C*1.18,x*C*.66,w*C*.96)}c.computeVertexNormals(),i(c,t,0,.34,0,l);let u=i(new me(1,.085,8,Ot?44:88),t,0,.34,0,l);u.rotation.x=Math.PI/2,u.scale.set(1.18,.96,1);let f=(_,m,x,w,E)=>{let C=i(new ee(_,20,14),t,m,x,w,l);return E&&C.scale.set(...E),C};f(1,0,.3,0,[1.04,.2,.82]);let p=(_,m,x)=>{let w=new De(_.map(g=>new Z(...g))),E=new We(w,14,1,12),C=E.attributes.position,M=new Z,S=new Z;for(let g=0;g<=14;g++){w.getPointAt(g/14,S);let A=m+(x-m)*(g/14);for(let H=0;H<=12;H++){let F=g*13+H;M.fromBufferAttribute(C,F).sub(S).multiplyScalar(A).add(S),C.setXYZ(F,M.x,M.y,M.z)}}E.computeVertexNormals(),i(E,t,0,0,0,l)};p([[.95,.36,0],[1.28,.42,0],[1.46,.62,0],[1.56,.74,0]],.27,.19);for(let _ of[0,1]){let m=i(new me(.245-_*.03,.025,6,20),t,1.2+_*.12,.4+_*.09,0,l);m.rotation.set(0,Math.PI/2,0),m.rotateX(.5+_*.2)}f(.25,1.66,.77,0,[1.3,.88,.98]),f(.14,1.92,.72,0,[1.1,.75,1]),p([[2.04,.71,-.07],[1.86,.66,-.2],[1.62,.66,-.23]],.016,.012),p([[2.04,.71,.07],[1.86,.66,.2],[1.62,.66,.23]],.016,.012);for(let _ of[-1,1])f(.062,1.74,.85,_*.19),p([[1.64,.9,_*.2],[1.76,.945,_*.2],[1.86,.87,_*.17]],.035,.015),f(.024,2.05,.76,_*.05);for(let _ of[1,-1])for(let m of[-1,1]){let x=_*.72,w=x+_*.36;p([[x,.34,m*.6],[x+_*.22,.3,m*.95],[w,.1,m*1.02]],.24,.17),f(.19,w+.04,.09,m*1.03,[1.25,.52,1.05]);for(let E=-1;E<=1;E++){let C=i(new Qe(.04,.16,8),t,w+.29,.05,m*1.03+E*.11,l);C.rotation.z=-Math.PI/2-.2}}return p([[-1.05,.34,0],[-1.34,.22,0],[-1.55,.08,.1]],.12,.015),l}function nd({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,inst:l,wood:c,lacq:h,gold:d,bronze:u,M:f,V3:p}){let _=new tn({color:13144380,metalness:1,roughness:.25,clearcoat:.5,envMapIntensity:1.6}),m=G=>f({color:G,roughness:.55,side:Se}),x=m(10687502),w=m(14263580),E=f({color:14205850,roughness:.7}),C=(G,v,I,P=0)=>{let U=new Jt;return U.position.set(G,v,I),U.rotation.y=P,i.add(U),U},M=(G,v,I,P,U,N,L,y=!0)=>{let R=t(new me(G,v,Ot?6:10,Ot?20:40),I,P,U,N,L);return y&&(R.rotation.x=Math.PI/2),R},S=f({color:16756800,emissive:16747040,emissiveIntensity:7}),g=(G,v,I,P,U=9,N=!1)=>{if(Ot&&!N)return;let L=new Ui(16754768,P,U,1.7);L.position.set(G,v,I),i.add(L)};function A(G,v,I,P,U,N,L=i){e(P,.1,U,c,G,v+N,I,L),e(P-.05,.03,U-.02,d,G,v+N-.07,I,L);let y=an(P-.2,.42,(R,b,T)=>{In(R,0,0,b,T,T*.2),bn(R,T*.3,T/2,b/2-T*.35,T/2,T*.14,4),bn(R,b/2+T*.35,T/2,b-T*.3,T/2,T*.14,4),ci(R,b/2,T/2,T*.3)},{depth:.04});y.position.set(G,v+N-.31,I+U/2-.08),L.add(y);for(let R of[-1,1])for(let b of[-1,1])e(.13,N-.05,.13,c,G+R*(P/2-.1),v+(N-.05)/2,I+b*(U/2-.1),L),e(.18,.1,.18,d,G+R*(P/2-.1),v+.05,I+b*(U/2-.1),L)}function H(G,v,I,P=1){let U=uc({parent:i,mat:u,matNoi:_});U.position.set(G,v,I),U.scale.setScalar(P),t(n(.2*P,.2*P,.02,32),f({color:9274745,roughness:1}),G,v+.29*P,I);for(let N=-3;N<=3;N++)t(n(.006,.006,.4,6),h,G+N*.025*P,v+.46*P,I-Math.abs(N)*.008),t(r(.011),S,G+N*.025*P,v+.46*P+.2,I-Math.abs(N)*.008)}function F(G,v,I,P=1){t(s([[0,0],[.15,0],[.12,.05],[.04,.14],[.08,.24],[.03,.36],[.035,.52],[.11,.58],[0,.57]]),_,G,v,I).scale.setScalar(P),t(n(.045,.048,.32,16),h,G,v+.73*P,I).scale.setScalar(P),t(r(.028),S,G,v+.93*P,I).scale.set(P,P*2,P)}function J(G,v,I,P=1){let U=C(G,v,I);U.scale.setScalar(P);for(let N=0;N<3;N++){let L=N*Math.PI*2/3+Math.PI/2,y=Math.cos(L),R=Math.sin(L);o([[y*.15,.25,R*.15],[y*.21,.14,R*.21],[y*.16,.02,R*.16]],.055,.03,_,U,12,8)}t(s([[0,.16],[.16,.17],[.28,.3],[.26,.42],[.19,.48],[.25,.54],[.2,.58],[.12,.7],[.04,.76],[0,.76]],64),_,0,0,0,U),M(.27,.012,d,0,.36,0,U);for(let N of[-1,1])o([[N*.24,.42,0],[N*.37,.48,0],[N*.37,.64,0],[N*.25,.6,0]],.034,.022,_,U,20,8);t(r(.07),_,0,.83,0,U)}function Q(G,v,I,P,U){let N=C(G,v,I);N.scale.set(U*P,P,P),xc({mesh:t,mat:u,y:-.005,k:.21,parent:N});for(let L of[-1,1])o([[.02,.2,L*.05],[-.05,.42,L*.05],[0,.66,L*.05]],.018,.026,_,N,12,8);t(r(.14),_,-.03,.72,0,N).scale.set(1.25,.82,.8);for(let L of[-1,1])for(let y=0;y<5;y++)o([[.06-y*.02,.8-y*.04,L*.1],[-.15,.76-y*.05,L*.14],[-.33,.62-y*.04,L*.1]],.024,.004,_,N,10,6);o([[.06,.75,0],[.2,.86,0],[.12,1,0],[.08,1.14,0],[.13,1.22,0]],.055,.024,_,N,32,10),t(r(.04),_,.14,1.23,0,N).scale.x=1.3,o([[.17,1.23,0],[.33,1.19,0]],.018,.003,_,N,8,6),t(r(.035),d,.34,1.19,0,N)}function Y(G,v,I,P,U,N){t(a(U+.1,N+.1,.08),d,v,I,P-.03);let L=an(U,N,(y,R,b)=>{In(y,0,0,R,b,b*.17),[...G].reverse().forEach((T,V,j)=>Hn(y,T,R/2+(V-(j.length-1)/2)*b*.72,b*.52,b*.5))},{depth:.06});L.position.set(v,I,P+.02),i.add(L)}function tt(G,v,I,P,U,N){t(a(U+.07,N+.07,.07),d,v,I,P-.03);let L=an(U,N,(y,R,b)=>{In(y,0,0,R,b,R*.15),[...G].forEach((T,V)=>Hn(y,T,R/2,b*.1+V*b*.8/(G.length-1),R*.54))},{depth:.045});L.position.set(v,I,P+.02),i.add(L)}function rt(G,v,I){o([[G,v+.75,I],[G,v+.3,I]],.008,.008,c,i,2,5);let P=C(G,v,I);t(r(.24),f({color:12851215,emissive:11016712,emissiveIntensity:.9,roughness:.5}),0,0,0,P).scale.y=.85;for(let U of[-1,1])t(n(.1,.1,.05,20),d,0,U*.21,0,P);for(let U=-3;U<=3;U++)t(n(.005,.005,.22,4),w,U*.018,-.34,0,P)}let nt=ed({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:c,lacq:h,gold:d,bronze:u,brass:_,M:f,altar:A,batHuong:H,den:F,hoanh:Y,grp:C}),st={};{A(0,.67,-.6,2.7,.85,1.05),H(0,.67+1.1,-.45,.9),J(0,.67+1.1,-.8,.55);for(let y of[-1,1])F(y*.82,.67+1.1,-.6,.8),Q(y*1.85,.67,-.5,1.25,-y);nt.ruou(.04,.67+1.1,-.24,.8),nt.trauCau(-.3,.67+1.1,-.72,.9);for(let y of[-1,1])nt.denNhat(y*1.18,.67+1.1,-.45,.85);nt.banLe(0,.67,.62),st.tien=nt.mamDang(0,.67+.77,.62,1,"xoi"),nt.banBen(-7.2,.67,.3,{chu:"\u5A01\u9748\u986F\u8D6B",kieu:"quan"}),nt.banBen(7.2,.67,.3,{chu:"\u798F\u5FB7\u6B63\u795E",kieu:"ong"}),t(s([[0,0],[.12,0],[.07,.1],[.2,.14],[0,.13]]),_,.52,.67+1.1,-.5);for(let y=0;y<9;y++)t(r(.065),f({color:[15235343,14267946,8824878,12788250][y%4],roughness:.45}),.52+Math.cos(y*.8)*(y<6?.11:.04),.67+1.27+(y<6?0:.09),-.5+Math.sin(y*.8)*(y<6?.1:.04));nt.loHoa(-.52,.67+1.1,-.5,1,"cucvang");let v=f({color:13215850,roughness:.9});for(let y of[-1,1])for(let R of[3]){let b=y*7.2;for(let T=-1;T<=1;T++)e(.72,.13,1.6,c,b+T*.735,.67+.55,R);e(2.26,.07,1.66,c,b,.67+.46,R);for(let T of[-1,1])for(let V of[-1,1])t(s([[0,0],[.13,0],[.07,.08],[.12,.3],[.09,.43],[0,.43]],20),c,b+T*.98,.67,R+V*.68);e(1.7,.012,1.2,v,b,.67+.622,R);for(let T of[-1,1])e(1.7,.006,.1,x,b,.67+.63,R+T*.52);e(.5,.035,.34,h,b,.67+.65,R),t(r(.085),f({color:7027238,roughness:.3}),b-.1,.67+.74,R).scale.y=.8,o([[b-.03,.67+.73,R],[b+.04,.67+.77,R]],.014,.008,f({color:7027238}),i,4,6);for(let T of[-1,1])t(n(.035,.025,.05,12),f({color:15659244,roughness:.15}),b+.15,.67+.695,R+T*.08)}{let y=C(-6.7,.67,-1.45,.5);for(let b of[-1,1])o([[b*.5,0,.35],[b*.42,1,0]],.07,.06,c,y,6,8),o([[b*.5,0,-.35],[b*.42,1,0]],.07,.06,c,y,6,8);let R=new Jt;R.position.y=1.35,R.rotation.x=Math.PI/2,y.add(R),t(s([[.52,-.42],[.63,-.2],[.66,0],[.63,.2],[.52,.42]],48),h,0,0,0,R);for(let b of[-1,1]){t(n(.52,.52,.02,48),E,0,b*.42,0,R),M(.53,.035,d,0,b*.41,0,R);for(let T=0;T<28;T++)t(r(.026),d,Math.cos(T/28*6.283)*.565,b*.35,Math.sin(T/28*6.283)*.565,R)}o([[.62,.05,.5],[.3,.9,.55]],.03,.02,c,y,4,8),t(r(.08),x,.3,.9,.55,y)}let I=(y,R,b,T,V)=>{let j=C(y,.67,R,b);for(let K of[-1,1])e(.11,V,.11,c,K*T/2,V/2,0,j),e(.18,.1,.62,c,K*T/2,.05,0,j),t(r(.09),d,K*T/2,V+.06,0,j);return o([[-T/2-.2,V-.04,0],[-T/4,V+.08,0],[0,V+.02,0],[T/4,V+.08,0],[T/2+.2,V-.04,0]],.075,.075,h,j,24,10),M(.1,.018,d,0,V+.18,0,j,!1),j};{let y=I(6.7,-1.45,-.45,1.35,1.95),R=t(s([[0,.13],[.11,.12],[.16,.06],[.44,.04],[.52,.01],[.52,-.07],[.49,-.07],[.48,-.02],[0,-.01]],56),_,0,1.05,0,y);R.rotation.x=Math.PI/2;for(let b of[.26,.38])M(b,.008,u,0,1.05,.05,y,!1);for(let b of[-1,1])o([[b*.3,1.45,0],[b*.45,1.94,0]],.01,.01,x,y,2,5)}{let y=I(4.95,-1.8,0,1.3,1.85),R=new un;R.moveTo(-.52,-.2),R.quadraticCurveTo(-.55,.08,-.34,.1),R.quadraticCurveTo(-.22,.36,0,.37),R.quadraticCurveTo(.22,.36,.34,.1),R.quadraticCurveTo(.55,.08,.52,-.2),R.quadraticCurveTo(.3,-.04,.16,-.2),R.quadraticCurveTo(0,-.02,-.16,-.2),R.quadraticCurveTo(-.3,-.04,-.52,-.2),t(new Gn(R,{depth:.06,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3}),_,0,1.12,-.03,y),M(.1,.016,d,0,1.19,.07,y,!1),t(r(.04),d,0,1.19,.07,y),o([[0,1.5,0],[0,1.84,0]],.012,.012,x,y,2,6)}{let y=I(-4.95,-1.8,0,1.2,1.95);t(s([[.4,0],[.42,.06],[.34,.16],[.3,.55],[.24,.7],[.1,.78],[0,.79]],56),u,0,.75,0,y);for(let[R,b]of[[.41,.8],[.31,1.12],[.29,1.3]])M(R,.018,_,0,b,0,y);M(.09,.03,u,0,1.6,0,y,!1),o([[0,1.67,0],[0,1.94,0]],.014,.014,x,y,2,6)}let P=(y,R,b,T)=>{let V=new un;return y.forEach((j,K)=>K?V.lineTo(j[0],j[1]):V.moveTo(j[0],j[1])),t(new Gn(V,{depth:.014,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),_,R,b,-.007,T)},U=(y,R,b,T=.3,V=.04)=>t(new Qe(V,T,4),_,y,R+T/2+.03,0,b),N=(y,R,b,T)=>P([[.02*T,.02],[.14*T,-.06],[.2*T,.1],[.14*T,.27],[.02*T,.17],[.09*T,.1]],y,R,b),L=[(y,R,b)=>{P([[-.028,.04],[-.028,.46],[0,.56],[.028,.46],[.028,.04]],y,R,b),e(.17,.03,.05,d,y,R+.04,0,b)},(y,R,b)=>P([[-.02,0],[-.03,.34],[.03,.56],[.17,.6],[.1,.46],[.12,.3],[.06,.12],[.03,0]],y,R,b),(y,R,b)=>{t(r(.11),_,y,R+.14,0,b);for(let T=0;T<8;T++){let V=T*.785;t(new Qe(.022,.08,6),_,y+Math.cos(V)*.13,R+.14+Math.sin(V)*.13,0,b).rotation.z=V-Math.PI/2}U(y,R+.22,b,.12,.03)},(y,R,b)=>{N(y,R+.04,b,1),N(y,R+.04,b,-1),U(y,R+.24,b,.2)},(y,R,b)=>{o([[y,R,0],[y-.07,R+.14,0],[y+.07,R+.28,0],[y-.05,R+.42,0],[y,R+.56,0]],.028,.004,_,b,24,6)},(y,R,b)=>{U(y,R,b,.42),N(y,R,b,1),N(y,R,b,-1)},(y,R,b)=>{o([[y-.14,R+.3,0],[y-.11,R+.1,0],[y,R+.04,0],[y+.11,R+.1,0],[y+.14,R+.3,0]],.018,.012,_,b,24,6),U(y,R,b,.4,.028)},(y,R,b)=>{U(y,R+.06,b,.36,.06),t(n(.012,.07,.14,8),x,y,R+.02,0,b)},(y,R,b)=>{e(.34,.05,.05,_,y,R+.06,0,b);for(let T=-3;T<=3;T++)t(new Qe(.018,.14,6),_,y+T*.052,R+.15,0,b)},(y,R,b)=>{U(y,R,b,.3),o([[y,R+.14,0],[y+.15,R+.2,0],[y+.18,R+.08,0],[y+.11,R+.02,0]],.022,.004,_,b,16,6)},(y,R,b)=>{P([[-.02,0],[-.04,.2],[-.02,.5],[.1,.64],[.09,.48],[.2,.44],[.1,.34],[.11,.14],[.03,0]],y,R,b),t(r(.04),d,y,R,0,b)},(y,R,b)=>{N(y,R+.06,b,1),U(y,R+.2,b,.16,.03),e(.11,.1,.03,_,y-.07,R+.14,0,b)},(y,R,b)=>{for(let T of[-1,1])t(r(.065),_,y+T*.075,R+.16,0,b),o([[y,R,0],[y+T*.075,R+.12,0]],.012,.012,_,b,4,6);U(y,R+.12,b,.22,.025)},(y,R,b)=>{for(let T of[-1,1])o([[y,R+.02,0],[y+T*.08,R+.22,0],[y+T*.17,R+.3,0],[y+T*.17,R+.19,0]],.02,.005,_,b,20,6);U(y,R,b,.34,.025)},(y,R,b)=>{t(s([[0,0],[.04,.02],[.07,.16],[.02,.36],[0,.42]],16),_,y,R+.04,0,b)},(y,R,b)=>{let T=t(new Mn(.17,24,Math.PI*.08,Math.PI*.84),w,y,R+.04,0,b);T.scale.y=1.7;for(let V=0;V<5;V++){let j=.3+V*.63;o([[y,R+.04,.012],[y+Math.cos(j)*.17,R+.04+Math.sin(j)*.29,.012]],.006,.006,d,b,2,5)}},(y,R,b)=>{for(let T=0;T<6;T++){let V=new Jt;V.position.set(y,R+.1,0),V.rotation.y=T*1.047,b.add(V),t(new Qe(.045,.24,4),d,0,.09,.06,V).rotation.x=.38}t(r(.055),x,y,R+.18,0,b)},(y,R,b)=>{t(new me(.11,.018,Ot?5:8,Ot?16:32),_,y,R+.17,0,b);for(let T=0;T<6;T++){let V=T*1.047;t(new Qe(.022,.1,6),_,y+Math.cos(V)*.17,R+.17+Math.sin(V)*.17,0,b).rotation.z=V-Math.PI/2}}];for(let y of[-1,1]){let R=C(y*8.72,.67,1.7,-y*Math.PI/2);e(3.5,.12,.34,c,0,.2,0,R),e(3.5,.1,.18,c,0,1.2,0,R),e(3.5,.03,.2,d,0,1.27,0,R);for(let b of[-1,0,1])e(.1,1.35,.14,c,b*1.72,.68,-.04,R),t(r(.07),d,b*1.72,1.4,-.04,R);for(let b=0;b<9;b++){let T=-1.52+b*.38;t(n(.022,.022,2.05,8),h,T,1.12,.05,R);let V=new Jt;V.position.set(0,0,.05),R.add(V),M(.04,.014,d,T,2.16,0,V),t(n(.004,.065,.18,8),x,T,2.05,0,V),L[(y>0?9:0)+b](T,2.16,V)}}for(let y of[-1,1])for(let[R,b,T]of[[2.15,w,.34],[2.65,x,.28]]){let V=C(y*R,.67,-2.15);t(n(.2,.26,.16,16),c,0,.08,0,V),t(n(.022,.022,2.5,8),h,0,1.3,0,V),t(new Ne(T,T,.46,32,1,!0),b,0,2.2,0,V),t(new Qe(T,.2,32,1,!0),b,0,2.53,0,V),t(new Ne(T*1.02,T*1.02,.12,32,1,!0),b===x?w:x,0,1.91,0,V);for(let j of[1.97,2.43])M(T,.012,d,0,j,0,V);t(r(.06),d,0,2.67,0,V)}for(let y of[-3.7,3.7])rt(y,.67+2.3,3.6);g(0,.67+2.4,1.6,10,11,!0),g(-6.5,.67+2.3,1,5,8),g(6.5,.67+2.3,1,5,8)}{e(3.6,.16,1.3,c,0,1.22+.08,-8.9-.2),A(0,1.22+.16,-8.9,2.6,.85,1.05);let I=1.22+1.21;H(0,I+.05,-8.9+.15,.95),e(.5,.26,.36,c,0,I+.18,-8.9-.2),J(0,I+.31,-8.9-.2,.6);for(let P of[-1,1])F(P*.95,I+.05,-8.9,.85),Q(P*1.85,1.22,-8.9+.1,1.35,-P),t(s([[0,0],[.1,0],[.065,.06],[.065,.36],[.09,.42],[0,.4]]),_,P*.62,I+.05,-8.9-.15);for(let P=-1;P<=1;P++)t(s([[0,0],[.04,0],[.065,.09],[0,.08]],20),_,P*.16,I+.05,-8.9+.34);e(3.3,3,.1,c,0,1.22+1.5,-8.9-.82),Y("\u656C\u5982\u5728",0,1.22+2.6,-8.9-.72,2.2,.55),tt("\u6728\u51FA\u5343\u679D\u7531\u6709\u672C",1.48,1.22+1.35,-8.9-.72,.34,2.2),tt("\u6C34\u6D41\u842C\u6D3E\u6EAF\u5F9E\u6E90",-1.48,1.22+1.35,-8.9-.72,.34,2.2),nt.loHoa(-.52,I+.05,-8.9-.05,.9,"cuctrang"),nt.oan(.5,I+.05,-8.9+.02,1.25),nt.tra(.5,I+.05,-8.9+.28,.9);for(let P of[-1,1])nt.denNhat(P*1.18,I+.05,-8.9+.1,.9);nt.banLe(0,1.22,-7.55),st.trung=nt.mamDang(0,1.22+.77,-7.55,1,"co"),nt.banBen(-6.2,1.22,-8.9-.25,{chu:"\u9673\u671D\u986F\u8056",kieu:"tran"}),nt.banBen(6.2,1.22,-8.9-.25,{bac:!0});for(let P of[-3.1,3.1])rt(P,1.22+2.35,-6);g(0,1.22+2.5,-7,10,10,!0),g(-6.2,1.22+2,-8.9+.8,3,6),g(6.2,1.22+2,-8.9+.8,3,6)}{let I=C(0,2.7199999999999998,-19);if(I.scale.setScalar(.5),qf(I),Ot){let N=[];I.traverse(L=>L.isPointLight&&N.push(L)),N.forEach(L=>L.parent.remove(L))}st.hau=nt.mamDang(0,1.77+.54,-18.55,.66,"co");let P=new Jt;P.position.set(0,.85,-.98),I.add(P),e(1.15,.14,.5,d,0,.07,0,P),e(1,.16,.42,h,0,.22,0,P);for(let N of[-1,1])e(.09,.62,.09,d,N*.46,.6,-.13,P),e(.08,.3,.08,d,N*.46,.44,.16,P),o([[N*.46,.62,-.15],[N*.5,.6,.05],[N*.48,.64,.18],[N*.56,.76,.24]],.055,.035,d,P,20,8),t(r(.065),d,N*.58,.79,.26,P);o([[-.55,.95,-.14],[-.3,1.02,-.14],[0,1.22,-.14],[.3,1.02,-.14],[.55,.95,-.14]],.05,.05,d,P,32,10);let U=an(.44,.92,(N,L,y)=>{In(N,0,0,L,y,L*.14),[..."\u5B8B\u65CF\u5148\u7956\u795E\u4F4D"].forEach((R,b)=>Hn(N,R,L/2,y*.13+b*y*.148,L*.4))},{depth:.04});U.position.set(0,.78,-.02),P.add(U);for(let N of[-3.05,3.05])e(.9,.12,.6,c,N,1.77+.9,-19),e(.8,.9,.5,h,N,1.77+.45,-19),e(.62,.34,.4,c,N,1.77+1.13,-19),M(.08,.012,d,N,1.77+1.13,-18.79,i,!1);e(7.4,3.1,.06,f({map:c.map,color:9071192,roughness:.6}),0,1.77+1.55,-19.63);for(let N of[-1,1]){let L=N*1.85;e(.66,.85,.52,h,L,1.77+.425,-18.8),e(.72,.06,.58,d,L,1.77+.88,-18.8),nt.tuong(L,1.77+.91,-18.8,1,"quan");let y=N*4.6;A(y,1.77,-19,1.75,.8,1);let R=1.77+1.05;for(let b=-1;b<=1;b++)nt.baiVi(y+b*.46,R,-19.22+Math.abs(b)*.04,"\u5148\u7956\u795E\u4F4D",b?.82:.98);Y(N<0?"\u5DE6\u662D":"\u53F3\u7A46",y,1.77+2.35,-19.55,.95,.4),H(y,R,-18.9,.55);for(let b of[-1,1])F(y+b*.74,R,-19.1,.6);nt.mamQua(y-.5,R,-18.85,.7),nt.loHoa(y+.52,R,-18.9,.7,!0),nt.ruou(y+.03,R,-18.68,.65)}for(let N of[-1,1])nt.denDung(N*1.28,1.77,-18.55,1),nt.denDung(N*4.6+N*1.1,1.77,-18.8,.95);g(0,1.77+2.6,-16.8,10,10,!0),g(0,1.77+1.2,-17.7,3,5)}if(nt.dong(),Yo)for(let[G,v]of[[-1,"dao"],[1,"mai"]])nu(i,G*1.2,1.77,-.86,1.15,v),nu(i,G*1.24,2.48,-9.28,1.15,v),Rr(i,G*2.7,0,9.1,1.25,v),Rr(i,G*5.6,0,9.3,1.05,"quat"),Rr(i,G*2.7,.67,4.6,.95,v),Rr(i,G*3.4,0,27.6,1.35,v),Rr(i,G*5,0,27.8,1.1,"quat");let at=f({color:10262410,roughness:.75}),W=f({color:14673628,roughness:.15}),q=f({color:7027238,roughness:.35}),O=(G,v,I)=>{t(r(.11),q,G,v+.085,I).scale.y=.8,t(n(.05,.06,.03,12),q,G,v+.18,I),o([[G+.08,v+.08,I],[G+.19,v+.15,I]],.02,.011,q,i,4,6),t(new me(.06,.013,Ot?4:6,Ot?10:16),q,G-.13,v+.09,I);for(let[P,U]of[[.26,.13],[-.24,.17],[.05,-.27]])t(n(.042,.03,.06,14),W,G+P,v+.03,I+U)};for(let[G,v]of[[-8.2,17.2],[8.4,18.2]]){t(s([[0,0],[.38,0],[.22,.14],[.19,.55],[.3,.66],[0,.66]],32),at,G,0,v),t(n(.72,.68,.11,48),at,G,.72,v),O(G,.78,v);for(let I=0;I<4;I++){let P=I*1.571+.6;t(s([[0,0],[.2,0],[.27,.12],[.28,.26],[.22,.42],[0,.44]],24),at,G+Math.cos(P)*1.08,0,v+Math.sin(P)*1.08)}}let k=f({color:12032597,roughness:.55}),$=f({color:9204278,roughness:.6}),z=(G,v,I=.042)=>{o([G,v],I,I,k,i,6,8);for(let P of[.04,.5,.96])t(r(I*1.18),$,G[0]+(v[0]-G[0])*P,G[1]+(v[1]-G[1])*P,G[2]+(v[2]-G[2])*P)};for(let[G,v]of[[-7.4,12],[7.2,12.4]]){for(let I of[-1,1])for(let P of[-1,1])z([G+I*.95,0,v+P*.52],[G+I*.95,.5,v+P*.52],.05);for(let I of[-1,1])z([G-1.05,.46,v+I*.55],[G+1.05,.46,v+I*.55],.05),z([G-.95,.18,v+I*.52],[G+.95,.18,v+I*.52],.028);for(let I=0;I<17;I++)e(.095,.028,1.14,k,G-.98+I*.1225,.52,v);O(G-.35,.54,v);for(let I=0;I<2;I++){let P=t(new Mn(.24,24,.5,2.2),f({color:14206868,roughness:.8,side:Se}),G+.45,.545+I*.008,v+.15);P.rotation.x=-Math.PI/2}}return{tick:nt.tick,dang:st}}var id=[["trong","Tr\u1ED1ng \u0111\u1EA1i","Tr\u1ED1ng \u0111\xE1nh m\u1EDF \u0111\u1EA7u v\xE0 gi\u1EEF nh\u1ECBp cho bu\u1ED5i t\u1EBF, b\xE1o cho con ch\xE1u t\u1EC1 t\u1EF1u.",-6.7,2,-1.45,1.5,2,1.5,"trong"],["chuong","Chu\xF4ng \u0111\u1ED3ng","Ti\u1EBFng chu\xF4ng tr\u1EA7m ng\xE2n, nh\u1EAFc m\u1ECDi ng\u01B0\u1EDDi l\u1EAFng l\xF2ng tr\u01B0\u1EDBc khi h\xE0nh l\u1EC5.",-4.95,1.75,-1.8,1.3,1.9,.8,"chuong"],["chieng","Chi\xEAng \u0111\u1ED3ng","Chi\xEAng \u0111i c\xF9ng tr\u1ED1ng trong nghi th\u1EE9c t\u1EBF, \u0111i\u1EC3m nh\u1ECBp m\u1ED7i tu\u1EA7n l\u1EC5.",6.7,1.75,-1.45,1.4,2,.9,"chieng"],["khanh","Kh\xE1nh \u0111\u1ED3ng","Kh\xE1nh \u0111\u1ED3ng \xE2m v\u1EDBi ch\u1EEF \u201Ckh\xE1nh\u201D ngh\u0129a l\xE0 m\u1EEBng, g\u1EEDi mong \u01B0\u1EDBc ph\xFAc l\xE0nh.",4.95,1.8,-1.8,1.4,1.8,.7,"khanh"],["huongan","H\u01B0\u01A1ng \xE1n ti\u1EC1n \u0111\u01B0\u1EDDng","B\xE0n d\xE2ng h\u01B0\u01A1ng, n\u01A1i con ch\xE1u \u0111\u1EE9ng l\u1EC5 tr\u01B0\u1EDBc khi v\xE0o trong.",0,1.5,-.6,2.2,1.6,.9,"huong1"],["phan","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",7.2,1.2,3,2.3,.9,1.7],["phan2","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",-7.2,1.2,3,2.3,.9,1.7],["chong","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",-7.4,.5,12,2.2,.9,1.3],["chong2","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",7.2,.5,12.4,2.2,.9,1.3],["banda","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",-8.2,.6,17.2,2.4,1.2,2.4],["banda2","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",8.4,.6,18.2,2.4,1.2,2.4],["hac","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",1.6,1.7,-.5,.9,2.1,.8],["hac2","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",-1.6,1.7,-.5,.9,2.1,.8],["batbuu","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",8.72,2,1.7,.8,2.8,3.6],["batbuu2","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",-8.72,2,1.7,.8,2.8,3.6],["tan","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",2.4,2.3,-2.15,1,2.6,.6],["tan2","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",-2.4,2.3,-2.15,1,2.6,.6],["congdong","Ban c\xF4ng \u0111\u1ED3ng","Th\u1EDD chung c\xE1c v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u656C\u5982\u5728 (K\xEDnh nh\u01B0 t\u1EA1i): k\xEDnh c\u1EA9n nh\u01B0 ng\u01B0\u1EDDi \u0111ang c\xF2n \u0111\xF3.",0,2.7,-9,3.2,3,1.2],["baivi","H\u1EADu cung: long ngai, b\xE0i v\u1ECB","N\u01A1i t\xF4n nghi\xEAm nh\u1EA5t, \u0111\u1EB7t b\xE0i v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u5FB7\u6D41\u5149 (\u0110\u1EE9c l\u01B0u quang): \u0111\u1EE9c c\u1EE7a t\u1ED5 ti\xEAn to\u1EA3 s\xE1ng m\xE3i.",0,3.3,-19.3,2.4,2.6,.8],["giapha","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",3.05,2.7,-19,.9,1.3,.7],["giapha2","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",-3.05,2.7,-19,.9,1.3,.7],["luhuong","L\u01B0 h\u01B0\u01A1ng ngo\xE0i s\xE2n","N\xE9n h\u01B0\u01A1ng \u0111\u1EA7u ti\xEAn k\xEDnh tr\u1EDDi \u0111\u1EA5t v\xE0 ti\xEAn t\u1ED5 tr\u01B0\u1EDBc khi v\xE0o nh\xE0 th\u1EDD.",0,1.4,11.2,2.4,2.2,2,"huong0"],["binhphong","B\xECnh phong","Ch\u1EAFn tr\u01B0\u1EDBc s\xE2n theo quan ni\u1EC7m phong thu\u1EF7, gi\u1EEF s\u1EF1 k\xEDn \u0111\xE1o, t\u1EE5 kh\xED l\xE0nh.",0,1.6,16.6,4,2.8,.8],["bia","Bia c\xF4ng \u0111\u1EE9c","Ghi c\xF4ng nh\u1EEFng ng\u01B0\u1EDDi \u0111\xF3ng g\xF3p d\u1EF1ng v\xE0 tu s\u1EEDa nh\xE0 th\u1EDD.",-9.2,1.5,13.5,1.6,2.6,1.6],["lau","L\u1EA7u ho\xE1 v\xE0ng","N\u01A1i ho\xE1 v\xE0ng m\xE3 sau khi l\u1EC5 xong.",9.6,1.5,9.5,1.7,2.8,1.7],["thanlinh","Ban Th\u1EA7n linh","Th\u1EDD th\u1EA7n linh cai qu\u1EA3n \u0111\u1EA5t \u0111ai n\u01A1i d\u1EF1ng nh\xE0 th\u1EDD. Ho\xE0nh phi \u5A01\u9748\u986F\u8D6B (Uy linh hi\u1EC3n h\xE1ch).",-7.2,1.9,.3,1.9,2.4,.9],["thodia","Ban Th\u1ED5 \u0111\u1ECBa","Th\u1EDD Th\u1ED5 c\xF4ng, Th\u1ED5 \u0111\u1ECBa tr\xF4ng coi, gi\u1EEF y\xEAn \u0111\u1EA5t h\u01B0\u01A1ng ho\u1EA3. Ho\xE0nh phi \u798F\u5FB7\u6B63\u795E (Ph\xFAc \u0111\u1EE9c ch\xEDnh th\u1EA7n).",7.2,1.9,.3,1.9,2.4,.9],["anhhung","Ban Anh h\xF9ng d\xE2n t\u1ED9c","T\u01B0\u1EDFng nh\u1EDB \u0110\u1EE9c Th\xE1nh Tr\u1EA7n H\u01B0ng \u0110\u1EA1o v\xE0 c\xE1c b\u1EADc anh h\xF9ng c\xF3 c\xF4ng gi\u1EEF n\u01B0\u1EDBc. Ho\xE0nh phi \u9673\u671D\u986F\u8056 (Tr\u1EA7n tri\u1EC1u hi\u1EC3n th\xE1nh).",-6.2,2.5,-9.15,1.9,2.6,.9],["bacho","Ban th\u1EDD B\xE1c H\u1ED3","Con ch\xE1u t\u01B0\u1EDFng nh\u1EDB c\xF4ng \u01A1n Ch\u1EE7 t\u1ECBch H\u1ED3 Ch\xED Minh.",6.2,2.5,-9.15,1.9,2.6,.9],["chieumuc","Ban t\u1EA3 chi\xEAu","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn tr\xE1i theo l\u1ED1i chi\xEAu m\u1EE5c.",-4.6,2.9,-19,1.8,1.8,.8],["chieumuc2","Ban h\u1EEFu m\u1EE5c","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn ph\u1EA3i theo l\u1ED1i chi\xEAu m\u1EE5c.",4.6,2.9,-19,1.8,1.8,.8],["cong","C\u1ED5ng nh\xE0 th\u1EDD","\u5B8B\u65CF\u7960\u5802 (T\u1ED1ng t\u1ED9c t\u1EEB \u0111\u01B0\u1EDDng): nh\xE0 th\u1EDD h\u1ECD T\u1ED1ng. Con ch\xE1u b\u01B0\u1EDBc qua c\u1ED5ng l\xE0 v\u1EC1 v\u1EDBi c\u1ED9i ngu\u1ED3n.",0,4.1,29.5,3.2,1.4,1],["ho","H\u1ED3 b\xE1n nguy\u1EC7t","M\u1EB7t n\u01B0\u1EDBc tr\u01B0\u1EDBc nh\xE0 th\u1EDD, theo quan ni\u1EC7m x\u01B0a l\xE0 n\u01A1i t\u1EE5 ph\xFAc. Trong h\u1ED3 c\xF3 sen, s\xFAng v\xE0 \u0111\xE0n c\xE1 koi.",0,.3,36.5,12,.6,6]],K_={ho:"ho",thanlinh:"thanlinh",thodia:"thodia",anhhung:"anhhung",bacho:"bacho",chieumuc:"chieumuc2",luhuong:"luhuong",chiengtrong:"chieng",trongchuong:"trong",trungduong:"congdong",haucung:"baivi",tdtrong:"huongan"},$_={trong:"\u0110\xE1nh tr\u1ED1ng",chuong:"Th\u1EC9nh chu\xF4ng",chieng:"\u0110\xE1nh chi\xEAng",khanh:"G\xF5 kh\xE1nh",huong0:"Th\u1EAFp h\u01B0\u01A1ng",huong1:"Th\u1EAFp h\u01B0\u01A1ng"};function sd({S:i,C:t,R:e,box:n,sun:s,hemi:r,skyMat:o,smokeT:a,sunDir:l}){let c,h=()=>(c=c||new(window.AudioContext||window.webkitAudioContext),c.resume(),c);function d(I,P,U){let N=h(),L=N.currentTime,y=N.createGain();y.gain.value=U,y.connect(N.destination);for(let[R,b,T,V]of P)for(let j of[0,V||1.3]){let K=N.createOscillator(),lt=N.createGain();K.frequency.value=I*R+j,lt.gain.setValueAtTime(1e-4,L),lt.gain.exponentialRampToValueAtTime(b/2,L+.012),lt.gain.exponentialRampToValueAtTime(1e-4,L+T),K.connect(lt).connect(y),K.start(L),K.stop(L+T)}}function u(I=0){let P=h(),U=P.currentTime+I,N=P.createOscillator(),L=P.createGain();N.frequency.setValueAtTime(125,U),N.frequency.exponentialRampToValueAtTime(52,U+.35),L.gain.setValueAtTime(.9,U),L.gain.exponentialRampToValueAtTime(.001,U+1.1),N.connect(L).connect(P.destination),N.start(U),N.stop(U+1.15);let y=P.createBuffer(1,P.sampleRate*.25,P.sampleRate),R=y.getChannelData(0);for(let j=0;j<R.length;j++)R[j]=(Math.random()*2-1)*Math.pow(1-j/R.length,3);let b=P.createBufferSource(),T=P.createBiquadFilter(),V=P.createGain();T.type="lowpass",T.frequency.value=700,V.gain.value=.5,b.buffer=y,b.connect(T).connect(V).connect(P.destination),b.start(U)}let f={trong(){[0,.55,1,1.3].forEach(u)},chuong(){d(148,[[1,1,8],[2,.5,6],[2.76,.35,4],[5.4,.15,2.2]],.3)},chieng(){d(98,[[1,1,6,.8],[1.48,.55,5,2.1],[2.09,.45,4,3.2],[2.56,.3,3,4],[3.9,.14,1.8,6]],.32)},khanh(){d(392,[[1,1,4],[2.32,.5,2.6],[3.86,.28,1.6],[6.1,.1,.8]],.22)}},p=[],_=new Ue({color:16738848,emissive:16730632,emissiveIntensity:5}),m=new Ue({color:6964514,roughness:.9}),x={huong0:[0,1.82,11.65,1.35],huong1:[0,2,-.28,.85],huong2:[0,2.74,-8.75,.85],huong3:[0,2.86,-18.99,.45]};function w(I){if(p.some(b=>b.k===I))return!1;let[P,U,N,L]=x[I],y=[-.09,0,.09].map(b=>{let T=new Jt;T.position.set(P+b*L,U,N),T.scale.setScalar(L),T.rotation.z=-b*1.2;let V=new ie(new Ne(.018,.018,1,8),m),j=new ie(new ee(.028,12,8),_);return T.add(V,j),i.add(T),{g:T,body:V,tip:j}}),R=Array.from({length:60},()=>{let b=new ri(new Yn({map:a,transparent:!0,depthWrite:!1,opacity:0}));return i.add(b),b});return p.push({k:I,t:0,sticks:y,puffs:R,top:new Z(P,U,N),s:L}),d(174,[[1,1,6],[2,.45,4],[2.76,.3,3]],.25),!0}let E=new Bn({visible:!1}),C=id.map(I=>{let P=new ie(new Ze(I[6],I[7],I[8]),E);return P.position.set(I[3],I[4],I[5]),P.updateMatrixWorld(),P.userData.it=I,P}),M=document.getElementById("card"),S=document.getElementById("ct"),g=document.getElementById("cp"),A=document.getElementById("ca"),H=null;function F(I){if(H=I,!I){M.hidden=!0;return}S.textContent=I[1],g.textContent=I[2],A.hidden=!I[9],I[9]&&(A.textContent=$_[I[9]]),M.hidden=!1}let J=[];function Q(I){let P=new ie(new me(.45,.012,8,48),new Bn({color:16767370,transparent:!0}));P.position.set(I[3],I[4],I[5]+I[8]/2),i.add(P),J.push({m:P,t:0})}function Y(){if(!H||!H[9])return;let I=H[9];try{f[I]?(f[I](),Q(H)):w(I)||(g.textContent="H\u01B0\u01A1ng \u0111ang ch\xE1y, xin \u0111\u1EE3i t\xE0n r\u1ED3i th\u1EAFp ti\u1EBFp.")}catch{}}A.onclick=Y,document.getElementById("cx").onclick=()=>F(null);let tt=new Ao,rt=null;n.addEventListener("pointerdown",I=>rt=[I.clientX,I.clientY]),n.addEventListener("pointerup",I=>{if(!rt||Math.hypot(I.clientX-rt[0],I.clientY-rt[1])>8)return;let P=n.getBoundingClientRect();tt.setFromCamera(new xt((I.clientX-P.left)/P.width*2-1,-((I.clientY-P.top)/P.height)*2+1),t);let U=tt.intersectObjects(C,!1).find(L=>L.distance<45);if(!U){F(null);return}let N=U.object.userData.it;F(N),f[N[9]]&&Y()});let nt=new Jt;nt.visible=!1,i.add(nt);let st=[],at=(I,P=0)=>new Ue({color:I,roughness:.6,side:Se,emissive:I,emissiveIntensity:P}),W=at(8001296),q=at(14263872,.15),O=[12588046,2062906,15909402,1919644,15789280];function k(I,P,U){let N=new Jt;N.position.set(I,0,P),nt.add(N);let L=new ie(new Ne(.035,.05,4.2,8),W);L.position.y=2.1,N.add(L);let y=new Ce(1.1,1.1,14,14);y.translate(.6,0,0);let R=new Jt;R.position.y=3.45,N.add(R);let b=[1.16,.86,.6,.38,.18].map((V,j)=>{let K=y.clone(),lt=new ie(K,at(O[(U+j)%5]));return K.translate(-.6,0,0),K.scale(V,V,1),K.translate(.64,0,0),lt.userData.base=K.attributes.position.array.slice(),lt.userData.off=j*.004,lt.castShadow=j===0,R.add(lt),lt}),T=new ie(new Qe(.07,.3,8),q);T.position.y=4.35,N.add(T),st.push({layers:b,ph:U*1.7,side:I<0?1:-1})}[-1,1].forEach(I=>[8.8,11.4,14.6,17.6,21.6,25.6].forEach((P,U)=>k(I*5.9,P,U+(I>0?2:0)))),[-1,1].forEach((I,P)=>k(I*7.2,30.3,P*3));let $=at(13637644,.9);for(let I of[9.6,15.2,22.6])for(let P=0;P<=16;P++){let U=-12+P*1.5,N=5-.6*Math.sin(P/16*Math.PI),L=new ie(new ee(.17,16,12),$);L.scale.y=.85,L.position.set(U,N-.18,I),nt.add(L);for(let y of[-1,1]){let R=new ie(new Ne(.07,.07,.04,10),q);R.position.set(U,N-.18+y*.15,I),nt.add(R)}if(P<16){let y=U+1.5,R=5-.6*Math.sin((P+1)/16*Math.PI),b=new ie(new Ne(.008,.008,Math.hypot(1.5,R-N),4),W);b.position.set((U+y)/2,(N+R)/2,I),b.rotation.z=Math.PI/2+Math.atan2(R-N,1.5),nt.add(b)}}let z=new Jt;z.visible=!1,i.add(z);for(let[I,P,U,N,L]of Ot?[[0,4.2,31.2,14,9],[0,3,12,16,20]]:[[-5,1.5,9,6,8],[5,1.5,9,6,8],[-5,1.5,14.2,6,8],[5,1.5,14.2,6,8],[0,4.2,31.2,14,9],[0,2.3,11.2,8,9],[-5,1.5,22,6,9],[5,1.5,22,6,9]]){let y=new Ui(16752704,N,L,1.7);y.position.set(I,P,U),z.add(y)}let G={sun:s.color.getHex(),si:s.intensity,hi:r.intensity,hc:r.color.getHex(),env:i.environmentIntensity,exp:e.toneMappingExposure,fog:i.fog.color.getHex()};function v(I){let P=I==="dem";o.uniforms.night.value=P?1:0,s.color.setHex(P?9349344:G.sun),s.intensity=P?.55:G.si,r.color.setHex(P?3820152:G.hc),r.intensity=P?.35:G.hi,i.environmentIntensity=P?.16:G.env,e.toneMappingExposure=P?1.1:G.exp,i.fog.color.setHex(P?725284:G.fog),z.visible=P,nt.visible=I==="gio"}return{mode:v,thap:w,stop(I){let P=K_[I];F(P?id.find(U=>U[0]===P):null)},tick(I,P){for(let U=J.length-1;U>=0;U--){let N=J[U];N.t+=I,N.m.scale.setScalar(1+N.t*2.2),N.m.material.opacity=Math.max(0,1-N.t),N.m.quaternion.copy(t.quaternion),N.t>1&&(i.remove(N.m),J.splice(U,1))}for(let U=p.length-1;U>=0;U--){let N=p[U];N.t+=I;let L=Math.min(1,N.t/1.5),y=Math.min(1,Math.max(0,(N.t-1.5)/18)),R=.75*(1-.9*y);for(let b of N.sticks)b.g.position.y=N.top.y+(1-L)*.4,b.body.scale.y=R,b.body.position.y=R/2,b.tip.position.y=R,b.tip.visible=y<1;N.puffs.forEach((b,T)=>{let V=(P*.8+T*.067)%4,j=V/4;b.position.set(N.top.x+Math.sin(V*2+T)*.12*j+j*j*.3,N.top.y+R*N.s+V*.45,N.top.z+Math.cos(V*1.7+T)*.1*j);let K=.07+j*.6;b.scale.set(K,K*1.6,1),b.material.opacity=L>=1&&y<1?Math.min(1,j*8)*(1-j)*.4:0}),N.t>23&&(N.sticks.forEach(b=>i.remove(b.g)),N.puffs.forEach(b=>i.remove(b)),p.splice(U,1))}if(nt.visible)for(let U of st)for(let N of U.layers){let L=N.geometry.attributes.position,y=N.userData.base;for(let R=0;R<L.count;R++){let b=y[R*3];L.setZ(R,Math.sin(b*5-P*4+U.ph)*.13*b+N.userData.off),L.setX(R,b*U.side)}L.needsUpdate=!0,N.geometry.computeVertexNormals()}}}}var Jo=.26,iu=1.65,su=(i,t,e)=>Math.max(t,Math.min(e,i));function _c(i,t){let e=Math.abs(i),n=(s,r,o)=>e<=s||Math.abs(e-r)<=o;return e<=9.9&&t>=-3.1&&t<=6.5?.67:e<=8.5&&t>=-11.6&&t<=-4.7?1.22:e<=7.1&&t>=-20.7&&t<=-13.3?1.77:t>6.5&&t<8.1?n(1.5,3.68,1.1)?.67*(8.1-t)/1.6:0:e<=6.2&&t>-4.7&&t<-3.1?n(1.3,3.5,1)?.67+.55*su((-3.3-t)/1.4,0,1):.67:e<=6.2&&t>-13.3&&t<-11.6?n(1.3,3.5,1)?1.22+.55*su((-11.7-t)/1.6,0,1):1.22:0}var rd=[],od=[],Ko=(i,t,e,n)=>rd.push([i,t,e,n]),Tn=(i,t,e,n)=>Ko(i-e/2,i+e/2,t-n/2,t+n/2),ge=(i,t,e)=>od.push([i,t,e]);for(let i of[{z:1.6,hw:9.2,hd:4.2,bays:5,mo:[1,2,3]},{z:-8.2,hw:7.8,hd:2.8,bays:5,mo:[1,2,3]},{z:-17,hw:6.4,hd:3,bays:3,mo:[0,1,2],kin:!0}]){let t=i.hw*2/i.bays,e=i.z+i.hd-1.1;for(let n=0;n<=i.bays;n++)for(let s of[i.z+i.hd,e,i.z-i.hd,...i.hd>3?[i.z-.2]:[]])ge(-i.hw+n*t,s,.22);for(let n=0;n<i.bays;n++)i.mo.includes(n)||Ko(-i.hw+n*t,-i.hw+(n+1)*t,e-.08,e+.08);for(let n of[-1,1])Tn(n*(i.hw+.48),i.z,.34,i.hd*2+.5);i.kin&&Ko(-i.hw-.6,i.hw+.6,i.z-i.hd-.65,i.z-i.hd-.3)}Ko(-13,-1.75,29.2,29.8);Ko(1.75,13,29.2,29.8);ge(-2.25,29.5,.6);ge(2.25,29.5,.6);for(let i of[-1,1])ge(i*5,20.4,.35),ge(i*5,25.4,.35),ge(i*11,22.8,.25),ge(i*11.5,27,.25);if(Yo)for(let i of[-1,1])ge(i*2.7,9.1,.42),ge(i*5.6,9.3,.38),ge(i*2.7,4.6,.36),ge(i*3.4,27.6,.46),ge(i*5,27.8,.4);ge(0,11.2,1.3);Tn(0,16.6,4.4,.9);ge(-9.2,13.5,1);ge(9.6,9.5,1);ge(-10,10,.35);ge(8.6,15,.35);for(let i of[-1,1]){ge(i*5,9,.35),ge(i*5,14.2,.35);for(let t of[5.6,7.4,9.2])ge(i*t,7.6,.42);ge(i*11.3,7,.25),ge(i*10.6,12,.25),ge(i*11.6,17.5,.25)}ge(-8.2,17.2,1.35);ge(8.4,18.2,1.35);Tn(-7.4,12,2.2,1.2);Tn(7.2,12.4,2.2,1.2);Tn(0,-.6,2.8,.9);Tn(0,.62,2.35,.75);Tn(0,-7.55,2.35,.75);for(let i of[-1,1])ge(i*1.85,-.5,.4),ge(i*2.15,-2.15,.2),ge(i*2.65,-2.15,.2),ge(i*6.7,-1.45,.75),ge(i*4.95,-1.8,.65),Tn(i*8.72,1.7,.4,3.6),Tn(i*7.2,3,2.3,1.7),Tn(i*7.2,.15,2,1.1),Tn(i*6.2,-9.25,2,1.1),ge(i*5.06,-9.03,.2),ge(i*7.34,-9.03,.2),ge(i*6.06,.42,.2),ge(i*8.34,.42,.2),ge(i*1.28,-18.55,.2),ge(i*5.7,-18.8,.2),Tn(i*1.85,-18.8,.7,.55),Tn(i*4.6,-19.05,1.8,.9),ge(i*1.85,-8.8,.45),Tn(i*3.05,-19,.95,.65);Tn(0,-9.05,3.6,1.35);Tn(0,-19.05,2.3,1.5);function Q_(i,t){if(i<-12.6||i>12.6||t<-23||t>32.2)return!0;for(let[e,n,s,r]of rd)if(i>e-Jo&&i<n+Jo&&t>s-Jo&&t<r+Jo)return!0;for(let[e,n,s]of od)if((i-e)**2+(t-n)**2<(s+Jo)**2)return!0;return!1}function j_(i,t,e){let n=Math.ceil(Math.hypot(t,e)/.08)||1;for(let s=0;s<n;s++)for(let[r,o]of[[t/n,0],[0,e/n]]){let a=i.x+r,l=i.z+o;!Q_(a,l)&&Math.abs(_c(a,l)-_c(i.x,i.z))<=.2&&(i.x=a,i.z=l)}}var tv={thanlinh:[-5.4,2],thodia:[5.4,2],anhhung:[-4.4,-7.5],thanhtuong:[-4.4,-7.5],le_tien:[0,2.4],le_trung:[0,-6.2],le_hau:[0,-16.6],bacho:[4.4,-7.5],chieumuc:[3,-15.6],maigo:[0,2.8],luhuong:[0,14.2],san:[0,14.2],tienduong:[3.68,9.5],tdtrong:[0,2.6],chiengtrong:[3.4,.6],trongchuong:[-3.4,.6],phan:[4.4,3.6],banda:[-5.6,17],trungduong:[0,-6.2],haucung:[0,-15.4]};function ad({C:i,box:t}){let e=document.getElementById("joy"),n=e.firstElementChild,s={x:0,z:31.6},r=!1,o=0,a=0,l=iu,c=0,h=0,d=null,u=null,f=0,p=0,_={};addEventListener("keydown",E=>{r&&/^(Arrow|Key[WASD])/.test(E.code)&&(_[E.code]=1,E.preventDefault())}),addEventListener("keyup",E=>_[E.code]=0),addEventListener("blur",()=>{for(let E in _)_[E]=0});function m(E){let C=e.getBoundingClientRect(),M=C.width/2,S=(E.clientX-C.left-M)/M,g=(E.clientY-C.top-M)/M,A=Math.hypot(S,g);A>1&&(S/=A,g/=A),c=S,h=g,n.style.transform="translate("+S*M*.6+"px,"+g*M*.6+"px)"}let x=()=>{d=null,c=h=0,n.style.transform=""};e.addEventListener("pointerdown",E=>{d=E.pointerId,e.setPointerCapture(d),m(E)}),e.addEventListener("pointermove",E=>{E.pointerId===d&&m(E)}),e.addEventListener("pointerup",x),e.addEventListener("pointercancel",x),t.addEventListener("pointerdown",E=>{r&&u===null&&(u=E.pointerId,f=E.clientX,p=E.clientY)}),t.addEventListener("pointermove",E=>{!r||E.pointerId!==u||(o+=(E.clientX-f)*.006,a=su(a+(E.clientY-p)*.004,-.7,.9),f=E.clientX,p=E.clientY)});let w=E=>{E.pointerId===u&&(u=null)};return t.addEventListener("pointerup",w),t.addEventListener("pointercancel",w),{get on(){return r},pos:s,set(E,C){r=E,e.hidden=!E,document.body.classList.toggle("walk",E),x(),u=null;for(let M in _)_[M]=0;if(E){let M=tv[C]||[0,31.6];s.x=M[0],s.z=M[1],o=a=0,l=_c(s.x,s.z)+iu}i.fov=E?i.aspect<1?70:55:i.aspect<1?58:42,i.updateProjectionMatrix()},tick(E){let C=-h+(_.KeyW||_.ArrowUp?1:0)-(_.KeyS||_.ArrowDown?1:0),M=c+(_.KeyD?1:0)-(_.KeyA?1:0);o+=((_.ArrowLeft?1:0)-(_.ArrowRight?1:0))*E*1.8;let S=-Math.sin(o),g=-Math.cos(o),A=2.8*E;(C||M)&&j_(s,(S*C-g*M)*A,(g*C+S*M)*A),l+=(_c(s.x,s.z)+iu-l)*Math.min(1,E*10),i.position.set(s.x,l,s.z),i.lookAt(s.x+S*Math.cos(a),l+Math.sin(a),s.z+g*Math.cos(a))}}}function ld({S:i,inst:t,V3:e,Z:n,Rr:s}){let o=new ie(new Mn(s,48,Math.PI,Math.PI),new Ue({color:1058335,roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,n),i.add(o);let a=new ie(new Mn(s,48,Math.PI,Math.PI),new Ue({color:4158054,roughness:.04,metalness:.55,transparent:!0,opacity:.34,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,.24,n),a.renderOrder=2,i.add(a);let l=(U,N,L)=>{let y=document.createElement("canvas");y.width=U,y.height=N,L(y.getContext("2d"),U,N);let R=new hn(y);return R.colorSpace=Be,R},c=l(256,256,U=>{let N=U.createRadialGradient(128,128,4,128,128,128);N.addColorStop(0,"#a9c46a"),N.addColorStop(.2,"#5d8a35"),N.addColorStop(.85,"#35601f"),N.addColorStop(1,"#6e8a34"),U.fillStyle=N,U.fillRect(0,0,256,256),U.strokeStyle="rgba(205,225,140,.5)";for(let L=0;L<19;L++){let y=L*.331;U.lineWidth=2,U.beginPath(),U.moveTo(128,128),U.quadraticCurveTo(128+Math.cos(y+.08)*70,128+Math.sin(y+.08)*70,128+Math.cos(y)*122,128+Math.sin(y)*122),U.stroke()}}),h=l(64,128,U=>{let N=U.createLinearGradient(0,128,0,0);N.addColorStop(0,"#fff7e8"),N.addColorStop(.5,"#fbe3ea"),N.addColorStop(1,"#e4558a"),U.fillStyle=N,U.fillRect(0,0,64,128),U.strokeStyle="rgba(190,50,100,.28)";for(let L=8;L<64;L+=8)U.beginPath(),U.moveTo(32,128),U.quadraticCurveTo(L,70,32+(L-32)*.3,0),U.stroke()}),d=new hr(.02,.5,40,6),u=d.attributes.position;for(let U=0;U<u.count;U++){let N=u.getX(U),L=u.getY(U),y=Math.hypot(N,L)/.5,R=Math.atan2(L,N);u.setXYZ(U,N,y*y*.13+Math.sin(R*7)*.025*y*y*y,L)}d.computeVertexNormals();let f=new Mn(.34,30,.22,Math.PI*2-.44).rotateX(-Math.PI/2),p=(U,N,L)=>{let y=new Ce(1,U,6,8).translate(0,U/2,0),R=y.attributes.position;for(let b=0;b<R.count;b++){let T=R.getY(b)/U,V=R.getX(b)*2,j=N*Math.pow(Math.sin(Math.PI*Math.min(.96,.12+T*.86)),.8)*(1-Math.pow(T,6));R.setXYZ(b,V*j*.5,R.getY(b),V*V*j*.38-L*T*T*U)}return y.computeVertexNormals(),y},_=U=>new Ue(Object.assign({side:Se,roughness:.55},U)),m=[],x=[],w=[],E=[],C=[],M=[],S=[],g=[],A=new Ve,H=new On,F=[[-5.6,1.8],[-4.2,4.3],[-2.9,5.9],[5.5,2],[4.4,4.1],[2.8,6]],J=(U,N)=>Math.hypot(U,N-n)<s-.6&&N>n+.5;for(let[U,N]of F){for(let L=0;L<11;L++){let y=U+(Tt()-.5)*2.1,R=n+N+(Tt()-.5)*1.7;if(!J(y,R))continue;let b=.3+Tt()*.65,T=.6+Tt()*.55;x.push({p:e(y,.24+b/2-.05,R),s:[1,b+.1,1]}),m.push({p:e(y,.24+b,R),r:[(Tt()-.5)*.3,Tt()*6,(Tt()-.5)*.3],s:[T,T,T]})}for(let L=0;L<3;L++){let y=U+(Tt()-.5)*1.7,R=n+N+(Tt()-.5)*1.4;if(!J(y,R))continue;let b=.75+Tt()*.45,T=e(y,.24+b,R);if(x.push({p:e(y,.24+b/2,R),s:[1,b,1]}),L===2){for(let V=0;V<6;V++)H.set(.16,V*1.047,0,"YXZ"),g.push({p:T,q:A.setFromEuler(H).clone(),s:[.8,.85,.8]});continue}for(let[V,j,K]of[[9,1.15,1.05],[8,.72,.98],[7,.34,.8]])for(let lt=0;lt<V;lt++)H.set(j+(Tt()-.5)*.12,lt/V*6.283+j,0,"YXZ"),E.push({p:T,q:A.setFromEuler(H).clone(),s:[K,K,K]});M.push({p:e(y,.24+b+.05,R)});for(let V=0;V<14;V++){let j=V*.449;S.push({p:e(y+Math.cos(j)*.075,.24+b+.08,R+Math.sin(j)*.075),r:[Math.sin(j)*.4,0,-Math.cos(j)*.4]})}}}for(let U=0;U<56;U++){let N=.12+Tt()*2.9,L=2+Tt()*(s-2.8),y=Math.cos(N)*L,R=n+Math.sin(N)*L;if(!J(y,R)||Math.abs(y)<2.2&&Tt()<.75)continue;let b=.5+Tt()*.6;if(w.push({p:e(y,.24+.006+Tt()*.006,R),r:[0,Tt()*6,0],s:[b,1,b],c:[5077548,6721335,3958824,8026672][Tt()*4|0]}),U%4===0){let T=[16777215,11897568,16110396,15759528][U/4%4|0];for(let[V,j,K]of[[11,1.2,1],[9,.75,.85],[6,.35,.65]])for(let lt=0;lt<V;lt++)H.set(j,lt/V*6.283+j,0,"YXZ"),C.push({p:e(y,.24+.05,R),q:A.setFromEuler(H).clone(),s:[K,K,K],c:T});S.push({p:e(y,.24+.1,R),s:[2.2,1.6,2.2]})}}t(d,_({map:c}),m,!1),t(new Ne(.016,.022,1,6),_({color:6257973}),x,!1),t(p(.3,.17,.2),_({map:h,emissive:2757144}),E,!1),t(p(.27,.15,.3),_({map:h,emissive:2757144}),g,!1),t(new Ne(.07,.035,.09,14),_({color:13221182}),M,!1),t(new ee(.014,6,5),_({color:16761894,emissive:6964736}),S,!1),t(f,_({roughness:.4}),w,!1),t(p(.19,.075,.12),_({emissive:2236962}),C,!1);let Q=U=>N=>{let L=1;for(;L<U.length-1&&N>U[L][0];)L++;let[y,R]=[U[L-1],U[L]];return y[1]+(R[1]-y[1])*Math.min(1,Math.max(0,(N-y[0])/(R[0]-y[0])))},Y=Q([[0,.2],[.03,.3],[.08,.52],[.14,.76],[.2,.92],[.28,1],[.36,.99],[.5,.9],[.65,.72],[.8,.46],[.92,.25],[1,.17]]),tt=Q([[0,.2],[.03,.3],[.08,.52],[.15,.78],[.22,.93],[.3,1],[.4,.98],[.55,.86],[.72,.62],[.88,.43],[1,.37]]),rt=U=>{let N=1-Math.min(U/.03,1);return Math.sqrt(1-N*N)},nt=U=>.228*Y(U)*rt(U),st=U=>.2*tt(U)*rt(U),at=(U,N,L)=>{let y=[],R=[],b=[];for(let V=0;V<=U;V++)for(let j=0;j<=N;j++){let K=L(V/U,j/N);y.push(K[0],K[1],K[2]),R.push(K[3]||0,K[4]||0)}for(let V=0;V<U;V++)for(let j=0;j<N;j++){let K=V*(N+1)+j,lt=K+N+1;b.push(K,lt,K+1,lt,lt+1,K+1)}let T=new _e;return T.setAttribute("position",new Ht(y,3)),T.setAttribute("uv",new Ht(R,2)),T.setIndex(b),T.computeVertexNormals(),T},W={kohaku:["#f1ece1",16249062],tancho:["#f3efe7",16249580],sanke:["#f0eae0",16117219],showa:["#161514",10065036],ogon:["#d2a045",15121775],platinum:["#d9dcdc",15462128],benigoi:["#c9481b",15109212]},q=U=>l(512,256,N=>{let L=(T,V)=>T+Tt()*(V-T),y="#c2331a",R="#151312",b=(T,V,j,K,lt,ft=9)=>{N.fillStyle=T;for(let yt=0;yt<ft;yt++)N.beginPath(),N.ellipse(V+L(-K,K)*.6,j+L(-lt,lt)*.6,L(K*.35,K*.7),L(lt*.35,lt*.7),L(0,3.14),0,7),N.fill()};if(N.fillStyle=W[U][0],N.fillRect(0,0,512,256),U==="kohaku")for(let T of[70,190,310,420])b(y,T+L(-25,25),128+L(-18,18),L(52,76),L(56,84),12);if(U==="tancho"&&(N.fillStyle=y,N.beginPath(),N.ellipse(58,128,24,30,0,0,7),N.fill()),U==="sanke"){for(let T of[80,230,380])b(y,T+L(-30,30),128+L(-15,15),L(36,55),L(40,62));for(let T=0;T<7;T++)b(R,L(130,480),128+L(-58,58),L(8,16),L(8,18),4)}if(U==="showa"){for(let T of[60,200,330,450])b("#efe9de",T+L(-25,25),128+L(-45,45),L(26,44),L(26,48),6);for(let T of[110,260,400])b(y,T+L(-25,25),128+L(-30,30),L(28,46),L(30,50),7)}N.strokeStyle="rgba(0,0,0,.14)",N.lineWidth=1.1;for(let T=0,V=4;V<256;V+=8,T++)for(let j=104+T%2*5.5;j<518;j+=11)N.beginPath(),N.arc(j-3,V,6.2,-1.25,1.25),N.stroke();N.fillStyle="#0a0808";for(let T of[95,161])N.beginPath(),N.arc(52,T,6,0,7),N.fill()}),O=[],k=[],$=["kohaku","tancho","ogon","showa","sanke","kohaku","benigoi","platinum","sanke","ogon","showa","kohaku"].slice(0,Ot?9:12),z={};$.forEach((U,N)=>{z[U]=z[U]||q(U);let L=new Jt,y=.34+Tt()*.2,R=at(Ot?22:34,14,(lt,ft)=>{let yt=Math.pow(lt,1.3),vt=(ft-.5)*6.2832,Vt=Math.cos(vt)*st(yt);return Vt<0&&(Vt*=.82),[1-2*yt,Vt,Math.sin(vt)*nt(yt),yt,ft]}),b=new Ue({color:W[U][1],roughness:.4,side:Se,transparent:!0,opacity:.7}),T=at(8,6,(lt,ft)=>{let yt=ft*2-1;return[-.98-.66*lt*(.7+.3*Math.pow(Math.abs(yt),1.4)),yt*(.07+.3*Math.pow(lt,.75))*.25,yt*(.04+.34*lt)]}),V=[-1,1].map(lt=>at(8,3,(ft,yt)=>{let vt=-.3+ft*1.2,Vt=.5*(.6+.4*Math.cos(ft*Math.PI/2));return[.42-Math.sin(vt)*Vt*yt,-.05-.05*yt,lt*(.18+Math.cos(vt)*Vt*yt)]})),j=at(10,1,(lt,ft)=>{let yt=.3-.74*lt;return[yt,st((1-yt)/2)+.13*Math.sin(Math.PI*Math.pow(lt,.55))*ft,0]}),K=[[R,new Ue({map:z[U],roughness:.32,metalness:U==="ogon"||U==="platinum"?.35:0,emissive:16777215,emissiveMap:z[U],emissiveIntensity:.22})],[T,b],[V[0],b],[V[1],b],[j,b]];for(let[lt,ft]of K){let yt=new ie(lt,ft);yt.userData.goc=lt.attributes.position.array.slice(),yt.frustumCulled=!1,L.add(yt),k.push(yt)}L.scale.setScalar(y),i.add(L),O.push({g:L,x:-3+Tt()*6,z:n+1.2+Tt()*3.6,a:Tt()*6.28,v:.25+Tt()*.35,f:.5+Tt(),p:Tt()*6,y:.11+Tt()*.05})});let G=Array.from({length:10},()=>{let U=new ie(new hr(.93,1,40).rotateX(-Math.PI/2),new Bn({color:14677228,transparent:!0,opacity:0,depthWrite:!1}));return U.renderOrder=3,i.add(U),k.push(U),{o:U,t:9}});k.push(o,a);let v=1,I=0;function P(U,N){for(let L of O){let y=Math.sin(N*.23*L.f+L.p)*.6+Math.sin(N*.6*L.f+L.p*2)*.3,R=L.x+Math.cos(L.a)*.9,b=L.z-Math.sin(L.a)*.9;if(Math.hypot(R,b-n)>s-.7||b<n+.7){let T=Math.atan2(-(n+3-L.z),-L.x);y=Math.atan2(Math.sin(T-L.a),Math.cos(T-L.a))*2}L.a+=y*U,L.x+=Math.cos(L.a)*L.v*U,L.z-=Math.sin(L.a)*L.v*U,L.p+=U*(2.5+L.v*6),L.g.position.set(L.x,L.y,L.z),L.g.rotation.y=L.a;for(let T of L.g.children){let V=T.geometry.attributes.position,j=T.userData.goc;for(let K=0;K<V.count;K++){let lt=j[K*3],ft=Math.max(0,(1-lt)/2);V.array[K*3+2]=j[K*3+2]+Math.sin(L.p-ft*3.4)*(.02+.15*ft*ft)}V.needsUpdate=!0}}if(v-=U,v<0){v=.7+Tt()*1.6;let L=O[Tt()*O.length|0],y=G[I++%G.length];y.t=0,y.o.position.set(L.x+Math.cos(L.a)*.4,.24+.012,L.z-Math.sin(L.a)*.4)}for(let L of G){L.t+=U;let y=L.t/2.2;L.o.scale.setScalar(.08+y*.75),L.o.material.opacity=y<1?.5*(1-y):0}}return P(0,0),{tick:P,meshes:k}}function cd({S:i,mesh:t,bx:e,lathe:n,tube:s,inst:r,wood:o,stone:a,gold:l,lacq:c,relief:h,vine:d,lotus:u,gv:f}){let p=o.clone();p.color.setHex(13212288),p.emissive.setHex(1837828),p.clearcoat=.15,p.roughness=.6;let _=(S,g,A)=>new Z(S,g,A),m=S=>(S.castShadow=!1,S),x=n([[0,0],[.27,0],[.31,.05],[.3,.11],[.23,.17],[.215,.21],[0,.21]],32);function w(S,g,A,H){e(.66,.07,.66,a,S,g+.01,A),t(x,a,S,g+.03,A),t(n([[0,0],[.18,0],[.215,H*.14],[.232,H*.34],[.222,H*.55],[.19,H*.82],[.165,H-.04],[0,H-.04]],32),p,S,g+.23,A),e(.36,.09,.36,p,S,g+H+.21,A),e(.48,.11,.48,p,S,g+H+.3,A);for(let F of[-1,1])m(s([[S,g+H-.12,A+F*.14],[S,g+H-.02,A+F*.42],[S,g+H+.16,A+F*.6],[S,g+H+.06,A+F*.72],[S,g+H-.02,A+F*.62]],.085,.028,p,i,20,8))}let E;function C(){return E||(E=h(1.5,.42,(S,g,A)=>{S.strokeStyle=f(220),S.lineWidth=9,S.strokeRect(5,5,g-10,A-10),u(S,g/2,A/2,A*.34);for(let H of[-1,1])d(S,g/2+H*A*.5,A/2,g/2+H*g*.45,A/2,A*.22,4)},{depth:.04})),E.clone()}function M({z:S,fl:g,hw:A,hd:H,H:F,roofH:J,bays:Q}){let Y=g+F+.45,tt=H+1.35,rt=A-.3,nt=A+1.35,st=A*2/Q,at=v=>Y+J*Math.pow(Math.max(0,1-v/tt),1.45),W=v=>tt*(1-Math.pow(Math.max(0,Math.min(1,(v-Y)/J)),1/1.45)),q=v=>rt+(nt-rt)*(v/tt);for(let v of[0,.15,.3,.45,.6,.76,.92])for(let I of v?[-1,1]:[1]){let P=v*tt,U=q(P)*2-.5,N=v?.07:.12,L=m(t(new Ne(N,N,U,Ot?8:16),p,0,at(P)-(v?.21:.3),S+I*P));L.rotation.z=Math.PI/2}e(A*1.2,.05,.05,c,0,at(0)-.47,S+.1),e(A*1.2,.02,.07,l,0,at(0)-.5,S+.1);let O=[],k=10,$=Ot?.56:.36,z=new Ve,G=_(1,0,0);for(let v of[-1,1])for(let I=-nt+.3;I<=nt-.3;I+=$)for(let P=0;P<k;P++){let U=P/k*(tt-.15),N=(P+1)/k*(tt-.15);if(Math.abs(I)>q(U)-.12)continue;let L=_(I,at(U)-.11,S+v*U),y=_(I,at(N)-.11,S+v*N),R=y.clone().sub(L),b=R.length();R.normalize(),z.setFromAxisAngle(G,Math.atan2(-R.y,R.z)),O.push({p:L.add(y).multiplyScalar(.5),q:z.clone(),s:[1,1,b+.02]})}r(new Ze(.085,.05,1),p,O,!1);for(let v=0;v<=Q;v++){let I=Math.max(-A+.12,Math.min(A-.12,-A+v*st)),P=[],U=at(0)-.55;for(let N=g+F+.55;N<U-.2&&P.length<4;N+=.43){let L=Math.min(H-.05,W(N+.42)-.05);if(L<.35)break;P.push([N,L])}if(P.forEach(([N,L],y)=>{m(s([[I,N-.03,S-L-.12],[I,N+.04,S-L*.5],[I,N+.07,S],[I,N+.04,S+L*.5],[I,N-.03,S+L+.12]],y?.08:.11,y?.08:.11,p,i,24,Ot?10:14));let R=P[y+1],b=R?R[1]-.12:0;for(let T of R?[-1,1]:[0]){let V=(R?R[0]:U)-N;e(.16,V-.1,.18,p,I,N+V/2+.03,S+T*b),e(.23,.07,.27,p,I,N+V-.13,S+T*b)}}),P.length>1){let[N,L]=P[0],y=Math.min(1.5,(P[1][1]-.4)*2);if(y>.6)for(let R of[-1,1]){let b=C();b.position.set(I+R*.06,N+.25,S),b.rotation.y=R*Math.PI/2,b.scale.x=y/1.5,b.castShadow=!1,i.add(b)}}for(let N of[-1,1]){let L=[];for(let y=0;y<=6;y++){let R=.12+y/6*(tt-.4);L.push([I,at(R)-.4+Math.sin(y/6*Math.PI)*.04,S+N*R])}m(s(L,.085,.06,p,i,28,Ot?8:12))}}for(let v of[-1,1]){let I=H-1.1;e(A*2,.2,.14,p,0,g+F+.05,S+v*I),e(A*2,.025,.15,l,0,g+F-.06,S+v*I)}}return{column:w,khung:M,lim:p}}function hd({mesh:i,rnd:t,mat:e,bodyMat:n}){let s=u=>new Z(...u);function r(u,f,p,_,m=32,x=12){Ot&&(m=Math.ceil(m*.6),x=Math.max(5,Math.ceil(x*.6)));let w=new De(u.map(s)),E=new We(w,m,1,x),C=E.attributes.position,M=new Z,S=new Z;for(let g=0;g<=m;g++){w.getPointAt(g/m,S);let A=f(g/m);for(let H=0;H<=x;H++){let F=g*(x+1)+H;M.fromBufferAttribute(C,F).sub(S).multiplyScalar(A).add(S),C.setXYZ(F,M.x,M.y,M.z)}}return E.computeVertexNormals(),i(E,p,0,0,0,_),w}let o=(u,f,p,_)=>r(u,m=>f*Math.pow(1-m,.8)+.004,p,_,20,7),a=(u,f,p,_,m,x,w)=>{let E=i(new ee(u,Ot?12:24,Ot?9:18),f,p,_,m,x);return w&&E.scale.set(...w),E},l=new un;l.moveTo(-.5,0),l.quadraticCurveTo(-.35,.55,-.85,1.25),l.quadraticCurveTo(-.05,.95,.08,.6),l.quadraticCurveTo(.3,.75,.22,.95),l.quadraticCurveTo(.65,.55,.5,0),l.closePath();let c=new Gn(l,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:Ot?3:6});c.translate(0,0,-.08);function h(u){a(.21,e,0,.04,0,u,[1.15,.95,.95]),r([[.05,.07,0],[.28,.07,0],[.46,.04,0],[.56,.1,0]],f=>.155-f*.07,e,u),a(.085,e,.55,.12,0,u,[1,.9,1.25]);for(let f of[-1,1])a(.038,e,.6,.15,f*.065,u),o([[.58,.15,f*.07],[.62,.24,f*.1],[.54,.27,f*.1],[.53,.21,f*.09]],.03,e,u);r([[0,-.06,0],[.2,-.17,0],[.38,-.23,0],[.5,-.2,0]],f=>.11-f*.065,e,u),o([[.18,-.13,0],[.32,-.15,0],[.42,-.11,0],[.47,-.14,0]],.04,e,u);for(let f of[-1,1]){o([[.44,0,f*.08],[.47,-.07,f*.095],[.45,-.13,f*.09]],.026,e,u),o([[.4,-.2,f*.05],[.44,-.14,f*.065],[.43,-.09,f*.062]],.018,e,u),o([[.1,0,f*.15],[.3,-.015,f*.14],[.48,-.01,f*.09],[.55,.04,f*.06]],.028,e,u),a(.052,e,.15,.135,f*.15,u);let p=i(new me(.058,.016,6,20),e,.165,.135,f*.178,u);p.rotation.y=f*.3,a(.02,e,.17,.135,f*.198,u),o([[.25,.17,f*.13],[.13,.26,f*.17],[0,.25,f*.2],[-.12,.33,f*.24]],.055,e,u),r([[.02,.2,f*.09],[-.14,.36,f*.13],[-.34,.45,f*.16],[-.52,.43,f*.18]],m=>.045*(1-m)+.008,e,u,24,8),o([[-.14,.36,f*.13],[-.16,.5,f*.17],[-.24,.57,f*.18]],.028,e,u),o([[-.33,.45,f*.16],[-.36,.56,f*.2],[-.46,.6,f*.22]],.022,e,u);let _=i(c,e,-.08,.1,f*.19,u);_.scale.set(.15,.17,.3),_.rotation.set(f*.7,0,.9);for(let m=0;m<6;m++){let x=.12-m*.065,w=.36+m%2*.12;o([[-.06,x,f*.17],[-.06-w*.45,x-.06,f*(.27+m*.008)],[-.06-w*.8,x+.02,f*.25],[-.06-w,x+.13-m*.012,f*.21]],.058,e,u)}o([[.52,.09,f*.1],[.62,-.02,f*.24],[.52,-.17,f*.34],[.34,-.2,f*.36],[.26,-.1,f*.34]],.022,e,u)}for(let f=-2;f<=2;f++)o([[.3-Math.abs(f)*.04,-.24,f*.045],[.24,-.38,f*.08],[.08,-.44,f*.11],[.04,-.36,f*.12]],.042,e,u);a(.052,e,.41,-.09,0,u)}function d(u,f,p,_){let[m,x,w]=f,E=(C,M,S)=>[m+C*_,x+M*_,w+S*_*p];r([E(0,0,.5),E(-.5,-.6,1.4),E(.1,-1.25,1.55),E(.45,-1.5,1.6)],C=>_*(.55-C*.27),e,u,16,10);for(let C=0;C<3;C++)o([E(-.45,-.55-C*.12,1.4),E(-1.1,-.5-C*.2,1.55),E(-1.55,-.2-C*.25,1.4)],.2*_,e,u);for(let C=-2;C<=2;C++)o([E(.42,-1.45,1.6+C*.12),E(.95,-1.45,1.6+C*.38),E(1.15,-1.9,1.6+C*.5)],.17*_,e,u)}return function({path:f,r:p,headDir:_,headScale:m,legs:x=[.3,.72],parent:w}){let E=new Jt;w.add(E);let C=Y=>p*(Y<.55?.18+1.5*Y:1.005-(Y-.55)*.35),M=r(f,C,n,E,140,18),S=M.getLength(),g=Math.floor(S/(p*.95)),A=new Z(0,1,0);for(let Y=1;Y<g;Y++){let tt=Y/g,rt=M.getPointAt(tt),nt=M.getTangentAt(tt),st=new Z().crossVectors(nt,A).normalize(),at=new Z().crossVectors(st,nt).normalize();at.y<0&&(at.negate(),st.negate());let W=C(tt),q=new Ve().setFromRotationMatrix(new pe().makeBasis(nt,at,new Z().crossVectors(nt,at))),O=i(c,e,0,0,0,E);O.position.copy(rt).addScaledVector(at,W*.86),O.quaternion.copy(q),O.scale.setScalar(W*(Y%2?.95:1.25))}let H=M.getPointAt(0),F=M.getTangentAt(0).negate();for(let Y=0;Y<6;Y++){let tt=Y*1.05,rt=new Z(Math.cos(tt)*.35,Math.sin(tt)*.9+.3,Math.sin(tt*2)*.45);o([H.toArray(),H.clone().addScaledVector(F,p*2).addScaledVector(rt,p*1.4).toArray(),H.clone().addScaledVector(F,p*3.4).addScaledVector(rt,p*3).toArray()],p*.45,e,E)}for(let Y of x){let tt=M.getPointAt(Y),rt=C(Y);for(let nt of[-1,1])d(E,[tt.x,tt.y,tt.z+nt*rt*.2],nt,rt*1.15)}let J=new Jt;J.position.copy(M.getPointAt(1)),J.scale.setScalar(m),E.add(J);let Q=s(_).normalize();return J.rotation.order="YZX",J.rotation.y=Math.atan2(-Q.z,Q.x),J.rotation.z=Math.asin(Q.y),h(J),E}}function ru(i,t){i.updateMatrixWorld(!0);let e=new Map,n=[],s=new Z,r=o=>[o.type,o.color.getHex(),o.roughness,o.metalness,o.emissive&&o.emissive.getHex(),o.emissiveIntensity,o.map&&o.map.uuid,o.bumpMap&&o.bumpMap.uuid,o.alphaMap&&o.alphaMap.uuid,o.roughnessMap&&o.roughnessMap.uuid,o.metalnessMap&&o.metalnessMap.uuid,o.emissiveMap&&o.emissiveMap.uuid,o.transparent,o.clearcoat,o.side,o.envMapIntensity,o.vertexColors].join("|");i.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||t.has(o)||!o.material.isMeshStandardMaterial||!o.visible)return;s.setFromMatrixPosition(o.matrixWorld);let a=r(o.material)+"|"+o.castShadow+"|"+(s.z>7?2:s.z>-12?1:0);e.has(a)||e.set(a,{m:o.material,cast:o.castShadow,list:[]}),e.get(a).list.push(o)});for(let o of e.values()){let a=o.list.map(h=>{let d=h.geometry,u=new _e,f=d.attributes.position.count;for(let p of["position","normal","uv"])u.setAttribute(p,d.attributes[p]?d.attributes[p].clone():new yn(new Float32Array(f*2),2));if(o.m.vertexColors&&u.setAttribute("color",d.attributes.color.clone()),u.setIndex(d.index?d.index.clone():[...Array(f).keys()]),u.applyMatrix4(h.matrixWorld),h.matrixWorld.determinant()<0){let p=u.index.array;for(let _=0;_<p.length;_+=3){let m=p[_];p[_]=p[_+2],p[_+2]=m}}return u}),l=Tr(a,!1);if(!l)continue;let c=new ie(l,o.m);c.castShadow=o.cast,c.receiveShadow=!0,c.matrixAutoUpdate=!1,i.add(c),n.push(...o.list),a.forEach(h=>h.dispose())}n.forEach(o=>o.parent.remove(o))}var ui=document.querySelector("#stage"),Ge=new ic({antialias:!Ot,powerPreference:"high-performance"});Ge.setPixelRatio(Math.min(devicePixelRatio,Ot?1.35:2));Ge.shadowMap.enabled=!0;Ge.shadowMap.type=Ts;Ge.toneMapping=As;Ge.toneMappingExposure=.95;ui.appendChild(Ge.domElement);var re=new sr;re.fog=new io(13621727,70,190);var Kn=new vn(50,1,.3,600),be=(i,t,e)=>new Z(i,t,e),hu=be(.55,.62,.56).normalize(),uu=new je({side:fn,depthWrite:!1,fog:!1,uniforms:{sun:{value:hu},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun;uniform float night;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
  void main(){float y=max(d.y,0.);vec3 c=mix(vec3(.66,.74,.80),vec3(.13,.30,.58),pow(y,.55));
  float cl=smoothstep(.48,.82,fbm(d.xz/(y+.12)*1.4));c=mix(c,vec3(.92,.91,.89),cl*smoothstep(.02,.25,y)*.85);
  float s=max(dot(d,sun),0.);c+=vec3(1.,.75,.45)*(pow(s,600.)*3.+pow(s,8.)*.18);
  if(night>.5){vec3 k=mix(vec3(.035,.05,.11),vec3(.004,.008,.03),pow(y,.5));vec2 q=vec2(atan(d.z,d.x)*180.,d.y*220.);k+=step(.9965,h(floor(q)))*smoothstep(.05,.3,y)*.9;float mo=dot(d,normalize(vec3(-.35,.3,-.89)));k+=vec3(1.,.95,.8)*(smoothstep(.9993,.9996,mo)*1.6+pow(max(mo,0.),200.)*.18);c=mix(k,vec3(.02,.025,.05),cl*.5);}
  gl_FragColor=vec4(c,1.);}`});re.add(new ie(new ee(300,48,24),uu));{let i=new sr;i.add(new ie(new ee(50,32,16),uu));let t=new ie(new Mn(48,32),new Bn({color:9071184}));t.rotation.x=-Math.PI/2,t.position.y=-2,i.add(t),re.environment=new _r(Ge).fromScene(i,.02).texture,re.environmentIntensity=.55}re.add(new Mo(13623541,8018496,.7));var ev=re.children[re.children.length-1],hs=new To(16769720,2.8);hs.position.copy(hu).multiplyScalar(60);hs.castShadow=!0;hs.shadow.mapSize.set(Ot?1024:2048,Ot?1024:2048);Ge.shadowMap.autoUpdate=!1;Ge.shadowMap.needsUpdate=!0;hs.shadow.bias=-4e-4;hs.shadow.normalBias=.03;Object.assign(hs.shadow.camera,{left:-30,right:30,top:34,bottom:-30,near:10,far:140});re.add(hs);function wi(i,t,e,n=1,s=1,r=!0){let o=document.createElement("canvas");o.width=i,o.height=t,e(o.getContext("2d"),i,t);let a=new hn(o);return r&&(a.colorSpace=Be),a.wrapS=a.wrapT=Zi,a.repeat.set(n,s),a.anisotropy=Ot?4:16,a}var Tc=(i,t,e,n,s)=>{for(let r=0;r<n;r++){let o=Tt()<.5?0:255;i.fillStyle="rgba("+o+","+o+","+o+","+Tt()*s+")",i.beginPath(),i.arc(Tt()*t,Tt()*e,.5+Tt()*3,0,7),i.fill()}};function fu(i,t,e,n,s,r,o){let a=l=>(c,h,d)=>{c.fillStyle=l?"#333":n,c.fillRect(0,0,h,d);let u=h/s,f=d/r;for(let p=0;p<r;p++)for(let _=-1;_<=s;_++){let m=_*u+(o&&p%2?u/2:0),x=Tt();c.fillStyle=l?"#bbb":e(x),c.fillRect(m+3,p*f+3,u-6,f-6)}Tc(c,h,d,2600,l?.25:.16)};return{map:wi(1024,1024,a(!1),i,t),bumpMap:wi(1024,1024,a(!0),i,t,!1),bumpScale:2.5}}var ye=i=>new Ue(i),_d=i=>"rgb("+(150+i*40|0)+","+(68+i*24|0)+","+(44+i*14|0)+")",nv=ye(Object.assign({roughness:.82},fu(10,14,_d,"#6b4a38",6,6,!1))),os=ye(Object.assign({roughness:.9},fu(6,2,i=>"rgb("+(214+i*20|0)+","+(187+i*18|0)+","+(132+i*18|0)+")","#c9b68c",8,18,!0))),Nr=ye(Object.assign({roughness:.88},fu(5,2,_d,"#cbbfa8",8,20,!0))),ls=wi(512,512,(i,t,e)=>{i.fillStyle="#8f897c",i.fillRect(0,0,t,e),Tc(i,t,e,5e3,.3)}),Xe=ye({map:ls,bumpMap:ls,bumpScale:1.5,roughness:.85}),$n=ye({map:ls,color:12173988,roughness:.9}),iv=wi(512,512,(i,t,e)=>{i.fillStyle="#5a2a14",i.fillRect(0,0,t,e);for(let n=0;n<320;n++){let s=Tt()*t;i.strokeStyle=Tt()<.7?"rgba(20,6,0,.4)":"rgba(200,120,70,.16)",i.lineWidth=.5+Tt()*2.5,i.beginPath();for(let r=0;r<=e;r+=16)i.lineTo(s+Math.sin(r*.02+n)*4,r);i.stroke()}}),Ti=new tn({map:iv,roughness:.45,clearcoat:.4,clearcoatRoughness:.3}),wc=new tn({color:7213578,roughness:.35,clearcoat:.7}),Ur=ye({color:14263872,metalness:1,roughness:.32}),yc=ye({color:7295536,metalness:.9,roughness:.45}),dn=ye({map:ls,color:14275261,roughness:.9}),as=ye({map:ls,color:9075304,roughness:.8});function le(i,t,e=0,n=0,s=0,r=re){let o=new ie(i,t);return o.position.set(e,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),o}var du=(i,t,e,n=.04)=>Ot&&Math.min(i,t,e)<.16?new Ze(i,t,e):new br(i,t,e,Ot?1:2,Math.min(n,i/2.1,t/2.1,e/2.1)),Wt=(i,t,e,n,s,r,o,a)=>le(du(i,t,e),n,s,r,o,a),Fr=(i,t,e,n=24)=>new Ne(i,t,e,n),Vi=(i,t=48)=>new Ln(i.map(e=>new xt(e[0],e[1])),t),ki=i=>new ee(i,Ot?12:20,Ot?9:14);function pn(i,t,e,n,s=re,r=48,o=12){Ot&&(r=Math.max(2,Math.ceil(r*.6)),o=Math.max(4,Math.ceil(o*.6)));let a=new De(i.map(u=>be(...u))),l=new We(a,r,1,o),c=l.attributes.position,h=be(),d=be();for(let u=0;u<=r;u++){a.getPointAt(u/r,d);let f=t+(e-t)*(u/r);for(let p=0;p<=o;p++){let _=u*(o+1)+p;h.fromBufferAttribute(c,_).sub(d).multiplyScalar(f).add(d),c.setXYZ(_,h.x,h.y,h.z)}}return le(l,n,0,0,0,s)}var Ai=(i,t,e,n=!0)=>{let s=new ao(i,t,e.length),r=new cn,o=new Yt;return e.forEach((a,l)=>{r.position.copy(a.p),r.scale.set(...a.s||[1,1,1]),a.q?r.quaternion.copy(a.q):r.rotation.set(...a.r||[0,0,0]),r.updateMatrix(),s.setMatrixAt(l,r.matrix),a.c!==void 0&&s.setColorAt(l,o.setHex(a.c))}),s.castShadow=n,s.receiveShadow=!0,re.add(s),s},sv=wi(512,512,(i,t,e)=>{i.fillStyle="#56672f",i.fillRect(0,0,t,e);for(let n=0;n<9e3;n++){let s=Tt()*t,r=Tt()*e;i.strokeStyle="hsl("+(70+Tt()*30)+",40%,"+(20+Tt()*30)+"%)",i.beginPath(),i.moveTo(s,r),i.lineTo(s+Tt()*6-3,r-3-Tt()*8),i.stroke()}},40,40);le(new Ce(260,260),ye({map:sv,roughness:1}),0,-.02,0).rotation.x=-Math.PI/2;le(new Ce(26,54),nv,0,.01,3).rotation.x=-Math.PI/2;Wt(3.2,.04,17,Xe,0,.02,12.5);for(let i of[-1.75,1.75])Wt(.3,.1,17,Xe,i,.05,12.5);var cs=new un;cs.moveTo(-.1,.11);cs.lineTo(.1,.11);cs.lineTo(.1,-.05);cs.quadraticCurveTo(.07,-.13,0,-.16);cs.quadraticCurveTo(-.07,-.13,-.1,-.05);cs.closePath();var rv=Ot?new Ss(cs,2).scale(1.3,1.3,1):new Gn(cs,{depth:.028,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:4}),ov=ye({map:ls,color:16777215,roughness:.78,side:Ot?Se:Zn}),ud=wi(256,256,(i,t,e)=>{i.fillStyle="#4a2414",i.fillRect(0,0,t,e);for(let n=0;n<6;n++)for(let s=0;s<6;s++){let r=Tt();i.fillStyle="rgb("+(132+r*36|0)+","+(62+r*20|0)+","+(38+r*12|0)+")",i.fillRect(s*t/6+2,n*e/6+2,t/6-4,e/6-4)}}),av=ye({map:ud,emissiveMap:ud,emissive:3815994,roughness:.95,side:Se}),fd=[10242606,9059880,11032116,8206888,9652787,7289388,10510396];function Ac(i,t,e,n,s,r,o,a){let l=p=>e+o*Math.pow(1-p,1.45),c=p=>(_,m)=>be(i+_*(n+(s-n)*m),l(m)+a*m*m*m*Math.pow(Math.abs(_),5),t+p*m*r),h=p=>(_,m)=>be(i+p*(n+(s-n)*m),l(m)+a*m*m*m*Math.pow(Math.abs(_),5),t-p*_*r*m),d=[],u=av;for(let[p,_,m]of[[c(1),1,n+s],[c(-1),-1,n+s],[h(1),1,r],[h(-1),-1,r]]){let E=[],C=[],M=[];for(let A=0;A<=20;A++)for(let H=0;H<=48;H++){let F=p(H/48*2-1,A/20);E.push(F.x,F.y-.06,F.z),M.push(H/48*m*2/1.2,A/20*Math.hypot(r,o)/1.2)}for(let A=0;A<20;A++)for(let H=0;H<48;H++){let F=A*49+H,J=F+48+1;C.push(F,J,F+1,J,J+1,F+1)}let S=new _e;S.setAttribute("position",new Ht(E,3)),S.setAttribute("uv",new Ht(M,2)),S.setIndex(C),S.computeVertexNormals(),le(S,u).castShadow=!1;let g=Math.ceil(Math.hypot(r,o)/(Ot?.19:.14));for(let A=0;A<=g;A++){let H=.02+A/g*.98,F=p(-1,H).distanceTo(p(1,H)),J=Math.max(1,Math.round(F/(Ot?.27:.2)));for(let Q=0;Q<J;Q++){let Y=-1+(Q+.5+A%2*.5)/J*2;if(Y>1)continue;let tt=p(Y,H),rt=p(Math.min(1,Y+.01),H).sub(p(Math.max(-1,Y-.01),H)).normalize(),nt=p(Y,Math.min(1,H+.01)).sub(p(Y,Math.max(0,H-.01))).normalize(),st=be().crossVectors(rt,nt);st.y<0&&st.negate(),st.normalize();let at=nt.clone().negate(),W=be().crossVectors(at,st).normalize(),q=new Ve().setFromRotationMatrix(new pe().makeBasis(W,be().crossVectors(st,W),st));q.multiply(new Ve().setFromAxisAngle(be(1,0,0),.13)),d.push({p:tt.addScaledVector(st,-.012),q,c:fd[Tt()*fd.length|0]})}}}Ai(rv,ov,d,!Ot);let f=e+o;Wt(n*2+.2,.34,.26,as,i,f+.12,t),Wt(n*2+.4,.08,.34,dn,i,f+.32,t),Wt(n*2+.3,.06,.32,dn,i,f-.02,t);for(let p=-n+.3;p<n-.2;p+=.42)for(let _ of[-1,1])le(new me(.09,.025,8,20),dn,i+p,f+.13,t+_*.135);for(let p of[-1,1])for(let _ of[-1,1]){let m=[];for(let S=0;S<=8;S++){let g=c(_)(p,S/8);m.push([g.x,g.y+.1,g.z])}pn(m,.14,.11,as,re,40),pn(m.map(S=>[S[0],S[1]+.12,S[2]]),.05,.05,dn,re,40,8);let x=c(_)(p,1),w=be(p*.75,0,_*.66),E=Math.min(1,r/3.9),C=(S,g)=>[x.x+w.x*S*E,x.y+g*E,x.z+w.z*S*E];if(pn([C(0,.1),C(.42,.24),C(.68,.6),C(.52,.95),C(.26,.9),C(.3,.72)],.13*E,.025*E,as,re,40),pn([C(.3,.2),C(.62,.3),C(.92,.55)],.06*E,.008,dn,re,16,8),E<.9)continue;let M=c(_)(p,.62);le(ki(.16),$n,M.x,M.y+.33,M.z).scale.set(.8,1,1.1),le(ki(.1),$n,M.x+p*.08,M.y+.52,M.z+_*.07)}return f}var ou=wi(512,512,(i,t,e)=>{i.fillStyle="#a3a29d",i.fillRect(0,0,t,e),Tc(i,t,e,6e3,.16)}),vd=ye({map:ou,bumpMap:ou,bumpScale:1.2,roughness:.93}),lv=wi(512,512,(i,t,e)=>{i.fillStyle="#777",i.fillRect(0,0,t,e);for(let n=-1;n<=8;n++)for(let s=-1;s<=8;s++){let r=s*64+n%2*32,o=n*64,a=i.createRadialGradient(r+14,o+32,4,r+14,o+32,46);a.addColorStop(0,"#ddd"),a.addColorStop(1,"#555"),i.fillStyle=a,i.beginPath(),i.arc(r,o+32,40,-Math.PI/2,Math.PI/2),i.fill(),i.strokeStyle="#222",i.lineWidth=5,i.stroke()}},44,3,!1),cv=ye({map:ou,bumpMap:lv,bumpScale:5,roughness:.93}),yd=hd({mesh:le,rnd:Tt,mat:vd,bodyMat:cv});function dd(i,t,e,n,s){let r=(o,a)=>[i+n*s*o,t+a,e];yd({path:[r(0,.62),r(.1,.28),r(.24,.62),r(.4,.2),r(.56,.66),r(.72,.22),r(.84,.45),r(.9,.78)],r:.14,headDir:[n,.1,0],headScale:.7,legs:[.4,.72],parent:re})}function Md(i,t,e){le(Fr(.34,.34,.14,40),wc,i,t,e).rotation.x=Math.PI/2,le(new me(.35,.05,10,40),Ur,i,t,e);for(let n=-5;n<=5;n++){let s=Math.PI/2+n*.36,r=.44;pn([[i+Math.cos(s)*r,t+Math.sin(s)*r,e],[i+Math.cos(s+.12)*(r+.14),t+Math.sin(s+.12)*(r+.14),e],[i+Math.cos(s)*(r+.3),t+Math.sin(s)*(r+.3),e]],.05,.004,Ur,re,12,6)}Wt(.6,.2,.3,as,i,t-.45,e)}var{column:vc,khung:hv,lim:gb}=cd({S:re,mesh:le,bx:Wt,lathe:Vi,tube:pn,inst:Ai,wood:Ti,stone:Xe,gold:Ur,lacq:wc,relief:an,vine:bn,lotus:ci,gv:on});function au(i,t,e,n,s,r=0){let o=new Jt;o.position.set(i,t,e),o.rotation.y=r,re.add(o),Wt(n,s,.07,Ti,0,s/2,0,o);for(let[a,l]of[[s*.16,s*.22],[s*.38,s*.14]])Wt(n*.76,l,.03,wc,0,a,.045,o),le(new me(Math.min(n,l)*.22,.016,8,24),Ur,0,a,.066,o);Wt(n*.8,s*.44,.02,ye({color:1313285,roughness:1}),0,s*.71,.036,o);for(let a=0;a<6;a++)Wt(.028,s*.44,.035,Ti,-n*.4+n*.8*a/5,s*.71,.056,o);for(let a=0;a<7;a++)Wt(n*.8,.028,.03,Ti,0,s*.5+s*.42*a/6,.056,o)}function uv({z:i,floor:t,hw:e,hd:n,H:s,roofH:r,bays:o,open:a,mo:l}){Wt(e*2+1.4,t,n*2+1.4,Nr,0,t/2,i),Wt(e*2+1.6,.14,n*2+1.6,Xe,0,t,i);let c=t+.07,h=e*2/o;for(let _=0;_<=o;_++){let m=-e+_*h;vc(m,c,i+n,s),vc(m,c,i+n-1.1,s),vc(m,c,i-n,s),n>3&&vc(m,c,i-.2,s)}for(let _ of[-1,1]){Wt(.3,s+.3,n*2+.5,Nr,_*(e+.48),c+s/2+.15,i);let m=new Jt;m.position.set(_*(e+.65),c+s*.55,i),m.rotation.y=_*Math.PI/2,re.add(m),le(new me(.55,.08,10,40),dn,0,0,0,m),le(new Mn(.55,40),ye({color:1839114}),0,0,-.01,m);for(let x of[0,1,2,3])Wt(1.05,.07,.05,dn,0,0,.02,m).rotation.z=x*Math.PI/4}a||Wt(e*2+1.2,s+.3,.3,Nr,0,c+s/2+.15,i-n-.5);let d=i+n-1.1,u=(o-1)/2;for(let _=0;_<o;_++){let m=-e+_*h,x=4,w=(h-.4)/x;for(let E=0;E<x;E++)l.includes(_)?(E===0||E===3)&&au(m+.2+(E===0?0:h-.4),c,d-w/2,w,s-.45,E===0?Math.PI/2:-Math.PI/2):au(m+.2+w*(E+.5),c,d,w-.015,s-.45);Wt(h-.2,.16,.16,Ti,m+h/2,c+s-.28,d)}for(let _ of[i+n,i+n-1.1,i-n])Wt(e*2+.5,.26,.2,Ti,0,c+s+.33,_);for(let _=0;_<=o;_++){let m=-e+_*h;pn([[m,c+s-.1,i+n],[m,c+s+.3,i+n+.45],[m,c+s+.2,i+n+.9]],.11,.05,Ti,re,20,8)}let f=an(e*2,.34,(_,m,x)=>{bn(_,8,x/2,m-8,x/2,x*.24,o*8),_.strokeStyle=on(220),_.lineWidth=8,_.strokeRect(4,4,m-8,x-8)},{depth:.04});f.position.set(0,c+s+.02,i+n+.11),re.add(f),hv({z:i,fl:c,hw:e,hd:n,H:s,roofH:r,bays:o});let p=Ac(0,i,c+s+.45,e-.3,e+1.35,n+1.35,r,.75);return dd(-e+.6,p+.3,i,1,e-1.3),dd(e-.6,p+.3,i,-1,e-1.3),Md(0,p+.95,i),c}var fv=[{z:1.6,floor:.6,hw:9.2,hd:4.2,H:2.8,roofH:2.7,bays:5,open:!0,mo:[1,2,3]},{z:-8.2,floor:1.15,hw:7.8,hd:2.8,H:2.95,roofH:2.4,bays:5,open:!0,mo:[1,2,3]},{z:-17,floor:1.7,hw:6.4,hd:3,H:3.15,roofH:2.6,bays:3,mo:[0,1,2]}];for(let i of fv)uv(i);function Or(i,t,e,n,s=0,r=!0){let o=Math.ceil((e-t)/.14),a=(e-t)/o;for(let h=0;h<o;h++)Wt(n,a*(h+1),.34,Xe,s,t+a*(h+1)/2,i+(o-1-h)*.32);if(!r)return;let l=o*.32,c=e-t;for(let h of[-1,1]){let d=s+h*(n/2+.28),u=new un;u.moveTo(-.45,0),u.lineTo(-.45,c+.16),u.lineTo(.05,c+.16),u.lineTo(l,.24),u.lineTo(l+.62,.24),u.lineTo(l+.62,0);let f=le(new Gn(u,{depth:.44,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),vd,d+.22,t,i-.17);f.rotation.y=-Math.PI/2;let p=(_,m)=>[d,t+c+.16-(c-.08)*_+m,i-.17+.05+(l-.05)*_];yd({path:[[d,t+c+.3,i-.55],p(.05,.2),p(.25,.12),p(.45,.28),p(.65,.14),p(.84,.3),[d,t+.55,i+l-.1],[d,t+.98,i+l+.08]],r:.135,headDir:[h*.14,.12,1],headScale:.84,legs:[.36,.7],parent:re})}}Or(6.68,0,.67,3);for(let i of[-3.68,3.68])Or(6.68,0,.67,2.2,i,!1);Wt(12.4,.67,1.7,Xe,0,.335,-3.95);Wt(12.4,1.22,1.9,Xe,0,.61,-12.55);Or(-4.53,.67,1.22,2.6);for(let i of[-3.5,3.5])Or(-4.53,.67,1.22,2,i,!1);Or(-13.13,1.22,1.77,2.6);for(let i of[-3.5,3.5])Or(-13.13,1.22,1.77,2,i,!1);function pd(i,t,e,n){Wt(n+.3,.5,n+.3,Xe,i,.25,t),Wt(n,e,n,os,i,e/2+.4,t);for(let s of[.7,e-.2,e+.4])Wt(n+.16,.14,n+.16,dn,i,s,t);Wt(n+.06,.5,n+.06,as,i,e+.75,t),Wt(n+.24,.1,n+.24,dn,i,e+1.05,t),le(Vi([[0,0],[n*.34,0],[n*.22,.12],[n*.44,.26],[n*.3,.3],[0,.3]]),$n,i,e+1.1,t),le(Vi([[0,0],[n*.2,.02],[n*.36,.2],[n*.3,.42],[n*.1,.62],[0,.72]]),dn,i,e+1.38,t);for(let s=0;s<8;s++){let r=new Jt;r.position.set(i,e+1.4,t),r.rotation.y=s*Math.PI/4,re.add(r);let o=le(new Qe(n*.13,.42,4),$n,0,.14,n*.34,r);o.rotation.x=.35,o.scale.z=.4}}function md(i,t,e,n,s,r){le(du(s+.08,r+.08,.06),Xe,t,e,n-.02);let o=an(s,r,(a,l,c)=>{In(a,0,0,l,c,l*.14),[...i].forEach((h,d)=>Hn(a,h,l/2,c*.09+d*c*.82/(i.length-1),Math.min(l*.58,c/i.length*.8)))},{depth:.04});o.position.set(t,e,n+.02),re.add(o)}function Sd(i,t,e,n,s){Ac(i,t,e,n*.6,n,s,.75,.35)}function Qo(i,t,e,n){let s=Math.hypot(e-i,n-t),r=-Math.atan2(n-t,e-i),o=(i+e)/2,a=(t+n)/2;Wt(s,1.5,.3,os,o,.75,a).rotation.y=r,Wt(s,.3,.36,Nr,o,.15,a).rotation.y=r,Wt(s,.16,.5,as,o,1.58,a).rotation.y=r,Wt(s,.1,.3,dn,o,1.71,a).rotation.y=r;let l=Math.floor(s/3.2);for(let c=1;c<l;c++){let h=c/l;Wt(.46,1.9,.46,os,i+(e-i)*h,.95,t+(n-t)*h),le(Vi([[0,0],[.3,0],[.34,.1],[.1,.3],[0,.4]],16),as,i+(e-i)*h,1.9,t+(n-t)*h)}}var ze=29.5;Qo(-13,ze,-5.6,ze);Qo(5.6,ze,13,ze);Qo(-13,-23.5,-13,ze);Qo(13,-23.5,13,ze);Qo(-13,-23.5,13,-23.5);function dv(){for(let e of[-1,1])pd(e*2.25,ze,4.2,.95),pd(e*5.2,ze,2.9,.75),Wt(2.1,2.4,.4,os,e*3.72,1.2,ze),Wt(1.1,1.75,.46,ye({color:1181956}),e*3.72,.88,ze),le(new me(.55,.09,8,32,Math.PI),dn,e*3.72,1.76,ze+.24),le(new Mn(.55,32,0,Math.PI),ye({color:1181956}),e*3.72,1.76,ze+.232),Wt(2.3,.3,.5,dn,e*3.72,2.5,ze),Sd(e*3.72,ze,2.65,1.25,.65),au(e*1.72,.05,ze-.85,1.65,2.95,-e*Math.PI/2);Wt(3.6,.42,.55,os,0,3.45,ze),Wt(3.7,.12,.65,dn,0,3.7,ze),Wt(3,.95,.4,os,0,4.2,ze),Wt(3.7,.16,.65,dn,0,4.75,ze);let i=Ac(0,ze,4.85,1.35,2.35,.95,1,.5);Md(0,i+.75,ze);let t=an(2.8,.78,(e,n,s)=>{In(e,0,0,n,s,s*.16),["\u5802","\u7960","\u65CF","\u5B8B"].forEach((r,o)=>Hn(e,r,n*.17+o*n*.22,s/2,s*.52))},{depth:.05});t.position.set(0,4.2,ze+.23),re.add(t),md("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB",2.25,2.45,ze+.6,.62,3.1),md("\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE",-2.25,2.45,ze+.6,.62,3.1)}function pv(i){Wt(3.8,.3,.9,Xe,0,.15,i),Wt(3.4,.35,.6,Nr,0,.47,i),Wt(3,1.55,.34,os,0,1.42,i);for(let t of[-1,1]){Wt(.34,2,.46,os,t*1.66,1.64,i),le(Vi([[0,0],[.24,0],[.28,.1],[.08,.28],[0,.45]],20),$n,t*1.66,2.64,i);let e=new ie(new me(.34,.12,12,32),$n);e.position.set(t*1.98,.95,i),e.castShadow=!0,re.add(e)}Wt(3.3,.16,.5,dn,0,2.27,i),Sd(0,i,2.38,1.7,.45);for(let t of[1,-1]){let e=an(2.7,1.35,(n,s,r)=>{In(n,0,0,s,r,r*.13),n.strokeStyle=on(230),n.lineWidth=r*.035,n.beginPath(),n.arc(s/2,r/2,r*.3,0,7),n.stroke(),Hn(n,t>0?"\u798F":"\u58FD",s/2,r/2,r*.36);for(let o of[-1,1])ci(n,s/2+o*s*.31,r/2,r*.14),bn(n,s/2+o*r*.36,r*.3,s/2+o*s*.42,r*.3,r*.07,3),bn(n,s/2+o*r*.36,r*.7,s/2+o*s*.42,r*.7,r*.07,3)},{depth:.06});e.position.set(0,1.45,i+t*.2),t<0&&(e.rotation.y=Math.PI),re.add(e)}}var bd=[];function mv(i,t){Wt(2.2,.22,2.2,Xe,i,.11,t),Wt(1.6,.22,1.6,Xe,i,.33,t);for(let n=0;n<3;n++){let s=n*2.094+Math.PI/2,r=Math.cos(s),o=Math.sin(s);pn([[i+r*.5,1.15,t+o*.5],[i+r*.76,.86,t+o*.76],[i+r*.55,.62,t+o*.55],[i+r*.68,.45,t+o*.68]],.17,.09,yc,re,24)}le(Vi([[0,.85],[.55,.9],[.85,1.15],[.92,1.45],[.76,1.66],[.7,1.76],[.88,1.84],[.9,1.93],[.74,1.93],[.66,1.78],[0,1.76]],80),yc,i,0,t);for(let[n,s]of[[.87,1.18],[.9,1.5],[.89,1.93]]){let r=le(new me(n,.03,8,72),Ur,i,s,t);r.rotation.x=Math.PI/2}for(let n of[-1,1])pn([[i+n*.82,1.6,t],[i+n*1.2,1.78,t],[i+n*1.24,2.16,t],[i+n*.98,2.3,t],[i+n*.82,1.98,t]],.1,.07,yc,re,32);le(Fr(.7,.7,.04,48),ye({color:10129542,roughness:1}),i,1.8,t);let e=[];for(let n=0;n<46;n++){let s=Tt()*6.28,r=Math.sqrt(Tt())*.42;e.push({p:be(i+Math.cos(s)*r,2.12,t+Math.sin(s)*r),r:[Math.sin(s)*r*.35,0,-Math.cos(s)*r*.35]})}Ai(Fr(.012,.012,.66,6),ye({color:9196326,roughness:.9}),e),Ai(ki(.022),ye({color:16734740,emissive:16730632,emissiveIntensity:5}),e.map(n=>({p:be(n.p.x+Math.sin(n.r[2])*-.33,n.p.y+.33,n.p.z+Math.sin(n.r[0])*.33)})),!1),bd.push(be(i,2.5,t))}mv(0,11.2);function gv(i,t,e){let n=new Jt;n.position.set(i,0,t),n.rotation.y=e,re.add(n),Wt(1.7,.2,.9,Xe,0,.1,0,n),xc({mesh:le,mat:$n,y:.18,k:.66,ry:-Math.PI/2,parent:n}),Wt(1.1,1.6,.22,Xe,0,1.45,0,n),le(Fr(.55,.55,.22,32,1),Xe,0,2.25,0,n).rotation.x=Math.PI/2;let s=wi(512,768,(r,o,a)=>{r.fillStyle="#77736a",r.fillRect(0,0,o,a),Tc(r,o,a,3e3,.25),r.strokeStyle="#3b372f",r.lineWidth=10,r.strokeRect(20,20,o-40,a-40),r.fillStyle="#2c2821",r.textAlign="center",r.font="90px Tho, serif",r.fillText("\u529F\u5FB7",o/2,120),r.font="30px Tho, serif";for(let l=0;l<9;l++)for(let c=0;c<14;c++)r.fillText("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE"[Tt()*14|0],70+l*47,210+c*37)});le(new Ce(.95,1.45),ye({map:s,roughness:.8}),0,1.45,.115,n)}function xv(i,t){Wt(1.5,.3,1.5,Xe,i,.15,t),Wt(1.15,1.2,1.15,Nr,i,.9,t),Wt(.55,.6,1.18,ye({color:853508}),i,.72,t),le(ki(.16),ye({color:16742944,emissive:16734728,emissiveIntensity:3}),i,.5,t+.45).scale.y=.5,Wt(1.35,.12,1.35,dn,i,1.56,t),Ac(i,t,1.65,.2,.85,.85,.7,.3),le(Vi([[0,0],[.14,0],[.18,.12],[.06,.24],[.1,.32],[0,.44]],16),$n,i,2.4,t)}function _v(i,t){Wt(.55,.2,.55,Xe,i,.1,t),le(Fr(.12,.17,.9,8),$n,i,.65,t),Wt(.5,.1,.5,Xe,i,1.15,t),Wt(.34,.36,.34,ye({color:16769704,emissive:16756816,emissiveIntensity:.9}),i,1.38,t);for(let e of[-1,1])for(let n of[-1,1])Wt(.07,.4,.07,Xe,i+e*.18,1.38,t+n*.18);le(new Qe(.48,.34,4),$n,i,1.76,t).rotation.y=Math.PI/4,le(ki(.09),$n,i,1.97,t)}for(let i of[-1,1])for(let t of[9,14.2,20.4,25.4])_v(i*5,t);var Td=[];for(let i of[-1,1])for(let t of[5.6,7.4,9.2]){le(Vi([[0,0],[.26,0],[.42,.22],[.36,.46],[.4,.52],[0,.48]],24),ye({color:3099243,roughness:.2}),i*t,0,7.6),pn([[i*t,.45,7.6],[i*t+.14,.75,7.6],[i*t-.08,1,7.6],[i*t,1.2,7.6]],.07,.025,Ti,re,16,6);for(let[n,s,r]of[[.22,.8,.22],[-.24,1.02,.2],[0,1.28,.25]])for(let o=0;o<150;o++){let a=Tt()*6.28,l=Math.sqrt(Tt())*r;Td.push({p:be(i*t+n+Math.cos(a)*l,s+(Tt()-.5)*.1+(r-l)*.25,7.6+Math.sin(a)*l),r:[Tt()*.8-.4,Tt()*6,0],c:[4025128,5078318,3431458][Tt()*3|0]})}}function wd(i,t,e){let n=new Ce(t,i,2,8);n.translate(0,i/2,0);let s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)/i;s.setX(r,s.getX(r)*Math.sin(Math.PI*(.06+o*.92))),s.setZ(r,-e*o*o*i-Math.abs(s.getX(r))*.35)}return n.computeVertexNormals(),n}var pu=ye({color:16777215,roughness:.65,side:Se}),mu=[],Ad=[];function $o(i,t,e){pn([[i,0,t],[i+.06,e*.5,t],[i-.03,e,t]],.17,.12,ye({map:ls,color:10986893,roughness:.9}),re,24,12);for(let n=.35;n<e-.4;n+=.32){let s=le(new me(.155-n/e*.035,.014,6,20),as,i+.05*Math.sin(n/e*3),n,t);s.rotation.x=Math.PI/2}pn([[i-.03,e,t],[i-.03,e+.9,t]],.13,.08,ye({color:7311162,roughness:.5}),re,8,12);for(let n=0;n<11;n++){let s=n*2.4,r=2.1+Tt()*.6,o=.6+Tt()*.7,a=be(Math.cos(s),0,Math.sin(s)),l=c=>be(i-.03,e+.85,t).addScaledVector(a,r*c).add(be(0,o*Math.sin(c*2.2)-c*c*.9,0));pn([0,.33,.66,1].map(c=>l(c).toArray()),.035,.008,ye({color:5599788}),re,16,6);for(let c=2;c<30;c++)for(let h of[-1,1]){let d=c/30,u=be(-a.z*h,-.45,a.x*h).addScaledVector(a,.7).normalize(),f=new Ve().setFromUnitVectors(be(0,1,0),u),p=Math.sin(Math.PI*d)*.75+.3;mu.push({p:l(d),q:f,s:[p,p,p],c:[5208612,6130220,4483872][Tt()*3|0]})}}for(let n=0;n<26;n++)le(ki(.055),ye({color:9086266,roughness:.4}),i+Tt()*.4-.2,e-.05-Tt()*.4,t+Tt()*.4-.2)}for(let i of[-1,1])$o(i*11.3,7,6.2),$o(i*10.6,12,5.4),$o(i*11.6,17.5,6.8),$o(i*11,22.8,5.8),$o(i*11.5,27,6.4);function Ed(i,t){let e=ye({map:ls,color:11774096,roughness:.95}),n=(s,r,o,a,l)=>{let c=s.clone().addScaledVector(r,o),h=s.clone().lerp(c,.5).add(be(Tt()*.3-.15,Tt()*.15,Tt()*.3-.15));if(pn([s.toArray(),h.toArray(),c.toArray()],a,a*.68,e,re,10,8),l>0)for(let d=0;d<3;d++){let u=d*2.09+Tt();n(c,be(Math.cos(u)*.75,.6+Tt()*.4,Math.sin(u)*.75).normalize(),o*.74,a*.66,l-1)}else{for(let d=0;d<16;d++){let u=d*2.4,f=new Ve().setFromUnitVectors(be(0,1,0),be(Math.cos(u),.15+Tt()*.6,Math.sin(u)).normalize());mu.push({p:c.clone(),q:f,s:[1.9,1.05,1],c:[4155942,5406509,3562016][Tt()*3|0]})}for(let d=0;d<6;d++){let u=c.clone().add(be(Tt()*.3-.15,.2+Tt()*.12,Tt()*.3-.15));for(let f=0;f<5;f++)Ad.push({p:u,r:[-1.25,f*1.2566,0],c:16643812});le(ki(.022),ye({color:15910202,emissive:3811328}),u.x,u.y+.012,u.z)}}};n(be(i,0,t),be(.05,1,0).normalize(),1.2,.26,2)}Ed(-10,10);Ed(8.6,15);xv(9.6,9.5);var vv=()=>{gv(-9.2,13.5,Math.PI/2.4),pv(16.6),dv()};Ai(new Ce(.09,.06),pu,Td);var Cd=[];for(let i=0;i<75;i++){let t=i%3,e=t===0?-15-Tt()*14:t===1?15+Tt()*14:Tt()*46-23,n=t===2?-27-Tt()*14:Tt()*52-24,s=3+Tt()*4.5;if(!(t===1&&n<14)){pn([[e,0,n],[e+Tt()-.5,s*.6,n+Tt()-.5]],.16,.06,Ti,re,4,5);for(let r=0;r<(Ot?90:300);r++){let o=Tt()*6.28,a=Math.acos(Tt()*2-1),l=Math.cbrt(Tt())*(1.3+s*.18);Cd.push({p:be(e+Math.sin(a)*Math.cos(o)*l,s*.72+Math.cos(a)*l*.8,n+Math.sin(a)*Math.sin(o)*l),r:[Tt()*3,Tt()*3,Tt()*3],c:[3101216,4287016,5668911,2770972][Tt()*4|0]})}}}Ai(new Ce(.34,.16).scale(Ot?1.8:1,Ot?1.8:1,1),pu,Cd,!Ot);Ai(wd(.55,.11,.25),pu,mu);Ai(wd(.1,.065,-.25),ye({color:16777215,roughness:.5,side:Se,emissive:2762780}),Ad,!1);var gu;{let i=ze+3.2,t=7.5,e=[];for(let n=0;n<=64;n++){let s=n/64*Math.PI;e.push([Math.cos(s)*t,.2,i+Math.sin(s)*t])}pn(e,.22,.22,Xe,re,120),Wt(t*2+.4,.32,.4,Xe,0,.14,i);for(let n=0;n<=14;n++){let s=-t+n*t*2/14;Wt(.16,.7,.16,Xe,s,.55,i-.05),le(ki(.11),$n,s,.98,i-.05)}Wt(t*2,.1,.1,Xe,0,.72,i-.05),gu=ld({S:re,inst:Ai,V3:be,Z:i,Rr:t})}var Rd=wi(128,128,i=>{for(let t=0;t<26;t++){let e=34+Tt()*60,n=34+Tt()*60,s=14+Tt()*24,r=i.createRadialGradient(e,n,0,e,n,s);r.addColorStop(0,"rgba(255,255,255,.11)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}}),yv=Array.from({length:140},(i,t)=>{let e=new ri(new Yn({map:Rd,transparent:!0,depthWrite:!1,opacity:0,color:15131358}));return re.add(e),{s:e,a:t/140*6}}),Dr=Ot?{render:()=>Ge.render(re,Kn),setSize(){},setPixelRatio(){},addPass(){}}:new lc(Ge,new Je(1,1,{type:nn,samples:4}));Dr.setPixelRatio(Ge.getPixelRatio());Ot||(Dr.addPass(new cc(re,Kn)),Dr.addPass(new Sr(new xt(512,512),.18,.5,.96)),Dr.addPass(new hc));var lu={toancanh:[27,25,52,0,1.5,3,18],cong:[0,4.2,45,0,3.4,29,6.4],san:[0,8.8,24.6,0,1.4,4,9.5,1],luhuong:[3.6,3.2,16,-.2,1.7,10.7,2.2],tienduong:[0,3.2,11.5,0,2.4,-6,5.5],tdtrong:[0,2.45,4.1,0,1.6,-1,2.8,1.05],chiengtrong:[2.7,2.8,1.8,5.9,1.7,-1.5,1.7,1],trongchuong:[-2.7,2.8,1.8,-5.9,1.7,-1.5,1.7,1],trungduong:[0,3.5,-4.9,0,2.15,-9.2,2.2,1.2],haucung:[0,3.55,-14.7,0,3.25,-19.3,1.45,1.1],phan:[4.3,3.1,4.1,8.2,1.85,1.1,1.8,1],banda:[-3.6,3.2,20.2,-8,.6,16,2,1.1],maigo:[0,1.9,4.5,0,4.1,-.4,1.2,1],ho:[2.5,4.6,42.5,0,.2,35.2,4.2,1],le_tien:[0,3,3.2,0,1.3,.55,1.25,1.75],le_trung:[0,3.55,-5,0,1.85,-7.6,1.25,1.75],le_hau:[0,3.7,-16.2,0,2.15,-18.6,.85,1.75],thanlinh:[-5.6,2.9,3.9,-7.2,1.8,.1,1.2,1],thodia:[5.6,2.9,3.9,7.2,1.8,.1,1.2,1],anhhung:[-5.3,3.5,-6.6,-6.25,3.05,-9.4,.9,1],thanhtuong:[-6.13,3.99,-8.55,-6.25,3.86,-9.4,.21,1.4],bacho:[4.9,3.1,-6.95,6.25,2.55,-9.4,.9,1],chieumuc:[2.5,3.6,-15.2,4.6,2.7,-19.1,1.2,1],bacap:[31,11,-5,0,2.6,-8,13]},Is="cong",Sc=0,bc=0,Lr=!0,gd=be(0,0,0),Pr=be(0,0,0),Ir=be(0,0,0),Mc=be(0,0,0);function Mv(){let i=lu[Is];Mc.set(i[3],i[4],i[5]),Ir.set(i[0],i[1],i[2]).sub(Mc);let t=i[6]/(Math.tan(Kn.fov*Math.PI/360)*Kn.aspect),e=Ir.length();t>e&&Ir.multiplyScalar(Math.min(t,e*(i[7]||(Is==="san"||Is==="tienduong"||Is==="luhuong"?1.15:2.2)))/e),Ir.add(Mc),i[1]<6&&(Ir.y=i[1])}var Ls=null,cu=0,Gi=ad({C:Kn,box:ui});ui.addEventListener("pointerdown",i=>{Gi.on||(Ls=i.clientX,cu=i.clientY,ui.setPointerCapture(i.pointerId))});ui.addEventListener("pointermove",i=>{Ls!==null&&(Sc=Math.max(-1.2,Math.min(1.2,Sc+(i.clientX-Ls)*.005)),bc=Math.max(-.35,Math.min(.5,bc+(i.clientY-cu)*.004)),Ls=i.clientX,cu=i.clientY)});ui.addEventListener("pointerup",()=>Ls=null);ui.addEventListener("pointercancel",()=>Ls=null);function Pd(){let i=ui.clientWidth,t=ui.clientHeight;Ge.setSize(i,t,!1),Dr.setSize(i,t),Ge.domElement.style.width=i+"px",Ge.domElement.style.height=t+"px",Kn.aspect=i/t,Kn.fov=document.body.classList.contains("walk")?i<t?70:55:i<t?58:42,Kn.updateProjectionMatrix()}new ResizeObserver(Pd).observe(ui);Pd();var hi=null,rs=null,xd=performance.now();function Id(i){let t=Math.min(.05,(i-xd)/1e3);xd=i;let e=i/1e3;Mv();let n=Lr?1:1-Math.pow(.12,t);if(Lr=!1,gd.lerp(Ir,n),Pr.lerp(Mc,n),!Gi.on){let s=gd.clone().sub(Pr),r=s.length(),o=Math.atan2(s.x,s.z)-Sc,a=Math.max(.02,Math.min(1.4,Math.asin(s.y/r)+bc));Kn.position.set(Pr.x+r*Math.cos(a)*Math.sin(o),Pr.y+r*Math.sin(a),Pr.z+r*Math.cos(a)*Math.cos(o)),Kn.lookAt(Pr)}Gi.on&&Gi.tick(t);for(let s of yv){let r=(e*.7+s.a)%6,o=r/6,a=bd[0];s.s.position.set(a.x+Math.sin(r*1.6+s.a)*.25*o+o*o*.9,a.y+r*.55,a.z+Math.cos(r*1.3+s.a*2)*.2*o);let l=.12+o*1.1;s.s.scale.set(l,l*1.4,1),s.s.material.opacity=Math.min(1,o*8)*(1-o)*.28}gu.tick(t,e),rs&&rs.tick(e),hi&&hi.tick(t,e),Dr.render(),requestAnimationFrame(Id)}new FontFace("Tho","url("+Xf+")").load().then(i=>document.fonts.add(i)).catch(()=>{}).then(()=>{vv(),rs=nd({S:re,mesh:le,bx:Wt,cyl:Fr,lathe:Vi,ball:ki,tube:pn,rb:du,inst:Ai,wood:Ti,lacq:wc,gold:Ur,bronze:yc,M:ye,V3:be});let i=new Set(gu.meshes);Object.values(rs.dang).flatMap(e=>Object.values(e)).forEach(e=>{ru(e,new Set),e.traverse(n=>n.isMesh&&i.add(n))}),ru(re,i),Ge.shadowMap.needsUpdate=!0,hi=sd({S:re,C:Kn,R:Ge,box:ui,sun:hs,hemi:ev,skyMat:uu,smokeT:Rd,sunDir:hu}),window.NhaTho.ready=!0,requestAnimationFrame(Id)});window.NhaTho={view(i,t){lu[i]&&(Gi.on&&(Gi.set(!1),Lr=!0),Is=i,Sc=bc=0,t&&(Lr=!0),hi&&hi.stop(i))},mode(i){hi&&hi.mode(i),Ge.shadowMap.needsUpdate=!0},muc:$h,dang(i,t,e){let n=rs&&rs.dang[i];!n||!n[t]||(n[t].visible=e,Ge.shadowMap.needsUpdate=!0)},daDang(i){let t=rs&&rs.dang[i];return t?Object.keys(t).filter(e=>t[e].visible):[]},huong(i){return hi?hi.thap({tien:"huong1",trung:"huong2",hau:"huong3"}[i]):!1},cam(i,t){Gi.set(!1),Is="_",lu._=[...i,...t,.1,1],Lr=!0},get info(){Ge.info.autoReset=!1,Ge.info.reset(),Ge.render(re,Kn);let i={calls:Ge.info.render.calls,tris:Ge.info.render.triangles};return Ge.info.autoReset=!0,i},walk(i){Gi.set(i,Is),Ls=null,i||(Lr=!0),hi&&hi.stop(null)},get pos(){return Gi.pos},ready:!1};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
