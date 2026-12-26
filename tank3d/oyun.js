(()=>{var vm=0,Bd=1,_m=2;var xa=1,Mm=2,So=3,Ks=0,si=1,ti=2,va=0,Eo=1,Hd=2,Gd=3,Vd=4,bm=5;var _a=100,Sm=101,Em=102,Tm=103,Am=104,wm=200,Rm=201,Cm=202,km=203,Wd=204,Xd=205,Im=206,Pm=207,Dm=208,Lm=209,zm=210,Nm=211,Um=212,Fm=213,Om=214,Mu=0,bu=1,Su=2,oo=3,Eu=4,Tu=5,Au=6,wu=7,nh=0,Bm=1,Hm=2,Wr=0,Yd=1,Kd=2,Zd=3,Gl=4,qd=5,Jd=6,$d=7;var jd=300,Ma=301,To=302,ih=303,rh=304,lo=1e3,Fr=1001,Ru=1002,fi=1003,Gm=1004;var Vl=1005;var ki=1006,sh=1007;var _s=1008;var Wi=1009,Qd=1010,t0=1011,Ao=1012,ah=1013,Mr=1014,hr=1015,br=1016,oh=1017,lh=1018,ba=1020,e0=35902,n0=35899,i0=1021,r0=1022,Sr=1023,ms=1026,Ms=1027,ch=1028,uh=1029,Zs=1030,hh=1031;var fh=1033,Wl=33776,Xl=33777,Yl=33778,Kl=33779,dh=35840,ph=35841,mh=35842,gh=35843,yh=36196,xh=37492,vh=37496,_h=37488,Mh=37489,Zl=37490,bh=37491,Sh=37808,Eh=37809,Th=37810,Ah=37811,wh=37812,Rh=37813,Ch=37814,kh=37815,Ih=37816,Ph=37817,Dh=37818,Lh=37819,zh=37820,Nh=37821,Uh=36492,Fh=36494,Oh=36495,Bh=36283,Hh=36284,ql=36285,Gh=36286;var fl=2300,Cu=2301,vu=2302,Ad=2303,wd=2400,Rd=2401,Cd=2402;var Vm=3200;var Jl=0,Wm=1,bs="",gi="srgb",dl="srgb-linear",pl="linear",vn="srgb";var _u=7680;var Xm=519,Ym=512,Km=513,Zm=514,s0=515,qm=516,Jm=517,a0=518,o0=519,l0=35044;var c0="300 es",or=2e3,co=2001;function Qy(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function tx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ml(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $m(){let n=ml("canvas");return n.style.display="block",n}var zp={},uo=null;function gl(...n){let t="THREE."+n.shift();uo?uo("log",t,...n):console.log(t,...n)}function jm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Re(...n){n=jm(n);let t="THREE."+n.shift();if(uo)uo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function we(...n){n=jm(n);let t="THREE."+n.shift();if(uo)uo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function cl(...n){let t=n.join(" ");t in zp||(zp[t]=!0,Re(...n))}function Qm(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var tg={[Mu]:Mu,[Su]:Au,[Eu]:Eu,[oo]:Tu,[bu]:bu,[Au]:Su,[wu]:wu,[Tu]:oo},Or=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var td=Math.PI/180,ku=180/Math.PI;function qs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mi[n&255]+Mi[n>>8&255]+Mi[n>>16&255]+Mi[n>>24&255]+"-"+Mi[t&255]+Mi[t>>8&255]+"-"+Mi[t>>16&15|64]+Mi[t>>24&255]+"-"+Mi[e&63|128]+Mi[e>>8&255]+"-"+Mi[e>>16&255]+Mi[e>>24&255]+Mi[i&255]+Mi[i>>8&255]+Mi[i>>16&255]+Mi[i>>24&255]).toLowerCase()}function qe(n,t,e){return Math.max(t,Math.min(e,n))}function ex(n,t){return(n%t+t)%t}function ed(n,t,e){return(1-e)*n+e*t}function eg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ng(n,t){if(t.constructor===Float32Array)return n;let e=Vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function ig(n,t){if(t.constructor===Float32Array)return n;let e=Vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var m0=class m0{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};m0.prototype.isVector2=!0;var wt=m0,Gi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],f=s[a+0],u=s[a+1],p=s[a+2],x=s[a+3];if(d!==x||l!==f||c!==u||h!==p){let g=l*f+c*u+h*p+d*x;g<0&&(f=-f,u=-u,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),E=Math.sin(M);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E,l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+x*o}else{l=l*m+f*o,c=c*m+u*o,h=h*m+p*o,d=d*m+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],f=s[a+1],u=s[a+2],p=s[a+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),f=l(i/2),u=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(a-r)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(s-c)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+r*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},g0=class g0{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Np.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Np.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*r-o*i),h=2*(o*e-s*r),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this.z=qe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this.z=qe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nd.copy(this).projectOnVector(t),this.sub(nd)}reflect(t){return this.sub(nd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};g0.prototype.isVector3=!0;var et=g0,nd=new et,Np=new Gi,y0=class y0{constructor(t,e,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c)}set(t,e,i,r,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],x=r[0],g=r[3],m=r[6],M=r[1],E=r[4],S=r[7],C=r[2],A=r[5],y=r[8];return s[0]=a*x+o*M+l*C,s[3]=a*g+o*E+l*A,s[6]=a*m+o*S+l*y,s[1]=c*x+h*M+d*C,s[4]=c*g+h*E+d*A,s[7]=c*m+h*S+d*y,s[2]=f*x+u*M+p*C,s[5]=f*g+u*E+p*A,s[8]=f*m+u*S+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*s,u=c*s-a*l,p=e*d+i*f+r*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(r*c-h*i)*x,t[2]=(o*i-r*a)*x,t[3]=f*x,t[4]=(h*e-r*l)*x,t[5]=(r*s-o*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-r*c,r*l,-r*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return cl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(id.makeScale(t,e)),this}rotate(t){return cl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(id.makeRotation(-t)),this}translate(t,e){return cl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(id.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};y0.prototype.isMatrix3=!0;var Le=y0,id=new Le,Up=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fp=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nx(){let n={enabled:!0,workingColorSpace:dl,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===vn&&(r.r=ps(r.r),r.g=ps(r.g),r.b=ps(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vn&&(r.r=ao(r.r),r.g=ao(r.g),r.b=ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bs?pl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dl]:{primaries:t,whitePoint:i,transfer:pl,toXYZ:Up,fromXYZ:Fp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:t,whitePoint:i,transfer:vn,toXYZ:Up,fromXYZ:Fp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),n}var je=nx();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ga,Iu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ga===void 0&&(Ga=ml("canvas")),Ga.width=t.width,Ga.height=t.height;let r=Ga.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Ga}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ml("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ps(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ps(e[i]/255)*255):e[i]=ps(e[i]);return{data:e,width:t.width,height:t.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ix=0,ho=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(rd(r[a].image)):s.push(rd(r[a]))}else s=rd(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function rd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Iu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var rx=0,sd=new et,Ii=class n extends Or{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Fr,r=Fr,s=ki,a=_s,o=Sr,l=Wi,c=n.DEFAULT_ANISOTROPY,h=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=qs(),this.name="",this.source=new ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sd).x}get height(){return this.source.getSize(sd).y}get depth(){return this.source.getSize(sd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Re(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lo:t.x=t.x-Math.floor(t.x);break;case Fr:t.x=t.x<0?0:1;break;case Ru:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lo:t.y=t.y-Math.floor(t.y);break;case Fr:t.y=t.y<0?0:1;break;case Ru:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ii.DEFAULT_IMAGE=null;Ii.DEFAULT_MAPPING=jd;Ii.DEFAULT_ANISOTROPY=1;var x0=class x0{constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,S=(u+1)/2,C=(m+1)/2,A=(h+f)/4,y=(d+x)/4,T=(p+g)/4;return E>S&&E>C?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=A/i,s=y/i):S>C?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=A/r,s=T/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=y/s,r=T/s),this.set(i,r,s,e),this}let M=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this.z=qe(this.z,t.z,e.z),this.w=qe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this.z=qe(this.z,t,e),this.w=qe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};x0.prototype.isVector4=!0;var Fn=x0,Pu=class extends Or{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ki,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Fn(0,0,t,e),this.scissorTest=!1,this.viewport=new Fn(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Ii({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ki,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ho(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Pu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yl=class extends Ii{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=Fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Du=class extends Ii{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=Fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var eh=class eh{constructor(t,e,i,r,s,a,o,l,c,h,d,f,u,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,l,c,h,d,f,u,p,x,g)}set(t,e,i,r,s,a,o,l,c,h,d,f,u,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=u,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eh().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/Va.setFromMatrixColumn(t,0).length(),s=1/Va.setFromMatrixColumn(t,1).length(),a=1/Va.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*h,u=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,x=c*d;e[0]=f+x*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,x=c*d;e[0]=f-x*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*d,e[8]=p*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=a*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sx,t,ax)}lookAt(t,e,i){let r=this.elements;return Ji.subVectors(t,e),Ji.lengthSq()===0&&(Ji.z=1),Ji.normalize(),Ls.crossVectors(i,Ji),Ls.lengthSq()===0&&(Math.abs(i.z)===1?Ji.x+=1e-4:Ji.z+=1e-4,Ji.normalize(),Ls.crossVectors(i,Ji)),Ls.normalize(),Xc.crossVectors(Ji,Ls),r[0]=Ls.x,r[4]=Xc.x,r[8]=Ji.x,r[1]=Ls.y,r[5]=Xc.y,r[9]=Ji.y,r[2]=Ls.z,r[6]=Xc.z,r[10]=Ji.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],x=i[6],g=i[10],m=i[14],M=i[3],E=i[7],S=i[11],C=i[15],A=r[0],y=r[4],T=r[8],F=r[12],z=r[1],X=r[5],I=r[9],G=r[13],D=r[2],Y=r[6],O=r[10],L=r[14],$=r[3],q=r[7],ut=r[11],W=r[15];return s[0]=a*A+o*z+l*D+c*$,s[4]=a*y+o*X+l*Y+c*q,s[8]=a*T+o*I+l*O+c*ut,s[12]=a*F+o*G+l*L+c*W,s[1]=h*A+d*z+f*D+u*$,s[5]=h*y+d*X+f*Y+u*q,s[9]=h*T+d*I+f*O+u*ut,s[13]=h*F+d*G+f*L+u*W,s[2]=p*A+x*z+g*D+m*$,s[6]=p*y+x*X+g*Y+m*q,s[10]=p*T+x*I+g*O+m*ut,s[14]=p*F+x*G+g*L+m*W,s[3]=M*A+E*z+S*D+C*$,s[7]=M*y+E*X+S*Y+C*q,s[11]=M*T+E*I+S*O+C*ut,s[15]=M*F+E*G+S*L+C*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],x=t[7],g=t[11],m=t[15],M=l*u-c*f,E=o*u-c*d,S=o*f-l*d,C=a*u-c*h,A=a*f-l*h,y=a*d-o*h;return e*(x*M-g*E+m*S)-i*(p*M-g*C+m*A)+r*(p*E-x*C+m*y)-s*(p*S-x*A+g*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=e*o-i*a,E=e*l-r*a,S=e*c-s*a,C=i*l-r*o,A=i*c-s*o,y=r*c-s*l,T=h*x-d*p,F=h*g-f*p,z=h*m-u*p,X=d*g-f*x,I=d*m-u*x,G=f*m-u*g,D=M*G-E*I+S*X+C*z-A*F+y*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/D;return t[0]=(o*G-l*I+c*X)*Y,t[1]=(r*I-i*G-s*X)*Y,t[2]=(x*y-g*A+m*C)*Y,t[3]=(f*A-d*y-u*C)*Y,t[4]=(l*z-a*G-c*F)*Y,t[5]=(e*G-r*z+s*F)*Y,t[6]=(g*S-p*y-m*E)*Y,t[7]=(h*y-f*S+u*E)*Y,t[8]=(a*I-o*z+c*T)*Y,t[9]=(i*z-e*I-s*T)*Y,t[10]=(p*A-x*S+m*M)*Y,t[11]=(d*S-h*A-u*M)*Y,t[12]=(o*F-a*X-l*T)*Y,t[13]=(e*X-i*F+r*T)*Y,t[14]=(x*E-p*C-g*M)*Y,t[15]=(h*C-d*E+f*M)*Y,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,f=s*c,u=s*h,p=s*d,x=a*h,g=a*d,m=o*d,M=l*c,E=l*h,S=l*d,C=i.x,A=i.y,y=i.z;return r[0]=(1-(x+m))*C,r[1]=(u+S)*C,r[2]=(p-E)*C,r[3]=0,r[4]=(u-S)*A,r[5]=(1-(f+m))*A,r[6]=(g+M)*A,r[7]=0,r[8]=(p+E)*y,r[9]=(g-M)*y,r[10]=(1-(f+x))*y,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=Va.set(r[0],r[1],r[2]).length(),o=Va.set(r[4],r[5],r[6]).length(),l=Va.set(r[8],r[9],r[10]).length();s<0&&(a=-a),gr.copy(this);let c=1/a,h=1/o,d=1/l;return gr.elements[0]*=c,gr.elements[1]*=c,gr.elements[2]*=c,gr.elements[4]*=h,gr.elements[5]*=h,gr.elements[6]*=h,gr.elements[8]*=d,gr.elements[9]*=d,gr.elements[10]*=d,e.setFromRotationMatrix(gr),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,r,s,a,o=or,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(i-r),f=(e+t)/(e-t),u=(i+r)/(i-r),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===or)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===co)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=or,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-r),f=-(e+t)/(e-t),u=-(i+r)/(i-r),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===or)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===co)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};eh.prototype.isMatrix4=!0;var rn=eh,Va=new et,gr=new rn,sx=new et(0,0,0),ax=new et(1,1,1),Ls=new et,Xc=new et,Ji=new et,Op=new rn,Bp=new Gi,Br=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],f=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Op.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Op,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bp.setFromEuler(this),this.setFromQuaternion(Bp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Br.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ox=0,Hp=new et,Wa=new Gi,os=new rn,Yc=new et,Qo=new et,lx=new et,cx=new Gi,Gp=new et(1,0,0),Vp=new et(0,1,0),Wp=new et(0,0,1),Xp={type:"added"},ux={type:"removed"},Xa={type:"childadded",child:null},ad={type:"childremoved",child:null},Ln=class n extends Or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new et,e=new Br,i=new Gi,r=new et(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rn},normalMatrix:{value:new Le}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wa.setFromAxisAngle(t,e),this.quaternion.multiply(Wa),this}rotateOnWorldAxis(t,e){return Wa.setFromAxisAngle(t,e),this.quaternion.premultiply(Wa),this}rotateX(t){return this.rotateOnAxis(Gp,t)}rotateY(t){return this.rotateOnAxis(Vp,t)}rotateZ(t){return this.rotateOnAxis(Wp,t)}translateOnAxis(t,e){return Hp.copy(t).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gp,t)}translateY(t){return this.translateOnAxis(Vp,t)}translateZ(t){return this.translateOnAxis(Wp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yc.copy(t):Yc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Qo,Yc,this.up):os.lookAt(Yc,Qo,this.up),this.quaternion.setFromRotationMatrix(os),r&&(os.extractRotation(r.matrixWorld),Wa.setFromRotationMatrix(os),this.quaternion.premultiply(Wa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(we("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xp),Xa.child=t,this.dispatchEvent(Xa),Xa.child=null):we("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ux),ad.child=t,this.dispatchEvent(ad),ad.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xp),Xa.child=t,this.dispatchEvent(Xa),Xa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,t,lx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,cx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ln.DEFAULT_UP=new et(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pt=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},hx={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hx)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},Kc={h:0,s:0,l:0};function od(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ie=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,je.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=je.workingColorSpace){return this.r=t,this.g=e,this.b=i,je.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=je.workingColorSpace){if(t=ex(t,1),e=qe(e,0,1),i=qe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=od(a,s,t+1/3),this.g=od(a,s,t),this.b=od(a,s,t-1/3)}return je.colorSpaceToWorking(this,r),this}setStyle(t,e=gi){function i(s){s!==void 0&&parseFloat(s)<1&&Re("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Re("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gi){let i=rg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=ao(t.r),this.g=ao(t.g),this.b=ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gi){return je.workingToColorSpace(bi.copy(this),t),Math.round(qe(bi.r*255,0,255))*65536+Math.round(qe(bi.g*255,0,255))*256+Math.round(qe(bi.b*255,0,255))}getHexString(t=gi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=je.workingColorSpace){je.workingToColorSpace(bi.copy(this),e);let i=bi.r,r=bi.g,s=bi.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=je.workingColorSpace){return je.workingToColorSpace(bi.copy(this),e),t.r=bi.r,t.g=bi.g,t.b=bi.b,t}getStyle(t=gi){je.workingToColorSpace(bi.copy(this),t);let e=bi.r,i=bi.g,r=bi.b;return t!==gi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(Kc);let i=ed(zs.h,Kc.h,e),r=ed(zs.s,Kc.s,e),s=ed(zs.l,Kc.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new ie;ie.NAMES=rg;var Os=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ie(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hr=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Br,this.environmentIntensity=1,this.environmentRotation=new Br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yr=new et,ls=new et,ld=new et,cs=new et,Ya=new et,Ka=new et,Yp=new et,cd=new et,ud=new et,hd=new et,fd=new Fn,dd=new Fn,pd=new Fn,fs=class n{constructor(t=new et,e=new et,i=new et){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),yr.subVectors(t,e),r.cross(yr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){yr.subVectors(r,e),ls.subVectors(i,e),ld.subVectors(t,e);let a=yr.dot(yr),o=yr.dot(ls),l=yr.dot(ld),c=ls.dot(ls),h=ls.dot(ld),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-u-p,p,u)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,i,r,s,a,o,l){return this.getBarycoord(t,e,i,r,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(t,e,i,r,s,a){return fd.setScalar(0),dd.setScalar(0),pd.setScalar(0),fd.fromBufferAttribute(t,e),dd.fromBufferAttribute(t,i),pd.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(fd,s.x),a.addScaledVector(dd,s.y),a.addScaledVector(pd,s.z),a}static isFrontFacing(t,e,i,r){return yr.subVectors(i,e),ls.subVectors(t,e),yr.cross(ls).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yr.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),yr.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,o;Ya.subVectors(r,i),Ka.subVectors(s,i),cd.subVectors(t,i);let l=Ya.dot(cd),c=Ka.dot(cd);if(l<=0&&c<=0)return e.copy(i);ud.subVectors(t,r);let h=Ya.dot(ud),d=Ka.dot(ud);if(h>=0&&d<=h)return e.copy(r);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ya,a);hd.subVectors(t,s);let u=Ya.dot(hd),p=Ka.dot(hd);if(p>=0&&u<=p)return e.copy(s);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Ka,o);let g=h*p-u*d;if(g<=0&&d-h>=0&&u-p>=0)return Yp.subVectors(s,r),o=(d-h)/(d-h+(u-p)),e.copy(r).addScaledVector(Yp,o);let m=1/(g+x+f);return a=x*m,o=f*m,e.copy(i).addScaledVector(Ya,a).addScaledVector(Ka,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vi=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(xr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(xr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=xr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xr):xr.fromBufferAttribute(s,a),xr.applyMatrix4(t.matrixWorld),this.expandByPoint(xr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zc.copy(i.boundingBox)),Zc.applyMatrix4(t.matrixWorld),this.union(Zc)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xr),xr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tl),qc.subVectors(this.max,tl),Za.subVectors(t.a,tl),qa.subVectors(t.b,tl),Ja.subVectors(t.c,tl),Ns.subVectors(qa,Za),Us.subVectors(Ja,qa),ua.subVectors(Za,Ja);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-ua.z,ua.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,ua.z,0,-ua.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-ua.y,ua.x,0];return!md(e,Za,qa,Ja,qc)||(e=[1,0,0,0,1,0,0,0,1],!md(e,Za,qa,Ja,qc))?!1:(Jc.crossVectors(Ns,Us),e=[Jc.x,Jc.y,Jc.z],md(e,Za,qa,Ja,qc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(us),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},us=[new et,new et,new et,new et,new et,new et,new et,new et],xr=new et,Zc=new Vi,Za=new et,qa=new et,Ja=new et,Ns=new et,Us=new et,ua=new et,tl=new et,qc=new et,Jc=new et,ha=new et;function md(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ha.fromArray(n,s);let o=r.x*Math.abs(ha.x)+r.y*Math.abs(ha.y)+r.z*Math.abs(ha.z),l=t.dot(ha),c=e.dot(ha),h=i.dot(ha);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qn=new et,$c=new wt,fx=0,Hn=class extends Or{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=l0,this.updateRanges=[],this.gpuType=hr,this.version=0,this._normalizationScale=t!==void 0?Vh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$c.fromBufferAttribute(this,e),$c.applyMatrix3(t),this.setXY(e,$c.x,$c.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix3(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.applyMatrix4(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.applyNormalMatrix(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qn.fromBufferAttribute(this,e),Qn.transformDirection(t),this.setXYZ(e,Qn.x,Qn.y,Qn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ng(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ig(t,this.array)}};var xl=class extends Hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vl=class extends Hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ke=class extends Hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},dx=new Vi,el=new et,gd=new et,gs=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dx.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;el.subVectors(t,this.center);let e=el.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(el,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(el.copy(t.center).add(gd)),this.expandByPoint(el.copy(t.center).sub(gd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},px=0,ar=new rn,yd=new Ln,$a=new et,$i=new Vi,nl=new Vi,hi=new et,An=class n extends Or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qy(t)?vl:xl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Le().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ar.makeRotationFromQuaternion(t),this.applyMatrix4(ar),this}rotateX(t){return ar.makeRotationX(t),this.applyMatrix4(ar),this}rotateY(t){return ar.makeRotationY(t),this.applyMatrix4(ar),this}rotateZ(t){return ar.makeRotationZ(t),this.applyMatrix4(ar),this}translate(t,e,i){return ar.makeTranslation(t,e,i),this.applyMatrix4(ar),this}scale(t,e,i){return ar.makeScale(t,e,i),this.applyMatrix4(ar),this}lookAt(t){return yd.lookAt(t),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($a).negate(),this.translate($a.x,$a.y,$a.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];$i.setFromBufferAttribute(s),this.morphTargetsRelative?(hi.addVectors(this.boundingBox.min,$i.min),this.boundingBox.expandByPoint(hi),hi.addVectors(this.boundingBox.max,$i.max),this.boundingBox.expandByPoint(hi)):(this.boundingBox.expandByPoint($i.min),this.boundingBox.expandByPoint($i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&we('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let i=this.boundingSphere.center;if($i.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];nl.setFromBufferAttribute(o),this.morphTargetsRelative?(hi.addVectors($i.min,nl.min),$i.expandByPoint(hi),hi.addVectors($i.max,nl.max),$i.expandByPoint(hi)):($i.expandByPoint(nl.min),$i.expandByPoint(nl.max))}$i.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)hi.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(hi));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hi.fromBufferAttribute(o,c),l&&($a.fromBufferAttribute(t,c),hi.add($a)),r=Math.max(r,i.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&we('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){we("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new et,l[F]=new et;let h=new et,d=new et,f=new et,u=new wt,p=new wt,x=new wt,g=new et,m=new et;function M(F,z,X){c[F]=c[z]=c[X]=1,h.fromBufferAttribute(i,F),d.fromBufferAttribute(i,z),f.fromBufferAttribute(i,X),u.fromBufferAttribute(s,F),p.fromBufferAttribute(s,z),x.fromBufferAttribute(s,X),d.sub(h),f.sub(h),p.sub(u),x.sub(u);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(I),o[F].add(g),o[z].add(g),o[X].add(g),l[F].add(m),l[z].add(m),l[X].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let F=0,z=E.length;F<z;++F){let X=E[F],I=X.start,G=X.count;for(let D=I,Y=I+G;D<Y;D+=3)M(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let S=new et,C=new et,A=new et,y=new et;function T(F){A.fromBufferAttribute(r,F),y.copy(A);let z=o[F];S.copy(z),S.sub(A.multiplyScalar(A.dot(z))).normalize(),C.crossVectors(y,z);let I=C.dot(l[F])<0?-1:1;a.setXYZW(F,S.x,S.y,S.z,I)}for(let F=0,z=i.count;F<z;++F)c[F]&&T(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let r=new et,s=new et,a=new et,o=new et,l=new et,c=new et,h=new et,d=new et;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);r.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[u++]}return new Hn(f,h,d)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_l=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=l0,this.updateRanges=[],this.version=0,this.uuid=qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Kp(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=qs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ci=new et,mo=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?Vh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ci.fromBufferAttribute(this,e),Ci.applyMatrix4(t),this.setXYZ(e,Ci.x,Ci.y,Ci.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ci.fromBufferAttribute(this,e),Ci.applyNormalMatrix(t),this.setXYZ(e,Ci.x,Ci.y,Ci.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ci.fromBufferAttribute(this,e),Ci.transformDirection(t),this.setXYZ(e,Ci.x,Ci.y,Ci.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){gl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){gl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ng(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ig(t,this.data.array)}},xd=new et,mx=new et,gx=new Le,vr=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=xd.subVectors(i,e).cross(mx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(xd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gx.getNormalMatrix(t),r=this.coplanarPoint(xd).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yx=0,_r=class extends Or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=Eo,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wd,this.blendDst=Xd,this.blendEquation=_a,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_u,this.stencilZFail=_u,this.stencilZPass=_u,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Re(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new vr().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bs=class extends _r{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ja,il=new et,Qa=new et,to=new et,eo=new wt,rl=new wt,sg=new rn,jc=new et,sl=new et,Qc=new et,Zp=new wt,vd=new wt,qp=new wt,pa=class extends Ln{constructor(t=new Bs){if(super(),this.isSprite=!0,this.type="Sprite",ja===void 0){ja=new An;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _l(e,5);ja.setIndex([0,1,2,0,2,3]),ja.setAttribute("position",new mo(i,3,0,!1)),ja.setAttribute("uv",new mo(i,2,3,!1))}this.geometry=ja,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&we('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qa.setFromMatrixScale(this.matrixWorld),sg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qa.multiplyScalar(-to.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;tu(jc.set(-.5,-.5,0),to,a,Qa,r,s),tu(sl.set(.5,-.5,0),to,a,Qa,r,s),tu(Qc.set(.5,.5,0),to,a,Qa,r,s),Zp.set(0,0),vd.set(1,0),qp.set(1,1);let o=t.ray.intersectTriangle(jc,sl,Qc,!1,il);if(o===null&&(tu(sl.set(-.5,.5,0),to,a,Qa,r,s),vd.set(0,1),o=t.ray.intersectTriangle(jc,Qc,sl,!1,il),o===null))return;let l=t.ray.origin.distanceTo(il);l<t.near||l>t.far||e.push({distance:l,point:il.clone(),uv:fs.getInterpolation(il,jc,sl,Qc,Zp,vd,qp,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function tu(n,t,e,i,r,s){eo.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(rl.x=s*eo.x-r*eo.y,rl.y=r*eo.x+s*eo.y):rl.copy(eo),n.copy(t),n.x+=rl.x,n.y+=rl.y,n.applyMatrix4(sg)}var hs=new et,_d=new et,eu=new et,nu=new et,go=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){_d.copy(t).add(e).multiplyScalar(.5),eu.copy(e).sub(t).normalize(),nu.copy(this.origin).sub(_d);let s=t.distanceTo(e)*.5,a=-this.direction.dot(eu),o=nu.dot(this.direction),l=-nu.dot(eu),c=nu.lengthSq(),h=Math.abs(1-a*a),d,f,u,p;if(h>0)if(d=a*l-o,f=a*o-l,p=s*h,d>=0)if(f>=-p)if(f<=p){let x=1/h;d*=x,f*=x,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(_d).addScaledVector(eu,f),u}intersectSphere(t,e){if(t.radius<0)return null;hs.subVectors(t.center,this.origin);let i=hs.dot(this.direction),r=hs.dot(hs)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,M=i.y-a.y,E=i.z-a.z,S=Math.abs(l),C=Math.abs(c),A=Math.abs(h),y,T,F,z,X,I,G,D,Y,O,L,$;if(S>=C&&S>=A?(F=l,I=d,Y=p,$=m,l>=0?(y=c,T=h,z=f,X=u,G=x,D=g,O=M,L=E):(y=h,T=c,z=u,X=f,G=g,D=x,O=E,L=M)):C>=A?(F=c,I=f,Y=x,$=M,c>=0?(y=h,T=l,z=u,X=d,G=g,D=p,O=E,L=m):(y=l,T=h,z=d,X=u,G=p,D=g,O=m,L=E)):(F=h,I=u,Y=g,$=E,h>=0?(y=l,T=c,z=d,X=f,G=p,D=x,O=m,L=M):(y=c,T=l,z=f,X=d,G=x,D=p,O=M,L=m)),F===0)return null;let q=y/F,ut=T/F,W=1/F,lt=z-q*I,Ut=X-ut*I,ct=G-q*Y,yt=D-ut*Y,Et=O-q*$,Ct=L-ut*$,Mt=Et*yt-Ct*ct,bt=lt*Ct-Ut*Et,Zt=ct*Ut-yt*lt;if(r){if(Mt<0||bt<0||Zt<0)return null}else if((Mt<0||bt<0||Zt<0)&&(Mt>0||bt>0||Zt>0))return null;let re=Mt+bt+Zt;if(re===0)return null;let Ee=W*(Mt*I+bt*Y+Zt*$);return(re>0?Ee<0:Ee>0)?null:this.at(Ee/re,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends _r{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jp=new rn,fa=new go,iu=new gs,$p=new et,ru=new et,su=new et,au=new et,Md=new et,ou=new et,jp=new et,lu=new et,ee=class extends Ln{constructor(t=new An,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){ou.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Md.fromBufferAttribute(d,t),a?ou.addScaledVector(Md,h):ou.addScaledVector(Md.sub(e),h))}e.add(ou)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),iu.copy(i.boundingSphere),iu.applyMatrix4(s),fa.copy(t.ray).recast(t.near),!(iu.containsPoint(fa.origin)===!1&&(fa.intersectSphere(iu,$p)===null||fa.origin.distanceToSquared($p)>(t.far-t.near)**2))&&(Jp.copy(s).invert(),fa.copy(t.ray).applyMatrix4(Jp),!(i.boundingBox!==null&&fa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fa)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],M=Math.max(g.start,u.start),E=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let S=M,C=E;S<C;S+=3){let A=o.getX(S),y=o.getX(S+1),T=o.getX(S+2);r=cu(this,m,t,i,c,h,d,A,y,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let M=o.getX(g),E=o.getX(g+1),S=o.getX(g+2);r=cu(this,a,t,i,c,h,d,M,E,S),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],M=Math.max(g.start,u.start),E=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let S=M,C=E;S<C;S+=3){let A=S,y=S+1,T=S+2;r=cu(this,m,t,i,c,h,d,A,y,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let M=g,E=g+1,S=g+2;r=cu(this,a,t,i,c,h,d,M,E,S),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function xx(n,t,e,i,r,s,a,o){let l;if(t.side===si?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,t.side===Ks,o),l===null)return null;lu.copy(o),lu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(lu);return c<e.near||c>e.far?null:{distance:c,point:lu.clone(),object:n}}function cu(n,t,e,i,r,s,a,o,l,c){n.getVertexPosition(o,ru),n.getVertexPosition(l,su),n.getVertexPosition(c,au);let h=xx(n,t,e,i,ru,su,au,jp);if(h){let d=new et;fs.getBarycoord(jp,ru,su,au,d),r&&(h.uv=fs.getInterpolatedAttribute(r,o,l,c,d,new wt)),s&&(h.uv1=fs.getInterpolatedAttribute(s,o,l,c,d,new wt)),a&&(h.normal=fs.getInterpolatedAttribute(a,o,l,c,d,new et),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new et,materialIndex:0};fs.getNormal(ru,su,au,f.normal),h.face=f,h.barycoord=d}return h}var Ml=class extends Ii{constructor(t=null,e=1,i=1,r,s,a,o,l,c=fi,h=fi,d,f){super(null,a,o,l,c,h,r,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yo=class extends Hn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},no=new rn,Qp=new rn,uu=[],tm=new Vi,vx=new rn,al=new ee,ol=new gs,Di=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,vx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,no),tm.copy(t.boundingBox).applyMatrix4(no),this.boundingBox.union(tm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,no),ol.copy(t.boundingSphere).applyMatrix4(no),this.boundingSphere.union(ol)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(al.geometry=this.geometry,al.material=this.material,al.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ol.copy(this.boundingSphere),ol.applyMatrix4(i),t.ray.intersectsSphere(ol)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,no),Qp.multiplyMatrices(i,no),al.matrixWorld=Qp,al.raycast(t,uu);for(let a=0,o=uu.length;a<o;a++){let l=uu[a];l.instanceId=s,l.object=this,e.push(l)}uu.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ml(new Float32Array(r*this.count),r,this.count,ch,hr));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},da=new gs,_x=new wt(.5,.5),hu=new et,Hs=class{constructor(t=new vr,e=new vr,i=new vr,r=new vr,s=new vr,a=new vr){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=or,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],p=s[8],x=s[9],g=s[10],m=s[11],M=s[12],E=s[13],S=s[14],C=s[15];if(r[0].setComponents(c-a,u-h,m-p,C-M).normalize(),r[1].setComponents(c+a,u+h,m+p,C+M).normalize(),r[2].setComponents(c+o,u+d,m+x,C+E).normalize(),r[3].setComponents(c-o,u-d,m-x,C-E).normalize(),i)r[4].setComponents(l,f,g,S).normalize(),r[5].setComponents(c-l,u-f,m-g,C-S).normalize();else if(r[4].setComponents(c-l,u-f,m-g,C-S).normalize(),e===or)r[5].setComponents(c+l,u+f,m+g,C+S).normalize();else if(e===co)r[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),da.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),da.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(da)}intersectsSprite(t){da.center.set(0,0,0);let e=_x.distanceTo(t.center);return da.radius=.7071067811865476+e,da.applyMatrix4(t.matrixWorld),this.intersectsSphere(da)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(hu.x=r.normal.x>0?t.max.x:t.min.x,hu.y=r.normal.y>0?t.max.y:t.min.y,hu.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(hu)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},em=new rn,Lu=class n{constructor(){this.coordinateSystem=or,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];em.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Hs),i[r].setFromProjectionMatrix(em,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Hs),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xo=class extends _r{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nm=new rn,kd=new go,fu=new gs,du=new et,bl=class extends Ln{constructor(t=new An,e=new xo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fu.copy(i.boundingSphere),fu.applyMatrix4(r),fu.radius+=s,t.ray.intersectsSphere(fu)===!1)return;nm.copy(r).invert(),kd.copy(t.ray).applyMatrix4(nm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=f,x=u;p<x;p++){let g=c.getX(p);du.fromBufferAttribute(d,g),im(du,g,l,r,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=f,x=u;p<x;p++)du.fromBufferAttribute(d,p),im(du,p,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function im(n,t,e,i,r,s,a){let o=kd.distanceSqToPoint(n);if(o<e){let l=new et;kd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Sl=class extends Ii{constructor(t=[],e=Ma,i,r,s,a,o,l,c,h){super(t,e,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ma=class extends Ii{constructor(t,e,i,r,s,a,o,l,c){super(t,e,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends Ii{constructor(t,e,i=Mr,r,s,a,o=fi,l=fi,c,h=ms,d=1){if(h!==ms&&h!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},El=class extends ys{constructor(t,e=Mr,i=Ma,r,s,a=fi,o=fi,l,c=ms){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tl=class extends Ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ri=class n extends An{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,r,a,2),p("x","z","y",1,-1,t,i,-e,r,a,3),p("x","y","z",1,-1,t,e,i,r,s,4),p("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2));function p(x,g,m,M,E,S,C,A,y,T,F){let z=S/y,X=C/T,I=S/2,G=C/2,D=A/2,Y=y+1,O=T+1,L=0,$=0,q=new et;for(let ut=0;ut<O;ut++){let W=ut*X-G;for(let lt=0;lt<Y;lt++){let Ut=lt*z-I;q[x]=Ut*M,q[g]=W*E,q[m]=D,c.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=A>0?1:-1,h.push(q.x,q.y,q.z),d.push(lt/y),d.push(1-ut/T),L+=1}}for(let ut=0;ut<T;ut++)for(let W=0;W<y;W++){let lt=f+W+Y*ut,Ut=f+W+Y*(ut+1),ct=f+(W+1)+Y*(ut+1),yt=f+(W+1)+Y*ut;l.push(lt,Ut,yt),l.push(Ut,ct,yt),$+=6}o.addGroup(u,$,F),u+=$,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lr=class n extends An{constructor(t=1,e=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,p=i*2+s,x=r+1,g=new et,m=new et;for(let M=0;M<=p;M++){let E=0,S=0,C=0,A=0;if(M<=i){let F=M/i,z=F*Math.PI/2;S=-h-t*Math.cos(z),C=t*Math.sin(z),A=-t*Math.cos(z),E=F*d}else if(M<=i+s){let F=(M-i)/s;S=-h+F*e,C=t,A=0,E=d+F*f}else{let F=(M-i-s)/i,z=F*Math.PI/2;S=h+t*Math.sin(z),C=t*Math.cos(z),A=t*Math.sin(z),E=d+f+F*d}let y=Math.max(0,Math.min(1,E/u)),T=0;M===0?T=.5/r:M===p&&(T=-.5/r);for(let F=0;F<=r;F++){let z=F/r,X=z*Math.PI*2,I=Math.sin(X),G=Math.cos(X);m.x=-C*G,m.y=S,m.z=C*I,o.push(m.x,m.y,m.z),g.set(-C*G,A,C*I),g.normalize(),l.push(g.x,g.y,g.z),c.push(z+T,y)}if(M>0){let F=(M-1)*x;for(let z=0;z<r;z++){let X=F+z,I=F+z+1,G=M*x+z,D=M*x+z+1;a.push(X,I,G),a.push(I,D,G)}}}this.setIndex(a),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gr=class n extends An{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new et,h=new wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*r;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cn=class n extends An{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],f=[],u=[],p=0,x=[],g=i/2,m=0;M(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ke(d,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(u,2));function M(){let S=new et,C=new et,A=0,y=(e-t)/i;for(let T=0;T<=s;T++){let F=[],z=T/s,X=z*(e-t)+t;for(let I=0;I<=r;I++){let G=I/r,D=G*l+o,Y=Math.sin(D),O=Math.cos(D);C.x=X*Y,C.y=-z*i+g,C.z=X*O,d.push(C.x,C.y,C.z),S.set(Y,y,O).normalize(),f.push(S.x,S.y,S.z),u.push(G,1-z),F.push(p++)}x.push(F)}for(let T=0;T<r;T++)for(let F=0;F<s;F++){let z=x[F][T],X=x[F+1][T],I=x[F+1][T+1],G=x[F][T+1];(t>0||F!==0)&&(h.push(z,X,G),A+=3),(e>0||F!==s-1)&&(h.push(X,I,G),A+=3)}c.addGroup(m,A,0),m+=A}function E(S){let C=p,A=new wt,y=new et,T=0,F=S===!0?t:e,z=S===!0?1:-1;for(let I=1;I<=r;I++)d.push(0,g*z,0),f.push(0,z,0),u.push(.5,.5),p++;let X=p;for(let I=0;I<=r;I++){let D=I/r*l+o,Y=Math.cos(D),O=Math.sin(D);y.x=F*O,y.y=g*z,y.z=F*Y,d.push(y.x,y.y,y.z),f.push(0,z,0),A.x=Y*.5+.5,A.y=O*.5*z+.5,u.push(A.x,A.y),p++}for(let I=0;I<r;I++){let G=C+I,D=X+I;S===!0?h.push(D,D+1,G):h.push(D+1,D,G),T+=3}c.addGroup(m,T,S===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wn=class n extends Cn{constructor(t=1,e=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Al=class n extends An{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(s.slice(),3)),this.setAttribute("uv",new ke(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let E=new et,S=new et,C=new et;for(let A=0;A<e.length;A+=3)u(e[A+0],E),u(e[A+1],S),u(e[A+2],C),l(E,S,C,M)}function l(M,E,S,C){let A=C+1,y=[];for(let T=0;T<=A;T++){y[T]=[];let F=M.clone().lerp(S,T/A),z=E.clone().lerp(S,T/A),X=A-T;for(let I=0;I<=X;I++)I===0&&T===A?y[T][I]=F:y[T][I]=F.clone().lerp(z,I/X)}for(let T=0;T<A;T++)for(let F=0;F<2*(A-T)-1;F++){let z=Math.floor(F/2);F%2===0?(f(y[T][z+1]),f(y[T+1][z]),f(y[T][z])):(f(y[T][z+1]),f(y[T+1][z+1]),f(y[T+1][z]))}}function c(M){let E=new et;for(let S=0;S<s.length;S+=3)E.x=s[S+0],E.y=s[S+1],E.z=s[S+2],E.normalize().multiplyScalar(M),s[S+0]=E.x,s[S+1]=E.y,s[S+2]=E.z}function h(){let M=new et;for(let E=0;E<s.length;E+=3){M.x=s[E+0],M.y=s[E+1],M.z=s[E+2];let S=g(M)/2/Math.PI+.5,C=m(M)/Math.PI+.5;a.push(S,1-C)}p(),d()}function d(){for(let M=0;M<a.length;M+=6){let E=a[M+0],S=a[M+2],C=a[M+4],A=Math.max(E,S,C),y=Math.min(E,S,C);A>.9&&y<.1&&(E<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function u(M,E){let S=M*3;E.x=t[S+0],E.y=t[S+1],E.z=t[S+2]}function p(){let M=new et,E=new et,S=new et,C=new et,A=new wt,y=new wt,T=new wt;for(let F=0,z=0;F<s.length;F+=9,z+=6){M.set(s[F+0],s[F+1],s[F+2]),E.set(s[F+3],s[F+4],s[F+5]),S.set(s[F+6],s[F+7],s[F+8]),A.set(a[z+0],a[z+1]),y.set(a[z+2],a[z+3]),T.set(a[z+4],a[z+5]),C.copy(M).add(E).add(S).divideScalar(3);let X=g(C);x(A,z+0,M,X),x(y,z+2,E,X),x(T,z+4,S,X)}}function x(M,E,S,C){C<0&&M.x===1&&(a[E]=M.x-1),S.x===0&&S.z===0&&(a[E]=C/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},cr=class n extends Al{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ji=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],f=i[r+1]-h,u=(a-h)/f;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=e||(a.isVector2?new wt:new et);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new et,r=[],s=[],a=[],o=new et,l=new rn;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new et)}s[0]=new et,a[0]=new et;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(qe(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(qe(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],u*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},vo=class extends ji{constructor(t=0,e=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new wt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zu=class extends vo{constructor(t,e,i,r,s,a){super(t,e,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function u0(){let n=0,t=0,e=0,i=0;function r(s,a,o,l){n=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,r(a,o,f,u)},calc:function(s){let a=s*s,o=a*s;return n+t*s+e*a+i*o}}}var rm=new et,sm=new et,bd=new u0,Sd=new u0,Ed=new u0,Nu=class extends ji{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new et){let i=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(sm.subVectors(r[0],r[1]).add(r[0]),c=sm);let d=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(rm.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=rm),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),bd.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,x,g),Sd.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,x,g),Ed.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(bd.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Sd.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Ed.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(bd.calc(l),Sd.calc(l),Ed.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new et().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function am(n,t,e,i,r){let s=(i-t)*.5,a=(r-e)*.5,o=n*n,l=n*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*n+e}function Mx(n,t){let e=1-n;return e*e*t}function bx(n,t){return 2*(1-n)*n*t}function Sx(n,t){return n*n*t}function ul(n,t,e,i){return Mx(n,t)+bx(n,e)+Sx(n,i)}function Ex(n,t){let e=1-n;return e*e*e*t}function Tx(n,t){let e=1-n;return 3*e*e*n*t}function Ax(n,t){return 3*(1-n)*n*n*t}function wx(n,t){return n*n*n*t}function hl(n,t,e,i,r){return Ex(n,t)+Tx(n,e)+Ax(n,i)+wx(n,r)}var wl=class extends ji{constructor(t=new wt,e=new wt,i=new wt,r=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new wt){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(hl(t,r.x,s.x,a.x,o.x),hl(t,r.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uu=class extends ji{constructor(t=new et,e=new et,i=new et,r=new et){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new et){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(hl(t,r.x,s.x,a.x,o.x),hl(t,r.y,s.y,a.y,o.y),hl(t,r.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rl=class extends ji{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fu=class extends ji{constructor(t=new et,e=new et){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends ji{constructor(t=new wt,e=new wt,i=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new wt){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(ul(t,r.x,s.x,a.x),ul(t,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ou=class extends ji{constructor(t=new et,e=new et,i=new et){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new et){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(ul(t,r.x,s.x,a.x),ul(t,r.y,s.y,a.y),ul(t,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends ji{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let i=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(am(o,l.x,c.x,h.x,d.x),am(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new wt().fromArray(r))}return this}},Id=Object.freeze({__proto__:null,ArcCurve:zu,CatmullRomCurve3:Nu,CubicBezierCurve:wl,CubicBezierCurve3:Uu,EllipseCurve:vo,LineCurve:Rl,LineCurve3:Fu,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:Ou,SplineCurve:kl}),Bu=class extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Id[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Id[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Il=class extends Bu{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Rl(this.currentPoint.clone(),new wt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Cl(this.currentPoint.clone(),new wt(t,e),new wt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,a){let o=new wl(this.currentPoint.clone(),new wt(t,e),new wt(i,r),new wt(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new kl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,r,s,a),this}absarc(t,e,i,r,s,a){return this.absellipse(t,e,i,i,r,s,a),this}ellipse(t,e,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,a,o,l),this}absellipse(t,e,i,r,s,a,o,l){let c=new vo(t,e,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xs=class extends Il{constructor(t){super(t),this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Il().fromJSON(r))}return this}};function Rx(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,s=ag(n,0,r,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=Dx(n,t,s,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<r;f+=e){let u=n[f],p=n[f+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Pl(s,a,e,o,l,c,0),a}function ag(n,t,e,i,r){let s;if(r===Wx(n,t,e,i)>0)for(let a=t;a<e;a+=i)s=om(a/i|0,n[a],n[a+1],s);else for(let a=e-i;a>=t;a-=i)s=om(a/i|0,n[a],n[a+1],s);return s&&_o(s,s.next)&&(Ll(s),s=s.next),s}function ga(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(_o(e,e.next)||Bn(e.prev,e,e.next)===0)){if(Ll(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Pl(n,t,e,i,r,s,a){if(!n)return;!a&&s&&Fx(n,i,r,s);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?kx(n,i,r,s):Cx(n)){t.push(l.i,n.i,c.i),Ll(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Ix(ga(n),t),Pl(n,t,e,i,r,s,2)):a===2&&Px(n,t,e,i,r,s):Pl(ga(n),t,e,i,r,s,1);break}}}function Cx(n){let t=n.prev,e=n,i=n.next;if(Bn(t,e,i)>=0)return!1;let r=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(r,s,a),d=Math.min(o,l,c),f=Math.max(r,s,a),u=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&ll(r,o,s,l,a,c,p.x,p.y)&&Bn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function kx(n,t,e,i){let r=n.prev,s=n,a=n.next;if(Bn(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,f=a.y,u=Math.min(o,l,c),p=Math.min(h,d,f),x=Math.max(o,l,c),g=Math.max(h,d,f),m=Pd(u,p,t,e,i),M=Pd(x,g,t,e,i),E=n.prevZ,S=n.nextZ;for(;E&&E.z>=m&&S&&S.z<=M;){if(E.x>=u&&E.x<=x&&E.y>=p&&E.y<=g&&E!==r&&E!==a&&ll(o,h,l,d,c,f,E.x,E.y)&&Bn(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=u&&S.x<=x&&S.y>=p&&S.y<=g&&S!==r&&S!==a&&ll(o,h,l,d,c,f,S.x,S.y)&&Bn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=m;){if(E.x>=u&&E.x<=x&&E.y>=p&&E.y<=g&&E!==r&&E!==a&&ll(o,h,l,d,c,f,E.x,E.y)&&Bn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=M;){if(S.x>=u&&S.x<=x&&S.y>=p&&S.y<=g&&S!==r&&S!==a&&ll(o,h,l,d,c,f,S.x,S.y)&&Bn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Ix(n,t){let e=n;do{let i=e.prev,r=e.next.next;!_o(i,r)&&lg(i,e,e.next,r)&&Dl(i,r)&&Dl(r,i)&&(t.push(i.i,e.i,r.i),Ll(e),Ll(e.next),e=n=r),e=e.next}while(e!==n);return ga(e)}function Px(n,t,e,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hx(a,o)){let l=cg(a,o);a=ga(a,a.next),l=ga(l,l.next),Pl(a,t,e,i,r,s,0),Pl(l,t,e,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Dx(n,t,e,i){let r=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*i,l=s<a-1?t[s+1]*i:n.length,c=ag(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Bx(c))}r.sort(Lx);for(let s=0;s<r.length;s++)e=zx(r[s],e);return e}function Lx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function zx(n,t){let e=Nx(n,t);if(!e)return t;let i=cg(e,n);return ga(i,i.next),ga(e,e.next)}function Nx(n,t){let e=t,i=n.x,r=n.y,s=-1/0,a;if(_o(n,e))return e;do{if(_o(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>s&&(s=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&og(r<c?i:s,r,l,c,r<c?s:i,r,e.x,e.y)){let d=Math.abs(r-e.y)/(i-e.x);Dl(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Ux(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Ux(n,t){return Bn(n.prev,n,t.prev)<0&&Bn(t.next,n,n.next)<0}function Fx(n,t,e,i){let r=n;do r.z===0&&(r.z=Pd(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Ox(r)}function Ox(n){let t,e=1;do{let i=n,r;n=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=a}s.nextZ=null,e*=2}while(t>1);return n}function Pd(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Bx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function og(n,t,e,i,r,s,a,o){return(r-a)*(t-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(r-a)*(i-o)}function ll(n,t,e,i,r,s,a,o){return!(n===a&&t===o)&&og(n,t,e,i,r,s,a,o)}function Hx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Gx(n,t)&&(Dl(n,t)&&Dl(t,n)&&Vx(n,t)&&(Bn(n.prev,n,t.prev)||Bn(n,t.prev,t))||_o(n,t)&&Bn(n.prev,n,n.next)>0&&Bn(t.prev,t,t.next)>0)}function Bn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function _o(n,t){return n.x===t.x&&n.y===t.y}function lg(n,t,e,i){let r=mu(Bn(n,t,e)),s=mu(Bn(n,t,i)),a=mu(Bn(e,i,n)),o=mu(Bn(e,i,t));return!!(r!==s&&a!==o||r===0&&pu(n,e,t)||s===0&&pu(n,i,t)||a===0&&pu(e,n,i)||o===0&&pu(e,t,i))}function pu(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function mu(n){return n>0?1:n<0?-1:0}function Gx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&lg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Dl(n,t){return Bn(n.prev,n,n.next)<0?Bn(n,t,n.next)>=0&&Bn(n,n.prev,t)>=0:Bn(n,t,n.prev)<0||Bn(n,n.next,t)<0}function Vx(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function cg(n,t){let e=Dd(n.i,n.x,n.y),i=Dd(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function om(n,t,e,i){let r=Dd(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ll(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Dd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wx(n,t,e,i){let r=0;for(let s=t,a=e-i;s<e;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Ld=class{static triangulate(t,e,i=2){return Rx(t,e,i)}},ds=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];lm(t),cm(i,t);let a=t.length;e.forEach(lm);for(let l=0;l<e.length;l++)r.push(a),a+=e[l].length,cm(i,e[l]);let o=Ld.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function lm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function cm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ya=class n extends An{constructor(t=new xs([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ke(r,3)),this.setAttribute("uv",new ke(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Xx,E,S=!1,C,A,y,T;if(m){E=m.getSpacedPoints(h),S=!0,f=!1;let vt=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(h,vt),A=new et,y=new et,T=new et}f||(g=0,u=0,p=0,x=0);let F=o.extractPoints(c),z=F.shape,X=F.holes;if(!ds.isClockWise(z)){z=z.reverse();for(let vt=0,Lt=X.length;vt<Lt;vt++){let It=X[vt];ds.isClockWise(It)&&(X[vt]=It.reverse())}}function G(vt){let It=10000000000000001e-36,Vt=vt[0];for(let Ht=1;Ht<=vt.length;Ht++){let be=Ht%vt.length,Qt=vt[be],ve=Qt.x-Vt.x,_e=Qt.y-Vt.y,se=ve*ve+_e*_e,Q=Math.max(Math.abs(Qt.x),Math.abs(Qt.y),Math.abs(Vt.x),Math.abs(Vt.y)),Ke=It*Q*Q;if(se<=Ke){vt.splice(be,1),Ht--;continue}Vt=Qt}}G(z),X.forEach(G);let D=X.length,Y=z;for(let vt=0;vt<D;vt++){let Lt=X[vt];z=z.concat(Lt)}function O(vt,Lt,It){return Lt||we("ExtrudeGeometry: vec does not exist"),vt.clone().addScaledVector(Lt,It)}let L=z.length;function $(vt,Lt,It){let Vt,Ht,be,Qt=vt.x-Lt.x,ve=vt.y-Lt.y,_e=It.x-vt.x,se=It.y-vt.y,Q=Qt*Qt+ve*ve,Ke=Qt*se-ve*_e;if(Math.abs(Ke)>Number.EPSILON){let de=Math.sqrt(Q),Dt=Math.sqrt(_e*_e+se*se),Tt=Lt.x-ve/de,Ge=Lt.y+Qt/de,ue=It.x-se/Dt,pe=It.y+_e/Dt,H=((ue-Tt)*se-(pe-Ge)*_e)/(Qt*se-ve*_e);Vt=Tt+Qt*H-vt.x,Ht=Ge+ve*H-vt.y;let R=Vt*Vt+Ht*Ht;if(R<=2)return new wt(Vt,Ht);be=Math.sqrt(R/2)}else{let de=!1;Qt>Number.EPSILON?_e>Number.EPSILON&&(de=!0):Qt<-Number.EPSILON?_e<-Number.EPSILON&&(de=!0):Math.sign(ve)===Math.sign(se)&&(de=!0),de?(Vt=-ve,Ht=Qt,be=Math.sqrt(Q)):(Vt=Qt,Ht=ve,be=Math.sqrt(Q/2))}return new wt(Vt/be,Ht/be)}let q=[];for(let vt=0,Lt=Y.length,It=Lt-1,Vt=vt+1;vt<Lt;vt++,It++,Vt++)It===Lt&&(It=0),Vt===Lt&&(Vt=0),q[vt]=$(Y[vt],Y[It],Y[Vt]);let ut=[],W,lt=q.concat();for(let vt=0,Lt=D;vt<Lt;vt++){let It=X[vt];W=[];for(let Vt=0,Ht=It.length,be=Ht-1,Qt=Vt+1;Vt<Ht;Vt++,be++,Qt++)be===Ht&&(be=0),Qt===Ht&&(Qt=0),W[Vt]=$(It[Vt],It[be],It[Qt]);ut.push(W),lt=lt.concat(W)}let Ut;if(g===0)Ut=ds.triangulateShape(Y,X);else{let vt=[],Lt=[];for(let It=0;It<g;It++){let Vt=It/g,Ht=u*Math.cos(Vt*Math.PI/2),be=p*Math.sin(Vt*Math.PI/2)+x;for(let Qt=0,ve=Y.length;Qt<ve;Qt++){let _e=O(Y[Qt],q[Qt],be);bt(_e.x,_e.y,-Ht),Vt===0&&vt.push(_e)}for(let Qt=0,ve=D;Qt<ve;Qt++){let _e=X[Qt];W=ut[Qt];let se=[];for(let Q=0,Ke=_e.length;Q<Ke;Q++){let de=O(_e[Q],W[Q],be);bt(de.x,de.y,-Ht),Vt===0&&se.push(de)}Vt===0&&Lt.push(se)}}Ut=ds.triangulateShape(vt,Lt)}let ct=Ut.length,yt=p+x;for(let vt=0;vt<L;vt++){let Lt=f?O(z[vt],lt[vt],yt):z[vt];S?(y.copy(C.normals[0]).multiplyScalar(Lt.x),A.copy(C.binormals[0]).multiplyScalar(Lt.y),T.copy(E[0]).add(y).add(A),bt(T.x,T.y,T.z)):bt(Lt.x,Lt.y,0)}for(let vt=1;vt<=h;vt++)for(let Lt=0;Lt<L;Lt++){let It=f?O(z[Lt],lt[Lt],yt):z[Lt];S?(y.copy(C.normals[vt]).multiplyScalar(It.x),A.copy(C.binormals[vt]).multiplyScalar(It.y),T.copy(E[vt]).add(y).add(A),bt(T.x,T.y,T.z)):bt(It.x,It.y,d/h*vt)}for(let vt=g-1;vt>=0;vt--){let Lt=vt/g,It=u*Math.cos(Lt*Math.PI/2),Vt=p*Math.sin(Lt*Math.PI/2)+x;for(let Ht=0,be=Y.length;Ht<be;Ht++){let Qt=O(Y[Ht],q[Ht],Vt);bt(Qt.x,Qt.y,d+It)}for(let Ht=0,be=X.length;Ht<be;Ht++){let Qt=X[Ht];W=ut[Ht];for(let ve=0,_e=Qt.length;ve<_e;ve++){let se=O(Qt[ve],W[ve],Vt);S?bt(se.x,se.y+E[h-1].y,E[h-1].x+It):bt(se.x,se.y,d+It)}}}Et(),Ct();function Et(){let vt=r.length/3;if(f){let Lt=0,It=L*Lt;for(let Vt=0;Vt<ct;Vt++){let Ht=Ut[Vt];Zt(Ht[2]+It,Ht[1]+It,Ht[0]+It)}Lt=h+g*2,It=L*Lt;for(let Vt=0;Vt<ct;Vt++){let Ht=Ut[Vt];Zt(Ht[0]+It,Ht[1]+It,Ht[2]+It)}}else{for(let Lt=0;Lt<ct;Lt++){let It=Ut[Lt];Zt(It[2],It[1],It[0])}for(let Lt=0;Lt<ct;Lt++){let It=Ut[Lt];Zt(It[0]+L*h,It[1]+L*h,It[2]+L*h)}}i.addGroup(vt,r.length/3-vt,0)}function Ct(){let vt=r.length/3,Lt=0;Mt(Y,Lt),Lt+=Y.length;for(let It=0,Vt=X.length;It<Vt;It++){let Ht=X[It];Mt(Ht,Lt),Lt+=Ht.length}i.addGroup(vt,r.length/3-vt,1)}function Mt(vt,Lt){let It=vt.length;for(;--It>=0;){let Vt=It,Ht=It-1;Ht<0&&(Ht=vt.length-1);for(let be=0,Qt=h+g*2;be<Qt;be++){let ve=L*be,_e=L*(be+1),se=Lt+Vt+ve,Q=Lt+Ht+ve,Ke=Lt+Ht+_e,de=Lt+Vt+_e;re(se,Q,Ke,de)}}}function bt(vt,Lt,It){l.push(vt),l.push(Lt),l.push(It)}function Zt(vt,Lt,It){Ee(vt),Ee(Lt),Ee(It);let Vt=r.length/3,Ht=M.generateTopUV(i,r,Vt-3,Vt-2,Vt-1);Ue(Ht[0]),Ue(Ht[1]),Ue(Ht[2])}function re(vt,Lt,It,Vt){Ee(vt),Ee(Lt),Ee(Vt),Ee(Lt),Ee(It),Ee(Vt);let Ht=r.length/3,be=M.generateSideWallUV(i,r,Ht-6,Ht-3,Ht-2,Ht-1);Ue(be[0]),Ue(be[1]),Ue(be[3]),Ue(be[1]),Ue(be[2]),Ue(be[3])}function Ee(vt){r.push(l[vt*3+0]),r.push(l[vt*3+1]),r.push(l[vt*3+2])}function Ue(vt){s.push(vt.x),s.push(vt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Yx(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Id[r.type]().fromJSON(r)),new n(i,t.options)}},Xx={generateTopUV:function(n,t,e,i,r){let s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new wt(s,a),new wt(o,l),new wt(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[r*3],u=t[r*3+1],p=t[r*3+2],x=t[s*3],g=t[s*3+1],m=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new wt(a,1-l),new wt(c,1-d),new wt(f,1-p),new wt(x,1-m)]:[new wt(o,1-l),new wt(h,1-d),new wt(u,1-p),new wt(g,1-m)]}};function Yx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var zl=class n extends Al{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},vs=class n extends An{constructor(t=[new wt(0,-.5),new wt(.5,0),new wt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=qe(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,d=new et,f=new wt,u=new et,p=new et,x=new et,g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-g,u.z=m*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let M=0;M<=e;M++){let E=i+M*h*r,S=Math.sin(E),C=Math.cos(E);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*S,d.y=t[A].y,d.z=t[A].x*C,a.push(d.x,d.y,d.z),f.x=M/e,f.y=A/(t.length-1),o.push(f.x,f.y);let y=l[3*A+0]*S,T=l[3*A+1],F=l[3*A+0]*C;c.push(y,T,F)}}for(let M=0;M<e;M++)for(let E=0;E<t.length-1;E++){let S=E+M*t.length,C=S,A=S+t.length,y=S+t.length+1,T=S+1;s.push(C,A,T),s.push(y,T,A)}this.setIndex(s),this.setAttribute("position",new ke(a,3)),this.setAttribute("uv",new ke(o,2)),this.setAttribute("normal",new ke(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var kn=class n extends An{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let M=m*f-a;for(let E=0;E<c;E++){let S=E*d-s;p.push(S,-M,0),x.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let E=M+c*m,S=M+c*(m+1),C=M+1+c*(m+1),A=M+1+c*m;u.push(E,S,A),u.push(S,C,A)}this.setIndex(u),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ur=class n extends An{constructor(t=.5,e=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/r,u=new et,p=new wt;for(let x=0;x<=r;x++){for(let g=0;g<=i;g++){let m=s+g/i*a;u.x=d*Math.cos(m),u.y=d*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let x=0;x<r;x++){let g=x*(i+1);for(let m=0;m<i;m++){let M=m+g,E=M,S=M+i+1,C=M+i+2,A=M+1;o.push(E,S,A),o.push(S,C,A)}}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var sn=class n extends An{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new et,f=new et,u=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let M=[],E=m/i,S=a+E*o,C=t*Math.cos(S),A=Math.sqrt(t*t-C*C),y=0;m===0&&a===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let F=T/e,z=r+F*s;d.x=-A*Math.cos(z),d.y=C,d.z=A*Math.sin(z),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(F+y,1-E),M.push(c++)}h.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){let E=h[m][M+1],S=h[m][M],C=h[m+1][M],A=h[m+1][M+1];(m!==0||a>0)&&u.push(E,S,A),(m!==i-1||l<Math.PI)&&u.push(S,C,A)}this.setIndex(u),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kn=class n extends An{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],d=[],f=new et,u=new et,p=new et;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=r;m++){let M=m/r*s;u.x=(t+e*Math.cos(g))*Math.cos(M),u.y=(t+e*Math.cos(g))*Math.sin(M),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),p.subVectors(u,f).normalize(),h.push(p.x,p.y,p.z),d.push(m/r),d.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=r;g++){let m=(r+1)*x+g-1,M=(r+1)*(x-1)+g-1,E=(r+1)*(x-1)+g,S=(r+1)*x+g;l.push(m,M,S),l.push(M,E,S)}this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Sa(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(um(r))r.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(um(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function Si(n){let t={};for(let e=0;e<n.length;e++){let i=Sa(n[e]);for(let r in i)t[r]=i[r]}return t}function um(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Kx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function h0(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:je.workingColorSpace}var ug={clone:Sa,merge:Si},Zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vr=class extends _r{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sa(t.uniforms),this.uniformsGroups=Kx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new ie().setHex(r.value);break;case"v2":this.uniforms[i].value=new wt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new et().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Fn().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Le().fromArray(r.value);break;case"m4":this.uniforms[i].value=new rn().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hu=class extends Vr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zn=class extends _r{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Li=class extends _r{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.combine=nh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gu=class extends _r{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vu=class extends _r{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function io(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function gu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Gs=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let a;e:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wu=class extends Gs{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wd,endingEnd:wd}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rd:s=t,o=2*e-i;break;case Cd:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rd:a=t,l=2*i-e;break;case Cd:a=1,l=i+r[1]-r[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-e)/(r-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,E=(-1-u)*g+(1.5+u)*x+.5*p,S=u*g-u*x;for(let C=0;C!==o;++C)s[C]=m*a[h+C]+M*a[c+C]+E*a[l+C]+S*a[d+C];return s}},Xu=class extends Gs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(r-e),d=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*d+a[l+f]*h;return s}},Yu=class extends Gs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ku=class extends Gs{interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(r-e),x=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*x+a[l+g]*p;return s}let f=o*2,u=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=u*f+p*2,M=d[m],E=d[m+1],S=t*f+p*2,C=h[S],A=h[S+1],y=$x(i,e,M,C,r);s[p]=hg(y,x,E,A,g)}return s}};function hg(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function Jx(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function $x(n,t,e,i,r){let s=(n-t)/(r-t);for(let a=0;a<8;a++){let o=hg(s,t,e,i,r)-n;if(Math.abs(o)<1e-10)break;let l=Jx(s,t,e,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Qi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=io(e,this.TimeBufferType),this.values=io(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:io(t.times,Array),values:io(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),gu(t.settings)&&(i.settings={inTangents:io(t.settings.inTangents,Array),outTangents:io(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ku(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fl:e=this.InterpolantFactoryMethodDiscrete;break;case Cu:e=this.InterpolantFactoryMethodLinear;break;case vu:e=this.InterpolantFactoryMethodSmooth;break;case Ad:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Re("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fl;case this.InterpolantFactoryMethodLinear:return Cu;case this.InterpolantFactoryMethodSmooth:return vu;case this.InterpolantFactoryMethodBezier:return Ad}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;gu(this.settings)&&(hm(this.settings.inTangents,t),hm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;gu(this.settings)&&(fm(this.settings.inTangents,t),fm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(we("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(we("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){we("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){we("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(r!==void 0&&tx(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){we("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===vu,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(r)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let p=0;p!==i;++p){let x=e[d+p];if(x!==e[f+p]||x!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,gu(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function hm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function fm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Qi.prototype.ValueTypeName="";Qi.prototype.TimeBufferType=Float32Array;Qi.prototype.ValueBufferType=Float32Array;Qi.prototype.DefaultInterpolation=Cu;var Vs=class extends Qi{constructor(t,e,i){super(t,e,i)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=fl;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends Qi{constructor(t,e,i,r){super(t,e,i,r)}};Zu.prototype.ValueTypeName="color";var qu=class extends Qi{constructor(t,e,i,r){super(t,e,i,r)}};qu.prototype.ValueTypeName="number";var Ju=class extends Gs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(r-e),c=t*o;for(let h=c+o;c!==h;c+=4)Gi.slerpFlat(s,0,a,c-o,a,c,l);return s}},Nl=class extends Qi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Ju(this.times,this.values,this.getValueSize(),t)}};Nl.prototype.ValueTypeName="quaternion";Nl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends Qi{constructor(t,e,i){super(t,e,i)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=fl;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var $u=class extends Qi{constructor(t,e,i,r){super(t,e,i,r)}};$u.prototype.ValueTypeName="vector";var ju=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fg=new ju,Qu=class{constructor(t){this.manager=t!==void 0?t:fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qu.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mo=class extends Ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xs=class extends Mo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Td=new rn,dm=new et,pm=new et,Ul=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Wi,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dm.setFromMatrixPosition(t.matrixWorld),e.position.copy(dm),pm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){Td.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Td,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;t.coordinateSystem===co||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Td)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yu=new et,xu=new Gi,Ur=new et,Fl=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=or,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yu,xu,Ur),Ur.x===1&&Ur.y===1&&Ur.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yu,xu,Ur.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(yu,xu,Ur),Ur.x===1&&Ur.y===1&&Ur.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yu,xu,Ur.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fs=new et,mm=new wt,gm=new wt,Yn=class extends Fl{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ku*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(td*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ku*2*Math.atan(Math.tan(td*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,mm,gm),e.subVectors(gm,mm)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(td*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,e-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zd=class extends Ul{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}},Ol=class extends Mo{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new zd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Bl=class extends Fl{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nd=class extends Ul{constructor(){super(new Bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new Nd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ro=-90,so=1,bo=class extends Ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yn(ro,so,t,e);r.layers=this.layers,this.add(r);let s=new Yn(ro,so,t,e);s.layers=this.layers,this.add(s);let a=new Yn(ro,so,t,e);a.layers=this.layers,this.add(a);let o=new Yn(ro,so,t,e);o.layers=this.layers,this.add(o);let l=new Yn(ro,so,t,e);l.layers=this.layers,this.add(l);let c=new Yn(ro,so,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===or)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},th=class extends Yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var f0="\\[\\]\\.:\\/",jx=new RegExp("["+f0+"]","g"),d0="[^"+f0+"]",Qx="[^"+f0.replace("\\.","")+"]",tv=/((?:WC+[\/:])*)/.source.replace("WC",d0),ev=/(WCOD+)?/.source.replace("WCOD",Qx),nv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",d0),iv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",d0),rv=new RegExp("^"+tv+ev+nv+iv+"$"),sv=["material","materials","bones","map"],Ud=class{constructor(t,e,i){let r=i||Dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Dn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jx,"")}static parseTrackName(t){let e=rv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);sv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){we("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){we("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){we("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){we("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){we("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){we("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[r];if(a===void 0){let c=e.nodeName;we("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){we("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dn.Composite=Ud;Dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dn.prototype.GetterByBindingType=[Dn.prototype._getValue_direct,Dn.prototype._getValue_array,Dn.prototype._getValue_arrayElement,Dn.prototype._getValue_toArray];Dn.prototype.SetterByBindingTypeAndVersioning=[[Dn.prototype._setValue_direct,Dn.prototype._setValue_direct_setNeedsUpdate,Dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dn.prototype._setValue_array,Dn.prototype._setValue_array_setNeedsUpdate,Dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dn.prototype._setValue_arrayElement,Dn.prototype._setValue_arrayElement_setNeedsUpdate,Dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dn.prototype._setValue_fromArray,Dn.prototype._setValue_fromArray_setNeedsUpdate,Dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jE=new Float32Array(1);var ym=new rn,Hl=class{constructor(t,e,i=0,r=1/0){this.ray=new go(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):we("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ym.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ym),this}intersectObject(t,e=!0,i=[]){return Fd(t,this,i,e),i.sort(xm),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)Fd(t[r],this,i,e);return i.sort(xm),i}};function xm(n,t){return n.distance-t.distance}function Fd(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Fd(s[a],t,e,!0)}}var v0=class v0{constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};v0.prototype.isMatrix2=!0;var Od=v0;function p0(n,t,e,i){let r=av(i);switch(e){case i0:return n*t;case ch:return n*t/r.components*r.byteLength;case uh:return n*t/r.components*r.byteLength;case Zs:return n*t*2/r.components*r.byteLength;case hh:return n*t*2/r.components*r.byteLength;case r0:return n*t*3/r.components*r.byteLength;case Sr:return n*t*4/r.components*r.byteLength;case fh:return n*t*4/r.components*r.byteLength;case Wl:case Xl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yl:case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ph:case gh:return Math.max(n,16)*Math.max(t,8)/4;case dh:case mh:return Math.max(n,8)*Math.max(t,8)/2;case yh:case xh:case _h:case Mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vh:case Zl:case bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case wh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case kh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Uh:case Fh:case Oh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bh:case Hh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ql:case Gh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function av(n){switch(n){case Wi:case Qd:return{byteLength:1,components:1};case Ao:case t0:case br:return{byteLength:2,components:1};case oh:case lh:return{byteLength:2,components:4};case Mr:case ah:case hr:return{byteLength:4,components:1};case e0:case n0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lg(){let n=null,t=!1,e=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function fv(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],x=d[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let x=d[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pv=`#ifdef USE_ALPHAHASH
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
#endif`,mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mv=`#ifdef USE_BATCHING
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
#endif`,bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ev=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Av=`#ifdef USE_IRIDESCENCE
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
#endif`,wv=`#ifdef USE_BUMPMAP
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
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nv=`#define PI 3.141592653589793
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
} // validated`,Uv=`vec3 transformedNormal = objectNormal;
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
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ov=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$v=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,r_=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,s_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c_=`PhysicalMaterial material;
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
#endif`,u_=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,h_=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,__=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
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
#endif`,w_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`#ifdef USE_MORPHTARGETS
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
#endif`,C_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z_=`#ifdef USE_NORMALMAP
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
#endif`,N_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,j_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,tM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eM=`#ifdef USE_SKINNING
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
#endif`,nM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aM=`#ifdef USE_TRANSMISSION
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
#endif`,oM=`#ifdef USE_TRANSMISSION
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
#endif`,lM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dM=`uniform sampler2D t2D;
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
}`,pM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xM=`#include <common>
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
}`,vM=`#if DEPTH_PACKING == 3200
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
}`,_M=`#define DISTANCE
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
}`,MM=`#define DISTANCE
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EM=`uniform float scale;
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
}`,TM=`uniform vec3 diffuse;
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
}`,AM=`#include <common>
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
}`,wM=`uniform vec3 diffuse;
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
}`,RM=`#define LAMBERT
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
}`,CM=`#define LAMBERT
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
}`,kM=`#define MATCAP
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
}`,IM=`#define MATCAP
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
}`,PM=`#define NORMAL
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
}`,DM=`#define NORMAL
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
}`,LM=`#define PHONG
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
}`,zM=`#define PHONG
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
}`,NM=`#define STANDARD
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
}`,UM=`#define STANDARD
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
}`,FM=`#define TOON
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
}`,OM=`#define TOON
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
}`,BM=`uniform float size;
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
}`,HM=`uniform vec3 diffuse;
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
}`,GM=`#include <common>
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
}`,VM=`uniform vec3 color;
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
}`,WM=`uniform float rotation;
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
}`,XM=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:dv,alphahash_pars_fragment:pv,alphamap_fragment:mv,alphamap_pars_fragment:gv,alphatest_fragment:yv,alphatest_pars_fragment:xv,aomap_fragment:vv,aomap_pars_fragment:_v,batching_pars_vertex:Mv,batching_vertex:bv,begin_vertex:Sv,beginnormal_vertex:Ev,bsdfs:Tv,iridescence_fragment:Av,bumpmap_pars_fragment:wv,clipping_planes_fragment:Rv,clipping_planes_pars_fragment:Cv,clipping_planes_pars_vertex:kv,clipping_planes_vertex:Iv,color_fragment:Pv,color_pars_fragment:Dv,color_pars_vertex:Lv,color_vertex:zv,common:Nv,defaultnormal_vertex:Uv,displacementmap_pars_vertex:Fv,displacementmap_vertex:Ov,emissivemap_fragment:Bv,emissivemap_pars_fragment:Hv,colorspace_fragment:Gv,colorspace_pars_fragment:Vv,envmap_fragment:Wv,envmap_common_pars_fragment:Xv,envmap_pars_fragment:Yv,envmap_pars_vertex:Kv,envmap_physical_pars_fragment:r_,envmap_vertex:Zv,fog_vertex:qv,fog_pars_vertex:Jv,fog_fragment:$v,fog_pars_fragment:jv,gradientmap_pars_fragment:Qv,lightmap_pars_fragment:t_,lights_lambert_fragment:e_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:s_,lights_toon_pars_fragment:a_,lights_phong_fragment:o_,lights_phong_pars_fragment:l_,lights_physical_fragment:c_,lights_physical_pars_fragment:u_,lights_fragment_begin:h_,lights_fragment_maps:f_,lights_fragment_end:d_,lightprobes_pars_fragment:p_,logdepthbuf_fragment:m_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:y_,logdepthbuf_vertex:x_,map_fragment:v_,map_pars_fragment:__,map_particle_fragment:M_,map_particle_pars_fragment:b_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:E_,morphinstance_vertex:T_,morphcolor_vertex:A_,morphnormal_vertex:w_,morphtarget_pars_vertex:R_,morphtarget_vertex:C_,normal_fragment_begin:k_,normal_fragment_maps:I_,normal_pars_fragment:P_,normal_pars_vertex:D_,normal_vertex:L_,normalmap_pars_fragment:z_,clearcoat_normal_fragment_begin:N_,clearcoat_normal_fragment_maps:U_,clearcoat_pars_fragment:F_,iridescence_pars_fragment:O_,opaque_fragment:B_,packing:H_,premultiplied_alpha_fragment:G_,project_vertex:V_,dithering_fragment:W_,dithering_pars_fragment:X_,roughnessmap_fragment:Y_,roughnessmap_pars_fragment:K_,shadowmap_pars_fragment:Z_,shadowmap_pars_vertex:q_,shadowmap_vertex:J_,shadowmask_pars_fragment:$_,skinbase_vertex:j_,skinning_pars_vertex:Q_,skinning_vertex:tM,skinnormal_vertex:eM,specularmap_fragment:nM,specularmap_pars_fragment:iM,tonemapping_fragment:rM,tonemapping_pars_fragment:sM,transmission_fragment:aM,transmission_pars_fragment:oM,uv_pars_fragment:lM,uv_pars_vertex:cM,uv_vertex:uM,worldpos_vertex:hM,background_vert:fM,background_frag:dM,backgroundCube_vert:pM,backgroundCube_frag:mM,cube_vert:gM,cube_frag:yM,depth_vert:xM,depth_frag:vM,distance_vert:_M,distance_frag:MM,equirect_vert:bM,equirect_frag:SM,linedashed_vert:EM,linedashed_frag:TM,meshbasic_vert:AM,meshbasic_frag:wM,meshlambert_vert:RM,meshlambert_frag:CM,meshmatcap_vert:kM,meshmatcap_frag:IM,meshnormal_vert:PM,meshnormal_frag:DM,meshphong_vert:LM,meshphong_frag:zM,meshphysical_vert:NM,meshphysical_frag:UM,meshtoon_vert:FM,meshtoon_frag:OM,points_vert:BM,points_frag:HM,shadow_vert:GM,shadow_frag:VM,sprite_vert:WM,sprite_frag:XM},jt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Yr={basic:{uniforms:Si([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Si([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Si([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Si([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Si([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Si([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Si([jt.points,jt.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Si([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Si([jt.common,jt.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Si([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Si([jt.sprite,jt.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Si([jt.common,jt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Si([jt.lights,jt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Yr.physical={uniforms:Si([Yr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Wh={r:0,b:0,g:0},YM=new rn,zg=new Le;zg.set(-1,0,0,0,1,0,0,0,1);function KM(n,t,e,i,r,s){let a=new ie(0),o=r===!0?0:1,l,c,h=null,d=0,f=null;function u(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let S=M.backgroundBlurriness>0;E=t.get(E,S)}return E}function p(M){let E=!1,S=u(M);S===null?g(a,o):S&&S.isColor&&(g(S,1),E=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(M,E){let S=u(E);S&&S.isCubeTexture?(c===void 0&&(c=new ee(new ri(1,1,1),new Vr({name:"BackgroundCubeMaterial",uniforms:Sa(Yr.backgroundCube.uniforms),vertexShader:Yr.backgroundCube.vertexShader,fragmentShader:Yr.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(YM.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zg),c.material.toneMapped=je.getTransfer(S.colorSpace)!==vn,(h!==S||d!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ee(new kn(2,2),new Vr({name:"BackgroundMaterial",uniforms:Sa(Yr.background.uniforms),vertexShader:Yr.background.vertexShader,fragmentShader:Yr.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=je.getTransfer(S.colorSpace)!==vn,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function g(M,E){M.getRGB(Wh,h0(n)),e.buffers.color.setClear(Wh.r,Wh.g,Wh.b,E,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,g(a,o)},render:p,addToRenderList:x,dispose:m}}function ZM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function o(X,I,G,D,Y){let O=!1,L=d(X,D,G,I);s!==L&&(s=L,c(s.object)),O=u(X,D,G,Y),O&&p(X,D,G,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,S(X,I,G,D),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(X){return n.bindVertexArray(X)}function h(X){return n.deleteVertexArray(X)}function d(X,I,G,D){let Y=D.wireframe===!0,O=i[I.id];O===void 0&&(O={},i[I.id]=O);let L=X.isInstancedMesh===!0?X.id:0,$=O[L];$===void 0&&($={},O[L]=$);let q=$[G.id];q===void 0&&(q={},$[G.id]=q);let ut=q[Y];return ut===void 0&&(ut=f(l()),q[Y]=ut),ut}function f(X){let I=[],G=[],D=[];for(let Y=0;Y<e;Y++)I[Y]=0,G[Y]=0,D[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:G,attributeDivisors:D,object:X,attributes:{},index:null}}function u(X,I,G,D){let Y=s.attributes,O=I.attributes,L=0,$=G.getAttributes();for(let q in $)if($[q].location>=0){let W=Y[q],lt=O[q];if(lt===void 0&&(q==="instanceMatrix"&&X.instanceMatrix&&(lt=X.instanceMatrix),q==="instanceColor"&&X.instanceColor&&(lt=X.instanceColor)),W===void 0||W.attribute!==lt||lt&&W.data!==lt.data)return!0;L++}return s.attributesNum!==L||s.index!==D}function p(X,I,G,D){let Y={},O=I.attributes,L=0,$=G.getAttributes();for(let q in $)if($[q].location>=0){let W=O[q];W===void 0&&(q==="instanceMatrix"&&X.instanceMatrix&&(W=X.instanceMatrix),q==="instanceColor"&&X.instanceColor&&(W=X.instanceColor));let lt={};lt.attribute=W,W&&W.data&&(lt.data=W.data),Y[q]=lt,L++}s.attributes=Y,s.attributesNum=L,s.index=D}function x(){let X=s.newAttributes;for(let I=0,G=X.length;I<G;I++)X[I]=0}function g(X){m(X,0)}function m(X,I){let G=s.newAttributes,D=s.enabledAttributes,Y=s.attributeDivisors;G[X]=1,D[X]===0&&(n.enableVertexAttribArray(X),D[X]=1),Y[X]!==I&&(n.vertexAttribDivisor(X,I),Y[X]=I)}function M(){let X=s.newAttributes,I=s.enabledAttributes;for(let G=0,D=I.length;G<D;G++)I[G]!==X[G]&&(n.disableVertexAttribArray(G),I[G]=0)}function E(X,I,G,D,Y,O,L){L===!0?n.vertexAttribIPointer(X,I,G,Y,O):n.vertexAttribPointer(X,I,G,D,Y,O)}function S(X,I,G,D){x();let Y=D.attributes,O=G.getAttributes(),L=I.defaultAttributeValues;for(let $ in O){let q=O[$];if(q.location>=0){let ut=Y[$];if(ut===void 0&&($==="instanceMatrix"&&X.instanceMatrix&&(ut=X.instanceMatrix),$==="instanceColor"&&X.instanceColor&&(ut=X.instanceColor)),ut!==void 0){let W=ut.normalized,lt=ut.itemSize,Ut=t.get(ut);if(Ut===void 0)continue;let ct=Ut.buffer,yt=Ut.type,Et=Ut.bytesPerElement,Ct=yt===n.INT||yt===n.UNSIGNED_INT||ut.gpuType===ah;if(ut.isInterleavedBufferAttribute){let Mt=ut.data,bt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Zt=ut.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let re=0;re<q.locationSize;re++)m(q.location+re,Mt.meshPerAttribute);X.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let re=0;re<q.locationSize;re++)g(q.location+re);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let re=0;re<q.locationSize;re++)E(q.location+re,lt/q.locationSize,yt,W,bt*Et,(Zt+lt/q.locationSize*re)*Et,Ct)}else{if(ut.isInstancedBufferAttribute){for(let Mt=0;Mt<q.locationSize;Mt++)m(q.location+Mt,ut.meshPerAttribute);X.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Mt=0;Mt<q.locationSize;Mt++)g(q.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let Mt=0;Mt<q.locationSize;Mt++)E(q.location+Mt,lt/q.locationSize,yt,W,lt*Et,lt/q.locationSize*Mt*Et,Ct)}}else if(L!==void 0){let W=L[$];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(q.location,W);break;case 3:n.vertexAttrib3fv(q.location,W);break;case 4:n.vertexAttrib4fv(q.location,W);break;default:n.vertexAttrib1fv(q.location,W)}}}}M()}function C(){F();for(let X in i){let I=i[X];for(let G in I){let D=I[G];for(let Y in D){let O=D[Y];for(let L in O)h(O[L].object),delete O[L];delete D[Y]}}delete i[X]}}function A(X){if(i[X.id]===void 0)return;let I=i[X.id];for(let G in I){let D=I[G];for(let Y in D){let O=D[Y];for(let L in O)h(O[L].object),delete O[L];delete D[Y]}}delete i[X.id]}function y(X){for(let I in i){let G=i[I];for(let D in G){let Y=G[D];if(Y[X.id]===void 0)continue;let O=Y[X.id];for(let L in O)h(O[L].object),delete O[L];delete Y[X.id]}}}function T(X){for(let I in i){let G=i[I],D=X.isInstancedMesh===!0?X.id:0,Y=G[D];if(Y!==void 0){for(let O in Y){let L=Y[O];for(let $ in L)h(L[$].object),delete L[$];delete Y[O]}delete G[D],Object.keys(G).length===0&&delete i[I]}}}function F(){z(),a=!0,s!==r&&(s=r,c(s.object))}function z(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:z,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function qM(n,t,e){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function JM(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==Sr&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Wi&&y!==hr&&!T&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:S,maxSamples:C,samples:A}}function $M(n){let t=this,e=null,i=0,r=!1,s=!1,a=new vr,o=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||r;return r=f,i=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let M=s?0:i,E=M*4,S=m.clippingState||null;l.value=S,S=h(p,f,E,u);for(let C=0;C!==E;++C)S[C]=e[C];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=u+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,S=u;E!==x;++E,S+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Ql=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Sl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ri(5,5,5),s=new Vr({name:"CubemapFromEquirect",uniforms:Sa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:va});s.uniforms.tEquirect.value=e;let a=new ee(r,s),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=ki),new bo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}},dg=256,jM=3,QM=20,Ng=256,Ug=16,t2=3,e2=new et,n2=new ie,Ro=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bo(1,10,null),this._boxMesh=new ee(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:o=e2}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(n2));let g=new bo(i,r,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dg,eg(t))}_fromTexture(t,e){t.mapping===Ma||t.mapping===To?this._setSize(t.image.length===0?dg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=pg(t,!1,!1),i=Math.log2(t)-jM;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pg(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ma||t.mapping===To?(this._cubemapMaterial===null&&(this._cubemapMaterial=gg()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mg()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=i2(),this._integrationMaterial=r2());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Ug);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-t2)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ng*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=s2());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function pg(n,t,e){return new Ql(n,{minFilter:_s,generateMipmaps:t,type:br,colorSpace:dl,depthBuffer:e})}function tc(n,t,e){return new Vr({name:n,uniforms:t,vertexShader:Xe.cube_vert,fragmentShader:e,side:si,blending:va,depthTest:!1,depthWrite:!1})}function i2(){return tc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ng}u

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
	`)}function r2(){return tc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ug}},`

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
	`)}function s2(){return tc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${QM}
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
	`)}function mg(){return tc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gg(){return tc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function a2(n){let t=new WeakMap,e=new WeakMap,i=null;function r(f,u=!1){return f==null?null:u?a(f):s(f)}function s(f){if(f&&f.isTexture){let u=f.mapping;if(u===ih||u===rh)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Ql(p.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===ih||u===rh,x=u===Ma||u===To;if(p||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Ro(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let M=f.image;return p&&M&&M.height>0||x&&M&&l(M)?(i===null&&(i=new Ro(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,u){return u===ih?f.mapping=Ma:u===rh&&(f.mapping=To),f}function l(f){let u=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function o2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&cl("WebGLRenderer: "+i+" extension not supported."),r}}}function l2(n,t,e,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=x!==null?x.array.length:g.array.length/3-1,E=g.count>=65535?vl:xl,S=new E(Math.ceil(M/3)*6,1),C=S.array;if(x!==null){let y=x.array;m=x.version;for(let T=0,F=0;T<M;T+=3){let z=y[T+0],X=y[T+1],I=y[T+2];C[F++]=z,C[F++]=X,C[F++]=X,C[F++]=I,C[F++]=I,C[F++]=z}}else{m=g.version;for(let y=0,T=0;y<M;y+=3){let F=y+0,z=y+1,X=y+2;C[T++]=F,C[T++]=z,C[T++]=z,C[T++]=X,C[T++]=X,C[T++]=F}}S.version=m;let A=s.get(p);A&&t.remove(A),s.set(p,S)}function f(p){let x=s.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return s.get(p)}function u(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function c2(n,t,e){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,s,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,u);let x=0;for(let g=0;g<u;g++)x+=f[g];e.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function u2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:we("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function h2(n,t,e){let i=new WeakMap,r=new Fn;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let F=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;u===!0&&(E=1),p===!0&&(E=2),x===!0&&(E=3);let S=o.attributes.position.count*E,C=1;S>t.maxTextureSize&&(C=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*C*4*d),y=new yl(A,S,C,d);y.type=hr,y.needsUpdate=!0;let T=E*4;for(let z=0;z<d;z++){let X=g[z],I=m[z],G=M[z],D=S*C*4*z;for(let Y=0;Y<X.count;Y++){let O=Y*T;u===!0&&(r.fromBufferAttribute(X,Y),A[D+O+0]=r.x,A[D+O+1]=r.y,A[D+O+2]=r.z,A[D+O+3]=0),p===!0&&(r.fromBufferAttribute(I,Y),A[D+O+4]=r.x,A[D+O+5]=r.y,A[D+O+6]=r.z,A[D+O+7]=0),x===!0&&(r.fromBufferAttribute(G,Y),A[D+O+8]=r.x,A[D+O+9]=r.y,A[D+O+10]=r.z,A[D+O+11]=G.itemSize===4?r.w:1)}}f={count:d,texture:y,size:new wt(S,C)},i.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function f2(n,t,e,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var d2={[Yd]:"LINEAR_TONE_MAPPING",[Kd]:"REINHARD_TONE_MAPPING",[Zd]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[Jd]:"AGX_TONE_MAPPING",[$d]:"NEUTRAL_TONE_MAPPING",[qd]:"CUSTOM_TONE_MAPPING"};function p2(n,t,e,i,r,s){let a=new Pi(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new An;h.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ke([0,2,0,0,2,0],2));let d=new Hu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ee(h,d),u=new Bl(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,M=null,E=[],S=!1;this.setSize=function(C,A){a.setSize(C,A),o!==null&&o.setSize(C,A),l!==null&&l.setSize(C,A);for(let y=0;y<E.length;y++){let T=E[y];T.setSize&&T.setSize(C,A)}},this.setEffects=function(C){E=C,S=E.length>0&&E[0].isRenderPass===!0;let A=a.width,y=a.height;E.length>0&&o===null&&(o=new Pi(A,y,{type:br,depthBuffer:!1,stencilBuffer:!1}),l=new Pi(A,y,{type:br,depthBuffer:!1,stencilBuffer:!1}));let T=r===!0&&E.some(F=>F.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new ys(A,y),s===!0&&(c.format=Ms,c.type=ba)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let F=0;F<E.length;F++){let z=E[F];z.setSize&&z.setSize(A,y),T&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(C,A){if(g||C.toneMapping===Wr&&E.length===0)return!1;if(M=A,A!==null){let y=A.width,T=A.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return S===!1&&C.setRenderTarget(a),m=C.toneMapping,C.toneMapping=Wr,!0},this.hasRenderPass=function(){return S},this.end=function(C,A){C.toneMapping=m,g=!0;let y=a,T=o;for(let F=0;F<E.length;F++){let z=E[F];z.enabled!==!1&&(z.render(C,T,y,A),z.needsSwap!==!1&&(y=T,T=T===o?l:o))}if(p!==C.outputColorSpace||x!==C.toneMapping){p=C.outputColorSpace,x=C.toneMapping,d.defines={},je.getTransfer(p)===vn&&(d.defines.SRGB_TRANSFER="");let F=d2[x];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,C.setRenderTarget(M),C.render(f,u),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Fg=new Ii,Og=new ys(1,1),Bg=new El(1),Hg=new yl,Gg=new Du,Vg=new Sl,yg=[],xg=[],vg=new Float32Array(16),_g=new Float32Array(9),Mg=new Float32Array(4);function Co(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=yg[r];if(s===void 0&&(s=new Float32Array(r),yg[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function ai(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function oi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Kh(n,t){let e=xg[t];e===void 0&&(e=new Int32Array(t),xg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function m2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function g2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;n.uniform2fv(this.addr,t),oi(e,t)}}function y2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ai(e,t))return;n.uniform3fv(this.addr,t),oi(e,t)}}function x2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;n.uniform4fv(this.addr,t),oi(e,t)}}function v2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ai(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),oi(e,t)}else{if(ai(e,i))return;Mg.set(i),n.uniformMatrix2fv(this.addr,!1,Mg),oi(e,i)}}function _2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ai(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),oi(e,t)}else{if(ai(e,i))return;_g.set(i),n.uniformMatrix3fv(this.addr,!1,_g),oi(e,i)}}function M2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ai(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),oi(e,t)}else{if(ai(e,i))return;vg.set(i),n.uniformMatrix4fv(this.addr,!1,vg),oi(e,i)}}function b2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function S2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;n.uniform2iv(this.addr,t),oi(e,t)}}function E2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ai(e,t))return;n.uniform3iv(this.addr,t),oi(e,t)}}function T2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;n.uniform4iv(this.addr,t),oi(e,t)}}function A2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function w2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;n.uniform2uiv(this.addr,t),oi(e,t)}}function R2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ai(e,t))return;n.uniform3uiv(this.addr,t),oi(e,t)}}function C2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;n.uniform4uiv(this.addr,t),oi(e,t)}}function Zh(n){return n.version===0&&(n.compareFunction=o0,n.needsUpdate=!0),n}function k2(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Zh(Og):s=Fg,e.setTexture2D(t||s,r)}function I2(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Gg,r)}function P2(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Zh(Bg):s=Vg,e.setTextureCube(t||s,r)}function D2(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Hg,r)}function L2(n){switch(n){case 5126:return m2;case 35664:return g2;case 35665:return y2;case 35666:return x2;case 35674:return v2;case 35675:return _2;case 35676:return M2;case 5124:case 35670:return b2;case 35667:case 35671:return S2;case 35668:case 35672:return E2;case 35669:case 35673:return T2;case 5125:return A2;case 36294:return w2;case 36295:return R2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return k2;case 35679:case 36299:case 36307:return I2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return D2}}function z2(n,t){n.uniform1fv(this.addr,t)}function N2(n,t){let e=Co(t,this.size,2);n.uniform2fv(this.addr,e)}function U2(n,t){let e=Co(t,this.size,3);n.uniform3fv(this.addr,e)}function F2(n,t){let e=Co(t,this.size,4);n.uniform4fv(this.addr,e)}function O2(n,t){let e=Co(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function B2(n,t){let e=Co(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function H2(n,t){let e=Co(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function G2(n,t){n.uniform1iv(this.addr,t)}function V2(n,t){n.uniform2iv(this.addr,t)}function W2(n,t){n.uniform3iv(this.addr,t)}function X2(n,t){n.uniform4iv(this.addr,t)}function Y2(n,t){n.uniform1uiv(this.addr,t)}function K2(n,t){n.uniform2uiv(this.addr,t)}function Z2(n,t){n.uniform3uiv(this.addr,t)}function q2(n,t){n.uniform4uiv(this.addr,t)}function J2(n,t,e){let i=this.cache,r=t.length,s=Kh(e,r);ai(i,s)||(n.uniform1iv(this.addr,s),oi(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Zh(Og):a=Fg;for(let o=0;o!==r;++o)e.setTexture2D(t[o]||a,s[o])}function $2(n,t,e){let i=this.cache,r=t.length,s=Kh(e,r);ai(i,s)||(n.uniform1iv(this.addr,s),oi(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Gg,s[a])}function j2(n,t,e){let i=this.cache,r=t.length,s=Kh(e,r);ai(i,s)||(n.uniform1iv(this.addr,s),oi(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Zh(Bg):a=Vg;for(let o=0;o!==r;++o)e.setTextureCube(t[o]||a,s[o])}function Q2(n,t,e){let i=this.cache,r=t.length,s=Kh(e,r);ai(i,s)||(n.uniform1iv(this.addr,s),oi(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Hg,s[a])}function tb(n){switch(n){case 5126:return z2;case 35664:return N2;case 35665:return U2;case 35666:return F2;case 35674:return O2;case 35675:return B2;case 35676:return H2;case 5124:case 35670:return G2;case 35667:case 35671:return V2;case 35668:case 35672:return W2;case 35669:case 35673:return X2;case 5125:return Y2;case 36294:return K2;case 36295:return Z2;case 36296:return q2;case 35678:case 36198:case 36298:case 36306:case 35682:return J2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return j2;case 36289:case 36303:case 36311:case 36292:return Q2}}var b0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=L2(e.type)}},S0=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tb(e.type)}},E0=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],i)}}},_0=/(\w+)(\])?(\[|\.)?/g;function bg(n,t){n.seq.push(t),n.map[t.id]=t}function eb(n,t,e){let i=n.name,r=i.length;for(_0.lastIndex=0;;){let s=_0.exec(i),a=_0.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){bg(e,c===void 0?new b0(o,n,t):new S0(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new E0(o),bg(e,d)),e=d}}}var wo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);eb(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function Sg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var nb=37297,ib=0;function rb(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Eg=new Le;function sb(n){je._getMatrix(Eg,je.workingColorSpace,n);let t=`mat3( ${Eg.elements.map(e=>e.toFixed(4))} )`;switch(je.getTransfer(n)){case pl:return[t,"LinearTransferOETF"];case vn:return[t,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+rb(n.getShaderSource(t),o)}else return s}function ab(n,t){let e=sb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ob={[Yd]:"Linear",[Kd]:"Reinhard",[Zd]:"Cineon",[Gl]:"ACESFilmic",[Jd]:"AgX",[$d]:"Neutral",[qd]:"Custom"};function lb(n,t){let e=ob[t];return e===void 0?(Re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xh=new et;function cb(){je.getLuminanceCoefficients(Xh);let n=Xh.x.toFixed(4),t=Xh.y.toFixed(4),e=Xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jl).join(`
`)}function hb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function fb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function jl(n){return n!==""}function Ag(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var db=/^[ \t]*#include +<([\w\d./]+)>/gm;function T0(n){return n.replace(db,pb)}function pb(n,t){let e=Xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return T0(e)}var mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rg(n){return n.replace(mb,gb)}function gb(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cg(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var yb={[xa]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};function xb(n){return yb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vb={[To]:"ENVMAP_MODE_REFRACTION"};function _b(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":vb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mb={[nh]:"ENVMAP_BLENDING_MULTIPLY",[Bm]:"ENVMAP_BLENDING_MIX",[Hm]:"ENVMAP_BLENDING_ADD"};function bb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Mb[n.combine]||"ENVMAP_BLENDING_NONE"}function Sb(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_b(e),d=bb(e),f=ub(e),u=hb(s),p=r.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(jl).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(jl).join(`
`),g.length>0&&(g+=`
`)):(x=[Cg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jl).join(`
`),g=[Cg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wr?"#define TONE_MAPPING":"",e.toneMapping!==Wr?Xe.tonemapping_pars_fragment:"",e.toneMapping!==Wr?lb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,ab("linearToOutputTexel",e.outputColorSpace),cb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jl).join(`
`)),a=T0(a),a=Ag(a,e),a=wg(a,e),o=T0(o),o=Ag(o,e),o=wg(o,e),a=Rg(a),o=Rg(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===c0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===c0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+x+a,E=m+g+o,S=Sg(r,r.VERTEX_SHADER,M),C=Sg(r,r.FRAGMENT_SHADER,E);r.attachShader(p,S),r.attachShader(p,C),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function A(z){if(n.debug.checkShaderErrors){let X=r.getProgramInfoLog(p)||"",I=r.getShaderInfoLog(S)||"",G=r.getShaderInfoLog(C)||"",D=X.trim(),Y=I.trim(),O=G.trim(),L=!0,$=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,S,C);else{let q=Tg(r,S,"vertex"),ut=Tg(r,C,"fragment");we("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+D+`
`+q+`
`+ut)}else D!==""?Re("WebGLProgram: Program Info Log:",D):(Y===""||O==="")&&($=!1);$&&(z.diagnostics={runnable:L,programLog:D,vertexShader:{log:Y,prefix:x},fragmentShader:{log:O,prefix:g}})}r.deleteShader(S),r.deleteShader(C),y=new wo(r,p),T=fb(r,p)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(p,nb)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ib++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=C,this}var Eb=0,A0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new w0(t),e.set(t,i)),i}},w0=class{constructor(t){this.id=Eb++,this.code=t,this.usedTimes=0}};function Tb(n){return n===Zs||n===Zl||n===ql}function Ab(n,t,e,i,r,s){let a=new fo,o=new A0,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,T,F,z,X,I){let G=z.fog,D=X.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?z.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,L=t.get(y.envMap||Y,O),$=f[y.type],q=i.precision;y.precision!==null&&(q=i.getMaxPrecision(y.precision),q!==y.precision&&Re("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let ut=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,W=ut!==void 0?ut.length:0,lt=0;D.morphAttributes.position!==void 0&&(lt=1),D.morphAttributes.normal!==void 0&&(lt=2),D.morphAttributes.color!==void 0&&(lt=3);let Ut,ct,yt,Et;if($){let qt=Yr[$];Ut=qt.vertexShader,ct=qt.fragmentShader}else{Ut=y.vertexShader,ct=y.fragmentShader;let qt=o.getVertexShaderStage(y),yn=o.getFragmentShaderStage(y);o.update(y,qt,yn),yt=qt.id,Et=yn.id}let Ct=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),bt=X.isInstancedMesh===!0,Zt=X.isBatchedMesh===!0,re=!!y.map,Ee=!!y.matcap,Ue=!!L,vt=Ue&&L.isPMREMTexture===!0,Lt=!!y.aoMap,It=!!y.lightMap,Vt=!!y.bumpMap&&y.wireframe===!1,Ht=!!y.normalMap,be=!!y.displacementMap,Qt=!!y.emissiveMap,ve=!!y.metalnessMap,_e=!!y.roughnessMap,se=y.anisotropy>0,Q=y.clearcoat>0,Ke=y.diffuseRoughness>0,de=y.dispersion>0,Dt=y.retroreflectivity>0,Tt=y.iridescence>0,Ge=y.sheen>0,ue=y.transmission>0,pe=se&&!!y.anisotropyMap,H=Q&&!!y.clearcoatMap,R=Q&&!!y.clearcoatNormalMap,at=Q&&!!y.clearcoatRoughnessMap,K=Ke&&!!y.diffuseRoughnessMap,nt=Tt&&!!y.iridescenceMap,Rt=Tt&&!!y.iridescenceThicknessMap,zt=Ge&&!!y.sheenColorMap,mt=Ge&&!!y.sheenRoughnessMap,xt=!!y.specularMap,Ft=!!y.specularColorMap,Z=!!y.specularIntensityMap,_t=ue&&!!y.transmissionMap,gt=ue&&!!y.thicknessMap,Bt=!!y.gradientMap,Ot=!!y.alphaMap,Gt=y.alphaTest>0,me=!!y.alphaHash,Fe=!!y.extensions,Pt=Wr;y.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(Pt=n.toneMapping);let ge=vt?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Ie={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:Ut,fragmentShader:ct,defines:y.defines,customVertexShaderID:yt,customFragmentShaderID:Et,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:Zt,batchingColor:Zt&&X._colorsTexture!==null,instancing:bt,instancingColor:bt&&X.instanceColor!==null,instancingMorph:bt&&X.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:re,matcap:Ee,envMap:Ue,envMapMode:Ue&&L.mapping,envMapPMREM:vt,envMapMaxLod:vt?ge.length-1:null,envMapSize:vt?ge[0].width:null,aoMap:Lt,lightMap:It,bumpMap:Vt,normalMap:Ht,displacementMap:be,emissiveMap:Qt,normalMapObjectSpace:Ht&&y.normalMapType===Wm,normalMapTangentSpace:Ht&&y.normalMapType===Jl,packedNormalMap:Ht&&y.normalMapType===Jl&&Tb(y.normalMap.format),metalnessMap:ve,roughnessMap:_e,anisotropy:se,anisotropyMap:pe,clearcoat:Q,clearcoatMap:H,clearcoatNormalMap:R,clearcoatRoughnessMap:at,diffuseRoughness:Ke,diffuseRoughnessMap:K,dispersion:de,retroreflection:Dt,iridescence:Tt,iridescenceMap:nt,iridescenceThicknessMap:Rt,sheen:Ge,sheenColorMap:zt,sheenRoughnessMap:mt,specularMap:xt,specularColorMap:Ft,specularIntensityMap:Z,transmission:ue,transmissionMap:_t,thicknessMap:gt,gradientMap:Bt,opaque:y.transparent===!1&&y.blending===Eo&&y.alphaToCoverage===!1,alphaMap:Ot,alphaTest:Gt,alphaHash:me,combine:y.combine,mapUv:re&&u(y.map.channel),aoMapUv:Lt&&u(y.aoMap.channel),lightMapUv:It&&u(y.lightMap.channel),bumpMapUv:Vt&&u(y.bumpMap.channel),normalMapUv:Ht&&u(y.normalMap.channel),displacementMapUv:be&&u(y.displacementMap.channel),emissiveMapUv:Qt&&u(y.emissiveMap.channel),metalnessMapUv:ve&&u(y.metalnessMap.channel),roughnessMapUv:_e&&u(y.roughnessMap.channel),anisotropyMapUv:pe&&u(y.anisotropyMap.channel),clearcoatMapUv:H&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:R&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:mt&&u(y.sheenRoughnessMap.channel),specularMapUv:xt&&u(y.specularMap.channel),specularColorMapUv:Ft&&u(y.specularColorMap.channel),specularIntensityMapUv:Z&&u(y.specularIntensityMap.channel),transmissionMapUv:_t&&u(y.transmissionMap.channel),thicknessMapUv:gt&&u(y.thicknessMap.channel),alphaMapUv:Ot&&u(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ht||se),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!D.attributes.uv&&(re||Ot),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&Ht===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:lt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:I.filter(qt=>qt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pt,decodeVideoTexture:re&&y.map.isVideoTexture===!0&&je.getTransfer(y.map.colorSpace)===vn,decodeVideoTextureEmissive:Qt&&y.emissiveMap.isVideoTexture===!0&&je.getTransfer(y.emissiveMap.colorSpace)===vn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ti,flipSided:y.side===si,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Fe&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&y.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function x(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)T.push(F),T.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(g(T,y),m(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let T=f[y.type],F;if(T){let z=Yr[T];F=ug.clone(z.uniforms)}else F=y.uniforms;return F}function E(y,T){let F=h.get(T);return F!==void 0?++F.usedTimes:(F=new Sb(n,T,y,r),c.push(F),h.set(T,F)),F}function S(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function C(y){o.remove(y)}function A(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:E,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:A}}function wb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function Rb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function kg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ig(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,p,x,g,m){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:u,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},n[t]=M):(M.id=f.id,M.object=f,M.geometry=u,M.material=p,M.materialVariant=a(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=g,M.group=m),t++,M}function l(f,u,p,x,g,m,M){M.reversedDepth===!0&&(g=-g);let E=o(f,u,p,x,g,m);p.transmission>0?i.push(E):p.transparent===!0?r.push(E):e.push(E)}function c(f,u,p,x,g,m){let M=o(f,u,p,x,g,m);p.transmission>0?i.unshift(M):p.transparent===!0?r.unshift(M):e.unshift(M)}function h(f,u){e.length>1&&e.sort(f||Rb),i.length>1&&i.sort(u||kg),r.length>1&&r.sort(u||kg)}function d(){for(let f=t,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function Cb(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new Ig,n.set(i,[a])):r>=s.length?(a=new Ig,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function kb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new et,color:new ie};break;case"SpotLight":e={position:new et,direction:new et,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new et,halfWidth:new et,halfHeight:new et};break}return n[t.id]=e,e}}}function Ib(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Pb=0;function Db(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Lb(n){let t=new kb,e=Ib(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new et);let r=new et,s=new rn,a=new rn;function o(c){let h=0,d=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let u=0,p=0,x=0,g=0,m=0,M=0,E=0,S=0,C=0,A=0,y=0,T=0,F=0,z=0;c.sort(Db);for(let I=0,G=c.length;I<G;I++){let D=c[I],Y=D.color,O=D.intensity,L=D.distance,$=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Zs?$=D.shadow.map.texture:$=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=Y.r*O,d+=Y.g*O,f+=Y.b*O;else if(D.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(D.sh.coefficients[q],O);z++}else if(D.isSunLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ut=D.shadow,W=e.get(D);W.shadowIntensity=ut.intensity,W.shadowBias=ut.bias,W.shadowNormalBias=ut.normalBias,W.shadowRadius=ut.radius,W.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=$;let lt=ut.getViewportCount();for(let Ut=0;Ut<lt;Ut++)i.sunShadowMatrix[x+Ut]=ut.getMatrix(Ut),i.sunShadowCascade[x+Ut]=ut._cascadeData[Ut];x+=lt,p++}i.sun[u]=q,u++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ut=D.shadow,W=e.get(D);W.shadowIntensity=ut.intensity,W.shadowBias=ut.bias,W.shadowNormalBias=ut.normalBias,W.shadowRadius=ut.radius,W.shadowMapSize=ut.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=$,i.directionalShadowMatrix[g]=D.shadow.matrix,C++}i.directional[g]=q,g++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(Y).multiplyScalar(O),q.distance=L,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,i.spot[M]=q;let ut=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,ut.updateMatrices(D),D.castShadow&&F++),i.spotLightMatrix[M]=ut.matrix,D.castShadow){let W=e.get(D);W.shadowIntensity=ut.intensity,W.shadowBias=ut.bias,W.shadowNormalBias=ut.normalBias,W.shadowRadius=ut.radius,W.shadowMapSize=ut.mapSize,i.spotShadow[M]=W,i.spotShadowMap[M]=$,y++}M++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(Y).multiplyScalar(O),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=q,E++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let ut=D.shadow,W=e.get(D);W.shadowIntensity=ut.intensity,W.shadowBias=ut.bias,W.shadowNormalBias=ut.normalBias,W.shadowRadius=ut.radius,W.shadowMapSize=ut.mapSize,W.shadowCameraNear=ut.camera.near,W.shadowCameraFar=ut.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=D.shadow.matrix,A++}i.point[m]=q,m++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(O),q.groundColor.copy(D.groundColor).multiplyScalar(O),i.hemi[S]=q,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=jt.LTC_FLOAT_1,i.rectAreaLTC2=jt.LTC_FLOAT_2):(i.rectAreaLTC1=jt.LTC_HALF_1,i.rectAreaLTC2=jt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let X=i.hash;(X.sunLength!==u||X.directionalLength!==g||X.pointLength!==m||X.spotLength!==M||X.rectAreaLength!==E||X.hemiLength!==S||X.numSunShadows!==p||X.numDirectionalShadows!==C||X.numPointShadows!==A||X.numSpotShadows!==y||X.numSpotMaps!==T||X.numLightProbes!==z)&&(i.sun.length=u,i.directional.length=g,i.spot.length=M,i.rectArea.length=E,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-F,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=z,X.sunLength=u,X.directionalLength=g,X.pointLength=m,X.spotLength=M,X.rectAreaLength=E,X.hemiLength=S,X.numSunShadows=p,X.numDirectionalShadows=C,X.numPointShadows=A,X.numSpotShadows=y,X.numSpotMaps=T,X.numLightProbes=z,i.version=Pb++)}function l(c,h){let d=0,f=0,u=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let S=c[M];if(S.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let C=i.directional[f];C.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),f++}else if(S.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let C=i.rectArea[x];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let C=i.point[u];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let C=i.hemi[g];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Pg(n){let t=new Lb(n),e=[],i=[],r=[];function s(d){h.camera=d,e.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zb(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Pg(n),t.set(r,[o])):s>=a.length?(o=new Pg(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Nb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ub=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fb=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],Ob=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],Dg=new rn,$l=new et,M0=new et;function Bb(n,t,e){let i=new Hs,r=new wt,s=new wt,a=new Fn,o=new Gu,l=new Vu,c={},h=e.maxTextureSize,d={[Ks]:si,[si]:Ks,[ti]:ti},f=new Vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Nb,fragmentShader:Ub}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new An;p.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ee(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let m=this.type;this.render=function(A,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Mm&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa);let F=n.getRenderTarget(),z=n.getActiveCubeFace(),X=n.getActiveMipmapLevel(),I=n.state;I.setBlending(va),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let G=m!==this.type;G&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Y=>Y.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Y=A.length;D<Y;D++){let O=A[D],L=O.shadow;if(L===void 0){Re("WebGLShadowMap:",O,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);let $=L.getFrameExtents();r.multiply($),s.copy(L.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/$.x),r.x=s.x*$.x,L.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/$.y),r.y=s.y*$.y,L.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=q,L.map===null||G===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===So){if(O.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Pi(r.x,r.y,{format:Zs,type:br,minFilter:ki,magFilter:ki,generateMipmaps:!1}),L.map.texture.name=O.name+".shadowMap",L.map.depthTexture=new ys(r.x,r.y,hr),L.map.depthTexture.name=O.name+".shadowMapDepth",L.map.depthTexture.format=ms,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=fi,L.map.depthTexture.magFilter=fi}else O.isPointLight?(L.map=new Ql(r.x),L.map.depthTexture=new El(r.x,Mr)):(L.map=new Pi(r.x,r.y),L.map.depthTexture=new ys(r.x,r.y,Mr)),L.map.depthTexture.name=O.name+".shadowMap",L.map.depthTexture.format=ms,this.type===xa?(L.map.depthTexture.compareFunction=q?a0:s0,L.map.depthTexture.minFilter=ki,L.map.depthTexture.magFilter=ki):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=fi,L.map.depthTexture.magFilter=fi);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==r.x||L.map.height!==r.y)&&L.map.setSize(r.x,r.y);let ut=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();O.isPointLight!==!0&&L.updateMatrices(O,T);let W=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:T.layers;for(let lt=0;lt<ut;lt++){let Ut=L.getCamera(lt);if(O.isPointLight){let ct=L.camera,yt=L.matrix,Et=O.distance||ct.far;Et!==ct.far&&(ct.far=Et,ct.updateProjectionMatrix()),$l.setFromMatrixPosition(O.matrixWorld),ct.position.copy($l),M0.copy(ct.position),M0.add(Fb[lt]),ct.up.copy(Ob[lt]),ct.lookAt(M0),ct.updateMatrixWorld(),yt.makeTranslation(-$l.x,-$l.y,-$l.z),Dg.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Dg,ct.coordinateSystem,ct.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,lt),n.clear();else{lt===0&&(n.setRenderTarget(L.map),n.clear());let ct=L.getViewport(lt);a.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),I.viewport(a)}i=L.getFrustum(lt),S(y,T,Ut,O,W,this.type)}L.isPointLightShadow!==!0&&this.type===So&&M(L,T),L.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(F,z,X)};function M(A,y){let T=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null?A.mapPass=new Pi(r.x,r.y,{format:Zs,type:br}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(y,null,T,f,x,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(y,null,T,u,x,null)}function E(A,y,T,F){let z=null,X=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(X!==void 0)z=X;else if(z=T.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let I=z.uuid,G=y.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let Y=D[G];Y===void 0&&(Y=z.clone(),D[G]=Y,y.addEventListener("dispose",C)),z=Y}if(z.visible=y.visible,z.wireframe=y.wireframe,F===So?z.side=y.shadowSide!==null?y.shadowSide:y.side:z.side=y.shadowSide!==null?y.shadowSide:d[y.side],z.alphaMap=y.alphaMap,z.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,z.map=y.map,z.clipShadows=y.clipShadows,z.clippingPlanes=y.clippingPlanes,z.clipIntersection=y.clipIntersection,z.displacementMap=y.displacementMap,z.displacementScale=y.displacementScale,z.displacementBias=y.displacementBias,z.wireframeLinewidth=y.wireframeLinewidth,z.linewidth=y.linewidth,T.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let I=n.properties.get(z);I.light=T}return z}function S(A,y,T,F,z,X){if(A.visible===!1)return;if(A.layers.test(z)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&X===So)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let D=t.update(A),Y=A.material;if(Array.isArray(Y)){let O=D.groups;for(let L=0,$=O.length;L<$;L++){let q=O[L],ut=Y[q.materialIndex];if(ut&&ut.visible){let W=E(A,ut,F,X);A.onBeforeShadow(n,A,y,T,D,W,q),n.renderBufferDirect(T,null,D,W,A,q),A.onAfterShadow(n,A,y,T,D,W,q)}}}else if(Y.visible){let O=E(A,Y,F,X);A.onBeforeShadow(n,A,y,T,D,O,null),n.renderBufferDirect(T,null,D,O,A,null),A.onAfterShadow(n,A,y,T,D,O,null)}}let G=A.children;for(let D=0,Y=G.length;D<Y;D++)S(G[D],y,T,F,z,X)}function C(A){A.target.removeEventListener("dispose",C);for(let T in c){let F=c[T],z=A.target.uuid;z in F&&(F[z].dispose(),delete F[z])}}}function Hb(n,t){function e(){let Z=!1,_t=new Fn,gt=null,Bt=new Fn(0,0,0,0);return{setMask:function(Ot){gt!==Ot&&!Z&&(n.colorMask(Ot,Ot,Ot,Ot),gt=Ot)},setLocked:function(Ot){Z=Ot},setClear:function(Ot,Gt,me,Fe,Pt){Pt===!0&&(Ot*=Fe,Gt*=Fe,me*=Fe),_t.set(Ot,Gt,me,Fe),Bt.equals(_t)===!1&&(n.clearColor(Ot,Gt,me,Fe),Bt.copy(_t))},reset:function(){Z=!1,gt=null,Bt.set(-1,0,0,0)}}}function i(){let Z=!1,_t=!1,gt=null,Bt=null,Ot=null;return{setReversed:function(Gt){if(_t!==Gt){let me=t.get("EXT_clip_control");Gt?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),_t=Gt;let Fe=Ot;Ot=null,this.setClear(Fe)}},getReversed:function(){return _t},setTest:function(Gt){Gt?Mt(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(Gt){gt!==Gt&&!Z&&(n.depthMask(Gt),gt=Gt)},setFunc:function(Gt){if(_t&&(Gt=tg[Gt]),Bt!==Gt){switch(Gt){case Mu:n.depthFunc(n.NEVER);break;case bu:n.depthFunc(n.ALWAYS);break;case Su:n.depthFunc(n.LESS);break;case oo:n.depthFunc(n.LEQUAL);break;case Eu:n.depthFunc(n.EQUAL);break;case Tu:n.depthFunc(n.GEQUAL);break;case Au:n.depthFunc(n.GREATER);break;case wu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Bt=Gt}},setLocked:function(Gt){Z=Gt},setClear:function(Gt){Ot!==Gt&&(Ot=Gt,_t&&(Gt=1-Gt),n.clearDepth(Gt))},reset:function(){Z=!1,gt=null,Bt=null,Ot=null,_t=!1}}}function r(){let Z=!1,_t=null,gt=null,Bt=null,Ot=null,Gt=null,me=null,Fe=null,Pt=null;return{setTest:function(ge){Z||(ge?Mt(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(ge){_t!==ge&&!Z&&(n.stencilMask(ge),_t=ge)},setFunc:function(ge,Ie,qt){(gt!==ge||Bt!==Ie||Ot!==qt)&&(n.stencilFunc(ge,Ie,qt),gt=ge,Bt=Ie,Ot=qt)},setOp:function(ge,Ie,qt){(Gt!==ge||me!==Ie||Fe!==qt)&&(n.stencilOp(ge,Ie,qt),Gt=ge,me=Ie,Fe=qt)},setLocked:function(ge){Z=ge},setClear:function(ge){Pt!==ge&&(n.clearStencil(ge),Pt=ge)},reset:function(){Z=!1,_t=null,gt=null,Bt=null,Ot=null,Gt=null,me=null,Fe=null,Pt=null}}}let s=new e,a=new i,o=new r,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],x=null,g=!1,m=null,M=null,E=null,S=null,C=null,A=null,y=null,T=new ie(0,0,0),F=0,z=!1,X=null,I=null,G=null,D=null,Y=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,$=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),L=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),L=$>=2);let ut=null,W={},lt=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),ct=new Fn().fromArray(lt),yt=new Fn().fromArray(Ut);function Et(Z,_t,gt,Bt){let Ot=new Uint8Array(4),Gt=n.createTexture();n.bindTexture(Z,Gt),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let me=0;me<gt;me++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,Bt,0,n.RGBA,n.UNSIGNED_BYTE,Ot):n.texImage2D(_t+me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ot);return Gt}let Ct={};Ct[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(oo),Vt(!1),Ht(Bd),Mt(n.CULL_FACE),Lt(va);function Mt(Z){h[Z]!==!0&&(n.enable(Z),h[Z]=!0)}function bt(Z){h[Z]!==!1&&(n.disable(Z),h[Z]=!1)}function Zt(Z,_t){return f[Z]!==_t?(n.bindFramebuffer(Z,_t),f[Z]=_t,Z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_t),Z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function re(Z,_t){let gt=p,Bt=!1;if(Z){gt=u.get(_t),gt===void 0&&(gt=[],u.set(_t,gt));let Ot=Z.textures;if(gt.length!==Ot.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let Gt=0,me=Ot.length;Gt<me;Gt++)gt[Gt]=n.COLOR_ATTACHMENT0+Gt;gt.length=Ot.length,Bt=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,Bt=!0);Bt&&n.drawBuffers(gt)}function Ee(Z){return x!==Z?(n.useProgram(Z),x=Z,!0):!1}let Ue={[_a]:n.FUNC_ADD,[Sm]:n.FUNC_SUBTRACT,[Em]:n.FUNC_REVERSE_SUBTRACT};Ue[Tm]=n.MIN,Ue[Am]=n.MAX;let vt={[wm]:n.ZERO,[Rm]:n.ONE,[Cm]:n.SRC_COLOR,[Wd]:n.SRC_ALPHA,[zm]:n.SRC_ALPHA_SATURATE,[Dm]:n.DST_COLOR,[Im]:n.DST_ALPHA,[km]:n.ONE_MINUS_SRC_COLOR,[Xd]:n.ONE_MINUS_SRC_ALPHA,[Lm]:n.ONE_MINUS_DST_COLOR,[Pm]:n.ONE_MINUS_DST_ALPHA,[Nm]:n.CONSTANT_COLOR,[Um]:n.ONE_MINUS_CONSTANT_COLOR,[Fm]:n.CONSTANT_ALPHA,[Om]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(Z,_t,gt,Bt,Ot,Gt,me,Fe,Pt,ge){if(Z===va){g===!0&&(bt(n.BLEND),g=!1);return}if(g===!1&&(Mt(n.BLEND),g=!0),Z!==bm){if(Z!==m||ge!==z){if((M!==_a||C!==_a)&&(n.blendEquation(n.FUNC_ADD),M=_a,C=_a),ge)switch(Z){case Eo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hd:n.blendFunc(n.ONE,n.ONE);break;case Gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:we("WebGLState: Invalid blending: ",Z);break}else switch(Z){case Eo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gd:we("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vd:we("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:we("WebGLState: Invalid blending: ",Z);break}E=null,S=null,A=null,y=null,T.set(0,0,0),F=0,m=Z,z=ge}return}Ot=Ot||_t,Gt=Gt||gt,me=me||Bt,(_t!==M||Ot!==C)&&(n.blendEquationSeparate(Ue[_t],Ue[Ot]),M=_t,C=Ot),(gt!==E||Bt!==S||Gt!==A||me!==y)&&(n.blendFuncSeparate(vt[gt],vt[Bt],vt[Gt],vt[me]),E=gt,S=Bt,A=Gt,y=me),(Fe.equals(T)===!1||Pt!==F)&&(n.blendColor(Fe.r,Fe.g,Fe.b,Pt),T.copy(Fe),F=Pt),m=Z,z=!1}function It(Z,_t){Z.side===ti?bt(n.CULL_FACE):Mt(n.CULL_FACE);let gt=Z.side===si;_t&&(gt=!gt),Vt(gt),Z.blending===Eo&&Z.transparent===!1?Lt(va):Lt(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),a.setFunc(Z.depthFunc),a.setTest(Z.depthTest),a.setMask(Z.depthWrite),s.setMask(Z.colorWrite);let Bt=Z.stencilWrite;o.setTest(Bt),Bt&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Qt(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(Z){X!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),X=Z)}function Ht(Z){Z!==vm?(Mt(n.CULL_FACE),Z!==I&&(Z===Bd?n.cullFace(n.BACK):Z===_m?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),I=Z}function be(Z){Z!==G&&(L&&n.lineWidth(Z),G=Z)}function Qt(Z,_t,gt){Z?(Mt(n.POLYGON_OFFSET_FILL),(D!==_t||Y!==gt)&&(D=_t,Y=gt,a.getReversed()&&(_t=-_t,gt=-gt),n.polygonOffset(_t,gt))):bt(n.POLYGON_OFFSET_FILL)}function ve(Z){Z?Mt(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function _e(Z){Z===void 0&&(Z=n.TEXTURE0+O-1),ut!==Z&&(n.activeTexture(Z),ut=Z)}function se(Z,_t,gt){gt===void 0&&(ut===null?gt=n.TEXTURE0+O-1:gt=ut);let Bt=W[gt];Bt===void 0&&(Bt={type:void 0,texture:void 0},W[gt]=Bt),(Bt.type!==Z||Bt.texture!==_t)&&(ut!==gt&&(n.activeTexture(gt),ut=gt),n.bindTexture(Z,_t||Ct[Z]),Bt.type=Z,Bt.texture=_t)}function Q(){let Z=W[ut];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function Ke(){try{n.compressedTexImage2D(...arguments)}catch(Z){we("WebGLState:",Z)}}function de(){try{n.compressedTexImage3D(...arguments)}catch(Z){we("WebGLState:",Z)}}function Dt(){try{n.texSubImage2D(...arguments)}catch(Z){we("WebGLState:",Z)}}function Tt(){try{n.texSubImage3D(...arguments)}catch(Z){we("WebGLState:",Z)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){we("WebGLState:",Z)}}function ue(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){we("WebGLState:",Z)}}function pe(){try{n.texStorage2D(...arguments)}catch(Z){we("WebGLState:",Z)}}function H(){try{n.texStorage3D(...arguments)}catch(Z){we("WebGLState:",Z)}}function R(){try{n.texImage2D(...arguments)}catch(Z){we("WebGLState:",Z)}}function at(){try{n.texImage3D(...arguments)}catch(Z){we("WebGLState:",Z)}}function K(Z){return d[Z]!==void 0?d[Z]:n.getParameter(Z)}function nt(Z,_t){d[Z]!==_t&&(n.pixelStorei(Z,_t),d[Z]=_t)}function Rt(Z){ct.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),ct.copy(Z))}function zt(Z){yt.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),yt.copy(Z))}function mt(Z,_t){let gt=c.get(_t);gt===void 0&&(gt=new WeakMap,c.set(_t,gt));let Bt=gt.get(Z);Bt===void 0&&(Bt=n.getUniformBlockIndex(_t,Z.name),n.uniformBlockBinding(_t,Bt,Bt),gt.set(Z,Bt))}function xt(Z,_t,gt){let Ot=c.get(_t).get(Z);l[Ot]!==gt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ot,gt),l[Ot]=gt)}function Ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},ut=null,W={},f={},l={},u=new WeakMap,p=[],x=null,g=!1,m=null,M=null,E=null,S=null,C=null,A=null,y=null,T=new ie(0,0,0),F=0,z=!1,X=null,I=null,G=null,D=null,Y=null,ct.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Mt,disable:bt,bindFramebuffer:Zt,drawBuffers:re,useProgram:Ee,setBlending:Lt,setMaterial:It,setFlipSided:Vt,setCullFace:Ht,setLineWidth:be,setPolygonOffset:Qt,setScissorTest:ve,activeTexture:_e,bindTexture:se,unbindTexture:Q,compressedTexImage2D:Ke,compressedTexImage3D:de,texImage2D:R,texImage3D:at,pixelStorei:nt,getParameter:K,updateUBOMapping:mt,uniformBlockBinding:xt,texStorage2D:pe,texStorage3D:H,texSubImage2D:Dt,texSubImage3D:Tt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:ue,scissor:Rt,viewport:zt,reset:Ft}}function Gb(n,t,e,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,x=new FinalizationRegistry(H=>p.delete(H)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(H,R){return g?new OffscreenCanvas(H,R):ml("canvas")}function M(H,R,at){let K=1,nt=pe(H);if((nt.width>at||nt.height>at)&&(K=at/Math.max(nt.width,nt.height)),K<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Rt=Math.floor(K*nt.width),zt=Math.floor(K*nt.height);f===void 0&&(f=m(Rt,zt));let mt=R?m(Rt,zt):f;return mt.width=Rt,mt.height=zt,mt.getContext("2d").drawImage(H,0,0,Rt,zt),Re("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Rt+"x"+zt+")."),mt}else return"data"in H&&Re("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),H;return H}function E(H){return H.generateMipmaps}function S(H){n.generateMipmap(H)}function C(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(H,R,at,K,nt,Rt=!1){if(H!==null){if(n[H]!==void 0)return n[H];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let zt;K&&(zt=t.get("EXT_texture_norm16"),zt||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=R;if(R===n.RED&&(at===n.FLOAT&&(mt=n.R32F),at===n.HALF_FLOAT&&(mt=n.R16F),at===n.UNSIGNED_BYTE&&(mt=n.R8),at===n.UNSIGNED_SHORT&&zt&&(mt=zt.R16_EXT),at===n.SHORT&&zt&&(mt=zt.R16_SNORM_EXT)),R===n.RED_INTEGER&&(at===n.UNSIGNED_BYTE&&(mt=n.R8UI),at===n.UNSIGNED_SHORT&&(mt=n.R16UI),at===n.UNSIGNED_INT&&(mt=n.R32UI),at===n.BYTE&&(mt=n.R8I),at===n.SHORT&&(mt=n.R16I),at===n.INT&&(mt=n.R32I)),R===n.RG&&(at===n.FLOAT&&(mt=n.RG32F),at===n.HALF_FLOAT&&(mt=n.RG16F),at===n.UNSIGNED_BYTE&&(mt=n.RG8),at===n.UNSIGNED_SHORT&&zt&&(mt=zt.RG16_EXT),at===n.SHORT&&zt&&(mt=zt.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(at===n.UNSIGNED_BYTE&&(mt=n.RG8UI),at===n.UNSIGNED_SHORT&&(mt=n.RG16UI),at===n.UNSIGNED_INT&&(mt=n.RG32UI),at===n.BYTE&&(mt=n.RG8I),at===n.SHORT&&(mt=n.RG16I),at===n.INT&&(mt=n.RG32I)),R===n.RGB_INTEGER&&(at===n.UNSIGNED_BYTE&&(mt=n.RGB8UI),at===n.UNSIGNED_SHORT&&(mt=n.RGB16UI),at===n.UNSIGNED_INT&&(mt=n.RGB32UI),at===n.BYTE&&(mt=n.RGB8I),at===n.SHORT&&(mt=n.RGB16I),at===n.INT&&(mt=n.RGB32I)),R===n.RGBA_INTEGER&&(at===n.UNSIGNED_BYTE&&(mt=n.RGBA8UI),at===n.UNSIGNED_SHORT&&(mt=n.RGBA16UI),at===n.UNSIGNED_INT&&(mt=n.RGBA32UI),at===n.BYTE&&(mt=n.RGBA8I),at===n.SHORT&&(mt=n.RGBA16I),at===n.INT&&(mt=n.RGBA32I)),R===n.RGB&&(at===n.UNSIGNED_SHORT&&zt&&(mt=zt.RGB16_EXT),at===n.SHORT&&zt&&(mt=zt.RGB16_SNORM_EXT),at===n.UNSIGNED_INT_5_9_9_9_REV&&(mt=n.RGB9_E5),at===n.UNSIGNED_INT_10F_11F_11F_REV&&(mt=n.R11F_G11F_B10F)),R===n.RGBA){let xt=Rt?pl:je.getTransfer(nt);at===n.FLOAT&&(mt=n.RGBA32F),at===n.HALF_FLOAT&&(mt=n.RGBA16F),at===n.UNSIGNED_BYTE&&(mt=xt===vn?n.SRGB8_ALPHA8:n.RGBA8),at===n.UNSIGNED_SHORT&&zt&&(mt=zt.RGBA16_EXT),at===n.SHORT&&zt&&(mt=zt.RGBA16_SNORM_EXT),at===n.UNSIGNED_SHORT_4_4_4_4&&(mt=n.RGBA4),at===n.UNSIGNED_SHORT_5_5_5_1&&(mt=n.RGB5_A1)}return(mt===n.R16F||mt===n.R32F||mt===n.RG16F||mt===n.RG32F||mt===n.RGBA16F||mt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function y(H,R){let at;return H?R===null||R===Mr||R===ba?at=n.DEPTH24_STENCIL8:R===hr?at=n.DEPTH32F_STENCIL8:R===Ao&&(at=n.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Mr||R===ba?at=n.DEPTH_COMPONENT24:R===hr?at=n.DEPTH_COMPONENT32F:R===Ao&&(at=n.DEPTH_COMPONENT16),at}function T(H,R){return E(H)===!0||H.isFramebufferTexture&&H.minFilter!==fi&&H.minFilter!==ki?Math.log2(Math.max(R.width,R.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?R.mipmaps.length:1}function F(H){let R=new WeakRef(H);i.get(H).__ref=R,p.add(R),x.register(H,R,R)}function z(H){let R=i.get(H).__ref;R!==void 0&&(p.delete(R),x.unregister(R))}function X(H){G(H.target)}function I(H){D(H.target)}function G(H){H.removeEventListener("dispose",X),z(H),O(H),H.isVideoTexture&&h.delete(H),H.isHTMLTexture&&d.delete(H)}function D(H){H.removeEventListener("dispose",I),z(H),$(H)}function Y(){for(let H of p){let R=H.deref();R!==void 0&&(R.isRenderTarget===!0?D(R):G(R))}p.clear(),d.clear()}function O(H){let R=i.get(H);if(R.__webglInit===void 0)return;let at=H.source,K=u.get(at);if(K){let nt=K[R.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&L(H),Object.keys(K).length===0&&u.delete(at)}i.remove(H)}function L(H){let R=i.get(H);n.deleteTexture(R.__webglTexture);let at=H.source,K=u.get(at);delete K[R.__cacheKey],a.memory.textures--}function $(H){let R=i.get(H);R.__depthDisposeCallback&&R.__depthDisposeCallback();let at=H.depthTexture;if(at&&at.renderTarget===H&&G(at),H.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(R.__webglFramebuffer[nt]))for(let Rt=0;Rt<R.__webglFramebuffer[nt].length;Rt++)n.deleteFramebuffer(R.__webglFramebuffer[nt][Rt]);else n.deleteFramebuffer(R.__webglFramebuffer[nt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[nt])}else{if(Array.isArray(R.__webglFramebuffer))for(let nt=0;nt<R.__webglFramebuffer.length;nt++)n.deleteFramebuffer(R.__webglFramebuffer[nt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let nt=0;nt<R.__webglColorRenderbuffer.length;nt++)R.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[nt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let K=H.textures;for(let nt=0,Rt=K.length;nt<Rt;nt++){let zt=i.get(K[nt]);zt.__webglTexture&&(n.deleteTexture(zt.__webglTexture),a.memory.textures--),i.remove(K[nt])}i.remove(H)}let q=0;function ut(){q=0}function W(){return q}function lt(H){q=H}function Ut(){let H=q;return H>=r.maxTextures&&Re("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,H}function ct(H){let R=[];return R.push(H.wrapS),R.push(H.wrapT),R.push(H.wrapR||0),R.push(H.magFilter),R.push(H.minFilter),R.push(H.anisotropy),R.push(H.internalFormat),R.push(H.format),R.push(H.type),R.push(H.generateMipmaps),R.push(H.mipmapsAutoUpdate),R.push(H.premultiplyAlpha),R.push(H.flipY),R.push(H.unpackAlignment),R.push(H.colorSpace),R.join()}function yt(H,R){let at=i.get(H);if(H.isVideoTexture&&Ge(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&at.__version!==H.version){let K=H.image;if(K===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{It(at,H,R);return}}else H.isExternalTexture&&(at.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,at.__webglTexture,n.TEXTURE0+R)}function Et(H,R){let at=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&at.__version!==H.version){It(at,H,R);return}else H.isExternalTexture&&(at.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,at.__webglTexture,n.TEXTURE0+R)}function Ct(H,R){let at=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&at.__version!==H.version){It(at,H,R);return}e.bindTexture(n.TEXTURE_3D,at.__webglTexture,n.TEXTURE0+R)}function Mt(H,R){let at=i.get(H);if(H.version>0&&at.__version!==H.version){Vt(at,H,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture,n.TEXTURE0+R)}let bt={[lo]:n.REPEAT,[Fr]:n.CLAMP_TO_EDGE,[Ru]:n.MIRRORED_REPEAT},Zt={[fi]:n.NEAREST,[Gm]:n.NEAREST_MIPMAP_NEAREST,[Vl]:n.NEAREST_MIPMAP_LINEAR,[ki]:n.LINEAR,[sh]:n.LINEAR_MIPMAP_NEAREST,[_s]:n.LINEAR_MIPMAP_LINEAR},re={[Ym]:n.NEVER,[o0]:n.ALWAYS,[Km]:n.LESS,[s0]:n.LEQUAL,[Zm]:n.EQUAL,[a0]:n.GEQUAL,[qm]:n.GREATER,[Jm]:n.NOTEQUAL};function Ee(H,R){if(R.type===hr&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ki||R.magFilter===sh||R.magFilter===Vl||R.magFilter===_s||R.minFilter===ki||R.minFilter===sh||R.minFilter===Vl||R.minFilter===_s)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,bt[R.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,bt[R.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,bt[R.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,Zt[R.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,Zt[R.minFilter]),R.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,re[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===fi||R.minFilter!==Vl&&R.minFilter!==_s||R.type===hr&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(H,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Ue(H,R){let at=!1;H.__webglInit===void 0&&(H.__webglInit=!0,R.addEventListener("dispose",X),F(R));let K=R.source,nt=u.get(K);nt===void 0&&(nt={},u.set(K,nt));let Rt=ct(R);if(Rt!==H.__cacheKey){nt[Rt]===void 0&&(nt[Rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,at=!0),nt[Rt].usedTimes++;let zt=nt[H.__cacheKey];zt!==void 0&&(nt[H.__cacheKey].usedTimes--,zt.usedTimes===0&&L(R)),H.__cacheKey=Rt,H.__webglTexture=nt[Rt].texture}return at}function vt(H,R,at){return Math.floor(Math.floor(H/at)/R)}function Lt(H,R,at,K){let Rt=H.updateRanges;if(Rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,at,K,R.data);else{Rt.sort((Z,_t)=>Z.start-_t.start);let zt=0;for(let Z=1;Z<Rt.length;Z++){let _t=Rt[zt],gt=Rt[Z],Bt=_t.start+_t.count,Ot=vt(gt.start,R.width,4),Gt=vt(_t.start,R.width,4);gt.start<=Bt+1&&Ot===Gt&&vt(gt.start+gt.count-1,R.width,4)===Ot?_t.count=Math.max(_t.count,gt.start+gt.count-_t.start):(++zt,Rt[zt]=gt)}Rt.length=zt+1;let mt=e.getParameter(n.UNPACK_ROW_LENGTH),xt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Z=0,_t=Rt.length;Z<_t;Z++){let gt=Rt[Z],Bt=Math.floor(gt.start/4),Ot=Math.ceil(gt.count/4),Gt=Bt%R.width,me=Math.floor(Bt/R.width),Fe=Ot,Pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,me),e.texSubImage2D(n.TEXTURE_2D,0,Gt,me,Fe,Pt,at,K,R.data)}H.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,mt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ft)}}function It(H,R,at){let K=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(K=n.TEXTURE_3D);let nt=Ue(H,R),Rt=R.source;e.bindTexture(K,H.__webglTexture,n.TEXTURE0+at);let zt=i.get(Rt);if(Rt.version!==zt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+at),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Pt=je.getPrimaries(je.workingColorSpace),ge=R.colorSpace===bs?null:je.getPrimaries(R.colorSpace),Ie=R.colorSpace===bs||Pt===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let xt=M(R.image,!1,r.maxTextureSize);xt=ue(R,xt);let Ft=s.convert(R.format,R.colorSpace),Z=s.convert(R.type),_t=A(R.internalFormat,Ft,Z,R.normalized,R.colorSpace,R.isVideoTexture);Ee(K,R);let gt,Bt=R.mipmaps,Ot=R.isVideoTexture!==!0,Gt=zt.__version===void 0||nt===!0,me=Rt.dataReady,Fe=T(R,xt);if(R.isDepthTexture)_t=y(R.format===Ms,R.type),Gt&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,_t,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,_t,xt.width,xt.height,0,Ft,Z,null));else if(R.isDataTexture)if(Bt.length>0){Ot&&Gt&&e.texStorage2D(n.TEXTURE_2D,Fe,_t,Bt[0].width,Bt[0].height);for(let Pt=0,ge=Bt.length;Pt<ge;Pt++)gt=Bt[Pt],Ot?me&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,gt.width,gt.height,Ft,Z,gt.data):e.texImage2D(n.TEXTURE_2D,Pt,_t,gt.width,gt.height,0,Ft,Z,gt.data);R.generateMipmaps=!1}else Ot?(Gt&&e.texStorage2D(n.TEXTURE_2D,Fe,_t,xt.width,xt.height),me&&Lt(R,xt,Ft,Z)):e.texImage2D(n.TEXTURE_2D,0,_t,xt.width,xt.height,0,Ft,Z,xt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ot&&Gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,_t,Bt[0].width,Bt[0].height,xt.depth);for(let Pt=0,ge=Bt.length;Pt<ge;Pt++)if(gt=Bt[Pt],R.format!==Sr)if(Ft!==null)if(Ot){if(me)if(R.layerUpdates.size>0){let Ie=p0(gt.width,gt.height,R.format,R.type);for(let qt of R.layerUpdates){let yn=gt.data.subarray(qt*Ie/gt.data.BYTES_PER_ELEMENT,(qt+1)*Ie/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,qt,gt.width,gt.height,1,Ft,yn)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,0,gt.width,gt.height,xt.depth,Ft,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Pt,_t,gt.width,gt.height,xt.depth,0,gt.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?me&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Pt,0,0,0,gt.width,gt.height,xt.depth,Ft,Z,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Pt,_t,gt.width,gt.height,xt.depth,0,Ft,Z,gt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ot&&Gt&&e.texStorage2D(n.TEXTURE_2D,Fe,_t,Bt[0].width,Bt[0].height);for(let Pt=0,ge=Bt.length;Pt<ge;Pt++)gt=Bt[Pt],R.format!==Sr?Ft!==null?Ot?me&&e.compressedTexSubImage2D(n.TEXTURE_2D,Pt,0,0,gt.width,gt.height,Ft,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,Pt,_t,gt.width,gt.height,0,gt.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?me&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,gt.width,gt.height,Ft,Z,gt.data):e.texImage2D(n.TEXTURE_2D,Pt,_t,gt.width,gt.height,0,Ft,Z,gt.data)}else if(R.isDataArrayTexture)if(Ot){if(Gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,_t,xt.width,xt.height,xt.depth),me)if(R.layerUpdates.size>0){let Pt=p0(xt.width,xt.height,R.format,R.type);for(let ge of R.layerUpdates){let Ie=xt.data.subarray(ge*Pt/xt.data.BYTES_PER_ELEMENT,(ge+1)*Pt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,xt.width,xt.height,1,Ft,Z,Ie)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ft,Z,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,_t,xt.width,xt.height,xt.depth,0,Ft,Z,xt.data);else if(R.isData3DTexture)Ot?(Gt&&e.texStorage3D(n.TEXTURE_3D,Fe,_t,xt.width,xt.height,xt.depth),me&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ft,Z,xt.data)):e.texImage3D(n.TEXTURE_3D,0,_t,xt.width,xt.height,xt.depth,0,Ft,Z,xt.data);else if(R.isFramebufferTexture){if(Gt)if(Ot)e.texStorage2D(n.TEXTURE_2D,Fe,_t,xt.width,xt.height);else{let Pt=xt.width,ge=xt.height;for(let Ie=0;Ie<Fe;Ie++)e.texImage2D(n.TEXTURE_2D,Ie,_t,Pt,ge,0,Ft,Z,null),Pt>>=1,ge>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let Pt=n.canvas;if(Pt.hasAttribute("layoutsubtree")||Pt.setAttribute("layoutsubtree","true"),xt.parentNode!==Pt){Pt.appendChild(xt),d.add(R),Pt.onpaint=ge=>{let Ie=ge.changedElements;for(let qt of d)Ie.includes(qt.image)&&(qt.needsUpdate=!0)},Pt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xt);else{let Ie=n.RGBA,qt=n.RGBA,yn=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ie,qt,yn,xt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Bt.length>0){if(Ot&&Gt){let Pt=pe(Bt[0]);e.texStorage2D(n.TEXTURE_2D,Fe,_t,Pt.width,Pt.height)}for(let Pt=0,ge=Bt.length;Pt<ge;Pt++)gt=Bt[Pt],Ot?me&&e.texSubImage2D(n.TEXTURE_2D,Pt,0,0,Ft,Z,gt):e.texImage2D(n.TEXTURE_2D,Pt,_t,Ft,Z,gt);R.generateMipmaps=!1}else if(Ot){if(Gt){let Pt=pe(xt);e.texStorage2D(n.TEXTURE_2D,Fe,_t,Pt.width,Pt.height)}me&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ft,Z,xt)}else e.texImage2D(n.TEXTURE_2D,0,_t,Ft,Z,xt);E(R)&&R.mipmapsAutoUpdate===!0&&S(K),zt.__version=Rt.version,R.onUpdate&&R.onUpdate(R)}H.__version=R.version}function Vt(H,R,at){if(R.image.length!==6)return;let K=Ue(H,R),nt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+at);let Rt=i.get(nt);if(nt.version!==Rt.__version||K===!0){e.activeTexture(n.TEXTURE0+at);let zt=je.getPrimaries(je.workingColorSpace),mt=R.colorSpace===bs?null:je.getPrimaries(R.colorSpace),xt=R.colorSpace===bs||zt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Ft=R.isCompressedTexture||R.image[0].isCompressedTexture,Z=R.image[0]&&R.image[0].isDataTexture,_t=[];for(let qt=0;qt<6;qt++)!Ft&&!Z?_t[qt]=M(R.image[qt],!0,r.maxCubemapSize):_t[qt]=Z?R.image[qt].image:R.image[qt],_t[qt]=ue(R,_t[qt]);let gt=_t[0],Bt=s.convert(R.format,R.colorSpace),Ot=s.convert(R.type),Gt=A(R.internalFormat,Bt,Ot,R.normalized,R.colorSpace),me=R.isVideoTexture!==!0,Fe=Rt.__version===void 0||K===!0,Pt=nt.dataReady,ge=T(R,gt);Ee(n.TEXTURE_CUBE_MAP,R);let Ie;if(R.isDepthTexture){if(Gt=y(R.format===Ms,R.type),Fe)if(me)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Gt,gt.width,gt.height);else for(let qt=0;qt<6;qt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Gt,gt.width,gt.height,0,Bt,Ot,null)}else if(Ft){me&&Fe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Gt,gt.width,gt.height);for(let qt=0;qt<6;qt++){Ie=_t[qt].mipmaps;for(let yn=0;yn<Ie.length;yn++){let Sn=Ie[yn];R.format!==Sr?Bt!==null?me?Pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,yn,0,0,Sn.width,Sn.height,Bt,Sn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,yn,Gt,Sn.width,Sn.height,0,Sn.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,yn,0,0,Sn.width,Sn.height,Bt,Ot,Sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,yn,Gt,Sn.width,Sn.height,0,Bt,Ot,Sn.data)}}}else{if(Ie=R.mipmaps,me&&Fe){Ie.length>0&&ge++;let qt=pe(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Gt,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(Z){me?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,_t[qt].width,_t[qt].height,Bt,Ot,_t[qt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Gt,_t[qt].width,_t[qt].height,0,Bt,Ot,_t[qt].data);for(let yn=0;yn<Ie.length;yn++){let Jn=Ie[yn].image[qt].image;me?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,yn+1,0,0,Jn.width,Jn.height,Bt,Ot,Jn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,yn+1,Gt,Jn.width,Jn.height,0,Bt,Ot,Jn.data)}}else{me?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,Bt,Ot,_t[qt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Gt,Bt,Ot,_t[qt]);for(let yn=0;yn<Ie.length;yn++){let Sn=Ie[yn];me?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,yn+1,0,0,Bt,Ot,Sn.image[qt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,yn+1,Gt,Bt,Ot,Sn.image[qt])}}}E(R)&&R.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Rt.__version=nt.version,R.onUpdate&&R.onUpdate(R)}H.__version=R.version}function Ht(H,R,at,K,nt,Rt){let zt=s.convert(at.format,at.colorSpace),mt=s.convert(at.type),xt=A(at.internalFormat,zt,mt,at.normalized,at.colorSpace),Ft=i.get(R),Z=i.get(at);if(Z.__renderTarget=R,!Ft.__hasExternalTextures){let _t=Math.max(1,R.width>>Rt),gt=Math.max(1,R.height>>Rt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Rt,xt,_t,gt,R.depth,0,zt,mt,null):e.texImage2D(nt,Rt,xt,_t,gt,0,zt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,H),Tt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,nt,Z.__webglTexture,0,Dt(R)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,nt,Z.__webglTexture,Rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(H,R,at){if(n.bindRenderbuffer(n.RENDERBUFFER,H),R.depthBuffer){let K=R.depthTexture,nt=K&&K.isDepthTexture?K.type:null,Rt=y(R.stencilBuffer,nt),zt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Tt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt(R),Rt,R.width,R.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt(R),Rt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,zt,n.RENDERBUFFER,H)}else{let K=R.textures;for(let nt=0;nt<K.length;nt++){let Rt=K[nt],zt=s.convert(Rt.format,Rt.colorSpace),mt=s.convert(Rt.type),xt=A(Rt.internalFormat,zt,mt,Rt.normalized,Rt.colorSpace);Tt(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt(R),xt,R.width,R.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt(R),xt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,xt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qt(H,R,at){let K=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,H),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(R.depthTexture);nt.__renderTarget=R;let Rt=K?R.depthTexture.image[0]:R.depthTexture.image;(!nt.__webglTexture||Rt.width!==R.width||Rt.height!==R.height)&&(Rt.width=R.width,Rt.height=R.height,R.depthTexture.needsUpdate=!0),K?Mt(R.depthTexture,0):yt(R.depthTexture,0);let zt=nt.__webglTexture,mt=Dt(R),xt=K?n.TEXTURE_CUBE_MAP_POSITIVE_X+at:n.TEXTURE_2D,Ft=R.depthTexture.format===Ms?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===ms)Tt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ft,xt,zt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Ft,xt,zt,0);else if(R.depthTexture.format===Ms)Tt(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ft,xt,zt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Ft,xt,zt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(H){let R=i.get(H),at=H.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==H.depthTexture){let K=H.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),K){let nt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,K.removeEventListener("dispose",nt)};K.addEventListener("dispose",nt),R.__depthDisposeCallback=nt}R.__boundDepthTexture=K}if(H.depthTexture&&!R.__autoAllocateDepthBuffer)if(at)for(let K=0;K<6;K++)Qt(R.__webglFramebuffer[K],H,K);else H.texture.mipmaps.length>0?Qt(R.__webglFramebuffer[0],H,0):Qt(R.__webglFramebuffer,H,0);else if(at){R.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[K]),R.__webglDepthbuffer[K]===void 0)R.__webglDepthbuffer[K]=n.createRenderbuffer(),be(R.__webglDepthbuffer[K],H,!1);else{let nt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=R.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Rt)}}else if(H.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),be(R.__webglDepthbuffer,H,!1);else{let nt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(H,R,at){let K=i.get(H);R!==void 0&&Ht(K.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),at!==void 0&&ve(H)}function se(H){let R=H.texture,at=i.get(H),K=i.get(R);H.addEventListener("dispose",I),F(H);let nt=H.textures,Rt=H.isWebGLCubeRenderTarget===!0,zt=nt.length>1;if(zt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=R.version,a.memory.textures++),Rt){at.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(R.mipmaps.length>0){at.__webglFramebuffer[mt]=[];for(let xt=0;xt<R.mipmaps.length;xt++)at.__webglFramebuffer[mt][xt]=n.createFramebuffer()}else at.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(R.mipmaps.length>0){at.__webglFramebuffer=[];for(let mt=0;mt<R.mipmaps.length;mt++)at.__webglFramebuffer[mt]=n.createFramebuffer()}else at.__webglFramebuffer=n.createFramebuffer();if(zt)for(let mt=0,xt=nt.length;mt<xt;mt++){let Ft=i.get(nt[mt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=n.createTexture(),a.memory.textures++)}if(H.samples>0&&Tt(H)===!1){at.__webglMultisampledFramebuffer=n.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let mt=0;mt<nt.length;mt++){let xt=nt[mt];at.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,at.__webglColorRenderbuffer[mt]);let Ft=s.convert(xt.format,xt.colorSpace),Z=s.convert(xt.type),_t=A(xt.internalFormat,Ft,Z,xt.normalized,xt.colorSpace,H.isXRRenderTarget===!0),gt=Dt(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,_t,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,at.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(at.__webglDepthRenderbuffer=n.createRenderbuffer(),be(at.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,R);for(let mt=0;mt<6;mt++)if(R.mipmaps.length>0)for(let xt=0;xt<R.mipmaps.length;xt++)Ht(at.__webglFramebuffer[mt][xt],H,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,xt);else Ht(at.__webglFramebuffer[mt],H,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);E(R)?S(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(zt){for(let mt=0,xt=nt.length;mt<xt;mt++){let Ft=nt[mt],Z=i.get(Ft),_t=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(_t=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,Z.__webglTexture),Ee(_t,Ft),Ht(at.__webglFramebuffer,H,Ft,n.COLOR_ATTACHMENT0+mt,_t,0),E(Ft)&&S(_t)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(mt=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,K.__webglTexture),Ee(mt,R),R.mipmaps.length>0)for(let xt=0;xt<R.mipmaps.length;xt++)Ht(at.__webglFramebuffer[xt],H,R,n.COLOR_ATTACHMENT0,mt,xt);else Ht(at.__webglFramebuffer,H,R,n.COLOR_ATTACHMENT0,mt,0);E(R)?S(mt):R.mipmaps.length>0&&n.texParameteri(mt,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}H.depthBuffer&&ve(H)}function Q(H){let R=H.textures;for(let at=0,K=R.length;at<K;at++){let nt=R[at];if(E(nt)&&nt.mipmapsAutoUpdate===!0){let Rt=C(H),zt=i.get(nt).__webglTexture;e.bindTexture(Rt,zt),S(Rt),e.unbindTexture()}}}let Ke=[];function de(H){if(H.samples>0){if(Tt(H)===!1){let R=H.textures,at=H.width,K=H.height,nt=n.COLOR_BUFFER_BIT,Rt=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=i.get(H),mt=R.length>1;if(mt)for(let Ft=0;Ft<R.length;Ft++)e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Ft=0;Ft<R.length;Ft++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);let Z=i.get(R[Ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Z,0)}n.blitFramebuffer(0,0,at,K,0,0,at,K,nt,n.NEAREST),l===!0&&(Ke.length=0,Ke.push(n.COLOR_ATTACHMENT0+Ft),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&Ke.push(Rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Ft=0;Ft<R.length;Ft++){e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,zt.__webglColorRenderbuffer[Ft]);let Z=i.get(R[Ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,zt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,Z,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&l){let R=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Dt(H){return Math.min(r.maxSamples,H.samples)}function Tt(H){let R=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ge(H){let R=a.render.frame;h.get(H)!==R&&(h.set(H,R),H.update())}function ue(H,R){let at=H.colorSpace,K=H.format,nt=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||at!==dl&&at!==bs&&(je.getTransfer(at)===vn?(K!==Sr||nt!==Wi)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):we("WebGLTextures: Unsupported texture color space:",at)),R}function pe(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=ut,this.getTextureUnits=W,this.setTextureUnits=lt,this.setTexture2D=yt,this.setTexture2DArray=Et,this.setTexture3D=Ct,this.setTextureCube=Mt,this.rebindTextures=_e,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=Tt,this.dispose=Y}function Vb(n,t){function e(i,r=bs){let s,a=je.getTransfer(r);if(i===Wi)return n.UNSIGNED_BYTE;if(i===oh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===e0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===n0)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qd)return n.BYTE;if(i===t0)return n.SHORT;if(i===Ao)return n.UNSIGNED_SHORT;if(i===ah)return n.INT;if(i===Mr)return n.UNSIGNED_INT;if(i===hr)return n.FLOAT;if(i===br)return n.HALF_FLOAT;if(i===i0)return n.ALPHA;if(i===r0)return n.RGB;if(i===Sr)return n.RGBA;if(i===ms)return n.DEPTH_COMPONENT;if(i===Ms)return n.DEPTH_STENCIL;if(i===ch)return n.RED;if(i===uh)return n.RED_INTEGER;if(i===Zs)return n.RG;if(i===hh)return n.RG_INTEGER;if(i===fh)return n.RGBA_INTEGER;if(i===Wl||i===Xl||i===Yl||i===Kl)if(a===vn)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Wl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Wl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dh||i===ph||i===mh||i===gh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===dh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ph)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yh||i===xh||i===vh||i===_h||i===Mh||i===Zl||i===bh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yh||i===xh)return a===vn?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===vh)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===_h)return s.COMPRESSED_R11_EAC;if(i===Mh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Zl)return s.COMPRESSED_RG11_EAC;if(i===bh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sh||i===Eh||i===Th||i===Ah||i===wh||i===Rh||i===Ch||i===kh||i===Ih||i===Ph||i===Dh||i===Lh||i===zh||i===Nh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sh)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eh)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Th)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ah)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wh)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rh)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ch)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kh)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ih)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ph)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dh)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lh)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zh)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nh)return a===vn?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uh||i===Fh||i===Oh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Uh)return a===vn?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Oh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bh||i===Hh||i===ql||i===Gh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Bh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ql)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ba?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xb=`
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

}`,R0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Tl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Vr({vertexShader:Wb,fragmentShader:Xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},C0=class extends Or{constructor(t,e){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,x=typeof XRWebGLBinding<"u",g=new R0,m={},M=e.getContextAttributes(),E=null,S=null,C=[],A=[],y=new wt,T=null,F=null,z=new Yn;z.viewport=new Fn;let X=new Yn;X.viewport=new Fn;let I=[z,X],G=new th,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let yt=C[ct];return yt===void 0&&(yt=new po,C[ct]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(ct){let yt=C[ct];return yt===void 0&&(yt=new po,C[ct]=yt),yt.getGripSpace()},this.getHand=function(ct){let yt=C[ct];return yt===void 0&&(yt=new po,C[ct]=yt),yt.getHandSpace()};function O(ct){let yt=A.indexOf(ct.inputSource);if(yt===-1)return;let Et=C[yt];Et!==void 0&&(Et.update(ct.inputSource,ct.frame,c||a),Et.dispatchEvent({type:ct.type,data:ct.inputSource}))}function L(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",$);for(let ct=0;ct<C.length;ct++){let yt=A[ct];yt!==null&&(A[ct]=null,C[ct].disconnect(yt))}D=null,Y=null,g.reset();for(let ct in m)delete m[ct];if(t.setRenderTarget(E),u=null,f=null,d=null,r=null,S=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),F!==null){let ct=F.camera;ct.fov=F.fov,ct.zoom=F.zoom,ct.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){s=ct,i.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,i.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(ct){if(r=ct,r!==null){if(E=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",L),r.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Ct=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=M.stencil?Ms:ms,Ct=M.stencil?ba:Mr);let bt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(bt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Pi(f.textureWidth,f.textureHeight,{format:Sr,type:Wi,depthTexture:new ys(f.textureWidth,f.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Et={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,Et),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Pi(u.framebufferWidth,u.framebufferHeight,{format:Sr,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ut.setContext(r),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(ct){for(let yt=0;yt<ct.removed.length;yt++){let Et=ct.removed[yt],Ct=A.indexOf(Et);Ct>=0&&(A[Ct]=null,C[Ct].disconnect(Et))}for(let yt=0;yt<ct.added.length;yt++){let Et=ct.added[yt],Ct=A.indexOf(Et);if(Ct===-1){for(let bt=0;bt<C.length;bt++)if(bt>=A.length){A.push(Et),Ct=bt;break}else if(A[bt]===null){A[bt]=Et,Ct=bt;break}if(Ct===-1)break}let Mt=C[Ct];Mt&&Mt.connect(Et)}}function q(ct,yt){yt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(yt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(r===null)return;let yt=ct.near,Et=ct.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),G.near=X.near=z.near=yt,G.far=X.far=z.far=Et,(D!==G.near||Y!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),D=G.near,Y=G.far),G.layers.mask=ct.layers.mask|6,z.layers.mask=G.layers.mask&-5,X.layers.mask=G.layers.mask&-3;let Ct=ct.parent,Mt=G.cameras;q(G,Ct);for(let bt=0;bt<Mt.length;bt++)q(Mt[bt],Ct);G.projectionMatrix.copy(z.projectionMatrix),G.projectionMatrixInverse.copy(z.projectionMatrixInverse),F===null&&ct.isPerspectiveCamera&&(F={camera:ct,fov:ct.fov,zoom:ct.zoom}),ut(ct,G,Ct)};function ut(ct,yt,Et){Et===null?ct.matrix.copy(yt.matrixWorld):(ct.matrix.copy(Et.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(yt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(yt.projectionMatrix),ct.projectionMatrixInverse.copy(yt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=ku*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(ct){l=ct,f!==null&&(f.fixedFoveation=ct),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ct)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(ct){return m[ct]};let W=null;function lt(ct,yt){if(h=yt.getViewerPose(c||a),p=yt,h!==null){let Et=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let Ct=!1;Et.length!==G.cameras.length&&(G.cameras.length=0,Ct=!0);for(let re=0;re<Et.length;re++){let Ee=Et[re],Ue=null;if(u!==null)Ue=u.getViewport(Ee);else{let Lt=d.getViewSubImage(f,Ee);Ue=Lt.viewport,re===0&&(t.setRenderTargetTextures(S,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(S))}let vt=I[re];vt===void 0&&(vt=new Yn,vt.layers.enable(re),vt.viewport=new Fn,I[re]=vt),vt.matrix.fromArray(Ee.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(Ee.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),re===0&&(G.matrix.copy(vt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ct===!0&&G.cameras.push(vt)}let Mt=r.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let re=d.getDepthInformation(Et[0]);re&&re.isValid&&re.texture&&g.init(re,r.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let re=0;re<Et.length;re++){let Ee=Et[re].camera;if(Ee){let Ue=m[Ee];Ue||(Ue=new Tl,m[Ee]=Ue);let vt=d.getCameraImage(Ee);Ue.sourceTexture=vt}}}}for(let Et=0;Et<C.length;Et++){let Ct=A[Et],Mt=C[Et];Ct!==null&&Mt!==void 0&&Mt.update(Ct,yt,c||a)}W&&W(ct,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),p=null}let Ut=new Lg;Ut.setAnimationLoop(lt),this.setAnimationLoop=function(ct){W=ct},this.dispose=function(){}}},Yb=new rn,Wg=new Le;Wg.set(-1,0,0,0,1,0,0,0,1);function Kb(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,h0(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,M,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),f(g,m),m.isMeshPhysicalMaterial&&u(g,m,S)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===si&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===si&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),E=M.envMap,S=M.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Yb.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Wg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===si&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Zb(n,t,e,i){let r={},s={};function a(M,E){let S=E.program;i.uniformBlockBinding(M,S,r[M.id])}function o(M,E){let S=r[M.id];S===void 0&&(p(M),S=l(M),r[M.id]=S,M.addEventListener("dispose",g));let C=E.program;i.updateUBOMapping(M,C);let A=t.render.frame;s[M.id]!==A&&(c(M),s[M.id]=A)}function l(M){let E=n.createBuffer(),S=M.__size,C=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,C),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(M){let E=r[M.id],S=M.uniforms,C=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let A=0,y=S.length;A<y;A++){let T=S[A];if(Array.isArray(T))for(let F=0,z=T.length;F<z;F++)h(T[F],A,F,C);else h(T,A,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,E,S,C){if(f(M,E,S,C)===!0){let A=M.__offset,y=M.value;if(Array.isArray(y)){let T=0;for(let F=0;F<y.length;F++){let z=y[F],X=x(z,!0);d(z,M.__data,T),T+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,M.__data)}}function d(M,E,S){typeof M=="number"||typeof M=="boolean"?E[S]=M:M.isMatrix3?(E[S]=M.elements[0],E[S+1]=M.elements[1],E[S+2]=M.elements[2],E[S+3]=0,E[S+4]=M.elements[3],E[S+5]=M.elements[4],E[S+6]=M.elements[5],E[S+7]=0,E[S+8]=M.elements[6],E[S+9]=M.elements[7],E[S+10]=M.elements[8],E[S+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-S),S):M.toArray(E,S)}function f(M,E,S,C){let A=M.value,y=E+"_"+S;if(Array.isArray(A)){C[y]===void 0&&(C[y]=[]);let T=C[y],F=!1;for(let z=0;z<A.length;z++)u(A[z],T,z)===!0&&(F=!0);return F}return u(A,C,y)}function u(M,E,S){if(E[S]===void 0)return typeof M=="number"||typeof M=="boolean"?E[S]=M:ArrayBuffer.isView(M)?E[S]=M.slice():E[S]=M.clone(),!0;{let C=E[S];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return E[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function p(M){let E=M.uniforms,S=0,C=16;for(let y=0,T=E.length;y<T;y++){let F=Array.isArray(E[y])?E[y]:[E[y]];for(let z=0,X=F.length;z<X;z++){let I=F[z],G=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(E[y])||Array.isArray(I.value),Y=S;for(let L=0,$=G.length;L<$;L++){let q=G[L],ut=x(q,D),W=S%C,lt=W%ut.boundary,Ut=W+lt;S+=lt,Ut!==0&&C-Ut<ut.storage&&(S+=C-Ut),L===0&&(Y=S),S+=ut.storage}let O=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new O((S-Y)/Float32Array.BYTES_PER_ELEMENT),I.__offset=Y}}let A=S%C;return A>0&&(S+=C-A),M.__size=S,M.__cache={},this}function x(M,E){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(M){let E=M.target;E.removeEventListener("dispose",g),n.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function m(){for(let M in r)n.deleteBuffer(r[M]);r={},s={}}return{bind:a,update:o,dispose:m}}var qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xr=null;function Jb(){return Xr===null&&(Xr=new Ml(qb,16,16,Zs,br),Xr.name="DFG_LUT",Xr.minFilter=ki,Xr.magFilter=ki,Xr.wrapS=Fr,Xr.wrapT=Fr,Xr.generateMipmaps=!1,Xr.needsUpdate=!0),Xr}var Yh=class{constructor(t={}){let{canvas:e=$m(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Wi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=u,g=new Set([fh,hh,uh]),m=new Set([Wi,Mr,Ao,ba,oh,lh]),M=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,A=null,y=[],T=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,X=!1,I=null,G=null,D=null,Y=null;this._outputColorSpace=gi;let O=0,L=0,$=null,q=-1,ut=null,W=new Fn,lt=new Fn,Ut=null,ct=new ie(0),yt=0,Et=e.width,Ct=e.height,Mt=1,bt=null,Zt=null,re=new Fn(0,0,Et,Ct),Ee=new Fn(0,0,Et,Ct),Ue=!1,vt=new Hs,Lt=new Lu,It=!1,Vt=!1,Ht=new rn,be=new et,Qt=new Fn,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function se(){return $===null?Mt:1}let Q=i;function Ke(k,tt){return e.getContext(k,tt)}let de,Dt,Tt,Ge,ue,pe,H,R,at,K,nt,Rt,zt,mt,xt,Ft,Z,_t,gt,Bt,Ot,Gt,me;try{let k={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",Ie,!1),e.addEventListener("webglcontextcreationerror",qt,!1),Q===null){let tt="webgl2";if(Q=Ke(tt,k),Q===null)throw Ke(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(k){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),we("WebGLRenderer: "+k.message),k}function Fe(){de=new o2(Q),de.init(),Ot=new Vb(Q,de),Dt=new JM(Q,de,t,Ot),Tt=new Hb(Q,de),Dt.reversedDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),G=Q.createFramebuffer(),D=Q.createFramebuffer(),Y=Q.createFramebuffer(),Ge=new u2(Q),ue=new wb,pe=new Gb(Q,de,Tt,ue,Dt,Ot,Ge),H=new a2(z),R=new fv(Q),Gt=new ZM(Q,R),at=new l2(Q,R,Ge,Gt),K=new f2(Q,at,R,Gt,Ge),_t=new h2(Q,Dt,pe),xt=new $M(ue),nt=new Ab(z,H,de,Dt,Gt,xt),Rt=new Kb(z,ue),zt=new Cb,mt=new zb(de),Z=new KM(z,H,Tt,K,p,l),Ft=new Bb(z,K,Dt),me=new Zb(Q,Ge,Dt,Tt),gt=new qM(Q,de,Ge),Bt=new c2(Q,de,Ge),Ge.programs=nt.programs,z.capabilities=Dt,z.extensions=de,z.properties=ue,z.renderLists=zt,z.shadowMap=Ft,z.state=Tt,z.info=Ge}x!==Wi&&(F=new p2(x,e.width,e.height,o,r,s));let Pt=new C0(z,Q);this.xr=Pt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let k=de.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=de.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(k){k!==void 0&&(Mt=k,this.setSize(Et,Ct,!1))},this.getSize=function(k){return k.set(Et,Ct)},this.setSize=function(k,tt,ft=!0){if(Pt.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=k,Ct=tt,e.width=Math.floor(k*Mt),e.height=Math.floor(tt*Mt),ft===!0&&(e.style.width=k+"px",e.style.height=tt+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,k,tt)},this.getDrawingBufferSize=function(k){return k.set(Et*Mt,Ct*Mt).floor()},this.setDrawingBufferSize=function(k,tt,ft){Et=k,Ct=tt,Mt=ft,e.width=Math.floor(k*ft),e.height=Math.floor(tt*ft),this.setViewport(0,0,k,tt)},this.setEffects=function(k){if(x===Wi){we("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let tt=0;tt<k.length;tt++)if(k[tt].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(W)},this.getViewport=function(k){return k.copy(re)},this.setViewport=function(k,tt,ft,ot){k.isVector4?re.set(k.x,k.y,k.z,k.w):re.set(k,tt,ft,ot),Tt.viewport(W.copy(re).multiplyScalar(se()).round())},this.getScissor=function(k){return k.copy(Ee)},this.setScissor=function(k,tt,ft,ot){k.isVector4?Ee.set(k.x,k.y,k.z,k.w):Ee.set(k,tt,ft,ot),Tt.scissor(lt.copy(Ee).multiplyScalar(se()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(k){Tt.setScissorTest(Ue=k)},this.setOpaqueSort=function(k){bt=k},this.setTransparentSort=function(k){Zt=k},this.getClearColor=function(k){return k.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor(...arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha(...arguments)},this.clear=function(k=!0,tt=!0,ft=!0){let ot=0;if(k){let ht=!1;if($!==null){let Yt=$.texture.format;ht=g.has(Yt)}if(ht){let Yt=$.texture.type,ae=m.has(Yt),Kt=Z.getClearColor(),Jt=Z.getClearAlpha(),he=Kt.r,Pe=Kt.g,Ze=Kt.b;ae?(M[0]=he,M[1]=Pe,M[2]=Ze,M[3]=Jt,Q.clearBufferuiv(Q.COLOR,0,M)):(E[0]=he,E[1]=Pe,E[2]=Ze,E[3]=Jt,Q.clearBufferiv(Q.COLOR,0,E))}else ot|=Q.COLOR_BUFFER_BIT}tt&&(ot|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ft&&(ot|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&Q.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),I=k},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),Z.dispose(),zt.dispose(),mt.dispose(),pe.dispose(),ue.dispose(),H.dispose(),K.dispose(),at.dispose(),Gt.dispose(),me.dispose(),nt.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",zc),Pt.removeEventListener("sessionend",Nc),ns.stop()};function ge(k){k.preventDefault(),gl("WebGLRenderer: Context Lost."),X=!0}function Ie(){gl("WebGLRenderer: Context Restored."),X=!1;let k=Ge.autoReset,tt=Ft.enabled,ft=Ft.autoUpdate,ot=Ft.needsUpdate,ht=Ft.type;Fe(),Ge.autoReset=k,Ft.enabled=tt,Ft.autoUpdate=ft,Ft.needsUpdate=ot,Ft.type=ht}function qt(k){we("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function yn(k){let tt=k.target;tt.removeEventListener("dispose",yn),Sn(tt)}function Sn(k){Jn(k),ue.remove(k)}function Jn(k){let tt=ue.get(k).programs;tt!==void 0&&(tt.forEach(function(ft){nt.releaseProgram(ft)}),k.isShaderMaterial&&nt.releaseShaderCache(k))}this.renderBufferDirect=function(k,tt,ft,ot,ht,Yt){tt===null&&(tt=ve);let ae=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Kt=Gf(k,tt,ft,ot,ht);Tt.setMaterial(ot,ae);let Jt=ft.index,he=1;if(ot.wireframe===!0){if(Jt=at.getWireframeAttribute(ft),Jt===void 0)return;he=2}let Pe=ft.drawRange,Ze=ft.attributes.position,oe=Pe.start*he,Ye=(Pe.start+Pe.count)*he;Yt!==null&&(oe=Math.max(oe,Yt.start*he),Ye=Math.min(Ye,(Yt.start+Yt.count)*he)),Jt!==null?(oe=Math.max(oe,0),Ye=Math.min(Ye,Jt.count)):Ze!=null&&(oe=Math.max(oe,0),Ye=Math.min(Ye,Ze.count));let Vn=Ye-oe;if(Vn<0||Vn===1/0)return;Gt.setup(ht,ot,Kt,ft,Jt);let En,_n=gt;if(Jt!==null&&(En=R.get(Jt),_n=Bt,_n.setIndex(En)),ht.isMesh)ot.wireframe===!0?(Tt.setLineWidth(ot.wireframeLinewidth*se()),_n.setMode(Q.LINES)):_n.setMode(Q.TRIANGLES);else if(ht.isLine){let li=ot.linewidth;li===void 0&&(li=1),Tt.setLineWidth(li*se()),ht.isLineSegments?_n.setMode(Q.LINES):ht.isLineLoop?_n.setMode(Q.LINE_LOOP):_n.setMode(Q.LINE_STRIP)}else ht.isPoints?_n.setMode(Q.POINTS):ht.isSprite&&_n.setMode(Q.TRIANGLES);if(ht.isBatchedMesh)if(de.get("WEBGL_multi_draw"))_n.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let li=ht._multiDrawStarts,le=ht._multiDrawCounts,Un=ht._multiDrawCount,un=Jt?R.get(Jt).bytesPerElement:1,is=ue.get(ot).currentProgram.getUniforms();for(let ci=0;ci<Un;ci++)is.setValue(Q,"_gl_DrawID",ci),_n.render(li[ci]/un,le[ci])}else if(ht.isInstancedMesh)_n.renderInstances(oe,Vn,ht.count);else if(ft.isInstancedBufferGeometry){let li=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,le=Math.min(ft.instanceCount,li);_n.renderInstances(oe,Vn,le)}else _n.render(oe,Vn)};function Lc(k,tt,ft,ot){I!==null&&k.isNodeMaterial&&I.setObject(ot,k),It===!0&&xt.setState(k,ft,!1),k.transparent===!0&&k.side===ti&&k.forceSinglePass===!1?(k.side=si,k.needsUpdate=!0,fe(k,tt,ot),k.side=Ks,k.needsUpdate=!0,fe(k,tt,ot),k.side=ti):fe(k,tt,ot)}this.compile=function(k,tt,ft=null){ft===null&&(ft=k),I!==null&&I.renderStart(k,tt,ft),A=mt.get(ft),A.init(tt),T.push(A),ft.traverseVisible(function(ht){ht.isLight&&ht.layers.test(tt.layers)&&(A.pushLight(ht),ht.castShadow&&A.pushShadow(ht))}),k!==ft&&k.traverseVisible(function(ht){ht.isLight&&ht.layers.test(tt.layers)&&(A.pushLight(ht),ht.castShadow&&A.pushShadow(ht))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),Vt=this.localClippingEnabled,It=xt.init(this.clippingPlanes,Vt),It===!0&&xt.setGlobalState(this.clippingPlanes,tt),I!==null&&Ft.render(A.state.shadowsArray,ft,tt);let ot=new Set;return k.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Yt=ht.material;if(Yt)if(Array.isArray(Yt))for(let ae=0;ae<Yt.length;ae++){let Kt=Yt[ae];Lc(Kt,ft,tt,ht),ot.add(Kt)}else Lc(Yt,ft,tt,ht),ot.add(Yt)}),A=T.pop(),I!==null&&I.renderEnd(),ot},this.compileAsync=function(k,tt,ft=null){let ot=this.compile(k,tt,ft);return new Promise(ht=>{function Yt(){if(ot.forEach(function(ae){let Jt=ue.get(ae).currentProgram;(Jt===void 0||Jt.isReady())&&ot.delete(ae)}),ot.size===0){ht(k);return}setTimeout(Yt,10)}de.get("KHR_parallel_shader_compile")!==null?Yt():setTimeout(Yt,10)})};let aa=null;function Hf(k){aa&&aa(k)}function zc(){ns.stop()}function Nc(){ns.start()}let ns=new Lg;ns.setAnimationLoop(Hf),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(k){aa=k,Pt.setAnimationLoop(k),k===null?ns.stop():ns.start()},Pt.addEventListener("sessionstart",zc),Pt.addEventListener("sessionend",Nc),this.render=function(k,tt){if(tt!==void 0&&tt.isCamera!==!0){we("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;I!==null&&I.renderStart(k,tt);let ft=Pt.enabled===!0&&Pt.isPresenting===!0,ot=F!==null&&($===null||ft)&&F.begin(z,$);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),Pt.enabled===!0&&Pt.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(tt),tt=Pt.getCamera()),k.isScene===!0&&k.onBeforeRender(z,k,tt,$),A=mt.get(k,T.length),A.init(tt),A.state.textureUnits=pe.getTextureUnits(),T.push(A),Ht.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?Lt.setFromArrayCamera(tt):vt.setFromProjectionMatrix(Ht,or,tt.reversedDepth),Vt=this.localClippingEnabled,It=xt.init(this.clippingPlanes,Vt),C=zt.get(k,y.length),C.init(),y.push(C),this.info.render.frame++,Pt.enabled===!0&&Pt.isPresenting===!0){let ae=z.xr.getDepthSensingMesh();ae!==null&&Ko(ae,tt,-1/0,z.sortObjects)}Ko(k,tt,0,z.sortObjects),C.finish(),I!==null&&I.updateLights(A.state.lightsArray),z.sortObjects===!0&&C.sort(bt,Zt),_e=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,_e&&Z.addToRenderList(C,k),this.info.autoReset===!0&&this.info.reset(),It===!0&&xt.beginShadows();let ht=A.state.shadowsArray;if(Ft.render(ht,k,tt),It===!0&&xt.endShadows(),(ot&&F.hasRenderPass())===!1){let ae=C.opaque,Kt=C.transmissive;if(A.setupLights(),tt.isArrayCamera){let Jt=tt.cameras;if(Kt.length>0)for(let he=0,Pe=Jt.length;he<Pe;he++){let Ze=Jt[he];Zo(ae,Kt,k,Ze)}_e&&Z.render(k);for(let he=0,Pe=Jt.length;he<Pe;he++){let Ze=Jt[he];Uc(C,k,Ze,Ze.viewport)}}else Kt.length>0&&Zo(ae,Kt,k,tt),_e&&Z.render(k),Uc(C,k,tt)}$!==null&&L===0&&(pe.updateMultisampleRenderTarget($),pe.updateRenderTargetMipmap($)),ot&&F.end(z),k.isScene===!0&&k.onAfterRender(z,k,tt),Gt.resetDefaultState(),q=-1,ut=null,T.pop(),T.length>0?(A=T[T.length-1],pe.setTextureUnits(A.state.textureUnits),It===!0&&xt.setGlobalState(z.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?C=y[y.length-1]:C=null,I!==null&&I.renderEnd()};function Ko(k,tt,ft,ot){if(k.visible===!1)return;if(k.layers.test(tt.layers)){if(k.isGroup)ft=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(tt);else if(k.isLight)A.pushLight(k),k.castShadow&&A.pushShadow(k);else if(k.isSprite){let ae=tt.isArrayCamera?Lt:vt;if(!k.frustumCulled||k.intersectsFrustum(ae)){ot&&Qt.setFromMatrixPosition(k.matrixWorld).applyMatrix4(Ht);let Kt=K.update(k),Jt=k.material;Jt.visible&&C.push(k,Kt,Jt,ft,Qt.z,null,tt)}}else if(k.isMesh||k.isLine||k.isPoints){let ae=tt.isArrayCamera?Lt:vt;if(!k.frustumCulled||k.intersectsFrustum(ae)){let Kt=K.update(k),Jt=k.material;if(ot&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Qt.copy(k.boundingSphere.center)):(Kt.boundingSphere===null&&Kt.computeBoundingSphere(),Qt.copy(Kt.boundingSphere.center)),Qt.applyMatrix4(k.matrixWorld).applyMatrix4(Ht)),Array.isArray(Jt)){let he=Kt.groups;for(let Pe=0,Ze=he.length;Pe<Ze;Pe++){let oe=he[Pe],Ye=Jt[oe.materialIndex];Ye&&Ye.visible&&C.push(k,Kt,Ye,ft,Qt.z,oe,tt)}}else Jt.visible&&C.push(k,Kt,Jt,ft,Qt.z,null,tt)}}}let Yt=k.children;for(let ae=0,Kt=Yt.length;ae<Kt;ae++)Ko(Yt[ae],tt,ft,ot)}function Uc(k,tt,ft,ot){let{opaque:ht,transmissive:Yt,transparent:ae}=k;A.setupLightsView(ft),It===!0&&xt.setGlobalState(z.clippingPlanes,ft),ot&&Tt.viewport(W.copy(ot)),ht.length>0&&Na(ht,tt,ft),Yt.length>0&&Na(Yt,tt,ft),ae.length>0&&Na(ae,tt,ft),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Zo(k,tt,ft,ot){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[ot.id]===void 0){let oe=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[ot.id]=new Pi(1,1,{generateMipmaps:!0,type:oe?br:Wi,minFilter:_s,samples:Math.max(4,Dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let Yt=A.state.transmissionRenderTarget[ot.id],ae=ot.viewport||W;Yt.setSize(ae.z*z.transmissionResolutionScale,ae.w*z.transmissionResolutionScale);let Kt=z.getRenderTarget(),Jt=z.getActiveCubeFace(),he=z.getActiveMipmapLevel();z.setRenderTarget(Yt),z.getClearColor(ct),yt=z.getClearAlpha(),yt<1&&z.setClearColor(16777215,.5),z.clear(),_e&&Z.render(ft);let Pe=z.toneMapping;z.toneMapping=Wr;let Ze=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),A.setupLightsView(ot),It===!0&&xt.setGlobalState(z.clippingPlanes,ot),Na(k,ft,ot),pe.updateMultisampleRenderTarget(Yt),pe.updateRenderTargetMipmap(Yt),de.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Ye=0,Vn=tt.length;Ye<Vn;Ye++){let En=tt[Ye],{object:_n,geometry:li,material:le,group:Un}=En;if(le.side===ti&&_n.layers.test(ot.layers)){let un=le.side;le.side=si,le.needsUpdate=!0,Fc(_n,ft,ot,li,le,Un),le.side=un,le.needsUpdate=!0,oe=!0}}oe===!0&&(pe.updateMultisampleRenderTarget(Yt),pe.updateRenderTargetMipmap(Yt))}z.setRenderTarget(Kt,Jt,he),z.setClearColor(ct,yt),Ze!==void 0&&(ot.viewport=Ze),z.toneMapping=Pe}function Na(k,tt,ft){let ot=tt.isScene===!0?tt.overrideMaterial:null;for(let ht=0,Yt=k.length;ht<Yt;ht++){let ae=k[ht],{object:Kt,geometry:Jt,group:he}=ae,Pe=ae.material;Pe.allowOverride===!0&&ot!==null&&(Pe=ot),Kt.layers.test(ft.layers)&&Fc(Kt,tt,ft,Jt,Pe,he)}}function Fc(k,tt,ft,ot,ht,Yt){I!==null&&ht.isNodeMaterial&&I.setObject(k,ht),k.onBeforeRender(z,tt,ft,ot,ht,Yt),k.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),ht.onBeforeRender(z,tt,ft,ot,k,Yt),ht.transparent===!0&&ht.side===ti&&ht.forceSinglePass===!1?(ht.side=si,ht.needsUpdate=!0,z.renderBufferDirect(ft,tt,ot,ht,k,Yt),ht.side=Ks,ht.needsUpdate=!0,z.renderBufferDirect(ft,tt,ot,ht,k,Yt),ht.side=ti):z.renderBufferDirect(ft,tt,ot,ht,k,Yt),k.onAfterRender(z,tt,ft,ot,ht,Yt)}function Ri(k){let tt=0;for(let ft of k)ft.texture!==null&&tt++;return tt}function fe(k,tt,ft){tt.isScene!==!0&&(tt=ve);let ot=ue.get(k),ht=A.state.lights,Yt=A.state.shadowsArray,ae=ht.state.version,Kt=nt.getParameters(k,ht.state,Yt,tt,ft,A.state.lightProbeGridArray),Jt=nt.getProgramCacheKey(Kt),he=ot.programs;ot.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?tt.environment:null,ot.fog=tt.fog;let Pe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;ot.envMap=H.get(k.envMap||ot.environment,Pe),ot.envMapRotation=ot.environment!==null&&k.envMap===null?tt.environmentRotation:k.envMapRotation,he===void 0&&(k.addEventListener("dispose",yn),he=new Map,ot.programs=he,ot.programVariants=new Map);let Ze=he.get(Jt);if(Ze!==void 0){if(ot.currentProgram===Ze&&ot.lightsStateVersion===ae)return Bc(k,Kt),Ze}else Kt.uniforms=nt.getUniforms(k),I!==null&&k.isNodeMaterial&&I.build(k,ft,Kt),k.onBeforeCompile(Kt,z),Ze=nt.acquireProgram(Kt,Jt),he.set(Jt,Ze),ot.uniforms=Kt.uniforms;let oe=ot.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(oe.clippingPlanes=xt.uniform),Bc(k,Kt),ot.needsLights=Wf(k),ot.lightsStateVersion=ae,ot.needsLights&&(oe.ambientLightColor.value=ht.state.ambient,oe.lightProbe.value=ht.state.probe,oe.sunLights.value=ht.state.sun,oe.sunLightShadows.value=ht.state.sunShadow,oe.directionalLights.value=ht.state.directional,oe.directionalLightShadows.value=ht.state.directionalShadow,oe.spotLights.value=ht.state.spot,oe.spotLightShadows.value=ht.state.spotShadow,oe.rectAreaLights.value=ht.state.rectArea,oe.ltc_1.value=ht.state.rectAreaLTC1,oe.ltc_2.value=ht.state.rectAreaLTC2,oe.pointLights.value=ht.state.point,oe.pointLightShadows.value=ht.state.pointShadow,oe.hemisphereLights.value=ht.state.hemi,oe.sunShadowMatrix.value=ht.state.sunShadowMatrix,oe.sunShadowCascade.value=ht.state.sunShadowCascade,oe.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,oe.spotLightMatrix.value=ht.state.spotLightMatrix,oe.spotLightMap.value=ht.state.spotLightMap,oe.pointShadowMatrix.value=ht.state.pointShadowMatrix),ot.numLightProbeGrids=Ri(A.state.lightProbeGridArray),ot.currentProgram=Ze,ot.uniformsList=null,Ze}function Ep(k,tt,ft,ot,ht){let Yt=ue.get(k),ae=Yt.currentProgram.id+","+ot+","+ht,Kt=Yt.programVariants.get(ae);return Kt===void 0?(Kt=fe(k,tt,ft),Yt.programVariants.set(ae,Kt)):(Yt.currentProgram=Kt,Yt.uniformsList=null,Yt.outputColorSpace=ot,Yt.toneMapping=ht),Kt}function Oc(k){if(k.uniformsList===null){let tt=k.currentProgram.getUniforms();k.uniformsList=wo.seqWithValue(tt.seq,k.uniforms)}return k.uniformsList}function Bc(k,tt){let ft=ue.get(k);ft.outputColorSpace=tt.outputColorSpace,ft.batching=tt.batching,ft.batchingColor=tt.batchingColor,ft.instancing=tt.instancing,ft.instancingColor=tt.instancingColor,ft.instancingMorph=tt.instancingMorph,ft.skinning=tt.skinning,ft.morphTargets=tt.morphTargets,ft.morphNormals=tt.morphNormals,ft.morphColors=tt.morphColors,ft.morphTargetsCount=tt.morphTargetsCount,ft.numClippingPlanes=tt.numClippingPlanes,ft.numIntersection=tt.numClipIntersection,ft.vertexAlphas=tt.vertexAlphas,ft.vertexTangents=tt.vertexTangents,ft.toneMapping=tt.toneMapping}function Gf(k,tt,ft,ot,ht){tt.isScene!==!0&&(tt=ve),pe.resetTextureUnits();let Yt=tt.fog,ae=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?tt.environment:null,Kt=$===null?z.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:je.workingColorSpace,Jt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,he=H.get(ot.envMap||ae,Jt),Pe=ot.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,Ze=!!ft.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),oe=!!ft.morphAttributes.position,Ye=!!ft.morphAttributes.normal,Vn=!!ft.morphAttributes.color,En=Wr;ot.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(En=z.toneMapping);let _n=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,li=_n!==void 0?_n.length:0,le=ue.get(ot),Un=A.state.lights;if(It===!0&&(Vt===!0||k!==ut)){let Pn=k===ut&&ot.id===q;xt.setState(ot,k,Pn)}let un=!1,is=!1;ot.version===le.__version?le.needsLights&&le.lightsStateVersion!==Un.state.version||ht.isBatchedMesh&&le.batching===!1||!ht.isBatchedMesh&&le.batching===!0||ht.isBatchedMesh&&le.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&le.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&le.instancing===!1||!ht.isInstancedMesh&&le.instancing===!0||ht.isSkinnedMesh&&le.skinning===!1||!ht.isSkinnedMesh&&le.skinning===!0||ht.isInstancedMesh&&le.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&le.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&le.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&le.instancingMorph===!1&&ht.morphTexture!==null||le.envMap!==he||ot.fog===!0&&le.fog!==Yt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==xt.numPlanes||le.numIntersection!==xt.numIntersection)||le.vertexAlphas!==Pe||le.vertexTangents!==Ze||le.morphTargets!==oe||le.morphNormals!==Ye||le.morphColors!==Vn||le.morphTargetsCount!==li||le.numLightProbeGrids!==Ri(A.state.lightProbeGridArray)?un=!0:(le.outputColorSpace!==Kt||le.toneMapping!==En)&&(is=!0):(un=!0,le.__version=ot.version);let ci=le.currentProgram;(un===!0||is===!0)&&(ci=is===!0?Ep(ot,tt,ht,Kt,En):fe(ot,tt,ht),I&&ot.isNodeMaterial&&I.onUpdateProgram(ot,ci,le));let Fa=!1,mr=!1,Pr=!1,nn=ci.getUniforms(),$n=le.uniforms;if(Tt.useProgram(ci.program)&&(Fa=!0,mr=!0,Pr=!0),ot.id!==q&&(q=ot.id,mr=!0),Fa||ut!==k){Tt.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),nn.setValue(Q,"projectionMatrix",k.projectionMatrix),nn.setValue(Q,"viewMatrix",k.matrixWorldInverse);let jn=nn.map.cameraPosition;jn!==void 0&&jn.setValue(Q,be.setFromMatrixPosition(k.matrixWorld)),Dt.logarithmicDepthBuffer&&nn.setValue(Q,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&nn.setValue(Q,"isOrthographic",k.isOrthographicCamera===!0),ut!==k&&(ut=k,mr=!0,Pr=!0)}if(le.needsLights&&(Un.state.sunShadowMap.length>0&&nn.setValue(Q,"sunShadowMap",Un.state.sunShadowMap,pe),Un.state.directionalShadowMap.length>0&&nn.setValue(Q,"directionalShadowMap",Un.state.directionalShadowMap,pe),Un.state.spotShadowMap.length>0&&nn.setValue(Q,"spotShadowMap",Un.state.spotShadowMap,pe),Un.state.pointShadowMap.length>0&&nn.setValue(Q,"pointShadowMap",Un.state.pointShadowMap,pe)),ht.isSkinnedMesh){nn.setOptional(Q,ht,"bindMatrix"),nn.setOptional(Q,ht,"bindMatrixInverse");let Pn=ht.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),nn.setValue(Q,"boneTexture",Pn.boneTexture,pe))}ht.isBatchedMesh&&(nn.setOptional(Q,ht,"batchingTexture"),nn.setValue(Q,"batchingTexture",ht._matricesTexture,pe),nn.setOptional(Q,ht,"batchingIdTexture"),nn.setValue(Q,"batchingIdTexture",ht._indirectTexture,pe),nn.setOptional(Q,ht,"batchingColorTexture"),ht._colorsTexture!==null&&nn.setValue(Q,"batchingColorTexture",ht._colorsTexture,pe));let Zi=ft.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&_t.update(ht,ft,ci),(mr||le.receiveShadow!==ht.receiveShadow)&&(le.receiveShadow=ht.receiveShadow,nn.setValue(Q,"receiveShadow",ht.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&tt.environment!==null&&($n.envMapIntensity.value=tt.environmentIntensity),$n.dfgLUT!==void 0&&($n.dfgLUT.value=Jb()),mr){if(nn.setValue(Q,"toneMappingExposure",z.toneMappingExposure),le.needsLights&&Vf($n,Pr),Yt&&ot.fog===!0&&Rt.refreshFogUniforms($n,Yt),Rt.refreshMaterialUniforms($n,ot,Mt,Ct,A.state.transmissionRenderTarget[k.id]),le.needsLights&&le.numLightProbeGrids>0){let Pn=S,jn=0;for(let sr of A.state.lightProbeGridArray)sr.texture!==null&&(Pn.textures[jn]=sr.texture,Pn.min[jn]=sr.boundingBox.min,Pn.max[jn]=sr.boundingBox.max,Pn.resolution[jn]=sr.resolution,jn++);for(let sr in Pn)Pn[sr].length=jn;$n.probesSH.value=Pn.textures,$n.probesMin.value=Pn.min,$n.probesMax.value=Pn.max,$n.probesResolution.value=Pn.resolution}wo.upload(Q,Oc(le),$n,pe)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(wo.upload(Q,Oc(le),$n,pe),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&nn.setValue(Q,"center",ht.center),nn.setValue(Q,"modelViewMatrix",ht.modelViewMatrix),nn.setValue(Q,"normalMatrix",ht.normalMatrix),nn.setValue(Q,"modelMatrix",ht.matrixWorld),ot.uniformsGroups!==void 0){let Pn=ot.uniformsGroups;for(let jn=0,sr=Pn.length;jn<sr;jn++){let oa=Pn[jn];me.update(oa,ci),me.bind(oa,ci)}}return ci}function Vf(k,tt){k.ambientLightColor.needsUpdate=tt,k.lightProbe.needsUpdate=tt,k.sunLights.needsUpdate=tt,k.sunLightShadows.needsUpdate=tt,k.directionalLights.needsUpdate=tt,k.directionalLightShadows.needsUpdate=tt,k.pointLights.needsUpdate=tt,k.pointLightShadows.needsUpdate=tt,k.spotLights.needsUpdate=tt,k.spotLightShadows.needsUpdate=tt,k.rectAreaLights.needsUpdate=tt,k.hemisphereLights.needsUpdate=tt}function Wf(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(k,tt,ft){let ot=ue.get(k);ot.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),ue.get(k.texture).__webglTexture=tt,ue.get(k.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ft,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,tt){let ft=ue.get(k);ft.__webglFramebuffer=tt,ft.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(k,tt=0,ft=0){$=k,O=tt,L=ft;let ot=null,ht=!1,Yt=!1;if(k){let Kt=ue.get(k);if(Kt.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(Q.FRAMEBUFFER,Kt.__webglFramebuffer),W.copy(k.viewport),lt.copy(k.scissor),Ut=k.scissorTest,Tt.viewport(W),Tt.scissor(lt),Tt.setScissorTest(Ut),q=-1;return}else if(Kt.__webglFramebuffer===void 0)pe.setupRenderTarget(k);else if(Kt.__hasExternalTextures)pe.rebindTextures(k,ue.get(k.texture).__webglTexture,ue.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Pe=k.depthTexture;if(Kt.__boundDepthTexture!==Pe){if(Pe!==null&&ue.has(Pe)&&(k.width!==Pe.image.width||k.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(k)}}let Jt=k.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Yt=!0);let he=ue.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(he[tt])?ot=he[tt][ft]:ot=he[tt],ht=!0):k.samples>0&&pe.useMultisampledRTT(k)===!1?ot=ue.get(k).__webglMultisampledFramebuffer:Array.isArray(he)?ot=he[ft]:ot=he,W.copy(k.viewport),lt.copy(k.scissor),Ut=k.scissorTest}else W.copy(re).multiplyScalar(Mt).floor(),lt.copy(Ee).multiplyScalar(Mt).floor(),Ut=Ue;if(ft!==0&&(ot=G),Tt.bindFramebuffer(Q.FRAMEBUFFER,ot)&&Tt.drawBuffers(k,ot),Tt.viewport(W),Tt.scissor(lt),Tt.setScissorTest(Ut),ht){let Kt=ue.get(k.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Kt.__webglTexture,ft)}else if(Yt){let Kt=tt;for(let Jt=0;Jt<k.textures.length;Jt++){let he=ue.get(k.textures[Jt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Jt,he.__webglTexture,ft,Kt)}}else if(k!==null&&ft!==0){let Kt=ue.get(k.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Kt.__webglTexture,ft)}q=-1};function Ua(k){let tt=ue.get(k);return(tt.__readFormat!==k.format||tt.__readType!==k.type)&&(tt.__readFormat=k.format,tt.__readType=k.type,tt.__formatReadable=Dt.textureFormatReadable(k.format),tt.__typeReadable=Dt.textureTypeReadable(k.type)),tt}this.readRenderTargetPixels=function(k,tt,ft,ot,ht,Yt,ae,Kt=0){if(!(k&&k.isWebGLRenderTarget)){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=ue.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ae!==void 0&&(Jt=Jt[ae],Array.isArray(Jt)&&(Jt=Jt[0])),Jt){Tt.bindFramebuffer(Q.FRAMEBUFFER,Jt);try{let he=k.textures[Kt],Pe=he.format,Ze=he.type;k.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Kt);let oe=Ua(he);if(oe.__formatReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=k.width-ot&&ft>=0&&ft<=k.height-ht&&Q.readPixels(tt,ft,ot,ht,Ot.convert(Pe),Ot.convert(Ze),Yt)}finally{let he=$!==null?ue.get($).__webglFramebuffer:null;Tt.bindFramebuffer(Q.FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(k,tt,ft,ot,ht,Yt,ae,Kt=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=ue.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ae!==void 0&&(Jt=Jt[ae],Array.isArray(Jt)&&(Jt=Jt[0])),Jt)if(tt>=0&&tt<=k.width-ot&&ft>=0&&ft<=k.height-ht){Tt.bindFramebuffer(Q.FRAMEBUFFER,Jt);let he=k.textures[Kt],Pe=he.format,Ze=he.type;k.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Kt);let oe=Ua(he);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ye),Q.bufferData(Q.PIXEL_PACK_BUFFER,Yt.byteLength,Q.STREAM_READ),Q.readPixels(tt,ft,ot,ht,Ot.convert(Pe),Ot.convert(Ze),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null);let Vn=$!==null?ue.get($).__webglFramebuffer:null;Tt.bindFramebuffer(Q.FRAMEBUFFER,Vn);let En=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Qm(Q,En,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ye),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Yt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Ye),Q.deleteSync(En),Yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,tt=null,ft=0){let ot=Math.pow(2,-ft),ht=Math.floor(k.image.width*ot),Yt=Math.floor(k.image.height*ot),ae=tt!==null?tt.x:0,Kt=tt!==null?tt.y:0;pe.setTexture2D(k,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ft,0,0,ae,Kt,ht,Yt),Tt.unbindTexture()},this.copyTextureToTexture=function(k,tt,ft=null,ot=null,ht=0,Yt=0){let ae,Kt,Jt,he,Pe,Ze,oe,Ye,Vn,En=k.isCompressedTexture?k.mipmaps[Yt]:k.image;if(ft!==null)ae=ft.max.x-ft.min.x,Kt=ft.max.y-ft.min.y,Jt=ft.isBox3?ft.max.z-ft.min.z:1,he=ft.min.x,Pe=ft.min.y,Ze=ft.isBox3?ft.min.z:0;else{let nn=Math.pow(2,-ht);ae=Math.floor(En.width*nn),Kt=Math.floor(En.height*nn),k.isDataArrayTexture?Jt=En.depth:k.isData3DTexture?Jt=Math.floor(En.depth*nn):Jt=1,he=0,Pe=0,Ze=0}ot!==null?(oe=ot.x,Ye=ot.y,Vn=ot.z):(oe=0,Ye=0,Vn=0);let _n=Ot.convert(tt.format),li=Ot.convert(tt.type),le;tt.isData3DTexture?(pe.setTexture3D(tt,0),le=Q.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(pe.setTexture2DArray(tt,0),le=Q.TEXTURE_2D_ARRAY):(pe.setTexture2D(tt,0),le=Q.TEXTURE_2D),Tt.activeTexture(Q.TEXTURE0),Tt.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,tt.flipY),Tt.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),Tt.pixelStorei(Q.UNPACK_ALIGNMENT,tt.unpackAlignment);let Un=Tt.getParameter(Q.UNPACK_ROW_LENGTH),un=Tt.getParameter(Q.UNPACK_IMAGE_HEIGHT),is=Tt.getParameter(Q.UNPACK_SKIP_PIXELS),ci=Tt.getParameter(Q.UNPACK_SKIP_ROWS),Fa=Tt.getParameter(Q.UNPACK_SKIP_IMAGES);Tt.pixelStorei(Q.UNPACK_ROW_LENGTH,En.width),Tt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,En.height),Tt.pixelStorei(Q.UNPACK_SKIP_PIXELS,he),Tt.pixelStorei(Q.UNPACK_SKIP_ROWS,Pe),Tt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Ze);let mr=k.isDataArrayTexture||k.isData3DTexture,Pr=tt.isDataArrayTexture||tt.isData3DTexture;if(k.isDepthTexture){let nn=ue.get(k),$n=ue.get(tt),Zi=ue.get(nn.__renderTarget),Pn=ue.get($n.__renderTarget);Tt.bindFramebuffer(Q.READ_FRAMEBUFFER,Zi.__webglFramebuffer),Tt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Pn.__webglFramebuffer);for(let jn=0;jn<Jt;jn++)mr&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ue.get(k).__webglTexture,ht,Ze+jn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ue.get(tt).__webglTexture,Yt,Vn+jn)),Q.blitFramebuffer(he,Pe,he+ae,Pe+Kt,oe,Ye,oe+ae,Ye+Kt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Tt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(ht!==0||k.isRenderTargetTexture||ue.has(k)){let nn=ue.get(k),$n=ue.get(tt);Tt.bindFramebuffer(Q.READ_FRAMEBUFFER,D),Tt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Y);for(let Zi=0;Zi<Jt;Zi++)mr?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,nn.__webglTexture,ht,Ze+Zi):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,nn.__webglTexture,ht),Pr?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,$n.__webglTexture,Yt,Vn+Zi):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,$n.__webglTexture,Yt),ht!==0?Q.blitFramebuffer(he,Pe,he+ae,Pe+Kt,oe,Ye,oe+ae,Ye+Kt,Q.COLOR_BUFFER_BIT,Q.NEAREST):Pr?Q.copyTexSubImage3D(le,Yt,oe,Ye,Vn+Zi,he,Pe,ae,Kt):Q.copyTexSubImage2D(le,Yt,oe,Ye,he,Pe,ae,Kt);Tt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Pr?k.isDataTexture||k.isData3DTexture?Q.texSubImage3D(le,Yt,oe,Ye,Vn,ae,Kt,Jt,_n,li,En.data):tt.isCompressedArrayTexture?Q.compressedTexSubImage3D(le,Yt,oe,Ye,Vn,ae,Kt,Jt,_n,En.data):Q.texSubImage3D(le,Yt,oe,Ye,Vn,ae,Kt,Jt,_n,li,En):k.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Yt,oe,Ye,ae,Kt,_n,li,En.data):k.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Yt,oe,Ye,En.width,En.height,_n,En.data):Q.texSubImage2D(Q.TEXTURE_2D,Yt,oe,Ye,ae,Kt,_n,li,En);Tt.pixelStorei(Q.UNPACK_ROW_LENGTH,Un),Tt.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,un),Tt.pixelStorei(Q.UNPACK_SKIP_PIXELS,is),Tt.pixelStorei(Q.UNPACK_SKIP_ROWS,ci),Tt.pixelStorei(Q.UNPACK_SKIP_IMAGES,Fa),Yt===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&Q.generateMipmap(le),Tt.unbindTexture()},this.initRenderTarget=function(k){ue.get(k).__webglFramebuffer===void 0&&pe.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?pe.setTextureCube(k,0):k.isData3DTexture?pe.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?pe.setTexture2DArray(k,0):pe.setTexture2D(k,0),Tt.unbindTexture()},this.resetState=function(){O=0,L=0,$=null,Tt.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=je._getDrawingBufferColorSpace(t),e.unpackColorSpace=je._getUnpackColorSpace()}};var ec=new et;function fr(n,t,e,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;ec.copy(t),ec[i]=0,ec.normalize();let c=.5*a/(a+o),h=1-ec.angleTo(n)/l;return Math.sign(ec[e])===1?h*c:o/(a+o)+c+c*(1-h)}var qh=class n extends ri{constructor(t=1,e=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new et,c=new et,h=new et(t,e,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,x=new et,g=.5/a;for(let m=0,M=0;m<d.length;m+=3,M+=2)switch(l.fromArray(d,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[m+0]=h.x*Math.sign(l.x)+c.x*s,d[m+1]=h.y*Math.sign(l.y)+c.y*s,d[m+2]=h.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),u[M+0]=fr(x,c,"z","y",s,i),u[M+1]=1-fr(x,c,"y","z",s,e);break;case 1:x.set(-1,0,0),u[M+0]=1-fr(x,c,"z","y",s,i),u[M+1]=1-fr(x,c,"y","z",s,e);break;case 2:x.set(0,1,0),u[M+0]=1-fr(x,c,"x","z",s,t),u[M+1]=fr(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),u[M+0]=1-fr(x,c,"x","z",s,t),u[M+1]=1-fr(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),u[M+0]=1-fr(x,c,"x","y",s,t),u[M+1]=1-fr(x,c,"y","x",s,e);break;case 5:x.set(0,0,-1),u[M+0]=fr(x,c,"x","y",s,t),u[M+1]=1-fr(x,c,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function ko(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new An;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),u++}if(u!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in s){let d=Xg(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][f]);let p=Xg(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Xg(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new Hn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);o.setComponent(f+d,p,x)}}else a.set(h.array,l);l+=h.count*e}return r!==void 0&&(o.gpuType=r),o}var He=(n,t,e)=>new et(n,t,e),Wt=(n,t={})=>new Zn(Object.assign({color:n,roughness:.62,metalness:0},t)),Me=(n,t,e,i=0,r=0,s=0)=>new ri(n,t,e).translate(i,r,s),it=(n,t,e,i=.04)=>new qh(n,t,e,1,Math.min(i,n/2.01,t/2.01,e/2.01)),J=(n,t,e,i=16)=>new Cn(n,t,e,i);function _(n,t,e,i=0,r=0,s=0,a=0,o=0,l=0){let c=new ee(t,e);return c.position.set(i,r,s),c.rotation.set(a,o,l),n.add(c),c}function Ne(n){let t=new xs;return n.forEach((e,i)=>i?t.lineTo(e[0],e[1]):t.moveTo(e[0],e[1])),t.closePath(),t}function ze(n,t,e=.05){return new ya(n,{depth:t-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:2,curveSegments:20}).translate(0,0,-t/2+e)}function yi(n,t,e,i){let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t);let s=new ma(r);return s.colorSpace=gi,s.anisotropy=4,i&&(s.wrapS=s.wrapT=lo),s}function Yg(n,t){let e=n.attributes.position,i=n.attributes.normal,r=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let a=Math.abs(i.getX(s)),o=Math.abs(i.getY(s)),l=Math.abs(i.getZ(s)),c=e.getX(s),h=e.getY(s),d=e.getZ(s),f,u;l>=a&&l>=o?(f=c,u=h):o>=a?(f=c,u=d):(f=d,u=h),r[s*2]=f*t,r[s*2+1]=u*t}return n.setAttribute("uv",new Hn(r,2)),n}function ne(n){n.updateMatrixWorld(!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();Object.keys(s.attributes).forEach(a=>{a!=="position"&&a!=="normal"&&a!=="uv"&&s.deleteAttribute(a)}),s.clearGroups(),s.applyMatrix4(t.clone().multiply(r.matrixWorld)),e.has(r.material)||e.set(r.material,[]),e.get(r.material).push(s),r.geometry.dispose()});let i=new pt;return e.forEach((r,s)=>{let a=ko(r);s.userData.kutuUv&&Yg(a,s.userData.kutuUv);let o=new ee(a,s);o.castShadow=!s.transparent,o.receiveShadow=!s.transparent,i.add(o)}),i}function Gn(n){n.traverse(t=>{(t.isMesh||t.isInstancedMesh)&&(t.geometry.dispose(),t.isInstancedMesh&&t.dispose())}),n.parent&&n.parent.remove(n)}var N={celik:Wt(7370879,{roughness:.42,metalness:.45}),koyu:Wt(3883335,{roughness:.6,metalness:.25}),siyah:Wt(1908771,{roughness:.8}),lastik:Wt(2369322,{roughness:.92}),krom:Wt(11450044,{roughness:.35,metalness:.6}),pirinc:Wt(13279562,{roughness:.42,metalness:.5}),isin:Wt(8373462,{roughness:.4,emissive:2909813,emissiveIntensity:.6}),far:Wt(15327156,{roughness:.35}),stop:Wt(10238768,{roughness:.4}),kirmizi:Wt(11883066),bez:Wt(8024137,{roughness:.95}),beyaz:Wt(14015198,{roughness:.5}),pervane:new Mn({color:4936538,transparent:!0,opacity:.32,depthWrite:!1})};function Kg(n){let t=Wt(14263420,{roughness:.8}),e=Wt(6057794,{roughness:.9}),i=Wt(4082736,{roughness:.9}),r=Wt(13066795,{roughness:.6}),s=Math.PI,a=new pt,o=new pt,l=(E,S=1,C=1,A=1)=>new sn(E,18,12).scale(S,C,A),c=new pt;_(c,it(.5,.62,.32,.12),e,0,1.18,0),_(c,it(.54,.4,.38,.1),i,0,1.24,0),_(c,it(.52,.09,.36,.03),N.koyu,0,.92,0),[-.15,0,.15].forEach(E=>_(c,it(.11,.13,.07,.02),e,E,1.08,-.2)),_(c,it(.4,.44,.22,.08),r,0,1.26,.28),_(c,J(.07,.07,.44,12),i,0,1.53,.28,0,0,s/2),_(c,J(.08,.09,.12,12),t,0,1.52,0),_(c,l(.19,1,1.08,1),t,0,1.71,-.01),_(c,new sn(.245,20,10,0,s*2,0,s*.54).scale(1,.95,1.06),e,0,1.75,.01),_(c,J(.262,.268,.04,22),i,0,1.74,.01),_(c,it(.3,.1,.06,.03),N.koyu,0,1.83,-.22,.3),_(c,it(.24,.06,.03,.02),N.isin,0,1.835,-.253,.3),[-1,1].forEach(E=>_(c,l(.024),N.siyah,E*.07,1.69,-.185)),_(c,l(.03,.9,.8,1),t,0,1.645,-.2),o.add(ne(c));let h=new pt;h.position.set(0,1.36,0);let d=new pt,f=(E,S,C,A,y,T,F,z)=>{let X=He(A-E,y-S,T-C),I=new ee(new lr(F,X.length(),4,10),z);I.position.set((E+A)/2,(S+y)/2,(C+T)/2),I.quaternion.setFromUnitVectors(He(0,1,0),X.normalize()),d.add(I)};f(.3,0,0,.3,-.26,-.12,.085,e),f(.3,-.26,-.12,.14,-.1,-.36,.07,e),_(d,l(.075),N.koyu,.13,-.09,-.38),f(-.3,0,0,-.26,-.2,-.28,.085,e),f(-.26,-.2,-.28,.02,-.1,-.62,.07,e),_(d,l(.075),N.koyu,.04,-.09,-.64);let u={},p={tf:1.15,mk:1.32,tb:.86},x="tf",g=(E,S)=>{let C=new pt;S(C),u[E]=ne(C),u[E].visible=E===x,h.add(u[E])};g("tf",E=>{_(E,it(.12,.17,.62,.04),N.koyu,.1,.02,-.46),_(E,it(.13,.05,.44,.02),r,.1,.12,-.44),_(E,J(.045,.045,.34,14),N.celik,.1,.03,-.92,s/2),_(E,J(.065,.065,.09,14),r,.1,.03,-1.08,s/2),_(E,J(.085,.085,.22,14),N.isin,.1,.2,-.36,s/2)}),g("mk",E=>{_(E,it(.17,.2,.7,.04),N.koyu,.1,.02,-.44),_(E,J(.17,.17,.14,20),r,.1,-.2,-.5,0,0,s/2),_(E,J(.09,.09,.15,14),N.pirinc,.1,-.2,-.5,0,0,s/2),[0,1,2].forEach(S=>_(E,J(.03,.03,.5,10),N.celik,.1+Math.cos(S*2.1)*.05,.03+Math.sin(S*2.1)*.05,-1,s/2)),_(E,J(.1,.1,.07,18),r,.1,.03,-1.24,s/2),_(E,it(.05,.12,.26,.02),N.celik,.1,.17,-.45)}),g("tb",E=>{_(E,it(.1,.13,.42,.03),N.koyu,.1,.02,-.58),_(E,it(.09,.24,.12,.03),r,.1,-.1,-.42,.2),_(E,J(.055,.055,.08,14),r,.1,.03,-.81,s/2),_(E,it(.03,.03,.03,.01),r,.1,.1,-.74)}),h.add(ne(d)),o.add(h),a.add(o);let m=[-1,1].map(E=>{let S=new pt,C=new pt;return S.position.set(E*.14,.9,0),_(C,it(.2,.62,.24,.08),e,0,-.32,0),_(C,it(.17,.13,.08,.03),i,0,-.4,-.12),_(C,it(.22,.26,.26,.06),N.siyah,0,-.7,0),_(C,it(.22,.13,.38,.05),N.siyah,0,-.83,-.06),S.add(ne(C)),a.add(S),S});a.scale.setScalar(1.3),a.visible=!1,n.add(a);let M=new ee(new ur(1.1,1.24,40),new Mn({color:15317306,transparent:!0,opacity:.9,depthTest:!1}));return M.renderOrder=8,M.visible=!1,M.castShadow=!1,n.add(M),{g:a,ciz(E,S,C,A,y,T,F,z){a.visible=!0;let X=Math.sin(y),I=Math.min(1,T/3);a.position.set(E,S+Math.abs(Math.cos(y))*.05*I,C),a.rotation.y=A,m[0].rotation.x=X*.75*I,m[1].rotation.x=-X*.75*I,o.rotation.x=-.1*I,h.rotation.x=z+F*.12,h.position.z=F*.1},ucu(E){return a.updateMatrixWorld(!0),h.localToWorld(E.set(.1,.03,-p[x]))},silah(E){x=u[E]?E:"tf",Object.keys(u).forEach(S=>{u[S].visible=S===x})},halka(E,S){M.visible=!!E,E&&(M.position.set(E.x,E.y,E.z+.4),M.scale.setScalar(E.r),M.material.color.set(S?15317306:12174023))},sakla(){a.visible=M.visible=!1}}}var Jh=class extends Hr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ri;t.deleteAttribute("uv");let e=new Zn({side:si}),i=new Zn,r=new Ol(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ee(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Di(t,i,6),o=new Ln;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ee(t,Io(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ee(t,Io(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ee(t,Io(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ee(t,Io(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new ee(t,Io(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new ee(t,Io(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Io(n){return new Li({color:0,emissive:16777215,emissiveIntensity:n})}var Zg={t1:{r:["#EDF2F5","#C9D3DA","#74838E","#94A3AD"]},t2:{r:["#DDBF86","#B98F55","#6E5130","#8E6A3C"]},t3:{r:["#6E9A86","#3F6B5B","#1F3D36","#2F5348"]},t4:{r:["#7A8793","#4B5763","#252D35","#36424D"]},t5:{r:["#8C5A48","#5E3A31","#2E1D1A","#40302D"]}},qg=[null,[[-.62,-.7],[-.34,-1],[.1,-.96],[.74,-.16],[.74,.16],[.1,.96],[-.34,1],[-.62,.7]],[[-.86,-.6],[-.52,-.88],[.18,-.92],[.6,-.4],[.6,.4],[.18,.92],[-.52,.88],[-.86,.6]],[[-.56,-.5],[-.28,-.98],[.26,-.98],[.56,-.5],[.56,.5],[.26,.98],[-.28,.98],[-.56,.5]],[[-.8,-.96],[-.46,-1.14],[.3,-.84],[.82,-.2],[.82,.2],[.3,.84],[-.46,1.14],[-.8,.96]],[[-.74,-.98],[-.4,-1.2],[.3,-1.2],[.68,-.62],[.68,.62],[.3,1.2],[-.4,1.2],[-.74,.98]]],zi=Wt(12083502,{roughness:.55}),Ea=Wt(13081141,{roughness:.6}),k0=Wt(7244953,{roughness:.2,metalness:.4}),sw=Wt(9069112,{roughness:.9}),tr=Wt(13607482,{roughness:.35,metalness:.6}),Qe=Math.PI,di=[-1,1];function Jg(n,t,e){let{eg0:i,g:r,q:s,kule:a,ic:o,E:l,on:c,ar:h,yb:d,yt:f,hh:u,tw:p,th:x,e2:g,B:m,gv:M}=n,E=e||{},S=[],C=n.ex,A=l+.06+C,y=(I,G,D,Y,O,L=0)=>{_(I,J(O,O*.8,O*1.1,16),N.siyah,G,D,Y,0,0,-Qe/2+L),_(I,J(O*.84,O*.84,.03,16),N.far,G+O*.56*Math.cos(L),D+O*.56*Math.sin(L),Y,0,0,-Qe/2+L)},T=(I,G,D,Y,O,L,$)=>{let q=new pt;O(q);let ut=ne(q);return ut.position.set(G,D,Y),I.add(ut),S.push([ut,L,$||"y"]),ut},F=0;if(t===1&&(di.forEach(I=>{E.db||_(r,ze(Ne([[0,0],[.7,0],[.95,.12],[1.12,.36],[1.06,.39],[.9,.18],[.68,.07],[0,.07]]),.34,.02),zi,c-.2,.04,I*(l-.95)),E.db||_(r,J(.035,.035,.6,10),N.krom,c+.16,.34,I*(l-.95),0,0,.5),_(r,it(1.7,.05,.12,.02),zi,-.35,f+.12,I*(l-.1)),_(r,it(1.7,.05,.12,.02),zi,-.35,f+.12,I*(l-.26)),[-.6,.6].forEach(G=>_(r,it(.08,.16,.4,.02),N.siyah,-.35+G,f+.08,I*(l-.18))),[0,1,2].forEach(G=>_(s,it(.3,.035,.02,.005),N.siyah,p*(.02+G*.05),x*(.5+G*.12),I*g*(.99-G*.05),I*-.3,0,.9))}),_(s,ze(Ne([[0,0],[.5,0],[.32,.26],[0,.26]]),g*.9,.03),m.koyu,-p*.08,x-.02,g*.12),_(s,it(.03,.14,g*.72,.01),k0,p*.29,x+.13,g*.12,0,0,.6),[-.5,.5].forEach(I=>_(r,J(.13,.13,.5,16),N.krom,h-.04,d+u*.9,I*l*.6,Qe/2,0,0))),t===2){di.forEach(Y=>{for(let O=0;O<4;O++)_(r,it(.34,.46,.17,.04),O%2?zi:m.acik,h+.6+O*.42,d+.3,Y*(A+.02)),_(r,J(.04,.04,.07,8),N.siyah,h+.7+O*.42,d+.56,Y*(A+.02));_(r,it(2.4,.05,.05,.01),N.koyu,h+1.2,d+.3,Y*(A+.13)),_(r,ze(Ne([[0,0],[1.1,0],[.9,-.42],[.1,-.42]]),.05,.01),m.koyu,c-1.3,d-.02,Y*(A+.05))});let I=-p*.72,G=x*.8,D=2.2;for(let Y=0;Y<6;Y++){let O=.17-Y*.017,L=.34;_(s,it(L,O*2,O*2.2,.05),Y%2?m.koyu:m.ana,I+Math.cos(D)*L/2,G+Math.sin(D)*L/2,0,0,0,D),_(s,J(O*.95,O*.95,O*2.5,12),N.koyu,I,G,0,Qe/2),I+=Math.cos(D)*L,G+=Math.sin(D)*L,D-=.46}_(s,new wn(.09,.34,12),N.krom,I+.12,G-.06,0,0,0,-Qe/2-.5),_(s,it(.2,.16,.26,.03),N.siyah,I-.02,G+.05,0),y(s,I+.1,G+.08,0,.07),F=1.1,_(s,J(.15,.15,g*1.5,12),N.bez,-p*.9,.36,0,Qe/2)}t===3&&(di.forEach(I=>{_(r,new lr(.2,2.9,6,16).rotateZ(Qe/2),m.acik,-.1,d+.3,I*(A+.02)),[-1.1,0,1.1].forEach(G=>_(r,J(.212,.212,.07,18),N.koyu,-.1+G,d+.3,I*(A+.02),0,0,Qe/2)),_(r,new Kn(.3,.05,8,24),N.koyu,h-.3,.62,I*l*.5,0,Qe/2,0),_(r,it(.34,.07,.07,.02),N.celik,h-.16,.62,I*l*.5),T(o,h-.3,.62,I*l*.5,G=>{_(G,J(.06,.03,.14,12),N.pirinc,-.02,0,0,0,0,Qe/2);for(let D=0;D<3;D++){let Y=D*2.0944;_(G,it(.03,.24,.13,.01),N.pirinc,0,Math.cos(Y)*.14,Math.sin(Y)*.14,Y,.5,0)}},1,"yol");for(let G=0;G<5;G++)_(r,new wn(.06,.2,8),N.beyaz,c-.02-G*.02,d-.02,I*(.18+G*.24),0,0,Qe);_(s,new sn(.17,16,12),m.koyu,p*.36,x*.96,I*g*.5),_(s,new sn(.1,14,10),Ea,p*.42,x*1,I*g*.54)}),_(r,it(.07,.62,2*l-.2,.03),m.koyu,c-.55,f+.1,0,0,0,.42),[-.5,0,.5].forEach(I=>_(r,it(.05,.5,.07,.01),N.koyu,c-.49,f+.1,I*l,0,0,.42)),_(s,J(.09,.09,1.3,14),m.koyu,-p*.5,x+.5,-g*.62),_(s,J(.09,.09,.34,14),m.koyu,-p*.43,x+1.14,-g*.62,0,0,Qe/2),_(s,new Kn(.17,.05,8,18),zi,-p*.62,x*.5,g*.7,0,Qe/2,0),F=1.2),t===4&&(di.forEach(I=>{_(s,ze(Ne([[-.5,0],[.5,0],[.1,.5],[-.5,.62]]),.07,.02),m.ana,-p*.42,x*.8,I*g*1,I*.5,0,0),_(s,it(.5,.05,.09,.01),zi,-p*.44,x*.8+.5,I*(g*1+.27),I*.5,0,0),_(s,it(.95,.36,.34,.05),m.koyu,p*0,x*.48,I*(g*1+.2)),[-.08,.08].forEach(G=>[-.08,.08].forEach(D=>{_(s,J(.06,.06,.04,12),N.siyah,p*0+.49,x*.48+G,I*(g*1+.2)+D,0,0,Qe/2),_(s,new wn(.05,.12,12),zi,p*0+.53,x*.48+G,I*(g*1+.2)+D,0,0,-Qe/2)})),_(r,ze(Ne([[0,0],[.9,0],[.55,.42],[0,.42]]),.5,.04),m.koyu,h+.15,f-.02,I*l*.6),_(r,it(.05,.26,.38,.02),N.siyah,h+.88,f+.16,I*l*.6,0,0,.7)}),_(s,new sn(.34,20,14,0,7,0,1.6).scale(1.5,.75,1),k0,p*.22,x-.02,0),_(s,it(.95,.03,.05,.01),N.koyu,p*.22,x+.23,0),[0,1,2,3].forEach(I=>_(r,it(.44,.05,.16,.01),Ea,c-i*.5+.03,d+u*.5,(I-1.5)*.52,0,0,-Math.atan2(u,i))),F=.5),t===5&&(di.forEach(I=>{let G=p*.4,D=x*.95,Y=2.5;for(let O=0;O<5;O++){let L=.12-O*.021;_(s,J(L*.8,L,.28,14),O>2?tr:N.koyu,G+Math.cos(Y)*.13,D+Math.sin(Y)*.13,I*g*.7,0,0,Y-Qe/2),_(s,new sn(L*.98,12,8),O>2?tr:N.koyu,G,D,I*g*.7),G+=Math.cos(Y)*.26,D+=Math.sin(Y)*.26,Y-=.3}for(let O=0;O<3;O++)_(s,ze(Ne([[-.2,0],[.22,0],[-.16,.42-O*.05]]),.09,.02),tr,-p*.2-O*.36,x*.9,I*g*.8,I*.35,0,0);_(r,ze(Ne([[0,0],[.75,-.1],[.95,.16],[.6,.3],[0,.42]]),.28,.05),m.koyu,c-.35,d-.32,I*(l-.62)),[.35,.6,.82].forEach((O,L)=>_(r,new wn(.065,.24,8),N.beyaz,c-.35+O,d-.02-L*.05,I*(l-.62))),y(r,c-i*.6,d+u*.72,I*l*.44,.13,.5),[0,.24].forEach(O=>{_(r,J(.1,.1,.8,14),N.koyu,h+.26+O,f+.32,I*(l-.2)),_(r,J(.125,.125,.12,14),tr,h+.26+O,f+.68,I*(l-.2))});for(let O=0;O<4;O++)_(r,ze(Ne([[-.26,0],[.26,0],[.2,-.5],[0,-.66],[-.2,-.5]]),.08,.02),O%2?m.ana:m.koyu,h+.7+O*.95,d+.12,I*(A+.1))}),_(r,J(.08,.1,.4,12),Ea,h+.5,f+.2,0),_(r,it(1,.12,.12,.02),Ea,h+.1,f+.44,0,0,0,-.35),_(r,J(.02,.02,.5,6),N.siyah,h-.34,f+.34,0),_(r,new Kn(.08,.025,8,14,4.6),N.celik,h-.34,f+.06,0),F=.7);let z=null;if(E.db){let I=new pt,G=2*A+.34,D=c+.62-(c-.35),Y=E.db,O=[[.1,0],[.02,.3],[0,.55],[.06,.82],[.14,.98],[.2,.96],[.12,.8],[.07,.55],[.09,.3],[.18,.02]];if(_(I,ze(Ne(O.map(([L,$])=>[L+.1,$])),G,.015),Y>2?m.ana:N.celik,D,-.36,0),_(I,it(.09,.1,G,.02),N.krom,D+.22,-.34,0),di.forEach(L=>{_(I,it(D+.1,.13,.13,.03),m.koyu,D/2,-.06,L*(l-.62)),_(I,J(.1,.1,.2,14),N.koyu,0,-.06,L*(l-.62),Qe/2)}),[-.36,0,.36].forEach(L=>_(I,it(.07,.8,.09,.02),m.koyu,D+.08,.08,L*G)),Y>1){di.forEach($=>{_(I,J(.065,.065,.5,12),Ea,D*.35,.18,$*(l-.62),0,0,-1.1),_(I,J(.038,.038,.55,12),N.krom,D*.66,.04,$*(l-.62),0,0,-1.1)});let L=9;for(let $=0;$<L;$++)_(I,ze(Ne([[0,0],[.24,-.06],[.24,-.02],[.02,.14]]),.13,.015),N.krom,D+.2,-.34,($/(L-1)-.5)*(G-.2));for(let $=0;$<6;$++)_(I,it(.03,.12,G/12,.005),$%2?N.siyah:Ea,D+.27,.56,($-2.5)*G/6)}Y>2&&(di.forEach(L=>{_(I,ze(Ne(O.map(([$,q])=>[$+.1,q*1.06])),.6,.015),m.koyu,D+.14,-.38,L*(G/2+.22),0,L*-.55,0),y(I,D+.16,.78,L*G*.3,.11),_(I,it(.05,.05,.5,.01),tr,D+.3,.63,L*G*.16),_(I,ze(Ne([[0,0],[.5,-.05],[0,.22]]),.12,.02),tr,D+.2,.1,L*G*.26)}),_(I,it(.05,.3,G*.5,.01),N.koyu,D+.2,.75,0),[-2,-1,0,1,2].forEach(L=>_(I,it(.07,.22,.05,.01),N.krom,D+.21,.75,L*G*.1))),z=ne(I),z.position.set(c-.35,.5,0),o.add(z)}if(E.zh){let I=E.zh,G=d+.16,D=7,Y=(n.L-.9)/D;di.forEach(L=>{let $=L*(A+(t===2||t===3?.27:.13));if(I===1){for(let q=0;q<4;q++)_(r,it(n.L-.7,.045,.045,.01),N.celik,0,G+q*.13,$);for(let q=0;q<6;q++)_(r,it(.05,.5,.06,.01),N.koyu,h+.5+q*(n.L-1)/5,G+.2,$-L*.03)}else for(let q=0;q<D;q++)for(let ut=0;ut<2;ut++){let W=h+.45+(q+.5)*Y;_(r,it(Y-.05,.25,.13,.03),I>2&&(q+ut)%2?m.acik:m.koyu,W,G+.02+ut*.28,$,L*-.12,0,0),I>2?_(r,it(Y-.16,.04,.03,.01),tr,W,G+.02+ut*.28,$+L*.07,L*-.12,0,0):_(r,J(.025,.025,.03,8),N.celik,W,G+.02+ut*.28,$+L*.07,Qe/2)}for(let q=0;q<2+I;q++)_(s,it(.28,.2,.13,.03),I>2?m.acik:m.koyu,p*.3-q*.31,x*.36,L*(g*(t===4?.9:.86+q*.055)+.14),0,L*(q<1?.75:0),0)});let O=5;for(let L=0;L<O;L++)_(r,it(.3,.11,l*.34,.03),I>2?m.acik:N.koyu,c-i*.46+.02,d+u*.46,(L-2)*l*.37,0,0,-Math.atan2(u,i));if(I>1)for(let L=0;L<7;L++)_(r,it(.04,u*.75,.04,.01),N.celik,h-.42,d+u*.5,(L/6-.5)*l*1.7);I>1&&[.18,.82].forEach(L=>_(r,it(.05,.05,l*1.8,.01),N.koyu,h-.42,d+u*L,0)),I>2&&(_(r,ze(Ne([[0,0],[.34,.16],[.24,.5],[0,.62],[-.24,.5],[-.34,.16]]),.09,.03),tr,h-.48,d+u*.2,0,0,Qe/2,0),_(r,ze(Ne([[0,.06],[.27,.19],[.19,.46],[0,.55],[-.19,.46],[-.27,.19]]),.1,.02),m.ana,h-.5,d+u*.2,0,0,Qe/2,0))}if(E.pj){let I=E.pj,G=p*.2,D=x+.2;I<3&&di.slice(0,I).forEach(Y=>{_(s,it(.12,.3,.12,.02),N.koyu,G,D-.06,Y*g*.56),y(s,G+.06,D+.14,Y*g*.56,.17),_(s,it(.2,.05,.4,.02),m.koyu,G+.04,D+.34,Y*g*.56)}),I>1&&(_(s,it(.34,.26,.34,.04),m.koyu,G-.02,D+.02,0),_(s,J(.09,.09,.04,16),k0,G+.17,D+.04,.07,0,0,Qe/2),_(s,J(.05,.05,.04,12),N.isin,G+.17,D+.04,-.08,0,0,Qe/2)),I>2&&(_(s,it(.12,.08,g*1.5,.02),N.koyu,G,D+.3,0),[-.62,-.22,.22,.62].forEach(Y=>{y(s,G+.08,D+.44,Y*g,.15),_(s,new Kn(.155,.022,8,20),tr,G+.17,D+.44,Y*g,0,Qe/2,0)}),di.forEach(Y=>_(s,it(.08,.4,.08,.02),N.koyu,G,D+.1,Y*g*.66))),F=Math.max(F,.8)}if(E.mt){let I=E.mt,G=d+u*.52;if(di.forEach(D=>{let Y=D*l*.68;if(_(r,J(.1,.1,.62+I*.1,16),I>2?N.krom:N.koyu,h-.12,f+.24,Y),_(r,J(.13,.12,.12,16),I>2?tr:N.celik,h-.12,f+.52+I*.05,Y),_(r,J(.085,.085,.13,14),N.siyah,h-.12,f+.525+I*.05,Y),_(r,J(.09,.09,.36,14),I>2?N.krom:N.koyu,h+.02,f-.02,Y,0,0,Qe/2),I>1)for(let O=0;O<4;O++)_(r,J(.135,.135,.025,16),N.celik,h-.12,f+.08+O*.09,Y)}),I>1&&(I>2?[-.36,.36]:[0]).forEach(D=>{let Y=D*l,O=I>2?.27:.32;_(r,J(O+.07,O+.05,.3,24,1),m.koyu,h-.14,G,Y,0,0,Qe/2),_(r,J(O,O,.31,24),N.siyah,h-.15,G,Y,0,0,Qe/2),_(r,new Kn(O+.03,.04,8,26),I>2?tr:N.celik,h-.3,G,Y,0,Qe/2,0),T(o,h-.31,G,Y,L=>{_(L,J(.07,.05,.08,12),N.celik,0,0,0,0,0,Qe/2);for(let $=0;$<5;$++){let q=$*1.2566;_(L,it(.02,O*.8,O*.34,.008),N.koyu,0,Math.cos(q)*O*.52,Math.sin(q)*O*.52,q,.5,0)}},1.7,"x")}),I>2){_(r,it(.5,.2,l*.5,.05),N.krom,h+.5,f+.12,0);for(let D=0;D<6;D++)_(r,J(.045,.045,.44,10),D%2?tr:N.krom,h+.5,f+.24,(D-2.5)*l*.17,0,0,Qe/2-.5)}}if(E.rd){let I=E.rd,G=-p*.5,D=g*.66,Y=x+.06;_(s,J(.05,.08,.7+I*.12,12),N.koyu,G,Y+.3,D),_(s,J(.13,.15,.12,16),N.celik,G,Y+.02,D);let O=Y+.68+I*.06;T(a,G,O,D,L=>{if(_(L,J(.09,.09,.12,14),N.siyah),I===1)_(L,it(.12,.16,.8,.03),N.beyaz,.02,.12,0),_(L,it(.02,.05,.7,.005),zi,.09,.12,0);else{let $=[[.001,0],[.16,.02],[.32,.09],[.44,.2],[.46,.19],[.33,.06],[.17,-.015],[.001,-.03]].map(([q,ut])=>new wt(q,ut));_(L,new vs($,24),N.beyaz,.04,.34,0,0,0,-1.2),_(L,J(.018,.018,.4,8),N.koyu,.2,.4,0,0,0,-1.2),_(L,new sn(.05,12,10),zi,.38,.47,0),_(L,it(.1,.36,.1,.02),N.koyu,-.02,.16,0)}I>2&&(di.forEach($=>{_(L,it(.06,.44,.26,.02),m.koyu,-.06,.3,$*.52,0,$*.3,0);for(let q=0;q<3;q++)_(L,it(.02,.09,.2,.01),N.isin,-.02,.18+q*.12,$*.52,0,$*.3,0)}),_(L,new Kn(.45,.02,8,30),tr,.11,.4,0,0,Qe/2,.36))},.9,"y"),I>1&&_(s,it(.34,.22,.3,.03),m.koyu,G+.1,Y+.08,D-.36),F=Math.max(F,I>1?1.2:.95)}let X=n.kit;return X==="zincir"&&di.forEach(I=>{for(let G=0;G<9;G++)_(r,new Kn(.1,.03,6,12),G%2?zi:N.krom,h+.3+G*(n.L-.6)/8,d+.05,I*(A+.17),G%2?Qe/2:0,0,0);_(r,new Kn(.26,.05,8,18),zi,h+.5,f+.1,I*l*.5,Qe/2,0,0)}),X==="filtre"&&di.forEach(I=>{_(r,J(.26,.26,.66,20),Ea,h+.5,f+.33,I*l*.46);for(let G=0;G<5;G++)_(r,J(.275,.275,.05,20),N.koyu,h+.5,f+.1+G*.12,I*l*.46);_(r,J(.32,.28,.12,20),N.celik,h+.5,f+.7,I*l*.46)}),X==="snorkel"&&(_(r,J(.12,.12,1.7,16),zi,h+.36,f+.85,l*.62),_(r,new Kn(.24,.12,10,16,Qe).rotateY(Qe/2),zi,h+.36,f+1.7,l*.62-.24),[.4,.9,1.4].forEach(I=>_(r,J(.15,.15,.07,16),N.koyu,h+.36,f+I,l*.62)),di.forEach(I=>_(r,new Kn(.3,.1,8,20),I>0?N.beyaz:zi,h-.2,d+u*.85,I*l*.62,0,Qe/2,0)),F=Math.max(F,1.6)),{tepe:F,bic:z,adim(I,G){S.forEach(([D,Y,O])=>{O==="y"?D.rotation.y=G*Y:D.rotation.x=O==="yol"?I*1.6:G*Y})}}}function $g(n,t,e,i,r){let s=n.length,a=[0],o=0;for(let f=0;f<s;f++){let u=n[f],p=n[(f+1)%s];o+=Math.hypot(p[0]-u[0],p[1]-u[1]),a.push(o)}let l=Math.round(o/.42),c=new pt;_(c,it(.09,.12,t*.96,.02),r>1?N.celik:N.lastik,0,.03,0),r>1&&di.forEach(f=>_(c,ze(Ne([[-.06,0],[.06,0],[0,.15]]),.06,.01),N.krom,0,.07,f*t*.32)),r>2&&_(c,it(.1,.05,t*.3,.01),zi,0,.09,0);let h=ne(c).children.map(f=>{let u=new Di(f.geometry,f.material,l*2);return u.castShadow=!1,u.receiveShadow=!0,u.frustumCulled=!1,u}),d=new Ln;return{L:h,adim(f){for(let u=0;u<l;u++){let p=((u/l*o-f)%o+o)%o,x=0;for(;x<s-1&&a[x+1]<p;)x++;let g=n[x],m=n[(x+1)%s],M=a[x+1]-a[x]||1,E=(p-a[x])/M,S=(m[0]-g[0])/M,C=(m[1]-g[1])/M;di.forEach((A,y)=>{d.position.set(g[0]+S*E*M+C*.01,g[1]+C*E*M-S*.01,A*e),d.rotation.set(0,0,Math.atan2(C,S)+(i?Qe:0)),d.updateMatrix(),h.forEach(T=>T.setMatrixAt(u*2+y,d.matrix))})}h.forEach(u=>{u.instanceMatrix.needsUpdate=!0})}}}var I0={};function $b(n,t){if(I0[t])return I0[t];let e=(n.BOYA[t]||Zg[t]).r,i=n.rng(41+t.length*7),r=yi(256,256,o=>{o.fillStyle=e[1],o.fillRect(0,0,256,256);for(let l=0;l<26;l++){let c=i()*256,h=i()*256,d=16+i()*32,f=9+i()*15,u=i()*3;o.fillStyle=[e[3],e[2],e[0]][l%3],o.globalAlpha=l%3===2?.45:.6,[-256,0,256].forEach(p=>[-256,0,256].forEach(x=>{o.beginPath(),o.ellipse(c+p,h+x,d,f,u,0,7),o.fill(),o.beginPath(),o.ellipse(c+p+d*.6,h+x+f*.7,d*.6,f*.9,u+1,0,7),o.fill()}))}o.globalAlpha=1},!0),s=t==="altin"?{roughness:.34,metalness:.55}:t==="bakir"?{roughness:.42,metalness:.4}:t==="gece"?{roughness:.45,metalness:.15}:{roughness:.66},a=Wt(16777215,Object.assign({map:r},s));return a.userData.kutuUv=.42,I0[t]={ana:a,koyu:Wt(new ie(e[2]).lerp(new ie(e[1]),.35),s),acik:Wt(e[0],s)}}function jb(n,t,e){let i=[],r=n.length,s=0,a=[0];for(let u=0;u<r;u++){let p=n[u],x=n[(u+1)%r];s+=Math.hypot(x[0]-p[0],x[1]-p[1]),a.push(s)}let o=Math.round(s/.62),l=n.map((u,p)=>{let x=n[(p+r-1)%r],g=n[(p+1)%r],m=g[0]-x[0],M=g[1]-x[1],E=Math.hypot(m,M);return[M/E,-m/E]}),c=[],h=[],d=(u,p,x,g,m,M,E,S)=>{[u,p,x,u,x,g].forEach(C=>c.push(...C)),h.push(m,E,M,E,M,S,m,E,M,S,m,S)};for(let u=0;u<r;u++){let p=(u+1)%r,x=n[u],g=n[p],m=[x[0]-l[u][0]*e,x[1]-l[u][1]*e],M=[g[0]-l[p][0]*e,g[1]-l[p][1]*e],E=a[u]/s*o,S=a[u+1]/s*o,C=t/2;d([x[0],x[1],C],[g[0],g[1],C],[g[0],g[1],-C],[x[0],x[1],-C],E,S,0,1),d([m[0],m[1],-C],[M[0],M[1],-C],[M[0],M[1],C],[m[0],m[1],C],E,S,0,1),d([m[0],m[1],C],[M[0],M[1],C],[g[0],g[1],C],[x[0],x[1],C],E,S,0,.12),d([x[0],x[1],-C],[g[0],g[1],-C],[M[0],M[1],-C],[m[0],m[1],-C],E,S,0,.12)}let f=new An;return f.setAttribute("position",new ke(c,3)),f.setAttribute("uv",new ke(h,2)),f.computeVertexNormals(),f}function $h(n,t,e,i,r,s){let a=[];for(let o=0;o<=s;o++){let l=i+(r-i)*o/s;a.push([n+Math.cos(l)*e,t+Math.sin(l)*e])}return a}function jg(n,t,e,i){let r=n.length,s=[],a=(h,d,f)=>s.push(...h,...d,...f),o=n.map(h=>[h[0],e,h[1]]),l=t.map(h=>[h[0],i,h[1]]);for(let h=0;h<r;h++){let d=(h+1)%r;a(o[h],l[d],o[d]),a(o[h],l[h],l[d]),h>0&&h<r-1&&(a(l[0],l[h+1],l[h]),a(o[0],o[h],o[h+1]))}let c=new An;return c.setAttribute("position",new ke(s,3)),c.setAttribute("uv",new ke(new Float32Array(s.length/3*2),2)),c.computeVertexNormals(),c}var Qg={};function t1(n,t){let e=[.95,1.4,1.25,1.05,1.65,.75][t.tp||0],i=n.GOVDE[t.gv],r=t.gv,s=t.nm||0,a=t.sl||{},o=t.tp||0,l=t.pr||{},c=$b(n,o&&t.boya==="orman"?"t"+o:t.boya),h=1/50,d=i.L*h,f=i.hh*h*[1,.82,.74,.95,.8,1.1][t.tp||0],u=i.tw*h,p=i.th*h,x=1.05+r*.075,g=new pt,m=new pt;m.rotation.y=Math.PI/2,m.scale.setScalar(i.s),m.position.y=l.kp?.05+l.kp*.015:0,g.add(m);let M=new pt,E=.78,S=E+f,C=d/2,A=-d/2,y=l.kp?.05+l.kp*.05:0,T=.5+r*.02+y,F=x-T/2+.06+y;_(M,ze(Ne([[A+.1,.34],[C-.45,.34],[C+.05,E-.08],[C-e,S],[A+.12,S],[A-.05,E]]),2*(x-T)+.1,.03),c.ana),_(M,ze(Ne([[A,E-.02],[C-.05,E-.02],[C-e,S],[A+.14,S]]),2*x-.12,.06),c.ana),[-1,1].forEach(K=>{_(M,it(d+.16,.06,T+.12,.02),c.koyu,0,E,K*F),_(M,it(.34,.05,T+.12,.02),c.koyu,C+.18,E-.09,K*F,0,0,-.55),_(M,it(.3,.05,T+.12,.02),c.koyu,A-.17,E-.08,K*F,0,0,.55),_(M,J(.1,.1,.08,14),N.siyah,C-.28,E+.16,K*(x-.26),0,0,-Math.PI/2),_(M,J(.075,.075,.1,14),N.far,C-.26,E+.16,K*(x-.26),0,0,-Math.PI/2),_(M,it(.06,.12,.2,.02),N.stop,A-.03,E+.14,K*(x-.22)),_(M,new Kn(.09,.028,8,14),N.celik,C+.02,.46,K*(x-T-.16),0,0,0),_(M,new Kn(.09,.028,8,14),N.celik,A+.02,.5,K*(x-T-.16))});for(let K=0;K<5;K++)_(M,it(.05,.05,x*1.15,.015),N.koyu,A+.03,E+.08+K*f*.17,0);for(let K=0;K<6;K++)_(M,it(.07,.04,x*1.1,.015),N.koyu,A+.3+K*.12,S+.015,0);if((r>=3?[-.2,.2]:[-.32]).forEach(K=>{_(M,J(.085,.085,.36,14),N.koyu,A-.14,E-.1,K*x,0,0,Math.PI/2),_(M,J(.062,.062,.37,12),N.siyah,A-.145,E-.1,K*x,0,0,Math.PI/2)}),r>=2&&[-1,1].forEach(K=>{_(M,it(.42,.24,.26,.04),c.koyu,A+.34,E+.16,K*(x-.14))}),r>=3&&[-1,1].forEach(K=>{_(M,J(.17,.17,.62,16),c.acik,A-.2,E+f*.62,K*x*.52,Math.PI/2,0,0),[-.2,.2].forEach(nt=>_(M,J(.178,.178,.04,16),N.koyu,A-.2,E+f*.62,K*x*.52+nt,Math.PI/2,0,0))}),r>=5&&[-1,1].forEach(K=>{_(M,J(.09,.09,.75,14),N.koyu,A+.2,S+.28,K*x*.72),_(M,J(.11,.11,.1,14),N.celik,A+.2,S+.62,K*x*.72),_(M,J(.07,.07,.11,12),N.siyah,A+.2,S+.625,K*x*.72)}),_(M,J(.025,.025,.9,8),N.bez,-.1,S+.03,x*.8,0,0,Math.PI/2),_(M,it(.24,.03,.17,.01),N.celik,.44,S+.03,x*.8),_(M,J(.03,.03,1.3,8),N.koyu,-.1,S+.03,-x*.8,0,0,Math.PI/2),_(M,J(.2,.23,.08,16),c.koyu,C-e-.11,S+.03,-x*.35),_(M,it(.1,.09,.26,.02),N.siyah,C-e+.03,S+.05,-x*.35),r>=2){let K=r+1,nt=(d-.36)/K,Rt=r>=4?.44:.32;[-1,1].forEach(zt=>{for(let mt=0;mt<K;mt++){let xt=A+.18+(mt+.5)*nt;_(M,it(nt-.05,Rt,.07,.025),c.ana,xt,E-Rt/2+.02,zt*(x+.12+y)),[-1,1].forEach(Ft=>_(M,J(.026,.026,.03,8),N.celik,xt+Ft*(nt/2-.09),E-.06,zt*(x+.16+y),Math.PI/2,0,0))}})}if(r>=4){[-1,1].forEach(K=>{for(let nt=0;nt<r+1;nt++)_(M,it(.3,.2,.12,.03),c.koyu,A+.75+nt*((d-1.9)/r),E+.2,K*(x+0))});for(let K=-2;K<=2;K++)_(M,it(.26,.1,x*.3,.03),c.koyu,C-e*.52,E+f*.56,K*x*.33,0,0,-Math.atan2(f,e))}if(r>=6&&!l.db&&!o){_(M,ze(Ne([[.12,.62],[.3,.5],[.36,.16],[.5,.06],[.3,.06],[.2,.2]]),2*x+.4,.02),N.celik,C,0,0);for(let K=-3;K<=3;K++)_(M,ze(Ne([[0,0],[.34,0],[0,.2]]),.1,.02),N.krom,C+.42,.06,K*x*.31);[-1,1].forEach(K=>_(M,it(.5,.1,.1,.02),N.koyu,C-.02,.5,K*x*.5))}let X=.27,I=.09,G=C-.12,D=A+.12,Y=E-.13,O=[...$h(G-X-.02,Y-X*.86,X,Math.PI/2,-.7,6),...$h(G-.62,.12,.12,-.7,-Math.PI/2,2),...$h(D+.62,.12,.12,-Math.PI/2,-Math.PI+.7,2),...$h(D+X+.02,Y-X*.86,X,-Math.PI+.7,-Math.PI*1.5,6)],L=yi(128,64,K=>{K.fillStyle="#363b3f",K.fillRect(0,0,128,64);for(let nt=0;nt<4;nt++)K.fillStyle="#454b50",K.fillRect(nt*32+4,0,22,64),K.fillStyle="#4b5156",K.fillRect(nt*32+9,0,6,64),K.fillStyle="#31363a",K.fillRect(nt*32+4,18,22,4),K.fillRect(nt*32+4,42,22,4)},!0),$=Wt(16777215,{map:L,roughness:.75,metalness:.2}),q=jb(O.reverse(),T,I),ut=l.kp?$g(O,T,F,0,l.kp):null;ut&&ut.L.forEach(K=>m.add(K));let W=ko([q.clone().translate(0,0,F),q.translate(0,0,-F)]),lt=new ee(W,$);lt.castShadow=lt.receiveShadow=!0,m.add(lt);let Ut=new pt,ct=Math.min(.3,(d-1.2)/i.n*.52);_(Ut,J(ct,ct,T*.86,20),N.lastik,0,0,0,Math.PI/2),_(Ut,J(ct*.78,ct*.78,T*.9,20),c.koyu,0,0,0,Math.PI/2),_(Ut,J(ct*.24,ct*.3,T*1.02,12),N.celik,0,0,0,Math.PI/2);for(let K=0;K<6;K++)_(Ut,J(ct*.11,ct*.11,T*.94,8),N.siyah,Math.cos(K*1.047)*ct*.53,Math.sin(K*1.047)*ct*.53,0,Math.PI/2);let yt=[];for(let K=0;K<i.n;K++)[-1,1].forEach(nt=>yt.push([D+.62+(G-D-1.24)*K/(i.n-1),.12+ct*.86,nt*F,1]));[D+X+.02,G-X-.02].forEach(K=>[-1,1].forEach(nt=>yt.push([K,Y-X*.86,nt*F,.62])));let Et=ne(Ut).children.slice().map(K=>{let nt=new Di(K.geometry,K.material,yt.length);return nt.castShadow=!1,nt.receiveShadow=!0,m.add(nt),nt}),Ct=new pt;Ct.position.set(-6*h,S,0),m.add(Ct);let Mt=new pt,bt=x*(r<=2?.66:.72),Zt=u*.02;_(Mt,J(u*.36,u*.38,.1,28),N.koyu,0,.03,0);let re=Jg({kit:t.kit,eg0:e,g:M,q:Mt,kule:Ct,ic:m,E:x,on:C,ar:A,yb:E,yt:S,hh:f,tw:u,th:p,e2:bt,B:c,gv:r,L:d,ex:y},o,l);m.add(ne(M));let Ee=o?qg[o].map(([K,nt])=>[K*u,nt*bt]):r<=2?[[-u*.44,-bt*.62],[-u*.2,-bt*.98],[u*.2,-bt*.94],[u*.47,-bt*.42],[u*.47,bt*.42],[u*.2,bt*.94],[-u*.2,bt*.98],[-u*.44,bt*.62]]:r<=4?[[-u*.6,-bt*.74],[-u*.3,-bt*1.04],[u*.2,-bt*1.02],[u*.54,-bt*.44],[u*.54,bt*.44],[u*.2,bt*1.02],[-u*.3,bt*1.04],[-u*.6,bt*.74]]:[[-u*.68,-bt*.86],[-u*.34,-bt*1.08],[u*.16,-bt*1.12],[u*.62,-bt*.36],[u*.62,bt*.36],[u*.16,bt*1.12],[-u*.34,bt*1.08],[-u*.68,bt*.86]],Ue=Ee.map(([K,nt])=>[K*.8-Zt-u*.05,nt*.78]),vt=Ee.map(([K,nt])=>[K*1.02,nt*1.02]);if(_(Mt,jg(Ee.map(([K,nt])=>[K*.86,nt*.86]),vt,.05,p*.36),c.ana),_(Mt,jg(vt,Ue,p*.36,p),c.ana),_(Mt,J(.25,.28,.13,18),c.koyu,-u*.12,p+.05,-bt*.34),_(Mt,J(.2,.2,.05,18),c.acik,-u*.12,p+.13,-bt*.34),_(Mt,it(.18,.13,.2,.03),N.siyah,u*.12,p+.05,bt*.3),r>=2){let K=-u*(r<=2?.52:r<=4?.7:.8);[.12,.3].forEach(nt=>_(Mt,it(.04,.04,bt*1.5,.01),N.koyu,K-.12,nt+.08,0)),[-1,-.33,.33,1].forEach(nt=>_(Mt,it(.04,.28,.04,.01),N.koyu,K-.12,.29,nt*bt*.74)),_(Mt,J(.12,.12,bt*1.25,12),N.bez,K+.04,.3,0,Math.PI/2),[-.4,.4].forEach(nt=>_(Mt,J(.127,.127,.05,12),N.koyu,K+.04,.3,nt*bt,Math.PI/2))}r>=3&&[-1,1].forEach(K=>{for(let nt=0;nt<3;nt++)_(Mt,J(.055,.055,.24,10),N.koyu,u*.12+nt*.13,p*.55,K*(bt*1),K*.9,0,-.5)}),r>=5&&!o&&!l.zh&&[-1,1].forEach(K=>{for(let nt=0;nt<3;nt++)_(Mt,it(.3,.22,.12,.03),c.koyu,-u*.26+nt*.34,p*.5,K*bt*1.04,K*-.25,0,0)}),(r>=3||a.mk)&&(_(Mt,J(.012,.022,1+r*.06,6),N.siyah,-u*.46,p+.42,bt*.5,0,0,.09),_(Mt,J(.05,.06,.1,10),N.koyu,-u*.42,p*.95,bt*.5));let Lt=Qg[r+o]||(Qg[r+o]=yi(128,96,K=>{K.fillStyle="rgba(244,240,228,.92)",K.font='900 84px "Arial Black",Arial,sans-serif',K.textAlign="center",K.textBaseline="middle",K.fillText(String(r+o).padStart(2,"0"),64,52)})),It=new Zn({map:Lt,transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}),Vt=p*.66,Ht=Math.atan2(bt*.22,p*.64);[-1,1].forEach(K=>{let nt=K*(bt*1*(1.02-(Vt-p*.36)/(p*.64)*.24)+.03);_(Mt,new kn(p*.6,p*.45),It,-u*.12,Vt,nt,K>0?-Ht:Ht,K>0?0:Math.PI,0)}),M.clear(),_(M,it(.06,.36,.56,.02),c.koyu,A-.06,E+f*.5,0);let be=null;if(t.pl){let K=yi(320,84,nt=>{nt.fillStyle="#EDEFF0",nt.fillRect(0,0,320,84),nt.strokeStyle="#22282C",nt.lineWidth=7,nt.strokeRect(4,4,312,76),nt.fillStyle="#2F5C96",nt.fillRect(8,8,26,68),nt.fillStyle="#22282C",nt.font="900 54px Arial,sans-serif",nt.textAlign="center",nt.textBaseline="middle",nt.fillText(t.pl,176,45,268)});be=new Zn({map:K,roughness:.6}),_(M,new kn(1.06,.28),be,A-(l.zh>1?.46:l.mt>1?.36:.12),E+(l.mt>1||l.zh>1?0:f*.5),0,0,-Math.PI/2,0)}else _(M,new kn(.46,.34),It,A-.096,E+f*.5,0,0,-Math.PI/2,0);m.add(M);let Qt=new pt;if(a.mk){_(Mt,J(.05,.07,.24,10),N.koyu,u*.02,p+.1,bt*.02),Qt.position.set(u*.02,p+.26,bt*.02);let K=new pt;_(K,it(.46,.2,.2,.03),N.koyu),_(K,it(.2,.2,.16,.02),N.pirinc,-.05,-.02,.18),[-.05,.05].forEach(nt=>_(K,J(.026,.026,.6,10),N.celik,.5,.02,nt,0,0,Math.PI/2)),_(K,it(.09,.12,.2,.02),N.siyah,.8,.02,0),_(K,it(.05,.34,.5,.02),c.koyu,.2,.05,0),Qt.add(ne(K)),Ct.add(Qt)}if(a.rk){let K=new pt;_(K,it(.95,.5,.96,.05),c.ana),_(K,it(.06,.52,.98,.02),N.siyah,.46,0,0),_(K,it(.06,.52,.98,.02),c.koyu,-.46,0,0),[-.12,.12].forEach(nt=>[-.24,.24].forEach(Rt=>{_(K,J(.1,.1,.1,14),N.beyaz,.5,nt,Rt,0,0,Math.PI/2),_(K,new wn(.1,.24,14),N.kirmizi,.66,nt,Rt,0,0,-Math.PI/2),_(K,J(.105,.105,.04,14),N.siyah,-.48,nt,Rt,0,0,Math.PI/2)})),K.position.set(-u*.42,p+.42,0),K.rotation.z=.3,Mt.add(K),_(Mt,it(.24,.26,.3,.03),N.koyu,-u*.4,p+.08,0)}if(Ct.add(ne(Mt)),a.hv){let K=new pt;_(K,it(.5,.12,.5,.03),N.koyu),_(K,J(.15,.17,.95,18),N.celik,.16,.46,0,0,0,-.35),_(K,J(.185,.185,.12,18),N.koyu,.3,.86,0,0,0,-.35),_(K,J(.115,.115,.13,16),N.siyah,.305,.875,0,0,0,-.35),_(K,J(.03,.03,.7,8),N.koyu,.36,.34,.12,.2,0,.3),_(K,J(.03,.03,.7,8),N.koyu,.36,.34,-.12,-.2,0,.3);let nt=ne(K);nt.position.set(A+.42,S+.06,-x*.62),m.add(nt)}let ve=new pt;ve.position.set(u*.26+u*.14,p*.5,0),Ct.add(ve);let _e=new pt,se=(u*.24+(58+s*4.6)*h)*(o===2?1.22:1),Q=(9+s*.85)*h,Ke=s>=8,de=Ke?Q*.4:Q*.5;_(_e,it(.34,p*.5,Ke?Q*2.6:Q*2.1,.06),c.koyu,.06,0,0),(Ke?[-Q*.62,Q*.62]:[0]).forEach(K=>{if(_(_e,J(de*.86,de*1.1,se,18),N.celik,se/2,0,K,0,0,-Math.PI/2),_(_e,J(de*.6,de*.6,.02,14),N.siyah,se+.004,0,K,0,0,-Math.PI/2),s>=2&&_(_e,J(de*1.36,de*1.36,.46,18),c.ana,se*.36+.24,0,K,0,0,-Math.PI/2),s>=4&&(_(_e,J(de*1.55,de*1.55,.34,18),N.koyu,se-.16,0,K,0,0,-Math.PI/2),[-.24,-.1].forEach(nt=>_(_e,it(.06,de*1.2,de*3.2,.01),N.siyah,se+nt,0,K)),_(_e,J(de*.8,de*.8,.03,14),N.siyah,se+.01,0,K,0,0,-Math.PI/2)),a.ry)for(let nt=0;nt<4;nt++)_(_e,J(de*1.42,de*1.42,.08,18),N.isin,se*.36+.6+nt*.17,0,K,0,0,-Math.PI/2)});let Dt=ne(_e);ve.add(Dt);let Tt=new rn,Ge=new Gi,ue=He(0,0,1),pe=He(0,0,0),H=He(1,1,1),R=null,at={kok:g,kule:Ct,namlu:ve,olcu:{L:d*i.s,yuk:(S+p)*i.s,en:(x+.15)*i.s,tepe:(S+p+Math.max(re.tepe,a.rk?.75:a.mk?.4:.2))*i.s,bic:l.db?(C+.85)*i.s:0},bic:re.bic,uz:se,goz:He(u*.34,p+.62,0),icGor(K,nt){Ct.children.forEach(Rt=>{Rt!==ve&&(Rt.visible=!K)}),K&&!R&&(R=new ee(new Cn(.07,.1,se,14).rotateZ(-Math.PI/2).translate(se/2,0,0),new Zn({color:7239549,roughness:.7})),ve.add(R)),R&&R.material.color.set(nt?11845316:7239549),ve.children.forEach(Rt=>{Rt.visible=Rt===R?!!K:!K})},guncelle(K,nt,Rt){re.adim(K,Rt),ut&&ut.adim(K/i.s),L.offset.x=K/i.s/.62%1,Ge.setFromAxisAngle(ue,-K/i.s/ct),yt.forEach(([zt,mt,xt,Ft],Z)=>{Tt.compose(pe.set(zt,mt,xt),Ge,H.set(Ft,Ft,1)),Et.forEach(_t=>_t.setMatrixAt(Z,Tt))}),Et.forEach(zt=>{zt.instanceMatrix.needsUpdate=!0}),Dt.position.x=-nt,Qt.rotation.z=ve.rotation.z*.9},ucu(K){return g.updateMatrixWorld(!0),ve.localToWorld(K.set(se+.08,0,0))},mili(K){return g.updateMatrixWorld(!0),ve.getWorldPosition(K)},mkUcu(K){return Qt.localToWorld(K.set(.8,0,0))},rkUcu(K){return Ct.localToWorld(K.set(-u*.3,p+.7,0))},hvUcu(K){return m.localToWorld(K.set(A+.7,S+1,-x*.62))},at(){Gn(g),$.dispose(),L.dispose(),It.dispose(),be&&(be.map.dispose(),be.dispose())}};return at.guncelle(0,0,0),at}var jh=[["K\u0131rm\u0131z\u0131",11090478],["Turuncu",12871722],["Sar\u0131",13213747],["Ye\u015Fil",5143098],["Turkuaz",3114368],["Mavi",3106467],["Lacivert",2570335],["Mor",6768271],["Pembe",12146815],["Beyaz",13225939],["Gri",7107964],["Siyah",2830132]],e1=Wt(5204856,{roughness:.2,metalness:.4}),xn=Math.PI,Ta=[-1,1],P0={};function Qh(n){if(!P0[n]){let t=new ie(jh[n][1]),e=t.clone().lerp(new ie(16777215),.28),i=t.clone().multiplyScalar(.55);P0[n]={ana:Wt(t,{roughness:.42,metalness:.15}),acik:Wt(e,{roughness:.45}),koyu:Wt(i,{roughness:.55})}}return P0[n]}function nc(n,t,e=.34,i=3.1){_(n,J(e,e,i,28),N.beyaz,0,0,0,0,0,-xn/2),[-.36,.2].forEach(s=>_(n,J(e*1.015,e*1.015,i*.085,28),t.ana,i*s,0,0,0,0,-xn/2)),_(n,J(e*1.02,e*1.02,.05,28),N.koyu,i*.38,0,0,0,0,-xn/2);let r=[];for(let s=0;s<=14;s++)r.push(new wt(e*Math.cos(s/14*xn/2)**.8,s/14*e*2.9));_(n,new vs(r,28),t.ana,i/2,0,0,0,0,-xn/2),_(n,J(e*.72,e*.9,.24,24),N.koyu,-i/2-.1,0,0,0,0,-xn/2),_(n,J(e*.6,e*.6,.03,20),N.siyah,-i/2-.22,0,0,0,0,-xn/2);for(let s=0;s<4;s++){let a=new ee(ze(Ne([[-i/2-.12,e*.9],[-i/2+.72,e*.9],[-i/2+.2,e*2.15],[-i/2-.12,e*2.15]]),.05,.012),t.ana),o=new pt;o.rotation.x=s*xn/2+xn/4,o.add(a),n.add(o)}}function n1(n,t){let e=Qh(t.fr||0),i=t.fs||0,r=t.pr||{},s=.92+(t.gv||1)*.055,a=new pt,o=new pt;o.rotation.y=xn/2,o.scale.setScalar(s),a.add(o);let l=new pt,c=1.18,h=.47,d=[2.05,.82,-1.3,-2.32],f=h;if(_(l,it(5.7,.26,1,.04),N.koyu,-.1,.8,0),_(l,it(4.2,.13,2*c,.03),e.koyu,-.92,1.12,0),_(l,it(4.1,.05,2*c-.24,.02),N.celik,-.92,1.2,0),Ta.forEach(W=>{[[-1.81,2.1],[.82,1.12]].forEach(([lt,Ut])=>{_(l,it(Ut,.07,.5,.02),e.ana,lt,1.03,W*(c-.2))}),_(l,it(.9,.42,.34,.04),e.ana,-.22,.78,W*(c-.16)),_(l,it(.7,.05,.02,.01),N.krom,-.22,.86,W*(c+.02)),_(l,it(.18,.74,.2,.03),N.koyu,-2.92,.78,W*(c-.1)),_(l,J(.17,.2,.08,14),N.celik,-2.92,.36,W*(c-.1)),_(l,it(.05,.14,.3,.02),N.stop,-3,1.12,W*(c-.3)),_(l,it(4,.05,.03,.01),N.beyaz,-.92,1.12,W*(c+.005))}),_(l,ze(Ne([[1.22,.62],[2.86,.62],[2.98,.86],[2.95,1.28],[2.66,2.06],[2.5,2.14],[1.22,2.14]]),2*c-.06,.06),e.ana),_(l,it(1.2,.07,2*c-.3,.03),e.acik,1.86,2.16,0),_(l,it(.03,.74,2*c-.42,.01),e1,2.845,1.67,0,0,0,.356),_(l,it(.05,.76,.06,.01),e.koyu,2.85,1.67,0,0,0,.356),[1.24,1.12,1].forEach(W=>_(l,it(.05,.05,1.25,.015),N.koyu,2.985,W,0)),_(l,it(.24,.26,2*c+.08,.05),N.koyu,2.98,.6,0),Ta.forEach(W=>{_(l,ze(Ne([[1.62,1.36],[2.72,1.36],[2.5,1.98],[1.62,1.98]]),.03,.01),e1,0,0,W*(c-.025)),_(l,it(.02,1.2,.02,.005),e.koyu,1.5,1.4,W*(c-.02)),_(l,it(.18,.04,.03,.01),N.krom,1.72,1.24,W*(c-.01)),_(l,it(.6,.06,.16,.02),N.celik,1.55,.6,W*(c-.04)),_(l,J(.12,.12,.06,18),N.far,2.99,.98,W*(c-.27),0,0,-xn/2),_(l,it(.05,.1,.14,.02),N.pirinc,2.98,.78,W*(c-.2)),_(l,J(.02,.02,.34,6),N.siyah,2.7,1.9,W*(c+.1),W*.9),_(l,it(.07,.36,.18,.03),N.siyah,2.7,1.72,W*(c+.2)),_(l,J(.07,.07,1.25+(i>1?.3:0),14),N.krom,1.06,1.8,W*(c-.24)),_(l,J(.095,.095,.55,14),N.koyu,1.06,1.6,W*(c-.24)),i>1&&(_(l,J(.07,.07,1.55,14),N.krom,.86,1.95,W*(c-.24)),_(l,it(.3,.3,.3,.05),e.koyu,.96,1.36,W*(c-.24)))}),[-.6,-.3,0,.3,.6].forEach(W=>_(l,it(.12,.07,.14,.02),N.pirinc,2.4,2.21,W)),r.db){let W=r.db;_(l,ze(Ne([[.2,0],[.12,.32],[.1,.58],[.16,.86],[.24,.84],[.17,.58],[.19,.32],[.28,.02]]),2*c+.36,.015),W>2?e.ana:N.celik,3.2,.12,0),_(l,it(.08,.1,2*c+.36,.02),N.krom,3.44,.14,0),Ta.forEach(lt=>_(l,it(.6,.12,.12,.02),N.koyu,3.05,.46,lt*.62))}t.kit==="snorkel"&&(_(l,J(.09,.09,1.7,14),N.koyu,1.32,2.4,-c+.02),_(l,J(.09,.09,.3,12),N.koyu,1.44,3.22,-c+.02,0,0,xn/2)),t.kit==="filtre"&&(_(l,J(.24,.24,.5,18),N.pirinc,.96,2.35,0),_(l,J(.28,.28,.08,18),N.koyu,.96,2.62,0)),r.zh&&Ta.forEach(W=>{for(let lt=0;lt<3;lt++)_(l,it(.42,.44,.06,.02),r.zh>2?N.pirinc:e.koyu,-2.4+lt*.5,1.4,W*(c-.01))});let u=null;if(_(l,it(.05,.36,1.2,.02),N.siyah,-3.03,.9,0),t.pl){let W=yi(320,84,Ut=>{Ut.fillStyle="#EDEFF0",Ut.fillRect(0,0,320,84),Ut.strokeStyle="#22282C",Ut.lineWidth=7,Ut.strokeRect(4,4,312,76),Ut.fillStyle="#2F5C96",Ut.fillRect(8,8,26,68),Ut.fillStyle="#22282C",Ut.font="900 54px Arial,sans-serif",Ut.textAlign="center",Ut.textBaseline="middle",Ut.fillText(t.pl,176,45,268)});u=new Zn({map:W,roughness:.6});let lt=_(o,new kn(1.06,.28),u,-3.065,.9,0,0,-xn/2,0);lt.userData.dis=1}o.add(ne(l));let p=new pt;_(p,J(h,h,.42,26),N.lastik,0,0,0,xn/2),_(p,J(h*.6,h*.6,.44,22),e.acik,0,0,0,xn/2),_(p,J(h*.24,h*.28,.49,14),N.krom,0,0,0,xn/2);for(let W=0;W<6;W++)_(p,J(h*.09,h*.09,.46,8),N.siyah,Math.cos(W*1.047)*h*.43,Math.sin(W*1.047)*h*.43,0,xn/2);if(r.kp||t.kit==="zincir")for(let lt=0;lt<8;lt++)_(p,it(.06,.05,.46,.01),t.kit==="zincir"?N.krom:N.koyu,Math.cos(lt*2*xn/8)*h*1,Math.sin(lt*2*xn/8)*h*1,0,0,0,lt*2*xn/8+xn/2);let x=[];d.forEach(W=>Ta.forEach(lt=>x.push([W,f,lt*(c-.18)])));let g=ne(p).children.slice().map(W=>{let lt=new Di(W.geometry,W.material,x.length);return lt.receiveShadow=!0,lt.castShadow=!1,o.add(lt),lt}),m=new pt;m.position.set(-1.95,1.22,0),o.add(m);let M=new pt;_(M,J(.72,.8,.16,28),N.koyu,0,.06,0),_(M,it(.9,.22,1.3,.04),e.koyu,0,.22,0),Ta.forEach(W=>{_(M,ze(Ne([[-.38,.2],[.38,.2],[.14,1.36],[-.14,1.36]]),.13,.03),e.ana,0,0,W*.56),_(M,J(.13,.13,.2,16),N.krom,0,1.24,W*.6,xn/2)}),m.add(ne(M));let E=new pt;E.position.set(0,1.24,0),m.add(E);let S=new pt,C=2.55;_(S,it(3.5,.12,.62,.03),e.koyu,1.05,-.06,0),[-.3,.9,2.1].forEach(W=>_(S,ze(Ne([[-.42,0],[.42,0],[.42,.34],[.33,.36],[.2,.14],[-.2,.14],[-.33,.36],[-.42,.34]]),.12,.02),N.koyu,W,0,0,0,xn/2,0)),Ta.forEach(W=>{_(S,J(.15,.15,2.3,18),e.ana,1.35,.02,W*.42,0,0,-xn/2),_(S,J(.165,.165,.14,18),N.koyu,2.45,.02,W*.42,0,0,-xn/2),_(S,J(.12,.12,.02,16),N.siyah,2.53,.02,W*.42,0,0,-xn/2),_(S,J(.165,.165,.1,18),N.koyu,.24,.02,W*.42,0,0,-xn/2)});let A=ne(S);E.add(A);let y=new pt,T=.5;(i>2?[-.4,.4]:[0]).forEach(W=>{let lt=new pt;nc(lt,e,i>2?.32:.42,i>2?3.1:3.4),lt.position.set(1.15,i>2?T:T+.08,W),y.add(lt)});let F=ne(y);if(E.add(F),r.rd){let W=new pt;_(W,J(.05,.06,.5,10),N.koyu,1.5,2.42,.7),_(W,new sn(.3,18,8,0,7,0,1.1).rotateZ(-xn/2),N.beyaz,1.4,2.76,.7),o.add(ne(W))}let z=new pt;if(z.position.set(1.9,2.42,-.5),(t.sl||{}).mk){let W=new pt;_(o,J(.05,.08,.26,10),N.koyu,1.9,2.3,-.5),_(W,it(.46,.2,.2,.03),N.koyu),_(W,it(.2,.2,.16,.02),N.pirinc,-.05,-.02,.18),[-.05,.05].forEach(lt=>_(W,J(.026,.026,.6,10),N.celik,.5,.02,lt,0,0,-xn/2)),z.add(ne(W))}o.add(z);let X=new rn,I=new Gi,G=He(0,0,1),D=He(0,0,0),Y=He(1,1,1),O=1,L=new pt,$=new pt;(i>2?[-.42,.42]:[0]).forEach(W=>{let lt=new pt;nc(lt,e,.34,2.6),lt.rotation.y=xn/2,lt.position.set(W,0,2.29),$.add(lt)});let q=ne($);q.traverse(W=>{W.castShadow=W.receiveShadow=!1}),L.add(q);let ut={kok:a,kule:m,namlu:E,olcu:{L:6.1*s,yuk:3*s,en:(c+.06)*s,tepe:3.5*s,bic:r.db?3.5*s:0},bic:null,uz:C,kamyon:1,goz:He(1,1.95,0),fuzeDolu(W){O=W,L.parent||(F.visible=W>.04),F.position.x=-(1-W)*1.1,q.visible=W>.04,q.position.z=(1-W)*1.6},icF:L,icGor(W){o.children.forEach(lt=>{lt!==m&&(lt.visible=!W)}),m.children.forEach(lt=>{lt!==E&&(lt.visible=!W)}),E.children.forEach(lt=>{lt.visible=!W}),W||ut.fuzeDolu(O)},guncelle(W,lt){z.rotation.set(0,m.rotation.y,E.rotation.z,"YXZ"),I.setFromAxisAngle(G,-W/s/h),x.forEach(([Ut,ct,yt],Et)=>{X.compose(D.set(Ut,ct,yt),I,Y),g.forEach(Ct=>Ct.setMatrixAt(Et,X))}),g.forEach(Ut=>{Ut.instanceMatrix.needsUpdate=!0}),A.position.x=-lt*.4},ucu(W){return a.updateMatrixWorld(!0),E.localToWorld(W.set(C+.08,0,0))},mili(W){return a.updateMatrixWorld(!0),E.getWorldPosition(W)},mkUcu(W){return z.localToWorld(W.set(.8,0,0))},rkUcu(W){return E.localToWorld(W.set(1.6,T,0))},hvUcu(W){return o.localToWorld(W.set(-2.4,2,0))},at(){Gn(a),Gn(L),u&&(u.map.dispose(),u.dispose())}};return ut.guncelle(0,0),ut}var D0={};jh.forEach((n,t)=>{[["fz",.4,2.8],["kf",.13,.85],["hf",.18,1.5]].forEach(([e,i,r])=>{D0[e+t]=()=>{let s=new pt,a=new pt;return nc(a,Qh(t),i,r),a.rotation.y=xn/2,s.add(a),ne(s)}})});var zn=Math.PI,er=[-1,1],Aa=Wt(5204856,{roughness:.18,metalness:.45}),Po=1.5,Qb=new Mn({color:10726578,transparent:!0,opacity:.2,depthWrite:!1,side:ti}),tS=new Mn({color:9082011,transparent:!0,opacity:.5,depthWrite:!1,side:ti});function Xi(n,t=22){let e=[],i=[],r=[],s=t+1;n.forEach(([o,l,c,h,d=2.4])=>{for(let f=0;f<=t;f++){let u=f/t*zn*2,p=Math.cos(u),x=Math.sin(u);e.push(o,l+h*Math.sign(x)*Math.abs(x)**(2/d),c*Math.sign(p)*Math.abs(p)**(2/d)),i.push(0,0)}});for(let o=0;o<n.length-1;o++)for(let l=0;l<t;l++){let c=o*s+l,h=c+s;r.push(c,c+1,h,c+1,h+1,h)}[[0,1],[n.length-1,0]].forEach(([o,l])=>{let c=e.length/3;e.push(n[o][0],n[o][1],0),i.push(0,0);for(let h=0;h<t;h++)l?r.push(c,o*s+h+1,o*s+h):r.push(c,o*s+h,o*s+h+1)});let a=new An;return a.setAttribute("position",new ke(e,3)),a.setAttribute("uv",new ke(i,2)),a.setIndex(r),a.computeVertexNormals(),a}function i1(n,t,e,i,r,s,a){let o=new pt;o.position.set(t,e,i),a&&(o.rotation.x=zn/2),n.add(o);let l=new pt,c=new pt,h=new pt,d=a?.13:.26;_(l,J(a?.09:.17,a?.09:.2,a?.1:.2,14),N.celik);let f=(M,E,S)=>{for(let C=0;C<s;C++){let A=new pt;A.rotation.y=C*zn*2/s,_(A,it(r-.2,S,d,.01),E,r/2+.1,.02,0),M.add(A)}};f(l,N.koyu,.035),f(h,tS,.01);let u=ne(l),p=ne(h),x=new pt;_(x,J(a?.09:.17,a?.09:.2,a?.1:.2,14),N.celik);let g=ne(x),m=new ee(new Gr(r,40).rotateX(-zn/2),Qb);return m.position.y=.01,c.add(u,p),o.add(c,g,m),m.renderOrder=p.renderOrder=2,p.traverse(M=>{M.renderOrder=2}),{don:c,k:o,uc(M){u.visible=!M,p.visible=g.visible=m.visible=M}}}var eS={sa(n,t,e){return _(n,Xi([[3.35,1,.1,.1],[3.2,1,.3,.26],[2.75,1.03,.44,.42,3],[1.9,1.08,.5,.52,3.2],[.9,1.15,.55,.6,3.2],[-.4,1.2,.54,.56,3],[-1.3,1.3,.36,.38],[-2.4,1.24,.22,.25],[-3.7,1.2,.15,.18],[-3.95,1.2,.06,.1]]),t.ana),_(n,Xi([[2.75,1.42,.12,.06],[2.35,1.5,.33,.28],[1.75,1.6,.37,.36,3],[1.62,1.62,.3,.3]]),Aa),_(n,Xi([[1.68,1.72,.2,.2],[1.35,1.8,.38,.38,3],[.7,1.84,.4,.38,3],[.4,1.8,.3,.28]]),Aa),er.forEach(i=>{[[2.1,1.62,.5],[1.05,1.86,.5]].forEach(([r,s,a])=>_(n,it(.05,.44,.03,.01),t.koyu,r,s,i*.375)),_(n,it(2.3,.05,.05,.02),t.koyu,1.5,1.42,i*.47)}),_(n,it(.05,.05,.72,.02),t.koyu,1.68,1.92,0),er.forEach(i=>{_(n,Xi([[.75,1.72,.12,.14],[.6,1.72,.25,.26,3],[-.6,1.7,.25,.26,3],[-.85,1.7,.16,.18]]).translate(0,0,i*.56),t.acik),_(n,J(.17,.17,.05,16),N.siyah,.75,1.72,i*.56,0,0,zn/2),L0(n,e,-.95,1.72,i*.62)}),_(n,Xi([[.75,2,.1,.05],[.5,2.02,.26,.2],[-.5,2,.26,.18],[-1.4,1.75,.08,.06]]),t.koyu),_(n,J(.1,.16,.42,12),N.celik,.1,2.3,0),_(n,it(.72,.09,2.9,.04),t.koyu,.05,1.18,0),er.forEach(i=>{_(n,it(.76,.12,.06,.03),t.acik,.05,1.18,i*1.46),[.86,1.28].forEach(r=>_(n,it(.42,.14,.07,.02),N.koyu,.05,1.07,i*r))}),_(n,ze(Ne([[-3.2,1.25],[-3.95,1.12],[-4.35,2.45],[-4,2.5]]),.11,.03),t.ana),_(n,ze(Ne([[-3.96,2.24],[-4.29,2.24],[-4.35,2.45],[-4.01,2.5]]),.12,.03),t.acik),_(n,it(.5,.06,1.7,.03),t.koyu,-3.75,1.2,0),er.forEach(i=>{_(n,it(.1,.62,.1,.03),N.koyu,1,.48,i*.62,i*.32,0,.25),_(n,J(.24,.24,.17,20),N.lastik,.92,.24,i*.76,zn/2),_(n,J(.11,.11,.19,12),N.celik,.92,.24,i*.76,zn/2)}),_(n,it(.09,.95,.09,.02),N.koyu,-3.3,.62,0,0,0,-.2),_(n,J(.16,.16,.12,16),N.lastik,-3.4,.16,0,zn/2),_(n,J(.22,.22,.3,18),N.koyu,3.05,.95,0),_(n,J(.08,.08,.06,12),Aa,3.27,.97,.09,0,0,zn/2),{r:[[.1,2.52,0,3.3,4]],kr:[-4.12,2.3,.16,.68],L:7.4,en:1.5,bo:2.6,ust:2.7,top:[2.35,.5],fz:[[.86,.88],[1.28,.88]],fx:.05,mk:[.35,.72,.62],goz:He(-.7,1.5,0),pl:[-1.62,.98,0]}},na(n,t,e){return _(n,Xi([[4.05,1,.25,.2],[3.9,1.05,.6,.5,3],[3.4,1.18,.84,.78,4],[2.6,1.28,.92,.92,5],[-2.4,1.28,.92,.92,5],[-3.2,1.38,.9,.8,5],[-3.7,1.55,.84,.6,5]]),t.ana),_(n,Xi([[3.98,1.32,.5,.16,3],[3.72,1.52,.72,.3,4],[3.3,1.66,.8,.36,4],[3.05,1.7,.78,.32,4]]),Aa),_(n,it(.75,.05,.07,.02),t.koyu,3.55,1.88,0,0,0,-.42),er.forEach(i=>_(n,it(.07,.56,.05,.02),t.koyu,3.42,1.64,i*.82)),_(n,Xi([[3.3,2.1,.12,.1],[2.9,2.3,.4,.3,3],[2,2.28,.4,.28,3],[1.2,2.14,.24,.1]]),t.ana),_(n,Xi([[-1.4,2.18,.1,.08],[-2.1,2.5,.34,.5,3],[-2.9,2.75,.38,.78,3],[-3.7,2.7,.3,.72,3],[-3.95,2.7,.12,.5]]),t.ana),_(n,it(3.4,.12,.36,.05),t.koyu,.2,2.2,0),_(n,J(.1,.14,.32,12),N.celik,2.5,2.66,0),_(n,J(.1,.14,.34,12),N.celik,-3.05,3.62,0),er.forEach(i=>{_(n,Xi([[-2,2.3,.1,.12],[-2.15,2.3,.26,.27],[-3.2,2.3,.26,.27],[-3.5,2.3,.18,.18]]).translate(0,0,i*.72),t.acik),_(n,J(.18,.18,.05,16),N.siyah,-1.98,2.3,i*.72,0,0,zn/2),L0(n,e,-3.55,2.3,i*.74),_(n,Xi([[2.1,.72,.1,.16],[1.9,.72,.26,.3,4],[-2,.72,.26,.3,4],[-2.3,.72,.1,.16]]).translate(0,0,i*.98),t.koyu),[1.9,1,.1,-.8,-1.7].forEach(r=>{_(n,J(.2,.2,.05,20),t.koyu,r,1.55,i*.915,zn/2),_(n,J(.155,.155,.07,20),Aa,r,1.55,i*.915,zn/2)}),[[2,.3],[-2,.3]].forEach(([r,s])=>{_(n,it(.12,.4,.12,.03),N.koyu,r,.42,i*.86),_(n,J(s,s,.2,22),N.lastik,r,s,i*1.02,zn/2),_(n,J(s*.48,s*.48,.22,14),N.celik,r,s,i*1.02,zn/2)}),_(n,it(4.6,.05,.03,.01),t.acik,.2,1.12,i*.925)}),_(n,it(.06,.98,1.36,.05),t.koyu,-3.5,1.02,0,0,0,.62),[-.45,0,.45].forEach(i=>_(n,it(.06,.88,.05,.01),N.celik,-3.54,1.02,i,0,0,.62)),_(n,it(.05,.42,1.36,.05),N.koyu,-3.72,1.72,0),{r:[[2.5,2.84,0,2.95,3],[-3.05,3.82,0,2.95,3]],s:.8,L:8.2,en:1.35,bo:3.4,ust:3.95,top:[3.3,.42],fz:[[1.42,.78],[1.42,.44]],fx:.3,kol:1.2,mk:[1.5,1.3,1.08],goz:He(-.4,1.35,0),pl:[-3.86,1.3,0]}},ke(n,t,e){return _(n,Xi([[1.9,1,.1,.1],[1.65,1.02,.42,.36],[1.1,1.08,.62,.55],[.3,1.16,.68,.64],[-.5,1.22,.58,.56],[-1.1,1.36,.3,.3],[-1.7,1.46,.15,.16],[-3.4,1.56,.09,.1],[-3.55,1.56,.04,.05]]),t.ana),_(n,Xi([[1.86,1.16,.18,.12],[1.55,1.3,.46,.36],[1,1.46,.6,.46],[.35,1.52,.62,.44],[.12,1.5,.5,.34]]),Aa),_(n,it(1.7,.05,.06,.02),t.koyu,1,1.9,0,0,0,-.32),er.forEach(i=>{_(n,it(.07,.8,.05,.02),t.koyu,.62,1.52,i*.62),_(n,it(.18,.04,.04,.01),N.krom,.3,1.24,i*.68)}),_(n,Xi([[.55,1.96,.1,.06],[.3,2.02,.34,.2,3],[-.6,1.96,.32,.2,3],[-1,1.8,.12,.1]]),t.acik),_(n,J(.08,.12,.5,12),N.celik,0,2.36,0),er.forEach(i=>L0(n,e,-.72,2,i*.3)),_(n,J(.05,.07,.4,10),N.celik,0,2.78,0),_(n,new sn(.27,20,14),t.koyu,0,3.1,0),er.forEach(i=>_(n,J(.09,.09,.06,14),Aa,.25,3.12,i*.1,0,0,zn/2)),_(n,ze(Ne([[-3.1,1.6],[-3.45,1.55],[-3.8,2.3],[-3.55,2.32]]),.07,.02),t.acik),_(n,ze(Ne([[-3.2,1.52],[-3.5,1.54],[-3.62,1.05],[-3.45,1.02]]),.06,.02),t.acik),_(n,it(.34,.05,1.3,.02),t.koyu,-2.6,1.5,0),er.forEach(i=>{_(n,it(.36,.34,.04,.02),t.acik,-2.6,1.55,i*.66),_(n,J(.05,.05,2.7,10),N.koyu,.25,.06,i*.78,0,0,zn/2),_(n,J(.05,.05,.32,10),N.koyu,1.68,.16,i*.78,0,0,-.75),[.95,-.35].forEach(r=>_(n,J(.045,.045,.66,8),N.koyu,r,.34,i*.62,-i*.55))}),{r:[[0,2.62,0,2.6,4]],kr:[-3.62,1.66,.12,.46],L:5.6,en:1.15,bo:2.5,ust:3.35,top:[1.15,.36],fz:[[1.12,.86],[1.12,.56]],fx:.1,kol:.95,mk:[.55,.62,.66],goz:He(-.35,1.25,0),pl:[-1.45,1.05,0]}}};function L0(n,t,e,i,r){let s=t.mo||0;_(n,J(.13+s*.03,.16+s*.03,.3+s*.12,16),N.koyu,e,i,r,0,0,zn/2-.15),_(n,J(.1+s*.03,.1+s*.03,.31+s*.12,14),N.siyah,e-.01,i,r,0,0,zn/2-.15),s&&_(n,J(.17+s*.03,.17+s*.03,.07,16),s>1?N.pirinc:N.krom,e+.02,i,r,0,0,zn/2-.15)}function r1(n,t){let e=Qh(t.hr||0),i=t.hm||{},r=new pt,s=new pt,a=new pt,o=new pt;s.rotation.y=zn/2,r.add(s),s.add(a),a.position.y=0;let l=eS[t.ar](o,e,i),c=l.s||1,h=i.fz||0,d=i.mk||0;l.kol&&_(o,it(.34,.08,l.fz[0][0]*2+.2,.03),e.koyu,l.fx,l.fz[0][1]+.24,0),er.forEach(W=>{l.kol&&(_(o,it(.5,.1,.08,.02),N.koyu,l.fx,l.fz[0][1]+.18,W*l.fz[0][0]),h>1&&_(o,it(.12,.4,.06,.02),N.koyu,l.fx,l.fz[1][1]+.15,W*l.fz[1][0]))});let[f,u,p]=l.mk;d&&er.forEach(W=>{_(o,it(.5,.2,.18,.03),N.koyu,f,u,W*(p+.06)),_(o,it(.2,.18,.14,.02),N.pirinc,f-.1,u-.16,W*(p+.06)),(d>1?[-.05,.05]:[0]).forEach(lt=>_(o,J(.028,.028,.75,10),N.celik,f+.55,u+.02,W*(p+.06)+lt,0,0,-zn/2)),d>1&&_(o,J(.09,.09,.08,14),N.celik,f+.86,u+.02,W*(p+.06),0,0,-zn/2)}),a.add(ne(o)),s.scale.setScalar(c);let x=null;if(t.pl){let W=yi(320,84,lt=>{lt.fillStyle="#EDEFF0",lt.fillRect(0,0,320,84),lt.strokeStyle="#22282C",lt.lineWidth=7,lt.strokeRect(4,4,312,76),lt.fillStyle="#22282C",lt.font="900 56px Arial,sans-serif",lt.textAlign="center",lt.textBaseline="middle",lt.fillText(t.pl,160,45,296)});x=new Zn({map:W,roughness:.6}),_(a,new kn(.84,.22),x,l.pl[0],l.pl[1],l.pl[2],0,-zn/2,0)}let g=new pt,m=h>1?l.fz:[l.fz[0]],M=l.kol?.13:.15;er.forEach(W=>m.forEach(([lt,Ut])=>{let ct=new pt;nc(ct,e,M,h?1.5:1.15),ct.position.set(l.fx+.1,Ut,W*lt),g.add(ct)}));let E=ne(g);a.add(E);let S=l.r.map((W,lt)=>i1(a,W[0],W[1],W[2],W[3],W[4]+(i.mo>1&&l.r.length<2?1:0)));l.kr&&S.push(i1(a,l.kr[0],l.kr[1],l.kr[2],l.kr[3],4,1));let C=new pt,A=new pt,y=He(l.top[0],l.top[1],0),T=new pt,F=new pt,z=1.15;_(T,J(.2,.24,.2,18),N.koyu,0,.12,0),_(T,new sn(.19,16,12),e.koyu,0,0,0),C.add(ne(T)),_(F,it(.5,.16,.18,.04),N.koyu,.1,0,0),_(F,J(.05,.06,.95,12),N.celik,.66,0,0,0,0,-zn/2),_(F,J(.085,.085,.16,12),N.koyu,1.08,0,0,0,0,-zn/2);let X=ne(F);A.add(X),C.add(A),s.add(C);let I=1,G=!1,D=0,Y=!1,O=0,L=0,$=Po,q=He(0,0,0),ut={kok:r,kule:C,namlu:A,heli:t.ar,havada:Po,olcu:{L:l.L*c,yuk:(Po+l.bo*.8)*c,en:l.en*c,tepe:(Po+l.ust)*c,dis:l.r[0][3]*c,prj:(Po+.7)*c,bic:0},bic:null,uz:z,goz:l.goz,ucus(W,lt,Ut,ct){Y=!0,L+=(W-L)*.08,O+=(lt-O)*.08,$+=((Ut?.02:Po+Math.sin(ct*1.1)*.05)-$)*.05},fuzeDolu(W){I=W,E.visible=W>.04&&!G,E.position.x=-(1-W)*.5},icGor(W){G=!!W,a.visible=C.visible=!W,W||ut.fuzeDolu(I)},guncelle(W,lt,Ut=0){let ct=Math.min(.05,Math.max(0,Ut-D));D=Ut,a.rotation.set(O,0,L),a.position.y=Y?$:0,S.forEach((yt,Et)=>{yt.uc(Y),yt.don.rotation.y+=ct*(Y?2:.7)*(Et%2?-1:1)}),C.position.copy(q.copy(y).applyEuler(a.rotation)).add(a.position),X.position.x=-lt*.3,Y=!1},ucu(W){return r.updateMatrixWorld(!0),A.localToWorld(W.set(z,0,0))},mili(W){return r.updateMatrixWorld(!0),A.getWorldPosition(W)},mkUcu(W){return ut.mkY=-(ut.mkY||1),a.localToWorld(W.set(f+.95,u,ut.mkY*(p+.06)))},rkUcu(W,lt=0){return a.localToWorld(W.set(l.fx+.9,l.fz[0][1],(lt%2?1:-1)*l.fz[0][0]))},hvUcu(W){return a.localToWorld(W.set(0,.4,0))},at(){Gn(r),x&&(x.map.dispose(),x.dispose())}};return ut.guncelle(0,0,0),ut}var nS=Wt(3817800,{roughness:.5,metalness:.25}),iS=Wt(5860165,{roughness:.6}),N0=Wt(12083502,{roughness:.6}),s1=Wt(2372412,{roughness:.2,metalness:.3}),z0=Wt(7977412,{roughness:.35,emissive:2909813,emissiveIntensity:.6}),rS=new Li({color:2764595});function sS(n,t){let e=new pt,i=new pt,r=[],s=n==="bd"?6:4,a=n==="bd"?.86:.7,o=n==="bd"?iS:nS,l=null;_(i,it(n==="bd"?.62:.42,.2,n==="bd"?.74:.78,.08),o),_(i,it(.26,.1,.46,.04),N.celik,0,.13,.04),_(i,it(.3,.13,.16,.05),s1,0,.02,-.4),_(i,it(.05,.05,.1,.01),N.stop,0,.06,.42),_(i,J(.012,.012,.3,6),N.siyah,.09,.28,.2);for(let c=0;c<s;c++){let h=(c+.5)*Math.PI*2/s,d=Math.sin(h)*a,f=Math.cos(h)*a;_(i,it(.07,.06,a,.02),c%2?N.siyah:o,d/2,.03,f/2,0,h,0),_(i,J(.055,.075,.16,12),N.celik,d,.08,f),_(i,J(.078,.078,.03,12),c%2?N0:N.koyu,d,.02,f);let u=new pt;_(u,new Gr(.33,22),N.pervane,0,0,0,-Math.PI/2),_(u,it(.6,.012,.05,.005),rS),_(u,J(.03,.03,.05,8),N.krom),u.position.set(d,.19,f),u.userData.y=c%2?1:-1,e.add(u),r.push(u)}if([-1,1].forEach(c=>{_(i,J(.018,.018,.26,6),N.siyah,c*.2,-.2,-.16,0,0,c*.3),_(i,J(.018,.018,.26,6),N.siyah,c*.2,-.2,.18,0,0,c*.3),_(i,J(.02,.02,.62,6),N.siyah,c*.24,-.33,.01,Math.PI/2)}),n==="bd")_(i,it(.24,.1,.3,.03),N.koyu,0,-.14,0),l=U0(),l.position.set(0,-.36,0),l.scale.setScalar(.8),e.add(l);else if(_(i,J(.035,.035,.5,10),N.celik,.12,-.13,-.28,Math.PI/2),_(i,it(.14,.12,.26,.03),N.koyu,.12,-.12,-.02),_(i,new sn(.085,14,10),s1,-.11,-.13,-.3),t){_(i,it(.18,.13,.34,.04),N.beyaz,0,.24,-.1),_(i,J(.045,.06,.24,14),N.koyu,0,.24,-.36,-Math.PI/2),_(i,J(.034,.034,.03,12),z0,0,.24,-.49,Math.PI/2);for(let c=0;c<t;c++)_(i,J(.075,.075,.03,14),z0,0,.24,-.28-c*.06,Math.PI/2);t>=2&&[-1,1].forEach(c=>_(i,it(.03,.16,.2,.01),N.celik,c*.12,.27,0)),t>=3&&[-1,1].forEach(c=>_(i,it(.26,.02,.18,.01),z0,c*.3,.1,.2,0,0,c*.25))}return e.add(ne(i)),e.traverse(c=>{c.isMesh&&c.material!==N.pervane&&(c.castShadow=!0)}),{g:e,perv:r,bomba:l}}function U0(){let n=new pt;return _(n,new sn(.2,16,12).scale(1,1.25,1),N.koyu),_(n,J(.205,.205,.05,16),N0,0,.02,0),_(n,J(.05,.12,.16,10),N.celik,0,.27,0),[0,1].forEach(t=>_(n,it(t?.02:.3,.14,t?.3:.02,.005),N0,0,.33,0)),ne(n)}var Zr=Math.sin,a1=(n,t)=>Math.max(-t,Math.min(t,n));function o1(n){let t={},e=new Mn({color:10146780,transparent:!0,opacity:0,depthWrite:!1}),i=new ee(new Cn(.045,.075,1,10,1,!0).rotateX(Math.PI/2).translate(0,0,-.5),e),r=new ee(i.geometry,new Mn({color:15004917,transparent:!0,opacity:0,depthWrite:!1}));i.visible=!1,r.scale.set(.4,.4,1),i.add(r),n.add(i);let s=He(0,0,0),a=He(0,0,0);function o(p,x){[["sl",p>=0,p],["bd",!!x,0]].forEach(([g,m,M])=>{let E=t[g];if(E&&(!m||E.lz!==M)&&(E.g.parent&&E.g.parent.remove(E.g),E.g.traverse(S=>{S.isMesh&&S.geometry.dispose()}),delete t[g]),m&&!t[g]){let S=sS(g,Math.max(0,M));t[g]=Object.assign(S,{t:g,lz:M,p:He(0,0,0),v:He(0,0,0),a:He(0,0,0),y:0,rx:0,rz:0,faz:g==="sl"?0:2.4}),S.bomba&&(S.bomba.visible=!0),n.add(S.g)}})}let l=p=>{Object.values(t).forEach(x=>{x.g.parent!==p&&p.add(x.g)})};function c(p,x,g){p.perv.forEach(m=>{m.rotation.y+=m.userData.y*x*13})}function h(p,x,g){l(p.kok),i.visible=!1;let m=p.olcu;Object.values(t).forEach(M=>{let E=M.t==="sl"?-1:1;M.g.position.set(E*((m.dis||m.en)+.75),m.tepe*(m.dis?.45:.8)+.5+Zr(x*1.3+M.faz)*.12,M.t==="sl"?-.6:.9),M.g.rotation.set(Zr(x*.9+M.faz)*.05,E*.12+Zr(x*.5)*.1,Zr(x*1.1+M.faz)*.05),M.g.scale.setScalar(1.05),c(M,g||.016)})}function d(p,x,g,m){p.p.set(x,g,m),p.v.set(0,0,0)}function f(p,x,g,m,M,E,S){l(n);let C=E+p.faz*3;s.set(x.x+Zr(C*1.1)*.22+Zr(C*2.3)*.08+(S||0)*.25,x.y+Zr(C*1.7)*.14,x.z+Zr(C*.9+1)*.2).sub(p.p);let A=s.length(),y=Math.min(A*2.6,m);s.multiplyScalar(A>.001?y/A:0).sub(p.v).multiplyScalar(3.4);let T=s.length();T>16&&s.multiplyScalar(16/T),p.a.lerp(s,1-Math.exp(-M*9)),p.v.addScaledVector(p.a,M),p.p.addScaledVector(p.v,M);let z=Math.atan2(-(g.x-p.p.x),-(g.z-p.p.z))-p.y;z=Math.atan2(Zr(z),Math.cos(z));let X=z*(1-Math.exp(-M*4));p.y+=X;let I=Zr(p.y),G=Math.cos(p.y),D=-(p.a.x*I+p.a.z*G),Y=-(p.v.x*I+p.v.z*G),O=p.a.x*G-p.a.z*I,L=p.v.x*G-p.v.z*I;return p.rx+=(a1(-D*.034-Y*.026,.62)-p.rx)*(1-Math.exp(-M*7)),p.rz+=(a1(-O*.034-L*.026-(S||0)*.08,.6)-p.rz)*(1-Math.exp(-M*7)),p.g.position.copy(p.p),p.g.rotation.set(0,0,0),p.g.rotation.order="YXZ",p.g.rotation.set(p.rx,p.y,p.rz),p.g.scale.setScalar(1.15),c(p,M),A}function u(p,x,g,m,M){if(i.visible=M>.01,!i.visible)return;a.set(0,.27,-.55).applyEuler(p.g.rotation).add(p.p),i.position.copy(a),i.lookAt(a.x*2-x,a.y*2-g,a.z*2-m);let E=Math.hypot(x-a.x,g-a.y,m-a.z),S=.8+(p.lz||1)*.3;i.scale.set(S,S,E),e.opacity=.5*M,r.material.opacity=.6*M}return{L:t,kur:o,bag:l,evde:h,birak:d,uc:f,lazer:u,lazerKapa:()=>{i.visible=!1},namlu:(p,x)=>x.set(.12,-.13,-.6).applyEuler(p.g.rotation).add(p.p)}}var l1=[Wt(7241612,{roughness:.55,metalness:.25}),Wt(9071429,{roughness:.75}),Wt(6190432,{roughness:.6,metalness:.15})],c1=Wt(14727514,{roughness:.35,emissive:7031314,emissiveIntensity:.5}),Do={};function aS(n,t){let e=n+"|"+t;if(Do[e])return Do[e];let i=l1[n%3],r=new pt,s=new pt,a=new pt;return[-1,1].forEach(o=>{_(r,it(.36,.5,1.7,.16),N.lastik,o*.62,.27,0),[-.55,0,.55].forEach(l=>{_(r,J(.19,.19,.4,14),i,o*.62,.27,l,0,0,Math.PI/2),_(r,J(.07,.07,.42,10),N.celik,o*.62,.27,l,0,0,Math.PI/2)})}),_(r,it(.95,.3,1.3,.06),N.koyu,0,.45,0),_(r,J(.2,.26,.3,14),N.celik,0,.7,0),_(s,it(1.35,1.25,.85,.1),i,0,1.45,-.55),_(s,it(1.42,.12,.92,.03),N.koyu,0,2.02,-.55),_(s,it(1.42,.12,.92,.03),N.koyu,0,.92,-.55),[-1,1].forEach(o=>{_(s,J(.2,.2,.2,14),N.celik,o*.78,1.78,-.55,0,0,Math.PI/2),_(s,J(.05,.05,.6,8),N.koyu,o*.42,1.75,-1.05)}),_(s,J(.13,.16,.18,12),N.celik,0,2.15,-.55),_(s,it(.86,.6,.66,.1),i,0,2.52,-.52),_(s,it(.7,.24,.06,.03),N.siyah,0,2.58,-.18),[-1,1].forEach(o=>{_(s,J(.085,.085,.05,16),c1,o*.18,2.58,-.14,Math.PI/2),_(s,it(.08,.26,.26,.03),N.koyu,o*.47,2.52,-.52)}),_(s,J(.018,.018,.42,6),N.siyah,.26,3,-.6),_(s,new sn(.06,10,8),N.kirmizi,.26,3.22,-.6),_(s,it(.36,.05,.04,.01),N.celik,0,2.33,-.18),_(s,it(.2,.86,.24,.05),i,-.86,1.38,-.5),_(s,ze(Ne([[-.16,.1],[.16,.1],[.2,-.22],[.08,-.12],[-.08,-.12],[-.2,-.22]]),.14,.02),N.celik,-.86,.86,-.5),t?(_(a,it(.26,.26,.5,.06),i,0,0,0),_(a,J(.17,.2,.9,16),N.celik,0,0,.6,Math.PI/2),_(a,J(.22,.22,.12,16),N.koyu,0,0,1,Math.PI/2),_(a,J(.15,.15,.13,14),N.siyah,0,0,1,Math.PI/2),_(a,new sn(.24,14,10),N.pirinc,0,.26,.05)):(_(a,it(.2,.2,.86,.05),i,0,0,.3),_(a,J(.1,.1,.24,12),N.celik,0,0,.78)),Do[e]={alt:ne(r),ust:ne(s),kol:ne(a)}}function oS(n,t){let e="T"+n+"|"+t;if(Do[e])return Do[e];let i=l1[n%3],r=new pt,s=new pt,a=new pt;return[-1,1].forEach(o=>{_(r,it(.42,.62,2.5,.24),N.lastik,o*.86,.34,-.5),[-1.4,-.95,-.5,-.05,.4].forEach(l=>{_(r,J(.2,.2,.46,14),i,o*.86,.3,l,0,0,Math.PI/2),_(r,J(.07,.07,.48,10),N.celik,o*.86,.3,l,0,0,Math.PI/2)}),_(r,it(.5,.07,2.5,.02),N.koyu,o*.86,.7,-.5)}),_(r,ze(Ne([[.75,.3],[.62,.62],[.1,.92],[-1.7,.92],[-1.75,.35]]),1.35,.04),i,0,0,0,0,-Math.PI/2,0),_(r,J(.52,.6,.14,22),N.koyu,0,.96,-.6),_(s,it(1.5,.78,1.35,.14),i,0,1.4,-.7),_(s,it(1.56,.1,1.41,.03),N.koyu,0,1.06,-.7),_(s,J(.36,.4,.14,20),N.koyu,-.2,1.84,-.8),_(s,it(.62,.34,.5,.08),i,-.2,2.06,-.75),_(s,it(.52,.18,.05,.03),N.siyah,-.2,2.08,-.49),[-1,1].forEach(o=>_(s,J(.07,.07,.05,16),c1,-.2+o*.14,2.08,-.46,Math.PI/2)),_(s,J(.018,.018,.75,6),N.siyah,.5,2.15,-1.1),_(s,new sn(.06,10,8),N.kirmizi,.5,2.55,-1.1),_(s,it(1.1,.42,.3,.05),N.koyu,0,1.42,-1.5),_(a,it(.3,.32,.6,.06),N.koyu,0,0,0),_(a,J(.1,.12,t?1.25:.8,16),N.celik,0,0,t?.8:.55,Math.PI/2),_(a,J(.15,.15,.2,16),N.koyu,0,0,t?1.35:.9,Math.PI/2),Do[e]={alt:ne(r),ust:ne(s),kol:ne(a)}}function ic(n,t,e){let i=e?oS(n,t):aS(n,t),r=new pt,s=i.alt.clone(),a=i.ust.clone(),o=i.kol.clone();return o.position.set(.9,1.76,-.55),a.add(o),r.add(s,a),{g:r,alt:s,ust:a,kol:o}}function rc(){let n=new ee(new ur(.95,1.25,36).rotateX(-Math.PI/2),new Mn({color:13066795,transparent:!0,opacity:0,depthWrite:!1}));return n.visible=!1,n.renderOrder=1,n}var qr=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function u1(n,t,e){let i=new Hr,r=new Yn(42,1,.3,200);i.environment=e,i.environmentIntensity=.42;let s=new Xs(16777215,8091498,1.35),a=new Ys(16773852,2.1);a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),a.shadow.normalBias=.05,i.add(s,a,a.target);let o=yi(64,64,A=>{let y=A.createRadialGradient(32,32,2,32,32,31);y.addColorStop(0,"rgba(255,255,255,.95)"),y.addColorStop(.5,"rgba(255,255,255,.5)"),y.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=y,A.fillRect(0,0,64,64)}),l=[];for(let A=0;A<40;A++){let y=new pa(new Bs({map:o,transparent:!0,opacity:0,depthWrite:!1}));y.visible=!1,i.add(y),l.push({m:y,t:9})}let c=0,h=(A,y,T,F,z,X=0,I=.5,G=0)=>{let D=l[c++%40];Object.assign(D,{t:0,r:F,vx:X,vy:I,vz:G}),D.m.material.color.set(z),D.m.position.set(A,y,T),D.m.visible=!0},d=null,f=Wt(16777215,{roughness:1,vertexColors:!0}),u=Wt(8017974,{roughness:.95}),p=Wt(13213802,{roughness:.9}),x=Wt(8225414,{roughness:1,flatShading:!0});function g(A,y,T,F){_(A,J(.14,.2,1,8),u,y,.5,T),[0,1,2].forEach(z=>_(A,new wn(1.5-z*.38,1.6,9),F?m[1]:m[0],y,1.5+z*.95,T))}let m=[Wt(5204803,{roughness:1,flatShading:!0}),Wt(12175564,{roughness:1,flatShading:!0})];function M(A,y,T,F){C();let z=A==="kp"||A==="t1",X=A==="t2",I=n.rng(y*31+A.charCodeAt(0)*7),G=new pt,D=T.olcu;i.add(G);let Y=z?12898520:X?14529416:11122877;i.background=new ie(Y),i.fog=new Os(Y,26,95);let O=A==="kp"?yt=>1.25*Math.exp(-((yt+15)**2)/14):()=>0,L=new kn(130,150,40,150).rotateX(-Math.PI/2).translate(0,0,-45),$=L.attributes.position,q=new Float32Array($.count*3),ut=new ie(z?13030106:X?12947292:7635021),W=new ie(z?11715020:X?11763021:6648127),lt=new ie;for(let yt=0;yt<$.count;yt++){let Et=$.getX(yt),Ct=$.getZ(yt);$.setY(yt,O(Ct)+qr(12,45,Math.abs(Et))*5),lt.copy(ut).lerp(W,.5+.5*Math.sin(Et*.31+Ct*.17)*Math.sin(Et*.07-Ct*.23)),q.set([lt.r,lt.g,lt.b],yt*3)}L.setAttribute("color",new Hn(q,3)),L.computeVertexNormals();let Ut=new ee(L,f);Ut.receiveShadow=!0,G.add(Ut);let ct=new pt;for(let yt=0;yt<26;yt++){let Et=(yt%2?1:-1)*(9+I()*16),Ct=12-yt*4+I()*3;if(X||I()<.25){let Mt=_(ct,new cr(.6+I()*.9,0),x,Et,.3,Ct,I()*3,I()*3,0);Mt.scale.y=.7}else g(ct,Et,Ct,z)}if(G.add(ne(ct)),d={tur:A,as:y,T,q:G,t:0,yol:0,v:0,ses:F,tepe:O,sure:5.8,es:T.kok.parent,is:0,kar:z,n:0,x:0},i.add(T.kok),T.kule.rotation.y=0,T.namlu.rotation.z=.1,A==="db"){d.kut=[];for(let yt=0;yt<2+y;yt++){let Et=new pt,Ct=.36+I()*.12,Mt=4.6+I()*1.6;_(Et,J(Ct,Ct,Mt,14),u,0,0,0,0,0,Math.PI/2),[-1,1].forEach(Zt=>_(Et,J(Ct*.9,Ct*.9,.03,14),p,Zt*Mt/2,0,0,0,0,Math.PI/2));let bt=ne(Et);bt.position.set((I()-.5)*.8,Ct,-D.L/2-6-yt*2.4),G.add(bt),d.kut.push({m:bt,r:Ct})}}if(A==="zh"){let yt=ic(1,1);yt.g.position.set(-3.5,0,-15),yt.g.rotation.y=-.2,G.add(yt.g),d.rb=yt,d.top=[]}if(A==="pj"){d.hd=[-.42,0,.42].map((Et,Ct)=>{let Mt=new pt;_(Mt,J(.9,.9,.12,24),N.beyaz,0,1.7,0,Math.PI/2),_(Mt,J(.6,.6,.13,24),N.kirmizi,0,1.7,.01,Math.PI/2),_(Mt,J(.27,.27,.14,20),N.beyaz,0,1.7,.02,Math.PI/2),_(Mt,Me(.14,1.6,.1),u,0,.8,-.05);let bt=ne(Mt),Zt=15+Ct*1.5;return bt.position.set(-Math.sin(Et)*Zt,-3,-Math.cos(Et)*Zt),G.add(bt),{m:bt,a:Et,g:0}});let yt=new Cn(.12,1.5+y*.35,15,24,1,!0).translate(0,-7.5,0).rotateX(Math.PI/2);d.isin=new ee(yt,new Mn({color:16774095,transparent:!0,opacity:.2,depthWrite:!1,side:ti})),d.isin.position.set(T.olcu.L*.1,0,0),G.add(d.isin)}A==="rd"&&(d.hd=[[-5,-9],[4.5,-12],[-1,-16]].slice(0,y).map(([yt,Et])=>{let Ct=_(G,new cr(1.7,0),x,yt,.8,Et);Ct.scale.set(1.2,.8,.8),Ct.castShadow=!0;let Mt=ic(yt>0?2:0,0);Mt.g.position.set(yt,0,Et-1.6),G.add(Mt.g);let bt=_(G,new wn(.34,.7,4).rotateX(Math.PI),Wt(14263083),yt,5,Et-1.6);return bt.scale.setScalar(.001),{o:bt,u:Math.hypot(yt,Et),g:0}}),d.hlk=new ee(new ur(.94,1,64).rotateX(-Math.PI/2),new Mn({color:5148579,transparent:!0,opacity:.55,depthWrite:!1})),d.hlk.position.y=.08,G.add(d.hlk),d.sure=5.4),A[0]==="t"&&(d.yol=-11,d.sure=6.6),A==="mt"&&(d.sure=5.2)}function E(A){if(!d)return!0;let y=d,T=y.T,F=T.olcu;y.t+=A;let z=y.t,X=y.tur[0]==="t",I=y.tur==="db"?2.7:y.tur==="kp"?3.9:y.tur==="mt"?1.2+qr(.6,3,z)*(6+y.as*1.6):X?Math.min(6,Math.max(0,-y.yol)*1.6):0;y.v+=(I-y.v)*(1-Math.exp(-A*3)),y.yol+=y.v*A;let G=-y.yol,D=F.L*.4,Y=y.tepe(G-D),O=y.tepe(G+D);if(T.kok.position.set(0,Math.max((Y+O)/2,y.tepe(G)-.05),G),T.kok.rotation.set(Math.atan2(Y-O,2*D),0,0),(y.is-=A)<0&&y.v>.6){y.is=.09;let L=y.kar?15134193:11115650;[-1,1].forEach($=>h($*F.en*.82,.3+O,G+F.L*.5,.35+y.v*.05,L,$*.4,.5+y.v*.08,1)),y.tur==="mt"&&[-1,1].forEach($=>h($*F.en*.6,F.yuk*.78,G+F.L*.52,.3,8750986,0,1.2,1.2))}if(y.tur==="db"){let $=G-F.bic-.1;y.kut.forEach(q=>{let ut=q.m,W=$-q.r;ut.position.z>W&&(ut.rotation.x-=(ut.position.z-W)/q.r,q.deg||(q.deg=1,y.ses("tik"),h(ut.position.x,.4,ut.position.z,.8,11115650)),ut.position.z=W),q.deg&&($=ut.position.z-q.r)})}if(y.tur==="zh"){if(y.rb.kol.rotation.x=-(.2+.8*Math.max(0,Math.sin((z-.2)*3.3))),y.n<3&&z>.9+y.n*1.25){let L=_(y.q,new sn(.42,16,12),Wt(10127978),-3.2,2.6,-14.4);L.castShadow=!0;let $=(y.n-1)*.5,q=F.yuk*.55,ut=G-F.L*.5,W=.95;y.top.push({m:L,vx:($+3.2)/W,vy:(q-2.6)/W+4.9*W,vz:(ut+14.4)/W,S:W}),y.n++,y.ses("havan")}y.top.forEach(L=>{L.vy-=9.8*A,L.m.position.x+=L.vx*A,L.m.position.y+=L.vy*A,L.m.position.z+=L.vz*A,(L.S-=A)<=0&&!L.s&&(L.s=1,L.vz*=-.42,L.vx=-L.vx*.6-1.5,L.vy=4.5,y.ses("celik"),h(L.m.position.x,L.m.position.y,L.m.position.z,.5,12104872)),L.m.position.y<.42&&L.s&&(L.m.position.y=.42,L.vy=Math.abs(L.vy)*.45,L.vx*=.8,L.vz*=.8)})}if(y.tur==="pj"){let L=-.62+qr(.4,4.6,z)*1.24;T.kule.rotation.y=L,y.isin.position.set(0,F.yuk+.35,-.6),y.isin.rotation.set(-.1,L,0),y.hd.forEach($=>{L>$.a-.1&&!$.s&&($.s=1,y.ses("tam")),$.g+=(($.s?1:0)-$.g)*(1-Math.exp(-A*4)),$.m.position.y=-3+3*$.g,$.m.rotation.y=$.a})}if(y.tur==="rd"){let L=qr(.4,3.8,z)*21;y.hlk.scale.set(L+.01,1,L+.01),y.hlk.material.opacity=.55*(1-qr(15,21,L)),y.hd.forEach($=>{L>$.u&&!$.s&&($.s=1,y.ses("tam")),$.g+=(($.s?1:0)-$.g)*(1-Math.exp(-A*5)),$.o.scale.setScalar(Math.max(.001,$.g)),$.o.position.y=3.6+Math.sin(z*2)*.12,$.o.rotation.y=z})}if(X){if(T.kule.rotation.y=Math.sin(qr(2,5.4,z)*Math.PI*2)*.5,T.namlu.rotation.z=.08+qr(2.2,4.2,z)*.3-qr(4.6,5.6,z)*.2,z>4.3&&!y.ates){y.ates=1,y.gr=.32;let L=T.ucu(He(0,0,0));for(let $=0;$<5;$++)h(L.x,L.y,L.z-$*.3,.45+$*.1,12171700,0,.5,-2-$);y.ses("top")}y.gr=(y.gr||0)*Math.exp(-A*9)}return T.guncelle(y.yol,y.gr||0,z),l.forEach(L=>{if(!L.m.visible)return;if(L.t+=A,L.t>1.5){L.m.visible=!1;return}L.m.position.x+=L.vx*A,L.m.position.y+=L.vy*A,L.m.position.z+=L.vz*A;let $=L.t/1.5;L.m.scale.setScalar(L.r*(1.6+$*3.4)),L.m.material.opacity=.6*Math.min(1,L.t*5)*(1-$)}),z>y.sure}function S(A,y){if(!d)return;let T=d,F=T.T.olcu,z=-T.yol,X=A<y?1.55:1,G=(6.5+F.L*.95)*X;r.aspect=A/y,r.updateProjectionMatrix();let D=-.72,Y=F.yuk*1.05+1.2,O=z,L=z-1.2,$=F.yuk*.5;T.tur==="pj"||T.tur==="rd"?(D=Math.PI-.5,Y=F.yuk*1.9+1.5,L=z-6,$=1):T.tur==="zh"?(D=-1.35,Y=F.yuk+1.4,L=z-1.6,G*=1.12):T.tur==="mt"?(D=2.45-qr(0,5,T.t)*.75,L=z+.6,$=F.yuk*.6):T.tur[0]==="t"?(D=-.9+qr(1,6.4,T.t)*1.7,O=L=Math.min(z,3)*.6,Y=F.yuk*.9+1,$=F.yuk*.62):D=-.82+T.t*.03,r.position.set(Math.sin(D)*G,Y,O-Math.cos(D)*G),r.lookAt(0,$,L),a.target.position.set(0,0,z-3),a.position.set(-9,17,z-12),t.render(i,r)}function C(){if(!d)return;let A=d;d=null,l.forEach(y=>{y.m.visible=!1}),i.remove(A.T.kok),A.T.kok.position.set(0,0,0),A.T.kok.rotation.set(0,0,0),A.es&&A.es.add(A.T.kok),Gn(A.q)}return{basla:M,adim:E,ciz:S,bitir:C}}var F0=(n,t)=>t.ar?r1(n,t):t.fk?n1(n,t):t1(n,t),Er=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)};function pi(n){return ko(n.map(([t,e])=>{t=t.index?t.toNonIndexed():t,t.deleteAttribute("uv"),t.clearGroups();let i=new ie(e),r=t.attributes.position.count,s=new Float32Array(r*3);for(let a=0;a<r;a++)s[a*3]=i.r,s[a*3+1]=i.g,s[a*3+2]=i.b;return t.setAttribute("color",new Hn(s,3)),t}))}var lS=[{gok:["#4a5663","#76838e","#b3b8b2"],sis:10463400,yer:["#66733f","#556336","#77804c"],yol:"#80704f",dag:["#5f6d72","#6d7b80"],gunes:[16774108,1.7],goge:[14016230,7039568,1.25],bitki:"cam"},{gok:["#6d443f","#b9704f","#eabf8a"],sis:14264186,yer:["#b06f45","#9c5e3a","#bf8052"],yol:"#a87048",dag:["#96553e","#a8654a"],gunes:[16769205,1.9],goge:[16178368,8014389,1.15],bitki:"kanyon"},{gok:["#54697f","#8ea4b5","#d0dae0"],sis:12766934,yer:["#b4c1ca","#a7b5c0","#bfcad2"],yol:"#97a6b1",dag:["#8fa3b3","#a3b5c3"],gunes:[16774888,1.35],goge:[14543090,9148578,1.15],bitki:"kar"},{gok:["#2f2529","#653b35","#ad6147"],sis:8211778,yer:["#4a3f42","#3c3336","#574a4c"],yol:"#615050",dag:["#46302f","#523836"],gunes:[16763296,1.9],goge:[14264470,3811884,1.35],bitki:"volkan"},{gok:["#172136","#2d405c","#556b86"],sis:4215918,yer:["#3d4c48","#32403d","#465651"],yol:"#535d5b",dag:["#293a54","#33465f"],gunes:[12834546,1.5],goge:[10335960,2832954,1.4],bitki:"us"}];function h1(n,t){let e=new Yh({canvas:n,antialias:!0,powerPreference:"high-performance"});e.debug.checkShaderErrors=!1,e.shadowMap.enabled=!0,e.shadowMap.type=xa,e.toneMapping=Gl,e.toneMappingExposure=.86;let i=new Hr,r=new Yn(44,1,.5,420),s=new Yn(44,1,.5,420),a=new Ro(e),o=a.fromScene(new Jh,.04).texture;a.dispose(),i.environment=o,i.environmentIntensity=.32;let l=new Xs(16777215,8947848,1.2),c=new Ys(16777215,1.8);c.castShadow=!0,c.shadow.mapSize.set(1536,1536),Object.assign(c.shadow.camera,{left:-17,right:17,top:21,bottom:-17,near:1,far:90}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,i.add(l,c,c.target),i.fog=new Os(16777215,40,190);let h=new Li({vertexColors:!0,flatShading:!0}),d=new Li({vertexColors:!0,fog:!1}),f=[1.75,1.4,1.1,.85,.85],u=0,p=0,x=0,g=1,m=1;function M(){e.setPixelRatio(Math.min(window.devicePixelRatio||1,f[u])),e.setSize(g,m,!1),c.castShadow=u<4}function E(v){if(p++,x+=v,p<80)return;let w=x/p;p=0,x=0,w>.026&&u<f.length-1&&(u++,M())}let S=null;function C(v,w){g=v,m=w,S&&S(),[r,s].forEach(P=>{P.aspect=v/w,P.fov=v>=w?50:57,P.updateProjectionMatrix()}),M()}function A(v,w){let P=t.rng(w);return yi(256,256,B=>{for(let V=0;V<4;V++){B.fillStyle=v[Math.floor(P()*3)],B.fillRect(0,V*64,256,64),B.strokeStyle="rgba(80,48,18,.3)",B.lineWidth=2;for(let rt=0;rt<5;rt++){let st=V*64+6+P()*52,St=P()*8-4;B.beginPath(),B.moveTo(0,st),B.bezierCurveTo(80,st+St,170,st-St,256,st),B.stroke()}B.fillStyle="rgba(66,38,14,.75)",B.fillRect(0,V*64,256,3),B.beginPath(),B.arc(12,V*64+32,3.4,0,7),B.arc(244,V*64+32,3.4,0,7),B.fill()}},!0)}let y={a:Wt(16777215,{map:A(["#B9854C","#A97540","#C29158"],5),roughness:.85}),b:Wt(16777215,{map:A(["#D2A566","#C79857","#DBB377"],9),roughness:.85}),k:Wt(16777215,{map:A(["#80552C","#744A25","#8C6034"],13),roughness:.9})};y.a.userData.kutuUv=y.b.userData.kutuUv=y.k.userData.kutuUv=.42;let T=Wt(5857642,{roughness:.5,metalness:.4}),F=Wt(2365197,{roughness:1}),z=Wt(14997176,{roughness:.95,side:ti}),X=Wt(13482894,{roughness:1}),I=Wt(8226445,{roughness:.4,metalness:.5}),G=[];function D(v){let w=0;for(let P of G){let B=(v-P.z)/P.w;if(B>-.5&&B<.5){let V=Math.cos(B*Math.PI);w+=P.h*V*V}}return w}let Y=v=>1-Er(26,62,v),O=null,L=null,$=null,q=null,ut=0,W=new ee(new sn(330,24,16),new Mn({side:si,fog:!1,depthWrite:!1}));W.renderOrder=-2,i.add(W);function lt(v,w,P,B){let V=new Di(v,w,Math.max(1,P.length)),rt=new Ln;return V.count=P.length,P.forEach((st,St)=>{rt.position.set(st[0],st[1],st[2]),rt.rotation.set(0,st[4]||0,0),rt.scale.setScalar(st[3]),st[5]&&(rt.scale.y*=st[5]),rt.updateMatrix(),V.setMatrixAt(St,rt.matrix)}),V.castShadow=!!B,V.receiveShadow=!!B,V.frustumCulled=!1,O.add(V),V}function Ut(v,w,P,B,V){G=B||[],O&&([O,L].forEach(Nt=>Nt.traverse(te=>{te.userData.tekD&&(te.material.map.dispose(),te.material.dispose())})),Gn(O),Gn(L),!se.length&&Object.keys(Vt).length>48&&Object.keys(Vt).forEach(Nt=>{Vt[Nt].map.dispose(),Vt[Nt].dispose(),delete Vt[Nt]})),$=lS[v];let rt=$,st=t.rng(w*313+7);O=new pt,L=new pt,i.add(O,L),ut=P,i.fog.color.set(rt.sis),i.fog.near=45,i.fog.far=rt.bitki==="us"||rt.bitki==="volkan"?210:230,l.color.set(rt.goge[0]),l.groundColor.set(rt.goge[1]),l.intensity=rt.goge[2],c.color.set(rt.gunes[0]),c.intensity=rt.gunes[1],W.material.map&&W.material.map.dispose();let St="#"+new ie(rt.sis).getHexString();W.material.map=yi(512,512,(Nt,te,Ce)=>{let Ve=Nt.createLinearGradient(0,0,0,Ce);if(Ve.addColorStop(0,rt.gok[0]),Ve.addColorStop(.3,rt.gok[0]),Ve.addColorStop(.42,rt.gok[1]),Ve.addColorStop(.495,rt.gok[2]),Ve.addColorStop(.51,St),Ve.addColorStop(1,St),Nt.fillStyle=Ve,Nt.fillRect(0,0,te,Ce),rt.bitki==="us"){Nt.fillStyle="rgba(215,226,242,.75)";for(let ui=0;ui<190;ui++)Nt.beginPath(),Nt.arc(st()*te,Ce*(.1+st()*.36),.35+st()*.5,0,7),Nt.fill()}}),W.material.needsUpdate=!0;let kt=34,Xt=-(P+190),ye=new kn(200,kt-Xt,66,Math.round((kt-Xt)/1.6)).rotateX(-Math.PI/2).translate(0,0,(kt+Xt)/2),ce=ye.attributes.position,Be=new Float32Array(ce.count*3),Ae=rt.yer.map(Nt=>new ie(Nt)),De=new ie(rt.yol),dn=new ie;for(let Nt=0;Nt<ce.count;Nt++){let te=ce.getX(Nt),Ce=ce.getZ(Nt),Ve=Math.abs(te),ui=Math.sin(te*.19+Ce*.11)+Math.sin(te*.07-Ce*.17+2)*1.2,Tn=Er(13,40,Ve)*(2.4+ui*1.7)+Math.max(0,Ve-38)*.16+(Ve>4?Math.sin(te*.9+Ce*.7)*.05:0)+D(Ce)*Y(Ve);ce.setY(Nt,Tn),dn.copy(Ae[0]).lerp(Ae[1],Er(-1,1.6,ui)).lerp(Ae[2],Er(.55,1,Math.sin(te*.37-Ce*.29))*.6),dn.lerp(De,(1-Er(2.6,5.2,Ve))*.85),Be.set([dn.r,dn.g,dn.b],Nt*3)}ye.setAttribute("color",new Hn(Be,3)),ye.computeVertexNormals();let We=new ee(ye,new Li({vertexColors:!0}));We.receiveShadow=!0,O.add(We);let Wn=Nt=>{let te=new kn(.62,kt-Xt,1,Math.round((kt-Xt)/1.6)).rotateX(-Math.PI/2).translate(Nt,.02,(kt+Xt)/2),Ce=te.attributes.position;for(let Ve=0;Ve<Ce.count;Ve++)Ce.setY(Ve,Ce.getY(Ve)+D(Ce.getZ(Ve)));return te.computeVertexNormals(),te},Hi=[];[-1.05,1.05].forEach(Nt=>Hi.push([Wn(Nt),De.clone().multiplyScalar(.84)]));let _i=new ee(pi(Hi),h);_i.receiveShadow=!0,O.add(_i);let as=(Nt,te)=>{let Ce=Math.abs(Nt),Ve=Math.sin(Nt*.19+te*.11)+Math.sin(Nt*.07-te*.17+2)*1.2;return Er(13,40,Ce)*(2.4+Ve*1.7)+Math.max(0,Ce-38)*.16+D(te)*Y(Ce)},zr=[],Ds=[],Pp=[],Qf=()=>st()<.5?-1:1;for(let Nt=kt-14;Nt>Xt+20;Nt-=2.1){let te=Qf()*(17+st()*st()*62);zr.push([te,as(te,Nt)-.1,Nt,.9+st()*.9,st()*6])}for(let Nt=kt-10;Nt>Xt+20;Nt-=5.5){let te=Qf()*(16.5+st()*40);Ds.push([te,as(te,Nt)-.2,Nt+st()*3,.8+st()*1.1,st()*6])}for(let Nt=kt;Nt>Xt+30;Nt-=1.5){let te=Qf()*(4.6+st()*13);Pp.push([te,as(te,Nt),Nt,.12+st()*.22,st()*6,.7])}let $o=(Nt,te)=>pi([[new cr(1.2,0).scale(1.25,.95,1).translate(0,.6,0),Nt],[new cr(.8,0).translate(1.2,.35,.4),te]]),Dp=(Nt,te,Ce)=>pi([[J(.18,.26,1.2,7).translate(0,.6,0),Ce?"#8b8580":"#4f3d2c"],...[0,1,2,3].flatMap(Ve=>[[new wn(1.7-Ve*.36,1.9,8).translate(0,1.9+Ve*1,0),Ve%2?Nt:te],...Ce?[[new wn(1.2-Ve*.26,1.34,8).translate(0,2.2+Ve*1,0),"#BFCDD4"]]:[]])]),qy=(Nt,te)=>pi([0,1,2,3].map(Ce=>[J(2.3-Ce*.35,2.7-Ce*.35,1.8,7).rotateY(Ce).translate(Math.sin(Ce)*.25,.9+Ce*1.75,0),Ce%2?Nt:te]).concat([[J(2,1.5,.9,7).translate(.2,7.6,0),Nt]])),Nr=rt.bitki;if(Nr==="cam"&&(lt(Dp("#3d5234","#33472d"),h,zr),lt($o("#7c8078","#6d716a"),h,Ds)),Nr==="kar"&&(lt(Dp("#94a9a8","#8b9f9f",!0),h,zr),lt($o("#b9c6cf","#abb9c4"),h,Ds)),Nr==="kanyon"&&(lt(qy("#a35c3e","#b56d48"),h,Ds.map(Nt=>[Nt[0]*1.35,Nt[1]-.4,Nt[2],Nt[3],Nt[4]])),lt($o("#a8623f","#8f5236"),h,zr.filter((Nt,te)=>te%2)),lt(pi([[new lr(.3,2.2,3,8).translate(0,1.3,0),"#5e7a4c"],...[-1,1].flatMap(Nt=>[[new lr(.17,.5,3,7).rotateZ(Math.PI/2).translate(Nt*.5,1.2+Nt*.25,0),"#577246"],[new lr(.17,.7,3,7).translate(Nt*.82,1.65+Nt*.25,0),"#5e7a4c"]])]),h,zr.filter((Nt,te)=>te%2===0))),Nr==="volkan"&&(lt(pi([[new wn(1.5,4.6,6).translate(0,2.1,0),"#3a2c2e"],[new wn(.9,2.8,5).rotateZ(.15).translate(1.3,1.2,.3),"#463436"]]),h,zr.filter((Nt,te)=>te%2)),lt($o("#4a3a3b","#3d2f31"),h,Ds),lt(pi([[new Cn(1.5,1.7,.1,9),"#a8482b"],[new Cn(.95,1,.13,8),"#c9683a"]]),new Mn({vertexColors:!0}),Ds.map((Nt,te)=>[Math.sign(Nt[0])*(15+te*7%9),as(15+te*7%9,Nt[2])+.22,Nt[2]-4,1,0]).filter((Nt,te)=>te%2))),Nr==="us"){let Nt=pi([[Me(6,3.4,5,0,1.7,0),"#3c4b57"],[new Cn(3,3,5,14,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).rotateX(0).translate(0,3.4,0),"#465765"],[Me(2.4,2.4,.1,0,1.2,2.52),"#28343f"]]),te=pi([...[-1,1].flatMap(Tn=>[-1,1].map(ca=>[J(.1,.12,6,6).translate(Tn*.9,3,ca*.9),"#46535e"])),[Me(2.6,.2,2.6,0,6,0),"#46535e"],[Me(2.2,1.3,2.2,0,6.8,0),"#3a4752"],[Me(2.8,.18,2.8,0,7.6,0),"#2c3842"]]),Ce=pi([[Me(.12,1.7,.12,-1.6,.85,0),"#53616b"],[Me(3.2,.09,.06,0,1.45,0),"#5b6973"],[Me(3.2,.09,.06,0,.8,0),"#5b6973"]]),Ve=Ds.filter((Tn,ca)=>ca%3===0).map(Tn=>[Math.sign(Tn[0])*(24+Math.abs(Tn[0])*.5),.4+as(24+Math.abs(Tn[0])*.5,Tn[2])*.6,Tn[2],1,0]);lt(Nt,h,Ve),lt(new kn(1.5,.7).translate(1.9,2.6,2.56),new Mn({color:12560744}),Ve),lt(te,h,Ds.filter((Tn,ca)=>ca%3===1));let ui=[];for(let Tn=kt;Tn>Xt+20;Tn-=3.2)ui.push([-15.5,.2,Tn,1,Math.PI/2],[15.5,.2,Tn,1,Math.PI/2]);lt(Ce,h,ui),lt($o("#4a5a5e","#3e4c52"),h,zr.filter((Tn,ca)=>ca%3===0))}lt(new cr(1,0),new Li({color:new ie(rt.yer[1]).lerp(new ie(9079430),.35),flatShading:!0}),Pp),Ky(w,P,as,V);let jo=[],Jy=new ie(rt.sis);for(let Nt=0;Nt<46;Nt++){let te=-2.9+5.8*(Nt+st()*.7)/46,Ce=215+st()*60,Ve=20+st()*34*(.45+Math.min(1,Math.abs(te)*1.5)),ui=new ie(rt.dag[Nt%2]).lerp(Jy,(Ce-215)/110+.12),Tn=Nr==="kanyon"?new Cn(15+st()*9,24+st()*10,Ve*.8,7):new wn(26+st()*24,Ve,7,3);Tn.rotateY(st()*6).translate(Math.sin(te)*Ce,Ve*.36-3,-Math.cos(te)*Ce),jo.push([Tn,ui]),Nr==="kar"&&jo.push([new wn(9+st()*5,Ve*.3,7).translate(Math.sin(te)*(Ce-1),Ve*.76-2,-Math.cos(te)*(Ce-1)),"#d9e3e9"])}Nr==="volkan"&&(jo.push([new Cn(11,66,78,11,3).translate(52,34,-205),"#3a2a2c"],[new Cn(9.5,9.5,2,11).translate(52,73,-205),"#c26238"]),[[-.35,1],[.1,.72],[.5,.86]].forEach(([Nt,te])=>{for(let Ce=0;Ce<7*te;Ce++){let Ve=13+Ce*6.63,ui=70-Ce*9.4,Tn=Nt+Math.sin(Ce*1.7)*.07;jo.push([Me(2.6+Ce*.35,12.4,2.6).rotateX(-.62).rotateY(-Tn).translate(52+Math.sin(-Tn)*Ve*.97,ui,-205+Math.cos(Tn)*Ve*.97),Ce%2?"#b9552f":"#c26238"])}}));let $y=new ee(pi(jo),new Li({vertexColors:!0,flatShading:!0,fog:!1}));if(L.add($y),Nr==="us"){let Nt=new ee(new Gr(15,40),new Mn({fog:!1,map:yi(256,256,te=>{te.fillStyle="#cdd7e2",te.fillRect(0,0,256,256),te.fillStyle="rgba(140,156,178,.55)",[[90,80,34],[160,150,26],[80,170,18],[180,80,14],[128,116,12]].forEach(Ce=>{te.beginPath(),te.arc(...Ce,0,7),te.fill()})})}));Nt.userData.tekD=1,Nt.position.set(74,96,-260),Nt.lookAt(0,0,0),L.add(Nt)}let Lp=[];for(let Nt=0;Nt<13;Nt++){let te=-2.4+4.8*st(),Ce=235,Ve=62+st()*60,ui=3.4+st()*3.4;for(let Tn=0;Tn<5;Tn++)Lp.push([new zl(1,2).scale(ui*(1.7+st()),ui*(.55+st()*.3),ui).translate(Math.sin(te)*Ce+(Tn-2)*ui*1.5,Ve+st()*ui*.6,-Math.cos(te)*Ce),"#ffffff"])}let jy=new ee(pi(Lp),new Li({color:new ie(rt.gok[1]).lerp(new ie(16777215),Nr==="us"?.02:.18),vertexColors:!0,fog:!1,emissive:new ie(rt.gok[1]).multiplyScalar(.25)}));L.add(jy),[O,L].forEach(Nt=>Nt.traverse(te=>{te!==Nt&&(te.updateMatrix(),te.matrixAutoUpdate=!1)})),yt.count=0,Et.length=0,vt.forEach(Nt=>{Nt.visible=!1}),de()}let ct=170,yt=new Di(new ri(1,1,1),Wt(16777215,{roughness:.85}),ct),Et=[],Ct=new Ln,Mt=new ie;for(let v=0;v<ct;v++)yt.setColorAt(v,Mt.set(16777215));yt.count=0,yt.frustumCulled=!1,yt.castShadow=!0,i.add(yt);let bt=["#B9854C","#A97540","#C29158","#8a5a2c"],Zt=Math.random;function re(v,w,P,B,V,rt,st=1){$e.on&&(rt=Math.ceil(rt*.4),B*=.75);for(let St=0;St<rt;St++){let kt=Zt()*6.28,Xt=Zt()*B*.8;Et.push({x:v+Math.cos(kt)*Xt,y:w+Math.sin(kt)*Xt,z:P+Zt()*.2,vx:(Math.cos(kt)*2.6+(Zt()-.5)*2)*st,vy:(2+Math.sin(kt)*2.4+Zt()*3)*st,vz:(-1.2-Zt()*3.4)*st,a:Zt()*6,b:Zt()*6,va:(Zt()-.5)*9,vb:(Zt()-.5)*7,w:B*(.22+Zt()*.34),h:B*(.12+Zt()*.16),d:.1+Zt()*.08,om:1.5+Zt()*.6,c:V&&St%3===0?V:bt[St%4]})}Et.length>ct&&Et.splice(0,Et.length-ct)}function Ee(v){for(let w=Et.length-1;w>=0;w--){let P=Et[w];P.vy-=12*v,P.x+=P.vx*v,P.y+=P.vy*v,P.z+=P.vz*v,P.a+=P.va*v,P.b+=P.vb*v;let B=D(P.z)+.08;P.y<B&&(P.y=B,P.vy<-1?P.vy*=-.28:P.vy=0,P.vx*=.7,P.vz*=.7,P.va*=.6,P.vb*=.6),(P.om-=v)<=0&&Et.splice(w,1)}yt.count=Et.length,Et.forEach((w,P)=>{let B=Math.min(1,w.om*2.4);Ct.position.set(w.x,w.y,w.z),Ct.rotation.set(w.a,w.b,w.a*.6),Ct.scale.set(w.w*B,w.h*B,w.d*B),Ct.updateMatrix(),yt.setMatrixAt(P,Ct.matrix),yt.setColorAt(P,Mt.set(w.c))}),yt.instanceMatrix.needsUpdate=!0,yt.instanceColor.needsUpdate=!0}let Ue=yi(64,64,v=>{let w=v.createRadialGradient(32,32,2,32,32,31);w.addColorStop(0,"rgba(255,255,255,.85)"),w.addColorStop(.5,"rgba(255,255,255,.4)"),w.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=w,v.fillRect(0,0,64,64)}),vt=[];for(let v=0;v<44;v++){let w=new pa(new Bs({map:Ue,transparent:!0,opacity:0,depthWrite:!1}));w.visible=!1,i.add(w),vt.push(w)}function Lt(v,w,P,B,V,rt,st=0,St=0,kt=0,Xt=.42){for(let ye=0;ye<B;ye++){let ce=vt.find(Be=>!Be.visible);if(!ce)return;ce.visible=!0,ce.material.color.set(rt||$.yol).multiplyScalar(.8),ce.material.opacity=0,ce.position.set(v+(Zt()-.5)*V,w+(Zt()-.5)*V*.6,P+(Zt()-.5)*V),ce.userData={vx:st*(.4+Zt()*.6)+(Zt()-.5)*.7,vy:St*(.4+Zt()*.6)+.25+Zt()*.4,vz:kt*(.4+Zt()*.6)+(Zt()-.5)*.7,r:V*(.8+Zt()*.5),t:0,om:.9+Zt()*.5,g:Xt},ce.scale.setScalar(.01)}}function It(v){vt.forEach(w=>{if(!w.visible)return;let P=w.userData;if(P.t+=v,P.t>=P.om){w.visible=!1;return}let B=P.t/P.om;P.vx*=Math.exp(-v*2),P.vz*=Math.exp(-v*2),w.position.x+=P.vx*v,w.position.y+=P.vy*v,w.position.z+=P.vz*v,w.scale.setScalar(P.r*(.8+B*1.5)),w.material.opacity=Math.min(1,B*7)*(1-B)*P.g})}let Vt={};function Ht(v,w,P,B,V){let rt=[v,w,P,B,V].join("|");if(Vt[rt])return Vt[rt];let st=v==="kapak"?t.kapak(64):t.tahta(v,64,w,P,B,V),St=new ma(st);St.colorSpace=gi,St.anisotropy=4;let kt=Wt(16777215,{map:St,alphaTest:.5,roughness:.8});return kt.userData.oran=st.olcu/64,Vt[rt]=kt}let be=(()=>{let v=new xs;return v.moveTo(-1,.9),v.lineTo(0,1),v.lineTo(1,.9),v.lineTo(.94,-.15),v.quadraticCurveTo(.7,-.75,0,-1),v.quadraticCurveTo(-.7,-.75,-.94,-.15),v.closePath(),v})(),Qt={yuvarlak:new Cn(1,1,.2,32).rotateX(Math.PI/2),kare:new ri(2,2,.2),kalkan:new ya(be,{depth:.2,bevelEnabled:!1,curveSegments:8}).translate(0,0,-.1)};Qt.kapak=Qt.yuvarlak;let ve=new kn(1,1),_e=new ri(1,1,1),se=[],Q=[],Ke=v=>{v.userData.tek?Gn(v):i.remove(v)};function de(){Sn.visible=Jn.visible=!1,pe.forEach(v=>{v.visible=!1}),nt([],0),se.forEach(Ke),se=[],Q.forEach(v=>Gn(v.g)),Q=[],Ri&&(Gn(Ri.g),Ri=null),Ip(),Object.values(Ua).forEach(v=>v.forEach(w=>{w.visible=!1}))}let Dt=new sn(.5,18,14),Tt={kar:Wt(14542572,{roughness:.95}),cam:Wt(11106618),kanyon:Wt(6258566),volkan:Wt(10129034),us:Wt(9075270)},Ge=()=>{let v=new ee(Dt,Tt[$.bitki]);return v.castShadow=!0,i.add(v),se.push(v),v},ue=()=>Tt[$.bitki].color.getHex(),pe=[rc(),rc(),rc(),rc()];pe.forEach(v=>i.add(v));let H=(v,w,P,B)=>{let V=pe[v];V.visible=B>.01,V.visible&&(V.position.set(w,D(P)+.09,P),V.material.opacity=.8*B)},R=new wn(.26,.5,4).rotateX(Math.PI),at=Wt(14263083,{roughness:.6}),K=[0,1,2].map(()=>{let v=new ee(R,at);return v.visible=!1,i.add(v),v}),nt=(v,w)=>K.forEach((P,B)=>{let V=v[B];P.visible=!!V,V&&(P.position.set(V.x,V.y+V.r+(V.guc?2.1:V.tip==="robot"?1.3:.55)+Math.sin(w*2)*.08,V.z),P.rotation.y=w*.8)});function Rt(v,w,P){let B=["#6E7F8C","#59616A","#8A6B45","#3B4147"];for(let V=0;V<20;V++){let rt=Zt()*6.28;Et.push({x:v+Math.cos(rt)*.5,y:w-.7+Zt()*1.7,z:P-.4+Zt()*.4,vx:Math.cos(rt)*2.6,vy:2+Zt()*3.4,vz:Math.sin(rt)*2.2,a:Zt()*6,b:Zt()*6,va:(Zt()-.5)*6,vb:(Zt()-.5)*5,w:.25+Zt()*.4,h:.18+Zt()*.3,d:.14+Zt()*.2,om:1.9+Zt()*.7,c:B[V%4]})}}let zt={};function mt(v){if(v.tip==="fici"){Vy(v);return}let w=new pt,P=new pt;w.add(P),w.userData={tb:P,k:""},v.nes=w;let B=v.kilit?"kapak":v.sekil,V=new ee(Qt[B],v.zirh||v.kilit?T:y.k);V.scale.set(v.r*(v.zirh?1.05:.99),v.r*(v.zirh?1.05:.99),1),V.castShadow=!0,V.receiveShadow=!0;let rt=new ee(ve,Ht(B,v.renk,0,v.no,v.zirh));if(rt.position.z=.108,rt.receiveShadow=!0,P.add(V,rt),w.userData.yz=rt,w.userData.bd=V,v.tip==="robot"){let st=ic(v.tn,v.atar,v.tank);w.add(st.g),w.userData.rb=st,v.guc&&(w.userData.cb=Z(w),st.g.scale.setScalar(1.16))}if(v.tip==="balon"){let st=Gy(v.renk).clone();st.position.y=v.r,w.add(st)}if(v.tip==="araba"){let st=new ee(_e,y.a);if(st.castShadow=!0,w.add(st),w.userData.kz=st,!zt.ar){let kt=new pt;_(kt,Me(1.9,.3,1.1),y.b,0,.62,0),[-.6,.6].forEach(Xt=>[-.5,.5].forEach(ye=>_(kt,J(.3,.3,.16,14),N.siyah,Xt,.3,ye,Math.PI/2))),zt.ar=ne(kt),zt.ar.traverse(Xt=>{Xt.castShadow=!0})}let St=zt.ar.clone();w.add(St),w.userData.ar=St}if(v.tip==="dik"||v.tip==="cik"||v.tip==="kacak"){let st=new ee(_e,y.a);if(st.castShadow=!0,w.add(st),w.userData.kz=st,v.tip!=="cik"){let St=new ee(_e,y.k);St.castShadow=!0,w.add(St),w.userData.ay=St}}v.tip==="ip"&&[-1,1].forEach(st=>{let St=new ee(_e,X);w.add(St),w.userData["i"+st]=St}),i.add(w),se.push(w)}let xt=[2238508,13208110,15327172].map(v=>new Mn({color:v,fog:!1})),Ft=new kn(1,1),Z=v=>{let w=new pt;return xt.forEach((P,B)=>{let V=new ee(Ft,P);V.position.z=B*.012,w.add(V)}),w.children[0].scale.set(2.14,.34,1),w.children[2].scale.set(.05,.34,1),w.children[2].position.x=-1+2*.35,v.add(w),w};function _t(v){v.nes&&(i.remove(v.nes),se=se.filter(w=>w!==v.nes),v.nes=null)}function gt(v,w){let P=v.nes;if(!P)return;let B=P.userData;if(v.tip==="fici"){Wy(v,w);return}let V=(v.k===void 0?1:v.k)*(v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)));if(v.k!==void 0&&P.scale.setScalar(.3+.7*V),P.visible=V>.01,!P.visible)return;let rt=v.kilit?"kapak":v.sekil,st=Math.max(0,Math.min(3,Math.ceil((1-v.hp/v.mhp)*3))),St=rt+st;if(B.k!==St){B.k=St;let ce=Ht(rt,v.renk,rt==="kapak"?0:st,v.no,v.zirh);B.yz.material=ce,B.yz.scale.setScalar(ce.userData.oran*v.r),rt!=="kapak"&&B.bd.geometry!==Qt[rt]&&(B.bd.geometry=Qt[rt])}let kt=1-(1-V)*(1-V),Xt=v.tip==="dik"||v.tip==="kacak"||v.tip==="cik"||v.tip==="araba";B.ar&&B.ar.position.set(0,-v.y,-.25);let ye=Xt?(1-kt)*(v.y+v.r+.4):0;if(P.position.set(v.x,v.y-ye,v.z),B.tb.scale.setScalar(Xt?1:.25+.75*kt),B.tb.rotation.set(-v.sal*.16+Math.sin(w*11)*v.sal*.05,Xt?Math.PI*(1-Er(.62,1,V)):0,(v.a||0)*.6+(v.don||0)),B.cb){let ce=Math.max(.001,v.hp/v.mhp),Be=B.cb.children[1];B.cg=(B.cg===void 0?1:B.cg)+(ce-(B.cg===void 0?1:B.cg))*.14,Be.scale.set(2*B.cg,.2,1),Be.position.x=-1+B.cg,B.cb.position.set(0,2.55,.3)}if(B.rb){let ce=B.rb;ce.g.position.y=-v.y,ce.alt.rotation.y=v.ay||0,ce.ust.rotation.z=(v.eg||0)+Math.sin(w*11)*v.sal*.03,ce.kol.rotation.x=-(v.kolA||0)+(v.atar?0:.7),P.scale.setScalar(.6+.4*kt)}if(B.kz){let ce=v.y-0;B.kz.scale.set(.2,ce+.2,.16),B.kz.position.set(0,-ce/2,-.2),B.ay&&(B.ay.scale.set(1,.16,.5),B.ay.position.set(0,-v.y+.08,-.2))}v.tip==="ip"&&[-1,1].forEach(ce=>{let Be=B["i"+ce],Ae=ce*v.r*.55,De=v.r*.6,dn=v.bx+ce*v.r*.55-v.x,We=v.by-v.y,Wn=Math.hypot(dn-Ae,We-De);Be.scale.set(.055,Wn*kt,.055),Be.position.set((Ae+dn)/2,(De+We)/2,0),Be.rotation.z=-Math.atan2(dn-Ae,We-De)})}function Bt(v,w){let P=new pt;v(P);let B=ne(P);B.position.z=w,i.add(B);let V={g:B,gel:0,git:null,h:9};return Q.push(V),V}let Ot=(v,w,P,B)=>Bt(V=>{P.forEach(st=>{_(V,Me(w-v+.5,.12,.12),I,(v+w)/2,st,-.26),_(V,Me(w-v+.5,.05,.2),T,(v+w)/2,st-.09,-.26)});let rt=Math.max(...P)+.6;[v-.35,w+.35].forEach(st=>{_(V,Me(.34,rt,.34),T,st,rt/2,-.26),_(V,Me(.9,.2,1.1),y.k,st,.1,-.26)})},B),Gt=(v,w,P,B,V)=>Bt(rt=>{(V?[-V,V]:[0]).forEach(st=>_(rt,Me(w-v+1.6,.38,.38),y.a,(v+w)/2,P+.2,st)),V&&[v-.3,w+.3].forEach(st=>_(rt,Me(.34,.3,V*2+.7),y.k,st,P-.12,0)),[v-.3,w+.3].forEach((st,St)=>{_(rt,Me(.4,P+.4,.4),y.a,st,P/2+.2,0),_(rt,Me(.24,1.9,.24),y.k,st+(St?-.65:.65),P-.65,0,0,0,St?-.78:.78),_(rt,Me(1.3,.24,1.3),y.k,st,.12,0),[-1,1].forEach(kt=>_(rt,Me(.2,1.5,.2),y.k,st,.7,kt*.45,kt*.6))})},B),me=(v,w)=>Bt(P=>{v.forEach(([B,V])=>{let rt=Pt(V).clone();rt.position.set(B,V/2,.55),P.add(rt),rt.children.forEach(st=>{st.geometry=st.geometry.clone()})})},w),Fe={};function Pt(v){if(Fe[v])return Fe[v];let w=new pt,P=v*.13;_(w,Me(v*.94,v*.94,v*.94),y.b);for(let B of[-1,1])for(let V of[-1,1])_(w,Me(v,P,P),y.k,0,B*(v-P)/2,V*(v-P)/2),_(w,Me(P,v,P),y.k,B*(v-P)/2,0,V*(v-P)/2),_(w,Me(P,P,v),y.k,B*(v-P)/2,V*(v-P)/2,0);return[-1,1].forEach(B=>{_(w,Me(P,v*1.2,P*.7),y.k,0,0,B*v*.465,0,0,.785),_(w,Me(P*.7,v*1.2,P),y.k,B*v*.465,0,0,.785,0,0)}),Fe[v]=ne(w)}function ge(v,w,P){let B=Pt(P).clone();return B.position.set(v,P/2+D(w),w),B.rotation.y=v*7%.6,i.add(B),se.push(B),B}let Ie=[new Zn({color:8017974,roughness:.95}),new Zn({color:13213802,roughness:.9}),new Zn({color:8225414,roughness:1,flatShading:!0})],qt={};function yn(v,w,P,B){let V=P+"_"+B;if(!qt[V]){let st=new pt;B?(_(st,J(P,P,B,14),Ie[0],0,0,0,0,0,Math.PI/2),[-1,1].forEach(St=>{_(st,J(P*.86,P*.86,.04,14),Ie[1],St*B/2,0,0,0,0,Math.PI/2),_(st,J(.09,.12,.5,8),Ie[0],St*B*.22,P+.08,0,.3,0,.3*St)})):_(st,new cr(P,0),Ie[2]),qt[V]=ne(st),qt[V].traverse(St=>{St.isMesh&&(St.castShadow=!0)})}let rt=qt[V].clone();return rt.position.set(v,P+D(w),w),rt.rotation.order="YXZ",i.add(rt),se.push(rt),rt}let Sn=new ee(new Cn(.1,1,1,24,1,!0).translate(0,-.5,0).rotateX(Math.PI/2),new Mn({color:16773314,vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1,side:ti}));{let v=Sn.geometry,w=v.attributes.position,P=new Float32Array(w.count*4);for(let B=0;B<w.count;B++)P.set([1,1,1,w.getZ(B)<-.5?0:1],B*4);v.setAttribute("color",new Hn(P,4))}Sn.visible=!1,i.add(Sn);let Jn=new ee(new ur(.36,.64,32),new Mn({color:14856764,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,side:ti}));Jn.renderOrder=5,Jn.visible=!1,i.add(Jn);function Lc(v,w){if(Sn.visible=v>0&&!$e.on,!Sn.visible)return;let P=q.olcu,B=q.kok.position,V=1.3+v*.45;Sn.position.set(B.x,B.y+(P.prj||P.yuk*.98),B.z-.6),Sn.rotation.set(-.07,w,0,"YXZ"),Sn.scale.set(V,V,15+v*3)}let aa=He(0,0,0);function Hf(v,w){let P=g<m;aa.set(w.x+(v.x-w.x)*(P?.4:.1),16,w.z+(P?22:20)),r.position.copy(aa),r.lookAt(aa.x,4,w.z-1),r.updateMatrixWorld(!0)}function zc(v){Jn.visible=!!v,v&&(Jn.position.set(v.x,v.y,v.z),v.yer?Jn.rotation.set(-Math.PI/2,0,0):Jn.rotation.set(0,0,0),Jn.scale.setScalar((v.yer?1.7:1.3)*(1+r.position.distanceTo(Jn.position)/30)),Jn.material.color.set(v.on?7323466:14856764))}let Nc=Wt(5998487,{roughness:.22,metalness:.25,transparent:!0,opacity:.86}),ns=Wt(8022860,{roughness:1}),Ko=Wt(8751756,{roughness:1,flatShading:!0});function Uc(v,w){let P=new pt;_(P,new kn(120,w+1.6).rotateX(-Math.PI/2),ns,0,.045,0);let B=_(P,new kn(120,w).rotateX(-Math.PI/2),Nc,0,.085,0);B.receiveShadow=!0;let V=[];for(let st=0;st<16;st++){let St=(st%2?1:-1)*(4.8+Zt()*14),kt=new ee(new cr(.3+Zt()*.4,0),Ko);kt.position.set(St,.1,(Zt()<.5?-1:1)*w*.5+Zt()*.6),kt.scale.y=.6,V.push(kt)}let rt=new pt;return V.forEach(st=>rt.add(st)),P.add(ne(rt)),P.position.set(0,0,v),O.add(P),P}function Zo(v){Ke(v),se=se.filter(w=>w!==v)}function Na(v){for(let w=Q.length-1;w>=0;w--){let P=Q[w];if(P.git!==null){if(P.git+=$e.on?9:v,P.git>1.4){Gn(P.g),Q.splice(w,1);continue}P.g.position.y=-Er(.1,1.4,P.git)*11}else P.gel=Math.min(1,P.gel+v*1.6),P.g.position.y=-(1-Er(0,1,P.gel))*11}}function Fc(){Q.forEach(v=>{v.git===null&&(v.git=0)})}let Ri=null,fe=1/40,Ep=(v,w)=>new kn(v*fe,w*fe);function Oc(v){let w=new pt;return v.forEach(P=>{let B=new pt;P({k:(St,kt,Xt,ye,ce,Be,Ae=0,De=0,dn=0,We=0)=>_(B,it(ye*fe,ce*fe,Be*fe,.05),St,(kt+ye/2-190)*fe,(400-Xt-ce/2)*fe,Ae*fe,dn,We,De),s:(St,kt,Xt,ye,ce,Be=0,Ae)=>_(B,J(ye*fe,(Ae||ye)*fe,ce*fe,26),St,(kt-190)*fe,(400-Xt)*fe,Be*fe,Math.PI/2),q:B,g:(St,kt,Xt,ye,ce=0,Be=0,Ae=0,De=0)=>_(B,St,kt,(Xt-190)*fe,(400-ye)*fe,ce*fe,Be,Ae,De)});let V=ne(B),rt=new Vi().setFromObject(V),st=rt.getCenter(He(0,0,0));V.children.forEach(St=>St.geometry.translate(-st.x,-st.y,-st.z)),V.position.copy(st),V.userData={o:st.clone()},w.add(V)}),w}let Bc={kale:{on:66,kur:()=>{let v=(w,P)=>B=>{B.k(y.a,w,40,96,360,96);for(let V=0;V<3;V++)[-1,1].forEach(rt=>B.k(y.b,w-4+V*38,14,28,32,24,rt*40));[-1,1].forEach(V=>B.k(y.b,w-6+(V>0?80:0),14,28,32,24,0)),B.k(y.k,w-6,40,108,12,108),B.k(y.k,w-6,178,108,12,106),B.k(y.k,w-8,376,112,24,112),B.k(F,w+40,316,16,46,100),B.k(y.k,w+45,-46,6,62,6),B.g(ze(Ne([[0,0],[1.3,-.35],[0,-.75]]),.06,0),P,w+51,-44,0)};return[v(14,N.kirmizi),v(270,N.kirmizi),w=>{w.k(y.b,106,128,84,272,60),w.k(y.k,106,126,84,10,70),[110,152].forEach(P=>w.k(y.a,P,100,30,30,26,18))},w=>{w.k(y.b,190,128,84,272,60),w.k(y.k,190,126,84,10,70),[196,239].forEach(P=>w.k(y.a,P,100,30,30,26,18))},w=>{w.k(F,146,318,88,82,64),w.g(J(44*fe,44*fe,64*fe,24),F,190,322,0,Math.PI/2),[158,180,202,222].forEach(P=>w.k(T,P-3,292,6,108,6,34)),[330,364].forEach(P=>w.k(T,146,P,88,6,6,35))}]}},gemi:{on:74,kur:()=>{let v=(P,B,V)=>rt=>{rt.g(J(5*fe,7*fe,V*fe,12),y.k,P,B+V/2,0)},w=(P,B,V,rt)=>st=>{let St=new Cn(V*.62*fe,V*.62*fe,rt*fe,14,1,!0,-.95,1.9).scale(1,1,.55);st.g(St,z,P+V/2,B+rt/2,-14),st.k(y.k,P-8,B-5,V+16,9,9,4),st.k(y.k,P-4,B+rt-3,V+8,7,7,4)};return[P=>{P.g(ze(Ne([[-4.65,3.85],[4.65,4.2],[3.7,.2],[-3.45,.2]]),3.1,.3),y.a,190,400,0),P.g(ze(Ne([[-4.8,3.95],[4.85,4.3],[4.75,4],[-4.7,3.65]]),3.4,.04),y.k,190,400,0),P.g(ze(Ne([[-4.35,2.6],[4.4,2.7],[4.35,2.5],[-4.3,2.4]]),3.3,.02),y.k,190,400,0),[120,160,220,260].forEach(B=>{P.k(F,B-11,334,22,20,126),P.g(J(6*fe,6*fe,30*fe,12),T,B,344,70,Math.PI/2)})},P=>{P.k(y.b,292,196,62,50,90),P.k(y.k,288,190,70,9,98)},v(96,10,250),v(286,24,220),v(190,0,260),w(34,40,124,140),w(226,50,120,140),w(140,18,100,120),P=>{P.k(y.k,-40,214,78,9,9,0,.32),P.g(ze(Ne([[0,0],[1.3,-.35],[0,-.75]]),.06,0),N.kirmizi,193,-2,0)}]}},ucak:{on:40,kur:()=>[v=>{let w=[[.02,-4.4],[.5,-4.2],[1,-3.2],[1.25,-1.8],[1.2,.5],[.85,3],[.45,4.5],[.05,4.7]].map(([P,B])=>new wt(P,B));v.g(new vs(w,20).rotateZ(-Math.PI/2),y.a,190,140,0),[90,160,240,310].forEach((P,B)=>v.g(new Kn([1.24,1.26,1.12,.8][B],.05,6,26),y.k,P,140,0,0,Math.PI/2)),v.g(new sn(.55,18,12,0,7,0,1.6),N.isin,160,96,0)},v=>v.k(y.b,86,206,208,14,300,0,0),v=>v.k(y.b,96,74,176,12,270,-10,0),v=>{[[110,1],[250,1],[110,-1],[250,-1]].forEach(([w,P])=>v.k(y.k,w,80,8,134,8,P*96))},v=>{v.g(ze(Ne([[-.9,0],[.55,2.5],[1,2.4],[.9,0]]),.18,.03),y.b,340,150,0),v.k(y.b,318,132,52,9,130,0)},v=>{v.k(T,2,62,10,164,20,0,0),v.g(J(.36,.3,.5,16),N.kirmizi,6,144,0,0,0,Math.PI/2)},v=>{[140,210].forEach(w=>{v.k(y.k,w,220,8,36,8,30),v.k(y.k,w,220,8,36,8,-30)}),[-34,34].forEach(w=>v.s(N.siyah,178,262,17,12,w))}]},cark:{on:34,kur:()=>{let v=(P,B)=>{let V=new xs;return V.absarc(0,0,164*fe,P,B,!1),V.absarc(0,0,122*fe,B,P,!0),V.closePath(),ze(V,1,.05)},w=[P=>{P.s(y.k,190,172,62,48),P.s(T,190,172,30,62)}];for(let P=0;P<4;P++)w.push(B=>{B.g(v(P*Math.PI/2,(P+1)*Math.PI/2),P%2?y.a:y.b,190,172,0),[.25,.75].forEach(V=>{let rt=(P+V)*Math.PI/2;B.g(Me(122*fe,.55,.5,61*fe,0,0),y.k,190,172,0,0,0,rt)});for(let V=0;V<4;V++){let rt=(P+(V+.5)/4)*Math.PI/2;B.g(Me(.22,.9,1.3,167*fe,0,0),y.k,190,172,0,0,0,rt)}});return w}},robot:{on:62,kur:()=>[v=>{v.k(y.b,134,14,112,104,96),v.k(y.k,128,8,124,10,106),[156,206].forEach(w=>{v.k(F,w-2,92,28,12,100)}),v.k(T,120,44,14,38,40),v.k(T,246,44,14,38,40),v.k(T,186,-24,8,36,8),v.s(N.kirmizi,190,-28,9,14)},v=>{v.k(y.a,104,140,172,166,110),v.k(y.k,98,136,184,12,120),v.k(y.k,98,296,184,14,120),v.k(T,172,116,36,26,40)},v=>{v.k(y.b,22,150,56,128,70),v.k(y.k,76,172,30,26,34),v.k(y.k,16,144,68,14,82),v.k(T,26,276,14,34,40),v.k(T,60,276,14,34,40)},v=>{v.k(y.b,302,150,56,128,70),v.k(y.k,274,172,30,26,34),v.k(y.k,296,144,68,14,82),v.k(T,306,276,14,34,40),v.k(T,340,276,14,34,40)},v=>{v.k(y.a,98,306,58,78,76),v.k(y.k,88,378,76,22,116,10)},v=>{v.k(y.a,224,306,58,78,76),v.k(y.k,214,378,76,22,116,10)}]}};function Gf(v,w,P,B,V){let rt=Bc[v],st=new pt,St=Oc(rt.kur()),kt=t.DEV[v].don?172:200;St.position.y=-(400-kt)*fe;let Xt=new pt;return Xt.add(St),st.add(Xt),st.scale.setScalar(w*40),st.position.set(P,B+(400-kt)*w,V),i.add(st),Ri={g:st,dn:Xt,ic:St,tip:v,t:0,dus:!1,gel:0,y0:B+(400-kt)*w,h:11},t.DEV[v].don&&(Ri.tk=Bt(ye=>{let ce=B+(400-kt)*w;[-1,1].forEach(Be=>{[-1,1].forEach(Ae=>_(ye,Me(.42,Math.hypot(ce,2.2)+.4,.34),y.k,Ae*1.1+P,ce/2,Be*1-.15,0,0,Ae*Math.atan2(2.2,ce))),_(ye,Me(5.2,.3,.7),y.a,P,.15,Be*1-.15)})},V)),t.DEV[v].asili&&(Ri.tk=Gt(P-220*w,P+220*w,B+432*w,V-.3)),rt.on*w}function Vf(v,w){if(!Ri)return;let P=Ri;if(P.gel=Math.min(1,P.gel+v*.9),!P.dus){P.g.position.y=P.y0-(1-Er(0,1,P.gel))*12,P.dn.rotation.z=-w;return}P.t+=v,P.ic.children.forEach((B,V)=>{let rt=B.userData;rt.v||(rt.v=He(rt.o.x*.16+(V*37%7-3)*.03,.3+V%3*.12,.25+V%2*.2),rt.w=He(.16+V%3*.06,.05,-Math.sign(rt.o.x||1)*(.14+V%4*.04))),!(P.t<V*.09)&&(rt.v.y-=v*1.9,B.position.addScaledVector(rt.v,v),B.rotation.x+=rt.w.x*v,B.rotation.z+=rt.w.z*v)}),P.t>3.4?(Gn(P.g),Ri=null):P.t>1.8&&(P.g.position.y-=v*4*(P.t-1.8))}function Wf(){Ri&&(Ri.dus=!0)}let Ua={},k={...D0,as:()=>{let v=new pt,w=_(v,new sn(.15,14,10).scale(1,1,1.7),new Zn({color:13066795,roughness:.5}));return w.castShadow=!1,v},top:()=>{let v=new pt;return _(v,J(.17,.19,.6,14),N.pirinc,0,0,.1,-Math.PI/2),_(v,new wn(.17,.42,14),N.koyu,0,0,-.4,-Math.PI/2),ne(v)},ry:()=>{let v=new pt;return _(v,J(.17,.19,.7,14),N.isin,0,0,.1,-Math.PI/2),_(v,new wn(.17,.5,14),N.beyaz,0,0,-.48,-Math.PI/2),ne(v)},mk:()=>{let v=new pt;return _(v,J(.045,.05,.5,8),N.pirinc,0,0,0,-Math.PI/2),ne(v)},rk:()=>{let v=new pt;return _(v,J(.14,.14,.8,12),N.beyaz,0,0,.1,-Math.PI/2),_(v,new wn(.14,.34,12),N.kirmizi,0,0,-.45,-Math.PI/2),[0,1].forEach(w=>_(v,Me(w?.03:.5,w?.5:.03,.26),N.kirmizi,0,0,.42)),ne(v)},hv:()=>{let v=new pt;return _(v,new sn(.3,16,12),N.koyu),_(v,J(.12,.2,.3,10),N.celik,0,0,.32,-Math.PI/2),ne(v)}};k.dr=k.mk,k.bm=U0;let tt=o1(i);function ft(v){let w=Ua[v]||(Ua[v]=[]),P=w.find(B=>!B.visible);return P||(P=k[v](),P.traverse(B=>{B.receiveShadow=!1}),i.add(P),w.push(P)),P.visible=!0,P}let ot=He(0,0,0);function ht(v,w,P,B,V,rt,st,St){v.position.set(w,P,B),v.lookAt(ot.set(w-V,P-rt,B-st)),v.scale.setScalar(St)}let Yt=(v,w,P,B)=>{let V=new Di(new sn(B,8,6),new Mn({color:w,transparent:!0,opacity:P,depthWrite:!1}),v);return V.frustumCulled=!1,V.visible=!1,i.add(V),V},ae=Yt(60,16777215,.8,.085),Kt=Yt(60,16777215,.3,.06);function Jt(v,w){if(v.visible=!!w&&w.length>2,!v.visible)return;let P=Math.min(60,w.length/3|0);v.count=P;for(let B=0;B<P;B++)Ct.position.set(w[B*3],w[B*3+1],w[B*3+2]),Ct.rotation.set(0,0,0),Ct.scale.setScalar(1+B*.045),Ct.updateMatrix(),v.setMatrixAt(B,Ct.matrix);v.instanceMatrix.needsUpdate=!0}let he=v=>Jt(ae,v),Pe=v=>Jt(Kt,v),Ze=[Wt(12165228,{roughness:1}),Wt(10849628,{roughness:1})],oe=Wt(13214780,{roughness:.7}),Ye=Wt(10127954,{roughness:.8}),Vn=new lr(.26,.5,3,8).rotateZ(Math.PI/2).scale(1,.86,1.15),En=(v,w)=>Bt(P=>{v.forEach(B=>{let V=Math.round(B.h/.42),rt=Math.max(2,Math.round(B.w/.95));for(let st=0;st<V;st++)for(let St=0;St<rt;St++)_(P,Vn,Ze[(st+St)%2],B.x-B.w/2+(St+.5)*B.w/rt+(st%2?.12:-.12),.2+st*.42,B.z-w)})},w),_n=(v,w,P,B)=>{let V=new pt,rt=new pt;_(V,Me(.14,9,.14),T,-v/2-.14,4.5,0),_(V,Me(.14,9,.14),T,v/2+.14,4.5,0),_(rt,Me(v,w,.16),I,0,0,0),[-.3,.3].forEach(St=>_(rt,Me(v,w*.1,.02),Ye,0,w*St,.1)),rt.name="p";let st=ne(rt);return V.add(st),V.position.set(P,0,B),V.userData.p=st,V.userData.tek=1,i.add(V),se.push(V),V},li=(v,w,P,B,V)=>{let rt=new pt,st=new pt;_(st,new Kn(B*.62,.13,6,36),y.k);for(let kt=0;kt<V;kt++)_(st,Me(B,.22,.2,B/2,0,0),y.k,0,0,0,0,0,kt*6.2832/V);_(st,J(.42,.42,.5,16),T,0,0,0,Math.PI/2);let St=ne(st);return St.position.set(0,w,-.35),rt.add(St),[-1,1].forEach(kt=>_(rt,Me(.32,Math.hypot(w,1.5)+.2,.3),y.a,kt*.75,w/2,-.75,0,0,kt*Math.atan2(1.5,w))),rt.position.set(v,0,P),rt.userData.d=St,rt.userData.tek=1,i.add(rt),se.push(rt),rt},le=v=>Zo(v),Un=null;function un(v,w){Un&&Gn(Un);let P=new pt,B=new pt,V=D(v);_(P,Me(.36,1.5,.36),T,-w,.75,0),_(P,Me(.3,1.1,.3),T,w,.55,0);let rt=6,st=St=>{let kt=new pt;for(let ye=0;ye<rt;ye++)_(kt,Me(w/rt-.01,.2,.16,St*(ye+.5)*w/rt,0,0),ye%2?T:oe);let Xt=ne(kt);return Xt.position.set(-St*w,1.05,0),P.add(Xt),Xt};P.userData.k=[st(1),st(-1)],P.position.set(0,V,v),i.add(P),Un=P}function is(v){Un&&Un.userData.k.forEach((w,P)=>{w.rotation.z=(P?-1:1)*v*1.35})}function ci(){Un&&Gn(Un),Un=null}function Fa(v){return tt.bag(i),q&&q.at(),q=F0(t,v),i.add(q.kok),q}let mr=()=>g<m?0:1.3+q.olcu.en*.95;function Pr(v,w,P,B,V){let rt=D(w)*.45,st=q.olcu,St=(g<m?2.4:1.9)+st.yuk,kt=4.8+st.L*1.12,Xt=v.fov*Math.PI/360,ye=Math.atan2(St,kt-st.L/2-.1),ce=ye-Math.atan(Math.tan(Xt)*(g<m?.72:.93)),Be=Math.sin(P),Ae=Math.cos(P),De=mr();v.position.set(Be*kt+Ae*De+(B||0),St+rt+(V||0),w+Ae*kt-Be*De);let dn=He(0,0,0).set(-Be*Math.cos(ce),-Math.sin(ce),-Ae*Math.cos(ce));v.lookAt(v.position.clone().add(dn)),v.updateMatrixWorld(!0)}function nn(v,w,P,B,V,rt){let st=r.fov*Math.PI/360,St=Math.tan(st),kt=g<m?.66:.8,Xt=(v+w)/2,ye=D(V),ce=null;for(let Be=Math.max(12,V-B+5.5);Be<46;Be+=.5){let Ae=B+Be,De=(g<m?5.6:4.6)+ye,dn=Math.atan2(De-ye,Ae-V)-Math.atan(St*(2*kt-1));ce={x:Xt,y:De,z:Ae,eg:dn},$n(ce);let We=Yf(v,P,B),Wn=Yf(w,P,B);if(We.x>g*.05&&Wn.x<g*.95&&We.y>m*.13)break}return ce}function $n(v){r.position.set(v.x,v.y,v.z),r.lookAt(v.x,v.y-Math.sin(v.eg),v.z-Math.cos(v.eg)),r.updateMatrixWorld(!0)}function Zi(v,w){return Math.max(1,(v.z-w)*Math.tan(r.fov*Math.PI/360)*g/m*.88)}function Pn(v){return Pr(s,v,0),s}function jn(v,w){let P=q.olcu,B=-.62+Math.sin(w*.16)*.22,V=(4.8+P.L*1.7)*(g<m?1.42:1);r.position.set(Math.sin(B)*V,1.3+P.yuk*.62,v-Math.cos(B)*V),r.lookAt(0,P.yuk*(g<m?1.35:1.05)+.3,v),r.updateMatrixWorld(!0)}let sr=new Pi(336,210),oa=new Yn(58,1.6,.5,300),rs=new ee(new kn(1,1),new Mn({map:sr.texture,fog:!1,depthTest:!1,depthWrite:!1}));rs.renderOrder=999,rs.visible=!1,rs.frustumCulled=!1,r.add(rs),i.add(r);let by=e.toneMappingExposure,$e={on:0,n:0,hz:0},qi=He(0,0,0),ss=He(0,0,0),Xf=He(0,0,0);function Tp(){e.toneMappingExposure=by*($e.kr?$e.on?.5:.68:g<m?$e.on?.85:.74:1)}S=Tp;function Sy(v,w,P){if($e.on=v,$e.kr=P,Tp(),$e.hz=0,rs.visible=!!v,q&&q.icGor(!!v,P),Ey(v&&q?q.icF:null,w),v||Object.values(tt.L||{}).forEach(B=>{B.g.visible=!0}),v&&w){let B=Math.tan(r.fov*Math.PI/360),V=g/m;rs.position.set(((w.x+w.w/2)/g*2-1)*B*V,(1-(w.y+w.h/2)/m*2)*B,-1),rs.scale.set(w.w/m*2*B,w.h/m*2*B,1)}}let Oa=null;function Ey(v,w){if(Oa&&Oa!==v&&r.remove(Oa),Oa=v||null,!v)return;let P=Math.tan(r.fov*Math.PI/360),B=g<m&&w?w.y+w.h+66:m*.23;v.position.set(0,(1-B/m*2)*P*(g<m?9:7),g<m?-9:-7),v.scale.z=g<m?1.9:1.4,r.add(v)}function Ty(v,w){Oa&&Oa.rotation.set(-.2+Math.max(-.03,Math.min(.08,w*.06)),Math.max(-.16,Math.min(.16,-v*.2)),0)}function Ay(v){q.kok.updateMatrixWorld(!0),qi.copy(q.goz),q.kule.localToWorld(qi),ss.copy(q.goz),ss.x+=10,ss.y+=Math.tan(Math.min(.9,v*.62))*10-(g<m?-.9:1.3),g<m&&(qi.y+=.35),q.kule.localToWorld(ss);let w=Math.tan(Math.min(.9,v*.62))*.8,P=-(g<m?-.9:1.3)+(ss.y-qi.y-w*12.5+(g<m?-.9:1.3))*.05,B=Math.atan2(ss.x-qi.x,-(ss.z-qi.z))*(g<m?.35:0);$e.hz||($e.y=qi.y,$e.e=P,$e.b=B,$e.k=w,$e.x=qi.x,$e.hz=1),$e.x+=(qi.x-$e.x)*.1,$e.y+=(qi.y-$e.y)*.07,$e.e+=(P-$e.e)*.04,$e.b+=Math.max(-.003,Math.min(.003,(B-$e.b)*.05)),$e.k+=Math.max(-.05,Math.min(.05,(w-$e.k)*.08)),Object.values(tt.L||{}).forEach(V=>{V.g.visible=V.p.distanceTo(qi)>7}),r.position.set($e.x,$e.y,qi.z),ss.set($e.x+Math.sin($e.b)*10,$e.y+$e.e+$e.k,qi.z-Math.cos($e.b)*10),r.lookAt(ss),r.updateMatrixWorld(!0)}function wy(v,w,P){P?Xf.copy(w):Xf.lerp(w,.06),oa.position.set(v.x,v.y-.35,v.z),oa.lookAt(Xf),oa.updateMatrixWorld(!0)}let qo=He(0,0,0);function Yf(v,w,P,B){B=B||r,qo.set(v,w,P).applyMatrix4(B.matrixWorldInverse);let V=-qo.z;return qo.applyMatrix4(B.projectionMatrix),{x:(qo.x+1)/2*g,y:(1-qo.y)/2*m,k:m/2/Math.tan(B.fov*Math.PI/360)/V,on:V>0}}let Kf=new Hl,Ap=new wt;function Ry(v,w,P,B){Ap.set(v/g*2-1,1-w/m*2),Kf.setFromCamera(Ap,B||r);let V=Kf.ray.origin,rt=Kf.ray.direction,st=rt.z<-.01?(P-V.z)/rt.z:60;return rt.y<0&&V.y+rt.y*st<.05&&(st=(.05-V.y)/rt.y),He(V.x+rt.x*st,V.y+rt.y*st,V.z+rt.z*st)}function Cy(v,w,P){kp(v),Zy(v,P||0),Ee(v),It(v),Na(v),Vf(v,w)}function ky(v){W.position.set(0,0,v),L.position.set(0,0,v);let w=34/1536,P=Math.round(v/w)*w;c.target.position.set(0,0,P-10),c.position.set(-15,27,P+9),q&&(q.kok.position.z=v),$e.on&&$e.n++%4===0&&(rs.visible=!1,q.icGor(!1),e.shadowMap.autoUpdate=!1,e.setRenderTarget(sr),e.render(i,oa),e.setRenderTarget(null),e.shadowMap.autoUpdate=!0,q.icGor(!0),rs.visible=!0),e.render(i,r)}let Dr=new Hr;Dr.background=new ie(8160909),Dr.environment=o,Dr.environmentIntensity=.5,Dr.fog=new Os(8160909,24,52),Dr.add(new Xs(16777215,7827818,1.5));let Ba=new Ys(16773852,2.6);Ba.position.set(6,11,-9),Ba.castShadow=!0,Ba.shadow.mapSize.set(1024,1024),Object.assign(Ba.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),Ba.shadow.normalBias=.04,Dr.add(Ba);{let v=new ee(new Gr(60,40).rotateX(-Math.PI/2),Wt(6055018,{roughness:.9}));v.receiveShadow=!0;let w=new ee(new ur(4.6,4.95,56).rotateX(-Math.PI/2).translate(0,.01,0),Wt(13214780,{roughness:.9}));w.receiveShadow=!0;let P=new ee(new Cn(4.55,4.55,.02,56),Wt(7042170,{roughness:.85}));P.receiveShadow=!0,Dr.add(v,w,P)}let Jo=new Yn(30,1,.5,120);function wp(v,w,P,B,V,rt,st){let St=v.width,kt=v.height;if(!St||!kt)return;let Xt=w.kok.parent;Dr.add(w.kok);let ye=w.kok.position.clone(),ce=w.kok.rotation.clone();w.kok.position.set(0,0,0),w.kok.rotation.set(0,0,0),st&&st(w.kok),w.kok.scale.setScalar(rt||1),Jo.aspect=St/kt;let Be=V||7+w.olcu.L*.85;Jo.position.set(Math.sin(P)*Be,B,-Math.cos(P)*Be),Jo.lookAt(0,V?w.olcu.tepe*.42:w.olcu.tepe*.46,0),Jo.updateProjectionMatrix();let Ae=Math.min(1,1e3/St);e.setPixelRatio(1),e.setSize(Math.round(St*Ae),Math.round(kt*Ae),!1),e.render(Dr,Jo),v.getContext("2d").drawImage(n,0,0,St,kt),w.kok.scale.setScalar(1),w.kok.position.copy(ye),w.kok.rotation.copy(ce),Dr.remove(w.kok),Xt&&Xt.add(w.kok)}let Hc=u1(t,e,o),Iy={basla:(v,w,P)=>Hc.basla(v,w,q,P),adim:Hc.adim,ciz:()=>Hc.ciz(g,m),bitir:Hc.bitir},Gc={},Rp=v=>[v.gv,v.nm,v.boya,v.tp,JSON.stringify(v.pr||0),v.aci,v.kit,v.pl,v.fk,v.fr,v.fs,v.ar,v.hr,JSON.stringify(v.hm||0)].join("|"),Py=v=>!!Gc[Rp(v)];function Dy(v,w){let P=Rp(w);if(!Gc[P]){let B=F0(t,Object.assign({sl:{}},w)),V=t.tuval(300,156);B.guncelle(0,0,.4),wp(V,B,w.aci||.95,1.6+B.olcu.yuk*.9,(w.yakin?3:4.4)+B.olcu.L*(w.yakin?1.05:1.42)),B.at(),Gc[P]=V}v.drawImage(Gc[P],-150,-78)}function Ly(v){let w=!1,P=()=>{w||(w=!0,v())};setTimeout(P,6e3);let B=["top","mk"].map(ft);e.compileAsync(i,r).then(P,P),B.forEach(V=>{V.visible=!1})}let zy={a:y.a,b:y.b,k:y.k,dm:T,kr:F,kz:N.kirmizi,bz:z},$E=window.BOSS,Ny=Wt(8094860,{roughness:.5,metalness:.4}),ii=null,Ha=[],Ps=v=>(v-190)*fe,Lr=v=>(400-v)*fe;function Uy(v,w){let P=zy[w[1]];if(w[0]==="k")_(v,it(w[4]*fe,w[5]*fe,w[6]*fe,.04),P,Ps(w[2]+w[4]/2),Lr(w[3]+w[5]/2),(w[7]||0)*fe);else if(w[0]==="d")_(v,J(w[4]*fe,w[4]*fe,w[5]*fe,24),P,Ps(w[2]),Lr(w[3]),(w[6]||0)*fe,Math.PI/2);else if(w[0]==="p"){let B=w[2].map(V=>[Ps(V[0]),Lr(V[1])]);ds.area(B.map(V=>new wt(V[0],V[1])))<0&&(B=B.reverse()),_(v,ze(Ne(B),w[3]*fe,w[3]>12?.05:.02),P,0,0,(w[4]||0)*fe)}else{let B=new sn(1,26,18).scale(w[4]*fe,w[5]*fe,w[5]*fe);_(v,B,P,Ps(w[2]),Lr(w[3]),0),[.35,.94].forEach(V=>[-1,1].forEach(rt=>{V>.9&&_(v,new Kn(w[5]*fe*.62,.06,6,24),y.k,Ps(w[2]+rt*w[4]*.78),Lr(w[3]),0,0,Math.PI/2)}))}}function Cp(v,w){let P=w.pr?w.pr.q.o:v.Q.govde,B=0;return P.forEach(V=>{let rt,st,St,kt,Xt;if(V[0]==="k")rt=V[2],st=V[3],St=rt+V[4],kt=st+V[5],Xt=V[6]/2+(V[7]||0);else if(V[0]==="d")rt=V[2]-V[4],St=V[2]+V[4],st=V[3]-V[4],kt=V[3]+V[4],Xt=V[5]/2+(V[6]||0);else if(V[0]==="p"){let ye=V[2].map(Be=>Be[0]),ce=V[2].map(Be=>Be[1]);rt=Math.min(...ye),St=Math.max(...ye),st=Math.min(...ce),kt=Math.max(...ce),Xt=V[3]/2+(V[4]||0)}else rt=V[2]-V[4],St=V[2]+V[4],st=V[3]-V[5],kt=V[3]+V[5],Xt=V[5];rt<w.px+w.r*.7&&St>w.px-w.r*.7&&st<w.py+w.r*.7&&kt>w.py-w.r*.7&&(B=Math.max(B,Xt))}),B}function Fy(v){Ip();let w=new pt,P=new pt,B=new pt;w.add(P),P.add(B),B.position.set(0,-Lr(300),0);let V=We=>{let Wn=new pt;return We.forEach(Hi=>Uy(Wn,Hi)),ne(Wn)},rt=v.Q.govde,st=[];for(let We=0;We<rt.length;We+=2)st.push(rt.slice(We,We+2));let St=st.map(We=>{let Wn=V(We);return B.add(Wn),Wn}),kt=v.L.map(We=>{if(We.yok)return null;let Wn=We.q.pv||[190,200],Hi=new pt,_i=V(We.q.o);return _i.position.set(-Ps(Wn[0]),-Lr(Wn[1]),0),Hi.add(_i),B.add(Hi),Hi}),Xt=v.Q.cek,ye=(Xt[2]+7)*fe,ce=Cp(v,v.H[v.H.length-1])*fe,Be=new pt,Ae=[-1,1].map(We=>{let Wn=_(Be,Me(1,ye*2,.16),Ny,0,0,.36);return Wn.castShadow=!0,Wn.userData.s=We,Wn}),De=new pt;[-1,1].forEach(We=>{_(De,Me(.2,ye*2+.4,.5),T,We*(ye+.1),0,.2),_(De,Me(ye*2+.4,.2,.5),T,0,We*(ye+.1),.2)}),_(De,Me(ye*2,ye*2,.06),F,0,0,.02);let dn=ne(De);Be.add(dn),Be.position.set(Ps(Xt[0]),Lr(Xt[1]),ce),B.add(Be),w.scale.setScalar(v.o*40),w.position.set(v.X,v.taban,v.z),i.add(w),ii={d:v,g:w,gv:P,ic:B,govde:St,par:kt,kn:Ae,kp:Be,r:ye,gel:0},kp(0)}function kp(v){for(let kt=Ha.length-1;kt>=0;kt--){let Xt=Ha[kt];(Xt.t+=v)<0||(Xt.v.y-=v*Xt.yc,Xt.m.position.addScaledVector(Xt.v,v),Xt.m.rotation.x+=Xt.w.x*v,Xt.m.rotation.z+=Xt.w.z*v,Xt.m.position.y<Xt.alt&&Xt.v.y<0&&(Xt.v.set(Xt.v.x*.4,0,Xt.v.z*.4),Xt.w.multiplyScalar(.3),Xt.yc=0,Xt.bat||(Xt.bat=Xt.t)),Xt.bat&&Xt.t>Xt.bat+.8&&(Xt.m.position.y-=v*1.6),Xt.t>3.4&&(Gn(Xt.m),Ha.splice(kt,1)))}if(!ii)return;let{d:w,g:P,gv:B,par:V,kn:rt,r:st}=ii;ii.gel=Math.min(1,ii.gel+v*.7),P.position.y=w.taban-(1-Er(0,1,ii.gel))*12,B.position.set(w.bx*fe,Lr(300)-w.by*fe,0),B.rotation.z=-w.ba,V.forEach((kt,Xt)=>{if(!kt)return;let ye=w.L[Xt],ce=ye.q.pv||[190,200];kt.position.set(Ps(ce[0]+ye.dx),Lr(ce[1]+ye.dy),0),kt.rotation.z=-ye.a});let St=st*(1-w.kapi*.86);rt.forEach(kt=>{kt.scale.x=St,kt.position.x=kt.userData.s*(st-St/2)})}function Vc(v,w,P){v.updateMatrixWorld(!0);let B=new Vi().setFromObject(v),V=B.getCenter(He(0,0,0)),rt=new pt;rt.position.copy(V),i.add(rt),rt.updateMatrixWorld(!0),rt.attach(v),Ha.push({m:rt,t:-(w||0)*.08,yc:P,alt:Math.min(V.y,(B.max.y-B.min.y)*.3+.2),v:He((V.x-ii.d.X)*.22,.7,.9),w:He(.35,0,-Math.sign(V.x-ii.d.X||1)*.4)})}function Oy(v){let w=ii.par[v];if(!w)return;let P=new Vi().setFromObject(w),B=P.getCenter(He(0,0,0));ii.par[v]=null,Vc(w,0,5),re(B.x,B.y,B.z+.8,1.6,null,12,.9),Lt(B.x,B.y,B.z+1,3,2,10521454,0,0,0,.3)}function By(){if(!ii)return;let v=0;ii.par.forEach(w=>{w&&Vc(w,v++,2.6)}),ii.govde.forEach(w=>Vc(w,v++,2.6)),Vc(ii.kp,v,2.6),Gn(ii.g),ii=null}function Ip(){ii&&(Gn(ii.g),ii=null),Ha.forEach(v=>Gn(v.m)),Ha=[]}function Hy(v,w,P){for(let B=0;B<26;B++)Et.push({x:v+(Zt()-.5)*4,y:w+(Zt()-.5)*2,z:P,vx:(Zt()-.5)*7,vy:5+Zt()*5,vz:1+Zt()*4,a:0,b:Zt()*3,va:0,vb:2,w:.34,h:.34,d:.08,om:2.4+Zt()*.6,c:"#E2B23C"})}let Zf={};function Gy(v){if(Zf[v])return Zf[v];let w=new pt,P=Wt({kirmizi:11030591,mavi:5010321,sari:12096074}[v],{roughness:.55});return _(w,new sn(.95,20,16).scale(1,1.12,1),P,0,1.75,0),_(w,new wn(.42,.6,14).rotateX(Math.PI),P,0,.72,0),[-1,1].forEach(B=>_(w,Me(.05,.75,.05),X,B*.28,.12,0,0,0,B*-.3)),Zf[v]=ne(w)}let qf=null;function Vy(v){if(!qf){let V=new pt,rt=Wt(10238764,{roughness:.6});_(V,J(.78,.78,1.9,22),rt),[-.62,.62].forEach(st=>_(V,J(.82,.82,.16,22),T,0,st,0)),_(V,J(.7,.7,.06,22),T,0,.95,0),_(V,ze(Ne([[-.42,-.34],[.42,-.34],[0,.42]]),.1,0),N.pirinc,0,.02,.8),_(V,Me(.08,.3,.06),N.siyah,0,.02,.87),_(V,Me(.08,.08,.06),N.siyah,0,-.22,.87),qf=ne(V)}let w=new pt,P=qf.clone(),B=new ee(_e,y.k);B.castShadow=!0,w.add(P,B),w.userData={b:P,kz:B},v.nes=w,i.add(w),se.push(w)}function Wy(v,w){let P=v.nes,B=v.git!==void 0?v.git:Math.max(0,Math.min(1,v.gel)),V=1-(1-B)*(1-B);P.visible=B>.01,P.position.set(v.x,v.y-(1-V)*(v.y+1.6),v.z),P.userData.b.rotation.z=Math.sin(w*11)*v.sal*.05,P.userData.kz.scale.set(1.5,Math.max(.05,v.y-.95),1.2),P.userData.kz.position.y=-.95-Math.max(.05,v.y-.95)/2}function Xy(v,w,P,B,V){let rt=new pt;_(rt,Me(v,w,.18),I,0,w/2,0),[.2,.5,.8].forEach(St=>_(rt,Me(v,.16,.08),T,0,w*St,.12)),_(rt,Me(.3,w+.3,.4),Ye,-V*(v/2-.15),w/2,.02);let st=ne(rt);return st.position.set(P,0,B),st.userData.tek=1,i.add(st),se.push(st),st}let la=new pt,Wc=new pt;_(la,J(.05,.07,3.6,8),T,0,1.8,0);{let v=new pt;for(let w=0;w<4;w++)_(v,new Cn(.34-w*.055,.34-(w+1)*.055,.42,12,1,!0).rotateZ(Math.PI/2),w%2?z:Wt(11556159,{side:ti}),.21+w*.42,0,0);Wc.add(ne(v))}Wc.position.y=3.5,la.add(Wc),la.visible=!1,i.add(la);let Jf=0;function Yy(v,w,P){la.visible=!!v,Jf=v,v&&la.position.set(-P,D(w),w)}let $f=[],Bi=null,jf=0;function Ky(v,w,P,B){let V=t.rng(v*313+11),rt=(Ae,De,dn,We,Wn,Hi,_i,as)=>{let zr=new ri(Ae,De,dn);return as&&zr.rotateZ(as),[zr.translate(We,Wn,Hi),_i]};$f=[];let st=pi([...[-1,1].flatMap(Ae=>[-1,1].map(De=>rt(.22,5,.22,Ae*1.1,2.5,De*1.1,"#5f4226"))),rt(3,.2,3,0,5,0,"#75532f"),rt(2.5,1.4,2.5,0,5.8,0,"#86653d"),[new wn(2.3,1.2,4).rotateY(Math.PI/4).translate(0,7.1,0),"#4a331d"],rt(.16,3.6,.16,0,2.4,1.12,"#5f4226",.6)]),St=pi([[new Cn(.9,1.6,5.4,8).translate(0,2.7,0),"#86653d"],[new wn(1.25,1.2,8).translate(0,6,0),"#4a331d"],rt(.8,1.5,.2,0,.75,1.5,"#2a1d12")]),kt=pi([[new wn(2.4,2.9,4).rotateY(Math.PI/4).translate(0,1.45,0),"#6d7048"],rt(.1,.7,.1,0,3.1,0,"#4f3820")]),Xt=pi([[-.9,.42],[0,.42],[.9,.42],[-.45,1.18],[.45,1.18],[0,1.94]].map(([Ae,De])=>[new Cn(.42,.42,2.4,9).rotateX(Math.PI/2).translate(Ae,De,0),De>1?"#7d5a34":"#6f4f2d"])),ye=[[],[],[],[]],ce=1;for(let Ae=-16;Ae>-w;Ae-=17+V()*9){let De=Math.floor(V()*4),dn=ce*(9.5+V()*4);ce=-ce,ye[De].push([dn,P(dn,Ae)-.05,Ae,1,-ce*(.3+V()*.5)])}[st,St,kt,Xt].forEach((Ae,De)=>{ye[De].length&&lt(Ae,h,ye[De])});let Be=pi([0,1,2,3].flatMap(Ae=>{let De=Ae*Math.PI/2;return[[new ri(.16,3,.12).translate(0,1.5,0).rotateZ(De),"#4f3820"],[new ri(.62,2.1,.05).translate(.38,1.8,0).rotateZ(De),"#a8987a"]]}));if(ye[1].forEach(Ae=>{let De=new ee(Be,h),dn=new pt;dn.position.set(Ae[0],Ae[1]+5.3,Ae[2]),dn.rotation.y=Ae[4],De.position.z=1.35,dn.add(De),O.add(dn),$f.push(De)}),B&&v>1){let Ae=yi(512,208,_i=>{_i.fillStyle=B[0]==="BOSS"?"#A97540":"#8F3F2C",_i.fillRect(0,0,512,208),_i.fillStyle="#CDB083",_i.textAlign="center",_i.font="900 84px Arial,sans-serif",_i.fillText(B[0],256,92),_i.font="900 52px Arial,sans-serif",_i.fillText(B[1],256,168,490)}),De=8.2,dn=-22,We=new pt,Wn=new ee(pi([rt(.2,3.4,.2,-1.2,1.7,-.1,"#6F4724"),rt(.2,3.4,.2,1.2,1.7,-.1,"#6F4724"),rt(4.1,1.75,.14,0,2.9,-.02,"#4a331d")]),h),Hi=new ee(new kn(3.9,1.58).translate(0,2.9,.07),new Li({map:Ae}));Hi.name="tabela",Hi.userData.tekD=1,We.add(Wn,Hi),We.position.set(De,P(De,dn),dn),We.rotation.y=-.3,O.add(We)}if(Bi&&(Bi.geometry.dispose(),i.remove(Bi),Bi=null),v>=3){let De=new An,dn=new Float32Array(270);De.setAttribute("position",new Hn(dn,3));let We={cam:[10126656,.16,.6,1.2],kanyon:[14859924,.09,.2,2.6],kar:[16777215,.13,1.1,.7],volkan:[10129034,.12,.5,.6],us:[12109528,.06,4.5,.6]}[$.bitki];Bi=new bl(De,new xo({color:We[0],size:We[1],transparent:!0,opacity:.7,depthWrite:!1})),Bi.userData={L:Array.from({length:90},()=>[V()*34,V()*13,V()*30]),H:We},Bi.frustumCulled=!1,i.add(Bi)}}function Zy(v,w){if($f.forEach(St=>{St.rotation.z-=v*(.25+Math.abs(w)*.4)}),la.visible){let St=Math.min(1,Math.abs(Jf)*1.3);Wc.rotation.set(0,Jf>0?0:Math.PI,-(1-St)*1.35+Math.sin(jf*2.2)*.05)}if(!Bi)return;jf+=v;let{L:P,H:B}=Bi.userData,V=Bi.geometry.attributes.position,rt=r.position.z,st=(St,kt)=>(St%kt+kt)%kt;Bi.userData.x=(Bi.userData.x||0)+v*(w*6-B[3]*.5),P.forEach((St,kt)=>{V.setXYZ(kt,st(St[0]+Bi.userData.x,34)-17,st(St[1]-jf*B[2],13),rt-5-st(St[2]+rt,30))}),V.needsUpdate=!0}return n.addEventListener("webglcontextlost",v=>{v.preventDefault(),document.getElementById("hata").style.display="flex"}),{sahneKok:i,filo:tt,icAc:Sy,icKam:Ay,icFzYon:Ty,dronKam:wy,dereKoy:Uc,deneme:Iy,resimVar:Py,topAl:Ge,topRenk:ue,halka:H,isaret:nt,robotDagil:Rt,hazirla:Ly,kayma:mr,boyut:C,bolumKur:Ut,tankTak:Fa,get tank(){return q},get dev(){return Ri},kamera:r,duragan:Pn,durus:Pr,menuKam:jn,ekran:Yf,isin:Ry,hedefKur:mt,hedefSil:_t,hedefCiz:gt,rayTakim:Ot,ipTakim:Gt,kutuTakim:me,takimGit:Fc,sandikKoy:ge,kutukKoy:yn,projektor:Lc,dusecek:zc,askerCam:nn,askerKoy:$n,askerEn:Zi,dronTakip:Hf,fkRenk:jh,sandikSil:Zo,devKur:Gf,devYik:Wf,parcala:re,duman:Lt,mermiAl:ft,mermiKoy:ht,nisanCiz:he,izCiz:Pe,yuk:D,siperTakim:En,plakaKoy:_n,kapiKoy:Xy,bossKoy:Fy,bossOn:Cp,bossDok:Oy,bossYik:By,altinSac:Hy,ruzgarKoy:Yy,carkKoy:li,nesneSil:le,bariyer:un,bariyerAc:is,bariyerSil:ci,adim:Cy,ciz:ky,olc:E,garajCiz:wp,heliDene:v=>F0(t,v),resim:Dy,geriDon:M,temizle:de,bilgi:()=>({kal:u,cagri:e.info.render.calls,ucgen:e.info.render.triangles,geo:e.info.memory.geometries,doku:e.info.memory.textures})}}var dt=function(n){return document.getElementById(n)},$t=window.CIZ,mi=window.BOSS,bn=Math.PI*2,en=Math.random,es=window.TK_DENE||"",hf=es+"tk_kayit",k1=es+"tk_kayit_yedek",I1="tk_ayar";function pc(){return{v:1,kz:0,hc:0,bol:1,yl:{},gv:1,nm:0,hz:0,sl:{},by:{orman:1},sb:"orman",th:0,tm:0,bs:{},dn:{lz:0,bd:0,rb:0},pr:{},ar:{}}}function ir(n){try{return JSON.parse(localStorage.getItem(n))}catch{return null}}function pn(n,t){return n=Math.floor(+n),n>0?Math.min(n,t):0}function As(n,t){if(!t||typeof t!="object")return n;var e=pc();return["kz","hc","th","tm"].forEach(function(i){e[i]=Math.max(pn(n[i],1e8),pn(t[i],1e8))}),e.bol=Math.max(1,pn(n.bol,9999),pn(t.bol,9999)),e.gv=Math.max(1,pn(n.gv,6),pn(t.gv,6)),e.nm=Math.max(pn(n.nm,mc),pn(t.nm,mc)),e.hz=Math.max(pn(n.hz,gc),pn(t.hz,gc)),ff.forEach(function(i){((n.sl||{})[i.id]||(t.sl||{})[i.id])&&(e.sl[i.id]=1)}),Object.keys($t.BOYA).forEach(function(i){((n.by||{})[i]||(t.by||{})[i])&&(e.by[i]=1)}),[n.yl||{},t.yl||{}].forEach(function(i){Object.keys(i).forEach(function(r){/^\d{1,4}$/.test(r)&&(e.yl[r]=Math.max(e.yl[r]||0,pn(i[r],3)))})}),mi.SIRA.forEach(function(i){var r=Math.max(pn((n.bs||{})[i],9999),pn((t.bs||{})[i],9999));r&&(e.bs[i]=r)}),e.dn=sp(n.dn,t.dn),e.pr=tp(n.pr,t.pr),e.ar=np(n.ar,t.ar),e.sb=e.by[t.sb]?t.sb:e.by[n.sb]?n.sb:"orman",e}var mc=12,gc=10,ff=[{id:"mk",ad:"Makineli",p:160,gv:2,y:"Sen ate\u015F ederken o da ate\u015F eder."},{id:"rk",ad:"Roketatar",p:400,gv:3,y:"D\xFC\u011Fmeye bas: 4 roket hedefini kendi bulur."},{id:"hv",ad:"Havan topu",p:750,gv:4,y:"D\xFC\u011Fmeye bas: yan yana duran tahtalar\u0131 birden vurur."},{id:"dr",ad:"Dron",p:1300,gv:5,y:"Hedefe u\xE7ar, ate\u015F eder, \xF6ne g\xF6zc\xFC gider."},{id:"ry",ad:"Ray topu",p:2200,gv:6,y:"Mermin tahtay\u0131 deler, arkadakini de vurur."}],ts=[null,{ad:"Kar Leopar\u0131",p:2500,y:"H\u0131zl\u0131d\u0131r, karda daha da h\u0131zlan\u0131r."},{ad:"\xC7\xF6l Akrebi",p:3500,y:"Uzun namlu: ni\u015Fan \xE7izgisi \xE7ok uzar, mermi g\xFC\xE7lenir."},{ad:"Nehir Timsah\u0131",p:4500,y:"Tepelerde az sallan\u0131r, yana \xE7abuk ka\xE7ar."},{ad:"F\u0131rt\u0131na Kartal\u0131",p:6e3,y:"En \xE7abuk dolduran tank. Makinelisi iki kat g\xFC\xE7l\xFC."},{ad:"Da\u011F Ejderi",p:8e3,y:"\u0130ki kalkan fazla. Mermisi en g\xFC\xE7l\xFC olan."}],cS=["","\xC7elik","G\xFC\xE7lendirilmi\u015F","Efsane"],yc={db:{ad:"Dozer b\u0131\xE7a\u011F\u0131",p:[900,1600,2600],y:["Yola k\xFCt\xFCkler \xE7\u0131kar: it, yoldan at, alt\u0131n kazan.","Di\u015Fli b\u0131\xE7ak: daha \xE7ok ve kal\u0131n k\xFCt\xFCk, daha \xE7ok alt\u0131n.","Kanatl\u0131 b\u0131\xE7ak: kocaman kayalar\u0131 da iter."]},kp:{ad:"Kar paleti",p:[900,1600,2600],y:["Geni\u015F palet: yana daha \xE7abuk ka\xE7ars\u0131n.","\xC7elik pen\xE7eler: karda kaymaz, h\u0131zlan\u0131r.","En geni\u015F palet: yana en \xE7abuk ka\xE7an tank."]},zh:{ad:"Ek z\u0131rh",p:[1100,1900,3e3],y:["Kalkan\u0131n 4 olur.","\xC7ift s\u0131ra z\u0131rh: kalkan\u0131n 5 olur.","Alt\u0131n kenarl\u0131 z\u0131rh: kalkan\u0131n 6 olur."]},pj:{ad:"Projekt\xF6r",p:[800,1400,2300],y:["Merminin d\xFC\u015Fece\u011Fi yeri sar\u0131 halkayla g\xF6sterir.","\u0130kiz projekt\xF6r: hedefi tutturunca halka ye\u015Fil olur.","D\xF6rtl\xFC projekt\xF6r: en uzun ni\u015Fan \xE7izgisi, en geni\u015F \u0131\u015F\u0131k."]},mt:{ad:"Motor",p:[1e3,1700,2800],y:["\u0130ki egzoz: tank h\u0131zlan\u0131r.","Turbo fan: daha h\u0131zl\u0131.","\xC7ift t\xFCrbin: en h\u0131zl\u0131 tank."]},rd:{ad:"Radar",p:[1e3,1800,2900],y:["Her durakta bir hedefi i\u015Faretler: ona vuru\u015Fun g\xFC\xE7l\xFC.","\xC7anak radar: 2 hedef i\u015Faretler, vuru\u015Fun daha g\xFC\xE7l\xFC.","\xDC\xE7 panelli radar: 3 hedef i\u015Faretler, dronlar en \xE7abuk."]}},ta=["db1","kp1","t1","zh1","pj1","db2","t2","mt1","rd1","kp2","zh2","t3","pj2","db3","mt2","t4","rd2","kp3","zh3","pj3","t5","mt3","rd3"];function Ca(n){return U.gv>=(n[0]==="t"?6:3)&&ta.indexOf(n)<=U.pr.n}function uS(n){return n[0]==="t"||+n[2]==1||U.pr[n.slice(0,2)]>=+n[2]-1}function P1(n){return n[0]==="t"?!!U.pr.ac[n[1]]:U.pr[n.slice(0,2)]>=+n[2]}function D1(n){return n[0]==="t"?0:yc[n.slice(0,2)].p[+n[2]-1]}function Q0(n){return n[0]==="t"?ts[+n[1]].ad:cS[+n[2]]+" "+yc[n.slice(0,2)].ad.toLocaleLowerCase("tr")}function tp(n,t){n=n||{},t=t||{};var e={n:Math.max(pn(n.n,1e6),pn(t.n,1e6)),fn:Math.max(pn(n.fn,1e6),pn(t.fn,1e6)),fa:pn(t.fa===void 0?n.fa:t.fa,1),fr:pn(t.fr===void 0?n.fr:t.fr,11),ac:{},tp:0,ia:n.ia||t.ia?1:0};Object.keys(yc).forEach(function(s){e[s]=Math.max(pn(n[s],3),pn(t[s],3))});for(var i=1;i<ts.length;i++)((n.ac||{})[i]||(t.ac||{})[i])&&(e.ac[i]=1);var r=t.tp===void 0?n.tp:t.tp;return e.tp=e.ac[r]?+r:0,e}var Oo=[0,3,6,9],L1=["H\u0131zl\u0131 gider, kocaman f\xFCzesi bir s\xFCr\xFC hedefi birden vurur.","F\xFCzesi daha \xE7abuk dolar.","Turbo motor: daha da h\u0131zl\u0131.","\xC7ift f\xFCze: iki yeri birden vurur!"];function df(){return U.pr.fn>=Oo[0]}function Rr(){return df()&&Rf()==="fk"}function xc(){return Oo.filter(function(n){return U.pr.fn>=n}).length-1}function Cr(n){return U.pr.tp===n&&U.gv>=6}function ep(){return!!b&&K1(b.b,b.gr)===2}function f1(){return(gn()?wi[gn()].hiz+.12*U.ar.m.mo:Rr()?xc()>1?.32:.24:0)+1+.07*U.pr.mt+(Cr(1)?.1:0)+(ep()?.05*Math.max(0,U.pr.kp-1)+(Cr(1)?.12:0):0)}function hS(){return(gn()?wi[gn()].yan+.1*U.ar.m.mo:Rr()?.15:0)+1+.15*U.pr.kp+(Cr(3)?.25:0)}function Ia(){return 3+U.pr.zh+(Cr(5)?2:0)+(gn()==="na"?2:0)}function fS(){return(gn()?wi[gn()].vur:Rr()?1.35:1)*(Cr(5)?1.2:Cr(2)?1.1:1)}var wi={ke:{ad:"Ke\u015Fif helikopteri",hiz:.5,yan:.45,vur:.95,dol:.6,fz:3,yr:6,iz:1.5,y:"En h\u0131zl\u0131s\u0131. Tepesindeki kamera k\xFCresiyle ni\u015Fan \xE7izgisi \xE7ok uzun."},sa:{ad:"Sald\u0131r\u0131 helikopteri",hiz:.34,yan:.25,vur:1.4,dol:.66,fz:4,yr:6,iz:1,y:"En g\xFC\xE7l\xFC ate\u015F. Dar g\xF6vde, arka arkaya iki koltuk, f\xFCze kanatlar\u0131."},na:{ad:"Nakliye helikopteri",hiz:.18,yan:.1,vur:1.15,dol:.8,fz:3.6,yr:7.5,iz:1,y:"\u0130ki pervaneli dev. 2 kalkan fazla, sand\u0131klardan iki kat alt\u0131n."}},wf=["ke","sa","na"],Bo={mk:{ad:"Yan makineliler",p:[500,1100],y:["ATE\u015E bas\u0131l\u0131yken iki yandan da atar.","\xC7ift namlulu makineliler: iki kat g\xFC\xE7l\xFC.","Makineliler tam g\xFC\xE7te!"]},fz:{ad:"F\xFCze ask\u0131s\u0131",p:[600,1300],y:["\u0130ki f\xFCze: iki yeri birden vurur.","D\xF6rt f\xFCze tak\u0131l\u0131: daha \xE7abuk dolar.","Ask\u0131lar dopdolu!"]},mo:{ad:"Pervane motoru",p:[500,1100],y:["B\xFCy\xFCk egzoz: daha h\u0131zl\u0131 u\xE7ar.","Fazladan kanat ve turbo: en h\u0131zl\u0131 u\xE7u\u015F.","Motor en g\xFC\xE7l\xFC h\xE2linde!"]}},H0=["G\xF6vde","Pervane","F\xFCze ask\u0131s\u0131"],dS={dik:2,renk:4,sira:4,ip:4,cik:4,balon:4,ray:5,siper:5,karma:5,kalkan:5,donen:5,gecit:5,araba:6},pS=19,G0=[[0,"Acemi pilot"],[3,"Pilot"],[8,"Usta pilot"]];function np(n,t){n=n||{},t=t||{};var e=function(o){return t[o]===void 0?n[o]:t[o]},i=function(o){return Math.min(1e6,Math.max(+n[o]||0,+t[o]||0))},r={v:{},m:{},p:{},t:i("t"),g:Math.floor(i("g")),r:pn(e("r")===void 0?3:e("r"),11),u:Math.max(pn(n.u,1e6),pn(t.u,1e6))};wf.forEach(function(o){((n.v||{})[o]||(t.v||{})[o])&&(r.v[o]=1),r.p[o]=Math.max(pn((n.p||{})[o],3),pn((t.p||{})[o],3))}),Object.keys(Bo).forEach(function(o){r.m[o]=Math.max(pn((n.m||{})[o],2),pn((t.m||{})[o],2))});var s=e("h"),a=e("s");return r.v[s]&&(r.h=s),wi[e("hd")]&&(r.hd=e("hd")),(a==="tank"||a==="fk"||r.v[a])&&(r.s=a),r}function z1(){return wi[U.ar.hd]&&!U.ar.v[U.ar.hd]?U.ar.hd:wf.filter(function(n){return!U.ar.v[n]})[0]||""}function N1(n){U.ar.t=Math.min(U.ar.t+n,U.ar.g+3);var t=z1();if(!t||U.ar.t-U.ar.g<.999)return"";U.ar.g++;var e=U.ar.p[t]=Math.min(3,(U.ar.p[t]||0)+1),i=H0[e-1];return b.prc=[t,e,i],e>=3&&(U.ar.v[t]=1,rf=t),i}var rf="",ip=0;function Rf(){return U.ar.s||(U.pr.fa?"fk":"tank")}function gn(){var n=Rf();return!ip&&wi[n]?n:""}function Uo(){return U.ar.v[U.ar.h]?U.ar.h:wf.filter(function(n){return U.ar.v[n]})[0]}function ws(n){U.ar.s=n,wi[n]&&(U.ar.h=n),U.pr.fa=n==="fk"?1:0}function rp(){return["tank",Uo(),df()?"fk":""].filter(Boolean)}function U1(){var n=rp();return n[(n.indexOf(Rf())+1)%n.length]}function mS(n){return wi[n]?"Helikopter":n==="fk"?"Kamyon":"Tank"}function Pa(){return Rr()||!!gn()}function Cf(){return gn()?U.ar.r:U.pr.fr}function sf(){return U.ar.u>=G0[2][0]?2:U.ar.u>=G0[1][0]?1:0}var d1=[[0,"Acemi Ni\u015Fanc\u0131"],[60,"Ni\u015Fanc\u0131"],[200,"Keskin G\xF6z"],[450,"Usta Ni\u015Fanc\u0131"],[900,"Tank Kaptan\u0131"],[1600,"Demir Komutan"],[3e3,"Efsane Komutan"]];function F1(n){return Math.round(60*Math.pow(1.35,n)/10)*10}function O1(n){return Math.round(50*Math.pow(1.4,n)/10)*10}function rr(n){return Math.pow(1.22,n)}function gS(n){return .85*Math.pow(.915,n)}function ea(){return Math.max(0,U.kz-U.hc)}var yS=[700,1300,2200,0];function B1(){var n=d1[0],t=null;return d1.forEach(function(e){U.th>=e[0]?n=e:t||(t=e)}),{ad:n[1],sonra:t}}var H1=es+"tk_boss",U=As(As(pc(),As(As(pc(),ir(k1)),ir(hf))),{bs:ir(H1)||{},sb:(ir(hf)||{}).sb}),V0=es+"tk_dron";function sp(n,t){return n=n||{},t=t||{},{lz:Math.max(pn(n.lz,3),pn(t.lz,3)),bd:n.bd||t.bd?1:0,rb:Math.max(pn(n.rb,1e6),pn(t.rb,1e6))}}U.dn=sp(U.dn,ir(V0));var W0=es+"tk_parca";U.pr=tp(U.pr,ir(W0)||void 0);var X0=es+"tk_arac";U.ar=np(U.ar,ir(X0)||void 0);function xS(){U.pr.ia||(U.pr.ia=1,Object.keys(U.pr.ac).forEach(function(n){U.kz+=ts[n].p}),Ti())}xS();es&&(U.kz=Math.max(U.kz,U.hc+9e4),U.pr.n=Math.max(U.pr.n,30),U.pr.fn=Math.max(U.pr.fn,9),U.sl.dr=1,U.dn.bd=1,U.ar.v.ke=U.ar.v.sa=1,U.ar.v.na||(U.ar.p.na=Math.max(2,U.ar.p.na)));function Ti(){try{U=As(As(pc(),ir(hf)),U);var n=JSON.stringify(U);localStorage.setItem(hf,n),localStorage.setItem(k1,n),localStorage.setItem(H1,JSON.stringify(U.bs)),U.dn=sp(U.dn,ir(V0)),localStorage.setItem(V0,JSON.stringify(U.dn)),U.pr=tp(ir(W0),U.pr),localStorage.setItem(W0,JSON.stringify(U.pr)),U.ar=np(ir(X0),U.ar),localStorage.setItem(X0,JSON.stringify(U.ar))}catch{}}var G1=es+"tk_ad",Ni=Object.assign({ad:{},pl:{},g:{}},ir(G1)||{});function ap(){try{localStorage.setItem(G1,JSON.stringify(Ni))}catch{}}function V1(n){return Ni.ad[n]||(n?ts[n].ad:$t.GOVDE[U.gv].ad)}var on=Object.assign({ses:1,muzik:!0,kum:"joy",ogr:0,goz:0},ir(I1)||{});function Yo(){try{localStorage.setItem(I1,JSON.stringify(on))}catch{}}var tn=null,oc,vc,pf,Y0,vS=[0,.28,.6];function Nn(){if(tn){tn.state!=="running"&&tn.resume();return}try{tn=new(window.AudioContext||window.webkitAudioContext)}catch{return}oc=tn.createGain(),oc.connect(tn.destination),vc=tn.createGain(),vc.connect(oc),pf=tn.createGain(),pf.connect(oc),Y0=tn.createBuffer(1,tn.sampleRate,tn.sampleRate);for(var n=Y0.getChannelData(0),t=0;t<n.length;t++)n[t]=en()*2-1;op()}function op(){tn&&(oc.gain.setTargetAtTime(vS[on.ses],tn.currentTime,.08),vc.gain.setTargetAtTime(on.muzik?.5:0,tn.currentTime,.15))}function Xn(n,t,e,i,r,s,a){var o=tn.createOscillator(),l=tn.createGain();o.type=i,o.frequency.setValueAtTime(n,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+e),o.connect(l),l.connect(s||pf),l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(r,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+e),o.start(t),o.stop(t+e+.03)}function Yi(n,t,e,i,r){var s=tn.createBufferSource(),a=tn.createBiquadFilter(),o=tn.createGain();s.buffer=Y0,s.loop=!0,a.type="lowpass",a.frequency.setValueAtTime(i,n),a.frequency.exponentialRampToValueAtTime(Math.max(60,i*.25),n+t),s.connect(a),a.connect(o),o.connect(r||pf),o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(1e-4,n+t),s.start(n,en()*.5),s.stop(n+t+.03)}var _S={kf:function(n){Yi(n,.42,.42,1500),Xn(210,n,.26,"triangle",.28,null,85)},gelis:function(n){Yi(n,2.6,.16,420)},parti:function(n){[523,659,784,1047,784,880,1047,1319,698,880,1047,1397,1319,1175,1047,988,523,659,784,1047,1319,1175,1047,1568].forEach(function(t,e){Xn(t,n+e*.19,.3,"triangle",.2),e%2===0&&Xn(t/2,n+e*.19,.36,"sine",.12)}),[523,659,784,1047].forEach(function(t){Xn(t,n+24*.19,1.5,"triangle",.13)})},tb:function(n){Yi(n,.12,.24,1700),Xn(320,n,.1,"triangle",.16,null,140)},top:function(n){Yi(n,.32,.55,900+U.nm*20),Xn(130-U.gv*8,n,.3,"triangle",.6,null,42)},mk:function(n){Yi(n,.06,.14,2200)},roket:function(n){Yi(n,.7,.3,1800)},havan:function(n){Xn(90,n,.35,"sine",.7,null,45),Yi(n,.2,.3,500)},tik:function(n){Xn(240,n,.09,"square",.1),Yi(n,.08,.3,1500)},kir:function(n){Yi(n,.22,.55,2600),Yi(n+.05,.2,.35,1300),Xn(170,n,.12,"square",.13,null,80)},buyuk:function(n){Yi(n,1.1,.7,1500),Xn(95,n,.8,"triangle",.6,null,35);for(var t=0;t<6;t++)Yi(n+.12+t*.11,.12,.3,2400)},tam:function(n){Xn(880,n,.12,"sine",.2),Xn(1318,n+.08,.2,"sine",.18)},celik:function(n){Xn(620,n,.22,"triangle",.16),Xn(930,n,.16,"sine",.1)},yanlis:function(n){Xn(200,n,.16,"sine",.25)},yumus:function(n){Yi(n,.3,.4,700),Xn(120,n,.18,"sine",.3,null,70)},lazer:function(n){Xn(330,n,.8,"sine",.07,null,392),Xn(495,n,.8,"sine",.04,null,588)},al:function(n){[196,294,392,587].forEach(function(t,e){Xn(t,n+e*.09,.32,"triangle",.26)}),Yi(n,.15,.4,1200)},bitis:function(n){[392,392,523,659,523,659,784].forEach(function(t,e){Xn(t,n+e*.13,.3,"triangle",.26),Xn(t/2,n+e*.13,.3,"square",.05)})}};function xe(n){tn&&on.ses&&tn.state==="running"&&_S[n](tn.currentTime)}var On={t:0,a:0,ac:!1,r:null};function MS(n){if(tn){var t=$t.rng(n*77+5),e=[0,3,5,7,10];On.m=[];for(var i=0;i<32;i++)On.m.push(i%2&&t()<.55||t()<.25?null:e[Math.floor(t()*5)]);On.k=[98,110,87,104][n%4],On.a=0,On.t=tn.currentTime+.1,On.ac=!0}}function p1(n,t,e,i){var r=tn.createOscillator(),s=tn.createGain();r.type="triangle",r.frequency.setValueAtTime(n,t),r.connect(s),s.connect(vc),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(i,t+e*.4),s.gain.linearRampToValueAtTime(1e-4,t+e),r.start(t),r.stop(t+e+.03)}function bS(){if(!(!tn||!On.ac||!on.muzik||!on.ses||tn.state!=="running"))for(On.t<tn.currentTime-.5&&(On.t=tn.currentTime+.05);On.t<tn.currentTime+.22;){var n=On.a,t=On.k*Math.pow(2,[0,0,-4,-2][Math.floor(n/16)%4]/12);n%16===0&&(p1(t*2,On.t,3.6,.05),p1(t*3,On.t,3.6,.035));var e=On.m[n%32];e!==null&&(Math.floor(n/32)%2||n%2===0)&&Xn(On.k*2*Math.pow(2,e/12),On.t,.24,"triangle",.13,vc),On.t+=.155,On.a++}}var W1=dt("sahne"),j=h1(W1,$t),fn=1,Rn=1,mf="";function X1(){fn=innerWidth,Rn=innerHeight,j.boyut(fn,Rn),cn==="garaj"&&Tc(1)}function SS(){return JSON.stringify([U.gv,U.nm,U.sb,U.sl,U.dn.lz,U.dn.bd,$r()])}function $r(){var n=U.pr;return{tp:U.gv>=6?n.tp:0,pr:{db:n.db,kp:n.kp,zh:n.zh,pj:n.pj,mt:n.mt,rd:n.rd},kit:b&&b.gr?b.gr.kit:void 0,pl:Ni.pl[U.gv>=6?n.tp:0]||"",fk:Rr()?1:0,fr:n.fr,fs:xc(),ar:gn(),hr:gn()?U.ar.r:0,hm:gn()?U.ar.m:0}}var _c="",m1="";function ks(){var n=SS();if(_c!==n){_c=n;var t=JSON.stringify([U.sl.dr,U.dn.lz,U.dn.bd]);if(j.tankTak(Object.assign({gv:U.gv,nm:U.nm,sl:U.sl,boya:U.sb},$r())),cn==="oyun"&&m1===t)return j.tank;m1=t,j.filo.kur(U.sl.dr?U.dn.lz:-1,U.dn.bd),cn==="oyun"&&b&&j1()}return j.tank}function lp(n,t,e,i){var r=n+"|"+t+"|"+e;if(mf===r){j.temizle();return}mf=r,j.bolumKur(n,t,e,i,mi.tabela(t))}var cn="menu",b=null,Te=0,Oe=0,In=1,ES=42,Ai=26,wc=18,gf=7.2,Da=17,Rc=4.2,Ui={ileri:0,geri:0,ksol:0,ksag:0,yuk:0,asa:0,sol:0,sag:0,ates:0},mn=0,dr=0,No=0,g1=0,Mc=3,ei=0,uc=0,hc=0,sc=0,ac=0,Jr=0,nr=.08,yf=0,af=0,vi=!1,y1=0,x1=0,Vo=0,Wo=0,Rs=0,xf=0;var Fi=[];function za(){return j.kamera.position.clone()}var ni=za(),bc=za(),Y1=za(),Oi={x:0,y:0,p:null},Je={x:0,y:0,p:null};function cp(n){return Math.max(-1,Math.min(1,n))}function up(){return cp((Ui.ileri?1:0)-(Ui.geri?1:0)+Oi.y)}function hp(){return cp((Ui.ksag?1:0)-(Ui.ksol?1:0)+Oi.x)}var ra={kar:{ad:"Karl\u0131 yol",tn:2,kit:"zincir",tank:1,ipucu:"Yol kaygan. Kaymayan bir \u015Fey laz\u0131m!",renk:"#DCE5EA"},col:{ad:"\xC7\xF6l yolu",tn:1,kit:"filtre",tank:2,ipucu:"Kum motora doluyor. Kumu tutan bir \u015Fey laz\u0131m!",renk:"#D9A869"},dere:{ad:"Dere yolu",tn:0,kit:"snorkel",tank:3,ipucu:"Yolu dereler kesiyor. Suda nefes alan bir \u015Fey laz\u0131m!",renk:"#7FA7B4"}},v1={zincir:"Kar zinciri",filtre:"Kum filtresi",snorkel:"\u015Enorkel"};function kf(n){return n>=8&&!!U.sl.dr&&!mi.bossMu(n)&&n%4===2}function K0(n){var t=Object.keys(ra),e=Math.floor(n/4),i=e%3,r=e%2;return[0,1].map(function(s){var a=s===r;return{ar:t[(i+s)%3],zor:a,D:TS(n,a)}})}function TS(n,t){var e=mi.duraklar(n,$t.rng),i=e.length-1;return(t?[1,2,i-1]:[Math.max(1,i-2)]).forEach(function(r){r>0&&r<i&&(e[r]="robot")}),e}function AS(n){return n.filter(function(t){return t==="robot"}).length}function fp(){var n=b&&b.gr;return!!n&&(n.kit===ra[n.ar].kit||Cr(ra[n.ar].tank))}function of(n){return!!(b&&b.gr&&b.gr.ar===n&&!fp())}function K1(n,t){return t?ra[t.ar].tn:Ho(n)}function Ho(n){return Math.floor((n-1)/3)%$t.TEMA.length}function wS(n){return 1+.17*Math.min(n-1,60)}var _1=["kale","cark","gemi","ucak","robot"];function RS(n){var t=mi.duraklar(n,$t.rng);if(n>=6){var e=mi.bossMu(n)||!mi.haber(n)?1:2,i=t.length-1;i>3&&(e=Math.max(e,1+n%2)),t[e]="robot",n>=20&&i>3&&(t[i-1]="robot")}return t}function vf(){return rr(U.nm)*(U.sl.ry?1.3:1)}var Z1=.35;function CS(n){return Math.min(5,Math.floor(U.dn.rb/4),Math.floor((n-6)/4))}var dp={kirmizi:"KIRMIZI",mavi:"MAV\u0130",sari:"SARI",yesil:"YE\u015E\u0130L"};function wr(n){var t=-b.sx,e=j.duragan(t),i=j.tank.olcu,r=Math.max(Rn*.17,96),s=t-n,a=j.kayma(),o=j.isin(fn*.955,r,s,e),l=j.isin(fn*.045,r,s,e),c=q1(e),h=j.isin(fn/2,c.y0-Rn*.012,s,e),d=a?j.isin(Math.min(fn*.5,c.x1+fn*.012),Rn*.4,s,e).x:0,f=Math.max(-13,l.x),u=Math.min(13,o.x);return{tx0:f,x0:a?d:f,x1:u,y1:Math.min(12,o.y),y0:a?.15:Math.max(.15,h.y),z:s}}function q1(n){var t=j.tank.olcu,e=-b.sx,i=j.yuk(-b.sx),r=1e9,s=-1e9,a=1e9;return[-1,1].forEach(function(o){[-.35,.5].forEach(function(l){[[.35,1.1],[1,.8]].forEach(function(c){var h=j.ekran(o*t.en*c[1],t.tepe*c[0]+i,e+l*t.L,n);r=Math.min(r,h.x),s=Math.max(s,h.x),a=Math.min(a,h.y)})})}),{x0:r,x1:s,y0:a}}function lc(n,t,e){for(var i=j.duragan(-b.sx),r=q1(i),s=[],a=0,o=[14.5,17.5,20.5].map(wr);s.length<n&&a<2500;){a++;var l=o[Math.floor(e()*3)],c={x:l.tx0+t+e()*(l.x1-l.tx0-2*t),z:l.z-e()*1.2};c.y=t+.35+e()*Math.max(.2,l.y1-2*t-.35);var h=j.ekran(c.x,c.y,c.z,i),d=a>1200?.92:1.14;c.ex=h.x,c.ey=h.y,c.er=t*h.k,!(c.ey+c.er*.8>r.y0&&c.ex+c.er*.8>r.x0&&c.ex-c.er*.8<r.x1)&&s.every(function(f){return Math.hypot(f.ex-c.ex,f.ey-c.ey)>(f.er+c.er)*d})&&s.push(c)}return s}function J1(){var n=b.b,t=b.D[b.di],e=$t.rng(n*131+b.di*37+3),i=wS(n),r=[],s=["yuvarlak","kare","kalkan"],a=fn<Rn*.62,o=Math.max(1.12,1.5-n*.012)*(a?.88:1)*(1+(U.gv-1)*.035),l;b.gorev=null,b.tip=t,b.duvar=[],b.donen=null,b.dv=0,b.rz=mi.ruzgar(n,b.di,t,$t.rng),j.ruzgarKoy(b.rz,-b.sx-j.tank.olcu.L*.5-2.6,j.tank.olcu.en+Mc+1);function c(Dt){return Dt=Object.assign({r:o,hp:i,renk:"kirmizi",sekil:s[Math.floor(e()*3)],tip:"dik",faz:e()*bn,sal:0,gel:-r.length*.12,no:"",hiz:1,x:0,y:0,z:0},Dt),Dt.bx=Dt.x,Dt.by=Dt.y,Dt.mhp=Dt.hp,j.hedefKur(Dt),r.push(Dt),Dt}function h(Dt,Tt,Ge,ue,pe){var H=Ge*.95;b.duvar.push({plaka:!0,x:Dt,w:Ge,h:H,by:Tt,z:ue,g:Ge*1.05,hiz:pe,faz:e()*bn,m:j.plakaKoy(Ge,H,Dt,ue)})}if(t==="dev"){FS(i,e,h);return}if(t==="boss"){kS(i);return}function d(Dt){for(var Tt=wr(18.5),Ge=Math.max(1.15,Math.min(o,(Tt.x1-Tt.x0)/Dt/2.3)),ue=2.7+Math.min(1,n*.06),pe=[],H=0;H<Dt;H++){var R=Tt.x0+Ge+(Tt.x1-Tt.x0-2*Ge)*(Dt<2?.5:H/(Dt-1));c({x:R,y:Ge+.35,z:Tt.z,r:Ge}),pe.push({x:R,w:Ge*2+.4,h:Math.min(3.5,ue*(.85+e()*.25)),z:Tt.z+2.9})}j.siperTakim(pe,Tt.z),pe.forEach(function(at){at.y0=0,at.y1=at.h,b.duvar.push(at)})}var f=Math.min(6,4+Math.floor(n/4)),u=wr(Da),p=(u.x0+u.x1)/2,x=u.x1-u.x0;if(t==="siper")d(Math.min(4,2+Math.floor(n/4)));else if(t==="ray"||t==="karma"){f=t==="karma"?2:Math.min(5,3+Math.floor(n/5));var g=[],m=t==="karma"?2.6:u.y1-Math.max(u.y0,.3),M=Math.max(2,Math.min(f,Math.floor(m/1.9))),E=Math.min(o,m/M/2*.98,f>M?Math.max(.7,x/4-.45):9);for(f=Math.min(f,M*2),l=0;l<M;l++)g.push(u.y1-E-(m-2*E)*(l/(M-1)));for(l=0;l<f;l++){var S=l%M,C=S+M<f||l>=M,A=l>=M?1:-1;c({tip:"ray",y:g[S],x:C?p+A*x/4:p,z:u.z,r:E,g:(C?x/4:x/2)-E-(C?.25:.5),hiz:(.5+e()*.25+Math.min(.5,n*.02))*(l%2?1:-1)})}j.rayTakim(u.x0+.3,u.x1-.3,g,u.z),t==="karma"&&d(2)}else if(t==="ip"){f=Math.min(4,3+Math.floor(n/8)),o=Math.min(o,x/f/2.3);var y=[e()*bn,e()*bn],T=[1.1+e()*.3,1.1+e()*.3];for(l=0;l<f;l++)c({tip:"ip",faz:y[l%2],x:u.x0+2+(x-4)*((l+.5)/f),y:u.y1,z:u.z+(l%2?-.5:.5),ip:o+1.1+e()*Math.max(.3,u.y1-u.y0-2*o-1.2),hiz:T[l%2]});j.ipTakim(u.x0+.9,u.x1-.9,u.y1,u.z,.5)}else if(t==="cik"){f=Math.min(5,3+Math.floor(n/5)),o=Math.min(o,x/f/2.15);var F=[];for(l=0;l<f;l++){var z=u.x0+o+(x-2*o)*(f<2?.5:l/(f-1)),X=Math.max(u.y0+o*.9,3);F.push([z,1.9]),c({tip:"cik",x:z,y:.4,z:u.z,yuk:X+e()*Math.max(.2,u.y1-o-X)-.4,hiz:.75+e()*.35,r:o})}j.kutuTakim(F,u.z)}else if(t==="donen"){var I=Math.min(3.6,x/2-o-.2,(u.y1-u.y0)/2-o*.6),G=n<7?4:5;I<o*1.75&&(o=I/1.75);var D=Math.max(I+o+.4,u.y0+I+o*.6);for(b.donen={x:p,y:D,z:u.z,r:I,h:(.4+Math.min(.45,n*.03))*(e()<.5?1:-1),g:j.carkKoy(p,D,u.z,I,G)},l=0;l<G;l++)c({tip:"donen",faz:l*bn/G,x:p,y:D,z:u.z})}else if(t==="araba"){f=n<9?3:4;var Y=[15,18,21,16.5];for(l=0;l<f;l++){var O=wr(Y[l]),L=(O.x1-O.x0)/2-o-.2;c({tip:"araba",x:(O.x0+O.x1)/2,y:o+1+l%2*1.1,z:O.z,g:L,hiz:(.45+e()*.2+Math.min(.35,n*.02))*(l%2?1:-1)})}}else if(t==="kalkan")for(f=Math.min(4,3+Math.floor(n/9)),o=Math.min(o,x/f/2.4),l=0;l<f;l++){var $=u.x0+o+(x-2*o)*(l/(f-1)),q=Math.max(u.y0,o+.4)+o*.4+e()*Math.max(.2,Math.min(3.4,u.y1-2*o-.6));c({x:$,y:q,z:u.z}),h($,q,o*2.3,u.z+2.2,1+e()*.4+Math.min(.5,n*.02))}else if(t==="balon")for(f=Math.min(5,3+Math.floor(n/9)),o=Math.min(o,x/f/2.3),l=0;l<f;l++)c({tip:"balon",x:u.x0+o+.3+(x-2*o-.6)*(l/(f-1)),y:Math.max(u.y0,.4)+o*.5,z:u.z-l%2*2,yuk:Math.max(2.4,u.y1-Math.max(u.y0,.4)-o*1.2),hiz:.085+e()*.03+Math.min(.05,n*.0018),faz:l*.37+e()*.2,renk:["kirmizi","mavi","sari"][l%3],r:o});else if(t==="fici"){var ut=x<11?1:2,W=Math.min(o,1.15),lt=W*2.05;for(l=0;l<ut;l++){var Ut=p+(ut<2?0:(l-.5)*x*.52),ct=Math.max(u.y0+.9,1.2);c({tip:"fici",x:Ut,y:ct,z:u.z-l*1.1,r:.95,hp:i*.4}),[[-lt,.35],[lt,.35],[0,lt*1.12]].forEach(function(Dt){c({x:Ut+Dt[0],y:ct+Dt[1],z:u.z-.4-l*1.1,r:W,zirh:!0,hp:i*3})})}}else if(t==="gecit"){var yt=Math.max(2.9,4.4-n*.06),Et=e()*bn,Ct=.6+Math.min(.4,n*.01),Mt=x*.62,bt=Math.min(6.4,u.y1*.8),Zt=Math.max(1.2,x/2-yt/2-1.6);for([-1,1].forEach(function(Dt){b.duvar.push({plaka:!0,yan:!0,x:p,x0:p+Dt*(Mt+yt)/2,w:Mt,h:bt,z:u.z+2.4,g:Zt,hiz:Ct,faz:Et,y0:0,y1:bt,m:j.kapiKoy(Mt,bt,p+Dt*(Mt+yt)/2,u.z+2.4,Dt)})}),o=Math.min(o,x/9),l=0;l<4;l++)c({x:u.x0+o+.4+(x-2*o-.8)*(l/3),y:Math.max(u.y0,.4)+o+e()*Math.max(.3,Math.min(bt-1.4,u.y1-2*o)-Math.max(u.y0,.4)-o),z:u.z})}else if(t==="kacak")lc(2,o,e).forEach(function(Dt){c({tip:"kacak",x:Dt.x,y:Dt.y,z:Dt.z})});else if(t==="robot"){var re=b.ras=CS(n),Ee=Math.min(4,2+Math.floor((re+1)/2)),Ue=re<1?0:re<3?1:2,vt=wr(15.5),Lt=wr(23),It=Math.max(vt.x0,Lt.x0)+1,Vt=Math.min(12.5,vt.x1,Lt.x1)-1;Vt-It<4&&(Vt=Math.min(8.5,Lt.x1),It=Math.max(-6,Vt-6)),b.alan={x0:It,x1:Vt,z0:vt.z,z1:Lt.z},b.atB=3.4;var Ht=re<2?0:re<4?1:2;for(l=0;l<Ee;l++){var be=It+(Vt-It)*((l+.5)/Ee);c({tip:"robot",tank:l%2&&(n>=10||gn())||l>=Ee-Ht?1:0,atar:l>=Ee-Ue?1:0,tn:l+b.di,x:be,y:1.55,z:vt.z-l%2*4-1,r:.98,hp:Math.max(i*1.5,vf()*(re?1.6:.9)),guc:l>=Ee-Ht?1:0,sekil:"yuvarlak",renk:l>=Ee-Ue?"kirmizi":"mavi",hz:.95+re*.09+e()*.25,bekR:.3+l*.35})}}else if(t==="renk"){var Qt=["kirmizi","mavi","sari","yesil"],ve=Qt[Math.floor(e()*4)],_e=Qt.filter(function(Dt){return Dt!==ve})[Math.floor(e()*3)];lc(7,o*.96,e).forEach(function(Dt,Tt){c({x:Dt.x,y:Dt.y,z:Dt.z,r:o*.96,renk:Tt<4?ve:_e})}),b.gorev={tur:"renk",renk:ve}}else if(t==="sira"){for(var se=[];se.length<4;){var Q=1+Math.floor(e()*Math.min(99,12+n*3));se.indexOf(Q)<0&&se.push(Q)}lc(4,o*1.12,e).forEach(function(Dt,Tt){c({x:Dt.x,y:Dt.y,z:Dt.z,r:o*1.12,renk:"mavi",no:se[Tt]})}),b.gorev={tur:"sira"}}else if(lc(f,o,e).forEach(function(Dt,Tt){var Ge=t==="zirh"&&Tt%2===0;c({x:Dt.x,y:Dt.y,z:Dt.z,zirh:Ge,hp:Ge?i*2.4:i})}),t==="altin"){var Ke=wr(22.5);c({tip:"ray",x:(Ke.x0+Ke.x1)/2,y:Ke.y1-o*.9,z:Ke.z,g:(Ke.x1-Ke.x0)/2-o-.4,hiz:1.15,renk:"altin",altin:!0,r:o*.9,hp:i}),j.rayTakim(Ke.x0+.3,Ke.x1-.3,[Ke.y1-o*.9],Ke.z)}n>=20&&!b.gorev&&r.forEach(function(Dt,Tt){!Dt.zirh&&Dt.tip!=="fici"&&Dt.tip!=="kacak"&&Dt.tip!=="robot"&&(Tt+b.di)%3===0&&(Dt.zirh=!0,Dt.hp=Dt.mhp=Dt.hp*1.8,j.hedefSil(Dt),j.hedefKur(Dt))}),r.forEach(function(Dt){Dt.guc&&(Dt.hp=Dt.mhp=Math.max(i*3.2,vf()*(5+Math.min(3,(b.ras-2)*.7))))}),b.T=r,b.hal="vur",KS();var de=b.gorev;an(t==="renk"?"Yaln\u0131z "+dp[de.renk]+" tahtalar\u0131 vur!":t==="sira"?"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!":{zirh:"Demir kenarl\u0131lar daha sa\u011Flam!",altin:"Alt\u0131n tahtay\u0131 yakala!",ip:"Sallanan tahtalar!",ray:"Kayan tahtalar! \xD6n\xFCne ni\u015Fan al.",cik:"\xC7\u0131k\u0131nca vur!",siper:"Duvar\u0131n \xFCst\xFCnden a\u015F\u0131rt!",karma:"Duvar\u0131n arkas\u0131nda da var!",donen:"D\xF6nen \xE7ark! Zaman\u0131n\u0131 bekle.",araba:"Ka\xE7an arabalar!",kalkan:"Demir plaka \xE7ekilince vur!",balon:"Balonlar ka\xE7madan vur!",fici:"K\u0131rm\u0131z\u0131 f\u0131\xE7\u0131y\u0131 vur, hepsi da\u011F\u0131ls\u0131n!",gecit:"Kap\u0131n\u0131n aral\u0131\u011F\u0131ndan ge\xE7ir!",kacak:"Ka\xE7ak tahta! 3 kez vur.",robot:b.ras===2&&!b.gucS&&(b.gucS=1)?"G\xFC\xE7l\xFC robot! Roket yetmez, topla da vur.":b.ras<1?b.T.some(function(Dt){return Dt.tank})?"Robot tanklar ka\xE7\u0131yor! \xD6nlerine ni\u015Fan al.":"Robotlar ka\xE7\u0131yor! \xD6nlerine ni\u015Fan al.":"K\u0131rm\u0131z\u0131lar top at\u0131yor! Tank\u0131 yana ka\xE7\u0131r."}[t]||(n===1&&!b.di?on.kum==="joy"?"Sa\u011Fda parma\u011F\u0131n\u0131 kayd\u0131r, ni\u015Fan al, ATE\u015E!":"Oklarla namluyu ayarla, ATE\u015E!":"Hedefleri vur!")+(b.rz?" R\xFCzg\xE2r "+(b.rz>0?"\u25B6":"\u25C0"):""),de?0:2800)}function kS(n){var t=wr(20),e=b.boss&&!b.boss.dus?b.boss:null,i=e||mi.kur(b.b,n,60),r=t.x1-t.x0;!e&&b.b>=15&&(i.top=0,i.H.forEach(function(s){s.hp=Math.max(s.hp,vf()*(s.cek?8:2.2)),i.top+=s.hp})),i.o=Math.min(.0275,r/440,(t.y1+.4-Math.max(0,t.y0-.7))/430),i.taban=Math.max(0,t.y0-.7)+(i.Q.ucar?1.2:0),i.G=Math.max(22,Math.min(120,(r-380*i.o)/2/i.o)),i.X=(t.x0+t.x1)/2,i.z=t.z,b.boss=i,j.bossKoy(i),b.T=i.H.filter(function(s){return!s.pr||!s.pr.yok}).map(function(s){var a={tip:"boss",q:s,cek:s.cek,r:s.r*i.o*1.08,hp:s.can===void 0?s.hp:s.can,mhp:s.hp,guc:s.cek&&b.b>=15?1:0,renk:s.cek?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.2,no:"",zirh:s.zirh,x:0,y:0,z:i.z+j.bossOn(i,s)*i.o+.14};return j.hedefKur(a),a}),b.hal="vur",e||an(i.Q.cag,2600)}function pp(n,t,e){var i=b.boss,r=mi.yeri(i,e,n,t);return{x:i.X+(r.x-190)*i.o,y:i.taban+(400-r.y)*i.o}}function IS(n){var t=b.boss,e=n.q.pr,i=t.Q;j.bossDok(e.no),e.yok=!0;var r=b.T.filter(function(s){return!s.cek}).length;r?i.yuru&&i.yuru.indexOf(e.id)>=0&&i.yuru.every(function(s){return t.p[s].yok})?an(i.dus,2400):an("Par\xE7a koptu! Kalan: "+r,1500):(t.asama=2,t.kt=0,xe("celik"),an("Kap\u0131 a\xE7\u0131l\u0131nca sar\u0131 hedefi vur!",3200))}function PS(n){var t=b.boss,e=Math.ceil(n.hp/n.mhp*3);t.k3===void 0&&(t.k3=3),e<t.k3&&n.hp>0&&(t.k3=e,t.hk*=1.14,j.parcala(n.x,n.y+1,n.z+.4,3,null,14,.9),j.duman(n.x,n.y,n.z+.6,5,2.4,10521454,0,0,0,.3),an(e===2?"Sallan\u0131yor! Devam!":"Az kald\u0131, y\u0131k\u0131l\u0131yor!",1800))}function DS(){var n=b.boss,t=pp(190,200),e=!U.bs[n.id],i=mi.odul(b.b,e);n.dus=1,j.bossYik(),b.at.forEach(function(s){j.sandikSil(s.m)}),b.at=[],xe("buyuk"),U.bs[n.id]=(U.bs[n.id]||0)+1,b.odul=i,b.ilk=e,Is(i);for(var r=0;r<9;r++)j.duman(t.x+(en()-.5)*330*n.o,t.y+(en()-.5)*260*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);j.altinSac(t.x,t.y,n.z+2),sa(t.x,t.y+1.6,n.z+2,"+"+i+" alt\u0131n!","#F7DF93",!0),Pf(),an(n.ad+" y\u0131k\u0131ld\u0131!"+(e?" Kupa senin!":""),3e3)}function LS(n){var t=b.boss;if(t&&b.hal==="vur"&&!t.dus&&(mi.adim(t,n),(t.atT-=n)<0)){t.atT=Math.max(3.4,6-b.b*.05)+en()*1.2;var e=pp(t.Q.at[0],t.Q.at[1]),i=2.3,r=8,s=(en()-.5)*4,a=-Oe-j.tank.olcu.L*.3,o=t.z+2.2,l=j.sandikKoy(e.x,o,1.3);xe("roket"),b.at.push({m:l,x:e.x,y:e.y,z:o,vx:(s-e.x)/i,vy:(1.4+j.yuk(a)-e.y)/i+r*i/2,vz:(a-o)/i,yc:r,a:0,r:.95}),b.atS||(b.atS=1,an("Sand\u0131k f\u0131rlatt\u0131! Havada vurursan alt\u0131n.",2400))}}function Cc(n){if(j.sandikSil(n.m),n.tur){j.duman(n.x,n.y,n.z,4,1.5,j.topRenk());return}j.parcala(n.x,n.y,n.z,.9,"#D2A566",12,.8),j.duman(n.x,n.y,n.z,2,1.1)}function zS(n,t,e,i){for(var r=0;r<b.at.length;r++){var s=b.at[r],a=n.x-t,o=n.y-e,l=n.z-i,c=Math.max(0,Math.min(1,((s.x-t)*a+(s.y-e)*o+(s.z-i)*l)/(a*a+o*o+l*l||1)));if(Math.hypot(t+a*c-s.x,e+o*c-s.y,i+l*c-s.z)<s.r+n.r){var h=6+Math.min(24,Math.floor(b.b/2));return b.at.splice(r,1),Cc(s),xe("kir"),Is(h),sa(s.x,s.y+1,s.z,"Havada! +"+h,"#F7DF93",!0),n.t==="top"&&!n.say&&(n.say=1,n.say0&&b.isabet++),!0}}return!1}function NS(n){xe("buyuk"),j.duman(n.x,n.y,n.z+.6,7,3,11051670,0,0,0,.34),j.parcala(n.x,n.y,n.z+.3,1.2,"#9C3B2C",14,1),b.T.slice().forEach(function(t){t.tip!=="fici"&&Math.hypot(t.x-n.x,t.y-n.y)<3.9&&Ra(t,1e6,!1,!1)}),an("Hepsi birden da\u011F\u0131ld\u0131!",1600)}function US(n){var t=lc(6,n.r,en).filter(function(e){return Math.hypot(e.x-n.bx,e.y-n.by)>3&&!b.T.some(function(i){return i!==n&&Math.hypot(e.x-(i.nx===void 0?i.bx:i.nx),e.y-(i.ny===void 0?i.by:i.ny))<2.8})})[0];t&&(n.nx=t.x,n.ny=t.y)}function FS(n,t,e){var i=_1[(b.b-1)%_1.length],r=$t.DEV[i],s=wr(19),a=r.don?344:400,o=Math.max(0,s.y0-.7),l=Math.min(.0285,(s.x1-s.x0)/(r.asili?450:392),(s.y1+(r.asili?2.4:.5)-o)/(r.asili?440:a));r.asili&&(o=Math.max(o+.5,1.6)),l=Math.max(.015,l);var c=(s.x0+s.x1)/2,h=j.devKur(i,l,c,o,s.z);b.dev={tip:i,o:l,x:c,y:o,z:s.z,don:r.don,asili:r.asili,aci:0,dus:0,pv:r.don?172:200},b.T=r.P.map(function(d,f){var u=f===r.P.length-1,p={tip:"dev",son:u,kilit:u,px:d[0],py:d[1],r:d[2]*l*1.06,hp:u?n*3.2:n*1.5,mhp:u?n*3.2:n*1.5,renk:u?"sari":"kirmizi",sekil:"yuvarlak",sal:0,gel:-1.5,no:"",zirh:!u&&b.b>5&&f%2===0,x:0,y:0,z:s.z+h+.25};return j.hedefKur(p),p}),b.b>=3&&e(c,o+250*l,128*l,s.z+h+2.6,.8+Math.min(.6,b.b*.03)),b.hal="vur",an(r.ad+"! \xD6nce k\u0131rm\u0131z\u0131 hedefler.",3e3)}function OS(n,t){var e=b.dev;if(n.gel=Math.min(1,n.gel+t*2.2),n.sal*=Math.exp(-t*5),n.tip==="dev"){var i=(n.px-190)*e.o,r=(n.py-e.pv)*e.o,s=Math.sin(e.aci),a=Math.cos(e.aci);n.x=e.x+i*a-r*s,n.y=e.y+(400-e.pv)*e.o-(i*s+r*a),n.don=-e.aci,n.vur=!n.kilit;return}if(n.tip==="boss"){var o=b.boss,l=n.q,c=pp(l.px,l.py,l.pr);n.x=c.x,n.y=c.y,n.don=-o.ba,l.can=n.hp,n.vur=!n.cek||o.asama===2&&o.kapi>.55;return}var h=Te*n.hiz+n.faz;if(n.vur=n.gel>.6,n.tip==="balon"){h=(Te*n.hiz+n.faz)%1,n.k=Math.max(0,Math.min(1,h*9,(1-h)*9)),n.x=n.bx+Math.sin(Te*.8+n.faz*9)*.3,n.y=n.by+h*n.yuk,n.vur=n.vur&&n.k>.5;return}if(n.tip==="robot"){BS(n,t);return}if(n.tip==="kacak"){if(n.nx!==void 0){var d=1-Math.exp(-t*5);n.bx+=(n.nx-n.bx)*d,n.by+=(n.ny-n.by)*d,n.vur=n.vur&&Math.hypot(n.nx-n.bx,n.ny-n.by)<.15}n.x=n.bx,n.y=n.by;return}if(n.tip==="donen"){var l=b.donen,f=Te*l.h+n.faz;n.x=l.x+Math.cos(f)*l.r,n.y=l.y+Math.sin(f)*l.r}else if(n.tip==="ray"||n.tip==="araba")n.x=n.bx+Math.sin(h)*n.g,n.y=n.by;else if(n.tip==="ip")n.a=Math.sin(h)*.42,n.x=n.bx+Math.sin(n.a)*n.ip,n.y=n.by-Math.cos(n.a)*n.ip;else if(n.tip==="cik"){var u=Math.max(0,Math.min(1,.5+Math.sin(h)*1.15));u=u*u*(3-2*u),n.c=u,n.y=n.by+u*n.yuk,n.x=n.bx,n.vur=u>.35}else n.x=n.bx,n.y=n.by}function $1(n){for(var t=b.alan,e=null,i=-1,r=0;r<7;r++){var s=t.x0+en()*(t.x1-t.x0),a=t.z0-en()*(t.z0-t.z1),o=Math.min(6,Math.hypot(s-n.bx,a-n.z))*.6;b.T.forEach(function(l){l!==n&&l.tip==="robot"&&(o=Math.min(o,Math.hypot(s-(l.wx===void 0?l.bx:l.wx),a-(l.wz===void 0?l.z:l.wz))-1.6))}),o>i&&(i=o,e=[s,a])}n.wx=e[0],n.wz=e[1]}function BS(n,t){if(n.vur=n.gel>.5,n.vx=n.vz=0,n.y=n.by,n.kos=Math.max(0,(n.kos||0)-t),b.hal!=="vur"||b.tamir>0){n.kolA=(n.kolA||0)*Math.exp(-t*4),n.x=n.bx;return}if(n.sarj>0)n.sarj-=t,n.kolA+=(1-n.kolA)*(1-Math.exp(-t*3)),n.sarj<=0&&GS(n);else if(n.kolA=(n.kolA||0)*Math.exp(-t*2.5),n.bekR>0)n.bekR-=t;else{n.wx===void 0&&$1(n);var e=n.wx-n.bx,i=n.wz-n.z,r=Math.hypot(e,i),s=n.hz*(n.kos?1.4:1);if(r<.15)n.wx=void 0,n.bekR=1.3+en()*1.1;else{s=Math.min(s,r*3+.3),n.vx=e/r*s,n.vz=i/r*s,n.bx+=n.vx*t,n.z+=n.vz*t;var a=Math.atan2(e,i);Math.cos(a-(n.ay||0))<0&&(a+=Math.PI);var o=a-(n.ay||0);n.ay=(n.ay||0)+Math.atan2(Math.sin(o),Math.cos(o))*(1-Math.exp(-t*5))}}b.T.forEach(function(l){if(!(l===n||l.tip!=="robot")){var c=n.bx-l.bx,h=(n.guc||l.guc?3:2.5)-Math.abs(c);h>0&&(n.bx=Math.max(b.alan.x0,Math.min(b.alan.x1,n.bx+((c||b.T.indexOf(n)-b.T.indexOf(l))>0?1:-1)*Math.min(h,1)*t*2.2)))}}),n.eg=(n.eg||0)+(-n.vx*.03-(n.eg||0))*(1-Math.exp(-t*5)),n.x=n.bx}function HS(n){if(!(b.tip!=="robot"||b.hal!=="vur"||b.tamir>0||Ss()||At.iz>0)&&!((b.atB-=n)>0)){var t=b.T.filter(function(i){return i.atar&&!(i.sarj>0)&&!i.kos&&i.gel>=1});if(t.length){var e=t[Math.floor(en()*t.length)];e.sarj=1.3,e.kolA=e.kolA||0,b.atB=Math.max(3,5.4-b.ras*.42)+en()}}}function GS(n){var t=b.ras>=5&&en()<.5?2:1,e=j.tank.olcu,i=Math.max(1.9,2.7-b.ras*.14),r=7.5;xe("havan"),n.bekR=.5;for(var s=0;s<t;s++){var a=Math.max(-Mc,Math.min(Mc,mn+(b.ras>=3?dr*.35:0)+(t>1?(s?1:-1)*(e.en+.7):0))),o=-Oe-e.L*.25,l=n.x+.9,c=2.3,h=n.z+.6;j.duman(l,c,h,2,.7,12171700),b.at.push({tur:"top",m:j.topAl(),x:l,y:c,z:h,vx:(a-l)/i,vy:(e.yuk*.55+j.yuk(o)-c)/i+r*i/2,vz:(o-h)/i,yc:r,a:0,r:.72,hx:a,hz:o,t:0,T:i})}}var M1=3;function VS(n){b.tamir>0||(b.kal--,xe(U.pr.zh?"celik":"yumus"),U.pr.zh&&j.parcala(n.x,n.y+.3,n.z-.4,.5,"#8b939a",7,.9),j.duman(n.x,n.y,n.z,5,1.7,j.topRenk(),0,.4,.4,.5),b.kal<=0?(b.tamir=M1,Ir(),an("K\u0131sa tamir! Alt\u0131nlar\u0131n duruyor.",M1*1e3)):an("Kalkan: "+b.kal+" kald\u0131. Yana ka\xE7!",1500))}function WS(n){for(var t=b.at.length-1;t>=0;t--){var e=b.at[t],i=j.tank.olcu;e.vy-=e.yc*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.a+=n*1.2,e.m.position.set(e.x,e.y,e.z),e.m.rotation.set(e.a,.5,e.a*.6);var r=Math.abs(e.x-mn)<i.en+(e.tur?.25:0)&&e.z>-Oe-i.L*.6;if(e.tur){e.t+=n,r&&e.y<i.yuk+hc+.2?(VS(e),j.sandikSil(e.m),b.at.splice(t,1)):e.y<j.yuk(e.z)+.35&&(j.duman(e.x,e.y,e.z,3,1.3,j.topRenk()),j.sandikSil(e.m),b.at.splice(t,1),!e.say&&Math.abs(e.hx-mn)<i.en+2.4&&(b.kac=(b.kac||0)+1,b.kac===1&&an("Ka\xE7t\u0131n! \xC7ok iyi.",1300)));continue}e.y<j.yuk(e.z)+(r?i.yuk*.8:.5)&&(Cc(e),xe("kir"),b.at.splice(t,1))}var s=b.at.filter(function(o){return o.tur});for(t=0;t<4;t++){var a=s[t];j.halka(t,a?a.hx:0,a?a.hz:0,a?Math.min(1,a.t*2.2):0)}}var ln=j.filo,At={},Tr=za(),Ar=za(),Z0=za(),XS={dik:"tahtalar",ray:"kayan tahtalar",siper:"duvar",ip:"sallanan tahtalar",cik:"\xE7\u0131kan tahtalar",renk:"renkli tahtalar",donen:"d\xF6nen \xE7ark",zirh:"demir tahtalar",kalkan:"demir plakalar",sira:"say\u0131l\u0131 tahtalar",araba:"ka\xE7an arabalar",altin:"alt\u0131n tahta",karma:"duvar",balon:"balonlar",fici:"f\u0131\xE7\u0131lar",gecit:"kayan kap\u0131",kacak:"ka\xE7ak tahta",robot:"robotlar",dev:"dev tahta",boss:"BOSS"};function j1(){var n=j.tank.olcu;At.bm==="pilot"&&setTimeout(vp,0),At={iz:0,lzT:3,sT:0,slot:0,g:0,bm:"esle",bmT:0,yuk:1},["sl","bd"].forEach(function(t,e){ln.L[t]&&ln.birak(ln.L[t],mn+(e?1:-1)*(n.en+1.4),n.tepe+1,-Oe+1)}),ln.L.bd&&(ln.L.bd.bomba.visible=!0),ln.lazerKapa()}function YS(n,t){return!!ln.L.sl&&(n>=20||t%(n<10?3:2)===(n<10?1:0))}function KS(){if(!(!b.gz&&!U.pr.rd)){var n=b.T.filter(function(t){return t.tip!=="fici"&&!t.kilit&&!t.cek&&(!b.gorev||b.gorev.tur!=="renk"||t.renk===b.gorev.renk)});n.sort(function(t,e){return(e.atar||0)-(t.atar||0)||e.hp-t.hp}),n.slice(0,Math.max(U.pr.rd,b.gz?b.b<12?1:b.b<25?2:3:0)).forEach(function(t){t.isr=1})}}function b1(n){var t=-Oe+2;gn()&&n.p.z>t&&(n.p.z=t,n.v.z=Math.min(n.v.z,-ei),n.g.position.z=t)}function ZS(n){var t=j.tank.olcu,e=ln.L.sl,i=ln.L.bd,r=j.yuk(-Oe)+Qs+(gn()?.7:0),s=b.hal==="vur"&&Te-b.sonAt<6;if(j.isaret(b.hal==="vur"?b.T.filter(function(S){return S.isr}):[],Te),e){var a=At.he;if(!a||a.hp<=0||!Ki(a)||(At.heT-=n)<0){var o=s?_p(e.p.x,e.p.y,e.p.z):[];a=At.he=o.length?o[Math.min(o.length-1,Math.floor(en()*2))]:null,At.heT=4+en()*2,At.yn=en()<.5?-1:1}var l=U.dn.lz>=2&&b.at.filter(function(S){return S.tur&&S.t>.25&&S.t<S.T-.5&&Math.abs(S.hx-mn)<t.en+.4})[0];if((At.sT-=n)<0&&(At.sT=3+en()*3,At.slot=Math.floor(en()*3)),b.hal==="git"&&b.gz)Tr.set(Math.sin(Te*.8)*5,5.2+Math.sin(Te*.5),-b.sx-9),Ar.set(Math.sin(Te*1.3)*9,1,-b.sx-19),!b.gzS&&Math.abs(e.p.z-Tr.z)<6&&(b.gzS=1,an("G\xF6zc\xFC dron g\xF6rd\xFC: \xF6nde "+XS[b.D[b.di]]+" var!",2600)),ln.uc(e,Tr,Ar,17,n,Te,b.rz);else if(s&&a){var c=8.2+Math.sin(Te*.5)*1.2;Tr.set(a.x+At.yn*(3.2+Math.sin(Te*.7)*1.6),Math.max(3.2,Math.min(9,a.y+1.8+Math.sin(Te*.9)*.7)),a.z+c),Ar.set(a.x,a.y,a.z),ln.uc(e,Tr,Ar,12,n,Te,b.rz)}else{var h=[[-(t.dis||t.en)-1.4,t.tepe+.7,.4],[-(t.dis||t.en)-1.9,t.tepe+1.5,-3.4],[-.5,t.tepe+2.3,-2.2]][At.slot];Tr.set(mn+h[0],r+h[1],-Oe+h[2]),Ar.set(mn+Math.sin(Te*.6)*5,2,-Oe-16),ln.uc(e,Tr,Ar,14,n,Te,b.rz),b1(e)}if(s&&a&&(x1-=n)<0&&e.p.distanceTo(Ar)<15&&!(At.lzS>0)){x1=1.9-.3*U.pr.rd;var d=ln.namlu(e,ni),f=Y1.set(a.x-d.x,a.y-d.y,a.z-d.z).normalize();Fi.push({t:"dr",g:j.mermiAl("dr"),x:d.x,y:d.y,z:d.z,vx:f.x*42,vy:f.y*42,vz:f.z*42,r:.15,h:rr(U.nm)*.55,om:1})}if(U.dn.lz&&(At.lzT-=n,!(At.lzS>0)&&At.lzT<0&&b.hal==="vur"&&(l||s&&a)&&(At.lzS=At.lzB=l?.75:1.3,At.lzH=l||a,xe("lazer")),At.lzS>0)){var u=At.lzH,p=u.tur?b.at.indexOf(u)<0:u.hp<=0||b.hal!=="vur";p?At.lzS>.3&&(At.lzS=.3):(At.lx=u.x,At.ly=u.y,At.lz=u.z+(u.tur?0:.15)),At.lzS-=n,ln.lazer(e,At.lx,At.ly,At.lz,Math.min(1,(At.lzB-At.lzS)/.3,At.lzS/.3)),!p&&At.lzS<=.3&&!At.lzV&&(At.lzV=1,u.tur?(b.at.splice(b.at.indexOf(u),1),j.sandikSil(u.m),j.duman(u.x,u.y,u.z,3,1.1,j.topRenk()),sa(u.x,u.y+1,u.z,"Dron korudu!","#fff")):(j.duman(u.x,u.y,u.z+.3,2,.8,9079430),Ra(u,rr(U.nm)*(.8+U.dn.lz*.5),!1,!1))),At.lzS<=0&&(At.lzV=0,At.lzT=7-U.dn.lz*1.1,ln.lazerKapa())}}if(i&&(At.bmT=Math.max(0,At.bmT-n),At.bm==="pilot"))if(b.hal!=="vur")q0(),At.bmT=0;else{var x=hp(),g=up(),m;if(Math.abs(x)+Math.abs(g)>.12)At.dur=0,At.px+=Math.max(-1,Math.min(1,i.p.x+x*3.4-At.px))*n*14,At.pz+=Math.max(-1,Math.min(1,i.p.z-g*3.4-At.pz))*n*14;else if(At.dur||(At.dur=1,At.px=i.p.x+i.v.x*.12,At.pz=i.p.z+i.v.z*.12),m=If(At.px,At.pz),m){var M=1-Math.exp(-n*3);At.px+=(m.x-At.px)*M,At.pz+=(m.z-At.pz)*M}At.px=Math.max(-13,Math.min(13,At.px)),At.pz=Math.max(-b.sx-Da-13,Math.min(-Oe-3,At.pz));var E=7.5;b.T.forEach(function(S){S.gel!==0&&Math.hypot(S.x-At.px,S.z-At.pz)<4&&(E=Math.max(E,S.y+S.r+2.2))}),At.py+=(Math.min(13,E)-At.py)*(1-Math.exp(-n*2.5)),Tr.set(At.px,At.py,At.pz),Ar.set(At.px,0,At.pz-20),ln.uc(i,Tr,Ar,19,n,Te,0),(At.ps-=n)<=0&&(q0(),At.bmT=At.bmM=3,an("Dron pilini doldurmaya d\xF6nd\xFC. Bomba h\xE2l\xE2 sende!",1800))}i&&At.bm!=="pilot"&&(Tr.set(mn+t.en*.4+Math.sin(Te*.35)*1.3,r+t.tepe+1.5+Math.sin(Te*.6)*.3,-Oe-1.6+Math.cos(Te*.35)*.9),Ar.set(mn,2,-Oe-18),ln.uc(i,Tr,Ar,15,n,Te,b.rz),b1(i),!i.bomba.visible&&At.bmT<1&&(i.bomba.visible=!0))}var Es=Kg(j.sahneKok),Se=null,qS=za(),Sc={tf:{ad:"T\xFCfek",kd:"T\xFCfek",at:.32,h:.3,uz:15,hz:1,y:"T\xFCfek: uza\u011Fa atar!"},mk:{ad:"Makineli t\xFCfek",kd:"Makineli",at:.12,h:.115,uz:13,hz:.85,y:"Makineli t\xFCfek: ATE\u015E tu\u015Funu bas\u0131l\u0131 tut!"},tb:{ad:"Tabanca",kd:"Tabanca",at:.5,h:.55,uz:11,hz:1.3,y:"Tabanca: h\u0131zl\u0131 ko\u015F, yakla\u015F, g\xFC\xE7l\xFC vur!"}},S1=["tf","mk","tb"];function na(){return Sc[on.as]?on.as:"tf"}function Q1(){return S1[(S1.indexOf(na())+1)%3]}function JS(){!Se||Se.hal!=="var"||(on.as=Q1(),Yo(),Es.silah(na()),Se.at=.2,xe("tik"),Pc(),an(Sc[na()].y,1500))}function mp(){return!!Se}function Ss(){return pr()||!!Se}function ty(){var n=j.tank.olcu;return{x:mn+n.en+.55,z:-Oe+n.L*.05}}function gp(){if(!(cn!=="oyun"||!b||b.as||pr()||At.iz>0)){if(Se){Se.hal==="var"&&ey();return}b.hal!=="vur"||b.tamir>0||Math.abs(ei)>.5||(b.as=1,vi=!1,xe("tik"))}}function $S(){if(b.as=0,b.hal==="vur"){var n=ty();Ir(),b.at=b.at.filter(function(t){return t.tur?(Cc(t),!1):!0}),b.T.forEach(function(t){t.sarj=0}),Se={hal:"in",bz:-b.sx-j.tank.olcu.L*.5-1.1,cam:jS(),t:0,x:n.x,z:n.z,yon:0,faz:0,h:0,geri:0,at:0,eg:0,he:null},Es.silah(na()),yp(),an("Y\xFCr\xFC, hedefin kar\u015F\u0131s\u0131na ge\xE7, ATE\u015E et!",2200)}}function jS(){var n=j.tank.olcu,t=wr(Da),e=1e9,i=-1e9,r=4,s=-b.sx-Da;return b.T.forEach(function(a){var o=a.r+(a.g||0)+(a.tip==="ip"?1.4:.2);e=Math.min(e,(a.bx===void 0?a.x:a.bx)-o),i=Math.max(i,(a.bx===void 0?a.x:a.bx)+o),r=Math.max(r,a.y+a.r,(a.by||0)+a.r+(a.yuk||0))}),(b.tip==="kacak"||b.tip==="donen"||b.tip==="dev"||b.tip==="boss")&&(e=Math.min(e,t.x0),i=Math.max(i,t.x1),r=t.y1),b.tip==="robot"&&(e=Math.min(e,b.alan.x0-1),i=Math.max(i,b.alan.x1+1)),e=Math.min(e,mn-1),i=Math.max(i,mn+1),j.askerCam(e,i,r,s,-b.sx-n.L*.5-2.5,n.tepe)}function ey(){Se.hal="don",Ir(),vi=!1,Se.hz=Math.max(8,Math.hypot(Se.x-mn,Se.z+Oe)/1.2)}function QS(){on.goz&&!window.__CIZME&&lf(),Se=null,Es.sakla(),Ir(),vi=!1,yp()}function yp(){dt("tus").classList.toggle("asker",!!Se),dt("bIn").querySelector("b").textContent=Se?"B\u0130N":"\u0130N",dt("gozB").style.visibility=Se?"hidden":"",Pc(),kr()}function xp(n){return!!n.guc&&n.hp<=n.mhp*Z1+.01}function tE(){var n=null,t=1e9;return b.T.forEach(function(e){if(Ki(e)){var i=Math.abs(e.x-Se.x)+Math.abs(e.z-Se.z)*.15-(e===Se.he?.9:0)+(Ic(Se.x,j.yuk(Se.z)+1.7,Se.z,e.x,e.y,e.z)?5:0)+(xp(e)?40:0);i<t&&(t=i,n=e)}}),n}function eE(n){if(Se){var t=j.tank.olcu,e=Se,i=0,r=0,s=ty(),a=e.bz,o=function(){return j.yuk(e.z)},l;if(e.t+=n,e.geri*=Math.exp(-n*12),e.at-=n,b.hal!=="vur"&&e.hal==="var"&&ey(),e.hal==="in"){var c=Math.min(1,e.t/.5);if(c<1){l=o()+t.yuk*.55*(1-c*c)+Math.sin(c*Math.PI)*.35,Es.ciz(e.x,l,e.z,0,0,0,0,0);return}r=-7,e.z<a-1.4&&(e.hal="var")}else if(e.hal==="don"){var h=s.x-e.x,d=s.z-e.z,f=Math.hypot(h,d);if(e.z<a-.6&&Math.abs(h)>.3&&(d=Math.min(0,Math.max(-1,a-1.5-e.z))),f=Math.hypot(h,d)||1,Math.hypot(s.x-e.x,s.z-e.z)<.35){e.b=(e.b||0)+n;var u=Math.min(1,e.b/.3);Es.ciz(s.x-u*.3,o()+t.yuk*.6*u+Math.sin(u*Math.PI)*.3,e.z,-Math.PI/2,0,0,0,0),u>=1&&(xe("tik"),QS());return}var p=Math.min(e.hz,Math.hypot(s.x-e.x,s.z-e.z)*9+.8);i=h/f*p,r=d/f*p}else{var x=hp(),g=up(),m=Math.hypot(x,g);if(m>.12){var M=5.6*Sc[na()].hz*Math.min(1,m)/m;i=x*M,r=-g*M}}var E=Math.hypot(i,r),S=e.x+i*n,C=e.z+r*n;if(e.hal==="var"){var A=-1e9,y=null;b.T.forEach(function($){$.vur&&(A=Math.max(A,$.z))}),b.duvar.forEach(function($){$.plaka||(y=$)});var T=j.askerEn(e.cam,C);S=Math.max(e.cam.x-T,Math.min(e.cam.x+T,S)),C=Math.min(a-1.2,Math.max(C,y?y.z-1.5:Math.max(A,-b.sx-Da-3)+3)),b.duvar.forEach(function($){Math.abs(S-$.x)<$.w/2+.18&&Math.abs(C-$.z)<.75&&(Math.abs(e.z-$.z)>=.75?C=e.z:S=$.x+Math.sign(e.x-$.x||1)*($.w/2+.18))})}e.x=S,e.z=C,e.h+=(E-e.h)*(1-Math.exp(-n*14)),e.faz+=e.h*n*2.1,b.askK=Math.abs(e.z-a)<2.6;var F=e.he=e.hal==="var"?tE():null,z=F?Qr(F,e.x,o()+1.6,e.z):0,X=e.hal==="var"&&(Ui.ates||vi),I=F&&(E<.4||X)?Math.atan2(-(F.x-e.x),-(F.z-e.z)):E>.4?Math.atan2(-i,-r):e.yon,G=I-e.yon;e.yon+=Math.atan2(Math.sin(G),Math.cos(G))*(1-Math.exp(-n*12));var D=F&&(E<.4||X)?Math.atan2(F.y-o()-1.6,Math.hypot(F.x-e.x,F.z-e.z)):0;e.eg+=(D-e.eg)*(1-Math.exp(-n*12)),Es.ciz(e.x,o(),e.z,e.yon,e.faz,e.h,e.geri,e.eg);var Y=Sc[na()];if(Es.halka(F,z<Y.uz),X&&e.at<=0){if(vi=!1,e.at=Y.at,!F)return;if(xp(F)&&(e.uy>e.t||(e.uy=e.t+4,an("Bunu tank\u0131n topu bitirir. B\u0130N!",1800))),z>Y.uz){e.at=.6,e.uy>e.t||(e.uy=e.t+2.5,an("Biraz daha yakla\u015F!",1300));return}e.geri=1,b.sonAt=Te;var O=Es.ucu(qS),L=Qr(F,O.x,O.y,O.z)||1;xe(na()==="tb"?"tb":"mk"),Fi.push({t:"dr",as:1,he:F,g:j.mermiAl("as"),x:O.x,y:O.y,z:O.z,vx:(F.x-O.x)/L*30,vy:(F.y-O.y)/L*30,vz:(F.z-O.z)/L*30,r:.16,h:rr(U.nm)*Y.h,om:1.2})}}}function pr(){return At.bm==="pilot"}function If(n,t){var e=null,i=3.2;return b.T.forEach(function(r){if(Ki(r)){var s=Math.hypot(r.x-n,r.z-t)-r.r*.5;s<i&&(i=s,e=r)}}),e}function nE(){if(pr())return ny();if(!(!U.dn.bd||!ln.L.bd||!b||mp()||b.hal!=="vur"||b.tamir>0||At.bmT>0)){var n=ln.L.bd.p;At.bm="pilot",At.px=n.x,At.pz=n.z-2,At.py=Math.max(7.5,n.y),At.ps=18,At.iz=0,Z0.copy(n);var t=b.T.filter(Ki),e=Math.max(1,t.length);At.or={x:0,z:t.length?0:-Oe-16},t.forEach(function(i){At.or.x+=i.x/e,At.or.z+=i.z/e}),Ir(),vi=!1,b.at=b.at.filter(function(i){return i.tur?(Cc(i),!1):!0}),xe("roket"),vp(),an("Dronu sen u\xE7ur! Hedefin \xFCst\xFCnde BIRAK!",2600)}}function q0(){At.bm="esle",vi=!1,Ir(),vp()}function vp(){var n=pr();dt("bAtes").textContent=n?"BIRAK":"ATE\u015E",dt("tus").classList.toggle("pilot",n),kr()}function ny(){var n=ln.L.bd,t=If(n.p.x,n.p.z);n.bomba.visible=!1,xe("tik"),Fi.push({t:"bm",g:j.mermiAl("bm"),x:n.p.x,y:n.p.y-.5,z:n.p.z,vy:-1,ty:t?t.y:.3,he:t,h:rr(U.nm)*2.6,r:.3,el:1}),At.bmT=At.bmM=t?11-1.6*U.pr.rd:4,At.iz=1.5,q0()}function Ki(n){if(!n.vur||n.hp<=0)return!1;var t=b.gorev;return t?t.tur==="renk"?n.renk===t.renk:n.no===Math.min.apply(null,b.T.map(function(e){return e.no})):!0}var iE={kirmizi:"#B23A30",mavi:"#2F6A9E",sari:"#D9A32B",yesil:"#4C8A4A",altin:"#E2B23C"};function Ra(n,t,e,i){if(n.kilit)return xe("celik"),n.sal=.5,i&&an("\xD6nce k\u0131rm\u0131z\u0131 hedefler!",1300),!1;if(n.cek&&!n.vur)return xe("celik"),i&&an("Kap\u0131 a\xE7\u0131l\u0131nca vur!",1200),!1;if(!Ki(n))return n.sal=1,i&&(xe("yanlis"),b.gorev&&an(b.gorev.tur==="renk"?"Yaln\u0131z "+dp[b.gorev.renk]+" tahtalar\u0131 vur!":"\xD6nce daha k\xFC\xE7\xFCk say\u0131 var.",0)),!1;if(n.isr&&i&&(t*=U.pr.rd>1?1.5:1.3),n.guc&&!i){var r=n.mhp*Z1;if(n.hp<=r)return xe("celik"),n.sal=.4,t>rr(U.nm)*.8&&!(b.gucT>Te)&&(b.gucT=Te+3,an("Z\u0131rh\u0131 indi! \u015Eimdi topla bitir.",1600)),!1;t=Math.min(t,n.hp-r)}return n.tip==="robot"&&(n.guc?i&&e:i||t>=rr(U.nm)*.5)&&(n.kos=.9,n.sarj=0,n.bekR=.35,$1(n)),n.hp-=n.tip==="kacak"?n.mhp*(t<rr(U.nm)*.8?.04:e?.5:.34):t*(e?1.5:1),n.sal=1,b.hasar+=t,e&&i&&(b.tam++,U.tm++,sa(n.x,n.y+n.r+.3,n.z,"Tam isabet!","#fff"),xe("tam"),Is(1)),n.hp<=.001?(rE(n),!0):(xe("tik"),j.parcala(n.x,n.y,n.z+.3,n.r*.6,null,4,.7),n.cek&&PS(n),n.tip==="kacak"&&t>=rr(U.nm)*.8&&US(n),!0)}function Is(n){b.para+=n,U.kz+=n}function rE(n){n.hp=0,b.T.splice(b.T.indexOf(n),1),U.th++,b.kirik++,xe("kir");var t=b.b,e=Math.round((n.altin?16:n.son?14:n.tip==="kacak"?10:n.tip==="robot"?(n.guc?22:n.atar?12:8)+(n.tank?4:0):n.tip==="boss"?8:n.tip==="fici"?2:Math.max(n.zirh?6:0,dS[b.tip]||3))*(1+Math.min(t-1,40)*.075));if(-Oe-n.z>pS&&e++,Is(e),sa(n.x,n.y,n.z,"+"+e,"#F7DF93",!0),n.tip==="robot"&&j.robotDagil(n.x,n.y,n.z),j.hedefSil(n),j.parcala(n.x,n.y,n.z+.2,n.r,iE[n.renk],n.son?14:18,1),j.duman(n.x,n.y,n.z+.4,3,n.r*1.1,10521454,0,0,0,.3),n.tip==="fici"&&NS(n),b.hal==="vur")if(n.tip==="boss")n.cek?DS():IS(n);else if(n.tip==="dev"){if(n.son)sE();else if(b.T.length===1){var i=b.T[0];i.kilit=!1,xe("celik"),j.parcala(i.x,i.y,i.z+.3,i.r,"#6a727a",8,.8),an("Kapak d\xFC\u015Ft\xFC! Ortay\u0131 vur!",2600)}}else b.T.some(function(r){return r.tip!=="fici"&&(!b.gorev||b.gorev.tur!=="renk"||r.renk===b.gorev.renk)})||Pf()}function sE(){var n=b.dev;n.dus=1,xe("buyuk"),j.devYik();for(var t=0;t<9;t++)j.duman(n.x+(en()-.5)*330*n.o,n.y+en()*en()*300*n.o,n.z+1.5,1,3,10521454,0,0,0,.3);Pf(),an($t.DEV[n.tip].ad+" y\u0131k\u0131ld\u0131!",2600)}function Pf(){var n=N1(1/b.D.length);b.tip==="robot"&&U.dn.rb++,b.kal=Math.min(Ia(),b.kal+1),b.tamir=0,b.at=b.at.filter(function(t){return t.tur?(Cc(t),!1):!0}),b.T.forEach(function(t){t.git=1}),b.gidenler=b.T,b.T=[],b.hal="bitti",b.bek=b.tip==="boss"?3.8:b.tip==="dev"?3:1.5,vi=!1,j.nisanCiz(null),j.takimGit(),b.tip!=="dev"&&b.tip!=="boss"&&an(n?"Yeni par\xE7a: "+n+"!":["Durak temiz!","Harika at\u0131\u015F!","Hepsi k\u0131r\u0131ld\u0131!","\u0130leri!"][b.di%4],n?2200:1200),Ti()}var Df=[],aE=0;for(O0=0;O0<8;O0++)tf=document.createElement("div"),tf.className="uc",document.body.appendChild(tf),Df.push({e:tf,om:0});var tf,O0;function sa(n,t,e,i,r,s){var a=Df[aE++%8];a.x=n,a.y=t,a.z=e,a.om=1.1,a.e.textContent=i,a.e.style.color=r,a.e.style.fontSize=s?"clamp(24px,4.6vmin,38px)":"clamp(18px,3.4vmin,28px)"}function oE(n){Df.forEach(function(t){if(!(t.om<=0)){if(t.om-=n,t.om<=0||cn!=="oyun"){t.om=0,t.e.style.opacity=0;return}t.y+=n*1.5;var e=j.ekran(t.x,t.y,t.z);t.e.style.opacity=Math.min(1,t.om*1.6),t.e.style.transform="translate(-50%,-50%) translate("+e.x.toFixed(1)+"px,"+e.y.toFixed(1)+"px)"}})}function kc(){var n=j.tank;return n.ucu(ni),n.mili(bc),Y1.copy(ni).sub(bc).normalize()}function lE(n,t){var e=null,i=1;return b.T.forEach(function(r){if(!(r.tip!=="robot"||r.gel<.5)){var s=(r.z-t.z)/(n.z*Ai);if(s>.1&&s<3){var a=t.y+n.y*Ai*s-wc*s*s/2,o=t.x+n.x*Ai*s+b.rz*Rc*s*s/2,l=r.x+(r.vx||0)*s,c=l-o,h=r.y-a,d=Math.max(0,Math.abs(c)-.55),f=Math.max(0,Math.abs(h)-.7),u=Math.max(d/1.3,f/.8);u<i&&(i=u,e={x:c>0?d:-d,y:h>0?f:-f,T:s})}}}),e?{x:e.x/e.T,y:e.y/e.T}:{x:0,y:0}}function cE(){var n=kc(),t=ni,e=b.tip==="robot"?lE(n,t):{x:0,y:0};Fi.push({t:"top",g:j.mermiAl(Pa()?"kf"+Cf():U.sl.ry?"ry":"top"),x:t.x,y:t.y,z:t.z,vx:n.x*Ai+e.x,vy:n.y*Ai+e.y,vz:n.z*Ai,r:.2+U.gv*.05,h:vf()*fS(),del:!!U.sl.ry,v:[],om:4.5,is:0,iz:[],say0:b.hal==="vur"}),b.sonAt=Te,b.hal==="vur"&&b.atis++,yf=.32,af=gS(U.hz)*(Cr(4)?.82:1)*(gn()?wi[gn()].dol:Rr()?.72:1),j.duman(t.x,t.y,t.z-.2,4,.5+U.gv*.09,12171700,n.x*4,n.y*4+.4,n.z*4,.4),xe(Pa()?"kf":"top")}function uE(n){return n<=2?3.2:n<=5?.8:n<=9?.55:.36}function hE(){for(var n=kc(),t=ni.x,e=ni.y,i=ni.z,r=n.x*Ai,s=n.y*Ai,a=n.z*Ai,o=[],l=Math.min(3.2,uE(b.b)*(b.gz?1.6:1)*(of("col")&&!gn()?.6:1)*(gn()?wi[gn()].iz:1)*(1+.4*U.pr.pj+(Cr(2)?.5:0))),c=0;c<l&&o.length<180;){for(var h=0;h<3;h++){var d=i,f=e,u=t;if(s-=wc/60,r+=b.rz*Rc/60,t+=r/60,e+=s/60,i+=a/60,c+=1/60,e<j.yuk(i)||Ic(u,f,d,t,e,i))return o}o.push(t,e,i)}return o}function fE(){for(var n=kc(),t=ni.x,e=ni.y,i=ni.z,r=n.x*Ai,s=n.y*Ai,a=n.z*Ai,o=0;o<230;o++){var l=t,c=e,h=i;s-=wc/60,r+=b.rz*Rc/60,t+=r/60,e+=s/60,i+=a/60;for(var d=null,f=0;f<b.T.length;f++){var u=b.T[f];if(!(h<u.z||i>u.z||h===i)){var p=(h-u.z)/(h-i),x=l+(t-l)*p,g=c+(e-c)*p;(Math.hypot(x-u.x,g-u.y)<u.r+.12||ry(u,x,g,.1))&&(d={x,y:g,z:u.z+.4,on:U.pr.pj>1&&Ki(u)})}}if(d)return d;var m=Ic(l,c,h,t,e,i);if(m)return{x:t,y:e,z:m.z+.4};if(e<j.yuk(i)+.08)return{x:t,y:j.yuk(i)+.14,z:i,yer:1}}return null}function dE(n,t){(b.kt||[]).forEach(function(c){j.sandikSil(c.m)}),b.kt=[];var e=U.pr.db;if(!(!e||t-n<8))for(var i=Math.min(1+e,Math.floor((t-n)/5)),r=0;r<i;r++){var s=e>2&&r%2===1,a=s?.85:e>1&&r%2===0?.56:.4,o=-(n+3+(t-n-3)*r/i),l=(en()-.5)*1.2;b.sn=b.sn.filter(function(c){return Math.abs(c.z-o)>a+c.s*.6?!0:(j.sandikSil(c.m),!1)}),b.kt.push({x:l,z:o,r:a,l:s?0:a>.5?8:7,y:r%2?1:-1,h:0,d:0,m:j.kutukKoy(l,o,a,s?0:a>.5?8:7)})}}function pE(n){var t=j.tank.olcu,e=-Oe-(t.bic||t.L*.52),i=0;if(!b.kt)return 0;var r=!!gn();return b.kt=b.kt.filter(function(s){var a=s.m;if(s.h<2&&!r){var o=e-i-s.r;if(s.z>o&&s.z<-Oe+t.L*.5&&Math.abs(s.x-mn)<t.en+(s.l/2||s.r)){s.h||(s.h=1,xe("tik"),j.duman(s.x,j.yuk(s.z)+.4,s.z,3,1),b.ktM||(b.ktM=1,an("K\xFCt\xFC\u011F\xFC it, yoldan at!",1500)));var l=s.z-o;s.d+=l,s.z=o,a.rotation.x-=l/s.r,s.l||(s.x+=(mn-s.x)*Math.min(1,n*2))}if(s.h&&(i=e-s.z+s.r),s.d>6||s.h&&s.z<-b.sx-j.tank.olcu.L*.5+.4){s.h=2,s.v=s.y*(5.5+en()*1.5),s.vy=2.6;var c=[0,5,8,12][U.pr.db];xe("kir"),Is(c),sa(s.x,j.yuk(s.z)+2.2,s.z,"Yol a\xE7\u0131ld\u0131! +"+c,"#F7DF93",!0)}return a.position.set(s.x,j.yuk(s.z)+s.r,s.z),!0}return s.x+=s.v*n,s.vy-=12*n,s.yk=Math.max(0,(s.yk||0)+s.vy*n),!s.yk&&s.vy<0&&(s.vy*=-.35),s.l&&(a.rotation.y+=(s.y*-1.35-a.rotation.y)*Math.min(1,n*3)),a.rotation.x-=Math.abs(s.v)*n/s.r,a.position.set(s.x,j.yuk(s.z)+s.r+s.yk,s.z),Math.abs(s.x)>12?(j.duman(s.x,.6,s.z,3,1.2),j.sandikSil(a),!1):!0}),i}function Ic(n,t,e,i,r,s){var a=b.duvar;if(b.hal!=="vur")return null;for(var o=0;o<a.length;o++){var l=a[o];if(!(e<l.z||s>l.z||e===s)){var c=(e-l.z)/(e-s),h=n+(i-n)*c,d=t+(r-t)*c;if(Math.abs(h-l.x)<l.w/2+.1&&d<l.y1&&d>l.y0)return l}}return null}function mE(n){if(b.seri=(b.seri||0)+1,b.seri%3===0){var t=Math.min(8,b.seri/3+1);Is(t),sa(n.x,n.y+n.r+1.2,n.z,"\xDCst \xFCste "+b.seri+"! +"+t,"#F7DF93",!0)}}function Qr(n,t,e,i){return Math.hypot(n.x-t,n.y-e,(n.z-i)*.6)}function _p(n,t,e){var i=b.T.filter(Ki);return i.sort(function(r,s){return Qr(r,n,t,e)-Qr(s,n,t,e)}),i}function gE(){if(!(mp()||!U.sl.rk||Vo>0||b&&b.tamir>0||!b||b.hal!=="vur")){var n=_p(0,2,-Oe-Da);if(n.length){Vo=9,xe("roket");for(var t=0;t<4;t++){var e=j.tank.rkUcu(ni),i=t%2?1:-1;Fi.push({t:"rk",bek:t*.14,x:e.x+i*.3,y:e.y,z:e.z,vx:i*(2+t),vy:11+t*.8,vz:-7,he:n[t%n.length],h:rr(U.nm)*1.2,r:.3,om:4})}}}}var _f=13;function yE(){if(!Pa()||Rs>0||!b||b.tamir>0||b.hal!=="vur"||Ss())return;var n=b.T.filter(Ki),t=[];if(!n.length)return;function e(a){return n.filter(function(o){return Qr(a,o.x,o.y,o.z)<6}).length}var i=n.slice().sort(function(a,o){return e(o)-e(a)});t.push(i[0]);var r=wi[gn()];if(r?U.ar.m.fz:xc()>2){var s=i.filter(function(a){return Qr(a,i[0].x,i[0].y,i[0].z)>=6})[0];t.push(s||i[0])}_f=r?U.ar.m.fz>1?10:12.5:xc()>0?11:13,Rs=_f,xe("roket"),yf=.5,t.forEach(function(a,o){var l=j.tank.rkUcu(ni,o);j.duman(l.x,l.y,l.z+1.6,r?4:6,r?.9:1.5,11842218,0,.6,2.4,.5),Fi.push({t:"fz",g:j.mermiAl((r?"hf":"fz")+Cf()),x:l.x,y:l.y,z:l.z,x0:l.x+(t.length>1?o-.5:0),y0:l.y,z0:l.z,x1:a.x,y1:a.y,z1:a.z,he:a,p:-o*.18,su:1.45,yk:7,yr:r?r.yr:6,h:rr(U.nm)*(r?r.fz:3.6)*(t.length>1?.72:1),r:.5})})}function iy(){if(!(cn!=="oyun"||!b)){if(Se){JS();return}rp().length<2||xf>0||Ss()||At.iz>0||b.tamir>0||(xf=.8,b.dg=1,vi=!1,xe("tik"))}}function xE(){b.dg=0,ws(U1()),Ti(),ks(),nr=Math.min(1.45,Math.max(-.18,nr)),Qs=0,b.kal=Math.min(b.kal,Ia()),Pc(),kr(),an(gn()?wi[gn()].ad+" geldi!":Rr()?"F\xFCze kamyonu geldi!":"Tank geldi!",1300)}function vE(){if(!(mp()||!U.sl.hv||Wo>0||b&&b.tamir>0||!b||b.hal!=="vur")){var n=b.T.filter(Ki);if(n.length){var t=null,e=-1;n.forEach(function(r){var s=n.filter(function(a){return Qr(r,a.x,a.y,a.z)<4.6}).length;s>e&&(e=s,t=r)}),Wo=12,xe("havan");var i=j.tank.hvUcu(ni);j.duman(i.x,i.y,i.z,3,.8,12171700,0,1.5,0,.4),Fi.push({t:"hv",g:j.mermiAl("hv"),x:i.x,y:i.y,z:i.z,x0:i.x,y0:i.y,z0:i.z,x1:t.x,y1:t.y,z1:t.z,he:t,p:0,h:rr(U.nm)*2,r:.4})}}}function ry(n,t,e,i){return n.tip==="robot"&&Math.abs(t-n.x)<(n.guc?1.3:1.1)+i&&e>0&&e<(n.guc?3.5:3)+i}function _E(n,t,e,i){var r=null,s=2;return b.T.forEach(function(a){if(!(a.gel<.3||a.cek&&b.boss.asama<2||a.tip==="balon"&&a.k<.5||a.tip==="cik"&&a.c<.3||n.v&&n.v.indexOf(a)>=0)&&!(!Ki(a)&&n.t!=="top")){var o=i-n.z,l=a.r*(b.tip==="siper"||b.tip==="karma"?1.15:.9);if(n.t==="top"&&Math.hypot(n.x-a.x,n.y-a.y,n.z-a.z)<l&&s>1){s=1,r=a,n.dx=a.r;return}if(!(o<=0)){var c=(i-a.z)/o;if(!(c<0||c>1||c>=s)){var h=t+(n.x-t)*c,d=e+(n.y-e)*c,f=Math.hypot(h-a.x,d-a.y);(f<a.r+n.r*.6||n.t==="top"&&ry(a,h,d,n.r*.5))&&(s=c,r=a,n.dx=f,n.cx=h,n.cy=d)}}}}),r}function ME(n){for(var t=Fi.length-1;t>=0;t--){var e=Fi[t],i=e.x,r=e.y,s=e.z,a=!1;if(e.t==="top"||e.t==="mk"||e.t==="dr"){if(e.t!=="dr")e.vy-=wc*n,e.vx+=b.rz*Rc*n;else if(e.as&&e.he.hp>0&&e.z>e.he.z+.6){var o=Qr(e.he,e.x,e.y,e.z)||1;e.vx=(e.he.x-e.x)/o*30,e.vy=(e.he.y-e.y)/o*30,e.vz=(e.he.z-e.z)/o*30}if(e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.iz&&(e.in=(e.in||0)+1)%3===0&&e.iz.push(e.x,e.y,e.z),b.at.length&&zS(e,i,r,s)){e.g&&(e.g.visible=!1),Fi.splice(t,1);continue}var l=b.hal==="vur"&&_E(e,i,r,s);if(l)if(e.t==="top"){var c=e.dx<l.r*.2,h=Ki(l)||l.cek;Ra(l,e.h,c,!0)&&!e.say&&(e.say=1,e.say0&&b.isabet++,mE(l)),e.del||!h?e.v.push(l):a=!0}else Ra(l,e.h,!1,!1),a=!0;if(!a&&(e.t!=="dr"||e.as)){var d=Ic(i,r,s,e.x,e.y,e.z);d&&(a=!0,e.as&&j.parcala(e.x,e.y,d.z+.3,.3,"#C7622B",3,.5),e.t==="top"&&(xe(d.plaka?"celik":"tik"),j.parcala(e.x,e.y,d.z+.4,.5,d.plaka?"#8b939a":"#cbb58a",5,.7),j.duman(e.x,e.y,d.z+.5,3,.8),!d.plaka&&(b.dv=(b.dv||0)+1)%4===0&&an("Namluyu iyice kald\u0131r ya da GER\u0130 ile uzakla\u015F!",2200)))}e.t==="top"&&(e.is-=n)<0&&(e.is=.03,j.duman(e.x,e.y,e.z+.4,1,.3,12894906,0,0,0,.22));var f=j.yuk(e.z);e.y<f+.1&&(a=!0,e.t==="top"&&j.duman(e.x,f+.2,e.z,3,.9)),(e.om=(e.om||1.1)-n)<0&&(a=!0),a&&e.t==="top"&&(!e.say&&e.say0&&(b.seri=0),b.iz=e.iz)}else if(e.t==="rk"){if((e.bek-=n)>0)continue;if(e.g||(e.g=j.mermiAl("rk")),e.om-=n,(!e.he||e.he.hp<=0)&&(e.he=_p(e.x,e.y,e.z)[0]),e.he){var u=e.he.x-e.x,p=e.he.y-e.y,x=e.he.z+.2-e.z,g=Math.hypot(u,p,x)||1,m=1-Math.exp(-n*(4.5-e.om)*1.9);e.vx+=(u/g*21-e.vx)*m,e.vy+=(p/g*21-e.vy)*m,e.vz+=(x/g*21-e.vz)*m,g<e.he.r*.8+.3&&(j.duman(e.x,e.y,e.z,3,1.2,11579046),Ra(e.he,e.h,!1,!1),a=!0)}e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,(e.is=(e.is||0)-n)<0&&(e.is=.06,j.duman(e.x,e.y,e.z+.3,1,.4,12500666,0,0,0,.3)),(e.om<0||b.hal!=="vur")&&(a=!0)}else if(e.t==="bm"){if(e.vy-=15*n,e.y+=e.vy*n,e.vx=e.vz=0,e.he&&e.he.hp>0&&(e.x+=(e.he.x-e.x)*Math.min(1,n*4),e.ty=e.he.y),e.y<Math.max(.3,e.ty)){a=!0,j.duman(e.x,e.y,e.z+.6,7,3,11051670,0,0,0,.36),j.parcala(e.x,e.y,e.z+.3,1,"#59616A",9,1),xe("buyuk");var M=0;b.T.slice().forEach(function(E){b.hal==="vur"&&Ki(E)&&Qr(E,e.x,e.y,e.z)<5.2&&(M++,Ra(E,e.h,!1,!1))}),e.el&&an(M>1?"Tam \xFCst\xFCne! "+M+" hedef birden!":M?"Tam \xFCst\xFCne!":"Az kald\u0131! Dron birazdan yine haz\u0131r.",1500)}}else{if(e.p+=n/(e.su||1.15),e.p<0){e.g.visible=!1;continue}e.g.visible=!0,e.he&&e.he.hp>0&&(e.x1=e.he.x,e.y1=e.he.y,e.z1=e.he.z),e.x=e.x0+(e.x1-e.x0)*e.p,e.z=e.z0+(e.z1-e.z0)*e.p,e.y=e.y0+(e.y1-e.y0)*e.p+Math.sin(e.p*Math.PI)*(e.yk||5.5),e.t==="fz"&&(e.is=(e.is||0)-n)<0&&(e.is=.05,j.duman(e.x,e.y,e.z+1.2,1,.8,12500666,0,0,.5,.4)),e.vx=e.x-i,e.vy=e.y-r,e.vz=e.z-s,e.p>=1&&(a=!0,j.duman(e.x,e.y,e.z+.5,e.t==="fz"?8:6,e.t==="fz"?3:2.4,11051670),xe("buyuk"),e.t==="fz"&&b.hal==="vur"&&j.parcala(e.x,e.y,e.z+.3,1,"#"+("00000"+j.fkRenk[Cf()][1].toString(16)).slice(-6),10,1),b.T.slice().forEach(function(E){b.hal==="vur"&&Ki(E)&&Qr(E,e.x,e.y,e.z)<(e.yr||4.6)&&Ra(E,e.h,!1,!1)}))}a?(e.g&&(e.g.visible=!1),Fi.splice(t,1)):e.t==="bm"?e.g.position.set(e.x,e.y,e.z):j.mermiKoy(e.g,e.x,e.y,e.z,e.vx,e.vy,e.vz,e.t==="top"?.8+U.gv*.14:1)}}function sy(){Fi.forEach(function(n){n.g&&(n.g.visible=!1)}),Fi=[]}function bE(n,t){var e=$t.rng(n*577+29),i=[],r=[],s=.05+.055*Math.min(1,(n-1)/8),a,o,l;for(a=0;a<t;a++){r.push(a?r[a-1]+ES:30);var c=r[a]+6,h=a?r[a-1]+26:7;for(l=c;l-h>6;)o=Math.min(l-h,13+e()*8),i.push({z:-(l-o/2),w:o,h:o*s*(.62+e()*.38)}),l-=o+e()*1.5}return{X:r,T:i}}function Mp(n){kf(n)?WE(n):Ec(n)}function Ec(n,t){b&&Lf(),b=t?{gr:t}:null,ks(),b=null;var e=t?t.D:RS(n),i=bE(n,e.length);Oe=0,ei=0,Qs=0,uc=0,hc=0,mn=dr=No=0,mf="";var r=[];t&&t.ar==="dere"&&(e.forEach(function(s,a){var o=a?i.X[a-1]+16:16;i.X[a]-o>9&&r.push({z:-o,w:5.4})}),i.T=i.T.filter(function(s){return!r.some(function(a){return Math.abs(a.z-s.z)<(a.w+s.w)/2+.8})})),mf="",lp(K1(n,t),n,i.X[e.length-1],i.T),r.forEach(function(s){j.dereKoy(s.z,s.w)}),b={gr:t||null,dr:r,b:n,D:e,at:[],rz:0,X:i.X,di:-1,T:[],hal:"git",bek:0,para:0,atis:0,isabet:0,tam:0,kirik:0,hasar:0,sn:[],duvar:[],sonAt:-9,sx:i.X[0],kal:Ia(),tamir:0},Fi=[],j1(),Vo=Wo=Rs=0,Jr=0,nr=.16,Ir(),vi=!1,qn("oyun"),kr(),MS(n),ay(),an(n===1?on.kum==="joy"?"Sol parma\u011F\u0131n\u0131 yukar\u0131 it, tank\u0131 s\xFCr!":"\u0130LER\u0130 tu\u015Funa bas\u0131l\u0131 tut, tank\u0131 s\xFCr!":t?fp()?"Do\u011Fru se\xE7im! Sonunda fazladan alt\u0131n var.":ra[t.ar].ad+" zorlu! Dikkatli s\xFCr.":mi.haber(n)||"B\xF6l\xFCm "+n+" \xB7 "+$t.TEMA[Ho(n)].ad,3200)}function Lf(){j.tank.kok.visible=!0,Se&&(Se=null,Es.sakla(),yp()),sy(),j.temizle(),j.ruzgarKoy(0),j.nisanCiz(null),j.izCiz(null),j.bariyerSil()}function ay(){(b.gidenler||[]).forEach(j.hedefSil),b.duvar.forEach(function(l){l.m&&j.nesneSil(l.m)}),b.donen&&j.nesneSil(b.donen.g),b.duvar=[],b.donen=null,b.hal="git",b.di++,b.sx=b.X[b.di],b.gidenler=null,b.dev=null,b.gorev=null,b.iz=null,b.gz=YS(b.b,b.di),b.gzS=0,Ac(),b.sn.forEach(function(l){j.sandikSil(l.m)});var n=$t.rng(b.b*71+b.di*13),t=b.di?b.X[b.di-1]+8:8,e=b.sx-3,i=3+Math.floor(n()*2);b.sn=[];for(var r=0;r<i;r++){var s=1+Math.floor(n()*3)*.16,a=(n()-.5)*(b.b<3?2.2:5.4),o=-(t+(e-t)*((r+.2+n()*.6)/i));b.sn.push({x:a,z:o,s,m:j.sandikKoy(a,o,s)})}dE(t,e),b.bar=0,j.bariyer(-b.sx-j.tank.olcu.L*.5-1.1,j.tank.olcu.en+Mc+.3),j.bariyerAc(0)}var Qs=0,SE=[26,17,12],EE=[17,11,8];function TE(n){var t=!!gn(),e=sf();Te+=n,yf*=Math.exp(-n*9),af=Math.max(0,af-n),Vo=Math.max(0,Vo-n),Wo=Math.max(0,Wo-n),Rs=Math.max(0,Rs-n),xf=Math.max(0,xf-n),j.tank.fuzeDolu&&j.tank.fuzeDolu(Math.max(0,1-Rs/1.4));var i=j.tank,r=i.olcu;b.gidenler&&b.gidenler.forEach(function(O){O.git=Math.max(0,O.git-n*1.3)}),b.tamir>0&&(b.tamir-=n)<=0&&(b.kal=Ia(),b.tamir=0,an("Tank haz\u0131r!",1200));var s=b.tamir>0;s&&en()<n*2.5&&j.duman(mn+(en()-.5)*r.en,r.yuk,-Oe,1,.8,10132118,0,.6,0,.3);var a=!t&&b.dr.some(function(O){return Math.abs(-Oe-O.z)<O.w/2+r.L*.4}),o=s||Ss()?0:up(),l=o*gf*(ep()?Math.min(1.12,f1()):f1())*(a&&of("dere")?.5:a?.85:of("kar")&&!t?Math.min(1,.85+.05*U.pr.kp):1)*(o<0?.7:1),c=t?SE[e]:26;ei+=Math.max(-c*n,Math.min(c*n,l-ei));var h=Math.max(0,b.di?b.X[b.di-1]-2:0,b.sx-26),d=Oe+ei*n;d>b.sx&&(d=Math.max(Oe>b.sx?Oe:b.sx,Math.min(d,b.sx)),ei>0&&(ei=0),o>.3&&b.hal==="vur"&&!(b.uyT>0)&&(b.uyT!==void 0&&an("Yol kapal\u0131. Hedefleri vur, bariyer a\xE7\u0131ls\u0131n!",1600),b.uyT=5)),d<h&&(d=Math.max(d,Math.min(Oe,h)),ei<0&&(ei=0)),b.uyT&&(b.uyT=Math.max(0,b.uyT-n)),Oe=d,a&&Math.abs(ei)>1.5&&en()<n*16&&j.duman(mn+(en()<.5?-1:1)*r.en*.9,.4,-Oe-r.L*.35+en()*r.L*.7,1,1,14477548,(en()-.5)*2,1.6,0,.4);var f=t?EE[e]:of("kar")&&U.pr.kp<2?5+3*U.pr.kp:17;dr+=Math.max(-f*n,Math.min(f*n,(s||Ss()?0:hp())*4.6*hS()-dr)),mn+=dr*n;var u=fn<Rn?2.1:Mc;Math.abs(mn)>u&&(mn=u*Math.sign(mn),dr=0),No+=(-dr*.055-No)*(1-Math.exp(-n*6)),g1+=(Math.abs(ei)>.3?ei:Math.abs(dr)*.6)*n;var p=r.L*.42,x=j.yuk(-Oe-p),g=j.yuk(-Oe+p);hc+=(Math.max((x+g)/2,j.yuk(-Oe)-.06)-hc)*(1-Math.exp(-n*(t?5:20))),uc+=(Math.atan2(x-g,2*p)*(1-.07*U.pr.db-(Cr(3)?.35:0))-uc)*(1-Math.exp(-n*6)),Math.abs(ei)+Math.abs(dr)>2&&en()<n*(t?3:7)&&j.duman(mn+(en()<.5?-1:1)*r.en*(t?1.5:.8),j.yuk(-Oe+r.L*.5)+.25,-Oe+r.L*.5*(ei<0?-1:1),1,.9,0,0,.2,1,.3);var m=Ss()?0:(Ui.yuk?1:0)-(Ui.asa?1:0),M=Ss()?0:(Ui.sag?1:0)-(Ui.sol?1:0);if(m!==b.ny&&(b.ny=m,ac=0),M!==b.nx&&(b.nx=M,sc=0),m?(ac=Math.min(1,ac+n*1.8),nr=Math.max(-.2,Math.min(1.46,nr+m*n*(.17+ac*.95)))):ac=0,M?(sc=Math.min(1,sc+n*1.8),Jr=Math.max(-1.15,Math.min(1.15,Jr+M*n*(.17+sc*1.05)))):sc=0,Ss()&&(Je.x=Je.y=0),Je.x||Je.y){var E=1-Math.exp(-n*20),S=Math.max(-1.15,Math.min(1.15,Jr+Je.x*E)),C=Math.max(-.2,Math.min(1.46,nr+Je.y*E));Je.x=S===Jr?0:Je.x*(1-E),Je.y=C===nr?0:Je.y*(1-E),Jr=S,nr=C,Math.abs(Je.x)+Math.abs(Je.y)<1e-5&&(Je.x=Je.y=0)}var A=pE(n);if(b.sn=b.sn.filter(function(O){if(-Oe-O.z<(r.bic||r.L*.52)+A+O.s*.5&&O.z+Oe<r.L*.52+O.s*.5&&Math.abs(O.x-mn)<r.en+O.s*.45){var L=j.yuk(O.z);j.sandikSil(O.m),j.parcala(O.x,L+O.s*.5,O.z,O.s*.8,"#D2A566",14,.9),j.duman(O.x,L+.5,O.z,3,1.1),xe("kir");var $=[1,2,3,5][U.pr.db]*(gn()==="na"?2:1);return Is($),sa(O.x,L+2+r.yuk,O.z,"+"+$,"#F7DF93",!0),!1}return!0}),b.hal==="git"){var y=b.sx-Oe;(y<.6||y<9&&Math.abs(ei)<.6)&&J1()}else if(b.hal==="bitti"&&(b.bek-=n)<=0)if(b.di+1<b.D.length)ay();else{AE();return}if(b.bar+=((b.hal==="bitti"||Se&&b.askK?1:0)-b.bar)*(1-Math.exp(-n*(Se?9:4))),j.bariyerAc(b.bar),b.dev&&!b.dev.dus){var T=b.dev;T.don?T.aci+=n*.32:T.tip==="gemi"?T.aci=Math.sin(Te*.9)*.045:T.asili&&(T.aci=Math.sin(Te*.8)*.06)}At.iz>0&&(At.iz-=n);var F=pr()||At.iz>0;LS(F?0:n),WS(n),HS(n),b.T.slice().forEach(function(O){OS(O,F?n*.5:n)});var z=b.hal==="bitti"?Math.min(1,Math.max(0,b.bek/1.5)):1;b.gd=b.hal==="vur"?Math.min(1,(b.gd||0)+n*1.1):b.hal==="git"?0:z,b.duvar.forEach(function(O){O.yan?(O.x=O.x0+Math.sin(Te*O.hiz+O.faz)*O.g,O.m.position.x=O.x,O.m.position.y=-(1-b.gd)*9):O.plaka&&(O.y=O.by+Math.sin(Te*O.hiz+O.faz)*O.g,O.y0=O.y-O.h/2,O.y1=O.y+O.h/2,O.m.userData.p.position.y=Math.max(O.h/2,O.y),O.m.position.y=-(1-b.gd)*11)}),b.donen&&(b.donen.g.userData.d.rotation.z=Te*b.donen.h,b.donen.g.position.y=-(1-b.gd)*11),i.kule.rotation.y=-Jr-No,i.namlu.rotation.z=nr,Qs+=((t&&b.hal==="git"&&b.sx-Oe>7?2.2:0)-Qs)*(1-Math.exp(-n*1.3)),t&&i.ucus(-ei/gf*.11,dr*.045,Se||b.as,Te),i.kok.position.set(mn,hc+Qs,-Oe),i.kok.rotation.set(t?0:uc,No,0),i.guncelle(g1,yf,Te),j.durus(j.kamera,-Oe,0,mn*(fn<Rn?.45:.75),Qs*.9),bf()&&(j.icKam(nr),j.icFzYon(Jr,nr),BE()),J0=pr()||At.iz>0?1:Se&&(Se.hal==="var"||Se.hal==="in"&&Se.t>.5)?2:0,i.kok.visible=ia!==2,ia===2&&(Se||b.askC)&&j.askerKoy(Se?b.askC=Se.cam:b.askC),ia===1&&At.or&&(pr()&&Z0.lerp(ln.L.bd.p,1-Math.exp(-n*2)),j.dronTakip(Z0,At.or)),bf()!==!!bp&&kr(),pr()&&vi&&(vi=!1,ny());var X=pr(),I=Ss();if(!s&&!I&&!(At.iz>0)&&(Ui.ates||vi)&&af<=0&&(cE(),vi=!1),(t?U.ar.m.mk:U.sl.mk)&&Ui.ates&&!s&&!I&&(y1-=n)<0){y1=.15;var G=kc(),D=i.mkUcu(bc);G.x+=(en()-.5)*.06,G.y+=(en()-.5)*.06,Fi.push({t:"mk",g:j.mermiAl("mk"),x:D.x,y:D.y,z:D.z,vx:G.x*Ai,vy:G.y*Ai,vz:G.z*Ai,r:.1,h:rr(U.nm)*(t?U.ar.m.mk*.09:Cr(4)?.18:.09),om:3}),xe("mk")}j.projektor(U.gv>=3?U.pr.pj:0,-Jr-No);var Y=X?If(ln.L.bd.p.x,ln.L.bd.p.z):null;j.dusecek(X?{x:Y?Y.x:ln.L.bd.p.x,y:j.yuk(Y?Y.z:ln.L.bd.p.z)+.16,z:Y?Y.z:ln.L.bd.p.z,yer:1,on:Y}:U.pr.pj&&U.gv>=3&&b.hal==="vur"&&!s&&!Se?fE():null),eE(n),ZS(n),ME(n),j.adim(n,b.dev?b.dev.aci:0,b.rz)}function AE(){var n=b.atis?b.isabet/b.atis:1,t=n>=.6?3:n>=.35?2:1,e=t*(8+Math.min(b.b,40));Is(e);var i=fp()?Math.round(b.para*.4):0,r=b.gr&&b.gr.zor?Math.round(b.para*.3):0;Is(i+r),U.yl[b.b]=Math.max(U.yl[b.b]||0,t),b.b>=U.bol&&(U.bol=b.b+1),U.gv>=3&&U.pr.n++,U.pr.fn++;var s=sf();gn()&&U.ar.u++;var a=sf()>s?G0[sf()][1]:"",o=Oo.indexOf(U.pr.fn),l=$r().tp;Ni.g[l]=(Ni.g[l]||0)+1,ap();var c=U.gv>=3&&ta[U.pr.n];c&&(!Ca(c)||P1(c))&&(c=""),In=Math.min(U.bol,b.b+1),Ti(),xe("bitis"),On.ac=!1,dt("sBas").textContent=b.boss?"Boss y\u0131k\u0131ld\u0131!":"B\xF6l\xFCm "+b.b+" tamam!",dt("sYil").innerHTML="";for(var h=0;h<3;h++){var d=$t.tuval(128,128),f=d.getContext("2d");f.translate(64,66),wE(f,54,h<t),dt("sYil").appendChild(d)}dt("sTab").innerHTML="<tr><td>K\u0131r\u0131lan tahta</td><td>"+b.kirik+"</td></tr><tr><td>Tam isabet</td><td>"+b.tam+"</td></tr><tr><td>Y\u0131ld\u0131z \xF6d\xFCl\xFC</td><td>+"+e+"</td></tr>"+(i?"<tr><td>Do\u011Fru donan\u0131m \xF6d\xFCl\xFC</td><td>+"+i+"</td></tr>":"")+(r?"<tr><td>Zorlu yol \xF6d\xFCl\xFC</td><td>+"+r+"</td></tr>":"")+(b.odul?"<tr><td>Boss \xF6d\xFCl\xFC"+(b.ilk?" ve kupa":"")+"</td><td>+"+b.odul+"</td></tr>":"")+(b.prc?"<tr><td>"+wi[b.prc[0]].ad+": "+b.prc[2]+"</td><td>"+b.prc[1]+" / 3</td></tr>":"")+"<tr><td>Bu b\xF6l\xFCmde alt\u0131n</td><td>+"+b.para+"</td></tr>";var u=oy();dt("sNot").textContent=c?(c[0]==="t"?"Yeni tank hediye: ":"Yeni par\xE7a a\xE7\u0131ld\u0131: ")+Q0(c)+(c[0]==="t"?"! Garajdan al.":"!"):u?"Garajda alabilece\u011Fin yeni par\xE7a var: "+u+"!":"R\xFCtben: "+B1().ad;var p=U.gv>=6?ta.filter(function(g){return g[0]==="t"&&!Ca(g)})[0]:"";if(o>=0?dt("sNot").textContent=o?"F\xFCze kamyonun geli\u015Fti! "+L1[o]:"Hediye: F\xDCZE KAMYONU! Oyunda KAMYON d\xFC\u011Fmesine bas.":a?dt("sNot").textContent="Pilot r\xFCtben y\xFCkseldi: "+a+"! Helikopter art\u0131k ger\xE7e\u011Fi gibi s\xFCz\xFCl\xFCyor.":p&&(dt("sNot").textContent+=" Gizli tanka "+(ta.indexOf(p)-U.pr.n)+" b\xF6l\xFCm kald\u0131."),dt("sGaraj").className=u||c&&c[0]==="t"?"al":"",dt("sDevam").textContent=mi.bossMu(b.b+1)?"Boss b\xF6l\xFCm\xFC!":kf(b.b+1)?"G\xF6zc\xFC g\xF6revi!":"B\xF6l\xFCm "+(b.b+1),qn("sonuc"),Mf(),rf){var x=rf;rf="",ws(x),Ti(),Nf(x,"sonuc")}}function oy(){var n=ea();if(U.gv<6&&n>=$t.GOVDE[U.gv+1].p)return $t.GOVDE[U.gv+1].ad+" g\xF6vde";var t=ff.filter(function(r){return!U.sl[r.id]&&U.gv>=r.gv&&n>=r.p})[0];if(t)return t.ad;if(U.nm<mc&&n>=F1(U.nm))return"g\xFC\xE7l\xFC namlu";if(U.hz<gc&&n>=O1(U.hz))return"h\u0131zl\u0131 doldurma";var e=ta.filter(function(r){return Ca(r)&&!P1(r)&&uS(r)&&n>=D1(r)})[0];if(e)return Q0(e);var i=Uo()?Object.keys(Bo).filter(function(r){return U.ar.m[r]<2&&n>=Bo[r].p[U.ar.m[r]]})[0]:"";return i?Bo[i].ad:""}function wE(n,t,e){n.beginPath();for(var i=0;i<10;i++){var r=-Math.PI/2+i*Math.PI/5,s=i%2?t*.45:t;i?n.lineTo(Math.cos(r)*s,Math.sin(r)*s):n.moveTo(Math.cos(r)*s,Math.sin(r)*s)}n.closePath(),n.lineJoin="round",n.fillStyle=e?"#E2B23C":"#d6d1c4",n.fill(),n.lineWidth=t*.1,n.strokeStyle=e?"#8a6414":"#b5af9f",n.stroke()}function RE(n,t,e,i){n.fillStyle="#8a6414",n.beginPath(),n.arc(t,e,i,0,bn),n.fill(),n.fillStyle="#E2B23C",n.beginPath(),n.arc(t,e,i*.86,0,bn),n.fill(),n.save(),n.translate(t,e),n.beginPath();for(var r=0;r<10;r++){var s=-Math.PI/2+r*Math.PI/5,a=r%2?i*.25:i*.56;r?n.lineTo(Math.cos(s)*a,Math.sin(s)*a):n.moveTo(Math.cos(s)*a,Math.sin(s)*a)}n.closePath(),n.fillStyle="#FFF0BE",n.fill(),n.restore()}var B0="";function Mf(){if(b&&(B0=""),cn==="menu"||!b){var n=ks();!b&&B0!==Ho(In)+"|"+In&&(B0=Ho(In)+"|"+In,lp(Ho(In),In,60)),Oe=0,mn=0,n.kok.position.set(0,0,0),n.kok.rotation.set(0,0,0),n.kule.rotation.y=Math.sin(Te*.4)*.12,n.namlu.rotation.z=.12+Math.sin(Te*.5)*.04,n.guncelle(0,0,Te),ln.evde(n,Te),j.menuKam(0,Te),window.__CIZME||j.ciz(0);return}b.T.concat(b.gidenler||[]).forEach(function(t){j.hedefCiz(t,Te)}),j.nisanCiz(b.hal==="vur"&&!ia&&!Se?hE():null),j.izCiz(b.hal==="vur"&&!Se?b.iz:null),window.__CIZME||j.ciz(-Oe),b.as&&(on.goz&&!window.__CIZME&&lf(),$S()),b.dg&&(window.__CIZME||lf(),xE()),ia!==J0&&(window.__CIZME||lf(),ia=J0,bf()!==!!bp&&kr())}var ia=0,J0=0,cc=0;function lf(){var n=dt("gecis"),t=dt("sahne");n.width=t.width,n.height=t.height,n.getContext("2d").drawImage(t,0,0),cc=.7,n.style.opacity=1}function CE(n){if(cc>0){cc=Math.max(0,cc-n);var t=cc/.7;dt("gecis").style.opacity=t*t*(3-2*t)}}function $0(){var n=b.b!==1||b.di?"":b.hal==="git"?"bIleri":b.hal==="vur"&&!b.atis?"bAtes":"";n!==$0.h&&($0.h=n,["bIleri","bAtes"].forEach(function(t){dt(t).classList.toggle("goster",t===n)}))}var cf=1;function Tc(n){var t=dt("gtank"),e=t.clientWidth,i=t.clientHeight,r=Math.min(1.5,devicePixelRatio||1);if(e){(t.width!==Math.round(e*r)||n)&&(t.width=Math.round(e*r),t.height=Math.round(i*r));var s=ks();s.fuzeDolu&&s.fuzeDolu(1),cf+=(1-cf)*.07,s.kule.rotation.y=Math.sin(Te*.35)*.2,s.namlu.rotation.z=.1,s.guncelle(0,0,Te),ln.evde(s,Te),window.__CIZME||j.garajCiz(t,s,.85+Te*.22,2.4+s.olcu.yuk*.7,0,cf)}}function Ei(n){var t=document.createElement("div");if(t.className="kr"+(n.var?" var":""),n.ciz){var e=$t.tuval(300,156),i=e.getContext("2d");i.translate(150,78),n.ciz(i),t.appendChild(e)}var r=document.createElement("b");if(r.textContent=n.ad,t.appendChild(r),n.kd){var s=document.createElement("div");s.className="kd";for(var a=0;a<n.kd[1];a++){var o=document.createElement("i");a<n.kd[0]&&(o.className="d"),s.appendChild(o)}t.appendChild(s)}if(n.y){var l=document.createElement("span");l.textContent=n.y,t.appendChild(l)}var c=document.createElement("button");return c.dataset.id=n.id,n.bitti?(c.textContent=n.bitti,c.disabled=!n.tikla,n.tikla&&(c.onclick=n.tikla)):n.kilit?(c.textContent=n.kilit,c.disabled=!0):ea()<n.p?(c.textContent=n.p-ea()+" alt\u0131n daha",c.disabled=!0):(c.className="al",c.textContent=n.p?n.p+" alt\u0131na al":"Hediye! Takal\u0131m",c.onclick=function(){ea()<n.p||(U.hc+=n.p,n.al(),Ti(),Nn(),xe("al"),ka(),n.dene&&IE(n.dene,n.ad,n.y))}),t.appendChild(c),t}var $s=[];function zf(n,t){j.resimVar(t)?j.resim(n,t):$s.push([n,t])}function Lo(n,t){return function(e){zf(e,Object.assign({gv:t,nm:U.nm,boya:U.sb},n))}}var xi={mk:function(n){n.fillStyle="#2b2f33",n.fillRect(-8,10,16,40),n.fillStyle=$t.celik(n,-18,18),$t.yuv(n,-62,-18,74,34,7),n.fill(),n.fillStyle="#4b5157",n.fillRect(12,-13,84,9),n.fillRect(12,2,84,9),n.fillStyle="#23272b",n.fillRect(90,-17,14,32),n.fillStyle="#caa14a";for(var t=0;t<5;t++)n.fillRect(-52+t*11,18,7,18)},rk:function(n){n.rotate(-.18),n.fillStyle=$t.dik(n,-40,40,$t.BOYA.orman.r.slice(0,3)),$t.yuv(n,-80,-40,120,80,9),n.fill(),n.fillStyle="#17191c",n.fillRect(26,-32,14,64),[-18,18].forEach(function(t){n.fillStyle="#d5dade",n.fillRect(36,t-9,26,18),n.fillStyle="#b5523a",$t.cok(n,[60,t-12,88,t,60,t+12]),n.fill()})},hv:function(n){n.fillStyle="#2b2f33",$t.yuv(n,-50,44,100,18,6),n.fill(),n.translate(0,44),n.rotate(.5),n.fillStyle=$t.celik(n,-110,0),$t.yuv(n,-23,-108,46,108,8),n.fill(),n.fillStyle="#17191c",n.beginPath(),n.ellipse(0,-106,21,8,0,0,bn),n.fill()},dr:function(n){$t.tankDron(n,0,12,2.6)},lz:function(n){n.strokeStyle="rgba(127,196,214,.55)",n.lineWidth=12,n.beginPath(),n.moveTo(10,4),n.lineTo(140,52),n.stroke(),n.strokeStyle="#E4F4F5",n.lineWidth=4,n.stroke(),$t.tankDron(n,-44,-8,2.2)},bd:function(n){$t.tankDron(n,0,-22,2.4),n.fillStyle="#3B4147",n.beginPath(),n.ellipse(0,38,17,22,0,0,bn),n.fill(),n.fillStyle="#B8612E",n.fillRect(-17,34,34,6),n.fillStyle="#69727a",n.fillRect(-7,6,14,12),n.fillStyle="#B8612E",n.fillRect(-16,8,32,5)},ry:function(n){n.rotate(-.12),n.fillStyle=$t.celik(n,-17,17),$t.yuv(n,-110,-15,210,30,5),n.fill(),n.fillStyle="#7fc4d6";for(var t=0;t<6;t++)$t.yuv(n,-30+t*20,-23,10,46,4),n.fill();n.fillStyle="#23272b",$t.yuv(n,92,-22,22,44,4),n.fill()},nm:function(n){n.rotate(-.12),n.fillStyle=$t.celik(n,-17,17),$t.yuv(n,-110,-15,200,30,5),n.fill(),n.fillStyle=$t.BOYA[U.sb].r[1],$t.yuv(n,-50,-21,56,42,6),n.fill(),n.fillStyle="#3b4147",$t.yuv(n,74,-24,36,48,5),n.fill(),n.fillStyle="#17191c",n.fillRect(82,-13,6,26),n.fillRect(95,-13,6,26)},hz:function(n){[-60,-10,40].forEach(function(t,e){n.fillStyle="#caa14a",$t.yuv(n,t,-14,34,66,4),n.fill(),n.fillStyle="#8a6414",n.fillRect(t,42,34,8),n.fillStyle="#5b636a",n.beginPath(),n.moveTo(t,-14),n.quadraticCurveTo(t+4,-50,t+17,-62),n.quadraticCurveTo(t+30,-50,t+34,-14),n.closePath(),n.fill()})}};function E1(n){var t=ta.indexOf(n)-U.pr.n;return Ei({id:"kp_"+n,ad:n[0]==="t"?"Gizli tank":"Gizli par\xE7a",y:t+" b\xF6l\xFCm daha bitir, a\xE7\u0131ls\u0131n.",ciz:function(e){e.fillStyle="#39424A",$t.yuv(e,-52,-30,104,84,12),e.fill(),e.strokeStyle="#39424A",e.lineWidth=12,e.beginPath(),e.arc(0,-32,28,Math.PI,0),e.stroke(),e.fillStyle="#E2B23C",e.font="900 58px Arial",e.textAlign="center",e.textBaseline="middle",e.fillText("?",0,15)},kilit:t+" b\xF6l\xFCm sonra"})}function T1(n){var t=n?ts[n]:{ad:"Titan",y:"\u0130lk b\xFCy\xFCk tank\u0131n."},e=!n||U.pr.ac[n],i=U.pr.tp===n;return Ei({id:"t"+n,ad:t.ad,y:t.y,ciz:function(r){zf(r,{gv:6,nm:U.nm,boya:U.sb,tp:n,sl:{}})},p:0,var:i,bitti:e?i?"Se\xE7ili":"Se\xE7":"",tikla:e&&!i?function(){U.pr.tp=n,Ti(),Nn(),xe("al"),ka()}:null,dene:"t"+n,al:function(){U.pr.ac[n]=1,U.pr.tp=n}})}var kE={db:"K\xFCt\xFCkleri \xF6n\xFCne katt\u0131!",kp:"Karl\u0131 tepeye t\u0131rman\u0131yor!",zh:"Toplar z\u0131rhtan sekiyor!",pj:"Hedefleri tek tek buluyor!",mt:"H\u0131zlan\u0131yor!",rd:"Saklanan robotlar\u0131 buldu!"},ly=0;function IE(n,t){var e=n[0]==="t";ly=dt("garaj").scrollTop,ip=1,ks(),dt("dnA").textContent=t,dt("dnY").textContent=e?ts[+n[1]].y:kE[n.slice(0,2)],qn("deneme"),j.deneme.basla(e?n:n.slice(0,2),+n[e?1:2],xe)}function cy(){cn==="deneme"&&(j.deneme.bitir(),ip=0,_c="",qn("garaj"),dt("garaj").scrollTop=ly)}dt("dnG").onclick=cy;function ka(){dt("gPara").textContent=ea();var n=dt("gliste");n.innerHTML="",$s=[];function t(u){var p=document.createElement("h3");p.textContent=u,n.appendChild(p);var x=document.createElement("div");return x.className="gr",n.appendChild(x),x}var e=function(u){return function(){ws(u),Ti(),Nn(),xe("al"),ka(),Tc(1)}},i=function(u,p,x,g){var m=document.createElement("div");return m.className="kr fkr",m.innerHTML="<b>"+u+"</b><span>Hepsi bedava, istedi\u011Fin zaman de\u011Fi\u015Ftir.</span><div></div>",j.fkRenk.forEach(function(M,E){var S=document.createElement("button");S.style.background="#"+("00000"+M[1].toString(16)).slice(-6),S.setAttribute("aria-label",M[0]),S.dataset.id=p+E,x===E&&(S.className="sc"),S.onclick=function(){var C=dt("garaj").scrollTop;g(E),Ti(),Nn(),xe("al"),ka(),Tc(1),dt("garaj").scrollTop=C},m.lastChild.appendChild(S)}),m},r=t("Ara\xE7lar"),s=Rf();r.appendChild(Ei({id:"ar_tank",ad:V1($r().tp),y:"Her zaman seninle. Par\xE7alar\u0131 a\u015Fa\u011F\u0131da.",ciz:Lo({tp:$r().tp},U.gv),p:0,var:s==="tank",bitti:s==="tank"?"Se\xE7ili":"Se\xE7",tikla:s==="tank"?null:e("tank")}));var a=z1();if(wf.forEach(function(u){var p=wi[u],x=U.ar.v[u],g=U.ar.p[u]||0;r.appendChild(Ei({id:"ar_"+u,ad:p.ad,kd:x?null:[g,3],y:x?p.y:a===u?(g?H0.slice(0,g).join(" ve ")+" haz\u0131r. ":"")+"S\u0131radaki par\xE7a: "+H0[g]+". Bir b\xF6l\xFCm bitir, kazan!":p.y,ciz:Lo({ar:u,hr:U.ar.r,hm:U.ar.m,aci:.95},U.gv),p:0,var:s===u||!x&&a===u,bitti:x?s===u?"\u{1F389} Geli\u015Fini izle":"Se\xE7":a===u?"Par\xE7a "+g+" / 3":"Bunu topla",tikla:x?s===u?function(){Nn(),Nf(u,"garaj")}:e(u):a===u?null:function(){U.ar.hd=u,Ti(),Nn(),xe("al"),ka()}}))}),!df())r.appendChild(Ei({id:"fk",ad:"Gizli kamyon",y:Oo[0]-U.pr.fn+" b\xF6l\xFCm daha bitir, hediye a\xE7\u0131ls\u0131n.",ciz:xi.nm,kilit:Oo[0]-U.pr.fn+" b\xF6l\xFCm sonra"}));else{var o=xc(),l=Oo[o+1];r.appendChild(Ei({id:"fk",ad:"F\xFCze kamyonu",kd:[o+1,4],y:L1[o]+(l?" "+(l-U.pr.fn)+" b\xF6l\xFCm sonra geli\u015Fir.":""),ciz:Lo({fk:1,fr:U.pr.fr,fs:o,aci:.95},U.gv),p:0,var:Rr(),bitti:Rr()?"Se\xE7ili, tanka d\xF6n":"Se\xE7",tikla:e(Rr()?"tank":"fk")}))}Uo()&&(r=t("Helikopter par\xE7alar\u0131"),Object.keys(Bo).forEach(function(u){var p=Bo[u],x=U.ar.m[u],g=Object.assign({},U.ar.m);g[u]=Math.min(2,x+1),r.appendChild(Ei({id:"hp_"+u,ad:p.ad,kd:[x,2],y:p.y[x],ciz:Lo({ar:Uo(),hr:U.ar.r,hm:g,aci:u==="mo"?2.3:.75},U.gv),p:p.p[x]||0,var:x,bitti:x>1?"Son a\u015Fama!":"",al:function(){U.ar.m[u]++}}))}),r.appendChild(i("Helikopterin rengi","hr",U.ar.r,function(u){U.ar.r=u,ws(Uo())}))),df()&&(Uo()?r:t("Kamyonun boyas\u0131")).appendChild(i("Kamyonun rengi","fr",U.pr.fr,function(u){U.pr.fr=u,ws("fk")})),r=t("Tank\u0131n\u0131 b\xFCy\xFCt");var c=U.gv<6?U.gv+1:6,h=ff.filter(function(u){return u.gv===c})[0];if(r.appendChild(Ei({id:"gv",ad:U.gv<6?$t.GOVDE[c].ad+" g\xF6vde":"Titan g\xF6vde",kd:[U.gv,6],y:U.gv<6?"Tank ve mermi b\xFCy\xFCr. "+(h?h.ad+" tak\u0131labilir olur.":""):"En b\xFCy\xFCk tank senin!",ciz:Lo({},c),p:$t.GOVDE[c].p,bitti:U.gv>=6?"En b\xFCy\xFCk!":"",al:function(){cf=$t.GOVDE[U.gv].s/$t.GOVDE[U.gv+1].s,U.gv++}})),r.appendChild(Ei({id:"nm",ad:"G\xFC\xE7l\xFC namlu",kd:[U.nm,mc],y:U.nm===7?"S\u0131rada \xE7ift namlu var!":"Tahtalar daha az at\u0131\u015Fta k\u0131r\u0131l\u0131r.",ciz:xi.nm,p:F1(U.nm),bitti:U.nm>=mc?"En g\xFC\xE7l\xFC!":"",al:function(){U.nm++}})),r.appendChild(Ei({id:"hz",ad:"H\u0131zl\u0131 doldurma",kd:[U.hz,gc],y:"Tank daha s\u0131k ate\u015F eder.",ciz:xi.hz,p:O1(U.hz),bitti:U.hz>=gc?"En h\u0131zl\u0131!":"",al:function(){U.hz++}})),U.gv>=3){r=t("Usta par\xE7alar\u0131");var d=ta.filter(function(u){return!Ca(u)&&(u[0]!=="t"||U.gv>=6)})[0];if(["db","kp","zh","pj","mt","rd"].forEach(function(u){var p=yc[u],x=U.pr[u],g=u+Math.min(3,x+1),m={};if(!x&&!Ca(g)){g===d&&r.appendChild(E1(g));return}Object.keys(yc).forEach(function(M){m[M]=M===u?Math.min(3,x+1):0}),r.appendChild(Ei({id:u,ad:x>=3?"Efsane "+p.ad.toLocaleLowerCase("tr"):Q0(g),kd:[x,3],y:x>=3?p.y[2]:p.y[x],ciz:function(M){zf(M,{gv:Math.max(3,U.gv),nm:U.nm,boya:U.sb,tp:$r().tp,pr:m,aci:u==="mt"?3.75:u==="rd"||u==="pj"?.5:.85,yakin:u})},p:D1(g),var:x,bitti:x>=3?"Son a\u015Fama!":"",kilit:Ca(g)?"":ta.indexOf(g)-U.pr.n+" b\xF6l\xFCm sonra",dene:u+Math.min(3,x+1),al:function(){U.pr[u]++}}))}),U.gv>=6){r=t("Tanklar"),r.appendChild(T1(0));for(var f=1;f<ts.length;f++)if(U.pr.ac[f]||Ca("t"+f))r.appendChild(T1(f));else{r.appendChild(E1("t"+f));break}}}r=t("Yeni silahlar"),ff.forEach(function(u){r.appendChild(Ei({id:u.id,ad:u.ad,y:u.y,ciz:xi[u.id],p:u.p,var:U.sl[u.id],bitti:U.sl[u.id]?"Tak\u0131l\u0131":"",kilit:U.gv<u.gv?"\xD6nce "+$t.GOVDE[u.gv].ad+" g\xF6vde":"",al:function(){U.sl[u.id]=1}}))}),r.appendChild(Ei({id:"lz",ad:"Dron lazeri",kd:[U.dn.lz,3],y:["Dronun arada lazer kullan\u0131r.","Tanka gelen toplar\u0131 da havada eritir.","En g\xFC\xE7l\xFC \u0131\u015F\u0131n, en k\u0131sa bekleme.","Dronun son h\xE2li."][U.dn.lz],ciz:xi.lz,p:yS[U.dn.lz],var:U.dn.lz,bitti:U.dn.lz>=3?"En g\xFC\xE7l\xFC!":"",kilit:U.sl.dr?"":"\xD6nce dron",al:function(){U.dn.lz++}})),r.appendChild(Ei({id:"bd",ad:"Bomba dronu",y:"Tu\u015Fa bas, dronu kendin u\xE7ur, bombay\u0131 sen b\u0131rak.",ciz:xi.bd,p:1500,var:U.dn.bd,bitti:U.dn.bd?"Tak\u0131l\u0131":"",kilit:U.sl.dr?"":"\xD6nce dron",al:function(){U.dn.bd=1}})),r=t("Boss kupalar\u0131"),mi.SIRA.forEach(function(u,p){var x=U.bs[u]||0;r.appendChild(Ei({id:"k_"+u,ad:mi.B[u].ad,y:x?x+" kez y\u0131kt\u0131n.":p*5+5+". b\xF6l\xFCmde seni bekliyor.",ciz:function(g){g.scale(.36,.36),g.translate(-190,-200),x||(g.globalAlpha=.28),mi.ciz(g,u)},var:x,bitti:x?"Kupa senin!":"Hen\xFCz y\u0131k\u0131lmad\u0131"}))}),r=t("Boya"),Object.keys($t.BOYA).forEach(function(u){var p=$t.BOYA[u];r.appendChild(Ei({id:"b_"+u,ad:u==="orman"&&$r().tp?"Kendi boyas\u0131":p.ad,ciz:Lo({boya:u,tp:$r().tp},U.gv),p:p.p,var:U.sb===u,bitti:U.by[u]?U.sb===u?"Se\xE7ili":"Se\xE7":"",tikla:U.by[u]&&U.sb!==u?function(){U.sb=u,Ti(),ka()}:null,al:function(){U.by[u]=1,U.sb=u}}))})}var Cs=null,PE=["#B5523A","#C79A35","#4E7A3A","#2F8580","#2F66A3","#67468F","#B9587F"];function Nf(n,t){Cs&&uy();var e=wi[n];Cs={don:t,t:0,T:j.heliDene({ar:n,hr:U.ar.r,hm:U.ar.m,gv:U.gv}),k:[],ses:0},dt("ptA").textContent=e.ad+" senin!",dt("ptY").textContent="\xDC\xE7 par\xE7a tamam. Garaja iniyor!",qn("parti"),xe("gelis"),hy(0)}function uy(){Cs&&(Cs.T.at(),Cs=null)}function hy(n){if(Cs){var t=Cs,e=t.T,i=innerWidth,r=innerHeight,s=dt("ptC"),a=dt("ptK"),o=Math.min(1.5,devicePixelRatio||1),l;t.t+=n,(s.width!==Math.round(i*o)||s.height!==Math.round(r*o))&&(s.width=Math.round(i*o),s.height=Math.round(r*o),a.width=i,a.height=r);var c=Math.min(1,t.t/3.4),h=1-Math.pow(1-c,3),d=i<r;if(e.ucus((1-h)*-.12,(1-h)*.22,c>.55,Te),e.kule.rotation.y=Math.sin(Te*.5)*.3*c,e.namlu.rotation.z=.1,e.guncelle(0,0,Te),window.__CIZME||j.garajCiz(s,e,.75,3.4,(6+e.olcu.L*1.1)*(d?2.05:1.25),0,function(u){u.position.set((1-h)*-5,(1-h)*7,(1-h)*7),u.rotation.y=(1-h)*.9}),t.t>3&&!t.ses)for(t.ses=1,xe("parti"),dt("ptY").textContent="Oyunda ara\xE7 d\xFC\u011Fmesine bas, onunla u\xE7!",l=0;l<(d?60:90);l++)t.k.push({x:Math.random()*i,y:-20-Math.random()*r*1.1,v:70+Math.random()*60,s:7+Math.random()*7,a:Math.random()*6,va:(Math.random()-.5)*1.6,f:Math.random()*6,r:PE[l%7]});var f=a.getContext("2d");f.clearRect(0,0,i,r),t.k.forEach(function(u){u.y+=u.v*n,u.a+=u.va*n,u.f+=n*1.3,u.y>r+20&&t.t<14&&(u.y=-20,u.x=Math.random()*i),f.save(),f.translate(u.x+Math.sin(u.f)*22,u.y),f.rotate(u.a),f.fillStyle=u.r,f.fillRect(-u.s/2,-u.s*.3,u.s,u.s*.6),f.restore()})}}dt("ptG").onclick=function(){Nn(),xe("tik");var n=Cs?Cs.don:"garaj";uy(),qn(n)};var zo=0,La=null,DE=0,j0=null,bp=0;function bf(){return on.goz&&!ia&&!Se}function kr(){var n=bp=bf()&&cn==="oyun";dt("gozB").style.display=cn==="oyun"?"flex":"none",dt("gozB").lastChild.textContent=on.goz?"D\u0131\u015Far\u0131":"\u0130\xE7eri",dt("kokC").style.display=dt("gosC").style.display=n?"block":"none",dt("mesaj").classList.toggle("ic",!!n),n&&(LE(),j0=null),j.icAc(n?1:0,n&&La.s,ep())}function LE(){var n=fn<Rn,t,e,i,r,s=dt("tus").querySelectorAll(".el"),a=s[0].getBoundingClientRect(),o=s[1].getBoundingClientRect();if(n)t=98,e=fn-10,i=Math.max(148,dt("molaB").offsetTop+62),r=108;else if(t=a.right+14,e=o.left-14,r=Math.max(96,Math.min(180,Rn*.25)),i=Rn-r-8,e-t>r*4.1){var l=(t+e)/2,c=r*2.05;l=Math.max(t+c,Math.min(e-c,fn/2)),t=l-c,e=l+c}var h=e-t,d=Math.min(r*.4,h*.13),f=Math.min((r-20)*1.6,h-d*4-44),u=f/1.6;La={x:t,y:i,w:h,h:r,r:d,s:{x:t+h/2-f/2,y:i+r/2-u/2,w:f,h:u}},zE(n)}function zE(n){var t=dt("kokC"),e=Math.min(2,devicePixelRatio||1),i=t.getContext("2d"),r=La,s;t.width=fn*e,t.height=Rn*e,i.scale(e,e);var a=Math.max(12,Math.min(fn,Rn)*.035),o=i.createLinearGradient(0,0,0,Rn),l=Pa(),c=gn(),h=l?j.fkRenk[Cf()][1]:0,d=function(x){return"rgb("+[16,8,0].map(function(g){return Math.round((h>>g&255)*x+18*(1-x))}).join()+")"};if(o.addColorStop(0,l?d(.42):"#2C3338"),o.addColorStop(1,l?d(.26):"#1F2529"),i.fillStyle=o,i.beginPath(),i.rect(0,0,fn,Rn),i.roundRect?i.roundRect(a,a,fn-2*a,Rn-2*a-(n?0:r.h*.5),34):i.rect(a,a,fn-2*a,Rn-2*a-(n?0:r.h*.5)),i.fill("evenodd"),i.strokeStyle="#4A545B",i.lineWidth=3,$t.yuv(i,a,a,fn-2*a,Rn-2*a-(n?0:r.h*.5),34),i.stroke(),i.fillStyle="#59636A",c)UE(i,a,n);else if(l)NE(i,a,n);else for(s=0;s<9;s++){var f=fn*(s+.5)/9;[a*.5,Rn-a*.5].forEach(function(x){i.beginPath(),i.arc(f,x,3.4,0,bn),i.fill()})}i.fillStyle="#2A3136",$t.yuv(i,r.x,r.y,r.w,r.h,18),i.fill(),i.strokeStyle="#56616A",i.lineWidth=3,i.stroke(),[[r.x+10,r.y+10],[r.x+r.w-10,r.y+10],[r.x+10,r.y+r.h-10],[r.x+r.w-10,r.y+r.h-10]].forEach(function(x){i.fillStyle="#6A757D",i.beginPath(),i.arc(x[0],x[1],3,0,bn),i.fill()});var u=r.s;i.clearRect(u.x,u.y,u.w,u.h),i.strokeStyle="#12161A",i.lineWidth=6,i.strokeRect(u.x-2,u.y-2,u.w+4,u.h+4),i.fillStyle="rgba(18,22,26,.75)",i.fillRect(u.x+1,u.y+1,62,19),i.fillStyle="#E4F4F5",i.font="800 12px Arial",i.textBaseline="middle",i.textAlign="center",i.fillText(ln.L.sl?"DRON":"\xDCSTTEN",u.x+32,u.y+11),[[0,c?"UFUK":"HIZ"],[1,l?"F\xDCZE":"NAMLU"]].forEach(function(x){var g=uf(x[0]),m=r.r*(l&&!c&&!x[0]?.74:1);if(i.fillStyle="#12161A",i.beginPath(),i.arc(g[0],g[1],m,0,bn),i.fill(),i.strokeStyle="#7A858D",i.lineWidth=3,i.stroke(),!(c&&!x[0])){for(s=0;s<=8;s++){var M=Math.PI*(.8+1.4*s/8);i.strokeStyle=s>6&&!x[0]?"#C7622B":"#D5DADE",i.lineWidth=s%2?1.5:3,i.beginPath(),i.moveTo(g[0]+Math.cos(M)*m*.72,g[1]+Math.sin(M)*m*.72),i.lineTo(g[0]+Math.cos(M)*m*.88,g[1]+Math.sin(M)*m*.88),i.stroke()}i.fillStyle="#D5DADE",i.font="800 "+Math.max(10,m*.25)+"px Arial",i.fillText(x[1],g[0],g[1]+m*.66)}});var p=dt("gosC");p.width=r.w*e,p.height=r.h*e,p.style.left=r.x+"px",p.style.top=r.y+"px",p.style.width=r.w+"px",p.style.height=r.h+"px"}function NE(n,t,e){if(!e){var i=Math.min(190,fn*.17),r=Math.min(30,Rn*.05);[fn*.5-i*1.75,fn*.5+i*.75].forEach(function(s){n.fillStyle="#4B5358",$t.yuv(n,s,t-2,i,r,8),n.fill(),n.strokeStyle="#2B3135",n.lineWidth=2,n.stroke(),n.fillStyle="#39413F",n.fillRect(s+i*.12,t+r*.55,i*.76,2)})}}function UE(n,t,e){n.strokeStyle="#333B41",n.lineCap="butt",n.lineWidth=Math.max(9,fn*.012),(e?[]:[[.31,.23],[.69,.77]]).forEach(function(a){n.beginPath(),n.moveTo(fn*a[0],t),n.lineTo(fn*a[1],Rn-t-La.h*.5),n.stroke()});var i=Math.min(260,fn*.3),r=Math.min(26,Rn*.045);n.fillStyle="#39434A",$t.yuv(n,fn/2-i/2,t-3,i,r,8),n.fill();for(var s=0;s<6;s++)n.fillStyle=s%3?"#8A949B":"#C79A35",$t.yuv(n,fn/2-i/2+i*(s+.5)/6-5,t+r*.22,10,r*.38,3),n.fill()}function FE(n,t,e,i,r,s){n.save(),n.beginPath(),n.arc(t,e,i*.86,0,bn),n.clip(),n.translate(t,e),n.rotate(-r),n.fillStyle="#4E7894",n.fillRect(-i*1.5,-i*1.5,i*3,i*3),n.fillStyle="#7C5F3E",n.fillRect(-i*1.5,s*i,i*3,i*2.5),n.strokeStyle="#DDE3E6",n.lineWidth=2,n.beginPath(),n.moveTo(-i,s*i),n.lineTo(i,s*i),[-.3,.3].forEach(function(a){n.moveTo(-i*.25,(s+a)*i),n.lineTo(i*.25,(s+a)*i)}),n.stroke(),n.restore(),n.strokeStyle="#E2B23C",n.lineWidth=4,n.lineCap="round",n.beginPath(),n.moveTo(t-i*.5,e),n.lineTo(t-i*.18,e),n.lineTo(t,e+i*.14),n.lineTo(t+i*.18,e),n.lineTo(t+i*.5,e),n.stroke()}function OE(n,t,e,i,r){n.save(),n.translate(t,e),n.rotate(r),n.lineCap="butt",n.strokeStyle="#0D1012",n.lineWidth=i*.2,n.beginPath(),n.arc(0,0,i*1.06,0,bn),n.stroke(),n.strokeStyle="#5E6A72",n.lineWidth=2,n.beginPath(),n.arc(0,0,i*1.13,0,bn),n.stroke(),n.strokeStyle="#0D1012",n.lineWidth=i*.17,[.1,.5,.9].forEach(function(s){var a=Math.PI*s;n.beginPath(),n.moveTo(Math.cos(a)*i*.78,Math.sin(a)*i*.78),n.lineTo(Math.cos(a)*i,Math.sin(a)*i),n.stroke()}),n.restore()}function uf(n){var t=La,e=(t.s.x-t.x)/2;return n?[t.x+t.w-e,t.y+t.h*.5]:[t.x+e,t.y+t.h*.5]}function BE(){if(La){var n=ln.L.sl,t=!j0;if(n){var e=At.he&&b.hal==="vur"?At.he:null;ni.set(e?e.x:mn*.5,e?e.y:1,e?e.z:-b.sx-Da*.6),j.dronKam(n.p,ni,t)}else bc.set(mn,17,-Oe+7),ni.set(mn,0,-Oe-6),j.dronKam(bc,ni,t);if(j0=1,!(DE++%3)){var i=dt("gosC"),r=Math.min(2,devicePixelRatio||1),s=i.getContext("2d"),a=La;s.setTransform(r,0,0,r,0,0),s.clearRect(0,0,a.w,a.h);var o=Pa(),l=gn();if(l){var c=uf(0);zo+=(Math.max(-.6,Math.min(.6,dr*.1))-zo)*.15,FE(s,c[0]-a.x,c[1]-a.y,a.r,zo,-Math.max(-.5,Math.min(.5,ei/gf*.22)))}else if(o){var h=uf(0);zo+=(Math.max(-.9,Math.min(.9,dr*.28))-zo)*.2,OE(s,h[0]-a.x,h[1]-a.y,a.r,zo)}[Math.abs(ei)/(gf*1.5),o?1-Rs/_f:(nr+.2)/1.66].forEach(function(d,f){if(!(l&&!f)){var u=uf(f),p=a.r*(o&&!f?.74:1),x=Math.PI*(.8+1.4*Math.max(0,Math.min(1,d))),g=u[0]-a.x,m=u[1]-a.y;s.strokeStyle="#E2B23C",s.lineWidth=4,s.lineCap="round",s.beginPath(),s.moveTo(g-Math.cos(x)*p*.14,m-Math.sin(x)*p*.14),s.lineTo(g+Math.cos(x)*p*.66,m+Math.sin(x)*p*.66),s.stroke(),s.fillStyle="#7A858D",s.beginPath(),s.arc(g,m,p*.12,0,bn),s.fill()}})}}}dt("gozB").onclick=function(){Nn(),on.goz=on.goz?0:1,Yo(),xe("tik"),on.goz||j.durus(j.kamera,-Oe,0,mn*(fn<Rn?.45:.75),Qs*.9),kr()};var A1="ABCDEFGHJKLMNPRSTUVYZ";function HE(){for(var n=function(){return A1[Math.floor(en()*A1.length)]},t=n()+n();/AM|SK|SG|GT|PK|OC|MK|PC|AG/.test(t);)t=n()+n();return("0"+(1+Math.floor(en()*81))).slice(-2)+" "+t+" "+(100+Math.floor(en()*900))}function fc(){var n=dt("alL");n.innerHTML="",$s=[];var t=[0].concat(U.gv>=6?Object.keys(U.pr.ac).map(Number):[]),e=U.pr;t.forEach(function(r){var s=document.createElement("div");s.className="alk"+($r().tp===r?" sc":""),s.dataset.t=r;var a=$t.tuval(300,156),o=a.getContext("2d");o.translate(150,78),zf(o,{gv:U.gv,nm:U.nm,boya:U.sb,tp:r,sl:U.sl,pr:$r().pr}),s.appendChild(a);var l=document.createElement("b");l.textContent=V1(r),s.appendChild(l);var c=document.createElement("small");c.textContent=(Ni.ad[r]?(r?ts[r].ad:$t.GOVDE[U.gv].ad+" g\xF6vde")+" \xB7 ":"")+(Ni.g[r]||0)+" b\xF6l\xFCm kazand\u0131",s.appendChild(c);var h=document.createElement("i");h.textContent=Ni.pl[r]||"Plakas\u0131z",Ni.pl[r]||(h.className="yok");var d=document.createElement("div");if(d.appendChild(h),s.appendChild(d),[["Ad ver",function(){Fo=-1,wa=wa===r?-1:r,fc(),wa===r&&dt("alG").focus()}],[Ni.pl[r]?"Plaka de\u011Fi\u015Ftir":"Plaka tak",function(){wa=-1,Fo=Fo===r?-1:r,fc()}]].forEach(function(x,g){var m=document.createElement("button");m.textContent=x[0],m.dataset.is=g,m.onclick=function(){Nn(),x[1]()},s.appendChild(m)}),wa===r){var f=document.createElement("input");f.id="alG",f.maxLength=14,f.value=Ni.ad[r]||"",f.placeholder="Tank\u0131n ad\u0131",f.autocomplete="off";var u=document.createElement("button");u.className="al",u.textContent="Kaydet",u.id="alT";var p=function(){var x=f.value.replace(/\s+/g," ").trim().slice(0,14);x?Ni.ad[r]=x:delete Ni.ad[r],wa=-1,ap(),xe("al"),fc()};u.onclick=p,f.onkeydown=function(x){x.key==="Enter"&&p()},s.appendChild(f),s.appendChild(u)}Fo===r&&VE(s,r,h),n.appendChild(s)});var i=ts.length-t.length;dt("alN").textContent=(i>0?"Alb\xFCmde "+i+" bo\u015F yer daha var. ":"Alb\xFCm tamam! ")+"Ad ve plaka yaln\u0131z bu cihazda durur."}var Fo=-1;function GE(n){return n.toLocaleUpperCase("tr").replace(/[ÇĞİÖŞÜ]/g,function(t){return{\u00C7:"C",\u011E:"G",\u0130:"I",\u00D6:"O",\u015E:"S",\u00DC:"U"}[t]}).replace(/[^A-Z]|[QWX]/g,"").slice(0,3)}function VE(n,t,e){var i=(Ni.pl[t]||"").split(" "),r=document.createElement("div"),s=[];r.className="plk",[["\u015Eehir",i[0]||"",2,"34"],["Harf",i[1]||"",3,"TNK"],["Say\u0131",i[2]||"",4,"123"]].forEach(function(d,f){var u=document.createElement("label");u.textContent=d[0];var p=document.createElement("input");p.value=d[1],p.maxLength=d[2],p.placeholder=d[3],p.autocomplete="off",p.dataset.p=f,f!==1?p.inputMode="numeric":p.setAttribute("autocapitalize","characters"),p.oninput=function(){var x=f===1?GE(p.value):p.value.replace(/\D/g,"").slice(0,d[2]);x!==p.value&&(p.value=x),h(),x.length===d[2]&&s[f+1]&&s[f+1].focus()},p.onkeydown=function(x){x.key==="Enter"&&!l.disabled&&l.onclick()},u.appendChild(p),r.appendChild(u),s.push(p)});var a=document.createElement("p"),o=document.createElement("button"),l=document.createElement("button");o.textContent="\u015Eans\u0131ma",o.id="plS",l.textContent="Tak",l.id="plT",l.className="al";function c(){var d=+s[0].value;return{s:d,ok:d>=1&&d<=81&&s[1].value.length>0&&s[2].value.length>1,m:("0"+d).slice(-2)+" "+s[1].value+" "+s[2].value}}function h(){var d=c();l.disabled=!d.ok,e.className=d.ok?"":"yok",e.textContent=d.ok?d.m:(s[0].value||"__")+" "+(s[1].value||"__")+" "+(s[2].value||"___"),a.textContent=s[0].value&&(d.s<1||d.s>81)?"\u015Eehir numaras\u0131 01 ile 81 aras\u0131nda olur.":"\u015Eehir numaras\u0131, 1-3 harf, 2-4 rakam yaz."}o.onclick=function(){HE().split(" ").forEach(function(d,f){s[f].value=d}),xe("tik"),h()},l.onclick=function(){var d=c();d.ok&&(Ni.pl[t]=d.m,Fo=-1,ap(),Nn(),xe("al"),fc())},r.appendChild(a),r.appendChild(o),r.appendChild(l),n.appendChild(r),h()}var wa=-1;dt("albume").onclick=function(){Nn(),wa=Fo=-1,qn("album"),fc()};dt("alB").onclick=function(){qn("menu")};var hn=null,ef=1e3,nf=500;function js(n,t){var e=n?1:-1,i=90+t*820,r=250+e*Math.sin(t*Math.PI)*150+Math.sin(t*9+n*2)*18*Math.sin(t*Math.PI);return[i,r]}function WE(n){b&&(Lf(),b=null);var t=K0(n);hn={b:n,Y:t,t:0,sec:-1,kit:"",g:XE(n,t),ses:{}},dt("hrA").textContent="G\xF6zc\xFC g\xF6revi \xB7 B\xF6l\xFCm "+n,qn("harita"),dc()}function XE(n,t){var e=$t.tuval(ef,nf),i=e.getContext("2d"),r=$t.rng(n*97+3),s,a;for(i.fillStyle="#7C8A58",i.fillRect(0,0,ef,nf),s=0;s<90;s++)i.fillStyle=s%2?"rgba(92,107,64,.35)":"rgba(150,160,110,.28)",i.beginPath(),i.ellipse(r()*ef,r()*nf,30+r()*70,14+r()*30,r()*3,0,bn),i.fill();for(t.forEach(function(o,l){for(i.save(),i.fillStyle=o.ar==="dere"?"#8B9A62":ra[o.ar].renk,i.beginPath(),s=0;s<=40;s++){var c=.1+.8*s/40,h=js(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.sin(s*1.7)*5;s?i.lineTo(h[0],h[1]-d):i.moveTo(h[0],h[1]-d)}for(s=40;s>=0;s--)c=.1+.8*s/40,h=js(l,c),d=62*Math.sin(Math.PI*s/40)+10+Math.cos(s*1.3)*5,i.lineTo(h[0],h[1]+d);for(i.closePath(),i.fill(),i.clip(),s=0;s<26;s++){c=.14+.72*r(),h=js(l,c);var f=h[0]+(r()-.5)*30,u=h[1]+(r()<.5?-1:1)*(30+r()*32);o.ar==="kar"?(i.fillStyle="#9FB3BE",$t.cok(i,[f-17,u+13,f,u-17,f+17,u+13]),i.fill(),i.fillStyle="#fff",$t.cok(i,[f-7,u-5,f,u-17,f+7,u-5]),i.fill()):o.ar==="col"?(i.strokeStyle="#B27F47",i.lineWidth=4,i.beginPath(),i.arc(f,u+10,17,Math.PI*1.15,Math.PI*1.85),i.stroke()):(i.fillStyle="#4F6B43",i.beginPath(),i.arc(f,u,9,0,bn),i.fill(),i.fillStyle="#5F7F50",i.beginPath(),i.arc(f-2,u-3,6,0,bn),i.fill())}o.ar==="dere"&&o.D.forEach(function(p,x){var g=js(l,(x+.55)/(o.D.length+.4));i.strokeStyle="#5B8797",i.lineWidth=17,i.beginPath(),i.moveTo(g[0]-14,g[1]-90),i.quadraticCurveTo(g[0]+16,g[1],g[0]-8,g[1]+90),i.stroke(),i.strokeStyle="#8FB4C0",i.lineWidth=3,i.stroke()}),i.restore()}),t.forEach(function(o,l){i.lineCap="round",[["#5d4f36",17],["#CDBB8C",11]].forEach(function(c){for(i.strokeStyle=c[0],i.lineWidth=c[1],i.beginPath(),s=0;s<=50;s++){var h=js(l,s/50);s?i.lineTo(h[0],h[1]):i.moveTo(h[0],h[1])}i.stroke()})}),i.strokeStyle="rgba(30,40,30,.13)",i.lineWidth=2,s=1;s<10;s++)i.beginPath(),i.moveTo(s*100,0),i.lineTo(s*100,nf),i.stroke();for(s=1;s<5;s++)i.beginPath(),i.moveTo(0,s*100),i.lineTo(ef,s*100),i.stroke();return e}function YE(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle="#B23A30",n.beginPath(),n.arc(0,0,27,0,bn),n.fill(),n.strokeStyle="#fff",n.lineWidth=4,n.stroke(),n.fillStyle="#E9EEF0",$t.yuv(n,-14,-12,28,22,5),n.fill(),n.fillStyle="#22282C",n.fillRect(-10,-6,20,8),n.fillStyle="#E2B23C",n.beginPath(),n.arc(-5,-2,3,0,bn),n.arc(5,-2,3,0,bn),n.fill(),n.strokeStyle="#E9EEF0",n.lineWidth=3,n.beginPath(),n.moveTo(0,-12),n.lineTo(0,-20),n.stroke(),n.restore()}function KE(n,t,e,i){n.save(),n.translate(t,e),n.scale(i,i),[["#fff",17],["#2F6A9E",13],["#fff",8],["#2F6A9E",4]].forEach(function(r){n.fillStyle=r[0],n.beginPath(),n.arc(0,0,r[1],0,bn),n.fill()}),n.restore()}var w1=2.7;function ZE(n){if(hn){hn.t+=n;var t=dt("hrC"),e=t.getContext("2d");e.setTransform(1,0,0,1,0,0),e.drawImage(hn.g,0,0),hn.Y.forEach(function(i,r){var s=(hn.t-.4-r*(w1+.4))/w1;if(hn.sec===r){e.strokeStyle="#E2B23C",e.lineWidth=7,e.setLineDash([22,16]),e.lineDashOffset=-hn.t*26,e.beginPath();for(var a=0;a<=50;a++){var o=js(r,a/50);a?e.lineTo(o[0],o[1]):e.moveTo(o[0],o[1])}e.stroke(),e.setLineDash([])}if(i.D.forEach(function(c,h){var d=(h+1)/(i.D.length+.4),f=Math.max(0,Math.min(1,(s-d)*7));if(hn.gec&&(f=1),!!f){var u=js(r,d);c==="robot"?(YE(e,u[0],u[1],f),hn.ses[r+"_"+h]||(hn.ses[r+"_"+h]=1,hn.gec||xe("tik"))):KE(e,u[0],u[1],f)}}),s>-.1&&s<1.1&&!hn.gec){var l=js(r,Math.max(0,Math.min(1,s)));e.fillStyle="rgba(255,255,255,.2)",e.beginPath(),e.arc(l[0],l[1],66,0,bn),e.fill(),$t.tankDron(e,l[0],l[1]-46+Math.sin(Te*3)*3,1.15)}}),e.fillStyle="#37442A",$t.yuv(e,52,226,62,48,10),e.fill(),e.fillStyle="#8FA06A",$t.yuv(e,60,233,46,34,8),e.fill(),e.fillStyle="#2b2f33",e.fillRect(84,246,52,8),e.fillStyle="#5F7142",e.beginPath(),e.arc(83,250,12,0,bn),e.fill(),e.fillStyle="#3b3124",e.fillRect(912,200,6,66),e.fillStyle="#C7622B",$t.cok(e,[918,200,966,216,918,232]),e.fill()}}function dc(){var n=dt("hrL");n.innerHTML="";var t=hn.sec>=0?hn.Y[hn.sec]:null;dt("hrS").textContent=t?ra[t.ar].ipucu:"Dron \xF6nden u\xE7tu. Hangi yoldan gidelim?";function e(s,a,o,l,c){var h=document.createElement("button");if(h.className="hk"+(l?" sc":""),o){var d=$t.tuval(300,156),f=d.getContext("2d");f.translate(150,78),o(f),h.appendChild(d)}var u=document.createElement("b");return u.textContent=s,h.appendChild(u),a&&(u=document.createElement("small"),u.textContent=a,h.appendChild(u)),h.onclick=function(){Nn(),c()},n.appendChild(h),h}t?Object.keys(v1).forEach(function(s){e(v1[s],"",xi["k_"+s],hn.kit===s,function(){hn.kit=s,xe("tik"),dc()}).dataset.kit=s}):hn.Y.forEach(function(s,a){var o=AS(s.D);e(ra[s.ar].ad,(a?"Alttaki yol":"\xDCstteki yol")+" \xB7 "+o+" robot dura\u011F\u0131"+(s.zor?" \xB7 daha \xE7ok alt\u0131n":""),null,0,function(){hn.sec=a,hn.gec=1,hn.kit="",xe("tam"),dc()}).dataset.yol=a}),dt("hrB").style.display=t?"":"none",dt("hrB").disabled=!hn.kit,dt("hrG").textContent=t?"Yolu de\u011Fi\u015Ftir":"Geri";var i=dt("hrT");i.innerHTML="";var r=U.gv>=6?Object.keys(U.pr.ac):[];i.style.display=t&&r.length?"":"none",t&&r.length&&[0].concat(r.map(Number)).forEach(function(s){var a=document.createElement("button");a.textContent=s?ts[s].ad:"Titan",a.className=U.pr.tp===s?"sc":"",a.onclick=function(){U.pr.tp=s,Ti(),xe("tik"),dc()},i.appendChild(a)})}dt("hrG").onclick=function(){hn.sec>=0?(hn.sec=-1,dc()):(hn=null,qn("menu"))};dt("hrB").onclick=function(){if(!(!hn||!hn.kit)){Nn();var n=hn.Y[hn.sec],t={ar:n.ar,zor:n.zor,D:n.D.slice(),kit:hn.kit},e=hn.b;hn=null,Ec(e,t)}};xi.k_zincir=function(n){for(var t=0;t<6;t++)n.strokeStyle=t%2?"#C7622B":"#7d868d",n.lineWidth=9,n.beginPath(),n.ellipse(-88+t*35,Math.sin(t*1.1)*12,24,14,t%2?.5:-.35,0,bn),n.stroke()};xi.k_filtre=function(n){n.fillStyle="#C79A35",$t.yuv(n,-42,-46,84,104,12),n.fill(),n.fillStyle="#3B4147";for(var t=0;t<5;t++)n.fillRect(-42,-32+t*19,84,8);n.fillStyle="#70787F",$t.yuv(n,-52,-62,104,20,8),n.fill()};xi.asker=function(n){n.fillStyle="#C7622B",$t.yuv(n,-34,-16,18,34,7),n.fill(),n.fillStyle="#7E9458",$t.yuv(n,-20,-18,36,40,10),n.fill(),$t.yuv(n,-18,18,14,40,5),n.fill(),$t.yuv(n,2,18,14,40,5),n.fill(),n.fillStyle="#E3B08A",n.beginPath(),n.arc(0,-34,15,0,bn),n.fill(),n.fillStyle="#7E9458",n.beginPath(),n.arc(0,-38,20,Math.PI,bn),n.fill(),n.fillRect(-22,-40,48,6),n.fillStyle="#D5DADE",$t.yuv(n,-2,-8,58,12,4),n.fill(),n.fillStyle="#C7622B",n.fillRect(48,-9,12,14)};xi.fz=function(n){n.rotate(-.5),n.fillStyle="#D5DADE",$t.yuv(n,-58,-17,100,34,8),n.fill(),n.fillStyle="#E2B23C",$t.cok(n,[40,-17,84,0,40,17]),n.fill(),n.fillStyle="#E2B23C",$t.cok(n,[-58,-14,-20,-17,-52,-42,-74,-42]),n.fill(),$t.cok(n,[-58,14,-20,17,-52,42,-74,42]),n.fill(),n.fillStyle="#3B4147",n.fillRect(-72,-11,14,22)};xi.k_snorkel=function(n){n.strokeStyle="#B8612E",n.lineWidth=24,n.lineCap="butt",n.beginPath(),n.moveTo(28,68),n.lineTo(28,-20),n.arc(0,-20,28,0,Math.PI,!0),n.lineTo(-28,-2),n.stroke(),n.fillStyle="#3B4147",n.fillRect(13,6,30,9),n.fillRect(13,38,30,9),n.strokeStyle="#5B8797",n.lineWidth=7,n.beginPath();for(var t=-120;t<=120;t+=6)t>-120?n.lineTo(t,60+Math.sin(t*.12)*6):n.moveTo(t,60);n.stroke()};function qn(n){var t=cn;cn=n,["menu","garaj","parti","sonuc","ayarlar","deneme","harita","album"].forEach(function(i){dt(i).classList.toggle("acik",i===n)});var e=n==="oyun";Sf(),dt("hud").style.display=e?"flex":"none",dt("tus").style.display=e?"flex":"none",e||(Ir(),Df.forEach(function(i){i.om=0,i.e.style.opacity=0}),vi=!1,dt("mesaj").style.opacity=0),W1.style.visibility=n==="garaj"||n==="parti"?"hidden":"",(t==="garaj"||t==="parti")&&n!==t&&(j.geriDon(),b&&j.tank&&n!=="deneme"&&Mf()),n==="menu"&&(Sp(),On.ac=!1),n==="garaj"&&(ka(),dt("garaj").scrollTop=0,Tc(1),On.ac=!1),n==="ayarlar"&&Uf(),e?(Pc(),Ac()):dt("kmB").style.display="none",Of(),kr()}function Pc(){var n=Pa(),t=function(s,a){dt(s).style.display=a?"inline-block":"none"},e=Se?"":U1(),i=dt("kmB");t("bRk",U.sl.rk&&!n),t("bHv",U.sl.hv&&!n),t("bFz",n),t("bBm",U.dn.bd),t("bIn",1),i.style.display=Se||rp().length>1?"flex":"none",i.lastChild.textContent=Se?Sc[Q1()].kd:mS(e),i.className=Se?"s":wi[e]?"h":e==="fk"?"":"t",i.setAttribute("aria-label",Se?"Silah de\u011Fi\u015Ftir":"Ara\xE7 de\u011Fi\u015Ftir");var r=Se?"Y\xDCR\xDC":gn()?"U\xC7":"S\xDCR";dt("joyB").querySelector("b").textContent=r,dt("bIleri").parentNode.querySelector("b").textContent=r}function Sp(){In=Math.max(1,Math.min(U.bol,In));var n=B1();dt("rutbe").textContent="R\xFCtben: "+n.ad+(n.sonra?" \xB7 "+(n.sonra[0]-U.th)+" tahta sonra "+n.sonra[1]:""),dt("mPara").textContent=ea();var t=U.yl[In]||0;dt("mBol").innerHTML=(mi.bossMu(In)?"Boss "+In:kf(In)?"G\xF6zc\xFC "+In:"B\xF6l\xFCm "+In)+'<br><small style="font-size:17px;color:#6b5a2a">'+(t?"\u2605\u2605\u2605".slice(0,t)+"\u2606\u2606\u2606".slice(0,3-t):"Yeni")+"</small>",dt("bg").disabled=In<=1,dt("bi").disabled=In>=U.bol,dt("garaja").className=oy()?"al":""}function Ac(){if(b){dt("hPara").textContent=ea(),dt("hBol").textContent="B\xF6l\xFCm "+b.b;var n=b.D.map(function(i,r){return'<i class="'+(r===b.D.length-1?i==="boss"?"son boss ":"son ":"")+(r<b.di||r===b.di&&b.hal==="bitti"?"ok":r===b.di?"su":"")+'"></i>'}).join(" ");dt("durak")._h!==n&&(dt("durak")._h=n,dt("durak").innerHTML=n),dt("bRk").lastChild.style.height=Vo/9*100+"%",dt("bHv").lastChild.style.height=Wo/12*100+"%",dt("bFz").lastChild.style.height=Rs/_f*100+"%",dt("bIn").classList.toggle("pas",!Se&&(b.hal!=="vur"||b.tamir>0||pr())),dt("bBm").lastChild.style.height=(pr()?1-At.ps/18:(At.bmT||0)/(At.bmM||11))*100+"%";var t=b.tip==="robot"&&b.ras>0&&b.hal==="vur"||b.kal<Ia(),e=t?b.kal+"/"+Ia()+(b.tamir>0?"t":""):"";Ac.k!==e&&(Ac.k=e,dt("kalkan").style.display=t?"flex":"none",dt("kalkan").innerHTML=b.tamir>0?"\u{1F527} Tamir":Array.from({length:Ia()},function(i,r){return r+1}).map(function(i){return'<i class="'+(i<=b.kal?"d":"")+'"></i>'}).join("")),Sf()}}function Sf(){var n=b&&b.boss,t=!!(n&&b.hal==="vur"&&cn==="oyun"&&!n.dus);if(Sf.a!==t&&(Sf.a=t,dt("boss").style.display=t?"block":"none",dt("mesaj").classList.toggle("alt",t),t&&(dt("boss").firstChild.textContent=n.ad)),t){var e=b.T.reduce(function(i,r){return i+Math.max(0,r.hp)},0);dt("boss").lastChild.firstChild.style.width=(e/n.top*100).toFixed(1)+"%"}}var fy=0,qE=[["Tank\u0131 ","Helikopteri "],["tank\u0131 s\xFCr","helikopteri u\xE7ur"],["tank\u0131 ","helikopteri "],["Dikkatli s\xFCr","Dikkatli u\xE7"],["Tank haz\u0131r","Helikopter haz\u0131r"],["Yol kapal\u0131. Hedefleri vur, bariyer a\xE7\u0131ls\u0131n!","\xD6nce hedefleri vur, sonra u\xE7maya devam!"],["Roket yetmez, topla da vur","F\xFCze yetmez, ATE\u015E ile de vur"],["topla bitir","ATE\u015E ile bitir"],["tank\u0131n topu","helikopterin ATE\u015E tu\u015Fu"],["Namluyu","Ni\u015Fan\u0131"],["namluyu","ni\u015Fan\u0131"]],JE=[["Tank haz\u0131r","Kamyon haz\u0131r"],["Tank\u0131 ","Kamyonu "],["tank\u0131 ","kamyonu "],["Roket yetmez, topla da vur","F\xFCze yetmez, ATE\u015E ile de vur"],["topla bitir","ATE\u015E ile bitir"],["tank\u0131n topu","kamyonun ATE\u015E tu\u015Fu"],["Namluyu","Ni\u015Fan\u0131"],["namluyu","ni\u015Fan\u0131"]];function an(n,t){Pa()&&(gn()?qE:JE).forEach(function(e){n=n.split(e[0]).join(e[1])}),dt("mesaj").firstChild.textContent=n,dt("mesaj").style.opacity=1,fy=t?t/1e3:1e9}function Uf(){dt("aSes").textContent="Ses: "+["Kapal\u0131","K\u0131s\u0131k","Orta"][on.ses],dt("aMuz").textContent="M\xFCzik: "+(on.muzik?"A\xE7\u0131k":"Kapal\u0131"),dt("aKum").textContent="Kumanda: "+(on.kum==="joy"?"Joystick":"Tu\u015Flar"),dt("kNot").textContent="",dt("kod").value=""}dt("basla").onclick=function(){Nn(),Mp(In)};dt("garaja").onclick=function(){Nn(),Dc="menu",qn("garaj")};dt("ayara").onclick=function(){qn("ayarlar")};dt("bg").onclick=function(){In--,Sp()};dt("bi").onclick=function(){In++,Sp()};var Dc="menu";dt("gGeri").onclick=function(){Dc==="mola"?Ef():(Lf(),b=null,qn("menu"))};dt("gOyna").onclick=function(){Nn(),Dc==="mola"?Ef():Mp(In)};dt("sDevam").onclick=function(){Nn(),Mp(In)};dt("sGaraj").onclick=function(){Dc="menu",qn("garaj")};dt("sMenu").onclick=function(){Lf(),b=null,qn("menu")};function Ef(){var n=_c;ks(),qn("oyun"),n!==_c&&b.hal==="vur"&&vy(),kr(),tn&&(On.ac=!0),b.gorev&&an(b.gorev.tur==="renk"?"Yaln\u0131z "+dp[b.gorev.renk]+" tahtalar\u0131 vur!":"K\xFC\xE7\xFCk say\u0131dan b\xFCy\xFC\u011Fe vur!",0)}window.MOLA={oyunda:function(){return cn==="oyun"},dur:function(){Ti(),On.ac=!1,qn("mola")},devam:function(){Nn(),Ef()},not:"Alt\u0131nlar\u0131n kay\u0131tl\u0131.",ek:[{get ad(){return on.kum==="joy"?"Tu\u015Flarla oyna":"Joystick ile oyna"},yap:function(){Nn(),xy(),Ef()}},{ad:"Garaja git",yap:function(){Nn(),Dc="mola",qn("garaj")}}]};dt("aSes").onclick=function(){on.ses=(on.ses+1)%3,Yo(),Nn(),op(),Uf(),xe("tam")};dt("aMuz").onclick=function(){on.muzik=!on.muzik,Yo(),op(),Uf()};dt("aKum").onclick=function(){xy(),Uf()};dt("aGeri").onclick=function(){qn("menu")};dt("kGoster").onclick=function(){dt("kod").value="TK1-"+btoa(JSON.stringify(U)),dt("kod").select();var n="Kodun tamam\u0131n\u0131 kopyala.";dt("kNot").textContent=n;try{navigator.clipboard.writeText(dt("kod").value).then(function(){dt("kNot").textContent="Kod kopyaland\u0131."},function(){})}catch{}};dt("kYukle").onclick=function(){try{var n=dt("kod").value.replace(/\s/g,"");if(n.indexOf("TK1-")!==0)throw 0;var t=JSON.parse(atob(n.slice(4)));if(!t||t.v!==1)throw 0;U=As(U,t),Ti(),In=U.bol,dt("kNot").textContent="Kay\u0131t y\xFCklendi."}catch{dt("kNot").textContent="Kod eksik ya da yanl\u0131\u015F. Kodun tamam\u0131n\u0131 yap\u0131\u015Ft\u0131r."}};[["bRk",gE],["bHv",vE],["bFz",yE],["kmB",iy],["bBm",nE],["bIn",gp]].forEach(function(n){dt(n[0]).addEventListener("pointerdown",function(t){t.preventDefault(),t.stopPropagation(),Nn(),n[1]()})});(function(){var n=dt("bRk").querySelector("canvas").getContext("2d");n.translate(48,40),n.scale(.5,.5),xi.rk(n),n=dt("bHv").querySelector("canvas").getContext("2d"),n.translate(44,42),n.scale(.55,.55),xi.hv(n),n=dt("bFz").querySelector("canvas").getContext("2d"),n.translate(50,40),n.scale(.56,.56),xi.fz(n),n=dt("bIn").querySelector("canvas").getContext("2d"),n.translate(52,40),n.scale(.62,.62),xi.asker(n),n=dt("bBm").querySelector("canvas").getContext("2d"),n.translate(52,40),n.scale(.62,.62),xi.bd(n),document.querySelectorAll("[data-altin]").forEach(function(t){RE(t.getContext("2d"),t.width/2,t.height/2,t.width/2-1)})})();var Js={bGeri:"geri",bIleri:"ileri",bKSol:"ksol",bKSag:"ksag",bYuk:"yuk",bAsa:"asa",bSol:"sol",bSag:"sag",bAtes:"ates"},Ts={};function Go(){Object.keys(Js).forEach(function(n){Ui[Js[n]]=Ff[Js[n]]?1:0}),Object.keys(Ts).forEach(function(n){Ts[n]&&(Ui[Js[Ts[n]]]=1)}),Object.keys(Js).forEach(function(n){dt(n).classList.toggle("bas",!!Ui[Js[n]])})}function Ir(){Ts={},Ff={},my(),Je.p=null,Je.x=Je.y=0,Go()}var Ff={},Xo=dt("joyB"),jr={x:0,y:0};function Tf(){return Xo.offsetWidth/2||60}function dy(){if(Oi.p===null){var n=Tf(),t=dt("tus").querySelector(".silah").getBoundingClientRect();jr.x=n+26,jr.y=(t.height>20?t.top:Rn-24)-n-18,py(0,0)}}function py(n,t){Xo.style.transform="translate("+jr.x.toFixed(1)+"px,"+jr.y.toFixed(1)+"px)",Xo.lastChild.style.transform="translate("+n.toFixed(1)+"px,"+t.toFixed(1)+"px)"}function my(){Oi.p=null,Oi.x=Oi.y=0,Xo.classList.remove("on"),dy()}function R1(n){var t=Tf(),e=n.clientX-jr.x,i=n.clientY-jr.y,r=Math.hypot(e,i);r>t&&(jr.x+=e*(1-t/r),jr.y+=i*(1-t/r),e*=t/r,i*=t/r);var s=e/t,a=-i/t,o=Math.abs(s),l=Math.abs(a),c=function(h){return h=Math.abs(h)<.2?0:(Math.abs(h)-.2)/.6*Math.sign(h),cp(h)};o<l*.42?s=0:l<o*.42&&(a=0),Oi.x=c(s),Oi.y=c(a),py(e,i)}function gy(n){Je.p=n.pointerId,Je.ex=n.clientX,Je.ey=n.clientY,Je.et=n.timeStamp}function yy(n){var t=n.clientX-Je.ex,e=n.clientY-Je.ey,i=Math.max(4,n.timeStamp-Je.et),r=Math.hypot(t,e)/i*1e3,s=(.0015+.0031*Math.max(0,Math.min(1,(r-60)/650)))*Math.max(1,Math.min(1.6,700/Math.min(fn,Rn)));Je.x+=t*s,Je.y-=e*s,Je.ex=n.clientX,Je.ey=n.clientY,Je.et=n.timeStamp,on.ogr<400&&(on.ogr+=Math.abs(t)+Math.abs(e))>=400&&(Yo(),Of())}(function(){var n=dt("alan");n.addEventListener("pointerdown",function(t){t.preventDefault(),Nn();try{n.setPointerCapture(t.pointerId)}catch{}if(t.clientX<fn*.5){if(Oi.p!==null)return;Oi.p=t.pointerId,jr.x=Math.max(Tf()*.6,t.clientX),jr.y=Math.min(Rn-Tf()*.6,t.clientY),Xo.classList.add("on"),R1(t)}else Je.p===null&&gy(t)}),n.addEventListener("pointermove",function(t){t.pointerId===Oi.p?R1(t):t.pointerId===Je.p&&yy(t)}),["pointerup","pointercancel","lostpointercapture"].forEach(function(t){n.addEventListener(t,function(e){e.pointerId===Oi.p?my():e.pointerId===Je.p&&(Je.p=null)})})})();function Of(){var n=on.kum==="joy",t=cn==="oyun";dt("tus").classList.toggle("joy",n),dt("alan").style.display=Xo.style.display=n&&t?"block":"none",dt("nisI").style.display=n&&t&&on.ogr<400?"block":"none",n&&t&&(dy(),dt("nisI").style.setProperty("--n",dt("bAtes").offsetHeight+34+"px"))}function xy(){on.kum=on.kum==="joy"?"tus":"joy",Yo(),Ir(),Of(),kr()}Object.keys(Js).forEach(function(n){var t=dt(n);t.addEventListener("pointerdown",function(e){e.preventDefault(),Nn();try{t.setPointerCapture(e.pointerId)}catch{}Ts[e.pointerId]=n,n==="bAtes"&&(vi=!0,on.kum==="joy"&&Je.p===null&&gy(e)),Go()}),t.addEventListener("pointermove",function(e){if(e.pointerId in Ts){if(on.kum==="joy"){e.pointerId===Je.p&&yy(e);return}var i=document.elementFromPoint(e.clientX,e.clientY),r=i&&i.closest?i.closest("button"):null;r=r&&Js[r.id]?r.id:null,r!==Ts[e.pointerId]&&(Ts[e.pointerId]=r,Go())}}),["pointerup","pointercancel","lostpointercapture"].forEach(function(e){t.addEventListener(e,function(i){delete Ts[i.pointerId],i.pointerId===Je.p&&(Je.p=null),Go()})})});var Af={ArrowUp:"ileri",ArrowDown:"geri",ArrowLeft:"ksol",ArrowRight:"ksag"," ":"ates",a:"sol",d:"sag",w:"yuk",s:"asa"};addEventListener("keydown",function(n){cn!=="oyun"||!Af[n.key]||(n.preventDefault(),!n.repeat&&(Nn(),Ff[Af[n.key]]=1,n.key===" "&&(vi=!0),Go()))});addEventListener("keyup",function(n){Af[n.key]&&(delete Ff[Af[n.key]],Go())});addEventListener("blur",Ir);document.addEventListener("touchmove",function(n){cn==="oyun"&&n.preventDefault()},{passive:!1});document.addEventListener("gesturestart",function(n){n.preventDefault()});document.addEventListener("contextmenu",function(n){n.preventDefault()});document.addEventListener("visibilitychange",function(){document.hidden?(Ti(),tn&&tn.suspend()):tn&&cn!=="mola"&&tn.resume()});addEventListener("pagehide",Ti);function vy(){var n=b.hal;sy(),j.temizle(),b.at=[],b.iz=null,b.duvar=[],b.donen=null,b.sn.forEach(function(t){t.m=j.sandikKoy(t.x,t.z,t.s)}),(b.kt||[]).forEach(function(t){t.m=j.kutukKoy(t.x,t.z,t.r,t.l)}),n==="vur"&&J1()}addEventListener("resize",function(){X1(),Ir(),Of(),kr(),b&&b.hal==="vur"&&vy()});window.CIKIS_GIZLE=function(){return cn==="oyun"||cn==="garaj"||cn==="deneme"||cn==="harita"||cn==="album"||cn==="parti"};var C1=0;function _y(n){if(requestAnimationFrame(_y),!window.__DUR){var t=Math.min(.05,(n-C1)/1e3||0);C1=n,Bf(t)}}function Bf(n){if(cn==="oyun"){for(var t=Math.max(1,Math.ceil(n/.017)),e=0;e<t&&cn==="oyun";e++)TE(n/t);Ac(),cn==="oyun"&&$0(),CE(n),(fy-=n)<0&&(dt("mesaj").style.opacity=0),oE(n),Mf(),j.olc(n),bS()}else if(cn==="garaj"){if(Te+=n,$s.length){var i=$s.shift();j.resim(i[0],i[1])}Tc()}else cn==="parti"?(Te+=n,hy(n)):cn==="harita"?(Te+=n,ZE(n)):cn==="album"?$s.length&&(i=$s.shift(),j.resim(i[0],i[1]),$s.length||j.geriDon()):cn==="deneme"?j.deneme.adim(n)?cy():window.__CIZME||j.deneme.ciz():cn==="menu"&&(Te+=n,Mf())}function My(n){if(es==="goster_"){if(U.ar.v.na=1,n==="garaj")return qn("garaj");if(n==="odul")return ws("sa"),Nf("sa","garaj");if(n==="asker")ws("");else if(n==="helikopter")ws("sa");else return;if(Ec(2),n==="asker"){var t=window.__CIZME;window.__CIZME=1;for(var e=0;e<1500&&!(b.hal==="vur"&&Se);e++)Oi.y=b.hal==="git"?1:0,Bf(1/30),b.hal==="vur"&&!Se&&!b.as&&gp();Oi.y=0,window.__CIZME=t}}}window.TANK={goster:My,inBin:gp,asker:function(){return Se},topIster:xp,askerHedef:function(){return Se&&Se.he},degis:iy,fk:Rr,hl:gn,aracSec:function(n){ws(n),ks(),b&&Pc()},silah:na,parti:Nf,parcaIlerle:N1,bitir:function(){b.T.length=0,b.hal==="vur"&&Pf()},fzT:function(){return Rs},pk:function(){return ia},pilot:function(){return pr()?{x:ln.L.bd.p.x,z:ln.L.bd.p.z,on:!!If(ln.L.bd.p.x,ln.L.bd.p.z)}:null},tik:Bf,durum:function(){return{ekran:cn,oy:b,K:U,VW:fn,VH:Rn,yol:Oe,yan:mn,z:Te,hiz:ei,egim:uc,yon:Jr,kalk:nr,tus:Ui,joy:Oi,kum:on.kum,rz:b?b.rz*Rc:0}},yer:function(n){return j.ekran(n.x,n.y,n.z)},istenen:Ki,duvarda:Ic,TOP:Ai,YC:wc,yonu:function(){var n=kc();return{x:ni.x,y:ni.y,z:ni.z,dx:n.x,dy:n.y,dz:n.z}},basla:Ec,gorevMi:kf,yollar:K0,gorev:function(n,t,e){var i=K0(n)[t];Ec(n,{ar:i.ar,zor:i.zor,D:i.D,kit:e})},alan:wr,birles:As,para:ea,S:j,yukle:function(n){U=As(pc(),n),ks()}};In=U.bol;X1();qn("menu");ks();lp(Ho(In),In,60);j.hazirla(function(){Bf(0),dt("hazir").remove(),requestAnimationFrame(_y),es==="goster_"&&My((location.search.match(/goster=(\w+)/)||[])[1])});window.DY&&DY.molaGoster&&DY.molaGoster();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
