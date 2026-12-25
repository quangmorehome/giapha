(()=>{var u0=0,ph=1,f0=2;var bs=1,d0=2,mr=3,Yn=0,un=1,ve=2,Fi=0,gr=1,Oi=2,mh=3,gh=4,p0=5;var Ts=100,m0=101,g0=102,_0=103,x0=104,v0=200,y0=201,M0=202,S0=203,_h=204,xh=205,b0=206,T0=207,w0=208,A0=209,E0=210,C0=211,R0=212,P0=213,I0=214,La=0,Na=1,Da=2,$s=3,Ua=4,Fa=5,Oa=6,Ba=7,vh=0,L0=1,N0=2,yi=0,Ao=1,Eo=2,Co=3,ws=4,Ro=5,Po=6,Io=7;var yh=300,Bi=301,ns=302,Lo=303,No=304,Ji=1e3,mi=1001,za=1002,He=1003,hl=1004;var Mh=1005;var wn=1006,D0=1007;var As=1008;var Ln=1009,Sh=1010,bh=1011,_r=1012,ul=1013,oi=1014,Cn=1015,nn=1016,fl=1017,dl=1018,Es=1020,Th=35902,wh=35899,Ah=1021,Eh=1022,ai=1023,_i=1026,Mi=1027,pl=1028,ml=1029,is=1030,gl=1031;var _l=1033,Do=33776,Uo=33777,Fo=33778,Oo=33779,xl=35840,vl=35841,yl=35842,Ml=35843,Sl=36196,bl=37492,Tl=37496,wl=37488,Al=37489,Bo=37490,El=37491,Cl=37808,Rl=37809,Pl=37810,Il=37811,Ll=37812,Nl=37813,Dl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,Gl=37820,Vl=37821,kl=36492,Hl=36494,Wl=36495,Xl=36283,ql=36284,zo=36285,Yl=36286;var Kr=2300,Ga=2301,Pa=2302,nh=2303,ih=2400,sh=2401,rh=2402;var U0=3200;var Zl=0,F0=1,li="",Be="srgb",$r="srgb-linear",Qr="linear",Te="srgb";var Ia=7680;var O0=519,B0=512,z0=513,G0=514,Ch=515,V0=516,k0=517,Rh=518,Ph=519,Ih=35044;var Lh="300 es",Wn=2e3,Qs=2001;function Id(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ld={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ld.Float16Array=Float16Array);function Nd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function H0(){let i=jr("canvas");return i.style.display="block",i}var Au={},js=null;function to(...i){let t="THREE."+i.shift();js?js("log",t,...i):console.log(t,...i)}function W0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function jt(...i){i=W0(i);let t="THREE."+i.shift();if(js)js("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=W0(i);let t="THREE."+i.shift();if(js)js("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xn(...i){let t=i.join(" ");t in Au||(Au[t]=!0,jt(...i))}function X0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var q0={[La]:La,[Da]:Oa,[Ua]:Ua,[$s]:Fa,[Na]:Na,[Oa]:Da,[Ba]:Ba,[Fa]:$s},xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,Va=180/Math.PI;function ss(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Dd(i,t){return(i%t+t)%t}function Rc(i,t,e){return(1-e)*i+e*t}function Jl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Y0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Z0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let b=Math.acos(m),E=Math.sin(b);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E,l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+p*a,d=d*g+x*a;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-a*f,t[e+2]=c*p+h*f+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pc.copy(this).projectOnVector(t),this.sub(Pc)}reflect(t){return this.sub(Pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new Y,Eu=new Ve,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],b=s[1],E=s[4],C=s[7],T=s[2],w=s[5],_=s[8];return r[0]=o*x+a*b+l*T,r[3]=o*m+a*E+l*w,r[6]=o*g+a*C+l*_,r[1]=c*x+h*b+d*T,r[4]=c*m+h*E+d*w,r[7]=c*g+h*C+d*_,r[2]=u*x+f*b+p*T,r[5]=u*m+f*E+p*w,r[8]=u*g+f*C+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(t,e)),this}rotate(t){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-t)),this}translate(t,e){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new ie,Cu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){let i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:t,whitePoint:n,transfer:Qr,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var de=Ud();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ls,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ls===void 0&&(Ls=jr("canvas")),Ls.width=t.width,Ls.height=t.height;let s=Ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fd=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lc(s[o].image)):r.push(Lc(s[o]))}else r=Lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Od=0,Nc=new Y,An=class i extends xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mi,s=mi,r=wn,o=As,a=ai,l=Ln,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ss(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ji:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ji:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=yh;An.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,C=(f+1)/2,T=(g+1)/2,w=(h+u)/4,_=(d+x)/4,A=(p+m)/4;return E>C&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=_/n):C>T?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=w/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=A/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Ha{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},eo=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends An{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),o=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bd,t,zd)}lookAt(t,e,n){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Xi.crossVectors(n,Nn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Xi.crossVectors(n,Nn)),Xi.normalize(),jo.crossVectors(Nn,Xi),s[0]=Xi.x,s[4]=jo.x,s[8]=Nn.x,s[1]=Xi.y,s[5]=jo.y,s[9]=Nn.y,s[2]=Xi.z,s[6]=jo.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],b=n[3],E=n[7],C=n[11],T=n[15],w=s[0],_=s[4],A=s[8],H=s[12],V=s[1],Q=s[5],nt=s[9],K=s[13],tt=s[2],ot=s[6],st=s[10],rt=s[14],ht=s[3],X=s[7],q=s[11],B=s[15];return r[0]=o*w+a*V+l*tt+c*ht,r[4]=o*_+a*Q+l*ot+c*X,r[8]=o*A+a*nt+l*st+c*q,r[12]=o*H+a*K+l*rt+c*B,r[1]=h*w+d*V+u*tt+f*ht,r[5]=h*_+d*Q+u*ot+f*X,r[9]=h*A+d*nt+u*st+f*q,r[13]=h*H+d*K+u*rt+f*B,r[2]=p*w+x*V+m*tt+g*ht,r[6]=p*_+x*Q+m*ot+g*X,r[10]=p*A+x*nt+m*st+g*q,r[14]=p*H+x*K+m*rt+g*B,r[3]=b*w+E*V+C*tt+T*ht,r[7]=b*_+E*Q+C*ot+T*X,r[11]=b*A+E*nt+C*st+T*q,r[15]=b*H+E*K+C*rt+T*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],b=l*f-c*u,E=a*f-c*d,C=a*u-l*d,T=o*f-c*h,w=o*u-l*h,_=o*d-a*h;return e*(x*b-m*E+g*C)-n*(p*b-m*T+g*w)+s*(p*E-x*T+g*_)-r*(p*C-x*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],b=e*a-n*o,E=e*l-s*o,C=e*c-r*o,T=n*l-s*a,w=n*c-r*a,_=s*c-r*l,A=h*x-d*p,H=h*m-u*p,V=h*g-f*p,Q=d*m-u*x,nt=d*g-f*x,K=u*g-f*m,tt=b*K-E*nt+C*Q+T*V-w*H+_*A;if(tt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ot=1/tt;return t[0]=(a*K-l*nt+c*Q)*ot,t[1]=(s*nt-n*K-r*Q)*ot,t[2]=(x*_-m*w+g*T)*ot,t[3]=(u*w-d*_-f*T)*ot,t[4]=(l*V-o*K-c*H)*ot,t[5]=(e*K-s*V+r*H)*ot,t[6]=(m*C-p*_-g*E)*ot,t[7]=(h*_-u*C+f*E)*ot,t[8]=(o*nt-a*V+c*A)*ot,t[9]=(n*V-e*nt-r*A)*ot,t[10]=(p*w-x*C+g*b)*ot,t[11]=(d*C-h*w-f*b)*ot,t[12]=(a*H-o*Q-l*A)*ot,t[13]=(e*Q-n*H+s*A)*ot,t[14]=(x*E-p*T-m*b)*ot,t[15]=(h*T-d*E+u*b)*ot,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,p=r*d,x=o*h,m=o*d,g=a*d,b=l*c,E=l*h,C=l*d,T=n.x,w=n.y,_=n.z;return s[0]=(1-(x+g))*T,s[1]=(f+C)*T,s[2]=(p-E)*T,s[3]=0,s[4]=(f-C)*w,s[5]=(1-(u+g))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(p+E)*_,s[9]=(m-b)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ns.set(s[0],s[1],s[2]).length(),a=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/a,d=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Wn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Wn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qs)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Wn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Wn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qs)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new Y,jn=new pe,Bd=new Y(0,0,0),zd=new Y(1,1,1),Xi=new Y,jo=new Y,Nn=new Y,Pu=new pe,Iu=new Ve,Un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gd=0,Lu=new Y,Ds=new Ve,Ei=new pe,ta=new Y,Br=new Y,Vd=new Y,kd=new Ve,Nu=new Y(1,0,0),Du=new Y(0,1,0),Uu=new Y(0,0,1),Fu={type:"added"},Hd={type:"removed"},Us={type:"childadded",child:null},Dc={type:"childremoved",child:null},Uc=!0,Fc=!0,cn=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new Un,n=new Ve,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new ie}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Uc,this.matrixWorldAutoUpdate=Fc,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(Nu,t)}rotateY(t){return this.rotateOnAxis(Du,t)}rotateZ(t){return this.rotateOnAxis(Uu,t)}translateOnAxis(t,e){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nu,t)}translateY(t){return this.translateOnAxis(Du,t)}translateZ(t){return this.translateOnAxis(Uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Br,ta,this.up):Ei.lookAt(ta,Br,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fu),Us.child=t,this.dispatchEvent(Us),Us.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fu),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc=t}};cn.DEFAULT_UP=new Y(0,1,0);var Kt=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wd={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},J0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},ms={h:0,s:0,l:0};function Oc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Dd(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Oc(o,r,t+1/3),this.g=Oc(o,r,t),this.b=Oc(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=J0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return de.workingToColorSpace(_n.copy(this),t),Math.round(he(_n.r*255,0,255))*65536+Math.round(he(_n.g*255,0,255))*256+Math.round(he(_n.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(_n.copy(this),e);let n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=Be){de.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,s=_n.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(ms),ti.s===0&&(ti.h=ms.h),ms.s===0&&(ms.h=ti.h);let n=Rc(ti.h,ms.h,e),s=Rc(ti.s,ms.s,e),r=Rc(ti.l,ms.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new Zt;Zt.NAMES=J0;var no=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ir=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new Y,Ci=new Y,Bc=new Y,Ri=new Y,Fs=new Y,Os=new Y,Ou=new Y,zc=new Y,Gc=new Y,Vc=new Y,kc=new Pe,Hc=new Pe,Wc=new Pe,sr=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Ci.subVectors(n,e),Bc.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Ci),l=ei.dot(Bc),c=Ci.dot(Ci),h=Ci.dot(Bc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return kc.setScalar(0),Hc.setScalar(0),Wc.setScalar(0),kc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,n),Wc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(kc,r.x),o.addScaledVector(Hc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Ci.subVectors(t,e),ei.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ei.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Fs.subVectors(s,n),Os.subVectors(r,n),zc.subVectors(t,n);let l=Fs.dot(zc),c=Os.dot(zc);if(l<=0&&c<=0)return e.copy(n);Gc.subVectors(t,s);let h=Fs.dot(Gc),d=Os.dot(Gc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Fs,o);Vc.subVectors(t,r);let f=Fs.dot(Vc),p=Os.dot(Vc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Os,a);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Ou.subVectors(r,s),a=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Ou,a);let g=1/(m+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(Fs,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(t.matrixWorld),this.union(ea)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zr),na.subVectors(this.max,zr),Bs.subVectors(t.a,zr),zs.subVectors(t.b,zr),Gs.subVectors(t.c,zr),!Xc(Xd,Bs,zs,Gs,na)))return!1;qi.subVectors(zs,Bs),Yi.subVectors(Gs,zs),gs.subVectors(Bs,Gs);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-gs.z,gs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,gs.z,0,-gs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-gs.y,gs.x,0];return Xc(e,Bs,zs,Gs,na)?(ia.crossVectors(qi,Yi),e=[ia.x,ia.y,ia.z],Xc(e,Bs,zs,Gs,na)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ni=new Y,ea=new vi,Bs=new Y,zs=new Y,Gs=new Y,qi=new Y,Yi=new Y,gs=new Y,zr=new Y,na=new Y,ia=new Y,_s=new Y,Xd=[1,0,0,0,1,0,0,0,1];function Xc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $e=new Y,sa=new _t,qd=0,vn=class extends xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ih,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?Kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Y0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Z0(t,this.array)}};var rr=class extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var or=class extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yd=new vi,Gr=new Y,qc=new Y,Ki=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);let e=Gr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(qc)),this.expandByPoint(Gr.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zd=0,Hn=new pe,Yc=new cn,Vs=new Y,Dn=new vi,Vr=new vi,di=new Y,ra=new Y,oa=new Y,xe=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Id(t)?or:rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,Dn.min),oa.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(oa)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(ra.addVectors(Dn.min,Vr.min),oa.addVectors(Dn.max,Vr.max),Dn.expandByPoint(ra),Dn.expandByPoint(oa)):(Dn.expandByPoint(Vr.min),Dn.expandByPoint(Vr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)di.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(t,c),di.add(Vs)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)a[H]=new Y,l[H]=new Y;let h=new Y,d=new Y,u=new Y,f=new _t,p=new _t,x=new _t,m=new Y,g=new Y;function b(H,V,Q){c[H]=c[V]=c[Q]=1,h.fromBufferAttribute(n,H),d.fromBufferAttribute(n,V),u.fromBufferAttribute(n,Q),f.fromBufferAttribute(r,H),p.fromBufferAttribute(r,V),x.fromBufferAttribute(r,Q),d.sub(h),u.sub(h),p.sub(f),x.sub(f);let nt=1/(p.x*x.y-x.x*p.y);isFinite(nt)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(nt),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(nt),a[H].add(m),a[V].add(m),a[Q].add(m),l[H].add(g),l[V].add(g),l[Q].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let H=0,V=E.length;H<V;++H){let Q=E[H],nt=Q.start,K=Q.count;for(let tt=nt,ot=Math.min(t.count,nt+K);tt<ot;tt+=3)b(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}let C=new Y,T=new Y,w=new Y,_=new Y;function A(H){w.fromBufferAttribute(s,H),_.copy(w);let V=a[H];C.copy(V),C.sub(w.multiplyScalar(w.dot(V))).normalize(),C.lengthSq()===0&&(Math.abs(_.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(_,C).normalize()),T.crossVectors(_,V);let nt=T.dot(l[H])<0?-1:1;o.setXYZW(H,C.x,C.y,C.z,nt)}for(let H=0,V=n.count;H<V;++H)c[H]&&A(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,d=new Y;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new vn(u,h,d)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},io=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ih,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new Y,ar=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Kl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){to("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){to("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Y0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Z0(t,this.data.array)}},Zc=new Y,Jd=new Y,Kd=new ie,ii=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zc.subVectors(n,e).cross(Jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kd.getNormalMatrix(t),s=this.coplanarPoint(Zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$d=0,Ni=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=gr,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=xh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=O0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qn=class extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,kr=new Y,Hs=new Y,Ws=new Y,Xs=new _t,Hr=new _t,K0=new pe,aa=new Y,Wr=new Y,la=new Y,zu=new _t,Jc=new _t,Gu=new _t,si=class extends cn{constructor(t=new qn){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new io(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new ar(n,3,0,!1)),ks.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),K0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ca(aa.set(-.5,-.5,0),Ws,o,Hs,s,r),ca(Wr.set(.5,-.5,0),Ws,o,Hs,s,r),ca(la.set(.5,.5,0),Ws,o,Hs,s,r),zu.set(0,0),Jc.set(1,0),Gu.set(1,1);let a=t.ray.intersectTriangle(aa,Wr,la,!1,kr);if(a===null&&(ca(Wr.set(-.5,.5,0),Ws,o,Hs,s,r),Jc.set(0,1),a=t.ray.intersectTriangle(aa,la,Wr,!1,kr),a===null))return;let l=t.ray.origin.distanceTo(kr);l<t.near||l>t.far||e.push({distance:l,point:kr.clone(),uv:sr.getInterpolation(kr,aa,Wr,la,zu,Jc,Gu,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ca(i,t,e,n,s,r){Xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Hr.x=r*Xs.x-s*Xs.y,Hr.y=s*Xs.x+r*Xs.y):Hr.copy(Xs),i.copy(t),i.x+=Hr.x,i.y+=Hr.y,i.applyMatrix4(K0)}var Ii=new Y,Kc=new Y,ha=new Y,ua=new Y,so=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kc.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ha),a=ua.dot(this.direction),l=-ua.dot(ha),c=ua.lengthSq(),h=Math.abs(1-o*o),d,u,f,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Kc).addScaledVector(ha,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,b=n.y-o.y,E=n.z-o.z,C=Math.abs(l),T=Math.abs(c),w=Math.abs(h),_,A,H,V,Q,nt,K,tt,ot,st,rt,ht;if(C>=T&&C>=w?(H=l,nt=d,ot=p,ht=g,l>=0?(_=c,A=h,V=u,Q=f,K=x,tt=m,st=b,rt=E):(_=h,A=c,V=f,Q=u,K=m,tt=x,st=E,rt=b)):T>=w?(H=c,nt=u,ot=x,ht=b,c>=0?(_=h,A=l,V=f,Q=d,K=m,tt=p,st=E,rt=g):(_=l,A=h,V=d,Q=f,K=p,tt=m,st=g,rt=E)):(H=h,nt=f,ot=m,ht=E,h>=0?(_=l,A=c,V=d,Q=u,K=p,tt=x,st=g,rt=b):(_=c,A=l,V=u,Q=d,K=x,tt=p,st=b,rt=g)),H===0)return null;let X=_/H,q=A/H,B=1/H,k=V-X*nt,J=Q-q*nt,O=K-X*ot,G=tt-q*ot,v=st-X*ht,I=rt-q*ht,P=v*G-I*O,U=k*I-J*v,N=O*J-G*k;if(s){if(P<0||U<0||N<0)return null}else if((P<0||U<0||N<0)&&(P>0||U>0||N>0))return null;let L=P+U+N;if(L===0)return null;let y=B*(P*nt+U*ot+N*ht);return(L>0?y<0:y>0)?null:this.at(y/L,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vu=new pe,xs=new so,fa=new Ki,ku=new Y,da=new Y,pa=new Y,ma=new Y,Hu=new Y,Wu=new Y,Xu=new Y,ga=new _t,_a=new _t,xa=new _t,$c=new Pe,va=new Pe,qu=new Y,ya=new Y,se=class extends cn{constructor(t=new xe,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){va.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&($c.fromBufferAttribute(o[c],e),a?va.addScaledVector($c,d):va.addScaledVector($c.sub(n),d))}n.add(va)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(fa.containsPoint(xs.origin)===!1&&(xs.intersectSphere(fa,ku)===null||xs.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(Vu.copy(r).invert(),xs.copy(t.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],b=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let C=b,T=E;C<T;C+=3){let w=a.getX(C),_=a.getX(C+1),A=a.getX(C+2);s=Ma(this,g,t,n,c,h,d,w,_,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let b=a.getX(m),E=a.getX(m+1),C=a.getX(m+2);s=Ma(this,o,t,n,c,h,d,b,E,C),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o[m.materialIndex],b=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let C=b,T=E;C<T;C+=3){let w=C,_=C+1,A=C+2;s=Ma(this,g,t,n,c,h,d,w,_,A),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let b=m,E=m+1,C=m+2;s=Ma(this,o,t,n,c,h,d,b,E,C),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qd(i,t,e,n,s,r,o,a){let l;if(t.side===un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Yn,a),l===null)return null;ya.copy(a),ya.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:i}}function Ma(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,da),i.getVertexAttribute("position",l,pa),i.getVertexAttribute("position",c,ma);let h=Qd(i,t,e,n,da,pa,ma,qu);if(h){let d=new Y;sr.getBarycoord(qu,da,pa,ma,d),s&&(i.getVertexAttribute("uv",a,ga),i.getVertexAttribute("uv",l,_a),i.getVertexAttribute("uv",c,xa),h.uv=new _t().addScaledVector(ga,d.x).addScaledVector(_a,d.y).addScaledVector(xa,d.z)),r&&(i.getVertexAttribute("uv1",a,ga),i.getVertexAttribute("uv1",l,_a),i.getVertexAttribute("uv1",c,xa),h.uv1=new _t().addScaledVector(ga,d.x).addScaledVector(_a,d.y).addScaledVector(xa,d.z)),o&&(i.getVertexAttribute("normal",a,Hu),i.getVertexAttribute("normal",l,Wu),i.getVertexAttribute("normal",c,Xu),h.normal=new Y().addScaledVector(Hu,d.x).addScaledVector(Wu,d.y).addScaledVector(Xu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Y,materialIndex:0};sr.getNormal(da,pa,ma,u.normal),h.face=u,h.barycoord=d}return h}var ro=class extends An{constructor(t=null,e=1,n=1,s,r,o,a,l,c=He,h=He,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends vn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new pe,Yu=new pe,Sa=[],Zu=new vi,jd=new pe,Xr=new se,qr=new Ki,oo=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Zu.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(Zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),qr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),Yu.multiplyMatrices(n,qs),Xr.matrixWorld=Yu,Xr.raycast(t,Sa);for(let o=0,a=Sa.length;o<a;o++){let l=Sa[o];l.instanceId=r,l.object=this,e.push(l)}Sa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(s*this.count),s,this.count,pl,Cn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vs=new Ki,tp=new _t(.5,.5),ba=new Y,$i=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],b=r[12],E=r[13],C=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,g-p,T-b).normalize(),s[1].setComponents(c+o,f+h,g+p,T+b).normalize(),s[2].setComponents(c+a,f+d,g+x,T+E).normalize(),s[3].setComponents(c-a,f-d,g-x,T-E).normalize(),n)s[4].setComponents(l,u,m,C).normalize(),s[5].setComponents(c-l,f-u,g-m,T-C).normalize();else if(s[4].setComponents(c-l,f-u,g-m,T-C).normalize(),e===Wn)s[5].setComponents(c+l,f+u,g+m,T+C).normalize();else if(e===Qs)s[5].setComponents(l,u,m,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=tp.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ju=new pe,Xa=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $i),n[s].setFromProjectionMatrix(Ju,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $i),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ao=class extends An{constructor(t=[],e=Bi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hn=class extends An{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends An{constructor(t,e,n=oi,s,r,o,a=He,l=He,c,h=_i,d=1){if(h!==_i&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends Di{constructor(t,e=oi,n=Bi,s,r,o=He,a=He,l,c=_i){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},co=class extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qe=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function p(x,m,g,b,E,C,T,w,_,A,H){let V=C/_,Q=T/A,nt=C/2,K=T/2,tt=w/2,ot=_+1,st=A+1,rt=0,ht=0,X=new Y;for(let q=0;q<st;q++){let B=q*Q-K;for(let k=0;k<ot;k++){let J=k*V-nt;X[x]=J*b,X[m]=B*E,X[g]=tt,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=w>0?1:-1,h.push(X.x,X.y,X.z),d.push(k/_),d.push(1-q/A),rt+=1}}for(let q=0;q<A;q++)for(let B=0;B<_;B++){let k=u+B+ot*q,J=u+B+ot*(q+1),O=u+(B+1)+ot*(q+1),G=u+(B+1)+ot*q;l.push(k,J,G),l.push(J,O,G),ht+=6}a.addGroup(f,ht,H),f+=ht,u+=rt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var In=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Y,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=n/2,g=0;b(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2));function b(){let C=new Y,T=new Y,w=0,_=(e-t)/n;for(let A=0;A<=r;A++){let H=[],V=A/r,Q=V*(e-t)+t;for(let nt=0;nt<=s;nt++){let K=nt/s,tt=K*l+a,ot=Math.sin(tt),st=Math.cos(tt);T.x=Q*ot,T.y=-V*n+m,T.z=Q*st,d.push(T.x,T.y,T.z),C.set(ot,_,st).normalize(),u.push(C.x,C.y,C.z),f.push(K,1-V),H.push(p++)}x.push(H)}for(let A=0;A<s;A++)for(let H=0;H<r;H++){let V=x[H][A],Q=x[H+1][A],nt=x[H+1][A+1],K=x[H][A+1];(t>0||H!==0)&&(h.push(V,Q,K),w+=3),(e>0||H!==r-1)&&(h.push(Q,nt,K),w+=3)}c.addGroup(g,w,0),g+=w}function E(C){let T=p,w=new _t,_=new Y,A=0,H=C===!0?t:e,V=C===!0?1:-1;for(let nt=1;nt<=s;nt++)d.push(0,m*V,0),u.push(0,V,0),f.push(.5,.5),p++;let Q=p;for(let nt=0;nt<=s;nt++){let tt=nt/s*l+a,ot=Math.cos(tt),st=Math.sin(tt);_.x=H*st,_.y=m*V,_.z=H*ot,d.push(_.x,_.y,_.z),u.push(0,V,0),w.x=ot*.5+.5,w.y=st*.5*V+.5,f.push(w.x,w.y),p++}for(let nt=0;nt<s;nt++){let K=T+nt,tt=Q+nt;C===!0?h.push(tt,tt+1,K):h.push(tt+1,tt,K),A+=3}c.addGroup(g,A,C===!0?1:2),g+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},We=class i extends Ne{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new Y);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Y,s=[],r=[],o=[],a=new Y,l=new pe;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new Y)}r[0]=new Y,o[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(he(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(he(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},cr=class extends On{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qa=class extends cr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ku=new Y,$u=new Y,Qc=new Nh,jc=new Nh,th=new Nh,De=class extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Y){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:($u.subVectors(s[0],s[1]).add(s[0]),c=$u);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ku.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ku),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Qc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),jc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),th.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),jc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),th.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Qc.calc(l),jc.calc(l),th.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Y().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ep(i,t){let e=1-i;return e*e*t}function np(i,t){return 2*(1-i)*i*t}function ip(i,t){return i*i*t}function Zr(i,t,e,n){return ep(i,t)+np(i,e)+ip(i,n)}function sp(i,t){let e=1-i;return e*e*e*t}function rp(i,t){let e=1-i;return 3*e*e*i*t}function op(i,t){return 3*(1-i)*i*i*t}function ap(i,t){return i*i*i*t}function Jr(i,t,e,n,s){return sp(i,t)+rp(i,e)+op(i,n)+ap(i,s)}var ho=class extends On{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends On{constructor(t=new Y,e=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends On{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends On{constructor(t=new Y,e=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Y){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Y){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends On{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qi=class extends On{constructor(t=new Y,e=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Y){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Zr(t,s.x,r.x,o.x),Zr(t,s.y,r.y,o.y),Zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Qu(a,l.x,c.x,h.x,d.x),Qu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},Ja=Object.freeze({__proto__:null,ArcCurve:qa,CatmullRomCurve3:De,CubicBezierCurve:ho,CubicBezierCurve3:Ya,EllipseCurve:cr,LineCurve:uo,LineCurve3:Za,QuadraticBezierCurve:fo,QuadraticBezierCurve3:Qi,SplineCurve:po}),Ka=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ja[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ja[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},mo=class extends Ka{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new uo(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fo(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ho(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new po(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new cr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},En=class extends mo{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new mo().fromJSON(s))}return this}};function lp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=$0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=dp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return go(r,o,e,a,l,c,0),o}function $0(i,t,e,n,s){let r;if(s===Tp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ju(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ju(o/n|0,i[o],i[o+1],r);return r&&hr(r,r.next)&&(xo(r),r=r.next),r}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(hr(e,e.next)||ke(e.prev,e,e.next)===0)){if(xo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function go(i,t,e,n,s,r,o){if(!i)return;!o&&r&&xp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?hp(i,n,s,r):cp(i)){t.push(l.i,i.i,c.i),xo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=up(ys(i),t),go(i,t,e,n,s,r,2)):o===2&&fp(i,t,e,n,s,r):go(ys(i),t,e,n,s,r,1);break}}}function cp(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Yr(s,a,r,l,o,c,p.x,p.y)&&ke(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function hp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),p=Math.min(h,d,u),x=Math.max(a,l,c),m=Math.max(h,d,u),g=oh(f,p,t,e,n),b=oh(x,m,t,e,n),E=i.prevZ,C=i.nextZ;for(;E&&E.z>=g&&C&&C.z<=b;){if(E.x>=f&&E.x<=x&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Yr(a,h,l,d,c,u,E.x,E.y)&&ke(E.prev,E,E.next)>=0||(E=E.prevZ,C.x>=f&&C.x<=x&&C.y>=p&&C.y<=m&&C!==s&&C!==o&&Yr(a,h,l,d,c,u,C.x,C.y)&&ke(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;E&&E.z>=g;){if(E.x>=f&&E.x<=x&&E.y>=p&&E.y<=m&&E!==s&&E!==o&&Yr(a,h,l,d,c,u,E.x,E.y)&&ke(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;C&&C.z<=b;){if(C.x>=f&&C.x<=x&&C.y>=p&&C.y<=m&&C!==s&&C!==o&&Yr(a,h,l,d,c,u,C.x,C.y)&&ke(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function up(i,t){let e=i;do{let n=e.prev,s=e.next.next;!hr(n,s)&&j0(n,e,e.next,s)&&_o(n,s)&&_o(s,n)&&(t.push(n.i,e.i,s.i),xo(e),xo(e.next),e=i=s),e=e.next}while(e!==i);return ys(e)}function fp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mp(o,a)){let l=tf(o,a);o=ys(o,o.next),l=ys(l,l.next),go(o,t,e,n,s,r,0),go(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function dp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=$0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(yp(c))}s.sort(pp);for(let r=0;r<s.length;r++)e=mp(s[r],e);return e}function pp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function mp(i,t){let e=gp(i,t);if(!e)return t;let n=tf(e,i);return ys(n,n.next),ys(e,e.next)}function gp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(hr(i,e))return e;do{if(hr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Q0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);_o(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&_p(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function _p(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function xp(i,t,e,n){let s=i;do s.z===0&&(s.z=oh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vp(s)}function vp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function oh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function yp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Q0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Yr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Q0(i,t,e,n,s,r,o,a)}function Mp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sp(i,t)&&(_o(i,t)&&_o(t,i)&&bp(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||hr(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function hr(i,t){return i.x===t.x&&i.y===t.y}function j0(i,t,e,n){let s=wa(ke(i,t,e)),r=wa(ke(i,t,n)),o=wa(ke(e,n,i)),a=wa(ke(e,n,t));return!!(s!==r&&o!==a||s===0&&Ta(i,e,t)||r===0&&Ta(i,n,t)||o===0&&Ta(e,i,n)||a===0&&Ta(e,t,n))}function Ta(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wa(i){return i>0?1:i<0?-1:0}function Sp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&j0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _o(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function bp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function tf(i,t){let e=ah(i.i,i.x,i.y),n=ah(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ju(i,t,e,n){let s=ah(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ah(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var lh=class{static triangulate(t,e,n=2){return lp(t,e,n)}},gi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];t0(t),e0(n,t);let o=t.length;e.forEach(t0);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,e0(n,e[l]);let a=lh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function t0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function e0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ri=class i extends xe{constructor(t=new En([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:wp,E,C=!1,T,w,_,A;if(g){E=g.getSpacedPoints(h),C=!0,u=!1;let M=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,M),w=new Y,_=new Y,A=new Y}u||(m=0,f=0,p=0,x=0);let H=a.extractPoints(c),V=H.shape,Q=H.holes;!gi.isClockWise(V)&&(V=V.reverse());for(let M=0,S=Q.length;M<S;M++){let z=Q[M];gi.isClockWise(z)&&(Q[M]=z.reverse())}function K(M){let z=10000000000000001e-36,$=M[0];for(let Z=1;Z<=M.length;Z++){let at=Z%M.length,ft=M[at],yt=ft.x-$.x,vt=ft.y-$.y,kt=yt*yt+vt*vt,et=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs($.x),Math.abs($.y)),Ie=z*et*et;if(kt<=Ie){M.splice(at,1),Z--;continue}$=ft}}K(V),Q.forEach(K);let tt=Q.length,ot=V;for(let M=0;M<tt;M++){let S=Q[M];V=V.concat(S)}function st(M,S,z){return S||Jt("ExtrudeGeometry: vec does not exist"),M.clone().addScaledVector(S,z)}let rt=V.length;function ht(M,S,z){let $,Z,at,ft=M.x-S.x,yt=M.y-S.y,vt=z.x-M.x,kt=z.y-M.y,et=ft*ft+yt*yt,Ie=ft*kt-yt*vt;if(Math.abs(Ie)>Number.EPSILON){let oe=Math.sqrt(et),Me=Math.sqrt(vt*vt+kt*kt),At=S.x-yt/oe,Ye=S.y+ft/oe,$t=z.x-kt/Me,ne=z.y+vt/Me,W=(($t-At)*kt-(ne-Ye)*vt)/(ft*kt-yt*vt);$=At+ft*W-M.x,Z=Ye+yt*W-M.y;let D=$*$+Z*Z;if(D<=2)return new _t($,Z);at=Math.sqrt(D/2)}else{let oe=!1;ft>Number.EPSILON?vt>Number.EPSILON&&(oe=!0):ft<-Number.EPSILON?vt<-Number.EPSILON&&(oe=!0):Math.sign(yt)===Math.sign(kt)&&(oe=!0),oe?($=-yt,Z=ft,at=Math.sqrt(et)):($=ft,Z=yt,at=Math.sqrt(et/2))}return new _t($/at,Z/at)}let X=[];for(let M=0,S=ot.length,z=S-1,$=M+1;M<S;M++,z++,$++)z===S&&(z=0),$===S&&($=0),X[M]=ht(ot[M],ot[z],ot[$]);let q=[],B,k=X.concat();for(let M=0,S=tt;M<S;M++){let z=Q[M];B=[];for(let $=0,Z=z.length,at=Z-1,ft=$+1;$<Z;$++,at++,ft++)at===Z&&(at=0),ft===Z&&(ft=0),B[$]=ht(z[$],z[at],z[ft]);q.push(B),k=k.concat(B)}let J;if(m===0)J=gi.triangulateShape(ot,Q);else{let M=[],S=[];for(let z=0;z<m;z++){let $=z/m,Z=f*Math.cos($*Math.PI/2),at=p*Math.sin($*Math.PI/2)+x;for(let ft=0,yt=ot.length;ft<yt;ft++){let vt=st(ot[ft],X[ft],at);U(vt.x,vt.y,-Z),$===0&&M.push(vt)}for(let ft=0,yt=tt;ft<yt;ft++){let vt=Q[ft];B=q[ft];let kt=[];for(let et=0,Ie=vt.length;et<Ie;et++){let oe=st(vt[et],B[et],at);U(oe.x,oe.y,-Z),$===0&&kt.push(oe)}$===0&&S.push(kt)}}J=gi.triangulateShape(M,S)}let O=J.length,G=p+x;for(let M=0;M<rt;M++){let S=u?st(V[M],k[M],G):V[M];C?(_.copy(T.normals[0]).multiplyScalar(S.x),w.copy(T.binormals[0]).multiplyScalar(S.y),A.copy(E[0]).add(_).add(w),U(A.x,A.y,A.z)):U(S.x,S.y,0)}for(let M=1;M<=h;M++)for(let S=0;S<rt;S++){let z=u?st(V[S],k[S],G):V[S];C?(_.copy(T.normals[M]).multiplyScalar(z.x),w.copy(T.binormals[M]).multiplyScalar(z.y),A.copy(E[M]).add(_).add(w),U(A.x,A.y,A.z)):U(z.x,z.y,d/h*M)}for(let M=m-1;M>=0;M--){let S=M/m,z=f*Math.cos(S*Math.PI/2),$=p*Math.sin(S*Math.PI/2)+x;for(let Z=0,at=ot.length;Z<at;Z++){let ft=st(ot[Z],X[Z],$);U(ft.x,ft.y,d+z)}for(let Z=0,at=Q.length;Z<at;Z++){let ft=Q[Z];B=q[Z];for(let yt=0,vt=ft.length;yt<vt;yt++){let kt=st(ft[yt],B[yt],$);C?U(kt.x,kt.y+E[h-1].y,E[h-1].x+z):U(kt.x,kt.y,d+z)}}}v(),I();function v(){let M=s.length/3;if(u){let S=0,z=rt*S;for(let $=0;$<O;$++){let Z=J[$];N(Z[2]+z,Z[1]+z,Z[0]+z)}S=h+m*2,z=rt*S;for(let $=0;$<O;$++){let Z=J[$];N(Z[0]+z,Z[1]+z,Z[2]+z)}}else{for(let S=0;S<O;S++){let z=J[S];N(z[2],z[1],z[0])}for(let S=0;S<O;S++){let z=J[S];N(z[0]+rt*h,z[1]+rt*h,z[2]+rt*h)}}n.addGroup(M,s.length/3-M,0)}function I(){let M=s.length/3,S=0;P(ot,S),S+=ot.length;for(let z=0,$=Q.length;z<$;z++){let Z=Q[z];P(Z,S),S+=Z.length}n.addGroup(M,s.length/3-M,1)}function P(M,S){let z=M.length;for(;--z>=0;){let $=z,Z=z-1;Z<0&&(Z=M.length-1);for(let at=0,ft=h+m*2;at<ft;at++){let yt=rt*at,vt=rt*(at+1),kt=S+$+yt,et=S+Z+yt,Ie=S+Z+vt,oe=S+$+vt;L(kt,et,Ie,oe)}}}function U(M,S,z){l.push(M),l.push(S),l.push(z)}function N(M,S,z){y(M),y(S),y(z);let $=s.length/3,Z=b.generateTopUV(n,s,$-3,$-2,$-1);R(Z[0]),R(Z[1]),R(Z[2])}function L(M,S,z,$){y(M),y(S),y($),y(S),y(z),y($);let Z=s.length/3,at=b.generateSideWallUV(n,s,Z-6,Z-3,Z-2,Z-1);R(at[0]),R(at[1]),R(at[3]),R(at[1]),R(at[2]),R(at[3])}function y(M){s.push(l[M*3+0]),s.push(l[M*3+1]),s.push(l[M*3+2])}function R(M){r.push(M.x),r.push(M.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ap(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ja[s.type]().fromJSON(s)),new i(n,t.options)}},wp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-d),new _t(u,1-p),new _t(x,1-g)]:[new _t(a,1-l),new _t(h,1-d),new _t(f,1-p),new _t(m,1-g)]}};function Ap(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Bn=class i extends xe{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=he(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new Y,u=new _t,f=new Y,p=new Y,x=new Y,m=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let b=0;b<=e;b++){let E=n+b*h*s,C=Math.sin(E),T=Math.cos(E);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*C,d.y=t[w].y,d.z=t[w].x*T,o.push(d.x,d.y,d.z),u.x=b/e,u.y=w/(t.length-1),a.push(u.x,u.y);let _=l[3*w+0]*C,A=l[3*w+1],H=l[3*w+0]*T;c.push(_,A,H)}}for(let b=0;b<e;b++)for(let E=0;E<t.length-1;E++){let C=E+b*t.length,T=C,w=C+t.length,_=C+t.length+1,A=C+1;r.push(T,w,A),r.push(_,A,w)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ce=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let b=g*u-o;for(let E=0;E<c;E++){let C=E*d-r;p.push(C,-b,0),x.push(0,0,1),m.push(E/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let E=b+c*g,C=b+c*(g+1),T=b+1+c*(g+1),w=b+1+c*g;f.push(E,C,w),f.push(C,T,w)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ur=class i extends xe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new Y,p=new _t;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let b=g+m,E=b,C=b+n+1,T=b+n+2,w=b+1;a.push(E,C,w),a.push(C,T,w)}}this.setIndex(a),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ms=class i extends xe{constructor(t=new En([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(o,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;gi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let b=p[m];gi.isClockWise(b)===!0&&(p[m]=b.reverse())}let x=gi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let b=p[m];f=f.concat(b)}for(let m=0,g=f.length;m<g;m++){let b=f[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,g=x.length;m<g;m++){let b=x[m],E=b[0]+d,C=b[1]+d,T=b[2]+d;n.push(E,C,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ep(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ep(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var te=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new Y,u=new Y,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let b=[],E=g/n,C=o+E*a,T=t*Math.cos(C),w=Math.sqrt(t*t-T*T),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let H=A/e,V=s+H*r;d.x=-w*Math.cos(V),d.y=T,d.z=w*Math.sin(V),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(H+_,1-E),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let E=h[g][b+1],C=h[g][b],T=h[g+1][b],w=h[g+1][b+1];(g!==0||o>0)&&f.push(E,C,w),(g!==n-1||l<Math.PI)&&f.push(C,T,w)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var me=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new Y,f=new Y,p=new Y;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let b=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(b),f.y=(t+e*Math.cos(m))*Math.sin(b),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,b=(s+1)*(x-1)+m-1,E=(s+1)*(x-1)+m,C=(s+1)*x+m;l.push(g,b,C),l.push(b,E,C)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Xe=class i extends xe{constructor(t=new Qi(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Y,l=new Y,c=new _t,h=new Y,d=[],u=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2));function x(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),b(),g()}function m(E){h=t.getPointAt(E/e,h);let C=o.normals[E],T=o.binormals[E];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,A=Math.sin(_),H=-Math.cos(_);l.x=H*C.x+A*T.x,l.y=H*C.y+A*T.y,l.z=H*C.z+A*T.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let E=1;E<=e;E++)for(let C=1;C<=s;C++){let T=(s+1)*(E-1)+(C-1),w=(s+1)*E+(C-1),_=(s+1)*E+C,A=(s+1)*(E-1)+C;p.push(T,w,A),p.push(w,_,A)}}function b(){for(let E=0;E<=e;E++)for(let C=0;C<=s;C++)c.x=E/e,c.y=C/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ja[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(n0(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(n0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function n0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var zi={clone:Cs,merge:yn},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fr=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ue=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zl,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tn=class extends Ue{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var $a=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ja=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=t,a=2*e-n;break;case rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=t,l=2*n-e;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,b=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,E=(-1-f)*m+(1.5+f)*x+.5*p,C=f*m-f*x;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+b*o[c+T]+E*o[l+T]+C*o[d+T];return r}},tl=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},el=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let u=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*u+p*2,b=d[g],E=d[g+1],C=t*u+p*2,T=h[C],w=h[C+1],_=Lp(n,e,b,T,s);r[p]=ef(_,x,E,w,m)}return r}};function ef(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ip(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Lp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=ef(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ip(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Aa(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case Ga:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break;case nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Aa(this.settings)&&(i0(this.settings.inTangents,t),i0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Aa(this.settings)&&(s0(this.settings.inTangents,t),s0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Nd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function i0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function s0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ga;var ts=class extends zn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Kr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="color";var sl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="number";var rl=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ve.slerpFlat(r,0,o,c-a,o,c,l);return r}},vo=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends zn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Kr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="vector";var al=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nf=new al,ll=class{constructor(t){this.manager=t!==void 0?t:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},yo=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eh=new pe,r0=new Y,o0=new Y,Mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;r0.setFromMatrixPosition(t.matrixWorld),e.position.copy(r0),o0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(o0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ea=new Y,Ca=new Ve,pi=new Y,So=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ea,Ca,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ca,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ea,Ca,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ca,pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new Y,a0=new _t,l0=new _t,xn=class extends So{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,a0,l0),e.subVectors(l0,a0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ch=class extends Mo{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},Ui=class extends dr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ss=class extends So{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hh=class extends Mo{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bo=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new hh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zs=-90,Js=1,pr=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new xn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let o=new xn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let a=new xn(Zs,Js,t,e);a.layers=this.layers,this.add(a);let l=new xn(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new xn(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},To=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Np.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Np(){this._document.hidden===!1&&this.reset()}var Uh="\\[\\]\\.:\\/",Dp=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",Up="[^"+Uh.replace("\\.","")+"]",Fp=/((?:WC+[\/:])*)/.source.replace("WC",Fh),Op=/(WCOD+)?/.source.replace("WCOD",Up),Bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),zp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Gp=new RegExp("^"+Fp+Op+Bp+zp+"$"),Vp=["material","materials","bones","map"],Ra=["__proto__","constructor","prototype"],uh=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dp,"")}static parseTrackName(t){let e=Gp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ra.includes(n)||Ra.includes(e.objectIndex)||Ra.includes(s)||Ra.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=uh;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mv=new Float32Array(1);var c0=new pe,wo=class{constructor(t,e,n=0,s=1/0){this.ray=new so(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return c0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(c0),this}intersectObject(t,e=!0,n=[]){return fh(t,this,n,e),n.sort(h0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fh(t[s],this,n,e);return n.sort(h0),n}};function h0(i,t){return i.distance-t.distance}function fh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)fh(r[o],t,e,!0)}}var dh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Oh(i,t,e,n){let s=kp(n);switch(e){case Ah:return i*t;case pl:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case is:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case _l:return i*t*4/s.components*s.byteLength;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case xl:case yl:return Math.max(i,8)*Math.max(t,8)/2;case Sl:case bl:case wl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:case Bo:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kl:case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kp(i){switch(i){case Ln:case Sh:return{byteLength:1,components:1};case _r:case bh:case nn:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case oi:case ul:case Cn:return{byteLength:4,components:1};case Th:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zp(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,vm=`vec3 transformedNormal = objectNormal;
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
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,Fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gm=`#ifdef USE_ANISOTROPY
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,qm=`uniform sampler2D dfgLUT;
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
}`,Ym=`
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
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
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_g=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,Bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jg=`uniform sampler2D t2D;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,e1=`#if DEPTH_PACKING == 3200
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
}`,n1=`#define DISTANCE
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
}`,i1=`#define DISTANCE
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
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
}`,a1=`uniform vec3 diffuse;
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
}`,l1=`#include <common>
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#define LAMBERT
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
}`,u1=`#define LAMBERT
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
}`,f1=`#define MATCAP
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
}`,d1=`#define MATCAP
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
}`,p1=`#define NORMAL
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
}`,m1=`#define NORMAL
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
}`,g1=`#define PHONG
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
}`,_1=`#define PHONG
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
}`,x1=`#define STANDARD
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
}`,v1=`#define STANDARD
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
}`,y1=`#define TOON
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
}`,M1=`#define TOON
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
}`,S1=`uniform float size;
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
}`,b1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,w1=`uniform vec3 color;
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
}`,A1=`uniform float rotation;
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
}`,E1=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Jp,alphahash_pars_fragment:Kp,alphamap_fragment:$p,alphamap_pars_fragment:Qp,alphatest_fragment:jp,alphatest_pars_fragment:tm,aomap_fragment:em,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:sm,begin_vertex:rm,beginnormal_vertex:om,bsdfs:am,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:fm,clipping_planes_vertex:dm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:_m,common:xm,defaultnormal_vertex:vm,displacementmap_pars_vertex:ym,displacementmap_vertex:Mm,emissivemap_fragment:Sm,emissivemap_pars_fragment:bm,colorspace_fragment:Tm,colorspace_pars_fragment:wm,envmap_fragment:Am,envmap_common_pars_fragment:Em,envmap_pars_fragment:Cm,envmap_pars_vertex:Rm,envmap_physical_pars_fragment:Gm,envmap_vertex:Pm,fog_vertex:Im,fog_pars_vertex:Lm,fog_fragment:Nm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Fm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:Bm,lights_pars_begin:zm,lights_toon_fragment:Vm,lights_toon_pars_fragment:km,lights_phong_fragment:Hm,lights_phong_pars_fragment:Wm,lights_physical_fragment:Xm,lights_physical_pars_fragment:qm,lights_fragment_begin:Ym,lights_fragment_maps:Zm,lights_fragment_end:Jm,lightprobes_pars_fragment:Km,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:og,morphinstance_vertex:ag,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:fg,normal_fragment_maps:dg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:_g,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:yg,iridescence_pars_fragment:Mg,opaque_fragment:Sg,packing:bg,premultiplied_alpha_fragment:Tg,project_vertex:wg,dithering_fragment:Ag,dithering_pars_fragment:Eg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Rg,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Ig,shadowmap_vertex:Lg,shadowmask_pars_fragment:Ng,skinbase_vertex:Dg,skinning_pars_vertex:Ug,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:Bg,specularmap_pars_fragment:zg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Vg,transmission_fragment:kg,transmission_pars_fragment:Hg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:Yg,background_vert:Zg,background_frag:Jg,backgroundCube_vert:Kg,backgroundCube_frag:$g,cube_vert:Qg,cube_frag:jg,depth_vert:t1,depth_frag:e1,distance_vert:n1,distance_frag:i1,equirect_vert:s1,equirect_frag:r1,linedashed_vert:o1,linedashed_frag:a1,meshbasic_vert:l1,meshbasic_frag:c1,meshlambert_vert:h1,meshlambert_frag:u1,meshmatcap_vert:f1,meshmatcap_frag:d1,meshnormal_vert:p1,meshnormal_frag:m1,meshphong_vert:g1,meshphong_frag:_1,meshphysical_vert:x1,meshphysical_frag:v1,meshtoon_vert:y1,meshtoon_frag:M1,points_vert:S1,points_frag:b1,shadow_vert:T1,shadow_frag:w1,sprite_vert:A1,sprite_frag:E1},ko=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qe(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Fi});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===As&&(e.minFilter=wn),new pr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new pr(1,10,null),this._boxMesh=new se(new Qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bi||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tc(i,t,e){return new ko(i,{minFilter:As,generateMipmaps:t,type:nn,colorSpace:$r,depthBuffer:e})}function yr(i,t,e){return new je({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:un,blending:Fi,depthTest:!1,depthWrite:!1})}function sf(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rf(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C1=256,of=256,R1=512,Gh=class{constructor(t){this._cubeMapGenerator=new jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Jl(6/r),16),C1),a=Math.min(2*o,of),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=tc(o,!1,!1),n.texture.minFilter=wn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=P1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bi||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jl(s),of),R1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function P1(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},bi={basic:{uniforms:yn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:yn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:yn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:yn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:yn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:yn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:yn([Ut.points,Ut.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:yn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:yn([Ut.common,Ut.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:yn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:yn([Ut.sprite,Ut.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:yn([Ut.common,Ut.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:yn([Ut.lights,Ut.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};bi.physical={uniforms:yn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var $l={r:0,b:0,g:0},I1=new pe,Af=new ie;Af.set(-1,0,0,0,1,0,0,0,1);function L1(i,t,e,n,s,r){let o=new Zt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let _=w.mapping;(_===Bi||_===ns||_===Lo||_===No)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(T):w=t.get(w)}return w}function m(T){let w=T.background,_=f.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(T,_));let A=T.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==A){let H=w.image;if(!(H&&(w.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;p===null&&(p=new Gh(i)),_.renderTarget=p.fromTexture(w,A,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=A}return _.renderTarget.texture}function g(T){let w=!1,_=x(T);_===null?E(o,a):_&&_.isColor&&(E(_,1),w=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(T,w){let _=x(w);_&&_.isCubeTexture?(c===void 0&&(c=new se(new Qe(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Cs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,H,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Af),c.material.toneMapped=de.getTransfer(_.colorSpace)!==Te,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new se(new Ce(2,2),new je({name:"BackgroundMaterial",uniforms:Cs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=de.getTransfer(_.colorSpace)!==Te,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,w){T.getRGB($l,Dh(i)),e.buffers.color.setClear($l.r,$l.g,$l.b,w,r)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),a=w,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,E(o,a)},render:g,addToRenderList:b,dispose:C}}function N1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(Q,nt,K,tt,ot){let st=!1,rt=d(Q,tt,K,nt);r!==rt&&(r=rt,c(r.object)),st=f(Q,tt,K,ot),st&&p(Q,tt,K,ot),ot!==null&&t.update(ot,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,C(Q,nt,K,tt),ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ot).buffer))}function l(){return i.createVertexArray()}function c(Q){return i.bindVertexArray(Q)}function h(Q){return i.deleteVertexArray(Q)}function d(Q,nt,K,tt){let ot=tt.wireframe===!0,st=n[nt.id];st===void 0&&(st={},n[nt.id]=st);let rt=Q.isInstancedMesh===!0?Q.id:0,ht=st[rt];ht===void 0&&(ht={},st[rt]=ht);let X=ht[K.id];X===void 0&&(X={},ht[K.id]=X);let q=X[ot];return q===void 0&&(q=u(l()),X[ot]=q),q}function u(Q){let nt=[],K=[],tt=[];for(let ot=0;ot<e;ot++)nt[ot]=0,K[ot]=0,tt[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:nt,enabledAttributes:K,attributeDivisors:tt,object:Q,attributes:{},index:null}}function f(Q,nt,K,tt){let ot=r.attributes,st=nt.attributes,rt=0,ht=K.getAttributes();for(let X in ht)if(ht[X].location>=0){let B=ot[X],k=st[X];if(k===void 0&&(X==="instanceMatrix"&&Q.instanceMatrix&&(k=Q.instanceMatrix),X==="instanceColor"&&Q.instanceColor&&(k=Q.instanceColor)),B===void 0||B.attribute!==k||k&&B.data!==k.data)return!0;rt++}return r.attributesNum!==rt||r.index!==tt}function p(Q,nt,K,tt){let ot={},st=nt.attributes,rt=0,ht=K.getAttributes();for(let X in ht)if(ht[X].location>=0){let B=st[X];B===void 0&&(X==="instanceMatrix"&&Q.instanceMatrix&&(B=Q.instanceMatrix),X==="instanceColor"&&Q.instanceColor&&(B=Q.instanceColor));let k={};k.attribute=B,B&&B.data&&(k.data=B.data),ot[X]=k,rt++}r.attributes=ot,r.attributesNum=rt,r.index=tt}function x(){let Q=r.newAttributes;for(let nt=0,K=Q.length;nt<K;nt++)Q[nt]=0}function m(Q){g(Q,0)}function g(Q,nt){let K=r.newAttributes,tt=r.enabledAttributes,ot=r.attributeDivisors;K[Q]=1,tt[Q]===0&&(i.enableVertexAttribArray(Q),tt[Q]=1),ot[Q]!==nt&&(i.vertexAttribDivisor(Q,nt),ot[Q]=nt)}function b(){let Q=r.newAttributes,nt=r.enabledAttributes;for(let K=0,tt=nt.length;K<tt;K++)nt[K]!==Q[K]&&(i.disableVertexAttribArray(K),nt[K]=0)}function E(Q,nt,K,tt,ot,st,rt){rt===!0?i.vertexAttribIPointer(Q,nt,K,ot,st):i.vertexAttribPointer(Q,nt,K,tt,ot,st)}function C(Q,nt,K,tt){x();let ot=tt.attributes,st=K.getAttributes(),rt=nt.defaultAttributeValues;for(let ht in st){let X=st[ht];if(X.location>=0){let q=ot[ht];if(q===void 0&&(ht==="instanceMatrix"&&Q.instanceMatrix&&(q=Q.instanceMatrix),ht==="instanceColor"&&Q.instanceColor&&(q=Q.instanceColor)),q!==void 0){let B=q.normalized,k=q.itemSize,J=t.get(q);if(J===void 0)continue;let O=J.buffer,G=J.type,v=J.bytesPerElement,I=G===i.INT||G===i.UNSIGNED_INT||q.gpuType===ul;if(q.isInterleavedBufferAttribute){let P=q.data,U=P.isInterleavedBuffer===!0?P.stride:P.itemSize,N=q.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let L=0;L<X.locationSize;L++)g(X.location+L,P.meshPerAttribute);Q.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let L=0;L<X.locationSize;L++)m(X.location+L);i.bindBuffer(i.ARRAY_BUFFER,O);for(let L=0;L<X.locationSize;L++)E(X.location+L,k/X.locationSize,G,B,U*v,(N+k/X.locationSize*L)*v,I)}else{if(q.isInstancedBufferAttribute){for(let P=0;P<X.locationSize;P++)g(X.location+P,q.meshPerAttribute);Q.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let P=0;P<X.locationSize;P++)m(X.location+P);i.bindBuffer(i.ARRAY_BUFFER,O);for(let P=0;P<X.locationSize;P++)E(X.location+P,k/X.locationSize,G,B,k*v,k/X.locationSize*P*v,I)}}else if(rt!==void 0){let B=rt[ht];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(X.location,B);break;case 3:i.vertexAttrib3fv(X.location,B);break;case 4:i.vertexAttrib4fv(X.location,B);break;default:i.vertexAttrib1fv(X.location,B)}}}}b()}function T(){H();for(let Q in n){let nt=n[Q];for(let K in nt){let tt=nt[K];for(let ot in tt){let st=tt[ot];for(let rt in st)h(st[rt].object),delete st[rt];delete tt[ot]}}delete n[Q]}}function w(Q){if(n[Q.id]===void 0)return;let nt=n[Q.id];for(let K in nt){let tt=nt[K];for(let ot in tt){let st=tt[ot];for(let rt in st)h(st[rt].object),delete st[rt];delete tt[ot]}}delete n[Q.id]}function _(Q){for(let nt in n){let K=n[nt];for(let tt in K){let ot=K[tt];if(ot[Q.id]===void 0)continue;let st=ot[Q.id];for(let rt in st)h(st[rt].object),delete st[rt];delete ot[Q.id]}}}function A(Q){for(let nt in n){let K=n[nt],tt=Q.isInstancedMesh===!0?Q.id:0,ot=K[tt];if(ot!==void 0){for(let st in ot){let rt=ot[st];for(let ht in rt)h(rt[ht].object),delete rt[ht];delete ot[st]}delete K[tt],Object.keys(K).length===0&&delete n[nt]}}}function H(){V(),o=!0,r!==s&&(r=s,c(r.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:V,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function D1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function U1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ai&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let A=_===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ln&&_!==Cn&&!A&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:C,maxSamples:T,samples:w}}function F1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ii,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,E=b*4,C=g.clippingState||null;l.value=C,C=h(p,u,E,f);for(let T=0;T!==E;++T)C[T]=e[T];g.clippingState=C,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,C=f;E!==x;++E,C+=4)o.copy(d[E]).applyMatrix4(b,a),o.normal.toArray(m,C),m[C+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var af=256,O1=3,B1=20,Ef=256,Cf=16,z1=3,G1=new Y,V1=new Zt,vr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=G1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(V1));let m=new pr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(af,Jl(t))}_fromTexture(t,e){t.mapping===Bi||t.mapping===ns?this._setSize(t.image.length===0?af:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tc(t,!1,!1),n=Math.log2(t)-O1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k1(),this._integrationMaterial=H1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-z1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ef*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=W1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function k1(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ef}u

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
	`)}function H1(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cf}},`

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
	`)}function W1(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B1}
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
	`)}function X1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Lo||f===No)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ko(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Lo||f===No,x=f===Bi||f===ns;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new vr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new vr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Lo?u.mapping=Bi:f===No&&(u.mapping=ns),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function q1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function Y1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function d(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=x!==null?x.count:m.count-1,E=m.count>=65535?or:rr,C=new E(Math.ceil(b/3)*6,1),T=C.array;if(x!==null){let _=x.array;g=x.version;for(let A=0,H=0;A<b;A+=3){let V=_[A+0],Q=_[A+1],nt=_[A+2];T[H++]=V,T[H++]=Q,T[H++]=Q,T[H++]=nt,T[H++]=nt,T[H++]=V}}else{g=m.version;for(let _=0,A=0;_<b;_+=3){let H=_+0,V=_+1,Q=_+2;T[A++]=H,T[A++]=V,T[A++]=V,T[A++]=Q,T[A++]=Q,T[A++]=H}}C.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,C)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Z1(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function J1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function K1(i,t,e){let n=new WeakMap,s=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let H=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let C=a.attributes.position.count*E,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let w=new Float32Array(C*T*4*d),_=new eo(w,C,T,d);_.type=Cn,_.needsUpdate=!0;let A=E*4;for(let V=0;V<d;V++){let Q=m[V],nt=g[V],K=b[V],tt=C*T*4*V;for(let ot=0;ot<Q.count;ot++){let st=ot*A;f===!0&&(s.fromBufferAttribute(Q,ot),w[tt+st+0]=s.x,w[tt+st+1]=s.y,w[tt+st+2]=s.z,w[tt+st+3]=0),p===!0&&(s.fromBufferAttribute(nt,ot),w[tt+st+4]=s.x,w[tt+st+5]=s.y,w[tt+st+6]=s.z,w[tt+st+7]=0),x===!0&&(s.fromBufferAttribute(K,ot),w[tt+st+8]=s.x,w[tt+st+9]=s.y,w[tt+st+10]=s.z,w[tt+st+11]=K.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new _t(C,T)},n.set(a,u),a.addEventListener("dispose",H)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Q1={[Ao]:"LINEAR_TONE_MAPPING",[Eo]:"REINHARD_TONE_MAPPING",[Co]:"CINEON_TONE_MAPPING",[ws]:"ACES_FILMIC_TONE_MAPPING",[Po]:"AGX_TONE_MAPPING",[Io]:"NEUTRAL_TONE_MAPPING",[Ro]:"CUSTOM_TONE_MAPPING"};function j1(i,t,e,n,s,r){let o=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new xe;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let d=new fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(h,d),f=new Ss(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,b=null,E=[],C=!1,T=performance.now();this.setSize=function(w,_){o.setSize(w,_),a!==null&&a.setSize(w,_),l!==null&&l.setSize(w,_);for(let A=0;A<E.length;A++){let H=E[A];H.setSize&&H.setSize(w,_)}},this.setEffects=function(w){E=w,C=E.length>0&&E[0].isRenderPass===!0;let _=o.width,A=o.height;E.length>0&&a===null&&(a=new Je(_,A,{type:nn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(_,A,{type:nn,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&E.some(V=>V.needsDepthTexture===!0);H!==(o.depthTexture!==null)&&(H===!0&&c===null&&(c=new Di(_,A),r===!0&&(c.format=Mi,c.type=Es)),o.dispose(),o.depthTexture=H?c:null,o.resolveDepthBuffer=H,o.storeMultisampledDepthBuffer=H);for(let V=0;V<E.length;V++){let Q=E[V];Q.setSize&&Q.setSize(_,A),H&&Q.needsDepthTexture===!0&&Q.setDepthTexture&&Q.setDepthTexture(c)}},this.begin=function(w,_){if(m||w.toneMapping===yi&&E.length===0)return!1;if(b=_,_!==null){let A=_.width,H=_.height;(o.width!==A||o.height!==H)&&this.setSize(A,H)}return C===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=yi,!0},this.hasRenderPass=function(){return C},this.end=function(w){w.toneMapping=g,m=!0;let _=performance.now(),A=(_-T)/1e3;T=_;let H=o,V=a;for(let Q=0;Q<E.length;Q++){let nt=E[Q];nt.enabled!==!1&&(nt.render(w,V,H,A),nt.needsSwap!==!1&&(H=V,V=V===a?l:a))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,d.defines={},de.getTransfer(p)===Te&&(d.defines.SRGB_TRANSFER="");let Q=Q1[x];Q&&(d.defines[Q]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=H.texture,w.setRenderTarget(b),w.render(u,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Rf=new An,Pf=new Di(1,1),If=new lo(1),Lf=new eo,Nf=new Wa,Df=new ao,lf=[],cf=[],hf=new Float32Array(16),uf=new Float32Array(9),ff=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lf[s];if(r===void 0&&(r=new Float32Array(s),lf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nc(i,t){let e=cf[t];e===void 0&&(e=new Int32Array(t),cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function t_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;ff.set(n),i.uniformMatrix2fv(this.addr,!1,ff),rn(e,n)}}function r_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),rn(e,n)}}function o_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;hf.set(n),i.uniformMatrix4fv(this.addr,!1,hf),rn(e,n)}}function a_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function u_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function ic(i){return i.version===0&&(i.compareFunction=Ph,i.needsUpdate=!0),i}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ic(Pf):r=Rf,e.setTexture2D(t||r,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nf,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ic(If):r=Df,e.setTextureCube(t||r,s)}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lf,s)}function v_(i){switch(i){case 5126:return t_;case 35664:return e_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return x_}}function y_(i,t){i.uniform1fv(this.addr,t)}function M_(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function S_(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function b_(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function T_(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w_(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function A_(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E_(i,t){i.uniform1iv(this.addr,t)}function C_(i,t){i.uniform2iv(this.addr,t)}function R_(i,t){i.uniform3iv(this.addr,t)}function P_(i,t){i.uniform4iv(this.addr,t)}function I_(i,t){i.uniform1uiv(this.addr,t)}function L_(i,t){i.uniform2uiv(this.addr,t)}function N_(i,t){i.uniform3uiv(this.addr,t)}function D_(i,t){i.uniform4uiv(this.addr,t)}function U_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ic(Pf):o=Rf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function F_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nf,r[o])}function O_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ic(If):o=Df;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function B_(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lf,r[o])}function z_(i){switch(i){case 5126:return y_;case 35664:return M_;case 35665:return S_;case 35666:return b_;case 35674:return T_;case 35675:return w_;case 35676:return A_;case 5124:case 35670:return E_;case 35667:case 35671:return C_;case 35668:case 35672:return R_;case 35669:case 35673:return P_;case 5125:return I_;case 36294:return L_;case 36295:return N_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}var Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v_(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z_(e.type)}},Hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function df(i,t){i.seq.push(t),i.map[t.id]=t}function G_(i,t,e){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){df(e,c===void 0?new Vh(a,i,t):new kh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Hh(a),df(e,d)),e=d}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);G_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var V_=37297,k_=0;function H_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var mf=new ie;function W_(i){de._getMatrix(mf,de.workingColorSpace,i);let t=`mat3( ${mf.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+H_(i.getShaderSource(t),a)}else return r}function X_(i,t){let e=W_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q_={[Ao]:"Linear",[Eo]:"Reinhard",[Co]:"Cineon",[ws]:"ACESFilmic",[Po]:"AgX",[Io]:"Neutral",[Ro]:"Custom"};function Y_(i,t){let e=q_[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new Y;function Z_(){de.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function K_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Vo(i){return i!==""}function _f(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(Q_,j_)}function j_(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wh(e)}var tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace(tx,ex)}function ex(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var nx={[bs]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function ix(i){return nx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sx={[ns]:"ENVMAP_MODE_REFRACTION"};function rx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ox={[vh]:"ENVMAP_BLENDING_MULTIPLY",[L0]:"ENVMAP_BLENDING_MIX",[N0]:"ENVMAP_BLENDING_ADD"};function ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ox[i.combine]||"ENVMAP_BLENDING_NONE"}function lx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ix(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rx(e),d=ax(e),u=J_(e),f=K_(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Vo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Vo).join(`
`),m.length>0&&(m+=`
`)):(x=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),m=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ue.tonemapping_pars_fragment:"",e.toneMapping!==yi?Y_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,X_("linearToOutputTexel",e.outputColorSpace),Z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vo).join(`
`)),o=Wh(o),o=_f(o,e),o=xf(o,e),a=Wh(a),a=_f(a,e),a=xf(a,e),o=vf(o),a=vf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+x+o,E=g+m+a,C=pf(s,s.VERTEX_SHADER,b),T=pf(s,s.FRAGMENT_SHADER,E);s.attachShader(p,C),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(V){if(i.debug.checkShaderErrors){let Q=s.getProgramInfoLog(p)||"",nt=s.getShaderInfoLog(C)||"",K=s.getShaderInfoLog(T)||"",tt=Q.trim(),ot=nt.trim(),st=K.trim(),rt=!0,ht=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(rt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,C,T);else{let X=gf(s,C,"vertex"),q=gf(s,T,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+tt+`
`+X+`
`+q)}else tt!==""?jt("WebGLProgram: Program Info Log:",tt):(ot===""||st==="")&&(ht=!1);ht&&(V.diagnostics={runnable:rt,programLog:tt,vertexShader:{log:ot,prefix:x},fragmentShader:{log:st,prefix:m}})}s.deleteShader(C),s.deleteShader(T),_=new xr(s,p),A=$_(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(p,V_)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=C,this.fragmentShader=T,this}var cx=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qh(t),e.set(t,n)),n}},qh=class{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}};function hx(i){return i===is||i===Bo||i===zo}function ux(i,t,e,n,s,r){let o=new er,a=new Xh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,A,H,V,Q,nt){let K=V.fog,tt=Q.geometry,ot=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?V.environment:null,st=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,rt=t.get(_.envMap||ot,st),ht=u[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&jt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let q=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,B=q!==void 0?q.length:0,k=0;tt.morphAttributes.position!==void 0&&(k=1),tt.morphAttributes.normal!==void 0&&(k=2),tt.morphAttributes.color!==void 0&&(k=3);let J,O,G,v;if(ht){let Dt=bi[ht];J=Dt.vertexShader,O=Dt.fragmentShader}else{J=_.vertexShader,O=_.fragmentShader;let Dt=a.getVertexShaderStage(_),ce=a.getFragmentShaderStage(_);a.update(_,Dt,ce),G=Dt.id,v=ce.id}let I=i.getRenderTarget(),P=i.state.buffers.depth.getReversed(),U=Q.isInstancedMesh===!0,N=Q.isBatchedMesh===!0,L=!!_.map,y=!!_.matcap,R=!!rt,M=R&&rt.isPMREMTexture===!0,S=!!_.aoMap,z=!!_.lightMap,$=!!_.bumpMap&&_.wireframe===!1,Z=!!_.normalMap,at=!!_.displacementMap,ft=!!_.emissiveMap,yt=!!_.metalnessMap,vt=!!_.roughnessMap,kt=_.anisotropy>0,et=_.clearcoat>0,Ie=_.diffuseRoughness>0,oe=_.dispersion>0,Me=_.retroreflectivity>0,At=_.iridescence>0,Ye=_.sheen>0,$t=_.transmission>0,ne=kt&&!!_.anisotropyMap,W=et&&!!_.clearcoatMap,D=et&&!!_.clearcoatNormalMap,lt=et&&!!_.clearcoatRoughnessMap,Mt=Ie&&!!_.diffuseRoughnessMap,xt=At&&!!_.iridescenceMap,Et=At&&!!_.iridescenceThicknessMap,Rt=Ye&&!!_.sheenColorMap,mt=Ye&&!!_.sheenRoughnessMap,gt=!!_.specularMap,Ct=!!_.specularColorMap,zt=!!_.specularIntensityMap,j=$t&&!!_.transmissionMap,pt=$t&&!!_.thicknessMap,St=!!_.gradientMap,wt=!!_.alphaMap,Lt=_.alphaTest>0,Nt=!!_.alphaHash,Qt=!!_.extensions,bt=yi;_.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=i.toneMapping);let ae=M?rt.isCompressedCubeTexture?rt.image[0].mipmaps:rt.mipmaps:null,Xt={shaderID:ht,shaderType:_.type,shaderName:_.name,vertexShader:J,fragmentShader:O,defines:_.defines,customVertexShaderID:G,customFragmentShaderID:v,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:N,batchingColor:N&&Q._colorsTexture!==null,instancing:U,instancingColor:U&&Q.instanceColor!==null,instancingMorph:U&&Q.morphTexture!==null,outputColorSpace:I===null?i.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:L,matcap:y,envMap:R,envMapMode:R&&rt.mapping,envMapPMREM:M,envMapMaxLod:M?ae.length-1:null,envMapSize:M?ae[0].width:null,aoMap:S,lightMap:z,bumpMap:$,normalMap:Z,displacementMap:at,emissiveMap:ft,normalMapObjectSpace:Z&&_.normalMapType===F0,normalMapTangentSpace:Z&&_.normalMapType===Zl,packedNormalMap:Z&&_.normalMapType===Zl&&hx(_.normalMap.format),metalnessMap:yt,roughnessMap:vt,anisotropy:kt,anisotropyMap:ne,clearcoat:et,clearcoatMap:W,clearcoatNormalMap:D,clearcoatRoughnessMap:lt,diffuseRoughness:Ie,diffuseRoughnessMap:Mt,dispersion:oe,retroreflection:Me,iridescence:At,iridescenceMap:xt,iridescenceThicknessMap:Et,sheen:Ye,sheenColorMap:Rt,sheenRoughnessMap:mt,specularMap:gt,specularColorMap:Ct,specularIntensityMap:zt,transmission:$t,transmissionMap:j,thicknessMap:pt,gradientMap:St,opaque:_.transparent===!1&&_.blending===gr&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:Lt,alphaHash:Nt,combine:_.combine,mapUv:L&&f(_.map.channel),aoMapUv:S&&f(_.aoMap.channel),lightMapUv:z&&f(_.lightMap.channel),bumpMapUv:$&&f(_.bumpMap.channel),normalMapUv:Z&&f(_.normalMap.channel),displacementMapUv:at&&f(_.displacementMap.channel),emissiveMapUv:ft&&f(_.emissiveMap.channel),metalnessMapUv:yt&&f(_.metalnessMap.channel),roughnessMapUv:vt&&f(_.roughnessMap.channel),anisotropyMapUv:ne&&f(_.anisotropyMap.channel),clearcoatMapUv:W&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:D&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:mt&&f(_.sheenRoughnessMap.channel),specularMapUv:gt&&f(_.specularMap.channel),specularColorMapUv:Ct&&f(_.specularColorMap.channel),specularIntensityMapUv:zt&&f(_.specularIntensityMap.channel),transmissionMapUv:j&&f(_.transmissionMap.channel),thicknessMapUv:pt&&f(_.thicknessMap.channel),alphaMapUv:wt&&f(_.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(Z||kt),vertexNormals:!!tt.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!tt.attributes.uv&&(L||wt),fog:!!K,useFog:_.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||tt.attributes.normal===void 0&&Z===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:P,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:tt.attributes.position!==void 0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:k,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:nt.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:L&&_.map.isVideoTexture===!0&&de.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:ft&&_.emissiveMap.isVideoTexture===!0&&de.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ve,flipSided:_.side===un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&_.extensions.multiDraw===!0||N)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function x(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let H in _.defines)A.push(H),A.push(_.defines[H]);return _.isRawShaderMaterial===!1&&(m(A,_),g(A,_)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function g(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.diffuseRoughness&&o.enable(25),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function b(_){let A=u[_.type],H;if(A){let V=bi[A];H=zi.clone(V.uniforms)}else H=_.uniforms;return H}function E(_,A){let H=h.get(A);return H!==void 0?++H.usedTimes:(H=new lx(i,A,_,s),c.push(H),h.set(A,H)),H}function C(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:E,releaseProgram:C,releaseShaderCache:T,programs:c,dispose:w}}function fx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,p,x,m,g){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=p,b.materialVariant=o(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=m,b.group=g),t++,b}function l(u,f,p,x,m,g,b){b.reversedDepth===!0&&(m=-m);let E=a(u,f,p,x,m,g);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(u,f,p,x,m,g){let b=a(u,f,p,x,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,f){e.length>1&&e.sort(u||dx),n.length>1&&n.sort(f||Mf),s.length>1&&s.sort(f||Mf)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function px(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Sf,i.set(n,[o])):s>=r.length?(o=new Sf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function mx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Zt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _x=0;function xx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vx(i){let t=new mx,e=gx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new pe,o=new pe;function a(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,g=0,b=0,E=0,C=0,T=0,w=0,_=0,A=0,H=0;c.sort(xx);for(let Q=0,nt=c.length;Q<nt;Q++){let K=c[Q],tt=K.color,ot=K.intensity,st=K.distance,rt=null;if(K.shadow&&K.shadow.map&&(K.shadow.map.texture.format===is?rt=K.shadow.map.texture:rt=K.shadow.map.depthTexture||K.shadow.map.texture),K.isAmbientLight)h+=tt.r*ot,d+=tt.g*ot,u+=tt.b*ot;else if(K.isSunLight){let ht=t.get(K);if(ht.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let X=K.shadow,q=e.get(K);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=rt;let B=X.getViewportCount();for(let k=0;k<B;k++)n.sunShadowMatrix[x+k]=X.getMatrix(k),n.sunShadowCascade[x+k]=X._cascadeData[k];x+=B,p++}n.sun[f]=ht,f++}else if(K.isDirectionalLight){let ht=t.get(K);if(ht.color.copy(K.color).multiplyScalar(K.intensity),K.castShadow){let X=K.shadow,q=e.get(K);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=rt,n.directionalShadowMatrix[m]=K.shadow.matrix,T++}n.directional[m]=ht,m++}else if(K.isSpotLight){let ht=t.get(K);ht.position.setFromMatrixPosition(K.matrixWorld),ht.color.copy(tt).multiplyScalar(ot),ht.distance=st,ht.coneCos=Math.cos(K.angle),ht.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),ht.decay=K.decay,n.spot[b]=ht;let X=K.shadow;if(K.map&&(n.spotLightMap[A]=K.map,A++,X.updateMatrices(K),K.castShadow&&H++),n.spotLightMatrix[b]=X.matrix,K.castShadow){let q=e.get(K);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,n.spotShadow[b]=q,n.spotShadowMap[b]=rt,_++}b++}else if(K.isRectAreaLight){let ht=t.get(K);ht.color.copy(tt).multiplyScalar(ot),ht.halfWidth.set(K.width*.5,0,0),ht.halfHeight.set(0,K.height*.5,0),n.rectArea[E]=ht,E++}else if(K.isPointLight){let ht=t.get(K);if(ht.color.copy(K.color).multiplyScalar(K.intensity),ht.distance=K.distance,ht.decay=K.decay,K.castShadow){let X=K.shadow,q=e.get(K);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=rt,n.pointShadowMatrix[g]=K.shadow.matrix,w++}n.point[g]=ht,g++}else if(K.isHemisphereLight){let ht=t.get(K);ht.skyColor.copy(K.color).multiplyScalar(ot),ht.groundColor.copy(K.groundColor).multiplyScalar(ot),n.hemi[C]=ht,C++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let V=n.hash;(V.sunLength!==f||V.directionalLength!==m||V.pointLength!==g||V.spotLength!==b||V.rectAreaLength!==E||V.hemiLength!==C||V.numSunShadows!==p||V.numDirectionalShadows!==T||V.numPointShadows!==w||V.numSpotShadows!==_||V.numSpotMaps!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=E,n.point.length=g,n.hemi.length=C,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-H,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=H,V.sunLength=f,V.directionalLength=m,V.pointLength=g,V.spotLength=b,V.rectAreaLength=E,V.hemiLength=C,V.numSunShadows=p,V.numDirectionalShadows=T,V.numPointShadows=w,V.numSpotShadows=_,V.numSpotMaps=A,n.version=_x++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let b=0,E=c.length;b<E;b++){let C=c[b];if(C.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(C.matrixWorld),T.direction.transformDirection(g),d++}else if(C.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(C.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(C.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(C.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(C.width*.5,0,0),T.halfHeight.set(0,C.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(C.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(g),f++}else if(C.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(C.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function bf(i){let t=new vx(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function yx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bf(i),t.set(s,[a])):r>=o.length?(a=new bf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`,bx=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Tx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Tf=new pe,Go=new Y,zh=new Y;function wx(i,t,e){let n=new $i,s=new _t,r=new _t,o=new Pe,a=new $a,l=new Qa,c={},h=e.maxTextureSize,d={[Yn]:un,[un]:Yn,[ve]:ve},u=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Mx,fragmentShader:Sx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new xe;p.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let g=this.type;this.render=function(w,_,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===d0&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let H=i.getRenderTarget(),V=i.getActiveCubeFace(),Q=i.getActiveMipmapLevel(),nt=i.state;nt.setBlending(Fi),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);let K=g!==this.type;K&&_.traverse(function(tt){tt.material&&(Array.isArray(tt.material)?tt.material.forEach(ot=>ot.needsUpdate=!0):tt.material.needsUpdate=!0)});for(let tt=0,ot=w.length;tt<ot;tt++){let st=w[tt],rt=st.shadow;if(rt===void 0){jt("WebGLShadowMap:",st,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let ht=rt.getFrameExtents();s.multiply(ht),r.copy(rt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,rt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,rt.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(rt.camera._reversedDepth=X,rt.map===null||K===!0){if(rt.map!==null&&(rt.map.depthTexture!==null&&(rt.map.depthTexture.dispose(),rt.map.depthTexture=null),rt.map.dispose()),this.type===mr){if(st.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}rt.map=new Je(s.x,s.y,{format:is,type:nn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),rt.map.texture.name=st.name+".shadowMap",rt.map.depthTexture=new Di(s.x,s.y,Cn),rt.map.depthTexture.name=st.name+".shadowMapDepth",rt.map.depthTexture.format=_i,rt.map.depthTexture.compareFunction=null,rt.map.depthTexture.minFilter=He,rt.map.depthTexture.magFilter=He}else st.isPointLight?(rt.map=new ko(s.x),rt.map.depthTexture=new lo(s.x,oi)):(rt.map=new Je(s.x,s.y),rt.map.depthTexture=new Di(s.x,s.y,oi)),rt.map.depthTexture.name=st.name+".shadowMap",rt.map.depthTexture.format=_i,this.type===bs?(rt.map.depthTexture.compareFunction=X?Rh:Ch,rt.map.depthTexture.minFilter=wn,rt.map.depthTexture.magFilter=wn):(rt.map.depthTexture.compareFunction=null,rt.map.depthTexture.minFilter=He,rt.map.depthTexture.magFilter=He);rt.camera.updateProjectionMatrix()}rt.map.isWebGLCubeRenderTarget!==!0&&(rt.map.width!==s.x||rt.map.height!==s.y)&&rt.map.setSize(s.x,s.y);let q=rt.map.isWebGLCubeRenderTarget?6:rt.getViewportCount();st.isPointLight!==!0&&rt.updateMatrices(st,A);let B=(rt.camera.layers.mask&4294967294)!==0?rt.camera.layers:A.layers;for(let k=0;k<q;k++){let J=rt.getCamera(k);if(st.isPointLight){let O=rt.camera,G=rt.matrix,v=st.distance||O.far;v!==O.far&&(O.far=v,O.updateProjectionMatrix()),Go.setFromMatrixPosition(st.matrixWorld),O.position.copy(Go),zh.copy(O.position),zh.add(bx[k]),O.up.copy(Tx[k]),O.lookAt(zh),O.updateMatrixWorld(),G.makeTranslation(-Go.x,-Go.y,-Go.z),Tf.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),rt._frustum.setFromProjectionMatrix(Tf,O.coordinateSystem,O.reversedDepth)}if(rt.map.isWebGLCubeRenderTarget)i.setRenderTarget(rt.map,k),i.clear();else{k===0&&(i.setRenderTarget(rt.map),i.clear());let O=rt.getViewport(k);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),nt.viewport(o)}n=rt.getFrustum(k),C(_,A,J,st,B,this.type)}rt.isPointLightShadow!==!0&&this.type===mr&&b(rt,A),rt.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(H,V,Q)};function b(w,_){let A=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Je(s.x,s.y,{format:is,type:nn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,A,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,A,f,x,null)}function E(w,_,A,H){let V=null,Q=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(Q!==void 0)V=Q;else if(V=A.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let nt=V.uuid,K=_.uuid,tt=c[nt];tt===void 0&&(tt={},c[nt]=tt);let ot=tt[K];ot===void 0&&(ot=V.clone(),tt[K]=ot,_.addEventListener("dispose",T)),V=ot}if(V.visible=_.visible,V.wireframe=_.wireframe,H===mr?V.side=_.shadowSide!==null?_.shadowSide:_.side:V.side=_.shadowSide!==null?_.shadowSide:d[_.side],V.alphaMap=_.alphaMap,V.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,V.map=_.map,V.clipShadows=_.clipShadows,V.clippingPlanes=_.clippingPlanes,V.clipIntersection=_.clipIntersection,V.displacementMap=_.displacementMap,V.displacementScale=_.displacementScale,V.displacementBias=_.displacementBias,V.wireframeLinewidth=_.wireframeLinewidth,V.linewidth=_.linewidth,A.isPointLight===!0&&V.isMeshDistanceMaterial===!0){let nt=i.properties.get(V);nt.light=A}return V}function C(w,_,A,H,V,Q){if(w.visible===!1)return;if(w.layers.test(V)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&Q===mr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let tt=t.update(w),ot=w.material;if(Array.isArray(ot)){let st=tt.groups;for(let rt=0,ht=st.length;rt<ht;rt++){let X=st[rt],q=ot[X.materialIndex];if(q&&q.visible){let B=E(w,q,H,Q);w.onBeforeShadow(i,w,_,A,tt,B,X),i.renderBufferDirect(A,null,tt,B,w,X),w.onAfterShadow(i,w,_,A,tt,B,X)}}}else if(ot.visible){let st=E(w,ot,H,Q);w.onBeforeShadow(i,w,_,A,tt,st,null),i.renderBufferDirect(A,null,tt,st,w,null),w.onAfterShadow(i,w,_,A,tt,st,null)}}let K=w.children;for(let tt=0,ot=K.length;tt<ot;tt++)C(K[tt],_,A,H,V,Q)}function T(w){w.target.removeEventListener("dispose",T);for(let A in c){let H=c[A],V=w.target.uuid;V in H&&(H[V].dispose(),delete H[V])}}}function Ax(i,t){function e(){let j=!1,pt=new Pe,St=null,wt=new Pe(0,0,0,0);return{setMask:function(Lt){St!==Lt&&!j&&(i.colorMask(Lt,Lt,Lt,Lt),St=Lt)},setLocked:function(Lt){j=Lt},setClear:function(Lt,Nt,Qt,bt,ae){ae===!0&&(Lt*=bt,Nt*=bt,Qt*=bt),pt.set(Lt,Nt,Qt,bt),wt.equals(pt)===!1&&(i.clearColor(Lt,Nt,Qt,bt),wt.copy(pt))},reset:function(){j=!1,St=null,wt.set(-1,0,0,0)}}}function n(){let j=!1,pt=!1,St=null,wt=null,Lt=null;return{setReversed:function(Nt){if(pt!==Nt){let Qt=t.get("EXT_clip_control");Nt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),pt=Nt;let bt=Lt;Lt=null,this.setClear(bt)}},getReversed:function(){return pt},setTest:function(Nt){Nt?P(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(Nt){St!==Nt&&!j&&(i.depthMask(Nt),St=Nt)},setFunc:function(Nt){if(pt&&(Nt=q0[Nt]),wt!==Nt){switch(Nt){case La:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Nt}},setLocked:function(Nt){j=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,pt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){j=!1,St=null,wt=null,Lt=null,pt=!1}}}function s(){let j=!1,pt=null,St=null,wt=null,Lt=null,Nt=null,Qt=null,bt=null,ae=null;return{setTest:function(Xt){j||(Xt?P(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(Xt){pt!==Xt&&!j&&(i.stencilMask(Xt),pt=Xt)},setFunc:function(Xt,Dt,ce){(St!==Xt||wt!==Dt||Lt!==ce)&&(i.stencilFunc(Xt,Dt,ce),St=Xt,wt=Dt,Lt=ce)},setOp:function(Xt,Dt,ce){(Nt!==Xt||Qt!==Dt||bt!==ce)&&(i.stencilOp(Xt,Dt,ce),Nt=Xt,Qt=Dt,bt=ce)},setLocked:function(Xt){j=Xt},setClear:function(Xt){ae!==Xt&&(i.clearStencil(Xt),ae=Xt)},reset:function(){j=!1,pt=null,St=null,wt=null,Lt=null,Nt=null,Qt=null,bt=null,ae=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,b=null,E=null,C=null,T=null,w=null,_=null,A=new Zt(0,0,0),H=0,V=!1,Q=null,nt=null,K=null,tt=null,ot=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),rt=!1,ht=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(X)[1]),rt=ht>=1):X.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),rt=ht>=2);let q=null,B={},k=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),O=new Pe().fromArray(k),G=new Pe().fromArray(J);function v(j,pt,St,wt){let Lt=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(j,Nt),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<St;Qt++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(pt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Nt}let I={};I[i.TEXTURE_2D]=v(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=v(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=v(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=v(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(i.DEPTH_TEST),o.setFunc($s),Z(!1),at(ph),P(i.CULL_FACE),z(Fi);function P(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function U(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function N(j,pt){return j===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pt&&u[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),u[i.DRAW_FRAMEBUFFER]=pt,u[i.READ_FRAMEBUFFER]=pt,!0):u[j]===pt?!1:(i.bindFramebuffer(j,pt),u[j]=pt,!0)}function L(j){return j===i.FRAMEBUFFER&&(j=i.DRAW_FRAMEBUFFER),u[j]||null}function y(j,pt){let St=p,wt=!1;if(j){St=f.get(pt),St===void 0&&(St=[],f.set(pt,St));let Lt=j.textures;if(St.length!==Lt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,Qt=Lt.length;Nt<Qt;Nt++)St[Nt]=i.COLOR_ATTACHMENT0+Nt;St.length=Lt.length,wt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,wt=!0);wt&&i.drawBuffers(St)}function R(j){return x!==j?(i.useProgram(j),x=j,!0):!1}let M={[Ts]:i.FUNC_ADD,[m0]:i.FUNC_SUBTRACT,[g0]:i.FUNC_REVERSE_SUBTRACT};M[_0]=i.MIN,M[x0]=i.MAX;let S={[v0]:i.ZERO,[y0]:i.ONE,[M0]:i.SRC_COLOR,[_h]:i.SRC_ALPHA,[E0]:i.SRC_ALPHA_SATURATE,[w0]:i.DST_COLOR,[b0]:i.DST_ALPHA,[S0]:i.ONE_MINUS_SRC_COLOR,[xh]:i.ONE_MINUS_SRC_ALPHA,[A0]:i.ONE_MINUS_DST_COLOR,[T0]:i.ONE_MINUS_DST_ALPHA,[C0]:i.CONSTANT_COLOR,[R0]:i.ONE_MINUS_CONSTANT_COLOR,[P0]:i.CONSTANT_ALPHA,[I0]:i.ONE_MINUS_CONSTANT_ALPHA};function z(j,pt,St,wt,Lt,Nt,Qt,bt,ae,Xt){if(j===Fi){m===!0&&(U(i.BLEND),m=!1);return}if(m===!1&&(P(i.BLEND),m=!0),j!==p0){if(j!==g||Xt!==V){if((b!==Ts||T!==Ts)&&(i.blendEquation(i.FUNC_ADD),b=Ts,T=Ts),Xt)switch(j){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",j);break}else switch(j){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",j);break}E=null,C=null,w=null,_=null,A.set(0,0,0),H=0,g=j,V=Xt}return}Lt=Lt||pt,Nt=Nt||St,Qt=Qt||wt,(pt!==b||Lt!==T)&&(i.blendEquationSeparate(M[pt],M[Lt]),b=pt,T=Lt),(St!==E||wt!==C||Nt!==w||Qt!==_)&&(i.blendFuncSeparate(S[St],S[wt],S[Nt],S[Qt]),E=St,C=wt,w=Nt,_=Qt),(bt.equals(A)===!1||ae!==H)&&(i.blendColor(bt.r,bt.g,bt.b,ae),A.copy(bt),H=ae),g=j,V=!1}function $(j,pt){j.side===ve?U(i.CULL_FACE):P(i.CULL_FACE);let St=j.side===un;pt&&(St=!St),Z(St),j.blending===gr&&j.transparent===!1?z(Fi):z(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let wt=j.stencilWrite;a.setTest(wt),wt&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),yt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(j){Q!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),Q=j)}function at(j){j!==u0?(P(i.CULL_FACE),j!==nt&&(j===ph?i.cullFace(i.BACK):j===f0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),nt=j}function ft(j){j!==K&&(rt&&i.lineWidth(j),K=j)}function yt(j,pt,St){j?(P(i.POLYGON_OFFSET_FILL),(tt!==pt||ot!==St)&&(tt=pt,ot=St,o.getReversed()&&(pt=-pt,St=-St),i.polygonOffset(pt,St))):U(i.POLYGON_OFFSET_FILL)}function vt(j){j?P(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function kt(j){j===void 0&&(j=i.TEXTURE0+st-1),q!==j&&(i.activeTexture(j),q=j)}function et(j,pt,St){St===void 0&&(q===null?St=i.TEXTURE0+st-1:St=q);let wt=B[St];wt===void 0&&(wt={type:void 0,texture:void 0},B[St]=wt),(wt.type!==j||wt.texture!==pt)&&(q!==St&&(i.activeTexture(St),q=St),i.bindTexture(j,pt||I[j]),wt.type=j,wt.texture=pt)}function Ie(){let j=B[q];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(j){Jt("WebGLState:",j)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(j){Jt("WebGLState:",j)}}function At(){try{i.texSubImage2D(...arguments)}catch(j){Jt("WebGLState:",j)}}function Ye(){try{i.texSubImage3D(...arguments)}catch(j){Jt("WebGLState:",j)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(j){Jt("WebGLState:",j)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(j){Jt("WebGLState:",j)}}function W(){try{i.texStorage2D(...arguments)}catch(j){Jt("WebGLState:",j)}}function D(){try{i.texStorage3D(...arguments)}catch(j){Jt("WebGLState:",j)}}function lt(){try{i.texImage2D(...arguments)}catch(j){Jt("WebGLState:",j)}}function Mt(){try{i.texImage3D(...arguments)}catch(j){Jt("WebGLState:",j)}}function xt(j){return d[j]!==void 0?d[j]:i.getParameter(j)}function Et(j,pt){d[j]!==pt&&(i.pixelStorei(j,pt),d[j]=pt)}function Rt(j){O.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),O.copy(j))}function mt(j){G.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),G.copy(j))}function gt(j,pt){let St=c.get(pt);St===void 0&&(St=new WeakMap,c.set(pt,St));let wt=St.get(j);wt===void 0&&(wt=i.getUniformBlockIndex(pt,j.name),i.uniformBlockBinding(pt,wt,wt),St.set(j,wt))}function Ct(j,pt,St){let Lt=c.get(pt).get(j);l[Lt]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,St),l[Lt]=St)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,B={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,b=null,E=null,C=null,T=null,w=null,_=null,A=new Zt(0,0,0),H=0,V=!1,Q=null,nt=null,K=null,tt=null,ot=null,O.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:U,bindFramebuffer:N,getBoundFramebuffer:L,drawBuffers:y,useProgram:R,setBlending:z,setMaterial:$,setFlipSided:Z,setCullFace:at,setLineWidth:ft,setPolygonOffset:yt,setScissorTest:vt,activeTexture:kt,bindTexture:et,unbindTexture:Ie,compressedTexImage2D:oe,compressedTexImage3D:Me,texImage2D:lt,texImage3D:Mt,pixelStorei:Et,getParameter:xt,updateUBOMapping:gt,uniformBlockBinding:Ct,texStorage2D:W,texStorage3D:D,texSubImage2D:At,texSubImage3D:Ye,compressedTexSubImage2D:$t,compressedTexSubImage3D:ne,scissor:Rt,viewport:mt,reset:zt}}function Ex(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,x=new FinalizationRegistry(W=>p.delete(W)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(W,D){return m?new OffscreenCanvas(W,D):jr("canvas")}function b(W,D,lt){let Mt=1,xt=ne(W);if((xt.width>lt||xt.height>lt)&&(Mt=lt/Math.max(xt.width,xt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let Et=Math.floor(Mt*xt.width),Rt=Math.floor(Mt*xt.height);u===void 0&&(u=g(Et,Rt));let mt=D?g(Et,Rt):u;return mt.width=Et,mt.height=Rt,mt.getContext("2d").drawImage(W,0,0,Et,Rt),jt("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Et+"x"+Rt+")."),mt}else return"data"in W&&jt("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),W;return W}function E(W){return W.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:W.generateMipmaps}function C(W){i.generateMipmap(W)}function T(W){return W.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?i.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(W,D,lt,Mt,xt,Et=!1){if(W!==null){if(i[W]!==void 0)return i[W];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let Rt;Mt&&(Rt=t.get("EXT_texture_norm16"),Rt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=D;if(D===i.RED&&(lt===i.FLOAT&&(mt=i.R32F),lt===i.HALF_FLOAT&&(mt=i.R16F),lt===i.UNSIGNED_BYTE&&(mt=i.R8),lt===i.UNSIGNED_SHORT&&Rt&&(mt=Rt.R16_EXT),lt===i.SHORT&&Rt&&(mt=Rt.R16_SNORM_EXT)),D===i.RED_INTEGER&&(lt===i.UNSIGNED_BYTE&&(mt=i.R8UI),lt===i.UNSIGNED_SHORT&&(mt=i.R16UI),lt===i.UNSIGNED_INT&&(mt=i.R32UI),lt===i.BYTE&&(mt=i.R8I),lt===i.SHORT&&(mt=i.R16I),lt===i.INT&&(mt=i.R32I)),D===i.RG&&(lt===i.FLOAT&&(mt=i.RG32F),lt===i.HALF_FLOAT&&(mt=i.RG16F),lt===i.UNSIGNED_BYTE&&(mt=i.RG8),lt===i.UNSIGNED_SHORT&&Rt&&(mt=Rt.RG16_EXT),lt===i.SHORT&&Rt&&(mt=Rt.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(lt===i.UNSIGNED_BYTE&&(mt=i.RG8UI),lt===i.UNSIGNED_SHORT&&(mt=i.RG16UI),lt===i.UNSIGNED_INT&&(mt=i.RG32UI),lt===i.BYTE&&(mt=i.RG8I),lt===i.SHORT&&(mt=i.RG16I),lt===i.INT&&(mt=i.RG32I)),D===i.RGB_INTEGER&&(lt===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),lt===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),lt===i.UNSIGNED_INT&&(mt=i.RGB32UI),lt===i.BYTE&&(mt=i.RGB8I),lt===i.SHORT&&(mt=i.RGB16I),lt===i.INT&&(mt=i.RGB32I)),D===i.RGBA_INTEGER&&(lt===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),lt===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),lt===i.UNSIGNED_INT&&(mt=i.RGBA32UI),lt===i.BYTE&&(mt=i.RGBA8I),lt===i.SHORT&&(mt=i.RGBA16I),lt===i.INT&&(mt=i.RGBA32I)),D===i.RGB&&(lt===i.UNSIGNED_SHORT&&Rt&&(mt=Rt.RGB16_EXT),lt===i.SHORT&&Rt&&(mt=Rt.RGB16_SNORM_EXT),lt===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),lt===i.UNSIGNED_INT_10F_11F_11F_REV&&(mt=i.R11F_G11F_B10F)),D===i.RGBA){let gt=Et?Qr:de.getTransfer(xt);lt===i.FLOAT&&(mt=i.RGBA32F),lt===i.HALF_FLOAT&&(mt=i.RGBA16F),lt===i.UNSIGNED_BYTE&&(mt=gt===Te?i.SRGB8_ALPHA8:i.RGBA8),lt===i.UNSIGNED_SHORT&&Rt&&(mt=Rt.RGBA16_EXT),lt===i.SHORT&&Rt&&(mt=Rt.RGBA16_SNORM_EXT),lt===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),lt===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function _(W,D){let lt;return W?D===null||D===oi||D===Es?lt=i.DEPTH24_STENCIL8:D===Cn?lt=i.DEPTH32F_STENCIL8:D===_r&&(lt=i.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===oi||D===Es?lt=i.DEPTH_COMPONENT24:D===Cn?lt=i.DEPTH_COMPONENT32F:D===_r&&(lt=i.DEPTH_COMPONENT16),lt}function A(W,D){return E(W)===!0||W.isFramebufferTexture&&W.minFilter!==He&&W.minFilter!==wn?Math.log2(Math.max(D.width,D.height))+1:W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?D.mipmaps.length:1}function H(W){let D=new WeakRef(W);n.get(W).__ref=D,p.add(D),x.register(W,D,D)}function V(W){let D=n.get(W).__ref;D!==void 0&&(p.delete(D),x.unregister(D))}function Q(W){K(W.target)}function nt(W){tt(W.target)}function K(W){W.removeEventListener("dispose",Q),V(W),st(W),W.isVideoTexture&&h.delete(W),W.isHTMLTexture&&d.delete(W)}function tt(W){W.removeEventListener("dispose",nt),V(W),ht(W)}function ot(){for(let W of p){let D=W.deref();D!==void 0&&(D.isRenderTarget===!0?tt(D):K(D))}p.clear(),d.clear()}function st(W){let D=n.get(W);if(D.__webglInit===void 0)return;let lt=W.source,Mt=f.get(lt);if(Mt){let xt=Mt[D.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&rt(W),Object.keys(Mt).length===0&&f.delete(lt)}n.remove(W)}function rt(W){let D=n.get(W);i.deleteTexture(D.__webglTexture);let lt=W.source,Mt=f.get(lt);delete Mt[D.__cacheKey],o.memory.textures--}function ht(W){let D=n.get(W);D.__depthDisposeCallback&&D.__depthDisposeCallback();let lt=W.depthTexture;if(lt&&lt.renderTarget===W&&K(lt),W.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(D.__webglFramebuffer[xt]))for(let Et=0;Et<D.__webglFramebuffer[xt].length;Et++)i.deleteFramebuffer(D.__webglFramebuffer[xt][Et]);else i.deleteFramebuffer(D.__webglFramebuffer[xt]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[xt])}else{if(Array.isArray(D.__webglFramebuffer))for(let xt=0;xt<D.__webglFramebuffer.length;xt++)i.deleteFramebuffer(D.__webglFramebuffer[xt]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let xt=0;xt<D.__webglColorRenderbuffer.length;xt++)D.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[xt]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Mt=W.textures;for(let xt=0,Et=Mt.length;xt<Et;xt++){let Rt=n.get(Mt[xt]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(Mt[xt])}n.remove(W)}let X=0;function q(){X=0}function B(){return X}function k(W){X=W}function J(){let W=X;return W>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,W}function O(W){let D=[];return D.push(W.wrapS),D.push(W.wrapT),D.push(W.wrapR||0),D.push(W.magFilter),D.push(W.minFilter),D.push(W.anisotropy),D.push(W.internalFormat),D.push(W.format),D.push(W.type),D.push(W.generateMipmaps),D.push(W.mipmapsAutoUpdate),D.push(W.premultiplyAlpha),D.push(W.flipY),D.push(W.unpackAlignment),D.push(W.colorSpace),D.join()}function G(W,D){let lt=n.get(W);if(W.isVideoTexture&&Ye(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&lt.__version!==W.version){let Mt=W.image;if(Mt===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{z(lt,W,D);return}}else W.isExternalTexture&&(lt.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture,i.TEXTURE0+D)}function v(W,D){let lt=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&lt.__version!==W.version){z(lt,W,D);return}else W.isExternalTexture&&(lt.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,lt.__webglTexture,i.TEXTURE0+D)}function I(W,D){let lt=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&lt.__version!==W.version){z(lt,W,D);return}e.bindTexture(i.TEXTURE_3D,lt.__webglTexture,i.TEXTURE0+D)}function P(W,D){let lt=n.get(W);if(W.version>0&&lt.__version!==W.version){$(lt,W,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture,i.TEXTURE0+D)}let U={[Ji]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},N={[He]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[Mh]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[D0]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},L={[B0]:i.NEVER,[Ph]:i.ALWAYS,[z0]:i.LESS,[Ch]:i.LEQUAL,[G0]:i.EQUAL,[Rh]:i.GEQUAL,[V0]:i.GREATER,[k0]:i.NOTEQUAL};function y(W,D){let lt=D.magFilter,Mt=D.minFilter;if(D.type===Cn&&D.format!==_i&&D.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((lt!==He||Mt!==He&&Mt!==hl)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),lt=He,Mt=Mt!==He&&Mt!==wn&&D.mipmaps.length>0?hl:He),i.texParameteri(W,i.TEXTURE_WRAP_S,U[D.wrapS]),i.texParameteri(W,i.TEXTURE_WRAP_T,U[D.wrapT]),(W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY)&&i.texParameteri(W,i.TEXTURE_WRAP_R,U[D.wrapR]),i.texParameteri(W,i.TEXTURE_MAG_FILTER,N[lt]),i.texParameteri(W,i.TEXTURE_MIN_FILTER,N[Mt]),D.compareFunction&&(i.texParameteri(W,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(W,i.TEXTURE_COMPARE_FUNC,L[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===He||D.minFilter!==Mh&&D.minFilter!==As||D.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(W,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function R(W,D){let lt=!1;W.__webglInit===void 0&&(W.__webglInit=!0,D.addEventListener("dispose",Q),H(D));let Mt=D.source,xt=f.get(Mt);xt===void 0&&(xt={},f.set(Mt,xt));let Et=O(D);if(Et!==W.__cacheKey){xt[Et]===void 0&&(xt[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,lt=!0),xt[Et].usedTimes++;let Rt=xt[W.__cacheKey];Rt!==void 0&&(xt[W.__cacheKey].usedTimes--,Rt.usedTimes===0&&rt(D)),W.__cacheKey=Et,W.__webglTexture=xt[Et].texture}return lt}function M(W,D,lt){return Math.floor(Math.floor(W/lt)/D)}function S(W,D,lt,Mt){let Et=W.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,lt,Mt,D.data);else{Et.sort((zt,j)=>zt.start-j.start);let Rt=0;for(let zt=1;zt<Et.length;zt++){let j=Et[Rt],pt=Et[zt],St=j.start+j.count,wt=M(pt.start,D.width,4),Lt=M(j.start,D.width,4);pt.start<=St+1&&wt===Lt&&M(pt.start+pt.count-1,D.width,4)===wt?j.count=Math.max(j.count,pt.start+pt.count-j.start):(++Rt,Et[Rt]=pt)}Et.length=Rt+1;let mt=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let zt=0,j=Et.length;zt<j;zt++){let pt=Et[zt],St=Math.floor(pt.start/4),wt=Math.ceil(pt.count/4),Lt=St%D.width,Nt=Math.floor(St/D.width),Qt=wt,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Nt,Qt,bt,lt,Mt,D.data)}W.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function z(W,D,lt){let Mt=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(Mt=i.TEXTURE_3D);let xt=R(W,D),Et=D.source;e.bindTexture(Mt,W.__webglTexture,i.TEXTURE0+lt);let Rt=n.get(Et);if(Et.version!==Rt.__version||xt===!0){if(e.activeTexture(i.TEXTURE0+lt),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let bt=de.getPrimaries(de.workingColorSpace),ae=D.colorSpace===li?null:de.getPrimaries(D.colorSpace),Xt=D.colorSpace===li||bt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let gt=b(D.image,!1,s.maxTextureSize);gt=$t(D,gt);let Ct=r.convert(D.format,D.colorSpace),zt=r.convert(D.type),j=w(D.internalFormat,Ct,zt,D.normalized,D.colorSpace,D.isVideoTexture);y(Mt,D);let pt,St=D.mipmaps,wt=D.isVideoTexture!==!0,Lt=Rt.__version===void 0||xt===!0,Nt=Et.dataReady,Qt=A(D,gt);if(D.isDepthTexture)j=_(D.format===Mi,D.type),Lt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,j,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,j,gt.width,gt.height,0,Ct,zt,null));else if(D.isDataTexture)if(St.length>0){wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Qt,j,St[0].width,St[0].height);for(let bt=0,ae=St.length;bt<ae;bt++)pt=St[bt],wt?Nt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,pt.width,pt.height,Ct,zt,pt.data):e.texImage2D(i.TEXTURE_2D,bt,j,pt.width,pt.height,0,Ct,zt,pt.data);D.generateMipmaps=!1}else wt?(Lt&&e.texStorage2D(i.TEXTURE_2D,Qt,j,gt.width,gt.height),Nt&&S(D,gt,Ct,zt)):e.texImage2D(i.TEXTURE_2D,0,j,gt.width,gt.height,0,Ct,zt,gt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){wt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,j,St[0].width,St[0].height,gt.depth);for(let bt=0,ae=St.length;bt<ae;bt++)if(pt=St[bt],D.format!==ai)if(Ct!==null)if(wt){if(Nt)if(D.layerUpdates.size>0){let Xt=Oh(pt.width,pt.height,D.format,D.type);for(let Dt of D.layerUpdates){let ce=pt.data.subarray(Dt*Xt/pt.data.BYTES_PER_ELEMENT,(Dt+1)*Xt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Dt,pt.width,pt.height,1,Ct,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,pt.width,pt.height,gt.depth,Ct,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,j,pt.width,pt.height,gt.depth,0,pt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,pt.width,pt.height,gt.depth,Ct,zt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,j,pt.width,pt.height,gt.depth,0,Ct,zt,pt.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{wt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Qt,j,St[0].width,St[0].height);for(let bt=0,ae=St.length;bt<ae;bt++)pt=St[bt],D.format!==ai?Ct!==null?wt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,pt.width,pt.height,Ct,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,j,pt.width,pt.height,0,pt.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Nt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,pt.width,pt.height,Ct,zt,pt.data):e.texImage2D(i.TEXTURE_2D,bt,j,pt.width,pt.height,0,Ct,zt,pt.data)}else if(D.isDataArrayTexture)if(wt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,j,gt.width,gt.height,gt.depth),Nt)if(D.layerUpdates.size>0){let bt=Oh(gt.width,gt.height,D.format,D.type);for(let ae of D.layerUpdates){let Xt=gt.data.subarray(ae*bt/gt.data.BYTES_PER_ELEMENT,(ae+1)*bt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,gt.width,gt.height,1,Ct,zt,Xt)}D.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,zt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,gt.width,gt.height,gt.depth,0,Ct,zt,gt.data);else if(D.isData3DTexture)wt?(Lt&&e.texStorage3D(i.TEXTURE_3D,Qt,j,gt.width,gt.height,gt.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,zt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,j,gt.width,gt.height,gt.depth,0,Ct,zt,gt.data);else if(D.isFramebufferTexture){if(Lt)if(wt)e.texStorage2D(i.TEXTURE_2D,Qt,j,gt.width,gt.height);else{let bt=gt.width,ae=gt.height;for(let Xt=0;Xt<Qt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,j,bt,ae,0,Ct,zt,null),bt>>=1,ae>>=1}}else if(D.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let bt=i.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==bt){bt.appendChild(gt),d.add(D),bt.onpaint=ce=>{let Ke=ce.changedElements;for(let $n of d)Ke.includes($n.image)&&($n.needsUpdate=!0)},bt.requestPaint();return}let ae;try{ae=bt.getElementImageDefaultSize(gt)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;bt.requestPaint();return}let Xt=Math.ceil(ae.width),Dt=Math.ceil(ae.height);if(Xt===0||Dt===0)return;(Lt||W.__width!==Xt||W.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),W.__width=Xt,W.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:Xt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(wt&&Lt){let bt=ne(St[0]);e.texStorage2D(i.TEXTURE_2D,Qt,j,bt.width,bt.height)}for(let bt=0,ae=St.length;bt<ae;bt++)pt=St[bt],wt?Nt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Ct,zt,pt):e.texImage2D(i.TEXTURE_2D,bt,j,Ct,zt,pt);D.generateMipmaps=!1}else if(wt){if(Lt){let bt=ne(gt);e.texStorage2D(i.TEXTURE_2D,Qt,j,bt.width,bt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,zt,gt)}else e.texImage2D(i.TEXTURE_2D,0,j,Ct,zt,gt);E(D)&&D.mipmapsAutoUpdate===!0&&C(Mt),Rt.__version=Et.version,D.onUpdate&&D.onUpdate(D)}W.__version=D.version}function $(W,D,lt){if(D.image.length!==6)return;let Mt=R(W,D),xt=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+lt);let Et=n.get(xt);if(xt.version!==Et.__version||Mt===!0){e.activeTexture(i.TEXTURE0+lt);let Rt=de.getPrimaries(de.workingColorSpace),mt=D.colorSpace===li?null:de.getPrimaries(D.colorSpace),gt=D.colorSpace===li||Rt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Ct=D.isCompressedTexture||D.image[0].isCompressedTexture,zt=D.image[0]&&D.image[0].isDataTexture,j=[];for(let Dt=0;Dt<6;Dt++)!Ct&&!zt?j[Dt]=b(D.image[Dt],!0,s.maxCubemapSize):j[Dt]=zt?D.image[Dt].image:D.image[Dt],j[Dt]=$t(D,j[Dt]);let pt=j[0],St=r.convert(D.format,D.colorSpace),wt=r.convert(D.type),Lt=w(D.internalFormat,St,wt,D.normalized,D.colorSpace),Nt=D.isVideoTexture!==!0,Qt=Et.__version===void 0||Mt===!0,bt=xt.dataReady,ae=A(D,pt);y(i.TEXTURE_CUBE_MAP,D);let Xt;if(D.isDepthTexture){if(Lt=_(D.format===Mi,D.type),Qt)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,pt.width,pt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,pt.width,pt.height,0,St,wt,null)}else if(Ct){Nt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Lt,pt.width,pt.height);for(let Dt=0;Dt<6;Dt++){Xt=j[Dt].mipmaps;for(let ce=0;ce<Xt.length;ce++){let Ke=Xt[ce];D.format!==ai?St!==null?Nt?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce,0,0,Ke.width,Ke.height,St,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce,Lt,Ke.width,Ke.height,0,Ke.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce,0,0,Ke.width,Ke.height,St,wt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce,Lt,Ke.width,Ke.height,0,St,wt,Ke.data)}}}else{if(Xt=D.mipmaps,Nt&&Qt){Xt.length>0&&ae++;let Dt=ne(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Lt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(zt){Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,j[Dt].width,j[Dt].height,St,wt,j[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,j[Dt].width,j[Dt].height,0,St,wt,j[Dt].data);for(let ce=0;ce<Xt.length;ce++){let $n=Xt[ce].image[Dt].image;Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce+1,0,0,$n.width,$n.height,St,wt,$n.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce+1,Lt,$n.width,$n.height,0,St,wt,$n.data)}}else{Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,St,wt,j[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Lt,St,wt,j[Dt]);for(let ce=0;ce<Xt.length;ce++){let Ke=Xt[ce];Nt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce+1,0,0,St,wt,Ke.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ce+1,Lt,St,wt,Ke.image[Dt])}}}E(D)&&D.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Et.__version=xt.version,D.onUpdate&&D.onUpdate(D)}W.__version=D.version}function Z(W,D,lt,Mt,xt,Et){let Rt=r.convert(lt.format,lt.colorSpace),mt=r.convert(lt.type),gt=w(lt.internalFormat,Rt,mt,lt.normalized,lt.colorSpace),Ct=n.get(D),zt=n.get(lt);if(zt.__renderTarget=D,!Ct.__hasExternalTextures){let j=Math.max(1,D.width>>Et),pt=Math.max(1,D.height>>Et);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,Et,gt,j,pt,D.depth,0,Rt,mt,null):e.texImage2D(xt,Et,gt,j,pt,0,Rt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,W),At(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,xt,zt.__webglTexture,0,Me(D)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,xt,zt.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(W,D,lt){if(i.bindRenderbuffer(i.RENDERBUFFER,W),D.depthBuffer){let Mt=D.depthTexture,xt=Mt&&Mt.isDepthTexture?Mt.type:null,Et=_(D.stencilBuffer,xt),Rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(D),Et,D.width,D.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(D),Et,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Et,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,W)}else{let Mt=D.textures;for(let xt=0;xt<Mt.length;xt++){let Et=Mt[xt],Rt=r.convert(Et.format,Et.colorSpace),mt=r.convert(Et.type),gt=w(Et.internalFormat,Rt,mt,Et.normalized,Et.colorSpace);At(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(D),gt,D.width,D.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(D),gt,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,gt,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(W,D,lt){let Mt=D.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,W),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=n.get(D.depthTexture);xt.__renderTarget=D;let Et=Mt?D.depthTexture.image[0]:D.depthTexture.image;(!xt.__webglTexture||Et.width!==D.width||Et.height!==D.height)&&(Et.width=D.width,Et.height=D.height,D.depthTexture.needsUpdate=!0),Mt?P(D.depthTexture,0):G(D.depthTexture,0);let Rt=xt.__webglTexture,mt=Me(D),gt=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+lt:i.TEXTURE_2D,Ct=D.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===_i)At(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,gt,Rt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,gt,Rt,0);else if(D.depthTexture.format===Mi)At(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,gt,Rt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,gt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(W){let D=n.get(W),lt=W.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==W.depthTexture){let Mt=W.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),Mt){let xt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,Mt.removeEventListener("dispose",xt)};Mt.addEventListener("dispose",xt),D.__depthDisposeCallback=xt}D.__boundDepthTexture=Mt}if(W.depthTexture&&!D.__autoAllocateDepthBuffer)if(lt)for(let Mt=0;Mt<6;Mt++)ft(D.__webglFramebuffer[Mt],W,Mt);else W.texture.mipmaps.length>0?ft(D.__webglFramebuffer[0],W,0):ft(D.__webglFramebuffer,W,0);else if(lt){D.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[Mt]),D.__webglDepthbuffer[Mt]===void 0)D.__webglDepthbuffer[Mt]=i.createRenderbuffer(),at(D.__webglDepthbuffer[Mt],W,!1);else{let xt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=D.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Et)}}else if(W.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),at(D.__webglDepthbuffer,W,!1);else{let xt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(W,D,lt){let Mt=n.get(W);D!==void 0&&Z(Mt.__webglFramebuffer,W,W.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),lt!==void 0&&yt(W)}function kt(W){let D=W.texture,lt=n.get(W),Mt=n.get(D);W.addEventListener("dispose",nt),H(W);let xt=W.textures,Et=W.isWebGLCubeRenderTarget===!0,Rt=xt.length>1;if(Rt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=D.version,o.memory.textures++),Et){lt.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(D.mipmaps.length>0){lt.__webglFramebuffer[mt]=[];for(let gt=0;gt<D.mipmaps.length;gt++)lt.__webglFramebuffer[mt][gt]=i.createFramebuffer()}else lt.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(D.mipmaps.length>0){lt.__webglFramebuffer=[];for(let mt=0;mt<D.mipmaps.length;mt++)lt.__webglFramebuffer[mt]=i.createFramebuffer()}else lt.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let mt=0,gt=xt.length;mt<gt;mt++){let Ct=n.get(xt[mt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(W.samples>0&&At(W)===!1){lt.__webglMultisampledFramebuffer=i.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let mt=0;mt<xt.length;mt++){let gt=xt[mt];lt.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,lt.__webglColorRenderbuffer[mt]);let Ct=r.convert(gt.format,gt.colorSpace),zt=r.convert(gt.type),j=w(gt.internalFormat,Ct,zt,gt.normalized,gt.colorSpace,W.isXRRenderTarget===!0),pt=Me(W);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,j,W.width,W.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),W.depthBuffer&&(lt.__webglDepthRenderbuffer=i.createRenderbuffer(),at(lt.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),y(i.TEXTURE_CUBE_MAP,D);for(let mt=0;mt<6;mt++)if(D.mipmaps.length>0)for(let gt=0;gt<D.mipmaps.length;gt++)Z(lt.__webglFramebuffer[mt][gt],W,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,gt);else Z(lt.__webglFramebuffer[mt],W,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);E(D)?C(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let mt=0,gt=xt.length;mt<gt;mt++){let Ct=xt[mt],zt=n.get(Ct),j=i.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(j=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,zt.__webglTexture),y(j,Ct),Z(lt.__webglFramebuffer,W,Ct,i.COLOR_ATTACHMENT0+mt,j,0),E(Ct)&&C(j)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(mt=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Mt.__webglTexture),y(mt,D),D.mipmaps.length>0)for(let gt=0;gt<D.mipmaps.length;gt++)Z(lt.__webglFramebuffer[gt],W,D,i.COLOR_ATTACHMENT0,mt,gt);else Z(lt.__webglFramebuffer,W,D,i.COLOR_ATTACHMENT0,mt,0);E(D)?C(mt):D.mipmaps.length>0&&i.texParameteri(mt,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),e.unbindTexture()}W.depthBuffer&&yt(W)}function et(W){let D=W.textures;for(let lt=0,Mt=D.length;lt<Mt;lt++){let xt=D[lt];if(E(xt)&&xt.mipmapsAutoUpdate===!0){let Et=T(W),Rt=n.get(xt).__webglTexture;e.bindTexture(Et,Rt),C(Et),e.unbindTexture()}}}let Ie=[];function oe(W){if(W.samples>0){if(At(W)===!1){let D=W.textures,lt=W.width,Mt=W.height,xt=i.COLOR_BUFFER_BIT,Et=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(W),mt=D.length>1;if(mt)for(let Ct=0;Ct<D.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),W.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ct=0;Ct<D.length;Ct++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ct]);let zt=n.get(D[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,lt,Mt,0,0,lt,Mt,xt,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+Ct),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&Ie.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Ct=0;Ct<D.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ct]);let zt=n.get(D[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&l){let D=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Me(W){return Math.min(s.maxSamples,W.samples)}function At(W){let D=n.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ye(W){let D=o.render.frame;h.get(W)!==D&&(h.set(W,D),W.update())}function $t(W,D){let lt=W.colorSpace,Mt=W.format,xt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||lt!==$r&&lt!==li&&(de.getTransfer(lt)===Te?(Mt!==ai||xt!==Ln)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",lt)),D}function ne(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(c.width=W.naturalWidth||W.width,c.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(c.width=W.displayWidth,c.height=W.displayHeight):(c.width=W.width,c.height=W.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=q,this.getTextureUnits=B,this.setTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=v,this.setTexture3D=I,this.setTextureCube=P,this.rebindTextures=vt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=At,this.dispose=ot}function Cx(i,t){function e(n,s=li){let r,o=de.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sh)return i.BYTE;if(n===bh)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===nn)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Eh)return i.RGB;if(n===ai)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===is)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Do||n===Uo||n===Fo||n===Oo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===vl||n===yl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===bl||n===Tl||n===wl||n===Al||n===Bo||n===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===bl)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return r.COMPRESSED_RG11_EAC;if(n===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===Gl||n===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kl||n===Hl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kl)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===ql||n===zo||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new je({vertexShader:Rx,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends xi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Yh,g={},b=e.getContextAttributes(),E=null,C=null,T=[],w=[],_=new _t,A=null,H=null,V=new xn;V.viewport=new Pe;let Q=new xn;Q.viewport=new Pe;let nt=[V,Q],K=new cl,tt=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let G=T[O];return G===void 0&&(G=new nr,T[O]=G),G.getTargetRaySpace()},this.getControllerGrip=function(O){let G=T[O];return G===void 0&&(G=new nr,T[O]=G),G.getGripSpace()},this.getHand=function(O){let G=T[O];return G===void 0&&(G=new nr,T[O]=G),G.getHandSpace()};function st(O){let G=w.indexOf(O.inputSource);if(G===-1)return;let v=T[G];v!==void 0&&(v.update(O.inputSource,O.frame,c||o),v.dispatchEvent({type:O.type,data:O.inputSource}))}function rt(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",ht);for(let O=0;O<T.length;O++){let G=w[O];G!==null&&(w[O]=null,T[O].disconnect(G))}tt=null,ot=null,m.reset();for(let O in g)delete g[O];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,C=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(_.width,_.height,!1),H!==null){let O=H.camera;O.fov=H.fov,O.zoom=H.zoom,O.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",ht),b.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let v=null,I=null,P=null;b.depth&&(P=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,v=b.stencil?Mi:_i,I=b.stencil?Es:oi);let U={colorFormat:e.RGBA8,depthFormat:P,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(U),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),C=new Je(u.textureWidth,u.textureHeight,{format:ai,type:Ln,depthTexture:new Di(u.textureWidth,u.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,v),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let v={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,v),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),C=new Je(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ht(O){for(let G=0;G<O.removed.length;G++){let v=O.removed[G],I=w.indexOf(v);I>=0&&(w[I]=null,T[I].disconnect(v))}for(let G=0;G<O.added.length;G++){let v=O.added[G],I=w.indexOf(v);if(I===-1){for(let U=0;U<T.length;U++)if(U>=w.length){w.push(v),I=U;break}else if(w[U]===null){w[U]=v,I=U;break}if(I===-1)break}let P=T[I];P&&P.connect(v)}}function X(O,G){G===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(G.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let G=O.near,v=O.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(v=m.depthFar)),K.near=Q.near=V.near=G,K.far=Q.far=V.far=v,(tt!==K.near||ot!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),tt=K.near,ot=K.far),K.layers.mask=O.layers.mask|6,V.layers.mask=K.layers.mask&-5,Q.layers.mask=K.layers.mask&-3;let I=O.parent,P=K.cameras;X(K,I);for(let U=0;U<P.length;U++)X(P[U],I);K.projectionMatrix.copy(V.projectionMatrix),K.projectionMatrixInverse.copy(V.projectionMatrixInverse),H===null&&O.isPerspectiveCamera&&(H={camera:O,fov:O.fov,zoom:O.zoom}),q(O,K,I)};function q(O,G,v){v===null?O.matrix.copy(G.matrixWorld):(O.matrix.copy(v.matrixWorld),O.matrix.invert(),O.matrix.multiply(G.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Va*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(O){l=O,u!==null&&(u.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(O){return g[O]};let B=null;function k(O,G){if(h=G.getViewerPose(c||o),p=G,h!==null){let v=h.views;f!==null&&(t.setRenderTargetFramebuffer(C,f.framebuffer),t.setRenderTarget(C));let I=!1;v.length!==K.cameras.length&&(K.cameras.length=0,I=!0);for(let L=0;L<v.length;L++){let y=v[L],R=null;if(f!==null)R=f.getViewport(y);else{let S=d.getViewSubImage(u,y);R=S.viewport,L===0&&(t.setRenderTargetTextures(C,S.colorTexture,S.depthStencilTexture),t.setRenderTarget(C))}let M=nt[L];M===void 0&&(M=new xn,M.layers.enable(L),M.viewport=new Pe,nt[L]=M),M.matrix.fromArray(y.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.projectionMatrix.fromArray(y.projectionMatrix),M.projectionMatrixInverse.copy(M.projectionMatrix).invert(),M.viewport.set(R.x,R.y,R.width,R.height),L===0&&(K.matrix.copy(M.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),I===!0&&K.cameras.push(M)}let P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let L=d.getDepthInformation(v[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(P&&P.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let L=0;L<v.length;L++){let y=v[L].camera;if(y){let R=g[y];R||(R=new co,g[y]=R);let M=d.getCameraImage(y);R.sourceTexture=M}}}}for(let v=0;v<T.length;v++){let I=w[v],P=T[v];I!==null&&P!==void 0&&P.update(I,G,c||o)}B&&B(O,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),p=null}let J=new wf;J.setAnimationLoop(k),this.setAnimationLoop=function(O){B=O},this.dispose=function(){}}},Ix=new pe,Uf=new ie;Uf.set(-1,0,0,0,1,0,0,0,1);function Lx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Dh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,E,C){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,C)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,b,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),E=b.envMap,C=b.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(C)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Uf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nx(i,t,e,n){let s={},r={};function o(b,E){let C=E.program;n.uniformBlockBinding(b,C,s[b.id])}function a(b,E){let C=s[b.id];C===void 0&&(p(b),C=l(b),s[b.id]=C,b.addEventListener("dispose",m));let T=E.program;n.updateUBOMapping(b,T);let w=t.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let E=i.createBuffer(),C=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(b){let E=s[b.id],C=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,_=C.length;w<_;w++){let A=C[w];if(Array.isArray(A))for(let H=0,V=A.length;H<V;H++)h(A[H],w,H,T);else h(A,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,E,C,T){if(u(b,E,C,T)===!0){let w=b.__offset,_=b.value;if(Array.isArray(_)){let A=0;for(let H=0;H<_.length;H++){let V=_[H],Q=x(V,!0);d(V,b.__data,A),A+=Q.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,b.__data)}}function d(b,E,C){typeof b=="number"||typeof b=="boolean"?E[C]=b:b.isMatrix3?(E[C]=b.elements[0],E[C+1]=b.elements[1],E[C+2]=b.elements[2],E[C+3]=0,E[C+4]=b.elements[3],E[C+5]=b.elements[4],E[C+6]=b.elements[5],E[C+7]=0,E[C+8]=b.elements[6],E[C+9]=b.elements[7],E[C+10]=b.elements[8],E[C+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-C),C):b.toArray(E,C)}function u(b,E,C,T){let w=b.value,_=E+"_"+C;if(Array.isArray(w)){T[_]===void 0&&(T[_]=[]);let A=T[_],H=!1;for(let V=0;V<w.length;V++)f(w[V],A,V)===!0&&(H=!0);return H}return f(w,T,_)}function f(b,E,C){if(E[C]===void 0)return typeof b=="number"||typeof b=="boolean"?E[C]=b:ArrayBuffer.isView(b)?E[C]=b.slice():E[C]=b.clone(),!0;{let T=E[C];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return E[C]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function p(b){let E=b.uniforms,C=0,T=16;for(let _=0,A=E.length;_<A;_++){let H=Array.isArray(E[_])?E[_]:[E[_]];for(let V=0,Q=H.length;V<Q;V++){let nt=H[V],K=Array.isArray(nt.value)?nt.value:[nt.value],tt=Array.isArray(E[_])||Array.isArray(nt.value),ot=C;for(let rt=0,ht=K.length;rt<ht;rt++){let X=K[rt],q=x(X,tt),B=C%T,k=B%q.boundary,J=B+k;C+=k,J!==0&&T-J<q.storage&&(C+=T-J),rt===0&&(ot=C),C+=q.storage}let st=nt.type==="int"?Int32Array:nt.type==="uint"?Uint32Array:Float32Array;nt.__data=new st((C-ot)/Float32Array.BYTES_PER_ELEMENT),nt.__offset=ot}}let w=C%T;return w>0&&(C+=T-w),b.__size=C,b.__cache={},this}function x(b,E){let C={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(C.boundary=4,C.storage=4):b.isVector2?(C.boundary=8,C.storage=8):b.isVector3||b.isColor?(C.boundary=16,C.storage=12):b.isVector4?(C.boundary=16,C.storage=16):b.isMatrix3?(C.boundary=16,C.storage=48):b.isMatrix4?(C.boundary=16,C.storage=64):b.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(C.boundary=16,C.storage=b.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function m(b){let E=b.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:g}}var Dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function Ux(){return Si===null&&(Si=new ro(Dx,16,16,is,nn),Si.name="DFG_LUT",Si.minFilter=wn,Si.magFilter=wn,Si.wrapS=mi,Si.wrapT=mi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var ec=class{constructor(t={}){let{canvas:e=H0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ln}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([_l,gl,ml]),g=new Set([Ln,oi,_r,Es,fl,dl]),b=new Uint32Array(4),E=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,_=[],A=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let V=this,Q=!1,nt=null,K=null,tt=null,ot=null;this._outputColorSpace=Be;let st=0,rt=0,ht=null,X=-1,q=null,B=new Pe,k=new Pe,J=null,O=new Zt(0),G=0,v=e.width,I=e.height,P=1,U=null,N=null,L=new Pe(0,0,v,I),y=new Pe(0,0,v,I),R=!1,M=new $i,S=new Xa,z=!1,$=!1,Z=new pe,at=new Y,ft=new Pe,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function kt(){return ht===null?P:1}let et=n;function Ie(F,it){return e.getContext(F,it)}let oe,Me,At,Ye,$t,ne,W,D,lt,Mt,xt,Et,Rt,mt,gt,Ct,zt,j,pt,St,wt,Lt,Nt;try{let F={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),et===null){let it="webgl2";if(et=Ie(it,F),et===null)throw Ie(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(F){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Jt("WebGLRenderer: "+F.message),F}function Qt(){oe=new q1(et),oe.init(),wt=new Cx(et,oe),Me=new U1(et,oe,t,wt),At=new Ax(et,oe),Me.reversedDepthBuffer&&u&&At.buffers.depth.setReversed(!0),K=et.createFramebuffer(),tt=et.createFramebuffer(),ot=et.createFramebuffer(),Ye=new J1(et),$t=new fx,ne=new Ex(et,oe,At,$t,Me,wt,Ye),W=new X1(V),D=new Zp(et),Lt=new N1(et,D),lt=new Y1(et,D,Ye,Lt),Mt=new $1(et,lt,D,Lt,Ye),j=new K1(et,Me,ne),gt=new F1($t),xt=new ux(V,W,oe,Me,Lt,gt),Et=new Lx(V,$t),Rt=new px,mt=new yx(oe),zt=new L1(V,W,At,Mt,p,l),Ct=new wx(V,Mt,Me),Nt=new Nx(et,Ye,Me,At),pt=new D1(et,oe,Ye),St=new Z1(et,oe,Ye),Ye.programs=xt.programs,V.capabilities=Me,V.extensions=oe,V.properties=$t,V.renderLists=Rt,V.shadowMap=Ct,V.state=At,V.info=Ye}x!==Ln&&(H=new j1(x,e.width,e.height,a,s,r));let bt=new Zh(V,et);this.xr=bt,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let F=oe.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=oe.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(F){F===void 0||F===P||(P=F,this.setSize(v,I,!1))},this.getSize=function(F){return F.set(v,I)},this.setSize=function(F,it,dt=!0){if(bt.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}v=F,I=it,e.width=Math.floor(F*P),e.height=Math.floor(it*P),dt===!0&&(e.style.width=F+"px",e.style.height=it+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,F,it)},this.getDrawingBufferSize=function(F){return F.set(v*P,I*P).floor()},this.setDrawingBufferSize=function(F,it,dt){v=F,I=it,P=dt,e.width=Math.floor(F*dt),e.height=Math.floor(it*dt),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,F,it)},this.setEffects=function(F){if(x===Ln){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let it=0;it<F.length;it++)if(F[it].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(B)},this.getViewport=function(F){return F.copy(L)},this.setViewport=function(F,it,dt,ct){F.isVector4?L.set(F.x,F.y,F.z,F.w):L.set(F,it,dt,ct),At.viewport(B.copy(L).multiplyScalar(kt()).round())},this.getScissor=function(F){return F.copy(y)},this.setScissor=function(F,it,dt,ct){F.isVector4?y.set(F.x,F.y,F.z,F.w):y.set(F,it,dt,ct),At.scissor(k.copy(y).multiplyScalar(kt()).round())},this.getScissorTest=function(){return R},this.setScissorTest=function(F){At.setScissorTest(R=F)},this.setOpaqueSort=function(F){U=F},this.setTransparentSort=function(F){N=F},this.getClearColor=function(F){return F.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(F=!0,it=!0,dt=!0){let ct=0;if(F){let ut=!1;if(ht!==null){let Pt=ht.texture.format;ut=m.has(Pt)}if(ut){let Pt=ht.texture.type,Gt=g.has(Pt),It=zt.getClearColor(),Ft=zt.getClearAlpha(),Yt=It.r,ee=It.g,_e=It.b;Gt?(b[0]=Yt,b[1]=ee,b[2]=_e,b[3]=Ft,et.clearBufferuiv(et.COLOR,0,b)):(E[0]=Yt,E[1]=ee,E[2]=_e,E[3]=Ft,et.clearBufferiv(et.COLOR,0,E))}else ct|=et.COLOR_BUFFER_BIT}it&&(ct|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(ct|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&et.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),nt=F},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),H!==null&&H.dispose(),zt.dispose(),Rt.dispose(),mt.dispose(),ne.dispose(),$t.dispose(),W.dispose(),Mt.dispose(),lt.dispose(),Lt.dispose(),Nt.dispose(),xt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",gu),bt.removeEventListener("sessionend",_u),fs.stop()};function ae(F){F.preventDefault(),to("WebGLRenderer: Context Lost."),Q=!0}function Xt(){to("WebGLRenderer: Context Restored."),Q=!1;let F=Ye.autoReset,it=Ct.enabled,dt=Ct.autoUpdate,ct=Ct.needsUpdate,ut=Ct.type;Qt(),Ye.autoReset=F,Ct.enabled=it,Ct.autoUpdate=dt,Ct.needsUpdate=ct,Ct.type=ut}function Dt(F){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function ce(F){let it=F.target;it.removeEventListener("dispose",ce),Ke(it)}function Ke(F){$n(F),$t.remove(F)}function $n(F){let it=$t.get(F).programs;it!==void 0&&(it.forEach(function(dt){xt.releaseProgram(dt)}),(F.isShaderMaterial||F.isNodeMaterial)&&xt.releaseShaderCache(F))}this.renderBufferDirect=function(F,it,dt,ct,ut,Pt){it===null&&(it=yt);let Gt=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,It=Cd(F,it,dt,ct,ut);At.setMaterial(ct,Gt);let Ft=dt.index,Yt=1;if(ct.wireframe===!0){if(Ft=lt.getWireframeAttribute(dt),Ft===void 0)return;Yt=2}let ee=dt.drawRange,_e=dt.attributes.position,Ht=ee.start*Yt,fe=(ee.start+ee.count)*Yt;Pt!==null&&(Ht=Math.max(Ht,Pt.start*Yt),fe=Math.min(fe,(Pt.start+Pt.count)*Yt)),Ft!==null?(Ht=Math.max(Ht,0),fe=Math.min(fe,Ft.count)):_e!=null&&(Ht=Math.max(Ht,0),fe=Math.min(fe,_e.count));let Ze=fe-Ht;if(Ze<0||Ze===1/0)return;Lt.setup(ut,ct,It,dt,Ft);let Le,Re=pt;if(Ft!==null&&(Le=D.get(Ft),Re=St,Re.setIndex(Le)),ut.isMesh)ct.wireframe===!0?(At.setLineWidth(ct.wireframeLinewidth*kt()),Re.setMode(et.LINES)):Re.setMode(et.TRIANGLES);else if(ut.isLine){let pn=ct.linewidth;pn===void 0&&(pn=1),At.setLineWidth(pn*kt()),ut.isLineSegments?Re.setMode(et.LINES):ut.isLineLoop?Re.setMode(et.LINE_LOOP):Re.setMode(et.LINE_STRIP)}else ut.isPoints?Re.setMode(et.POINTS):ut.isSprite&&Re.setMode(et.TRIANGLES);if(ut.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Re.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let pn=ut._multiDrawStarts,Vt=ut._multiDrawCounts,bn=ut._multiDrawCount,we=Ft?D.get(Ft).bytesPerElement:1,ds=$t.get(ct).currentProgram.getUniforms();for(let mn=0;mn<bn;mn++)ds.setValue(et,"_gl_DrawID",mn),Re.render(pn[mn]/we,Vt[mn])}else if(ut.isInstancedMesh)Re.renderInstances(Ht,Ze,ut.count);else if(dt.isInstancedBufferGeometry){let pn=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Vt=Math.min(dt.instanceCount,pn);Re.renderInstances(Ht,Ze,Vt)}else Re.render(Ht,Ze)};function mu(F,it,dt,ct){nt!==null&&F.isNodeMaterial&&nt.setObject(ct,F),z===!0&&gt.setState(F,dt,!1),F.transparent===!0&&F.side===ve&&F.forceSinglePass===!1?(F.side=un,F.needsUpdate=!0,Or(F,it,ct),F.side=Yn,F.needsUpdate=!0,Or(F,it,ct),F.side=ve):Or(F,it,ct)}this.compile=function(F,it,dt=null){dt===null&&(dt=F),nt!==null&&nt.renderStart(F,it,dt),w=mt.get(dt),w.init(it),A.push(w),dt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(it.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),F!==dt&&F.traverseVisible(function(ut){ut.isLight&&ut.layers.test(it.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),w.setupLights(),nt!==null&&nt.updateLights(w.state.lightsArray),$=this.localClippingEnabled,z=gt.init(this.clippingPlanes,$),z===!0&&gt.setGlobalState(this.clippingPlanes,it),nt!==null&&Ct.render(w.state.shadowsArray,dt,it);let ct=new Set;return F.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Pt=ut.material;if(Pt)if(Array.isArray(Pt))for(let Gt=0;Gt<Pt.length;Gt++){let It=Pt[Gt];mu(It,dt,it,ut),ct.add(It)}else mu(Pt,dt,it,ut),ct.add(Pt)}),w=A.pop(),nt!==null&&nt.renderEnd(),ct},this.compileAsync=function(F,it,dt=null){let ct=this.compile(F,it,dt);return new Promise(ut=>{function Pt(){if(ct.forEach(function(Gt){let Ft=$t.get(Gt).currentProgram;(Ft===void 0||Ft.isReady())&&ct.delete(Gt)}),ct.size===0){ut(F);return}setTimeout(Pt,10)}oe.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Ac=null;function Ad(F){Ac&&Ac(F)}function gu(){fs.stop()}function _u(){fs.start()}let fs=new wf;fs.setAnimationLoop(Ad),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(F){Ac=F,bt.setAnimationLoop(F),F===null?fs.stop():fs.start()},bt.addEventListener("sessionstart",gu),bt.addEventListener("sessionend",_u),this.render=function(F,it){if(it!==void 0&&it.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Q===!0)return;nt!==null&&nt.renderStart(F,it);let dt=bt.enabled===!0&&bt.isPresenting===!0,ct=H!==null&&(ht===null||dt)&&H.begin(V,ht);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(it),it=bt.getCamera()),F.isScene===!0&&F.onBeforeRender(V,F,it,ht),w=mt.get(F,A.length),w.init(it),w.state.textureUnits=ne.getTextureUnits(),A.push(w),Z.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?S.setFromArrayCamera(it):M.setFromProjectionMatrix(Z,Wn,it.reversedDepth),$=this.localClippingEnabled,z=gt.init(this.clippingPlanes,$),T=Rt.get(F,_.length),T.init(),_.push(T),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Gt=V.xr.getDepthSensingMesh();Gt!==null&&Ec(Gt,it,-1/0,V.sortObjects)}Ec(F,it,0,V.sortObjects),T.finish(),nt!==null&&nt.updateLights(w.state.lightsArray),V.sortObjects===!0&&T.sort(U,N),vt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,vt&&zt.addToRenderList(T,F),this.info.autoReset===!0&&this.info.reset(),z===!0&&gt.beginShadows();let ut=w.state.shadowsArray;if(Ct.render(ut,F,it),z===!0&&gt.endShadows(),(ct&&H.hasRenderPass())===!1){let Gt=T.opaque,It=T.transmissive;if(w.setupLights(),it.isArrayCamera){let Ft=it.cameras;if(It.length>0)for(let Yt=0,ee=Ft.length;Yt<ee;Yt++){let _e=Ft[Yt];vu(Gt,It,F,_e)}vt&&zt.render(F);for(let Yt=0,ee=Ft.length;Yt<ee;Yt++){let _e=Ft[Yt];xu(T,F,_e,_e.viewport)}}else It.length>0&&vu(Gt,It,F,it),vt&&zt.render(F),xu(T,F,it)}ht!==null&&rt===0&&(ne.updateMultisampleRenderTarget(ht),ne.updateRenderTargetMipmap(ht)),ct&&H.end(V),F.isScene===!0&&F.onAfterRender(V,F,it),Lt.resetDefaultState(),X=-1,q=null,A.pop(),A.length>0?(w=A[A.length-1],ne.setTextureUnits(w.state.textureUnits),z===!0&&gt.setGlobalState(V.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,nt!==null&&nt.renderEnd()};function Ec(F,it,dt,ct){if(F.visible===!1)return;if(F.layers.test(it.layers)){if(F.isGroup)dt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(it);else if(F.isLight)w.pushLight(F),F.castShadow&&w.pushShadow(F);else if(F.isSprite){let Gt=it.isArrayCamera?S:M;if(!F.frustumCulled||F.intersectsFrustum(Gt)){ct&&ft.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Z);let It=Mt.update(F),Ft=F.material;Ft.visible&&T.push(F,It,Ft,dt,ft.z,null,it)}}else if(F.isMesh||F.isLine||F.isPoints){let Gt=it.isArrayCamera?S:M;if(!F.frustumCulled||F.intersectsFrustum(Gt)){let It=Mt.update(F),Ft=F.material;if(ct&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ft.copy(F.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),ft.copy(It.boundingSphere.center)),ft.applyMatrix4(F.matrixWorld).applyMatrix4(Z)),Array.isArray(Ft)){let Yt=It.groups;for(let ee=0,_e=Yt.length;ee<_e;ee++){let Ht=Yt[ee],fe=Ft[Ht.materialIndex];fe&&fe.visible&&T.push(F,It,fe,dt,ft.z,Ht,it)}}else Ft.visible&&T.push(F,It,Ft,dt,ft.z,null,it)}}}let Pt=F.children;for(let Gt=0,It=Pt.length;Gt<It;Gt++)Ec(Pt[Gt],it,dt,ct)}function xu(F,it,dt,ct){let{opaque:ut,transmissive:Pt,transparent:Gt}=F;w.setupLightsView(dt),z===!0&&gt.setGlobalState(V.clippingPlanes,dt),ct&&At.viewport(B.copy(ct)),ut.length>0&&$o(ut,it,dt),Pt.length>0&&$o(Pt,it,dt),Gt.length>0&&$o(Gt,it,dt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function vu(F,it,dt,ct){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ct.id]===void 0){let Ht=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ct.id]=new Je(1,1,{generateMipmaps:!0,type:Ht?nn:Ln,minFilter:As,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Pt=w.state.transmissionRenderTarget[ct.id],Gt=ct.viewport||B;Pt.setSize(Gt.z*V.transmissionResolutionScale,Gt.w*V.transmissionResolutionScale);let It=V.getRenderTarget(),Ft=V.getActiveCubeFace(),Yt=V.getActiveMipmapLevel();V.setRenderTarget(Pt),V.getClearColor(O),G=V.getClearAlpha(),G<1&&V.setClearColor(16777215,.5),V.clear(),vt&&zt.render(dt);let ee=V.toneMapping;V.toneMapping=yi;let _e=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),w.setupLightsView(ct),z===!0&&gt.setGlobalState(V.clippingPlanes,ct),$o(F,dt,ct),ne.updateMultisampleRenderTarget(Pt),ne.updateRenderTargetMipmap(Pt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let fe=0,Ze=it.length;fe<Ze;fe++){let Le=it[fe],{object:Re,geometry:pn,material:Vt,group:bn}=Le;if(Vt.side===ve&&Re.layers.test(ct.layers)){let we=Vt.side;Vt.side=un,Vt.needsUpdate=!0,yu(Re,dt,ct,pn,Vt,bn),Vt.side=we,Vt.needsUpdate=!0,Ht=!0}}Ht===!0&&(ne.updateMultisampleRenderTarget(Pt),ne.updateRenderTargetMipmap(Pt))}V.setRenderTarget(It,Ft,Yt),V.setClearColor(O,G),_e!==void 0&&(ct.viewport=_e),V.toneMapping=ee}function $o(F,it,dt){let ct=it.isScene===!0?it.overrideMaterial:null;for(let ut=0,Pt=F.length;ut<Pt;ut++){let Gt=F[ut],{object:It,geometry:Ft,group:Yt}=Gt,ee=Gt.material;ee.allowOverride===!0&&ct!==null&&(ee=ct),It.layers.test(dt.layers)&&yu(It,it,dt,Ft,ee,Yt)}}function yu(F,it,dt,ct,ut,Pt){nt!==null&&ut.isNodeMaterial&&nt.setObject(F,ut),F.onBeforeRender(V,it,dt,ct,ut,Pt),F.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),ut.onBeforeRender(V,it,dt,ct,F,Pt),ut.transparent===!0&&ut.side===ve&&ut.forceSinglePass===!1?(ut.side=un,ut.needsUpdate=!0,V.renderBufferDirect(dt,it,ct,ut,F,Pt),ut.side=Yn,ut.needsUpdate=!0,V.renderBufferDirect(dt,it,ct,ut,F,Pt),ut.side=ve):V.renderBufferDirect(dt,it,ct,ut,F,Pt),F.onAfterRender(V,it,dt,ct,ut,Pt)}function Mu(F){let it=0;for(let dt of F)dt.texture!==null&&it++;return it}function Or(F,it,dt){it.isScene!==!0&&(it=yt);let ct=$t.get(F),ut=w.state.lights,Pt=w.state.shadowsArray,Gt=ut.state.version,It=xt.getParameters(F,ut.state,Pt,it,dt,w.state.lightProbeGridArray),Ft=xt.getProgramCacheKey(It),Yt=ct.programs;ct.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?it.environment:null,ct.fog=it.fog;let ee=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;ct.envMap=W.get(F.envMap||ct.environment,ee),ct.envMapRotation=ct.environment!==null&&F.envMap===null?it.environmentRotation:F.envMapRotation,Yt===void 0&&(F.addEventListener("dispose",ce),Yt=new Map,ct.programs=Yt,ct.programVariants=new Map);let _e=Yt.get(Ft);if(_e!==void 0){if(ct.currentProgram===_e&&ct.lightsStateVersion===Gt)return bu(F,It),_e}else It.uniforms=xt.getUniforms(F),nt!==null&&F.isNodeMaterial&&nt.build(F,dt,It),F.onBeforeCompile(It,V),_e=xt.acquireProgram(It,Ft),Yt.set(Ft,_e),ct.uniforms=It.uniforms;let Ht=ct.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Ht.clippingPlanes=gt.uniform),bu(F,It),ct.needsLights=Pd(F),ct.lightsStateVersion=Gt,ct.needsLights&&(Ht.ambientLightColor.value=ut.state.ambient,Ht.sunLights.value=ut.state.sun,Ht.sunLightShadows.value=ut.state.sunShadow,Ht.directionalLights.value=ut.state.directional,Ht.directionalLightShadows.value=ut.state.directionalShadow,Ht.spotLights.value=ut.state.spot,Ht.spotLightShadows.value=ut.state.spotShadow,Ht.rectAreaLights.value=ut.state.rectArea,Ht.ltc_1.value=ut.state.rectAreaLTC1,Ht.ltc_2.value=ut.state.rectAreaLTC2,Ht.pointLights.value=ut.state.point,Ht.pointLightShadows.value=ut.state.pointShadow,Ht.hemisphereLights.value=ut.state.hemi,Ht.sunShadowMatrix.value=ut.state.sunShadowMatrix,Ht.sunShadowCascade.value=ut.state.sunShadowCascade,Ht.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,Ht.spotLightMatrix.value=ut.state.spotLightMatrix,Ht.spotLightMap.value=ut.state.spotLightMap,Ht.pointShadowMatrix.value=ut.state.pointShadowMatrix),ct.numLightProbeGrids=Mu(w.state.lightProbeGridArray),ct.currentProgram=_e,ct.uniformsList=null,_e}function Ed(F,it,dt,ct,ut){let Pt=$t.get(F),Gt=Pt.currentProgram.id+","+ct+","+ut,It=Pt.programVariants.get(Gt);return It===void 0?(It=Or(F,it,dt),Pt.programVariants.set(Gt,It)):(Pt.currentProgram=It,Pt.uniformsList=null,Pt.outputColorSpace=ct,Pt.toneMapping=ut),It}function Su(F){if(F.uniformsList===null){let it=F.currentProgram.getUniforms();F.uniformsList=xr.seqWithValue(it.seq,F.uniforms)}return F.uniformsList}function bu(F,it){let dt=$t.get(F);dt.outputColorSpace=it.outputColorSpace,dt.batching=it.batching,dt.batchingColor=it.batchingColor,dt.instancing=it.instancing,dt.instancingColor=it.instancingColor,dt.instancingMorph=it.instancingMorph,dt.skinning=it.skinning,dt.morphTargets=it.morphTargets,dt.morphNormals=it.morphNormals,dt.morphColors=it.morphColors,dt.morphTargetsCount=it.morphTargetsCount,dt.numClippingPlanes=it.numClippingPlanes,dt.numIntersection=it.numClipIntersection,dt.vertexAlphas=it.vertexAlphas,dt.vertexTangents=it.vertexTangents,dt.toneMapping=it.toneMapping}function Cd(F,it,dt,ct,ut){it.isScene!==!0&&(it=yt),ne.resetTextureUnits();let Pt=it.fog,Gt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?it.environment:null,It=ht===null?V.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:de.workingColorSpace,Ft=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,Yt=W.get(ct.envMap||Gt,Ft),ee=ct.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,_e=!!dt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Ht=!!dt.morphAttributes.position,fe=!!dt.morphAttributes.normal,Ze=!!dt.morphAttributes.color,Le=yi;ct.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Le=V.toneMapping);let Re=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,pn=Re!==void 0?Re.length:0,Vt=$t.get(ct),bn=w.state.lights;if(z===!0&&($===!0||F!==q)){let Fe=F===q&&ct.id===X;gt.setState(ct,F,Fe)}let we=!1,ds=!1;ct.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==bn.state.version||ut.isBatchedMesh&&Vt.batching===!1||!ut.isBatchedMesh&&Vt.batching===!0||ut.isBatchedMesh&&Vt.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&Vt.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&Vt.instancing===!1||!ut.isInstancedMesh&&Vt.instancing===!0||ut.isSkinnedMesh&&Vt.skinning===!1||!ut.isSkinnedMesh&&Vt.skinning===!0||ut.isInstancedMesh&&Vt.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&Vt.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&Vt.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&Vt.instancingMorph===!1&&ut.morphTexture!==null||Vt.envMap!==Yt||ct.fog===!0&&Vt.fog!==Pt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==gt.numPlanes||Vt.numIntersection!==gt.numIntersection)||Vt.vertexAlphas!==ee||Vt.vertexTangents!==_e||Vt.morphTargets!==Ht||Vt.morphNormals!==fe||Vt.morphColors!==Ze||Vt.morphTargetsCount!==pn||Vt.numLightProbeGrids!==Mu(w.state.lightProbeGridArray)?we=!0:(Vt.outputColorSpace!==It||Vt.toneMapping!==Le)&&(ds=!0):(we=!0,Vt.__version=ct.version);let mn=Vt.currentProgram;(we===!0||ds===!0)&&(mn=ds===!0?Ed(ct,it,ut,It,Le):Or(ct,it,ut),nt&&ct.isNodeMaterial&&nt.onUpdateProgram(ct,mn,Vt));let Qo=!1,Wi=!1,ps=!1,be=mn.getUniforms(),ln=Vt.uniforms;if(At.useProgram(mn.program)&&(Qo=!0,Wi=!0,ps=!0),ct.id!==X&&(X=ct.id,Wi=!0),Qo||q!==F){At.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),be.setValue(et,"projectionMatrix",F.projectionMatrix),be.setValue(et,"viewMatrix",F.matrixWorldInverse);let en=be.map.cameraPosition;en!==void 0&&en.setValue(et,at.setFromMatrixPosition(F.matrixWorld)),Me.logarithmicDepthBuffer&&be.setValue(et,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&be.setValue(et,"isOrthographic",F.isOrthographicCamera===!0),q!==F&&(q=F,Wi=!0,ps=!0)}if(Vt.needsLights&&(bn.state.sunShadowMap.length>0&&be.setValue(et,"sunShadowMap",bn.state.sunShadowMap,ne),bn.state.directionalShadowMap.length>0&&be.setValue(et,"directionalShadowMap",bn.state.directionalShadowMap,ne),bn.state.spotShadowMap.length>0&&be.setValue(et,"spotShadowMap",bn.state.spotShadowMap,ne),bn.state.pointShadowMap.length>0&&be.setValue(et,"pointShadowMap",bn.state.pointShadowMap,ne)),ut.isSkinnedMesh){be.setOptional(et,ut,"bindMatrix"),be.setOptional(et,ut,"bindMatrixInverse");let Fe=ut.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),be.setValue(et,"boneTexture",Fe.boneTexture,ne))}ut.isBatchedMesh&&(be.setOptional(et,ut,"batchingTexture"),be.setValue(et,"batchingTexture",ut._matricesTexture,ne),be.setOptional(et,ut,"batchingIdTexture"),be.setValue(et,"batchingIdTexture",ut._indirectTexture,ne),be.setOptional(et,ut,"batchingColorTexture"),ut._colorsTexture!==null&&be.setValue(et,"batchingColorTexture",ut._colorsTexture,ne));let Qn=dt.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&j.update(ut,dt,mn),(Wi||Vt.receiveShadow!==ut.receiveShadow)&&(Vt.receiveShadow=ut.receiveShadow,be.setValue(et,"receiveShadow",ut.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&it.environment!==null&&(ln.envMapIntensity.value=it.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Ux()),Wi){if(be.setValue(et,"toneMappingExposure",V.toneMappingExposure),Vt.needsLights&&Rd(ln,ps),Pt&&ct.fog===!0&&Et.refreshFogUniforms(ln,Pt),Et.refreshMaterialUniforms(ln,ct,P,I,w.state.transmissionRenderTarget[F.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Fe=C,en=0;for(let fi of w.state.lightProbeGridArray)fi.texture!==null&&(Fe.textures[en]=fi.texture,Fe.min[en]=fi.boundingBox.min,Fe.max[en]=fi.boundingBox.max,Fe.resolution[en]=fi.resolution,Fe.intensity[en]=fi.intensity,en++);for(let fi in Fe)Fe[fi].length=en;ln.probesSH.value=Fe.textures,ln.probesMin.value=Fe.min,ln.probesMax.value=Fe.max,ln.probesResolution.value=Fe.resolution,ln.probesIntensity.value=Fe.intensity}xr.upload(et,Su(Vt),ln,ne)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(xr.upload(et,Su(Vt),ln,ne),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&be.setValue(et,"center",ut.center),be.setValue(et,"modelViewMatrix",ut.modelViewMatrix),be.setValue(et,"normalMatrix",ut.normalMatrix),be.setValue(et,"modelMatrix",ut.matrixWorld),ct.uniformsGroups!==void 0){let Fe=ct.uniformsGroups;for(let en=0,fi=Fe.length;en<fi;en++){let wu=Fe[en];Nt.update(wu,mn),Nt.bind(wu,mn)}}return mn}function Rd(F,it){F.ambientLightColor.needsUpdate=it,F.sunLights.needsUpdate=it,F.sunLightShadows.needsUpdate=it,F.directionalLights.needsUpdate=it,F.directionalLightShadows.needsUpdate=it,F.pointLights.needsUpdate=it,F.pointLightShadows.needsUpdate=it,F.spotLights.needsUpdate=it,F.spotLightShadows.needsUpdate=it,F.rectAreaLights.needsUpdate=it,F.hemisphereLights.needsUpdate=it}function Pd(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return rt},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(F,it,dt){let ct=$t.get(F);ct.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),$t.get(F.texture).__webglTexture=it,$t.get(F.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:dt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,it){let dt=$t.get(F);dt.__webglFramebuffer=it,dt.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(F,it=0,dt=0){ht=F,st=it,rt=dt;let ct=null,ut=!1,Pt=!1;if(F){let It=$t.get(F);if(It.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(et.FRAMEBUFFER,It.__webglFramebuffer),B.copy(F.viewport),k.copy(F.scissor),J=F.scissorTest,At.viewport(B),At.scissor(k),At.setScissorTest(J),X=-1;return}else if(It.__webglFramebuffer===void 0)ne.setupRenderTarget(F);else if(It.__hasExternalTextures)ne.rebindTextures(F,$t.get(F.texture).__webglTexture,$t.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let ee=F.depthTexture;if(It.__boundDepthTexture!==ee){if(ee!==null&&$t.has(ee)&&(F.width!==ee.image.width||F.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(F)}}let Ft=F.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Pt=!0);let Yt=$t.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Yt[it])?ct=Yt[it][dt]:ct=Yt[it],ut=!0):F.samples>0&&ne.useMultisampledRTT(F)===!1?ct=$t.get(F).__webglMultisampledFramebuffer:Array.isArray(Yt)?ct=Yt[dt]:ct=Yt,B.copy(F.viewport),k.copy(F.scissor),J=F.scissorTest}else B.copy(L).multiplyScalar(P).round(),k.copy(y).multiplyScalar(P).round(),J=R;if(dt!==0&&(ct=K),At.bindFramebuffer(et.FRAMEBUFFER,ct)&&At.drawBuffers(F,ct),At.viewport(B),At.scissor(k),At.setScissorTest(J),ut){let It=$t.get(F.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+it,It.__webglTexture,dt)}else if(Pt){let It=it;for(let Ft=0;Ft<F.textures.length;Ft++){let Yt=$t.get(F.textures[Ft]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+Ft,Yt.__webglTexture,dt,It)}}else if(F!==null&&dt!==0){let It=$t.get(F.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,It.__webglTexture,dt)}X=-1};function Tu(F){let it=$t.get(F);return(it.__readFormat!==F.format||it.__readType!==F.type)&&(it.__readFormat=F.format,it.__readType=F.type,it.__formatReadable=Me.textureFormatReadable(F.format),it.__typeReadable=Me.textureTypeReadable(F.type)),it}this.readRenderTargetPixels=function(F,it,dt,ct,ut,Pt,Gt,It=0){if(!(F&&F.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=$t.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Yt=At.getBoundFramebuffer(et.READ_FRAMEBUFFER);At.bindFramebuffer(et.READ_FRAMEBUFFER,Ft);try{let ee=F.textures[It],_e=ee.format,Ht=ee.type;F.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+It);let fe=Tu(ee);if(fe.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=F.width-ct&&dt>=0&&dt<=F.height-ut&&et.readPixels(it,dt,ct,ut,wt.convert(_e),wt.convert(Ht),Pt)}finally{At.bindFramebuffer(et.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(F,it,dt,ct,ut,Pt,Gt,It=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=$t.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(it>=0&&it<=F.width-ct&&dt>=0&&dt<=F.height-ut){let Yt=At.getBoundFramebuffer(et.READ_FRAMEBUFFER);At.bindFramebuffer(et.READ_FRAMEBUFFER,Ft);let ee=F.textures[It],_e=ee.format,Ht=ee.type;F.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+It);let fe=Tu(ee);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,Ze),et.bufferData(et.PIXEL_PACK_BUFFER,Pt.byteLength,et.STREAM_READ),et.readPixels(it,dt,ct,ut,wt.convert(_e),wt.convert(Ht),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(et.READ_FRAMEBUFFER,Yt);let Le=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await X0(et,Le,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,Ze),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,Pt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(Ze),et.deleteSync(Le),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,it=null,dt=0){let ct=Math.pow(2,-dt),ut=Math.floor(F.image.width*ct),Pt=Math.floor(F.image.height*ct),Gt=it!==null?it.x:0,It=it!==null?it.y:0;ne.setTexture2D(F,0),At.activeTexture(et.TEXTURE0),et.copyTexSubImage2D(et.TEXTURE_2D,dt,0,0,Gt,It,ut,Pt),At.unbindTexture()},this.copyTextureToTexture=function(F,it,dt=null,ct=null,ut=0,Pt=0){let Gt,It,Ft,Yt,ee,_e,Ht,fe,Ze,Le=F.isCompressedTexture?F.mipmaps[Pt]:F.image;if(dt!==null)Gt=dt.max.x-dt.min.x,It=dt.max.y-dt.min.y,Ft=dt.isBox3?dt.max.z-dt.min.z:1,Yt=dt.min.x,ee=dt.min.y,_e=dt.isBox3?dt.min.z:0;else{let be=Math.pow(2,-ut);Gt=Math.floor(F.width*be),It=Math.floor(F.height*be),F.isDataArrayTexture?Ft=Le.depth:F.isData3DTexture?Ft=Math.floor(Le.depth*be):Ft=1,Yt=0,ee=0,_e=0}ct!==null?(Ht=ct.x,fe=ct.y,Ze=ct.z):(Ht=0,fe=0,Ze=0);let Re=wt.convert(it.format),pn=wt.convert(it.type),Vt;it.isData3DTexture?(ne.setTexture3D(it,0),Vt=et.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(ne.setTexture2DArray(it,0),Vt=et.TEXTURE_2D_ARRAY):(ne.setTexture2D(it,0),Vt=et.TEXTURE_2D),At.activeTexture(et.TEXTURE0),At.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,it.flipY),At.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),At.pixelStorei(et.UNPACK_ALIGNMENT,it.unpackAlignment);let bn=At.getParameter(et.UNPACK_ROW_LENGTH),we=At.getParameter(et.UNPACK_IMAGE_HEIGHT),ds=At.getParameter(et.UNPACK_SKIP_PIXELS),mn=At.getParameter(et.UNPACK_SKIP_ROWS),Qo=At.getParameter(et.UNPACK_SKIP_IMAGES);At.pixelStorei(et.UNPACK_ROW_LENGTH,Le.width),At.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Le.height),At.pixelStorei(et.UNPACK_SKIP_PIXELS,Yt),At.pixelStorei(et.UNPACK_SKIP_ROWS,ee),At.pixelStorei(et.UNPACK_SKIP_IMAGES,_e);let Wi=F.isDataArrayTexture||F.isData3DTexture,ps=it.isDataArrayTexture||it.isData3DTexture;if(F.isDepthTexture){let be=$t.get(F),ln=$t.get(it),Qn=$t.get(be.__renderTarget),Fe=$t.get(ln.__renderTarget);At.bindFramebuffer(et.READ_FRAMEBUFFER,Qn.__webglFramebuffer),At.bindFramebuffer(et.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let en=0;en<Ft;en++)Wi&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,$t.get(F).__webglTexture,ut,_e+en),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,$t.get(it).__webglTexture,Pt,Ze+en)),et.blitFramebuffer(Yt,ee,Yt+Gt,ee+It,Ht,fe,Ht+Gt,fe+It,et.DEPTH_BUFFER_BIT,et.NEAREST);At.bindFramebuffer(et.READ_FRAMEBUFFER,null),At.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ut!==0||F.isRenderTargetTexture||$t.has(F)){let be=$t.get(F),ln=$t.get(it);At.bindFramebuffer(et.READ_FRAMEBUFFER,tt),At.bindFramebuffer(et.DRAW_FRAMEBUFFER,ot);for(let Qn=0;Qn<Ft;Qn++)Wi?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,be.__webglTexture,ut,_e+Qn):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,be.__webglTexture,ut),ps?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,ln.__webglTexture,Pt,Ze+Qn):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,ln.__webglTexture,Pt),ut!==0?et.blitFramebuffer(Yt,ee,Yt+Gt,ee+It,Ht,fe,Ht+Gt,fe+It,et.COLOR_BUFFER_BIT,et.NEAREST):ps?et.copyTexSubImage3D(Vt,Pt,Ht,fe,Ze+Qn,Yt,ee,Gt,It):et.copyTexSubImage2D(Vt,Pt,Ht,fe,Yt,ee,Gt,It);At.bindFramebuffer(et.READ_FRAMEBUFFER,null),At.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else ps?F.isDataTexture||F.isData3DTexture?et.texSubImage3D(Vt,Pt,Ht,fe,Ze,Gt,It,Ft,Re,pn,Le.data):it.isCompressedArrayTexture?et.compressedTexSubImage3D(Vt,Pt,Ht,fe,Ze,Le.width,Le.height,Ft,Re,Le.data):et.texSubImage3D(Vt,Pt,Ht,fe,Ze,Gt,It,Ft,Re,pn,Le):F.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,Pt,Ht,fe,Gt,It,Re,pn,Le.data):F.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,Pt,Ht,fe,Le.width,Le.height,Re,Le.data):et.texSubImage2D(et.TEXTURE_2D,Pt,Ht,fe,Gt,It,Re,pn,Le);At.pixelStorei(et.UNPACK_ROW_LENGTH,bn),At.pixelStorei(et.UNPACK_IMAGE_HEIGHT,we),At.pixelStorei(et.UNPACK_SKIP_PIXELS,ds),At.pixelStorei(et.UNPACK_SKIP_ROWS,mn),At.pixelStorei(et.UNPACK_SKIP_IMAGES,Qo),Pt===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&et.generateMipmap(Vt),At.unbindTexture()},this.initRenderTarget=function(F){$t.get(F).__webglFramebuffer===void 0&&ne.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?ne.setTextureCube(F,0):F.isData3DTexture?ne.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?ne.setTexture2DArray(F,0):ne.setTexture2D(F,0),At.unbindTexture()},this.resetState=function(){st=0,rt=0,ht=null,At.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Sr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Fx=new Ss(-1,1,1,-1,0,1),Jh=class extends xe{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},Ox=new Jh,rs=class{constructor(t){this._mesh=new se(Ox,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Fx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var sc=class extends Gn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=zi.clone(t.uniforms),this.material=new je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new rs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ho=class extends Gn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},rc=class extends Gn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var oc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new _t);this._width=n.width,this._height=n.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sc(Sr),this.copyPass.material.blending=Fi,this.timer=new To}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ho!==void 0&&(o instanceof Ho?n=!0:o instanceof rc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ac=class extends Gn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Zt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Ff={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var br=class i extends Gn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new _t(t.x,t.y):new _t(256,256),this.clearColor=new Zt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(r,o,{type:nn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Je(r,o,{type:nn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Je(r,o,{type:nn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Ff;this.highPassUniforms=zi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new je({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _t(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zi.clone(Sr.uniforms),this.blendMaterial=new je({uniforms:this.copyUniforms,vertexShader:Sr.vertexShader,fragmentShader:Sr.fragmentShader,premultipliedAlpha:!0,blending:Oi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Zt,this._oldClearAlpha=1,this._basic=new Fn,this._fsQuad=new rs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _t(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new je({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new _t(.5,.5)},direction:{value:new _t(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};br.BlurDirectionX=new _t(1,0);br.BlurDirectionY=new _t(0,1);var Wo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var lc=class extends Gn{constructor(){super(),this.isOutputPass=!0,this.uniforms=zi.clone(Wo.uniforms),this.material=new fr({name:Wo.name,uniforms:this.uniforms,vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader}),this._fsQuad=new rs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},de.getTransfer(this._outputColorSpace)===Te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ao?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Eo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Co?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ws?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ro&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Xo=new Y;function Zn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Xo.copy(t),Xo[n]=0,Xo.normalize();let c=.5*o/(o+a),h=1-Xo.angleTo(i)/l;return Math.sign(Xo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Tr=class i extends Qe{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new Y,c=new Y,h=new Y(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,x=new Y,m=.5/o;for(let g=0,b=0;g<d.length;g+=3,b+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[b+0]=Zn(x,c,"z","y",r,n),f[b+1]=1-Zn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[b+0]=1-Zn(x,c,"z","y",r,n),f[b+1]=1-Zn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[b+0]=1-Zn(x,c,"x","z",r,t),f[b+1]=Zn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[b+0]=1-Zn(x,c,"x","z",r,t),f[b+1]=1-Zn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[b+0]=1-Zn(x,c,"x","y",r,t),f[b+1]=1-Zn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[b+0]=Zn(x,c,"x","y",r,t),f[b+1]=1-Zn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function wr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new xe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Of(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let p=Of(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Of(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Cn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new vn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Bx=new Float64Array(1),W2=new Int32Array(Bx.buffer);var Kh=(()=>{try{let i=new URLSearchParams(location.search).get("q");if(i==="cao"||i==="nhe")return localStorage.setItem("nt.q",i),i;let t=localStorage.getItem("nt.q");if(t==="cao"||t==="nhe")return t}catch{}return matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"nhe":"cao"})(),Ot=Kh==="nhe";var Bf=11,Tt=()=>(Bf=Bf*16807%2147483647)/2147483647;function $h(i,t,e,n){let s=new Float32Array(i.length),r=new Float32Array(i.length),o=2*n+1;for(let a=0;a<e;a++){let l=0;for(let c=-n;c<=n;c++)l+=i[a*t+Math.min(t-1,Math.max(0,c))];for(let c=0;c<t;c++)s[a*t+c]=l/o,l+=i[a*t+Math.min(t-1,c+n+1)]-i[a*t+Math.max(0,c-n)]}for(let a=0;a<t;a++){let l=0;for(let c=-n;c<=n;c++)l+=s[Math.min(e-1,Math.max(0,c))*t+a];for(let c=0;c<e;c++)r[c*t+a]=l/o,l+=s[Math.min(e-1,c+n+1)*t+a]-s[Math.max(0,c-n)*t+a]}return r}function an(i,t,e,n={}){let s=Math.round(i*(Ot?230:380)),r=Math.round(t*(Ot?230:380)),o=s/i,a=document.createElement("canvas");a.width=s,a.height=r;let l=a.getContext("2d",{willReadFrequently:!0});l.fillStyle="#000",l.fillRect(0,0,s,r),l.lineCap=l.lineJoin="round",e(l,s,r,o);let c=l.getImageData(0,0,s,r).data,h=new Float32Array(s*r);for(let _=0;_<s*r;_++)h[_]=c[_*4]/255;let d=$h($h(h,s,r,Ot?2:3),s,r,Ot?1:2),u=$h(h,s,r,Ot?5:8),f=l.createImageData(s,r),p=l.createImageData(s,r),x=l.createImageData(s,r);for(let _=0;_<s*r;_++){let A=Math.min(1,Math.max(0,(h[_]-.06)*5)),H=Math.max(.35,Math.min(1.15,1+(d[_]-u[_])*1.6)),V=[255*H,196*H,84*H],Q=A<1?1-Math.min(.5,u[_]*.9):1,nt=[112*Q,9*Q,7*Q];for(let K=0;K<3;K++){let tt=Math.min(255,nt[K]*(1-A)+V[K]*A);f.data[_*4+K]=tt,x.data[_*4+K]=tt*(A>.5?.16:.05)}p.data[_*4+1]=255*(.24*(1-A)+.3*A),p.data[_*4+2]=255*.92*A,f.data[_*4+3]=p.data[_*4+3]=x.data[_*4+3]=255}let m=(_,A)=>{let H=document.createElement("canvas");H.width=s,H.height=r,H.getContext("2d").putImageData(_,0,0);let V=new hn(H);return A&&(V.colorSpace=Be),V.anisotropy=8,V},g=m(p),b=new tn({map:m(f,1),roughnessMap:g,metalnessMap:g,roughness:1,metalness:1,emissive:16777215,emissiveMap:m(x,1),clearcoat:.35,clearcoatRoughness:.2,side:ve});if(n.cut){let _=document.createElement("canvas");_.width=s,_.height=r;let A=_.getContext("2d");A.fillStyle="#000",A.fillRect(0,0,s,r),A.fillStyle="#fff",A.beginPath(),n.cut(A,s,r,o),A.fill(),b.alphaMap=new hn(_),b.alphaTest=.5}let E=new Ce(i,t,Math.round(i*(Ot?45:110)),Math.round(t*(Ot?45:110))),C=E.attributes.position,T=E.attributes.uv;for(let _=0;_<C.count;_++){let A=Math.min(s-1,Math.floor(T.getX(_)*s)),H=Math.min(r-1,Math.floor((1-T.getY(_))*r));C.setZ(_,d[H*s+A]*(n.depth||.07))}E.computeVertexNormals();let w=new se(E,b);return w.castShadow=w.receiveShadow=!n.cut,w}var on=i=>"rgb("+i+","+i+","+i+")";function Rs(i,t,e,n,s,r,o,a=0){i.strokeStyle=on(o);for(let l=0;l<46;l++){let c=h=>{let d=a+s*h*.19,u=n*(1-h/52);return[t+Math.cos(d)*u,e+Math.sin(d)*u]};i.lineWidth=r*(1-l/56),i.beginPath(),i.moveTo(...c(l)),i.lineTo(...c(l+1)),i.stroke()}}function Ar(i,t,e,n,s,r,o){i.save(),i.translate(t,e),i.rotate(n),i.fillStyle=on(o),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(s*.3,-r,s*.8,-r*.7,s,0),i.bezierCurveTo(s*.8,r*.7,s*.3,r,0,0),i.fill(),i.strokeStyle=on(Math.round(o*.45)),i.lineWidth=Math.max(1.5,r*.12),i.beginPath(),i.moveTo(s*.15,0),i.lineTo(s*.78,0),i.stroke(),i.restore()}function ci(i,t,e,n){for(let s=0;s<12;s++)Ar(i,t,e,s*Math.PI/6,n,n*.34,170);for(let s=0;s<8;s++)Ar(i,t,e,s*Math.PI/4+.4,n*.66,n*.27,235);i.fillStyle=on(255),i.beginPath(),i.arc(t,e,n*.2,0,7),i.fill()}function Mn(i,t,e,n,s,r,o){let a=n-t,l=s-e,c=Math.hypot(a,l),h=a/c,d=l/c,u=p=>{let x=Math.sin(p*o*Math.PI)*r;return[t+a*p-d*x,e+l*p+h*x]};i.strokeStyle=on(190),i.lineWidth=r*.3,i.beginPath();for(let p=0;p<=120;p++)i.lineTo(...u(p/120));i.stroke();let f=Math.atan2(d,h);for(let p=0;p<o;p++){let x=(p+.5)/o,[m,g]=u(x),b=p%2?-1:1,E=t+a*x+d*r*b*.55,C=e+l*x-h*r*b*.55;Rs(i,E,C,r*.85,b,r*.34,215,f+b*1.2),Ar(i,m,g,f-b*.7,r*1.25,r*.34,165),Ar(i,m,g,f+b*2.3,r*1.1,r*.3,140)}}function Qh(i,t,e,n,s,r){let o=Math.hypot(n-t,s-e),a=Math.floor(o/(r*2.6));i.fillStyle=on(220);for(let l=0;l<=a;l++)i.beginPath(),i.arc(t+(n-t)*l/a,e+(s-e)*l/a,r,0,7),i.fill()}function Pn(i,t,e,n,s,r){i.strokeStyle=on(230),i.lineWidth=r*.14,i.strokeRect(t+r*.08,e+r*.08,n-r*.16,s-r*.16),i.strokeRect(t+r*.94,e+r*.94,n-r*1.88,s-r*1.88);let o=Math.max(2,Math.round((n-2*r)/(r*1.5))),a=Math.max(2,Math.round((s-2*r)/(r*1.5)));for(let l of[e+r*.5,e+s-r*.5])Mn(i,t+r,l,t+n-r,l,r*.22,o);for(let l of[t+r*.5,t+n-r*.5])Mn(i,l,e+r,l,e+s-r,r*.22,a);for(let[l,c]of[[t,e],[t+n-r,e],[t,e+s-r],[t+n-r,e+s-r]])ci(i,l+r/2,c+r/2,r*.44)}function Vn(i,t,e,n,s){i.font=s+"px Tho, serif",i.textAlign="center",i.textBaseline="middle",i.strokeStyle=on(120),i.lineWidth=s*.07,i.strokeText(t,e,n),i.fillStyle=on(255),i.fillText(t,e,n)}var zf="data:font/woff2;base64,d09GMgABAAAAADMQABIAAAAAWIgAADKvAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGYFkGyAcQgZgP1NUQVQqAINkEQgKgZ5o/VkBNgIkA3QLdAAEIAWEEAcgDAcXJBh0G1FGM6PBxgEAUmyKKColT7L/ywEHh4WV48JjUZqgEtvWfjsI1U5VVejgG7u6x+7Vl84+lpVRmQijx/MKGMLKM5sRehbsOIwuc09hyP+vOUJjn+TCE7/W3vzZEzGgVLpYKJswaTTiXkSblki80KhXkXQJ9xme32aPSgklv2I1BmCgEiWYgVGNzphRM2bOuWzX6fo2l3lRLougnff/ZR9ZBgrxp7/Zv35gq+a3hDuCPWriqZhtPi3oXBOJ3PV/17Rncza7lCD9Y3i+E35ywmxCtvbOFnhAuQLmbukAMyCXvf5vOuvLTnlPGj224ZnHXEu/bWkdfcugJNg44DRCSvcFX5OrMnhN0snCtlYcdIjqU0OMBLjnnA2+rzlToL03O9+rAklAoa82sQWSpGz9+LlhaZRKiFFMtqH2P+Zvd5h0dXN08P/TWbYz0oH3QnaAqkMsOqxS3buiTdNIfzSWZ0Yje6X12bL2Yn4PDu0jkoNaX8C5MG2K7sog4eupbtKWiBV1KZoyJsMlEiqa7mryQcZh3n9lPvSoOtBE5R7O+1jM5lW8FlXaKGD0IkWJSIHsCZ2DBD00EhwNbOdqRRHw3nPZhcD7eCX5wPZ5JenA9ntVJcAbmtXVOZCYseZo5RPW+0+EhmUAhK2kEUJ9asCsGyQMyNX5nAyEq/7HhIu/orS4hNXC3AiiZiwPgIVY7GrGjTZA2Iq6oxcHShAwRgybobNmBTGtOm0AqSCqm+qmuqlundw6Ym7a04tqhwK4rfQBTB4nkik8QpBwPBvh6PVujY4wDZD2F0elOmPdAC8QozDQAZ/6A9AWEtgCUdxv1ARfX86rgl0t17AqVW0HCCCBRhLR+IOMlC6skULhBhb6IiwkQhsRGfE1ckWUIupdTHucfTw8/kdCWyJMH65P1hfq+/QTyX+kVKUuT92fXZT9W45LLi7XNNc+1zl3Wf72wswiQXFAsaxkqGRHtXvNg/rY+pT6tPrBBnVDSEts2+525/7niwoHceOVE4GTpSlh9gUJjP5/aadvZu/2w9t3byduy9t6ditjc+fGFxvxGyjr+9eT155Yu2fthrXda5tW81etXlm/Mn1q21TQkvkl9CVg8uPku8mF45Wjx0deLf5j8cvh8eG63k89oZ03O690Xu5c3vFXx/Pm+00LGtGVERUXyp3zT+e9yr3AmbDS9ZhvM6X6oIoIfCzC0R1ZPLpYHYUxTLjJobewAawkz0HKqGCkNQ+QpGQsHGxiWJV4wtyKfvYb/qM9op3Ugecsvrdvyy7JkyKkDIpG3rQmRFmEowi/kqFIu2Y6cwaixlotQdfMbQr4p0crKiHLbrSzIXN3BPdNwIal5n7mLD16defJuUsYWdygVpt1awpeQXGL7GA4NSDC4lEUO1x0kBrhsTJOr89V0gXAkpFCtE71kyraVw+5OPPMklw0KWaFDh17oLSt1OkmtDNmA2h7O13OhElUeKj3BKm7vjbbFlURUTf4J1Vk/Uubdu4UzWatBHR9E58KjespHOx7MDfFCw4UrviofpAXoFEdIHruxS4s/UUDDMQnkReE4WRP4PXdiUsLXC7dTVGKBqvgkdhBazllXoK2lyCHR1IfOErAKICW/SvqQMy3wVFlAIO0vP3peOuXxiWYp26ADGxygohFpYYAeMrrtmq752cJmJlhz8XxnYSk8gKjvozs0Zcldkwp1Fn6v8F506ZFWoyz4p0T3JWPr9Zj7u2RvvVwX0NIlYbnZZ3D/2CNlmC56IYhhxaqFV3ol0HK63vvzJ0dElBpFRqhh540u+JI9v4YvXs9Ir4S2fd/Dq04x0snuid5v8rIt5wSAVdFg9r8o4walhgjekh9cgZZI+1xjZyeNizS9JBmZBhheGR72ndKpevfu9qC/S8aY+aLTJ1zKc6Oox3iPFCp9jcqrQh1bCE5V3X28RPZngEHVKI+x0aDS5UuoaZGg32qZ0rY3WiDJVqvne+aGGhbLjMZKeHIozE7J45jsutuv8OUhN1skitE6iyFks8EqpEC5p/FATrorQY33WYhKYLJPLKhxC/gvt32LtTdUyNZJZOjtwO9uiIdlnTmo3n17AaNMQ1tZ6q6ilSEIUxboIkaOV4Dq0WM4CCakVOxInuVDko0bjlymZK+h/8FsJVaCHLdIZpQlDJPFHpeTXIg/F4VdJFKW2NNxeh8+Xg0tdES79Cq+JW7iqqQsEOoFo2cqC+DCYrhcrjalBrUHAeIbysV6qbbEJ/rlRCCHAg0NTzYMaUWz9tH+6WgaTruNeCkoAGZdNg2Oe8I2D45Nhhpr4w7w8mOmKRS3VR78W5YrcTZ/s3qIIcDNkMBgUVdSIX+mYzEnVdCXpa6lNoJ3tLA7yMgkIO/bmGsm0iKSxCyFf5QOrGOXU5c13ko4DYSqYunSGec6y9CFYiRRJbP44FDDBRloAjjCyiaf0ImrjeFx0AexhRyTzUmdeNaZ4NEF46jVwWtn3LZqrxLaNKL4qi52f3gX1K4l/U5ntW/1c9ASADcPv3YMgwi06nCSKTeJD4gneyOZ8GoGT29hXOb5uM1khWMbNsrr89N/fha0ppMPj+tpKWY1ntrl+PI44fOC7I2nSZIId8vVkgdrpshGfuHNqrCnWkRummInLNuz9dTv6OI+kC1iylHV/weo3FlO6czr66KSeS8PYDCt5bYgH4MVkpfG7vTgsORDidDwkBiftQ1uQ0tFHb09T7EWWXMAZ+GlTECndHw8cA62QaTwSzc9rG7XFZq2feeiB1dk89M2mkV9RWSDMaFxt9VwNnIEUTReugvvHF1hDkjpHfy92sKOcaB13EmhrYFB/ocPuYdrd0Yl6e45+a00Q4+3htrcEChaufRackxBtogzFND6IEHpt/5Z/b27NS/I2zNbtdfAxPZc+O9U+m7BIXJrHZT7WA65nTzGa05lPVlYyJb1O/pr5TL1HT/lyycIWs4+hw+74D2PEE5l2/PHKf6Bdmmtdqz0RPvtLhnygBfI9OKtBuTJ9XJzrAbCA5/tjeZ6S7pvDKMHxxnB7Uyg8oOO5lkfVqpdMQ3Wm2C1KAlt6BzcLqJ112SRFYPTUNIQLnIKgJfkt4Qm6RH2dDgUDZHnG2qKeWIbqOhF28VManwEkAhvdOx1w6lt8EqCSX7b1BVNI7HG71DEu/4vdQMxkLDDgfnGi/Ga3EkDzV5Cg+1vl3XNLSsqXb9/h8sGRL2xXewbNaKD/xXtRNPktkr/Uc9agCVVLHBplYLQIRiEw8gReT5MQtmEJecOHSZvkWVctwdRxd0Fr621NHEzeJJu5n2P1QC5TJS9z5ylXOX/SGf84x55pImNYIVCLNBU2rTdBQKSNJmb5JF29rIo16XA7KZ9ZJmXLg++rgi9VUsIXfc+0ShDJtspEZD7HUEEYm6D5yup4o1XekOL406FuZMEkKCXKktWI9p42CaPJzcTF2E1Dwu/H/mIHOpN8cRxWwsBSnNOIxOqj8CGOoBBwTwGi84J8DfvjwauUaQ9ukHL72iochGLDaYA3+S7WHG53Q/hU//SgeR3Mp03wXZiihzgDAJM36Ek2joNAq4r6ODwvOQl7h5iMT05i31v72+SOTOyUOZWJGZ42xo0RD3plAJ4+GmLImZwnhQq4pzxowvmaEIvqz/pWU31RALV+3vaAAIVfA+D2XX/M24vCkMSzwMFiyh15SdJHhDTuDiQ4VBYBYLBiqEUoAeLZafn96Gc+9TiIFQ4bJ3Cum0kQX8W3OIt8T75RAkoa5VAJ4jP5NfnfyKpe1A2hKrzRUZbcmI9Zq409wZF4lv3Jdb6IXFndx5OUtjEFk9cqQlMCG7igh74Hy5qYtqi88klQfwL1SbCJLJLUztfFu4nbPFjsCgPNhnA7RMU22WJexKWYaOEPEnBMdBsI4sDo07QMZPu980adO/wEnQj5eCglh8TnjXLkezqZTB3K8TL9rEc9vHDNufNbXGUMdecUk2e2CZ1Y0CaQa6KZIQngcRGEd9L5X6wa2Dun7jP2QRfC0NJLKsPRBQ38OSKXaq3UhBc3ifosVWkztn0PdR1fppsMxwNWVBXaa8Kvaq26cNtU/eVcMEeyKG3wCHQK8fwlKtd/4a2BJBuEM6pqWWVvcUdIdlwZ390qCbutYQZlfOwgNpAorkEsSOTnULMsLzkFhkD8QiV3GCyjJ9zSqQkViq9RbYYzzV2CK81bxyMajGVB6LJgobHYsk0cwATo/wBQ0d3VA5AUaCGNgxkCFpfBQ6e3RK79OcG3hDO4RSSzkBbfNKugAHqpw1pStFIVAu1I3a6a6DxWUizD03CSiYN8Mkbx1cAJFAujTGmXtZeTgs934LkyRiyoq3jpKyK8LosSmdIAQz4D7YojBiVAiA6zITztXrg0v4wswzqIJdLQU5fHHqmeSNW3ukbCRODPQ7Ug20flHzxlJY3z4p/clGlXFIyg1jihBUSCNNgHl7W2Iw/XP7kQKQF7F4J1BE9q8hu9cCHaQDGFUBSCCrssaRWGUKvilPLQtX/iHb/9nQZcyMslJgEqMDmmsGQZ2UpMGTQ/Q0BZQfnIn56OgQHEUNco8gmYpM52o5edSmcMo3GgrADJJK7wDnHY8fa8hyfqKBtSchQpIwO7VBTSodFmVtgSAAsnBogZWcePDZBgQpDt/VQ0GycYd1zcF2OO5IJrup93kh+rhObLkACvJZTEKfEv+pnGAswPSpANdrEOy5KR8BL4SgzATLWrGK19ob0pYAxgld2y+IQba2UDDIJDlZkGuPvnzEF7lYNsg/TaaW2JGwAJMqKVpW+QiGMqY+sukVCVXbeLty6FR5BYngKSoroP1B4zkKIZ8qI7eozZ94xYZPR2KcLessnr8yhjjxxJ9Ly4YwKyWSbVsM5zqWxYBnNWBlDeucJN+kXZfJhzpbbwlMZI2F5HO8PBYYDYXJK0yKCW8hn7/YguVJ3MDiLSjqdaGVD6Q2cLEuIiapRcjk8nHwr8gcfZhVi1xN/KAywW/AdlFKj7xUyRCm4/DSP54sSrTi7c0/klPvVa7Q5xavUvMVZxJ+/nVybg7+Qz2V2aqT9e7dGkEKRxPV8KKF3W83b8kV08tvlXAuvZ86r3SNEUaLtMl9LasDOWErecLU2HTRDEJQy8zb7H8uDkw1pKB/l9yFNQ7Kz2em9R73/4J7hTuzSwKtnW/ok0N5tt48LlC603UJLfL7S02xwzpz0gk0O6xpL1C1WfDoE6j7n6Jvh0IzMjTH2TFIVftG3Crqx2iBKYFF1RqaLMclHtL/FIOTZboR4CHrQQPosxwyEFXMotsTb27/xeABWTVG2A4cKEs65gePrljZkyWDyoMRAiTCi+gc+5Iei1BDGyLZ6qy/QqY6Y5mSbaM0pnbPSY2h7/er1TvRRQu8vBNWnywTj+5ism3a1ljp0w7NyyhKVL8aXsz6YqXWMPdDLjZdCXeMMvjAmoZvUNOPl/HYH74reyU56LEotoTpm0DsM643oN7mHXJfDTV0I5qDH9GM2Uak7A2WXCeFccITndLrTactMhltBhDZjSMVQiw0lehzZ/1fnrMen9klEL84sJw02v6D987VA3vOxzhKJO75LsXdc6uFL6sj7vYC4sjahZNyE9W2fTbvRGv7mtUflF3rmYhPnl0n2fMS2OxkPu/g1RAKnHoEWftjCJWe5//ouvLd73wvLYjlhVERXs8S95lTmzSr3BUF4Om3lBKLCr16Q+1eE9wvS1gubtZ2d8SoUrDJyHDDKehNK3vm+dS8p3rQmR8XnHvc8zHlS9xeT2W9s+29Z4EoSwnERWTun/V3EFMc8wo3tLQEu09sD98sPQnYmVwfX6pDXt76Ba069/HB4E0Bp6jphR6Me881SKswU26hQCWAR5GSRZaypXsD8HRjjamMM53iQDI3kSk2xsy4hRAeMYfp40aDQVKqPlw/xmxkJjpviuXAColVnKrMKyvBuT0YCwl7keG28hTYO3zLnPmJkGs4BEx33NFlvG7v7+YSdkfz6cNk3Lxi0cTcP38HJoLVg8+Fr8DthNsHPWIsnUqal4a5b9jh2mDZF64fwTIwHMJGmo5q2rJyXVz+R/VOPHzoMIFhGpdEj07yOR3tDs/ZjExyXpncPp1eZeoT4pxRImwxHgCYhcYJzKxAuzCscstrF4iZaBNdERf4e1Aq2LPypbmEPdax9RAZNy8vHhelHI/0TqAamvNudb6zTrcpPuQ0ijPB+hIP0AMppkND6+IKsAk7cYjxS8Zik2k/D85kuX3tXo9Kddqo753Oqzb3CeVnVom6jMfAzTIzyOy/KbxE3ZYp9HvbiRwsZrNcSduEAXNrUXtkttLnUV0V0vlKOS4QS3eIpDxdn/QG+gu99jF0K4qb5R0C/D/T+Ky/ROsHsCaYD4QD9HCaxdDKdXHLOAoeHt61GW8CKVNosenepyNdz0hXoBO8xvKq1kVVM33LPJo6RRvAOar1N4ydojdk6/czlR/b3DHfaOFwho+vn994Kv0txk7eFTz97Qy+3+ywNmri4307L4bg5z2II75zJdjLNCHSJYjLNjzYdMXSkfw/AjaFCKG1UOFWSAIBt12hOm1dwZUPyH7SrHEHL7z6opYphA0dPYG1I0ZYniSSkDl8psHoAXLZr4q8Ybt9whTIQbe9oS002svWCskhU2HpyP2MjYLJtK7pqgq36WytYaVkJ/MU7Gb1zcnLi1y/zSpQmbrwl4S13IBllkHH+4Ao8sK47IKcvM5kL/kwKh4ORRJn7DbxBwVsHKIb+X7Y3sxzBff7b3Dng6Ncwhk2XAHc3CvhOeD2HFMq4fSpCafc7L+5s2J1e8q3rBopEXaHK6o2hx12P5a2xmeJt6sqpDFVjaOXoaQcX+7SgGbMXS9OcO156DxwO9ntwAG7ovhy4iA9JnVlYzTvVoJnJXEFPU4Ws04NdKaJuEML9wcQnqM2qODB5lsPF4XvsYRUnxgHQFNDpIT1ryGhbRYMGqJo8mHDd+s3YGDmIMM+bxVozI38wLoZVhwgDZCCDkM/oDW7A1QdmQLntyfN5X1MDi3tP3RUi5kxyxdM+myEZkDOYPLYLqR7qCl0xVv3tBx3mWYxomP/zfrmDoXFbKxdubIv16NOKytfE7XLeyc59M4nsGfVezcJJ8Gwgb0RjCzYxcN8IiAN6XlT4JxS3l/sKsM+MN52FjqLyp0xw+SYKy//f3dxhf/FIl2DLUGnba7NeQ+KH0s5F2IyZlbm/rmXhD1idWC812kDtEF+QwQWCVVQ0CzaIwyibyXgxdLGJAHh+lbEgiAGO9pqTpUMRkvXGklY5bH3mMqkHq/5t89e24NaTJTD+zZpxi0X3zMv76HP8qPNK2R8raslbpqmIWuevRgohIm9OWDtk61+MhCvCJewRFxi3Ty4W/5LwniQ/VQWoAYF2RES1rVNNwkqZU1Z7Ls3x6MciNn2mMCnd3cp48Dikl1mEnaE02GYLAZUJLeSJayJjAELdQQY7j/uivlEOEf9/SQJ91i+a/nbiJPQSdWMO2hya4HaL6Ge/eBQLxLwi+oSBE7PpxEhHGMmItEBMi/xHikegVVtINqcnnHMVfE0SHbNkSlaDBFcH47A4LKx+0ukBJnDd/UarzopXtoJPjVxnanoEvvf4vevGF3g2Z2mqtnhd452FZ7pnbxyGsyCfEDWGN8WTJon4IdKd2IxMh7zfzEY9F0FrUvjygNbstWOLwqRcZUQ67cgDfQfZLy7mbdGHa9+fH1p+lCsLCxMGyOdABe5tZwORqtRseU2Os7tzetIeh6n0bTNzPAW6FbEAVSwbX903XhajXlhmmNNmf9C+hBM1ykCVT+OSkx6DFKT8UJki82aqNtOy/58veXGJbDUJJqeRIp0GGSyA4B5PEVrEskI3VFWwMK7MaI0m4qmly0sdq6P8qkfi9jkvpMQM1PpvFJocjgAP2Y3HT2s9am2ieWdxpyJO/wmAixoiJKwPkPJ1IMHbzr+LnyexaPIb53HvfKA5aIvmR2ULs3tJRWdttJcW82aaev7V0q13vFUGRZxyv4x8WN73Wvgx3KXME0MI8Cy/3hELrg9ZyeTcJqbrhwywn+HX3TnqmIc4jGC5+YU+wQigFHlq3CkSbzRMmJESEfl0ucPSvyrvDKJ35Xh4nBT7hjUD0xexM2QcJdprsOv9y1XxIG2ktVkCcs3fuQfVSIYKd3Fk7B7/1QPlsYKUDLFzt57zd/y+iyS6j2e95ybXrZi3OKqcpcnbLURn11U3bSTZH1j1rU5yDoEzVv22xV1JxFQ3w5j8TnYx7GfoVcbuXb5M7E0BwG7GsaLZgfmUEt44C++Y6HGUouEurcuFWQTwfXWCCyhHmPbf/ma5o8pY05RwMKAHuF1nCDHN8e+B6BGXpdIC8Jjwxf0e5/rsTQudqm3TSSIEpJzHQbAnrbzUtuZXye/1DqOwA6jMhEkmfHTgGFzlgRUg1EQCki0XeIyM/7OcDN9qFUoRpHr+82ZpbeMt4Eea4xDxMfGwmUH4EYqtvyfMVPRZ8qZsLC0wII6R78C56JDnb/ybo9+aReOuQRRdMcaIvJj321JUCmrc2ORsAmlWOttRXhgFsoJySNPf2hkT1uF0VlnJgtKFJ1CUj2eBPuHbyLT2OjQ1KEdO2xjSf7xs4BQgyWc3AsF9gG3Uxs1GkNVLPL13aK4IlvdnYsoDDiGyjJVr3SibqsfE/7/ybULuTkA2gT9syUGmcKz2XdOBvfBWYSd37rMPryjY2VaGNep9uqzYH5VV9QMVHBIvOTr/EdB9eE+bdPJ29nRW4KO4C7TutGCUi73UU8ZGGlew5OwQg3bgJcEccCbe3yoGA3akofJEpaNoe+SVISh+GXrF4RpOQXi+HJFLa3CIp/Y6i8Jxuveb41ZYxvoodp659I5MAIpL3ukYZf+dRg82mw7+PkaL6fJFYNDKnV9xdSpi/GSrGxNXwGyUtyYzpOvcDqhqVnx9AhLOo3ZLIa2QcCm6Ex4DvBeQRv7WUFQCtiz4z09eo64nTlQeBY4O8eQSjj3MJ7dFzns/yNJUY575Psyt/UtSfWbiIgvuaf6z+rvHc1LepcA9v47oRmpPSdRf+YOzTFW/I2WmQeYPXTcq9WDNTtu8CXs/Biu/wY/sv2U4ujZQB8tJbj15EyJd9ea+MGQ9a6J50PTwZ4TKBkGQ5gAw8sOLHD1W3cBjXQz5QS93hwt+mIuySyoz1LZ1p0L6/XvxX5fkyD6ZG6eritTbqpLDCwUF1zFlUijwWBRlISFo4wfhDim5vhw9/UpY6E+tfZaxxnyzpAYs6CMyGGzXIqniE64DWnIBCtLQkQTpNf4NVHS2l/sorLnPfYsEuMQ3GM+zH8tcgMbMko+1bJcBriDWO8j3sx/qVXa8vTcs7UfnLugrtkKJVprM3Cx0G0d9prTShwqBJFoFy0wznlX8tAWBYSt7WDb5goJu9Xw0vJ7roeerDZSxvelkuLJ6dqZavMwWNXAsVtrxq62DW4awVstQWuNooXEWEv3sxZMtbnU4YyLjKzmxzwutOxyqhfc7Mf992wAN07T0l9jQXde8FU8IjbvA5XNjzLSJbqb4+2uCWofpj90fpj6UHcdWg3pYI18n+KCUPVn+GWkJ9/kP81LtLGzCfftRViYspjMZ9cbnuy3EmFpsISgXFVDnVheJCr6a7eD3Rc3eGJlebHCsfahV4FLmVXeVPlN23vXL6I/uptxcJngxg1oc99tBfi7/bWEudYgMSrG/fS4hHxwl2VM0p9bHkNePMA0/jXXkl6/AmOhHaijbGdAT/PZFDxgf85YxdtqchiW4E3H3HVvV+XFJbh1jjnkmVVkoWNksrK0I2dBPXI9oSCZkv3S2axw67aqc8TX5TKccc9hfDJiF+hGVmGr3G9nH9wy0uqelyxtWK7ZwzsLy11KJeX5btX3NRWG2zg4Tp2UuSf0+G62OI8tS7rwJEXt+feqE4jL+VQabK1ThRMJhTxnRzO/tAPqhrp6X1EYA4TrA08fRJllhjqFqThRf2WwNOYaK7mpolGND3XZszJFuI/4peNm/U2QR5x1PKBfF6E84hTutMVoN+xg8qtJaB2UJZWWpsb4vIHX4ldTc7e4td+wM9P1LTrVSZy5PoMz3vSQGk/YCu/0g4GqsMxfEtYWA3fVEgcx1TVtYXOo7USfbAc51UcHxsrWUSTsPuiFOI91op+PfTv0pyrJwZdqF1taobLcYOe5HBfz/yAsnDhgZ4jJH4mvsFwU4ZSVIsw3qUK0As3bzJye0MrLe29IB9/dIqAIxHvzRkCdxp2GDpke9xoXkfMxO4Rs6SDeX9GcpnJ6K0IsCGaynKMUomEh6TByxMiSNfsc769sSDu2LxEpD2AxDDt3Q7uRb4ym38+LeidcmHW+pSXpCXZLI3xz2fmoQpIAr5BUph7Zi8imtJgGtpZdnyEWb92WdY7wutUdZ9z1H7UZ/HIvgz1jzp2Y75Afl6KzifXitWC65HPz0HEoW6brylMnw9tcmfJg+1C01chvJ+I6SQD2bBhHrMevT7OCTkOnRtTH8+1Ru3/dubqo6YrxydY0126lf9FkxAbRerLuTCQ4ex0tlXDKDfuArScSQOA4gAD6GBJCHr2OD1A3Z6ocX4y4MqRam2A0deXR46oaEnhzchZLasB/2od3mhKYKLTkMeFgWXO6R40qSLqNdjQTh5HKEvVwv27h8En+ESAlyEPC/GPL3A4i/pHin/4Iji1kuwNv/xeb8b/V6wX4OSwqIoDFYicJQIfnXeihMxrhyqV3afv1iNV8aw4Q53EiYxYVVNbFfhNvUCiRIX4lGzWPTRZdtmrqenBmV5u8O1rbeS7pASN/W+B93Ct5FEZTaQrtHenIIP7qazIcB/7FUGBcY1FObcgFx40KBTLIu2g66CKrUSza9Yl9MrErUtl6IOGqScbe2DtEykg82rKEB+29qQYdUZ2vJaxHBtUbVzC754uFhB1umAJW6VRxDJASrSTMkYqYKmUqGE0fNcJ8IlB/mg5RzHqGHpdFTU35jdqvIstnKPh5eSqK5sqFIl3JocHNFYFMC3vD6PnXi3ZZ6mbDnnFd9x+Cdq6dmiHh5j30i3hYGU0lCnzVYN1t2o9d/wBm09i7/GBsAY2MEYVFTEr3kO1vA56VjYL6R87vxuPYXbzFAVvU1ahg1YHQZOPEI8nRMXn4EPssVIurXGokb80II/0q6hhDlSiN79X/YT2BZkX+75WmV2bcsflfRXgXH/lm1YwqUym7fTCdczdOcKtyVTUF+wimx7BCAwIrfPX0hCBLXQw7xbUNRsY9gslRzLAAbaV/Ej0v1Co4np3mkqdeJZdXFMe8fz2oc7xcBQgQxR16Df3ujr1suR4V3mTKfVfiAEYGz/AkbIwhY7RKAULNINMTf874jLjyVqHUsCheidHqv642MDMs5D2QApF05vnf121WLTu1EET8V4a4N+Cayl0Olq/EXonMA7dfcMn/QBh8vHNLSBY4u+ujm4STp584YYSbV8xPA6sbDk/dWcow+0i01amnTzfcIYH0KBieNIlD7KPiHtkCOoSf4xJVgYY8DRrGyEg4MrG80qteK8vcKT4n/9e4IXJ38YKmmO+68xLNsz36BuVy1+uk3n/hq/JEGAuxXpoboK37KivwzgX+FpNK2W0vOVPHtI8RO6ltFGMrlAzWdRmcKfT080uLeotpYNTH/nH8D/9Oigntsi2iKpKWwwpmgz3BASfmzIhrBwrO6uyilcPCiher2XEcPTOaKpPEtyGIpXozjNSebtu0DpGKk89OTAAaoDF9+9WEYOe1J4qk+4h/Re3J+CcYF+38aWF52R8BwRtuFfwgJLusV3UnZhdxnMSa2/CAZpvV9CvIlp+IcWrteAXGACqgH3kOyS5zCxmd7pMX11J3YyO5SbVWlfaZDhbybt+KX3L8sMPixI5Q0Sa3cMfdhCNJkSDlLmnt8obdcXbBig5h/ovtrHB2FCOUEBC3GI56yTgBx5Y70mOb1iHTcLLZiQ2vaYDGFPfp4DHWljJazA395Lt3yX+HIBPsbaIVle+Tl/7xodjF58gedrs2MiY8Xp5D8tcFqp37wWSnjK911lvpMzYr7QeRezFpSNKHhw/1WV1l2+ymYEUYIwQOiXyKlD53w0X4fKRZfVA6OmRssU3YYoR7RJWTqPn83IRErVmttWsLsd0nX0zAbHnTifz5jcm8MH09BKd36UG/F821WCgGvJbvB+2po0YSdo7hMvCgnXdwhh168+SYAw+3J11CPSdzafmeoNXjH+gVc9juEyUzICRU/U/PrHM2LzvPyljNipCay+PgYJ2QHWKhI4MpZ2OV3EmBgqUNLviAJoIy6lMMPg/zuQNnZaiM7eugIQK4JozkCAgKgLx7IB/ojcBpicD4vQq30mZt5BJtwJhtosVVzI2092w9WFi6xgjziWAHtR21IOwp1a93tUoKWO3W/LzDJM0km55M1ljoshCoW4xTCIy7A124YC0iDSffPzHxmgaoDGG3GhFq9VtTmPtpB6uBk8p5HSra7kVreMUtP83IDaC9Sxgr1XX8MEsULLNvhGdRU6iZRnqCytxHgSCkh/AwRrY0RvIoIg0r3z9R85oOLB07pUZKfvR/CfROFiP6p+cbJUnn1v5boXw98a7Nugg+9tIzh1w/agh/4F/Uy0K33nOnPf/rF3hzgL2H1Fu+lZhplEhOUFwjSOkqUe/w/JDQ3kjGlusevBeTa/nlmVkxtkuUPtIu+lgYI18RApK8PCTMTsMvr0joDRQCQ09d90BO59OMi7vnbDv4NIGGvNhjUcECvfukWqvYRD+YLlyRVBordLw+6WB/8gOxp3/Z8/dk0Gr+DEOoxx0UH4HWQSt+h1ZCa25DKyHAiQo5QMHPy6mj0jh/MOXnDIlqsN7pPGb3GaIytK84boFVErJikMuUVndBXVrcHjDjzA8Dj3uvSxiDrk5tvLb9Zu4NXmUmGhAu9gnsSVL7eH5chFiH6KR+LvKLBxGunhLmN5D7Efro7ryTgJuH4+SmBve8kPCJm5T8lT+PlBM6YKeHv//zCPVypG1JhXLQbuO06pCSNCO6cmcblb7oPKEUX5K/31rtSMlOaYmxweZxq22q8TWir3C8VFyaqGJfR6ezcz46J5ibRPU32uYQnr5ZiSEIegmR0+sntUmnitrqN2SkcBIDnZtbUweAd4sEHPfdKWFkGcicTE2v57hXYGeyxsfjSw9mI6bNKv8HRIdoMP0+HorW4kIdF76abpuFzpqP4Hf3I1cDS9aejuLFUorao3MZ9Kbd9FvePuhaoKqmIlZItVAVDfU3hTvVHgsu9K90Kl8TDdn2AQ94m1hWnywUv21HergyGQ9w+9BICWT83Av0iUKhmP+e4eblKRgUlc05hI2AKqDiM+rWqxcFYkMc2uan2/bj9/AW49dc+HP0YOvn5Mm/ZiJZzyTDnHsfSvBXp3ANgJb3ZYqVjWnH9q1w7A2xDEX5XSB+f2mRwK5TGXjyUuK5A5aI7CDPv1dhEPNb6MYhihDUyq0sSrkrKHdph7r770EnoUPnQQDbUsLUGGbffdHiw1zGnk4vPg/NWq3Fv+tC7qZYcVb1lo7ekAuyjzrOVZs+9FnPeKxV11Xl2FhYqSuHFjdHOtVeCS+WVfErTydBAX2A7YlG8CD6MSHoEnhB/q5VXOArhPbZE3R4PIFeDBnlVOb8+wMsLFlDlrDMDG1mtWLZghSh+O0UokjMYP3lvQ5iQl8X+skbU4VBb7MQqc4M5r6oWKgRMsxAjVDDci0u1Gn01XTrecJZ2hq8ZydyDbBkzXQUj8lZvxXeQXZBF+3GKXOBqpryHFsLS1VZ71BdpEPtg7A8aalr6a4wuf2UNr2rNPowdo4xhn0nWUUzQi3is/gtnmQ0t7F5Th++ie3RbzWB1zRvuCQ1miynGHCrOG9zhXrvc84fgdl9moTZbaAeuZUTgRgOtJWuQQeM8bD5ZUlaYo4los73u38XPrTe/H52csivWDo80eequBwflm66NkWuxTbjLluOI7/+dYpxa8AxGJ5sttNqP/dVU9CLsmxX0SdKaE2MhtVLFoTZRI38zNRY86clHmyEjoh/BGkgVTakgYyuNlbFCcXPjyJ5301MyC8/ot784FAhD9DsToFMwJr5Tt9wEIC3lDDRaG2pBGB38fjMpz7hh7y0wOlPKuZPvOCedj0RN68wbpuWC8BCTxOIK0O/JXNpyna8WNqQJHSc4yFSxAwmD10BVQR3fxEUQ8V3GamEclv/pMUncCavFJHyJpOe5FgEItB6k3skoVhhXp3y7g8uigBmD+ASZlstt59i1t79KCt6k1g0ZrOC/r7V0wW93I3VSj0tFaiOOMxlmx5mrYcvnWiZ8JiYqqAvIJ1if8j2jQ8AIpljp/WSv5cabcVtR0TCTYPxG3ir7PodEVfFNs3w1agYBFGwQlhl5fOldd+Er9SQpBK/+AEPdTJhhvwuGBSQtegmD1axOzer0agqbxwR687c1ewQDhY0uC8//vS/ihEFywq6B93NaicfOA89hh4ZNTaCNc2nm85Lsw0n0J+r39e1z2AB3DMD0T3XHyJDEjmcRpKniH35ix1BuL+nhDVowC6IpQ+QFZ91zOAllIXAo21vnFrl9xfhVtmziC1oHbPfc0Fy0URCGa9A71u80GvAeBwR8iobrC0/Q5GwJYYp3BRUAYkCFXXZap836DRGp3XE7tUKioi04vHUs0XthNY1FgTm5AW6klyODAbu725m1kFkUgOXe/kn0VuGSDbv6/sdcsimL9h7ypusw5wQcSraxYrWNKHf2wN2uYEWOhTUc+SIZw4RXF9djiPU4x6vcf6idmxZRHjajv+j9Y1Ga9sB24RKgJOyN4kNNlp862f9f53IN1VUtHWqKV3rBYZEw9CSPK6f1JAkwM89REWGsdie4j+h29CtqvmNH6kF4c5WfNZSA6MrBkidPSWsEwY/4ODfjdhMj7VO6Ih9s/trkyaRZZv3aZQ9bL+WHYZ0Uph0ysq05kvRyjJT42wfMO79G3Q3k+svb04V4Od+IAaLWOyQWC5EgPCpHZz8xt9j3i8n+QF/hV8qeMtHH+tSby18L3D/guZp6/XLPaKJeC1xexivIT66nZl+naKQVaQZbrjV3ly7xTq4WTS+n1O1/EJNbU3NbHlteUuKpiRC4DgXjCBepJmM2qRDfMi186X2NA1S9IU/AU4fqXxWC/TLrADgzlD4zCLoDfh8hBcQAUr0cglrq7A/XRIFmgujJKy3O/XrSdjLNMcuGaUS5BL2OixNbovyvKoTdhhPwDctTqm77kiV9awj+6ckV4+Qwet0KRoXj72b2MxlEwFDp6n5dHfTYjgueodEbSxfZ3o6B0kIpet2uMlYDN8QEGLvIWFOCfuTxPqrguXBZz3dqV9FxF2mObadKIclE7Y7LI/tDfa+4ip1H6Avga/uj668bc/L6yD5JRdXjpIAcMNR+DjsrdRmyJ4ITOSyqq4/BNzBkDAZz0eLlP1N7+HhZL+WwI5/GpQM9ux4KZFwhhxXqMThIMXRg8+6xPg33lcLgrxkEuZjVn6nnw4kdd4XRhZRVrtpuHlPeDX8Fmuvz2BAz8mCM9baa60mO4aW/b9JgXgXGagOP2z1HItal6OEh1hcaXL12M2y7L9mabPZ1f4fN0aQeknewEhNpn1DkLCkJ2jadbXR6h1E3GPFw/5I7wAoQIWnPXbVMjJmy5tQFOwHiz11jQ9qXREQ9grqxEMWRU3AWueF9Cq2II2OGJuAvGMzymS226yrvNsINVbqB/hxKUVYfXPbhKghQ9J7WGfYQsHNy8MxKCqHYz6S29rYX4IaAW8gxEj+NehaJ4cokzSVb7OcdVgw5cWXxfASHXWyhBgAoaVJ2oAXRLwpmpSFtxeYlFzVE4PxUdhg2hh+WU28gDNnhgjlmjCH8/P7ifwguTv67Q8mWmg0SxoXmy8wYxV6albdl2U4tpLigMepjHMkCxnQwWC+U69a/vZfJNOg43G3TFdEuDZW0szOy41iUQ/btEyfjR/3LZVqSEnEt50NLf7XFKazTsPQB+jweeRZL477wK5AIEa7S5gTBmZhiFxRXRKLeDYe4mWRbS20pm/xYRNSOdL+be3LS79OmU6V749y4FJN1Xr9kgMEp0aURpDxfu/0wruLEXc8t8R7ezsCm6DyGCVjyV2lgRSaiOf18CRK5PICE/JxB5BrHwHFcH9L03h+2VmEuJRPoW2zaYC6obu2yEUFxsHrsgfZdmFQVNARvcLqzqpSNTqBQt1mt8sTVzR7PVl2cVCi4Uiiot6zEnGYIjudPqDNUNHt8df51feG0lA/Eo4RLoBEkUzC+mQo65gDxLuAz8w0vAJu4QH6kek4n1xX50JHic4z/CRA35jn0JmeoMnjNDRbxDWUxvRnHkTyvzMYKI8fYdgUl4OMO3bPhm1VT+IS+2+HRztQ4UJvxvVgCEC/Jnp47Lv+7zqwsGSEzGevMWB7quwjyFXvU5Zt7dtkcLmSZkN5vyl+9mWNiBntnIP/5q0M/Yyo09NTaTEIlUNQCP2prhGWFgvf6bAZvqPMWkEO3VodoTlbcCNRIQ/xF+CdjfNvO2UC6yizqtBH2W3PTlScMPrYqWSLJ4O9l0y+hHOiDQRnus8tl1TwPvL+6kB39chQQRr5tvDL9yrsP91G/TI4jRy8tNEn5hrfTKnxiRClEx0tvc+6pADrjNAXlx3HVj8+3xX5zYR5b1ryzrLn1pbO83HbNQ0gIwmWByIjF7dkupH3YTY/ROOb+BtLCsJEn+G3kQo+4+Pel2hrZxNu3Z1SNAHiFeokQFYR4c46zgYqT//UTObbqHoJ9E58Ecdbvpx7avfnJlEcMQAIA++wnhf895DoBCJ/3/DUvrp9opcWLGgYWEwFYOIhxkG/PiYibFZMGKMxAeZ4dEalL2XdvM5AgppQpyDC7D0yWdusRhhBhcUEiPnmmB2ZShBmAiwdzCkStB1WtRgVEGKPF0M+vY6D4Sd+HBwyo+MQRFodRlaPQ5Hi/Vg0oohcQwSibMR3tApe9tjL5MCcBzfuvLggHUzw3VAmS6kM2bZuL0/VNKqML75am3eVXq0ZllmwYpk5GBzKquCZizL1CvlyjBdNsXgqdYZV5LFgSeQSrZuTK/o0ZyoUKVsQ1fdeBQ/L3KbL9+QikDsxjTCV1xAzMBGgw0azu4jYhl6l/KwzKmGeijySIrOK1ZTInW49sWLrF8pOWM7G6mB0FyISR4E4OI4WBZGLYHVw5uDhxjpiHcfYBcsCe/3H1WNrlrxwgPioftXZaCw2BgFc+MqZTFjicMNGcmPGslDoc3ECQDDDAXMZdMQ4TGPGrARjzYzRbIMIB9syqGxYwsACAA==";function cc({parent:i,mat:t,matNoi:e}){let n=new Kt;i.add(n);let s=(a,l,c=0,h=0,d=0)=>{let u=new se(a,l);return u.position.set(c,h,d),u.castShadow=u.receiveShadow=!0,n.add(u),u},r=(a,l=56)=>new Bn(a.map(c=>new _t(c[0],c[1])),l),o=(a,l,c,h=20)=>s(new Xe(new De(a.map(d=>new Y(...d))),h,l,8),c);s(r([[0,.055],[.13,.06],[.215,.1],[.248,.165],[.225,.235],[.195,.265],[.2,.285],[.25,.318],[.246,.334],[.212,.33],[.195,.29],[0,.29]]),t);for(let[a,l]of[[.218,.102],[.232,.222],[.197,.27],[.249,.326]])s(new me(a,.009,8,56),e,0,l,0).rotation.x=Math.PI/2;for(let a=0;a<24;a++){let l=a/24*6.2832;s(new te(.02,8,6),e,Math.cos(l)*.2,.09,Math.sin(l)*.2).scale.set(.8,1.5,.8)}for(let a of[-1,1]){let l=s(new me(.048,.007,8,28),e,0,.165,a*.249);for(let[c,h,d,u]of[[.062,.008,0,.024],[.046,.008,0,.004],[.064,.008,0,-.018],[.008,.066,0,0]])s(new Qe(c,h,.008),e,d,.165+u,a*.25);for(let c of[-1,1])o([[c*.065,.165,a*.238],[c*.11,.195,a*.222],[c*.15,.175,a*.198],[c*.13,.145,a*.208],[c*.105,.162,a*.222]],.007,e,24)}for(let a of[-1,1])o([[a*.2,.27,0],[a*.3,.3,0],[a*.325,.385,0],[a*.275,.415,0],[a*.25,.375,0],[a*.275,.355,0]],.019,t,32),o([[a*.23,.17,0],[a*.305,.215,0],[a*.3,.3,0]],.015,t),s(new te(.028,10,8),e,a*.296,.302,0);for(let a=0;a<3;a++){let l=a*6.2832/3+Math.PI/2,c=Math.cos(l),h=Math.sin(l);o([[c*.17,.12,h*.17],[c*.225,.07,h*.225],[c*.19,.012,h*.19]],.03,t),s(new te(.042,10,8),e,c*.21,.098,h*.21),s(new te(.036,10,8),t,c*.19,.022,h*.19).scale.y=.6}return n}function Gf(i){let t=7,e=()=>(t=t*16807%2147483647)/2147483647;function n(B,k,J){let O=document.createElement("canvas");O.width=B,O.height=k,J(O.getContext("2d"),B,k);let G=new hn(O);return G.colorSpace=Be,G.anisotropy=8,G}function s(B,k){return n(512,512,(J,O,G)=>{J.fillStyle=B,J.fillRect(0,0,O,G);for(let v=0;v<260;v++){let I=e()*G,P=2+e()*9,U=.004+e()*.012,N=e()*6;J.strokeStyle=e()<.7?k:"rgba(190,110,60,.14)",J.lineWidth=.5+e()*2.2,J.beginPath();for(let L=0;L<=O;L+=8)J.lineTo(L,I+Math.sin(L*U+N)*P);J.stroke()}})}let r=s("#4a1c0e","rgba(20,4,0,.45)"),o=new tn({map:r,roughness:.38,clearcoat:.6,clearcoatRoughness:.25}),a=new tn({color:7211784,roughness:.32,clearcoat:.8,clearcoatRoughness:.2}),l=new Ue({color:14724424,metalness:1,roughness:.3}),c=new Ue({color:9067044,metalness:.95,roughness:.34}),h=(B,k=.6,J={})=>new Ue(Object.assign({color:B,roughness:k},J)),d=new tn({color:15855592,roughness:.12,clearcoat:1});function u(B,k,J=0,O=0,G=0,v=i){let I=new se(B,k);return I.position.set(J,O,G),I.castShadow=I.receiveShadow=!0,v.add(I),I}let f=(B,k,J,O=.02)=>new Tr(B,k,J,3,Math.min(O,B/2.1,k/2.1,J/2.1)),p=(B,k=48)=>new Bn(B.map(J=>new _t(J[0],J[1])),k),x=B=>new te(B,24,18),m=(B,k,J,O=24)=>new Ne(B,k,J,O),g=(B,k,J,O,G,v,I)=>{let P=u(new me(B,k,10,48),J,O,G,v,I);return P.rotation.x=Math.PI/2,P},b=(B=0,k=0,J=0)=>{let O=new Kt;return O.position.set(B,k,J),i.add(O),O};function E(B,k,J,O=.1){let G=b();u(f(B,k,.09),l,0,0,0,G);let v=u(new Ce(B-.07,k-.07),new Ue({map:J,roughness:.55,metalness:.15,emissive:16777215,emissiveMap:J,emissiveIntensity:O,envMapIntensity:.4}),0,0,.047,G);return v.castShadow=!1,G}function C(){let B=b(0,3.6,-1.17);u(f(3.12,.96,.07,.03),l,0,0,-.04,B),B.add(an(3.04,.88,(O,G,v,I)=>{Pn(O,0,0,G,v,v*.19),O.strokeStyle=on(200),O.lineWidth=5,O.strokeRect(v*.23,v*.23,G-v*.46,v*.54),["\u5149","\u6D41","\u5FB7"].forEach((P,U)=>Vn(O,P,G/2+(U-1)*v*.66,v*.51,v*.49));for(let P of[-1,1]){let U=G/2+P*v*1.3;ci(O,U,v/2,v*.12),Rs(O,U,v*.34,v*.09,P,v*.035,200,1.5),Rs(O,U,v*.66,v*.09,-P,v*.035,200,-1.5)}},{depth:.085}));let k=an(2.2,.55,(O,G,v)=>{let I=G/2,P=v*.62,U=v*.25;for(let N=-6;N<=6;N++){let L=-Math.PI/2+N*.29;Ar(O,I+Math.cos(L)*U*.9,P+Math.sin(L)*U*.9,L,v*(N%2?.24:.34),v*.05,200)}O.fillStyle=on(230),O.beginPath(),O.arc(I,P,U,0,7),O.fill(),Rs(O,I,P,U*.72,1,U*.16,110);for(let N of[-1,1])Mn(O,I+N*U*1.3,v*.8,I+N*G*.47,v*.88,v*.11,5),Rs(O,I+N*U*1.9,v*.6,v*.17,N,v*.07,220,2)},{cut:(O,G,v)=>{O.moveTo(0,v),O.quadraticCurveTo(G*.28,v*.55,G*.38,v*.2),O.quadraticCurveTo(G/2,-v*.2,G*.62,v*.2),O.quadraticCurveTo(G*.72,v*.55,G,v)},depth:.07});k.position.set(0,4.34,-1.17),i.add(k),[["\u7956\u529F\u5B97\u5FB7\u5343\u5E74\u76DB",1.93],["\u5B50\u5B5D\u5B6B\u8CE2\u842C\u4EE3\u69AE",-1.93]].forEach(([O,G])=>{let v=b(G,2.45,-1.02);u(f(.56,3.1,.07,.03),l,0,0,-.04,v),v.add(an(.5,3.04,(I,P,U)=>{Pn(I,0,0,P,U,P*.17),[...O].forEach((N,L)=>{let y=U*.1+L*U*.8/6;Vn(I,N,P/2,y,P*.52)})},{depth:.07}))});let J=an(3.3,1,(O,G,v,I)=>{O.strokeStyle=on(230),O.lineWidth=12,O.strokeRect(4,4,G-8,v*.1),Qh(O,8,v*.165,G-8,v*.165,v*.025),Mn(O,20,v*.31,G-20,v*.31,v*.09,14),ci(O,G/2,v*.37,v*.15);for(let P of[-1,1]){let U=G/2+P*G*.445;Mn(O,U,v*.36,U,v*.96,v*.085,4),ci(O,U,v*.37,v*.1),Mn(O,U-P*G*.04,v*.45,G/2+P*G*.14,v*.36,v*.05,8)}},{depth:.06,cut:(O,G,v)=>{O.moveTo(0,0),O.lineTo(G,0),O.lineTo(G,v),O.lineTo(G*.9,v),O.bezierCurveTo(G*.91,v*.55,G*.8,v*.6,G*.72,v*.44),O.bezierCurveTo(G*.66,v*.58,G*.56,v*.38,G*.5,v*.56),O.bezierCurveTo(G*.44,v*.38,G*.34,v*.58,G*.28,v*.44),O.bezierCurveTo(G*.2,v*.6,G*.09,v*.55,G*.1,v),O.lineTo(0,v),O.closePath()}});J.position.set(0,2.5,-1.07),i.add(J)}function T(B,k,J,O,G){u(f(B,.11,k,.03),o,0,J-.055,G),u(f(B-.06,.03,.03),l,0,J-.115,G+k/2-.02);let v=B-.3,I=an(v,.4,(U,N,L)=>{Pn(U,0,0,N,L,L*.2);for(let y of[-1,1])Mn(U,N/2+y*L*.45,L/2,N/2+y*(N/2-L*.4),L/2,L*.14,6);U.fillStyle="#000",U.beginPath(),U.arc(N/2,L/2,L*.34,0,7),U.fill(),U.strokeStyle=on(230),U.lineWidth=L*.04,U.stroke(),U.fillStyle=on(255),U.font=L*.46+"px Tho, serif",U.textAlign="center",U.textBaseline="middle",U.fillText("\u58FD",N/2,L/2)},{depth:.045});I.position.set(0,J-.33,G+k/2-.09),i.add(I);let P=J-.1-O;for(let U of[-1,1])for(let N of[-1,1]){let L=U*(B/2-.14),y=G+N*(k/2-.13);u(f(.17,P,.17,.05),o,L,O+P/2,y);for(let R of[J-.56,O+.3])u(f(.2,.05,.2,.02),l,L,R,y);u(f(.26,.13,.26,.06),l,L,O+.065,y)}}T(3.9,1.5,0,-1.9,-.45),T(3,.95,-.82,-1.9,.9),C();function _(B,k,J,O){let G=new En;return G.moveTo(0,0),G.quadraticCurveTo(k,B*.45,0,B),G.quadraticCurveTo(-k,B*.45,0,0),u(new Ms(G,12),J,0,0,0,O)}let A=n(512,512,(B,k,J)=>{B.fillStyle="#c8913c",B.fillRect(0,0,k,J);for(let O=0;O<1400;O++)B.fillStyle=e()<.5?"rgba(90,50,10,.07)":"rgba(255,225,150,.06)",B.beginPath(),B.arc(e()*k,e()*J,1+e()*7,0,7),B.fill()}),H=n(1024,256,(B,k,J)=>{B.fillStyle="#666",B.fillRect(0,0,k,J),B.lineCap="round";for(let O of[J*.18,J*.82])Qh(B,0,O,k,O,7);for(let O=0;O<6;O++){let G=(O+.5)*(k/6);ci(B,G,J/2,J*.2),Rs(B,G+k/12,J/2,J*.16,O%2?1:-1,12,220)}});H.colorSpace=li,H.wrapS=Ji;let V=new tn({map:A,metalness:1,roughness:.24,clearcoat:.5,clearcoatRoughness:.15,envMapIntensity:1.7}),Q=V.clone();Q.bumpMap=H,Q.bumpScale=6;let nt=(B,k,J,O,G,v=40)=>{let I=new De(B.map(y=>new Y(...y))),P=new Xe(I,v,1,14),U=P.attributes.position,N=new Y,L=new Y;for(let y=0;y<=v;y++){I.getPointAt(y/v,L);let R=k+(J-k)*(y/v);for(let M=0;M<=14;M++){let S=y*15+M;N.fromBufferAttribute(U,S).sub(L).multiplyScalar(R).add(L),U.setXYZ(S,N.x,N.y,N.z)}}return u(P,O,0,0,0,G)};{let B=b(0,0,-.45);u(f(.62,.06,.4),o,0,.03,0,B),u(f(.54,.05,.34),l,0,.085,0,B);for(let k=0;k<3;k++){let J=k*Math.PI*2/3+Math.PI/2,O=Math.cos(J),G=Math.sin(J);nt([[O*.15,.36,G*.15],[O*.22,.27,G*.22],[O*.17,.17,G*.17],[O*.21,.12,G*.21]],.055,.028,V,B,20),u(x(.045),V,O*.19,.3,G*.19,B)}u(p([[0,.26],[.15,.27],[.25,.34],[.29,.44],[.26,.53],[.2,.58],[.2,.62],[.255,.65],[.26,.68],[.22,.69]],96),Q,0,0,0,B);for(let k of[.34,.58,.66])g(k===.34?.25:k===.58?.205:.262,.012,l,0,k,0,B);u(p([[.23,.68],[.2,.74],[.13,.81],[.06,.85],[.06,.88],[0,.88]],96),Q,0,0,0,B);for(let k of[-1,1])nt([[k*.24,.54,0],[k*.37,.6,0],[k*.39,.73,0],[k*.3,.79,0],[k*.26,.69,0]],.036,.022,V,B),u(x(.03),V,k*.39,.73,0,B);u(x(.065),V,0,.93,-.01,B).scale.set(1,.85,1.25),u(x(.048),V,0,1,.07,B),u(x(.026),V,0,.985,.115,B);for(let k of[-1,1])u(new We(.016,.05,10),V,k*.03,1.052,.06,B).rotation.z=-k*.5,nt([[k*.04,.93,.05],[k*.05,.875,.09]],.022,.018,V,B,8);nt([[0,.94,-.08],[0,1.02,-.13],[0,1.08,-.08]],.028,.008,V,B,16)}for(let B of[-1,1]){let k=b(B*.82,0,-.3);k.scale.set(B<0?1:-1,1,1),u(f(.42,.05,.28),o,0,.025,0,k),u(new te(.15,40,20,0,Math.PI*2,0,Math.PI/2),Q,-.01,.07,0,k).scale.set(1.15,.6,.85),g(.15,.014,V,-.01,.07,0,k).scale.set(1.15,.85,1),nt([[.13,.085,0],[.2,.1,0],[.235,.15,0]],.032,.026,V,k,12),u(x(.035),V,.245,.16,0,k).scale.set(1.3,.9,1);for(let[J,O]of[[.1,.11],[-.1,.11],[.1,-.11],[-.1,-.11]])u(x(.035),V,J,.07,O,k).scale.y=.6;for(let J of[-.045,.045]){nt([[.02,.15,J],[-.035,.37,J],[0,.6,J]],.015,.022,V,k,16);for(let O of[-.04,0,.04])nt([[.02,.165,J],[.085,.15,J+O]],.01,.004,V,k,6)}u(x(.13),Q,-.03,.66,0,k).scale.set(1.25,.82,.8);for(let J of[-1,1])for(let O=0;O<6;O++){let G=_(.3-O*.018,.05,V,k);G.position.set(.03-O*.012,.73-O*.028,J*(.095+O*.004)),G.rotation.z=1.85+O*.1,G.rotation.y=J*.12}for(let J=-2;J<=2;J++)nt([[-.14,.66,J*.02],[-.27,.62,J*.04],[-.34,.5+Math.abs(J)*.02,J*.055]],.022,.004,V,k,16);nt([[.06,.69,0],[.18,.8,0],[.11,.93,0],[.07,1.05,0],[.12,1.13,0]],.052,.022,V,k,48),u(x(.037),V,.13,1.14,0,k).scale.x=1.3,nt([[.16,1.138,0],[.3,1.1,0]],.017,.003,V,k,10);for(let J of[-.028,.028])u(x(.008),h(1707269,.2),.145,1.15,J,k);nt([[.11,1.175,0],[.06,1.2,0],[.01,1.18,0]],.009,.003,V,k,10);for(let J=0;J<5;J++){let O=new Kt;O.position.set(.3,1.09,0),O.rotation.y=J*1.26,k.add(O),_(.085,.035,V,O).rotation.x=.5}u(x(.018),l,.3,1.11,0,k)}for(let B of[-1.5,1.5]){let k=b(B,0,-.66);u(p([[0,0],[.13,0],[.135,.04],[.085,.08],[.082,.5],[.115,.58],[.12,.6],[.095,.6],[.075,.52]],64),Q,0,0,0,k);for(let J of[.09,.3,.48])g(.087,.009,l,0,J,0,k);for(let J=0;J<9;J++){let O=J*2.4,G=.015+J%3*.018;u(m(.005,.005,.45,6),h(9198124,.9),Math.cos(O)*G,.68,Math.sin(O)*G,k).rotation.set(Math.sin(O)*G*1.4,0,-Math.cos(O)*G*1.4)}}let K=new Y(0,0,.02);{let B=b(K.x,0,K.z);cc({parent:B,mat:Q,matNoi:V}),u(m(.2,.2,.02,48),h(9274745,1),0,.29,0,B)}let tt=[],ot=n(64,128,B=>{let k=B.createRadialGradient(32,86,2,32,76,52);k.addColorStop(0,"rgba(255,255,230,1)"),k.addColorStop(.3,"rgba(255,200,80,.95)"),k.addColorStop(.65,"rgba(255,110,20,.45)"),k.addColorStop(1,"rgba(255,80,0,0)"),B.fillStyle=k,B.beginPath(),B.moveTo(32,4),B.bezierCurveTo(44,46,62,70,56,96),B.bezierCurveTo(48,128,16,128,8,96),B.bezierCurveTo(2,70,20,46,32,4),B.fill()});for(let B of[-1.2,1.2]){let k=b(B,0,-.18);u(p([[0,0],[.18,0],[.185,.03],[.15,.06],[.16,.09],[.07,.14],[.035,.22],[.055,.27],[.095,.33],[.09,.38],[.04,.44],[.03,.52],[.05,.56],[.03,.6],[.035,.66],[.13,.71],[.135,.735],[.11,.735],[0,.72]],80),V,0,0,0,k);for(let[G,v]of[[.165,.05],[.095,.355],[.133,.728]])g(G,.01,l,0,v,0,k);u(m(.056,.06,.46,32),h(11735564,.35,{emissive:2753024}),0,.96,0,k),u(m(.004,.004,.04,6),h(2236962,1),0,1.21,0,k);let J=new si(new qn({map:ot,blending:Oi,depthWrite:!1,color:16763024}));J.center.set(.5,.15),J.position.set(0,1.21,0),J.scale.set(.1,.22,1),k.add(J);let O=new Ui(16752704,1.6,5,1.8);O.position.set(0,1.35,.2),k.add(O),tt.push({f:J,l:O,p:B})}let st={},rt=(B,k)=>{let J=new Kt;k(J),J.visible=!1,i.add(J),st[B]={g:J,t:0}},ht=h(3107626,.55,{side:ve});rt("hoa",B=>{u(p([[0,0],[.11,0],[.16,.12],[.17,.24],[.07,.4],[.065,.5],[.11,.55],[.085,.55],[0,.5]]),d,-1.66,0,-.1,B);let O=h(15899572,.5,{side:ve}),G=h(16773870,.5,{side:ve});[[0,1.3,0],[-.22,1.08,.06],[.2,1.12,.03],[-.06,.96,.17],[.14,.9,.16]].forEach(([v,I,P],U)=>{u(new Xe(new Qi(new Y(-1.66,.45,-.1),new Y(-1.66+v*.2,.8,-.1+P*.3),new Y(-1.66+v,I,-.1+P)),16,.011,6),ht,0,0,0,B);let N=new Kt;N.position.set(-1.66+v,I,-.1+P),N.rotation.x=.35,B.add(N);for(let L=0;L<2;L++)for(let y=0;y<8;y++){let R=new Kt;R.rotation.y=y/8*Math.PI*2+L*.4,N.add(R);let M=_(.15-L*.03,.07,U%3===2?G:O,R);M.rotation.x=1.05-L*.6}u(x(.028),h(15254842,.6),0,.02,0,N)});for(let v=0;v<6;v++){let I=new Kt;I.position.set(-1.66,.55,-.1),I.rotation.y=v*1.1,B.add(I),_(.36,.13,ht,I).rotation.x=.9+v%2*.35}});function X(B,k,J,O,G){u(p([[0,0],[O*.5,0],[O*.3,.05],[O*.25,.13],[O,.17],[O*1.05,.2],[O*.95,.2],[0,.18]]),c,B,k,J,G)}rt("qua",B=>{X(1.64,0,-.1,.3,B),u(x(.15),h(11122746,.55),1.64,.34,-.1-.04,B);for(let O=0;O<5;O++){let G=new Qi(new Y(-.2,.08,0),new Y(0,-.05,0),new Y(.2,.1,0)),v=u(new Xe(G,16,.036,10),h(14267946,.45),1.64+(O-2)*.012,.23,-.1+.08+O*.04,B);v.rotation.y=(O-2)*.09}[[-.17,.27,.07,15235343],[.18,.27,.06,15235343],[.1,.42,.03,12788250],[-.11,.42,.02,14239772]].forEach(([O,G,v,I])=>u(x(.08),h(I,.45),1.64+O,G,-.1+v,B))}),rt("tra",B=>{u(f(.62,.035,.24),a,-.62,.018,.14,B);for(let k of[-1,0,1]){let J=-.62+k*.19;u(p([[0,0],[.04,0],[.07,.1],[.062,.1],[.038,.015],[0,.015]]),d,J,.035,.14,B),u(m(.058,.058,.004),h(k?9071134:12572902,.05),J,.115,.14,B)}}),rt("ruou",B=>{u(p([[0,0],[.09,0],[.13,.08],[.13,.18],[.04,.31],[.033,.42],[.05,.45],[0,.45]]),d,.95,0,.1,B),g(.128,.008,l,.95,.13,.1,B),u(x(.038),a,.95,.47,.1,B),u(f(.5,.035,.2),a,.52,.018,.17,B);for(let k of[-1,0,1])u(p([[0,0],[.028,0],[.05,.075],[.043,.075],[.025,.012],[0,.012]]),d,.52+k*.15,.035,.17,B)});let q=-.82;rt("banh",B=>{let k=h(3495711,.7),J=h(14272906,.8);[[0,0],[0,.13]].forEach(([,O],G)=>{let v=new Kt;v.position.set(-1.1,q+.065+O,.82),v.rotation.y=G*.3,B.add(v),u(f(.38,.125,.38,.025),k,0,0,0,v);for(let I of[-.09,.09])u(f(.014,.135,.39),J,I,0,0,v),u(f(.39,.135,.014),J,0,0,I,v)}),X(-.62,q,1.14,.17,B),[[0,.24,0],[-.07,.23,.04],[.07,.23,.04],[0,.23,-.07],[0,.31,0]].forEach(([O,G,v],I)=>u(m(.055,.06,.055),h(I%2?13212245:14200938,.65),-.62+O,q+G,1.14+v,B))}),rt("co",B=>{u(m(.6,.57,.035,64),c,.05,q+.018,.88,B),g(.59,.016,l,.05,q+.04,.88,B);let k=(J,O,G,v)=>{u(p([[0,0],[G*.6,0],[G,.05],[G*.93,.055],[G*.55,.018],[0,.018]]),d,J,q+.035,O,B),v(J,q+.06,O)};k(-.2,.74,.21,(J,O,G)=>{let v=u(x(.14),h(12595228,.75),J,O-.01,G,B);v.scale.y=.62;for(let I=0;I<90;I++){let P=e()*6.28,U=Math.sqrt(e())*.13;u(x(.011),h(13910826,.6),J+Math.cos(P)*U,O-.01+.087*Math.sqrt(Math.max(0,1-(U/.14)**2)),G+Math.sin(P)*U,B).castShadow=!1}}),k(.26,.86,.27,(J,O,G)=>{let v=new tn({color:13208108,roughness:.42,clearcoat:.5}),I=(P,U,N,L,y,R,M)=>{let S=u(x(P),v,J+y,O+R,G+M,B);return S.scale.set(U,N,L),S};I(.12,1.3,.8,.95,.02,.08,0),I(.06,1,.9,.9,.16,.1,0);for(let P of[-1,1])I(.075,1.35,.6,.3,.03,.13,P*.1).rotation.z=.45;u(new Xe(new De([new Y(J-.08,O+.1,G),new Y(J-.155,O+.16,G),new Y(J-.165,O+.215,G)]),14,.028,10),v,0,0,0,B),I(.034,1.15,1,.85,-.172,.222,0),u(new We(.01,.035,8),v,J-.218,O+.216,G,B).rotation.z=Math.PI/2+.15,u(x(.022),h(10292504,.7),J-.232,O+.206,G,B),u(x(.016),h(10295826,.7),J-.17,O+.257,G,B).scale.set(1.5,.8,.4)}),k(-.28,1.08,.13,(J,O,G)=>{for(let v=0;v<6;v++)u(m(.028,.028,.1),h(13209469,.6),J+(v%3-1)*.06,O+(v>2?.045:0),G,B).rotation.x=Math.PI/2}),k(.18,1.14,.12,(J,O,G)=>{u(x(.075),h(7311156,.7),J,O-.01,G,B).scale.y=.5})}),rt("trau",B=>{X(.98,q,1.16,.2,B);for(let k=0;k<7;k++){let J=new Kt;J.position.set(.96,q+.205+k*.004,1.16),J.rotation.y=k*.9,B.add(J),_(.18,.11,h(4160812,.5,{side:ve}),J).rotation.x=Math.PI/2-.08}for(let[k,J]of[[0,0],[.07,.04],[-.04,.07]])u(x(.038),h(7114543,.4),.98+k,q+.27,1.14+J,B).scale.y=1.35}),rt("ma",B=>{let k=h(15318335,.75);for(let J=0;J<9;J++){let O=u(f(.3,.018,.22,.004),k,1.24+(e()-.5)*.02,q+.01+J*.02,.74,B);O.rotation.y=(e()-.5)*.15}u(f(.11,.004,.11),h(11735564,.5),1.24,q+.19,.74,B)});for(let B in st)st[B].g.visible=!0;return u(f(2.3,.84,.5),o,0,.42,-.98),u(f(2.32,.03,.52),l,0,.83,-.98),{flames:tt}}function Vf({parent:i,mesh:t,vang:e,x:n,y:s,z:r,s:o=.092}){let a=new Kt;a.position.set(n,s,r),a.scale.setScalar(o),i.add(a);let l=(X,q,B=0,k=0,J=0)=>t(X,q,B,k,J,a),c=e.clone();c.vertexColors=!0,c.metalness=.82,c.roughness=.38,c.emissiveIntensity=.7,c.side=Yn;let h=e.clone();h.color.setHex(14459958),h.roughness=.42;let d=e.clone();d.color.setHex(15380800),d.roughness=.5;let u=e.clone();u.color.setHex(16507808),u.roughness=.2;let f=e.clone();f.color.setHex(3810308),f.roughness=.12,f.emissive=new Zt(0);let p=e.clone();p.color.setHex(9067538),p.roughness=.2;let x=e.clone(),m=(X,q)=>Math.exp(-((X/q)**2)),g=(X,q,B,k,J,O)=>m(X-B,J)*m(q-k,O),b=(X,q,B)=>{let k=Math.min(1,Math.max(0,(B-X)/(q-X)));return k*k*(3-2*k)},E=(X,q)=>{if(q<=X[0][0])return X[0][1];for(let B=1;B<X.length;B++)if(q<=X[B][0]){let[k,J]=X[B-1],[O,G]=X[B],v=X[Math.max(0,B-2)][1],I=X[Math.min(X.length-1,B+1)][1],P=(q-k)/(O-k);return .5*(2*J+(G-v)*P+(2*v-5*J+4*G-I)*P*P+(3*J-v-3*G+I)*P*P*P)}return X[X.length-1][1]},C=[[-1.2,.03],[-1.13,.3],[-1,.47],[-.82,.63],[-.6,.79],[-.32,.9],[-.05,.96],[.2,.93],[.45,.95],[.72,.94],[.95,.8],[1.1,.52],[1.2,.02]],T=[[-1.2,.3],[-1.13,.6],[-1,.74],[-.82,.8],[-.6,.85],[-.3,.9],[0,.89],[.25,.95],[.5,.97],[.75,.9],[.95,.72],[1.1,.45],[1.2,.05]],w=[[-1.2,.02],[-.9,.2],[-.6,.45],[-.2,.82],[.2,1.05],[.6,1.08],[.95,.85],[1.2,.05]],_=X=>-.615-.3*X*X+.012*Math.cos(X*20)*m(X,.12);function A(X,q){let B=Math.abs(X),k=0;k+=.11*g(B,q,.38,.33,.27,.085),k+=.035*g(X,q,0,.36,.11,.1),k-=.018*g(B,q,.072,.38,.024,.09),k+=.045*g(B,q,.34,.66,.26,.19);for(let[P,U]of[[.6,.009],[.74,.007]])k-=U*m(q-P-.02*Math.cos(X*7),.022)*m(X,.45);k-=.2*g(B,q,.38,.13,.19,.125),k+=.016*g(B,q,.37,-.05,.18,.05),k-=.04*g(B,q,.88,.42,.15,.25),k+=.16*g(B,q,.63,-.1,.15,.11),k-=.11*g(B,q,.58,-.5,.15,.17);let J=b(.36,-.29,q)*b(-.43,-.31,q);k+=J*(.27+.02*m(q-0,.1))*m(X,.075+.055*b(.2,-.3,q)),k+=.1*g(X,q,0,-.27,.095,.075),k+=.14*g(B,q,.14,-.32,.065,.062),k-=.05*m(Math.hypot(B-.14,(q+.32)*1.1)-.095,.018)*b(.12,.17,B),k-=.05*g(B,q,.085,-.395,.045,.02);let O=Math.min(1,Math.max(0,(-.3-q)/.42));q<-.26&&q>-.8&&(k+=(-.1*m(B-(.23+.27*Math.pow(O,.8)),.032)+.055*m(B-(.32+.27*Math.pow(O,.8)),.055))*m(q+.52,.22)),k+=.02*g(B,q,.055,-.49,.022,.06)-.022*g(X,q,0,-.49,.028,.065),k+=.06*g(X,q,0,-.63,.34,.16);let G=_(X),v=b(.34,.2,B),I=G+.066-.018*m(X,.06)+.01*m(B-.09,.06)-.2*X*X;return k+=.11*v*b(I+.012,I-.008,q)*b(G-.004,G+.025,q),k+=.135*b(.31,.1,B)*m(q-(G-.068),.046),k-=.085*b(.34,.26,B)*m(q-G,.014),k-=.035*g(X,q,0,-.775,.2,.038),k-=.03*g(B,q,.33,G,.035,.035),k+=.085*g(X,q,0,-.93,.25,.11),k}let H=(X,q)=>{let B=Math.max(.03,E(C,q)),k=Math.min(.985,Math.abs(X)/B),J=Math.pow(k,1/.86),O=Math.sqrt(1-J*J);return E(T,q)*Math.pow(O,.82)+A(X,q)*b(.2,.7,O)};{let X=Ot?150:240,q=Ot?170:260,B=[],k=[],J=[];for(let G=0;G<=q;G++){let v=G/q*2-1,I=-.1+(v<0?1.1:1.3)*(.6*v+.4*v*v*v),P=Math.max(.001,E(C,I)),U=E(T,I),N=E(w,I);for(let L=0;L<=X;L++){let y=L/X*2-1,R=Math.PI*(.38*y+.62*y*y*y),M=Math.sin(R),S=Math.cos(R),z=P*Math.sign(M)*Math.pow(Math.abs(M),.86),$=b(.2,.7,S),Z=(S>=0?U:-N)*Math.pow(Math.abs(S),.82)+($>0?A(z,I)*$:0);B.push(z,I,Z);let at=Math.abs(z),ft=_(z),yt=1,vt=0;$>.3&&(yt-=.16*g(at,I,.63,-.33,.17,.1)+.3*g(at,I,.38,.2,.17,.06)+.5*m(I-ft,.012)*b(.34,.26,at)+.55*g(at,I,.085,-.398,.04,.018),yt-=.16*m(Math.hypot(at-.14,(I+.32)*1.1)-.095,.016)*b(.12,.17,at)+.14*m(I+.775,.028)*m(z,.18),I<-.28&&I>-.8&&(yt-=.45*m(at-(.23+.27*Math.pow(Math.min(1,Math.max(0,(-.3-I)/.42)),.8)),.032)*m(I+.52,.2)),vt=b(.3,.2,at)*b(ft-.11,ft-.085,I)*b(ft+.075,ft+.045,I)),k.push(yt*(1-.08*vt),yt*(1-.27*vt),yt*(1-.34*vt))}}for(let G=0;G<q;G++)for(let v=0;v<X;v++){let I=G*(X+1)+v,P=I+X+1;J.push(I,I+1,P,P,I+1,P+1)}let O=new xe;O.setAttribute("position",new qt(B,3)),O.setAttribute("color",new qt(k,3)),O.setIndex(J),O.computeVertexNormals(),l(O,c)}let V=(X,q,B,k=20,J=O=>Math.pow(1-O,.75)*b(-.15,.12,O)+.04)=>{let O=new De(X.map(N=>new Y(...N))),G=Ot?4:6;Ot&&(k=Math.max(6,Math.round(k*.55)));let v=new Xe(O,k,1,G),I=v.attributes.position,P=new Y,U=new Y;for(let N=0;N<=k;N++){O.getPointAt(N/k,U);let L=q*J(N/k);for(let y=0;y<=G;y++){let R=N*(G+1)+y;P.fromBufferAttribute(I,R).sub(U).multiplyScalar(L).add(U),I.setXYZ(R,P.x,P.y,P.z)}}return v.computeVertexNormals(),l(v,B)},Q=7,nt=()=>(Q=Q*16807%2147483647)/2147483647-.5;for(let X of[-1,1]){let q=X*.375,B=.13,k=.215,J=.19,O=H(q,B)-k+.082,G=(N,L,y=0)=>O+Math.sqrt(Math.max(0,(k+y)**2-N*N-L*L)),v=N=>.16*N*X,I=N=>.078*Math.pow(Math.max(0,1-(N/J)**2),.8)+v(N),P=N=>-.044*Math.max(0,1-(N/J)**2)+v(N);l(new te(k,40,30),u,q,B,O);let U=(N,L,y,R,M)=>{let S=l(new te(k+L,32,8,0,Math.PI*2,0,Math.asin(N/(k+L))),y,q,B,O);S.rotation.x=Math.PI/2-Math.asin(M/k),S.rotation.z=-Math.asin(R/k)};U(.08,.0025,p,-X*.006,.006),U(.042,.0045,f,-X*.006,.006),l(new te(.012,10,8),u,q+.016,B+.028,G(.022,.022,.005));for(let[N,L,y]of[[I,1,.1],[P,-1,.078]]){let S=[],z=[],$=[];for(let ft=0;ft<=7;ft++)for(let yt=0;yt<=36;yt++){let vt=-J*1.12+yt/36*J*2.24,kt=ft/7,et=N(vt)+L*y*kt,Ie=G(vt,et,.018),oe=Ie*(1-b(.35,1,kt))+(H(q+vt,B+et)+.006)*b(.35,1,kt);S.push(q+vt,B+et,oe);let Me=1-.14*m(kt-.45,.12)*(L>0?1:.5);z.push(Me,Me,Me)}for(let ft=0;ft<7;ft++)for(let yt=0;yt<36;yt++){let vt=ft*37+yt,kt=vt+36+1;L>0?$.push(vt,vt+1,kt,kt,vt+1,kt+1):$.push(vt,kt,vt+1,kt,kt+1,vt+1)}let Z=new xe;Z.setAttribute("position",new qt(S,3)),Z.setAttribute("color",new qt(z,3)),Z.setIndex($),Z.computeVertexNormals(),l(Z,c);let at=[];for(let ft=0;ft<=12;ft++){let yt=-J+ft/12*J*2;at.push([q+yt,B+N(yt),G(yt,N(yt),.022)])}V(at,L>0?.017:.0085,L>0?d:p,32,ft=>.45+.55*Math.sin(Math.PI*ft))}{let N=[];for(let L=0;L<=10;L++){let y=-J*.9+L/10*J*1.9,R=I(y)+.033;N.push([q+y,B+R,Math.max(H(q+y,B+R)+.008,G(y,R,.022))])}V(N,.0065,p,24,L=>Math.sin(Math.PI*(.05+.9*L)))}V([[q+X*J*.95,B+v(X*J),G(J*.95,.02,.02)],[q+X*.22,B+.05,H(q+X*.22,B+.05)+.004],[q+X*.29,B+.085,H(q+X*.29,B+.085)-.004]],.008,d,10)}let K=X=>.285+.17*Math.pow(X,.85)-.02*Math.pow(X,6);for(let X of[-1,1])for(let q=0;q<110;q++){let B=q%55/54,k=.11+.56*B+nt()*.02,J=K(B)+nt()*.085*(1-.6*B),O=k+.15+B*.04,G=K(Math.min(1.25,B+.27))+.012+nt()*.03,v=(I,P,U)=>[X*I,P,H(I,P)+U];V([v(k,J,-.006),v((k+O)/2,(J+G)/2+.012,.026),v(O,G,.012)],.016*(1-.45*B*B),d,8)}let tt=(X,q)=>H(X,q),ot=h.clone();ot.color.setHex(13670960);for(let X of[-1,1])for(let q=0;q<26;q++){let B=q%13/12,k=.02+B*.17+nt()*.012,J=-.462-B*.035+nt()*.02;V([[X*k,J,tt(k,J)-.006],[X*(k+.06),J-.04,tt(k+.06,J-.04)+.025],[X*(k+.13),J-.13-B*.03,tt(k+.13,J-.13)+.012]],.015,q%3?ot:h,14)}for(let X=0;X<144;X++){let q=X%3,B=(X/3|0)/47-.5,k=B*.56+nt()*.02,J=-.84-q*.08-B*B*.3+nt()*.07,O=Math.sin(X*1.7)*.045,G=1.85-Math.abs(B)*1.4+nt()*.22;V([[k,J,tt(k,J)-.02],[k*1.08+O,J-G*.26,1.04-q*.055-B*B*.6],[k*.72-O,J-G*.55,1.14-q*.05-B*B*.4],[k*.4+O*.8,J-G*.8,1.17-q*.045],[k*.14-O*.3,J-G,1.2-q*.04+nt()*.07]],.031,h,34)}for(let X=-5;X<=5;X++){let q=X*.012;V([[q*.9,-.76,tt(q,-.76)-.008],[q*.8,-.86,tt(q,-.86)+.035],[q*.15,-1.02+Math.abs(q),tt(0,-.93)+.075]],.0105,X%2?ot:h,10)}let st=e.clone();st.color.setHex(12159016),st.roughness=.46;for(let X of[-1,1]){for(let q=0;q<14;q++){let B=q/13;V([[X*.9,.72,.46-B*.5],[X*.985,.48-B*.04,.34-B*.46],[X*1,.34-B*.1,.1-B*.46],[X*.9,.2-B*.2,-.3-B*.45]],.024,st,16)}for(let q=0;q<6;q++){let B=q/5;V([[X*.93,.42-B*.08,.4-B*.09],[X*.985,.24-B*.07,.36-B*.07],[X*.96,.08-B*.06,.34-B*.04]],.022,h,12)}}for(let X of[-1,1]){let q=(J,O)=>V(J.map(([G,v,I])=>[X*G,v,I]),O,e,24,()=>1);q([[.94,.14,.14],[1.04,.3,.02],[1.06,.16,-.14],[1.02,-.14,-.08],[.97,-.3,.03],[.93,-.22,.12]],.045),q([[.97,.1,.06],[1,.16,-.03],[.99,-.06,-.05],[.96,-.12,.03]],.03),l(new te(.17,20,14),e,X*.945,0,-.01).scale.set(.35,1.45,.9),l(new te(.09,16,12),e,X*.93,-.27,.02).scale.set(.5,1.2,.8)}l(new te(1,48,32,Math.PI*.94,Math.PI*1.12),st,0,.12,-.1).scale.set(1,1.08,1.02);for(let X=0;X<46;X++){let q=Math.PI*(.6+.8*(X/45)),B=Math.sin(q),k=Math.cos(q);V([[B*.99,.72,k*1.03-.1],[B*1.02,.15,k*1.04-.1],[B*.86,-.42,k*.9-.1],[B*.62,-.72,k*.62-.1]],.035,st,18)}let rt=e.clone();rt.color.setHex(13868084),rt.roughness=.42;let ht=(X,q,B,k,J)=>{let O=[];for(let G=0;G<48;G++){let v=G/48*Math.PI*2,I=Math.sin(v),P=Math.cos(v),U=X+.1*P-.1+k*I,N=E(C,Math.min(1.05,U))+q,L=(P>=0?E(T,Math.min(1.05,U)):E(w,U))+q;O.push(new Y(N*Math.sign(I)*Math.pow(Math.abs(I),.86),U,L*Math.sign(P)*Math.pow(Math.abs(P),.82)))}l(new Xe(new De(O,!0),160,B,12,!0),J)};ht(.85,.12,.115,0,x),[[1.01,.18,.08],[1.17,.17,.12],[1.31,.07,.15]].forEach(([X,q,B],k)=>{ht(X,q,.12,B,k%2?x:rt),ht(X+.015,q-.006,.12,-B,k%2?rt:x)}),l(new te(1.11,56,28,0,Math.PI*2,0,Math.PI/2),x,0,1.17,-.09).scale.set(1,.62,1.08);for(let X of[-1,1]){let q=V([[X*.14,.78,-1.1],[X*.3,.3,-1.2],[X*.34,-.3,-1.13],[X*.42,-.85,-1.08]],.17,rt,24,k=>.55+.45*k),B=q.geometry.attributes.position;for(let k=0;k<B.count;k++)B.setZ(k,-1.14+(B.getZ(k)+1.14)*.45);q.geometry.computeVertexNormals()}{let X=E(T,.97)+.31;for(let q=0;q<8;q++){let B=q/8*6.2832;l(new te(.05,10,8),x,Math.cos(B)*.095,1.02+Math.sin(B)*.095,X-.03).scale.set(1,1,.6)}l(new te(.07,18,14),u,0,1.02,X)}return a}function kf({parent:i,mesh:t,x:e,y:n,z:s,k:r=1}){let o=new Kt;o.position.set(e,n,s),o.scale.setScalar(r),i.add(o);let a=(v,I,P,U)=>{let N=document.createElement("canvas");N.width=v,N.height=I,P(N.getContext("2d"),v,I);let L=new hn(N);return U&&(L.colorSpace=Be),L.anisotropy=8,L},l=new Ue({color:15907912,metalness:.92,roughness:.34,emissive:3810820,side:ve}),c=l.clone();c.color.setHex(12881708),c.roughness=.44;let h=(v,I=5)=>{let P=l.clone();return P.bumpMap=v,P.bumpScale=I,P},d=Ot?56:96,u=(v,I,P=0,U=0,N=0)=>t(v,I,P,U,N,o),f=(v,I,P,U,N,L)=>{let y=u(new te(v,Ot?14:24,Ot?10:18),I,P,U,N);return L&&y.scale.set(...L),y},p=(v,I,P,U=l,N=24)=>{let L=new De(v.map(z=>new Y(...z))),y=new Xe(L,N,1,12),R=y.attributes.position,M=new Y,S=new Y;for(let z=0;z<=N;z++){L.getPointAt(z/N,S);let $=I+(P-I)*(z/N);for(let Z=0;Z<=12;Z++){let at=z*13+Z;M.fromBufferAttribute(R,at).sub(S).multiplyScalar($).add(S),R.setXYZ(at,M.x,M.y,M.z)}}return y.computeVertexNormals(),u(y,U)},x=(v,I,P,U,N,L=Math.PI/2,y=1,R=l)=>{let M=u(new me(v,I,8,d),R,P,U,N);return M.rotation.x=L,M.scale.y=y,M},m=(v,I,P=0)=>{let U=[],N=[],L=[],y=d,R=v[0][0],M=v[v.length-1][0];v.forEach(([z,$,Z,at=0])=>{let ft=(z-R)/(M-R);for(let yt=0;yt<=y;yt++){let vt=(yt/y-.5)*6.2832,kt=1+P*Math.pow(1-ft,1.6)*(Math.sin(vt*9+.6)*.7+Math.sin(vt*17)*.3);U.push(Math.sin(vt)*$*kt,z,Math.cos(vt)*Z*kt+at),N.push(yt/y,ft)}});for(let z=0;z<v.length-1;z++)for(let $=0;$<y;$++){let Z=z*(y+1)+$,at=Z+y+1;L.push(Z,Z+1,at,at,Z+1,at+1)}let S=new xe;return S.setAttribute("position",new qt(U,3)),S.setAttribute("uv",new qt(N,2)),S.setIndex(L),S.computeVertexNormals(),u(S,I)},g=.24,b=new Ne(.29*Math.SQRT2,.35*Math.SQRT2,g,4,1).rotateY(Math.PI/4);u(b,l,0,g/2+.035,0).scale.z=.62,u(new Qe(.73,.035,.47),c,0,.018,0),u(new Qe(.6,.025,.39),l,0,g+.047,0);let E=a(1024,384,(v,I,P)=>{v.fillStyle="#c89530",v.fillRect(0,0,I,P),v.strokeStyle="#5a3a06",v.lineWidth=9,v.strokeRect(14,14,I-28,P-28),v.lineWidth=4,v.strokeRect(34,34,I-68,P-68),v.fillStyle="#4a2e02",v.textAlign="center",v.font="bold 58px serif",v.fillText("QU\u1ED0C C\xD4NG TI\u1EBET CH\u1EBE",I/2,116),v.fillText("H\u01AFNG \u0110\u1EA0O \u0110\u1EA0I V\u01AF\u01A0NG",I/2,190),v.font="bold 100px serif",v.fillText("TR\u1EA6N QU\u1ED0C TU\u1EA4N",I/2,312)},!0),C=u(new Ce(.5,.19),new Ue({map:E,metalness:.45,roughness:.4,emissive:16777215,emissiveMap:E,emissiveIntensity:.16}),0,g/2+.035,.214);C.rotation.x=-Math.atan(.06*.62/g);let T=g+.06;for(let v of[-1,1])p([[v*.085,T+.42,0],[v*.11,T+.22,.01],[v*.125,T+.05,.015]],.078,.062,l,10),x(.068,.009,v*.118,T+.17,.012),f(.066,l,v*.132,T+.035,.06,[.95,.6,1.75]),p([[v*.135,T+.03,.14],[v*.14,T+.04,.19],[v*.142,T+.085,.185]],.034,.012,l,10),x(.06,.008,v*.132,T+.012,.06,Math.PI/2,1.75);let w=a(1024,512,(v,I,P)=>{v.fillStyle="#808080",v.fillRect(0,0,I,P),v.lineCap="round";let U=(N,L)=>{v.lineWidth=N,v.strokeStyle="#fff",v.beginPath(),L(),v.stroke(),v.lineWidth=N*.4,v.strokeStyle="#222",v.beginPath(),L(),v.stroke()};for(let N=0;N<3;N++)for(let L=-1;L<22;L++)for(let y of[30,19,9])U(5,()=>v.arc(L*50+N%2*25,P-16-N*24,y,Math.PI,0));for(let N=-1;N<7;N++){let L=N*170+60;U(9,()=>{v.moveTo(L,P-92),v.bezierCurveTo(L+20,P-210,L+110,P-230,L+130,P-150),v.bezierCurveTo(L+142,P-100,L+80,P-96,L+78,P-140)}),U(7,()=>{v.arc(L+42,P-150,26,0,4.6)}),U(7,()=>{v.moveTo(L+120,P-100),v.quadraticCurveTo(L+150,P-190,L+182,P-112)})}U(8,()=>{v.moveTo(0,P-6),v.lineTo(I,P-6)}),U(6,()=>{v.moveTo(I*.5,0),v.quadraticCurveTo(I*.54,P*.6,I*.62,P)})});m([[T+.2,.3,.2,.012],[T+.3,.27,.175,.008],[T+.45,.215,.14],[T+.6,.17,.12],[T+.71,.155,.11]],h(w,7),.085),m([[T+.2,.3,.2,.012],[T+.205,.285,.188,.012]],c,.085);let _=new Ce(1,1,16,20),A=_.attributes.position;for(let v=0;v<A.count;v++){let I=A.getX(v)*2,P=.5-A.getY(v),U=.07+.075*P;A.setXYZ(v,I*U+.012*P,T+.69-P*.47,.122+.105*Math.pow(P,1.3)-I*I*.028+Math.sin(I*5)*.006*P)}_.computeVertexNormals(),u(_,h(w,6));for(let v of[-1,1])p([[v*.072,T+.69,.098],[v*.105,T+.48,.14],[v*.155,T+.22,.205]],.006,.006,c,16);let H=a(512,256,(v,I,P)=>{v.fillStyle="#808080",v.fillRect(0,0,I,P),v.strokeStyle="#a8a8a8",v.lineWidth=4;for(let U=0;U<5;U++)for(let N=0;N<9;N++)v.beginPath(),v.arc(N*62+U%2*31,U*56+20,17,.5,5.4),v.stroke()});m([[T+.71,.155,.11],[T+.8,.165,.118],[T+.92,.215,.135],[T+1.01,.23,.13],[T+1.08,.195,.11],[T+1.125,.115,.085],[T+1.15,.065,.065]],h(H,2.5)),m([[T+1.135,.072,.07,.004],[T+1.178,.058,.058,.006]],h(H,3)),x(.059,.006,0,T+1.178,.006,Math.PI/2,1,c),x(.065,.0035,0,T+1.159,.005,Math.PI/2,1,c),x(.073,.007,0,T+1.138,.004),p([[.05,T+1.135,.06],[.105,T+1.05,.112],[.165,T+.92,.112],[.17,T+.78,.09]],.008,.008,c,24);let V=a(512,512,(v,I)=>{v.fillStyle="#666",v.fillRect(0,0,I,I),v.lineCap="round",v.lineJoin="round";let P=(N,L,y="#fff")=>{v.lineWidth=N,v.strokeStyle=y,v.beginPath(),L(),v.stroke()};P(22,()=>v.rect(14,14,I-28,I-28)),P(8,()=>v.rect(44,44,I-88,I-88));let U=()=>{v.moveTo(256,190),v.bezierCurveTo(390,185,420,330,320,385),v.bezierCurveTo(230,435,110,380,125,285),v.bezierCurveTo(135,225,215,235,210,295),v.bezierCurveTo(212,345,300,345,300,295)};P(46,U),P(30,U,"#aaa");for(let N=0;N<26;N++){let L=N/26*6.2832,y=262+Math.cos(L)*130,R=302+Math.sin(L)*88;P(5,()=>v.arc(y,R,14,L-.6,L+2.2))}v.fillStyle="#ddd",v.beginPath(),v.ellipse(256,155,58,52,0,0,7),v.fill();for(let N of[-1,1]){let L=y=>256+N*y;v.fillStyle="#fff",v.beginPath(),v.arc(L(24),142,15,0,7),v.fill(),v.fillStyle="#222",v.beginPath(),v.arc(L(24),143,7,0,7),v.fill(),P(10,()=>{v.moveTo(L(28),108),v.quadraticCurveTo(L(50),70,L(100),66)}),P(7,()=>{v.moveTo(L(58),82),v.lineTo(L(66),56)}),P(6,()=>{v.moveTo(L(20),182),v.bezierCurveTo(L(80),215,L(95),150,L(150),170)});for(let y=0;y<4;y++)P(8,()=>{v.moveTo(L(52),135+y*17),v.quadraticCurveTo(L(92),128+y*24,L(100-y*6),108+y*30)});P(12,()=>{v.moveTo(L(108),300),v.quadraticCurveTo(L(160),270,L(168),232)});for(let y of[-20,0,20])P(6,()=>{v.moveTo(L(166),238),v.lineTo(L(168+y),206)});for(let[y,R]of[[165,100],[172,368]])P(7,()=>v.arc(L(y),R,24,.3,5.4)),P(6,()=>v.arc(L(y-4),R+3,10,.3,5.4))}P(8,()=>v.arc(256,178,26,.2,2.94),"#333"),P(7,()=>v.arc(256,160,12,3.3,6.1),"#333");for(let N=0;N<7;N++)for(let L of[30,17])P(5,()=>v.arc(76+N*60,462,L,Math.PI,0))}),Q=new Ce(.19,.175,12,12),nt=Q.attributes.position;for(let v=0;v<nt.count;v++){let I=nt.getX(v);nt.setZ(v,-I*I*1.9+nt.getY(v)*.02)}Q.computeVertexNormals();let K=h(V,9);K.map=a(512,512,v=>{v.drawImage(V.image,0,0),v.globalCompositeOperation="screen",v.fillStyle="#777",v.fillRect(0,0,512,512)},!0),u(Q,K,0,T+.925,.145);for(let v of[-1,1])p([[v*.096,T+.838,.133],[v*.096,T+1.012,.135]],.006,.006,l,4),p([[-.096,T+.925+v*.088,.13],[0,T+.925+v*.088,.15],[.096,T+.925+v*.088,.13]],.006,.006,l,12);m([[T+.7,.166,.122],[T+.745,.168,.124],[T+.79,.17,.122]],c);for(let v of[.703,.787])x(.169,.008,0,T+v,0,Math.PI/2,.73);for(let v=-3;v<=3;v++){let I=v*.36;f(.018,l,Math.sin(I)*.17,T+.745,Math.cos(I)*.126,[1.3,1,.55])}f(.034,l,.085,T+.715,.118,[1,1,.7]),x(.026,.009,.085,T+.715,.143,0);for(let v of[0,1])p([[.085,T+.7,.14],[.09+v*.035,T+.58,.17+v*.004],[.085+v*.055,T+.45,.175]],.014,.008,l,16);let tt=new Ce(1,1,36,24),ot=tt.attributes.position;for(let v=0;v<ot.count;v++){let I=ot.getX(v)*2,P=.5-ot.getY(v),U=.2+.15*Math.pow(P,.8);ot.setXYZ(v,I*U,T+1.09-P*1,-.1-.135*P+Math.pow(Math.abs(I),2.2)*.085*(1-P*.6)+Math.sin(I*11+P*2)*.026*P)}tt.computeVertexNormals(),u(tt,c);let st=v=>new Y(...v),rt=(v,I,P,U,N)=>{let L=st(v),y=st(I).normalize(),R=new Y(0,0,1).addScaledVector(y,-y.z).normalize(),M=new Y().crossVectors(y,R).multiplyScalar(P),S=(Z,at,ft=U)=>L.clone().addScaledVector(y,Z).addScaledVector(R,Math.cos(at)*ft).addScaledVector(M,Math.sin(at)*ft).toArray();[.03,.01,-.01,-.03].forEach((Z,at)=>{let ft=at===3?.0088:.0102,yt=U+ft*.8;p([S(Z,-1.1,yt),S(Z,-.15,yt+.006),S(Z,.9,yt),S(Z,2,yt),S(Z-.002,2.9,yt-.002)],ft*1.08,ft*.8,l,18),f(ft*1.12,l,...S(Z,-.1,yt+.005)),f(ft*.8,l,...S(Z-.002,2.9,yt-.002))});let z=st(S(0,-1.45,U+.016));f(.03,l,z.x,z.y,z.z,[.8,1.35,1]).quaternion.setFromUnitVectors(new Y(0,1,0),y),p([S(.028,-1.6,U+.022),S(.05,-2.4,U+.016),S(.04,-3.45,U+.008)],.015,.009,l,12),f(.009,l,...S(.04,-3.45,U+.008)),p([z.toArray(),z.clone().lerp(st(N),.55).toArray(),N],.026,.03,l,10)},ht=(v,I,P,U)=>{let N=(R,M,S,z=[0,0,0])=>R.map(($,Z)=>$+(M[Z]-$)*S+z[Z]);p([v,N(v,I,.5,[Math.sign(v[0])*.012,0,0]),I],.072,.062,l,18),f(.062,l,...I),f(.056,l,...v),p([I,N(I,P,.5),P],.062,.054,l,18);let L=st(P).sub(st(I)).normalize();for(let[R,M]of[[0,.054]]){let S=st(P).addScaledVector(L,-R);u(new me(M,.006,8,d),c,S.x,S.y,S.z).quaternion.setFromUnitVectors(new Y(0,0,1),L)}f(.046,c,...st(P).addScaledVector(L,-.012).toArray()),p([N(I,P,.65,[0,-.025,0]),N(I,U,.6),U],.045,.01,l,16).geometry.computeBoundingBox(),p([I,N(I,U,.6),U],.052,.008,c,16)},X=-.095,q=.215;ht([-.17,T+1.045,0],[-.272,T+.855,.005],[-.178,T+.848,.168],[-.262,T+.64,.04]),p([[X-.008,T+.71,q],[X+.008,T+1.03,q]],.025,.025,l,4);for(let[v,I,P]of[[.71,-.008,.033],[.74,-.0065,.029],[1,.0065,.029],[1.03,.008,.033]])x(P-.006,.007,X+I,T+v,q);f(.02,l,X+.01,T+1.05,q),f(.019,l,X-.01,T+.69,q),rt([X-.001,T+.852,q],[.05,1,0],1,.025,[-.172,T+.848,.172]);let B=st([.228,T+.755,.152]),k=st([.352,T+.03,.07]),J=B.clone().sub(k).normalize(),O=v=>B.clone().lerp(k,v),G=(v,I,P,U,N=l)=>p([O(v).toArray(),O(I).toArray()],P,U,N,8);ht([.17,T+1.045,0],[.292,T+.85,-.012],[.296,T+.718,.112],[.305,T+.55,-.005]),G(.02,.185,.016,.016,c);for(let v of[.04,.165])G(v-.006,v+.006,.02,.02);{let v=O(0);f(.027,l,v.x,v.y,v.z,[1.1,.85,.8]).quaternion.setFromUnitVectors(new Y(0,1,0),J)}rt(O(.105).toArray(),J.toArray(),-1,.016,[.292,T+.712,.118]);{let v=O(.2),I=new Kt;I.position.copy(v),I.quaternion.setFromUnitVectors(new Y(0,1,0),J),o.add(I),t(new Qe(.11,.022,.04),l,0,0,0,I);for(let P of[-1,1])t(new te(.019,14,10),l,P*.06,.006,0,I);t(new te(.024,16,12),c,0,-.008,0,I).scale.set(1,1.2,.95)}{let v=O(.21),I=O(1),P=v.distanceTo(I),U=new Ne(.027,.019,P,20),N=u(U,c,...v.clone().lerp(I,.5).toArray());N.scale.z=.6,N.quaternion.setFromUnitVectors(new Y(0,1,0),J);for(let L of[.24,.45,.72,.97]){let y=O(L),R=.028-.009*(L-.21),M=x(R,.006,y.x,y.y,y.z);M.quaternion.setFromUnitVectors(new Y(0,0,1),J),M.scale.set(1,.65,1)}f(.022,l,I.x,I.y,I.z,[1,1.2,.7])}return p([[0,T+1.13,.004],[0,T+1.24,.014]],.05,.048,l,4),Vf({parent:o,mesh:t,vang:l,x:0,y:T+1.29,z:.022,s:.094}),o}var Gx=["2026-02-17","2027-02-06","2028-01-26","2029-02-13","2030-02-02","2031-01-23","2032-02-11","2033-01-31","2034-02-19","2035-02-08","2036-01-28","2037-02-15","2038-02-04","2039-01-24","2040-02-12"],qo=(()=>{let i=new URLSearchParams(location.search).get("tet");if(i==="1")return!0;if(i==="0")return!1;let t=Date.now();return Gx.some(e=>{let n=(t-new Date(e+"T00:00:00+07:00"))/864e5;return n>=-30&&n<15})})();var Bt=(i,t,e)=>new Y(i,t,e),dc={},Ee=(i,t=.55,e={})=>dc[i+":"+t]||(dc[i+":"+t]=new Ue(Object.assign({color:i,roughness:t,side:ve},e))),Hf=11,Ae=()=>(Hf=Hf*16807%2147483647)/2147483647;function pc(){let i=new Map;return{them:(n,s,r,o,a)=>{let l=n.clone();l.applyMatrix4(new pe().compose(r||Bt(0,0,0),o||new Ve,a||Bt(1,1,1))),i.has(s)||i.set(s,[]),i.get(s).push(l)},xuat:(n,s,r,o,a=1)=>{let l=new Kt;l.position.set(s,r,o),l.scale.setScalar(a);for(let[c,h]of i){let d=new se(wr(h,!1),c);d.castShadow=d.receiveShadow=!0,l.add(d),h.forEach(u=>u.dispose())}return n.add(l),l}}}function Gi(i,t,e,n=14,s=7){let r=new De(i),o=new Xe(r,n,1,s),a=o.attributes.position,l=Bt(0,0,0),c=Bt(0,0,0);for(let h=0;h<=n;h++){r.getPointAt(h/n,l);let d=t+(e-t)*(h/n);for(let u=0;u<=s;u++){let f=h*(s+1)+u;c.fromBufferAttribute(a,f).sub(l).multiplyScalar(d).add(l),a.setXYZ(f,c.x,c.y,c.z)}}return o.computeVertexNormals(),o}function Wf(i,t=28){let e=new De(i.map(c=>Bt(c[0],c[1],0))),n=new De(i.map((c,h)=>Bt(h,c[2],c[3]))),s=34,r=[],o=[],a=[];for(let c=0;c<=s;c++){let h=e.getPoint(c/s),d=n.getPoint(c/s);for(let u=0;u<=t;u++){let f=u/t*Math.PI*2;r.push(h.x,h.y+Math.sin(f)*Math.max(.001,d.y),Math.cos(f)*Math.max(.001,d.z)),o.push(c/s,u/t)}}for(let c=0;c<s;c++)for(let h=0;h<t;h++){let d=c*(t+1)+h,u=d+t+1;a.push(d,u,d+1,u,u+1,d+1)}let l=new xe;return l.setAttribute("position",new qt(r,3)),l.setAttribute("uv",new qt(o,2)),l.setIndex(a),l.computeVertexNormals(),l}function Er(i,t,e,n=.5){let s=new Ce(1,1,4,7),r=s.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o)*2,l=r.getY(o)+.5,c=t*Math.pow(Math.sin(Math.PI*Math.min(.97,.06+l*.94)),n);r.setXYZ(o,a*c*.5,e*i*l*l+a*a*c*.28,l*i)}return s.computeVertexNormals(),s}var kn=(i,t,e)=>new Ve().setFromEuler(new Un(i,t,e,"YXZ")),hc;function Vx(){if(hc)return hc;let i=[];return(Ot?[[14,.062,.05],[12,.05,-.35],[9,.038,-.75],[6,.026,-1.15]]:[[22,.064,.08],[20,.056,-.18],[16,.048,-.45],[13,.039,-.75],[9,.03,-1.05],[6,.022,-1.35]]).forEach(([e,n,s],r)=>{for(let o=0;o<e;o++){let a=Er(n*(.9+Ae()*.2),.0125,.34,.6);a.applyMatrix4(new pe().compose(Bt(0,r*.0045,0),kn(s+(Ae()-.5)*.14,o/e*6.2832+r*.31,0),Bt(1,1,1))),i.push(a)}}),hc=wr(i,!1),hc}function qf(i){let t=Er(i,i*.62,.12,.7),e=t.attributes.position;for(let n=0;n<e.count;n++){let s=e.getZ(n)/i;e.setX(n,e.getX(n)*(1+Math.sin(s*19)*.22))}return t}function mc(i,t,e,n,s,r){let o=pc(),a=Ee(15659244,.14),l=Ee(4155942),c=Ee(3496223,.6),h=Ee(r,.5,{emissive:r,emissiveIntensity:.1}),d=Ee(13214236,.6);return o.them(new Bn([[0,0],[.075,0],[.085,.015],[.115,.11],[.085,.21],[.052,.28],[.05,.31],[.085,.36],[.07,.36],[0,.33]].map(f=>new _t(...f)),32),a),o.them(new me(.11,.008,6,32),Ee(2772879,.3),Bt(0,.115,0),kn(1.5708,0,0)),mc.L.forEach(([f,p,x],m)=>{let g=Bt(f*.1,.3,x*.1),b=Bt(f,p,x),E=g.clone().lerp(b,.55).add(Bt(f*.12,0,.02));o.them(Gi([g,E,b],.008,.0055,8,5),l);let C=kn(.55+x*1.6,0,-f*1.5),T=1.05+m*7%5*.07;o.them(Vx(),h,b,C,Bt(T,T,T)),o.them(new te(.012,10,8),d,b.clone().add(Bt(0,.028,0).applyQuaternion(C)),C,Bt(1,.6,1));for(let w=0;w<3;w++){let _=g.clone().lerp(b,.3+w*.2);o.them(qf(.11-w*.015),c,_,kn(-.15-Ae()*.3,m*1.9+w*2.3,0))}}),o.xuat(i,t,e,n,s)}mc.L=[[0,.83,0],[-.13,.74,.04],[.14,.73,.02],[-.07,.66,.1],[.08,.62,.1],[-.18,.6,-.02],[.19,.57,-.01],[-.01,.54,.13],[-.09,.79,-.06],[.09,.8,-.05]];function Yf(i,t,e,n,s=1){let r=pc(),o=dc.ga||(dc.ga=new tn({color:15115822,roughness:.3,clearcoat:.7,clearcoatRoughness:.2,emissive:3808256,side:ve})),a=Ee(15318346,.35),l=Ee(12787476,.45),c=Ee(1707270,.2),h=Ee(3104546,.55);r.them(Wf([[-.15,.105,.012,.012],[-.125,.095,.068,.066],[-.06,.092,.086,.092],[.025,.095,.08,.09],[.1,.105,.055,.064],[.15,.125,.028,.032],[.172,.148,.004,.005]]),o);for(let u of[-1,1])r.them(Wf([[-.055,.075,.008,.008],[-.02,.07,.042,.03],[.045,.058,.036,.028],[.085,.045,.012,.012]],16),o,Bt(0,0,u*.07)),r.them(Gi([Bt(.075,.048,u*.075),Bt(.13,.036,u*.052),Bt(.165,.062,u*.026)],.013,.007),a),r.them(Gi([Bt(-.085,.11,u*.082),Bt(-.025,.09,u*.106),Bt(.045,.14,u*.094),Bt(.058,.205,u*.062)],.027,.006,22,10),o,null,null,null),r.them(Gi([Bt(-.07,.145,u*.072),Bt(-.01,.165,u*.082),Bt(.05,.2,u*.064)],.017,.004,16,8),o);r.them(Gi([Bt(-.105,.13,0),Bt(-.15,.185,0),Bt(-.145,.248,0),Bt(-.163,.29,0)],.045,.02,24,14),o),r.them(new te(.029,20,14),o,Bt(-.172,.296,0),null,Bt(1.2,1,.9)),r.them(new We(.012,.036,10),a,Bt(-.214,.296,0),kn(0,0,1.7)),r.them(new We(.008,.022,8),a,Bt(-.209,.284,0),kn(0,0,1.45));for(let u=0;u<5;u++)r.them(new te(.009+Math.sin(u/4*3.14)*.006,10,8),l,Bt(-.192+u*.011,.323+Math.sin(u/4*3.14)*.01,0),null,Bt(.8,1.25,.4));for(let u of[-1,1])r.them(new te(.0055,8,6),c,Bt(-.181,.302,u*.024)),r.them(new te(.011,10,8),l,Bt(-.184,.268,u*.009),null,Bt(.7,1.5,.5));let d=Bt(-.232,.28,0);for(let u=0;u<14;u++){let f=u<6?0:u<11?1:2;r.them(Er(.03-f*.007,.028-f*.005,.55,.5),Ee(12850204,.5),d,kn(-.25-f*.55,u*2.4,0))}for(let u of[-1,1])r.them(qf(.05),h,d.clone().add(Bt(.008,-.004,0)),kn(.25,u*1.3,0));return r.xuat(i,t,e,n,s)}var uc;function kx(){if(uc)return uc;let i=[];for(let t=0;t<5;t++){let e=Er(.03,.028,.32,.45);e.applyMatrix4(new pe().compose(Bt(0,0,0),kn(-.12,t*1.2566,0),Bt(1,1,1))),i.push(e)}return uc=wr(i,!1),uc}var Zf=()=>{let i=Ae()*6.2832,t=Ae()*1.9;return kn(t,i,Ae()*6)};function Xf(i,t,e,n,s){let r=new De(t),o=e?Ee(16765470,.45,{emissive:6965760}):Ee(15889306,.5,{emissive:4852764}),a=Ee(e?14184986:10230848),l=Ee(e?13222444:14173548),c=Ee(6986284,.5);for(let h=0;h<n;h++){let d=r.getPointAt(.12+.88*Ae()).add(Bt((Ae()-.5)*.045,(Ae()-.5)*.045,(Ae()-.5)*.045)),u=kn(.5+Ae()*.9,(Ae()-.5)*2.4,Ae()*6),f=s*(.85+Ae()*.35);i.them(kx(),o,d,u,Bt(f,f,f)),i.them(new te(.0065,6,5),a,d.clone().add(Bt(0,.005,0).applyQuaternion(u)),null,Bt(f,f,f)),h%3===0&&i.them(new te(.009,8,6),l,r.getPointAt(Ae()).add(Bt((Ae()-.5)*.05,Ae()*.03,(Ae()-.5)*.05)),null,Bt(s,s*1.2,s)),h%5===0&&i.them(Er(.05*s,.02*s,.2,.6),c,d,Zf())}}function jh(i,t,e,n,s,r,o,a,l){let c=Ee(t?6965802:4860448,.85);for(let h=0;h<r;h++){let d=h*2.4+Ae(),u=s*(h===0?.12:.55+Ae()*.45),f=n*(h===0?1:.55+Ae()*.4),p=[e.clone(),e.clone().add(Bt(Math.cos(d)*u*.3+(Ae()-.5)*.06,f*.42,Math.sin(d)*u*.2)),e.clone().add(Bt(Math.cos(d)*u*.55+(Ae()-.5)*.09,f*.68,Math.sin(d)*u*.35)),e.clone().add(Bt(Math.cos(d)*u,f,Math.sin(d)*u*.55))];i.them(Gi(p,l*(h?.7:1),l*.18,14,6),c),Xf(i,p,t,o,a);let x=new De(p);for(let m=0;m<3;m++){let g=x.getPointAt(.35+m*.2),b=g.clone().add(Bt((Ae()-.5)*s*.75,n*(.08+Ae()*.14),(Ae()-.5)*s*.4)),E=g.clone().lerp(b,.5).add(Bt((Ae()-.5)*.05,-.02,0));i.them(Gi([g,E,b],l*.32,l*.12,8,5),c),Xf(i,[g,E,b],t,Math.ceil(o*.45),a)}}}var fc=i=>Ot?Math.ceil(i*.6):i;function tu(i,t,e,n,s,r){let o=pc(),a=r==="mai";o.them(new Bn([[0,0],[.07,0],[.1,.08],[.095,.17],[.045,.26],[.042,.33],[.07,.37],[.055,.37],[0,.34]].map(l=>new _t(...l)),28),Ee(a?2051983:9378324,.18));for(let l of[.05,.19,.33])o.them(new me(l===.19?.093:l===.05?.088:.046,.006,6,28),Ee(14263872,.3,{metalness:.8}),Bt(0,l,0),kn(1.5708,0,0));return jh(o,a,Bt(0,.3,0),.82,.42,4,fc(30),.95,.017),o.xuat(i,t,e,n,s)}function Cr(i,t,e,n,s,r){let o=pc(),a=Ee(r==="quat"?2050670:r==="mai"?8002066:2315583,.2),l=Ee(14263872,.3,{metalness:.8});o.them(new Bn([[0,0],[.24,0],[.27,.04],[.24,.07],[.36,.3],[.33,.44],[.39,.5],[.34,.5],[0,.45]].map(c=>new _t(...c)),36),a);for(let[c,h]of[[.362,.3],[.385,.495]])o.them(new me(c,.012,6,40),l,Bt(0,h,0),kn(1.5708,0,0));if(o.them(new Ne(.32,.32,.03,28),Ee(3810324,1),Bt(0,.45,0)),r==="quat"){o.them(Gi([Bt(0,.45,0),Bt(.02,.8,0),Bt(0,1.55,0)],.035,.008),Ee(5913890,.9));let c=[Ee(2906654,.5),Ee(4158758,.5)],h=[Ee(16091668,.32,{emissive:4857856}),Ee(16364060,.32,{emissive:4861952})],d=p=>{let x=Math.pow(Ae(),.9),m=.5*Math.pow(1-x,.75)+.05,g=Ae()*6.2832,b=p?m*(.9+Ae()*.12):m*Math.sqrt(Ae());return Bt(Math.cos(g)*b,.62+x*1.05,Math.sin(g)*b)},u=Er(.085,.045,.15,.7);for(let p=0;p<fc(900);p++)o.them(u,c[p%2],d(p%3>0),Zf(),Ot?Bt(1.35,1.35,1.2):null);let f=new te(.036,12,9);for(let p=0;p<90;p++)o.them(f,h[p%4?0:1],d(!0),null,Bt(1,.94,1));o.them(new te(.04,10,8),Ee(12851215,.4),Bt(0,1.72,0))}else{let c=r==="mai";o.them(Gi([Bt(0,.45,0),Bt(.09,.68,.02),Bt(-.07,.86,0),Bt(.01,1.04,0)],.07,.035,20,9),Ee(c?6965802:4860448,.85)),jh(o,c,Bt(.01,.95,0),.95,.72,6,fc(38),1.45,.032),jh(o,c,Bt(-.04,.74,0),.5,.62,4,fc(24),1.4,.022)}return o.xuat(i,t,e,n,s)}function Jf({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:l,lacq:c,gold:h,bronze:d,brass:u,M:f,altar:p,batHuong:x,den:m,hoanh:g,grp:b}){let E=new tn({color:15659244,roughness:.12,clearcoat:1}),C={},T=(y,R=.5)=>C[y+":"+R]=C[y+":"+R]||f({color:y,roughness:R}),w=(y,R,M,S,z=E)=>t(s([[0,0],[S*.55,0],[S*.6,.012],[S,.035],[S*.96,.045],[0,.022]],28),z,y,R,M);function _(y,R,M,S=1){t(s([[0,0],[.11,0],[.05,.05],[.06,.1],[.22,.13],[.21,.145],[0,.135]],32),u,y,R,M).scale.setScalar(S);let z=($,Z,at,ft,yt)=>t(r(ft*S),yt,y+$*S,R+Z*S,M+at*S);z(0,.24,-.02,.095,T(13226058,.45)),o([[y,R+.32*S,M-.02*S],[y,R+.37*S,M-.02*S]],.008*S,.006*S,T(5925666),i,2,5);for(let $=0;$<9;$++){let Z=-.5+$*.26;o([[y+Math.cos(Z)*.07*S,R+.16*S,M+Math.sin(Z)*.07*S],[y+Math.cos(Z)*.19*S,R+.16*S,M+Math.sin(Z)*.19*S],[y+Math.cos(Z)*.22*S,R+.25*S,M+Math.sin(Z)*.22*S]],.026*S,.012*S,T(15254060),i,8,7)}[[-.13,.19,.04,15235343],[-.11,.19,-.09,12788250],[.02,.19,-.14,15245328],[.13,.19,-.08,8824878],[-.07,.2,.12,12788250]].forEach(([$,Z,at,ft])=>z($,Z,at,.052,T(ft,.4)))}function A(y,R,M,S=1,z=!1){if(z==="cucvang"||z==="cuctrang")return void mc(i,y,R,M,S*1.05,z==="cucvang"?16761876:16184552);t(s([[0,0],[.07,0],[.11,.12],[.05,.28],[.08,.36],[0,.34]],28),E,y,R,M).scale.setScalar(S);for(let $=0;$<11;$++){let Z=(Tt()-.5)*.36*S,at=(.48+Tt()*.32)*S,ft=(Tt()-.5)*.1*S;o([[y,R+.3*S,M],[y+Z,R+at,M+ft]],.006,.006,T(4155942),i,2,5);let yt=z?$%3?15899572:16773870:[16041500,13115167,16774894][$%3],vt=t(r(.042*S),T(yt),y+Z,R+at,M+ft);vt.scale.y=z?1.4:.7,$%2&&t(r(.05*S),T(4880940),y+Z*.6,R+at*.72,M+ft).scale.set(1,.18,.55)}}function H(y,R,M,S=1){for(let[z,$,Z]of[[-.085,0,0],[.085,0,0],[0,.085,0]]){e(.16*S,.078*S,.16*S,T(5204778,.7),y+z*S,R+(.04+$)*S,M+Z*S);for(let at of[-1,1])e(.009*S,.082*S,.163*S,T(12067610),y+(z+at*.028)*S,R+(.04+$)*S,M+Z*S)}}function V(y,R,M,S=1){w(y,R,M,.17*S);let z=t(r(.12*S),T(14178076,.85),y,R+.04*S,M);z.scale.y=.55,Yf(i,y+.012*S,R+.085*S,M,.84*S)}function Q(y,R,M,S=1){w(y,R,M,.13*S,u);for(let[z,$,Z]of[[-.05,.02,15853256],[.05,.02,15853256],[0,-.05,14169386]])t(n(.022*S,.038*S,.11*S,16),T(Z),y+z*S,R+.085*S,M+$*S),t(n(.024*S,.024*S,.012*S,16),T(14263580,.3),y+z*S,R+.144*S,M+$*S)}function nt(y,R,M,S=1){w(y,R,M,.12*S);for(let z=0;z<6;z++){let $=z*.5-1.3,Z=t(r(.05*S),T(4028970,.45),y+Math.sin($)*.05*S,R+(.05+z*.003)*S,M+Math.cos($)*.03*S);Z.scale.set(.7,.14,1.2),Z.rotation.y=$}for(let z=0;z<3;z++)t(r(.028*S),T(10135602,.4),y+(z-1)*.05*S,R+.085*S,M-.02*S).scale.y=1.25}function K(y,R,M,S=1){t(s([[0,0],[.055,0],[.085,.08],[.07,.15],[.022,.2],[.02,.27],[.033,.29],[0,.29]],24),E,y-.2*S,R,M).scale.setScalar(S),t(r(.028*S),T(12067610),y-.2*S,R+.31*S,M),e(.3*S,.018*S,.11*S,c,y+.03*S,R+.01*S,M);for(let z=-1;z<=1;z++)t(s([[0,0],[.022,0],[.038,.048],[.033,.048],[0,.014]],16),E,y+(.03+z*.095)*S,R+.019*S,M).scale.setScalar(S)}function tt(y,R,M,S=1){w(y,R,M,.13*S,u);for(let z=0;z<5;z++)e(.16*S,.014*S,.09*S,T(z%2?14263580:13119518,.6),y+(Tt()-.5)*.01,R+(.03+z*.015)*S,M)}function ot(y,R,M,S=1){let z=T(7027238,.3);e(.4*S,.018*S,.17*S,c,y,R+.01*S,M),t(r(.065*S),z,y-.11*S,R+.075*S,M).scale.y=.8,t(n(.028*S,.034*S,.018*S,12),z,y-.11*S,R+.135*S,M),o([[y-.06*S,R+.07*S,M],[y-.01*S,R+.11*S,M]],.012*S,.007*S,z,i,4,6);for(let $=0;$<2;$++)t(s([[0,0],[.02,0],[.035,.045],[.03,.045],[0,.012]],14),E,y+(.06+$*.085)*S,R+.019*S,M).scale.setScalar(S)}function st(y,R,M){t(n(.5,.47,.035,48),u,y,R+.018,M).scale.z=.62;let S=R+.036,z=(Z,at,ft)=>{t(s([[0,0],[.035,0],[.085,.075],[.078,.075],[0,.04]],24),E,y+Z,S,M+at),t(n(.072,.072,.008,20),T(ft,.3),y+Z,S+.062,M+at)},$=(Z,at)=>w(y+Z,S,M+at,.1);z(0,-.02,13148746),z(-.3,-.1,9075258),$(.19,-.1);for(let Z=0;Z<6;Z++)t(n(.028,.028,.022,14),T(15124660),y+.19+Math.cos(Z*1.05)*.045,S+.05,M-.1+Math.sin(Z*1.05)*.045);$(-.17,.1);for(let Z=0;Z<5;Z++)e(.028,.02,.085,T(12614202),y-.23+Z*.03,S+.05,M+.1);$(.14,.11);for(let Z=0;Z<6;Z++)o([[y+.09+Z%3*.035,S+.05+(Z>2?.03:0),M+.075],[y+.11+Z%3*.035,S+.05+(Z>2?.03:0),M+.145]],.017,.017,T(11561502,.6),i,2,8);$(.36,.04),t(r(.075),T(16052452,.85),y+.36,S+.035,M+.04).scale.y=.55,$(-.37,.07);for(let Z=0;Z<9;Z++)t(r(.022),T(4885034),y-.37+(Tt()-.5)*.09,S+.05,M+.07+(Tt()-.5)*.09).scale.y=.6;for(let Z=-2;Z<=2;Z++)o([[y+Z*.035,S+.012,M+.2],[y+Z*.035+.02,S+.012,M+.3]],.005,.004,c,i,2,5)}let rt=f({color:16766106,emissive:16751156,emissiveIntensity:1.5,roughness:.9}),ht=document.createElement("canvas");ht.width=ht.height=128;{let y=ht.getContext("2d"),R=y.createRadialGradient(64,64,4,64,64,64);R.addColorStop(0,"rgba(255,190,90,.75)"),R.addColorStop(.35,"rgba(255,140,40,.25)"),R.addColorStop(1,"rgba(255,120,20,0)"),y.fillStyle=R,y.fillRect(0,0,128,128)}let X=new hn(ht),q=[];function B(y,R,M,S){let z=b(y,R,M);z.scale.setScalar(S);let $=(at,ft,yt)=>t(at,ft,0,yt,0,z);$(s([[0,0],[.085,0],[.125,.028],[.11,.045],[0,.045]],6),u,0),$(n(.066,.066,.15,6),rt,.12);for(let at=0;at<6;at++){let ft=at/6*6.2832;t(n(.008,.008,.155,6),d,Math.sin(ft)*.078,.12,Math.cos(ft)*.078,z);let yt=ft+.5236;t(a(.008,.15,.004),d,Math.sin(yt)*.06,.12,Math.cos(yt)*.06,z).rotation.y=yt}for(let at of[.048,.1,.145,.195])$(s([[.072,0],[.084,0],[.084,.009],[.072,.009]],6),d,at);$(s([[0,.195],[.165,.195],[.172,.212],[.115,.222],[.07,.25],[.035,.285],[0,.29]],6),u,0);for(let at=0;at<6;at++){let ft=at/6*6.2832,yt=Math.sin(ft),vt=Math.cos(ft);o([[yt*.15,.208,vt*.15],[yt*.182,.214,vt*.182],[yt*.196,.242,vt*.196]],.012,.004,u,z,6,6)}$(s([[0,0],[.022,.004],[.032,.028],[.012,.052],[0,.068]],16),h,.287);let Z=new si(new qn({map:X,transparent:!0,depthWrite:!1,blending:Oi,opacity:.6}));Z.position.set(y,R+.13*S,M+.05),Z.scale.setScalar(.85*S),q.push({sp:Z,p:Tt()*6})}function k(y,R,M,S=1){t(s([[0,0],[.11,0],[.085,.03],[.03,.07],[.026,.13],[.05,.16],[0,.16]],6),u,y,R,M).scale.setScalar(S),B(y,R+.155*S,M,S)}function J(y,R,M,S=1){t(s([[0,0],[.19,0],[.17,.05],[.08,.11],[.045,.2],[.035,.5],[.055,.55],[.035,.6],[.04,.88],[.085,.95],[0,.95]],24),d,y,R,M).scale.setScalar(S),B(y,R+.945*S,M,S*1.25)}let O=()=>{for(let y of q)i.add(y.sp)},G=y=>{for(let R of q)R.sp.material.opacity=.52+Math.sin(y*3.1+R.p)*.07+Math.sin(y*7.7+R.p*2)*.04};function v(y,R,M,S=1,z="quan"){let $=b(y,R,M);$.scale.setScalar(S);let Z=d,at=(vt,kt,et,Ie,oe,Me)=>{let At=t(r(vt),kt,et,Ie,oe,$);return Me&&At.scale.set(...Me),At},ft=(vt,kt,et,Ie=Z)=>o(vt,kt,et,Ie,$,16,10);e(.62,.08,.46,h,0,.04,0,$),e(.52,.1,.38,Z,0,.13,0,$),e(.56,.5,.06,Z,0,.43,-.2,$);for(let vt of[-1,1])ft([[vt*.29,.14,-.18],[vt*.3,.38,-.16],[vt*.3,.38,.14],[vt*.34,.4,.2]],.032,.032,h),ft([[vt*.28,.66,-.2],[vt*.37,.73,-.2]],.03,.022,h);t(s([[0,0],[.27,0],[.25,.07],[.16,.13],[0,.14]],32),Z,0,.17,.02,$).scale.set(1,1.5,.8),t(s([[0,0],[.15,0],[.13,.12],[.17,.28],[.14,.34],[.05,.38],[0,.38]],32),Z,0,.28,-.03,$).scale.z=.72;let yt=t(new me(.15,.018,8,32),h,0,.39,-.02,$);yt.rotation.x=Math.PI/2,yt.scale.y=.76;for(let vt of[-1,1])ft([[vt*.13,.6,-.03],[vt*.24,.46,.02],[vt*.17,.39,.13],[vt*.05,.43,.17]],.065,.045),at(.032,Z,vt*.04,.44,.18),at(.055,Z,vt*.09,.19,.23,[1,.6,1.5]);at(.092,Z,0,.73,0,[.95,1.12,.95]),at(.018,Z,0,.72,.092,[.8,1.4,1]);for(let vt of[-1,1])ft([[vt*.012,.755,.09],[vt*.042,.766,.082],[vt*.066,.75,.062]],.007,.004),at(.011,Z,vt*.034,.737,.082,[1.4,.6,1]),at(.022,Z,vt*.093,.72,0,[.6,1.3,1]);for(let vt=-2;vt<=2;vt++)ft([[vt*.022,.675,.075],[vt*.033,.58-(2-Math.abs(vt))*.02,.13],[vt*.028,.5-(2-Math.abs(vt))*.03,.13]],.013,.003);if(z==="quan"){t(n(.085,.095,.07,24),Z,0,.82,-.005,$),t(n(.06,.08,.08,24),Z,0,.88,-.03,$);for(let vt of[-1,1])e(.15,.04,.012,h,vt*.15,.84,-.08,$).rotation.z=vt*.15;e(.035,.22,.012,h,0,.53,.19,$).rotation.x=-.25}else if(z==="tuong"){t(s([[.1,0],[.11,.03],[.075,.09],[.03,.13],[0,.14]],24),Z,0,.79,0,$),at(.022,h,0,.95,0),ft([[0,.93,0],[0,1,-.04],[.02,.99,-.11]],.018,.004,h);for(let vt of[-1,1])at(.075,Z,vt*.17,.6,-.02,[1.1,.75,1]),ft([[vt*.08,.8,0],[vt*.14,.85,-.02]],.02,.008,h);ft([[-.19,.2,.17],[-.05,.43,.2]],.015,.015,h),ft([[-.05,.43,.2],[.02,.55,.2]],.02,.012,Z),at(.04,h,0,.45,.16)}else at(.097,Z,0,.775,-.008,[1,.62,1]),at(.025,h,0,.85,-.008),ft([[.2,.17,.2],[.14,.45,.19],[.12,.62,.17]],.014,.012,h),at(.038,h,.12,.65,.17),at(.075,Z,0,.38,.07,[1.15,1,.9])}function I(y,R,M,S,z=1){e(.34*z,.08*z,.16*z,h,y,R+.04*z,M),e(.26*z,.05*z,.12*z,c,y,R+.105*z,M),e(.22*z,.56*z,.04*z,h,y,R+.41*z,M);let $=an(.18,.5,(Z,at,ft)=>{Pn(Z,0,0,at,ft,at*.13),[...S].forEach((yt,vt)=>Vn(Z,yt,at/2,ft*.17+vt*ft*(S.length>4?.135:.21),at*.52))},{depth:.02});$.scale.setScalar(z),$.position.set(y,R+.41*z,M+.025*z),i.add($);for(let Z of[-1,1])o([[y+Z*.11*z,R+.68*z,M],[y+Z*.15*z,R+.73*z,M],[y+Z*.1*z,R+.76*z,M]],.022*z,.008*z,h,i,8,7);t(r(.04*z),h,y,R+.74*z,M)}function P(y,R,M){let S=document.createElement("canvas");S.width=768,S.height=768;let z=S.getContext("2d");z.fillStyle="#b9120f",z.fillRect(0,0,768,768),z.strokeStyle="#e8bd45",z.lineWidth=18,z.strokeRect(14,14,740,740),z.fillStyle="#ffd632",z.beginPath();for(let Z=0;Z<10;Z++){let at=-Math.PI/2+Z*Math.PI/5,ft=Z%2?70:182;z.lineTo(384+Math.cos(at)*ft,250+Math.sin(at)*ft)}z.fill(),z.textAlign="center",z.font="bold 58px serif",z.fillText("CH\u1EE6 T\u1ECACH",384,510),z.font="bold 86px serif",z.fillText("H\u1ED2 CH\xCD MINH",384,610),z.font="34px serif",z.fillText("Kh\xF4ng c\xF3 g\xEC qu\xFD h\u01A1n \u0111\u1ED9c l\u1EADp, t\u1EF1 do",384,694);let $=new hn(S);$.colorSpace=Be,$.anisotropy=8,e(1.22,1.22,.05,h,y,R,M-.03),t(new Ce(1.14,1.14),f({map:$,emissive:16777215,emissiveMap:$,emissiveIntensity:.18,roughness:.6}),y,R,M+.002)}function U(y,R,M,S){let z=S.kieu==="tran"?3.22:2.75;e(1.95,z,.07,l,y,R+z/2,M-.55);for(let Z of[-1,1])e(.09,z+.05,.12,c,y+Z*.98,R+z/2+.025,M-.53);p(y,R,M,1.75,.8,.98);let $=R+1.03;S.bac?P(y,R+1.95,M-.47):S.kieu==="tran"?(e(.82,.28,.46,c,y,$+.14,M-.24),kf({parent:i,mesh:t,x:y,y:$+.28,z:M-.24,k:.84}),g(S.chu,y,R+3.03,M-.47,1.45,.3)):(e(.7,.28,.3,c,y,$+.14,M-.22),v(y,$+.28,M-.22,.82,S.kieu),g(S.chu,y,R+2.42,M-.47,1.45,.36)),x(y,$,M+(S.kieu==="tran"?.3:.14),S.kieu==="tran"?.34:.55);for(let Z of[-1,1])J(y+Z*1.14,R,M+.12,.92);for(let Z of[-1,1])m(y+Z*.74,$,M-.22,.6);A(y-(S.bac?.6:.5),$,M-.2,S.bac?.6:.75,S.bac),_(y+.5,$,M-.12,.75),K(y+(S.kieu==="tran"?-.31:.04),$,M+.3,S.kieu==="tran"?.58:.72),Q(y-.54,$,M+.18,.85),nt(y+.56,$,M+.22,.85)}function N(y,R,M){p(y,R,M,2.3,.7,.72)}function L(y,R,M,S,z){let $=new Kt;$.position.set(y,R,M),$.scale.setScalar(S);let Z={},at={hoa:()=>A(-.98,0,-.17,.62,z==="co"?S<1?!0:"cuctrang":"cucvang"),qua:()=>_(-.55,0,-.14,.72),banh:()=>H(.56,0,-.17,1.05),tra:()=>ot(.97,0,-.17,.72),ruou:()=>K(-.66,0,.19,.66),co:()=>z==="co"?st(0,0,.02):V(0,0,.04,1.25),trau:()=>nt(.62,0,.18,.9),ma:()=>tt(.98,0,.18,.95)};for(let ft in at){let yt=i.children.length;at[ft]();let vt=new Kt;for(let kt of i.children.slice(yt))vt.add(kt);i.add($),$.add(vt),vt.visible=!1,Z[ft]=vt}return Z}return{mamDang:L,denNhat:k,denDung:J,dong:O,tick:G,tra:ot,mamQua:_,loHoa:A,banhChung:H,xoiGa:V,oan:Q,trauCau:nt,ruou:K,tienVang:tt,tuong:v,baiVi:I,banBen:U,banLe:N}}function gc({mesh:i,mat:t,x:e=0,y:n=0,z:s=0,k:r=.2,ry:o=0,parent:a}){let l=new Kt;l.position.set(e,n,s),l.rotation.y=o,l.scale.setScalar(r),a.add(l);let c=new te(1,Ot?56:96,Ot?20:36,0,Math.PI*2,0,Math.PI/2),h=c.attributes.position,d=[[-.7,0],[-.36,0],[0,0],[.36,0],[.7,0]];for(let x of[-1,1])for(let m of[-.54,-.19,.18,.53])d.push([m,x*.5]);for(let x=0;x<h.count;x++){let m=h.getX(x),g=h.getY(x),b=h.getZ(x),E=Math.hypot(m,b),C=1;if(E<.82){let T=9,w=9;for(let[A,H]of d){let V=Math.hypot(m-A,b-H);V<T?(w=T,T=V):V<w&&(w=V)}C=w-T<.055?.93:1.02+Math.max(0,.16-T)*.22+(Math.abs(T-.1)<.018?-.022:0)}else E<.87?C=.925:C=(Math.atan2(b,m)/(Math.PI*2)*22+22)%1<.09?.95:1.035;h.setXYZ(x,m*C*1.18,g*C*.66,b*C*.96)}c.computeVertexNormals(),i(c,t,0,.34,0,l);let u=i(new me(1,.085,8,Ot?44:88),t,0,.34,0,l);u.rotation.x=Math.PI/2,u.scale.set(1.18,.96,1);let f=(x,m,g,b,E)=>{let C=i(new te(x,20,14),t,m,g,b,l);return E&&C.scale.set(...E),C};f(1,0,.3,0,[1.04,.2,.82]);let p=(x,m,g)=>{let b=new De(x.map(_=>new Y(..._))),E=new Xe(b,14,1,12),C=E.attributes.position,T=new Y,w=new Y;for(let _=0;_<=14;_++){b.getPointAt(_/14,w);let A=m+(g-m)*(_/14);for(let H=0;H<=12;H++){let V=_*13+H;T.fromBufferAttribute(C,V).sub(w).multiplyScalar(A).add(w),C.setXYZ(V,T.x,T.y,T.z)}}E.computeVertexNormals(),i(E,t,0,0,0,l)};p([[.95,.36,0],[1.28,.42,0],[1.46,.62,0],[1.56,.74,0]],.27,.19);for(let x of[0,1]){let m=i(new me(.245-x*.03,.025,6,20),t,1.2+x*.12,.4+x*.09,0,l);m.rotation.set(0,Math.PI/2,0),m.rotateX(.5+x*.2)}f(.25,1.66,.77,0,[1.3,.88,.98]),f(.14,1.92,.72,0,[1.1,.75,1]),p([[2.04,.71,-.07],[1.86,.66,-.2],[1.62,.66,-.23]],.016,.012),p([[2.04,.71,.07],[1.86,.66,.2],[1.62,.66,.23]],.016,.012);for(let x of[-1,1])f(.062,1.74,.85,x*.19),p([[1.64,.9,x*.2],[1.76,.945,x*.2],[1.86,.87,x*.17]],.035,.015),f(.024,2.05,.76,x*.05);for(let x of[1,-1])for(let m of[-1,1]){let g=x*.72,b=g+x*.36;p([[g,.34,m*.6],[g+x*.22,.3,m*.95],[b,.1,m*1.02]],.24,.17),f(.19,b+.04,.09,m*1.03,[1.25,.52,1.05]);for(let E=-1;E<=1;E++){let C=i(new We(.04,.16,8),t,b+.29,.05,m*1.03+E*.11,l);C.rotation.z=-Math.PI/2-.2}}return p([[-1.05,.34,0],[-1.34,.22,0],[-1.55,.08,.1]],.12,.015),l}function Kf({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,inst:l,wood:c,lacq:h,gold:d,bronze:u,M:f,V3:p}){let x=new tn({color:13144380,metalness:1,roughness:.25,clearcoat:.5,envMapIntensity:1.6}),m=G=>f({color:G,roughness:.55,side:ve}),g=m(10687502),b=m(14263580),E=f({color:14205850,roughness:.7}),C=(G,v,I,P=0)=>{let U=new Kt;return U.position.set(G,v,I),U.rotation.y=P,i.add(U),U},T=(G,v,I,P,U,N,L,y=!0)=>{let R=t(new me(G,v,Ot?6:10,Ot?20:40),I,P,U,N,L);return y&&(R.rotation.x=Math.PI/2),R},w=f({color:16756800,emissive:16747040,emissiveIntensity:7}),_=(G,v,I,P,U=9,N=!1)=>{if(Ot&&!N)return;let L=new Ui(16754768,P,U,1.7);L.position.set(G,v,I),i.add(L)};function A(G,v,I,P,U,N,L=i){e(P,.1,U,c,G,v+N,I,L),e(P-.05,.03,U-.02,d,G,v+N-.07,I,L);let y=an(P-.2,.42,(R,M,S)=>{Pn(R,0,0,M,S,S*.2),Mn(R,S*.3,S/2,M/2-S*.35,S/2,S*.14,4),Mn(R,M/2+S*.35,S/2,M-S*.3,S/2,S*.14,4),ci(R,M/2,S/2,S*.3)},{depth:.04});y.position.set(G,v+N-.31,I+U/2-.08),L.add(y);for(let R of[-1,1])for(let M of[-1,1])e(.13,N-.05,.13,c,G+R*(P/2-.1),v+(N-.05)/2,I+M*(U/2-.1),L),e(.18,.1,.18,d,G+R*(P/2-.1),v+.05,I+M*(U/2-.1),L)}function H(G,v,I,P=1){let U=cc({parent:i,mat:u,matNoi:x});U.position.set(G,v,I),U.scale.setScalar(P),t(n(.2*P,.2*P,.02,32),f({color:9274745,roughness:1}),G,v+.29*P,I);for(let N=-3;N<=3;N++)t(n(.006,.006,.4,6),h,G+N*.025*P,v+.46*P,I-Math.abs(N)*.008),t(r(.011),w,G+N*.025*P,v+.46*P+.2,I-Math.abs(N)*.008)}function V(G,v,I,P=1){t(s([[0,0],[.15,0],[.12,.05],[.04,.14],[.08,.24],[.03,.36],[.035,.52],[.11,.58],[0,.57]]),x,G,v,I).scale.setScalar(P),t(n(.045,.048,.32,16),h,G,v+.73*P,I).scale.setScalar(P),t(r(.028),w,G,v+.93*P,I).scale.set(P,P*2,P)}function Q(G,v,I,P=1){let U=C(G,v,I);U.scale.setScalar(P);for(let N=0;N<3;N++){let L=N*Math.PI*2/3+Math.PI/2,y=Math.cos(L),R=Math.sin(L);o([[y*.15,.25,R*.15],[y*.21,.14,R*.21],[y*.16,.02,R*.16]],.055,.03,x,U,12,8)}t(s([[0,.16],[.16,.17],[.28,.3],[.26,.42],[.19,.48],[.25,.54],[.2,.58],[.12,.7],[.04,.76],[0,.76]],64),x,0,0,0,U),T(.27,.012,d,0,.36,0,U);for(let N of[-1,1])o([[N*.24,.42,0],[N*.37,.48,0],[N*.37,.64,0],[N*.25,.6,0]],.034,.022,x,U,20,8);t(r(.07),x,0,.83,0,U)}function nt(G,v,I,P,U){let N=C(G,v,I);N.scale.set(U*P,P,P),gc({mesh:t,mat:u,y:-.005,k:.21,parent:N});for(let L of[-1,1])o([[.02,.2,L*.05],[-.05,.42,L*.05],[0,.66,L*.05]],.018,.026,x,N,12,8);t(r(.14),x,-.03,.72,0,N).scale.set(1.25,.82,.8);for(let L of[-1,1])for(let y=0;y<5;y++)o([[.06-y*.02,.8-y*.04,L*.1],[-.15,.76-y*.05,L*.14],[-.33,.62-y*.04,L*.1]],.024,.004,x,N,10,6);o([[.06,.75,0],[.2,.86,0],[.12,1,0],[.08,1.14,0],[.13,1.22,0]],.055,.024,x,N,32,10),t(r(.04),x,.14,1.23,0,N).scale.x=1.3,o([[.17,1.23,0],[.33,1.19,0]],.018,.003,x,N,8,6),t(r(.035),d,.34,1.19,0,N)}function K(G,v,I,P,U,N){t(a(U+.1,N+.1,.08),d,v,I,P-.03);let L=an(U,N,(y,R,M)=>{Pn(y,0,0,R,M,M*.17),[...G].reverse().forEach((S,z,$)=>Vn(y,S,R/2+(z-($.length-1)/2)*M*.72,M*.52,M*.5))},{depth:.06});L.position.set(v,I,P+.02),i.add(L)}function tt(G,v,I,P,U,N){t(a(U+.07,N+.07,.07),d,v,I,P-.03);let L=an(U,N,(y,R,M)=>{Pn(y,0,0,R,M,R*.15),[...G].forEach((S,z)=>Vn(y,S,R/2,M*.1+z*M*.8/(G.length-1),R*.54))},{depth:.045});L.position.set(v,I,P+.02),i.add(L)}function ot(G,v,I){o([[G,v+.75,I],[G,v+.3,I]],.008,.008,c,i,2,5);let P=C(G,v,I);t(r(.24),f({color:12851215,emissive:11016712,emissiveIntensity:.9,roughness:.5}),0,0,0,P).scale.y=.85;for(let U of[-1,1])t(n(.1,.1,.05,20),d,0,U*.21,0,P);for(let U=-3;U<=3;U++)t(n(.005,.005,.22,4),b,U*.018,-.34,0,P)}let st=Jf({S:i,mesh:t,bx:e,cyl:n,lathe:s,ball:r,tube:o,rb:a,wood:c,lacq:h,gold:d,bronze:u,brass:x,M:f,altar:A,batHuong:H,den:V,hoanh:K,grp:C}),rt={};{A(0,.67,-.6,2.7,.85,1.05),H(0,.67+1.1,-.45,.9),Q(0,.67+1.1,-.8,.55);for(let y of[-1,1])V(y*.82,.67+1.1,-.6,.8),nt(y*1.85,.67,-.5,1.25,-y);st.ruou(.04,.67+1.1,-.24,.8),st.trauCau(-.3,.67+1.1,-.72,.9);for(let y of[-1,1])st.denNhat(y*1.18,.67+1.1,-.45,.85);st.banLe(0,.67,.62),rt.tien=st.mamDang(0,.67+.77,.62,1,"xoi"),st.banBen(-7.2,.67,.3,{chu:"\u5A01\u9748\u986F\u8D6B",kieu:"quan"}),st.banBen(7.2,.67,.3,{chu:"\u798F\u5FB7\u6B63\u795E",kieu:"ong"}),t(s([[0,0],[.12,0],[.07,.1],[.2,.14],[0,.13]]),x,.52,.67+1.1,-.5);for(let y=0;y<9;y++)t(r(.065),f({color:[15235343,14267946,8824878,12788250][y%4],roughness:.45}),.52+Math.cos(y*.8)*(y<6?.11:.04),.67+1.27+(y<6?0:.09),-.5+Math.sin(y*.8)*(y<6?.1:.04));st.loHoa(-.52,.67+1.1,-.5,1,"cucvang");let v=f({color:13215850,roughness:.9});for(let y of[-1,1])for(let R of[3]){let M=y*7.2;for(let S=-1;S<=1;S++)e(.72,.13,1.6,c,M+S*.735,.67+.55,R);e(2.26,.07,1.66,c,M,.67+.46,R);for(let S of[-1,1])for(let z of[-1,1])t(s([[0,0],[.13,0],[.07,.08],[.12,.3],[.09,.43],[0,.43]],20),c,M+S*.98,.67,R+z*.68);e(1.7,.012,1.2,v,M,.67+.622,R);for(let S of[-1,1])e(1.7,.006,.1,g,M,.67+.63,R+S*.52);e(.5,.035,.34,h,M,.67+.65,R),t(r(.085),f({color:7027238,roughness:.3}),M-.1,.67+.74,R).scale.y=.8,o([[M-.03,.67+.73,R],[M+.04,.67+.77,R]],.014,.008,f({color:7027238}),i,4,6);for(let S of[-1,1])t(n(.035,.025,.05,12),f({color:15659244,roughness:.15}),M+.15,.67+.695,R+S*.08)}{let y=C(-6.7,.67,-1.45,.5);for(let M of[-1,1])o([[M*.5,0,.35],[M*.42,1,0]],.07,.06,c,y,6,8),o([[M*.5,0,-.35],[M*.42,1,0]],.07,.06,c,y,6,8);let R=new Kt;R.position.y=1.35,R.rotation.x=Math.PI/2,y.add(R),t(s([[.52,-.42],[.63,-.2],[.66,0],[.63,.2],[.52,.42]],48),h,0,0,0,R);for(let M of[-1,1]){t(n(.52,.52,.02,48),E,0,M*.42,0,R),T(.53,.035,d,0,M*.41,0,R);for(let S=0;S<28;S++)t(r(.026),d,Math.cos(S/28*6.283)*.565,M*.35,Math.sin(S/28*6.283)*.565,R)}o([[.62,.05,.5],[.3,.9,.55]],.03,.02,c,y,4,8),t(r(.08),g,.3,.9,.55,y)}let I=(y,R,M,S,z)=>{let $=C(y,.67,R,M);for(let Z of[-1,1])e(.11,z,.11,c,Z*S/2,z/2,0,$),e(.18,.1,.62,c,Z*S/2,.05,0,$),t(r(.09),d,Z*S/2,z+.06,0,$);return o([[-S/2-.2,z-.04,0],[-S/4,z+.08,0],[0,z+.02,0],[S/4,z+.08,0],[S/2+.2,z-.04,0]],.075,.075,h,$,24,10),T(.1,.018,d,0,z+.18,0,$,!1),$};{let y=I(6.7,-1.45,-.45,1.35,1.95),R=t(s([[0,.13],[.11,.12],[.16,.06],[.44,.04],[.52,.01],[.52,-.07],[.49,-.07],[.48,-.02],[0,-.01]],56),x,0,1.05,0,y);R.rotation.x=Math.PI/2;for(let M of[.26,.38])T(M,.008,u,0,1.05,.05,y,!1);for(let M of[-1,1])o([[M*.3,1.45,0],[M*.45,1.94,0]],.01,.01,g,y,2,5)}{let y=I(4.95,-1.8,0,1.3,1.85),R=new En;R.moveTo(-.52,-.2),R.quadraticCurveTo(-.55,.08,-.34,.1),R.quadraticCurveTo(-.22,.36,0,.37),R.quadraticCurveTo(.22,.36,.34,.1),R.quadraticCurveTo(.55,.08,.52,-.2),R.quadraticCurveTo(.3,-.04,.16,-.2),R.quadraticCurveTo(0,-.02,-.16,-.2),R.quadraticCurveTo(-.3,-.04,-.52,-.2),t(new ri(R,{depth:.06,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:3}),x,0,1.12,-.03,y),T(.1,.016,d,0,1.19,.07,y,!1),t(r(.04),d,0,1.19,.07,y),o([[0,1.5,0],[0,1.84,0]],.012,.012,g,y,2,6)}{let y=I(-4.95,-1.8,0,1.2,1.95);t(s([[.4,0],[.42,.06],[.34,.16],[.3,.55],[.24,.7],[.1,.78],[0,.79]],56),u,0,.75,0,y);for(let[R,M]of[[.41,.8],[.31,1.12],[.29,1.3]])T(R,.018,x,0,M,0,y);T(.09,.03,u,0,1.6,0,y,!1),o([[0,1.67,0],[0,1.94,0]],.014,.014,g,y,2,6)}let P=(y,R,M,S)=>{let z=new En;return y.forEach(($,Z)=>Z?z.lineTo($[0],$[1]):z.moveTo($[0],$[1])),t(new ri(z,{depth:.014,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),x,R,M,-.007,S)},U=(y,R,M,S=.3,z=.04)=>t(new We(z,S,4),x,y,R+S/2+.03,0,M),N=(y,R,M,S)=>P([[.02*S,.02],[.14*S,-.06],[.2*S,.1],[.14*S,.27],[.02*S,.17],[.09*S,.1]],y,R,M),L=[(y,R,M)=>{P([[-.028,.04],[-.028,.46],[0,.56],[.028,.46],[.028,.04]],y,R,M),e(.17,.03,.05,d,y,R+.04,0,M)},(y,R,M)=>P([[-.02,0],[-.03,.34],[.03,.56],[.17,.6],[.1,.46],[.12,.3],[.06,.12],[.03,0]],y,R,M),(y,R,M)=>{t(r(.11),x,y,R+.14,0,M);for(let S=0;S<8;S++){let z=S*.785;t(new We(.022,.08,6),x,y+Math.cos(z)*.13,R+.14+Math.sin(z)*.13,0,M).rotation.z=z-Math.PI/2}U(y,R+.22,M,.12,.03)},(y,R,M)=>{N(y,R+.04,M,1),N(y,R+.04,M,-1),U(y,R+.24,M,.2)},(y,R,M)=>{o([[y,R,0],[y-.07,R+.14,0],[y+.07,R+.28,0],[y-.05,R+.42,0],[y,R+.56,0]],.028,.004,x,M,24,6)},(y,R,M)=>{U(y,R,M,.42),N(y,R,M,1),N(y,R,M,-1)},(y,R,M)=>{o([[y-.14,R+.3,0],[y-.11,R+.1,0],[y,R+.04,0],[y+.11,R+.1,0],[y+.14,R+.3,0]],.018,.012,x,M,24,6),U(y,R,M,.4,.028)},(y,R,M)=>{U(y,R+.06,M,.36,.06),t(n(.012,.07,.14,8),g,y,R+.02,0,M)},(y,R,M)=>{e(.34,.05,.05,x,y,R+.06,0,M);for(let S=-3;S<=3;S++)t(new We(.018,.14,6),x,y+S*.052,R+.15,0,M)},(y,R,M)=>{U(y,R,M,.3),o([[y,R+.14,0],[y+.15,R+.2,0],[y+.18,R+.08,0],[y+.11,R+.02,0]],.022,.004,x,M,16,6)},(y,R,M)=>{P([[-.02,0],[-.04,.2],[-.02,.5],[.1,.64],[.09,.48],[.2,.44],[.1,.34],[.11,.14],[.03,0]],y,R,M),t(r(.04),d,y,R,0,M)},(y,R,M)=>{N(y,R+.06,M,1),U(y,R+.2,M,.16,.03),e(.11,.1,.03,x,y-.07,R+.14,0,M)},(y,R,M)=>{for(let S of[-1,1])t(r(.065),x,y+S*.075,R+.16,0,M),o([[y,R,0],[y+S*.075,R+.12,0]],.012,.012,x,M,4,6);U(y,R+.12,M,.22,.025)},(y,R,M)=>{for(let S of[-1,1])o([[y,R+.02,0],[y+S*.08,R+.22,0],[y+S*.17,R+.3,0],[y+S*.17,R+.19,0]],.02,.005,x,M,20,6);U(y,R,M,.34,.025)},(y,R,M)=>{t(s([[0,0],[.04,.02],[.07,.16],[.02,.36],[0,.42]],16),x,y,R+.04,0,M)},(y,R,M)=>{let S=t(new In(.17,24,Math.PI*.08,Math.PI*.84),b,y,R+.04,0,M);S.scale.y=1.7;for(let z=0;z<5;z++){let $=.3+z*.63;o([[y,R+.04,.012],[y+Math.cos($)*.17,R+.04+Math.sin($)*.29,.012]],.006,.006,d,M,2,5)}},(y,R,M)=>{for(let S=0;S<6;S++){let z=new Kt;z.position.set(y,R+.1,0),z.rotation.y=S*1.047,M.add(z),t(new We(.045,.24,4),d,0,.09,.06,z).rotation.x=.38}t(r(.055),g,y,R+.18,0,M)},(y,R,M)=>{t(new me(.11,.018,Ot?5:8,Ot?16:32),x,y,R+.17,0,M);for(let S=0;S<6;S++){let z=S*1.047;t(new We(.022,.1,6),x,y+Math.cos(z)*.17,R+.17+Math.sin(z)*.17,0,M).rotation.z=z-Math.PI/2}}];for(let y of[-1,1]){let R=C(y*8.72,.67,1.7,-y*Math.PI/2);e(3.5,.12,.34,c,0,.2,0,R),e(3.5,.1,.18,c,0,1.2,0,R),e(3.5,.03,.2,d,0,1.27,0,R);for(let M of[-1,0,1])e(.1,1.35,.14,c,M*1.72,.68,-.04,R),t(r(.07),d,M*1.72,1.4,-.04,R);for(let M=0;M<9;M++){let S=-1.52+M*.38;t(n(.022,.022,2.05,8),h,S,1.12,.05,R);let z=new Kt;z.position.set(0,0,.05),R.add(z),T(.04,.014,d,S,2.16,0,z),t(n(.004,.065,.18,8),g,S,2.05,0,z),L[(y>0?9:0)+M](S,2.16,z)}}for(let y of[-1,1])for(let[R,M,S]of[[2.15,b,.34],[2.65,g,.28]]){let z=C(y*R,.67,-2.15);t(n(.2,.26,.16,16),c,0,.08,0,z),t(n(.022,.022,2.5,8),h,0,1.3,0,z),t(new Ne(S,S,.46,32,1,!0),M,0,2.2,0,z),t(new We(S,.2,32,1,!0),M,0,2.53,0,z),t(new Ne(S*1.02,S*1.02,.12,32,1,!0),M===g?b:g,0,1.91,0,z);for(let $ of[1.97,2.43])T(S,.012,d,0,$,0,z);t(r(.06),d,0,2.67,0,z)}for(let y of[-3.7,3.7])ot(y,.67+2.3,3.6);_(0,.67+2.4,1.6,10,11,!0),_(-6.5,.67+2.3,1,5,8),_(6.5,.67+2.3,1,5,8)}{e(3.6,.16,1.3,c,0,1.22+.08,-8.9-.2),A(0,1.22+.16,-8.9,2.6,.85,1.05);let I=1.22+1.21;H(0,I+.05,-8.9+.15,.95),e(.5,.26,.36,c,0,I+.18,-8.9-.2),Q(0,I+.31,-8.9-.2,.6);for(let P of[-1,1])V(P*.95,I+.05,-8.9,.85),nt(P*1.85,1.22,-8.9+.1,1.35,-P),t(s([[0,0],[.1,0],[.065,.06],[.065,.36],[.09,.42],[0,.4]]),x,P*.62,I+.05,-8.9-.15);for(let P=-1;P<=1;P++)t(s([[0,0],[.04,0],[.065,.09],[0,.08]],20),x,P*.16,I+.05,-8.9+.34);e(3.3,3,.1,c,0,1.22+1.5,-8.9-.82),K("\u656C\u5982\u5728",0,1.22+2.6,-8.9-.72,2.2,.55),tt("\u6728\u51FA\u5343\u679D\u7531\u6709\u672C",1.48,1.22+1.35,-8.9-.72,.34,2.2),tt("\u6C34\u6D41\u842C\u6D3E\u6EAF\u5F9E\u6E90",-1.48,1.22+1.35,-8.9-.72,.34,2.2),st.loHoa(-.52,I+.05,-8.9-.05,.9,"cuctrang"),st.oan(.5,I+.05,-8.9+.02,1.25),st.tra(.5,I+.05,-8.9+.28,.9);for(let P of[-1,1])st.denNhat(P*1.18,I+.05,-8.9+.1,.9);st.banLe(0,1.22,-7.55),rt.trung=st.mamDang(0,1.22+.77,-7.55,1,"co"),st.banBen(-6.2,1.22,-8.9-.25,{chu:"\u9673\u671D\u986F\u8056",kieu:"tran"}),st.banBen(6.2,1.22,-8.9-.25,{bac:!0});for(let P of[-3.1,3.1])ot(P,1.22+2.35,-6);_(0,1.22+2.5,-7,10,10,!0),_(-6.2,1.22+2,-8.9+.8,3,6),_(6.2,1.22+2,-8.9+.8,3,6)}{let I=C(0,2.7199999999999998,-19);if(I.scale.setScalar(.5),Gf(I),Ot){let N=[];I.traverse(L=>L.isPointLight&&N.push(L)),N.forEach(L=>L.parent.remove(L))}rt.hau=st.mamDang(0,1.77+.54,-18.55,.66,"co");let P=new Kt;P.position.set(0,.85,-.98),I.add(P),e(1.15,.14,.5,d,0,.07,0,P),e(1,.16,.42,h,0,.22,0,P);for(let N of[-1,1])e(.09,.62,.09,d,N*.46,.6,-.13,P),e(.08,.3,.08,d,N*.46,.44,.16,P),o([[N*.46,.62,-.15],[N*.5,.6,.05],[N*.48,.64,.18],[N*.56,.76,.24]],.055,.035,d,P,20,8),t(r(.065),d,N*.58,.79,.26,P);o([[-.55,.95,-.14],[-.3,1.02,-.14],[0,1.22,-.14],[.3,1.02,-.14],[.55,.95,-.14]],.05,.05,d,P,32,10);let U=an(.44,.92,(N,L,y)=>{Pn(N,0,0,L,y,L*.14),[..."\u5B8B\u65CF\u5148\u7956\u795E\u4F4D"].forEach((R,M)=>Vn(N,R,L/2,y*.13+M*y*.148,L*.4))},{depth:.04});U.position.set(0,.78,-.02),P.add(U);for(let N of[-3.05,3.05])e(.9,.12,.6,c,N,1.77+.9,-19),e(.8,.9,.5,h,N,1.77+.45,-19),e(.62,.34,.4,c,N,1.77+1.13,-19),T(.08,.012,d,N,1.77+1.13,-18.79,i,!1);e(7.4,3.1,.06,f({map:c.map,color:9071192,roughness:.6}),0,1.77+1.55,-19.63);for(let N of[-1,1]){let L=N*1.85;e(.66,.85,.52,h,L,1.77+.425,-18.8),e(.72,.06,.58,d,L,1.77+.88,-18.8),st.tuong(L,1.77+.91,-18.8,1,"quan");let y=N*4.6;A(y,1.77,-19,1.75,.8,1);let R=1.77+1.05;for(let M=-1;M<=1;M++)st.baiVi(y+M*.46,R,-19.22+Math.abs(M)*.04,"\u5148\u7956\u795E\u4F4D",M?.82:.98);K(N<0?"\u5DE6\u662D":"\u53F3\u7A46",y,1.77+2.35,-19.55,.95,.4),H(y,R,-18.9,.55);for(let M of[-1,1])V(y+M*.74,R,-19.1,.6);st.mamQua(y-.5,R,-18.85,.7),st.loHoa(y+.52,R,-18.9,.7,!0),st.ruou(y+.03,R,-18.68,.65)}for(let N of[-1,1])st.denDung(N*1.28,1.77,-18.55,1),st.denDung(N*4.6+N*1.1,1.77,-18.8,.95);_(0,1.77+2.6,-16.8,10,10,!0),_(0,1.77+1.2,-17.7,3,5)}if(st.dong(),qo)for(let[G,v]of[[-1,"dao"],[1,"mai"]])tu(i,G*1.2,1.77,-.86,1.15,v),tu(i,G*1.24,2.48,-9.28,1.15,v),Cr(i,G*2.7,0,9.1,1.25,v),Cr(i,G*5.6,0,9.3,1.05,"quat"),Cr(i,G*2.7,.67,4.6,.95,v),Cr(i,G*3.4,0,27.6,1.35,v),Cr(i,G*5,0,27.8,1.1,"quat");let ht=f({color:10262410,roughness:.75}),X=f({color:14673628,roughness:.15}),q=f({color:7027238,roughness:.35}),B=(G,v,I)=>{t(r(.11),q,G,v+.085,I).scale.y=.8,t(n(.05,.06,.03,12),q,G,v+.18,I),o([[G+.08,v+.08,I],[G+.19,v+.15,I]],.02,.011,q,i,4,6),t(new me(.06,.013,Ot?4:6,Ot?10:16),q,G-.13,v+.09,I);for(let[P,U]of[[.26,.13],[-.24,.17],[.05,-.27]])t(n(.042,.03,.06,14),X,G+P,v+.03,I+U)};for(let[G,v]of[[-8.2,17.2],[8.4,18.2]]){t(s([[0,0],[.38,0],[.22,.14],[.19,.55],[.3,.66],[0,.66]],32),ht,G,0,v),t(n(.72,.68,.11,48),ht,G,.72,v),B(G,.78,v);for(let I=0;I<4;I++){let P=I*1.571+.6;t(s([[0,0],[.2,0],[.27,.12],[.28,.26],[.22,.42],[0,.44]],24),ht,G+Math.cos(P)*1.08,0,v+Math.sin(P)*1.08)}}let k=f({color:12032597,roughness:.55}),J=f({color:9204278,roughness:.6}),O=(G,v,I=.042)=>{o([G,v],I,I,k,i,6,8);for(let P of[.04,.5,.96])t(r(I*1.18),J,G[0]+(v[0]-G[0])*P,G[1]+(v[1]-G[1])*P,G[2]+(v[2]-G[2])*P)};for(let[G,v]of[[-7.4,12],[7.2,12.4]]){for(let I of[-1,1])for(let P of[-1,1])O([G+I*.95,0,v+P*.52],[G+I*.95,.5,v+P*.52],.05);for(let I of[-1,1])O([G-1.05,.46,v+I*.55],[G+1.05,.46,v+I*.55],.05),O([G-.95,.18,v+I*.52],[G+.95,.18,v+I*.52],.028);for(let I=0;I<17;I++)e(.095,.028,1.14,k,G-.98+I*.1225,.52,v);B(G-.35,.54,v);for(let I=0;I<2;I++){let P=t(new In(.24,24,.5,2.2),f({color:14206868,roughness:.8,side:ve}),G+.45,.545+I*.008,v+.15);P.rotation.x=-Math.PI/2}}return{tick:st.tick,dang:rt}}var $f=[["trong","Tr\u1ED1ng \u0111\u1EA1i","Tr\u1ED1ng \u0111\xE1nh m\u1EDF \u0111\u1EA7u v\xE0 gi\u1EEF nh\u1ECBp cho bu\u1ED5i t\u1EBF, b\xE1o cho con ch\xE1u t\u1EC1 t\u1EF1u.",-6.7,2,-1.45,1.5,2,1.5,"trong"],["chuong","Chu\xF4ng \u0111\u1ED3ng","Ti\u1EBFng chu\xF4ng tr\u1EA7m ng\xE2n, nh\u1EAFc m\u1ECDi ng\u01B0\u1EDDi l\u1EAFng l\xF2ng tr\u01B0\u1EDBc khi h\xE0nh l\u1EC5.",-4.95,1.75,-1.8,1.3,1.9,.8,"chuong"],["chieng","Chi\xEAng \u0111\u1ED3ng","Chi\xEAng \u0111i c\xF9ng tr\u1ED1ng trong nghi th\u1EE9c t\u1EBF, \u0111i\u1EC3m nh\u1ECBp m\u1ED7i tu\u1EA7n l\u1EC5.",6.7,1.75,-1.45,1.4,2,.9,"chieng"],["khanh","Kh\xE1nh \u0111\u1ED3ng","Kh\xE1nh \u0111\u1ED3ng \xE2m v\u1EDBi ch\u1EEF \u201Ckh\xE1nh\u201D ngh\u0129a l\xE0 m\u1EEBng, g\u1EEDi mong \u01B0\u1EDBc ph\xFAc l\xE0nh.",4.95,1.8,-1.8,1.4,1.8,.7,"khanh"],["huongan","H\u01B0\u01A1ng \xE1n ti\u1EC1n \u0111\u01B0\u1EDDng","B\xE0n d\xE2ng h\u01B0\u01A1ng, n\u01A1i con ch\xE1u \u0111\u1EE9ng l\u1EC5 tr\u01B0\u1EDBc khi v\xE0o trong.",0,1.5,-.6,2.2,1.6,.9,"huong1"],["phan","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",7.2,1.2,3,2.3,.9,1.7],["phan2","Ph\u1EA3n g\u1ED7","N\u01A1i c\xE1c c\u1EE5 v\xE0 con ch\xE1u ng\u1ED3i ngh\u1EC9, u\u1ED1ng n\u01B0\u1EDBc, b\xE0n vi\u1EC7c h\u1ECD.",-7.2,1.2,3,2.3,.9,1.7],["chong","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",-7.4,.5,12,2.2,.9,1.3],["chong2","Ch\xF5ng tre","Chi\u1EBFc ch\xF5ng quen thu\u1ED9c c\u1EE7a l\xE0ng qu\xEA B\u1EAFc B\u1ED9, \u0111\u1EC3 ng\u1ED3i h\xF3ng m\xE1t.",7.2,.5,12.4,2.2,.9,1.3],["banda","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",-8.2,.6,17.2,2.4,1.2,2.4],["banda2","B\xE0n gh\u1EBF \u0111\xE1","Ch\u1ED7 u\u1ED1ng n\u01B0\u1EDBc, h\xE0n huy\xEAn ngo\xE0i s\xE2n ng\xE0y h\u1ECDp h\u1ECD.",8.4,.6,18.2,2.4,1.2,2.4],["hac","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",1.6,1.7,-.5,.9,2.1,.8],["hac2","H\u1EA1c \u0111\u1EE9ng tr\xEAn l\u01B0ng r\xF9a","R\xF9a b\u1EC1n v\u1EEFng, h\u1EA1c thanh cao: mong d\xF2ng h\u1ECD tr\u01B0\u1EDDng t\u1ED3n.",-1.6,1.7,-.5,.9,2.1,.8],["batbuu","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",8.72,2,1.7,.8,2.8,3.6],["batbuu2","B\xE1t b\u1EEDu, ch\u1EA5p k\xEDch","B\u1ED9 kh\xED gi\u1EDBi v\xE0 b\u1EA3o v\u1EADt b\xE0y hai b\xEAn \u0111\u1EC3 t\u0103ng v\u1EBB uy nghi\xEAm, d\xF9ng khi r\u01B0\u1EDBc.",-8.72,2,1.7,.8,2.8,3.6],["tan","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",2.4,2.3,-2.15,1,2.6,.6],["tan2","T\xE0n, l\u1ECDng","V\u1EADt che trang tr\u1ECDng, t\u1ECF l\xF2ng t\xF4n k\xEDnh v\u1EDBi ti\xEAn t\u1ED5.",-2.4,2.3,-2.15,1,2.6,.6],["congdong","Ban c\xF4ng \u0111\u1ED3ng","Th\u1EDD chung c\xE1c v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u656C\u5982\u5728 (K\xEDnh nh\u01B0 t\u1EA1i): k\xEDnh c\u1EA9n nh\u01B0 ng\u01B0\u1EDDi \u0111ang c\xF2n \u0111\xF3.",0,2.7,-9,3.2,3,1.2],["baivi","H\u1EADu cung: long ngai, b\xE0i v\u1ECB","N\u01A1i t\xF4n nghi\xEAm nh\u1EA5t, \u0111\u1EB7t b\xE0i v\u1ECB ti\xEAn t\u1ED5. Ho\xE0nh phi \u5FB7\u6D41\u5149 (\u0110\u1EE9c l\u01B0u quang): \u0111\u1EE9c c\u1EE7a t\u1ED5 ti\xEAn to\u1EA3 s\xE1ng m\xE3i.",0,3.3,-19.3,2.4,2.6,.8],["giapha","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",3.05,2.7,-19,.9,1.3,.7],["giapha2","H\xF2m gia ph\u1EA3","C\u1EA5t gi\u1EEF gia ph\u1EA3, s\u1EAFc phong v\xE0 gi\u1EA5y t\u1EDD qu\xFD c\u1EE7a d\xF2ng h\u1ECD.",-3.05,2.7,-19,.9,1.3,.7],["luhuong","L\u01B0 h\u01B0\u01A1ng ngo\xE0i s\xE2n","N\xE9n h\u01B0\u01A1ng \u0111\u1EA7u ti\xEAn k\xEDnh tr\u1EDDi \u0111\u1EA5t v\xE0 ti\xEAn t\u1ED5 tr\u01B0\u1EDBc khi v\xE0o nh\xE0 th\u1EDD.",0,1.4,11.2,2.4,2.2,2,"huong0"],["binhphong","B\xECnh phong","Ch\u1EAFn tr\u01B0\u1EDBc s\xE2n theo quan ni\u1EC7m phong thu\u1EF7, gi\u1EEF s\u1EF1 k\xEDn \u0111\xE1o, t\u1EE5 kh\xED l\xE0nh.",0,1.6,16.6,4,2.8,.8],["bia","Bia c\xF4ng \u0111\u1EE9c","Ghi c\xF4ng nh\u1EEFng ng\u01B0\u1EDDi \u0111\xF3ng g\xF3p d\u1EF1ng v\xE0 tu s\u1EEDa nh\xE0 th\u1EDD.",-9.2,1.5,13.5,1.6,2.6,1.6],["lau","L\u1EA7u ho\xE1 v\xE0ng","N\u01A1i ho\xE1 v\xE0ng m\xE3 sau khi l\u1EC5 xong.",9.6,1.5,9.5,1.7,2.8,1.7],["thanlinh","Ban Th\u1EA7n linh","Th\u1EDD th\u1EA7n linh cai qu\u1EA3n \u0111\u1EA5t \u0111ai n\u01A1i d\u1EF1ng nh\xE0 th\u1EDD. Ho\xE0nh phi \u5A01\u9748\u986F\u8D6B (Uy linh hi\u1EC3n h\xE1ch).",-7.2,1.9,.3,1.9,2.4,.9],["thodia","Ban Th\u1ED5 \u0111\u1ECBa","Th\u1EDD Th\u1ED5 c\xF4ng, Th\u1ED5 \u0111\u1ECBa tr\xF4ng coi, gi\u1EEF y\xEAn \u0111\u1EA5t h\u01B0\u01A1ng ho\u1EA3. Ho\xE0nh phi \u798F\u5FB7\u6B63\u795E (Ph\xFAc \u0111\u1EE9c ch\xEDnh th\u1EA7n).",7.2,1.9,.3,1.9,2.4,.9],["anhhung","Ban Anh h\xF9ng d\xE2n t\u1ED9c","T\u01B0\u1EDFng nh\u1EDB \u0110\u1EE9c Th\xE1nh Tr\u1EA7n H\u01B0ng \u0110\u1EA1o v\xE0 c\xE1c b\u1EADc anh h\xF9ng c\xF3 c\xF4ng gi\u1EEF n\u01B0\u1EDBc. Ho\xE0nh phi \u9673\u671D\u986F\u8056 (Tr\u1EA7n tri\u1EC1u hi\u1EC3n th\xE1nh).",-6.2,2.5,-9.15,1.9,2.6,.9],["bacho","Ban th\u1EDD B\xE1c H\u1ED3","Con ch\xE1u t\u01B0\u1EDFng nh\u1EDB c\xF4ng \u01A1n Ch\u1EE7 t\u1ECBch H\u1ED3 Ch\xED Minh.",6.2,2.5,-9.15,1.9,2.6,.9],["chieumuc","Ban t\u1EA3 chi\xEAu","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn tr\xE1i theo l\u1ED1i chi\xEAu m\u1EE5c.",-4.6,2.9,-19,1.8,1.8,.8],["chieumuc2","Ban h\u1EEFu m\u1EE5c","B\xE0i v\u1ECB c\xE1c v\u1ECB ti\xEAn t\u1ED5 \u0111\u1EDDi sau, x\u1EBFp b\xEAn ph\u1EA3i theo l\u1ED1i chi\xEAu m\u1EE5c.",4.6,2.9,-19,1.8,1.8,.8],["cong","C\u1ED5ng nh\xE0 th\u1EDD","\u5B8B\u65CF\u7960\u5802 (T\u1ED1ng t\u1ED9c t\u1EEB \u0111\u01B0\u1EDDng): nh\xE0 th\u1EDD h\u1ECD T\u1ED1ng. Con ch\xE1u b\u01B0\u1EDBc qua c\u1ED5ng l\xE0 v\u1EC1 v\u1EDBi c\u1ED9i ngu\u1ED3n.",0,4.1,29.5,3.2,1.4,1],["ho","H\u1ED3 b\xE1n nguy\u1EC7t","M\u1EB7t n\u01B0\u1EDBc tr\u01B0\u1EDBc nh\xE0 th\u1EDD, theo quan ni\u1EC7m x\u01B0a l\xE0 n\u01A1i t\u1EE5 ph\xFAc. Trong h\u1ED3 c\xF3 sen, s\xFAng v\xE0 \u0111\xE0n c\xE1 koi.",0,.3,36.5,12,.6,6]],Hx={ho:"ho",thanlinh:"thanlinh",thodia:"thodia",anhhung:"anhhung",bacho:"bacho",chieumuc:"chieumuc2",luhuong:"luhuong",chiengtrong:"chieng",trongchuong:"trong",trungduong:"congdong",haucung:"baivi",tdtrong:"huongan"},Wx={trong:"\u0110\xE1nh tr\u1ED1ng",chuong:"Th\u1EC9nh chu\xF4ng",chieng:"\u0110\xE1nh chi\xEAng",khanh:"G\xF5 kh\xE1nh",huong0:"Th\u1EAFp h\u01B0\u01A1ng",huong1:"Th\u1EAFp h\u01B0\u01A1ng"};function Qf({S:i,C:t,R:e,box:n,sun:s,hemi:r,skyMat:o,smokeT:a,sunDir:l}){let c,h=()=>(c=c||new(window.AudioContext||window.webkitAudioContext),c.resume(),c);function d(I,P,U){let N=h(),L=N.currentTime,y=N.createGain();y.gain.value=U,y.connect(N.destination);for(let[R,M,S,z]of P)for(let $ of[0,z||1.3]){let Z=N.createOscillator(),at=N.createGain();Z.frequency.value=I*R+$,at.gain.setValueAtTime(1e-4,L),at.gain.exponentialRampToValueAtTime(M/2,L+.012),at.gain.exponentialRampToValueAtTime(1e-4,L+S),Z.connect(at).connect(y),Z.start(L),Z.stop(L+S)}}function u(I=0){let P=h(),U=P.currentTime+I,N=P.createOscillator(),L=P.createGain();N.frequency.setValueAtTime(125,U),N.frequency.exponentialRampToValueAtTime(52,U+.35),L.gain.setValueAtTime(.9,U),L.gain.exponentialRampToValueAtTime(.001,U+1.1),N.connect(L).connect(P.destination),N.start(U),N.stop(U+1.15);let y=P.createBuffer(1,P.sampleRate*.25,P.sampleRate),R=y.getChannelData(0);for(let $=0;$<R.length;$++)R[$]=(Math.random()*2-1)*Math.pow(1-$/R.length,3);let M=P.createBufferSource(),S=P.createBiquadFilter(),z=P.createGain();S.type="lowpass",S.frequency.value=700,z.gain.value=.5,M.buffer=y,M.connect(S).connect(z).connect(P.destination),M.start(U)}let f={trong(){[0,.55,1,1.3].forEach(u)},chuong(){d(148,[[1,1,8],[2,.5,6],[2.76,.35,4],[5.4,.15,2.2]],.3)},chieng(){d(98,[[1,1,6,.8],[1.48,.55,5,2.1],[2.09,.45,4,3.2],[2.56,.3,3,4],[3.9,.14,1.8,6]],.32)},khanh(){d(392,[[1,1,4],[2.32,.5,2.6],[3.86,.28,1.6],[6.1,.1,.8]],.22)}},p=[],x=new Ue({color:16738848,emissive:16730632,emissiveIntensity:5}),m=new Ue({color:6964514,roughness:.9}),g={huong0:[0,1.82,11.65,1.35],huong1:[0,2,-.28,.85],huong2:[0,2.74,-8.75,.85],huong3:[0,2.86,-18.99,.45]};function b(I){if(p.some(M=>M.k===I))return!1;let[P,U,N,L]=g[I],y=[-.09,0,.09].map(M=>{let S=new Kt;S.position.set(P+M*L,U,N),S.scale.setScalar(L),S.rotation.z=-M*1.2;let z=new se(new Ne(.018,.018,1,8),m),$=new se(new te(.028,12,8),x);return S.add(z,$),i.add(S),{g:S,body:z,tip:$}}),R=Array.from({length:60},()=>{let M=new si(new qn({map:a,transparent:!0,depthWrite:!1,opacity:0}));return i.add(M),M});return p.push({k:I,t:0,sticks:y,puffs:R,top:new Y(P,U,N),s:L}),d(174,[[1,1,6],[2,.45,4],[2.76,.3,3]],.25),!0}let E=new Fn({visible:!1}),C=$f.map(I=>{let P=new se(new Qe(I[6],I[7],I[8]),E);return P.position.set(I[3],I[4],I[5]),P.updateMatrixWorld(),P.userData.it=I,P}),T=document.getElementById("card"),w=document.getElementById("ct"),_=document.getElementById("cp"),A=document.getElementById("ca"),H=null;function V(I){if(H=I,!I){T.hidden=!0;return}w.textContent=I[1],_.textContent=I[2],A.hidden=!I[9],I[9]&&(A.textContent=Wx[I[9]]),T.hidden=!1}let Q=[];function nt(I){let P=new se(new me(.45,.012,8,48),new Fn({color:16767370,transparent:!0}));P.position.set(I[3],I[4],I[5]+I[8]/2),i.add(P),Q.push({m:P,t:0})}function K(){if(!H||!H[9])return;let I=H[9];try{f[I]?(f[I](),nt(H)):b(I)||(_.textContent="H\u01B0\u01A1ng \u0111ang ch\xE1y, xin \u0111\u1EE3i t\xE0n r\u1ED3i th\u1EAFp ti\u1EBFp.")}catch{}}A.onclick=K,document.getElementById("cx").onclick=()=>V(null);let tt=new wo,ot=null;n.addEventListener("pointerdown",I=>ot=[I.clientX,I.clientY]),n.addEventListener("pointerup",I=>{if(!ot||Math.hypot(I.clientX-ot[0],I.clientY-ot[1])>8)return;let P=n.getBoundingClientRect();tt.setFromCamera(new _t((I.clientX-P.left)/P.width*2-1,-((I.clientY-P.top)/P.height)*2+1),t);let U=tt.intersectObjects(C,!1).find(L=>L.distance<45);if(!U){V(null);return}let N=U.object.userData.it;V(N),f[N[9]]&&K()});let st=new Kt;st.visible=!1,i.add(st);let rt=[],ht=(I,P=0)=>new Ue({color:I,roughness:.6,side:ve,emissive:I,emissiveIntensity:P}),X=ht(8001296),q=ht(14263872,.15),B=[12588046,2062906,15909402,1919644,15789280];function k(I,P,U){let N=new Kt;N.position.set(I,0,P),st.add(N);let L=new se(new Ne(.035,.05,4.2,8),X);L.position.y=2.1,N.add(L);let y=new Ce(1.1,1.1,14,14);y.translate(.6,0,0);let R=new Kt;R.position.y=3.45,N.add(R);let M=[1.16,.86,.6,.38,.18].map((z,$)=>{let Z=y.clone(),at=new se(Z,ht(B[(U+$)%5]));return Z.translate(-.6,0,0),Z.scale(z,z,1),Z.translate(.64,0,0),at.userData.base=Z.attributes.position.array.slice(),at.userData.off=$*.004,at.castShadow=$===0,R.add(at),at}),S=new se(new We(.07,.3,8),q);S.position.y=4.35,N.add(S),rt.push({layers:M,ph:U*1.7,side:I<0?1:-1})}[-1,1].forEach(I=>[8.8,11.4,14.6,17.6,21.6,25.6].forEach((P,U)=>k(I*5.9,P,U+(I>0?2:0)))),[-1,1].forEach((I,P)=>k(I*7.2,30.3,P*3));let J=ht(13637644,.9);for(let I of[9.6,15.2,22.6])for(let P=0;P<=16;P++){let U=-12+P*1.5,N=5-.6*Math.sin(P/16*Math.PI),L=new se(new te(.17,16,12),J);L.scale.y=.85,L.position.set(U,N-.18,I),st.add(L);for(let y of[-1,1]){let R=new se(new Ne(.07,.07,.04,10),q);R.position.set(U,N-.18+y*.15,I),st.add(R)}if(P<16){let y=U+1.5,R=5-.6*Math.sin((P+1)/16*Math.PI),M=new se(new Ne(.008,.008,Math.hypot(1.5,R-N),4),X);M.position.set((U+y)/2,(N+R)/2,I),M.rotation.z=Math.PI/2+Math.atan2(R-N,1.5),st.add(M)}}let O=new Kt;O.visible=!1,i.add(O);for(let[I,P,U,N,L]of Ot?[[0,4.2,31.2,14,9],[0,3,12,16,20]]:[[-5,1.5,9,6,8],[5,1.5,9,6,8],[-5,1.5,14.2,6,8],[5,1.5,14.2,6,8],[0,4.2,31.2,14,9],[0,2.3,11.2,8,9],[-5,1.5,22,6,9],[5,1.5,22,6,9]]){let y=new Ui(16752704,N,L,1.7);y.position.set(I,P,U),O.add(y)}let G={sun:s.color.getHex(),si:s.intensity,hi:r.intensity,hc:r.color.getHex(),env:i.environmentIntensity,exp:e.toneMappingExposure,fog:i.fog.color.getHex()};function v(I){let P=I==="dem";o.uniforms.night.value=P?1:0,s.color.setHex(P?9349344:G.sun),s.intensity=P?.55:G.si,r.color.setHex(P?3820152:G.hc),r.intensity=P?.35:G.hi,i.environmentIntensity=P?.16:G.env,e.toneMappingExposure=P?1.1:G.exp,i.fog.color.setHex(P?725284:G.fog),O.visible=P,st.visible=I==="gio"}return{mode:v,thap:b,stop(I){let P=Hx[I];V(P?$f.find(U=>U[0]===P):null)},tick(I,P){for(let U=Q.length-1;U>=0;U--){let N=Q[U];N.t+=I,N.m.scale.setScalar(1+N.t*2.2),N.m.material.opacity=Math.max(0,1-N.t),N.m.quaternion.copy(t.quaternion),N.t>1&&(i.remove(N.m),Q.splice(U,1))}for(let U=p.length-1;U>=0;U--){let N=p[U];N.t+=I;let L=Math.min(1,N.t/1.5),y=Math.min(1,Math.max(0,(N.t-1.5)/18)),R=.75*(1-.9*y);for(let M of N.sticks)M.g.position.y=N.top.y+(1-L)*.4,M.body.scale.y=R,M.body.position.y=R/2,M.tip.position.y=R,M.tip.visible=y<1;N.puffs.forEach((M,S)=>{let z=(P*.8+S*.067)%4,$=z/4;M.position.set(N.top.x+Math.sin(z*2+S)*.12*$+$*$*.3,N.top.y+R*N.s+z*.45,N.top.z+Math.cos(z*1.7+S)*.1*$);let Z=.07+$*.6;M.scale.set(Z,Z*1.6,1),M.material.opacity=L>=1&&y<1?Math.min(1,$*8)*(1-$)*.4:0}),N.t>23&&(N.sticks.forEach(M=>i.remove(M.g)),N.puffs.forEach(M=>i.remove(M)),p.splice(U,1))}if(st.visible)for(let U of rt)for(let N of U.layers){let L=N.geometry.attributes.position,y=N.userData.base;for(let R=0;R<L.count;R++){let M=y[R*3];L.setZ(R,Math.sin(M*5-P*4+U.ph)*.13*M+N.userData.off),L.setX(R,M*U.side)}L.needsUpdate=!0,N.geometry.computeVertexNormals()}}}}var Yo=.26,eu=1.65,nu=(i,t,e)=>Math.max(t,Math.min(e,i));function _c(i,t){let e=Math.abs(i),n=(s,r,o)=>e<=s||Math.abs(e-r)<=o;return e<=9.9&&t>=-3.1&&t<=6.5?.67:e<=8.5&&t>=-11.6&&t<=-4.7?1.22:e<=7.1&&t>=-20.7&&t<=-13.3?1.77:t>6.5&&t<8.1?n(1.5,3.68,1.1)?.67*(8.1-t)/1.6:0:e<=6.2&&t>-4.7&&t<-3.1?n(1.3,3.5,1)?.67+.55*nu((-3.3-t)/1.4,0,1):.67:e<=6.2&&t>-13.3&&t<-11.6?n(1.3,3.5,1)?1.22+.55*nu((-11.7-t)/1.6,0,1):1.22:0}var jf=[],td=[],Zo=(i,t,e,n)=>jf.push([i,t,e,n]),Sn=(i,t,e,n)=>Zo(i-e/2,i+e/2,t-n/2,t+n/2),ge=(i,t,e)=>td.push([i,t,e]);for(let i of[{z:1.6,hw:9.2,hd:4.2,bays:5,mo:[1,2,3]},{z:-8.2,hw:7.8,hd:2.8,bays:5,mo:[1,2,3]},{z:-17,hw:6.4,hd:3,bays:3,mo:[0,1,2],kin:!0}]){let t=i.hw*2/i.bays,e=i.z+i.hd-1.1;for(let n=0;n<=i.bays;n++)for(let s of[i.z+i.hd,e,i.z-i.hd,...i.hd>3?[i.z-.2]:[]])ge(-i.hw+n*t,s,.22);for(let n=0;n<i.bays;n++)i.mo.includes(n)||Zo(-i.hw+n*t,-i.hw+(n+1)*t,e-.08,e+.08);for(let n of[-1,1])Sn(n*(i.hw+.48),i.z,.34,i.hd*2+.5);i.kin&&Zo(-i.hw-.6,i.hw+.6,i.z-i.hd-.65,i.z-i.hd-.3)}Zo(-13,-1.75,29.2,29.8);Zo(1.75,13,29.2,29.8);ge(-2.25,29.5,.6);ge(2.25,29.5,.6);for(let i of[-1,1])ge(i*5,20.4,.35),ge(i*5,25.4,.35),ge(i*11,22.8,.25),ge(i*11.5,27,.25);if(qo)for(let i of[-1,1])ge(i*2.7,9.1,.42),ge(i*5.6,9.3,.38),ge(i*2.7,4.6,.36),ge(i*3.4,27.6,.46),ge(i*5,27.8,.4);ge(0,11.2,1.3);Sn(0,16.6,4.4,.9);ge(-9.2,13.5,1);ge(9.6,9.5,1);ge(-10,10,.35);ge(8.6,15,.35);for(let i of[-1,1]){ge(i*5,9,.35),ge(i*5,14.2,.35);for(let t of[5.6,7.4,9.2])ge(i*t,7.6,.42);ge(i*11.3,7,.25),ge(i*10.6,12,.25),ge(i*11.6,17.5,.25)}ge(-8.2,17.2,1.35);ge(8.4,18.2,1.35);Sn(-7.4,12,2.2,1.2);Sn(7.2,12.4,2.2,1.2);Sn(0,-.6,2.8,.9);Sn(0,.62,2.35,.75);Sn(0,-7.55,2.35,.75);for(let i of[-1,1])ge(i*1.85,-.5,.4),ge(i*2.15,-2.15,.2),ge(i*2.65,-2.15,.2),ge(i*6.7,-1.45,.75),ge(i*4.95,-1.8,.65),Sn(i*8.72,1.7,.4,3.6),Sn(i*7.2,3,2.3,1.7),Sn(i*7.2,.15,2,1.1),Sn(i*6.2,-9.25,2,1.1),ge(i*5.06,-9.03,.2),ge(i*7.34,-9.03,.2),ge(i*6.06,.42,.2),ge(i*8.34,.42,.2),ge(i*1.28,-18.55,.2),ge(i*5.7,-18.8,.2),Sn(i*1.85,-18.8,.7,.55),Sn(i*4.6,-19.05,1.8,.9),ge(i*1.85,-8.8,.45),Sn(i*3.05,-19,.95,.65);Sn(0,-9.05,3.6,1.35);Sn(0,-19.05,2.3,1.5);function Xx(i,t){if(i<-12.6||i>12.6||t<-23||t>32.2)return!0;for(let[e,n,s,r]of jf)if(i>e-Yo&&i<n+Yo&&t>s-Yo&&t<r+Yo)return!0;for(let[e,n,s]of td)if((i-e)**2+(t-n)**2<(s+Yo)**2)return!0;return!1}function qx(i,t,e){let n=Math.ceil(Math.hypot(t,e)/.08)||1;for(let s=0;s<n;s++)for(let[r,o]of[[t/n,0],[0,e/n]]){let a=i.x+r,l=i.z+o;!Xx(a,l)&&Math.abs(_c(a,l)-_c(i.x,i.z))<=.2&&(i.x=a,i.z=l)}}var Yx={thanlinh:[-5.4,2],thodia:[5.4,2],anhhung:[-4.4,-7.5],thanhtuong:[-4.4,-7.5],le_tien:[0,2.4],le_trung:[0,-6.2],le_hau:[0,-16.6],bacho:[4.4,-7.5],chieumuc:[3,-15.6],maigo:[0,2.8],luhuong:[0,14.2],san:[0,14.2],tienduong:[3.68,9.5],tdtrong:[0,2.6],chiengtrong:[3.4,.6],trongchuong:[-3.4,.6],phan:[4.4,3.6],banda:[-5.6,17],trungduong:[0,-6.2],haucung:[0,-15.4]};function ed({C:i,box:t}){let e=document.getElementById("joy"),n=e.firstElementChild,s={x:0,z:31.6},r=!1,o=0,a=0,l=eu,c=0,h=0,d=null,u=null,f=0,p=0,x={};addEventListener("keydown",E=>{r&&/^(Arrow|Key[WASD])/.test(E.code)&&(x[E.code]=1,E.preventDefault())}),addEventListener("keyup",E=>x[E.code]=0),addEventListener("blur",()=>{for(let E in x)x[E]=0});function m(E){let C=e.getBoundingClientRect(),T=C.width/2,w=(E.clientX-C.left-T)/T,_=(E.clientY-C.top-T)/T,A=Math.hypot(w,_);A>1&&(w/=A,_/=A),c=w,h=_,n.style.transform="translate("+w*T*.6+"px,"+_*T*.6+"px)"}let g=()=>{d=null,c=h=0,n.style.transform=""};e.addEventListener("pointerdown",E=>{d=E.pointerId,e.setPointerCapture(d),m(E)}),e.addEventListener("pointermove",E=>{E.pointerId===d&&m(E)}),e.addEventListener("pointerup",g),e.addEventListener("pointercancel",g),t.addEventListener("pointerdown",E=>{r&&u===null&&(u=E.pointerId,f=E.clientX,p=E.clientY)}),t.addEventListener("pointermove",E=>{!r||E.pointerId!==u||(o+=(E.clientX-f)*.006,a=nu(a+(E.clientY-p)*.004,-.7,.9),f=E.clientX,p=E.clientY)});let b=E=>{E.pointerId===u&&(u=null)};return t.addEventListener("pointerup",b),t.addEventListener("pointercancel",b),{get on(){return r},pos:s,set(E,C){r=E,e.hidden=!E,document.body.classList.toggle("walk",E),g(),u=null;for(let T in x)x[T]=0;if(E){let T=Yx[C]||[0,31.6];s.x=T[0],s.z=T[1],o=a=0,l=_c(s.x,s.z)+eu}i.fov=E?i.aspect<1?70:55:i.aspect<1?58:42,i.updateProjectionMatrix()},tick(E){let C=-h+(x.KeyW||x.ArrowUp?1:0)-(x.KeyS||x.ArrowDown?1:0),T=c+(x.KeyD?1:0)-(x.KeyA?1:0);o+=((x.ArrowLeft?1:0)-(x.ArrowRight?1:0))*E*1.8;let w=-Math.sin(o),_=-Math.cos(o),A=2.8*E;(C||T)&&qx(s,(w*C-_*T)*A,(_*C+w*T)*A),l+=(_c(s.x,s.z)+eu-l)*Math.min(1,E*10),i.position.set(s.x,l,s.z),i.lookAt(s.x+w*Math.cos(a),l+Math.sin(a),s.z+_*Math.cos(a))}}}function nd({S:i,inst:t,V3:e,Z:n,Rr:s}){let o=new se(new In(s,48,Math.PI,Math.PI),new Ue({color:1058335,roughness:1}));o.rotation.x=-Math.PI/2,o.position.set(0,.03,n),i.add(o);let a=new se(new In(s,48,Math.PI,Math.PI),new Ue({color:4158054,roughness:.04,metalness:.55,transparent:!0,opacity:.34,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,.24,n),a.renderOrder=2,i.add(a);let l=(U,N,L)=>{let y=document.createElement("canvas");y.width=U,y.height=N,L(y.getContext("2d"),U,N);let R=new hn(y);return R.colorSpace=Be,R},c=l(256,256,U=>{let N=U.createRadialGradient(128,128,4,128,128,128);N.addColorStop(0,"#a9c46a"),N.addColorStop(.2,"#5d8a35"),N.addColorStop(.85,"#35601f"),N.addColorStop(1,"#6e8a34"),U.fillStyle=N,U.fillRect(0,0,256,256),U.strokeStyle="rgba(205,225,140,.5)";for(let L=0;L<19;L++){let y=L*.331;U.lineWidth=2,U.beginPath(),U.moveTo(128,128),U.quadraticCurveTo(128+Math.cos(y+.08)*70,128+Math.sin(y+.08)*70,128+Math.cos(y)*122,128+Math.sin(y)*122),U.stroke()}}),h=l(64,128,U=>{let N=U.createLinearGradient(0,128,0,0);N.addColorStop(0,"#fff7e8"),N.addColorStop(.5,"#fbe3ea"),N.addColorStop(1,"#e4558a"),U.fillStyle=N,U.fillRect(0,0,64,128),U.strokeStyle="rgba(190,50,100,.28)";for(let L=8;L<64;L+=8)U.beginPath(),U.moveTo(32,128),U.quadraticCurveTo(L,70,32+(L-32)*.3,0),U.stroke()}),d=new ur(.02,.5,40,6),u=d.attributes.position;for(let U=0;U<u.count;U++){let N=u.getX(U),L=u.getY(U),y=Math.hypot(N,L)/.5,R=Math.atan2(L,N);u.setXYZ(U,N,y*y*.13+Math.sin(R*7)*.025*y*y*y,L)}d.computeVertexNormals();let f=new In(.34,30,.22,Math.PI*2-.44).rotateX(-Math.PI/2),p=(U,N,L)=>{let y=new Ce(1,U,6,8).translate(0,U/2,0),R=y.attributes.position;for(let M=0;M<R.count;M++){let S=R.getY(M)/U,z=R.getX(M)*2,$=N*Math.pow(Math.sin(Math.PI*Math.min(.96,.12+S*.86)),.8)*(1-Math.pow(S,6));R.setXYZ(M,z*$*.5,R.getY(M),z*z*$*.38-L*S*S*U)}return y.computeVertexNormals(),y},x=U=>new Ue(Object.assign({side:ve,roughness:.55},U)),m=[],g=[],b=[],E=[],C=[],T=[],w=[],_=[],A=new Ve,H=new Un,V=[[-5.6,1.8],[-4.2,4.3],[-2.9,5.9],[5.5,2],[4.4,4.1],[2.8,6]],Q=(U,N)=>Math.hypot(U,N-n)<s-.6&&N>n+.5;for(let[U,N]of V){for(let L=0;L<11;L++){let y=U+(Tt()-.5)*2.1,R=n+N+(Tt()-.5)*1.7;if(!Q(y,R))continue;let M=.3+Tt()*.65,S=.6+Tt()*.55;g.push({p:e(y,.24+M/2-.05,R),s:[1,M+.1,1]}),m.push({p:e(y,.24+M,R),r:[(Tt()-.5)*.3,Tt()*6,(Tt()-.5)*.3],s:[S,S,S]})}for(let L=0;L<3;L++){let y=U+(Tt()-.5)*1.7,R=n+N+(Tt()-.5)*1.4;if(!Q(y,R))continue;let M=.75+Tt()*.45,S=e(y,.24+M,R);if(g.push({p:e(y,.24+M/2,R),s:[1,M,1]}),L===2){for(let z=0;z<6;z++)H.set(.16,z*1.047,0,"YXZ"),_.push({p:S,q:A.setFromEuler(H).clone(),s:[.8,.85,.8]});continue}for(let[z,$,Z]of[[9,1.15,1.05],[8,.72,.98],[7,.34,.8]])for(let at=0;at<z;at++)H.set($+(Tt()-.5)*.12,at/z*6.283+$,0,"YXZ"),E.push({p:S,q:A.setFromEuler(H).clone(),s:[Z,Z,Z]});T.push({p:e(y,.24+M+.05,R)});for(let z=0;z<14;z++){let $=z*.449;w.push({p:e(y+Math.cos($)*.075,.24+M+.08,R+Math.sin($)*.075),r:[Math.sin($)*.4,0,-Math.cos($)*.4]})}}}for(let U=0;U<56;U++){let N=.12+Tt()*2.9,L=2+Tt()*(s-2.8),y=Math.cos(N)*L,R=n+Math.sin(N)*L;if(!Q(y,R)||Math.abs(y)<2.2&&Tt()<.75)continue;let M=.5+Tt()*.6;if(b.push({p:e(y,.24+.006+Tt()*.006,R),r:[0,Tt()*6,0],s:[M,1,M],c:[5077548,6721335,3958824,8026672][Tt()*4|0]}),U%4===0){let S=[16777215,11897568,16110396,15759528][U/4%4|0];for(let[z,$,Z]of[[11,1.2,1],[9,.75,.85],[6,.35,.65]])for(let at=0;at<z;at++)H.set($,at/z*6.283+$,0,"YXZ"),C.push({p:e(y,.24+.05,R),q:A.setFromEuler(H).clone(),s:[Z,Z,Z],c:S});w.push({p:e(y,.24+.1,R),s:[2.2,1.6,2.2]})}}t(d,x({map:c}),m,!1),t(new Ne(.016,.022,1,6),x({color:6257973}),g,!1),t(p(.3,.17,.2),x({map:h,emissive:2757144}),E,!1),t(p(.27,.15,.3),x({map:h,emissive:2757144}),_,!1),t(new Ne(.07,.035,.09,14),x({color:13221182}),T,!1),t(new te(.014,6,5),x({color:16761894,emissive:6964736}),w,!1),t(f,x({roughness:.4}),b,!1),t(p(.19,.075,.12),x({emissive:2236962}),C,!1);let nt=U=>N=>{let L=1;for(;L<U.length-1&&N>U[L][0];)L++;let[y,R]=[U[L-1],U[L]];return y[1]+(R[1]-y[1])*Math.min(1,Math.max(0,(N-y[0])/(R[0]-y[0])))},K=nt([[0,.2],[.03,.3],[.08,.52],[.14,.76],[.2,.92],[.28,1],[.36,.99],[.5,.9],[.65,.72],[.8,.46],[.92,.25],[1,.17]]),tt=nt([[0,.2],[.03,.3],[.08,.52],[.15,.78],[.22,.93],[.3,1],[.4,.98],[.55,.86],[.72,.62],[.88,.43],[1,.37]]),ot=U=>{let N=1-Math.min(U/.03,1);return Math.sqrt(1-N*N)},st=U=>.228*K(U)*ot(U),rt=U=>.2*tt(U)*ot(U),ht=(U,N,L)=>{let y=[],R=[],M=[];for(let z=0;z<=U;z++)for(let $=0;$<=N;$++){let Z=L(z/U,$/N);y.push(Z[0],Z[1],Z[2]),R.push(Z[3]||0,Z[4]||0)}for(let z=0;z<U;z++)for(let $=0;$<N;$++){let Z=z*(N+1)+$,at=Z+N+1;M.push(Z,at,Z+1,at,at+1,Z+1)}let S=new xe;return S.setAttribute("position",new qt(y,3)),S.setAttribute("uv",new qt(R,2)),S.setIndex(M),S.computeVertexNormals(),S},X={kohaku:["#f1ece1",16249062],tancho:["#f3efe7",16249580],sanke:["#f0eae0",16117219],showa:["#161514",10065036],ogon:["#d2a045",15121775],platinum:["#d9dcdc",15462128],benigoi:["#c9481b",15109212]},q=U=>l(512,256,N=>{let L=(S,z)=>S+Tt()*(z-S),y="#c2331a",R="#151312",M=(S,z,$,Z,at,ft=9)=>{N.fillStyle=S;for(let yt=0;yt<ft;yt++)N.beginPath(),N.ellipse(z+L(-Z,Z)*.6,$+L(-at,at)*.6,L(Z*.35,Z*.7),L(at*.35,at*.7),L(0,3.14),0,7),N.fill()};if(N.fillStyle=X[U][0],N.fillRect(0,0,512,256),U==="kohaku")for(let S of[70,190,310,420])M(y,S+L(-25,25),128+L(-18,18),L(52,76),L(56,84),12);if(U==="tancho"&&(N.fillStyle=y,N.beginPath(),N.ellipse(58,128,24,30,0,0,7),N.fill()),U==="sanke"){for(let S of[80,230,380])M(y,S+L(-30,30),128+L(-15,15),L(36,55),L(40,62));for(let S=0;S<7;S++)M(R,L(130,480),128+L(-58,58),L(8,16),L(8,18),4)}if(U==="showa"){for(let S of[60,200,330,450])M("#efe9de",S+L(-25,25),128+L(-45,45),L(26,44),L(26,48),6);for(let S of[110,260,400])M(y,S+L(-25,25),128+L(-30,30),L(28,46),L(30,50),7)}N.strokeStyle="rgba(0,0,0,.14)",N.lineWidth=1.1;for(let S=0,z=4;z<256;z+=8,S++)for(let $=104+S%2*5.5;$<518;$+=11)N.beginPath(),N.arc($-3,z,6.2,-1.25,1.25),N.stroke();N.fillStyle="#0a0808";for(let S of[95,161])N.beginPath(),N.arc(52,S,6,0,7),N.fill()}),B=[],k=[],J=["kohaku","tancho","ogon","showa","sanke","kohaku","benigoi","platinum","sanke","ogon","showa","kohaku"].slice(0,Ot?9:12),O={};J.forEach((U,N)=>{O[U]=O[U]||q(U);let L=new Kt,y=.34+Tt()*.2,R=ht(Ot?22:34,14,(at,ft)=>{let yt=Math.pow(at,1.3),vt=(ft-.5)*6.2832,kt=Math.cos(vt)*rt(yt);return kt<0&&(kt*=.82),[1-2*yt,kt,Math.sin(vt)*st(yt),yt,ft]}),M=new Ue({color:X[U][1],roughness:.4,side:ve,transparent:!0,opacity:.7}),S=ht(8,6,(at,ft)=>{let yt=ft*2-1;return[-.98-.66*at*(.7+.3*Math.pow(Math.abs(yt),1.4)),yt*(.07+.3*Math.pow(at,.75))*.25,yt*(.04+.34*at)]}),z=[-1,1].map(at=>ht(8,3,(ft,yt)=>{let vt=-.3+ft*1.2,kt=.5*(.6+.4*Math.cos(ft*Math.PI/2));return[.42-Math.sin(vt)*kt*yt,-.05-.05*yt,at*(.18+Math.cos(vt)*kt*yt)]})),$=ht(10,1,(at,ft)=>{let yt=.3-.74*at;return[yt,rt((1-yt)/2)+.13*Math.sin(Math.PI*Math.pow(at,.55))*ft,0]}),Z=[[R,new Ue({map:O[U],roughness:.32,metalness:U==="ogon"||U==="platinum"?.35:0,emissive:16777215,emissiveMap:O[U],emissiveIntensity:.22})],[S,M],[z[0],M],[z[1],M],[$,M]];for(let[at,ft]of Z){let yt=new se(at,ft);yt.userData.goc=at.attributes.position.array.slice(),yt.frustumCulled=!1,L.add(yt),k.push(yt)}L.scale.setScalar(y),i.add(L),B.push({g:L,x:-3+Tt()*6,z:n+1.2+Tt()*3.6,a:Tt()*6.28,v:.25+Tt()*.35,f:.5+Tt(),p:Tt()*6,y:.11+Tt()*.05})});let G=Array.from({length:10},()=>{let U=new se(new ur(.93,1,40).rotateX(-Math.PI/2),new Fn({color:14677228,transparent:!0,opacity:0,depthWrite:!1}));return U.renderOrder=3,i.add(U),k.push(U),{o:U,t:9}});k.push(o,a);let v=1,I=0;function P(U,N){for(let L of B){let y=Math.sin(N*.23*L.f+L.p)*.6+Math.sin(N*.6*L.f+L.p*2)*.3,R=L.x+Math.cos(L.a)*.9,M=L.z-Math.sin(L.a)*.9;if(Math.hypot(R,M-n)>s-.7||M<n+.7){let S=Math.atan2(-(n+3-L.z),-L.x);y=Math.atan2(Math.sin(S-L.a),Math.cos(S-L.a))*2}L.a+=y*U,L.x+=Math.cos(L.a)*L.v*U,L.z-=Math.sin(L.a)*L.v*U,L.p+=U*(2.5+L.v*6),L.g.position.set(L.x,L.y,L.z),L.g.rotation.y=L.a;for(let S of L.g.children){let z=S.geometry.attributes.position,$=S.userData.goc;for(let Z=0;Z<z.count;Z++){let at=$[Z*3],ft=Math.max(0,(1-at)/2);z.array[Z*3+2]=$[Z*3+2]+Math.sin(L.p-ft*3.4)*(.02+.15*ft*ft)}z.needsUpdate=!0}}if(v-=U,v<0){v=.7+Tt()*1.6;let L=B[Tt()*B.length|0],y=G[I++%G.length];y.t=0,y.o.position.set(L.x+Math.cos(L.a)*.4,.24+.012,L.z-Math.sin(L.a)*.4)}for(let L of G){L.t+=U;let y=L.t/2.2;L.o.scale.setScalar(.08+y*.75),L.o.material.opacity=y<1?.5*(1-y):0}}return P(0,0),{tick:P,meshes:k}}function id({S:i,mesh:t,bx:e,lathe:n,tube:s,inst:r,wood:o,stone:a,gold:l,lacq:c,relief:h,vine:d,lotus:u,gv:f}){let p=o.clone();p.color.setHex(13212288),p.emissive.setHex(1837828),p.clearcoat=.15,p.roughness=.6;let x=(w,_,A)=>new Y(w,_,A),m=w=>(w.castShadow=!1,w),g=n([[0,0],[.27,0],[.31,.05],[.3,.11],[.23,.17],[.215,.21],[0,.21]],32);function b(w,_,A,H){e(.66,.07,.66,a,w,_+.01,A),t(g,a,w,_+.03,A),t(n([[0,0],[.18,0],[.215,H*.14],[.232,H*.34],[.222,H*.55],[.19,H*.82],[.165,H-.04],[0,H-.04]],32),p,w,_+.23,A),e(.36,.09,.36,p,w,_+H+.21,A),e(.48,.11,.48,p,w,_+H+.3,A);for(let V of[-1,1])m(s([[w,_+H-.12,A+V*.14],[w,_+H-.02,A+V*.42],[w,_+H+.16,A+V*.6],[w,_+H+.06,A+V*.72],[w,_+H-.02,A+V*.62]],.085,.028,p,i,20,8))}let E;function C(){return E||(E=h(1.5,.42,(w,_,A)=>{w.strokeStyle=f(220),w.lineWidth=9,w.strokeRect(5,5,_-10,A-10),u(w,_/2,A/2,A*.34);for(let H of[-1,1])d(w,_/2+H*A*.5,A/2,_/2+H*_*.45,A/2,A*.22,4)},{depth:.04})),E.clone()}function T({z:w,fl:_,hw:A,hd:H,H:V,roofH:Q,bays:nt}){let K=_+V+.45,tt=H+1.35,ot=A-.3,st=A+1.35,rt=A*2/nt,ht=v=>K+Q*Math.pow(Math.max(0,1-v/tt),1.45),X=v=>tt*(1-Math.pow(Math.max(0,Math.min(1,(v-K)/Q)),1/1.45)),q=v=>ot+(st-ot)*(v/tt);for(let v of[0,.15,.3,.45,.6,.76,.92])for(let I of v?[-1,1]:[1]){let P=v*tt,U=q(P)*2-.5,N=v?.07:.12,L=m(t(new Ne(N,N,U,Ot?8:16),p,0,ht(P)-(v?.21:.3),w+I*P));L.rotation.z=Math.PI/2}e(A*1.2,.05,.05,c,0,ht(0)-.47,w+.1),e(A*1.2,.02,.07,l,0,ht(0)-.5,w+.1);let B=[],k=10,J=Ot?.56:.36,O=new Ve,G=x(1,0,0);for(let v of[-1,1])for(let I=-st+.3;I<=st-.3;I+=J)for(let P=0;P<k;P++){let U=P/k*(tt-.15),N=(P+1)/k*(tt-.15);if(Math.abs(I)>q(U)-.12)continue;let L=x(I,ht(U)-.11,w+v*U),y=x(I,ht(N)-.11,w+v*N),R=y.clone().sub(L),M=R.length();R.normalize(),O.setFromAxisAngle(G,Math.atan2(-R.y,R.z)),B.push({p:L.add(y).multiplyScalar(.5),q:O.clone(),s:[1,1,M+.02]})}r(new Qe(.085,.05,1),p,B,!1);for(let v=0;v<=nt;v++){let I=Math.max(-A+.12,Math.min(A-.12,-A+v*rt)),P=[],U=ht(0)-.55;for(let N=_+V+.55;N<U-.2&&P.length<4;N+=.43){let L=Math.min(H-.05,X(N+.42)-.05);if(L<.35)break;P.push([N,L])}if(P.forEach(([N,L],y)=>{m(s([[I,N-.03,w-L-.12],[I,N+.04,w-L*.5],[I,N+.07,w],[I,N+.04,w+L*.5],[I,N-.03,w+L+.12]],y?.08:.11,y?.08:.11,p,i,24,Ot?10:14));let R=P[y+1],M=R?R[1]-.12:0;for(let S of R?[-1,1]:[0]){let z=(R?R[0]:U)-N;e(.16,z-.1,.18,p,I,N+z/2+.03,w+S*M),e(.23,.07,.27,p,I,N+z-.13,w+S*M)}}),P.length>1){let[N,L]=P[0],y=Math.min(1.5,(P[1][1]-.4)*2);if(y>.6)for(let R of[-1,1]){let M=C();M.position.set(I+R*.06,N+.25,w),M.rotation.y=R*Math.PI/2,M.scale.x=y/1.5,M.castShadow=!1,i.add(M)}}for(let N of[-1,1]){let L=[];for(let y=0;y<=6;y++){let R=.12+y/6*(tt-.4);L.push([I,ht(R)-.4+Math.sin(y/6*Math.PI)*.04,w+N*R])}m(s(L,.085,.06,p,i,28,Ot?8:12))}}for(let v of[-1,1]){let I=H-1.1;e(A*2,.2,.14,p,0,_+V+.05,w+v*I),e(A*2,.025,.15,l,0,_+V-.06,w+v*I)}}return{column:b,khung:T,lim:p}}function sd({mesh:i,rnd:t,mat:e,bodyMat:n}){let s=u=>new Y(...u);function r(u,f,p,x,m=32,g=12){Ot&&(m=Math.ceil(m*.6),g=Math.max(5,Math.ceil(g*.6)));let b=new De(u.map(s)),E=new Xe(b,m,1,g),C=E.attributes.position,T=new Y,w=new Y;for(let _=0;_<=m;_++){b.getPointAt(_/m,w);let A=f(_/m);for(let H=0;H<=g;H++){let V=_*(g+1)+H;T.fromBufferAttribute(C,V).sub(w).multiplyScalar(A).add(w),C.setXYZ(V,T.x,T.y,T.z)}}return E.computeVertexNormals(),i(E,p,0,0,0,x),b}let o=(u,f,p,x)=>r(u,m=>f*Math.pow(1-m,.8)+.004,p,x,20,7),a=(u,f,p,x,m,g,b)=>{let E=i(new te(u,Ot?12:24,Ot?9:18),f,p,x,m,g);return b&&E.scale.set(...b),E},l=new En;l.moveTo(-.5,0),l.quadraticCurveTo(-.35,.55,-.85,1.25),l.quadraticCurveTo(-.05,.95,.08,.6),l.quadraticCurveTo(.3,.75,.22,.95),l.quadraticCurveTo(.65,.55,.5,0),l.closePath();let c=new ri(l,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:Ot?3:6});c.translate(0,0,-.08);function h(u){a(.21,e,0,.04,0,u,[1.15,.95,.95]),r([[.05,.07,0],[.28,.07,0],[.46,.04,0],[.56,.1,0]],f=>.155-f*.07,e,u),a(.085,e,.55,.12,0,u,[1,.9,1.25]);for(let f of[-1,1])a(.038,e,.6,.15,f*.065,u),o([[.58,.15,f*.07],[.62,.24,f*.1],[.54,.27,f*.1],[.53,.21,f*.09]],.03,e,u);r([[0,-.06,0],[.2,-.17,0],[.38,-.23,0],[.5,-.2,0]],f=>.11-f*.065,e,u),o([[.18,-.13,0],[.32,-.15,0],[.42,-.11,0],[.47,-.14,0]],.04,e,u);for(let f of[-1,1]){o([[.44,0,f*.08],[.47,-.07,f*.095],[.45,-.13,f*.09]],.026,e,u),o([[.4,-.2,f*.05],[.44,-.14,f*.065],[.43,-.09,f*.062]],.018,e,u),o([[.1,0,f*.15],[.3,-.015,f*.14],[.48,-.01,f*.09],[.55,.04,f*.06]],.028,e,u),a(.052,e,.15,.135,f*.15,u);let p=i(new me(.058,.016,6,20),e,.165,.135,f*.178,u);p.rotation.y=f*.3,a(.02,e,.17,.135,f*.198,u),o([[.25,.17,f*.13],[.13,.26,f*.17],[0,.25,f*.2],[-.12,.33,f*.24]],.055,e,u),r([[.02,.2,f*.09],[-.14,.36,f*.13],[-.34,.45,f*.16],[-.52,.43,f*.18]],m=>.045*(1-m)+.008,e,u,24,8),o([[-.14,.36,f*.13],[-.16,.5,f*.17],[-.24,.57,f*.18]],.028,e,u),o([[-.33,.45,f*.16],[-.36,.56,f*.2],[-.46,.6,f*.22]],.022,e,u);let x=i(c,e,-.08,.1,f*.19,u);x.scale.set(.15,.17,.3),x.rotation.set(f*.7,0,.9);for(let m=0;m<6;m++){let g=.12-m*.065,b=.36+m%2*.12;o([[-.06,g,f*.17],[-.06-b*.45,g-.06,f*(.27+m*.008)],[-.06-b*.8,g+.02,f*.25],[-.06-b,g+.13-m*.012,f*.21]],.058,e,u)}o([[.52,.09,f*.1],[.62,-.02,f*.24],[.52,-.17,f*.34],[.34,-.2,f*.36],[.26,-.1,f*.34]],.022,e,u)}for(let f=-2;f<=2;f++)o([[.3-Math.abs(f)*.04,-.24,f*.045],[.24,-.38,f*.08],[.08,-.44,f*.11],[.04,-.36,f*.12]],.042,e,u);a(.052,e,.41,-.09,0,u)}function d(u,f,p,x){let[m,g,b]=f,E=(C,T,w)=>[m+C*x,g+T*x,b+w*x*p];r([E(0,0,.5),E(-.5,-.6,1.4),E(.1,-1.25,1.55),E(.45,-1.5,1.6)],C=>x*(.55-C*.27),e,u,16,10);for(let C=0;C<3;C++)o([E(-.45,-.55-C*.12,1.4),E(-1.1,-.5-C*.2,1.55),E(-1.55,-.2-C*.25,1.4)],.2*x,e,u);for(let C=-2;C<=2;C++)o([E(.42,-1.45,1.6+C*.12),E(.95,-1.45,1.6+C*.38),E(1.15,-1.9,1.6+C*.5)],.17*x,e,u)}return function({path:f,r:p,headDir:x,headScale:m,legs:g=[.3,.72],parent:b}){let E=new Kt;b.add(E);let C=K=>p*(K<.55?.18+1.5*K:1.005-(K-.55)*.35),T=r(f,C,n,E,140,18),w=T.getLength(),_=Math.floor(w/(p*.95)),A=new Y(0,1,0);for(let K=1;K<_;K++){let tt=K/_,ot=T.getPointAt(tt),st=T.getTangentAt(tt),rt=new Y().crossVectors(st,A).normalize(),ht=new Y().crossVectors(rt,st).normalize();ht.y<0&&(ht.negate(),rt.negate());let X=C(tt),q=new Ve().setFromRotationMatrix(new pe().makeBasis(st,ht,new Y().crossVectors(st,ht))),B=i(c,e,0,0,0,E);B.position.copy(ot).addScaledVector(ht,X*.86),B.quaternion.copy(q),B.scale.setScalar(X*(K%2?.95:1.25))}let H=T.getPointAt(0),V=T.getTangentAt(0).negate();for(let K=0;K<6;K++){let tt=K*1.05,ot=new Y(Math.cos(tt)*.35,Math.sin(tt)*.9+.3,Math.sin(tt*2)*.45);o([H.toArray(),H.clone().addScaledVector(V,p*2).addScaledVector(ot,p*1.4).toArray(),H.clone().addScaledVector(V,p*3.4).addScaledVector(ot,p*3).toArray()],p*.45,e,E)}for(let K of g){let tt=T.getPointAt(K),ot=C(K);for(let st of[-1,1])d(E,[tt.x,tt.y,tt.z+st*ot*.2],st,ot*1.15)}let Q=new Kt;Q.position.copy(T.getPointAt(1)),Q.scale.setScalar(m),E.add(Q);let nt=s(x).normalize();return Q.rotation.order="YZX",Q.rotation.y=Math.atan2(-nt.z,nt.x),Q.rotation.z=Math.asin(nt.y),h(Q),E}}function iu(i,t){i.updateMatrixWorld(!0);let e=new Map,n=[],s=new Y,r=o=>[o.type,o.color.getHex(),o.roughness,o.metalness,o.emissive&&o.emissive.getHex(),o.emissiveIntensity,o.map&&o.map.uuid,o.bumpMap&&o.bumpMap.uuid,o.alphaMap&&o.alphaMap.uuid,o.roughnessMap&&o.roughnessMap.uuid,o.metalnessMap&&o.metalnessMap.uuid,o.emissiveMap&&o.emissiveMap.uuid,o.transparent,o.clearcoat,o.side,o.envMapIntensity,o.vertexColors].join("|");i.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||t.has(o)||!o.material.isMeshStandardMaterial||!o.visible)return;s.setFromMatrixPosition(o.matrixWorld);let a=r(o.material)+"|"+o.castShadow+"|"+(s.z>7?2:s.z>-12?1:0);e.has(a)||e.set(a,{m:o.material,cast:o.castShadow,list:[]}),e.get(a).list.push(o)});for(let o of e.values()){let a=o.list.map(h=>{let d=h.geometry,u=new xe,f=d.attributes.position.count;for(let p of["position","normal","uv"])u.setAttribute(p,d.attributes[p]?d.attributes[p].clone():new vn(new Float32Array(f*2),2));if(o.m.vertexColors&&u.setAttribute("color",d.attributes.color.clone()),u.setIndex(d.index?d.index.clone():[...Array(f).keys()]),u.applyMatrix4(h.matrixWorld),h.matrixWorld.determinant()<0){let p=u.index.array;for(let x=0;x<p.length;x+=3){let m=p[x];p[x]=p[x+2],p[x+2]=m}}return u}),l=wr(a,!1);if(!l)continue;let c=new se(l,o.m);c.castShadow=o.cast,c.receiveShadow=!0,c.matrixAutoUpdate=!1,i.add(c),n.push(...o.list),a.forEach(h=>h.dispose())}n.forEach(o=>o.parent.remove(o))}var ui=document.querySelector("#stage"),Ge=new ec({antialias:!Ot,powerPreference:"high-performance"});Ge.setPixelRatio(Math.min(devicePixelRatio,Ot?1.35:2));Ge.shadowMap.enabled=!0;Ge.shadowMap.type=bs;Ge.toneMapping=ws;Ge.toneMappingExposure=.95;ui.appendChild(Ge.domElement);var re=new ir;re.fog=new no(13621727,70,190);var Jn=new xn(50,1,.3,600),Se=(i,t,e)=>new Y(i,t,e),lu=Se(.55,.62,.56).normalize(),cu=new je({side:un,depthWrite:!1,fog:!1,uniforms:{sun:{value:lu},night:{value:0}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 sun;uniform float night;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
  void main(){float y=max(d.y,0.);vec3 c=mix(vec3(.66,.74,.80),vec3(.13,.30,.58),pow(y,.55));
  float cl=smoothstep(.48,.82,fbm(d.xz/(y+.12)*1.4));c=mix(c,vec3(.92,.91,.89),cl*smoothstep(.02,.25,y)*.85);
  float s=max(dot(d,sun),0.);c+=vec3(1.,.75,.45)*(pow(s,600.)*3.+pow(s,8.)*.18);
  if(night>.5){vec3 k=mix(vec3(.035,.05,.11),vec3(.004,.008,.03),pow(y,.5));vec2 q=vec2(atan(d.z,d.x)*180.,d.y*220.);k+=step(.9965,h(floor(q)))*smoothstep(.05,.3,y)*.9;float mo=dot(d,normalize(vec3(-.35,.3,-.89)));k+=vec3(1.,.95,.8)*(smoothstep(.9993,.9996,mo)*1.6+pow(max(mo,0.),200.)*.18);c=mix(k,vec3(.02,.025,.05),cl*.5);}
  gl_FragColor=vec4(c,1.);}`});re.add(new se(new te(300,48,24),cu));{let i=new ir;i.add(new se(new te(50,32,16),cu));let t=new se(new In(48,32),new Fn({color:9071184}));t.rotation.x=-Math.PI/2,t.position.y=-2,i.add(t),re.environment=new vr(Ge).fromScene(i,.02).texture,re.environmentIntensity=.55}re.add(new yo(13623541,8018496,.7));var Zx=re.children[re.children.length-1],us=new bo(16769720,2.8);us.position.copy(lu).multiplyScalar(60);us.castShadow=!0;us.shadow.mapSize.set(Ot?1024:2048,Ot?1024:2048);Ge.shadowMap.autoUpdate=!1;Ge.shadowMap.needsUpdate=!0;us.shadow.bias=-4e-4;us.shadow.normalBias=.03;Object.assign(us.shadow.camera,{left:-30,right:30,top:34,bottom:-30,near:10,far:140});re.add(us);function wi(i,t,e,n=1,s=1,r=!0){let o=document.createElement("canvas");o.width=i,o.height=t,e(o.getContext("2d"),i,t);let a=new hn(o);return r&&(a.colorSpace=Be),a.wrapS=a.wrapT=Ji,a.repeat.set(n,s),a.anisotropy=Ot?4:16,a}var bc=(i,t,e,n,s)=>{for(let r=0;r<n;r++){let o=Tt()<.5?0:255;i.fillStyle="rgba("+o+","+o+","+o+","+Tt()*s+")",i.beginPath(),i.arc(Tt()*t,Tt()*e,.5+Tt()*3,0,7),i.fill()}};function hu(i,t,e,n,s,r,o){let a=l=>(c,h,d)=>{c.fillStyle=l?"#333":n,c.fillRect(0,0,h,d);let u=h/s,f=d/r;for(let p=0;p<r;p++)for(let x=-1;x<=s;x++){let m=x*u+(o&&p%2?u/2:0),g=Tt();c.fillStyle=l?"#bbb":e(g),c.fillRect(m+3,p*f+3,u-6,f-6)}bc(c,h,d,2600,l?.25:.16)};return{map:wi(1024,1024,a(!1),i,t),bumpMap:wi(1024,1024,a(!0),i,t,!1),bumpScale:2.5}}var ye=i=>new Ue(i),fd=i=>"rgb("+(150+i*40|0)+","+(68+i*24|0)+","+(44+i*14|0)+")",Jx=ye(Object.assign({roughness:.82},hu(10,14,fd,"#6b4a38",6,6,!1))),as=ye(Object.assign({roughness:.9},hu(6,2,i=>"rgb("+(214+i*20|0)+","+(187+i*18|0)+","+(132+i*18|0)+")","#c9b68c",8,18,!0))),Lr=ye(Object.assign({roughness:.88},hu(5,2,fd,"#cbbfa8",8,20,!0))),cs=wi(512,512,(i,t,e)=>{i.fillStyle="#8f897c",i.fillRect(0,0,t,e),bc(i,t,e,5e3,.3)}),qe=ye({map:cs,bumpMap:cs,bumpScale:1.5,roughness:.85}),Kn=ye({map:cs,color:12173988,roughness:.9}),Kx=wi(512,512,(i,t,e)=>{i.fillStyle="#5a2a14",i.fillRect(0,0,t,e);for(let n=0;n<320;n++){let s=Tt()*t;i.strokeStyle=Tt()<.7?"rgba(20,6,0,.4)":"rgba(200,120,70,.16)",i.lineWidth=.5+Tt()*2.5,i.beginPath();for(let r=0;r<=e;r+=16)i.lineTo(s+Math.sin(r*.02+n)*4,r);i.stroke()}}),Ti=new tn({map:Kx,roughness:.45,clearcoat:.4,clearcoatRoughness:.3}),Tc=new tn({color:7213578,roughness:.35,clearcoat:.7}),Dr=ye({color:14263872,metalness:1,roughness:.32}),vc=ye({color:7295536,metalness:.9,roughness:.45}),fn=ye({map:cs,color:14275261,roughness:.9}),ls=ye({map:cs,color:9075304,roughness:.8});function le(i,t,e=0,n=0,s=0,r=re){let o=new se(i,t);return o.position.set(e,n,s),o.castShadow=o.receiveShadow=!0,r.add(o),o}var uu=(i,t,e,n=.04)=>Ot&&Math.min(i,t,e)<.16?new Qe(i,t,e):new Tr(i,t,e,Ot?1:2,Math.min(n,i/2.1,t/2.1,e/2.1)),Wt=(i,t,e,n,s,r,o,a)=>le(uu(i,t,e),n,s,r,o,a),Ur=(i,t,e,n=24)=>new Ne(i,t,e,n),ki=(i,t=48)=>new Bn(i.map(e=>new _t(e[0],e[1])),t),Hi=i=>new te(i,Ot?12:20,Ot?9:14);function dn(i,t,e,n,s=re,r=48,o=12){Ot&&(r=Math.max(2,Math.ceil(r*.6)),o=Math.max(4,Math.ceil(o*.6)));let a=new De(i.map(u=>Se(...u))),l=new Xe(a,r,1,o),c=l.attributes.position,h=Se(),d=Se();for(let u=0;u<=r;u++){a.getPointAt(u/r,d);let f=t+(e-t)*(u/r);for(let p=0;p<=o;p++){let x=u*(o+1)+p;h.fromBufferAttribute(c,x).sub(d).multiplyScalar(f).add(d),c.setXYZ(x,h.x,h.y,h.z)}}return le(l,n,0,0,0,s)}var Ai=(i,t,e,n=!0)=>{let s=new oo(i,t,e.length),r=new cn,o=new Zt;return e.forEach((a,l)=>{r.position.copy(a.p),r.scale.set(...a.s||[1,1,1]),a.q?r.quaternion.copy(a.q):r.rotation.set(...a.r||[0,0,0]),r.updateMatrix(),s.setMatrixAt(l,r.matrix),a.c!==void 0&&s.setColorAt(l,o.setHex(a.c))}),s.castShadow=n,s.receiveShadow=!0,re.add(s),s},$x=wi(512,512,(i,t,e)=>{i.fillStyle="#56672f",i.fillRect(0,0,t,e);for(let n=0;n<9e3;n++){let s=Tt()*t,r=Tt()*e;i.strokeStyle="hsl("+(70+Tt()*30)+",40%,"+(20+Tt()*30)+"%)",i.beginPath(),i.moveTo(s,r),i.lineTo(s+Tt()*6-3,r-3-Tt()*8),i.stroke()}},40,40);le(new Ce(260,260),ye({map:$x,roughness:1}),0,-.02,0).rotation.x=-Math.PI/2;le(new Ce(26,54),Jx,0,.01,3).rotation.x=-Math.PI/2;Wt(3.2,.04,17,qe,0,.02,12.5);for(let i of[-1.75,1.75])Wt(.3,.1,17,qe,i,.05,12.5);var hs=new En;hs.moveTo(-.1,.11);hs.lineTo(.1,.11);hs.lineTo(.1,-.05);hs.quadraticCurveTo(.07,-.13,0,-.16);hs.quadraticCurveTo(-.07,-.13,-.1,-.05);hs.closePath();var Qx=Ot?new Ms(hs,2).scale(1.3,1.3,1):new ri(hs,{depth:.028,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:1,curveSegments:4}),jx=ye({map:cs,color:16777215,roughness:.78,side:Ot?ve:Yn}),rd=wi(256,256,(i,t,e)=>{i.fillStyle="#4a2414",i.fillRect(0,0,t,e);for(let n=0;n<6;n++)for(let s=0;s<6;s++){let r=Tt();i.fillStyle="rgb("+(132+r*36|0)+","+(62+r*20|0)+","+(38+r*12|0)+")",i.fillRect(s*t/6+2,n*e/6+2,t/6-4,e/6-4)}}),tv=ye({map:rd,emissiveMap:rd,emissive:3815994,roughness:.95,side:ve}),od=[10242606,9059880,11032116,8206888,9652787,7289388,10510396];function wc(i,t,e,n,s,r,o,a){let l=p=>e+o*Math.pow(1-p,1.45),c=p=>(x,m)=>Se(i+x*(n+(s-n)*m),l(m)+a*m*m*m*Math.pow(Math.abs(x),5),t+p*m*r),h=p=>(x,m)=>Se(i+p*(n+(s-n)*m),l(m)+a*m*m*m*Math.pow(Math.abs(x),5),t-p*x*r*m),d=[],u=tv;for(let[p,x,m]of[[c(1),1,n+s],[c(-1),-1,n+s],[h(1),1,r],[h(-1),-1,r]]){let E=[],C=[],T=[];for(let A=0;A<=20;A++)for(let H=0;H<=48;H++){let V=p(H/48*2-1,A/20);E.push(V.x,V.y-.06,V.z),T.push(H/48*m*2/1.2,A/20*Math.hypot(r,o)/1.2)}for(let A=0;A<20;A++)for(let H=0;H<48;H++){let V=A*49+H,Q=V+48+1;C.push(V,Q,V+1,Q,Q+1,V+1)}let w=new xe;w.setAttribute("position",new qt(E,3)),w.setAttribute("uv",new qt(T,2)),w.setIndex(C),w.computeVertexNormals(),le(w,u).castShadow=!1;let _=Math.ceil(Math.hypot(r,o)/(Ot?.19:.14));for(let A=0;A<=_;A++){let H=.02+A/_*.98,V=p(-1,H).distanceTo(p(1,H)),Q=Math.max(1,Math.round(V/(Ot?.27:.2)));for(let nt=0;nt<Q;nt++){let K=-1+(nt+.5+A%2*.5)/Q*2;if(K>1)continue;let tt=p(K,H),ot=p(Math.min(1,K+.01),H).sub(p(Math.max(-1,K-.01),H)).normalize(),st=p(K,Math.min(1,H+.01)).sub(p(K,Math.max(0,H-.01))).normalize(),rt=Se().crossVectors(ot,st);rt.y<0&&rt.negate(),rt.normalize();let ht=st.clone().negate(),X=Se().crossVectors(ht,rt).normalize(),q=new Ve().setFromRotationMatrix(new pe().makeBasis(X,Se().crossVectors(rt,X),rt));q.multiply(new Ve().setFromAxisAngle(Se(1,0,0),.13)),d.push({p:tt.addScaledVector(rt,-.012),q,c:od[Tt()*od.length|0]})}}}Ai(Qx,jx,d,!Ot);let f=e+o;Wt(n*2+.2,.34,.26,ls,i,f+.12,t),Wt(n*2+.4,.08,.34,fn,i,f+.32,t),Wt(n*2+.3,.06,.32,fn,i,f-.02,t);for(let p=-n+.3;p<n-.2;p+=.42)for(let x of[-1,1])le(new me(.09,.025,8,20),fn,i+p,f+.13,t+x*.135);for(let p of[-1,1])for(let x of[-1,1]){let m=[];for(let w=0;w<=8;w++){let _=c(x)(p,w/8);m.push([_.x,_.y+.1,_.z])}dn(m,.14,.11,ls,re,40),dn(m.map(w=>[w[0],w[1]+.12,w[2]]),.05,.05,fn,re,40,8);let g=c(x)(p,1),b=Se(p*.75,0,x*.66),E=Math.min(1,r/3.9),C=(w,_)=>[g.x+b.x*w*E,g.y+_*E,g.z+b.z*w*E];if(dn([C(0,.1),C(.42,.24),C(.68,.6),C(.52,.95),C(.26,.9),C(.3,.72)],.13*E,.025*E,ls,re,40),dn([C(.3,.2),C(.62,.3),C(.92,.55)],.06*E,.008,fn,re,16,8),E<.9)continue;let T=c(x)(p,.62);le(Hi(.16),Kn,T.x,T.y+.33,T.z).scale.set(.8,1,1.1),le(Hi(.1),Kn,T.x+p*.08,T.y+.52,T.z+x*.07)}return f}var su=wi(512,512,(i,t,e)=>{i.fillStyle="#a3a29d",i.fillRect(0,0,t,e),bc(i,t,e,6e3,.16)}),dd=ye({map:su,bumpMap:su,bumpScale:1.2,roughness:.93}),ev=wi(512,512,(i,t,e)=>{i.fillStyle="#777",i.fillRect(0,0,t,e);for(let n=-1;n<=8;n++)for(let s=-1;s<=8;s++){let r=s*64+n%2*32,o=n*64,a=i.createRadialGradient(r+14,o+32,4,r+14,o+32,46);a.addColorStop(0,"#ddd"),a.addColorStop(1,"#555"),i.fillStyle=a,i.beginPath(),i.arc(r,o+32,40,-Math.PI/2,Math.PI/2),i.fill(),i.strokeStyle="#222",i.lineWidth=5,i.stroke()}},44,3,!1),nv=ye({map:su,bumpMap:ev,bumpScale:5,roughness:.93}),pd=sd({mesh:le,rnd:Tt,mat:dd,bodyMat:nv});function ad(i,t,e,n,s){let r=(o,a)=>[i+n*s*o,t+a,e];pd({path:[r(0,.62),r(.1,.28),r(.24,.62),r(.4,.2),r(.56,.66),r(.72,.22),r(.84,.45),r(.9,.78)],r:.14,headDir:[n,.1,0],headScale:.7,legs:[.4,.72],parent:re})}function md(i,t,e){le(Ur(.34,.34,.14,40),Tc,i,t,e).rotation.x=Math.PI/2,le(new me(.35,.05,10,40),Dr,i,t,e);for(let n=-5;n<=5;n++){let s=Math.PI/2+n*.36,r=.44;dn([[i+Math.cos(s)*r,t+Math.sin(s)*r,e],[i+Math.cos(s+.12)*(r+.14),t+Math.sin(s+.12)*(r+.14),e],[i+Math.cos(s)*(r+.3),t+Math.sin(s)*(r+.3),e]],.05,.004,Dr,re,12,6)}Wt(.6,.2,.3,ls,i,t-.45,e)}var{column:xc,khung:iv,lim:hb}=id({S:re,mesh:le,bx:Wt,lathe:ki,tube:dn,inst:Ai,wood:Ti,stone:qe,gold:Dr,lacq:Tc,relief:an,vine:Mn,lotus:ci,gv:on});function ru(i,t,e,n,s,r=0){let o=new Kt;o.position.set(i,t,e),o.rotation.y=r,re.add(o),Wt(n,s,.07,Ti,0,s/2,0,o);for(let[a,l]of[[s*.16,s*.22],[s*.38,s*.14]])Wt(n*.76,l,.03,Tc,0,a,.045,o),le(new me(Math.min(n,l)*.22,.016,8,24),Dr,0,a,.066,o);Wt(n*.8,s*.44,.02,ye({color:1313285,roughness:1}),0,s*.71,.036,o);for(let a=0;a<6;a++)Wt(.028,s*.44,.035,Ti,-n*.4+n*.8*a/5,s*.71,.056,o);for(let a=0;a<7;a++)Wt(n*.8,.028,.03,Ti,0,s*.5+s*.42*a/6,.056,o)}function sv({z:i,floor:t,hw:e,hd:n,H:s,roofH:r,bays:o,open:a,mo:l}){Wt(e*2+1.4,t,n*2+1.4,Lr,0,t/2,i),Wt(e*2+1.6,.14,n*2+1.6,qe,0,t,i);let c=t+.07,h=e*2/o;for(let x=0;x<=o;x++){let m=-e+x*h;xc(m,c,i+n,s),xc(m,c,i+n-1.1,s),xc(m,c,i-n,s),n>3&&xc(m,c,i-.2,s)}for(let x of[-1,1]){Wt(.3,s+.3,n*2+.5,Lr,x*(e+.48),c+s/2+.15,i);let m=new Kt;m.position.set(x*(e+.65),c+s*.55,i),m.rotation.y=x*Math.PI/2,re.add(m),le(new me(.55,.08,10,40),fn,0,0,0,m),le(new In(.55,40),ye({color:1839114}),0,0,-.01,m);for(let g of[0,1,2,3])Wt(1.05,.07,.05,fn,0,0,.02,m).rotation.z=g*Math.PI/4}a||Wt(e*2+1.2,s+.3,.3,Lr,0,c+s/2+.15,i-n-.5);let d=i+n-1.1,u=(o-1)/2;for(let x=0;x<o;x++){let m=-e+x*h,g=4,b=(h-.4)/g;for(let E=0;E<g;E++)l.includes(x)?(E===0||E===3)&&ru(m+.2+(E===0?0:h-.4),c,d-b/2,b,s-.45,E===0?Math.PI/2:-Math.PI/2):ru(m+.2+b*(E+.5),c,d,b-.015,s-.45);Wt(h-.2,.16,.16,Ti,m+h/2,c+s-.28,d)}for(let x of[i+n,i+n-1.1,i-n])Wt(e*2+.5,.26,.2,Ti,0,c+s+.33,x);for(let x=0;x<=o;x++){let m=-e+x*h;dn([[m,c+s-.1,i+n],[m,c+s+.3,i+n+.45],[m,c+s+.2,i+n+.9]],.11,.05,Ti,re,20,8)}let f=an(e*2,.34,(x,m,g)=>{Mn(x,8,g/2,m-8,g/2,g*.24,o*8),x.strokeStyle=on(220),x.lineWidth=8,x.strokeRect(4,4,m-8,g-8)},{depth:.04});f.position.set(0,c+s+.02,i+n+.11),re.add(f),iv({z:i,fl:c,hw:e,hd:n,H:s,roofH:r,bays:o});let p=wc(0,i,c+s+.45,e-.3,e+1.35,n+1.35,r,.75);return ad(-e+.6,p+.3,i,1,e-1.3),ad(e-.6,p+.3,i,-1,e-1.3),md(0,p+.95,i),c}var rv=[{z:1.6,floor:.6,hw:9.2,hd:4.2,H:2.8,roofH:2.7,bays:5,open:!0,mo:[1,2,3]},{z:-8.2,floor:1.15,hw:7.8,hd:2.8,H:2.95,roofH:2.4,bays:5,open:!0,mo:[1,2,3]},{z:-17,floor:1.7,hw:6.4,hd:3,H:3.15,roofH:2.6,bays:3,mo:[0,1,2]}];for(let i of rv)sv(i);function Fr(i,t,e,n,s=0,r=!0){let o=Math.ceil((e-t)/.14),a=(e-t)/o;for(let h=0;h<o;h++)Wt(n,a*(h+1),.34,qe,s,t+a*(h+1)/2,i+(o-1-h)*.32);if(!r)return;let l=o*.32,c=e-t;for(let h of[-1,1]){let d=s+h*(n/2+.28),u=new En;u.moveTo(-.45,0),u.lineTo(-.45,c+.16),u.lineTo(.05,c+.16),u.lineTo(l,.24),u.lineTo(l+.62,.24),u.lineTo(l+.62,0);let f=le(new ri(u,{depth:.44,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),dd,d+.22,t,i-.17);f.rotation.y=-Math.PI/2;let p=(x,m)=>[d,t+c+.16-(c-.08)*x+m,i-.17+.05+(l-.05)*x];pd({path:[[d,t+c+.3,i-.55],p(.05,.2),p(.25,.12),p(.45,.28),p(.65,.14),p(.84,.3),[d,t+.55,i+l-.1],[d,t+.98,i+l+.08]],r:.135,headDir:[h*.14,.12,1],headScale:.84,legs:[.36,.7],parent:re})}}Fr(6.68,0,.67,3);for(let i of[-3.68,3.68])Fr(6.68,0,.67,2.2,i,!1);Wt(12.4,.67,1.7,qe,0,.335,-3.95);Wt(12.4,1.22,1.9,qe,0,.61,-12.55);Fr(-4.53,.67,1.22,2.6);for(let i of[-3.5,3.5])Fr(-4.53,.67,1.22,2,i,!1);Fr(-13.13,1.22,1.77,2.6);for(let i of[-3.5,3.5])Fr(-13.13,1.22,1.77,2,i,!1);function ld(i,t,e,n){Wt(n+.3,.5,n+.3,qe,i,.25,t),Wt(n,e,n,as,i,e/2+.4,t);for(let s of[.7,e-.2,e+.4])Wt(n+.16,.14,n+.16,fn,i,s,t);Wt(n+.06,.5,n+.06,ls,i,e+.75,t),Wt(n+.24,.1,n+.24,fn,i,e+1.05,t),le(ki([[0,0],[n*.34,0],[n*.22,.12],[n*.44,.26],[n*.3,.3],[0,.3]]),Kn,i,e+1.1,t),le(ki([[0,0],[n*.2,.02],[n*.36,.2],[n*.3,.42],[n*.1,.62],[0,.72]]),fn,i,e+1.38,t);for(let s=0;s<8;s++){let r=new Kt;r.position.set(i,e+1.4,t),r.rotation.y=s*Math.PI/4,re.add(r);let o=le(new We(n*.13,.42,4),Kn,0,.14,n*.34,r);o.rotation.x=.35,o.scale.z=.4}}function cd(i,t,e,n,s,r){le(uu(s+.08,r+.08,.06),qe,t,e,n-.02);let o=an(s,r,(a,l,c)=>{Pn(a,0,0,l,c,l*.14),[...i].forEach((h,d)=>Vn(a,h,l/2,c*.09+d*c*.82/(i.length-1),Math.min(l*.58,c/i.length*.8)))},{depth:.04});o.position.set(t,e,n+.02),re.add(o)}function gd(i,t,e,n,s){wc(i,t,e,n*.6,n,s,.75,.35)}function Ko(i,t,e,n){let s=Math.hypot(e-i,n-t),r=-Math.atan2(n-t,e-i),o=(i+e)/2,a=(t+n)/2;Wt(s,1.5,.3,as,o,.75,a).rotation.y=r,Wt(s,.3,.36,Lr,o,.15,a).rotation.y=r,Wt(s,.16,.5,ls,o,1.58,a).rotation.y=r,Wt(s,.1,.3,fn,o,1.71,a).rotation.y=r;let l=Math.floor(s/3.2);for(let c=1;c<l;c++){let h=c/l;Wt(.46,1.9,.46,as,i+(e-i)*h,.95,t+(n-t)*h),le(ki([[0,0],[.3,0],[.34,.1],[.1,.3],[0,.4]],16),ls,i+(e-i)*h,1.9,t+(n-t)*h)}}var ze=29.5;Ko(-13,ze,-5.6,ze);Ko(5.6,ze,13,ze);Ko(-13,-23.5,-13,ze);Ko(13,-23.5,13,ze);Ko(-13,-23.5,13,-23.5);function ov(){for(let e of[-1,1])ld(e*2.25,ze,4.2,.95),ld(e*5.2,ze,2.9,.75),Wt(2.1,2.4,.4,as,e*3.72,1.2,ze),Wt(1.1,1.75,.46,ye({color:1181956}),e*3.72,.88,ze),le(new me(.55,.09,8,32,Math.PI),fn,e*3.72,1.76,ze+.24),le(new In(.55,32,0,Math.PI),ye({color:1181956}),e*3.72,1.76,ze+.232),Wt(2.3,.3,.5,fn,e*3.72,2.5,ze),gd(e*3.72,ze,2.65,1.25,.65),ru(e*1.72,.05,ze-.85,1.65,2.95,-e*Math.PI/2);Wt(3.6,.42,.55,as,0,3.45,ze),Wt(3.7,.12,.65,fn,0,3.7,ze),Wt(3,.95,.4,as,0,4.2,ze),Wt(3.7,.16,.65,fn,0,4.75,ze);let i=wc(0,ze,4.85,1.35,2.35,.95,1,.5);md(0,i+.75,ze);let t=an(2.8,.78,(e,n,s)=>{Pn(e,0,0,n,s,s*.16),["\u5802","\u7960","\u65CF","\u5B8B"].forEach((r,o)=>Vn(e,r,n*.17+o*n*.22,s/2,s*.52))},{depth:.05});t.position.set(0,4.2,ze+.23),re.add(t),cd("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB",2.25,2.45,ze+.6,.62,3.1),cd("\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE",-2.25,2.45,ze+.6,.62,3.1)}function av(i){Wt(3.8,.3,.9,qe,0,.15,i),Wt(3.4,.35,.6,Lr,0,.47,i),Wt(3,1.55,.34,as,0,1.42,i);for(let t of[-1,1]){Wt(.34,2,.46,as,t*1.66,1.64,i),le(ki([[0,0],[.24,0],[.28,.1],[.08,.28],[0,.45]],20),Kn,t*1.66,2.64,i);let e=new se(new me(.34,.12,12,32),Kn);e.position.set(t*1.98,.95,i),e.castShadow=!0,re.add(e)}Wt(3.3,.16,.5,fn,0,2.27,i),gd(0,i,2.38,1.7,.45);for(let t of[1,-1]){let e=an(2.7,1.35,(n,s,r)=>{Pn(n,0,0,s,r,r*.13),n.strokeStyle=on(230),n.lineWidth=r*.035,n.beginPath(),n.arc(s/2,r/2,r*.3,0,7),n.stroke(),Vn(n,t>0?"\u798F":"\u58FD",s/2,r/2,r*.36);for(let o of[-1,1])ci(n,s/2+o*s*.31,r/2,r*.14),Mn(n,s/2+o*r*.36,r*.3,s/2+o*s*.42,r*.3,r*.07,3),Mn(n,s/2+o*r*.36,r*.7,s/2+o*s*.42,r*.7,r*.07,3)},{depth:.06});e.position.set(0,1.45,i+t*.2),t<0&&(e.rotation.y=Math.PI),re.add(e)}}var _d=[];function lv(i,t){Wt(2.2,.22,2.2,qe,i,.11,t),Wt(1.6,.22,1.6,qe,i,.33,t);for(let n=0;n<3;n++){let s=n*2.094+Math.PI/2,r=Math.cos(s),o=Math.sin(s);dn([[i+r*.5,1.15,t+o*.5],[i+r*.76,.86,t+o*.76],[i+r*.55,.62,t+o*.55],[i+r*.68,.45,t+o*.68]],.17,.09,vc,re,24)}le(ki([[0,.85],[.55,.9],[.85,1.15],[.92,1.45],[.76,1.66],[.7,1.76],[.88,1.84],[.9,1.93],[.74,1.93],[.66,1.78],[0,1.76]],80),vc,i,0,t);for(let[n,s]of[[.87,1.18],[.9,1.5],[.89,1.93]]){let r=le(new me(n,.03,8,72),Dr,i,s,t);r.rotation.x=Math.PI/2}for(let n of[-1,1])dn([[i+n*.82,1.6,t],[i+n*1.2,1.78,t],[i+n*1.24,2.16,t],[i+n*.98,2.3,t],[i+n*.82,1.98,t]],.1,.07,vc,re,32);le(Ur(.7,.7,.04,48),ye({color:10129542,roughness:1}),i,1.8,t);let e=[];for(let n=0;n<46;n++){let s=Tt()*6.28,r=Math.sqrt(Tt())*.42;e.push({p:Se(i+Math.cos(s)*r,2.12,t+Math.sin(s)*r),r:[Math.sin(s)*r*.35,0,-Math.cos(s)*r*.35]})}Ai(Ur(.012,.012,.66,6),ye({color:9196326,roughness:.9}),e),Ai(Hi(.022),ye({color:16734740,emissive:16730632,emissiveIntensity:5}),e.map(n=>({p:Se(n.p.x+Math.sin(n.r[2])*-.33,n.p.y+.33,n.p.z+Math.sin(n.r[0])*.33)})),!1),_d.push(Se(i,2.5,t))}lv(0,11.2);function cv(i,t,e){let n=new Kt;n.position.set(i,0,t),n.rotation.y=e,re.add(n),Wt(1.7,.2,.9,qe,0,.1,0,n),gc({mesh:le,mat:Kn,y:.18,k:.66,ry:-Math.PI/2,parent:n}),Wt(1.1,1.6,.22,qe,0,1.45,0,n),le(Ur(.55,.55,.22,32,1),qe,0,2.25,0,n).rotation.x=Math.PI/2;let s=wi(512,768,(r,o,a)=>{r.fillStyle="#77736a",r.fillRect(0,0,o,a),bc(r,o,a,3e3,.25),r.strokeStyle="#3b372f",r.lineWidth=10,r.strokeRect(20,20,o-40,a-40),r.fillStyle="#2c2821",r.textAlign="center",r.font="90px Tho, serif",r.fillText("\u529F\u5FB7",o/2,120),r.font="30px Tho, serif";for(let l=0;l<9;l++)for(let c=0;c<14;c++)r.fillText("\u7956\u5FB7\u6D41\u82B3\u5343\u8F09\u76DB\u5152\u5B6B\u7A4D\u5584\u842C\u5E74\u69AE"[Tt()*14|0],70+l*47,210+c*37)});le(new Ce(.95,1.45),ye({map:s,roughness:.8}),0,1.45,.115,n)}function hv(i,t){Wt(1.5,.3,1.5,qe,i,.15,t),Wt(1.15,1.2,1.15,Lr,i,.9,t),Wt(.55,.6,1.18,ye({color:853508}),i,.72,t),le(Hi(.16),ye({color:16742944,emissive:16734728,emissiveIntensity:3}),i,.5,t+.45).scale.y=.5,Wt(1.35,.12,1.35,fn,i,1.56,t),wc(i,t,1.65,.2,.85,.85,.7,.3),le(ki([[0,0],[.14,0],[.18,.12],[.06,.24],[.1,.32],[0,.44]],16),Kn,i,2.4,t)}function uv(i,t){Wt(.55,.2,.55,qe,i,.1,t),le(Ur(.12,.17,.9,8),Kn,i,.65,t),Wt(.5,.1,.5,qe,i,1.15,t),Wt(.34,.36,.34,ye({color:16769704,emissive:16756816,emissiveIntensity:.9}),i,1.38,t);for(let e of[-1,1])for(let n of[-1,1])Wt(.07,.4,.07,qe,i+e*.18,1.38,t+n*.18);le(new We(.48,.34,4),Kn,i,1.76,t).rotation.y=Math.PI/4,le(Hi(.09),Kn,i,1.97,t)}for(let i of[-1,1])for(let t of[9,14.2,20.4,25.4])uv(i*5,t);var xd=[];for(let i of[-1,1])for(let t of[5.6,7.4,9.2]){le(ki([[0,0],[.26,0],[.42,.22],[.36,.46],[.4,.52],[0,.48]],24),ye({color:3099243,roughness:.2}),i*t,0,7.6),dn([[i*t,.45,7.6],[i*t+.14,.75,7.6],[i*t-.08,1,7.6],[i*t,1.2,7.6]],.07,.025,Ti,re,16,6);for(let[n,s,r]of[[.22,.8,.22],[-.24,1.02,.2],[0,1.28,.25]])for(let o=0;o<150;o++){let a=Tt()*6.28,l=Math.sqrt(Tt())*r;xd.push({p:Se(i*t+n+Math.cos(a)*l,s+(Tt()-.5)*.1+(r-l)*.25,7.6+Math.sin(a)*l),r:[Tt()*.8-.4,Tt()*6,0],c:[4025128,5078318,3431458][Tt()*3|0]})}}function vd(i,t,e){let n=new Ce(t,i,2,8);n.translate(0,i/2,0);let s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)/i;s.setX(r,s.getX(r)*Math.sin(Math.PI*(.06+o*.92))),s.setZ(r,-e*o*o*i-Math.abs(s.getX(r))*.35)}return n.computeVertexNormals(),n}var fu=ye({color:16777215,roughness:.65,side:ve}),du=[],yd=[];function Jo(i,t,e){dn([[i,0,t],[i+.06,e*.5,t],[i-.03,e,t]],.17,.12,ye({map:cs,color:10986893,roughness:.9}),re,24,12);for(let n=.35;n<e-.4;n+=.32){let s=le(new me(.155-n/e*.035,.014,6,20),ls,i+.05*Math.sin(n/e*3),n,t);s.rotation.x=Math.PI/2}dn([[i-.03,e,t],[i-.03,e+.9,t]],.13,.08,ye({color:7311162,roughness:.5}),re,8,12);for(let n=0;n<11;n++){let s=n*2.4,r=2.1+Tt()*.6,o=.6+Tt()*.7,a=Se(Math.cos(s),0,Math.sin(s)),l=c=>Se(i-.03,e+.85,t).addScaledVector(a,r*c).add(Se(0,o*Math.sin(c*2.2)-c*c*.9,0));dn([0,.33,.66,1].map(c=>l(c).toArray()),.035,.008,ye({color:5599788}),re,16,6);for(let c=2;c<30;c++)for(let h of[-1,1]){let d=c/30,u=Se(-a.z*h,-.45,a.x*h).addScaledVector(a,.7).normalize(),f=new Ve().setFromUnitVectors(Se(0,1,0),u),p=Math.sin(Math.PI*d)*.75+.3;du.push({p:l(d),q:f,s:[p,p,p],c:[5208612,6130220,4483872][Tt()*3|0]})}}for(let n=0;n<26;n++)le(Hi(.055),ye({color:9086266,roughness:.4}),i+Tt()*.4-.2,e-.05-Tt()*.4,t+Tt()*.4-.2)}for(let i of[-1,1])Jo(i*11.3,7,6.2),Jo(i*10.6,12,5.4),Jo(i*11.6,17.5,6.8),Jo(i*11,22.8,5.8),Jo(i*11.5,27,6.4);function Md(i,t){let e=ye({map:cs,color:11774096,roughness:.95}),n=(s,r,o,a,l)=>{let c=s.clone().addScaledVector(r,o),h=s.clone().lerp(c,.5).add(Se(Tt()*.3-.15,Tt()*.15,Tt()*.3-.15));if(dn([s.toArray(),h.toArray(),c.toArray()],a,a*.68,e,re,10,8),l>0)for(let d=0;d<3;d++){let u=d*2.09+Tt();n(c,Se(Math.cos(u)*.75,.6+Tt()*.4,Math.sin(u)*.75).normalize(),o*.74,a*.66,l-1)}else{for(let d=0;d<16;d++){let u=d*2.4,f=new Ve().setFromUnitVectors(Se(0,1,0),Se(Math.cos(u),.15+Tt()*.6,Math.sin(u)).normalize());du.push({p:c.clone(),q:f,s:[1.9,1.05,1],c:[4155942,5406509,3562016][Tt()*3|0]})}for(let d=0;d<6;d++){let u=c.clone().add(Se(Tt()*.3-.15,.2+Tt()*.12,Tt()*.3-.15));for(let f=0;f<5;f++)yd.push({p:u,r:[-1.25,f*1.2566,0],c:16643812});le(Hi(.022),ye({color:15910202,emissive:3811328}),u.x,u.y+.012,u.z)}}};n(Se(i,0,t),Se(.05,1,0).normalize(),1.2,.26,2)}Md(-10,10);Md(8.6,15);hv(9.6,9.5);var fv=()=>{cv(-9.2,13.5,Math.PI/2.4),av(16.6),ov()};Ai(new Ce(.09,.06),fu,xd);var Sd=[];for(let i=0;i<75;i++){let t=i%3,e=t===0?-15-Tt()*14:t===1?15+Tt()*14:Tt()*46-23,n=t===2?-27-Tt()*14:Tt()*52-24,s=3+Tt()*4.5;if(!(t===1&&n<14)){dn([[e,0,n],[e+Tt()-.5,s*.6,n+Tt()-.5]],.16,.06,Ti,re,4,5);for(let r=0;r<(Ot?90:300);r++){let o=Tt()*6.28,a=Math.acos(Tt()*2-1),l=Math.cbrt(Tt())*(1.3+s*.18);Sd.push({p:Se(e+Math.sin(a)*Math.cos(o)*l,s*.72+Math.cos(a)*l*.8,n+Math.sin(a)*Math.sin(o)*l),r:[Tt()*3,Tt()*3,Tt()*3],c:[3101216,4287016,5668911,2770972][Tt()*4|0]})}}}Ai(new Ce(.34,.16).scale(Ot?1.8:1,Ot?1.8:1,1),fu,Sd,!Ot);Ai(vd(.55,.11,.25),fu,du);Ai(vd(.1,.065,-.25),ye({color:16777215,roughness:.5,side:ve,emissive:2762780}),yd,!1);var pu;{let i=ze+3.2,t=7.5,e=[];for(let n=0;n<=64;n++){let s=n/64*Math.PI;e.push([Math.cos(s)*t,.2,i+Math.sin(s)*t])}dn(e,.22,.22,qe,re,120),Wt(t*2+.4,.32,.4,qe,0,.14,i);for(let n=0;n<=14;n++){let s=-t+n*t*2/14;Wt(.16,.7,.16,qe,s,.55,i-.05),le(Hi(.11),Kn,s,.98,i-.05)}Wt(t*2,.1,.1,qe,0,.72,i-.05),pu=nd({S:re,inst:Ai,V3:Se,Z:i,Rr:t})}var bd=wi(128,128,i=>{for(let t=0;t<26;t++){let e=34+Tt()*60,n=34+Tt()*60,s=14+Tt()*24,r=i.createRadialGradient(e,n,0,e,n,s);r.addColorStop(0,"rgba(255,255,255,.11)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}}),dv=Array.from({length:140},(i,t)=>{let e=new si(new qn({map:bd,transparent:!0,depthWrite:!1,opacity:0,color:15131358}));return re.add(e),{s:e,a:t/140*6}}),Nr=Ot?{render:()=>Ge.render(re,Jn),setSize(){},setPixelRatio(){},addPass(){}}:new oc(Ge,new Je(1,1,{type:nn,samples:4}));Nr.setPixelRatio(Ge.getPixelRatio());Ot||(Nr.addPass(new ac(re,Jn)),Nr.addPass(new br(new _t(512,512),.18,.5,.96)),Nr.addPass(new lc));var ou={toancanh:[27,25,52,0,1.5,3,18],cong:[0,4.2,45,0,3.4,29,6.4],san:[0,8.8,24.6,0,1.4,4,9.5,1],luhuong:[3.6,3.2,16,-.2,1.7,10.7,2.2],tienduong:[0,3.2,11.5,0,2.4,-6,5.5],tdtrong:[0,2.45,4.1,0,1.6,-1,2.8,1.05],chiengtrong:[2.7,2.8,1.8,5.9,1.7,-1.5,1.7,1],trongchuong:[-2.7,2.8,1.8,-5.9,1.7,-1.5,1.7,1],trungduong:[0,3.5,-4.9,0,2.15,-9.2,2.2,1.2],haucung:[0,3.55,-14.7,0,3.25,-19.3,1.45,1.1],phan:[4.3,3.1,4.1,8.2,1.85,1.1,1.8,1],banda:[-3.6,3.2,20.2,-8,.6,16,2,1.1],maigo:[0,1.9,4.5,0,4.1,-.4,1.2,1],ho:[2.5,4.6,42.5,0,.2,35.2,4.2,1],le_tien:[0,3,3.2,0,1.3,.55,1.25,1.75],le_trung:[0,3.55,-5,0,1.85,-7.6,1.25,1.75],le_hau:[0,3.7,-16.2,0,2.15,-18.6,.85,1.75],thanlinh:[-5.6,2.9,3.9,-7.2,1.8,.1,1.2,1],thodia:[5.6,2.9,3.9,7.2,1.8,.1,1.2,1],anhhung:[-5.3,3.5,-6.6,-6.25,3.05,-9.4,.9,1],thanhtuong:[-6.13,3.99,-8.55,-6.25,3.86,-9.4,.21,1.4],bacho:[4.9,3.1,-6.95,6.25,2.55,-9.4,.9,1],chieumuc:[2.5,3.6,-15.2,4.6,2.7,-19.1,1.2,1],bacap:[31,11,-5,0,2.6,-8,13]},Ps="cong",Mc=0,Sc=0,Ir=!0,hd=Se(0,0,0),Rr=Se(0,0,0),Pr=Se(0,0,0),yc=Se(0,0,0);function pv(){let i=ou[Ps];yc.set(i[3],i[4],i[5]),Pr.set(i[0],i[1],i[2]).sub(yc);let t=i[6]/(Math.tan(Jn.fov*Math.PI/360)*Jn.aspect),e=Pr.length();t>e&&Pr.multiplyScalar(Math.min(t,e*(i[7]||(Ps==="san"||Ps==="tienduong"||Ps==="luhuong"?1.15:2.2)))/e),Pr.add(yc),i[1]<6&&(Pr.y=i[1])}var Is=null,au=0,Vi=ed({C:Jn,box:ui});ui.addEventListener("pointerdown",i=>{Vi.on||(Is=i.clientX,au=i.clientY,ui.setPointerCapture(i.pointerId))});ui.addEventListener("pointermove",i=>{Is!==null&&(Mc=Math.max(-1.2,Math.min(1.2,Mc+(i.clientX-Is)*.005)),Sc=Math.max(-.35,Math.min(.5,Sc+(i.clientY-au)*.004)),Is=i.clientX,au=i.clientY)});ui.addEventListener("pointerup",()=>Is=null);ui.addEventListener("pointercancel",()=>Is=null);function Td(){let i=ui.clientWidth,t=ui.clientHeight;Ge.setSize(i,t,!1),Nr.setSize(i,t),Ge.domElement.style.width=i+"px",Ge.domElement.style.height=t+"px",Jn.aspect=i/t,Jn.fov=document.body.classList.contains("walk")?i<t?70:55:i<t?58:42,Jn.updateProjectionMatrix()}new ResizeObserver(Td).observe(ui);Td();var hi=null,os=null,ud=performance.now();function wd(i){let t=Math.min(.05,(i-ud)/1e3);ud=i;let e=i/1e3;pv();let n=Ir?1:1-Math.pow(.12,t);if(Ir=!1,hd.lerp(Pr,n),Rr.lerp(yc,n),!Vi.on){let s=hd.clone().sub(Rr),r=s.length(),o=Math.atan2(s.x,s.z)-Mc,a=Math.max(.02,Math.min(1.4,Math.asin(s.y/r)+Sc));Jn.position.set(Rr.x+r*Math.cos(a)*Math.sin(o),Rr.y+r*Math.sin(a),Rr.z+r*Math.cos(a)*Math.cos(o)),Jn.lookAt(Rr)}Vi.on&&Vi.tick(t);for(let s of dv){let r=(e*.7+s.a)%6,o=r/6,a=_d[0];s.s.position.set(a.x+Math.sin(r*1.6+s.a)*.25*o+o*o*.9,a.y+r*.55,a.z+Math.cos(r*1.3+s.a*2)*.2*o);let l=.12+o*1.1;s.s.scale.set(l,l*1.4,1),s.s.material.opacity=Math.min(1,o*8)*(1-o)*.28}pu.tick(t,e),os&&os.tick(e),hi&&hi.tick(t,e),Nr.render(),requestAnimationFrame(wd)}new FontFace("Tho","url("+zf+")").load().then(i=>document.fonts.add(i)).catch(()=>{}).then(()=>{fv(),os=Kf({S:re,mesh:le,bx:Wt,cyl:Ur,lathe:ki,ball:Hi,tube:dn,rb:uu,inst:Ai,wood:Ti,lacq:Tc,gold:Dr,bronze:vc,M:ye,V3:Se});let i=new Set(pu.meshes);Object.values(os.dang).flatMap(e=>Object.values(e)).forEach(e=>{iu(e,new Set),e.traverse(n=>n.isMesh&&i.add(n))}),iu(re,i),Ge.shadowMap.needsUpdate=!0,hi=Qf({S:re,C:Jn,R:Ge,box:ui,sun:us,hemi:Zx,skyMat:cu,smokeT:bd,sunDir:lu}),window.NhaTho.ready=!0,requestAnimationFrame(wd)});window.NhaTho={view(i,t){ou[i]&&(Vi.on&&(Vi.set(!1),Ir=!0),Ps=i,Mc=Sc=0,t&&(Ir=!0),hi&&hi.stop(i))},mode(i){hi&&hi.mode(i),Ge.shadowMap.needsUpdate=!0},muc:Kh,dang(i,t,e){let n=os&&os.dang[i];!n||!n[t]||(n[t].visible=e,Ge.shadowMap.needsUpdate=!0)},daDang(i){let t=os&&os.dang[i];return t?Object.keys(t).filter(e=>t[e].visible):[]},huong(i){return hi?hi.thap({tien:"huong1",trung:"huong2",hau:"huong3"}[i]):!1},cam(i,t){Vi.set(!1),Ps="_",ou._=[...i,...t,.1,1],Ir=!0},get info(){Ge.info.autoReset=!1,Ge.info.reset(),Ge.render(re,Jn);let i={calls:Ge.info.render.calls,tris:Ge.info.render.triangles};return Ge.info.autoReset=!0,i},walk(i){Vi.set(i,Ps),Is=null,i||(Ir=!0),hi&&hi.stop(null)},get pos(){return Vi.pos},ready:!1};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
